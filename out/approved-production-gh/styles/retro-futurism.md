# 复古未来主义 / Retro-Futurism

> 风格 · `id: retro-futurism`

"过去的人想象中的未来"的视觉语言：奶油橙棕的暖色底、粗圆角机身、轨道线 与星球贴纸、像素化屏幕与 CRT 荧光，乐观却已过时的科技感。它把登机舱 仪表盘、老式家电与太空竞赛海报揉成一种温暖的怀旧未来。

**别名:** 复古未来主义 · 复古未来风 · 太空时代风 · 原子时代设计 · 七八十年代科幻风 · 落日灰壳那种怀旧科技 · Atompunk · Raygun Gothic

**分类:** Style / Visual Language

## 适用场景

- 游戏 音乐 与怀旧科技主题的品牌叙事
- 需要温暖乐观的未来感，拒绝冰冷的赛博叙事
- 概念产品 活动页，"过去的明天"是故事本身

## 不适用场景

- 现代工具型产品，旧机身隐喻降低效率感知
- 极简高端品牌，复古装饰稀释品牌信号
- 需要无障碍大对比的场景，暖色低对比组合常见

## 常见形式

- **原子时代** (Atompunk) — 五六十年代太空竞赛，轨道线与火箭
- **卡带未来** (Cassette Futurism) — 七八十年代 CRT 与米色机身仪表盘
- **合成器落日** (Synth Sunset) — 落日条纹网格地平线，与 Y2K 相邻

## 开发规格

- **typography:** 等宽铬金标题，全大写
- **color:** 深紫渐变 #140A33→#7A1F63 × 粉 #FF71CE
- **border:** 1px 霓虹粉描边
- **shadow:** 霓虹光晕
- **spacing:** 网格地平线式构图
- **motion:** 200–300ms 的霓虹渐亮与扫描线位移，尊重 prefers-reduced-motion
- **states:** hover 增强铬金与粉光晕；focus 用粉色可见亮环；active 压低亮度；disabled 去光降饱和；error 用洋红霓虹

## 实现要点

**CSS:** `background: linear-gradient(#F5E6C8, #E8B87A)` `border-radius: 24px` `box-shadow: inset` `repeating-linear-gradient` `font-family: monospace`

色板锁在暖调：奶油 #F2E4C2 杏橙 #E8965A 陶土棕 #8A4B2E 配一点湖蓝 #3D7A99 点缀；机身感来自大圆角（20px+）+ 双重内阴影（上亮下暗）模拟 塑料厚度；轨道线用细椭圆边框，网格地平线用 repeating-linear-gradient； 文字可混用宽体几何无衬线与等宽屏显字。深色模式转为 CRT：暖黑底加荧光 琥珀或青色屏显字。

## 交给 Agent 的任务 Prompt

```text
以 /styles/retro-futurism/ 为整页入口。标题表达：TOMORROW / 1984；页面气质：过去的想象，正在成为新的界面。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title title" "art art art" "prompt variants controls" "notes notes notes"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 原子时代、卡带未来、合成器落日，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 240ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

先核对设计稿的构图、比例、字体、素材、组件和交互，再修改代码。不要把生成图当成可点击网页或实机截图；素材不含伪按钮与伪文字。验证首页始终可见可点、弹层历史、编辑保留、复制失败、键盘、移动端溢出与减少动态效果。使用 tests/atlas-pages.spec.mjs 保存真实浏览器截图与操作结果，报告未达成项。
```

### 其余层级 Prompt

**Basic:** 用复古未来主义（Retro-Futurism）设计界面：奶油橙棕暖色底、粗圆角机身感 卡片、轨道线与像素屏幕点缀，呈现"过去想象的未来"。

**Design:** 复古未来设计规范：底色奶油 #F2E4C2 到杏橙 #E8965A 渐变；卡片大圆角 24px，上缘亮 内下缘暗的双重内阴影模拟塑料机身；按钮为胶囊形 或方形 大按钮，配湖蓝 #3D7A99 点缀；轨道线用 1px 椭圆，网格地平线用横向 repeating-linear-gradient；标题宽体几何无衬线，数据用等宽屏显字； 深色模式为 CRT 暖黑底 + 荧光琥珀字。

**Implementation:** 以 /styles/retro-futurism/ 为整页入口。标题表达：TOMORROW / 1984；页面气质：过去的想象，正在成为新的界面。。按最新整页图像提案设计布局、字体、图形、材质与组件；桌面区域构图为 "title title title" "art art art" "prompt variants controls" "notes notes notes"，不能只换颜色。

首页入口固定在左上角，图标加“首页”，点击区域至少 44×44px；手机上不收进菜单。变体只使用 原子时代、卡带未来、合成器落日，切换同步材质、构图或控件与提示词；保留用户已编辑文字。详情通过原生 dialog 打开，支持 Escape、焦点归还和浏览器前进后退。保留收藏、语言切换、风格指南与可编辑提示词；复制失败选中文本供手动复制。当前风格过渡基准 240ms，减少动态效果时取消动画。桌面、390px、320px 按内容重排。

实现入口为 src/components/atlas/AtlasPage.astro；逐风格顺序在 src/lib/atlas-designs.ts；交互在 src/lib/atlas-runtime.ts；整页样式在 src/styles/atlas-pages.css。既有 /style-scenes/ 独立案例保留，但不要重新嵌入详情页。

## 相关概念

- [y2k](/interface-atlas-web/styles/y2k) — 相似概念
- [cyberpunk](/interface-atlas-web/styles/cyberpunk) — 相似概念
- [aurora](/interface-atlas-web/styles/aurora) — 相似概念
- [glassmorphism](/interface-atlas-web/styles/glassmorphism) — 相似概念
- [card](/interface-atlas-web/components/card) — 影响组件

## Sources

- [Wikipedia — Retrofuturism](https://en.wikipedia.org/wiki/Retrofuturism)
- [Wikipedia — Cassette futurism](https://en.wikipedia.org/wiki/Cassette_futurism)

---

JSON: `/interface-atlas-web/api/concept/styles/retro-futurism.json` · 站点: /interface-atlas-web/styles/retro-futurism
