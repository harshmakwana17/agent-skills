# Dependencies and dead code

An unused symbol report is a candidate, not authorization to delete. Dependency changes may affect runtime, build, release and external consumers. Inspect actual lockfile, workspaces and package manager. Do not install scanners or upgrade packages as a default refactor step.

## Usage investigation
- Search direct imports, reexports, dynamic imports/require, plugin registries, dependency injection, framework discovery conventions, generated code, scripts, configs, CSS/Tailwind scanning, test fixtures, public exports and external callers. Check aliases, lazy routes, feature flags, platform-specific entries and optional integrations.
- Inspect direct/peer/optional/dev dependencies, transitive use, package exports, build plugins, CLI scripts, polyfills and package side effects. A package may be used only at build time or by a plugin, even without explicit source imports.
- Review runtime coverage and telemetry only where authorized; absence during sampled execution is not proof of dead code. Public/library consumers may be outside the repository. Preserve compatibility or mark uncertain.
- Distinguish deprecated, unreachable, unused locally, externally used, feature-flagged and unknown. Record evidence and confidence. Do not remove a feature merely because a current test or screenshot does not exercise it.

## Removal plan
For each candidate, list exact files/exports/packages, supporting evidence, risk, replacement if needed, affected consumers, lockfile effect, tests and recovery. Obtain explicit approved deletion or dependency scope. Use existing package manager in a safe environment; inspect lifecycle scripts before running. No lockfile rewrite from a different package manager, blind audit fix or major upgrade. If a security vulnerability is found, route to security/dependency remediation separately.

## Verify
Inspect scoped manifest/lockfile diff, typecheck, build, production-like entrypoints, tests, dynamic routes, CSS output, optional features and package exports. Compare bundle sizes only with identical build options and tool versions. If external consumers cannot be checked, keep compatible exports or report risk. No claims of full reachability analysis from static search alone.
