# Browser, rendering and frontend boundaries

## Review
Trace untrusted URL params, CMS fields, markdown, rich text, SVG, imported HTML, AI output, local storage and messages into DOM rendering. Prefer framework escaping and safe text sinks; review raw HTML usage and sanitization policy for genuinely required rich content. Avoid unsafe dynamic script construction. Inspect external links, redirects, iframe permissions and postMessage origin/source/schema checks. Ensure private credentials and internal data are absent from built bundles, source maps and hydration payloads. Public identifiers are not automatically secrets.

## Controls
Review CSP in deployed context; introduce restrictive policy through staged report-only measurement then owner-approved enforcement, without broadly weakening it to fix integrations. Review frame-ancestors, Referrer-Policy, MIME sniffing protection and HTTPS. Cookie-backed mutation endpoints require appropriate CSRF defenses; CORS and SameSite are not substitutes for authorization. Review browser caches, service workers and client persistence for private pages after logout. Do not store bearer secrets unnecessarily in script-readable storage.

For editors and live previews, separate untrusted rendered content from privileged application context using a narrowly permissioned isolated origin/sandbox; do not combine capabilities that defeat the intended boundary. Validate message payloads and avoid granting preview access to credentials or privileged APIs. Preserve approved design and motion; coordinate with Frontend, GSAP and Accessibility skills.

## Safe verification
Use inert synthetic content markers in isolated tests to assert text rendering, allowed markup, message rejection and denied frame capabilities. Check compiled artifact for redacted secret patterns and inspect headers with approved access. A header's presence alone does not prove effective protection. Record browser/version and actual scope; never inject active content into third-party or live user pages.
