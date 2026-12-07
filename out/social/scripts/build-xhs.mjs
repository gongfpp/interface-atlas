// 界面图谱 · 小红书 3:4 图文卡片生成（1080x1440）
// 用法：node out/social/scripts/build-xhs.mjs
import { chromium } from '@playwright/test'
import { mkdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const RAW = path.join(ROOT, 'raw')
const WORK = path.join(ROOT, '_cards')
const OUT = path.join(ROOT, 'xhs')

const GRASS = `<svg viewBox="0 0 44 40" fill="none" aria-hidden="true">
  <path d="M13 38C13 27 8.5 17 2 9c9.5 2.5 15 9.5 15 20.5V38" fill="#7C8F52"/>
  <path d="M22 38c0-13 4-23.5 12-32-1 12-4.5 21-12 32Z" fill="#B4441F"/>
  <path d="M22 38c0-8.5 4.5-15 12.5-19.5C33 26 28.5 32 22 38Z" fill="#7C8F52"/>
</svg>`

const CSS = `
  @page { margin: 0 }
  * { box-sizing: border-box; margin: 0; padding: 0 }
  body { width: 1080px; height: 1440px; overflow: hidden; background: #FAFAF7; color: #17150F;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased }
  .serif { font-family: "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", Georgia, serif }
  .card { position: relative; width: 1080px; height: 1440px; padding: 62px 66px 0; display: flex; flex-direction: column }
  .card::before { content: ""; position: absolute; inset: 0; background:
    radial-gradient(1100px 520px at 88% -8%, #F6E8E1 0%, rgba(246,232,225,0) 62%),
    radial-gradient(760px 420px at -10% 104%, #EFF1E6 0%, rgba(239,241,230,0) 60%);
    z-index: 0; pointer-events: none }
  .card > * { position: relative; z-index: 1 }
  .topbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 30px }
  .wordmark { font-size: 25px; letter-spacing: .04em; font-weight: 600 }
  .wordmark em { font-style: normal; color: #6E695F; font-weight: 400; font-size: 21px; letter-spacing: .06em; margin-left: 12px }
  .mark { width: 46px; height: 42px }
  .eyebrow { font-size: 19px; letter-spacing: .3em; color: #B4441F; font-weight: 600; text-transform: uppercase; margin-bottom: 22px }
  h1 { font-size: 82px; line-height: 1.16; letter-spacing: -.015em; font-weight: 600 }
  h1.sm { font-size: 68px }
  h1 .hi { color: #B4441F }
  .sub { margin-top: 26px; font-size: 28px; line-height: 1.72; color: #57534A; max-width: 900px }
  .body { flex: 1; display: flex; flex-direction: column; min-height: 0 }
  .footer { height: 108px; display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid #E5E2DA; font-size: 22px; color: #6E695F }
  .who { display: flex; align-items: center; gap: 14px; font-size: 25px; color: #17150F; font-weight: 600 }
  .who .mark { width: 38px; height: 35px }
  .url { font-family: "SF Mono", Menlo, monospace; font-size: 19px; letter-spacing: .01em }
  .shot { border: 1px solid #E5E2DA; border-radius: 20px; overflow: hidden; background: #fff;
    box-shadow: 0 30px 70px rgba(23,21,15,.13), 0 4px 12px rgba(23,21,15,.05) }
  .shot img { display: block; width: 100%; height: 100%; object-fit: cover }
  .chrome { height: 44px; background: #F3F1EA; border-bottom: 1px solid #E5E2DA; display: flex; align-items: center; gap: 10px; padding: 0 18px }
  .dot { width: 11px; height: 11px; border-radius: 50%; background: #D8D4C8 }
  .dot.r { background: #E9A79A } .dot.y { background: #E8D19A } .dot.g { background: #AFC7A0 }
  .taburl { margin-left: 14px; font-size: 17px; color: #6E695F; background: #fff; border-radius: 8px;
    padding: 5px 16px; flex: 1; font-family: "SF Mono", Menlo, monospace; overflow: hidden; white-space: nowrap }
  .frame { flex: 1; min-height: 0; display: flex; flex-direction: column }
  .cap { margin-top: 18px; font-size: 21px; color: #6E695F; line-height: 1.6 }
  .cap b { color: #B4441F; font-weight: 600 }
  .grid2 { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 22px; min-height: 0 }
  .grid3 { flex: 1; display: grid; grid-template-rows: repeat(3, 1fr); gap: 20px; min-height: 0 }
  .cell { display: flex; flex-direction: column; min-height: 0 }
  .cell .shot { flex: 1; min-height: 0 }
  .cell .lbl { margin-top: 14px; font-size: 21px; color: #57534A }
  .cell .lbl b { color: #B4441F }
  .qa { font-size: 23px; color: #6E695F }
  .rows { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 0 }
  .row { display: flex; align-items: baseline; gap: 24px; padding: 24px 0; border-bottom: 1px solid #E5E2DA }
  .row:first-child { border-top: 1px solid #E5E2DA }
  .row .n { width: 118px; font-size: 44px; font-weight: 600; color: #B4441F; font-family: "Songti SC", serif }
  .row .t { flex: 1; font-size: 30px; font-weight: 600 }
  .row .d { font-size: 21px; color: #6E695F; text-align: right; max-width: 380px }
  .pills { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px }
  .pill { border: 1px solid #CFCCC2; border-radius: 999px; padding: 10px 22px; font-size: 22px; color: #57534A; background: #fff }
  .mono { font-family: "SF Mono", Menlo, monospace }
  .addr { margin-top: 30px; display: inline-flex; align-items: center; gap: 14px; border: 1px solid #B4441F;
    color: #B4441F; border-radius: 999px; padding: 16px 34px; font-size: 27px; font-weight: 600; align-self: flex-start }
  .kpis { display: flex; gap: 14px; margin-top: 34px; flex-wrap: wrap }
  .kpi { border: 1px solid #E5E2DA; background: #fff; border-radius: 16px; padding: 18px 26px }
  .kpi b { display: block; font-size: 40px; color: #B4441F; font-family: "Songti SC", serif; line-height: 1.1 }
  .kpi span { font-size: 20px; color: #57534A }
`

const pages = (url, sel) => sel ? `${url}` : url

function shot(src, { h = '100%', pos = 'top', chrome = null, style = '' } = {}) {
  return `<div class="shot" style="height:${h};${style}">
    ${chrome ? `<div class="chrome"><i class="dot r"></i><i class="dot y"></i><i class="dot g"></i><div class="taburl">${chrome}</div></div>` : ''}
    <img src="../raw/${src}" style="object-position:${pos};${chrome ? 'height:calc(100% - 44px)' : ''}">
  </div>`
}

const shell = (inner, footerLeft = 'watch') => `<div class="card">
  <div class="topbar">
    <div class="wordmark">界面图谱<em>Interface Atlas</em></div>
    <div class="mark">${GRASS}</div>
  </div>
  ${inner}
  <div class="footer">
    <div class="who"><div class="mark">${GRASS}</div>城下秋草</div>
    <div>${footerLeft}</div>
  </div>
</div>`

const CARDS = [
  ['00-cover', shell(`
    <div class="eyebrow">A Field Guide to Digital Interfaces</div>
    <h1 class="serif">看见好设计，<br><span class="hi">也看懂好设计</span>。</h1>
    <p class="sub">从「这个叫什么」到「我也能实现」：165 个前端设计概念，能口语搜、能亲手点、能直接交给 AI。</p>
    <div class="body" style="padding-top:38px">
      <div class="grid2" style="grid-template-rows:1fr 1fr">
        <div class="cell">${shot('01-home-hero.png', { pos: 'top' })}</div>
        <div class="cell">${shot('13-style-neo.png', { pos: 'top' })}</div>
        <div class="cell">${shot('40-gallery-search-bar.png', { pos: 'top' })}</div>
        <div class="cell">${shot('12-style-glass.png', { pos: 'top' })}</div>
      </div>
      <div class="pills">
        <span class="pill">风格 25</span><span class="pill">组件 46</span><span class="pill">交互模式 21</span>
        <span class="pill">动效 23</span><span class="pill">页面 26</span><span class="pill">基础 18</span>
        <span class="pill">无障碍 6</span><span class="pill">灵感图库 40 张</span>
      </div>
    </div>`, 'gongfpp.github.io/interface-atlas-web')],

  ['01-search-colloquial', shell(`
    <div class="eyebrow">01 / Speak it out loud</div>
    <h1 class="serif">「加载的时候<br>灰色一闪一闪」<br><span class="hi">也能搜到</span>。</h1>
    <div class="body" style="padding-top:34px">
      ${shot('07-search-skeleton.png', { pos: 'center', chrome: '界面图谱 · 搜索 /search?q=加载的时候灰色一闪一闪' })}
      <p class="cap">口语描述 → 命中专业术语<b>骨架屏 Skeleton Loading</b>，还会顺带给出相关的下拉刷新、无限滚动、懒加载。</p>
    </div>`, '01 / 口语搜索')],

  ['02-three-queries', shell(`
    <div class="eyebrow">02 / Don't know the name</div>
    <h1 class="sm serif">说不清的名字，<br>搜一下就知道。</h1>
    <div class="body">
      <div class="rows" style="flex:none;margin-top:22px">
        <div class="row" style="padding:19px 0"><span class="n" style="font-size:26px;width:auto;flex:1;color:#17150F;font-family:inherit;font-weight:600">「卡片鼠标放上去浮起来」</span><span class="t" style="color:#B4441F;flex:none">Hover Lift</span></div>
        <div class="row" style="padding:19px 0"><span class="n" style="font-size:26px;width:auto;flex:1;color:#17150F;font-family:inherit;font-weight:600">「Mac 那种快捷搜索框」</span><span class="t" style="color:#B4441F;flex:none">Command Palette</span></div>
        <div class="row" style="padding:19px 0"><span class="n" style="font-size:26px;width:auto;flex:1;color:#17150F;font-family:inherit;font-weight:600">「苹果那种透明玻璃效果」</span><span class="t" style="color:#B4441F;flex:none">Glassmorphism</span></div>
      </div>
      <div style="flex:1;min-height:0;padding-top:26px">${shot('08-search-hover-lift.png', { pos: 'center', chrome: '口语描述 → 关键词 / Alias / 标签加权匹配' })}</div>
    </div>`, '02 / 口语 → 术语')],

  ['03-scale', shell(`
    <div class="eyebrow">03 / What's inside</div>
    <h1 class="sm serif">165 个概念，<br>8 个大类。</h1>
    <div class="body">
      <div class="rows">
        <div class="row"><span class="n">25</span><span class="t">风格 Styles</span><span class="d">每种视觉语言一个完整迷你网页</span></div>
        <div class="row"><span class="n">46</span><span class="t">组件 Components</span><span class="d">Live Demo + 多框架命名对照</span></div>
        <div class="row"><span class="n">21</span><span class="t">交互模式 Patterns</span><span class="d">解决某类交互问题的方法与取舍</span></div>
        <div class="row"><span class="n">23</span><span class="t">动效 Motion</span><span class="d">真在跑，带播放器与前后对比</span></div>
        <div class="row"><span class="n">26</span><span class="t">页面 Pages</span><span class="d">页面类型的结构拆解与布局变体</span></div>
        <div class="row"><span class="n">18+6</span><span class="t">基础 / 无障碍</span><span class="d">字号、间距、层级、焦点环…</span></div>
      </div>
      <p class="cap">每个条目都有：中英名称 / 别名（含口语） / 定义 / 什么时候用 / <b>什么时候不该用</b> / 易混淆辨析。</p>
    </div>`, '03 / 内容规模')],

  ['04-styles', shell(`
    <div class="eyebrow">04 / Styles</div>
    <h1 class="sm serif">25 种风格，<br>每种都是能跑的真页面。</h1>
    <p class="sub" style="font-size:25px">不是换色，是按那个风格重新设计形态与交互。</p>
    <div class="body" style="padding-top:30px">
      <div class="grid2" style="grid-template-rows:1fr 1fr">
        <div class="cell">${shot('13-style-neo.png', { pos: 'top', chrome: 'neobrutalism / 设计样张' })}</div>
        <div class="cell">${shot('14-style-vaporwave.png', { pos: 'top', chrome: 'vaporwave / 设计样张' })}</div>
        <div class="cell">${shot('12-style-glass.png', { pos: 'top', chrome: 'glassmorphism / 设计样张' })}</div>
        <div class="cell">${shot('15-style-pixel.png', { pos: 'top', chrome: 'pixel-art / 设计样张' })}</div>
      </div>
    </div>`, '04 / 风格库')],

  ['05-components', shell(`
    <div class="eyebrow">05 / Component Lab</div>
    <h1 class="sm serif">46 个组件<br>× 8 套风格<br>= <span class="hi">368 套变体</span>。</h1>
    <p class="sub" style="font-size:25px">每个都能在浏览器里点：保存、重试、禁用、加载态，全是真的。</p>
    <div class="body" style="padding-top:28px">
      ${shot('19-component-button.png', { pos: 'top', chrome: 'components/button — 交互实验室' })}
    </div>`, '05 / 组件实验室')],

  ['06-motion', shell(`
    <div class="eyebrow">06 / Motion</div>
    <h1 class="sm serif">动效不是 GIF，<br><span class="hi">是真在跑</span>。</h1>
    <p class="sub" style="font-size:25px">播放 / 重播 / 慢速 / 前后对比，23 种动效都能当场看。</p>
    <div class="body" style="padding-top:28px">
      <div class="grid2">
        <div class="cell">${shot('28-motion-hover-lift.png', { pos: 'center' })}<div class="lbl">悬浮上浮</div></div>
        <div class="cell">${shot('30-motion-confetti.png', { pos: 'center' })}<div class="lbl">彩带庆祝</div></div>
        <div class="cell">${shot('31-motion-number.png', { pos: 'center' })}<div class="lbl">数字滚动</div></div>
        <div class="cell">${shot('29-motion-ripple.png', { pos: 'center' })}<div class="lbl">点击涟漪</div></div>
      </div>
    </div>`, '06 / 动效')],

  ['07-pages', shell(`
    <div class="eyebrow">07 / Pages</div>
    <h1 class="sm serif">先拆结构，<br>再谈好不好看。</h1>
    <p class="sub" style="font-size:25px">26 种页面类型：仪表盘、聊天、结算、定价、404、帮助中心…</p>
    <div class="body" style="padding-top:28px">
      ${shot('32-page-dashboard.png', { pos: 'top', chrome: 'pages/dashboard — 侧栏仪表盘' })}
    </div>`, '07 / 页面结构')],

  ['08-foundation', shell(`
    <div class="eyebrow">08 / Foundation & A11y</div>
    <h1 class="sm serif">那些没人教、<br>但天天在用的基础。</h1>
    <p class="sub" style="font-size:25px">字号阶梯、间距、层级、栅格、断点、触控目标、动效时长，还有焦点环与减弱动效。</p>
    <div class="body" style="padding-top:28px">
      <div class="grid2">
        <div class="cell">${shot('36-foundation-type-scale.png', { pos: 'top' })}<div class="lbl">字号阶梯</div></div>
        <div class="cell">${shot('39-a11y-focus-ring.png', { pos: 'top' })}<div class="lbl">焦点环</div></div>
        <div class="cell">${shot('37-foundation-spacing.png', { pos: 'top' })}<div class="lbl">间距刻度</div></div>
        <div class="cell">${shot('38-foundation-elevation.png', { pos: 'top' })}<div class="lbl">层级 Elevation</div></div>
      </div>
    </div>`, '08 / 基础 · 无障碍')],

  ['09-prompt', shell(`
    <div class="eyebrow">09 / Hand it to your AI</div>
    <h1 class="sm serif">选好方案，<br><span class="hi">直接复制成 Prompt</span>。</h1>
    <p class="sub" style="font-size:25px">提示词里带着你刚选的形式、风格与验收要求，粘进 Cursor 就能开工。</p>
    <div class="body" style="padding-top:28px">
      ${shot('17-style-prompts.png', { pos: 'top', chrome: '四层 Prompt · 交给 AI' })}
    </div>`, '09 / 交给 AI')],

  ['10-machine', shell(`
    <div class="eyebrow">10 / Machine readable</div>
    <h1 class="sm serif">也给 AI<br>留了一份入口。</h1>
    <div class="body">
      <div class="rows">
        <div class="row"><span class="n">01</span><span class="t mono">/llms.txt</span><span class="d">站点索引，给大模型看的目录</span></div>
        <div class="row"><span class="n">02</span><span class="t mono">/llms-full.txt</span><span class="d">全库内容文本镜像</span></div>
        <div class="row"><span class="n">03</span><span class="t mono">/api/terms.json</span><span class="d">165 个条目打包成一份 JSON</span></div>
        <div class="row"><span class="n">04</span><span class="t mono">/&lt;type&gt;/&lt;id&gt;.md</span><span class="d">每个概念一个 Markdown 镜像</span></div>
      </div>
      <p class="cap">不用接 API、不用配 key，静态站直接读。</p>
    </div>`, '10 / 机器可读层')],

  ['11-gallery', shell(`
    <div class="eyebrow">11 / Gallery</div>
    <h1 class="sm serif">40 张<br>设计参考图集。</h1>
    <p class="sub" style="font-size:25px">5 套方向 × 每套 8 张，每套都附上可复现的生图 Prompt。</p>
    <div class="body" style="padding-top:28px">
      ${shot('41-gallery-menu.png', { pos: 'top', chrome: 'gallery/menu-dropdown — 参考图集' })}
    </div>`, '11 / 灵感图库')],

  ['12-open', shell(`
    <div class="eyebrow">12 / Open & Free</div>
    <h1 class="serif">免费、不用登录，<br><span class="hi">打开就能用</span>。</h1>
    <p class="sub">静态站，无后端、无数据库、无 API key。<br>中文默认，英文在 /en/ 下完整镜像。</p>
    <div class="body" style="padding-top:34px">
      <div class="kpis">
        <div class="kpi"><b>165</b><span>概念条目</span></div>
        <div class="kpi"><b>397</b><span>可访问页面</span></div>
        <div class="kpi"><b>0</b><span>登录门槛</span></div>
        <div class="kpi"><b>AGPL</b><span>开源</span></div>
      </div>
      <div style="margin-top:44px">${shot('01-home-hero.png', { pos: 'top', chrome: 'gongfpp.github.io/interface-atlas-web' })}</div>
      <div class="addr">gongfpp.github.io/interface-atlas-web</div>
    </div>`, '12 / 开始用')],
]

await rm(WORK, { recursive: true, force: true })
await mkdir(WORK, { recursive: true })
await mkdir(OUT, { recursive: true })

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1440 }, deviceScaleFactor: 2, locale: 'zh-CN' })
const page = await ctx.newPage()

for (const [name, html] of CARDS) {
  const file = path.join(WORK, `${name}.html`)
  await writeFile(file, `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${html}</body></html>`)
  await page.goto('file://' + file)
  await page.evaluate(() => document.fonts?.ready)
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(OUT, `${name}.png`) })
  console.log('ok', name)
}
await browser.close()
