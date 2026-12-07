import { chromium } from '@playwright/test'
const BASE = 'https://gongfpp.github.io/interface-atlas-web'
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' })).newPage()
for (const url of process.argv.slice(2)) {
  await p.goto(BASE + url, { waitUntil: 'load', timeout: 45000 })
  await p.waitForTimeout(2000)
  const rows = await p.evaluate(() => {
    const out = []
    const walk = (el, d) => {
      if (d > 3) return
      const r = el.getBoundingClientRect()
      if (r.height < 40) return
      out.push({ d, tag: el.tagName.toLowerCase(), id: el.id, cls: typeof el.className === 'string' ? el.className.slice(0, 60) : '', y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width), x: Math.round(r.left) })
      for (const c of el.children) walk(c, d + 1)
    }
    walk(document.body, 0)
    return out
  })
  console.log('===', url)
  for (const r of rows) console.log('  ' + '  '.repeat(r.d) + `<${r.tag} id=${r.id} class="${r.cls}"> x=${r.x} y=${r.y} w=${r.w} h=${r.h}`)
}
await b.close()
