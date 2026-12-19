/**
 * 构建时生成机器可读层：
 * - public/api/concept/<type>/<id>.json —— 每条目的完整结构化数据
 * - public/api/terms.json —— 全库一次性打包（Agent 只需拉这一个文件）
 * - public/llms.txt —— 索引，告诉 LLM 站点结构与取数入口
 * - public/llms-full.txt —— 全库定义级全文（名称/别名/定义/何时用/Agent Prompt 摘要）
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, unlinkSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load as yamlLoad } from 'js-yaml';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const TYPES = ['components', 'patterns', 'styles', 'pages', 'motion', 'foundation', 'a11y'];
const apiDir = join(root, 'public', 'api', 'concept');
const terms = [];
const index = [];
const written = new Map(); // type -> Set(published ids)，用于清理撤稿/删除条目的旧 JSON

/** 部署子路径（GitHub Pages 项目站点为 /interface-atlas-web；根部署为空）。 */
const rawBase = (process.env.PUBLIC_BASE_PATH || '').replace(/^\/+|\/+$/g, '');
const BASE = rawBase ? `/${rawBase}` : '';
/** 站点来源：部署时由 PUBLIC_SITE_URL 注入，未设置时回落默认值。 */
const SITE = (process.env.PUBLIC_SITE_URL || 'https://atlas.gongfpp.icu').replace(/\/+$/, '');
const siteRoot = `${SITE}${BASE}`;

for (const type of TYPES) {
  const dir = join(root, 'src', 'content', type);
  let files = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith('.yaml'));
  } catch {
    continue;
  }
  mkdirSync(join(apiDir, type), { recursive: true });
  const keep = new Set();
  written.set(type, keep);
  for (const file of files) {
    const data = yamlLoad(readFileSync(join(dir, file), 'utf8'));
    const id = file.replace(/\.yaml$/, '');
    if (data.status && data.status !== 'published') continue;
    keep.add(id);
    const json = JSON.stringify({ id, type, ...data }, null, 2);
    writeFileSync(join(apiDir, type, `${id}.json`), json);
    const entry = {
      id,
      type,
      url: `${BASE}/${type}/${id}`,
      apiUrl: `${BASE}/api/concept/${type}/${id}.json`,
      md: `${BASE}/${type}/${id}.md`,
      ...data,
    };
    terms.push(entry);
    index.push({
      id,
      type,
      name: data.name,
      url: entry.url,
      apiUrl: entry.apiUrl,
      md: entry.md,
      summary: data.description?.zh?.slice(0, 80) ?? '',
    });
  }
}

// 清理已撤稿 / 已删除条目的旧 JSON，避免机器可读层残留过期概念
for (const type of TYPES) {
  const dir = join(apiDir, type);
  if (!existsSync(dir)) continue;
  const keep = written.get(type) ?? new Set();
  for (const file of readdirSync(dir)) {
    if (file.endsWith('.json') && !keep.has(file.replace(/\.json$/, ''))) {
      unlinkSync(join(dir, file));
    }
  }
}

terms.sort((a, b) => (a.type + a.id).localeCompare(b.type + b.id));

writeFileSync(
  join(root, 'public', 'api', 'terms.json'),
  JSON.stringify(
    {
      generated: new Date().toISOString().slice(0, 10),
      site: siteRoot,
      count: terms.length,
      types: TYPES,
      note: 'Full catalog dump. Each term also at api URL and .md twin. llms.txt / llms-full.txt for humans-to-LLM navigation.',
      terms,
    },
    null,
    2,
  ),
);

const highlights = [
  '## Start by intent / 按任务查阅',
  '',
  `- 实现玻璃拟态 / Build glassmorphism with a fallback: [HTML](${siteRoot}/styles/glassmorphism/), [中文 Markdown](${siteRoot}/styles/glassmorphism.md), [English Markdown](${siteRoot}/en/styles/glassmorphism.md)`,
  `- 选择模态框、抽屉或弹出层 / Choose a modal, drawer, or popover: [HTML comparison](${siteRoot}/compare/navigation-overlay/), [English modal Markdown](${siteRoot}/en/components/modal.md)`,
  `- 试用按钮动效 / Try interactive button effects: [中文 HTML](${siteRoot}/motion/buttons/), [English HTML](${siteRoot}/en/motion/buttons/)`,
  '',
];

const llms = [
  '# Interface Atlas（界面图谱）',
  '',
  '> Frontend design concept encyclopedia: components, patterns, styles, pages, motion, foundation, accessibility.',
  '> Each concept: bilingual (zh/en) name, description, when/when-not to use, variants, 4-layer agent prompts.',
  '>',
  '> Machine-readable entry points:',
  `> - [terms.json](${siteRoot}/api/terms.json) — full catalog in one file (start here)`,
  `> - [llms-full.txt](${siteRoot}/llms-full.txt) — every concept with definition + agent prompt`,
  '',
  ...highlights,
  '## Concepts',
  '',
  ...index.map((c) => `- [${c.name.en} / ${c.name.zh}](${SITE}${c.apiUrl}): ${c.summary}`),
  '',
].join('\n');

writeFileSync(join(root, 'public', 'llms.txt'), llms);

const full = [
  '# Interface Atlas — Full Catalog',
  '',
  `> ${terms.length} concepts. [JSON catalog](${siteRoot}/api/terms.json) · [Index](${siteRoot}/llms.txt)`,
  '',
  ...highlights,
  ...terms.map((c) => {
    const block = [
      `## ${c.type}/${c.id} — ${c.name.en} / ${c.name.zh}`,
      '',
      `- Type: ${c.type} · Aliases: ${(c.aliases || []).join(' · ') || '—'}`,
      `- [HTML](${SITE}${c.url}/) · [JSON](${SITE}${c.apiUrl}) · [Markdown](${SITE}${c.md})`,
      '',
      `**What / 这是什么:** ${c.description?.zh ?? ''}`,
      '',
      `**What (en):** ${c.description?.en ?? ''}`,
      '',
      `**When to use:** ${(c.use_when || []).map((u) => u.zh).join('；')}`,
      '',
      `**When not to use:** ${(c.avoid_when || []).map((u) => u.zh).join('；')}`,
      '',
      `**Agent prompt (zh):**`,
      '',
      '```text',
      c.prompts?.agent?.zh ?? '',
      '```',
      '',
    ];
    return block.join('\n');
  }),
].join('\n');

writeFileSync(join(root, 'public', 'llms-full.txt'), full);
console.log(
  `机器可读层完成：${terms.length} 个 JSON + terms.json + llms.txt + llms-full.txt`,
);
