# Cloud IAM, deployment and infrastructure controls

## Inventory
Map hosting environments, domains, TLS termination, service accounts, network ingress/egress, databases, buckets, edge functions, queues, secret store and monitoring. Review infrastructure-as-code and actual configuration separately. Verify allowed administrative roles, narrow IAM grants, workload identities, environment isolation and provider access. Avoid broad permissions and public access except intentional documented routes/assets. Use secure transport and approved private connectivity where needed.

Inspect deployment environment variables by name/scope, build artifacts, public logs, source maps, cache rules, headers, debug endpoints, error pages and preview deployment access. Check sensitive response caching and service boundaries. CSP, HSTS and other headers must match deployment topology and rollout impact; HSTS subdomain/preload changes require domain-wide review and explicit approval. Review backup, rollback, monitoring, alert ownership, retention and incident runbooks.

## Verification
Use existing authorized config views and redacted screenshots. Validate local/staging build artifacts and approved harmless response checks, not internet-wide discovery or aggressive scans. Confirm identity/permission matrix and isolation using synthetic resources. Mark missing cloud access as BLOCKED; IaC alone does not establish deployed settings. No live IAM change, public bucket creation, domain/DNS change, paid resource provisioning or deploy without authorization.

## Handoff
Deployment & DevOps and Third-Party Integration own approved changes. Plan staged rollout, cost impact, health checks, reversibility and legitimate traffic preservation. Do not weaken network or authorization rules as a troubleshooting shortcut.
