# Documentation versioning and lifecycle

Identify product versions, release policy, document owner and source revision. Track document states (Draft, Review, Approved, Current, Superseded, Archived) separately from product deployment status. Use established document revision convention; do not apply semantic versioning to every document unless required. Link approval to exact revision and scope. Distinguish current, historical and preview documentation clearly.

Set review triggers: API/schema changes, new feature, dependency or platform version change, incidents, release, security findings and owner-requested updates. Maintain dates based on actual edits and reviews; avoid fake review history. For versioned public docs indicate supported versions and migration path. Do not remove older documentation or redirect URLs without approval; propose archival and link continuity.

Use Docs-as-Code with focused diffs and review, preserving dirty work and separate Git permissions. For generated artifacts record source and regeneration tool version. Acceptance: readers know which revision applies, historical decisions remain traceable, and stale documents have owners and corrective actions.
