# HTML, CSS and JavaScript to Webflow

## Capture a trustworthy source

Inspect the authorized source and render it in a safe context where permitted. Record CSS viewport sizes, device pixel ratio, zoom, root font, loaded font files, browser, scroll state and content version. Check CSS rules and computed values. Capture stable views after fonts and images settle. Sample static layout separately from animated start, midpoint, end and replay. Avoid running untrusted input code or live submissions.

For each section record the source selector, DOM order, native target, class and token, link or CMS binding, data attributes, pseudo-elements, interaction owner and responsive overrides. Preserve IDs, hashes, nested positioning, containing blocks, z-index, overflow, grid children and any relationships used by scripts. Preserve content exactly unless copy edits are requested.

Complete the shared style map on the actual Style Guide before recreating the first section. Transfer source heading properties to the matching heading-style class and shared button properties to the base or appropriate combo. Keep section layout separate.

Treat the source hierarchy as the conversion baseline. Add only essential Webflow wrappers. If a widget changes the rendered DOM, verify direct-child selectors, sibling order, focus order and accessible semantics. Do not add a generic wrapper stack where it changes geometry. Do not reproduce browser-generated nodes, runtime clones or duplicate mobile navigation by accident.

## Numeric fidelity without authored pixel styling

Use CSS pixels for source measurements, screenshot comparisons and viewport labels only. Use rem for fixed design lengths including type, gaps, padding, radii, border widths, offsets, icons, shadows and max widths. Use unitless line height where faithful. Use em for intentional type-relative tracking, % or fr for proportional layout, auto and intrinsic sizing for natural content. Use viewport units only where the design calls for them. Do not write px declarations in the Style panel, custom CSS, variables or custom animation distances. Never hard-set a pixel root size to force parity.

1. Measure the target's computed root font at the reference width. Convert a fixed length using `rem = source CSS pixels / target root CSS pixels`. For a 16-unit root, 24 becomes 1.5rem, 1 becomes 0.0625rem and 72 becomes 4.5rem. Keep sufficient precision. Do not assume a 16-unit root on a fluid-root project.
2. Use native Webflow function variables or the property's custom value for `clamp()` on genuinely fluid type and spacing. Match constants and stepped rules as designed. Do not create a new fluid scale that changes line wraps or double-scales a fluid root.
3. For constant root R, viewport endpoints W1 and W2, and measured lengths S1 and S2, derive `m = (S2 - S1) / (W2 - W1)` and `b = (S1 - m * W1) / R`. Use `clamp(min(S1,S2)/R rem, b rem + (100*m)vw, max(S1,S2)/R rem)` as a formula, substituting numbers and correct signs. Use subtraction for a negative slope. Avoid division by zero. For a changing root, fit against actual roots and check intermediate points or split into native breakpoint overrides.
4. Example with R=16, 32 at 400 and 64 at 1200 gives `clamp(2rem, 1rem + 4vw, 4rem)`. At 800 the computed length is 48. Verify both clamps, zoom, large text and actual line breaks. Test a reference midpoint. If it differs, identify a stepped rule, capped container or additional breakpoint.
5. For an unsupported native numeric setting, check native units and other equivalent controls first. Preserve the site's system breakpoints and intrinsic image metadata. Distinguish engine-generated pixel transforms and runtime measurements from authored CSS. Flag a pixel-only design control that cannot meet the brief and obtain direction before an exception.

## Reconstruct responsive behavior

Build the base desktop structure once. Review inherited larger breakpoints if enabled, then tablet, mobile landscape and mobile portrait. Match layout transitions, order, hiding and touch behavior. Check just above and below actual breakpoints and between reference widths. Preserve text and functional elements, avoid duplicate markup for separate devices. A missing mobile reference calls for a question about expected behavior or an explicitly authorized proposal.

## Compare and repair

Compare like-for-like screenshots with the same content, font loading, viewport, zoom, device scale and animation state. Use an overlay or image diff where available. Check landmarks from outside inward. Fix root font and font face first, then global container, grid, gaps, text wraps, image crop, borders and effects. Measure bounds for key elements. Document deviations in CSS pixels and explain any antialiasing or dynamic content excluded. Do not mask unexplained differences. Target zero unexplained layout discrepancies. Obtain agreement on any tolerance. Without a comparable source, mark exact parity unverified.
