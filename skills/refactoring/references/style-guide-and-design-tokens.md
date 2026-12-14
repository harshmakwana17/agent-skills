# Style guide and design tokens

Use the approved existing design system as the source of truth. If code and guide disagree, record the discrepancy and obtain a decision; do not silently redesign the app. A refactoring request does not authorize new visual direction or type system.

## Token mapping
- Inventory existing primitive and semantic colors, spacing, typography, radii, shadows, motion values, breakpoints and theme mappings. Track actual consumers and computed values.
- Consolidate only equivalent values with the same semantic purpose. Identical hex codes can represent distinct roles; don't merge them solely because they match today.
- Preserve theme overrides, fallbacks, CSS custom property inheritance and runtime theme selection. Maintain font loading, weights, line-height, letter spacing, units and fallback behavior.
- Keep old token exports or aliases when consumed by external packages, CMS or multiple release versions. Deprecation/removal requires planned compatibility and explicit scope.

## Component synchronization
Use the actual existing style guide route or component documentation if present. Real pages and style guide should import the same implementation; avoid a lookalike duplicate. Include only required variants and meaningful states. If no guide exists, propose a scoped guide plan and obtain approval before creating it; don't invent an entire template as a side task. Follow Client-First skill when that naming methodology is selected.

## Review example
A primary button and destructive button may currently share a radius but not semantic color or action. Share radius only if the design contract says they belong to the same token; preserve destructive semantics, focus and disabled rules. Do not replace approved color/typography under the label of consistency.

## Verification
Record token mapping (old name/value, new name/value, theme, consumer, compatibility). Compare actual computed styles on affected pages and guide states, not just token tables. Check responsive typography and contrast; report accessibility defects separately unless their fix is approved. Update `STYLE-GUIDE.md`, `COMPONENTS.md`, `COLORS.md`, `TYPOGRAPHY.md` or existing equivalents only when affected and authorized.
