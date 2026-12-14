# Framework architecture and portability

Use existing project conventions first. This skill is not a new framework or scaffold. Ask React/Next.js/other framework and language explicitly if undecided. Rendering, routing and CSS placement follow approved framework version and actual runtime.

## Example Next.js App Router structure
```text
src/
  app/
    layout.tsx
    page.tsx
    style-guide/page.tsx
  components/
    ui/Button.tsx
    ui/Accordion.tsx
    layout/Navbar.tsx
    layout/Footer.tsx
    sections/home/Hero.tsx
  styles/
    globals.css
    tokens.css
    components.css
  hooks/
  lib/
```
Only create required files/folders after approval. Do not create product page skeletons beyond minimal framework bootstrap required for the first Style Guide deliverable; do not build homepage content yet. Handle placeholder root routes according to approved plan. Shared tokens/imports belong to the appropriate global stylesheet entry; Next App Router typically imports global CSS from root layout. Pages Router uses its own entry rules. Use server components where appropriate, client boundaries only where state/event/browser APIs require them. Keep secrets/server modules out of client bundles. Verify hydration, route transitions and CSS ordering in production build.

## React SPA and other frameworks
Use existing router if available; if no router, choose approved local showcase or route strategy without unnecessary library. Import global styles once from entry as appropriate. Shared components live in one canonical module; feature sections and route modules import them. Vue/Svelte/Astro can adapt same role naming and token conventions while using their own component syntax and scoped CSS semantics. No assumption that `className`, JSX or Next.js routing is universal.

## Layout and CSS placement
- Keep token source singular. Multiple CSS files only if useful and compatible with build pipeline. Prefer small explicit ownership boundaries over a directory for every heading.
- Use section/layout wrappers only where needed. Preserve semantic main/nav/footer; avoid duplicate IDs or multiple landmarks without labels.
- Use existing state management and animation engine. Avoid globally attaching event listeners to every route. Data attributes for behavior should remain independent of naming migration.
- Style Guide must render real modules under comparable provider/context/theme, without triggering external writes. Test direct navigation, refresh, route unmount, focus and SSR/client parity.
