# Subscription access, quotas and entitlements

## Separate concepts
Identity identifies a user; role permits operations; entitlement grants product capabilities or usage under plan rules. An authenticated admin is not automatically paid, and a paying member is not an admin. Workspace subscription may belong to a tenant rather than an individual. Define approved billing owner, roles authorized to manage billing, seat limits, usage counters, resource ownership and downgrade behavior.

## Plan matrix (example only)
| Feature | Free | Pro | Admin role |
| --- | --- | --- | --- |
| Basic projects | Approved quota | Approved quota | No automatic entitlement |
| Premium export | Not granted | Granted if role permits | Explicit plan or override policy |
| User administration | Not a plan feature | Not a plan feature | Scoped permission |

Record feature IDs, subject (user/tenant), plan/version, limits, units, period, grace/cancellation rules, effective times and grandfathering. Do not invent numeric quotas or assume a provider status maps directly to access. Define separate pending, active, trial, overdue, cancelled, expired and refunded outcomes only if supported and required.

## Authoritative access updates
Coordinate Backend/API/Third-Party Integration for billing. Validate signed provider events using current provider SDK and required raw request format. Validate environment, merchant/account, event and subscription/customer mapping; use durable event uniqueness and idempotent updates. Deal with delayed or out-of-order events through version/state rules or authoritative provider reconciliation. Do not grant paid access from browser success redirect or untrusted client flags. Return a pending state until verified. A webhook acknowledgment must not falsely imply business processing succeeded; use approved durable processing/retry contract.

## Quotas and enforcement
Enforce capability and resource permissions on trusted server for every relevant operation. UI indicators and upgrade prompts are not enforcement. Use atomic counter/constraint or equivalent concurrency-safe design; define reservation/release on failed operations, idempotency, period reset and overage policy. Scope usage to correct tenant and measure trusted server-side events. Do not trust client usage counts. Decide behavior for existing data on downgrade (read-only, export, limited actions etc.) rather than deleting it. Support reconciliation when billing service is unavailable; deny or apply approved bounded grace, never unlimited access from unknown state.

## Verification
Test role allowed + entitlement allowed, role denied + entitlement allowed, role allowed + entitlement denied, unknown billing state, forged success screen, duplicate/out-of-order verified event, wrong tenant mapping, concurrent quota race, plan downgrade, cancellation and recovery. Use sandbox provider events only unless explicitly authorized. Record data and access state before/after. Do not make actual charges or change live subscriptions in testing.
