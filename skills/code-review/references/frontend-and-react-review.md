# Frontend and React review

Confirm React version, framework, router, compiler configuration and rendering model. Use installed versions and official guidance rather than assumptions about current defaults.

## Component and state review
- Check render purity, hook invocation order, mutation of props/state, stable list keys, effect dependencies, stale closures, cleanup of subscriptions and async races. Distinguish intentional derived values from duplicated state; do not automatically move calculations into effects.
- Trace forms: actual label/name, controlled state, validation, server errors, duplicate submission, cancellation, disabled/loading behavior, focus, keyboard and persisted success. Network failure must not be reported as confirmed success. Check optimistic update rollback/reconciliation for uncertain outcomes.
- Review data fetching ownership, stale request cancellation or result guards, cache identity/scope, invalidation and tenant/user changes. Avoid reporting ordinary background refresh as a bug unless user-facing behavior is affected.
- Verify real components are shared across approved consumers; inspect component API, variants, defaults and conditional rendering. Verify existing pages, mobile interactions and approved visual states remain unchanged.
- Review browser events, media queries, observers, timers and async cleanup on route change. Development Strict Mode can reveal missing cleanup; double invocation in development alone is not proof of a production duplicate effect.

## React performance
Unnecessary rendering is a hypothesis until measured. Use React Profiler or equivalent when authorized, compare the same workload, inspect expensive calculations and effect-driven loops. Do not blanket-add `memo`, `useMemo`, `useCallback`, global state or lazy imports. Consider compiler/runtime support and overhead. Measure interaction latency and correctness after any approved fix.

## Verification examples
Rapidly navigate away from an in-flight fetch, then back with a different ID: old data must not overwrite current data. Reorder editable list items: input state should follow the correct entity. Remount component with subscription: only intended subscription remains active. Check loading/error/empty/success and restricted states with synthetic data. Record browser/viewport and actual results or NOT RUN.
