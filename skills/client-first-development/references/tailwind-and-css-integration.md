# Tailwind and CSS integration

## Choose one styling ownership model
A: utility-only Tailwind (valid if selected, not this methodology). B: semantic Client-First hooks plus static Tailwind utilities; preferred when both selected. C: semantic markup with selective shared component CSS; useful for repeated patterns. B with selective C is the recommended starting profile, not an automatic decision. One property has a clear owner; avoid parallel class systems that duplicate styles. Class order in markup does not determine Tailwind cascade.

## Tailwind v4 illustrative setup
Use only after stack and values approved. Inspect package versions, framework integration and existing stylesheet. Do not create a second Tailwind entrypoint. Example tokens below are fictional, not imposed brand defaults.

```css
@import "tailwindcss";
@theme {
  --color-action: #1a0e11;
  --color-action-hover: #7a1218;
  --color-action-text: #ffffff;
}
@layer components {
  .padding-global { @apply px-6 md:px-10; }
  .container-large { @apply mx-auto w-full max-w-7xl; }
}
```

```jsx
<section className="section_home-hero relative py-16 md:py-24">
  <div className="padding-global container-large">
    <h1 className="home-hero_heading text-4xl md:text-6xl">Headline</h1>
    <Button variant="primary">Get started</Button>
  </div>
</section>
```

If dynamic themes are approved, use one canonical semantic custom-property source with version-appropriate theme alias mapping, e.g. v4 `@theme inline` for aliases referencing variables that resolve on the element. Verify actual computed values in every supported theme. Do not create duplicate values in CSS, config and component files. Keep token choices traceable to design docs.

## Tailwind v3 and scoped styles
v3 projects typically use `tailwind.config.*` theme extension, `content` globs and `@tailwind` entry directives. v4 uses CSS-first `@theme` and source detection, with version-appropriate `@source` where needed. Verify installed version, compiler, preprocessors and official guidance; do not paste v4 syntax into v3 or blindly migrate. v4 `@reference` can make theme/custom definitions available to separately processed CSS Modules or style blocks without re-emitting CSS, where needed. Do not presume Sass compatibility with v4 processing; choose an approved working build pipeline.

## Variants and scanning
Map every allowed prop value to a complete literal class string. Avoid `bg-${color}-600`, dynamic fragments and uncontrolled user-provided classes. Ensure monorepo/shared package paths, conditional variants and CMS-sourced approved mappings are covered by actual compiler detection; use version-appropriate explicit source configuration only as needed. Verify production CSS, not just dev hot reload. Document which CSS layer owns base resets, shared component selectors and utility overrides. Avoid `!important`, deep selectors and duplicate styles; diagnose computed specificity first.

## Other CSS choices
- Plain CSS: semantic global selectors, custom properties, scoped variant selectors and predictable imports.
- SCSS: if approved, partials/modules with shallow selectors; do not add Sass merely to reproduce a folder structure.
- CSS Modules: source names scope to generated names; if exact DOM hooks matter, pair global semantic hook with module style or use approved global CSS. Avoid global leakage and clarify class ownership.
- Existing UI libraries: inspect class/variant and token APIs; do not introduce or overwrite global resets without approval. Prefer extending existing components over wrapping duplicates.

## Acceptance checks
Approved stack/version; one styling entry/source of truth; generated variant utilities present; no duplicated color/spacing literals where token applies; intentional cascade verified in browser; responsive/focus/hover/reduced-motion behavior intact; exact DOM hooks if required; no unauthorized dependency change.
