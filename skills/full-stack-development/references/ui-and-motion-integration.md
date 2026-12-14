# UI and motion integration

Frontend Development owns detailed implementation. Preserve its owner-specific mandatory rules in every full-stack slice. Read the approved design, brand, typography, CSS rules, components, animation and responsive docs. Do not redesign unaffected pages during API integration.

- Prefer original composition matching the audience and content; avoid generic AI-like layouts, ornamental defaults and fake testimonials or statistics. Work Sans is the preferred proposal only if no approved font; ask, respect the answer and record it. Never override current approved font.
- Buttons: background or existing border-color transition, optional contrast-preserving text change. No scale, lift, bounce, translation, newly appearing outline/border or layout shift on hover. Keyboard focus indicators remain visible. Inspect utility classes, nested wrappers and GSAP/Motion handlers.
- FAQ and navbar: both open and close transition smoothly under normal motion. Keep real semantic controls and accurate expanded state, handle dynamic heights and rapid reversals; disable hidden focus targets at the appropriate stage. Ordinary site navigation uses disclosure semantics rather than an application menu pattern unless justified.
- Sidebar/drawer: ask left/right and overlay/push/persistent behavior if undecided. Smooth directional slide both ways, avoid early unmount, restore focus where appropriate; trap focus only for modal overlays. Handle escape and scroll locking where modal. Support reduced motion and responsive mode transitions.
- UI state: loading, empty, error, success, denied and offline/unknown states as applicable. Keep submission feedback truthful; do not render fake backend success. Long-running operation may display pending status if backend actually exposes it.
- Coordinate GSAP, Motion, CSS, Lenis and Three.js ownership; one writer per property/element, no duplicate smooth-scroll or render loops. Use existing engine and dispose on navigation. Use simple CSS for ordinary state transitions.

## Verification matrix
Check actual hover geometry before/after (including wrapper transforms), pointer and keyboard activation, enter/exit frames, rapid toggles, dynamic text, reduced motion, focus order, mobile/desktop, API pending/failure and session changes. Visual screenshot comparisons alone do not establish motion or accessibility correctness; use browser interaction evidence and manual checks where needed. If the design or required decision is missing, ask before implementing; update canonical documentation first.
