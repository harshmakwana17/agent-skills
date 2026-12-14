# Naming, layout and class ownership

## Vocabulary
Client-First-inspired convention uses stable role names and group/element segments. Use underscores for custom component groups and hyphens for words. Use `is-` for a variant attached to the approved base. Shared utilities need meaningful general-to-specific names. Do not emulate Webflow Designer-only virtual folders or assume its cascade mechanics in React.

| Role | Example | Ownership |
|---|---|---|
| Site shell | page-wrapper, main-wrapper | app layout |
| Shared horizontal gutter | padding-global | shared layout utility |
| Shared container | container-large | shared layout utility |
| Page section | section_home-hero | home feature |
| Section group | home-hero_component | home feature |
| Child element | home-hero_heading | home feature |
| Shared navigation | navbar_component, navbar_link | layout component |
| FAQ | faq_component, faq_question, faq_answer | reusable if multiple consumers |
| Control | button, button is-secondary | shared Button |
| Motion hook | data-animate="split-mask" | approved animation engine |

Avoid `is-secondary` as an unscoped global selector; `.button.is-secondary` is a safe scoped variant when CSS owns its styling. Do not assume this modifier alone styles a component when utilities own it. Avoid names derived from color/size for unique content, except approved role-based utilities/tokens.

## Structure variants
Traditional shell may use page-wrapper > main-wrapper > section > padding-global > container > content. Simplified structure can combine gutter and container on a single existing semantic wrapper where ownership and cascade are clear. Add wrappers only for a real layout, clipping or interaction requirement. Never sacrifice semantic landmarks, reading order or performance to imitate a Webflow DOM.

```jsx
<section className="section_home-hero relative">
  <div className="padding-global container-large">
    <div className="home-hero_component grid gap-8">
      <h1 className="home-hero_heading">Approved headline</h1>
      <Button variant="primary">Get started</Button>
    </div>
  </div>
</section>
```

Example assumes shared layout classes actually have approved definitions. Do not create empty classes purely for a certification checklist. Semantic hook-only classes are valid when documented for inspection, tests or motion. Prefer independent data attributes for behavior rather than coupling JS to visual classes.

## Naming audit and migration
Inventory current selectors, JSX/class builders, CSS layers, scripts, tests, analytics hooks, third-party integrations and route consumers. Class string duplication is not automatically a defect: common utilities can be repeated by design. Identify ambiguous custom roles, conflicting owners, orphan selectors, accidental globals and variant leakage. Never infer unused classes solely from static grep; include dynamic CMS content, conditional states and source scanning. Plan old-to-new mapping with affected paths and compatibility risks. Migrate by feature, preserve behavior and test selectors. Remove old aliases only when all consumers verified and authorized.
