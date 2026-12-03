// Renders the SVG sources of one or more category folders to a PNG contact sheet, for a visual review.
// Usage: node tools/contact-sheet.mjs <out.png> <svg folder> [<svg folder> ...]
// Each icon shows at 16, 24 and 48 px in the duotone tone, the current-colour tone and the dark theme.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const [out, ...folders] = process.argv.slice(2)
const files = folders.flatMap((folder) => statSync(folder).isDirectory()
  ? readdirSync(folder).filter((file) => file.endsWith('.svg')).toSorted((left, right) => left.localeCompare(right, 'en')).map((file) => join(folder, file))
  : [folder])

const inner = (file) => readFileSync(file, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
const icon = (body, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24">${body}</svg>`
const cell = (file) => {
  const body = inner(file)

  return `<div class="cell"><div class="row duo">${icon(body, 16)}${icon(body, 24)}${icon(body, 48)}</div>
  <div class="row cur">${icon(body, 24)}</div><div class="row dark duo">${icon(body, 24)}${icon(body, 48)}</div><span>${basename(file, '.svg')}</span></div>`
}

const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:16px;font:11px system-ui;background:#f4f3f6;display:grid;grid-template-columns:repeat(8,1fr);gap:10px}
.cell{background:#fff;border-radius:8px;padding:8px;display:flex;flex-direction:column;gap:6px;align-items:center}
.row{display:flex;gap:8px;align-items:center;justify-content:center;border-radius:6px;padding:4px 6px}
.dark{background:#16141b}
.p{fill:var(--p)}.s{fill:var(--s)}.pk{fill:none;stroke:var(--p);stroke-linecap:round;stroke-linejoin:miter;stroke-miterlimit:8}
.sk{fill:none;stroke:var(--s);stroke-linecap:round;stroke-linejoin:miter;stroke-miterlimit:8}
.duo{--p:#6f2fda;--s:#e1dde7}.dark.duo{--p:#a47bf0;--s:#2b2240}
.cur{color:#3a3744;--p:currentColor;--s:color-mix(in oklab,currentColor 18%,transparent)}
span{color:#555}
</style>${files.map((file) => cell(file)).join('')}`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1400, height: 800 }, deviceScaleFactor: 1 })
await page.setContent(html)
await page.screenshot({ path: out, fullPage: true })
await browser.close()
console.log(`Rendered ${String(files.length)} icons to ${out}`)
