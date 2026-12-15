# Discovery and Performance Scope

## Intake and boundary
Read the approved project documents, current revision, existing tests, deployment architecture and package versions. Ask only unanswered decisions that materially affect the audit. Determine whether the user wants a diagnosis, benchmark, improvement plan or approved implementation. An audit request does not authorize fixes, third-party transfers or a load test.

| Decision | Evidence or question |
| --- | --- |
| Objective | Which journey feels slow: landing, navigation, interaction, editor, checkout, API or background work? What business outcome matters? |
| Target | Exact routes, build revision, local/staging/prod boundary, owned services and allowed test accounts. |
| Technology | Runtime, framework/router, package manager, rendering architecture, database, CDN, media and animation stack/version. |
| UX contract | Existing UI screenshots, interactions, timeline, touch, keyboard, fonts, video, scene quality, accessibility and breakpoints. |
| Workload | Representative data sizes, concurrency, traffic region, device classes, network, cold/warm cache and authenticated state. |
| Budget | Route-specific speed/resource targets, infrastructure cost ceiling, acceptable measurement variance. |
| Permissions | Allowed tools, execution, network traffic, provider actions, synthetic fixtures, output destinations and stop conditions. |

Map landing pages, CMS listings/detail, authenticated dashboards and heavy editors separately. Do not extrapolate homepage results to an entire app. For a Webflow project identify actual Designer/published/staging capabilities and access; preview results do not establish live performance. Prefer native optimizations where appropriate, verify custom scripts and CMS behavior. For a project with Client-First only enforce it if selected. Do not introduce a new naming system or font to optimize loading.

## Baseline preservation
Capture approved page HTML and metadata, layout and responsive states, key screenshots, animation event/scroll sequence, navigation, keyboard behavior, auth/entitlement rules, API response contracts, data consistency and current failing tests. Record gaps as unknown; avoid presenting assumptions as requirements. Any changes to these contracts require explicit approval. Use the existing documentation registry, not a second set of project docs.

## Permissions and stop conditions
Source inspection is distinct from execution. Inspect existing scripts before running; a build can run hooks, a profiler can expose private content, a network test can incur costs. Prefer an isolated production-equivalent local build and synthetic data. Never submit private URLs or traces externally without consent. Stop if testing accesses real user data, creates real payments, exceeds approved traffic/cost, or causes service instability. Record missing access/tools as BLOCKED and offer an evidence plan.

Deliver a scope matrix, approved measurement protocol, protected behavior list and unknowns. Use [templates.md](templates.md) for reusable records.
