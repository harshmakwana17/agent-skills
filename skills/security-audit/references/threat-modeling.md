# Threat modeling and trust boundaries

## Inventory and flows
Identify protected assets (identity, customer data, source code, payments, secrets, availability), actors (guest, member, admin, service, worker, vendor, agent), entry points (routes, uploads, webhooks, queues, preview frames) and data stores. Draw a data-flow diagram with direction, data class, protocol, identity and boundary. Include browser/server, tenant boundaries, service-to-service, CI, provider, RAG and agent tool boundaries. Record assumptions separately from verified facts.

## Analysis
Use STRIDE as a prompt, not a mechanical score: impersonation, unauthorized modification, missing accountability, disclosure, availability failure and privilege elevation. Also consider business workflow misuse, cost abuse, unsafe defaults, stale permissions, confused deputy behavior and concurrency. For each threat specify asset, actor, precondition, unwanted outcome, current control, missing control, owner and safe verification. Prioritize by realistic impact and reachability. Link to finding only when evidence supports it.

## Design review
Identify a server-side enforcement point for every protected action. Prefer least privilege, deny-by-default, validated input, narrow service credentials, protected transport, bounded resource use, auditable changes and safe failure. Avoid one control as the entire defense. Document residual risks, compensating controls and dependencies. Use diagrams and permission matrices from [templates.md](templates.md).

## Maintenance
Revisit after role changes, new integrations, data class changes, public endpoints, provider migrations or new agent actions. Threat modeling is prospective, not proof of a vulnerability. No active testing implied.
