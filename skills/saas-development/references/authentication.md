# Authentication

## Purpose and prerequisites
Select identity mechanism and session model appropriate to client and risk. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Use supported identity libraries; validate issuer/audience/expiry and OAuth state, PKCE and nonce as applicable; rotate sessions; protect recovery and MFA; avoid token leakage.

## Example acceptance scenario
Expired or wrong-audience token reaches API; reject before business logic.

## Deliverables and verification
Auth flow, token/session policy and negative tests. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## OAuth/OIDC boundary
Use authorization code with PKCE where applicable, exact redirect URI validation, state binding, and OIDC nonce checks when relevant. Validate tokens using trusted issuer configuration and approved algorithms; never treat an unverified decoded JWT as identity. Check audience, issuer, expiry and relevant claims. Do not implement password hashing or token cryptography from scratch. See RFC 9700 in [sources](sources.md).
