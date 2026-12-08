# Documentation baseline and approval gate

## Canonical baseline resolution
Read the installed `vibe-coding` skill and its mandatory documentation reference (v1.1.0 uses `references/documentation-first.md`; earlier versions may embed it in section 7). Locate it through the host's actual skill discovery or authorized file inspection. Do not assume a fixed global directory. Prefer the owner's approved version. If unavailable, use the bundled [snapshot](baseline-snapshot.md), identify its version and report fallback use. The snapshot preserves all 76 original entries and required content; if an installed approved baseline conflicts with it, present the differences and resolve before coding. Never use the fallback to bypass newer approved requirements.

## New-project placement
Use existing approved locations in existing projects. For a new project, default to:

| Original IDs | Destination |
|---|---|
| 1–8 | Repository root, exact filenames |
| 9–20 | `docs/planning/` |
| 21–31 | `docs/design/` |
| 32–42 | `docs/content-seo/` |
| 43–53 | `docs/coding/` |
| 54–63 | `docs/quality/` |
| 64–74 | Verified native agent locations or inert reference templates in `docs/agent-system/` |
| 75–76 | Repository root, `PROMPTS.md`, `MEMORY.md` |
| Additional | `PROJECT-STATE.md`, `content/<page>.md`, `docs/components/<component>.md` |

The list is 76 logical entries, including wildcard configurations and agent-specific files. Map every ID to an actual artifact or accepted equivalent; do not simply omit irrelevant entries. For ordinary non-applicable documents create a meaningful N/A record at the expected path (with a reason, and applicability trigger). For unsupported agent configurations keep clearly inactive Markdown reference templates under `docs/agent-system/`, not in a live discovery path. Preserve root `CLAUDE.md` as a pointer to shared rules if Claude is not used. If native formats differ, record exact mapping and evidence; do not install or activate tool integrations just to satisfy a count. Resolve wildcard entries into actual names and record all mapped paths. Do not put conflicting copies of canonical project rules in multiple files.

## Creation and iteration
Read and follow [requirements-discovery.md](requirements-discovery.md). Proactively audit every applicable required section, ask the owner for missing or conflicting decisions, record questions centrally in DECISIONS.md and sync answers into affected drafts. Do not rely on the owner to identify gaps.
1. Confirm target root, authorization and existing document inventory. Never generate an application's docs in the skills repository or an unrelated project.
2. Establish draft PRD, scope, client brief and decision log first. Capture requirements from actual user messages and sources. Continue creating all 76 entries and index them in README as soon as authorized; unknown details remain clearly marked until resolved.
3. Populate each document with purpose, relevant project-specific requirements, authority/status, links, acceptance criteria or applicable planned checks. Use a suitable structure for each artifact rather than a universal empty template. Track revision, approval and change history where needed. Avoid invented versions, assets, data, client sign-off, tests, metrics or credentials.
4. Create applicable page and component documents for large projects using the baseline requirements. For small projects use the baseline and any additional documents necessary to make requirements testable. Do not invent pages or components.
5. After each correction, locate all affected canonical sources, edit draft material, reconcile linked documents and update the open questions and decision log. If the baseline is approved, keep proposals separate until authorized. Present concise before/after summary.

## Status model
- READY: actual readable project-specific content sufficient for its purpose; no unresolved blocking decisions.
- TBD: missing information or decision; name owner, impact, and affected phase. Future-only TBDs can remain if their lack cannot affect approved work and the owner accepts that boundary.
- N/A: explicit reason and actual record or accepted mapping; no active unsupported configuration.
- BLOCKED: required content, artifact, permission, conflicting decision or necessary capability prevents readiness.

Track approval separately: DRAFT, IN REVIEW, APPROVED, SUPERSEDED. READY does not mean APPROVED; a count of files does not establish readiness. Operational docs such as BUGS, CHANGELOG, PROGRESS and HANDOVER can describe true initial state and planned procedures without pretending future results exist.

## Gate checklist before any first application-code change
- [ ] Confirm all 76 numbered entries have actual readable artifacts or approved equivalents with statuses and reasons. Validate page/component documents applicable to the project.
- [ ] Confirm root, repository ownership, source versions and documentation index; identify missing or duplicate canonical sources.
- [ ] Cross-check PRD, scope, requirements, sitemap, user flow, roadmap, design, components, architecture, APIs, CMS/database, security, dependency decisions, SEO and acceptance tests as applicable.
- [ ] Review the question register; every current-scope question is resolved and persisted in the relevant docs, or has an explicit N/A reason. Future-only deferrals have owner acceptance, rationale and revisit trigger. Resolve all implementation-blocking TBDs and conflicts; confirm no secrets or fabricated evidence.
- [ ] Establish requirement IDs, task IDs, phases, test plan, skill choices, affected boundaries and risks. Review acceptance criteria for verifiability.
- [ ] Present actual inventory, baseline revision and implementation plan revision, blockers and next authorized scope. Obtain explicit owner approval of both revisions. Record a verifiable decision reference and scope; never let an agent approve its own output.
- [ ] Re-read the current revision and verify approval still applies immediately before application work. Check existing working-tree changes and do not overwrite them.

If any check fails, stay in BOOTSTRAP, REFINE or APPROVAL; permit authorized documentation work only. If no file-writing tools exist, report drafts and the missing artifacts, not a completed baseline. If no execution or test tools exist, report limits and do not fabricate checks.

## Ongoing gate
For an approved project, read the index and only relevant docs plus mandatory rules per task; do not reload all 76 files indiscriminately. Verify baseline remains approved and scope matches. For material changes use CHANGE-REQUEST, preserve the old baseline, obtain affected revision approval and revalidate. A bounded bug fix that restores existing approved behavior can proceed when explicitly authorized and risk/scope have not changed. Update actual-state documents afterward. Do not use a bug-fix label to add new functionality.

## Enforcement boundary
This checklist is agent guidance, not a technical lock. A validator, initializer, Git hook, CI policy or protected branch can be added separately after owner approval. Do not claim that those mechanisms exist, nor use an editable `development_allowed` field as proof of authority. A machine check can verify files and status structure but cannot by itself establish human approval, factual correctness or completeness of requirements.
