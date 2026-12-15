# Reusable DevOps templates

Copy only applicable templates into approved existing canonical documents; replace every placeholder with actual evidence or mark TBD/BLOCKED/N/A with rationale. Never include secret values. A filled template is not execution or approval. Use exact environment and immutable IDs. Approval is a real recorded owner decision, not a checkbox set by the agent.

## T01 — Release scope contract
Project / owner / account ID / repository / base and head SHA / target environment / domains / change window / budget / allowed operations / excluded actions / owner approval reference / trigger implications / material constraints / outstanding blockers.

## T02 — Environment inventory
| Environment | Account/project | Revision | App URL | DB/storage identity | Auth/payment/mail mode | Access | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |

## T03 — Variable boundary matrix
| Name only | Environment | Build/runtime | Public/server-only/secret | Consumer | Required | Owner | Verified? |
| --- | --- | --- | --- | --- | --- | --- | --- |
Record approved public exposure and missing variables without values.

## T04 — Git and deployment trigger map
| Event/branch | Workflow/provider | Destination environment | Credential scope | Automatic/manual | Required approval | Observed evidence |
| --- | --- | --- | --- | --- | --- | --- |
Include merge/push/tag/cron/hooks and downstream services.

## T05 — Build and artifact manifest
Commit SHA / dirty state / lockfile digest / runtime and package manager / install and build command / root/output / environment fingerprint (no secrets) / artifact digest and ID / provenance / scan results / retained rollback artifact / build status / timestamp.

## T06 — Platform selection and change plan
Existing provider and reason to retain / candidate alternatives / requirements / region/runtime/data constraints / feature availability / cost estimates and date / operational burden / migration risk / approved choice / recovery path.

## T07 — Pipeline review
| Stage | Trigger | Commands | Permissions | Secrets scope | Artifact | Gate/evidence | Failure behavior |
| --- | --- | --- | --- | --- | --- | --- | --- |
Record untrusted PR isolation, pinned dependencies, concurrency, approval and cost limits.

## T08 — Preview and staging report
Target ID / preview URL / candidate SHA / build ID / environment differences / isolated data and integrations / access and index policy / test matrix link / blocked checks / approved exceptions / owner sign-off.

## T09 — DNS change and rollback
| Zone | Record name/type | Before value (redact private token) | Proposed | TTL/proxy | Reason | Rollback | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
Record registrar/authoritative NS, DNSSEC/CAA/TLS dependencies and change authorization. Maintain full secure rollback snapshot separately.

## T10 — Email continuity matrix
| Address/alias | Provider | Record type or route | Baseline status | Expected post-change | Test destination | Actual evidence |
| --- | --- | --- | --- | --- | --- | --- |
Cover MX, SPF, DKIM, DMARC, forwarding and separate outbound service; redact sensitive destination details.

## T11 — Database migration plan
Engine and target ID / schema before-after / migration checksum / additive/destructive / lock/size/capacity estimate / old-new compatibility / backup ID and restore test / RPO/RTO / backfill batching and checkpoints / integrity checks / apply authority / abort and reconciliation / forward-fix or rollback decision.

## T12 — IaC plan review
Workspace/backend/account / provider and module versions / plan digest / state revision / resource create-update-replace-delete counts / IAM/network diff / sensitive-state handling / cost diff / blockers / approval / verification and rollback.

## T13 — Container and workload manifest
Image digest / registry / runtime architecture / base image digest / nonroot and secret mount evidence / health probes / resource limits / storage ownership / deployment strategy / target context/namespace / rollout gates / prior compatible image.

## T14 — Production go/no-go
| Gate | Required evidence | Actual status | Owner | Decision |
| --- | --- | --- | --- | --- |
Include exact candidate, approvals, tests, data migration, verified restore, rollback, DNS/email, security, monitoring, budget and stop conditions. Any failed or blocked critical gate is NO GO.

## T15 — Rollout plan
Strategy / traffic stages / observation windows and sample requirement / baseline / thresholds / concurrent release controls / operator / action at each gate / pause/rollback authority / cost and capacity / current schema compatibility / actual deployment ID.

## T16 — Smoke test matrix
| Case ID | Environment/URL | Preconditions | Safe action | Expected | Observed | Status | Evidence/time |
| --- | --- | --- | --- | --- | --- | --- | --- |
Use synthetic test data; cover public/private routes, UI, auth, payments, email, API, database, SEO, accessibility, animation and telemetry. Record cleanup if authorized.

## T17 — Telemetry and SLO register
| Service | SLI definition/denominator | SLO/window | Source | Baseline | Gate/alert | Owner/runbook | Coverage |
| --- | --- | --- | --- | --- | --- | --- | --- |
Document sample count, exclusions, error budget, privacy and retention. No fabricated metrics.

## T18 — Cost and capacity review
| Resource | Current usage/cost | Proposed usage/cost range | Source/date | Risk | Budget | Approval | Actual outcome |
| --- | --- | --- | --- | --- | --- | --- | --- |
Include egress, backups, build minutes, logs, API spend and scaling limits.

## T19 — Recovery runbook
Trigger / incident owner / stop rollout / known-good artifact / current schema/config compatibility / external effects / backup and restore target / RPO/RTO / action authority / step-by-step recovery / validation / reconciliation / escalation if blocked.

## T20 — Incident timeline and postmortem
| Timestamp/timezone | Observed signal | Impact | Action/authority | Evidence | Owner |
| --- | --- | --- | --- | --- | --- |
Add confirmed cause vs hypothesis, detection gap, recovery duration, data impact, corrective action, verification criteria and owner. No blame or unsupported causal claims.

## T21 — Final release report
Project/environment / approval and change window / source SHA / build ID / deploy ID / exact actions / changed paths / migrations and DNS diff / pre/post verification / observed health / open findings by severity and confidence / rollback status / remaining risks and owners / docs updated / explicitly not performed. Distinguish READY, DEPLOYED and VERIFIED.
