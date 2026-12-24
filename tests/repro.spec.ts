import { test, expect } from '@playwright/test';

for (const polls of [true, false]) {
  test(`addStyleTag with an allowed stylesheet, page ${polls ? 'polls a blocked URL' : 'is quiet'}`, async ({ page }) => {
    await page.route('http://example.test/**', async route => {
      if (route.request().url().endsWith('/style.css')) {
        await new Promise(f => setTimeout(f, 500));
        await route.fulfill({ contentType: 'text/css', body: 'body { color: rgb(0, 128, 0); }' });
        return;
      }
      await route.fulfill({
        headers: { 'content-type': 'text/html', 'content-security-policy': `connect-src 'self'` },
        body: polls ? `<body><script>setInterval(() => fetch('http://blocked.test/').catch(() => {}), 50)</script>` : '<body>',
      });
    });
    await page.goto('http://example.test/');
    await page.addStyleTag({ url: 'http://example.test/style.css' });
    await expect(page.locator('body')).toHaveCSS('color', 'rgb(0, 128, 0)');
  });
}
