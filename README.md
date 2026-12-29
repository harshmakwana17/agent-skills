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

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>01 · Select &amp; install only what you need</strong><br/>
      Copy complete <code>&lt;skill-name&gt;/</code> folders (with <code>references/</code>) into your project's skill directory. Never dump the entire library into active discovery.
    </td>
    <td width="50%" valign="top">
      <strong>02 · Agent loads structured rules</strong><br/>
      Reads YAML frontmatter (<code>name</code>, <code>description</code>, <code>metadata</code>), scope guardrails, and only the relevant Markdown guides inside <code>references/</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>03 · Human approval gates pause edits</strong><br/>
      Inspects existing docs, asks only missing decisions, drafts the baseline plan, and <strong>stops for explicit owner sign-off</strong> before writing code or running Git writes.
    </td>
    <td width="50%" valign="top">
      <strong>04 · Evidence-based delivery</strong><br/>
      Verifies work against acceptance criteria and reports honest status (<code>PASS</code>, <code>FAIL</code>, <code>BLOCKED</code>, <code>NOT RUN</code>, <code>N/A</code>) with zero fabricated checks.
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/inventory-grid.svg" alt="Verified repository inventory: 39 active skill packages, 680 reference guides, 76 core baseline project docs, 6 supplementary worksheets, and 1 inactive skill authoring scaffold" width="100%" />
</p>

---

## Quick Start

<p align="center">
  <img src="assets/quickstart-panel.svg" alt="Quick start compatibility panel showing project-level and user-wide skill directories for Google Antigravity, Claude Code, Cursor, and OpenAI Codex alongside an example target-project folder layout" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Step 1 · Clone or download</strong><br/>
      Select <strong>Code → Download ZIP</strong> on GitHub, or clone with Git:
      <pre><code>git clone https://github.com/harshmakwana17/agent-skills.git</code></pre>
    </td>
    <td width="50%" valign="top">
      <strong>Step 2 · Verify activation (read-only)</strong><br/>
      After copying selected skills into your project directory, prompt:
      <pre><code>Read the installed skill, summarize its workflow and approval gates without editing files, and report missing tools.</code></pre>
    </td>
  </tr>
</table>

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

Each card links directly to its canonical `SKILL.md` entry point and supporting resources. Evaluation files describe behavioral acceptance cases; do not treat planned cases as executed runtime tests.

<p align="center">
  <img src="assets/domain-ai.svg" alt="Domain 01: AI & Project Orchestration — 7 skills and 40 reference guides" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/project-orchestrator/SKILL.md">Project Orchestrator</a></strong> <code>v1.1.0</code> · <code>8 refs</code><br/>
      Discovery, documentation baseline, approval gates and specialist routing.<br/>
      <a href="skills/project-orchestrator/references/templates.md">Templates</a> · <a href="skills/project-orchestrator/references/evaluation.md">Evaluation</a> · <a href="skills/project-orchestrator/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/vibe-coding/SKILL.md">Vibe Coding</a></strong> <code>v1.0.0</code> · <code>core</code><br/>
      Documentation-first software development, Git safety and verified delivery.<br/>
      <a href="skills/vibe-coding/SKILL.md">See skill</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/skill-creator/SKILL.md">Skill Creator</a></strong> <code>v1.0.0</code> · <code>6 refs</code><br/>
      Create, maintain, package and evaluate reusable agent skills.<br/>
      <a href="skills/skill-creator/references/templates.md">Templates</a> · <a href="skills/skill-creator/references/evaluation.md">Evaluation</a> · <a href="skills/skill-creator/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/prompt-engineering/SKILL.md">Prompt Engineering</a></strong> <code>v1.0.0</code> · <code>5 refs</code><br/>
      Design, optimize and evaluate reliable reusable prompts.<br/>
      <a href="skills/prompt-engineering/references/templates.md">Templates</a> · <a href="skills/prompt-engineering/references/evaluation-and-security.md">Evaluation</a> · <a href="skills/prompt-engineering/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/context-engineering/SKILL.md">Context Engineering</a></strong> <code>v1.0.0</code> · <code>7 refs</code><br/>
      Manage project memory, retrieval, context and handoffs.<br/>
      <a href="skills/context-engineering/references/templates.md">Templates</a> · <a href="skills/context-engineering/references/evaluation-and-security.md">Evaluation</a> · <a href="skills/context-engineering/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/agent-engineering/SKILL.md">Agent Engineering</a></strong> <code>v1.0.0</code> · <code>8 refs</code><br/>
      Design bounded agents, tool contracts and multi-agent workflows.<br/>
      <a href="skills/agent-engineering/references/templates.md">Templates</a> · <a href="skills/agent-engineering/references/evaluation-and-operations.md">Evaluation</a> · <a href="skills/agent-engineering/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <strong><a href="skills/ai-research/SKILL.md">AI Research</a></strong> <code>v1.0.0</code> · <code>6 refs</code><br/>
      Evidence-led research, comparisons and source verification.<br/>
      <a href="skills/ai-research/references/templates.md">Templates</a> · <a href="skills/ai-research/references/evaluation.md">Evaluation</a> · <a href="skills/ai-research/references/sources.md">Sources</a>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/domain-engineering.svg" alt="Domain 02: Product, Architecture & Engineering — 10 skills and 194 reference guides" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/product-management/SKILL.md">Product Management</a></strong> <code>v1.0.0</code> · <code>31 refs</code><br/>
      Product discovery, PRDs, MVPs, roadmaps and success metrics.<br/>
      <a href="skills/product-management/references/templates.md">Templates</a> · <a href="skills/product-management/references/evaluation.md">Evaluation</a> · <a href="skills/product-management/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/system-design/SKILL.md">System Design</a></strong> <code>v1.0.0</code> · <code>8 refs</code><br/>
      Architecture, capacity, reliability and system trade-offs.<br/>
      <a href="skills/system-design/references/templates.md">Templates</a> · <a href="skills/system-design/references/evaluation.md">Evaluation</a> · <a href="skills/system-design/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/saas-development/SKILL.md">SaaS Development</a></strong> <code>v1.0.0</code> · <code>59 refs</code><br/>
      SaaS discovery, tenancy, billing, entitlements, AI features and release readiness.<br/>
      <a href="skills/saas-development/references/templates.md">Templates</a> · <a href="skills/saas-development/references/evaluation.md">Evaluation</a> · <a href="skills/saas-development/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/full-stack-development/SKILL.md">Full Stack Development</a></strong> <code>v1.0.0</code> · <code>13 refs</code><br/>
      End-to-end implementation across frontend, backend, APIs and data.<br/>
      <a href="skills/full-stack-development/references/templates.md">Templates</a> · <a href="skills/full-stack-development/references/evaluation.md">Evaluation</a> · <a href="skills/full-stack-development/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/frontend-development/SKILL.md">Frontend Development</a></strong> <code>v1.0.0</code> · <code>11 refs</code><br/>
      Original responsive interfaces, components, state and API integration.<br/>
      <a href="skills/frontend-development/references/templates.md">Templates</a> · <a href="skills/frontend-development/references/evaluation.md">Evaluation</a> · <a href="skills/frontend-development/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/backend-development/SKILL.md">Backend Development</a></strong> <code>v1.0.0</code> · <code>13 refs</code><br/>
      Server-side business logic, services, jobs and persistence.<br/>
      <a href="skills/backend-development/references/templates.md">Templates</a> · <a href="skills/backend-development/references/evaluation.md">Evaluation</a> · <a href="skills/backend-development/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/api-development/SKILL.md">API Development</a></strong> <code>v1.0.0</code> · <code>13 refs</code><br/>
      API contracts, validation, authorization, webhooks and integration tests.<br/>
      <a href="skills/api-development/references/templates.md">Templates</a> · <a href="skills/api-development/references/evaluation.md">Evaluation</a> · <a href="skills/api-development/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/database-engineering/SKILL.md">Database Engineering</a></strong> <code>v1.0.0</code> · <code>13 refs</code><br/>
      Schemas, indexes, migrations, data isolation and recovery.<br/>
      <a href="skills/database-engineering/references/templates.md">Templates</a> · <a href="skills/database-engineering/references/evaluation.md">Evaluation</a> · <a href="skills/database-engineering/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/authentication-authorization/SKILL.md">Authentication &amp; Authorization</a></strong> <code>v1.0.0</code> · <code>16 refs</code><br/>
      Identity, sessions, permissions, MFA and tenant isolation.<br/>
      <a href="skills/authentication-authorization/references/templates.md">Templates</a> · <a href="skills/authentication-authorization/references/evaluation.md">Evaluation</a> · <a href="skills/authentication-authorization/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/third-party-integration/SKILL.md">Third-Party Integration</a></strong> <code>v1.0.0</code> · <code>17 refs</code><br/>
      Payment, email, AI, analytics and external provider integrations.<br/>
      <a href="skills/third-party-integration/references/templates.md">Templates</a> · <a href="skills/third-party-integration/references/evaluation.md">Evaluation</a> · <a href="skills/third-party-integration/references/sources.md">Sources</a>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/domain-design.svg" alt="Domain 03: Design, Frontend Systems & Creative Dev — 8 skills and 77 reference guides" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/ui-ux-design/SKILL.md">UI/UX Design</a></strong> <code>v1.0.0</code> · <code>8 refs</code><br/>
      User journeys, wireframes, interface design and usability.<br/>
      <a href="skills/ui-ux-design/references/templates.md">Templates</a> · <a href="skills/ui-ux-design/references/evaluation.md">Evaluation</a> · <a href="skills/ui-ux-design/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/brand-identity/SKILL.md">Brand Identity</a></strong> <code>v1.0.0</code> · <code>8 refs</code><br/>
      Positioning, logos, visual identity and brand guidelines.<br/>
      <a href="skills/brand-identity/references/templates.md">Templates</a> · <a href="skills/brand-identity/references/evaluation.md">Evaluation</a> · <a href="skills/brand-identity/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/design-system/SKILL.md">Design System</a></strong> <code>v1.0.0</code> · <code>9 refs</code><br/>
      Tokens, themes, reusable components and design-to-code consistency.<br/>
      <a href="skills/design-system/references/templates.md">Templates</a> · <a href="skills/design-system/references/evaluation.md">Evaluation</a> · <a href="skills/design-system/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/responsive-design/SKILL.md">Responsive Design</a></strong> <code>v1.0.0</code> · <code>9 refs</code><br/>
      Fluid layouts, adaptive behavior, device and input testing.<br/>
      <a href="skills/responsive-design/references/templates.md">Templates</a> · <a href="skills/responsive-design/references/evaluation.md">Evaluation</a> · <a href="skills/responsive-design/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/client-first-development/SKILL.md">Client-First Development</a></strong> <code>v1.0.0</code> · <code>11 refs</code><br/>
      Approved naming methodology, Style Guide-first workflow and reusable CSS architecture.<br/>
      <a href="skills/client-first-development/references/templates.md">Templates</a> · <a href="skills/client-first-development/references/evaluation.md">Evaluation</a> · <a href="skills/client-first-development/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/webflow-development/SKILL.md">Webflow Development</a></strong> <code>v1.2.0</code> · <code>11 refs</code><br/>
      Client-First Style Guide-first native Webflow builds, HTML/CSS/JS conversion, components, slots, responsive sizing, interactions and native, Swiper or Splide sliders.<br/>
      <a href="skills/webflow-development/references/templates.md">Templates</a> · <a href="skills/webflow-development/references/evaluation.md">Evaluation</a> · <a href="skills/webflow-development/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/gsap-motion-animation/SKILL.md">GSAP &amp; Motion Animation</a></strong> <code>v1.0.0</code> · <code>10 refs</code><br/>
      Motion choreography, GSAP, SplitText, ScrollTrigger and accessible transitions.<br/>
      <a href="skills/gsap-motion-animation/references/templates.md">Templates</a> · <a href="skills/gsap-motion-animation/references/evaluation.md">Evaluation</a> · <a href="skills/gsap-motion-animation/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/threejs-3d-development/SKILL.md">Three.js &amp; 3D Development</a></strong> <code>v1.0.0</code> · <code>11 refs</code><br/>
      Interactive 3D scenes, geometry, shaders and optimized rendering.<br/>
      <a href="skills/threejs-3d-development/references/templates.md">Templates</a> · <a href="skills/threejs-3d-development/references/evaluation.md">Evaluation</a> · <a href="skills/threejs-3d-development/references/sources.md">Sources</a>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/domain-quality.svg" alt="Domain 04: Quality, Security & Release Engineering — 9 skills and 195 reference guides" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/code-review/SKILL.md">Code Review</a></strong> <code>v1.0.0</code> · <code>18 refs</code><br/>
      Evidence-based review of code, diffs, architecture and regression risk.<br/>
      <a href="skills/code-review/references/templates.md">Templates</a> · <a href="skills/code-review/references/evaluation.md">Evaluation</a> · <a href="skills/code-review/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/debugging/SKILL.md">Debugging</a></strong> <code>v1.0.0</code> · <code>18 refs</code><br/>
      Reproduce defects, isolate root causes and verify scoped fixes.<br/>
      <a href="skills/debugging/references/templates.md">Templates</a> · <a href="skills/debugging/references/evaluation.md">Evaluation</a> · <a href="skills/debugging/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/refactoring/SKILL.md">Refactoring</a></strong> <code>v1.0.0</code> · <code>19 refs</code><br/>
      Improve structure while preserving observable behavior.<br/>
      <a href="skills/refactoring/references/templates.md">Templates</a> · <a href="skills/refactoring/references/evaluation.md">Evaluation</a> · <a href="skills/refactoring/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/software-testing/SKILL.md">Software Testing</a></strong> <code>v1.0.0</code> · <code>22 refs</code><br/>
      Unit, integration, E2E, regression and acceptance testing.<br/>
      <a href="skills/software-testing/references/templates.md">Templates</a> · <a href="skills/software-testing/references/evaluation.md">Evaluation</a> · <a href="skills/software-testing/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/security-audit/SKILL.md">Security Audit</a></strong> <code>v1.0.0</code> · <code>25 refs</code><br/>
      Authorized defensive audits, threat models and remediation verification.<br/>
      <a href="skills/security-audit/references/templates.md">Templates</a> · <a href="skills/security-audit/references/evaluation.md">Evaluation</a> · <a href="skills/security-audit/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/accessibility-audit/SKILL.md">Accessibility Audit</a></strong> <code>v1.0.0</code> · <code>25 refs</code><br/>
      WCAG-oriented audits, keyboard, assistive technology and inclusive UI.<br/>
      <a href="skills/accessibility-audit/references/templates.md">Templates</a> · <a href="skills/accessibility-audit/references/evaluation.md">Evaluation</a> · <a href="skills/accessibility-audit/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/performance-optimization/SKILL.md">Performance Optimization</a></strong> <code>v1.0.0</code> · <code>24 refs</code><br/>
      Core Web Vitals, profiling, bundle, API and database performance.<br/>
      <a href="skills/performance-optimization/references/templates.md">Templates</a> · <a href="skills/performance-optimization/references/evaluation.md">Evaluation</a> · <a href="skills/performance-optimization/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/git-github/SKILL.md">Git &amp; GitHub</a></strong> <code>v1.0.0</code> · <code>13 refs</code><br/>
      Version control, reviews, recovery, branches and safe release workflow.<br/>
      <a href="skills/git-github/references/templates.md">Templates</a> · <a href="skills/git-github/references/evaluation.md">Evaluation</a> · <a href="skills/git-github/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <strong><a href="skills/deployment-devops/SKILL.md">Deployment &amp; DevOps</a></strong> <code>v1.0.0</code> · <code>31 refs</code><br/>
      CI/CD, staging, infrastructure, observability and rollback readiness.<br/>
      <a href="skills/deployment-devops/references/templates.md">Templates</a> · <a href="skills/deployment-devops/references/evaluation.md">Evaluation</a> · <a href="skills/deployment-devops/references/sources.md">Sources</a>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/domain-seo.svg" alt="Domain 05: Search, Content & Agency Delivery — 5 skills and 174 reference guides" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/technical-seo/SKILL.md">Technical SEO, AEO &amp; GEO</a></strong> <code>v1.0.0</code> · <code>37 refs</code><br/>
      Rendering, crawlability, indexing, structured data and answer visibility.<br/>
      <a href="skills/technical-seo/references/templates.md">Templates</a> · <a href="skills/technical-seo/references/evaluation.md">Evaluation</a> · <a href="skills/technical-seo/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/content-copywriting/SKILL.md">Content &amp; Copywriting</a></strong> <code>v1.0.0</code> · <code>36 refs</code><br/>
      Brand-aligned content, messaging, editorial strategy and UX copy.<br/>
      <a href="skills/content-copywriting/references/templates.md">Templates</a> · <a href="skills/content-copywriting/references/evaluation.md">Evaluation</a> · <a href="skills/content-copywriting/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="skills/technical-documentation/SKILL.md">Technical Documentation</a></strong> <code>v1.0.0</code> · <code>35 refs</code><br/>
      Accurate READMEs, ADRs, API documentation, runbooks and handover.<br/>
      <a href="skills/technical-documentation/references/templates.md">Templates</a> · <a href="skills/technical-documentation/references/evaluation.md">Evaluation</a> · <a href="skills/technical-documentation/references/sources.md">Sources</a>
    </td>
    <td width="50%" valign="top">
      <strong><a href="skills/project-management/SKILL.md">Project Management</a></strong> <code>v1.0.0</code> · <code>32 refs</code><br/>
      Delivery planning, estimates, risks, scope and change management.<br/>
      <a href="skills/project-management/references/templates.md">Templates</a> · <a href="skills/project-management/references/evaluation.md">Evaluation</a> · <a href="skills/project-management/references/sources.md">Sources</a>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <strong><a href="skills/client-communication/SKILL.md">Client Communication</a></strong> <code>v1.0.0</code> · <code>34 refs</code><br/>
      Proposals, discovery, updates, revisions and professional handoffs.<br/>
      <a href="skills/client-communication/references/templates.md">Templates</a> · <a href="skills/client-communication/references/evaluation.md">Evaluation</a> · <a href="skills/client-communication/references/sources.md">Sources</a>
    </td>
  </tr>
</table>

---

## Project Documentation Templates

<p align="center">
  <img src="assets/templates-showcase.svg" alt="Project Template Library v1.1.0: 82 ready-to-populate worksheets mapped via manifest.json across Root Records (8), Planning & Scope (12), Design & UX (11), Content & SEO (11), Engineering (11), Testing & Launch (10), Agent System (13), and Supplementary worksheets (+6)" width="100%" />
</p>

Explore the full [project-template library](templates/project-template/README.md) (v1.1.0) and its [manifest](templates/project-template/manifest.json). Expand any card below to browse exact worksheet links:

<table>
  <tr>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Root project records (8)</strong></summary>
        <ul>
          <li><a href="templates/project-template/root/CLAUDE.md">CLAUDE.md</a></li>
          <li><a href="templates/project-template/root/AGENTS.md">AGENTS.md</a></li>
          <li><a href="templates/project-template/root/README.md">README.md</a></li>
          <li><a href="templates/project-template/root/TASKS.md">TASKS.md</a></li>
          <li><a href="templates/project-template/root/PROGRESS.md">PROGRESS.md</a></li>
          <li><a href="templates/project-template/root/CHANGELOG.md">CHANGELOG.md</a></li>
          <li><a href="templates/project-template/root/TODO.md">TODO.md</a></li>
          <li><a href="templates/project-template/root/CONTRIBUTING.md">CONTRIBUTING.md</a></li>
        </ul>
      </details>
    </td>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Planning &amp; requirements (12)</strong></summary>
        <ul>
          <li><a href="templates/project-template/planning/PRD.md">PRD.md</a> · <a href="templates/project-template/planning/ARCHITECTURE.md">ARCHITECTURE.md</a></li>
          <li><a href="templates/project-template/planning/SITEMAP.md">SITEMAP.md</a> · <a href="templates/project-template/planning/USER-FLOW.md">USER-FLOW.md</a></li>
          <li><a href="templates/project-template/planning/USER-PERSONAS.md">USER-PERSONAS.md</a> · <a href="templates/project-template/planning/SCOPE.md">SCOPE.md</a></li>
          <li><a href="templates/project-template/planning/ROADMAP.md">ROADMAP.md</a> · <a href="templates/project-template/planning/DECISIONS.md">DECISIONS.md</a></li>
          <li><a href="templates/project-template/planning/REQUIREMENTS.md">REQUIREMENTS.md</a> · <a href="templates/project-template/planning/GLOSSARY.md">GLOSSARY.md</a></li>
          <li><a href="templates/project-template/planning/COMPETITORS.md">COMPETITORS.md</a> · <a href="templates/project-template/planning/CLIENT-BRIEF.md">CLIENT-BRIEF.md</a></li>
        </ul>
      </details>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Design &amp; experience (11)</strong></summary>
        <ul>
          <li><a href="templates/project-template/design/DESIGN.md">DESIGN.md</a> · <a href="templates/project-template/design/STYLE-GUIDE.md">STYLE-GUIDE.md</a></li>
          <li><a href="templates/project-template/design/BRAND-KIT.md">BRAND-KIT.md</a> · <a href="templates/project-template/design/COLORS.md">COLORS.md</a></li>
          <li><a href="templates/project-template/design/TYPOGRAPHY.md">TYPOGRAPHY.md</a> · <a href="templates/project-template/design/SPACING.md">SPACING.md</a></li>
          <li><a href="templates/project-template/design/COMPONENTS.md">COMPONENTS.md</a> · <a href="templates/project-template/design/ANIMATIONS.md">ANIMATIONS.md</a></li>
          <li><a href="templates/project-template/design/RESPONSIVE.md">RESPONSIVE.md</a> · <a href="templates/project-template/design/ICONS.md">ICONS.md</a></li>
          <li><a href="templates/project-template/design/ACCESSIBILITY.md">ACCESSIBILITY.md</a></li>
        </ul>
      </details>
    </td>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Content &amp; SEO (11)</strong></summary>
        <ul>
          <li><a href="templates/project-template/content-and-seo/CONTENT.md">CONTENT.md</a> · <a href="templates/project-template/content-and-seo/COPY-GUIDELINES.md">COPY-GUIDELINES.md</a></li>
          <li><a href="templates/project-template/content-and-seo/TONE-OF-VOICE.md">TONE-OF-VOICE.md</a> · <a href="templates/project-template/content-and-seo/SEO.md">SEO.md</a></li>
          <li><a href="templates/project-template/content-and-seo/KEYWORDS.md">KEYWORDS.md</a> · <a href="templates/project-template/content-and-seo/SCHEMA.md">SCHEMA.md</a></li>
          <li><a href="templates/project-template/content-and-seo/META-TAGS.md">META-TAGS.md</a> · <a href="templates/project-template/content-and-seo/REDIRECTS.md">REDIRECTS.md</a></li>
          <li><a href="templates/project-template/content-and-seo/INTERNAL-LINKING.md">INTERNAL-LINKING.md</a> · <a href="templates/project-template/content-and-seo/ASSETS.md">ASSETS.md</a></li>
          <li><a href="templates/project-template/content-and-seo/IMAGE-GUIDELINES.md">IMAGE-GUIDELINES.md</a></li>
        </ul>
      </details>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Engineering &amp; integrations (11)</strong></summary>
        <ul>
          <li><a href="templates/project-template/coding/CONVENTIONS.md">CONVENTIONS.md</a> · <a href="templates/project-template/coding/NAMING.md">NAMING.md</a></li>
          <li><a href="templates/project-template/coding/CSS-RULES.md">CSS-RULES.md</a> · <a href="templates/project-template/coding/JS-RULES.md">JS-RULES.md</a></li>
          <li><a href="templates/project-template/coding/GIT-WORKFLOW.md">GIT-WORKFLOW.md</a> · <a href="templates/project-template/coding/INTEGRATIONS.md">INTEGRATIONS.md</a></li>
          <li><a href="templates/project-template/coding/API.md">API.md</a> · <a href="templates/project-template/coding/CMS-STRUCTURE.md">CMS-STRUCTURE.md</a></li>
          <li><a href="templates/project-template/coding/DATABASE.md">DATABASE.md</a> · <a href="templates/project-template/coding/ENV.md">ENV.md</a></li>
          <li><a href="templates/project-template/coding/DEPENDENCIES.md">DEPENDENCIES.md</a></li>
        </ul>
      </details>
    </td>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Testing, release &amp; operations (10)</strong></summary>
        <ul>
          <li><a href="templates/project-template/testing-and-launch/TESTING.md">TESTING.md</a> · <a href="templates/project-template/testing-and-launch/QA-CHECKLIST.md">QA-CHECKLIST.md</a></li>
          <li><a href="templates/project-template/testing-and-launch/PERFORMANCE.md">PERFORMANCE.md</a> · <a href="templates/project-template/testing-and-launch/LAUNCH-CHECKLIST.md">LAUNCH-CHECKLIST.md</a></li>
          <li><a href="templates/project-template/testing-and-launch/DEPLOY.md">DEPLOY.md</a> · <a href="templates/project-template/testing-and-launch/KNOWN-ISSUES.md">KNOWN-ISSUES.md</a></li>
          <li><a href="templates/project-template/testing-and-launch/BUGS.md">BUGS.md</a> · <a href="templates/project-template/testing-and-launch/SECURITY.md">SECURITY.md</a></li>
          <li><a href="templates/project-template/testing-and-launch/MAINTENANCE.md">MAINTENANCE.md</a> · <a href="templates/project-template/testing-and-launch/HANDOVER.md">HANDOVER.md</a></li>
        </ul>
      </details>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Agent configuration &amp; context (13)</strong></summary>
        <ul>
          <li><a href="templates/project-template/agent-system/commands/seo-check.md">.claude/commands/seo-check.md</a></li>
          <li><a href="templates/project-template/agent-system/commands/review.md">.claude/commands/review.md</a></li>
          <li><a href="templates/project-template/agent-system/commands/client-first-audit.md">.claude/commands/client-first-audit.md</a></li>
          <li><a href="templates/project-template/agent-system/commands/deploy.md">.claude/commands/deploy.md</a></li>
          <li><a href="templates/project-template/agent-system/commands/new-page.md">.claude/commands/new-page.md</a></li>
          <li><a href="templates/project-template/agent-system/agents/designer.md">.claude/agents/designer.md</a> · <a href="templates/project-template/agent-system/agents/seo-specialist.md">seo-specialist.md</a></li>
          <li><a href="templates/project-template/agent-system/agents/qa-tester.md">.claude/agents/qa-tester.md</a> · <a href="templates/project-template/agent-system/agents/copywriter.md">copywriter.md</a></li>
          <li><a href="templates/project-template/agent-system/skills/project-workflow/SKILL.md">.claude/skills/&lt;name&gt;/SKILL.md</a></li>
          <li><a href="templates/project-template/agent-system/rules/project-workflow.md">.cursor/rules/*.md</a></li>
          <li><a href="templates/project-template/agent-system/PROMPTS.md">PROMPTS.md</a> · <a href="templates/project-template/agent-system/MEMORY.md">MEMORY.md</a></li>
        </ul>
      </details>
    </td>
    <td width="50%" valign="top">
      <details>
        <summary><strong>Supplementary worksheets (+6)</strong></summary>
        <ul>
          <li><a href="templates/project-template/additional/PROJECT-STATE.md">PROJECT-STATE.md</a> — Status &amp; approved baseline</li>
          <li><a href="templates/project-template/additional/CHANGE-REQUEST.md">CHANGE-REQUEST.md</a> — Evaluate scope changes</li>
          <li><a href="templates/project-template/additional/APPROVAL-RECORD.md">APPROVAL-RECORD.md</a> — Record exact owner sign-off</li>
          <li><a href="templates/project-template/additional/DOCUMENTATION-READINESS.md">DOCUMENTATION-READINESS.md</a> — Coverage &amp; blocker audit</li>
          <li><a href="templates/project-template/pages/PAGE-TEMPLATE.md">PAGE-TEMPLATE.md</a> — Page acceptance criteria</li>
          <li><a href="templates/project-template/components/COMPONENT-TEMPLATE.md">COMPONENT-TEMPLATE.md</a> — Reusable component states</li>
        </ul>
      </details>
    </td>
  </tr>
</table>

<details>
<summary><strong>How to populate the templates (7-step checklist) &amp; skill authoring scaffold</strong></summary>

1. Inspect existing project documentation and reuse accepted documents rather than overwriting them.
2. Read the installed approved Vibe Coding baseline and compare it with the manifest's pinned baseline. Resolve version or scope differences with the owner.
3. Map each baseline entry to an actual document or accepted equivalent. Populate relevant worksheets with project-specific facts and requirements.
4. Ask targeted questions for missing consequential decisions. Record answers, sources and blockers in `DECISIONS.md`, using explicit `TBD` or reasoned `N/A` where appropriate.
5. For applicable pages and components, instantiate the supplementary worksheets at approved paths.
6. Keep host-specific configuration inactive until the relevant host, native mapping and authorization are confirmed.
7. Complete the project README documentation index, validate the baseline and implementation plan, and obtain explicit approval before application scaffolding, dependency installation or coding.

**Skill authoring scaffold:** [`templates/skill-template/SKILL.md`](templates/skill-template/SKILL.md) is an inactive starter scaffold for authoring new skills. Copy, rename, replace placeholders, validate and review it before adding a canonical folder under `skills/`. Do **not** install it as an active skill.

</details>

---

## Recommended Project Workflow

<p align="center">
  <img src="assets/workflow-animated.svg" alt="Recommended approval-gated lifecycle: Discover, Baseline Docs, Gate 1 Owner Sign-Off, Route Skills, Implement, Verify, and Gate 2 Release Authorization with scoped feedback loops" width="100%" />
</p>

<table>
  <tr>
    <td width="33%" valign="top"><strong>Discovery &amp; planning</strong><br/>Project Orchestrator leads lifecycle coordination; Vibe Coding supplies standards. Product Management, AI Research &amp; System Design join when needed.</td>
    <td width="33%" valign="top"><strong>Design &amp; build</strong><br/>Route to Brand, UI/UX, Design System, Responsive &amp; Client-First only when applicable. Build frontend, backend, SaaS, API, DB, auth &amp; Webflow from approved tasks.</td>
    <td width="33%" valign="top"><strong>Verify &amp; release</strong><br/>Apply Code Review, Debugging, Testing, Security, Accessibility, Performance &amp; SEO checks. Git writes and publishing require separate authorization.</td>
  </tr>
</table>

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

Copy-ready starter prompts grouped into clean expandable cards:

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
├── assets/                    # Animated SVG banners & visual panels used in README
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

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="docs/INSTALLATION.md">Installation Guide</a></strong><br/>Set up and update complete skill packages.
    </td>
    <td width="50%" valign="top">
      <strong><a href="docs/COMPATIBILITY.md">Compatibility Guide</a></strong><br/>Host-specific paths, portability and limitations.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="docs/USAGE.md">Usage Guide</a></strong><br/>Invocation examples and expected completion reports.
    </td>
    <td width="50%" valign="top">
      <strong><a href="docs/SKILL-STANDARDS.md">Skill Standards</a></strong><br/>Authoring, metadata, versioning and validation.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="templates/project-template/README.md">Project Template Guide</a></strong><br/>Instantiate the project-specific 76-entry baseline.
    </td>
    <td width="50%" valign="top">
      <strong><a href="CONTRIBUTING.md">Contribution Guidelines</a></strong><br/>Review, branching and approval workflow.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><a href="SECURITY.md">Security Policy</a></strong><br/>Responsible security practices and safeguards.
    </td>
    <td width="50%" valign="top">
      <strong><a href="llms.txt">llms.txt</a></strong><br/>Optional/experimental machine-readable index of public content.
    </td>
  </tr>
</table>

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
