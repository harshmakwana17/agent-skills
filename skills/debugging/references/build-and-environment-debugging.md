# Build and environment debugging

## Establish parity
Identify repository revision, dirty files, working directory, platform/shell, runtime version, package manager, lockfile, workspace, build command, build output and actual deployment environment. Inspect scripts before execution: install/build/test hooks can perform side effects. Compare variable names and presence in build vs runtime, not secret values. Check case-sensitive paths, line endings, platform-specific binaries, path aliases, module resolution, ESM/CJS, transpiler versions and generated assets. Use installed tools and approved dependency versions.

## Investigate failures
- Compilation: find first actionable error, exact source and config; do not silence TypeScript or lint globally.
- Dependency resolution: inspect manifest/lockfile consistency, peer requirements and package manager version. Don't delete lockfiles or install latest dependencies as a generic fix. Propose scoped dependency change only if causal evidence and approval exist.
- Local vs hosting: compare runtime, base directory, environment scopes, output routing, CDN/cache, public assets and build logs. Verify target project/account and branch. Reproduce approved production build locally or in staging; a dev server pass is insufficient.
- Deployment routing: compare direct navigation, refresh, 404, SSR/SSG output, rewrites and auth boundaries. Preserve public metadata and protected routes. Never add a universal fallback that masks missing paths or exposes private content.

## Verify
Record exact command, exit status, relevant redacted logs and artifact paths. Check actual serving environment, browser and user journeys separately. Do not claim deployment success from local build. No hosting setting changes, preview deployments, production deployments, secret updates or dependency upgrades without appropriate approval.
