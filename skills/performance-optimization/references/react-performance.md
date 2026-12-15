# React Performance

## Identify real render bottlenecks
Inspect installed React version and compiler configuration; do not assume React Compiler or automatic memoization is enabled. Use React DevTools Profiler/Profiler API where supported, noting profiling overhead and dev Strict Mode behavior. Measure actual render/commit cost, interaction latency and component update reasons in an appropriate profiling build. Compare production user behavior separately. Render count alone is not evidence of a slow interface.

## Strategy
- Trace state ownership and subscriptions. Move state closer to consumers where appropriate; avoid passing broad frequently changing context when targeted subscription can preserve contracts. Preserve component identity, keys, input focus, state, controlled values and effects. Changing component position/type or key can reset state.
- Use memoization only for measured expensive repeated calculations or meaningful stable props; evaluate reference identity, dependency correctness and actual overhead. `useMemo`, `useCallback` and `memo` are performance tools, not correctness requirements. Avoid stale closures and custom comparison functions that skip necessary updates.
- Separate urgent input state from expensive nonurgent rendering; evaluate transitions/deferred values where supported and appropriate. Preserve input responsiveness, cancellation, error/loading states, accessibility and ordering. Do not defer security/payment decisions or critical state correctness.
- For large lists, measure list size and actual work. Consider server pagination, windowing or incremental rendering only with approved UX; ensure keyboard navigation, focus, find/search, scroll restoration, selection, variable heights and screen-reader behavior remain correct.
- Use route/component splitting for expensive optional UI (editor, preview, charts) without changing public rendered HTML. Do not create lazy boundaries that cause layout shifts, flash of hidden content or loss of focus. Review prefetch tradeoffs.

## Verification
Record interaction trace, before/after commit durations, render causes, input latency and memory across repeated actions. Verify state persistence, navigation, hydration, effect cleanup, visual baseline, keyboard and responsiveness. Respect approved style guide and component API. Do not refactor unrelated components or add dependency solely on assumption. See [nextjs-and-rendering-optimization.md](nextjs-and-rendering-optimization.md).
