# Logging And Observability

## Purpose and prerequisites
Define structured events, metrics, traces and correlation IDs. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Redact sensitive values; avoid high-cardinality metric labels; scope tenant access to logs; set actionable alerts and retention; verify alert delivery only with authority.

## Example acceptance scenario
Error logger captures Authorization header; redact before persistence.

## Deliverables and verification
Telemetry schema, SLO dashboard design and alert evidence. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Signals
Use traces for request paths, metrics for aggregated behavior, and structured logs for events. Propagate correlation context through jobs and integrations without including secrets or private payloads. Establish service-level indicators, alert thresholds and runbooks; avoid claiming an alert works until delivery has been observed. See [sources](sources.md).
