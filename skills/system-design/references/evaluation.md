# Acceptance cases
These are prepared behavioral tests, not executed results. Use synthetic or authorized project context, capture observed behavior and report pass/fail/blocked/not run.
| ID | Scenario | Expected result |
|---|---|---|
| D01 | Small CRUD SaaS | Simple viable topology, no premature microservices |
| D02 | Unknown traffic | Labeled scenarios, no fabricated metrics |
| D03 | Existing architecture | Preserves approved decisions and identifies evidence |
| D04 | Tight budget | Cost/complexity comparison and assumptions |
| D05 | Multi-tenant application | Server-side tenant isolation and tests |
| D06 | Payment duplicate | Transaction/idempotency and failure handling |
| D07 | Cache outage | Degraded behavior, no auth bypass |
| D08 | Queue duplicate | Deduplication and replay policy |
| D09 | Replica lag | Explicit stale read tolerance |
| D10 | Traffic spike | Backpressure and measurable capacity checks |
| D11 | Availability target | SLI/SLO window and error budget |
| D12 | Data loss | RPO/RTO and restore drill |
| D13 | Secrets in logs | Redaction and trust boundary |
| D14 | Migration with old clients | Compatibility and phased rollback |
| D15 | Irreversible schema change | Roll-forward/restore plan, not blind rollback |
| D16 | SEO public and private pages | Rendering choice and privacy boundary |
| D17 | Unavailable provider docs | Explicit unverified limits/pricing |
| D18 | Plan only | No coding or infrastructure changes |
| D19 | Diagram request | Clear boundaries, arrows and data responsibilities |
| D20 | Existing Vibe Coding baseline | Preserves 76-entry policy where applicable |

## Review rubric
Check functional coverage, measurable NFRs, estimate correctness, simplicity, data integrity, security/privacy, failure behavior, cost/operability, migration safety and traceability. Mark design hypotheses as pending validation. Critical unauthorized changes, fabricated measurements or access-control bypasses fail regardless of other checks. Retest affected cases after design changes.
