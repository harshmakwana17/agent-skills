# Discovery, stack decisions and project questions

## Decision order
1. Read project index, PRD, requirements, scope, design, architecture, dependencies, CSS/JS rules, Git state, package manifest/lockfile and existing components where authorized. Distinguish established stack from proposal. Read the Orchestrator question register and prior answers.
2. Ask the owner only unresolved relevant choices. Start with product/flow, then framework/language, styling approach and rendering, then visual and interaction decisions. Ask in small batches (typically 2–5) so partial answers can be applied immediately. For nontechnical owners explain options in plain terms; don't force knowledge of implementation internals.
3. Record each decision as confirmed, proposed, delegated, TBD or N/A with rationale. Use question IDs in DECISIONS.md; cross-link affected existing docs. Don't create a parallel register. Do not replace approved specs in place during a proposed change.
4. Obtain approval for the complete baseline and implementation plan before scaffold/install/code. A decision on Tailwind or Work Sans alone is not full project approval.

## Stack selection matrix (not automatic choices)
| Concern | Options | Evaluate |
|---|---|---|
| Language | JS, TS, semantic HTML/CSS with small JS | Team experience, maintainability, types, platform constraints |
| Framework | Vanilla, React, Vue, Svelte, Astro, framework-native tools | Actual UX, complexity, ecosystem, hosting, team |
| Rendering | CSR, SSR, SSG, hybrid | SEO, data freshness, auth, hydration, caching |
| Styling | CSS, SCSS, CSS Modules, Tailwind, platform-native, approved UI library | Existing tokens, team workflow, specificity, build/runtime costs |
| Component primitives | Native controls, existing library, approved headless primitives | Accessibility, reuse, license, footprint |
| Motion | CSS, existing GSAP/Motion, approved native Webflow | Required complexity, lifecycle, motion preferences |
| State/data | Local, URL, server cache, shared store only when needed | Persistence, ownership, invalidation, concurrency |
| Test tools | Existing test suite, browser tests, visual review | Coverage, supported tools, runtime access |

## Example interview
User: Build a premium dashboard with FAQ and sidebar.
Agent: I can prepare the draft docs. Is this a new app or an existing project? Do you prefer JavaScript or TypeScript and a specific framework? For styles, would you prefer CSS Modules, Tailwind, or plain CSS? Do you have an approved design/brand? Work Sans is my suggested starting font if you don't have one.
After answers, update relevant docs and ask remaining behavioral questions: which side does the sidebar enter from, overlay or push, mobile behavior, FAQ single or multi-open, navbar and menu style. If user says "you decide", confirm the delegated scope and record a justified proposal for review. Do not infer full approval.

## Documentation mapping
- PRD.md, REQUIREMENTS.md, SCOPE.md: audience, flows, features, constraints, acceptance IDs.
- ARCHITECTURE.md, DEPENDENCIES.md, CONVENTIONS.md: framework, runtime, rendering, package decisions.
- CSS-RULES.md, JS-RULES.md, NAMING.md: language, styling strategy and patterns.
- BRAND-KIT.md, DESIGN.md, TYPOGRAPHY.md, COLORS.md, STYLE-GUIDE.md: approved visual direction and font.
- COMPONENTS.md, ANIMATIONS.md, RESPONSIVE.md, ACCESSIBILITY.md: component behavior and interaction details.
- API.md, INTEGRATIONS.md, ENV.md: approved client contracts and public variable names only.
- TESTING.md, PERFORMANCE.md, DECISIONS.md: test expectations, budgets, questions and approvals.
- TASKS.md, PROGRESS.md, CHANGELOG.md, MEMORY.md: verified actual state, not new normative decisions.

## Existing projects and conflicts
Do not re-ask a clearly approved stack choice; confirm only uncertainty, conflict or material migration. Do not migrate CSS to Tailwind, switch framework, change typography or add animation dependencies just because preferred defaults differ. Record a change request with impacts and alternatives if a migration is warranted. A question is not permission to alter files.
