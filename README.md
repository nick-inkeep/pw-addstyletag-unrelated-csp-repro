# addStyleTag rejects when an unrelated request is blocked by the page's CSP

```sh
npm install
npx playwright install
npx playwright test
```

The page's policy is `connect-src 'self'`, which allows the stylesheet.

- "page polls a blocked URL" fails in Chromium, Firefox and WebKit: `addStyleTag` rejects with the error of the blocked `fetch`.
- "page is quiet" passes in all three.
