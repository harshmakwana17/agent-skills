# Documentation quality and validation

Validate in layers: inventory and canonical paths; Markdown and metadata; local links/anchors; renderer; technical accuracy; security/privacy; traceability; audience usability; approval status. Inspect actual source and examples; verify commands against manifests and schemas. Check accessibility: headings, descriptive links, text alternatives, table headers and readable presentation. Verify target-specific rendering rather than treating Markdown syntax as sufficient.

Use installed linters, link checkers, schema validators and documentation builds when authorized. External link verification may require network access; do not send private URLs or tokens to third parties. Distinguish static inspection, executed commands, rendered review and behavioral verification. Record exact tool version, command, environment, status and evidence; unavailable tools are blocked/not run, never passed.

Prioritize findings by impact: secret exposure, unsafe commands and incorrect auth/data contracts are critical; broken setup or misleading requirements high; style lower unless it changes meaning. Provide path/line, evidence, recommendation, owner and retest. Acceptance: no unresolved critical issues in a readiness recommendation, and all unexecuted checks clearly listed.
