# Reusable security audit templates

Copy only applicable records into the canonical project documentation or approved restricted evidence store. These are field schemas, not completed reports. Replace values with actual evidence; unresolved fields remain explicitly unknown, blocked or N/A with rationale. Do not put raw secrets or personal data into any record.

## 1. Audit scope and authorization (SEC-SCOPE)
| Field | Record |
| --- | --- |
| Owner / approval source | Accountable person; exact permitted action and expiry |
| Target | Repository, revision, environment, asset IDs |
| Methods | Read-only, local scan, sandbox control test; explicitly approved limits |
| Exclusions | Out-of-scope assets, data, actions, providers |
| Budget / stop rules | Requests, concurrency, time, spend; stop conditions |
| Evidence | Restricted storage, redaction, retention, audience |
| Escalation | Approved private incident contact |

## 2. Asset and data-flow inventory
`Asset ID | owner | environment | data class | entry point | source → destination | identity | trust boundary | expected control | evidence | review state`

## 3. Threat model record
`THR-ID | asset | actor | precondition | unwanted outcome | existing control | proposed mitigation | realistic impact | owner | verification | residual risk`

## 4. Standards/control coverage matrix
`CTRL-ID | versioned ASVS/OWASP mapping if verified | applicable? reason | asset | expected control | evidence type | PASS/FAIL/BLOCKED/NOT RUN/N/A | finding IDs | reviewer | revision`

## 5. Permission and tenant matrix
`Actor/tenant fixture | resource/tenant fixture | action | expected allow/deny | applicable state | enforcement point | observed result | data/side effect assertion | evidence`
Include guest, member, owner, revoked member, admin and worker only when applicable. Positive cases are mandatory for legitimate access.

## 6. Security finding
```text
ID: SEC-###
Title:
Severity: P0/P1/P2/P3/P4
Confidence: confirmed/probable/suspected
Status: OPEN/PLANNED/FIXED-NOT VERIFIED/VERIFIED/FALSE POSITIVE/RISK ACCEPTED/BLOCKED
Asset/environment/revision:
Affected file and lines (if available):
Control and expected outcome:
Observed outcome and sanitized evidence reference:
Prerequisites and realistic impact:
Verified standard/CWE mapping (or unmapped):
Optional CVSS v4.0 vector, rationale, calculator reference:
Recommended mitigation and alternatives:
Owner and acceptance tests:
Residual risk / approval reference:
```

## 7. Redacted credential finding
`SEC-ID | credential type | file/line or artifact | exposure interval | affected environment | redacted evidence pointer | owner | suspected/confirmed exposure | containment recommendation | rotation authorization | verification state`
Never include a raw secret, bearer URL, token hash intended for reuse or a request to test a real credential.

## 8. Dependency and SBOM record
`Ecosystem | resolved package/version | dependency path | scope | advisory ID/source/date | affected range | reachability evidence | fixed version | compatibility constraints | disposition | verification`
Attach approved SBOM format/version and artifact revision if generated.

## 9. Tool execution ledger
`Tool/version/config | authorization | target | exact sanitized command or method | network/data transfer policy | start/end UTC | exit status | results | artifact pointer | gaps`
Do not invent a command if a manual review was used.

## 10. Security test case
`SEC-TC-ID | requirement/finding | environment | synthetic fixture | preconditions | safe steps | expected control and allowed outcome | actual outcome | state assertion | PASS/FAIL/BLOCKED/NOT RUN/N/A | evidence | revision`

## 11. False-positive disposition
`Signal ID | scanner/version | claimed weakness | reviewed data flow | actual control | reachability/prerequisite evidence | rationale | reviewer | revisit trigger`
Do not suppress scanner output automatically.

## 12. Remediation plan and approval
`Finding IDs | root cause | options | selected change | files/contracts/data affected | design/function impact | dependencies | staged rollout | regression tests | safe rollback | residual risk | docs revision | approval source/status`
Separate live actions and Git permissions.

## 13. Fix verification record
`SEC-ID | baseline | changed revision | approved scope | relevant positive/negative cases | scan result | functional regression results | actual environment | artifact | FIXED-NOT VERIFIED/VERIFIED/BLOCKED | remaining limitations`

## 14. Risk acceptance register
`Risk ID | affected asset | severity/confidence | business impact | compensating controls | accountable owner | explicit decision | expiry/review date | trigger for reconsideration | follow-up`
Agent cannot accept on the owner's behalf.

## 15. Privacy/data handling record
`Data category | purpose | owner | storage/transfer | recipient | access policy | retention/deletion | approved use | evidence | gaps`
Keep only schema/classification, never customer records.

## 16. Incident and recovery timeline
`Incident ID | UTC timestamp | observed fact/action | asset | authorized actor | restricted evidence reference | containment decision | recovery check | unresolved concern`
Include escalation contact, owners and post-incident corrective actions. Avoid exposing sensitive artifacts.

## 17. Final security audit report
```text
Executive summary and release recommendation:
Scope, owner authorization, exact revision and date:
Methods and environment:
Coverage counts by control status:
Confirmed/probable/suspected findings by P0-P4:
Prioritized findings (IDs and sanitized evidence):
Excluded, blocked and unreviewed assets:
Approved remediation and actually changed files:
Actual test results, static vs runtime vs mocked evidence:
Residual risk and owner decisions:
Documentation paths updated:
Next safe action and required approvals:
```
Never report a numeric security grade or broad certification unless a separate defined and verified assessment supports it; default to scoped evidence and limitations.
