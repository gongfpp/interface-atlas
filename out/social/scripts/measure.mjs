import { chromium } from '@playwright/test'
const BASE = 'https://gongfpp.github.io/interface-atlas-web'
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' })).newPage()
const urls = ['/styles/neobrutalism/','/styles/aurora/','/components/card/','/motion/confetti/','/motion/ripple/','/pages/dashboard/','/pages/chat/','/foundation/type-scale/','/a11y/focus-ring/','/gallery/search-bar/','/board/','/compare/overlay-container/','/tasks/identify/','/tasks/forms/','/patterns/empty-state/','/components/command-palette/','/styles/pixel-art/','/styles/vaporwave/']
for (const url of urls) {
  await p.goto(BASE + url, { waitUntil: 'load', timeout: 45000 })
  await p.waitForTimeout(1800)
  const r = await p.evaluate(() => {
    const pick = (sel) => { const e = document.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top + scrollY), Math.round(b.width), Math.round(b.height)] }
    return { h: document.body.scrollHeight, hero: pick('main > section'), pg: pick('#playground'), v: pick('#variants'), pr: pick('#prompts'), grid: pick('main .grid') }
  })
  console.log(url, JSON.stringify(r))
}
await b.close()
