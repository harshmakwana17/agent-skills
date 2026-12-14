# Playwright and E2E testing

Use installed compatible Playwright and approved application base URL. Inspect `webServer` command, port, reuse behavior and environment before running. Use isolated contexts, independent test accounts/fixtures, and explicit browser project matrix. Verify server readiness and deployed identity. Protect storageState files: they can contain credentials; keep out of Git, reports and external upload. Auth setup is not itself proof of login correctness; keep login journey tests separate. Use user-facing locators, stable names and web-first assertions. Avoid arbitrary sleeps, force clicks or catching failed assertions. Wait for real state, not generic network-idle when persistent connections exist.

Illustrative test, assumes an approved local seeded app and accessible controls:
```ts
import { test, expect } from '@playwright/test';
test('saved draft survives refresh', async ({ page }) => {
  await page.goto('/drafts/new');
  await page.getByRole('textbox', { name: 'Title' }).fill('QA draft');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('status')).toHaveText('Saved');
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Title' })).toHaveValue('QA draft');
});
```
Adjust route transitions and durable read-back to actual contract. Use safe fixture cleanup; do not create drafts on production. Assert user-visible result, authorization and persistent state, not just status toast. Test deep-link refresh, back/forward, failures and role switching. Collect console/page errors and relevant failed requests; expected error cases should be scoped and explained. Check runtime errors even when the test assertion passes.

Run approved existing commands or pinned local binaries with selected tests/projects and bounded timeouts. A skipped suite, zero discovered tests or server failure is not pass. Trace, screenshot and video may contain secrets; restrict to approved storage and redact before sharing. Preserve first failure and retry history. Use WebKit/Chromium/Firefox projects where supported, branded Chrome/Edge channels when installed and approved; do not equate emulation to real iOS Safari. No package or browser download without approval.
