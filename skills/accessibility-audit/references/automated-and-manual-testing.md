# Automated and manual accessibility testing

Select installed and authorized tools based on project and evaluation goal. Review commands, target, configuration, data handling and side effects. Prefer local testing and synthetic fixtures. No automatic package installs, CI changes or external scanner submission. If unavailable, record BLOCKED/NOT RUN and give specific steps.

| Tool class | Use and limitation |
| --- | --- |
| axe-core / Playwright | Automated detectable rules in specific states; incomplete WCAG coverage, inspect flags and incomplete/manual review results. |
| Lighthouse | Tool-specific weighted accessibility score; not complete conformance. |
| WAVE / Accessibility Insights | Candidate issues and guided manual checks; respect private URL/data boundaries. |
| Browser DevTools | Accessibility tree, computed names, contrast and DOM; not actual screen reader output. |
| NVDA / JAWS / VoiceOver / TalkBack | Real supported AT sessions; record combinations and actual behavior. |
| Contrast and zoom tools | Verify rendered values, actual zoom, spacing and interaction states. |

Illustrative test using an already approved Playwright/axe setup (adapt installed package APIs):
```js
import AxeBuilder from '@axe-core/playwright';
const results = await new AxeBuilder({ page }).analyze();
// Record violations, incomplete checks, rule/version and page state.
// Review each result and run independent manual tests.
```
Do not restrict rules or suppress failures to inflate results. Explicitly record configured tags, standard version and coverage limits; tool rules do not map one-to-one to all criteria. Re-run scans after opening overlays, validation errors and asynchronous state changes. Do not treat automated scan as screen reader or full-page pass.

Manual matrix: keyboard-only journey; real AT; contrast; 200% text resize; reflow; text spacing; touch/drag alternatives; orientation; forced colors; reduced motion; media alternatives and dynamic states. Record PASS/FAIL/BLOCKED/NOT RUN/N/A and NEEDS REVIEW with evidence. Avoid unsafe flashing exposure. No actual test execution is implied by this example. See [screen reader](screen-reader-testing.md) and [reporting](regression-and-conformance-reporting.md).
