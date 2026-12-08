# Individual Project Documentation Templates

**Author:** Harsh Makwana  
**Version:** 1.1.0  
**Purpose:** Reusable documentation worksheets for Project Orchestrator and Vibe Coding.

This library covers the original 76 logical baseline entries in their original order. It is not an application scaffold, active agent configuration, project approval or an executable initializer. Every worksheet is intentionally unfilled. No project-specific facts, test results, credentials or approvals are assumed.

## Installation in the skills library
Place the complete `project-template/` folder at `agent-skills/templates/project-template/`. Keep all other skills and repository files unchanged. If using Antigravity, ensure the agent can actually access this library (for example, a local checkout at a known path); GitHub upload by itself does not install or expose the files. Do not copy the template library into a native skills discovery directory.

## How to instantiate for a new project
1. Use Project Orchestrator in DISCOVERY; identify the target project root and obtain permission for documentation writes. Read the installed approved Vibe Coding baseline first. Compare its version/requirements with the pinned baseline represented by `manifest.json`. If different, resolve with the owner before implementation.
2. Use the manifest as a map from each worksheet to its intended project path. Copy **contents** into actual project documents, not the library folders. Reuse existing accepted documents without overwriting or duplicating them. Preserve the eight root files; default paths for other documents follow the orchestrator documentation gate.
3. Discuss the idea; fill PRD, SCOPE, CLIENT-BRIEF and DECISIONS first, then all 76 entries. Replace placeholders with verified project-specific requirements, evidence and plans. Update the affected docs after each owner correction. Keep unknowns TBD and non-applicable items N/A with explicit reason; do not fabricate details.
4. For IDs 64–74, default to inactive `docs/agent-system/` records. Only map to a native host location and supported format after verifying compatibility and obtaining permission; do not create live Claude/Cursor configuration just to satisfy a count. ID 73 and 74 are concrete worksheet names for the original wildcard entries. Root CLAUDE.md remains a pointer to shared rules when Claude is unused. Record actual mappings in the project README.
5. For large projects instantiate `pages/PAGE-TEMPLATE.md` and `components/COMPONENT-TEMPLATE.md` for every applicable planned page/component; smaller projects can use them as needed. Add `additional/PROJECT-STATE.md` to the project root. Use other additional worksheets at authorized locations (suggested in manifest). They are supplementary, not part of the 76.
6. Complete the actual project README documentation index. Cross-check all affected documents and record READY/TBD/N/A/BLOCKED separately from DRAFT/IN REVIEW/APPROVED/SUPERSEDED. Resolve blocking unknowns; deferred TBDs require explicit scope rationale and owner acceptance. Empty worksheets and counts do not establish readiness.
7. Present the actual documentation inventory, exact baseline and implementation plan revisions, risks, task IDs and tests. Stop before any application code, scaffold or app dependency installation until the owner explicitly approves the baseline and plan. Record actual evidence; an editable flag is not a technical lock.
8. During implementation use relevant installed skills and approved docs; for material changes create a CR, revise draft docs, reapprove affected scope and verify. Update operational documents from actual results; no unauthorized commit/push/merge/deploy.

## Mandatory missing-information interview (all templates)
Use Project Orchestrator v1.1.0 `references/requirements-discovery.md` when available. For each required template and applicable page/component, inspect existing answers and required sections, detect blanks, ambiguities and conflicts, and proactively ask the owner only relevant unanswered decision questions. Use a central Q-ID register in DECISIONS.md and link each affected document's existing Open decisions and blockers section. Ask in small rounds; resolve researchable facts first. Offer options or ask for bounded delegation if the owner is unsure. After each reply update all affected canonical drafts and dependencies, record source/evidence and update readiness. Do not invent brand identity, color values, scope or other facts; explicitly label suggestions. Keep current-scope unresolved decisions blocking; defer future-only items with owner acceptance and revisit trigger. No code or dependency installation before the full gap audit and explicit baseline/plan approval. Never request raw secrets. This rule applies to all 76 entries and applicable additional specs, including unchanged worksheets.

## Canonical ownership
PRD owns product goals/features; REQUIREMENTS owns detailed requirement IDs and acceptance criteria; SCOPE owns authorized boundaries; DECISIONS owns decision history; TASKS owns task status; TESTING owns test cases/evidence; AGENTS owns shared agent policy. Other docs link to these records rather than maintaining conflicting copies. Project Orchestrator controls stage and approval; Vibe Coding owns the canonical 76-entry baseline.

## Files
- 76 individual numbered Markdown templates, mapped by `manifest.json`.
- 2 dynamic page/component worksheets.
- 4 additional orchestration worksheets: project state, change request, approval record, readiness report.
- This library guide and machine-readable manifest.

## Source and limits
Based on Project Orchestrator v1.0.0 `references/baseline-snapshot.md` and `references/documentation-gate.md`, which preserve the Vibe Coding v1.1.0 documentation baseline. The templates add project-specific fill-in structures, ID traceability and evidence prompts. Current installed approved baseline takes precedence. No executable initializer, validator, CI gate or runtime skill integration is included; those are separate implementation stages.
