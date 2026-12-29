// Real next-prediction usage and latency report, built from the plugin's own
// diagnostic log. It makes no network calls and reads no conversation content.
//
//   node dev/probes/next-usage.mjs [--hours=24] [--build=0.35.17-voice.31] [--json]
//
// Latency prefers the new `result.elapsedMs` field. Older builds only have
// request/result timestamps, so those are paired by requestId as a fallback.
// Token totals come from `usage-call` rows; `hasUsage:false` is reported, not
// treated as zero usage.

import fs from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const arg = (name, fallback = '') => {
  const hit = process.argv.find((value) => value.startsWith(`--${name}=`))
  return hit === undefined ? fallback : hit.slice(name.length + 3)
}
const flag = (name) => process.argv.includes(`--${name}`)
const JSON_OUT = flag('json')
const HOURS = Number(arg('hours', '0')) || 0
const BUILD = arg('build')
const CUTOFF = HOURS > 0 ? Date.now() - HOURS * 3600 * 1000 : 0

const explicit = arg('log')
const candidates = explicit !== ''
  ? [explicit]
  : [process.env.DSH_COMPOSER_QUILL_LOG, join(homedir(), '.dsh', 'composer-quill.log')].filter(Boolean)
const files = []
for (const file of candidates) {
  if (!fs.existsSync(file)) continue
  files.push(file)
  if (explicit === '' && fs.existsSync(`${file}.1`)) files.push(`${file}.1`)
}
if (files.length === 0) {
  console.error(`No diagnostic log found. Tried: ${candidates.join(', ')}`)
  process.exit(1)
}

const rows = []
for (const file of files) {
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (line.trim() === '') continue
    try {
      const event = JSON.parse(line)
      if (event !== null && typeof event === 'object') rows.push(event)
    } catch {
      // A truncated final line is normal while the host is still writing.
    }
  }
}

const isProbe = (sessionId) => typeof sessionId === 'string' && sessionId.startsWith('probe-')
const at = (event) => Date.parse(event?.at ?? '')
const requests = new Map()
for (const event of rows) {
  if (event.event !== 'request' || event.mode !== 'next') continue
  if (typeof event.requestId !== 'string' || event.requestId === '') continue
  if (isProbe(event.sessionId)) continue
  if (BUILD !== '' && event.build !== BUILD) continue
  if (CUTOFF > 0 && !(at(event) >= CUTOFF)) continue
  requests.set(event.requestId, event)
}

const results = new Map()
const usages = new Map()
const cancelled = new Set()
const silent = new Set()
for (const event of rows) {
  if (typeof event.requestId !== 'string' || !requests.has(event.requestId)) continue
  if (event.event === 'result' && !results.has(event.requestId)) results.set(event.requestId, event)
  if (event.event === 'usage-call') {
    const list = usages.get(event.requestId) ?? []
    list.push(event)
    usages.set(event.requestId, list)
  }
  if (event.event === 'cancelled') cancelled.add(event.requestId)
  if (event.event === 'no-suggestion') silent.add(event.requestId)
}

const percentile = (values, fraction) => {
  if (values.length === 0) return null
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * fraction))]
}
const number = (value) => (Number.isFinite(value) ? value : 0)

const buckets = new Map()
const total = { requests: 0, results: 0, cancelled: 0, silent: 0, usageCalls: 0, usageMissing: 0, candidates: 0, candidateRequests: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, latency: [] }
for (const [requestId, request] of requests) {
  const build = request.build ?? results.get(requestId)?.build ?? 'unknown'
  const bucket = buckets.get(build) ?? { requests: 0, results: 0, cancelled: 0, silent: 0, usageCalls: 0, usageMissing: 0, candidates: 0, candidateRequests: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, latency: [], counts: {} }
  const result = results.get(requestId)
  bucket.requests += 1
  total.requests += 1
  if (result !== undefined) {
    bucket.results += 1
    total.results += 1
    const elapsed = Number.isFinite(result.elapsedMs)
      ? result.elapsedMs
      : (Number.isFinite(at(result)) && Number.isFinite(at(request)) ? at(result) - at(request) : null)
    if (Number.isFinite(elapsed) && elapsed >= 0) {
      bucket.latency.push(elapsed)
      total.latency.push(elapsed)
    }
    if (Number.isFinite(result.count)) {
      bucket.candidates += result.count
      bucket.candidateRequests += 1
      total.candidates += result.count
      total.candidateRequests += 1
      const key = String(result.count)
      bucket.counts[key] = (bucket.counts[key] ?? 0) + 1
    }
  }
  if (cancelled.has(requestId)) { bucket.cancelled += 1; total.cancelled += 1 }
  if (silent.has(requestId)) { bucket.silent += 1; total.silent += 1 }
  for (const call of usages.get(requestId) ?? []) {
    bucket.usageCalls += 1
    total.usageCalls += 1
    if (call.hasUsage === false) { bucket.usageMissing += 1; total.usageMissing += 1 }
    for (const key of ['input', 'output', 'cacheRead', 'cacheWrite', 'reasoning']) {
      bucket[key] += number(call[key])
      total[key] += number(call[key])
    }
  }
  buckets.set(build, bucket)
}

const summaryOf = (bucket) => {
  const latency = bucket.latency
  const input = bucket.input
  const cacheRead = bucket.cacheRead
  const prompt = input + cacheRead
  return {
    requests: bucket.requests,
    results: bucket.results,
    cancelled: bucket.cancelled,
    noSuggestion: bucket.silent,
    usageCalls: bucket.usageCalls,
    usageMissing: bucket.usageMissing,
    latencyMs: {
      p50: percentile(latency, 0.5),
      p90: percentile(latency, 0.9),
      max: latency.length === 0 ? null : Math.max(...latency),
    },
    candidates: {
      avg: bucket.candidateRequests === 0 ? null : Number((bucket.candidates / bucket.candidateRequests).toFixed(2)),
      distribution: bucket.counts,
    },
    tokens: {
      input: bucket.input,
      output: bucket.output,
      cacheRead: bucket.cacheRead,
      cacheWrite: bucket.cacheWrite,
      reasoning: bucket.reasoning,
    },
    cacheReadShare: prompt === 0 ? null : Number((cacheRead / prompt).toFixed(3)),
  }
}

const report = {
  logs: files,
  hours: HOURS > 0 ? HOURS : null,
  build: BUILD === '' ? null : BUILD,
  builds: Object.fromEntries([...buckets].sort(([a], [b]) => a.localeCompare(b)).map(([build, bucket]) => [build, summaryOf(bucket)])),
  total: summaryOf(total),
}

if (JSON_OUT) {
  console.log(JSON.stringify(report, null, 2))
} else {
  console.log(`logs: ${files.join(', ')}`)
  console.log(`build                 requests  results  p50ms  p90ms  avgCand  input    output  cacheRead  cacheShare  noUsage`)
  for (const [build, row] of Object.entries(report.builds)) {
    console.log([
      build.padEnd(21),
      String(row.requests).padStart(8),
      String(row.results).padStart(8),
      String(row.latencyMs.p50 ?? '-').padStart(6),
      String(row.latencyMs.p90 ?? '-').padStart(6),
      String(row.candidates.avg ?? '-').padStart(8),
      String(row.tokens.input).padStart(8),
      String(row.tokens.output).padStart(7),
      String(row.tokens.cacheRead).padStart(10),
      String(row.cacheReadShare ?? '-').padStart(11),
      String(row.usageMissing).padStart(8),
    ].join('  '))
  }
  console.log(`total: ${report.total.requests} requests, ${report.total.results} results, p50 ${report.total.latencyMs.p50 ?? '-'} ms, p90 ${report.total.latencyMs.p90 ?? '-'} ms`)
}
