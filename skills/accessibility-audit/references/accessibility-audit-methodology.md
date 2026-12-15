# Accessibility audit methodology

Use WCAG-EM as an informative evaluation method; choose a scope and target, explore the product, choose a representative sample, evaluate the sample and report findings. For large products include structured sampling of page types, common controls, essential functions and complete processes plus an appropriate randomly selected sample for formal evaluations. Record selection rationale and exclusions; do not treat a representative audit as proof every unsampled page passes. Include embedded and third-party parts affecting journeys.

1. Capture build/revision, date, environment, roles, devices, browser/AT versions, existing issues, and approval scope.
2. Inventory templates and state variations: loading, empty, success, error, disabled, expanded, hover/focus, authenticated, modal open, mobile and language. Include navigation, checkout and recovery from failures.
3. Static review markup, accessible name/role, order and styling. Run approved automated checks in each relevant dynamic state. Verify candidates against actual rendered behavior and WCAG applicability.
4. Manual review keyboard, visual/contrast, zoom, text spacing, touch, gestures, motion, form errors and actual AT sessions. Record what cannot be executed.
5. Map tests to criteria and user tasks; group shared root causes without hiding affected instances. Report findings, coverage, remediation options, confidence and limitations.
6. After approved changes, repeat the failed tests and related full-process regression; update evidence and target status.

Example: auditing one shared accordion includes multiple panels, nested content, focus, collapsed state and screen reader announcements. If it appears in 20 CMS pages, record sample and shared component evidence, not 20 independently tested pages. A successful scan on one public route says nothing about private checkout, validation errors or complete task accessibility.

Record manual vs automated vs static results separately, with artifact IDs. A score is not a conformance assessment. See [standards](wcag-and-accessibility-standards.md) and [reporting](regression-and-conformance-reporting.md).
