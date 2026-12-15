# Focus management

Focus indicates current keyboard operation, not hover. Test visible focus across normal, hover, active, dark/light, forced colors and zoom. WCAG 2.4.7 AA requires visible keyboard focus; 2.4.11 AA requires focused components not entirely hidden by author-created content. Fully unobscured focus (2.4.12) and focus appearance (2.4.13) are AAA unless selected. Check relevant 1.4.11 non-text contrast; don't mislabel AAA geometry as mandatory AA.

Never remove outline without a reliable alternative. Prefer :focus-visible with suitable fallback and token; verify against adjacent backgrounds, overflow clipping and sticky overlays. Use scroll margins/padding or layout changes where needed; test browser scrolling and Lenis coordination. Avoid programmatic focus that steals input while reading or typing.

Modal: capture trigger, choose initial focus appropriate to content/action, prevent background interaction while truly modal, manage keyboard containment and close mechanism, restore trigger or logical fallback if removed. Use native dialog where suitable and test supported behavior; do not assume it handles all cases. Nonmodal disclosure/sidebar should not trap focus by default. When items are deleted, choose adjacent logical target rather than body. When a menu closes, restore focus where appropriate.

SPA navigation: coordinate route title, focus and announcements for meaningful page changes; don't move focus for minor background refresh. For errors, use summary/focus or appropriate inline announcements without losing values. Check state changes and hydration, mobile overlays, nested dialogs, popovers and scroll restoration.

Evidence: focus sequence, visible screenshots, current active element, action, scroll position and actual AT result. Verify no unexpected focus loss or hidden tab stops. See [keyboard](keyboard-navigation.md) and [components](accessible-interactive-components.md).
