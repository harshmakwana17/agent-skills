# Visual regression testing

Use approved baseline images or capture baseline from known approved revision before changing code. Record build, route/state, fixture, viewport, DPR, browser/OS, fonts loaded, theme, locale/time, scroll position and animation state. Compare like for like. Browser versions and rendering hardware may affect pixel output. Wait for actual fonts, image decode and UI readiness using bounded conditions. Freeze dates or deterministic fixtures only where valid. Mask sensitive/volatile regions only with justified approval; do not mask meaningful changing UI.

Illustrative Playwright assertion (existing approved baseline and configured runner required):
```ts
await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible();
await expect(page).toHaveScreenshot('projects-desktop.png', {
  animations: 'disabled'
});
```
This is a static screenshot checkpoint, not proof of motion. CSS/WAAPI animation handling may differ from JS-driven GSAP or canvas; explicitly control a test-only state using approved hooks when needed. Record screenshot scope, threshold, tolerance and reason; choose thresholds from approved design tolerance rather than hiding changes. Compare expected/actual/diff side-by-side, then inspect meaningful typography, spacing, overflow, color, variants, focus and responsive changes. Do not auto-update snapshots because they failed. New approved design change requires review of each baseline diff, explicit approval and revision history. If baseline missing, report new capture as candidate, not successful comparison.

Use actual screenshot files from authorized runs, not generated illustrations. Protect private content and credentials in images and traces. Keep visual and functional results separate: identical screenshot does not prove working forms, navigation, accessibility or persistence. Report dynamic masks and excluded areas.
