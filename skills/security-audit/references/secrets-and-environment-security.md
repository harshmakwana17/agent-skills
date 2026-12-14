# Credential inventory and exposure response

## Review
Inventory variable names, secret owner, environment, consumer, scope, rotation and provisioning mechanism. Distinguish public configuration (publishable identifiers) from private credentials. Review local ignore rules, staged diff, history (only authorized), build output, source maps, logs, CI artifacts, error responses, AI context and third-party exports. Inspect secret scanning output in redacted mode; record file/line, type, confidence and restricted evidence reference, never value. Check output before displaying tool data. No raw environment dumps.

Use approved secret store, narrowly scoped credentials, workload identities/short-lived tokens where supported, separate test/production and secure injection. Ensure sensitive values are not baked into client code or container layers. `.env.example` contains placeholders only. Validate required configuration without logging it. Assess credential access and lifecycle; avoid sharing across projects or users.

## Suspected exposure
Do not use or transmit a real credential to verify it. Stop unnecessary reproduction, report privately to owner, record exposure window and likely affected assets. Recommend containment, replacement/rotation, revocation and activity review through approved incident process. Removing a line or commit does not invalidate a leaked credential. Coordinate staged rotation and consumers; history rewriting is disruptive and separately authorized, never a default fix.

## Verification
Use fake nonfunctional placeholder patterns or tool-provided synthetic fixtures to test detection and redaction. Confirm current artifacts no longer contain exposed patterns through safe review; live rotation/revocation proof comes from authorized owner/provider evidence. Do not claim historical cleanup or full secret coverage without evidence.
