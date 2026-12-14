# Analytics and tracking

Use approved GA4, GTM, PostHog, Plausible or equivalent; confirm project purpose, regions, consent requirements, data ownership, retention and cost. Do not equate a provider's privacy features with blanket legal compliance. Ask owner for applicable policy and jurisdiction-specific review when needed.

## Event contract
Document event name, trigger, actor/tenant scope, allowed properties and types, purpose, consent category, deduplication key, source (browser/server), destination, retention and acceptance test. Prefer an allowlist of properties; avoid emails, auth tokens, payment details, private URLs, prompts or free-form sensitive content. Scrub path/query parameters and referrers. Pseudonymous identifiers are not necessarily anonymous; restrict correlation. Separate operational telemetry from marketing analytics.

## Implementation
Initialize only approved tags under documented consent policy; account for script load order and withdrawal. Do not load unapproved advertising pixels through tag manager. In SPAs track intended navigation once; avoid double counting automatic page views and manual events. Assign unique conversion intent and define provider dedupe behavior for client/server sends. Do not treat client-only purchase event as financial authority; payment state comes from verified server records. Respect privacy and browser limitations; do not circumvent consent or blocker choices.

## Verification and governance
Use authorized debug/test property or local interception with synthetic data. Verify no prohibited fields appear in network payloads, blocked consent categories do not send when required, withdrawal works, navigation and conversion fire once, tenant identifiers remain scoped and failures don't break UI. Inspect tag manager configuration and version only with permission. Publishing tags, collecting production data and altering consent settings require separate authorization. Record observed event evidence and known gaps (ad blockers, delayed reports, sampling). Avoid claiming exact attribution or revenue equivalence without reconciliation.
