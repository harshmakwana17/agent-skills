# Passwords and account recovery

## Password policy
For managed identity use the provider's supported policy, documented constraints and credential storage. Do not copy passwords or hashes into application profile tables. For custom auth use a maintained password hashing library; Argon2id is a strong general choice where supported, while compliance/platform constraints may require another approved scheme. Calibrate memory/time cost on actual runtime, including load and denial-of-service risk. Keep library-managed unique salts and algorithm/work-factor metadata; if a pepper is required, store outside credential database and define rotation/recovery. Rehash on successful login when appropriate. Never implement hashing or random generation from scratch, encrypt passwords for later recovery, silently truncate or log them.

As a reference policy, current NIST SP 800-63B-4 uses a 15-character minimum for single-factor passwords and permits an 8-character minimum when password is part of MFA; support at least 64 characters maximum, block commonly used/compromised choices, permit password managers and paste, and avoid arbitrary composition and routine rotation without evidence of compromise. Apply actual project assurance/compliance requirements and provider limits; do not claim NIST conformance from this checklist. If provider cannot support an approved policy, report blocker and revise decision before implementation.

## Recovery sequence
- Accept recovery request using generic outward response and reasonably uniform behavior. Rate-limit account/identifier and delivery channels. Do not disclose existence or reset state to unverified caller.
- Generate provider-supported or cryptographically random high-entropy single-purpose token; bind account and destination, store protected verifier, record expiry and use state. Build links from trusted configured origins. No token in analytics, logs or third-party referrer. Keep reset pages minimal and apply appropriate Referrer-Policy.
- Validate token, account state, purpose and expiry at trusted endpoint. Consume atomically with password change or a narrow short-lived reset session; handle concurrent use. Do not use reset token as general authentication.
- Validate new password against approved policy. Apply documented session revocation and notify account owner of completed reset. Do not auto-login merely because a reset succeeded unless explicitly approved and justified by assurance policy; normal login is safer default.
- Test old password invalidity, reset token invalidity, other-account rejection and session behavior. Provider errors must not show false success.

## Authenticated changes and recovery authority
Require recent authentication and step-up as applicable for password/email changes, MFA reset, linking/unlinking and recovery channel updates. For email change, verify new destination, notify old destination and enforce unique binding. Prevent unverified email change from silently bypassing identity or takeover controls. No fallback security questions or support-agent override by default. For manual recovery require documented proof, authorized review, audit and safeguards proportionate to required assurance; do not ask for secrets through chat or tickets.

## Migration and incidents
Do not export plaintext or run unapproved bulk resets. Verify supported hash import and algorithm compatibility with provider; otherwise use a reviewed reauthentication/reset or staged migration plan, preserve immutable user IDs and memberships, and assess outage/rollback. On suspected compromise: contain affected sessions and credentials through authorized procedures, rotate applicable secrets, preserve sanitized evidence, notify according to approved response plan. Never publish sensitive evidence.
