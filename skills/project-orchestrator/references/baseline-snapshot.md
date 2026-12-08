# Pinned documentation baseline snapshot

Source: the existing local Vibe Coding v1.1.0 package, `skills/vibe-coding/references/documentation-first.md`. The original text follows unchanged. This is a portability fallback, not a second independently maintained standard. Prefer the installed approved Vibe Coding baseline when accessible. If versions disagree, report the differences and resolve with the owner before implementation; do not silently merge or weaken rules.

# Mandatory documentation-first project bootstrap

### Mandatory documentation-first project bootstrap

Before writing any application code, scaffolding, installing application dependencies, implementing features, fixing bugs, or refactoring, establish the complete project documentation system below. Documentation is a prerequisite, not a deliverable to postpone until after coding.

- For a new project, create the full 76-item documentation and agent-system baseline listed below during the planning stage, followed by page-wise and component-wise documentation for large projects.
- For an existing project, first inventory and read existing documents. Reuse their authoritative content and established locations; create missing documents and reconcile only authorized documentation changes. Do not overwrite approved content, duplicate equivalent sources of truth, or discard user changes. If the existing project lacks this baseline and its creation is outside the authorized scope, report the missing files and obtain documentation-bootstrap authorization before coding.
- Use the exact listed filenames unless an equivalent authoritative file already exists or the user approves an alternative. Keep the eight root files at the repository root; other documents may be organized into existing documentation directories (for example `docs/planning/`, `docs/design/`, `docs/content-seo/`, `docs/coding/`, `docs/quality/`). Record actual paths in a documentation index in `README.md`. Do not duplicate files merely to match a path.
- Populate each document with project-specific, evidence-based information, not generic filler. Mark unknown decisions `TBD — pending approval` and irrelevant items `N/A — reason`. Do not invent client requirements, brand assets, competitors, API endpoints, credentials, test results, or decisions. Documents covering future work must describe plans and acceptance criteria, not pretend that implementation, testing, or deployment has already happened.
- Resolve wildcard paths (`<name>`, `*.md`) into concrete project-specific filenames. Verify the target agent's supported discovery paths, file formats, metadata, and command conventions before claiming they are active. Create safe reference templates for unsupported tooling, clearly mark them inactive, and never install or activate integrations or grant permissions without authorization. Use native supported formats where required, documenting any deviations.
- Create the documentation in the following order. Track each item as `READY`, `TBD`, `N/A`, or `BLOCKED`; confirm existing equivalent documents instead of recreating them. Planning-only work may create or update authorized documentation but must not edit application code.

### 7.1 Root — project and agent context

| # | File | Required content |
| --- | --- | --- |
| 1 | `CLAUDE.md` | Claude-specific entry point, project instructions and links to canonical rules. |
| 2 | `AGENTS.md` | Shared agent instructions, permissions, scope, workflow and verification gates. |
| 3 | `README.md` | Overview, setup, run/test commands when known, documentation index. |
| 4 | `TASKS.md` | Task backlog, priority, dependencies, acceptance criteria and status. |
| 5 | `PROGRESS.md` | Actual progress, current phase, completed work, blockers and next step. |
| 6 | `CHANGELOG.md` | Actual changes, release history and unreleased entries. |
| 7 | `TODO.md` | Outstanding actionable work; link to task IDs instead of conflicting copies. |
| 8 | `CONTRIBUTING.md` | Contribution, review, testing and Git standards. |

### 7.2 Planning

| # | File | Required content |
| --- | --- | --- |
| 9 | `PRD.md` | Product goals, MVP, features, non-goals and success criteria. |
| 10 | `ARCHITECTURE.md` | System boundaries, stack, modules, data flow and trade-offs. |
| 11 | `SITEMAP.md` | Pages, routes, hierarchy and navigation. |
| 12 | `USER-FLOW.md` | User journeys, entry points, states and outcomes. |
| 13 | `USER-PERSONAS.md` | Evidence-based target audiences, needs and pain points. |
| 14 | `SCOPE.md` | In-scope and out-of-scope work, deliverables and approval boundaries. |
| 15 | `ROADMAP.md` | MVP and later phases, dependencies and milestones. |
| 16 | `DECISIONS.md` | Architecture and product decision log, rationale and approval status. |
| 17 | `REQUIREMENTS.md` | Functional and non-functional requirements and acceptance criteria. |
| 18 | `GLOSSARY.md` | Project terminology and domain definitions. |
| 19 | `COMPETITORS.md` | Verified competitor research and relevant comparisons, when applicable. |
| 20 | `CLIENT-BRIEF.md` | Client-provided objectives, constraints, deliverables and approvals. |

### 7.3 Design

| # | File | Required content |
| --- | --- | --- |
| 21 | `DESIGN.md` | Design direction, layout, references and approved decisions. |
| 22 | `STYLE-GUIDE.md` | Visual system, tokens, states and usage conventions. |
| 23 | `BRAND-KIT.md` | Brand identity, logo assets and brand usage rules. |
| 24 | `COLORS.md` | Color tokens, roles, contrast and usage. |
| 25 | `TYPOGRAPHY.md` | Font families, scales, weights and line heights. |
| 26 | `SPACING.md` | Spacing scale, grid, containers and layout rules. |
| 27 | `COMPONENTS.md` | Component inventory, variants, states and reuse rules. |
| 28 | `ANIMATIONS.md` | Motion specifications, triggers, performance and reduced-motion behavior. |
| 29 | `RESPONSIVE.md` | Breakpoints and layout behavior across devices. |
| 30 | `ICONS.md` | Icon sources, sizes, naming, accessibility and usage. |
| 31 | `ACCESSIBILITY.md` | Accessibility requirements and verification procedures. |

### 7.4 Content and SEO

| # | File | Required content |
| --- | --- | --- |
| 32 | `CONTENT.md` | Content inventory, ownership, page mapping and approval status. |
| 33 | `COPY-GUIDELINES.md` | Copy structure, terminology, editorial standards and CTA rules. |
| 34 | `TONE-OF-VOICE.md` | Brand voice, audience, writing style and examples. |
| 35 | `SEO.md` | SEO strategy, indexing, canonicals, crawlability and verification. |
| 36 | `KEYWORDS.md` | Validated keyword targets and page mapping; distinguish research from assumptions. |
| 37 | `SCHEMA.md` | Applicable structured data types, fields and validation plan. |
| 38 | `META-TAGS.md` | Page-level titles, descriptions, social metadata and robots directives. |
| 39 | `REDIRECTS.md` | Old-to-new URL mapping, redirect types and validation. |
| 40 | `INTERNAL-LINKING.md` | Internal link strategy, anchors and destination mapping. |
| 41 | `ASSETS.md` | Asset inventory, locations, ownership and licensing. |
| 42 | `IMAGE-GUIDELINES.md` | Formats, sizing, compression, responsive images and alt text. |

### 7.5 Coding

| # | File | Required content |
| --- | --- | --- |
| 43 | `CONVENTIONS.md` | Code organization, formatting, linting and engineering conventions. |
| 44 | `NAMING.md` | Naming conventions, including Client-First for applicable Webflow projects. |
| 45 | `CSS-RULES.md` | CSS architecture, tokens, specificity, responsive and reuse rules. |
| 46 | `JS-RULES.md` | JavaScript/TypeScript patterns, lifecycle, errors and cleanup. |
| 47 | `GIT-WORKFLOW.md` | Branches, commits, reviews, authorization and rollback policies. |
| 48 | `INTEGRATIONS.md` | External systems, purposes, permissions and failure handling. |
| 49 | `API.md` | API contracts, authentication, validation, errors and versioning. |
| 50 | `CMS-STRUCTURE.md` | CMS collections, fields, relationships and publishing rules. |
| 51 | `DATABASE.md` | Schema, relationships, access policies, migrations and backups. |
| 52 | `ENV.md` | Environment variable names, purpose, required environments and safe placeholder examples only; never real secret values. |
| 53 | `DEPENDENCIES.md` | Planned/installed packages, versions when verified, purpose, licensing and rationale. |

### 7.6 Testing and launch

| # | File | Required content |
| --- | --- | --- |
| 54 | `TESTING.md` | Test strategy, tools, scenarios, commands and quality gates. |
| 55 | `QA-CHECKLIST.md` | Functional, responsive, accessibility, browser and regression checks. |
| 56 | `PERFORMANCE.md` | Performance targets, budgets and measurement procedure. |
| 57 | `LAUNCH-CHECKLIST.md` | Pre-launch, launch and post-launch checks and approvals. |
| 58 | `DEPLOY.md` | Environments, deployment, verification, rollback and authorization. |
| 59 | `KNOWN-ISSUES.md` | Confirmed limitations, impact and workarounds. |
| 60 | `BUGS.md` | Reproduction, severity, evidence, status and regression tests. |
| 61 | `SECURITY.md` | Security requirements, threat boundaries, secrets and audit procedures. |
| 62 | `MAINTENANCE.md` | Updates, monitoring, backups and ongoing maintenance plan. |
| 63 | `HANDOVER.md` | Client handover plan, documentation, training and ownership transfer; no credentials. |

### 7.7 Agent system

| # | File | Required content |
| --- | --- | --- |
| 64 | `.claude/commands/seo-check.md` | Scoped SEO inspection and reporting workflow. |
| 65 | `.claude/commands/review.md` | Code review, diff inspection and evidence-based findings. |
| 66 | `.claude/commands/client-first-audit.md` | Client-First naming and structure audit, when applicable. |
| 67 | `.claude/commands/deploy.md` | Release readiness and explicit deployment approval gates. |
| 68 | `.claude/commands/new-page.md` | Approved new-page workflow, design, content, SEO and QA. |
| 69 | `.claude/agents/designer.md` | Design review and design-system responsibilities. |
| 70 | `.claude/agents/seo-specialist.md` | SEO audit and verification responsibilities. |
| 71 | `.claude/agents/qa-tester.md` | Test execution, regression and evidence reporting responsibilities. |
| 72 | `.claude/agents/copywriter.md` | Content and brand voice responsibilities. |
| 73 | `.claude/skills/<name>/SKILL.md` | Concrete project-specific reusable skill, with supported metadata and scope; e.g. `project-workflow/SKILL.md`. |
| 74 | `.cursor/rules/*.md` | Concrete project rules referencing canonical instructions; use the tool's supported extension when required. |
| 75 | `PROMPTS.md` | Approved reusable project task instructions and workflow invocation examples. |
| 76 | `MEMORY.md` | Durable project decisions, corrections and lessons; no secrets, private data or transient chat. |

All agent commands, agents, skills and rules must preserve the original skill's approval, Git, scope and security policies. A deploy command is not deployment authorization. `PROMPTS.md` stores project-specific instructions only; advanced Prompt Engineering remains outside this skill.

### 7.8 Page-wise and component-wise documentation (large projects)

Before implementing pages or shared components in a large project, create a file for every planned page and reusable component, using their actual names:

- `content/home.md`, `content/about.md`, `content/services.md`, `content/contact.md`, and one file per additional planned page: page purpose, route, approved copy or content placeholders, section order, CTAs, SEO metadata, assets, links, responsive behavior and acceptance criteria.
- `docs/components/navbar.md`, `docs/components/footer.md`, `docs/components/hero.md`, and one file per additional planned reusable component: responsibility, variants, properties, states, design tokens, responsive and accessibility behavior, interactions and test cases.

Do not invent additional pages or components outside approved scope. Keep these files linked to the sitemap, design system and requirements; update the relevant file before implementing newly approved pages or components.

### 7.9 Documentation readiness and approval gate

1. Inventory all 76 baseline entries and, for large projects, all applicable page and component documents. Confirm the actual files or accepted equivalents exist; record their paths and statuses. Mark non-applicable items with a reason and any tool-specific inactive templates with their compatibility limitation.
2. Cross-check scope, requirements, architecture, roadmap, design, content, security, dependencies, acceptance criteria and testing plans for contradictions. Do not store actual secrets. Keep canonical information in one place and link related documents to it.
3. Report created, reused, updated and missing documents; list unresolved decisions, `TBD` entries, `N/A` reasons and blockers. File existence alone is not readiness: resolve implementation-blocking unknowns before coding. Future-phase unknowns may remain only when they cannot affect the approved next phase.
4. Present the documentation readiness report and proposed implementation phases to the user. Obtain explicit approval of the completed baseline and initial implementation plan before the first application-code change. If the baseline has already been approved, reuse it and check for required updates before each subsequent task; do not introduce redundant approvals for small authorized changes unless scope, decisions or risk change.
5. Do not bypass the gate because the task is urgent, the project is small, or an agent can generate code quickly. If files cannot be created or inspected with available tools, provide the outstanding documentation requirements and report the task as blocked for implementation.

