# 孟菲斯风格 / Memphis Design

> 风格 · `id: memphis`

反功能主义的后现代视觉语言：波浪线 圆点 锯齿 斑点等天真涂鸦元素，与高饱和 撞色、黑色粗描边一起铺满画面，故意打破网格与秩序。它拥抱廉价与热闹，用 "丑得快乐"对抗优雅的现代主义。

**别名:** 孟菲斯风格 · 孟菲斯设计 · 八十年代波普风 · 波点波浪线装饰风 · 彩色几何涂鸦风 · 水磨石撞色风 · Memphis Milano · Postmodern Pop

**分类:** Style / Visual Language

## 适用场景

- 潮流 玩具 派对 音乐节等需要欢乐能量的场景
- 儿童与创意教育产品，热闹无攻击性
- 短期营销活动，需要一眼难忘的视觉记忆点

## 不适用场景

- 需要长时间专注使用的工具与阅读产品
- 品牌调性高级 克制 或面向严肃决策者
- 信息密集界面，装饰密度会淹没功能

## 常见形式

- **经典孟菲斯** (Classic Memphis) — Ettore Sottsass 式黑白底 大色块 波浪
- **水磨石** (Terrazzo) — 碎片斑点铺满底面，密度取胜
- **新孟菲斯** (Neo-Memphis) — 网页化改良，留白增多 描边变细

## 开发规格

- **typography:** 无衬线粗标题，随性排版
- **color:** 奶油底 × 粉 #FF5C8A 黄 #FFD23F 青 #3EC6A8
- **border:** 2px 黑边
- **shadow:** 4px 4px 0 位移硬投影
- **spacing:** 故意歪斜、错位排布
- **motion:** 150ms 的轻微弹跳位移，短 ease-out，尊重 prefers-reduced-motion
- **states:** hover 错位并加深硬投影；focus 用 2px 黑色可见外框；active 位移贴合投影；disabled 去色不位移；error 用粉红强调

## 实现要点

**CSS:** `background-image: radial-gradient` `border: 3px solid #000` `box-shadow: 5px 5px 0` `border-radius: 50%` `clip-path`

经典配方：黑白几何底纹（波点用 radial-gradient 平铺，条纹用 repeating- linear-gradient）垫底；主体元素用高饱和撞色（柠檬黄 珊瑚红 湖蓝 紫罗兰） + 2～3px 黑描边 + 偏移实心阴影；波浪线与锯齿用 SVG 或 clip-path，数量 控制在 3～5 个防止失控。深色模式把黑底反转成墨蓝，保持撞色饱和度。

## 交给 Agent 的任务 Prompt

```text
以 /styles/memphis/ 为整页入口。标题表达：BREAK THE GRID.；页面气质：用几何、色彩与不规则打破秩序。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title variants" "notes art controls" "notes prompt prompt"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 经典孟菲斯、水磨石、新孟菲斯，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 180ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

先核对设计稿的构图、比例、字体、素材、组件和交互，再修改代码。不要把生成图当成可点击网页或实机截图；素材不含伪按钮与伪文字。验证首页始终可见可点、弹层历史、编辑保留、复制失败、键盘、移动端溢出与减少动态效果。使用 tests/atlas-pages.spec.mjs 保存真实浏览器截图与操作结果，报告未达成项。
```

### 其余层级 Prompt

**Basic:** 用孟菲斯风格（Memphis Design）设计界面：波浪线 圆点 锯齿涂鸦元素与高饱和 撞色，黑色描边与偏移阴影，热闹反秩序的后现代气质。

**Design:** 孟菲斯设计规范：底面用黑白波点或条纹几何纹样；主体色块用柠檬黄 #FFD53D 珊瑚红 #FF6B6B 湖蓝 #4D96FF 紫罗兰 #B388FF，全部 3px 黑描边加 5px 偏移 实心阴影；点缀波浪线 锯齿与三角 圆 小方等涂鸦元素 3～5 个；文字粗壮 无衬线可略倾斜；深色模式底改墨蓝 #14143C，撞色保持饱和。

**Implementation:** 以 /styles/memphis/ 为整页入口。标题表达：BREAK THE GRID.；页面气质：用几何、色彩与不规则打破秩序。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title variants" "notes art controls" "notes prompt prompt"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 经典孟菲斯、水磨石、新孟菲斯，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 180ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

## 相关概念

- [bauhaus](/interface-atlas-web/styles/bauhaus) — 相似概念
- [neobrutalism](/interface-atlas-web/styles/neobrutalism) — 相似概念
- [y2k](/interface-atlas-web/styles/y2k) — 相似概念
- [button](/interface-atlas-web/components/button) — 影响组件
- [card](/interface-atlas-web/components/card) — 影响组件

## Sources

- [Memphis Milano](https://memphis-milano.com/)
- [Wikipedia — Memphis Group](https://en.wikipedia.org/wiki/Memphis_Group)

---

JSON: `/interface-atlas-web/api/concept/styles/memphis.json` · 站点: /interface-atlas-web/styles/memphis
