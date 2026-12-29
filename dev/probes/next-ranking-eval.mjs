// Offline, larger-sample ranking/filter check over a local next-message corpus.
// It does not call a model: the real next user message is mixed with deterministic
// distractors, then run through the product's rankCandidates(). This measures
// whether the rules keep and prefer a grounded next step; it does not claim to
// measure model generation quality. See docs/CODEX_PREDICTION_RESEARCH.md.
//
//   node dev/probes/next-ranking-eval.mjs --corpus=dev/probes/corpus/next.jsonl --json
import fs from 'node:fs'

const arg = (name, fallback) => {
  const hit = process.argv.find((value) => value.startsWith(`--${name}=`))
  return hit ? hit.slice(name.length + 3) : fallback
}
const CORPUS = arg('corpus', 'dev/probes/corpus/next.jsonl')
const DISTRACTORS = Math.max(1, Math.min(8, Number(arg('distractors', '2')) || 2))
const JSON_OUT = process.argv.includes('--json')
const { __test } = await import('../../index.js')

const asProductEvent = (entry) => {
  if (entry === null || typeof entry !== 'object' || entry.data !== undefined) return entry
  const text = typeof entry.text === 'string' ? entry.text : ''
  if (text === '') return entry
  const content = [{ type: 'text', text }]
  return entry.type === 'user/message'
    ? { type: entry.type, data: { content } }
    : { type: entry.type, data: { message: { content } } }
}

const rows = fs.readFileSync(CORPUS, 'utf8').split('\n').filter((line) => line.trim() !== '').map((line) => JSON.parse(line))
const cases = rows.filter((row) => typeof row?.expectedTail === 'string' && row.expectedTail.trim() !== '')
const summary = {
  corpus: CORPUS,
  cases: 0,
  distractors: DISTRACTORS,
  expectedKept: 0,
  expectedTop1: 0,
  expectedFiltered: 0,
  echoRejected: 0,
  bareRejected: 0,
  avgCandidates: 0,
  filteredIds: [],
  notTop1Ids: [],
}

let totalCandidates = 0
for (const [index, row] of cases.entries()) {
  const events = (Array.isArray(row.events) ? row.events : []).map(asProductEvent)
  const expected = row.expectedTail.trim()
  const lastAssistant = __test.lastAssistantText(events)
  const lastUser = __test.lastHumanUserText(events)
  const pool = [expected]
  for (let step = 1; step <= DISTRACTORS; step += 1) {
    const other = cases[(index + step * 7 + 3) % cases.length]?.expectedTail?.trim() ?? ''
    if (other !== '' && !pool.includes(other)) pool.push(other)
  }
  const echo = lastAssistant.trim().slice(0, 240)
  if (echo !== '' && !pool.includes(echo)) pool.push(echo)
  if (!pool.includes('继续')) pool.push('继续')
  const ranked = __test.rankCandidates(pool, {
    profile: __test.styleProfile(events),
    lastAssistant,
    lastUser,
    locale: 'zh',
    forced: '',
  })
  summary.cases += 1
  totalCandidates += ranked.length
  if (ranked.includes(expected)) summary.expectedKept += 1
  else {
    summary.expectedFiltered += 1
    summary.filteredIds.push(row.id ?? index)
  }
  if (ranked[0] === expected) summary.expectedTop1 += 1
  else summary.notTop1Ids.push(row.id ?? index)
  if (echo === '' || !ranked.includes(echo)) summary.echoRejected += 1
  if (!ranked.includes('继续')) summary.bareRejected += 1
}
summary.avgCandidates = summary.cases === 0 ? 0 : Number((totalCandidates / summary.cases).toFixed(2))
summary.expectedKeptRate = summary.cases === 0 ? null : Number((summary.expectedKept / summary.cases).toFixed(3))
summary.expectedTop1Rate = summary.cases === 0 ? null : Number((summary.expectedTop1 / summary.cases).toFixed(3))
summary.echoRejectedRate = summary.cases === 0 ? null : Number((summary.echoRejected / summary.cases).toFixed(3))
summary.bareRejectedRate = summary.cases === 0 ? null : Number((summary.bareRejected / summary.cases).toFixed(3))

if (JSON_OUT) console.log(JSON.stringify(summary, null, 2))
else {
  console.log(`corpus: ${summary.corpus}`)
  console.log(`cases: ${summary.cases}  distractors: ${summary.distractors}  avg candidates kept: ${summary.avgCandidates}`)
  console.log(`expected kept: ${summary.expectedKept}/${summary.cases} (${summary.expectedKeptRate})  top1: ${summary.expectedTop1}/${summary.cases} (${summary.expectedTop1Rate})`)
  console.log(`echo rejected: ${summary.echoRejected}/${summary.cases} (${summary.echoRejectedRate})  bare 继续 rejected: ${summary.bareRejected}/${summary.cases} (${summary.bareRejectedRate})`)
  if (summary.filteredIds.length > 0) console.log(`expected filtered: ${summary.filteredIds.join(', ')}`)
  if (summary.notTop1Ids.length > 0) console.log(`expected not top1: ${summary.notTop1Ids.join(', ')}`)
}
