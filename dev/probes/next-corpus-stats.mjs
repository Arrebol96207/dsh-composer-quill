// Local-only statistics for a next-message corpus: how native-history trimming
// treats real conversations. No model calls and no network.
//
//   node dev/probes/next-corpus-stats.mjs [--corpus=dev/probes/corpus/next.jsonl] [--json]
import fs from 'node:fs'

const arg = (name, fallback) => {
  const hit = process.argv.find((value) => value.startsWith(`--${name}=`))
  return hit ? hit.slice(name.length + 3) : fallback
}
const CORPUS = arg('corpus', 'dev/probes/corpus/next.jsonl')
const JSON_OUT = process.argv.includes('--json')
const { __test } = await import('../../index.js')

const normalizeEvent = (entry) => {
  if (entry === null || typeof entry !== 'object' || entry.data !== undefined) return entry
  const text = typeof entry.text === 'string' ? entry.text : ''
  if (text === '') return entry
  const content = [{ type: 'text', text }]
  return entry.type === 'user/message'
    ? { type: entry.type, data: { content } }
    : { type: entry.type, data: { message: { content } } }
}
const eventText = (event) => {
  const content = event?.type === 'user/message' ? event.data?.content : event.data?.message?.content
  if (typeof content === 'string') return content.trim()
  if (!Array.isArray(content)) return ''
  return content.filter((block) => block?.type === 'text' && typeof block.text === 'string')
    .map((block) => block.text).join('\n').trim()
}
const nativeMessages = (events) => events.flatMap((event) => {
  if (event?.type !== 'user/message' && event?.type !== 'assistant/message') return []
  const text = eventText(event)
  if (text === '') return []
  return [{ role: event.type === 'user/message' ? 'user' : 'assistant', content: [{ type: 'text', text }] }]
})

const rows = fs.readFileSync(CORPUS, 'utf8').split('\n').filter((line) => line.trim() !== '').map((line) => JSON.parse(line))
const stats = {
  cases: 0, trimmed: 0, tooBig: 0, fitsWithoutTrim: 0,
  messages: [], kept: [], dropped: [], rawChars: [], fittedChars: [],
  rawTotalChars: 0, fittedTotalChars: 0,
}
for (const row of rows) {
  const messages = nativeMessages((row.events ?? []).map(normalizeEvent))
  if (messages.length === 0) continue
  const history = { messages, tools: [], toolHistory: undefined }
  const raw = __test.nativeHistorySize(history)
  const fitted = __test.fitNativeHistory(history)
  stats.cases += 1
  stats.messages.push(messages.length)
  stats.rawChars.push(raw.totalChars)
  stats.rawTotalChars += raw.totalChars
  if (fitted === null) {
    stats.tooBig += 1
    continue
  }
  if (fitted.trimmed) stats.trimmed += 1
  else stats.fitsWithoutTrim += 1
  stats.kept.push(fitted.history.messages.length)
  stats.dropped.push(fitted.droppedMessages)
  stats.fittedChars.push(fitted.size.totalChars)
  stats.fittedTotalChars += fitted.size.totalChars
}
const avg = (values) => values.length === 0 ? 0 : Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
const median = (values) => {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}
const summary = {
  corpus: CORPUS,
  cases: stats.cases,
  trimmed: stats.trimmed,
  fitsWithoutTrim: stats.fitsWithoutTrim,
  tooBig: stats.tooBig,
  avgMessages: avg(stats.messages),
  medianMessages: median(stats.messages),
  avgKept: avg(stats.kept),
  avgDropped: avg(stats.dropped),
  avgRawChars: avg(stats.rawChars),
  medianRawChars: median(stats.rawChars),
  avgFittedChars: avg(stats.fittedChars),
  rawTotalChars: stats.rawTotalChars,
  fittedTotalChars: stats.fittedTotalChars,
  savedChars: stats.rawTotalChars - stats.fittedTotalChars,
  budget: __test.NATIVE_HISTORY_MAX_CHARS,
}
if (JSON_OUT) console.log(JSON.stringify(summary, null, 2))
else {
  console.log(`corpus: ${summary.corpus}`)
  console.log(`cases: ${summary.cases}  trimmed: ${summary.trimmed}  fits-without-trim: ${summary.fitsWithoutTrim}  too-big: ${summary.tooBig}`)
  console.log(`messages: avg ${summary.avgMessages}, median ${summary.medianMessages}; kept avg ${summary.avgKept}; dropped avg ${summary.avgDropped}`)
  console.log(`raw chars: avg ${summary.avgRawChars}, median ${summary.medianRawChars}; fitted avg ${summary.avgFittedChars}`)
  console.log(`total chars: ${summary.rawTotalChars} -> ${summary.fittedTotalChars} (saved ${summary.savedChars}, budget ${summary.budget})`)
}
