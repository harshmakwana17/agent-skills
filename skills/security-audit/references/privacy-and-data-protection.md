# Data minimization and privacy review

## Data map
Inventory personal/sensitive data categories, collection purpose, data source, user/tenant owner, storage, processing, vendor recipients, location/transfer constraints, access, retention and deletion. Identify unnecessary fields and privileges. Review logs, analytics events, screenshots, support exports, AI context and caches as possible secondary disclosure. Avoid collecting real records for audit; inspect schemas and synthetic examples.

## Controls
Review transport and at-rest protections, key ownership, scoped access, consent/choice where required, retention jobs, deletion workflows, backup expiration and export authorization. Distinguish de-identification from true anonymity; avoid retaining raw IDs or sensitive content in telemetry. Consent state must affect actual tracking behavior; do not assume a banner suffices. Map third-party subprocessors and data use based on verified contractual/technical evidence. Avoid sending sensitive data to external AI or scanners without approval and necessity.

## Verification
Use synthetic account data to test access/export/delete workflows, redacted logs, analytics consent state and retention behavior in isolated environments. Do not delete real customer records. Document backup retention caveats and provider-specific limitations. Review user-facing policy consistency and refer jurisdiction-specific legal requirements to qualified advisers rather than claim compliance.

## Outputs
Document data classification and privacy risk in existing SECURITY, INTEGRATIONS, ASSETS and relevant requirements. Use restricted evidence storage, owner-approved retention, sanitized summaries and least-privilege sharing. Do not publish sensitive audit artifacts.
