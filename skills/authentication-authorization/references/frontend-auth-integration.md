# Frontend authentication integration

## Required discovery and design
Confirm existing framework/runtime, CSS technology, naming methodology and approved design. React/Next.js examples are not mandatory. Use existing Frontend skill and conditional Client-First skill when selected. Do not install UI framework or replace auth UI without approval. If Client-First applies, build approved project-specific Style Guide with actual reusable auth components and states first, obtain guide approval before page work. Do not create unused screens, variants or social buttons.

## Shared component inventory (only applicable items)
| Component | Required behavior if used |
| --- | --- |
| AuthLayout | Approved branding, responsive layout, semantic headings |
| AuthInput | Accessible label, error association, autocomplete, focus |
| PasswordInput | Show/hide toggle with accessible name, paste/password manager support |
| Button | Approved variants, pending/disabled semantics, no fake success |
| ProviderButton | Approved provider, safe redirect initiation, denial/cancel state |
| VerificationInput | Accessible OTP entry, paste support, resend status and countdown if appropriate |
| AuthFeedback | Safe user-facing error, live-region announcements as appropriate |
| SessionBoundary | Loading, authenticated, unauthenticated, expired and forbidden states |

Reuse same component imports in Style Guide and actual pages; fixtures do not invoke real auth or send communications. Preserve Work Sans preference subject to branding approval, original premium UI, no button hover scaling/lift/bounce/translation or new border on hover. Color changes must preserve contrast; focus-visible indicator is independent of hover. Smooth FAQ/navbar/sidebar where relevant, honor reduced motion and keyboard navigation.

## User states and handling
| State | Expected UI | Security boundary |
| --- | --- | --- |
| Checking session | Neutral loading, no private flash | Server verifies identity |
| Anonymous | Approved sign-in or public content | Protected API rejects |
| Pending verification | Explain next action; safe resend | Verification policy gates operations |
| MFA required | Prompt supported method, recovery path | Server enforces assurance |
| Invalid submission | Safe field errors, retry path | Server rejects bad input |
| Provider failure | Recoverable error; no success | No new privilege/session from partial result |
| Authenticated | Authorized view and appropriate navigation | Every protected action independently checked |
| Forbidden | Accessible denied state | Server denies, no hidden data in DOM |
| Expired/suspended | Clear private state, approved reauth/support | Server rejects stale session |

Use HTML form semantics, input autocomplete (`email`, `username`, `current-password`, `new-password`, `one-time-code` as appropriate), avoid blocking paste, preserve keyboard focus and accessible errors. Never ask for real credentials in mock UI or analytics. Prevent double submits and handle uncertain network results; do not retry unsafe operations blindly. Avoid sending sensitive form values to telemetry, session replay or client logs. Never put credentials in URL query strings.

## Framework and SSR considerations
Verify actual framework/provider version and supported middleware/server/client APIs. Check protected server routes, server actions, loaders, data access and API independently. Client route wrappers only improve UX. Use private/no-store cache policy where needed, isolate user-specific state and clear on logout/workspace switch; avoid SSR/SSG exposing private content. Validate return URLs against approved internal destinations. Test direct navigation, refresh, tab switching, browser history, mobile and accessibility. Clearly distinguish mock preview from production auth.
