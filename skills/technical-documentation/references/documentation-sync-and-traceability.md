# Documentation sync and traceability

Compare the approved baseline, current code/diff, contracts, tests, generated files and release evidence. Map changed paths to affected documents and requirement IDs. For API changes review contract, auth and examples; schema changes review ERD/migrations; UI changes review components/user guides; configuration changes review setup and deployment; feature changes review PRD, tests and changelog. Preserve canonical sources and update only authorized affected docs.

Classify differences as actual-state drift, intended requirement change, bug, missing evidence or unrelated change. Update verified actual-state records within scope; never rewrite normative requirements to hide failed implementation. For material changes prepare a proposed revision and impact assessment, obtain reapproval, then promote the baseline. Do not fix application code unless separately authorized.

Maintain a trace matrix: requirement, approved revision, implementation path, test ID/status, related document, evidence and owner. Record unresolved discrepancies and blocked checks. For generated docs regenerate only with permission and validate diff. Acceptance: every affected document is updated, explicitly unchanged with reason, or blocked with owner; no silent contract changes.
