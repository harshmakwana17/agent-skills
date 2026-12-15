# Regression Testing and Verification

## Comparison protocol
Use exact baseline and changed revisions, same production-equivalent command, tool versions, hardware, region, browser, viewport/DPR, cache state, fixtures, interaction sequence and workload. Record each repeat, median and spread. Compare tail percentiles only with adequate sample count. Use same measurement units; percentage reduction = (before - after)/before × 100 for lower-is-better metrics when baseline nonzero. Record negative changes and noisy/incomparable results. Never infer field improvement from immediate lab results.

## Preservation matrix
| Area | Required checks when applicable |
| --- | --- |
| Visual | Approved screenshots, typography, colors, spacing, masks, responsive states |
| Interaction | Buttons, forms, FAQ/navbar/sidebar, keyboard, focus, reduced motion, touch |
| Animation | Real timing, easing, triggers, scroll, route return, resize, cleanup |
| Rendering/SEO | Public HTML, metadata, schema, status codes, canonical, indexability, hydration and loading |
| Application | Existing user journeys, editor/live preview, import/export, state, persistence, navigation |
| Security/data | Login/session, permissions, tenant/RLS, cache scope, transactions, payments and webhooks |
| Services | API contracts, errors, provider consent/events, quota, cost and fallback |

Use Software Testing for relevant actual checks and Debugging for failures. Test visual baseline under deterministic fonts/content/viewport; static snapshot cannot verify animation. Do not modify expected output, skip assertions or remove features to pass. Mark pre-existing failures separately. Report PASS, FAIL, FLAKY, BLOCKED, NOT RUN or approved N/A with actual evidence and coverage; an implemented optimization without retest is NOT VERIFIED.

## Batch and rollback
After each approved batch inspect diff for unrelated changes and run scoped measurement/functional tests. If performance worsens or a protected contract fails, stop; record tradeoff, investigate, and propose correction or rollback. Reverse only owned changes with approval and preserve user edits; never restore insecure state. Migration/provider/live config recovery needs separate safe plan. No commits/pushes/deploys without separate authorization.

## Final report
List findings and status, exact changed files and revisions, baseline/current metrics + samples/spread, cost/resource tradeoffs, visual/function/SEO/security test evidence, remaining blockers, rollback and documentation sync. Recommend release hold for material unverified critical paths or regressions. A green Lighthouse score is not release approval. See [templates.md](templates.md).
