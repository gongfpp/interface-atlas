import { chromium } from '@playwright/test'
import path from 'node:path'
const BASE = 'https://gongfpp.github.io/interface-atlas-web'
const OUT = path.resolve(import.meta.dirname, '../raw')
const q = encodeURIComponent
const shots = [
  ['07-search-skeleton', '加载的时候灰色一闪一闪'],
  ['08-search-hover-lift', '卡片鼠标放上去浮起来'],
  ['09-search-command-palette', 'Mac 那种快捷搜索框'],
  ['10-search-glass', '苹果那种透明玻璃效果'],
  ['07b-search-nav', '导航栏吸顶'],
]
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'zh-CN' })
const p = await ctx.newPage()
for (const [name, query] of shots) {
  await p.goto(`${BASE}/search?q=${q(query)}`, { waitUntil: 'load', timeout: 60000 })
  await p.waitForTimeout(2600)
  await p.evaluate(() => document.fonts?.ready)
  const box = await p.locator('[role="dialog"] > div').first().boundingBox()
  const pad = 26
  await p.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true, clip: { x: box.x - pad, y: box.y - pad, width: box.width + pad * 2, height: box.height + pad * 2 } })
  console.log('ok', name, JSON.stringify(box))
}
await b.close()
