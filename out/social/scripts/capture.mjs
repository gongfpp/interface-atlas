// 界面图谱 · 社交素材截图（小红书 3:4 / 公众号宽屏）
// 用法：node out/social/scripts/capture.mjs [recon|final]
import { chromium } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const BASE = process.env.ATLAS_BASE || 'https://gongfpp.github.io/interface-atlas-web'
const ROOT = path.resolve(import.meta.dirname, '..')
const MODE = process.argv[2] || 'recon'

const RECON = [
  ['home', '/'],
  ['search-skeleton', '/search?q=%E5%8A%A0%E8%BD%BD%E7%9A%84%E6%97%B6%E5%80%99%E7%81%B0%E8%89%B2%E4%B8%80%E9%97%AA%E4%B8%80%E9%97%AA'],
  ['explore', '/explore/'],
  ['component-button', '/components/button/'],
  ['component-command-palette', '/components/command-palette/'],
  ['pattern-skeleton', '/patterns/skeleton-loading/'],
  ['style-glassmorphism', '/styles/glassmorphism/'],
  ['style-neobrutalism', '/styles/neobrutalism/'],
  ['style-bento', '/styles/bento-grid/'],
  ['motion-hover-lift', '/motion/hover-lift/'],
  ['page-dashboard', '/pages/dashboard/'],
  ['foundation-type-scale', '/foundation/type-scale/'],
  ['a11y-focus-ring', '/a11y/focus-ring/'],
  ['gallery-search-bar', '/gallery/search-bar/'],
  ['board', '/board/'],
  ['compare-overlay', '/compare/overlay-container/'],
  ['task-identify', '/tasks/identify/'],
]

async function snap(page, url, file) {
  await page.goto(BASE + url, { waitUntil: 'load', timeout: 45000 })
  await page.waitForTimeout(2500)
  await page.evaluate(() => document.fonts?.ready)
  await page.waitForTimeout(400)
  await page.screenshot({ path: file })
}

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  locale: 'zh-CN',
  colorScheme: 'light',
})
const page = await ctx.newPage()
const outDir = path.join(ROOT, MODE === 'recon' ? '_recon' : 'raw')
await mkdir(outDir, { recursive: true })

for (const [name, url] of RECON) {
  try {
    await snap(page, url, path.join(outDir, `${name}.png`))
    console.log('ok', name, url)
  } catch (e) {
    console.log('FAIL', name, url, e.message.split('\n')[0])
  }
}

await browser.close()
