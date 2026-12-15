# CSS, Tailwind and Client-First accessibility

Inspect approved naming, CSS technology, Tailwind version (if used), design tokens and responsive rules. Client-First applies only when selected. Keep actual reusable components and variants synchronized with the project's style guide, not a generic replacement. Do not force a font or rebuild the CSS architecture in an audit.

- Inspect computed styles across breakpoints, themes, hover/focus/active/disabled/selected/error states. Verify visible focus, non-color cues, adequate contrast, hit areas and spacing. A focus outline clipped by overflow is not a successful fix.
- Preserve logical DOM reading and focus order when using flex/grid order or positioning; CSS visual rearrangement can make keyboard navigation confusing. Avoid display/visibility changes that unexpectedly expose hidden controls. Use visually-hidden patterns only for intentional AT content; verify focusable skip links reveal on focus.
- Support user zoom, font and spacing preferences, forced colors and reduced motion. Do not block native zoom or use overflow-hidden to mask missing controls. Test actual high contrast/forced-colors conditions; use system colors or tested borders when needed; avoid forced-color-adjust:none without a justified, tested reason.
- Use CSS media queries or supported Tailwind variants for motion and focus where available; verify syntax against installed version rather than assuming v3/v4 compatibility. Reuse existing semantic class naming and tokens; avoid duplicate rules or arbitrary variants that obscure focus.

Illustrative focus CSS (adapt token and verify contrast before use):
```css
.button:focus-visible {
  outline: 2px solid var(--focus-ring-color);
  outline-offset: 3px;
}
@media (forced-colors: active) {
  .button:focus-visible { outline-color: Highlight; }
}
```
This is not a universal WCAG pass. Check actual geometry, adjacent backgrounds and sticky overlays. Test approved hover without adding scale/lift/bounce; an accessible focus style is separate from hover behavior. See [contrast](color-contrast-and-design-tokens.md), [reflow](typography-zoom-and-reflow.md) and [motion](gsap-and-lenis-accessibility.md).
