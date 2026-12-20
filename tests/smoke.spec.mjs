import { expect, test } from './helpers/private-browser.mjs';
import { readdirSync } from 'node:fs';

const CONCEPT_TYPES = ['components', 'patterns', 'styles', 'pages', 'motion', 'foundation', 'a11y'];
const TOTAL_CONCEPTS = CONCEPT_TYPES.reduce(
  (n, t) => n + readdirSync(`src/content/${t}`).filter((f) => f.endsWith('.yaml')).length,
  0,
);

/**
 * 最小 smoke（审计 P0-C）：核心闭环"打开搜索 → 输入口语 → 命中概念 → 跳转详情"。
 */
test('search: open, type colloquial query, navigate to concept', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#search-open')).toBeVisible();
  await page.locator('#search-open').click();

  const input = page.getByRole('dialog').getByRole('combobox');
  await expect(input).toBeVisible();

  // 口语化查询：黄金测试集同款
  await input.fill('加载的时候灰色一闪一闪');
  const firstResult = page
    .getByRole('dialog')
    .getByRole('option')
    .filter({ hasText: /骨架屏|Skeleton/ })
    .first();
  await expect(firstResult).toBeVisible({ timeout: 15_000 });
  await firstResult.click();

  // 跳转到 Skeleton Loading 详情页
  await expect(page).toHaveURL(/\/patterns\/skeleton-loading/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/骨架屏|Skeleton/);
});

test('home hero: type directly, inline results, navigate to concept', async ({ page }) => {
  await page.goto('/');

  const combo = page.getByRole('combobox');
  await combo.click();
  await combo.fill('加载的时候灰色一闪一闪');

  // 结果在输入框下方就地展开（不弹新窗口）
  const firstResult = page.getByRole('option').filter({ hasText: /骨架屏|Skeleton/ }).first();
  await expect(firstResult).toBeVisible({ timeout: 15_000 });
  await firstResult.click();

  await expect(page).toHaveURL(/\/patterns\/skeleton-loading/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/骨架屏|Skeleton/);
});

test('hero search: matches render, nonsense shows empty state', async ({ page }) => {
  await page.goto('/');

  const combo = page.getByRole('combobox');
  await combo.click();
  await combo.fill('下拉刷新');
  await expect(page.getByRole('option').first()).toBeVisible({ timeout: 10_000 });

  await combo.fill('zzzzqqq');
  await expect(page.getByText(/没有找到|Nothing found/)).toBeVisible({ timeout: 10_000 });
});

for (const { prefix, examples, task, styleLabel, motionLabel, globalLabel } of [
  {
    prefix: '',
    examples: ['加载时候灰色一闪一闪', 'Mac 那种快捷搜索框'],
    task: '我要做一个后台页面',
    styleLabel: '仅筛选本页风格',
    motionLabel: '仅筛选本页动效',
    globalLabel: '全站搜索',
  },
  {
    prefix: '/en',
    examples: ['grey shimmering while loading', 'Spotlight search'],
    task: 'Build an admin workspace',
    styleLabel: 'Filter styles on this page',
    motionLabel: 'Filter motion on this page',
    globalLabel: 'Site-wide search',
  },
]) {
  test(`home examples run inline search from the keyboard and by click (${prefix || 'zh'})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${prefix}/`);
    const hero = page.locator('[data-track-region="home-hero"]');
    const combo = hero.getByRole('combobox');
    const first = hero.getByRole('button', { name: examples[0], exact: true });
    await expect(first).toBeInViewport({ ratio: 1 });
    await expect(combo).toBeEnabled();
    await combo.focus();
    await page.keyboard.press('Tab');
    await expect(first).toBeFocused();
    await expect(first).toHaveCSS('outline-style', 'solid');
    await first.press('Enter');
    await expect(combo).toBeFocused();
    await expect(combo).toHaveValue(examples[0]);
    await expect(combo).toHaveAttribute('aria-activedescendant', 'hero-opt-patterns-skeleton-loading');
    await combo.press('Enter');
    await expect(page).toHaveURL(`${prefix}/patterns/skeleton-loading/`);

    await page.goto(`${prefix}/`);
    const second = hero.getByRole('button', { name: examples[1], exact: true });
    await expect(second).toBeInViewport({ ratio: 1 });
    await second.click();
    await expect(combo).toHaveValue(examples[1]);
    await expect(combo).toHaveAttribute('aria-activedescendant', 'hero-opt-components-command-palette');
    await combo.press('Enter');
    await expect(page).toHaveURL(`${prefix}/components/command-palette/`);
  });

  test(`home task guide is reachable in the mobile first screen (${prefix || 'zh'})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${prefix}/`);
    const taskEntry = page.locator('[data-track-region="home-hero"]').getByRole('link', { name: task });
    await expect(taskEntry).toBeInViewport({ ratio: 1 });
    await taskEntry.click();
    await expect(page).toHaveURL(`${prefix}/tasks/dashboard/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(task);
  });

  test(`style and motion filters distinguish this page from site-wide search (${prefix || 'zh'})`, async ({ page }) => {
    await page.goto(`${prefix}/styles`);
    const styleFilter = page.getByPlaceholder(styleLabel, { exact: true });
    await expect(styleFilter).toBeVisible();
    await styleFilter.fill('glassmorphism');
    await expect(page.locator('.style-reference-row:visible')).toHaveCount(1);
    await expect(page.locator('.style-reference-row:visible')).toHaveAttribute('href', `${prefix}/styles/glassmorphism/`);
    await styleFilter.fill('zzzzqqq');
    await expect(page.locator('[data-style-empty]')).toBeVisible();
    await styleFilter.clear();
    await expect(page.locator('.style-reference-row:visible').nth(1)).toBeVisible();
    await page.getByRole('link', { name: globalLabel }).click();
    await expect(page.getByRole('dialog').getByRole('combobox')).toBeVisible();

    await page.goto(`${prefix}/motion`);
    const motionFilter = page.getByPlaceholder(motionLabel, { exact: true });
    await expect(motionFilter).toBeVisible();
    await motionFilter.fill('glassmorphism');
    await expect(page.locator('[data-list-item]:visible')).toHaveCount(0);
    const globalSearch = page.getByRole('link', { name: globalLabel, exact: false }).filter({ hasText: '→' });
    await globalSearch.click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('combobox').fill('glassmorphism');
    await expect(dialog.getByRole('option').filter({ hasText: 'Glassmorphism' }).first()).toBeVisible();
  });
}

test('/search landing opens the search dialog', async ({ page }) => {
  await page.goto('/search');
  await expect(page.getByRole('dialog').getByRole('combobox')).toBeVisible();
});

test('⌘K opens search after hydration', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#search-open')).toBeVisible();
  // 等待 island 水合完成后再按快捷键
  await page.waitForTimeout(1200);
  await page.keyboard.press('ControlOrMeta+k');
  await expect(page.getByRole('dialog').getByRole('combobox')).toBeVisible();
});

test('styles page renders style scenes', async ({ page }) => {
  await page.goto('/styles');
  await expect(page.getByRole('link', { name: /极简主义/ }).first()).toBeVisible();
});

test('homepage shows style wall and gallery', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('先看风格')).toBeVisible();
  const gallery = page.locator('section').filter({
    has: page.getByRole('heading', { name: '灵感图库', exact: true }),
  });
  // The homepage features five collections; their identities can change as the gallery grows.
  const cards = gallery.locator('a[href^="/gallery/"]:not([href="/gallery/"])');
  await expect(cards).toHaveCount(5);
  await expect(cards.first()).toBeVisible();
  await expect(cards.first().locator('img')).toBeVisible();
  await expect(gallery.locator('a[href="/gallery/"]')).toBeVisible();
});

test('compare: index lists groups, group page renders comparison table', async ({ page }) => {
  await page.goto('/compare');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('概念对比');
  await page.locator('a[href="/compare/navigation-overlay/"]').click();
  await expect(page).toHaveURL(/\/compare\/navigation-overlay/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('命令面板');
  await expect(page.getByRole('table')).toBeVisible();
});

test('explore: type filter narrows the grid', async ({ page }) => {
  await page.goto('/explore');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('随机探索');
  await expect(page.locator('[data-explore-item]').first()).toBeVisible();
  await page.locator('.explore-chip[data-filter="motion"]').click();
  await expect(page.locator('[data-explore-item]:not(.hidden)')).toHaveCount(23);
  await page.locator('.explore-chip[data-filter="all"]').click();
  await expect(page.locator('[data-explore-item]:not(.hidden)')).toHaveCount(TOTAL_CONCEPTS);
});

test('saved: save a concept then see it on /saved', async ({ page }) => {
  await page.goto('/components/button');
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: /收藏/ }).click();
  await page.goto('/saved');
  await expect(page.getByRole('heading', { level: 1, name: '我的参考册' })).toBeVisible();
  await expect(page.getByRole('link', { name: /按钮/ }).first()).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: '最近浏览' })).toBeVisible();
});

test('list filter: category chip narrows the grid', async ({ page }) => {
  await page.goto('/components');
  await expect(page.locator('[data-list-item]').first()).toBeVisible();
  await page.locator('.list-chip[data-list-cat="Navigation"]').click();
  await expect(page.locator('[data-list-item]:not(.hidden)')).toHaveCount(12);
  await page.locator('.list-chip[data-list-cat="all"]').click();
  await expect(page.locator('[data-list-item]:not(.hidden)')).toHaveCount(46);
});

test('prompt block: style selection composes the agent prompt', async ({ page }) => {
  await page.goto('/components/button');
  const section = page.locator('#prompts');
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.locator('[data-style=neobrutalism]').click();
  await expect(section.locator('pre')).toContainText('新粗野主义');
});

test('board: page renders with giscus mount point', async ({ page }) => {
  await page.goto('/board');
  await expect(page.getByRole('heading', { level: 1, name: '留言板' })).toBeVisible();
  await expect(page.locator('[data-giscus-board]')).toBeAttached();
});

test('page structure: breakdown renders on a page concept', async ({ page }) => {
  await page.goto('/pages/dashboard');
  await expect(page.getByRole('heading', { level: 2, name: '页面结构' })).toBeVisible();
  await expect(page.getByText(/固定不随内容滚动/)).toBeVisible();
});
