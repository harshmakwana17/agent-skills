# SaaS product management

Identify self-serve versus sales-led model, user/buyer/admin roles, workspace/tenant boundaries, plans and core recurring job. Map acquisition, signup, verification, onboarding, first value, adoption, billing, support, renewal, cancellation and export/deletion. Define ownership transfer, invites, seat removal, role changes and tenant isolation as product requirements; server authorization must not depend on UI.

Specify entitlements, quota measurement, reset periods, billing states, trusted webhook events, recovery and reconciliation. Example: failed payment enters approved grace period; behavior after grace, access to prior data and renewal require explicit rules. Consider idempotency and out-of-order events with engineering. Keep sandbox and live payments/data separate. Never infer payment success from a client callback alone.

For SaaS with public marketing and protected tools, coordinate Technical SEO: approved Hybrid React SSG public pages and CSR app routes where applicable, native framework alternatives as approved, no private content in build artifacts or sitemap. Preserve UI, editors, animation, auth and existing features. Define availability, latency, support, auditability, backups, privacy, accessibility and portability requirements with owners.

Output SaaS lifecycle map, role/entitlement matrix, activation outcome, metric plan, failure cases and delivery dependencies. SaaS Development skill owns architecture implementation, not this planning skill.
