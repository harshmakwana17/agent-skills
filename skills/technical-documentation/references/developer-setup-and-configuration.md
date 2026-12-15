# Developer setup and configuration

Inspect lockfiles, runtime version files, scripts, build tooling, configuration schema and existing setup docs. Record supported OS/shell, runtime versions, package manager, prerequisites and repository access requirements. Specify working directory and order of operations. Use the actual lockfile-based install and script commands rather than assuming npm, Python or Docker. Separate setup, development, test, build and preview steps.

Document environment variable names, purpose, requiredness, environment scope, source and whether public or server-only. Use placeholder values in .env.example only if authorized; never copy real secrets or expose server credentials through public prefixes. Warn before commands that modify data, install dependencies, start network services or incur costs. Include expected output and common failure recovery.

Verify commands against manifests and available tools. Only execute installs or side effects with permission. Record actual OS, command, exit status and version for executed checks; do not equate a command existing with successful execution. Acceptance: a new maintainer can follow the supported setup path with missing credentials and unavailable checks explicitly identified.
