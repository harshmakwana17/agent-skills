# Platform mapping and design-to-code consistency

During planning record proposed mappings in existing Markdown; the following describes later authorized implementation. Do not create code/configuration or change live sites before approval. Inspect stack and versions; verify feature support from official docs. Keep source-of-truth direction explicit.

| Target | Mapping strategy | Verification |
|---|---|---|
| Plain CSS | Semantic custom properties derived from source tokens; document cascade/theme scope, fallbacks and units | Computed styles, theme inheritance, contrast |
| React or other component framework | Reusable components with typed/validated contracts, token consumption via CSS or chosen styling layer | Render states, prop combinations, accessibility, SSR/hydration if applicable |
| Tailwind | Map semantic roles to installed version's supported theme/configuration mechanism; avoid mixing version-specific syntax | Built CSS, class discovery, theme overrides, no unnecessary raw values |
| Webflow | Native variables, reusable components, style guide and approved Client-First naming; map supported modes/types only after checking Designer capabilities | Actual variables, bindings, class naming, breakpoints and published preview if authorized |
| Figma or other design tools | Map approved tokens to supported variables/styles and variants; document import/export limitations and source ownership | Compare values and variants; no fabricated sync or tool links |

## Webflow-specific workflow
Read NAMING and CSS-RULES. Use Client-First conventions where approved, reusable components and existing global variables/style guide; avoid renaming existing classes without approved impact analysis. Prefer native controls and interactions where adequate; custom CSS/JS only when requirements need it and coding is authorized. Verify variable modes, responsive overrides, units and component properties in the actual Webflow environment; do not assume every DTCG token type or alias round-trips. Respect current site breakpoints and cascade. Document non-native mappings, custom embed locations and limitations. Never publish without separate permission.

## Synchronization and drift
Choose one editable source (native variable collection, approved token registry or another agreed source). Document target mapping, conversion rules, version, owner, and whether generated files are immutable. Do not claim automatic synchronization unless configured and verified. Audit actual source and computed values; distinguish intentionally local overrides from drift. Avoid duplicate variables for the same semantic role and conflicting global CSS. If mapping is lossy, record it and propose alternatives. Do not install build tooling solely to achieve theoretical portability. For complex systems consider a token transform/build process only after approval and version verification.
