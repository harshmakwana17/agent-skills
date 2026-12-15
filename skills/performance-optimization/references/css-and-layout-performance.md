# CSS and Layout Performance

Read the approved CSS technology, version, naming and style guide. Client-First rules apply only if selected; preserve semantic classes, component variants, global tokens and responsive structure. Tailwind v3/v4 configuration and class detection differ; consult installed version before changing. Do not convert the project to a new styling system for a performance audit.

## Audit
- Trace stylesheet request chain, render-blocking time, actual style recalculation, layout/paint and stylesheet transfer. Coverage at one viewport/state does not prove unused CSS. Include hover, focus, disabled, dynamic CMS/classes, dark mode, animation states, responsive variants and routes before removal.
- Reduce measured duplicate or noncritical CSS through existing build pipeline and reusable components only when cascade, specificity, order, inheritance and computed styles are preserved. Avoid global resets or selector rewrites that change layout. Don't indiscriminately inline critical CSS or defer styles; test flash of unstyled content, hydration and caching tradeoffs.
- Diagnose horizontal overflow, text clipping, font-driven shifts and sticky/pinned behavior. Reserve actual content space rather than hiding overflow to manipulate metrics. Inspect expensive filters, shadows, masks, backdrop effects and paint regions; retain approved visual treatment and obtain approval for any fidelity tradeoff.
- Prefer measured efficient animations of transform/opacity when behavior remains equivalent. Do not replace approved masks or timeline design without approval. Batch reads/writes; scope `will-change` to necessary elements and remove when appropriate. CSS containment can change layout, clipping and focus; test accessibility and scroll.

## Verify
Compare computed styles and screenshots at approved breakpoints and boundary sizes, hover/focus/active/disabled states, touch and keyboard, light/dark modes and actual transitions. Preserve Work Sans only where it is already selected, never force font changes. Maintain button hover rules (no added scale/lift/bounce), smooth FAQ/navbar and approved sidebar direction. Keep style guide and actual component imports aligned. Report measured CSS byte and layout/paint changes separately.
