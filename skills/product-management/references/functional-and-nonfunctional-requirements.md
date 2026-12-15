# Functional and nonfunctional requirements

Functional requirements describe what the product does; nonfunctional requirements describe measurable quality and constraints. Document actor, trigger, input, output, state transition, permissions, failure paths and data side effects. Do not specify invented performance thresholds or compliance certifications.

NFR categories: security, privacy, accessibility, performance, reliability, scalability, interoperability, maintainability, localization, observability, portability, recovery and cost. Every applicable NFR needs metric, workload/context, threshold, measurement method, owner and evidence. Example proposed performance requirement: p95 save latency below 500 ms under an approved workload and environment; threshold requires owner/engineering confirmation. Accessibility target WCAG 2.2 AA is a recommended default for applicable web products, not proof of conformance.

Record constraints separately: approved brand, platform, hosting, budget, legal obligations and existing architecture. For security and privacy specify allowed roles/data lifecycle rather than relying on hidden UI. Include negative authorization tests and retention/export/deletion outcomes. Non-applicable categories require reason.

Map FR/NFR to goals and acceptance checks; distinguish acceptance criteria from implementation details and global Definition of Done. Resolve conflicting requirements (e.g. low latency versus complex processing) through options and explicit trade-offs. Return updated requirement matrix and blockers.
