# Server-side input, business rules and injection prevention

## Review
Inventory input sources (body, query, headers, cookies, files, queue messages, provider responses) and sensitive sinks (SQL, shell, templates, path resolution, serializers, outbound requests). Validate type, length, range and allowed values at trusted server boundaries. Prefer parameterized database queries, structured library APIs and safe serializers. Avoid constructing commands or query identifiers from untrusted strings; allowlist identifiers where necessary. Resolve files within an approved root and account for symlink and archive behavior. Avoid parsing untrusted objects into privileged types or merging arbitrary properties into configuration.

## Business integrity
Enforce state transitions, amount/ownership checks, invariants and limits server-side. Never rely on client UI or request fields for privileged decisions. Use atomic transactions or appropriate locking/uniqueness constraints where concurrent requests can violate invariants. Reject invalid state without side effects; return stable error contracts that do not leak stack traces, internal paths or secrets. Fail closed for sensitive operations; distinguish unavailable authorization service from permission granted.

## Verification
Trace dataflow and existing parameter binding. Use benign malformed values, oversized synthetic input within budget, invalid enum and duplicate test requests against isolated data; assert rejection and unchanged state. Review outbound fetch restrictions with API reference. Do not execute destructive injection strings or shell commands from user data. Report source-level gaps separately from runtime-confirmed failures.

## Remediation
Prefer narrow validation and safe APIs over brittle blacklist regex. Preserve legitimate inputs and existing contracts unless change approved. Add positive and negative regression assertions and route complex debugging to Debugging skill.
