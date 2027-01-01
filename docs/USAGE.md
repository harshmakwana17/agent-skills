# Using CoreKit

Install a skill using the [installation guide](INSTALLATION.md) before relying on automatic activation. You can also instruct a compatible agent to read a local skill explicitly. Skill instructions do not themselves grant new permissions or override higher-priority rules.

## Vibe Coding examples

### New project - plan first

```text
Use the vibe-coding skill in PLAN mode. Understand the product requirements, create the required documentation baseline, and prepare an implementation plan. Stop before application code until I approve the baseline and plan.
```

### Existing project - focused implementation

```text
Use the vibe-coding skill. Inspect the current codebase and existing documentation. Implement only the authorized feature, preserve existing functionality and UI, and follow the documentation, Git, and verification gates. Report blockers before expanding scope.
```

### Debugging

```text
Use the vibe-coding skill in DEBUG mode. Expected behavior: [describe]. Actual behavior: [describe]. Error: [paste sanitized error]. Reproduce the issue, find the root cause, propose a minimal fix, and verify with regression tests when authorized.
```

### Read-only review

```text
Use the vibe-coding skill in AUDIT mode. Review the requested area, report evidence and risks, and do not modify files.
```

### Refactoring and release readiness

```text
Use the vibe-coding skill in REFACTOR mode. Preserve approved behavior and public interfaces. Review the plan, run relevant tests, and report the diff.
```

```text
Use the vibe-coding skill in RELEASE mode for readiness checks only. Report build, test, smoke-check and rollback readiness. Do not deploy, publish, or push without explicit authorization.
```

## Expected completion report

Request a summary, affected files, decisions, actual test results, security considerations, Git status, blockers, and the next safe action. Never treat a generated report as independent proof; inspect the diff and verification evidence.

## Combining skills

Use only approved and relevant skills. Define a primary skill and any supporting skills, resolve conflicting rules before affected work, and preserve existing approval and security boundaries. Future skills listed in the roadmap are not installed capabilities.
