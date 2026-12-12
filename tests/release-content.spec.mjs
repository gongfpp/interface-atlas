import { readFileSync } from 'node:fs';
import { test, expect } from './helpers/private-browser.mjs';

for (const prefix of ['', '/en']) {
  test('decision example and code sample fit phone and desktop ' + prefix, async ({ page }) => {
    for (const [path, id] of [['/compare/primary-display/', '#decision-case'], ['/styles/pixel-art/', '#field-title']]) {
      await page.goto(prefix + path);
      await expect(page.locator(id)).toBeVisible();
      for (const width of [320, 390, 1280]) {
        await page.setViewportSize({ width, height: 844 });
        await page.evaluate(() => document.fonts.ready);
        const bounds = await page.locator(id).evaluate(el => {
          const section = el.closest('section');
          return [section.scrollWidth - section.clientWidth, section.getBoundingClientRect().right - innerWidth];
        });
        expect(Math.max(...bounds), path + ' ' + width).toBeLessThanOrEqual(1);
      }
    }
  });
}

test('PVUV honors opt-outs before loading any remote script', async ({ page }) => {
  const code = readFileSync('src/layouts/BaseLayout.astro','utf8').match(/<script is:inline data-atlas-site=[^>]+>([\s\S]+?)<\/script>/)[1];
  for (const flag of ['globalPrivacyControl','doNotTrack','pvuv.disabled','umami.disabled','allowed']) {
    await page.route('**/privacy-test', route => route.fulfill({contentType:'text/html',body:
      '<script>localStorage.clear();Object.defineProperty(navigator,"globalPrivacyControl",{value:' + (flag === 'globalPrivacyControl') +
      '});Object.defineProperty(navigator,"doNotTrack",{value:"' + (flag === 'doNotTrack' ? '1' : '0') +
      '"});localStorage.setItem("' + flag + '","1")</script><script data-atlas-site="test">' + code + '</script>'}));
    await page.goto('/privacy-test');
    expect(await page.locator('script[data-site="test"]').count(),flag).toBe(flag === 'allowed' ? 1 : 0);
    await page.unroute('**/privacy-test');
  }
});
