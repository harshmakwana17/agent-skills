# ScrollTrigger and Lenis

## Scene contracts
Decide once/replay/scrub/pin explicitly. A reveal usually uses a stable trigger and one-time playback; parallax or storytelling may scrub; pin only when necessary to convey progression. Never pin every section. Define start/end relative to content and viewport; use function values and invalidateOnRefresh when measurements depend on layout. Test short pages, bottom-of-page scenes and fast scroll. `clamp()` trigger positions need compatible GSAP version (3.12+). Disable debug markers in production.

Use stable wrappers for trigger/pin and animate children; transforms on pinned ancestors and nested scrolling can break position assumptions. Review pin spacing, flex/grid, resize, scroll restoration and preceding pins. Refresh after actual layout changes (font, media, CMS, route, orientation), not each scroll frame. `ScrollTrigger.update()` tracks current progress; `refresh()` remeasures layout. Batch/debounce meaningful refresh requests; never fire refresh in a feedback loop. Use gsap.matchMedia for approved breakpoint/reduced-motion policies and revert owned contexts. Use a simpler native layout on mobile when heavy pinning or horizontal movement is not justified.

## Smooth scroll ownership
Lenis is optional. Preserve native scrolling when disabled, keyboard navigation, anchors, focus visibility, nested modal/table scroll and browser history. Avoid two Lenis instances or Lenis plus ScrollSmoother on the same scroll root. Check wrapper/content setup and official API for installed version. Do not add scrollerProxy by habit; only use it when an actual nonstandard scroller needs integration and test coordinates.

```js
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Application-level owner only; call once, not per page/section.
export function mountSmoothScroll() {
  const lenis = new Lenis({ autoRaf: false });
  const onScroll = () => ScrollTrigger.update();
  const tick = seconds => lenis.raf(seconds * 1000);
  lenis.on('scroll', onScroll);
  gsap.ticker.add(tick);
  return {
    lenis,
    dispose() {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
    }
  };
}
```

Host must conditionally mount for approved motion preferences; use official Lenis CSS/options for installed version, restore native scroll on disposal, and coordinate route restoration and owned trigger refresh. Official integration may recommend `gsap.ticker.lagSmoothing(0)`; this changes global ticker behavior, so only application owner may decide/document it after evaluating the whole app. Do not set it per component. No duplicate RAF when using ticker. React provider may already own RAF; inspect first. Test wheel, touch, keyboard, programmatic scrolling and anchor/back-forward navigation, including reduced motion changes and nested scroll boundaries.

## Scroll debugging
Reproduce without smoothing first. Check actual scroll container, stable trigger geometry, fonts/images, start/end markers, pin spacing, transforms on ancestors, duplicate instances and refresh timing. Inspect only owned triggers, compare before/after route changes. For scroll-jump bugs, confirm layout and restoration order before adding delays. Never disable all triggers globally to fix one component.
