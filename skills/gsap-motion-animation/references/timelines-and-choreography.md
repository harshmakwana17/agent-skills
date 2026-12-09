# Timelines and choreography

## Timeline craft
- Prefer timeline factories that accept scoped element references and return owned timeline/dispose handles. Use defaults for shared easing/duration; override only for a meaningful beat. `fromTo` for explicit state, `from` for natural final state (watch immediateRender), `to` for known transitions, `set` for intentional instant changes. Do not set hidden states globally.
- Use labels for meaningful moments (intro, headline, support, media, settle). Position `'<':` aligns to previous start, `'>'` to previous end, `'-=0.25'` overlaps the current timeline end; label offsets align across independent tracks. Verify actual durations, particularly with nested staggers. Do not chain dozens of arbitrary delays.
- For a standard stagger with n targets and each t, the group span adds (n−1)t to a tween duration. Use `amount` to bound whole-group offset for variable CMS counts. Select order by reading direction and visual intent; random stagger rarely belongs on readable headings.
- A parent timeline can orchestrate static child animations. Do not have a nested child controlled by its own scroll trigger while the parent also controls its playhead. Scroll-scrubbed timelines map scroll to progress; durations represent relative segment weights, not wall-clock timings.
- State animations should interrupt gracefully. Use one persistent reversible timeline for open/close where appropriate; handle rapid toggles, `reverse()`, interrupted focus/state, and teardown. Avoid queuing timelines on every hover. `overwrite: 'auto'` helps conflicting tweens but is not architecture. Use `quickTo`/`quickSetter` where measurable pointer-follow needs exist, not a new tween each frame.

## Example timeline for a static, already-split scene
Use only with owned static references and a separate split cleanup. If responsive SplitText auto-rebuilds, do not keep stale line refs; coordinate a new scene or independent heading tween instead.

```js
export function createIntro({ gsap, lines, copy, media, cta }) {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  tl.addLabel('headline', 0)
    .fromTo(lines, { yPercent: 105 },
      { yPercent: 0, duration: 1.0, stagger: { amount: 0.18 } }, 'headline');
  if (copy) tl.fromTo(copy, { y: 16, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.65 }, 'headline+=0.55');
  if (media) tl.fromTo(media, { scale: 1.045, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.85 }, 'headline+=0.18');
  if (cta) tl.fromTo(cta, { y: 8 }, { y: 0, duration: 0.45 }, 'headline+=0.7');
  return tl; // caller plays/reverts in a scoped lifecycle
}
```

Use this only when a paused intro will be started promptly. Keep CTA interactive and visible, avoid a timeline that waits indefinitely for optional media. Reduced motion bypasses entrance transforms. Timeline revert restores inline styles; own the split separately.

## Timeline review
Scrub through start, overlap, settle, reverse and re-entry. Test 1 vs many targets, delayed content and interrupted navigation. Check ease consistency, total time, reading order and layout. Record actual expected end state, ownership, cancellation and fallback in ANIMATIONS. Prefer CustomEase only when a repeatable curve is needed; verify plugin availability and use named approved presets.
