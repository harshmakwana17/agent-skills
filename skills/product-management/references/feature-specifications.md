# Feature specifications

Create a focused spec for each approved/proposed capability: feature ID, goal, user segment, current behavior, proposed behavior, scope/non-scope, prerequisites, states, rules, permissions, data and integration contracts, UI/accessibility, telemetry, acceptance tests, dependencies, risk and rollout/rollback considerations.

Define lifecycle/state transitions. Example draft export flow: idle → generating → ready or failed → retry/cancel. Clarify whether retries are idempotent, whether files expire, who can download, whether background work continues, and what is charged. Document timeout, duplicate event, concurrent edit and offline behavior. Do not infer billing or security rules.

Compare current and proposed behavior; protect existing features and customer commitments. If deprecation is required, propose migration, notice, compatibility and recovery with separate approval. Preserve design, animations, accessibility, SEO and auth unless a specific approved change is necessary.

Trace feature to PRD, design, API, database, tests and metrics. Include decision table for conditions with overlapping rules. Flag feasibility review and unanswered critical questions. Implementation is not authorized by a draft spec; require approved revision plus delivery plan.
