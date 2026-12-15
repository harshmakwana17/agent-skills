# API documentation

Inventory routes, controllers, middleware, validators, schemas, integration tests and approved contracts. For each endpoint record method/path, version, purpose, auth scheme, required scopes, content type, path/query/header/body parameters, required versus optional fields, validation, examples and actual response/error statuses. Document pagination, ordering, filtering, idempotency, rate limits and retry semantics only when supported. Separate public and internal endpoints.

For GraphQL inspect schema, resolvers and authorization; document types, operations, variables, nullability, errors and pagination. For webhooks record event types, payload version, signature verification, replay protection, delivery/retry behavior and idempotency. Never expose signing secrets. Use sandbox or mocks for tests; live mutations, load testing and real payments require separate authorization.

Compare examples against validators and contract tests. Do not invent 200/201 outcomes or rate limits; unknown behavior is TBD or blocked. For breaking changes identify affected consumers and migration paths before revising the approved contract. Deliver an endpoint inventory and verification status per operation. Acceptance: consumers can construct a valid request and understand failure cases without relying on fabricated behavior.
