# CSS and responsive debugging

## Diagnose the cascade
Inspect DOM element, computed style, inherited tokens, specificity, cascade layers, source order, media/container queries and inline animation styles. Identify the winning declaration before editing. Check flex/grid intrinsic min-size, image dimensions, box sizing, margins, positioning, containing blocks, stacking context, overflow clipping and transforms. Measure the actual overflow-causing element; don't add overflow:hidden globally or hide essential content.

## Tailwind and Client-First
Confirm installed Tailwind major version and project source detection/config. Inspect emitted production CSS for missing classes; dynamic string concatenation may prevent detection. Prefer approved static variant maps, supported version syntax and correct import/layer order. Use Client-First semantic hooks only when selected; preserve BEM, CSS Modules or existing methodology otherwise. Trace duplicate CSS and component usage; fix the canonical shared component rather than adding page overrides or broad !important. Style Guide must import the same real components. Preserve approved tokens, brand fonts and variants.

## Interaction regressions
Button hover changes background/existing border color without scaling, lift, translation, bounce or a new border; keep visible focus. FAQ/navbar both open and close smoothly; sidebar uses approved slide direction and mode. Check transition interruptions, focus return, scroll lock ownership, keyboard and reduced motion. Do not force a global animation reset that affects unrelated features.

## Verify
Use required desktop/tablet/mobile widths and boundary widths between breakpoints, zoom/reflow where relevant, long text, empty states and actual content. Inspect horizontal overflow, focus visibility, stacking and touch/keyboard. Compare before/after screenshots only as visual evidence, not full functional verification. Confirm global styles do not break other consumers. Record exact viewport and browser.
