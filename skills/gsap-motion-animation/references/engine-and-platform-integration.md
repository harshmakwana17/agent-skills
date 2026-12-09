# Reusable animation architecture and platform integration

## Architecture
Use project conventions rather than inventing a new folder tree. For multiple animated pages, consider a small motion module (tokens/presets, timeline factories, text module, scroll module, registry, platform adapters). Single-section work needs only a scoped helper. Inspect existing GSAP engine first; extend its registry and attribute convention, do not add a second engine. Use explicit initialization and disposal APIs with ownership per root and per element. Keep dependencies centrally registered and load only approved plugins.

### Proposed attribute vocabulary (adapt, do not overwrite existing conventions)
| Attribute | Meaning |
|---|---|
| `data-animate="split-mask"` | Opt-in plain heading mask reveal |
| `data-split="lines"` | lines / words / chars (validated enum) |
| `data-animate="fade-up"` | Subtle transform + opacity |
| `data-animate="stagger"` | Local group reveal |
| `data-animate="image-mask"` | Local image reveal |
| `data-animate="parallax"` | Restrained scroll effect |
| `data-animate="hover"` | Nonessential pointer/focus feedback |
| `data-trigger="load"` | load / scroll / interaction (explicit enum) |
| `data-duration="1.05"`, `data-stagger="0.1"` | finite bounded seconds, optional approved overrides |
| `data-ease="power3.out"` | allowlisted ease preset |
| `data-once="true"` | explicit replay rule |

Use schema validation, safe numeric bounds and enum allowlists. Never evaluate attribute strings as JS or interpret untrusted CMS values as selectors/code. Scope queries to a known root. Separate `data-animate` from styling classes. Prefer explicit data attributes over blanket headings selectors. If selector syntax or property value is invalid, skip and report, preserve readable content. Defaults are proposals.

## Lifecycle checklist
1. On mount, verify required dependencies and DOM readiness, register plugin once, create scoped context/media queries. Check a registry to avoid duplicate mount. Keep base markup visible.
2. Discover opt-in targets. Use eager hero init and optional IntersectionObserver for lower priority scenes, accounting for deep-link/already-visible content. Store split/timeline/trigger/disposer per element. Use bounded observers; no blanket document mutations on every frame.
3. On actual DOM/layout change (CMS render, fonts, images, route, breakpoint), reconcile registry and refresh only as needed. For lazy CMS lists use explicit integration callback or scoped observer; avoid splitting split-generated mutations recursively. On removal, dispose owned handles.
4. On teardown cancel delayed work, disconnect observers, remove listeners and ticker callbacks, revert context/media, dispose SplitText and owned triggers, restore styles and scroll state. Test re-entry and no duplicate wrappers; do not globally kill others. Cleanup should be idempotent. Use cancellation guards for delayed async callbacks.

## Webflow / WordPress
Use existing Webflow interactions or native CSS for simple effects; custom GSAP for advanced choreography where approved. Check site-level script inclusion, available native GSAP features, published/staging behavior and exact library version; do not add duplicate CDN copy or use assumptions about current UI. Prefer Client-First styling classes and dedicated animation attributes. For custom scripts, state exact placement (head CSS only when needed, footer/body JS or approved embed), dependency order, DOM readiness and CMS load hook. Respect platform permissions and never publish without approval. For WordPress use existing enqueue conventions/dependencies, no duplicate script tags or edits to unrelated templates. Test builder preview versus live staging separately.

## React / Next.js / SPA
Use client-side lifecycle for DOM animation; semantic SSR HTML must remain visible and hydrate consistently. Prefer official `@gsap/react` useGSAP when installed/approved, scoped refs, `contextSafe` for later event-created tweens, and `revertOnUpdate` when dependency changes require rebuilding. Otherwise use gsap.context with effect cleanup and explicit SplitText/disposer ownership. Avoid re-splitting framework-managed DOM on arbitrary rerenders; use stable owned plain text and dispose before content changes. Test StrictMode setup-cleanup-setup, route remount, suspense/loading, font changes and dynamic lists. Do not access window/document during SSR. Never let both Motion and GSAP own the same transform; dedicate wrapper/child layers or choose one. Use application-level Lenis ownership, not per page. Preserve native history and accessible navigation.
