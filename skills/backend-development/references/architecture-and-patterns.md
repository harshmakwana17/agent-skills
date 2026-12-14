# Architecture and patterns

Default to the simplest architecture fitting the approved constraints. Modular monolith is a useful proposal when domain boundaries and deployment simplicity matter; a single module may suffice for a small service. Distributed services add failure modes, network latency, ownership, versioning and operations burden. Serverless changes state, timeouts, connection pooling, filesystem and background task assumptions. Document why a pattern is selected, not just its label.

Example feature-oriented layout (adapt to framework and existing repository):
```text
src/
  config/
  modules/
    projects/
      routes.ts
      validation.ts
      controller.ts
      service.ts
      repository.ts
      policy.ts
  middleware/
  database/
  integrations/
  jobs/
  app.ts
  server.ts
tests/
```
Transport adapters parse input and map response; policies evaluate authority; application services coordinate use cases and transaction boundaries; domain rules enforce invariants; repositories/clients implement persistence and provider access. Avoid a pass-through layer with no benefit. Do not put business policies exclusively in controllers or client UI. Keep dependencies directional and avoid circular modules; favor explicit composition and testable injection at IO boundaries. Make error translation consistent and avoid duplicating validation/business rules across entry points.

Specify for every module: owner, requirement IDs, public contract, dependencies, data ownership, permissions, invariants, error/failure modes, tests, migration and observability. For shared types, treat external input as untrusted regardless of compile-time types. Do not share server secrets or private entities with frontend bundles.

Validate configuration on startup (or approved serverless initialization), separate test and production, manage lifecycle of connection pools and clients. Avoid process-memory assumptions across replicas or cold starts. Handle graceful shutdown: stop accepting work, drain bounded in-flight operations, close resources; use platform-supported mechanisms. For deployment, document version compatibility, rollback and readiness checks; no actual deploy without authorization.
