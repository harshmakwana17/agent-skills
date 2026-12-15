# Frontend and component documentation

Inventory routes, actual component exports, props, events, state, shared styles and design token definitions. Document purpose, usage, variants, accessibility semantics, keyboard interaction, focus management, responsive behavior, loading/empty/error states and constraints. Use actual import paths and examples; do not invent variants or assume default props. Explain controlled versus uncontrolled state where relevant.

Record SSR/SSG/CSR boundaries and browser-only APIs when supported by source. For animations note triggers, cleanup, reduced-motion behavior, touch/keyboard alternatives and performance concerns. Preserve approved UI and existing motion; documentation is not permission to redesign. Use screenshots only from approved current builds, redact private data and provide alternatives. A visual screenshot does not prove accessibility or functionality.

For style guides link canonical tokens and reusable components; do not duplicate values from stale screenshots. Identify what was statically reviewed versus interactively tested. Acceptance: developers can reuse actual components without breaking existing contract, responsive behavior or accessibility.
