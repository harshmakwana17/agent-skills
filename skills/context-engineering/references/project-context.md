# Project context and documentation integration

## Repository onboarding

- Identify repository/workspace, branch, commit and working-tree status using available read-only tools. Record unknowns; do not assume access.
- Locate applicable root and nested agent instructions, README, architecture and task/decision documents. Detect supported native rules for the active environment. Never invent a platform-specific path.
- Determine canonical owners for requirements, design, content, code, testing and deployment. Inspect relevant code/config and test evidence, not just summaries.
- Define task scope, dependencies, current state, approval state and risk. Select relevant sources before proposing edits.

## Integration with Vibe Coding

The existing Vibe Coding skill defines its own mandatory 76-entry documentation baseline, approval and implementation workflow. Follow it as written when applicable. This Context Engineering skill neither replaces it nor changes its paths or required count. Initial bootstrap must satisfy that policy; once approved, use a task-specific subset of documentation plus all applicable rules. If a required document is missing, report it and follow the relevant approval process. Never create the entire application baseline for a skills library or unrelated read-only request unless required by the authorized project policy.

Use existing paths; the following names are examples from the project documentation convention, not a new mandatory inventory.

| Task | Select relevant documents and evidence |
| --- | --- |
| New feature | AGENTS.md, PRD.md, SCOPE.md, REQUIREMENTS.md, ARCHITECTURE.md, DECISIONS.md, TASKS.md, target code and tests |
| UI / 3D animation | DESIGN.md, BRAND-KIT.md, COMPONENTS.md, ANIMATIONS.md, RESPONSIVE.md, ACCESSIBILITY.md, relevant CSS/JS, screenshots |
| Webflow CMS | NAMING.md, CMS-STRUCTURE.md, CONTENT.md, INTEGRATIONS.md, current collection schema and approved content |
| Authentication / API | SECURITY.md, API.md, DATABASE.md, ENV.md (names only), current auth code, permission tests |
| SEO | SEO.md, META-TAGS.md, SCHEMA.md, REDIRECTS.md, SITEMAP.md, route config and rendered evidence |
| Bug fix | BUGS.md, KNOWN-ISSUES.md, relevant architecture, reproduction, logs, source code and regression tests |
| Release | DEPLOY.md, LAUNCH-CHECKLIST.md, TESTING.md, SECURITY.md, PROGRESS.md, build/CI evidence and approval |

## Source registry and conflict handling

Record each relevant source: ID, path or URL, scope, type, canonical owner, version/commit/date if known, authority, trust, and access status. An approved requirement and observed runtime behavior may disagree; preserve both. Example: PRD says dashboard requires login, but a test demonstrates anonymous access. This is a potential defect, not an instruction to rewrite the PRD. Raise the conflict, state impact and propose authorized resolution. If approval cannot be obtained, stop only affected actions and continue safe work.

## Maintaining documentation

When authorized, update existing canonical documents rather than duplicate them. Update TASKS/PROGRESS for verified milestones, DECISIONS for approved choices, CHANGELOG for actual changes, and MEMORY only for durable pointers or verified facts. Never store raw secrets or customer data. Preserve prior decisions as superseded with a reason and reference. Do not overwrite user edits. Compare diffs and check links. Respect Git and deployment approvals.

## Example: task-specific context packet

Task: investigate mobile hero overflow; preserve desktop design. Select responsive requirements, hero component, shared layout styles, viewport tests and existing animation constraints. Record current reproduction and exact viewport, branch/commit if available, acceptance criteria and excluded features. No need to load billing or CMS documents unless investigation proves a dependency. Do not assume the cause or claim a fix until verified.
