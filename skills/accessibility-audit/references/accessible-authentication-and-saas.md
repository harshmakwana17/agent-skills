# Accessible authentication and SaaS journeys

Audit complete registration, login, verification, MFA/passkeys, recovery, logout, session timeout, protected navigation, billing, data CRUD and administration where present. Use approved synthetic accounts for each role; never weaken authentication, authorization, RLS, subscription enforcement or rate limits. Record exclusions and blocked external provider flows.

WCAG 2.2 3.3.8 AA: avoid cognitive function tests in authentication unless allowed alternative, assistance or specific exception applies. Support password managers, copy/paste, appropriate autocomplete and usable MFA/OTP entry; assess the entire process including fallback and recovery. CAPTCHA alternatives need meaningful accessibility and security review. Do not claim every CAPTCHA automatically violates the criterion or bypass the security control. Ensure session timeout warning and extension where 2.2.1 applies; verify applicable security/essential exceptions.

Dashboard: accessible navigation, headings, filter/search names and result updates, keyboard actions, meaningful table headers, empty/error/loading states, readable status indicators, accessible confirmation and undo where applicable. For virtualized lists/tables ensure usable item discovery, focus and access to all data via supported alternative if needed.

Editor: preserve keyboard access, discoverable shortcuts and exit mechanism, accessible status messages, error locations and alternative actions for drag controls. Preview iframe/canvas needs appropriate name and access to essential task outcomes; do not loosen sandboxing. Test real editor/AT combination instead of assuming a package is accessible. Billing: named plan options, price/currency/interval, errors, review/confirmation, cancellation and accessible third-party checkout. Use provider sandbox only with permission, not live charges.

Verify task completion for each role, keyboard, actual AT, zoom and recovery. Accessibility barriers from third parties remain part of the journey; document vendor dependency and options, never falsely pass or silently exclude it. See [forms](forms-and-validation.md) and [keyboard](keyboard-navigation.md).
