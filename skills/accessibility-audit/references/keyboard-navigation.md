# Keyboard navigation

Test a complete task with pointer put aside. Start at page entry, Tab and Shift+Tab through landmarks and controls, operate native links with Enter and buttons with Enter/Space, use established widget-specific keys, close overlays with Escape where appropriate and recover to a logical position. Check initial navigation, scroll, repeated interaction, errors, disabled states and mobile variants. Do not assume programmatic click proves keyboard access.

- Focus order follows meaningful DOM order and user task. Avoid positive tabindex; use tabindex=0 for genuinely necessary focusable custom regions and tabindex=-1 for programmatic focus targets, not mass tab stops.
- Composite widgets may use roving tabindex or aria-activedescendant following the relevant APG pattern; Tab moves between widgets, arrow keys within where appropriate. Never force application menu keyboard semantics onto ordinary website navigation.
- Ensure no keyboard trap; editors and embedded components require an accessible exit mechanism. Modal containment is intentional only while modal is active and dismissible by an appropriate mechanism.
- Verify visible focus and non-obscured focused elements with sticky headers, banners, smooth scroll and zoom. Hidden/inert UI must not remain in Tab order.
- Single-character shortcuts need disable/remap/focus-only behavior when 2.1.4 applies. Do not override browser/AT shortcuts unnecessarily. Avoid timing-dependent keyboard input.
- Pointer alternatives are separate: dragging and path gestures may need simple-pointer controls even when keyboard works. Confirm equivalent task outcomes.

Log actual key sequence, focus target, action outcome and failure state. Map to 2.1.1, 2.1.2, 2.1.4, 2.4.3, 2.4.7, 2.4.11 or relevant criterion. Browser automation can replay keys but manual inspection must verify meaningful order and usable experience. See [focus](focus-management.md) and [components](accessible-interactive-components.md).
