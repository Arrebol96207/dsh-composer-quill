// Synthetic provider-compatibility probe for tool-call history. No user data.
//
//   node dev/probes/tool-history-compat.mjs
//
// Tests whether DeepSeek chat completions accepts an assistant tool_call + tool
// result history when the current request has (1) no tools, (2) tools with a
// simplified parameter schema, or (3) tools with the full schema.
import fs from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const MODEL = process.argv.find((v) => v.startsWith('--model='))?.slice(8) ?? 'deepseek-flash'
const credFile = process.env.DSH_QUILL_CREDENTIALS ?? join(homedir(), '.dsh', '.credentials.yaml')
const credText = fs.readFileSync(credFile, 'utf8')
let key = null
for (const candidate of [...new Set([...credText.matchAll(/(sk-[A-Za-z0-9_-]{16,})/g)].map((m) => m[1]))]) {
  const probe = await fetch('https://api.deepseek.com/v1/models', { headers: { authorization: `Bearer ${candidate}` } })
  if (probe.ok) { key = candidate; break }
}
if (key === null) { console.log('no working key'); process.exit(1) }

const messages = [
  { role: 'system', content: 'You are a coding assistant.' },
  { role: 'user', content: 'Read demo.txt for me.' },
  { role: 'assistant', content: null, tool_calls: [{ id: 'call_1', type: 'function', function: { name: 'read_file', arguments: '{"path":"demo.txt"}' } }] },
  { role: 'tool', tool_call_id: 'call_1', content: 'hello world' },
  { role: 'user', content: 'Predict the user\'s next message in one short line. Reply with plain text.' },
]
const fullSchema = {
  type: 'function',
  function: {
    name: 'read_file',
    description: 'Read a file from the workspace and return its text.',
    parameters: { type: 'object', properties: { path: { type: 'string', description: 'Relative file path' } }, required: ['path'] },
  },
}
const compactSchema = {
  type: 'function',
  function: { name: 'read_file', description: 'Read a file.', parameters: { type: 'object', properties: {} } },
}
const arms = [
  { name: 'no-tools', tools: undefined },
  { name: 'compact-tools', tools: [compactSchema] },
  { name: 'full-tools', tools: [fullSchema] },
]
for (const arm of arms) {
  const body = { model: MODEL, messages, max_tokens: 256, temperature: 0, stream: false, ...(arm.tools ? { tools: arm.tools } : {}) }
  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` }, body: JSON.stringify(body),
    })
    const text = await response.text()
    let preview = text.slice(0, 180).replace(/\s+/g, ' ')
    if (response.ok) {
      try {
        const parsed = JSON.parse(text)
        preview = String(parsed?.choices?.[0]?.message?.content ?? '').slice(0, 120)
      } catch { /* keep raw preview */ }
    }
    console.log(`${arm.name}: HTTP ${response.status} ${preview}`)
  } catch (error) {
    console.log(`${arm.name}: failed ${error?.message ?? error}`)
  }
}
