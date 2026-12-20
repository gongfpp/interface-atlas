import { test, expect } from './helpers/private-browser.mjs';

const liveExamples = {
  'button-motion': '/components/button',
  'component-design': '/components/button',
  input: '/components/input',
  'landing-page': '/pages/landing-page',
  'menu-dropdown': '/components/dropdown',
  navbar: '/components/navbar',
  'page-layout': '/pages/dashboard',
  'search-bar': '/components/command-palette',
  tabs: '/components/tabs',
  'ui-microinteraction': '/motion/press-feedback',
  'visual-style': '/styles/glassmorphism',
  'web-style': '/styles/editorial',
};

for (const locale of ['zh', 'en']) {
  for (const [id, path] of Object.entries(liveExamples)) {
    test(`gallery ${id} opens its live example (${locale})`, async ({ page }) => {
      const prefix = locale === 'en' ? '/en' : '';
      await page.goto(`${prefix}/gallery/${id}`);
      const link = page.getByRole('link', { name: locale === 'zh' ? '试用对应的交互示例' : 'Try the live example' });
      const fullPage = path.startsWith('/styles/');
      const target = `${prefix}${path}/${fullPage ? '' : '#playground'}`;
      await expect(link).toHaveAttribute('href', target);
      await link.click();
      await expect(page).toHaveURL(target);
      await expect(page.locator(fullPage ? '[data-atlas-root]' : '#playground')).toBeVisible();
    });
  }

  test(`gallery annotations identify real image regions and update their explanation (${locale})`, async ({ page }) => {
    await page.goto(`${locale === 'en' ? '/en' : ''}/gallery/input`);
    const breakdown = page.locator('[data-gallery-breakdown]');
    await expect(breakdown).toBeVisible();
    await expect(breakdown).toContainText(locale === 'zh' ? 'AI 生成的静态参考图' : 'AI-generated static reference');
    await expect(breakdown.locator('[data-annotation-panel="0"]')).toBeVisible();
    await expect(breakdown.locator('[data-annotation-region="0"]')).toBeVisible();
    const choice = breakdown.getByRole('group').getByRole('button').nth(1);
    await choice.focus();
    await page.keyboard.press('Enter');
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
    await expect(breakdown.locator('[data-annotation-panel="0"]')).toBeHidden();
    await expect(breakdown.locator('[data-annotation-panel="1"]')).toBeVisible();
    await expect(breakdown.locator('[data-annotation-panel="1"]')).toContainText(locale === 'zh' ? '自动填充' : 'autofill');
    await expect(breakdown.locator('[data-annotation-region="1"]')).toBeVisible();
    await breakdown.locator('.breakdown-marker').nth(2).click();
    await expect(breakdown.locator('[data-annotation-panel="2"]')).toBeVisible();
    await expect(breakdown.locator('[data-annotation-panel="2"]')).toContainText('200%');
    const lab = breakdown.getByRole('link', { name: locale === 'zh' ? '到输入框实验室验证真实交互 →' : 'Try real interactions in the input lab →' });
    await expect(lab).toHaveAttribute('href', `${locale === 'en' ? '/en' : ''}/components/input/#playground`);
    expect(await breakdown.locator('.breakdown-figure > img').evaluate((img) => img.complete && img.naturalWidth === 1536)).toBeTruthy();
  });
}

test('annotation controls and explanations fit a narrow viewport without covering the image', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/gallery/input');
  const breakdown = page.locator('[data-gallery-breakdown]');
  await breakdown.getByRole('group').getByRole('button').nth(1).click();
  await expect(breakdown.locator('[data-annotation-panel="1"]')).toBeVisible();
  const metrics = await breakdown.evaluate((root) => {
    const image = root.querySelector('.breakdown-figure > img').getBoundingClientRect();
    return { viewport: innerWidth, width: document.documentElement.scrollWidth, markersOutside: [...root.querySelectorAll('.breakdown-marker')].every((el) => el.getBoundingClientRect().right <= image.left) };
  });
  expect(metrics.width).toBeLessThanOrEqual(metrics.viewport);
  expect(metrics.markersOutside).toBeTruthy();
});
