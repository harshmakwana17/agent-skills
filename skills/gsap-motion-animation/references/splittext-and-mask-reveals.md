# Signature SplitText masked heading reveals

## Choose the split intentionally
- Lines are preferred for editorial multi-line headings; words work for short statements, chars only for small labels or tightly scoped effects. Long paragraphs generally use a modest opacity/translate entrance without splitting. Preserve semantic h1/h2, real text, wrapping, language direction and selection where needed.
- GSAP 3.13+ supports native `mask`, `autoSplit` and `onSplit`. Verify the installed plugin/core versions and register SplitText. For earlier supported versions use a locally scoped overflow wrapper with tested cleanup or propose an approved upgrade; don't pass unsupported options or install automatically.
- Mask the same split unit that moves. Use `yPercent` near 100–110 for below-mask entrance, 0 final, and a confident ease-out. Set `mask: 'lines'` with `type: 'lines'` for the usual pattern. Native masks clip overflow; test actual font line-height, ascenders, descenders, accents, italics and focus. Do not set global overflow hidden on heading or page as a substitute.
- Split after appropriate font/layout readiness if needed, but do not hold the whole page hostage to fonts. On resize or font changes, line splitting can change; use autoSplit and build animations inside onSplit. Return the animation so the plugin can manage it through re-splits. Avoid cached references to old line nodes. When text/content changes, dispose and recreate in the owning component.
- Accessible names: automatic aria handling is useful for plain text. Rich links/buttons or meaningful inline semantics need manual review; do not aria-hide interactive descendants. Prefer splitting only decorative noninteractive text or use a different effect. Test screen-reader output and selection. Avoid duplicated visible and accessible text.

## Recipe A: hero line mask, no scroll gate
Illustrative module for compatible GSAP 3.13+, already approved dependencies, and plain noninteractive headings. Base markup remains readable; call in owning lifecycle after the DOM is ready. This recipe scopes media and splits, not whole-page styles.

```js
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(SplitText);

export function mountHeroHeading(heading) {
  if (!heading) return () => {};
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    let split;
    try {
      split = SplitText.create(heading, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(self.lines,
            { yPercent: 105 },
            { yPercent: 0, duration: 1.05, ease: 'power4.out',
              stagger: 0.11, overwrite: 'auto' });
        }
      });
    } catch (error) {
      split?.revert();
      // Report to the host; avoid hiding content before initialization.
      throw error;
    }
    return () => split.revert();
  });
  return () => mm.revert();
}
```

Owner must catch failed mounting and preserve visible semantic content; if a library mutates DOM before throwing, restore the original owned markup safely at the component boundary (never overwrite user edits or framework-managed children). Use explicit ownership/idempotency registry to avoid double mount. Test with delayed fonts; an early animation may already be complete when lines reflow, and should not unexpectedly replay.

## Recipe B: section heading on scroll
For one-time scroll reveals, put ScrollTrigger on a stable unsplit parent or the heading, not a moving line. Create the tween inside onSplit; return it. Use `start: 'top 88%'`, `once: true` as proposed defaults, not fixed rules. When re-splitting, verify previous trigger disposal and completed state. A robust host registry tracks whether a once-only reveal has played, restores final state after rebuild, and kills only its owned trigger when rebuilding/disposing. If refresh or re-split causes replay, separate trigger state from tween, keep a stable trigger and rebuild the line tween from the current state. Never use `once` and assume it persists across new instances. Use native visibility or IntersectionObserver for lazy initialization only when it won't miss already-visible text.

## Recipe C: smooth heading stagger inside a composed scene
Use a parent scene timeline for static, ready-to-measure elements; if dynamic split text may rebuild, isolate the text timeline and coordinate through stable labels/events, or rebuild the entire owned scene with state preservation. Do not append a re-splitting tween repeatedly to an old parent timeline. Give line reveal ~0.9s with 0.1s stagger, supporting copy a short move overlapping the last line, CTA/media secondary. Bound total stagger amount for long headings. Start at final state for reduced motion and after a once-only scene completed.

## Legacy and debugging
If native masks unavailable, wrap each split node in a dedicated clipping element, save ownership and ensure unwrap/revert in reverse order; avoid ad-hoc `innerHTML` replacements, duplicate wrappers and untested line wrapping. If clipped text, inspect line box, mask size, font metrics, and nested transforms. If flashes, ensure no global hidden CSS, initialize at the correct lifecycle, keep failure recovery; don't replace readable SSR text with an empty shell. If line breaks jump, test fonts, width changes, dynamic content and refresh ordering. If duplicate wrappers, audit registry and route teardown. Test literal text, RTL/complex scripts, emoji and inline formatting; fall back to non-split text if integrity cannot be preserved.
