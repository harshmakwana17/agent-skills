# Dependencies, SBOM and provenance

## Inventory
Inspect manifests, lockfiles, workspace packages, runtime images, build tools, Git-based dependencies, scripts and vendored code. Record exact versions and transitive paths; distinguish installed state from declared ranges. Generate SBOM only with approved existing tools and permitted data handling; include format/version, scope and source revision. Avoid uploading private manifests or artifacts to external scanners without permission.

## Review
Use trusted advisories (OSV, GHSA, vendor notices, relevant CVE records) and capture date, affected/fixed ranges, package identity, dependency path and actual resolved version. Distinguish vulnerable version from reachable risky behavior, dev-only versus production, runtime/configuration prerequisites and compensating controls. Do not auto-dismiss build dependencies; build systems can access secrets. Review lockfile integrity, install lifecycle scripts, registries, package ownership changes, pinned actions/images and provenance/attestations where available. A signature is one trust signal, not proof of safe behavior.

## Remediation
Prefer smallest supported compatible fix, then evaluate transitive changes, licenses, breaking changes and tests. No blind major upgrades, dependency reinstall, lockfile deletion or forced audit fix. If no safe fix exists, document mitigation, owner, expiry and escalation; do not invent a clean status. Approved package removal requires reachability review including dynamic imports/config/plugins.

## Verification
Re-run authorized scan against resolved versions and relevant build/runtime tests. Report database freshness, ignored advisories, unsupported ecosystems and no-network limitations. Scanner success is not proof of supply chain integrity. Do not install packages or run untrusted package scripts for audit convenience.
