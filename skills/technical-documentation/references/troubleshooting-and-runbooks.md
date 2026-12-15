# Troubleshooting and runbooks

Start with observable symptom, affected environment/version, scope and safe initial checks. Provide a decision tree of likely causes supported by evidence, diagnostics, expected outputs, next actions and escalation conditions. Separate diagnosis from remediation. Include least-privilege read-only commands before any write and specify working directory, access and risk. Avoid assuming administrative rights.

For incidents record severity, service impact, timeline, owner and evidence; redact logs. For each corrective action state authorization, prerequisites, backup or rollback requirements and verification. Avoid unsafe copy-paste commands for production resets, deletes, secret rotation, DNS or restores. If escalation is required, stop and identify responsible owner; do not bypass a failure or claim resolution without testing.

Keep runbooks versioned and reviewed after incidents. Distinguish a suggested diagnosis from confirmed root cause. Include communication and recovery references with appropriate access. Acceptance: operators can collect safe evidence, recognize stop conditions and verify recovery without exposing secrets or triggering unapproved changes.
