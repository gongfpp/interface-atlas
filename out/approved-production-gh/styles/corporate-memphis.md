# 企业孟菲斯 / Corporate Memphis

> 风格 · `id: corporate-memphis`

用扁平抽象人形与受限纯色表示「友好大厂」的插画视觉语言：小头长肢、无面部细节、 紫黄桃等有限色板，圆润色块构图。生产成本低、人人可画，也因此高度同质。

**别名:** 企业孟菲斯 · 大厂插画风 · 蓝色小人插画 · 长手长脚扁平小人 · 科技公司插画风 · Alegria · Big Tech illustration · flat blob people

**分类:** Style / Visual Language

## 适用场景

- SaaS、工具类产品的空状态、引导页、营销插画，需要无攻击性的友好感
- 多人多地协作维护插画系统，要求画风可复制
- 要传达包容、协作、普惠的抽象价值观

## 不适用场景

- 品牌需要独特记忆点，同质化插画会让产品淹没在大厂语汇里
- 高端、奢侈、手作、严肃议题，扁平小人撑不起重量
- 用插画传达具体产品功能，抽象人形说不清细节

## 常见形式

- **经典人形** (Memphis people) — 小头长肢扁平小人，动作夸张，常配紫黄桃
- **抽象色块** (Abstract shapes) — 无人物，只用圆角矩形、圆点与弧线色块
- **渐变扁平** (Gradient flat) — 扁平形体加双色渐变，比纯色多一层柔光

## 开发规格

- **typography:** 几何无衬线中粗字，宽松行距
- **color:** 紫 #7B61FF × 黄 #FAD141 × 桃 #F48196，肤色非写实
- **border:** 无描边，色块直接相接
- **shadow:** 无阴影，纯平涂
- **spacing:** 大留白，插画与文案左右分栏
- **motion:** 150–200ms 的平涂色切换，无位移
- **states:** hover 换用相邻色块；focus 用紫色 2px 可见外框；active 换深色平涂；disabled 降不透明；error 用桃粉平涂

## 实现要点

**CSS:** `border-radius: 999px` `background: #7B61FF` `clip-path: ellipse()` `fill (SVG)` `no box-shadow`

插画用 SVG 或纯色块拼装：头是正圆，躯干圆角矩形，四肢是加粗圆头线条（stroke-linecap: round）。 色板锁 3～5 色，肤色用蓝 紫 绿等非写实色表示包容。禁止描边渐变阴影，全部纯色平涂。 UI 部件同源：大圆角胶囊按钮、无边框卡片、留白充足。深色模式换深底但保留同一组高饱和色。

## 交给 Agent 的任务 Prompt

```text
以 /styles/corporate-memphis/ 为整页入口。标题表达：BUILD IT TOGETHER；页面气质：好的界面，是一起完成的。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title title" "notes art prompt" "notes controls prompt" "notes variants variants"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 经典人形、抽象色块、渐变扁平，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 180ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

先核对设计稿的构图、比例、字体、素材、组件和交互，再修改代码。不要把生成图当成可点击网页或实机截图；素材不含伪按钮与伪文字。验证首页始终可见可点、弹层历史、编辑保留、复制失败、键盘、移动端溢出与减少动态效果。使用 tests/atlas-pages.spec.mjs 保存真实浏览器截图与操作结果，报告未达成项。
```

### 其余层级 Prompt

**Basic:** 用企业孟菲斯风格（Corporate Memphis）设计界面：扁平抽象小人、长手长肢、紫黄桃有限色板、圆润色块。

**Design:** 企业孟菲斯设计规范：主紫 #7B61FF、辅黄 #FAD141、桃粉 #F48196、点缀青 #14C88C，肤色用 #86CCCA 类非写实色； 插画纯平涂无描边无阴影；标题几何无衬线（Poppins / Nunito 类），中粗即可不要压迫感； 按钮全胶囊，卡片无边框靠底色分区；大留白、插画占 hero 40%～60%； 深色模式深紫黑底，色块饱和度保持。

**Implementation:** 以 /styles/corporate-memphis/ 为整页入口。标题表达：BUILD IT TOGETHER；页面气质：好的界面，是一起完成的。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title title" "notes art prompt" "notes controls prompt" "notes variants variants"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 经典人形、抽象色块、渐变扁平，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 180ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

## 相关概念

- [flat-design](/interface-atlas-web/styles/flat-design) — 相似概念
- [memphis](/interface-atlas-web/styles/memphis) — 替代方案
- [organic](/interface-atlas-web/styles/organic) — 替代方案
- [empty-state](/interface-atlas-web/patterns/empty-state) — 搭配使用
- [onboarding-tour](/interface-atlas-web/patterns/onboarding-tour) — 搭配使用
- [card](/interface-atlas-web/components/card) — 影响组件

## 容易混淆

- [memphis](/interface-atlas-web/styles/memphis) — 企业孟菲斯是 2017 后的扁平人形插画；孟菲斯是 1980s 米兰的波点波浪撞色家具语汇。

## Sources

- [Wikipedia — Corporate Memphis](https://en.wikipedia.org/wiki/Corporate_Memphis)
- [Wikipedia — Flat design](https://en.wikipedia.org/wiki/Flat_design)

---

JSON: `/interface-atlas-web/api/concept/styles/corporate-memphis.json` · 站点: /interface-atlas-web/styles/corporate-memphis
