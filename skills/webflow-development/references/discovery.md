# Discovery and asset handoff

## Start with the smallest useful question

Read earlier decisions first. Ask one short question if only one decision is missing. In a new conversion, a useful opening is “Kaunsi source file ya URL follow karni hai, aur kaunse Webflow site/page par build karna hai?” If the site and page are already known, skip this. Group at most a few related questions per round. Distinguish a user asking for instructions from a user requesting a build.

| Decision | Resolve before |
| --- | --- |
| Authorized destination, exact page(s), locale, new build or existing section, elements to preserve, edit vs preview | Any write |
| Source of truth when code, screenshots and live versions differ, reference widths, browser and zoom | Parity work |
| Existing Style Guide page or creation scope, Client-First version, shared consumers, heading scale, button variants, approved tokens and state references | Style Guide setup before page construction |
| Editable content, static vs CMS, repeat patterns, fields, references, items, sorting, filters, links, empty and pagination states | CMS or component setup |
| Which updates should propagate, which values vary, whether editors can insert or reorder modules, default or hierarchical composition | Reusable structure |
| Per-slider engine (Webflow Slider, Swiper or Splide), CMS bindings, linked thumbnails, touch, looping, autoplay, controls, dependencies and responsive settings | Slider implementation |
| Motion trigger, sequence, interaction scope, reduced-motion state, permitted exceptions, staging permissions | Motion and testing |

If the source already uses Swiper or Splide or the brief explicitly asks for reusable components, carry that forward. Ask only for ambiguous choices. If an apparent source defect conflicts with fidelity or accessibility, document it and propose a specific correction. Never silently reproduce a broken action.

## Save tokens without losing fidelity

- Read a compact page tree, existing component and class names, variable keys and CMS schemas. Request only important subtrees and one example per repeat pattern. Use filtered or paginated reads where supported. Retain a small map of IDs, verified decisions and changed nodes for the session.
- Build one deduplicated asset manifest from filenames, URLs, CSS backgrounds, image sources, SVGs, responsive alternatives, video posters and font declarations. Include purpose, target name, font family/style/weight, aspect ratio or crop, alt intent and loading priority. Do not request Base64, font binaries or repeated screenshots.
- Ask the user to upload only missing assets via Assets and fonts through site settings. Give exact names and weights, include licensed italic/variable ranges when needed. Ask for a short completion confirmation and any renamed items. Do not load external substitutes without approval.
- Reconcile by metadata once, check a representative image and actual loaded font face. A selected family can silently fall back if a font failed. Do not synthesize missing weights and call it exact. Use a reserved ratio only as an explicitly temporary placeholder.
- If access is absent, return a build-ready map and handoff. If a site permission error occurs, follow the connector’s recovery instructions. Do not sidestep permissions.

## Scope discipline

Preserve the client's existing links, page slugs, custom attributes, approved SEO, forms, CMS bindings and analytics. Never run unfamiliar input scripts or trigger a production integration during discovery. For a one-page request, review shared symbols and global styles for possible impacts on other pages. Ask before changing their behavior. Report unsupported operations with the exact panel action the owner can perform.
