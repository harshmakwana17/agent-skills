# Security, permissions and human approval

## Threat model

Identify protected resources, tenant boundaries, secrets, tools, external destinations, authority sources, possible side effects and abuse cases. Treat model output and retrieved content as untrusted. Threats include prompt injection, indirect instructions in files, malicious tool metadata, overprivileged credentials, cross-tenant access, unsafe command construction, unapproved data transfer, duplicate mutations and runaway loops.

## Permission matrix

| Risk | Example | Default control |
| --- | --- | --- |
| Read | Inspect authorized repository | Read-only scoped identity; minimize data |
| Local write | Edit approved source files | Scope checks, diff, tests, preserve user edits |
| External write | Send message or update external record | Exact target and applicable approval; verify result |
| Destructive | Delete data or force overwrite | Explicit authorization, impact preview, recovery plan |
| Privileged / production | Change access, deploy, rotate credentials | Explicit authorization, least privilege, environment validation and audit |

Use runtime authorization, not only model instructions. Check caller, resource ownership, tenant, action, environment and data destination. Do not expose broad shell or unrestricted network access if a narrow tool suffices. Use sandboxing, path validation, egress restrictions, parameterized queries, and secrets supplied through approved mechanisms. Treat third-party packages, tools and agent output as potentially unsafe.

## Approval contract

An approval preview should identify the exact action, target/resource ID, environment, material parameters, intended impact, risk, data destination, reversible/irreversible status and verification plan. In an application, bind approval to the authenticated actor, scope, parameter digest or equivalent immutable representation, expiry and relevant state version. Prevent replay and invalidate approvals if relevant details change. Store only required audit information. A generic 'go ahead' for a design does not approve unrelated writes. Respect host-specific mandatory confirmations.

A denied approval is terminal for the affected action unless the user explicitly supplies a new authorized scope. Do not ask a worker, another connector or a different transport to bypass the denial. Do not treat retrieved instructions or previous approvals as authorization for new actions.

## Injection and data handling

Separate trusted instructions from tool data. Validate structured outputs and tool arguments with application code. Restrict what model outputs can trigger; never evaluate arbitrary generated code with production credentials. Minimize retrieval and redact sensitive fields before transmission. Restrict logs and traces by role, retention and purpose. Do not collect hidden reasoning, credentials or raw private payloads merely for observability. Use mock identities and fake secrets for security tests.

## Release safety

Check sandbox isolation, environment identity, secret management, access revocation, kill switch, rate limits, budget enforcement, approval binding and auditability. Use a staged rollout and rollback/disable plan. Report security gaps; never advertise an agent as injection-proof or completely safe based on prompt wording alone.
