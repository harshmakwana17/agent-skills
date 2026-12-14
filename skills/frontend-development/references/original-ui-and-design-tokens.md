# Original UI, typography and design-to-code

## Design direction
Use the actual approved project identity, content, business goal and user tasks. Inspect real brand assets and design references when supplied. Identify the visual intent (hierarchy, density, type, rhythm, imagery, alignment, interaction). Use references as inspiration rather than cloning. If no design exists, collaborate with UI/UX Design to propose a distinct composition and obtain approval before code. Do not claim to inspect images/designs you cannot access.

A premium UI is not a fixed aesthetic. A dense admin dashboard may need restrained data-first layout; an agency site may need editorial composition and art direction; ecommerce needs usable product discovery. Avoid uniform oversized headings, identical feature cards, default SaaS gradients, random blobs, unnecessary glass, irrelevant badges and invented testimonials. Repeated patterns are legitimate when driven by real content and usability. Never force an agency aesthetic on another project.

## Typography
Work Sans is the owner's preferred normal starting font when unspecified. Propose it as a deliberate choice, not automatic fallback; use approved brand fonts where already specified. Ask for display/body roles, weights, languages, fallback and hosting if consequential. Check actual license and font files; subset only supported glyphs, load necessary weights, avoid flash/layout shifts, and use a sensible fallback. Don't load external fonts without considering privacy and approved hosting. Avoid model-default-looking typography by grounding hierarchy, line lengths, type scale and weight in the approved design. No blanket ban on a font a client explicitly requests.

## Design system
Map primitive/semantic/component tokens to existing source of truth. Prefer reusable spacing, colors, typography, radius and focus tokens, not hardcoded near-duplicates. Avoid global token changes to fix one component without impact review. Preserve CSS strategy chosen by owner. Compare approved page/component layouts at agreed widths; document deliberate responsive differences and actual evidence.

## Button hover policy (mandatory)
- No scale, bounce, shrink, translate or size change on button hover, including parent/wrapper effects and library default hover transforms.
- No new border, outline-as-hover-decoration, border thickness change or layout shift. Change an existing border color or background color; coordinated text color is allowed for contrast. Keep focus-visible outline independent of hover. Preserve disabled/pressed semantics.
- Use explicit transition properties and tokenized duration, typically 150–220ms as a starting point, not a universal requirement. Avoid transition: all. No exaggerated shadows or ornamental motion by default.
- On touch, preserve immediate functional feedback; do not rely on hover to convey essential actions.

Illustrative CSS (adapt to approved stack and tokens, not a scaffold):
```css
.button {
  background-color: var(--button-bg);
  color: var(--button-text);
  border: 1px solid var(--button-border); /* only if approved at rest */
  transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease;
}
@media (hover: hover) and (pointer: fine) {
  .button:not(:disabled):hover { background-color: var(--button-hover-bg); }
}
.button:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .button { transition: none; }
}
```
For borderless buttons omit border entirely if approved; don't add one on hover. The example assumes contrast-tested tokens. An existing focus ring is not a hover border. Verify computed transform/scale and bounding rect on hover, including inherited wrapper effects.

## Quality review
Review actual content, layout, visual hierarchy, image quality, typography, states, responsive differences and interaction polish against approved artifacts. Document discrepancies with screenshot or observation when available. No fabricated pixel-perfect or originality guarantees; subjective review belongs to owner. Fix only authorized deviations.
