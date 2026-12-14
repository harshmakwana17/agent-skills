# CSS and Client-First review

First identify approved styling technology and class methodology independently. Client-First is opt-in; do not enforce it on BEM, utility-first or an existing custom convention. Apply project-specific rules over generic preferences. Follow Client-First Development for implementation, not a mandatory Webflow migration.

## Architecture checks
- Semantic names such as `section_home-hero`, `home-hero_component`, `button is-secondary` are illustrative for selected Client-First projects. Check consistent purpose, modifiers and layout utilities without forcing redundant wrappers. CSS Modules may hash local class names; verify stable DOM hooks when needed by animations or tests.
- Check actual component imports in Style Guide and production pages. A copied visual specimen is not a shared component. Verify approved variants, states, tokens, responsive behavior and component inventory. No unused design-system scaffolding. For new Client-First builds check approved guide-first stage; for existing sites propose additions only when authorized.
- Tailwind v3/v4: confirm actual configuration, source discovery, complete static utility class mapping, layer/order and CSS generation. Dynamic fragments like `bg-${color}-500` may not generate expected CSS; inspect full class source and built output before claiming a defect. Prefer static mapping or approved source registration. Do not translate every utility to `@apply`.
- Review specificity, inheritance, duplicate rules, cascade collisions, breakpoints, overflow, layout shifts and design token consistency. A hardcoded value is not automatically wrong; distinguish one-off geometry from repeated design tokens. Verify exact DOM and computed style where browser available.

## Owner UI contract
Preserve approved design and fonts; Work Sans is a preferred proposal only if no brand font approved. Flag generic templates as design suggestions unless requirements violated. Button hover must not scale, lift, translate, bounce, increase border width or introduce an absent border. Use subtle background or existing border color transitions, visible focus and contrast. Review nested wrappers and JS motion too. FAQ and navbar smooth opening AND closing, rapid reversals and hidden focus targets. Sidebar direction/mode as approved, only modal drawers trap focus. Reduced-motion and no-JS fallbacks are valid.

## Verification
Test desktop/tablet/mobile and intermediate widths, keyboard/focus, hover-capable and touch devices, long labels and wrapping, dark theme only if supported, reduced motion, actual built CSS and shared-component changes across consumers. Do not claim visual regression passed without comparison. Record screenshots or observations only when obtained.
