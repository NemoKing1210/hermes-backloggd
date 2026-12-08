import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { compareLocales, flatten } from './lib/i18n-parity.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const DIR = `${ROOT}/locales/`

function load() {
  const catalogs = {}
  for (const file of readdirSync(DIR).filter((name) => name.endsWith('.json'))) {
    const locale = file.replace('.json', '')
    catalogs[locale] = JSON.parse(readFileSync(`${DIR}${file}`, 'utf8'))
  }
  return catalogs
}

const catalogs = load()
const diff = compareLocales(catalogs)
const report = process.argv.includes('--report')

if (report) {
  const base = flatten(catalogs.en)
  for (const [locale, catalog] of Object.entries(catalogs).sort()) {
    const flat = flatten(catalog)
    const shared = [...base.keys()].filter((key) => flat.has(key))
    const translated = shared.filter((key) => flat.get(key) !== base.get(key)).length
    const pct = shared.length ? Math.round((translated / base.size) * 100) : 0
    console.log(
      `${locale.padEnd(8)} ${String(translated).padStart(4)}/${base.size} keys differ from English (${pct}%)`,
    )
  }
  process.exit(0)
}

const problems = []
for (const [locale, keys] of Object.entries(diff.missing)) {
  problems.push(`${locale}: missing ${keys.length} keys\n  ${keys.join('\n  ')}`)
}
for (const [locale, keys] of Object.entries(diff.extra)) {
  problems.push(`${locale}: ${keys.length} unknown keys\n  ${keys.join('\n  ')}`)
}
for (const item of diff.placeholderMismatch) {
  problems.push(
    `${item.locale}: ${item.key} placeholders {${item.expected.join('},{')}} != {${item.actual.join('},{')}}`,
  )
}

if (problems.length) {
  console.error(problems.join('\n\n'))
  console.error(`\ni18n: ${problems.length} problem(s)`)
  process.exit(1)
}

console.log(
  `i18n: ${Object.keys(catalogs).length} locales in sync (${flatten(catalogs.en).size} keys)`,
)
