# Deployment strategies

Select simplest supported approach that meets reliability and budget. Standard immutable release is often appropriate for static agency websites; rolling updates suit compatible replicated workloads; blue-green requires parallel environments and traffic switching; canary requires supported routing, meaningful telemetry and rollback controls. Feature flags separate deployment from feature exposure but add state and testing needs. No strategy guarantees zero downtime or zero data loss.

| Strategy | Precondition | Stop / recovery |
| --- | --- | --- |
| Standard | Verified artifact, recoverable prior release | Failed smoke: stop and compatible rollback |
| Rolling | Compatible old/new versions, capacity and probes | Halt rollout if unavailable replicas/errors exceed gate |
| Blue-green | Parallel capacity and shared data compatibility | Switch back only if safe; reconcile external effects |
| Canary | Traffic segmentation, baseline and gate thresholds | Halt expansion, revert traffic if authorized |
| Feature flag | Scoped flags, defaults and owner | Disable approved flag; verify data consistency |

Define explicit stages, observation window, minimum sample/traffic, SLO/latency/error gates, cost and responsible approver before action. Canary percentages are project-specific, not hard-coded universal values. Confirm database/API/client asset compatibility, session behavior, background jobs and webhooks. Prevent two schedulers from doing duplicate work. Avoid simultaneous unrelated releases. Record actual percentage/version and decision evidence; sparse traffic cannot prove safety. If gates fail stop, preserve evidence and follow recovery plan; do not automatically expand traffic or mutate flags without authorization.
