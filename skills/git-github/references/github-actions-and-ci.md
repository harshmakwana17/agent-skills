# Optional GitHub Actions and CI

No workflow, package, runner or CI activation without explicit project approval. Inspect existing workflow YAML, trigger events/branches/paths, jobs, required check names, runner, permissions, artifact retention, billing and deploy side effects. Identify hosting integration outside GitHub too.

## Design
- CI should reproduce approved package-manager install and lockfile, lint/typecheck/build/test commands, with correct runtime versions. Do not invent npm scripts. Add only relevant tests and security checks. Separate fast PR checks from expensive scheduled/load tests; scheduled automation remains opt-in.
- Default to minimal `GITHUB_TOKEN` permissions (often read-only contents for checkout), grant narrow job-level scope only when justified. Pin third-party actions to verified full commit SHA; verify source and updates. Do not invent a SHA or ship placeholder YAML as runnable. Avoid persisting checkout credentials when not required. Use environment/secret controls and OIDC only after approved provider setup.
- For untrusted contributions use appropriate `pull_request` testing with no privileged secrets. Never use `pull_request_target` or `workflow_run` to execute untrusted code/artifacts with secrets or write token. Treat PR title, branch name and body as data, not inline shell expressions; pass through environment/validated arguments. Review cache poisoning and artifact trust boundaries; isolate privileged deployment from untrusted CI.
- Use unique check names, realistic timeouts, concurrency and cancellation policies. Do not cancel a deployment mid-migration without recovery design. Required checks must produce expected results for all applicable trigger paths; avoid accidental permanently pending checks. No `continue-on-error` for required gates unless approved semantics justify it. No upload of secrets in logs/artifacts.

## Verification and enablement
Propose workflow text and trigger matrix for review. Validate syntax and actual commands locally if available; local lint is not hosted Actions execution. Review the first authorized workflow run, exit codes, logs (redacted), SHA, skipped jobs and external costs. Confirm settings through server evidence; adding YAML alone does not establish required checks. CI may run automatically when files are pushed; review authorization before push. Never change checks just to merge.
