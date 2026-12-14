# Authoritative references

Use current official documentation and installed versions when applying this skill. These references inform engineering guidance; they do not establish project compliance, provider plan eligibility or successful tests. Do not copy outdated snippets or expose secrets in searches. Reconfirm exact SDK APIs and security advisories during implementation. No provider is mandatory.

## Security standards and general guidance
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) — login and abuse prevention.
- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — deny by default, least privilege, per-request decisions.
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — session lifecycle and cookies.
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) — adaptive hashing and credential protection.
- [OWASP Forgot Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) — recovery controls.
- [OWASP Multifactor Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html) — factors, enrollment and recovery.
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) — risk-based application verification requirements.
- [OWASP CSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) — state-changing browser requests.
- [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html) — authenticators and assurance; apply relevant requirements, not blanket compliance claims.
- [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html) — OAuth security best current practice.
- [RFC 8725](https://www.rfc-editor.org/rfc/rfc8725.html) — JWT best current practices.
- [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html) — identity token validation and OIDC flows.
- [W3C WebAuthn](https://www.w3.org/TR/webauthn-2/) — public-key credential model; check current specification and runtime support.

## Provider and framework documentation (selection-dependent)
- [Supabase Auth](https://supabase.com/docs/guides/auth) and [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) — identity and database policy boundaries.
- [Firebase Auth](https://firebase.google.com/docs/auth) and [Firestore rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions) — client rules versus privileged server access.
- [Clerk documentation](https://clerk.com/docs) — managed identity, sessions and organizations.
- [Auth.js documentation](https://authjs.dev/) — framework integration and adapters.
- [Better Auth documentation](https://www.better-auth.com/docs) — framework, adapter and plugin configuration.
- [Auth0 documentation](https://auth0.com/docs) — federation and identity configuration.
- [Amazon Cognito documentation](https://docs.aws.amazon.com/cognito/) — AWS identity services.
- [Next.js authentication guide](https://nextjs.org/docs/app/guides/authentication) — framework-specific server/client boundaries.

## Packaging
- [Agent Skills specification](https://agentskills.io/specification) — metadata, folder structure and progressive disclosure. Host discovery/activation and behavioral compliance require separate verification.
