import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
const BASE = 'https://gongfpp.github.io/interface-atlas-web'
const targets = [
  ['fp-button', '/components/button/'],
  ['fp-glass', '/styles/glassmorphism/'],
  ['fp-neo', '/styles/neobrutalism/'],
  ['fp-hover-lift', '/motion/hover-lift/'],
  ['fp-skeleton', '/patterns/skeleton-loading/'],
  ['fp-dashboard', '/pages/dashboard/'],
  ['fp-gallery', '/gallery/search-bar/'],
  ['fp-compare', '/compare/overlay-container/'],
  ['fp-task', '/tasks/identify/'],
]
const out = path.resolve(import.meta.dirname, '../_recon')
await mkdir(out, { recursive: true })
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' })).newPage()
for (const [name, url] of targets) {
  try {
    await p.goto(BASE + url, { waitUntil: 'load', timeout: 45000 })
    await p.waitForTimeout(2200)
    await p.evaluate(() => document.fonts?.ready)
    // 触发懒加载
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)) } window.scrollTo(0, 0) })
    await p.waitForTimeout(1200)
    await p.screenshot({ path: path.join(out, name + '.png'), fullPage: true })
    console.log('ok', name)
  } catch (e) { console.log('FAIL', name, e.message.split('\n')[0]) }
}
await b.close()
