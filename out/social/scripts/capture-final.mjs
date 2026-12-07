// 界面图谱 · 社交素材精修截图（dsf=2）
// 用法：node out/social/scripts/capture-final.mjs
import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const BASE = process.env.ATLAS_BASE || 'https://gongfpp.github.io/interface-atlas-web'
const OUT = path.resolve(import.meta.dirname, '../raw')
const q = (s) => encodeURIComponent(s)

// sel: 元素截图；scroll: 滚动后截视口；full: 整页
const SHOTS = [
  ['home-hero', '/', { sel: 'section.home-hero' }],
  ['home-top', '/', { scroll: 0 }],
  ['home-dark', '/', { scroll: 0, dark: true }],
  ['home-tasks', '/', { sel: 'section.home-tasks' }],
  ['home-sections', '/', { scroll: 1121 }],
  ['home-footer-grid', '/', { scroll: 4010 }],

  ['search-skeleton', `/search?q=${q('加载的时候灰色一闪一闪')}`, { sel: '[role="dialog"]' }],
  ['search-hover-lift', `/search?q=${q('卡片鼠标放上去浮起来')}`, { sel: '[role="dialog"]' }],
  ['search-command-palette', `/search?q=${q('Mac 那种快捷搜索框')}`, { sel: '[role="dialog"]' }],
  ['search-glass', `/search?q=${q('苹果那种透明玻璃效果')}`, { sel: '[role="dialog"]' }],

  ['explore-styles', '/explore/', { scroll: 213 }],
  ['style-glass', '/styles/glassmorphism/', { sel: '#playground' }],
  ['style-neo', '/styles/neobrutalism/', { sel: '#playground' }],
  ['style-vaporwave', '/styles/vaporwave/', { sel: '#playground' }],
  ['style-pixel', '/styles/pixel-art/', { sel: '#playground' }],
  ['style-aurora', '/styles/aurora/', { sel: '#playground' }],
  ['style-prompts', '/styles/glassmorphism/', { sel: '#prompts' }],
  ['style-variants', '/styles/glassmorphism/', { sel: '#variants' }],

  ['component-button', '/components/button/', { sel: '#playground' }],
  ['component-button-variants', '/components/button/', { sel: '#variants' }],
  ['component-cmdk', '/components/command-palette/', { sel: '#playground' }],
  ['component-card', '/components/card/', { sel: '#playground' }],
  ['component-table', '/components/table/', { sel: '#playground' }],
  ['component-toast', '/components/toast/', { sel: '#playground' }],

  ['pattern-skeleton', '/patterns/skeleton-loading/', { sel: '#playground' }],
  ['pattern-empty', '/patterns/empty-state/', { sel: '#playground' }],
  ['pattern-infinite', '/patterns/infinite-scroll/', { sel: '#playground' }],

  ['motion-hover-lift', '/motion/hover-lift/', { sel: '#playground' }],
  ['motion-ripple', '/motion/ripple/', { sel: '#playground' }],
  ['motion-confetti', '/motion/confetti/', { sel: '#playground' }],
  ['motion-number', '/motion/number-counter/', { sel: '#playground' }],

  ['page-dashboard', '/pages/dashboard/', { sel: '#playground' }],
  ['page-chat', '/pages/chat/', { sel: '#playground' }],
  ['page-checkout', '/pages/checkout/', { sel: '#playground' }],
  ['page-pricing', '/pages/pricing/', { sel: '#playground' }],

  ['foundation-type-scale', '/foundation/type-scale/', { sel: '#playground' }],
  ['foundation-spacing', '/foundation/spacing-scale/', { sel: '#playground' }],
  ['foundation-elevation', '/foundation/elevation/', { sel: '#playground' }],
  ['a11y-focus-ring', '/a11y/focus-ring/', { sel: '#playground' }],

  ['gallery-search-bar', '/gallery/search-bar/', { sel: 'main .grid' }],
  ['gallery-menu', '/gallery/menu-dropdown/', { sel: 'main .grid' }],
  ['board', '/board/', { scroll: 0 }],
  ['compare', '/compare/overlay-container/', { sel: 'main' }],
  ['task-identify', '/tasks/identify/', { sel: 'main' }],
  ['task-forms', '/tasks/forms/', { sel: 'main' }],
  ['en-home', '/en/', { scroll: 0 }],
]

await mkdir(OUT, { recursive: true })
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'zh-CN' })
const page = await ctx.newPage()

let cursor = 0
for (const [name, url, spec] of SHOTS) {
  const file = path.join(OUT, `${String(++cursor).padStart(2, '0')}-${name}.png`)
  try {
    if (spec.dark) await page.emulateMedia({ colorScheme: 'dark' })
    else await page.emulateMedia({ colorScheme: 'light' })
    await page.goto(BASE + url, { waitUntil: 'load', timeout: 60000 })
    await page.waitForTimeout(2200)
    await page.evaluate(() => document.fonts?.ready)
    if (spec.sel) {
      const el = page.locator(spec.sel).first()
      await el.waitFor({ state: 'visible', timeout: 15000 })
      await el.scrollIntoViewIfNeeded()
      await page.waitForTimeout(600)
      await el.screenshot({ path: file })
    } else {
      if (spec.scroll) {
        await page.evaluate((y) => window.scrollTo(0, y), spec.scroll)
        await page.waitForTimeout(900)
      }
      await page.screenshot({ path: file })
    }
    console.log('ok', name)
  } catch (e) {
    console.log('FAIL', name, e.message.split('\n')[0])
  }
}
await browser.close()
