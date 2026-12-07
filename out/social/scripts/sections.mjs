import { chromium } from '@playwright/test'
const BASE = 'https://gongfpp.github.io/interface-atlas-web'
const urls = process.argv.slice(2)
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' })).newPage()
for (const url of urls) {
  await p.goto(BASE + url, { waitUntil: 'load', timeout: 45000 })
  await p.waitForTimeout(2000)
  const info = await p.evaluate(() => {
    const rows = []
    document.querySelectorAll('h2, h3, section[id], [data-section], .lab, main > div').forEach(el => {
      const r = el.getBoundingClientRect()
      const t = (el.textContent || '').trim().slice(0, 40).replace(/\s+/g, ' ')
      if (!t) return
      rows.push({ tag: el.tagName.toLowerCase(), id: el.id || '', cls: (el.className && typeof el.className === 'string' ? el.className.slice(0, 40) : ''), y: Math.round(r.top + window.scrollY), h: Math.round(r.height), t })
    })
    return { h: document.body.scrollHeight, rows }
  })
  console.log('===', url, 'height', info.h)
  for (const r of info.rows) console.log(`  y=${r.y} h=${r.h} ${r.tag}#${r.id} .${r.cls} :: ${r.t}`)
}
await b.close()
