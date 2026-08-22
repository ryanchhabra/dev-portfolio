// Guards two things that silently break prototypes:
//  1. a CSS selector in a style that isn't scoped under its `.p-<slug>` root
//  2. a prototype reusing a class name the shell owns (these cascade in, since
//     all stylesheets share one document)
import fs from 'node:fs'
import path from 'node:path'

const root = path.join(import.meta.dirname, '..')
const stylesDir = path.join(root, 'src/styles')
const shellCss = fs.readFileSync(path.join(root, 'src/shell/shell.css'), 'utf8')

// class names the shell defines with a *bare* (unqualified) selector
const shellBare = new Set(
  [...shellCss.matchAll(/(^|[,}\s])\.([a-zA-Z][\w-]*)/g)].map((m) => m[2]),
)

let problems = 0

for (const dir of fs.readdirSync(stylesDir)) {
  const slug = dir.replace(/^\d+-/, '')
  const rootClass = `.p-${slug}`
  const cssPath = path.join(stylesDir, dir, 'style.css')
  const tsxPath = path.join(stylesDir, dir, 'index.tsx')
  if (!fs.existsSync(cssPath)) continue

  const css = fs.readFileSync(cssPath, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const unscoped = new Set()
  for (const m of css.matchAll(/(^|[};])\s*([^{}@;]+?)\s*\{/g)) {
    const prelude = m[2].trim()
    if (!prelude || prelude.startsWith('@')) continue
    if (/^(from|to|\d+%)(\s*,\s*(from|to|\d+%))*$/.test(prelude)) continue
    for (const sel of prelude.split(',')) {
      const s = sel.trim()
      if (s && !s.startsWith(rootClass)) unscoped.add(s)
    }
  }
  if (unscoped.size) {
    problems++
    console.log(`\n[unscoped] ${dir} — selectors not under ${rootClass}:`)
    for (const s of unscoped) console.log('   ', s)
  }

  if (fs.existsSync(tsxPath)) {
    const tsx = fs.readFileSync(tsxPath, 'utf8')
    const used = new Set()
    for (const m of tsx.matchAll(/className=["`]([^"`{]+)["`]/g)) {
      m[1].split(/\s+/).forEach((c) => c && used.add(c))
    }
    const clash = [...used].filter((c) => shellBare.has(c))
    if (clash.length) {
      problems++
      console.log(`\n[collision] ${dir} reuses shell-owned class name(s): ${clash.join(', ')}`)
    }
  }
}

console.log(problems ? `\n${problems} problem(s) found.` : '\nOK — all styles scoped, no shell class collisions.')
process.exit(problems ? 1 : 0)
