export type Locale = 'zh' | 'en';
export const LOCALES: Locale[] = ['zh', 'en'];

/** 部署子路径（GitHub Pages 项目站点为 `/interface-atlas-web`，根部署为 `''`）。 */
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** 给站内绝对路径加上部署 base。 */
export function withBase(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  if (p === '/') return `${BASE}/`;
  return `${BASE}${p}`;
}

/** 去掉部署 base，得到站内路由路径（用于语言切换等）。 */
export function stripBase(pathname: string): string {
  if (BASE && pathname.startsWith(BASE)) return pathname.slice(BASE.length) || '/';
  return pathname;
}

/** zh 无前缀，en 加 /en 前缀（PRD §7a），并带上部署 base。 */
export function localePath(path: string, locale: Locale): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  const [route, suffix = ''] = p.split(/(?=[?#])(.+)/);
  const clean = route.replace(/\/+$/, '');
  return withBase((locale === 'zh' ? '' : '/en') + clean + (/\.[a-z0-9]+$/i.test(clean) ? '' : '/') + suffix);
}

export const TYPE_LABELS: Record<string, Record<Locale, string>> = {
  styles: { zh: '风格', en: 'Styles' },
  components: { zh: '组件', en: 'Components' },
  patterns: { zh: '交互模式', en: 'Patterns' },
  motion: { zh: '动效', en: 'Motion' },
  pages: { zh: '页面', en: 'Pages' },
  foundation: { zh: '基础', en: 'Foundation' },
  a11y: { zh: '无障碍', en: 'Accessibility' },
};

/** 各分区页标题下方的简介：这个页面是用来看什么的（zh/en 均为自然表达，非逐字翻译）。 */
export const TYPE_INTROS: Record<string, Record<Locale, string>> = {
  styles: {
    zh: '同一套按钮和页面，换一种视觉语言就完全不同。这里收集了 25 种可运行的设计风格——从极简、粗野到玻璃拟态、像素风，每种都做了一个完整迷你站点，先看见效果，再决定要不要用。',
    en: 'The same buttons and pages feel completely different in another visual language. These 25 styles — from minimalism and brutalism to glassmorphism and pixel art — each ship as a full mini site, so you can see the effect before you commit to it.',
  },
  components: {
    zh: '组件是界面里被反复复用的零件。每个组件都配了可交互的 Live Demo、形态变体、结构拆解和多框架命名对照，帮你说得清它叫什么、看得见它怎么动，也知道它什么时候不该用。',
    en: "Components are the parts an interface reuses over and over. Each one comes with a live interactive demo, variants, a labelled anatomy and names across frameworks — so you can say what it's called, see how it behaves and know when not to use it.",
  },
  patterns: {
    zh: '有些问题不是单个组件能解决的，而是一套交互做法。交互模式收集了加载、表单、拖拽、引导、撤销这类高频场景的成熟方案，以及它们各自的取舍。',
    en: "Some problems aren't solved by a single component but by a way of handling an interaction. Patterns collect proven approaches to loading, forms, drag, onboarding, undo and more — along with the trade-offs of each.",
  },
  motion: {
    zh: '动效决定界面是活的还是硬的。这里的每一段动效都能真实运行；播放器按每段动效实际支持的能力提供暂停、重播、慢速或前后对比，让你看清它是怎么动起来的、该不该动。',
    en: 'Motion decides whether an interface feels alive or stiff. Every animation here really runs, and the player exposes only the controls each one truly supports — pause, replay, slow motion or before/after — so you can see exactly how it moves, and whether it should.',
  },
  pages: {
    zh: '页面是组件组合出来的结果。这里按页面类型拆解结构骨架和布局变体——从落地页、登录页到仪表盘，告诉你每种页面该有哪些区块，以及顺序为什么这么排。',
    en: 'Pages are what components add up to. Each page type is broken into a structural skeleton and layout variants — from landing and sign-in pages to dashboards — showing which sections belong and why they sit in that order.',
  },
  foundation: {
    zh: '基础决定一套界面耐不耐看。从像素与分辨率、字号与行高，到间距、色彩、层级和栅格，这些底层规则先讲清楚，上面的组件和页面才不会散。',
    en: 'Fundamentals decide whether an interface holds up. From pixels and resolution to type, spacing, colour, elevation and grids, these ground rules come first — get them right and everything above stays coherent.',
  },
  a11y: {
    zh: '为了让键盘和读屏用户也能顺利浏览你的网站，我们挑选了一些最常见的无障碍做法。比如很多人用 Tab 键逐个切换按钮，当导航栏项目很多时，进入主内容就会很麻烦——这时就需要设置「跳过链接」；焦点环、减弱动效、实时区域等也是同理。先把这些做对，网站才对所有人可用。',
    en: "So that keyboard and screen-reader users can browse your site too, here are the accessibility practices you'll reach for most. When people Tab through every link and your navigation is long, reaching the content is painful — that's what a skip link is for; focus rings, reduced motion and live regions work the same way. Get these right and the site works for everyone.",
  },
};

/** related 边标签（PRD §24 内容关系模型） */
export const RELATION_LABELS: Record<string, Record<Locale, string>> = {
  alternative_to: { zh: '替代方案', en: 'Alternative' },
  similar_to: { zh: '相似概念', en: 'Similar' },
  used_with: { zh: '搭配使用', en: 'Used with' },
  contains: { zh: '包含组件', en: 'Contains' },
  uses: { zh: '使用模式', en: 'Uses pattern' },
  affects: { zh: '影响组件', en: 'Affects' },
  applies_to: { zh: '应用于', en: 'Applies to' },
};

/**
 * compare.dimensions 的 key 是中文维度名（内容即数据）；英文标签在此维护。
 * 新增 compare 维度时需同步补 en 标签，否则英文页回落为中文 key。
 */
export const DIMENSION_LABELS: Record<string, Record<Locale, string>> = {
  打断程度: { zh: '打断程度', en: 'Interruption' },
  持续性: { zh: '持续性', en: 'Persistence' },
  错误定位能力: { zh: '错误定位能力', en: 'Error pinpointing' },
  强度: { zh: '强度', en: 'Intensity' },
  移动端友好: { zh: '移动端友好', en: 'Mobile friendly' },
  适合元素: { zh: '适合元素', en: 'Best for' },
  信息密度: { zh: '信息密度', en: 'Information density' },
  可扫描性: { zh: '可扫描性', en: 'Scannability' },
  适合内容: { zh: '适合内容', en: 'Good for' },
  内容容量: { zh: '内容容量', en: 'Content capacity' },
  触发成本: { zh: '触发成本', en: 'Trigger cost' },
  空间占用: { zh: '空间占用', en: 'Space footprint' },
  层级容量: { zh: '层级容量', en: 'Layer capacity' },
  触发方式: { zh: '触发方式', en: 'Trigger' },
  数据控制: { zh: '数据控制', en: 'Data control' },
  适用内容: { zh: '适用内容', en: 'Suitable content' },
  信息量: { zh: '信息量', en: 'Information volume' },
  适用时长: { zh: '适用时长', en: 'Suitable duration' },
  与结果一致性: { zh: '与结果一致性', en: 'Result consistency' },
  用户状态: { zh: '用户状态', en: 'User state' },
  核心目标: { zh: '核心目标', en: 'Core goal' },
  安全要求: { zh: '安全要求', en: 'Safety requirement' },
  适用文本: { zh: '适用文本', en: 'Best for text' },
  调节粒度: { zh: '调节粒度', en: 'Adjust granularity' },
  响应式: { zh: '响应式', en: 'Responsive' },
};

export function dimensionLabel(key: string, locale: Locale): string {
  return DIMENSION_LABELS[key]?.[locale] ?? key;
}

export const UI = {
  tagline: { zh: '前端设计概念百科 · 可交互参考库 · Agent Prompt 库', en: 'Frontend design concept encyclopedia · interactive reference · agent prompt library' },
  heroTitle: { zh: '前端设计，不知道叫什么？', en: "Seen a design, but don't know its name?" },
  searchPlaceholder: { zh: '搜索组件、页面、设计风格、交互效果……', en: 'Search components, pages, styles, interactions…' },
  searchHint: { zh: '试试：「加载时候灰色一闪一闪」「Mac 那种快捷搜索框」', en: 'Try: "grey shimmering while loading" or "Mac-style quick search box"' },
  exploreByType: { zh: '按类型探索', en: 'Explore by type' },
  popularConcepts: { zh: '热门概念', en: 'Popular concepts' },
  random: { zh: '随便看看', en: 'Surprise me' },
  what: { zh: '这是什么', en: 'What' },
  demo: { zh: '可运行示例', en: 'Live demo' },
  anatomy: { zh: '结构拆解', en: 'Anatomy' },
  variants: { zh: '常见形式', en: 'Variants' },
  whenToUse: { zh: '适用场景', en: 'When to use' },
  whenNotToUse: { zh: '不适用场景', en: 'When not to use' },
  related: { zh: '相关概念', en: 'Related concepts' },
  compare: { zh: '横向对比', en: 'Compare' },
  sources: { zh: '参考来源', en: 'Sources' },
  prompts: { zh: '交给 AI', en: 'Agent prompts' },
  implementation: { zh: '实现要点', en: 'Implementation' },
  copyPrompt: { zh: '复制 Prompt', en: 'Copy prompt' },
  copied: { zh: '已复制', en: 'Copied' },
  notFoundTitle: { zh: '没有找到相关概念', en: 'No matching concepts' },
  notFoundBody: {
    zh: '换个说法试试，比如「卡片鼠标放上去浮起来」。',
    en: 'Try describing it differently, e.g. "card lifts on hover".',
  },
  play: { zh: '播放', en: 'Play' },
  replay: { zh: '重播', en: 'Replay' },
  slowMo: { zh: '慢速', en: 'Slow' },
  beforeAfter: { zh: '前后对比', en: 'Before / After' },
  viewAll: { zh: '查看全部', en: 'View all' },
  entriesCount: { zh: '个概念', en: 'concepts' },
  searchTitle: { zh: '搜索', en: 'Search' },
  descriptionLabel: { zh: '一句话理解', en: 'In one line' },
  aliasesLabel: { zh: '别名', en: 'Aliases' },
  categoryLabel: { zh: '分类', en: 'Category' },
  footerNote: {
    zh: '帮助你和 AI 精准谈论前端设计。',
    en: 'Helping you and your AI talk precisely about frontend design.',
  },
  confusableWith: { zh: '容易混淆', en: 'Not to be confused with' },
  alsoCalled: { zh: '代码里叫什么', en: 'In code' },
  disambiguationLabel: { zh: '名词辨析', en: 'Name disambiguation' },
  mdMirror: { zh: 'Markdown 版', en: 'Markdown' },
} as const satisfies Record<string, Record<Locale, string>>;

export function t(key: keyof typeof UI, locale: Locale): string {
  return UI[key][locale];
}
