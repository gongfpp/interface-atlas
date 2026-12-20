import { expect, test } from './helpers/private-browser.mjs';

const searchModule = '**/SearchDialog.*.js*';

test('style list defers search modules until the trigger receives focus', async ({ page }) => {
  const requests = [];
  page.on('request', request => requests.push(new URL(request.url()).pathname));

  await page.goto('/styles');
  // 等到旧的 client:idle 本会运行的时机，图片请求则可以继续。
  await page.evaluate(() => new Promise(resolve => {
    requestIdleCallback(() => resolve(), { timeout: 1000 });
  }));
  expect(requests.filter(path => /\/(SearchDialog|client|react)\.[^/]+\.js$/.test(path))).toEqual([]);

  const trigger = page.locator('#search-open');
  const moduleRequest = page.waitForRequest(searchModule);
  await trigger.focus();
  await moduleRequest;
  await expect(page.locator('astro-island[client="search"]')).not.toHaveAttribute('ssr', '');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(requests).not.toContain('/data/search-docs.json');

  await trigger.press('Enter');
  const input = page.getByRole('dialog').getByRole('combobox');
  await expect(input).toBeFocused();
  await input.fill('玻璃拟态');
  const first = page.getByRole('option').first();
  await expect(first).toContainText('玻璃拟态');
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await input.press('Enter');
  await expect(page).toHaveURL('/styles/glassmorphism/');
});

test('motion list retains the first click while search code is slow', async ({ page }) => {
  let releaseModule;
  const gate = new Promise(resolve => { releaseModule = resolve; });
  await page.route(searchModule, async route => {
    await gate;
    await route.fallback();
  });
  try {
    await page.goto('/motion');
    await page.locator('#search-open').click();
    await expect(page.locator('#search-feedback')).toHaveText(/正在加载搜索/);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  } finally {
    releaseModule();
  }
  const input = page.getByRole('dialog').getByRole('combobox');
  await expect(input).toBeFocused();
  await expect(page.locator('#search-feedback')).toBeHidden();
  await input.press('Escape');
  await expect(page.locator('#search-open')).toBeFocused();
});

test('Ctrl+K and Command+K open search from a cold motion list and toggle it', async ({ page }) => {
  await page.goto('/motion');
  const moduleRequest = page.waitForRequest(searchModule);
  await page.keyboard.press('Control+k');
  await moduleRequest;
  const input = page.getByRole('dialog').getByRole('combobox');
  await expect(input).toBeFocused();
  await page.keyboard.press('Meta+k');
  await expect(input).toBeHidden();
  await page.keyboard.press('Meta+k');
  await expect(input).toBeFocused();
});

test('a failed search module can be retried and reopen on the same route', async ({ page }) => {
  let fail = true;
  await page.route(searchModule, route => fail ? route.abort() : route.fallback());
  await page.goto('/en/motion');
  await page.keyboard.press('Meta+k');
  await expect(page.getByRole('status')).toHaveText(/Search could not load/);

  fail = false;
  await page.getByRole('button', { name: 'Reload and search' }).click();
  await expect(page).toHaveURL('/en/motion');
  const input = page.getByRole('dialog').getByRole('combobox');
  await expect(input).toBeFocused();
  await input.fill('glassmorphism');
  await expect(page.getByRole('option').first()).toContainText('Glassmorphism');
});
