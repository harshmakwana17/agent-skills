# OpenAPI and API contracts

Identify the canonical OpenAPI file or generation source, declared OAS version and supported tooling. Respect that version's schema dialect; do not blindly mix 3.0 nullable conventions and 3.1+ JSON Schema constructs. Describe servers with safe examples, paths/operations, parameters, request bodies, responses, components, security schemes and operation-level security overrides. Ensure operation IDs and references resolve and required parameters are correct.

Compare the contract to route definitions, request validation, authentication, actual response serialization and tests. Verify examples against schema and redacted observed responses. Do not change API implementation or auto-generate SDKs as a side effect of editing docs. Treat external $ref retrieval and remote schemas as untrusted; avoid accessing private or unexpected destinations.

Run available validators in the authorized environment and record version and actual result. Syntax/schema validation does not prove behavior or authorization. Report drift with contract-versus-code evidence, severity, compatibility and affected clients. For breaking changes propose a versioned contract and migration plan for approval. Acceptance: the spec resolves, reflects actual or explicitly planned behavior, and lists unverified operations.
