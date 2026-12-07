# Y2K 千禧美学 / Y2K Aesthetic

> 风格 · `id: y2k`

复刻千禧年前后数码乐观主义的视觉语言：镀铬液态金属、iMac 糖果半透明塑料、 气泡字与闪光星形、粉紫蓝渐变配银白高光。它混合了对未来的天真想象与低分辨率 3D 的笨拙质感，甜腻、闪亮、毫不克制。

**别名:** 千禧风 · Y2K风格 · 千禧年美学 · 镀铬金属质感 · iMac糖果色那种 · 闪亮科技感 · 千禧辣妹风 · Cyber Y2K

**分类:** Style / Visual Language

## 适用场景

- 音乐 潮流 时尚品牌，瞄准怀旧千禧的年轻受众
- 派对 社交 娱乐类产品，需要甜腻高饱和情绪
- 复古主题营销活动与限定包装

## 不适用场景

- 金融 医疗 生产力工具，需要可信与克制
- 长内容阅读场景，高饱和与闪光持续消耗注意力
- 无障碍要求高的场景，银底浅字对比度普遍不足

## 常见形式

- **糖果塑料** (Candy Plastic) — iMac G3 半透明糖果壳，蓝绿橙粉
- **镀铬金属** (Liquid Chrome) — 液态金属字与镜面渐变，Cyber Y2K
- **珠光幻彩** (Iridescent) — 珍珠光泽幻彩渐变 CD 盘面

## 开发规格

- **typography:** 圆体字 + 金属渐变标题
- **color:** 银紫粉渐变 × 电紫 #7B61FF
- **border:** 1px 淡紫描边，大圆角
- **shadow:** 柔和紫色光晕投影
- **spacing:** 气泡式 20px 圆角，松弛排布
- **motion:** 150–250ms 带轻微回弹的过渡与光晕变化，尊重 prefers-reduced-motion
- **states:** hover 增强金属渐变与光晕；focus 用紫色可见亮环；active 缩小并加深；disabled 降透明去光；error 用红粉渐变

## 实现要点

**CSS:** `background: linear-gradient(#e0e0e0, #8f9096, #f5f5f5)` `background-clip: text` `text-shadow` `border-radius: 999px` `box-shadow: inset`

镀铬感的公式是窄幅多段灰阶渐变：#f8f8f8 → #9a9ba2 → #ffffff → #7c7d84， 配 1px 白高光内阴影与深色投影；文字镀铬用 background-clip: text 加同款 渐变。糖果塑料用高饱和色 + 顶部 40% 白色内阴影模拟透光。星形闪光与 泡泡字是点睛元素，克制在 2～3 处。深色模式改用紫黑底让银色更突出。

## 交给 Agent 的任务 Prompt

```text
以 /styles/y2k/ 为整页入口。标题表达：YOUR FUTURE IS LOADING；页面气质：来自千禧年的数字浪漫。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title" "notes art" "variants art" "controls prompt"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 糖果塑料、镀铬金属、珠光幻彩，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 220ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

先核对设计稿的构图、比例、字体、素材、组件和交互，再修改代码。不要把生成图当成可点击网页或实机截图；素材不含伪按钮与伪文字。验证首页始终可见可点、弹层历史、编辑保留、复制失败、键盘、移动端溢出与减少动态效果。使用 tests/atlas-pages.spec.mjs 保存真实浏览器截图与操作结果，报告未达成项。
```

### 其余层级 Prompt

**Basic:** 用 Y2K 千禧美学设计界面：镀铬液态金属、iMac 糖果半透明塑料、粉紫蓝渐变 与闪光星形元素，甜腻闪亮的千禧年质感。

**Design:** Y2K 设计规范：底色粉紫渐变（#FFC8F0 → #C8B8FF → #A8D8FF）或银白；主按钮 用胶囊形 + 铬渐变（灰白四段）+ 白高光内阴影；卡片为半透明糖果色圆角块， 顶部白色内发光；标题用气泡粗字或镀铬字（background-clip: text）；点缀 四角星闪光；深色模式用紫黑底 + 银铬高亮。

**Implementation:** 以 /styles/y2k/ 为整页入口。标题表达：YOUR FUTURE IS LOADING；页面气质：来自千禧年的数字浪漫。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title" "notes art" "variants art" "controls prompt"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 糖果塑料、镀铬金属、珠光幻彩，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 220ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

## 相关概念

- [cyberpunk](/interface-atlas-web/styles/cyberpunk) — 相似概念
- [aurora](/interface-atlas-web/styles/aurora) — 相似概念
- [glassmorphism](/interface-atlas-web/styles/glassmorphism) — 相似概念
- [retro-futurism](/interface-atlas-web/styles/retro-futurism) — 相似概念
- [card](/interface-atlas-web/components/card) — 影响组件

## Sources

- [Wikipedia — Y2K aesthetic](https://en.wikipedia.org/wiki/Y2K_aesthetic)
- [MDN — linear-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient)

---

JSON: `/interface-atlas-web/api/concept/styles/y2k.json` · 站点: /interface-atlas-web/styles/y2k
