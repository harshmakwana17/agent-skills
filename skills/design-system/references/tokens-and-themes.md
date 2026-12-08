# Tokens, aliases and themes

## Token tiers
1. Primitive: raw design values such as palette.neutral.900, space.3, font.size.2. Do not expose palette choices as business meaning.
2. Semantic: intent such as color.text.primary, color.surface.canvas, color.action.primary, space.layout.gutter. Prefer these in consumers to support future theme changes.
3. Component: e.g. button.primary.background, only if a component needs an independently governed role. Alias semantic tokens when appropriate. Avoid a component token for every CSS property.

Naming is a project decision. Use stable semantic names, consistent namespaces and case; do not encode a changeable color value in a semantic name. Define type, unit, value or alias, description, allowed contexts, theme coverage, origin, and owner. Mark raw values in consuming code only as documented local exceptions (e.g., a geometry calculation), not a blanket violation.

## Interchange format
For portable JSON interchange when needed, consider DTCG Format Module 2025.10. It uses typed tokens with `$type`, `$value`, optional `$description`, groups and references. DTCG is a Community Group specification, not a W3C Recommendation. Verify the actual parser's supported version and types before promising import/export. An illustrative color token in DTCG format (not project approval):

```json
{
  "palette": {"neutral": {"900": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.08, 0.08, 0.08], "alpha": 1}}}},
  "color": {"text": {"primary": {"$type": "color", "$value": "{palette.neutral.900}"}}}
}
```

Do not represent DTCG aliases as CSS variable syntax in source JSON. CSS and platform export adapters are derived outputs. For simple sites a documented CSS/native variables registry can be sufficient. Avoid parallel editable sources; designate canonical authority and sync direction explicitly. Use a resolver compatible with the intended format/version for multiple contexts if needed; do not assume arbitrary JSON overrides conform.

## Validation
- Unique token paths and normalized platform names; no collisions after conversion.
- Every alias resolves, is type compatible and acyclic; detect self references and longer cycles using a dependency graph.
- Explicit units and valid ranges; distinguish dimensions, numbers, durations, colors, font weights and composites. Do not flatten lossily without warning.
- All supported themes resolve all required semantic/component roles; identify fallback policy explicitly, never rely on hidden leakage.
- Evaluate contrast for actual composited foreground/background pairs, including translucent layers, gradients and interaction states; static token names alone prove nothing.
- Record intended responsive values and platform limitations. Preserve type semantics on round-trip where tooling supports it; otherwise report lossy mappings.

## Theme behavior
Ask which modes exist. Specify theme scope (global, brand, tenant or component), supported contexts and precedence. If applicable, explicit user preference overrides system preference, then project default; define reset behavior, persistence constraints, initial rendering and system preference changes. Do not mandate persistence or storage if privacy/architecture disallows it. Specify first-paint strategy and no-flash goal only where feasible; verify actual behavior. Test native controls, dialogs, overlays, forms, charts, images, focus and feedback in every approved theme. Do not assume all images need alternate assets. Reduced motion is independent of dark/light theme; support user settings. High contrast/forced colors may require native adaptations rather than another manually curated theme.
