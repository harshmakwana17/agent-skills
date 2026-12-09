# Responsive debugging, change control and handoff

## Diagnose before patching
1. Reproduce exact viewport, browser, zoom, device, content/state and approved expected behavior. Record evidence. Check whether reported issue is a requirement change or actual defect.
2. Locate first offending ancestor/element with computed box model, scroll dimensions, bounding rectangles, grid/flex tracks and matched CSS rules. Compare before/after actual breakpoint. Check specificity, inheritance, builder overrides, width/min-width, intrinsic sizes, gap, padding, negative margins, transforms, absolute positioning, pseudo-elements and embeds. Inspect document versus intentional local overflow; do not immediately hide it.
3. For mobile height issues, inspect browser UI/keyboard, viewport units, fixed/sticky ancestors, safe areas and scroll locking. For layout shift, inspect font loads, media dimensions, hydration and late content. For missing controls, inspect responsive display rules, accessibility tree and event bindings.
4. Propose smallest scoped fix aligned with approved contracts and existing reusable tokens. If behavior or shared contract changes, create CR and update affected draft docs before approval. Preserve user changes; no blanket resets, !important escalation or duplicate breakpoint overrides without justified exception.
5. After authorized edits, retest exact reproduction, adjacent widths, shared component consumers, keyboard/touch and regression flows. Record actual evidence. Do not call an issue fixed just because CSS compiled.

## Handoff
Provide exact page/component and requirement IDs, responsive rules, query boundaries, expected content order, media sources/fallback, token/class references, platform notes, approved exceptions, test IDs and open risks. Store canonical decisions in RESPONSIVE.md and linked specs; use DECISIONS for owner answers. Track tasks and defects in existing project files. If a required device or browser is unavailable, mark NOT RUN and identify required evidence for release. No automatic commit, publish or deployment.
