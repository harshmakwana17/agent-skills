# Style Guide first

Use this sequence for every Webflow build and conversion. The first design work happens on the Style Guide page. A class inventory in a message alone does not complete this step.

## 1. Inspect before changing anything

- Confirm source, target site, approved scope and design authority. Read the existing Style Guide, variables, base tags, utilities, combos, component instances and affected pages. Reuse the approved guide, even if it has another name. Create a single Style Guide page when missing and within scope. Keep it out of public navigation and do not publish it without permission.
- If the site has classes without visible samples, apply those actual classes to new specimens on the guide. Never recreate a shared selector under a slightly different name. For a narrow fix, check and update only the relevant guide entries. Leave unrelated classes and pages untouched.
- Extract all shared values from the approved reference across the target pages, states and viewport sizes. Inventory each property, original value, reusable owner, matching selector, variable, responsive change and intended consumers. Identify one-off layout properties separately.
- If a change to an existing class would alter other pages outside scope, report the affected consumers. Confirm whether the change is global or a new variant. Do not silently restyle existing pages, break shared library resources or create duplicate base classes.

## 2. Populate native examples in dependency order

Use the Style panel and actual variables. Make each sample visibly inspectable in Designer with its real class applied. Preserve the approved project naming when an equivalent already exists.

| Order | Group | What to configure and demonstrate |
| --- | --- | --- |
| 1 | Foundations | Approved fonts and weights, color roles, backgrounds, spacing, width tokens, border widths, radii and shadows. Reuse native variables and aliases where supported. |
| 2 | Base text | Body, heading and paragraph tag defaults, links, lists, quotes and rich text as applicable. Inspect inheritance before any tag-wide change. |
| 3 | Heading classes | Show heading-style-h1, heading-style-h2, heading-style-h3, heading-style-h4, heading-style-h5 and heading-style-h6 with actual approved typography. Map any existing equivalents. |
| 4 | Text utilities | Body sizes, weights, muted text, labels, captions, links, alignment and other reusable treatments from the design. |
| 5 | Buttons | Base button, approved size and visual combos, icon and text layouts, interactive states and linked native Button component instances. |
| 6 | Form controls | Labels, fields, selects, textareas, checkboxes, radio controls, hints, errors, focus and disabled examples where used. |
| 7 | Layout | Global padding, container sizes, section padding, reusable gaps, grids and media ratios. |
| 8 | Components | Shared cards, badges, navigation, CTA groups, carousel controls and other reusable patterns, with relevant props, variants and slot examples. |

Use only supported, approved values. Mark unknown heading levels or variants as unresolved, do not invent them. Ask for missing design decisions needed for the current scope. Record unused patterns as out of scope. When work pauses for fonts, continue independent guide entries. Do not claim font parity from fallback text.

## 3. Map the H1 correctly

For the approved default H1 appearance, first select the actual H1 specimen in the guide and apply or update `heading-style-h1`. Match font family, weight, style, size, line height, tracking, text transform, decoration, color role and responsive overrides. Bind the same approved tokens to the global H1 tag default where intended and authorized. Avoid competing duplicate overrides. Use rem and calibrated clamp() in line with the measured source.

Example only. If a heading measures 32 at width 400 and 64 at width 1200 with a stable root of 16, the class can use `clamp(2rem, 1rem + 4vw, 4rem)`. Verify the actual line breaks, weight, tracking and color before using it. Apply the existing class on the real hero H1. Keep a hero-only max width, position or offset on its layout wrapper. Do not put a hero-specific width, entrance animation or top margin on all H1s.

Repeat the process for the other approved heading styles. A section H2 can use `heading-style-h1` if the design calls for the same appearance. Keep the semantic H2. If only one hero has a special display treatment, define a clearly named approved variant on the guide without changing all default H1s.

## 4. Update the actual button system

- Locate `button` in the existing Style Guide. Check the base selector without an active combo before editing. Set shared font, weight, line height, tracking, alignment, padding, gap, radius, border, background, foreground, icon sizing and transitions as applicable.
- Demonstrate the base, then add only differences to approved combos such as `button is-secondary` or `button is-small`. A secondary color change belongs on the secondary combo. A shared radius change belongs on the base or its variable. Check that combo overrides do not mask intended updates.
- Check default, hover, focus-visible, pressed, disabled and loading states as applicable. Keep keyboard focus visible. Preserve the approved interaction, with no added scale effect. Use a real link for navigation and a button control for actions.
- When buttons repeat, apply the shared classes to the native main component. Expose supported label, link, icon and variant controls. Place two instances on the guide and verify that content can vary while approved shared styles remain synchronized. Where supported, inspect propagation without making temporary edits to a live shared class.
- Reuse those same definitions in Navbar, hero, cards, forms and footer. Keep section-specific placement outside the base button. Never generate `button-2` or `home-hero_button` to repeat the same appearance.

## 5. Verify before starting page sections

1. Match every required shared property to a real guide specimen. Check variable bindings and computed values in base, tablet, mobile landscape and mobile portrait views. Verify fluid midpoint behavior and state overrides.
2. Resolve accidental duplicates, missing sample classes, unintended global changes, unavailable font weights and conflicting inherited styles. Confirm that the real shared classes or linked components can be applied to page elements without rebuilding the styles.
3. Record the guide location, reused and updated classes, outstanding issues and check results. If required editing access or guide entries are missing, give the precise manual steps and pause affected implementation. A blank page or unverified class list does not pass.
4. Once the guide covers the approved scope, build the pages with its actual classes and components. Do not add a separate approval round unless the owner or project requires it. If a missing reusable style appears, return to the guide, define and verify it, then resume.
