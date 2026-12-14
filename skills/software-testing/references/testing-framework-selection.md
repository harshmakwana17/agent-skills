# Testing framework selection

Inspect manifests, lockfile, language, runtime, existing config, package manager and available commands first. Verify version-specific official docs. Do not replace a working runner just because another is popular. Select the lowest sufficient layer plus critical cross-boundary coverage. Confirm browser binaries, OS support, local server, credentials and network access. Installation/downloads, new config, external services and CI changes require approval.

| Tool | Best fit | Limitations to record |
| --- | --- | --- |
| Vitest | Vite/JS/TS unit and integration; optional Browser Mode | DOM emulation differs from real browser; version-specific setup |
| Jest | Existing JS/TS ecosystem and unit suites | ESM, transforms and test environment need compatible setup |
| Testing Library | User-focused component tests with chosen runner | Not itself an E2E runner |
| Playwright | Multi-engine E2E, screenshots and traces | Browser binaries and environment required; WebKit is not physical Safari |
| Cypress | Existing browser/component or E2E suites | Check version-specific browser support and architecture constraints |
| Postman/Newman | Approved API collections | Inspect scripts, environments and destinations before running |
| MSW | Controlled network interception | Mock success is not real provider evidence |
| axe-core | Automated accessibility rule checks | Cannot establish full conformance |
| Lighthouse | Repeatable lab audits | Scores vary; not field Core Web Vitals |
| k6 | Authorized bounded load/API scenarios | Traffic and cost limits required; not default production test |
| Storybook | Isolated approved component stories/interactions | Stories alone do not prove integration |

For new suitable React projects propose Vitest + Testing Library + Playwright only after stack and cost approval. Python/Go/PHP/Java and other stacks may use their native test tooling. Preserve existing convention, runner and package manager. Inspect command lifecycle hooks; a test script may start Docker, reset data or contact real services. Prefer existing project scripts; use non-watch, selected scope where supported. Do not run `npx` blindly when it may fetch missing packages. Record version, command, environment and actual exit result. If unavailable, distinguish static review, manual testing and NOT RUN.

## Setup plan
Choose test paths, config, environment mapping, fixture lifecycle, isolation strategy, browser matrix and reporting formats. Propose package and lockfile changes explicitly. Keep test-only instrumentation scoped and removable. No permanent workflow automation or master library validation changes.
