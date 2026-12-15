# Accessibility And Localization

## Purpose and prerequisites
Set approved accessibility target and supported locales. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Test keyboard, focus, labels, contrast, reduced motion and assistive technology; format dates/currency with locale and timezone; test long strings and RTL if supported.

## Example acceptance scenario
Modal traps focus after closing; restore focus and verify keyboard behavior.

## Deliverables and verification
Accessibility matrix, locale inventory and manual evidence. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Verification target
Use WCAG 2.2 AA as the proposed target, unless the approved project requires another standard. Automated checks alone cannot demonstrate conformance. Inspect focus order and visibility, dialog escape and focus return, accessible names, error messages, zoom/reflow, contrast, authentication accessibility and reduced motion. Test keyboard and relevant assistive technology manually; record environment and limitations. See [sources](sources.md).
