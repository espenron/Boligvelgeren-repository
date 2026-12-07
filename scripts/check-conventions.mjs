// Checks the team's code conventions (see AGENTS.md). Run with: npm run check:conventions
// FEIL = must be fixed before merge. ADVARSEL = think twice, explain it in the PR if you keep it.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const SRC = 'src'
const ALLOWED_TOP_LEVEL = [
  'app',
  'screens',
  'components',
  'data',
  'types',
  'lib',
  'state',
  'styles',
  'assets',
]
const ALLOWED_ROOT_FILES = ['main.tsx', 'vite-env.d.ts']
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+)*$/
const MAX_LINES = 250

const errors = []
const warnings = []

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? [path, ...walk(path)] : [path]
  })
}

for (const path of walk(SRC)) {
  const rel = relative(SRC, path).split(sep).join('/')
  const parts = rel.split('/')
  const name = parts.at(-1)
  const isDir = statSync(path).isDirectory()

  if (parts.length === 1 && isDir && !ALLOWED_TOP_LEVEL.includes(name)) {
    errors.push(
      `${path}: ny toppnivåmappe i src/. Tillatt: ${ALLOWED_TOP_LEVEL.join(', ')}. Avtal nye mapper i teamet.`,
    )
  }
  if (parts.length === 1 && !isDir && !ALLOWED_ROOT_FILES.includes(name)) {
    errors.push(`${path}: filer skal ligge i en mappe under src/, ikke rett i src/.`)
  }
  if (!KEBAB.test(name)) {
    errors.push(`${path}: fil- og mappenavn skal være kebab-case, f.eks. apartment-card.tsx.`)
  }
  if (isDir) continue

  if (/\.(js|jsx)$/.test(name)) errors.push(`${path}: bruk TypeScript (.ts/.tsx), ikke JavaScript.`)
  if (parts[0] === 'components' && parts.length === 2) {
    errors.push(
      `${path}: komponenter skal ligge i en undermappe, f.eks. components/apartments/ eller components/ui/.`,
    )
  }
  if (parts[0] === 'screens' && name.endsWith('.tsx') && !name.endsWith('-screen.tsx')) {
    errors.push(`${path}: skjermfiler skal hete <navn>-screen.tsx.`)
  }
  if (name.endsWith('.css') && !name.endsWith('.module.css') && parts[0] !== 'styles') {
    errors.push(
      `${path}: komponent-CSS skal være CSS Modules (<navn>.module.css). Globale stiler ligger i src/styles/.`,
    )
  }

  if (!/\.(ts|tsx|css)$/.test(name)) continue
  const text = readFileSync(path, 'utf8')
  const lines = text.split('\n')

  lines.forEach((line, i) => {
    const at = `${path}:${i + 1}`
    const code = line.replace(/\/\/.*$/, '')
    if (rel !== 'styles/tokens.css' && /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(code)) {
      errors.push(`${at}: faste farger er bare lov i src/styles/tokens.css. Bruk var(--color-...).`)
    }
    if (/\bfetch\(|axios|XMLHttpRequest|new WebSocket/.test(code)) {
      errors.push(`${at}: ingen nettverkskall. Appen er kun frontend med eksempeldata i src/data/.`)
    }
    if (/:\s*any\b|as any\b|<any>/.test(code)) {
      errors.push(`${at}: ikke bruk any. Lag en type i src/types/.`)
    }
    if (/export default/.test(code)) {
      errors.push(`${at}: bruk navngitt eksport (export function ...), ikke export default.`)
    }
    if (/console\.log/.test(code)) warnings.push(`${at}: fjern console.log før merge.`)
    if (/style=\{\{/.test(code)) warnings.push(`${at}: inline style. Bruk en .module.css-fil hvis mulig.`)
  })

  if (lines.length > MAX_LINES) {
    warnings.push(`${path}: ${lines.length} linjer. Del opp i mindre komponenter (maks ca. ${MAX_LINES}).`)
  }
}

for (const w of warnings) console.log(`ADVARSEL  ${w}`)
for (const e of errors) console.log(`FEIL      ${e}`)
console.log(`\nKonvensjonssjekk: ${errors.length} feil, ${warnings.length} advarsler.`)
process.exit(errors.length > 0 ? 1 : 0)
