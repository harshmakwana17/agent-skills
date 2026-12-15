# Reusable documentation templates

Use only applicable templates. These are inert outlines, not completed project records. Replace each field with verified project facts or explicit TBD/N/A/BLOCKED status. Never create all templates merely because they exist. Preserve existing canonical document names and formats.

## T-01 — Documentation inventory

Fields: Path; canonical topic; document type; audience; owner; revision; authority/source; status; related requirements; disposition; review trigger.

Review gate: Resolve paths and duplicates; record blocked sources.

## T-02 — Documentation scope and plan

Fields: Project/root; audience; reader outcome; in/out scope; sources; file actions; dependencies; reviewers; acceptance criteria; approval boundary.

Review gate: Confirm explicit scope and source access before edits.

## T-03 — Baseline entry mapping

Fields: Entry ID/name; canonical path or accepted equivalent; owner; READY/TBD/N/A/BLOCKED; reason; revision; evidence; blocking decision.

Review gate: Use exact installed baseline; verify all 76 logical entries when required.

## T-04 — Document header

Fields: Title; purpose; audience; owner; applicable version; revision; review status; related IDs; last verified evidence.

Review gate: Use existing project conventions; do not invent dates.

## T-05 — Source evidence record

Fields: Claim ID; statement; intended/observed/proposed/unknown; source path or official URL; revision; observed result; limitation.

Review gate: Check actual source; report conflicts.

## T-06 — Requirement record

Fields: Requirement ID; actor; trigger; behavior; constraints; acceptance criteria; approval evidence; implementation/test links; open questions.

Review gate: Separate normative from observed behavior.

## T-07 — Architecture overview

Fields: Context; boundaries; actors; components; interfaces; flows; trust zones; deployment; decisions; risks; current versus proposed.

Review gate: Trace a representative request using actual source.

## T-08 — Architecture decision record

Fields: ADR ID; status; context; drivers; alternatives; proposed/approved decision; consequences; compatibility; approval evidence; supersession links.

Review gate: Accepted only after verified approval.

## T-09 — Diagram specification

Fields: Question; diagram type; source facts; nodes and edges; trust boundaries; legend; text equivalent; renderer/version; validation status.

Review gate: Compare relationships with code and schema.

## T-10 — README outline

Fields: Purpose; verified features; prerequisites; setup; config; run/test/build commands; directory map; docs index; limitations; contribution/license if approved.

Review gate: Check actual manifests and command status.

## T-11 — REST endpoint reference

Fields: Method/path; version; purpose; auth/scopes; parameters; body; status codes; response schemas; error cases; limits; examples; evidence.

Review gate: Validate request/response and permission semantics.

## T-12 — GraphQL operation reference

Fields: Operation; schema type; variables; selection; nullability; auth; errors; pagination; examples; source and verification.

Review gate: Compare schema and resolver behavior.

## T-13 — Webhook contract

Fields: Event; version; payload; signature scheme; replay handling; delivery/retry; idempotency; safe sample; verification; subscriber obligations.

Review gate: No real signing secrets or live event triggers.

## T-14 — OpenAPI drift report

Fields: Spec version/path; operation; expected contract; observed implementation; schema validation; consumer impact; proposed resolution; owner.

Review gate: Do not edit code or contracts silently.

## T-15 — Database entity record

Fields: Entity; purpose; columns/types; nullability/defaults; keys/constraints; relations; indexes; tenant/RLS boundary; sensitive fields; migrations; evidence.

Review gate: Verify schema and policy, not just ORM naming.

## T-16 — Code/component reference

Fields: Symbol/import path; version; responsibility; inputs/outputs; states; effects/errors; accessibility; usage; constraints; tested status.

Review gate: Check actual signature; no invented variants.

## T-17 — Developer setup procedure

Fields: Version/OS/shell; prerequisites; working directory; commands; expected results; environment names; common errors; cleanup; executed status.

Review gate: Validate manifests; installs require authorization.

## T-18 — Environment variable inventory

Fields: Name; purpose; requiredness; scope; public/server-only; safe placeholder; owner; source; validation.

Review gate: Never record actual secret values.

## T-19 — Permissions matrix

Fields: Role; action; resource; tenant boundary; enforcement location; allow/deny rule; evidence; test status.

Review gate: Verify server-side enforcement and denial paths.

## T-20 — Test case and result

Fields: Test ID; requirement; environment; fixture; preconditions; steps; expected; actual; Pass/Fail/Blocked/Not Run; evidence; cleanup.

Review gate: Actual result only after executed test.

## T-21 — Deployment runbook

Fields: Target/version; build artifact; env; approvals; preflight; sequence; health checks; rollback/stop conditions; data/DNS dependencies; evidence.

Review gate: Separate planning and live operations.

## T-22 — Design system and CMS reference

Fields: Token/class/component or collection; purpose; source; values/fields; states; responsive rules; accessibility; dependencies; verification.

Review gate: Use actual approved design and Webflow structure.

## T-23 — Tutorial or how-to

Fields: Audience; goal; starting state; supported version; prerequisites; ordered steps; expected outputs; warnings; recovery; completion check.

Review gate: Mark unexecuted steps and use synthetic data.

## T-24 — User reference entry

Fields: Option/feature; role/plan applicability; description; allowed values/default; limitations; error recovery; related guide; evidence.

Review gate: Verify availability and actual UI labels.

## T-25 — Release note

Fields: Version/status; date if verified; change category; observable impact; source commit/issue; compatibility; migration; limitations.

Review gate: Merged is not deployed; never fabricate dates.

## T-26 — Troubleshooting runbook

Fields: Symptom; affected environment; safe diagnostics; expected signals; branches; authorized corrective actions; rollback; escalation; retest.

Review gate: Warn before risky action; redact logs.

## T-27 — AI skill or agent reference

Fields: Host/version; activation/exclusions; inputs; workflow; reference routing; tools/permissions; gates; failure handling; expected outputs; evaluation status.

Review gate: Verify actual host support and no permission grants.

## T-28 — Documentation sync matrix

Fields: Changed path; requirement/decision ID; owning docs; actual versus intended change; update/review/blocked status; evidence; owner.

Review gate: Reapprove changed normative content.

## T-29 — Documentation audit finding

Fields: ID; severity; path/line; evidence; impact; recommendation; owner; check status; retest; approval needed.

Review gate: Separate confirmed finding from suspicion.

## T-30 — Client handover and maintenance

Fields: Deliverables; approved workflows; service owners; access roles; maintenance tasks; support scope; pending issues; training; acceptance evidence.

Review gate: No passwords; no unverified acceptance.

## T-31 — Documentation checkpoint report

Fields: Mode; scope; source revisions; files changed/reused; decisions; actual checks; limitations; open blockers; approval status; next action.

Review gate: Report exact evidence and preserve unrelated files.
