<p align="center">
  <img src="assets/hero-banner.svg" alt="Agent Skills — 39 reusable AI agent skills, 680 reference guides, and 82 project documentation templates for Google Antigravity, Claude Code, Cursor, and OpenAI Codex, created and maintained by Harsh Makwana" width="100%" />
</p>

<h1 align="center">Agent Skills — Reusable AI Agent Skills Library</h1>

<p align="center">
  <strong>A documentation-first library of 39 portable <code>SKILL.md</code> packages, 680 specialist reference guides, and 82 project templates for planning, designing, building, auditing, and shipping software with AI coding agents.</strong>
</p>

<p align="center">
  Created and maintained by <a href="https://github.com/harshmakwana17">Harsh Makwana</a> · Follows the <a href="https://agentskills.io/specification">Agent Skills specification</a>
</p>

<p align="center">
  <a href="#what-it-does">What It Does</a> ·
  <a href="#how-it-works">How It Works</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#skill-catalog">Skill Catalog</a> ·
  <a href="#project-documentation-templates">Templates</a> ·
  <a href="#recommended-project-workflow">Workflow</a> ·
  <a href="#usage-examples">Examples</a> ·
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <img src="assets/stats-bar.svg" alt="Library inventory: 39 independently versioned skill packages, 680 reference guides, 82 project templates (76 baseline plus 6 supplementary), 4+ documented AI coding tools, and 100% portable Markdown with zero runtime dependencies" width="100%" />
</p>

---

## What It Does

**Agent Skills** is a canonical library of reusable, domain-specific AI coding workflows written in portable Markdown (`SKILL.md` with YAML frontmatter). Instead of repeating fragile, ad-hoc prompts on every project, developers and agencies copy only the skill folders they need into **Google Antigravity**, **Claude Code**, **Cursor**, or **OpenAI Codex** so AI agents follow structured engineering rules, ask missing decisions up front, stop at explicit human approval gates, and report verified evidence.

Every skill package in this library is independently versioned and designed to work alongside a shared **76-entry documentation baseline** (plus 6 supplementary worksheets), keeping design systems, architecture decisions, security checks, and SEO/AEO/GEO practices aligned from discovery through release readiness.

> **Scope note:** This repository is the canonical source library. Skills define professional workflows, guardrails, and expected deliverables — they do **not** grant permissions, install packages, execute tests automatically, or guarantee agent behavior. Templates are starting points, not approved project documentation.

### Why use Agent Skills instead of ad-hoc prompts?

| Capability | Ad-Hoc Chat Prompts | Single Global Rules File | Agent Skills Library |
| --- | --- | --- | --- |
| **Domain depth** | Short, forgotten between chats | Bloated context on every task | Modular: load only the skill needed (**39 skills, 680 reference guides**) |
| **Approval safety** | Agents often jump straight to coding | Hard to enforce per workflow | Explicit **owner approval gates** before coding, Git writes, or release |
| **Portability** | Locked in chat history | Tied to one IDE or tool | Portable `SKILL.md` format for **Antigravity, Claude Code, Cursor & Codex** |
| **Documentation baseline** | Rarely consistent | Usually missing | **82 project worksheets** (76 baseline + 6 supplementary) mapped via `manifest.json` |
| **Verification honesty** | Often assumes tests passed | No reporting contract | Requires distinct `PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, and `N/A` reporting |
| **Versioning & maintenance** | Unversioned | Hard to audit diffs | Independent semantic versioning per skill and clear `CHANGELOG.md` |

---

## How It Works

<p align="center">
  <img src="assets/how-it-works.svg" alt="How Agent Skills works in 4 steps: 1) Select and install only the skill folders you need, 2) The AI agent loads SKILL.md metadata and relevant reference guides, 3) Approval gates pause for missing decisions and explicit owner sign-off, 4) Scoped delivery executes and reports verified PASS, FAIL, BLOCKED, or NOT RUN evidence" width="100%" />
</p>

1. **Select and install only what the task needs.** Copy complete `<skill-name>/` folders (including `references/`) from `skills/` into your target project's skill directory — never dump the entire library into an agent's active discovery folder.
2. **The agent loads structured instructions.** The AI reads the skill's YAML frontmatter (`name`, `description`, `metadata`), workflow rules, exclusions, and only the relevant Markdown guides inside `references/`.
3. **Human-in-the-loop approval gates pause before risky actions.** On new or materially changed projects, the agent inspects existing docs, asks only missing decision questions, prepares the baseline and plan, and **waits for explicit owner sign-off** before writing application code, installing dependencies, or running Git writes.
4. **Evidence-based completion reporting.** After scoped execution, the agent verifies work against acceptance criteria and reports actual results distinctly (`PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, `N/A`) without fabricating checks or compatibility claims.

### Overview of library inventory

| Library area | Verified count | Details |
| --- | --- | --- |
| Available skills | **39** | Independently versioned canonical packages under `skills/` |
| Specialist reference guides | **680** | Focused Markdown guides, templates, evaluation cases, and source notes inside `skills/*/references/` |
| Core project documentation | **76** | Logical baseline entries mapped in [`manifest.json`](templates/project-template/manifest.json) |
| Supplementary project worksheets | **6** | State tracking, change requests, approval records, readiness audit, page & component specs |
| Skill authoring scaffold | **1** | Inactive starter template under [`templates/skill-template/SKILL.md`](templates/skill-template/SKILL.md) |

---

## Quick Start

### 1. Obtain the library

Clone with Git, or select **Code → Download ZIP** on GitHub and extract the archive:

```bash
git clone https://github.com/harshmakwana17/agent-skills.git
```

### 2. Copy only the skills you need

Place each complete `<skill-name>/` folder (including its `references/` directory) into your AI tool's supported skill directory. Paths below reflect the library's [compatibility guide](docs/COMPATIBILITY.md):

| AI Coding Tool | Project-level path | User-wide path (library-documented) | Official docs |
| --- | --- | --- | --- |
| **Google Antigravity** | `.agents/skills/` | `~/.gemini/config/skills/` | [Docs](https://antigravity.google/docs/skills) |
| **Claude Code** | `.claude/skills/` | `~/.claude/skills/` | [Docs](https://code.claude.com/docs/en/skills) |
| **Cursor** | `.cursor/skills/` | `~/.cursor/skills/` | [Docs](https://cursor.com/docs/skills) |
| **OpenAI Codex** | `.agents/skills/` | `~/.agents/skills/` | [Docs](https://developers.openai.com/codex/skills) |

> Confirm paths against your installed tool version before relying on them. These are library-documented mappings, not runtime certifications. On Windows, the Antigravity user-wide guide uses `%USERPROFILE%\.gemini\config\skills`.

Example layout inside a target project using Google Antigravity or OpenAI Codex:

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

Keep `templates/` accessible separately as a reference kit — do **not** copy it into native skill discovery directories.

### 3. Verify activation (read-only)

Ask your agent:

```text
Read the installed skill, summarize its workflow and approval gates without editing files, and report any missing tools or capabilities.
```

See the full [Installation Guide](docs/INSTALLATION.md), [Compatibility Guide](docs/COMPATIBILITY.md), and [Usage Guide](docs/USAGE.md).

---

## Skill Catalog

<p align="center">
  <img src="assets/categories-overview.svg" alt="39 Agent Skills organized across 5 engineering domains: AI & Orchestration (7 skills), Product & Engineering (10 skills), Design & Creative (8 skills), Quality, Security & Release Engineering (9 skills), and Search, Content & Agency Delivery (5 skills)" width="100%" />
</p>

Each skill below links directly to its canonical `SKILL.md` entry point and supporting resources. Evaluation files describe behavioral acceptance cases; do not treat planned cases as executed runtime tests.

### AI & project orchestration (7)

| Skill | Version | Refs | Purpose | Resources |
| --- | --- | --- | --- | --- |
| [Project Orchestrator](skills/project-orchestrator/SKILL.md) | 1.1.0 | 8 | Discovery, documentation baseline, approval gates and specialist routing. | [Templates](skills/project-orchestrator/references/templates.md) · [Evaluation](skills/project-orchestrator/references/evaluation.md) · [Sources](skills/project-orchestrator/references/sources.md) |
| [Vibe Coding](skills/vibe-coding/SKILL.md) | 1.0.0 | — | Documentation-first software development, Git safety and verified delivery. | See skill |
| [Skill Creator](skills/skill-creator/SKILL.md) | 1.0.0 | 6 | Create, maintain, package and evaluate reusable agent skills. | [Templates](skills/skill-creator/references/templates.md) · [Evaluation](skills/skill-creator/references/evaluation.md) · [Sources](skills/skill-creator/references/sources.md) |
| [Prompt Engineering](skills/prompt-engineering/SKILL.md) | 1.0.0 | 5 | Design, optimize and evaluate reliable reusable prompts. | [Templates](skills/prompt-engineering/references/templates.md) · [Evaluation](skills/prompt-engineering/references/evaluation-and-security.md) · [Sources](skills/prompt-engineering/references/sources.md) |
| [Context Engineering](skills/context-engineering/SKILL.md) | 1.0.0 | 7 | Manage project memory, retrieval, context and handoffs. | [Templates](skills/context-engineering/references/templates.md) · [Evaluation](skills/context-engineering/references/evaluation-and-security.md) · [Sources](skills/context-engineering/references/sources.md) |
| [Agent Engineering](skills/agent-engineering/SKILL.md) | 1.0.0 | 8 | Design bounded agents, tool contracts and multi-agent workflows. | [Templates](skills/agent-engineering/references/templates.md) · [Evaluation](skills/agent-engineering/references/evaluation-and-operations.md) · [Sources](skills/agent-engineering/references/sources.md) |
| [AI Research](skills/ai-research/SKILL.md) | 1.0.0 | 6 | Evidence-led research, comparisons and source verification. | [Templates](skills/ai-research/references/templates.md) · [Evaluation](skills/ai-research/references/evaluation.md) · [Sources](skills/ai-research/references/sources.md) |

### Product, architecture & engineering (10)

| Skill | Version | Refs | Purpose | Resources |
| --- | --- | --- | --- | --- |
| [Product Management](skills/product-management/SKILL.md) | 1.0.0 | 31 | Product discovery, PRDs, MVPs, roadmaps and success metrics. | [Templates](skills/product-management/references/templates.md) · [Evaluation](skills/product-management/references/evaluation.md) · [Sources](skills/product-management/references/sources.md) |
| [System Design](skills/system-design/SKILL.md) | 1.0.0 | 8 | Architecture, capacity, reliability and system trade-offs. | [Templates](skills/system-design/references/templates.md) · [Evaluation](skills/system-design/references/evaluation.md) · [Sources](skills/system-design/references/sources.md) |
| [SaaS Development](skills/saas-development/SKILL.md) | 1.0.0 | 59 | SaaS discovery, tenancy, billing, entitlements, AI features and release readiness. | [Templates](skills/saas-development/references/templates.md) · [Evaluation](skills/saas-development/references/evaluation.md) · [Sources](skills/saas-development/references/sources.md) |
| [Full Stack Development](skills/full-stack-development/SKILL.md) | 1.0.0 | 13 | End-to-end implementation across frontend, backend, APIs and data. | [Templates](skills/full-stack-development/references/templates.md) · [Evaluation](skills/full-stack-development/references/evaluation.md) · [Sources](skills/full-stack-development/references/sources.md) |
| [Frontend Development](skills/frontend-development/SKILL.md) | 1.0.0 | 11 | Original responsive interfaces, components, state and API integration. | [Templates](skills/frontend-development/references/templates.md) · [Evaluation](skills/frontend-development/references/evaluation.md) · [Sources](skills/frontend-development/references/sources.md) |
| [Backend Development](skills/backend-development/SKILL.md) | 1.0.0 | 13 | Server-side business logic, services, jobs and persistence. | [Templates](skills/backend-development/references/templates.md) · [Evaluation](skills/backend-development/references/evaluation.md) · [Sources](skills/backend-development/references/sources.md) |
| [API Development](skills/api-development/SKILL.md) | 1.0.0 | 13 | API contracts, validation, authorization, webhooks and integration tests. | [Templates](skills/api-development/references/templates.md) · [Evaluation](skills/api-development/references/evaluation.md) · [Sources](skills/api-development/references/sources.md) |
| [Database Engineering](skills/database-engineering/SKILL.md) | 1.0.0 | 13 | Schemas, indexes, migrations, data isolation and recovery. | [Templates](skills/database-engineering/references/templates.md) · [Evaluation](skills/database-engineering/references/evaluation.md) · [Sources](skills/database-engineering/references/sources.md) |
| [Authentication & Authorization](skills/authentication-authorization/SKILL.md) | 1.0.0 | 16 | Identity, sessions, permissions, MFA and tenant isolation. | [Templates](skills/authentication-authorization/references/templates.md) · [Evaluation](skills/authentication-authorization/references/evaluation.md) · [Sources](skills/authentication-authorization/references/sources.md) |
| [Third-Party Integration](skills/third-party-integration/SKILL.md) | 1.0.0 | 17 | Payment, email, AI, analytics and external provider integrations. | [Templates](skills/third-party-integration/references/templates.md) · [Evaluation](skills/third-party-integration/references/evaluation.md) · [Sources](skills/third-party-integration/references/sources.md) |

### Design, frontend systems & creative development (8)

| Skill | Version | Refs | Purpose | Resources |
| --- | --- | --- | --- | --- |
| [UI/UX Design](skills/ui-ux-design/SKILL.md) | 1.0.0 | 8 | User journeys, wireframes, interface design and usability. | [Templates](skills/ui-ux-design/references/templates.md) · [Evaluation](skills/ui-ux-design/references/evaluation.md) · [Sources](skills/ui-ux-design/references/sources.md) |
| [Brand Identity](skills/brand-identity/SKILL.md) | 1.0.0 | 8 | Positioning, logos, visual identity and brand guidelines. | [Templates](skills/brand-identity/references/templates.md) · [Evaluation](skills/brand-identity/references/evaluation.md) · [Sources](skills/brand-identity/references/sources.md) |
| [Design System](skills/design-system/SKILL.md) | 1.0.0 | 9 | Tokens, themes, reusable components and design-to-code consistency. | [Templates](skills/design-system/references/templates.md) · [Evaluation](skills/design-system/references/evaluation.md) · [Sources](skills/design-system/references/sources.md) |
| [Responsive Design](skills/responsive-design/SKILL.md) | 1.0.0 | 9 | Fluid layouts, adaptive behavior, device and input testing. | [Templates](skills/responsive-design/references/templates.md) · [Evaluation](skills/responsive-design/references/evaluation.md) · [Sources](skills/responsive-design/references/sources.md) |
| [Client-First Development](skills/client-first-development/SKILL.md) | 1.0.0 | 11 | Approved naming methodology, Style Guide-first workflow and reusable CSS architecture. | [Templates](skills/client-first-development/references/templates.md) · [Evaluation](skills/client-first-development/references/evaluation.md) · [Sources](skills/client-first-development/references/sources.md) |
| [Webflow Development](skills/webflow-development/SKILL.md) | 1.2.0 | 11 | Set up the Client-First Style Guide before building Webflow pages. Convert HTML, CSS and JS with native components, slots, responsive sizing, interactions and native, Swiper or Splide sliders. | [Templates](skills/webflow-development/references/templates.md) · [Evaluation](skills/webflow-development/references/evaluation.md) · [Sources](skills/webflow-development/references/sources.md) |
| [GSAP & Motion Animation](skills/gsap-motion-animation/SKILL.md) | 1.0.0 | 10 | Motion choreography, GSAP, SplitText, ScrollTrigger and accessible transitions. | [Templates](skills/gsap-motion-animation/references/templates.md) · [Evaluation](skills/gsap-motion-animation/references/evaluation.md) · [Sources](skills/gsap-motion-animation/references/sources.md) |
| [Three.js & 3D Development](skills/threejs-3d-development/SKILL.md) | 1.0.0 | 11 | Interactive 3D scenes, geometry, shaders and optimized rendering. | [Templates](skills/threejs-3d-development/references/templates.md) · [Evaluation](skills/threejs-3d-development/references/evaluation.md) · [Sources](skills/threejs-3d-development/references/sources.md) |

### Quality, security & release engineering (9)

| Skill | Version | Refs | Purpose | Resources |
| --- | --- | --- | --- | --- |
| [Code Review](skills/code-review/SKILL.md) | 1.0.0 | 18 | Evidence-based review of code, diffs, architecture and regression risk. | [Templates](skills/code-review/references/templates.md) · [Evaluation](skills/code-review/references/evaluation.md) · [Sources](skills/code-review/references/sources.md) |
| [Debugging](skills/debugging/SKILL.md) | 1.0.0 | 18 | Reproduce defects, isolate root causes and verify scoped fixes. | [Templates](skills/debugging/references/templates.md) · [Evaluation](skills/debugging/references/evaluation.md) · [Sources](skills/debugging/references/sources.md) |
| [Refactoring](skills/refactoring/SKILL.md) | 1.0.0 | 19 | Improve structure while preserving observable behavior. | [Templates](skills/refactoring/references/templates.md) · [Evaluation](skills/refactoring/references/evaluation.md) · [Sources](skills/refactoring/references/sources.md) |
| [Software Testing](skills/software-testing/SKILL.md) | 1.0.0 | 22 | Unit, integration, E2E, regression and acceptance testing. | [Templates](skills/software-testing/references/templates.md) · [Evaluation](skills/software-testing/references/evaluation.md) · [Sources](skills/software-testing/references/sources.md) |
| [Security Audit](skills/security-audit/SKILL.md) | 1.0.0 | 25 | Authorized defensive audits, threat models and remediation verification. | [Templates](skills/security-audit/references/templates.md) · [Evaluation](skills/security-audit/references/evaluation.md) · [Sources](skills/security-audit/references/sources.md) |
| [Accessibility Audit](skills/accessibility-audit/SKILL.md) | 1.0.0 | 25 | WCAG-oriented audits, keyboard, assistive technology and inclusive UI. | [Templates](skills/accessibility-audit/references/templates.md) · [Evaluation](skills/accessibility-audit/references/evaluation.md) · [Sources](skills/accessibility-audit/references/sources.md) |
| [Performance Optimization](skills/performance-optimization/SKILL.md) | 1.0.0 | 24 | Core Web Vitals, profiling, bundle, API and database performance. | [Templates](skills/performance-optimization/references/templates.md) · [Evaluation](skills/performance-optimization/references/evaluation.md) · [Sources](skills/performance-optimization/references/sources.md) |
| [Git & GitHub](skills/git-github/SKILL.md) | 1.0.0 | 13 | Version control, reviews, recovery, branches and safe release workflow. | [Templates](skills/git-github/references/templates.md) · [Evaluation](skills/git-github/references/evaluation.md) · [Sources](skills/git-github/references/sources.md) |
| [Deployment & DevOps](skills/deployment-devops/SKILL.md) | 1.0.0 | 31 | CI/CD, staging, infrastructure, observability and rollback readiness. | [Templates](skills/deployment-devops/references/templates.md) · [Evaluation](skills/deployment-devops/references/evaluation.md) · [Sources](skills/deployment-devops/references/sources.md) |

### Search, content & agency delivery (5)

| Skill | Version | Refs | Purpose | Resources |
| --- | --- | --- | --- | --- |
| [Technical SEO, AEO & GEO](skills/technical-seo/SKILL.md) | 1.0.0 | 37 | Rendering, crawlability, indexing, structured data and answer visibility. | [Templates](skills/technical-seo/references/templates.md) · [Evaluation](skills/technical-seo/references/evaluation.md) · [Sources](skills/technical-seo/references/sources.md) |
| [Content & Copywriting](skills/content-copywriting/SKILL.md) | 1.0.0 | 36 | Brand-aligned content, messaging, editorial strategy and UX copy. | [Templates](skills/content-copywriting/references/templates.md) · [Evaluation](skills/content-copywriting/references/evaluation.md) · [Sources](skills/content-copywriting/references/sources.md) |
| [Technical Documentation](skills/technical-documentation/SKILL.md) | 1.0.0 | 35 | Accurate READMEs, ADRs, API documentation, runbooks and handover. | [Templates](skills/technical-documentation/references/templates.md) · [Evaluation](skills/technical-documentation/references/evaluation.md) · [Sources](skills/technical-documentation/references/sources.md) |
| [Project Management](skills/project-management/SKILL.md) | 1.0.0 | 32 | Delivery planning, estimates, risks, scope and change management. | [Templates](skills/project-management/references/templates.md) · [Evaluation](skills/project-management/references/evaluation.md) · [Sources](skills/project-management/references/sources.md) |
| [Client Communication](skills/client-communication/SKILL.md) | 1.0.0 | 34 | Proposals, discovery, updates, revisions and professional handoffs. | [Templates](skills/client-communication/references/templates.md) · [Evaluation](skills/client-communication/references/evaluation.md) · [Sources](skills/client-communication/references/sources.md) |

---

## Project Documentation Templates

The [project-template library](templates/project-template/README.md) (v1.1.0) provides **82 worksheets**: **76 logical baseline templates** and **6 supplementary templates**. The [manifest](templates/project-template/manifest.json) maps each baseline ID to its worksheet and recommended project path.

### Baseline inventory (76)

<details>
<summary><strong>Root project records (8)</strong></summary>

- [CLAUDE.md](templates/project-template/root/CLAUDE.md)
- [AGENTS.md](templates/project-template/root/AGENTS.md)
- [README.md](templates/project-template/root/README.md)
- [TASKS.md](templates/project-template/root/TASKS.md)
- [PROGRESS.md](templates/project-template/root/PROGRESS.md)
- [CHANGELOG.md](templates/project-template/root/CHANGELOG.md)
- [TODO.md](templates/project-template/root/TODO.md)
- [CONTRIBUTING.md](templates/project-template/root/CONTRIBUTING.md)

</details>

<details>
<summary><strong>Planning & requirements (12)</strong></summary>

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

</details>

<details>
<summary><strong>Design & experience (11)</strong></summary>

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

</details>

<details>
<summary><strong>Content & SEO (11)</strong></summary>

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

</details>

<details>
<summary><strong>Engineering & integrations (11)</strong></summary>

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

</details>

<details>
<summary><strong>Testing, release & operations (10)</strong></summary>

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

</details>

<details>
<summary><strong>Agent configuration & context (13)</strong></summary>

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

</details>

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
3. Map each baseline entry to an actual document or accepted equivalent. Populate relevant worksheets with project-specific facts and requirements.
4. Ask targeted questions for missing consequential decisions. Record answers, sources and blockers in `DECISIONS.md`, using explicit `TBD` or reasoned `N/A` where appropriate.
5. For applicable pages and components, instantiate the supplementary worksheets at approved paths.
6. Keep host-specific configuration inactive until the relevant host, native mapping and authorization are confirmed.
7. Complete the project README documentation index, validate the baseline and implementation plan, and obtain explicit approval before application scaffolding, dependency installation or coding.

### Skill authoring scaffold

The [skill-template](templates/skill-template/SKILL.md) is an inactive scaffold for authoring new skills. Copy, rename, replace placeholders, validate and review it before adding a new canonical folder under `skills/`. Do **not** install this scaffold as an active skill.

---

## Recommended Project Workflow

<p align="center">
  <img src="assets/workflow-animated.svg" alt="Recommended approval-gated lifecycle: Discover, Baseline Docs, Gate 1 Owner Sign-Off, Route Skills, Implement, Verify, and Gate 2 Release Authorization with scoped feedback loops" width="100%" />
</p>

<details>
<summary><strong>View accessible Mermaid flowchart equivalent</strong></summary>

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

</details>

- **Discovery and planning:** Project Orchestrator leads lifecycle coordination for new or materially changed projects; Vibe Coding supplies engineering standards and baseline guidance. Product Management, AI Research and System Design contribute as needed.
- **Design:** Route to Brand Identity, UI/UX Design, Design System, Responsive Design and Client-First Development only when applicable. Confirm stack, naming and Style Guide decisions before implementing.
- **Implementation:** Choose the relevant frontend, backend, full-stack, API, database, SaaS, authentication, integration or creative-motion skills. Work against approved tasks and documents.
- **Verification:** Use appropriate Code Review, Debugging, Software Testing, Security Audit, Accessibility Audit, Performance Optimization and Technical SEO checks.
- **Delivery:** Use Technical Documentation, Project Management, Client Communication, Git & GitHub and Deployment & DevOps where applicable. Git writes, external actions and publishing remain subject to separate authorization.
- **Change control:** Material changes require a documented change request and reapproval of affected scope; do not silently expand an approved plan.

---

## Usage Examples

### New project — documentation first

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

### Webflow & Client-First frontend build

```text
Use webflow-development and client-first-development for this build.
Set up and verify the native Client-First Style Guide first, confirm
shared classes, heading styles, buttons, responsive sizing and slider
choices, and wait for approval before building pages.
```

### Design & responsive frontend

```text
Use ui-ux-design, design-system and frontend-development for this task.
Confirm the approved design, stack and CSS naming approach.
Preserve existing design, responsiveness, functionality and accessibility.
```

### Technical SEO, AEO & GEO audit

```text
Use technical-seo in read-only audit mode.
Inspect crawlability, indexing, metadata, canonicals, structured data,
rendering, internal linking and answer clarity across public pages.
Report root blockers, evidence gaps and prioritized fixes without
modifying files or guaranteeing rankings or AI citations.
```

### Read-only bug investigation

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

---

## Repository Layout

```text
agent-skills/
├── assets/                    # Animated SVG banners & diagrams used in README
├── skills/                    # 39 canonical skill packages (680 reference guides)
│   └── <skill-name>/
│       ├── SKILL.md           # Required skill instructions & YAML frontmatter
│       └── references/        # Supporting guides, templates, evals & sources
├── templates/
│   ├── project-template/      # 76 baseline + 6 supplementary worksheets (v1.1.0)
│   │   ├── README.md
│   │   ├── manifest.json
│   │   └── root/, planning/, design/, content-and-seo/, coding/,
│   │       testing-and-launch/, agent-system/, additional/, pages/, components/
│   └── skill-template/        # Inactive authoring scaffold
├── docs/                      # Installation, compatibility, usage & standards
├── llms.txt                   # Optional/experimental machine-readable index
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── ROADMAP.md
├── SECURITY.md
└── .gitignore
```

---

## FAQ

### What is an AI agent skill?
An AI agent skill is a self-contained folder containing a `SKILL.md` file (with YAML frontmatter `name`, `description`, and `metadata`) plus optional `references/` guides. Following the [Agent Skills specification](https://agentskills.io/specification), compatible AI coding tools read these instructions to execute repeatable, domain-specific workflows safely.

### How do you install Agent Skills in Google Antigravity, Claude Code, Cursor, or OpenAI Codex?
Clone or download the repository, then copy only the individual `<skill-name>/` folders you need (including `references/`) into `.agents/skills/` for Google Antigravity and OpenAI Codex, `.claude/skills/` for Claude Code, or `.cursor/skills/` for Cursor. See [Installation](docs/INSTALLATION.md) and [Compatibility](docs/COMPATIBILITY.md) for user-wide paths.

### Can I install just one skill instead of all 39?
Yes. Every skill under `skills/` is packaged independently. Selecting only the smallest skill set needed for your task avoids cluttering the agent's context window.

### How is Agent Skills different from a single system prompt?
A single system prompt must either stay vague or stuff every engineering discipline into every conversation. Agent Skills splits knowledge into **39 modular packages** with **680 focused reference guides**, explicit **approval gates**, **82 documentation templates**, and clear **evidence reporting** rules (`PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, `N/A`).

### Does installing a skill grant permissions or run scripts automatically?
No. Skills are Markdown instructions only. They do not grant filesystem, Git, network, or cloud permissions, install dependencies, run tests automatically, or bypass tool approval prompts.

### What do SEO, AEO, and GEO mean in this repository?
- **SEO (Search Engine Optimization):** Technical crawlability, indexing, semantic structure, metadata, Core Web Vitals, and clean URLs for traditional search engines such as Google.
- **AEO (Answer Engine Optimization):** Clear, direct, accurate answers, comparisons, and structured facts that help search features and answer engines extract correct explanations.
- **GEO (Generative Engine Optimization):** Consistent entity identity, verifiable facts, original documentation, and authoritative references so generative AI systems can accurately understand and cite the project.

This repository also includes an optional, experimental [`llms.txt`](llms.txt) index that mirrors public canonical content. Per our own [AI crawler readiness guidance](skills/technical-seo/references/ai-crawler-and-agent-readiness.md), `llms.txt` is **not** a verified Google ranking requirement, and no optimization guarantees rankings or citations.

### Who maintains Agent Skills?
Agent Skills is created and maintained by **[Harsh Makwana](https://github.com/harshmakwana17)** at [`harshmakwana17/agent-skills`](https://github.com/harshmakwana17/agent-skills).

### Is there a distribution license?
No distribution license has been selected yet. Repository access does not grant redistribution rights; a license may be added only after the maintainer approves it.

---

## Library Maintenance & Docs

- Keep one canonical folder per skill and preserve approved instructions.
- Use the [Agent Skills specification](https://agentskills.io/specification), valid metadata, independent semantic versions and portable relative references.
- Follow [repository agent instructions](AGENTS.md) and the [contribution guide](CONTRIBUTING.md) for approvals, scoped edits and Git workflow.
- Record meaningful changes in the [changelog](CHANGELOG.md). The [roadmap](ROADMAP.md) is a planning record, not the source of truth for installed capabilities.
- Check frontmatter, canonical names, links, template coverage, secret exposure and representative behavioral cases before calling a package ready.
- Report `PASS`, `FAIL`, `BLOCKED`, `NOT RUN` and applicable `N/A` distinctly.

| Guide | Purpose |
| --- | --- |
| [Installation](docs/INSTALLATION.md) | Set up and update complete skill packages. |
| [Compatibility](docs/COMPATIBILITY.md) | Host-specific paths, portability and limitations. |
| [Usage](docs/USAGE.md) | Invocation examples and expected completion reports. |
| [Skill standards](docs/SKILL-STANDARDS.md) | Authoring, metadata, versioning and validation. |
| [Project template guide](templates/project-template/README.md) | Instantiate the project-specific baseline. |
| [Contribution guidelines](CONTRIBUTING.md) | Review and approval workflow. |
| [Security policy](SECURITY.md) | Responsible security practices and safeguards. |
| [llms.txt](llms.txt) | Optional/experimental machine-readable index of public content. |

## Security & License

Never place credentials, client secrets, production data or unauthorized private information in skill packages or templates. Follow the [security policy](SECURITY.md); use least privilege, preserve user work and request explicit approval for sensitive actions.

No distribution license has been selected. Repository access does not grant redistribution rights. A license may be added only after the maintainer approves it.

<p align="center">
  <img src="assets/footer-wave.svg" alt="Agent Skills footer — Maintained by Harsh Makwana — github.com/harshmakwana17/agent-skills" width="100%" />
</p>
