# ORM, drivers and data access ownership

Confirm approved language, engine/version, driver/ORM and migration authority. Prisma, Drizzle, TypeORM, SQLAlchemy, Django ORM, Mongoose, native SQL and SDKs have different semantics; consult installed-version docs. Do not install or switch ORM without approval. Keep one authoritative migration history and clearly separate generated client/schema artifacts from canonical business specifications. Preserve existing repository style rather than force new abstractions.

- Parameterize data values; allowlist dynamic identifiers, sort columns and query operators. Do not concatenate untrusted SQL, use arbitrary raw query strings or pass untrusted JSON filters to document DB APIs. ORM does not automatically prevent unsafe raw queries or mass assignment.
- Map allowed fields explicitly. Derive actor/tenant from trusted context; enforce authorization before access and at durable boundary where supported. Return only approved projections; avoid accidental serialization of secrets, hashes or unrelated records.
- Keep transactions scoped to one approved unit; pass the same transaction context to participating repositories. Do not silently open independent transactions. Define conflict/timeout mapping and retries by error class. Check affected-row counts.
- Set pool and connection lifecycle for actual runtime (serverless, long-lived, edge, worker). Close clients on shutdown as appropriate; do not create a new pool per request. Verify connection limits and pooling modes.
- Prevent N+1 via appropriate batching/joins/loading; test query counts and memory on representative data. Avoid eager-loading entire graphs. Align nullable fields, enums, precision, date serialization and API errors with shared contracts.
- Use typed schemas plus runtime validation; verify actual DB constraints with tests. A type check or ORM-generated relationship is not proof of deployed constraints.

## Integration handoff
Share schema revision, migration dependencies, generated-client steps, transaction boundary, error contract, authorized query shapes and fixtures with Backend/API/Full Stack. Coordinate backward compatibility with old clients. For WordPress use supported database APIs and migration/version patterns; for Webflow use approved native CMS/API capabilities rather than direct database assumptions. No external deployment, dependency upgrade or schema changes from an audit alone.
