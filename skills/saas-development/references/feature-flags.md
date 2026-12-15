# Feature Flags

## Purpose and prerequisites
Define flag owner, scope, default, expiry and rollout policy. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Evaluate server-side for protected behavior; distinguish rollout from entitlements; ensure safe fallback; remove stale flags after approval; audit changes.

## Example acceptance scenario
Feature flag enables UI but user lacks entitlement; server still denies action.

## Deliverables and verification
Flag register, rollout criteria and kill-switch test. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.


