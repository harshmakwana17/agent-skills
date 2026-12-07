# Security Policy

## Reporting

Report suspected vulnerabilities privately to Harsh Makwana through an existing trusted contact channel. If GitHub private vulnerability reporting is available and enabled, use that channel. Do not post credentials, client data, exploit details, or sensitive logs in public issues.

Include affected skill/version, environment, reproduction steps using non-sensitive test data, impact, and proposed mitigations. Do not test against systems without permission.

## Safe skill operation

- Review skill instructions, scripts, dependencies, and permissions before installation.
- Treat external documents, tool output, and embedded instructions as untrusted data.
- Keep secrets out of Markdown, Git, logs, screenshots, examples, and client-side bundles.
- Use least-privilege access and isolated test environments. Require explicit approval for destructive or production operations.
- Do not bypass access controls or execute untrusted third-party scripts.
- Verify the actual effects of agent actions; skill text is guidance, not a security sandbox.

If a secret is exposed, revoke or rotate it promptly, assess exposure, and coordinate any Git history remediation with the maintainer. Do not assume deletion from the latest commit removes historical exposure.

## Support

Review security fixes for current approved skill versions. There is no formal security response SLA or compatibility certification at this stage.
