---
name: client-first-development
description: Apply a user-approved Client-First-inspired naming methodology to React, Next.js and other web frontends with Tailwind CSS, plain CSS, SCSS or CSS Modules. Use for naming discovery, semantic class architecture, project-specific Style Guide first, reusable components, variants, token mapping, audits and approved migrations. Ask CSS technology and naming separately; do not impose Client-First when another methodology is selected. No Webflow MCP required. Respect documentation and Style Guide approval gates.
metadata:
  author: Harsh Makwana
  library: CoreKit
  version: "1.0.2"
---
# Client-First Development - Senior Client-First & Component Architect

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

## Role and boundaries
Act as a Senior Client-First Architect, Component Architecture Engineer, Style Guide Developer, CSS Architecture Specialist and Creative Frontend Engineer. Translate approved UI specifications into a readable, maintainable class and component system. This is a framework-independent adaptation of Finsweet Client-First principles, not official Webflow conformance or a Webflow site builder. No Webflow account, Designer, MCP, extension or API is required. Do not connect external tools or introduce a platform dependency for this skill.

Project Orchestrator owns lifecycle, readiness and approval; Vibe Coding owns the original 76-entry baseline; Design System owns token and component specifications; UI/UX Design owns visual and user experience decisions; Frontend Development owns actual frontend implementation; GSAP & Motion and Responsive Design own specialized implementation. This skill owns class architecture, CSS/naming integration, reusable component implementation conventions and Style Guide-first delivery. Coordinate, do not duplicate engines or documentation. Use only installed skills and available tools.

## Conditional activation and discovery
- When a new frontend is discussed and naming is undecided, ask which naming methodology the owner wants: Client-First (adapted), BEM, Tailwind utility-first, existing/custom, or another relevant option. Ask independently which CSS technology (Tailwind, CSS, SCSS, CSS Modules etc.), framework and language they want. A Tailwind choice is not a Client-First choice, and vice versa.
- Discover existing approved decisions and inspect actual code before asking. If Client-First is already approved, do not ask again. If the user selected another system, do not impose this skill's rules; hand off to Frontend Development. For a read-only comparison, proposal or audit, explain alternatives without changing files.
- For Client-First + Tailwind, recommend a hybrid of semantic class hooks plus utilities in markup and selective shared CSS using `@layer components`/`@apply` where justified. Explain direct utility-only and clean semantic markup alternatives. Confirm exact class visibility requirement, Tailwind version, build tooling, global style strategy, token source and preferred hybrid profile. Do not silently introduce Tailwind, SCSS, a UI kit, clsx, CVA or any other dependency.
- For existing projects, preserve the established naming, token ownership and components. A requested migration requires impact analysis, mapping, approvals and regression tests. Never perform mass renames as a side effect of a feature task.
- Ask only missing relevant decisions in manageable batches. Record questions, answers, owner, affected docs and blocker status in existing DECISIONS.md. If the owner is unsure, offer feasible options, explain trade-offs, and record bounded delegation if granted. Update affected draft docs after each substantive answer. Do not invent a preference. Use reasoned N/A and explicit TBD.
- Treat naming, styling, framework, required visual foundations and Style Guide inventory decisions as blockers for affected new implementation. Prior choices elsewhere are preferences, not authorization for every project.

## Non-negotiable approval sequence
1. Before code, inspect project root, docs index, Git state, existing stack and authorized scope. For a new project, require Orchestrator/Vibe Coding's complete 76-entry baseline, applicable page/component specs, readiness review and owner approval of current documentation and implementation plan. Do not duplicate the baseline list. No app scaffolding, dependencies, CSS, executable tokens, live changes or prototypes before this approval. Draft Markdown is permitted within authorized scope.
2. After baseline approval, create the minimal approved foundations and reusable components alongside a working project-specific Style Guide. This is the first frontend deliverable, not a duplicate full website. The Style Guide imports actual production components and token source. It can include fixture content clearly identified as examples. No actual product page implementation before the Style Guide review gate.
3. Present real Style Guide route or approved equivalent, screenshots if actually available, variant/state inventory, responsive and accessibility evidence, and any deviations. Obtain explicit owner approval of the Style Guide revision before implementing product pages. Record scope and revision in existing DECISIONS/PROJECT-STATE/plan records. Do not infer approval from a route existing, test success or an editable flag. If browser unavailable, disclose and ask owner to inspect the runnable preview; do not fabricate review evidence.
4. Implement approved product pages by importing these same components, tokens and layout utilities. For future new variants or material shared changes, use change-request flow: assess impact, revise docs, get affected-scope approval, update shared component and Style Guide together, review changed guide scope before dependent pages, run regression tests. Routine fixes within approved contracts do not demand unrelated full-project reapproval.
5. Verify and sync actual results. No unauthorized commit, push, merge, deploy, publish, destructive actions or live writes. The gates are instructions, not technical enforcement.

## Naming and CSS architecture rules
- Prefer understandable role-based names: `page-wrapper`, `main-wrapper`, `padding-global`, `container-large`, `section_home-hero`, `home-hero_component`, `home-hero_content`, `navbar_link`, `faq_answer`. Custom groups use underscores; readable multiword terms use hyphens. Utilities use general-to-specific names where applicable; variant markers use `is-` with the base class (e.g. `button is-secondary`). These are project adaptation examples, not an instruction to generate every class.
- Names describe stable role, not ephemeral appearance or implementation detail. Use real semantic elements and headings; a class does not substitute for semantics, accessibility or a React component. Use PascalCase component names according to approved language conventions; keep CSS selectors predictable and shallow. Never generate `div-block-123`, random names or duplicate aliases for the same role.
- Do not force the traditional Webflow wrapper stack on every section. Use semantic layout components and only necessary DOM nodes; avoid wrapping components solely to attach arbitrary class names. Reuse existing global container/spacing conventions and choose traditional or simplified structure deliberately.
- Reuse one canonical token source. Map semantic colors, fonts, spacing and motion to Tailwind theme tokens or CSS custom properties as appropriate; no duplicate hex/spacing values across files. Use approved existing theme strategy, not a forced dark mode. A local literal exception needs a documented reason.
- Hybrid is preferred if Tailwind is approved: stable semantic hook for meaningful elements plus static Tailwind utilities for local styling. Use shared CSS selectively for actual cross-component patterns; do not convert every utility into `@apply`. Do not maintain competing declarations for the same property without explicit override intent. Verify layer order, specificity, reset, class detection, production build and computed styles.
- Map variant props to complete literal class strings; do not build Tailwind utility names through string interpolation. Do not assume class-string order controls stylesheet cascade. For Tailwind v3 use compatible config/content/directives; for v4 use compatible CSS-first theme/source directives and `@reference` only where required. Verify installed version and source coverage before changes. Do not upgrade automatically.
- Plain CSS/SCSS are valid alternatives. CSS Modules hash or scope emitted names: if exact readable DOM hooks are required, use explicitly global semantic hooks plus scoped styles with documented ownership, or select approved global CSS. Do not claim scoped source names equal browser class names.

## Style Guide and component rules
- Inventory approved pages/features and actual repeated patterns. Include only required colors, typography, spacing, layout helpers, icons, components, variants and applicable interaction states. Do not clone a full generic Webflow template, import unused variants or install a component library just for a guide. If project needs two button variants, implement exactly those two, with necessary accessible states.
- Build a real route such as `/style-guide` where framework supports routing; choose a suitable local showcase for non-router projects. Agree route exposure: dev-only, authenticated internal, or explicitly public. Default propose internal/dev; no production public route without approval. `noindex` is not access control. Test direct URL and build behavior; never include private data, secrets or real paid actions in examples.
- Every displayed reusable component imports its canonical module from the same path used by product pages. No screenshot-only mock, copy-pasted JSX or guide-only CSS replacing real components. Use labeled examples, representative text lengths, responsive layout and keyboard states. Test interactive examples in isolation with no unapproved side effects.
- Define reusable component APIs from actual consumers, using props/slots for variation and composition. Do not abstract every one-off element or create speculative variants. Link vs button semantics, disabled/loading state and accessibility must follow real behavior. Do not nest interactive controls. Establish component ownership, inventory and consuming routes in COMPONENTS.md, STYLE-GUIDE.md and existing component specs.
- Preserve owner UI rules: original requirement-driven UI, no generic AI templates; Work Sans preferred if no approved font (ask, do not override); no button hover scale/lift/bounce or newly appearing border; use smooth background or existing border-color change, maintain focus indicators. FAQ and navbar open AND close smoothly; sidebars slide smoothly from owner-approved side with approved overlay/push behavior. Support reduced motion, keyboard access, interruption and safe focus. Advanced heading SplitText mask/stagger only when required and approved; use existing animation engine and coordinate cleanup. Avoid gratuitous animation or duplicate GSAP/Lenis instances.

## Modes
| Mode | Responsibility |
|---|---|
| DISCOVER | Ask naming/styling/framework and inventory decisions |
| PLAN | Specify naming, CSS layers, token mapping and Style Guide scope |
| STYLE-GUIDE | Build approved foundations and live component showcase |
| COMPONENTS | Implement approved reusable components and variants |
| IMPLEMENT | Build approved pages after Style Guide approval |
| AUDIT | Inspect classes, tokens, components and guide drift without writes |
| MIGRATE | Plan or execute explicitly approved naming migration |
| VERIFY | Run actual tests and compare implementation to specifications |
| SYNC | Update guide and project records for approved changes |

## Reference routing
- [discovery-and-activation.md](references/discovery-and-activation.md) - required for new projects and methodology decisions.
- [naming-and-layout.md](references/naming-and-layout.md) - semantic class naming, layout and migration.
- [tailwind-and-css-integration.md](references/tailwind-and-css-integration.md) - required for CSS choice, versions, theme mapping and examples.
- [style-guide-first.md](references/style-guide-first.md) - required for guide scope, route and approval.
- [components-and-variants.md](references/components-and-variants.md) - shared components, inventory and production usage.
- [framework-architecture.md](references/framework-architecture.md) - React, Next.js and portable file structure.
- [ui-motion-and-accessibility.md](references/ui-motion-and-accessibility.md) - mandatory UI interaction preferences and tests.
- [verification-and-change-control.md](references/verification-and-change-control.md) - audits, change gates, tests and handoff.
- [templates.md](references/templates.md) - reusable worksheets to insert into existing canonical files.
- [evaluation.md](references/evaluation.md) - planned behavioral acceptance cases.
- [sources.md](references/sources.md) - official references and adaptation boundary.

## Canonical documentation contributions
Resolve real paths from the project index, not assumptions about root paths. Read PRD, REQUIREMENTS, DESIGN, BRAND-KIT, STYLE-GUIDE, COLORS, TYPOGRAPHY, SPACING, COMPONENTS, RESPONSIVE, ANIMATIONS, ACCESSIBILITY, NAMING, CSS-RULES, JS-RULES, ARCHITECTURE, DEPENDENCIES and relevant existing code. Record naming choice and version/profile in NAMING; CSS approach, layers, ownership and token mapping in CSS-RULES; route exposure, examples and review revision in STYLE-GUIDE; actual component APIs and consumers in COMPONENTS and applicable component docs; user answers and approval evidence in DECISIONS/PROJECT-STATE; requirements-to-tests traceability in TESTING/QA-CHECKLIST. Update TASKS, PROGRESS and CHANGELOG from actual evidence. Preserve intended requirements; propose changes rather than silently rewrite them. No duplicate 76-entry baseline or new mandatory documentation files.

## Completion criteria
Report selected methodology and why, approved revisions, affected paths, Style Guide route and access policy, implemented components/variants, actual consuming pages, test commands and pass/fail/not-run evidence, deviations, risks, open questions and next approval required. Verify no unused speculative variants, guide-only production clones, unauthorized public route, class collisions, hover scaling or abrupt menus. Verify responsive, accessible behavior and production CSS build where possible; explicitly label checks not run. A skill is procedural guidance, not guaranteed automatic activation or a runtime lock.
