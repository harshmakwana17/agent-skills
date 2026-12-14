# Discovery and provider selection

## Interview sequence
Inspect approved decisions, current package versions, service contracts, environment names and existing integration inventory. Ask only unresolved choices. Use stable IDs like INT-Q-01 and link answers to requirements. An unanswered decision blocks only the affected phase; record why an unrelated service is N/A.

| Round | Questions to resolve |
| --- | --- |
| Purpose | Which user journey needs an external service? What is the expected outcome and failure state? |
| Fit | Existing provider/account? Runtime, regions, currency, platform limits, required features, portability? |
| Data | Which fields, data subjects, sensitivity, recipient, retention and deletion? Tenant boundary? |
| Economics | Estimated usage, free/paid preference, price units, overage and approved maximum spend? |
| Operations | Sandbox, credentials, webhooks, availability target, support owner, recovery and migration? |
| Authorization | Who can configure, test, send, charge, refund, export, activate or revoke? |

For each provider option record official capability URL, verification date, supported account/region, SDK/runtime fit, plan-dependent features, cost formula and assumptions, known limitations, portability, security, recommendation and decision status. Do not quote stale prices as current. Distinguish a provider's dashboard spending notification from a hard cap. Confirm tax and merchant-of-record responsibilities separately for payments. Confirm approved data processing regions and contractual requirements; do not infer compliance from a marketing page.

## Example decision
For a SaaS transactional email feature, compare existing provider reuse against Resend and SES only if compatible. Compare sending volume, verified sender domain, sandbox limitations, delivery events, rate limits, operational burden and migration. Ask which provider and monthly cap are approved. Do not create accounts or change DNS during selection.

## Gate
Update INTEGRATIONS, SECURITY, ENV, DEPENDENCIES, ARCHITECTURE, API, PERFORMANCE, TESTING and affected requirements; include provider versions, open decisions and phased plan. Stop before implementation until the relevant documentation revision and implementation plan are approved. No external activation from that approval alone.
