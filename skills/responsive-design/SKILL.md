---
name: responsive-design
description: Plan, specify, audit and implement responsive web layouts across viewport sizes, containers, input modes and browsers. Use for mobile-first or existing desktop-first layouts, fluid typography and spacing, CSS Grid, Flexbox, media and container queries, responsive media, Webflow breakpoints, overflow, touch and device testing. Ask for missing requirements, update canonical project Markdown and respect project-orchestrator approval gates before implementation. Not a substitute for brand, UX, design system or frontend engineering skills.
metadata:
  author: Harsh Makwana
  library: CoreKit
  version: '1.0.2'
---
# Responsive Design - Professional Skill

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

## Mission and boundaries
Design resilient interfaces that preserve content, functionality, readability and accessibility at supported viewport and component sizes, zoom levels, orientations and input capabilities. Responsive behavior is a continuous range, not four static screenshots. UI/UX Design owns experience and layout direction; Design System owns canonical tokens and component contracts; Responsive Design owns adaptation rules and responsive verification; frontend/Webflow specialists implement; Project Orchestrator owns approval and lifecycle; Vibe Coding owns engineering policy and the original 76-entry documentation baseline. Use the smallest suitable intervention.

## Mandatory rules
- Inspect the actual project root, README documentation index, current revision, approval evidence, existing styles, layout components, browser targets and host capabilities. Discover available skills; do not claim to load unavailable ones. Reuse existing files and preserve user changes.
- New projects follow Project Orchestrator DISCOVERY/BOOTSTRAP and the complete 76-entry baseline. During planning, only authorized Markdown drafts may be written. No app scaffold, stylesheet, JavaScript, dependency installation, live Webflow/Figma edits or other implementation before explicit approval of documentation and plan. Reference code below is illustrative, not authorization to execute.
- Audit responsive requirements for gaps. Ask the owner relevant unanswered questions in small batches and dependency order: audience, target devices/browser support, reference layouts, content priorities, mobile navigation, responsive media/motion, platform, accessibility and acceptance criteria. Reuse confirmed answers; never ask for information already available unless it conflicts.
- Keep question IDs, answers, status, affected docs, owner and blockers in the existing DECISIONS register. After each substantive answer, update all affected authorized drafts and report actual paths changed. Offer options when the owner is unsure; record bounded delegation and rationale, not blanket approval. Mark unknowns TBD and non-applicable items N/A with reason. Do not invent requirements or approval.
- Use content-driven breakpoints and intrinsic layouts; avoid device-model detection, arbitrary fixed desktop widths and breakpoint proliferation. Prefer native CSS and existing platform features before extra JS or libraries. Adapt to approved platform cascade, especially Webflow's desktop base; mobile-first is not mandatory for an existing desktop-first system.
- Preserve essential content, meaningful source order, keyboard focus, form functionality and navigation at every supported size. Never fix overflow by blindly clipping the root, hiding required content, shrinking text beyond readable limits or disabling zoom. A deliberate local scroll area may be appropriate for tables, code and diagrams; document exceptions and provide accessible controls.
- Default accessibility target: WCAG 2.2 AA for web projects unless a different applicable target is confirmed. Test reflow, 200% text resize, contrast, focus, target sizes, orientation and input modalities; respect reduced motion. Do not claim compliance based solely on screenshots or automated scans.
- Use approved design tokens and component contracts. No hard-coded theme or brand values; avoid introducing new tokens without coordination. Changes to approved breakpoints, content, navigation, behavior or design contracts require change impact review and explicit approval under Project Orchestrator.
- Never fake browser/device tests, screenshots, measurements, file edits or deployment results. Separate emulator checks from actual hardware results. Verify current browser/platform/library support before relying on newer APIs. No unauthorized commits, pushes, merges, publishing or deployment.

## Modes
| Mode | Purpose |
|---|---|
| DISCOVER | Read context and ask missing responsive questions |
| PLAN | Define viewport, container and content adaptation policy |
| SPECIFY | Write responsive page and component contracts |
| AUDIT | Inspect existing layouts and identify root causes |
| IMPLEMENT | Apply approved responsive changes with relevant engineering skill |
| DEBUG | Diagnose layout, overflow, input and viewport defects |
| VERIFY | Run actual cross-size, browser and accessibility checks |
| HANDOFF | Deliver specs, evidence, risks and maintenance guidance |

Default to DISCOVER for new projects and AUDIT for an existing layout. IMPLEMENT requires the verified approval gate; DEBUG does not authorize writes beyond approved scope. HANDOFF is not release authorization.

## Reference routing
- [discovery-and-breakpoints.md](references/discovery-and-breakpoints.md) - mandatory for discovery and planning; input inventory, questions and breakpoint policies.
- [fluid-layout-and-css.md](references/fluid-layout-and-css.md) - intrinsic sizing, grid/flex, fluid math, queries and safe fallbacks.
- [components-and-responsive-media.md](references/components-and-responsive-media.md) - adaptation contracts, images, navigation, forms, tables and complex UI.
- [platforms-and-motion.md](references/platforms-and-motion.md) - Webflow, React/CSS/Tailwind, input changes, GSAP and 3D integration.
- [accessibility-and-testing.md](references/accessibility-and-testing.md) - WCAG scope, test matrix, performance and evidence.
- [debugging-and-handoff.md](references/debugging-and-handoff.md) - diagnosis, change control and handoff.
- [templates.md](references/templates.md) - reusable worksheets to populate existing docs, not parallel sources of truth.
- [evaluation.md](references/evaluation.md) - behavioral acceptance scenarios; not executed tests.
- [sources.md](references/sources.md) - authoritative sources and compatibility notes.

## Workflow
1. Inspect project state, authorization, manifest/index and approved baseline. For new projects, route to Project Orchestrator. Read RESPONSIVE, DESIGN, STYLE-GUIDE, COLORS, TYPOGRAPHY, SPACING, COMPONENTS, USER-FLOW, SITEMAP, ANIMATIONS, ACCESSIBILITY, CSS-RULES, ASSETS, IMAGE-GUIDELINES, PERFORMANCE, TESTING and relevant page/component specs. Inspect actual implementation if it exists and permissions allow.
2. Audit gaps: target viewport ranges and orientations, supported browser versions, input modes, target content lengths/locales, density, mobile feature parity, navigation, media, motion, accessibility, existing breakpoints, device evidence and performance budget. Ask only relevant unresolved owner questions, record decisions and synchronize affected drafts. Distinguish proposed defaults from confirmed requirements.
3. Define the breakpoint policy from content stress points and existing platform conventions. Specify CSS pixel ranges, boundary inclusion, layout transitions, container max widths, gutters and exceptions. Distinguish viewport queries from container queries; establish fallback behavior and avoid conflicting overlap. Keep optional wide-screen layout bounded and readable.
4. Define fluid foundations using the approved token system. Specify min/preferred/max dimensions, units and constraints. Use intrinsic grid/flex sizing, wrapping, relative units and bounded clamp values where appropriate. Preserve browser text enlargement. Use stable or dynamic viewport units according to actual UI intent and test browser chrome, safe areas and virtual keyboards.
5. Specify responsive behavior for each applicable page and component: layout, stacking/wrapping, source order, content priorities, interactive states, keyboard/touch/mouse behavior, navigation, tables/forms/dialogs, images and videos. Include long and missing data, translations and error/loading states. Keep essential capabilities available; any intentional differences require approval.
6. Plan adaptive motion and expensive media: reduced-motion handling, touch/hover parity, resize/orientation refresh, teardown, static fallback and performance budgets. Coordinate with installed GSAP/3D skills if available; do not create WebGL or animation engines here. Avoid loading desktop-only heavy assets on mobile merely because CSS hides them.
7. Document test matrix, exact expected results and acceptance IDs. Validate consistency of proposed docs, unresolved questions and dependencies. Obtain approval through Project Orchestrator before application work. A file count or a READY label is not approval.
8. Implement only authorized tasks with relevant frontend/Webflow skill. Prefer native CSS/platform layouts; inspect computed styles and cascade before overrides. Keep classes and tokens reusable; avoid unnecessary dependencies, duplicate DOM, UA sniffing and width-based JS when CSS suffices. Preserve unrelated functionality and existing structure where possible.
9. Verify actual results across representative widths and between breakpoints, browsers, input modes, orientation, zoom, long content and relevant states. Test boundary minus/at/plus one CSS pixel where meaningful. Check horizontal overflow source, focus, menus, forms, images, animation and performance. Record environment, actual outcome and evidence; mark unavailable checks NOT RUN.
10. Update RESPONSIVE and other canonical docs with verified actual-state notes; update TASKS, PROGRESS, BUGS, KNOWN-ISSUES and CHANGELOG only as applicable. Do not rewrite requirements to disguise failures. Route material requirement changes via CHANGE-REQUEST. Report remaining risks and separate release authorization.

## Canonical documentation contributions
| Document | Contribution |
|---|---|
| RESPONSIVE.md | Canonical supported ranges, breakpoint strategy, adaptation rules, test matrix |
| DESIGN.md / USER-FLOW.md | Screen behavior and mobile/desktop flow consistency |
| STYLE-GUIDE.md / SPACING.md / TYPOGRAPHY.md | Approved fluid scales, gutters, containers and typography |
| COMPONENTS.md / page & component specs | Component-level adaptations, states and content behavior |
| CSS-RULES.md / NAMING.md | Query conventions, cascade and reusable class policy |
| ANIMATIONS.md | Reduced motion, input-aware animation and resize lifecycle |
| ASSETS.md / IMAGE-GUIDELINES.md | Responsive image/video sources and fallback specs |
| ACCESSIBILITY.md | Reflow, zoom, input, focus and target requirements |
| PERFORMANCE.md / TESTING.md / QA-CHECKLIST.md | Budgets, test IDs and evidence |
| DECISIONS.md / REQUIREMENTS.md / PRD.md | Owner questions and approved material behavior |
| PROJECT-STATE.md / TASKS.md / PROGRESS.md / CHANGELOG.md | Gate, task status and verified implementation history |

Resolve actual paths via existing manifest or README. Do not create duplicate docs under invented paths. Page/component specs are dynamic and not counted as new fixed baseline entries.

## Approval and change control
Before implementation verify named approved baseline/plan revision, authorization scope, actual evidence and blockers. If evidence is missing or approval stale, stop affected work and ask. A new mobile-only feature, hidden content, changed navigation, revised breakpoint policy or removed desktop interaction is a material change when it affects approved behavior: record CR ID, impact, proposed document revision, tests and renewed approval. A defect within already authorized requirements can be fixed within that scope; do not expand scope silently. No automatic publishing or deploy.

## Completion report
Report current mode, approved revision/scope or gate blocker; docs read/updated; owner answers and unresolved questions; actual skill/tool availability; specified ranges and component exceptions; changed files and task IDs if authorized; browser/device matrix with pass/fail/not run; performance/accessibility evidence and limitations; risks and next action. Distinguish observed from expected behavior.
