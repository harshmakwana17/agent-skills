# Component architecture and patterns

Start from actual screen and flow requirements. Prefer reusable stable primitives (button, link, text field, label, icon) and composed patterns (form, navigation, card, table, dialog) only when meaningful reuse exists. Avoid mandatory atomic-design hierarchy, unnecessary wrappers or large variant matrices. Separate domain-specific behavior from visual primitives. Use slots/composition rather than boolean combinations that create invalid variants.

## Contract for each component
- Stable CMP-ID, purpose, requirements and screen consumers; owner and revision.
- Anatomy, semantic element, content slots, data/props contract, defaults, valid combinations and invalid combinations; distinguish design variants from business logic.
- Token references for roles and sizes, layout constraints, alignment, min/max content, overflow, long strings, localization and RTL if applicable.
- Supported variants (e.g., primary/secondary/destructive), states (default, hover, focus-visible, active, disabled, loading, selected, invalid, expanded, empty, success, error, permission-restricted) only where meaningful. State precedence and transition rules; no impossible combinations.
- Keyboard/touch/pointer behavior, accessible name, roles/states, focus order, error announcement and restoration; use native semantics where possible. ARIA patterns need actual testing, not just attributes.
- Responsive behavior by available width/content, motion and reduced-motion alternatives; do not make hover the sole access method.
- Acceptance checks and test IDs covering usage, interactions, state combinations, themes and edge cases; note dependencies and known constraints.

## Example button contract (illustrative, not approval)
A button performs an action; a link navigates. Variants primary/secondary/destructive if actual requirements need them. State focus-visible must be distinguishable without hover. Loading state should prevent duplicate submission where required, preserve accessible action context, and avoid unexpected focus loss. Disabled semantics depend on whether the action must remain discoverable and native behavior; do not simply reduce opacity. Define label lengths, icon treatment, destructive confirmation policy in product requirements, and contrast in all supported themes. Reuse semantic action/feedback tokens; only add component aliases if independent styling is needed.

## Forms, navigation and dynamic UI
Forms need persistent labels, required/optional semantics, help, inline errors linked to inputs, submission status and recovery. Dialogs need appropriate focus entry, containment, exit and restoration; verify keyboard and assistive tech. Tabs, menus and comboboxes require pattern-specific interaction contracts; avoid reinventing complex widgets when a suitable accessible native/library implementation exists. Data tables need meaningful headers and responsive strategy; distinguish loading, no data, no search results and error. Status feedback should not rely only on color. Review security-sensitive permissions with System Design; a hidden control is not authorization enforcement.
