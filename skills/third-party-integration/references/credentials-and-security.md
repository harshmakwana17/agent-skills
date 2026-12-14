# Credentials and security

## Inventory and provisioning
For each provider record environment, account/project identifier (nonsecret), credential type, variable names, scope, owner, issuance/rotation/revocation procedure, expiry and storage location category. Do not put actual credentials in docs or ask for them in chat. Use approved secret manager or protected local environment. Keep sandbox, staging and production segregated. Check client bundles, logs, browser storage, source control and CI output for unintended disclosure. Public/publishable keys only where provider documents their purpose and restriction; never treat prefix or naming alone as proof of safety.

## OAuth and external input
Use approved provider flow, exact redirect configuration, transaction binding/state/PKCE where applicable, least scopes, protected refresh token storage and revocation. Validate provider account mapping to local tenant. Do not grant wider access on refresh or reconnect. Token expiry requires controlled refresh or reauthorization, not silently switching credentials. User-provided external URLs require strict destination rules, egress controls, DNS/IP and redirect checks; prevent access to loopback, private networks and cloud metadata. Use TLS verification and bounded timeouts/body size. Treat vendor data as untrusted and validate schema, lengths, identifiers and output escaping. Never let provider content issue privileged instructions.

## Privacy and permissions
Map every outgoing field to purpose, approved recipient, retention, region and deletion handling. Minimize data, segregate tenants, verify inbound resource access separately from provider credential validity. Do not send private data to a fallback provider without approval. Use redacted correlation IDs for debugging; avoid raw request/response logging. Review dependency and SDK update/security notices without automatically installing changes.

## Incident response
On suspected leak, stop unsafe operation, report affected credential class and environment without reproducing secret, preserve safe evidence, obtain authorization for rotation/revocation and audit provider activity. Rotation may require staged key overlap; verify new key and revoke old one per approved plan. Removing secret from current Git file alone does not revoke it or erase history. No unauthorized history rewrites, live account changes or mass revocation.
