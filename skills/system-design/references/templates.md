# System design templates
## Design brief
```text
Business objective / users / critical journeys:
Functional requirements / non-goals:
NFR targets and measurement windows:
Current system and approved constraints:
Traffic / storage / budget assumptions:
External dependencies and trust boundaries:
Unknowns and approval gates:
```
## Architecture proposal
```text
Summary and recommendation
Context / container diagrams
Critical flow sequence diagrams
Component responsibilities and interfaces
Data model, ownership and consistency
Capacity and cost scenarios
Alternatives and decision rationale
Security, reliability, SLOs and recovery
Deployment, migration and rollback
Risks, open questions and verification plan
```
## ADR
```text
Status / date / owner:
Context and requirements:
Options and evidence:
Decision and trade-offs:
Consequences / migration / revisit trigger:
Approval status:
```
## Capacity worksheet
| Metric | Low | Base | High | Units | Source/assumption |
|---|---|---|---|---|---|
## API contract
| Endpoint/event | Input/output | Authz | Invariant | Error/retry | Version |
|---|---|---|---|---|---|
## Failure matrix
| Failure | User impact | Detection | Mitigation | Recovery | Test evidence |
|---|---|---|---|---|---|
## Traceability
| Requirement | Design component | Acceptance criterion | Verification status |
|---|---|---|---|
