# Owner UI and motion rules

Inherit Frontend Development's owner-specific rules even if the relevant skill is unavailable. Do not copy a template aesthetic or add visual effects unrelated to requirements. Use Work Sans as a preferred proposal when no approved font exists; verify license, glyphs, loading and contrast. Respect brand choice. Avoid generic repetitive cards, gratuitous gradient blobs, excessive rounded pills, glass effects and invented content. Specific approved treatments are valid.

## Buttons
Only smooth background or existing border color transition (coordinated text color if needed for contrast). No hover scaling, lift, bounce, new border, width/padding changes or indirect scaling by ancestor animation. No `hover:scale-*`, Motion whileHover scale or GSAP button hover scale. Preserve visible focus, disabled and loading states. Use transition-colors or explicit properties, not blanket transition-all. Typical starting duration 150–220ms, not mandatory. Keyboard focus outline is not an unwanted hover border.

## Accordion / FAQ
Use disclosure button with aria-expanded and associated panel. Approve single/multi-open and initial state. Animate actual height or CSS grid approach with content reflow, not arbitrary max-height that clips long text. Keep panel mounted during exit, then make hidden descendants unfocusable/hidden; manage focus when collapsing a panel containing active controls. Test rapid reversal, font load/resize, multiple accordions and long content. Reduced-motion path may be immediate. No abrupt display toggle in normal motion.

## Navbar and sidebar
Ordinary navigation disclosures are not application ARIA menus. Smooth entry/exit; prevent invisible offscreen focus targets. Sidebar side and overlay/push/persistent behavior are owner choices. Use transform-based slide for overlay when appropriate, and measured layout animation for reflow when needed. Modal drawer uses focus management, Escape, return focus and background inert; nonmodal sidebar does not trap focus. Test touch/keyboard, rapid reversal, viewport switches, route cleanup, scroll-lock release and reduced motion. Never arbitrarily choose right or left.

## Advanced motion
Use approved GSAP/Motion/Lenis engine where applicable. Heading SplitText mask/stagger and cinematic timelines only for approved visual direction; keep text semantic, visible on failure, responsive re-split and lifecycle cleanup. Do not attach multiple engines to same animated property. CSS for simple state transitions first. Verify reduced motion and actual performance; do not promise FPS.

## Evidence
Style Guide and product pages need same real behavior. Inspect actual computed transforms and dimensions before/after hover; test FAQ and nav both directions, drawer focus and visibility, viewport reflow and user preferences. Record actual results. WCAG 2.2 AA is an adaptable default target, not an automatic compliance claim.
