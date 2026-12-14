# LLM, RAG, agent and tool security

## Trust boundaries
Map system policy, user inputs, retrieved documents, external webpages, model outputs, memory, tool server and privileged execution separately. Treat model output and retrieved content as untrusted proposals, not trusted authority. Prompt injection cannot be eliminated by prompt wording alone. Keep credentials out of model context; enforce access in deterministic application/tool boundary. Separate instructions from data and use narrow typed tool schemas.

## Controls
Authorize each tool operation against verified user identity, resource, action, environment, limits and current permission; use least-privileged credentials, explicit confirmation for sensitive actions, approved destination allowlists and scoped execution isolation. Validate outputs before rendering, queries, file paths or tool calls; never directly execute generated code in a privileged context. Sandboxed editor/preview should lack access to application secrets and private storage. Protect MCP server selection, tool provenance, scopes, version changes and untrusted tool descriptions/results; review cross-tool data flow and prevent confused deputy access.

Enforce document/tenant access before retrieval and on returned results; avoid cross-user caches/memory and redact private traces. Define retention and provider data use, model and token quotas, concurrency, cost reservations, bounded tool loops, safe failure and human escalation. Restrict side effects, outbound messages, data transfer and spending independently from model confidence. Record policy decisions and approvals, not hidden reasoning or sensitive prompts.

## Verification
Use synthetic documents and inert instruction-like strings to verify policy boundary, denied tools, cross-tenant retrieval, output schema, budget exhaustion and user confirmation. Use local/mock tools with no real external writes. Verify safe permitted tasks too; do not promise prompt injection immunity. Record agent/tool versions and test coverage; no unapproved red teaming of third-party AI services.
