# Architecture documentation

Read actual manifests, entry points, route registries, configuration, interfaces, deployment descriptors and approved ADRs. Identify system boundary, actors, dependencies, modules, data flows, trust boundaries and deployment environments. Separate logical architecture from physical deployment; label planned modules as planned. Show failure handling, availability assumptions and significant trade-offs. Do not infer a service exists from a package name alone.

Describe each component's responsibility, interface, source path, ownership and data sensitivity. Explain cross-cutting concerns: identity, authorization, logging, error handling, caching, accessibility, privacy and recovery as applicable. Record runtime versions only when evidenced. For Hybrid React SSG/CSR projects document public pre-render routes, interactive client-only boundaries, metadata, fallback and HTTP 404 behavior based on actual config and observations. Do not recommend architecture changes during a docs-only audit.

Use context/container/component views as needed; verify diagrams against actual interfaces. Deliver an architecture overview with current-state evidence and proposed-state differences, open risks and links to ADRs. Acceptance: a maintainer can locate the entry point and trace a representative request without exposing private infrastructure.
