# Evidence-led methodology and tool selection

## Method
Start from data flows and trust boundaries, then trace controls from entry point through server enforcement to storage, queues and providers. Build a risk-based control matrix mapped to actual requirements. Inspect both code and deployed configuration when authorized; one does not prove the other. Compare current revision to a known baseline and distinguish inherited risk from introduced regression.

Review first; use installed tools only where appropriate and scoped. Semgrep/CodeQL can support static analysis; Gitleaks detects credential patterns; OSV-Scanner, npm audit, pip-audit and Dependency-Check assess known advisories; Trivy can inspect approved images and config. ZAP may support separately authorized isolated web testing; prefer passive inspection and targeted benign control assertions. No generic active scanning against live services. Dependabot/hosted features require settings authorization. Verify tool version, local vs uploaded data, licensing, output redaction, network behavior, config and resource consumption before execution.

## Triage
For each signal, establish affected code/version, reachable flow, trust boundary, prerequisite and impact. Independently check source and constraints. Distinguish confirmed control failure, suspected risk and hardening. A scanner exit code is not proof of exploitable behavior; a clean scan is not proof of safety. Do not dismiss a finding solely because a scanner is silent. Use minimal synthetic test fixtures, not real private data.

## Outputs
Record coverage, tool/command version, exit status, timestamp, target revision, sanitized artifacts, limitations, finding IDs and next decisions. Separate static, mocked, local-real, staging and production configuration evidence. Missing access means BLOCKED/NOT VERIFIED. Re-run only relevant checks after approved remediation; use Software Testing for broader regressions.
