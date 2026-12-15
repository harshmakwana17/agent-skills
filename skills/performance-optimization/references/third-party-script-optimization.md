# Third-Party Script Optimization

Inventory analytics, consent manager, tag manager, chat, embeds, maps, tracking, payment, security, fonts and external animation libraries. Record business owner, purpose, required events, consent category, origin, script loading behavior, timing, transfer, main-thread cost, failure mode, dependencies and current version. Use actual network initiator and trace evidence; do not remove a vendor solely because it is slow.

## Approach
- Separate critical from optional and consent-gated scripts. Preserve approved consent flow, event semantics, conversions, payment/security initialization and accessibility. Delay nonessential scripts only after approval and ensure required event queue/order and failure handling. Respect documented async/defer/module ordering; dynamic loading can miss early events or duplicate them. Check route changes in SPAs.
- Avoid duplicate tags, scripts or SDK instances where verified, not blindly remove. Consolidate only with owner approval. Use native provider loading strategy or facade for optional embeds when approved, with accessible activation and clear fallback. Lazy-loading a map/chat must not remove required functionality.
- Measure vendor execution and network cost, not just transfer; test slow/failing third-party with local mocks distinctly labeled. Avoid unapproved calls to paid APIs, live forms or analytics during synthetic runs. Keep CSP, integrity and allowlist constraints intact.
- Consider self-hosting only if license, update/security responsibility and vendor contract allow it. Do not introduce unsupported copy of payment/security scripts or proxy personal data without permission. Preconnect only necessary origins and consider privacy.

## Verification
Test consent accepted/denied/withdrawn, initial load and SPA route transitions, exact event counts and payload schema in sandbox, checkout, bot protection, failure fallback and privacy. Report analytics changes, cost, latency and execution savings separately. If owner cannot approve removal/delay, preserve script and propose other improvements. No external submission of private trace data.
