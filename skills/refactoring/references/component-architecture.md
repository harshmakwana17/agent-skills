# Component architecture and reusable UI

Inventory approved UI first. Compare screenshots, DOM, accessibility tree, props and state transitions. Reuse the existing component system, not a parallel library. Group by shared semantic intent, not just visually similar markup.

## Component contract
Record callers, variant and default values, native element type, children/slots, ref behavior, class merging, event payload/order, controlled/uncontrolled state, stable keys, focus, labels, disabled and loading states, form participation, responsive behavior and motion hooks. Include analytics selectors, IDs, CMS/automation attributes and tests. Preserve public exports and existing prop semantics. Use compatibility adapters for consumers that cannot migrate in the same batch.

## Safe extraction
- Start with a representative pair of truly equivalent implementations. Preserve DOM structure and wrapper count where CSS, positioning, selectors or accessibility depend on it.
- Keep state in its existing owning boundary. Do not unintentionally turn a controlled input into uncontrolled or remount it by moving keys. Avoid creating component types inside render.
- Preserve native button/link semantics, form button type, href, target, disabled state, keyboard activation and event cancellation. Do not replace buttons with divs. Preserve ref support according to installed React version and existing library contract.
- Class merging must retain existing overrides and cascade; do not assume utility class order alone resolves conflicts. Do not overwrite consumer className or silently force a default prop. Keep existing variants and intentional differences.
- Use narrowly named props or composition rather than one giant component with unrelated variants. Do not add an abstraction until it serves a real shared need.

## Example inventory
| Candidate | Same intent? | Contract risk | Decision |
| --- | --- | --- | --- |
| Two submit buttons | yes, if native form and state match | default type, loading, disabled | extract after baseline |
| Navigation link and form submit | no, different semantics | keyboard/form behavior | separate primitives |
| Repeated icon wrapper | maybe | accessible label and CSS size | inspect consumers first |

## Verify
Render every actual variant in existing style guide and representative pages using the same component imports. Compare normal, hover, focus-visible, active, disabled, loading and error states. Test keyboard navigation, event counts, form submission, focus restoration and responsive layout. Do not update snapshots just because DOM changed; inspect whether changes affect consumers.
