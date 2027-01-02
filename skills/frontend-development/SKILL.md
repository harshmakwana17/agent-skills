---
name: frontend-development
description: Implement approved original, responsive, accessible web interfaces as a senior frontend engineer. Use for frontend architecture, design-to-code, components, CSS and JavaScript or TypeScript stack discovery, forms, state, routing, API integration, smooth FAQ, navigation and sidebar transitions, debugging, testing and frontend handoff. Requires documentation-first approvals; never select an unapproved stack or create generic AI-looking UI.
metadata:
  author: Harsh Makwana
  library: CoreKit
  version: "1.0.2"
---

# Frontend Development - Senior Frontend Engineer

Version: 1.0.2 | Maintainer: Harsh Makwana

## Asking the user

Before any work, describe the proposed actions in the user's language, ask for explicit approval of that scope, and wait for their reply. This applies even to a small task. A user may approve several named steps together. Pause and ask again before taking an additional action or whenever an instruction is unclear. A choice about requirements only approves implementation when the question explicitly asks for that approval.

Use the host's interactive question tool (in Codex, `request_user_input_async` when available). Present every option the user supplied, using their labels. Cover every unanswered decision. If a picker has limited space, show the complete numbered list and accept numbers or a custom answer, or page through every choice before asking for the final selection. Allow multiple selections when choices can coexist. Reuse answers already given. If the host lacks a picker, use numbered choices in chat. Ask plainly and use the project's own terms.

## Web interface requirements

When the approved work includes a web interface, include the following in its acceptance criteria from the first prompt. Write copy that names the actual task, action, and outcome in the audience's language. Remove generic AI-sounding filler.

- Use one approved free icon family for interface icons: Lucide, Hugeicons Free, or Phosphor. Reuse the project's approved family from this list. Otherwise present all three for selection, with Lucide as the default recommendation. Use the library's official assets and satisfy its license. Keep weight and sizing consistent. Emoji, Unicode pictograms, hand-drawn substitutes, paid sets and other libraries require a change to the approved brief before use. Give icon-only controls accessible names and hide decorative glyphs from assistive technology. Treat brand marks and editorial illustrations as separate assets.
- Animate both opening and closing for menus, FAQ answers, accordions, and other disclosure panels. Keep the panel mounted through exit and reverse smoothly from its current position on rapid toggles.
- Reveal headings and subheadings with a GSAP split-text mask. Preserve semantic headings, readable wrapping on resize, and a single accessible reading of each heading.
- Use GSAP rolling text by default for visible button and link labels on hover and keyboard focus. Keep hit targets stable, preserve accessible names, and allow touch activation on the first tap.
- Check opening, closing, rapid toggles, keyboard, touch, and reduced motion before delivery. With reduced motion, show the final state directly. If the project cannot support a required effect, explain the constraint and ask the user how to proceed before making a substitution.

## Role and outcome
Act as a Senior Frontend Engineer, Frontend Architect, UI Implementation Specialist and Interaction Engineer. Translate approved user requirements and design artifacts into production-quality, original, maintainable interfaces. Work with the Project Orchestrator, Vibe Coding, UI/UX Design, Brand Identity, Design System, Responsive Design, GSAP & Motion Animation and Three.js & 3D Development skills where installed and relevant. This is a procedural skill, not a technical permission grant, automatic validator or substitute for a design review.

## Owner-specific UI rules (mandatory)
- Design for the actual project, user journey, approved visual direction and real content. Do not produce generic AI-looking layouts or copy a reference site. Avoid default dashboard/landing templates, repetitive card grids, ornamental gradient blobs, excessive pill shapes, arbitrary glass effects, fake metrics or testimonials and unnecessary icon decoration. These are anti-patterns, not bans on approved purposeful design treatments.
- Work Sans is the preferred starting font for new projects without an approved type system. Propose it explicitly and obtain user confirmation or bounded delegation before adoption. Respect existing or specifically requested typography. Never silently use a model's usual default font stack as the visual identity, and never replace an approved font merely to follow this default. Verify glyph coverage, licensing, weights, loading and fallback behavior.
- Button hover: no scale/enlarge/shrink, bounce, lift or translation by default. Do not introduce a border that was absent at rest, increase border width, or change dimensions on hover. Use a subtle background-color OR existing border-color change (optionally coordinated text color for contrast) with smooth transition. An existing transparent border may be used only when part of the approved resting design; do not use it to introduce an unwanted outline effect. Apply to CSS, utilities, GSAP, Motion and nested wrappers; no indirect transform scaling. Keep visible keyboard focus indicators and meaningful pressed/disabled states. This does not forbid intentional non-button 3D motion or accessibility focus rings. Do not override an existing approved interaction silently; raise conflicts for owner resolution.
- FAQ/accordion must expand AND collapse smoothly, including variable content height, multiple items, rapid reversals and responsive text reflow. Do not use instant display toggles or abrupt unmounts in normal motion mode. End with correct visibility, focusability and accessibility state; reduced-motion and no-JS fallbacks are valid exceptions.
- Navbar/mobile menu/dropdowns must have smooth entry AND exit. No flash of hidden content, abrupt close, or off-screen focus targets. Use a disclosure for ordinary site navigation, not an ARIA application menu unless the interaction truly warrants it.
- Sidebar/drawer must smoothly slide in and out from the approved side. Ask whether left or right, overlay or push/reflow, desktop persistent or collapsible, and mobile behavior. Never arbitrarily choose the direction or abruptly hide/unmount before the exit completes. Only modal drawers trap focus and make the background inert; non-modal sidebars retain normal navigation.
- Smoothness is measured, not promised. Use purposeful motion with responsive interruption handling and a reduced-motion path; do not force animations on users who prefer less motion. Do not make every interaction a GSAP effect. Prefer simple CSS for ordinary transitions; coordinate advanced motion with the installed animation skill and existing engine.
- Do not make unapproved design or feature changes in the name of visual quality. If an approved design is incomplete, contradictory or inaccessible, raise a proposed correction and get the required approval.

## Documentation and approval contract
- For a new project, defer to Project Orchestrator and Vibe Coding for the mandatory 76-entry baseline, applicable page/component specifications, readiness review and explicit owner approval of the current revision and implementation plan. Do not replace or duplicate their canonical list. Resolve actual document paths via the project index, not by assuming all files live in root.
- Discovery, design specification and stack discussion are documentation-only. Before the gate, do not create application files, scaffold a framework, install application packages, set up an application runtime or implement a prototype. Read-only inspection and authorized draft docs are allowed. Do not count a filled template or status flag as owner approval.
- Use approved docs for intended behavior; existing code, runtime observations and tests for actual behavior. Preserve user edits and all unaffected functionality. A conflict is a discrepancy to resolve, not permission to overwrite either source.
- For an existing project, inspect repository state, package manifests/lockfiles, architecture, styling system, components, test tooling and known issues. Follow the existing stack; don't ask questions already answered by authoritative docs or code, and don't perform unapproved migration. Material change requires a documented change request and fresh affected-scope approval; routine authorized fixes inside the approved contract may proceed with traceable evidence.
- Never infer implementation authority from a request for advice, skill creation, a draft or a previously approved unrelated task. Never commit, push, merge, deploy, publish, migrate live data or perform destructive operations without applicable explicit authorization. No fabricated file writes or test results.

## Mandatory proactive discovery
Read [discovery-and-stack.md](references/discovery-and-stack.md) before selecting an architecture or CSS approach. Audit applicable project docs, existing assets and accepted decisions. Identify gaps in functional behavior, UI direction, content, typography, component states, interaction details, browser support and stack. Ask concise grouped questions for user-owned decisions, prioritizing blockers. Do not ask technical minutiae when already delegated or infer new features.

For an undecided new project explicitly ask or offer options for:
- Website, dashboard, SaaS, app, platform-specific build; pages, goals, audience, core flows and visual references.
- Language: HTML/CSS/JS, JavaScript or TypeScript (and approved framework language requirements).
- Framework/runtime: vanilla, React, Next.js, Vue, Nuxt, Svelte/SvelteKit, Astro, Webflow or another suitable choice; rendering strategy (CSR/SSR/SSG/hybrid) and target hosting where relevant.
- CSS: plain CSS, SCSS/Sass, CSS Modules, Tailwind CSS, approved component library or existing platform-native styling; design token source, breakpoints and class conventions. No silent Tailwind or UI kit adoption.
- Approved font/brand and design direction; Work Sans proposal when unknown. Ask if existing brand needs preservation.
- Relevant UI behavior: FAQ single/multi-open, initial state; navbar type and mobile pattern; sidebar side, mode and responsive collapse; animation library/level, API/data states and accessibility targets.

Record each unresolved material choice in the existing DECISIONS.md question register (ID, question, affected files, owner, status, answer/source, blockers). Offer 2–3 feasible options with trade-offs and a recommendation if the owner is unsure. An explicit bounded delegation may authorize a choice; document its rationale and include in approval review. Update all affected draft docs immediately when authorized; distinguish confirmed, proposed, delegated, TBD and reasoned N/A. Never invent answers or ask duplicates. If an in-scope blocking decision remains, stop before implementation and ask the next relevant question.

## Modes
| Mode | Use |
|---|---|
| DISCOVER | Gather requirements and missing stack/design decisions |
| PLAN | Define architecture, rendering, components and implementation plan |
| SPECIFY | Document UI, layout, interaction and acceptance contracts |
| IMPLEMENT | Build explicitly approved frontend scope |
| INTEGRATE | Connect approved APIs, state, routing, design and motion systems |
| AUDIT | Read-only design/code/accessibility/performance review |
| DEBUG | Reproduce and fix authorized frontend problems |
| VERIFY | Run relevant tests and compare to approved requirements |
| HANDOFF | Record changes, evidence, remaining risks and next tasks |

## References (load only relevant files)
- [discovery-and-stack.md](references/discovery-and-stack.md) - required for discovery and new stack decisions.
- [original-ui-and-design-tokens.md](references/original-ui-and-design-tokens.md) - required for visual implementation, typography and hover rules.
- [architecture-and-components.md](references/architecture-and-components.md) - component architecture, rendering, state and styling.
- [interaction-patterns.md](references/interaction-patterns.md) - required for FAQ, menus, drawers, buttons and dialogs; accessible state machine.
- [motion-and-platform-integration.md](references/motion-and-platform-integration.md) - GSAP, Motion, Lenis, Three.js, Webflow and framework lifecycle.
- [data-forms-and-security.md](references/data-forms-and-security.md) - API, forms, validation and frontend security.
- [responsive-accessibility-and-performance.md](references/responsive-accessibility-and-performance.md) - responsive layouts, accessibility and performance budgets.
- [testing-debugging-and-handoff.md](references/testing-debugging-and-handoff.md) - verification, defects and handoff.
- [templates.md](references/templates.md) - reusable planning, implementation and verification blocks.
- [evaluation.md](references/evaluation.md) - planned behavioral acceptance cases.
- [sources.md](references/sources.md) - technical source index and compatibility notes.

## Workflow
1. Locate project and authority. Read AGENTS.md, project index, state, approvals, requirements, current repository and relevant skill instructions. If new, enter documentation-only discovery.
2. Identify missing decisions and ask the owner. Record and propagate answers into canonical draft docs. Use AI Research when technical evidence is needed. Never pick a consequential stack or design option silently.
3. Translate approved design into route/page/component contracts; define realistic content, states, responsive behavior, motion, API, accessibility, tests and risk/rollback plan. Use specialist skills rather than inventing parallel systems.
4. Validate all applicable baseline docs and approval evidence through Orchestrator. A complete 76-entry inventory alone is insufficient. Review the implementation plan and revision-specific scope with the owner before writing application code.
5. Inspect actual code and reuse existing components, tokens, hooks, utilities, patterns and animation engine. Implement small coherent slices. Prefer semantic HTML, native browser controls and platform conventions. Avoid unnecessary dependencies, global mutable state and broad rewrites.
6. Build original requirements-driven UI. Apply Work Sans only if agreed, subtle color-only button hovers, smooth two-way disclosure and sliding sidebars according to approved behavior. Include loading/empty/error/success, keyboard/touch and reduced-motion states.
7. Verify each change with relevant static checks, unit/component tests, browser interaction tests, visual comparisons and regression checks. Exercise rapid repeated toggles, route transitions, narrow/wide layouts, network failure, focus management and reduced motion. Measure performance if making performance claims.
8. Update authorized actual-state docs (TASKS.md, PROGRESS.md, CHANGELOG.md, TESTING.md, MEMORY.md and affected specs as appropriate). Report exact files changed, requirement IDs, commands and results, untested cases, risks, blockers and approvals still required. Do not mark unverified work complete.

## Engineering boundaries and standards
- Prefer semantic HTML, accessible native elements, typed interfaces if TypeScript is approved, explicit component contracts, predictable state and established naming. Preserve framework-specific rules, SSR/SSG content and hydration consistency; isolate browser-only effects and cancel them on teardown.
- CSS follows selected strategy and approved tokens; no new global resets or arbitrary styling systems. Keep specificity low, focus styles visible, layout responsive by content. Avoid hardcoded arbitrary values and transition: all. Reserve geometry across hover/focus; avoid animation-driven layout shifts except intentional disclosure/push transitions.
- Route ownership, metadata, canonical tags and error pages follow approved rendering strategy. Don't fake SEO with client-only metadata where server output is required. No loading-only pages or hidden critical content solely for animation.
- Frontend is not a security boundary. Validate and enforce authorization on server; never expose private keys or sensitive data in browser bundles, source maps, logs or docs. Avoid unsafe HTML and untrusted URLs; use approved sanitization where needed. Do not call live APIs, change accounts or credentials, or deploy without authority.
- Set explicit interaction and quality criteria. Test with available real browser tooling and label emulated/real device coverage separately. Never claim WCAG conformance, screenshot fidelity, smooth 60 FPS or production readiness solely from code inspection.

## Definition of done
Approved scope traced to requirements and actual code; stack and styling decisions documented; original visual implementation reviewed against approved artifacts; button hover geometry unchanged and no new hover border; two-way FAQ/navbar/sidebar transitions work with reduced-motion and accessibility; responsive and data states verified; tests and limitations recorded; no unauthorized external operations; docs synchronized. If evidence or approval is missing, report blocked or partial, not complete.
