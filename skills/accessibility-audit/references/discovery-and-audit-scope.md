# Discovery and audit scope

Establish who authorized the audit, intended users, essential journeys, WCAG version and level, evaluation purpose, technology versions, environment, available tools, data sensitivity, target locales and supported browsers/AT. Recommend WCAG 2.2 AA unless contractual or project constraints specify otherwise. Ask whether a formal conformance evaluation, component audit, regression review or quick inspection is requested; do not imply they are equivalent. Record exact scope and explicit exclusions. Legal applicability needs separate authoritative verification.

| Intake item | Example question or evidence |
| --- | --- |
| Ownership | Which local/staging URLs and account roles are authorized? |
| Journey | Which tasks must users complete independently? |
| Target | WCAG version, level, agreement, locale and delivery requirements? |
| Devices | Keyboard-only, magnification, mobile touch and actual AT combinations? |
| Components | Shared widgets, embedded checkout, CMS, editor and motion? |
| Design | Approved tokens, branding, hover, animations, naming and responsive behavior? |
| Tool/data | Existing scanner, browser access, fixtures, private data restrictions? |
| Approval | May tests submit forms, create records or install packages? |

Read project documentation and inventory routes, roles, states and complete processes including error recovery. Use synthetic test accounts and authorized non-production environments. Do not send authenticated URLs, screenshots or private records to external scanners without approval. A public page is not blanket authorization for disruptive testing. Scope expansion, testing side effects and remediation require explicit permission. Track missing prerequisites and mark impacted tests BLOCKED or NOT RUN.

Deliver an approved scope record, target, baseline revision, routes and states, selected browser/AT matrix, test permissions, evidence storage policy and limitations. Reuse the canonical project documentation and [templates](templates.md). For a single component, avoid a broad audit unless justified and approved.
