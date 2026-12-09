# Component contracts and responsive media

For each page/component, specify narrow, intermediate, wide and container-specific behavior; source order; content priority; state coverage; keyboard/touch/mouse; constraints; tests and approved exceptions. Preserve essential functionality and information; differences need explicit requirements.

| Pattern | Narrow behavior and verification |
|---|---|
| Navigation | Use accessible disclosure/drawer only if specified; keyboard, focus restoration, escape where applicable, visible current page, no unreachable links. Test resize with menu open. |
| Hero | Allow text wrap and growth; avoid fixed heights; preserve CTA; crop media according to approved focal point. |
| Cards | Intrinsic stacking/wrapping; long labels, images, missing fields, and equal-height behavior only where useful. |
| Forms | Single-column where helpful, visible labels/errors, native controls, input purpose, keyboard/virtual keyboard; do not hide validation or require hover. |
| Dialogs | Fit available viewport, scroll body, keep close/action accessible, manage focus appropriately; test short landscape and keyboard. |
| Tables | Preserve headers and relationships. Use local horizontal scrolling with discoverable, keyboard-accessible access where necessary, or approved alternative representation with equivalent data. Do not blindly convert cells into unrelated cards. |
| Dashboard | Reprioritize approved panels; allow chart and data access; preserve filters, bulk actions and important status. |
| Sticky UI | Avoid obscuring content/focus, account for safe areas, test at zoom and short heights. |
| Carousel | Keep controls operable without swipe; manage focus and hidden slides; respect pause/reduced motion requirements. |
| CMS/rich text | Test real long titles, embedded media, list nesting, empty items, localization and user-generated content. |

## Responsive media
Use img srcset with width descriptors and accurate sizes for resolution switching; let browser choose a source. Use picture for art direction or supported format fallbacks, retaining a meaningful img alt and fallback. Supply intrinsic dimensions or aspect ratio to reduce layout shift. Use max-inline-size:100% and block-size:auto for naturally sized images where appropriate. object-fit:cover is a crop decision, not universally desirable; verify focal point and text contrast.

Avoid lazily loading the likely LCP hero image; lazy-load suitable below-fold media. Do not apply high fetch priority indiscriminately. Verify actual network requests and selected srcset candidates, not just rendered dimensions. CSS-hidden media may still download. For video use appropriate poster, captions/transcript, controls and autoplay restrictions; do not preload heavy desktop assets when mobile fallback is required. For background decoration, verify contrast and avoid encoding essential text in images. Reserve space for embeds and test consent/loading/failure states.

Avoid duplicate desktop/mobile DOM unless justified and approved: duplicate IDs, announcements, forms, analytics and network work create regressions. If alternate rendering is necessary, maintain semantics, stable state and focus, and avoid hydration inconsistencies.
