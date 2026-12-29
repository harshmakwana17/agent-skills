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
  <a href="#interactive-studio-preview">Interactive Studio</a> ·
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

## Interactive Studio Preview

Want a left-sidebar IDE explorer with smooth animated dropdowns, `⌘K` live search across all **39 skills** and **680 reference guides**, 1-click prompt copying, and multi-tab Markdown inspection? Click the preview below to launch **Agent Skills Studio**, or use the collapsible tree directly inside GitHub:

<p align="center">
  <a href="https://harshmakwana17.github.io/agent-skills/"><img src="assets/studio-showcase.svg" alt="Agent Skills Studio — Interactive Left-Sidebar Explorer preview showing 5 domains, 39 skills, nested SKILL/EVAL/SRCS/TMPL files, and live Markdown workspace. Click to open." width="100%" /></a>
</p>

<p align="center">
  <a href="https://harshmakwana17.github.io/agent-skills/"><strong>[ LAUNCH FULL INTERACTIVE STUDIO (LEFT SIDEBAR + SMOOTH DROPDOWNS) ↗ ]</strong></a>
</p>

<details>
<summary><strong>[ EXPLORER TREE ] Quick-jump to any of the 39 skills directly on GitHub</strong></summary>

- **01 · AI &amp; Project Orchestration (7):** [Project Orchestrator](skills/project-orchestrator/SKILL.md) (`1.1.0`) · [Vibe Coding](skills/vibe-coding/SKILL.md) · [Skill Creator](skills/skill-creator/SKILL.md) · [Prompt Engineering](skills/prompt-engineering/SKILL.md) · [Context Engineering](skills/context-engineering/SKILL.md) · [Agent Engineering](skills/agent-engineering/SKILL.md) · [AI Research](skills/ai-research/SKILL.md)
- **02 · Product, Architecture &amp; Engineering (10):** [Product Management](skills/product-management/SKILL.md) · [System Design](skills/system-design/SKILL.md) · [SaaS Development](skills/saas-development/SKILL.md) · [Full Stack](skills/full-stack-development/SKILL.md) · [Frontend](skills/frontend-development/SKILL.md) · [Backend](skills/backend-development/SKILL.md) · [API](skills/api-development/SKILL.md) · [Database](skills/database-engineering/SKILL.md) · [Auth](skills/authentication-authorization/SKILL.md) · [Integrations](skills/third-party-integration/SKILL.md)
- **03 · Design, Frontend Systems &amp; Creative (8):** [UI/UX](skills/ui-ux-design/SKILL.md) · [Brand Identity](skills/brand-identity/SKILL.md) · [Design System](skills/design-system/SKILL.md) · [Responsive](skills/responsive-design/SKILL.md) · [Client-First](skills/client-first-development/SKILL.md) · [Webflow](skills/webflow-development/SKILL.md) (`1.2.0`) · [GSAP Motion](skills/gsap-motion-animation/SKILL.md) · [Three.js 3D](skills/threejs-3d-development/SKILL.md)
- **04 · Quality, Security &amp; Release (9):** [Code Review](skills/code-review/SKILL.md) · [Debugging](skills/debugging/SKILL.md) · [Refactoring](skills/refactoring/SKILL.md) · [Testing](skills/software-testing/SKILL.md) · [Security Audit](skills/security-audit/SKILL.md) · [Accessibility](skills/accessibility-audit/SKILL.md) · [Performance](skills/performance-optimization/SKILL.md) · [Git &amp; GitHub](skills/git-github/SKILL.md) · [Deployment &amp; DevOps](skills/deployment-devops/SKILL.md)
- **05 · Search, Content &amp; Delivery (5):** [Technical SEO, AEO &amp; GEO](skills/technical-seo/SKILL.md) · [Content &amp; Copywriting](skills/content-copywriting/SKILL.md) · [Technical Docs](skills/technical-documentation/SKILL.md) · [Project Management](skills/project-management/SKILL.md) · [Client Communication](skills/client-communication/SKILL.md)

</details>

---

## What It Does

**Agent Skills** is a canonical library of reusable, domain-specific AI coding workflows written in portable Markdown (`SKILL.md` with YAML frontmatter). Instead of repeating fragile, ad-hoc prompts on every project, developers and agencies copy only the skill folders they need into **Google Antigravity**, **Claude Code**, **Cursor**, or **OpenAI Codex** so AI agents follow structured engineering rules, ask missing decisions up front, stop at explicit human approval gates, and report verified evidence.

Every skill package in this library is independently versioned and designed to work alongside a shared **76-entry documentation baseline** (plus 6 supplementary worksheets), keeping design systems, architecture decisions, security checks, and SEO/AEO/GEO practices aligned from discovery through release readiness.

> **Scope note:** This repository is the canonical source library. Skills define professional workflows, guardrails, and expected deliverables — they do **not** grant permissions, install packages, execute tests automatically, or guarantee agent behavior. Templates are starting points, not approved project documentation.

### Why use Agent Skills instead of ad-hoc prompts?

<p align="center">
  <img src="assets/comparison-matrix.svg" alt="Side-by-side comparison showing Agent Skills Library vs Ad-Hoc Chat Prompts and Single Global Rules File across domain depth, approval safety, portability, documentation baseline, verification honesty, and semantic versioning" width="100%" />
</p>

<details>
<summary><strong>View accessible text comparison summary</strong></summary>

- **Domain depth:** Ad-hoc prompts are forgotten between chats; single global rules bloat context; **Agent Skills** loads only the modular skill needed (**39 skills, 680 reference guides**).
- **Approval safety:** Ad-hoc prompts jump straight into coding; **Agent Skills** enforces explicit **owner sign-off gates** before coding, Git writes, or releases.
- **Portability:** Works across **Google Antigravity, Claude Code, Cursor, and OpenAI Codex** using the open `SKILL.md` format.
- **Documentation baseline:** Includes **82 project worksheets** (76 baseline + 6 supplementary) mapped via [`manifest.json`](templates/project-template/manifest.json).
- **Verification honesty:** Requires distinct `PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, and `N/A` reporting.
- **Versioning:** Independent semantic versioning per skill tracked in [`CHANGELOG.md`](CHANGELOG.md).

</details>

---

## How It Works

<p align="center">
  <img src="assets/how-it-works.svg" alt="How Agent Skills works in 4 steps: 1) Select and install only the skill folders you need, 2) The AI agent loads SKILL.md metadata and relevant reference guides, 3) Approval gates pause for missing decisions and explicit owner sign-off, 4) Scoped delivery executes and reports verified PASS, FAIL, BLOCKED, or NOT RUN evidence" width="100%" />
</p>

<p align="center">
  <img src="assets/inventory-grid.svg" alt="Verified repository inventory: 39 active skill packages, 680 reference guides, 76 core baseline project docs, 6 supplementary worksheets, and 1 inactive skill authoring scaffold" width="100%" />
</p>

<details>
<summary><strong>Read step-by-step execution details</strong></summary>

1. **Select & install only what you need:** Copy complete `<skill-name>/` folders (with `references/`) into your project's skill directory. Never dump the entire library into active discovery.
2. **Agent loads structured rules:** Reads YAML frontmatter (`name`, `description`, `metadata`), scope guardrails, and only the relevant Markdown guides inside `references/`.
3. **Human approval gates pause edits:** Inspects existing docs, asks only missing decisions, drafts the baseline plan, and **stops for explicit owner sign-off** before writing code or running Git writes.
4. **Evidence-based delivery:** Verifies work against acceptance criteria and reports honest status (`PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, `N/A`) with zero fabricated checks.

</details>

---

## Quick Start

<p align="center">
  <img src="assets/quickstart-panel.svg" alt="Quick start compatibility panel showing project-level and user-wide skill directories for Google Antigravity, Claude Code, Cursor, and OpenAI Codex alongside an example target-project folder layout" width="100%" />
</p>

**1. Clone the repository** (or select **Code → Download ZIP** on GitHub):

```bash
git clone https://github.com/harshmakwana17/agent-skills.git
```

**2. Copy only the skill folders you need**, then verify activation read-only:

```text
Read the installed skill, summarize its workflow and approval gates without editing files, and report missing tools.
```

> Confirm paths against your installed tool version before relying on them — see [Installation](docs/INSTALLATION.md), [Compatibility](docs/COMPATIBILITY.md), and [Usage](docs/USAGE.md). On Windows, the Antigravity user-wide guide uses `%USERPROFILE%\.gemini\config\skills`. Keep `templates/` separate from active skill discovery directories.

<p align="center">
  Official docs:
  <a href="https://antigravity.google/docs/skills">Antigravity</a> ·
  <a href="https://code.claude.com/docs/en/skills">Claude Code</a> ·
  <a href="https://cursor.com/docs/skills">Cursor</a> ·
  <a href="https://developers.openai.com/codex/skills">OpenAI Codex</a> ·
  <a href="https://agentskills.io/specification">Agent Skills Spec</a>
</p>

---

## Skill Catalog

<p align="center">
  <img src="assets/categories-overview.svg" alt="39 Agent Skills organized across 5 engineering domains: AI & Orchestration (7 skills), Product & Engineering (10 skills), Design & Creative (8 skills), Quality, Security & Release Engineering (9 skills), and Search, Content & Agency Delivery (5 skills)" width="100%" />
</p>

Click any skill card below to open its canonical `SKILL.md` entry point. Open each domain's drawer for direct links to its `Templates`, `Evaluation`, and `Sources` files.

### Domain 01 — AI & Project Orchestration

<p align="center">
  <img src="assets/domain-ai.svg" alt="Domain 01: AI & Project Orchestration — 7 skills and 40 reference guides" width="100%" />
</p>

<p align="center">
  <a href="skills/project-orchestrator/SKILL.md"><img src="assets/cards/project-orchestrator.svg" alt="Project Orchestrator v1.1.0 — 8 refs: Discovery, documentation baseline, approval gates and specialist routing." width="420" /></a>
  <a href="skills/vibe-coding/SKILL.md"><img src="assets/cards/vibe-coding.svg" alt="Vibe Coding v1.0.0 — core: Documentation-first software development, Git safety and verified delivery." width="420" /></a>
  <a href="skills/skill-creator/SKILL.md"><img src="assets/cards/skill-creator.svg" alt="Skill Creator v1.0.0 — 6 refs: Create, maintain, package and evaluate reusable agent skills." width="420" /></a>
  <a href="skills/prompt-engineering/SKILL.md"><img src="assets/cards/prompt-engineering.svg" alt="Prompt Engineering v1.0.0 — 5 refs: Design, optimize and evaluate reliable reusable prompts." width="420" /></a>
  <a href="skills/context-engineering/SKILL.md"><img src="assets/cards/context-engineering.svg" alt="Context Engineering v1.0.0 — 7 refs: Manage project memory, retrieval, context and handoffs." width="420" /></a>
  <a href="skills/agent-engineering/SKILL.md"><img src="assets/cards/agent-engineering.svg" alt="Agent Engineering v1.0.0 — 8 refs: Design bounded agents, tool contracts and multi-agent workflows." width="420" /></a>
  <a href="skills/ai-research/SKILL.md"><img src="assets/cards/ai-research.svg" alt="AI Research v1.0.0 — 6 refs: Evidence-led research, comparisons and source verification." width="420" /></a>
</p>

<details>
<summary><strong>Browse Domain 01 reference links (Templates · Evaluation · Sources)</strong></summary>

- [Project Orchestrator](skills/project-orchestrator/SKILL.md) (`1.1.0`) — [Templates](skills/project-orchestrator/references/templates.md) · [Evaluation](skills/project-orchestrator/references/evaluation.md) · [Sources](skills/project-orchestrator/references/sources.md)
- [Vibe Coding](skills/vibe-coding/SKILL.md) (`1.0.0`) — Standalone core skill
- [Skill Creator](skills/skill-creator/SKILL.md) (`1.0.0`) — [Templates](skills/skill-creator/references/templates.md) · [Evaluation](skills/skill-creator/references/evaluation.md) · [Sources](skills/skill-creator/references/sources.md)
- [Prompt Engineering](skills/prompt-engineering/SKILL.md) (`1.0.0`) — [Templates](skills/prompt-engineering/references/templates.md) · [Evaluation](skills/prompt-engineering/references/evaluation-and-security.md) · [Sources](skills/prompt-engineering/references/sources.md)
- [Context Engineering](skills/context-engineering/SKILL.md) (`1.0.0`) — [Templates](skills/context-engineering/references/templates.md) · [Evaluation](skills/context-engineering/references/evaluation-and-security.md) · [Sources](skills/context-engineering/references/sources.md)
- [Agent Engineering](skills/agent-engineering/SKILL.md) (`1.0.0`) — [Templates](skills/agent-engineering/references/templates.md) · [Evaluation](skills/agent-engineering/references/evaluation-and-operations.md) · [Sources](skills/agent-engineering/references/sources.md)
- [AI Research](skills/ai-research/SKILL.md) (`1.0.0`) — [Templates](skills/ai-research/references/templates.md) · [Evaluation](skills/ai-research/references/evaluation.md) · [Sources](skills/ai-research/references/sources.md)

</details>

### Domain 02 — Product, Architecture & Engineering

<p align="center">
  <img src="assets/domain-engineering.svg" alt="Domain 02: Product, Architecture & Engineering — 10 skills and 194 reference guides" width="100%" />
</p>

<p align="center">
  <a href="skills/product-management/SKILL.md"><img src="assets/cards/product-management.svg" alt="Product Management v1.0.0 — 31 refs: Product discovery, PRDs, MVPs, roadmaps and success metrics." width="420" /></a>
  <a href="skills/system-design/SKILL.md"><img src="assets/cards/system-design.svg" alt="System Design v1.0.0 — 8 refs: Architecture, capacity, reliability and system trade-offs." width="420" /></a>
  <a href="skills/saas-development/SKILL.md"><img src="assets/cards/saas-development.svg" alt="SaaS Development v1.0.0 — 59 refs: Tenancy, billing, entitlements, AI features and release readiness." width="420" /></a>
  <a href="skills/full-stack-development/SKILL.md"><img src="assets/cards/full-stack-development.svg" alt="Full Stack Development v1.0.0 — 13 refs: End-to-end implementation across frontend, backend, APIs and data." width="420" /></a>
  <a href="skills/frontend-development/SKILL.md"><img src="assets/cards/frontend-development.svg" alt="Frontend Development v1.0.0 — 11 refs: Original responsive interfaces, components, state and API integration." width="420" /></a>
  <a href="skills/backend-development/SKILL.md"><img src="assets/cards/backend-development.svg" alt="Backend Development v1.0.0 — 13 refs: Server-side business logic, services, jobs and persistence." width="420" /></a>
  <a href="skills/api-development/SKILL.md"><img src="assets/cards/api-development.svg" alt="API Development v1.0.0 — 13 refs: API contracts, validation, authorization, webhooks and tests." width="420" /></a>
  <a href="skills/database-engineering/SKILL.md"><img src="assets/cards/database-engineering.svg" alt="Database Engineering v1.0.0 — 13 refs: Schemas, indexes, migrations, data isolation and recovery." width="420" /></a>
  <a href="skills/authentication-authorization/SKILL.md"><img src="assets/cards/authentication-authorization.svg" alt="Authentication & Authorization v1.0.0 — 16 refs: Identity, sessions, permissions, MFA and tenant isolation." width="420" /></a>
  <a href="skills/third-party-integration/SKILL.md"><img src="assets/cards/third-party-integration.svg" alt="Third-Party Integration v1.0.0 — 17 refs: Payment, email, AI, analytics and external provider integrations." width="420" /></a>
</p>

<details>
<summary><strong>Browse Domain 02 reference links (Templates · Evaluation · Sources)</strong></summary>

- [Product Management](skills/product-management/SKILL.md) (`1.0.0`) — [Templates](skills/product-management/references/templates.md) · [Evaluation](skills/product-management/references/evaluation.md) · [Sources](skills/product-management/references/sources.md)
- [System Design](skills/system-design/SKILL.md) (`1.0.0`) — [Templates](skills/system-design/references/templates.md) · [Evaluation](skills/system-design/references/evaluation.md) · [Sources](skills/system-design/references/sources.md)
- [SaaS Development](skills/saas-development/SKILL.md) (`1.0.0`) — [Templates](skills/saas-development/references/templates.md) · [Evaluation](skills/saas-development/references/evaluation.md) · [Sources](skills/saas-development/references/sources.md)
- [Full Stack Development](skills/full-stack-development/SKILL.md) (`1.0.0`) — [Templates](skills/full-stack-development/references/templates.md) · [Evaluation](skills/full-stack-development/references/evaluation.md) · [Sources](skills/full-stack-development/references/sources.md)
- [Frontend Development](skills/frontend-development/SKILL.md) (`1.0.0`) — [Templates](skills/frontend-development/references/templates.md) · [Evaluation](skills/frontend-development/references/evaluation.md) · [Sources](skills/frontend-development/references/sources.md)
- [Backend Development](skills/backend-development/SKILL.md) (`1.0.0`) — [Templates](skills/backend-development/references/templates.md) · [Evaluation](skills/backend-development/references/evaluation.md) · [Sources](skills/backend-development/references/sources.md)
- [API Development](skills/api-development/SKILL.md) (`1.0.0`) — [Templates](skills/api-development/references/templates.md) · [Evaluation](skills/api-development/references/evaluation.md) · [Sources](skills/api-development/references/sources.md)
- [Database Engineering](skills/database-engineering/SKILL.md) (`1.0.0`) — [Templates](skills/database-engineering/references/templates.md) · [Evaluation](skills/database-engineering/references/evaluation.md) · [Sources](skills/database-engineering/references/sources.md)
- [Authentication & Authorization](skills/authentication-authorization/SKILL.md) (`1.0.0`) — [Templates](skills/authentication-authorization/references/templates.md) · [Evaluation](skills/authentication-authorization/references/evaluation.md) · [Sources](skills/authentication-authorization/references/sources.md)
- [Third-Party Integration](skills/third-party-integration/SKILL.md) (`1.0.0`) — [Templates](skills/third-party-integration/references/templates.md) · [Evaluation](skills/third-party-integration/references/evaluation.md) · [Sources](skills/third-party-integration/references/sources.md)

</details>

### Domain 03 — Design, Frontend Systems & Creative Development

<p align="center">
  <img src="assets/domain-design.svg" alt="Domain 03: Design, Frontend Systems & Creative Dev — 8 skills and 77 reference guides" width="100%" />
</p>

<p align="center">
  <a href="skills/ui-ux-design/SKILL.md"><img src="assets/cards/ui-ux-design.svg" alt="UI/UX Design v1.0.0 — 8 refs: User journeys, wireframes, interface design and usability." width="420" /></a>
  <a href="skills/brand-identity/SKILL.md"><img src="assets/cards/brand-identity.svg" alt="Brand Identity v1.0.0 — 8 refs: Positioning, logos, visual identity and brand guidelines." width="420" /></a>
  <a href="skills/design-system/SKILL.md"><img src="assets/cards/design-system.svg" alt="Design System v1.0.0 — 9 refs: Tokens, themes, reusable components and design-to-code parity." width="420" /></a>
  <a href="skills/responsive-design/SKILL.md"><img src="assets/cards/responsive-design.svg" alt="Responsive Design v1.0.0 — 9 refs: Fluid layouts, adaptive behavior, device and input testing." width="420" /></a>
  <a href="skills/client-first-development/SKILL.md"><img src="assets/cards/client-first-development.svg" alt="Client-First Development v1.0.0 — 11 refs: Approved naming methodology, Style Guide-first and reusable CSS." width="420" /></a>
  <a href="skills/webflow-development/SKILL.md"><img src="assets/cards/webflow-development.svg" alt="Webflow Development v1.2.0 — 11 refs: Style Guide setup, HTML/CSS/JS conversion, slots, Swiper & Splide." width="420" /></a>
  <a href="skills/gsap-motion-animation/SKILL.md"><img src="assets/cards/gsap-motion-animation.svg" alt="GSAP & Motion Animation v1.0.0 — 10 refs: Motion choreography, GSAP, SplitText, ScrollTrigger and a11y." width="420" /></a>
  <a href="skills/threejs-3d-development/SKILL.md"><img src="assets/cards/threejs-3d-development.svg" alt="Three.js & 3D Development v1.0.0 — 11 refs: Interactive 3D scenes, geometry, shaders and optimized rendering." width="420" /></a>
</p>

<details>
<summary><strong>Browse Domain 03 reference links (Templates · Evaluation · Sources)</strong></summary>

- [UI/UX Design](skills/ui-ux-design/SKILL.md) (`1.0.0`) — [Templates](skills/ui-ux-design/references/templates.md) · [Evaluation](skills/ui-ux-design/references/evaluation.md) · [Sources](skills/ui-ux-design/references/sources.md)
- [Brand Identity](skills/brand-identity/SKILL.md) (`1.0.0`) — [Templates](skills/brand-identity/references/templates.md) · [Evaluation](skills/brand-identity/references/evaluation.md) · [Sources](skills/brand-identity/references/sources.md)
- [Design System](skills/design-system/SKILL.md) (`1.0.0`) — [Templates](skills/design-system/references/templates.md) · [Evaluation](skills/design-system/references/evaluation.md) · [Sources](skills/design-system/references/sources.md)
- [Responsive Design](skills/responsive-design/SKILL.md) (`1.0.0`) — [Templates](skills/responsive-design/references/templates.md) · [Evaluation](skills/responsive-design/references/evaluation.md) · [Sources](skills/responsive-design/references/sources.md)
- [Client-First Development](skills/client-first-development/SKILL.md) (`1.0.0`) — [Templates](skills/client-first-development/references/templates.md) · [Evaluation](skills/client-first-development/references/evaluation.md) · [Sources](skills/client-first-development/references/sources.md)
- [Webflow Development](skills/webflow-development/SKILL.md) (`1.2.0`) — [Templates](skills/webflow-development/references/templates.md) · [Evaluation](skills/webflow-development/references/evaluation.md) · [Sources](skills/webflow-development/references/sources.md)
- [GSAP & Motion Animation](skills/gsap-motion-animation/SKILL.md) (`1.0.0`) — [Templates](skills/gsap-motion-animation/references/templates.md) · [Evaluation](skills/gsap-motion-animation/references/evaluation.md) · [Sources](skills/gsap-motion-animation/references/sources.md)
- [Three.js & 3D Development](skills/threejs-3d-development/SKILL.md) (`1.0.0`) — [Templates](skills/threejs-3d-development/references/templates.md) · [Evaluation](skills/threejs-3d-development/references/evaluation.md) · [Sources](skills/threejs-3d-development/references/sources.md)

</details>

### Domain 04 — Quality, Security & Release Engineering

<p align="center">
  <img src="assets/domain-quality.svg" alt="Domain 04: Quality, Security & Release Engineering — 9 skills and 195 reference guides" width="100%" />
</p>

<p align="center">
  <a href="skills/code-review/SKILL.md"><img src="assets/cards/code-review.svg" alt="Code Review v1.0.0 — 18 refs: Evidence-based review of code, diffs, architecture and risk." width="420" /></a>
  <a href="skills/debugging/SKILL.md"><img src="assets/cards/debugging.svg" alt="Debugging v1.0.0 — 18 refs: Reproduce defects, isolate root causes and verify scoped fixes." width="420" /></a>
  <a href="skills/refactoring/SKILL.md"><img src="assets/cards/refactoring.svg" alt="Refactoring v1.0.0 — 19 refs: Improve code structure while preserving observable behavior." width="420" /></a>
  <a href="skills/software-testing/SKILL.md"><img src="assets/cards/software-testing.svg" alt="Software Testing v1.0.0 — 22 refs: Unit, integration, E2E, regression and acceptance testing." width="420" /></a>
  <a href="skills/security-audit/SKILL.md"><img src="assets/cards/security-audit.svg" alt="Security Audit v1.0.0 — 25 refs: Authorized defensive audits, threat models and verification." width="420" /></a>
  <a href="skills/accessibility-audit/SKILL.md"><img src="assets/cards/accessibility-audit.svg" alt="Accessibility Audit v1.0.0 — 25 refs: WCAG-oriented audits, keyboard, screen readers and inclusive UI." width="420" /></a>
  <a href="skills/performance-optimization/SKILL.md"><img src="assets/cards/performance-optimization.svg" alt="Performance Optimization v1.0.0 — 24 refs: Core Web Vitals, profiling, bundle, API and database speed." width="420" /></a>
  <a href="skills/git-github/SKILL.md"><img src="assets/cards/git-github.svg" alt="Git & GitHub v1.0.0 — 13 refs: Version control, reviews, recovery, branches and safe releases." width="420" /></a>
  <a href="skills/deployment-devops/SKILL.md"><img src="assets/cards/deployment-devops.svg" alt="Deployment & DevOps v1.0.0 — 31 refs: CI/CD, staging, infrastructure, observability and rollbacks." width="420" /></a>
</p>

<details>
<summary><strong>Browse Domain 04 reference links (Templates · Evaluation · Sources)</strong></summary>

- [Code Review](skills/code-review/SKILL.md) (`1.0.0`) — [Templates](skills/code-review/references/templates.md) · [Evaluation](skills/code-review/references/evaluation.md) · [Sources](skills/code-review/references/sources.md)
- [Debugging](skills/debugging/SKILL.md) (`1.0.0`) — [Templates](skills/debugging/references/templates.md) · [Evaluation](skills/debugging/references/evaluation.md) · [Sources](skills/debugging/references/sources.md)
- [Refactoring](skills/refactoring/SKILL.md) (`1.0.0`) — [Templates](skills/refactoring/references/templates.md) · [Evaluation](skills/refactoring/references/evaluation.md) · [Sources](skills/refactoring/references/sources.md)
- [Software Testing](skills/software-testing/SKILL.md) (`1.0.0`) — [Templates](skills/software-testing/references/templates.md) · [Evaluation](skills/software-testing/references/evaluation.md) · [Sources](skills/software-testing/references/sources.md)
- [Security Audit](skills/security-audit/SKILL.md) (`1.0.0`) — [Templates](skills/security-audit/references/templates.md) · [Evaluation](skills/security-audit/references/evaluation.md) · [Sources](skills/security-audit/references/sources.md)
- [Accessibility Audit](skills/accessibility-audit/SKILL.md) (`1.0.0`) — [Templates](skills/accessibility-audit/references/templates.md) · [Evaluation](skills/accessibility-audit/references/evaluation.md) · [Sources](skills/accessibility-audit/references/sources.md)
- [Performance Optimization](skills/performance-optimization/SKILL.md) (`1.0.0`) — [Templates](skills/performance-optimization/references/templates.md) · [Evaluation](skills/performance-optimization/references/evaluation.md) · [Sources](skills/performance-optimization/references/sources.md)
- [Git & GitHub](skills/git-github/SKILL.md) (`1.0.0`) — [Templates](skills/git-github/references/templates.md) · [Evaluation](skills/git-github/references/evaluation.md) · [Sources](skills/git-github/references/sources.md)
- [Deployment & DevOps](skills/deployment-devops/SKILL.md) (`1.0.0`) — [Templates](skills/deployment-devops/references/templates.md) · [Evaluation](skills/deployment-devops/references/evaluation.md) · [Sources](skills/deployment-devops/references/sources.md)

</details>

### Domain 05 — Search, Content & Agency Delivery

<p align="center">
  <img src="assets/domain-seo.svg" alt="Domain 05: Search, Content & Agency Delivery — 5 skills and 174 reference guides" width="100%" />
</p>

<p align="center">
  <a href="skills/technical-seo/SKILL.md"><img src="assets/cards/technical-seo.svg" alt="Technical SEO, AEO & GEO v1.0.0 — 37 refs: Rendering, crawlability, indexing, structured data and AI visibility." width="420" /></a>
  <a href="skills/content-copywriting/SKILL.md"><img src="assets/cards/content-copywriting.svg" alt="Content & Copywriting v1.0.0 — 36 refs: Brand-aligned content, messaging, editorial strategy and UX copy." width="420" /></a>
  <a href="skills/technical-documentation/SKILL.md"><img src="assets/cards/technical-documentation.svg" alt="Technical Documentation v1.0.0 — 35 refs: Accurate READMEs, ADRs, API documentation, runbooks and handover." width="420" /></a>
  <a href="skills/project-management/SKILL.md"><img src="assets/cards/project-management.svg" alt="Project Management v1.0.0 — 32 refs: Delivery planning, estimates, risks, scope and change control." width="420" /></a>
  <a href="skills/client-communication/SKILL.md"><img src="assets/cards/client-communication.svg" alt="Client Communication v1.0.0 — 34 refs: Proposals, discovery, updates, revisions and professional handoffs." width="420" /></a>
</p>

<details>
<summary><strong>Browse Domain 05 reference links (Templates · Evaluation · Sources)</strong></summary>

- [Technical SEO, AEO & GEO](skills/technical-seo/SKILL.md) (`1.0.0`) — [Templates](skills/technical-seo/references/templates.md) · [Evaluation](skills/technical-seo/references/evaluation.md) · [Sources](skills/technical-seo/references/sources.md)
- [Content & Copywriting](skills/content-copywriting/SKILL.md) (`1.0.0`) — [Templates](skills/content-copywriting/references/templates.md) · [Evaluation](skills/content-copywriting/references/evaluation.md) · [Sources](skills/content-copywriting/references/sources.md)
- [Technical Documentation](skills/technical-documentation/SKILL.md) (`1.0.0`) — [Templates](skills/technical-documentation/references/templates.md) · [Evaluation](skills/technical-documentation/references/evaluation.md) · [Sources](skills/technical-documentation/references/sources.md)
- [Project Management](skills/project-management/SKILL.md) (`1.0.0`) — [Templates](skills/project-management/references/templates.md) · [Evaluation](skills/project-management/references/evaluation.md) · [Sources](skills/project-management/references/sources.md)
- [Client Communication](skills/client-communication/SKILL.md) (`1.0.0`) — [Templates](skills/client-communication/references/templates.md) · [Evaluation](skills/client-communication/references/evaluation.md) · [Sources](skills/client-communication/references/sources.md)

</details>

---

## Project Documentation Templates

<p align="center">
  <img src="assets/templates-showcase.svg" alt="Project Template Library v1.1.0: 82 ready-to-populate worksheets mapped via manifest.json across Root Records (8), Planning & Scope (12), Design & UX (11), Content & SEO (11), Engineering (11), Testing & Launch (10), Agent System (13), and Supplementary worksheets (+6)" width="100%" />
</p>

Explore the full [project-template library](templates/project-template/README.md) (v1.1.0) and its [manifest](templates/project-template/manifest.json). Expand any group below to browse exact worksheet links:

<details>
<summary><strong>[ 08 ] Root project records</strong></summary>

- [CLAUDE.md](templates/project-template/root/CLAUDE.md) · [AGENTS.md](templates/project-template/root/AGENTS.md) · [README.md](templates/project-template/root/README.md) · [TASKS.md](templates/project-template/root/TASKS.md)
- [PROGRESS.md](templates/project-template/root/PROGRESS.md) · [CHANGELOG.md](templates/project-template/root/CHANGELOG.md) · [TODO.md](templates/project-template/root/TODO.md) · [CONTRIBUTING.md](templates/project-template/root/CONTRIBUTING.md)

</details>

<details>
<summary><strong>[ 12 ] Planning &amp; requirements</strong></summary>

- [PRD.md](templates/project-template/planning/PRD.md) · [ARCHITECTURE.md](templates/project-template/planning/ARCHITECTURE.md) · [SITEMAP.md](templates/project-template/planning/SITEMAP.md) · [USER-FLOW.md](templates/project-template/planning/USER-FLOW.md)
- [USER-PERSONAS.md](templates/project-template/planning/USER-PERSONAS.md) · [SCOPE.md](templates/project-template/planning/SCOPE.md) · [ROADMAP.md](templates/project-template/planning/ROADMAP.md) · [DECISIONS.md](templates/project-template/planning/DECISIONS.md)
- [REQUIREMENTS.md](templates/project-template/planning/REQUIREMENTS.md) · [GLOSSARY.md](templates/project-template/planning/GLOSSARY.md) · [COMPETITORS.md](templates/project-template/planning/COMPETITORS.md) · [CLIENT-BRIEF.md](templates/project-template/planning/CLIENT-BRIEF.md)

</details>

<details>
<summary><strong>[ 11 ] Design &amp; experience</strong></summary>

- [DESIGN.md](templates/project-template/design/DESIGN.md) · [STYLE-GUIDE.md](templates/project-template/design/STYLE-GUIDE.md) · [BRAND-KIT.md](templates/project-template/design/BRAND-KIT.md) · [COLORS.md](templates/project-template/design/COLORS.md)
- [TYPOGRAPHY.md](templates/project-template/design/TYPOGRAPHY.md) · [SPACING.md](templates/project-template/design/SPACING.md) · [COMPONENTS.md](templates/project-template/design/COMPONENTS.md) · [ANIMATIONS.md](templates/project-template/design/ANIMATIONS.md)
- [RESPONSIVE.md](templates/project-template/design/RESPONSIVE.md) · [ICONS.md](templates/project-template/design/ICONS.md) · [ACCESSIBILITY.md](templates/project-template/design/ACCESSIBILITY.md)

</details>

<details>
<summary><strong>[ 11 ] Content &amp; SEO</strong></summary>

- [CONTENT.md](templates/project-template/content-and-seo/CONTENT.md) · [COPY-GUIDELINES.md](templates/project-template/content-and-seo/COPY-GUIDELINES.md) · [TONE-OF-VOICE.md](templates/project-template/content-and-seo/TONE-OF-VOICE.md) · [SEO.md](templates/project-template/content-and-seo/SEO.md)
- [KEYWORDS.md](templates/project-template/content-and-seo/KEYWORDS.md) · [SCHEMA.md](templates/project-template/content-and-seo/SCHEMA.md) · [META-TAGS.md](templates/project-template/content-and-seo/META-TAGS.md) · [REDIRECTS.md](templates/project-template/content-and-seo/REDIRECTS.md)
- [INTERNAL-LINKING.md](templates/project-template/content-and-seo/INTERNAL-LINKING.md) · [ASSETS.md](templates/project-template/content-and-seo/ASSETS.md) · [IMAGE-GUIDELINES.md](templates/project-template/content-and-seo/IMAGE-GUIDELINES.md)

</details>

<details>
<summary><strong>[ 11 ] Engineering &amp; integrations</strong></summary>

- [CONVENTIONS.md](templates/project-template/coding/CONVENTIONS.md) · [NAMING.md](templates/project-template/coding/NAMING.md) · [CSS-RULES.md](templates/project-template/coding/CSS-RULES.md) · [JS-RULES.md](templates/project-template/coding/JS-RULES.md)
- [GIT-WORKFLOW.md](templates/project-template/coding/GIT-WORKFLOW.md) · [INTEGRATIONS.md](templates/project-template/coding/INTEGRATIONS.md) · [API.md](templates/project-template/coding/API.md) · [CMS-STRUCTURE.md](templates/project-template/coding/CMS-STRUCTURE.md)
- [DATABASE.md](templates/project-template/coding/DATABASE.md) · [ENV.md](templates/project-template/coding/ENV.md) · [DEPENDENCIES.md](templates/project-template/coding/DEPENDENCIES.md)

</details>

<details>
<summary><strong>[ 10 ] Testing, release &amp; operations</strong></summary>

- [TESTING.md](templates/project-template/testing-and-launch/TESTING.md) · [QA-CHECKLIST.md](templates/project-template/testing-and-launch/QA-CHECKLIST.md) · [PERFORMANCE.md](templates/project-template/testing-and-launch/PERFORMANCE.md) · [LAUNCH-CHECKLIST.md](templates/project-template/testing-and-launch/LAUNCH-CHECKLIST.md)
- [DEPLOY.md](templates/project-template/testing-and-launch/DEPLOY.md) · [KNOWN-ISSUES.md](templates/project-template/testing-and-launch/KNOWN-ISSUES.md) · [BUGS.md](templates/project-template/testing-and-launch/BUGS.md) · [SECURITY.md](templates/project-template/testing-and-launch/SECURITY.md)
- [MAINTENANCE.md](templates/project-template/testing-and-launch/MAINTENANCE.md) · [HANDOVER.md](templates/project-template/testing-and-launch/HANDOVER.md)

</details>

<details>
<summary><strong>[ 13 ] Agent configuration &amp; context</strong></summary>

- [.claude/commands/seo-check.md](templates/project-template/agent-system/commands/seo-check.md) · [review.md](templates/project-template/agent-system/commands/review.md) · [client-first-audit.md](templates/project-template/agent-system/commands/client-first-audit.md) · [deploy.md](templates/project-template/agent-system/commands/deploy.md) · [new-page.md](templates/project-template/agent-system/commands/new-page.md)
- [.claude/agents/designer.md](templates/project-template/agent-system/agents/designer.md) · [seo-specialist.md](templates/project-template/agent-system/agents/seo-specialist.md) · [qa-tester.md](templates/project-template/agent-system/agents/qa-tester.md) · [copywriter.md](templates/project-template/agent-system/agents/copywriter.md)
- [.claude/skills/&lt;name&gt;/SKILL.md](templates/project-template/agent-system/skills/project-workflow/SKILL.md) · [.cursor/rules/*.md](templates/project-template/agent-system/rules/project-workflow.md) · [PROMPTS.md](templates/project-template/agent-system/PROMPTS.md) · [MEMORY.md](templates/project-template/agent-system/MEMORY.md)

</details>

<details>
<summary><strong>[ +6 ] Supplementary worksheets &amp; skill authoring scaffold</strong></summary>

- [PROJECT-STATE.md](templates/project-template/additional/PROJECT-STATE.md) — Track project status and current approved baseline
- [CHANGE-REQUEST.md](templates/project-template/additional/CHANGE-REQUEST.md) — Record and evaluate material scope changes
- [APPROVAL-RECORD.md](templates/project-template/additional/APPROVAL-RECORD.md) — Record explicit owner approval for exact revisions
- [DOCUMENTATION-READINESS.md](templates/project-template/additional/DOCUMENTATION-READINESS.md) — Audit documentation coverage and blockers
- [PAGE-TEMPLATE.md](templates/project-template/pages/PAGE-TEMPLATE.md) — Specify each page and acceptance criteria
- [COMPONENT-TEMPLATE.md](templates/project-template/components/COMPONENT-TEMPLATE.md) — Specify each reusable component and its states
- **Skill scaffold (inactive):** [`templates/skill-template/SKILL.md`](templates/skill-template/SKILL.md) — Copy, rename, replace placeholders and review before publishing under `skills/` (do not install as an active skill).

</details>

<details>
<summary><strong>How to populate the templates (7-step checklist)</strong></summary>

1. Inspect existing project documentation and reuse accepted documents rather than overwriting them.
2. Read the installed approved Vibe Coding baseline and compare it with the manifest's pinned baseline. Resolve version or scope differences with the owner.
3. Map each baseline entry to an actual document or accepted equivalent. Populate relevant worksheets with project-specific facts and requirements.
4. Ask targeted questions for missing consequential decisions. Record answers, sources and blockers in `DECISIONS.md`, using explicit `TBD` or reasoned `N/A` where appropriate.
5. For applicable pages and components, instantiate the supplementary worksheets at approved paths.
6. Keep host-specific configuration inactive until the relevant host, native mapping and authorization are confirmed.
7. Complete the project README documentation index, validate the baseline and implementation plan, and obtain explicit approval before application scaffolding, dependency installation or coding.

</details>

---

## Recommended Project Workflow

<p align="center">
  <img src="assets/workflow-animated.svg" alt="Recommended approval-gated lifecycle: Discover, Baseline Docs, Gate 1 Owner Sign-Off, Route Skills, Implement, Verify, and Gate 2 Release Authorization with scoped feedback loops" width="100%" />
</p>

- **Discovery & planning:** Project Orchestrator leads lifecycle coordination; Vibe Coding supplies standards. Product Management, AI Research & System Design contribute when needed.
- **Design & implementation:** Route to Brand, UI/UX, Design System, Responsive & Client-First only when applicable. Build frontend, backend, SaaS, API, database, auth & Webflow against approved tasks.
- **Verification & release:** Apply Code Review, Debugging, Testing, Security, Accessibility, Performance & Technical SEO checks. Git writes and publishing require separate authorization.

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

---

## Usage Examples

<details open>
<summary><strong>1. New project — documentation first</strong></summary>

```text
Use project-orchestrator and vibe-coding in planning mode.
Inspect the project and existing documentation. Ask only the missing
decision questions. Populate the applicable 76-entry baseline using the
available project templates, and prepare the implementation plan.
Stop before application code, scaffolding or dependency installation.
Wait for my explicit approval of the baseline and plan.
```

</details>

<details>
<summary><strong>2. SaaS application</strong></summary>

```text
Use project-orchestrator as the primary skill and saas-development
as the SaaS specialist. Inspect existing product and architecture docs.
Identify tenant, identity, billing, entitlement, data, security and
deployment decisions. Propose a scoped implementation plan and test
criteria. Do not implement or perform financial operations before approval.
```

</details>

<details>
<summary><strong>3. Webflow &amp; Client-First frontend build</strong></summary>

```text
Use webflow-development and client-first-development for this build.
Set up and verify the native Client-First Style Guide first, confirm
shared classes, heading styles, buttons, responsive sizing and slider
choices, and wait for approval before building pages.
```

</details>

<details>
<summary><strong>4. Design &amp; responsive frontend</strong></summary>

```text
Use ui-ux-design, design-system and frontend-development for this task.
Confirm the approved design, stack and CSS naming approach.
Preserve existing design, responsiveness, functionality and accessibility.
```

</details>

<details>
<summary><strong>5. Technical SEO, AEO &amp; GEO audit</strong></summary>

```text
Use technical-seo in read-only audit mode.
Inspect crawlability, indexing, metadata, canonicals, structured data,
rendering, internal linking and answer clarity across public pages.
Report root blockers, evidence gaps and prioritized fixes without
modifying files or guaranteeing rankings or AI citations.
```

</details>

<details>
<summary><strong>6. Read-only bug investigation</strong></summary>

```text
Use debugging, code-review and the relevant specialist skills.
Inspect the actual behavior, reproduce the issue where possible,
and report evidence, root cause, affected files and a minimal fix plan.
Do not change code before I authorize the fix.
```

</details>

<details>
<summary><strong>7. Release readiness</strong></summary>

```text
Use software-testing, security-audit and deployment-devops.
Report actual checks, failures, blockers and unexecuted scenarios.
Prepare rollback and release readiness evidence.
Do not commit, push, merge, deploy or publish without authorization.
```

</details>

---

## Repository Layout

<p align="center">
  <img src="assets/repo-layout.svg" alt="Repository architecture map showing agent-skills root connected to skills (39 canonical folders, 680 references), templates (76 baseline plus 6 supplementary docs), assets (animated SVGs), and docs & root policies including llms.txt" width="100%" />
</p>

<details>
<summary><strong>View full directory tree</strong></summary>

```text
agent-skills/
├── assets/                    # Industrial thermal SVG banners & 47 clickable cards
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

</details>

---

## FAQ

<p align="center">
  <img src="assets/seo-aeo-geo-pillars.svg" alt="Three discoverability pillars: SEO for Google, Bing and GitHub Search, AEO for Featured Snippets and AI Overviews, and GEO for ChatGPT, Perplexity, Gemini and Claude" width="100%" />
</p>

<details open>
<summary><strong>What is an AI agent skill?</strong></summary>
<p>An AI agent skill is a self-contained folder containing a <code>SKILL.md</code> file (with YAML frontmatter <code>name</code>, <code>description</code>, and <code>metadata</code>) plus optional <code>references/</code> guides. Following the <a href="https://agentskills.io/specification">Agent Skills specification</a>, compatible AI coding tools read these instructions to execute repeatable, domain-specific workflows safely.</p>
</details>

<details>
<summary><strong>How do you install Agent Skills in Google Antigravity, Claude Code, Cursor, or OpenAI Codex?</strong></summary>
<p>Clone or download the repository, then copy only the individual <code>&lt;skill-name&gt;/</code> folders you need (including <code>references/</code>) into <code>.agents/skills/</code> for Google Antigravity and OpenAI Codex, <code>.claude/skills/</code> for Claude Code, or <code>.cursor/skills/</code> for Cursor. See <a href="docs/INSTALLATION.md">Installation</a> and <a href="docs/COMPATIBILITY.md">Compatibility</a> for user-wide paths.</p>
</details>

<details>
<summary><strong>Can I install just one skill instead of all 39?</strong></summary>
<p>Yes. Every skill under <code>skills/</code> is packaged independently. Selecting only the smallest skill set needed for your task avoids cluttering the agent's context window.</p>
</details>

<details>
<summary><strong>How is Agent Skills different from a single system prompt?</strong></summary>
<p>A single system prompt must either stay vague or stuff every engineering discipline into every conversation. Agent Skills splits knowledge into <strong>39 modular packages</strong> with <strong>680 focused reference guides</strong>, explicit <strong>approval gates</strong>, <strong>82 documentation templates</strong>, and clear <strong>evidence reporting</strong> rules (<code>PASS</code>, <code>FAIL</code>, <code>BLOCKED</code>, <code>NOT RUN</code>, <code>N/A</code>).</p>
</details>

<details>
<summary><strong>Does installing a skill grant permissions or run scripts automatically?</strong></summary>
<p>No. Skills are Markdown instructions only. They do not grant filesystem, Git, network, or cloud permissions, install dependencies, run tests automatically, or bypass tool approval prompts.</p>
</details>

<details>
<summary><strong>What do SEO, AEO, and GEO mean in this repository?</strong></summary>
<ul>
  <li><strong>SEO (Search Engine Optimization):</strong> Technical crawlability, indexing, semantic structure, metadata, Core Web Vitals, and clean URLs for search engines such as Google.</li>
  <li><strong>AEO (Answer Engine Optimization):</strong> Clear, direct, accurate answers, comparisons, and structured facts that help search features and answer engines extract correct explanations.</li>
  <li><strong>GEO (Generative Engine Optimization):</strong> Consistent entity identity, verifiable facts, original documentation, and authoritative references so generative AI systems can accurately understand and cite the project.</li>
</ul>
<p>This repository also includes an optional, experimental <a href="llms.txt"><code>llms.txt</code></a> index that mirrors public canonical content. Per our own <a href="skills/technical-seo/references/ai-crawler-and-agent-readiness.md">AI crawler readiness guidance</a>, <code>llms.txt</code> is <strong>not</strong> a verified Google ranking requirement, and no optimization guarantees rankings or citations.</p>
</details>

<details>
<summary><strong>Who maintains Agent Skills?</strong></summary>
<p>Agent Skills is created and maintained by <strong><a href="https://github.com/harshmakwana17">Harsh Makwana</a></strong> at <a href="https://github.com/harshmakwana17/agent-skills"><code>harshmakwana17/agent-skills</code></a>.</p>
</details>

<details>
<summary><strong>Is there a distribution license?</strong></summary>
<p>No distribution license has been selected yet. Repository access does not grant redistribution rights; a license may be added only after the maintainer approves it.</p>
</details>

---

## Library Maintenance &amp; Docs

<p align="center">
  <a href="docs/INSTALLATION.md"><img src="assets/cards/doc-installation.svg" alt="Installation Guide — Set up and update complete skill packages across AI tools." width="420" /></a>
  <a href="docs/COMPATIBILITY.md"><img src="assets/cards/doc-compatibility.svg" alt="Compatibility Guide — Host-specific discovery paths, portability rules and limits." width="420" /></a>
  <a href="docs/USAGE.md"><img src="assets/cards/doc-usage.svg" alt="Usage Guide — Invocation examples and evidence-based completion reports." width="420" /></a>
  <a href="docs/SKILL-STANDARDS.md"><img src="assets/cards/doc-standards.svg" alt="Skill Standards — Authoring rules, YAML metadata, SemVer and validation." width="420" /></a>
  <a href="templates/project-template/README.md"><img src="assets/cards/doc-templates.svg" alt="Project Template Guide — Instantiate the 76-entry baseline plus 6 worksheets." width="420" /></a>
  <a href="CONTRIBUTING.md"><img src="assets/cards/doc-contributing.svg" alt="Contribution Guidelines — Feature branches, diff review and approval workflow." width="420" /></a>
  <a href="SECURITY.md"><img src="assets/cards/doc-security.svg" alt="Security Policy — Responsible security practices, secrets and safeguards." width="420" /></a>
  <a href="llms.txt"><img src="assets/cards/doc-llms.svg" alt="llms.txt Index — Optional experimental machine-readable index of public content." width="420" /></a>
</p>

<details>
<summary><strong>Maintenance rules &amp; status reporting policy</strong></summary>

- Keep one canonical folder per skill and preserve approved instructions.
- Use the [Agent Skills specification](https://agentskills.io/specification), valid metadata, independent semantic versions and portable relative references.
- Follow [repository agent instructions](AGENTS.md) and the [contribution guide](CONTRIBUTING.md) for approvals, scoped edits and Git workflow.
- Record meaningful changes in the [changelog](CHANGELOG.md). The [roadmap](ROADMAP.md) is a planning record, not the source of truth for installed capabilities.
- Check frontmatter, canonical names, links, template coverage, secret exposure and representative behavioral cases before calling a package ready.
- Report `PASS`, `FAIL`, `BLOCKED`, `NOT RUN` and applicable `N/A` distinctly.

</details>

## Security &amp; License

Never place credentials, client secrets, production data or unauthorized private information in skill packages or templates. Follow the [security policy](SECURITY.md); use least privilege, preserve user work and request explicit approval for sensitive actions.

No distribution license has been selected. Repository access does not grant redistribution rights. A license may be added only after the maintainer approves it.

<p align="center">
  <img src="assets/footer-wave.svg" alt="Agent Skills footer — Maintained by Harsh Makwana — github.com/harshmakwana17/agent-skills" width="100%" />
</p>
