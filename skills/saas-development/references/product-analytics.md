# Product Analytics

## Purpose and prerequisites
Define event purpose, properties, identity and metric formulas. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Deduplicate events; distinguish users, accounts and cohorts; define periods, currency and refunds for revenue metrics; minimize PII and verify consent where applicable.

## Example acceptance scenario
Duplicate signup event inflates activation; deduplicate and reconcile denominator.

## Deliverables and verification
Event dictionary, metric formulas and data validation. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Metric definitions (choose and approve denominator)
MRR is normalized recurring revenue, excluding one-time charges; ARR is 12 × MRR when used as annualized run rate, not booked revenue. ARPU = defined revenue / eligible active users or accounts. Customer churn = lost starting customers / starting customers; CAC = attributable acquisition cost / acquired customers. Define cohort and period for activation, conversion and retention; model LTV with disclosed assumptions rather than claiming a universal formula. Keep currency, discounts and refunds consistent.
