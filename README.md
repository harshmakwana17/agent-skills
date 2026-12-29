# Agent Skills

A documentation-first library of reusable AI agent skills for building, designing, testing, launching and maintaining professional software and digital products.

**Created and maintained by [Harsh Makwana](https://github.com/harshmakwana17).**

[Skill catalog](#skill-catalog) · [Project templates](#project-documentation-templates) · [Installation](#installation) · [Workflow](#recommended-project-workflow) · [Usage examples](#usage-examples) · [Library maintenance](#library-maintenance)

## Overview

| Library area | Inventory |
| --- | --- |
| Available skills | **39** independently versioned skill packages |
| Core project documentation | **76** logical baseline entries |
| Supplementary project worksheets | **6** additional templates |
| Skill authoring scaffold | **1** inactive starter template |
| Specialist resources | Domain-specific references, reusable templates, source notes and behavioral acceptance cases |

The repository is the canonical source. Skills describe professional workflows and expected deliverables; they do not grant permissions, install dependencies, execute tests automatically or guarantee agent behavior. Templates are starting points, not approved project documentation.

## Skill catalog

Each skill links to its actual entry point. Use the supporting templates and acceptance cases with the skill instructions; do not treat planned evaluation cases as executed tests.

### AI & project orchestration

| Skill | Version | Purpose | Resources |
| --- | --- | --- | --- |
| [Project Orchestrator](skills/project-orchestrator/SKILL.md) | 1.1.0 | Discovery, documentation baseline, approval gates and specialist routing. | [Templates](skills/project-orchestrator/references/templates.md) · [Evaluation](skills/project-orchestrator/references/evaluation.md) · [Sources](skills/project-orchestrator/references/sources.md) |
| [Vibe Coding](skills/vibe-coding/SKILL.md) | 1.0.0 | Documentation-first software development, Git safety and verified delivery. | See skill |
| [Skill Creator](skills/skill-creator/SKILL.md) | 1.0.0 | Create, maintain, package and evaluate reusable agent skills. | [Templates](skills/skill-creator/references/templates.md) · [Evaluation](skills/skill-creator/references/evaluation.md) · [Sources](skills/skill-creator/references/sources.md) |
| [Prompt Engineering](skills/prompt-engineering/SKILL.md) | 1.0.0 | Design, optimize and evaluate reliable reusable prompts. | [Templates](skills/prompt-engineering/references/templates.md) · [Evaluation](skills/prompt-engineering/references/evaluation-and-security.md) · [Sources](skills/prompt-engineering/references/sources.md) |
| [Context Engineering](skills/context-engineering/SKILL.md) | 1.0.0 | Manage project memory, retrieval, context and handoffs. | [Templates](skills/context-engineering/references/templates.md) · [Evaluation](skills/context-engineering/references/evaluation-and-security.md) · [Sources](skills/context-engineering/references/sources.md) |
| [Agent Engineering](skills/agent-engineering/SKILL.md) | 1.0.0 | Design bounded agents, tool contracts and multi-agent workflows. | [Templates](skills/agent-engineering/references/templates.md) · [Evaluation](skills/agent-engineering/references/evaluation-and-operations.md) · [Sources](skills/agent-engineering/references/sources.md) |
| [AI Research](skills/ai-research/SKILL.md) | 1.0.0 | Evidence-led research, comparisons and source verification. | [Templates](skills/ai-research/references/templates.md) · [Evaluation](skills/ai-research/references/evaluation.md) · [Sources](skills/ai-research/references/sources.md) |

### Product, architecture & engineering

| Skill | Version | Purpose | Resources |
| --- | --- | --- | --- |
| [Product Management](skills/product-management/SKILL.md) | 1.0.0 | Product discovery, PRDs, MVPs, roadmaps and success metrics. | [Templates](skills/product-management/references/templates.md) · [Evaluation](skills/product-management/references/evaluation.md) · [Sources](skills/product-management/references/sources.md) |
| [System Design](skills/system-design/SKILL.md) | 1.0.0 | Architecture, capacity, reliability and system trade-offs. | [Templates](skills/system-design/references/templates.md) · [Evaluation](skills/system-design/references/evaluation.md) · [Sources](skills/system-design/references/sources.md) |
| [SaaS Development](skills/saas-development/SKILL.md) | 1.0.0 | SaaS discovery, tenancy, billing, entitlements, AI features and release readiness. | [Templates](skills/saas-development/references/templates.md) · [Evaluation](skills/saas-development/references/evaluation.md) · [Sources](skills/saas-development/references/sources.md) |
| [Full Stack Development](skills/full-stack-development/SKILL.md) | 1.0.0 | End-to-end implementation across frontend, backend, APIs and data. | [Templates](skills/full-stack-development/references/templates.md) · [Evaluation](skills/full-stack-development/references/evaluation.md) · [Sources](skills/full-stack-development/references/sources.md) |
| [Frontend Development](skills/frontend-development/SKILL.md) | 1.0.0 | Original responsive interfaces, components, state and API integration. | [Templates](skills/frontend-development/references/templates.md) · [Evaluation](skills/frontend-development/references/evaluation.md) · [Sources](skills/frontend-development/references/sources.md) |
| [Backend Development](skills/backend-development/SKILL.md) | 1.0.0 | Server-side business logic, services, jobs and persistence. | [Templates](skills/backend-development/references/templates.md) · [Evaluation](skills/backend-development/references/evaluation.md) · [Sources](skills/backend-development/references/sources.md) |
| [API Development](skills/api-development/SKILL.md) | 1.0.0 | API contracts, validation, authorization, webhooks and integration tests. | [Templates](skills/api-development/references/templates.md) · [Evaluation](skills/api-development/references/evaluation.md) · [Sources](skills/api-development/references/sources.md) |
| [Database Engineering](skills/database-engineering/SKILL.md) | 1.0.0 | Schemas, indexes, migrations, data isolation and recovery. | [Templates](skills/database-engineering/references/templates.md) · [Evaluation](skills/database-engineering/references/evaluation.md) · [Sources](skills/database-engineering/references/sources.md) |
| [Authentication & Authorization](skills/authentication-authorization/SKILL.md) | 1.0.0 | Identity, sessions, permissions, MFA and tenant isolation. | [Templates](skills/authentication-authorization/references/templates.md) · [Evaluation](skills/authentication-authorization/references/evaluation.md) · [Sources](skills/authentication-authorization/references/sources.md) |
| [Third-Party Integration](skills/third-party-integration/SKILL.md) | 1.0.0 | Payment, email, AI, analytics and external provider integrations. | [Templates](skills/third-party-integration/references/templates.md) · [Evaluation](skills/third-party-integration/references/evaluation.md) · [Sources](skills/third-party-integration/references/sources.md) |

### Design, frontend systems & creative development

| Skill | Version | Purpose | Resources |
| --- | --- | --- | --- |
| [UI/UX Design](skills/ui-ux-design/SKILL.md) | 1.0.0 | User journeys, wireframes, interface design and usability. | [Templates](skills/ui-ux-design/references/templates.md) · [Evaluation](skills/ui-ux-design/references/evaluation.md) · [Sources](skills/ui-ux-design/references/sources.md) |
| [Brand Identity](skills/brand-identity/SKILL.md) | 1.0.0 | Positioning, logos, visual identity and brand guidelines. | [Templates](skills/brand-identity/references/templates.md) · [Evaluation](skills/brand-identity/references/evaluation.md) · [Sources](skills/brand-identity/references/sources.md) |
| [Design System](skills/design-system/SKILL.md) | 1.0.0 | Tokens, themes, reusable components and design-to-code consistency. | [Templates](skills/design-system/references/templates.md) · [Evaluation](skills/design-system/references/evaluation.md) · [Sources](skills/design-system/references/sources.md) |
| [Responsive Design](skills/responsive-design/SKILL.md) | 1.0.0 | Fluid layouts, adaptive behavior, device and input testing. | [Templates](skills/responsive-design/references/templates.md) · [Evaluation](skills/responsive-design/references/evaluation.md) · [Sources](skills/responsive-design/references/sources.md) |
| [Client-First Development](skills/client-first-development/SKILL.md) | 1.0.0 | Approved naming methodology, Style Guide-first workflow and reusable CSS architecture. | [Templates](skills/client-first-development/references/templates.md) · [Evaluation](skills/client-first-development/references/evaluation.md) · [Sources](skills/client-first-development/references/sources.md) |
| [Webflow Development](skills/webflow-development/SKILL.md) | 1.2.0 | Set up the Client-First Style Guide before building Webflow pages. Convert HTML, CSS and JS with native components, slots, responsive sizing, interactions and native, Swiper or Splide sliders. | [Templates](skills/webflow-development/references/templates.md) · [Evaluation](skills/webflow-development/references/evaluation.md) · [Sources](skills/webflow-development/references/sources.md) |
| [GSAP & Motion Animation](skills/gsap-motion-animation/SKILL.md) | 1.0.0 | Motion choreography, GSAP, SplitText, ScrollTrigger and accessible transitions. | [Templates](skills/gsap-motion-animation/references/templates.md) · [Evaluation](skills/gsap-motion-animation/references/evaluation.md) · [Sources](skills/gsap-motion-animation/references/sources.md) |
| [Three.js & 3D Development](skills/threejs-3d-development/SKILL.md) | 1.0.0 | Interactive 3D scenes, geometry, shaders and optimized rendering. | [Templates](skills/threejs-3d-development/references/templates.md) · [Evaluation](skills/threejs-3d-development/references/evaluation.md) · [Sources](skills/threejs-3d-development/references/sources.md) |

### Quality, security & release engineering

| Skill | Version | Purpose | Resources |
| --- | --- | --- | --- |
| [Code Review](skills/code-review/SKILL.md) | 1.0.0 | Evidence-based review of code, diffs, architecture and regression risk. | [Templates](skills/code-review/references/templates.md) · [Evaluation](skills/code-review/references/evaluation.md) · [Sources](skills/code-review/references/sources.md) |
| [Debugging](skills/debugging/SKILL.md) | 1.0.0 | Reproduce defects, isolate root causes and verify scoped fixes. | [Templates](skills/debugging/references/templates.md) · [Evaluation](skills/debugging/references/evaluation.md) · [Sources](skills/debugging/references/sources.md) |
| [Refactoring](skills/refactoring/SKILL.md) | 1.0.0 | Improve structure while preserving observable behavior. | [Templates](skills/refactoring/references/templates.md) · [Evaluation](skills/refactoring/references/evaluation.md) · [Sources](skills/refactoring/references/sources.md) |
| [Software Testing](skills/software-testing/SKILL.md) | 1.0.0 | Unit, integration, E2E, regression and acceptance testing. | [Templates](skills/software-testing/references/templates.md) · [Evaluation](skills/software-testing/references/evaluation.md) · [Sources](skills/software-testing/references/sources.md) |
| [Security Audit](skills/security-audit/SKILL.md) | 1.0.0 | Authorized defensive audits, threat models and remediation verification. | [Templates](skills/security-audit/references/templates.md) · [Evaluation](skills/security-audit/references/evaluation.md) · [Sources](skills/security-audit/references/sources.md) |
| [Accessibility Audit](skills/accessibility-audit/SKILL.md) | 1.0.0 | WCAG-oriented audits, keyboard, assistive technology and inclusive UI. | [Templates](skills/accessibility-audit/references/templates.md) · [Evaluation](skills/accessibility-audit/references/evaluation.md) · [Sources](skills/accessibility-audit/references/sources.md) |
| [Performance Optimization](skills/performance-optimization/SKILL.md) | 1.0.0 | Core Web Vitals, profiling, bundle, API and database performance. | [Templates](skills/performance-optimization/references/templates.md) · [Evaluation](skills/performance-optimization/references/evaluation.md) · [Sources](skills/performance-optimization/references/sources.md) |
| [Git & GitHub](skills/git-github/SKILL.md) | 1.0.0 | Version control, reviews, recovery, branches and safe release workflow. | [Templates](skills/git-github/references/templates.md) · [Evaluation](skills/git-github/references/evaluation.md) · [Sources](skills/git-github/references/sources.md) |
| [Deployment & DevOps](skills/deployment-devops/SKILL.md) | 1.0.0 | CI/CD, staging, infrastructure, observability and rollback readiness. | [Templates](skills/deployment-devops/references/templates.md) · [Evaluation](skills/deployment-devops/references/evaluation.md) · [Sources](skills/deployment-devops/references/sources.md) |

### Search, content & agency delivery

| Skill | Version | Purpose | Resources |
| --- | --- | --- | --- |
| [Technical SEO, AEO & GEO](skills/technical-seo/SKILL.md) | 1.0.0 | Rendering, crawlability, indexing, structured data and answer visibility. | [Templates](skills/technical-seo/references/templates.md) · [Evaluation](skills/technical-seo/references/evaluation.md) · [Sources](skills/technical-seo/references/sources.md) |
| [Content & Copywriting](skills/content-copywriting/SKILL.md) | 1.0.0 | Brand-aligned content, messaging, editorial strategy and UX copy. | [Templates](skills/content-copywriting/references/templates.md) · [Evaluation](skills/content-copywriting/references/evaluation.md) · [Sources](skills/content-copywriting/references/sources.md) |
| [Technical Documentation](skills/technical-documentation/SKILL.md) | 1.0.0 | Accurate READMEs, ADRs, API documentation, runbooks and handover. | [Templates](skills/technical-documentation/references/templates.md) · [Evaluation](skills/technical-documentation/references/evaluation.md) · [Sources](skills/technical-documentation/references/sources.md) |
| [Project Management](skills/project-management/SKILL.md) | 1.0.0 | Delivery planning, estimates, risks, scope and change management. | [Templates](skills/project-management/references/templates.md) · [Evaluation](skills/project-management/references/evaluation.md) · [Sources](skills/project-management/references/sources.md) |
| [Client Communication](skills/client-communication/SKILL.md) | 1.0.0 | Proposals, discovery, updates, revisions and professional handoffs. | [Templates](skills/client-communication/references/templates.md) · [Evaluation](skills/client-communication/references/evaluation.md) · [Sources](skills/client-communication/references/sources.md) |

## Project documentation templates

The [project-template library](templates/project-template/README.md) (v1.1.0) provides **82 worksheets**: 76 logical baseline templates and 6 supplementary templates. The [manifest](templates/project-template/manifest.json) maps the baseline IDs to their worksheet and recommended project paths.

### Baseline inventory

#### Root project records (8)

- [CLAUDE.md](templates/project-template/root/CLAUDE.md)
- [AGENTS.md](templates/project-template/root/AGENTS.md)
- [README.md](templates/project-template/root/README.md)
- [TASKS.md](templates/project-template/root/TASKS.md)
- [PROGRESS.md](templates/project-template/root/PROGRESS.md)
- [CHANGELOG.md](templates/project-template/root/CHANGELOG.md)
- [TODO.md](templates/project-template/root/TODO.md)
- [CONTRIBUTING.md](templates/project-template/root/CONTRIBUTING.md)

#### Planning & requirements (12)

- [PRD.md](templates/project-template/planning/PRD.md)
- [ARCHITECTURE.md](templates/project-template/planning/ARCHITECTURE.md)
- [SITEMAP.md](templates/project-template/planning/SITEMAP.md)
- [USER-FLOW.md](templates/project-template/planning/USER-FLOW.md)
- [USER-PERSONAS.md](templates/project-template/planning/USER-PERSONAS.md)
- [SCOPE.md](templates/project-template/planning/SCOPE.md)
- [ROADMAP.md](templates/project-template/planning/ROADMAP.md)
- [DECISIONS.md](templates/project-template/planning/DECISIONS.md)
- [REQUIREMENTS.md](templates/project-template/planning/REQUIREMENTS.md)
- [GLOSSARY.md](templates/project-template/planning/GLOSSARY.md)
- [COMPETITORS.md](templates/project-template/planning/COMPETITORS.md)
- [CLIENT-BRIEF.md](templates/project-template/planning/CLIENT-BRIEF.md)

#### Design & experience (11)

- [DESIGN.md](templates/project-template/design/DESIGN.md)
- [STYLE-GUIDE.md](templates/project-template/design/STYLE-GUIDE.md)
- [BRAND-KIT.md](templates/project-template/design/BRAND-KIT.md)
- [COLORS.md](templates/project-template/design/COLORS.md)
- [TYPOGRAPHY.md](templates/project-template/design/TYPOGRAPHY.md)
- [SPACING.md](templates/project-template/design/SPACING.md)
- [COMPONENTS.md](templates/project-template/design/COMPONENTS.md)
- [ANIMATIONS.md](templates/project-template/design/ANIMATIONS.md)
- [RESPONSIVE.md](templates/project-template/design/RESPONSIVE.md)
- [ICONS.md](templates/project-template/design/ICONS.md)
- [ACCESSIBILITY.md](templates/project-template/design/ACCESSIBILITY.md)

#### Content & SEO (11)

- [CONTENT.md](templates/project-template/content-and-seo/CONTENT.md)
- [COPY-GUIDELINES.md](templates/project-template/content-and-seo/COPY-GUIDELINES.md)
- [TONE-OF-VOICE.md](templates/project-template/content-and-seo/TONE-OF-VOICE.md)
- [SEO.md](templates/project-template/content-and-seo/SEO.md)
- [KEYWORDS.md](templates/project-template/content-and-seo/KEYWORDS.md)
- [SCHEMA.md](templates/project-template/content-and-seo/SCHEMA.md)
- [META-TAGS.md](templates/project-template/content-and-seo/META-TAGS.md)
- [REDIRECTS.md](templates/project-template/content-and-seo/REDIRECTS.md)
- [INTERNAL-LINKING.md](templates/project-template/content-and-seo/INTERNAL-LINKING.md)
- [ASSETS.md](templates/project-template/content-and-seo/ASSETS.md)
- [IMAGE-GUIDELINES.md](templates/project-template/content-and-seo/IMAGE-GUIDELINES.md)

#### Engineering & integrations (11)

- [CONVENTIONS.md](templates/project-template/coding/CONVENTIONS.md)
- [NAMING.md](templates/project-template/coding/NAMING.md)
- [CSS-RULES.md](templates/project-template/coding/CSS-RULES.md)
- [JS-RULES.md](templates/project-template/coding/JS-RULES.md)
- [GIT-WORKFLOW.md](templates/project-template/coding/GIT-WORKFLOW.md)
- [INTEGRATIONS.md](templates/project-template/coding/INTEGRATIONS.md)
- [API.md](templates/project-template/coding/API.md)
- [CMS-STRUCTURE.md](templates/project-template/coding/CMS-STRUCTURE.md)
- [DATABASE.md](templates/project-template/coding/DATABASE.md)
- [ENV.md](templates/project-template/coding/ENV.md)
- [DEPENDENCIES.md](templates/project-template/coding/DEPENDENCIES.md)

#### Testing, release & operations (10)

- [TESTING.md](templates/project-template/testing-and-launch/TESTING.md)
- [QA-CHECKLIST.md](templates/project-template/testing-and-launch/QA-CHECKLIST.md)
- [PERFORMANCE.md](templates/project-template/testing-and-launch/PERFORMANCE.md)
- [LAUNCH-CHECKLIST.md](templates/project-template/testing-and-launch/LAUNCH-CHECKLIST.md)
- [DEPLOY.md](templates/project-template/testing-and-launch/DEPLOY.md)
- [KNOWN-ISSUES.md](templates/project-template/testing-and-launch/KNOWN-ISSUES.md)
- [BUGS.md](templates/project-template/testing-and-launch/BUGS.md)
- [SECURITY.md](templates/project-template/testing-and-launch/SECURITY.md)
- [MAINTENANCE.md](templates/project-template/testing-and-launch/MAINTENANCE.md)
- [HANDOVER.md](templates/project-template/testing-and-launch/HANDOVER.md)

#### Agent configuration & context (13)

- [.claude/commands/seo-check.md](templates/project-template/agent-system/commands/seo-check.md)
- [.claude/commands/review.md](templates/project-template/agent-system/commands/review.md)
- [.claude/commands/client-first-audit.md](templates/project-template/agent-system/commands/client-first-audit.md)
- [.claude/commands/deploy.md](templates/project-template/agent-system/commands/deploy.md)
- [.claude/commands/new-page.md](templates/project-template/agent-system/commands/new-page.md)
- [.claude/agents/designer.md](templates/project-template/agent-system/agents/designer.md)
- [.claude/agents/seo-specialist.md](templates/project-template/agent-system/agents/seo-specialist.md)
- [.claude/agents/qa-tester.md](templates/project-template/agent-system/agents/qa-tester.md)
- [.claude/agents/copywriter.md](templates/project-template/agent-system/agents/copywriter.md)
- [.claude/skills/&lt;name&gt;/SKILL.md](templates/project-template/agent-system/skills/project-workflow/SKILL.md)
- [.cursor/rules/*.md](templates/project-template/agent-system/rules/project-workflow.md)
- [PROMPTS.md](templates/project-template/agent-system/PROMPTS.md)
- [MEMORY.md](templates/project-template/agent-system/MEMORY.md)

### Supplementary worksheets (6)

| Template | Purpose |
| --- | --- |
| [PROJECT-STATE.md](templates/project-template/additional/PROJECT-STATE.md) | Track project status and the current approved baseline. |
| [CHANGE-REQUEST.md](templates/project-template/additional/CHANGE-REQUEST.md) | Record and evaluate a material scope change. |
| [APPROVAL-RECORD.md](templates/project-template/additional/APPROVAL-RECORD.md) | Record explicit owner approval for exact revisions. |
| [DOCUMENTATION-READINESS.md](templates/project-template/additional/DOCUMENTATION-READINESS.md) | Audit documentation coverage, blockers and readiness. |
| [PAGE-TEMPLATE.md](templates/project-template/pages/PAGE-TEMPLATE.md) | Specify each applicable page and its acceptance criteria. |
| [COMPONENT-TEMPLATE.md](templates/project-template/components/COMPONENT-TEMPLATE.md) | Specify each applicable reusable component and its states. |

### How to use the templates

1. Inspect existing project documentation and reuse accepted documents rather than overwriting them.
2. Read the installed approved Vibe Coding baseline and compare it with the manifest's pinned baseline. Resolve version or scope differences with the owner.
3. Map each baseline entry to an actual document or accepted equivalent. Populate the relevant worksheets with project-specific facts and requirements.
4. Ask targeted questions for missing consequential decisions. Record answers, sources and blockers in DECISIONS.md, using explicit TBD or reasoned N/A where appropriate.
5. For applicable pages and components, instantiate the supplementary worksheets at approved paths.
6. Keep host-specific configuration inactive until the relevant host, native mapping and authorization are confirmed.
7. Complete the project README documentation index, validate the baseline and implementation plan, and obtain explicit approval before application scaffolding, dependency installation or coding.

### Skill authoring template

The [skill-template](templates/skill-template/SKILL.md) is an inactive scaffold for authoring new skills. Copy, rename, replace placeholders, validate and review it before adding a new canonical folder under `skills/`. Do not install this scaffold as an active skill.

Specialist templates live in each corresponding skill's reference files, linked in the catalog above. They supplement existing canonical documents instead of creating competing sources of truth.

## Installation

### 1. Obtain the library

While signed in with repository access, select **Code → Download ZIP**, then extract the archive. Alternatively, clone with your existing authorized Git credentials:

```bash
git clone https://github.com/harshmakwana17/agent-skills.git
```

### 2. Install the relevant skills

Copy the entire selected skill folder, including its supporting files, to your target agent's supported skill directory. The existing [compatibility guide](docs/COMPATIBILITY.md) documents these project-level destinations:

| Agent | Project path | User-wide path documented by the library |
| --- | --- | --- |
| Google Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `.cursor/skills/` | `~/.cursor/skills/` |
| OpenAI Codex | `.agents/skills/` | `~/.agents/skills/` |

Confirm the paths against your installed tool/version before using them. These are library-documented mappings, not runtime certifications.

For example, an Antigravity project may use:

```text
my-project/
└── .agents/
    └── skills/
        ├── project-orchestrator/
        │   ├── SKILL.md
        │   └── references/
        └── vibe-coding/
            └── SKILL.md
```

On Windows, the library's Antigravity user-wide installation guide uses `%USERPROFILE%\.gemini\config\skills`.

Keep the template library accessible separately; do not copy it into native skill discovery directories. Install only the skills needed for the project.

### 3. Verify activation

Ask the agent to read the installed skill, summarize its workflow and approval gates without editing files, and report missing tools. Verify actual discovery, file access and behavior in your environment. Update installed copies from the canonical library after reviewing changes.

See the [installation guide](docs/INSTALLATION.md), [compatibility guide](docs/COMPATIBILITY.md) and [usage guide](docs/USAGE.md).

## Recommended project workflow

```mermaid
flowchart TD
    A[Idea and discovery] --> B[Gather requirements and resolve decisions]
    B --> C[Populate documentation baseline and plan]
    C --> D{Owner approves exact revisions?}
    D -- No --> B
    D -- Yes --> E[Route relevant specialist skills]
    E --> F[Implement authorized tasks]
    F --> G[Verify against acceptance criteria]
    G --> H{Requirements and checks satisfied?}
    H -- No --> I[Investigate and resolve within scope]
    I --> G
    H -- Yes --> J[Handover and release readiness]
    J --> K{Release separately authorized?}
    K -- Yes --> L[Authorized release and verification]
    K -- No --> M[Stop at readiness report]
```

- **Discovery and planning:** Project Orchestrator leads lifecycle coordination for new or materially changed projects; Vibe Coding supplies engineering standards and baseline guidance. Product Management, AI Research and System Design contribute as needed.
- **Design:** Route to Brand Identity, UI/UX Design, Design System, Responsive Design and Client-First Development only when applicable. Confirm stack, naming and style-guide decisions before implementing.
- **Implementation:** Choose the relevant frontend, backend, full-stack, API, database, SaaS, authentication, integration or creative-motion skills. Work against approved tasks and documents.
- **Verification:** Use appropriate Code Review, Debugging, Software Testing, Security Audit, Accessibility Audit, Performance Optimization and Technical SEO checks.
- **Delivery:** Use Technical Documentation, Project Management, Client Communication, Git & GitHub and Deployment & DevOps where applicable. Git writes, external actions and publishing remain subject to separate authorization.
- **Change control:** Material changes require a documented change request and reapproval of affected scope; do not silently expand an approved plan.

Select the smallest useful skill set. Skills do not imply installed tools or autonomous subagents. Shared requirements and approval decisions remain authoritative; report conflicts and unavailable capabilities.

## Usage examples

### New project: documentation first

```text
Use project-orchestrator and vibe-coding in planning mode.
Inspect the project and existing documentation. Ask only the missing
decision questions. Populate the applicable 76-entry baseline using the
available project templates, and prepare the implementation plan.
Stop before application code, scaffolding or dependency installation.
Wait for my explicit approval of the baseline and plan.
```

### SaaS application

```text
Use project-orchestrator as the primary skill and saas-development
as the SaaS specialist. Inspect existing product and architecture docs.
Identify tenant, identity, billing, entitlement, data, security and
deployment decisions. Propose a scoped implementation plan and test
criteria. Do not implement or perform financial operations before approval.
```

### Design and frontend

```text
Use ui-ux-design, design-system and frontend-development for this task.
Confirm the approved design, stack and CSS naming approach.
If Client-First is selected, use client-first-development and prepare
the Style Guide before affected new frontend implementation.
Preserve existing design, responsiveness, functionality and accessibility.
```

### Read-only audit or bug investigation

```text
Use debugging, code-review and the relevant specialist skills.
Inspect the actual behavior, reproduce the issue where possible,
and report evidence, root cause, affected files and a minimal fix plan.
Do not change code before I authorize the fix.
```

### Release readiness

```text
Use software-testing, security-audit and deployment-devops.
Report actual checks, failures, blockers and unexecuted scenarios.
Prepare rollback and release readiness evidence.
Do not commit, push, merge, deploy or publish without authorization.
```

## Repository layout

```text
agent-skills/
├── skills/                    # 39 canonical skill packages
│   └── <skill-name>/
│       ├── SKILL.md            # Required skill instructions
│       └── references/         # Supporting material, when present
├── templates/
│   ├── project-template/      # 76 baseline + 6 supplementary worksheets
│   │   ├── README.md
│   │   ├── manifest.json
│   │   ├── root/
│   │   ├── planning/
│   │   ├── design/
│   │   ├── content-and-seo/
│   │   ├── coding/
│   │   ├── testing-and-launch/
│   │   ├── agent-system/
│   │   ├── additional/
│   │   ├── pages/
│   │   └── components/
│   └── skill-template/        # Inactive authoring scaffold
├── docs/                      # Installation, usage and library standards
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── ROADMAP.md
├── SECURITY.md
└── .gitignore
```

## Library maintenance

- Keep one canonical folder per skill and preserve approved instructions.
- Use the [Agent Skills specification](https://agentskills.io/specification), valid metadata, independent semantic versions and portable relative references.
- Follow [repository agent instructions](AGENTS.md) and the [contribution guide](CONTRIBUTING.md) for approvals, scoped edits and Git workflow.
- Record meaningful changes in the [changelog](CHANGELOG.md). The [roadmap](ROADMAP.md) is a planning record, not the source of truth for installed capabilities; use the catalog for the verified inventory.
- Check frontmatter, canonical names, links, template coverage, secret exposure and representative behavioral cases before calling a package ready.
- Report PASS, FAIL, BLOCKED, NOT RUN and applicable N/A distinctly; neither structural validation nor a documented test case proves runtime compatibility.

### Documentation

| Guide | Purpose |
| --- | --- |
| [Installation](docs/INSTALLATION.md) | Set up and update complete skill packages. |
| [Compatibility](docs/COMPATIBILITY.md) | Host-specific paths, portability and limitations. |
| [Usage](docs/USAGE.md) | Invocation examples and expected completion reports. |
| [Skill standards](docs/SKILL-STANDARDS.md) | Authoring, metadata, versioning and validation. |
| [Project template guide](templates/project-template/README.md) | Instantiate the project-specific baseline. |
| [Contribution guidelines](CONTRIBUTING.md) | Review and approval workflow. |
| [Security policy](SECURITY.md) | Responsible security practices and safeguards. |

## Security and license

Never place credentials, client secrets, production data or unauthorized private information in skill packages or templates. Follow the [security policy](SECURITY.md); use least privilege, preserve user work and request explicit approval for sensitive actions.

No distribution license has been selected. Repository access does not grant redistribution rights. A license may be added only after the maintainer approves it.

---

Maintained by [Harsh Makwana](https://github.com/harshmakwana17).
