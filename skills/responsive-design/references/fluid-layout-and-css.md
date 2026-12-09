# Fluid layout and CSS patterns

Examples are illustrative CSS, not approved project code. Map values to the existing design system and verify supported browsers before implementation.

## Intrinsic layout first
- Apply consistent box-sizing policy; inspect the existing reset. Prefer width: 100% with a max-inline-size for containers and flexible gutters over fixed layout widths. Avoid 100vw for ordinary content wrappers (scrollbars can introduce overflow).
- Flex items default to intrinsic minimum sizes; use min-inline-size: 0 on the specific shrinking item when necessary. Use flex-wrap and meaningful flex-basis; do not squeeze actionable text below usable width.
- Grid minmax(0, 1fr) allows tracks to shrink below min-content; handle descendants explicitly. For wrapping cards, minmax(min(100%, 16rem), 1fr) prevents the minimum from exceeding the available container. Choose auto-fit or auto-fill based on whether unused tracks should collapse. Preserve logical DOM order.
- Use overflow-wrap: anywhere for unbroken identifiers where appropriate. Avoid global word-break: break-all or blanket overflow hidden. Check fixed widths, gaps, padding, transformed and absolutely positioned elements, intrinsic media and third-party embeds.

```css
/* Illustrative: map sizes to approved tokens. */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
.card { min-inline-size: 0; }
.card__title { overflow-wrap: anywhere; }
```

## Fluid scales
For a linear preferred value between widths Wmin and Wmax in CSS px, values Vmin and Vmax in px at a specified base font size R:
- slope = (Vmax - Vmin) / (Wmax - Wmin); vw coefficient = 100 * slope.
- intercept in rem = (Vmin - slope * Wmin) / R.
- min/max in rem = Vmin/R and Vmax/R. Use ordered min/max; negative slope requires explicit reversed endpoint logic. Wmax must exceed Wmin. Document rounding and assumptions.
Example 24 to 48px over 360 to 1200px at 16px root: clamp(1.5rem, calc(0.8571rem + 2.8571vw), 3rem). This hits the endpoints at the assumed root size, not every user font preference. Test 200% text resize and 400% zoom; avoid pure vw typography and avoid clamping text in ways that suppress user scaling. Choose fluid spacing only if it improves layout and does not undermine target sizes. Line height usually unitless.

## Container queries
```css
.card-region { container: card-region / inline-size; }
.card-body { display: grid; gap: 1rem; }
@container card-region (min-width: 36rem) {
  .card-body { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
}
```
Query descendant layout based on the container's available size. Size containment can affect intrinsic sizing; test wrappers and nested containers. Prefer fallback base layout; use @supports where needed. Container units such as cqi are not a substitute for establishing a valid container. Inspect actual browser support.

## Viewport height and safe areas
Use min-height rather than fixed height for content sections. svh suits a stable small viewport fit; dvh tracks changing browser chrome and may resize during scroll; lvh uses large viewport size. Provide a supported fallback (e.g. min-height: 100vh before min-height: 100svh) only if appropriate. A modal or app shell needs explicit accessible scroll behavior; never assume viewport units solve on-screen keyboard overlap. Use env(safe-area-inset-*) with appropriate defaults when edge-to-edge design is approved; test actual devices and existing viewport configuration. Keep zoom enabled.
