# Deployment and infrastructure documentation

Read deployment config, build commands, environment definitions, infrastructure declarations and approved release workflow. Record environment boundaries, build artifacts, deployment triggers, domain/DNS/TLS dependencies, cache behavior, secrets ownership and release approvals. Distinguish preview/staging/production and actual hosting capabilities; confirm platform/version before documenting commands. Never assume a merge has no production effect.

For React hybrid SSG/CSR explain public route output, hydration checks, routing fallback, real 404, static asset cache and SEO metadata verification. For database migrations and DNS changes include backups, compatibility, email record protection, rollback risks and required authorization. Document operational health checks, monitoring and incident contacts using safe references. Do not expose environment values, private hostnames or recovery credentials.

Record deployment status only from verified releases. A successful build does not prove production availability; a backup is not proof of restoration. Never deploy, change DNS, provision resources or activate CI/CD from docs-only scope. Acceptance: release operators have a safe, evidence-grounded runbook with explicit prerequisites, stop conditions and approval gates.
