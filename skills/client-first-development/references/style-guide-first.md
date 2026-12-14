# Project-specific Style Guide first

## Inventory and minimal scope
Derive from approved page/component specs, not a generic template. List each actual font role, color role, shared spacing/layout rule, icon and component variant with requirement ID and intended consumer. Include interactive states required by those components (e.g. normal, hover, focus, disabled, pending for a submitting button); a component variant is not the same as its state. Do not invent forms, tabs, badges, themes, extra button variants or entire sample pages. A planned required consumer is sufficient even before product pages exist.

## Build sequence
1. Confirm approved baseline, plan and actual stack; agree guide path and access. Foundation CSS/tokens and required shared components may be built as part of this first deliverable. No actual product pages until review.
2. Create real route such as `/style-guide` or approved local showcase if no router. Use actual project layout primitives and tokens. Add only examples justified by inventory. Use clearly labeled sample content; no real personal data or live payment, email, deletion or production actions in showcases.
3. Import canonical components, not duplicate markup or mock visual substitutes. Render every approved variant and relevant interaction state with isolated safe fixtures. Keep guide layout distinct from product styling so guide wrappers do not hide broken component styles.
4. Inspect desktop/mobile and keyboard behavior; record actual commands, screenshots or observations if available. Verify route directly, including refresh and production policy. Demonstrate responsive/text expansion and reduced motion where applicable.
5. Present revision, component/state matrix, evidence and limitations. Request explicit owner approval before dependent product page work. Record approval evidence in existing DECISIONS/PROJECT-STATE. If user changes a variant, update draft docs/implementation within approved scope or get revised approval as applicable; resubmit changed guide.
6. Reuse shared modules on actual pages. Compare actual rendered variant/token against guide; keep in sync when approved component changes occur.

## Exposure policy
Recommend dev-only/local if feasible; alternatively an authenticated internal guide or an explicitly public page. Ask owner which. Framework routes can remain accessible through direct URL even when hidden from navigation. Enforce chosen access server-side or exclude from production build/deploy, as applicable. Noindex can prevent intended indexing by cooperative crawlers but is not authentication or confidentiality. Test unauthorized direct access and production route behavior. Do not introduce authentication or a new package without approval. For static hosts without private routes, prefer excluded local preview unless public is authorized.

## Guide readiness evidence
| Check | Evidence |
|---|---|
| All and only required items | inventory cross-check |
| Actual components | import/consumer path review |
| Token parity | computed styles and source review |
| Interactions | observed open/close, hover and focus |
| Responsive | viewport and real-device results if available |
| Exposure | direct access / build check |
| Approval | owner message reference and exact revision |

A screenshot, generated status flag or empty route does not mean the guide is approved. If no browser/tool access, report the limitation and let owner review runnable output before approving. Do not claim tested states not exercised.
