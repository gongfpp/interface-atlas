# 杂志编辑风 / Editorial

> 风格 · `id: editorial`

把页面当作杂志版面经营的视觉语言：衬线大标题、首字下沉、细分栏、章节 编号与发丝分隔线，图文穿插而节奏如翻页。黑白灰为底、衬线与无衬线搭配， 用版式语言讲故事，而非用装饰堆砌氛围。

**别名:** 杂志编辑风 · 杂志风 · 编辑排版风 · 报刊风格 · 首字下沉那种排版 · 衬线大标题风 · Magazine Layout · Editorial Design

**分类:** Style / Visual Language

## 适用场景

- 内容型产品：长文 数字杂志 作品集 品牌刊物
- 品牌想传达文化质感与文字的尊严
- 图片与文字有明确主次关系的叙事页面

## 不适用场景

- 任务型工具界面，效率优先于阅读体验
- 需要快速扫读的仪表盘与列表
- 团队缺乏排版功底，劣质衬线会暴露无遗

## 常见形式

- **大报风** (Broadsheet) — 报纸多栏密排，黑白摄影与细栏线
- **光面杂志** (Glossy Magazine) — 大图大字留白多，时尚刊物气质
- **数字编辑风** (Digital Editorial) — 网页化改良，衬线标题配现代正文排版

## 开发规格

- **typography:** 斜体衬线大标题 + 衬线正文
- **color:** 暖纸底 #FBF9F4 × 墨色 × 棕色强调
- **border:** 细分割线代替卡片框
- **shadow:** 仅照片卡带轻微投影
- **spacing:** 分栏排版，行距宽松
- **motion:** 150–200ms 的淡入与下划线过渡，克制不弹跳
- **states:** hover 显示下划线并转棕；focus 用墨色点线可见外框；active 下沉一像素；disabled 降为浅灰；error 用棕色强调并加斜体提示

## 实现要点

**CSS:** `font-family: Georgia` `font-variant-numeric: oldstyle-nums` `column-count` `border-top: 1px solid` `text-indent`

字体是主角：标题用高对比衬线（Playfair/Georgia），正文衬线或人文无衬线， 行长控制在 60～75 字符；首字下沉用 float 加 3～4 行高度；分隔只用发丝线 （1px）与留白，配小型大写字母的眉题（letter-spacing 0.15em）；编号用 老式数字。黑白摄影或单色调图片优先，深色模式用暖黑底保持纸感。

## 交给 Agent 的任务 Prompt

```text
以 /styles/editorial/ 为整页入口。标题表达：THE INTERFACE REVIEW；页面气质：好的界面，也能像杂志一样动人。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title title" "notes art variants" "controls prompt prompt"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 大报风、光面杂志、数字编辑风，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 180ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

先核对设计稿的构图、比例、字体、素材、组件和交互，再修改代码。不要把生成图当成可点击网页或实机截图；素材不含伪按钮与伪文字。验证首页始终可见可点、弹层历史、编辑保留、复制失败、键盘、移动端溢出与减少动态效果。使用 tests/atlas-pages.spec.mjs 保存真实浏览器截图与操作结果，报告未达成项。
```

### 其余层级 Prompt

**Basic:** 用杂志编辑风（Editorial）设计界面：衬线大标题、首字下沉、发丝分隔线与 章节编号，像经营杂志版面一样排版内容。

**Design:** 编辑风设计规范：底色纸白 #FAF8F4，文字近黑 #1A1816；标题用高对比衬线 36px+，眉题用小型大写加宽字距；正文衬线 17px/1.75，行长 60～75 字符； 首字下沉 3 行；分隔用 1px 发丝线与章节编号（罗马数字或老式数字）；图片 黑白或单色调；深色模式暖黑底 #17150F 配米白文字。

**Implementation:** 以 /styles/editorial/ 为整页入口。标题表达：THE INTERFACE REVIEW；页面气质：好的界面，也能像杂志一样动人。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title title" "notes art variants" "controls prompt prompt"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 大报风、光面杂志、数字编辑风，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 180ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

## 相关概念

- [swiss-style](/interface-atlas-web/styles/swiss-style) — 相似概念
- [minimalism](/interface-atlas-web/styles/minimalism) — 相似概念
- [documentation](/interface-atlas-web/pages/documentation) — 搭配使用
- [card](/interface-atlas-web/components/card) — 影响组件
- [navbar](/interface-atlas-web/components/navbar) — 影响组件

## Sources

- [Butterick's Practical Typography](https://practicaltypography.com/)
- [Wikipedia — Editorial design](https://en.wikipedia.org/wiki/Editorial_design)

---

JSON: `/interface-atlas-web/api/concept/styles/editorial.json` · 站点: /interface-atlas-web/styles/editorial
