// 导出上传用素材：小红书（1080x1440 JPG）+ 公众号（宽 1440 JPG）
import sharp from 'sharp'
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const RAW = path.join(ROOT, 'raw')

// ── 小红书：卡片 → 1080x1440 JPG ───────────────────────────────
const XHS_SRC = path.join(ROOT, 'xhs')
const XHS_OUT = path.join(ROOT, 'xhs-upload')
await mkdir(XHS_OUT, { recursive: true })
const cards = (await readdir(XHS_SRC)).filter((f) => f.endsWith('.png')).sort()
const manifest = []
for (let i = 0; i < cards.length; i++) {
  const dst = `${String(i + 1).padStart(2, '0')}.jpg`
  await sharp(path.join(XHS_SRC, cards[i])).resize(1080, 1440, { fit: 'cover' })
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile(path.join(XHS_OUT, dst))
  manifest.push(`${dst}  ${cards[i]}`)
}
console.log('xhs-upload:\n' + manifest.join('\n'))

// ── 公众号：精选宽图 → 宽 1440 JPG ─────────────────────────────
const GZH = [
  ['01-首页.png', '01-home-hero.png'],
  ['02-首页产品定位.png', '02-home-top.png'],
  ['03-口语搜索-骨架屏.png', '07-search-skeleton.png'],
  ['04-口语搜索-悬停上浮.png', '08-search-hover-lift.png'],
  ['05-从任务进入.png', '04-home-tasks.png'],
  ['06-风格库总览.png', '11-explore-styles.png'],
  ['07-风格演示-玻璃拟态.png', '12-style-glass.png'],
  ['08-风格演示-新粗野主义.png', '13-style-neo.png'],
  ['09-组件实验室-按钮.png', '19-component-button.png'],
  ['10-组件形态与层级.png', '20-component-button-variants.png'],
  ['11-交互模式-骨架屏.png', '25-pattern-skeleton.png'],
  ['12-动效-彩带庆祝.png', '30-motion-confetti.png'],
  ['13-页面-仪表盘.png', '32-page-dashboard.png'],
  ['14-基础-字号阶梯.png', '36-foundation-type-scale.png'],
  ['15-无障碍-焦点环.png', '39-a11y-focus-ring.png'],
  ['16-四层Prompt.png', '17-style-prompts.png'],
  ['17-灵感图库.png', '41-gallery-menu.png'],
  ['18-截图术语对照.png', '44-task-identify.png'],
  ['19-英文镜像.png', '46-en-home.png'],
  ['20-首页横向铺开.png', '05-home-sections.png'],
]
const GZH_OUT = path.join(ROOT, 'gzh')
await mkdir(GZH_OUT, { recursive: true })
for (const [dst, src] of GZH) {
  await sharp(path.join(RAW, src)).resize({ width: 1440 }).jpeg({ quality: 90, chromaSubsampling: '4:4:4' })
    .toFile(path.join(GZH_OUT, dst))
}
console.log(`gzh: ${GZH.length} files`)
