# MFA, passkeys and passwordless authentication

## Method selection
Choose only approved methods and provider-supported capabilities. Passkeys/WebAuthn can provide phishing-resistant authentication when correctly configured. TOTP is commonly used but phishable. SMS OTP carries SIM-swap and interception risk; email links depend on mailbox security. Two steps are not automatically two independent factors. Match authentication assurance and recovery paths to risk; do not claim formal assurance levels without full applicable verification.

## Enrollment and replacement
Require authenticated user, recent proof and any required existing factor for enrollment/change. Bind enrollment to account/session, expire challenges, confirm the factor works before enabling it, and notify owner. Never log TOTP seed, QR payload, OTP or recovery codes. Encrypt/protect TOTP secrets if the application owns them. Store recovery code verifiers securely and consume atomically. Use independent recovery codes from cryptographic randomness. Do not show stored codes again; regeneration invalidates old set per policy.

## WebAuthn/passkeys
Use established server/browser libraries or managed provider. Configure RP ID, allowed origin(s), user verification policy, challenge lifetime and account binding. Verify challenge, origin, RP ID hash, signature, credential ownership and user verification requirements; use library-supported handling of counters and synchronized credentials rather than requiring monotonically increasing counter for every passkey. Do not hand-roll signature verification or assume device biometrics leave device. Support appropriate credential naming, deletion, multi-device enrollment and recovery. Reject untrusted RP/redirect origins. Test actual supported browser/device paths or mark unrun.

## OTP and magic links
Use purpose-specific, short-lived challenge with attempt and resend controls. Protect against replay, concurrent redemption, destination substitution, brute force and inbox flooding. Use fixed allowed return URLs. Do not put private data in link; avoid consuming sensitive challenge solely on link prefetch. Distinguish passwordless login from email verification. Require session and authorization checks after proof.

## Step-up and recovery
Define operations requiring fresh authentication or stronger assurance: security settings, factor replacement, credential change, elevated administration, export, billing changes or ownership transfer as approved. Bind step-up to intended action or narrow validity window; enforce on server even if UI is skipped. Recovery must not silently lower protection. Lost-factor path uses preapproved backup factors/codes or controlled identity recovery with audit. Do not bypass MFA or change live factors during debugging. Test fallback, exhausted codes and concurrent attempts.
