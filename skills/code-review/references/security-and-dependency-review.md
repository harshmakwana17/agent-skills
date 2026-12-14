# Security and dependency review

## Threat-aware source review
Use OWASP secure code review guidance and the relevant project's threat model. Identify trust boundaries, identities, data classifications and externally reachable operations. Inspect authentication/session lifecycle, per-operation and per-resource authorization, role and entitlement separation, tenant isolation, input and output handling, XSS/injection, CSRF, SSRF, file uploads, redirect allowlists, cryptography, secrets, logs, rate limits and third-party response validation. Trace data from source to sensitive sink and inspect actual defenses before raising a finding.

Look beyond frontend route guards: verify direct API calls, server actions, internal jobs, privileged database SDKs, exports and caches. Check signed webhook handling and idempotency. Passwords, OTPs, raw tokens, production credentials and personal records must never be included in a report. If a secret is found, record location/type and recommend immediate authorized rotation/revocation and incident handling; do not print the value or rewrite history unasked.

## Dependency review
Inspect manifest, resolved lockfile, actual installed version and environment. Verify vulnerability advisory IDs, affected ranges, exploit preconditions and reachable context with authoritative advisories. Distinguish potential risk from confirmed vulnerable deployment; a dependency being old is not itself a vulnerability. Check license restrictions, unused packages, maintenance and supply chain risk, lifecycle scripts and transitive changes. Do not execute install/upgrade/audit-fix automatically. A read-only audit may contact a registry or expose dependency metadata; inspect and obtain necessary authorization. No secrets in logs.

## Safe verification
Static review is not a penetration test or certification. Use only authorized isolated environments, synthetic users and bounded negative tests. Never probe real tenants, bypass production controls or use live financial operations to prove a concern. Report unavailable advisory databases or scanners as BLOCKED/NOT RUN. Route deep verification to Security Audit and Authentication & Authorization. Report high-impact unresolved uncertainty as release risk.
