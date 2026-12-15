# Saas Security

## Purpose and prerequisites
Threat-model assets, actors, trust boundaries and abuse paths. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Use least privilege, secure defaults, dependency review, secret handling, safe input/output, CSRF where applicable, outbound restrictions and audit logs; test authorized scope only.

## Example acceptance scenario
A URL import accepts internal metadata endpoint; restrict destinations and redirects.

## Deliverables and verification
Threat register, control mapping, evidence and residual risks. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Control selection
Use OWASP ASVS to map relevant controls to testable requirements; select version and assurance level based on project risk. Check object-level authorization, session handling, XSS, CSRF, SQL injection, SSRF, dependencies, encryption/key lifecycle, upload policy and supply-chain boundaries. Only test systems within authorized scope. Security review is not certification. See [sources](sources.md).
