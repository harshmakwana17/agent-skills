# CSS, Tailwind and Client-First

Treat computed appearance and responsive behavior as contracts. Inspect installed styling technology, Tailwind version and build scanning, CSS layers, style ordering, breakpoints, tokens, approved naming, CMS and script selectors. Client-First is conditional on approved project naming; it is not synonymous with Tailwind or a required migration.

## Consolidation workflow
1. Inventory repeated declarations alongside their selectors, media/container queries, specificity, layer, source order and states. Compare computed styles, not just source text.
2. Find real shared intent. Tokenize stable common values only where approved design tokens match. Keep intentional context-specific differences. Avoid changing units, breakpoints or fallback semantics.
3. Use existing conventions: semantic classes, CSS Modules, utilities, approved @apply or platform-native classes. Tailwind v3 and v4 differ in configuration and CSS directives; verify installed compiler and scanning behavior. Dynamic class strings may be missed by static generation; preserve explicit discoverable utilities or approved safelisting.
4. If moving a class, map HTML, components, JS selectors, data attributes, Webflow CMS, Finsweet attributes, custom code, analytics and tests. Preserve existing selector contracts or add a documented compatibility period when approved. Check native Webflow Designer behaviors if relevant and tools available; do not claim publish or Designer changes.
5. Preserve layer order, pseudo-elements, stacking context, positioning/containing blocks, overflow, flex/grid sizing, inheritance, transitions, dark theme and reduced-motion rules. Avoid blanket !important, overflow-hidden, or resets to conceal regressions.

## Owner-specific interaction rules
Preserve approved existing design and hover behavior. New button patterns follow Frontend skill: no scale/lift/bounce/translation, no new border at hover; smooth background or existing border color change, visible focus. Keep accordion expand and collapse smooth, navigation transitions smooth, sidebar approved slide direction and keyboard behavior. Flag an existing conflict rather than changing it silently. Work Sans is not a mandate to replace current typography.

## Verify
Compare all approved breakpoints, representative content lengths, orientation, themes, state styles, keyboard focus and overflow. Capture before/after computed properties where visual changes are suspected. Verify CSS production build, dynamic variants and CMS pages. Preserve text zoom and reduced-motion behavior. Treat screenshot differences as findings to investigate, not reasons to regenerate baselines indiscriminately.
