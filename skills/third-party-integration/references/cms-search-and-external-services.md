# CMS, search and additional external services

## CMS and search
For Webflow CMS API, Sanity, Contentful, Strapi or another CMS, inspect supported API/plan, published vs draft content, locale, schema, reference fields, pagination and assets. Preserve existing slugs and redirects; never publish or delete live content without scope. Validate rich text and sanitize rendering. Use preview auth for draft content. For Algolia, Meilisearch or Typesense, define index mapping, stable IDs, source of truth, tenant access filters, search/facet limits, index freshness and deletion propagation. Never expose administrative search keys; use scoped search credentials where supported or trusted server filter enforcement. Test private search isolation and index rebuild/rollback.

## Maps and scheduling
For Google Maps or Mapbox, restrict public keys to supported origins/APIs, keep server keys private, document geocoding/caching licensing constraints, location privacy and usage costs. Do not track precise location without approved purpose and consent. For Calendly/Cal.com confirm availability authority, time zones, daylight saving, booking state, cancellations, callbacks and access. A booking UI success does not prove confirmed appointment; reconcile provider state. No actual bookings without explicit action authorization.

## Realtime and monitoring
For Pusher, Ably or Supabase Realtime, authorize channel membership server-side, constrain subscription scope, handle disconnect/reconnect, sequence gaps and resync. Never use guess-resistant channel names as access control. For Sentry, Datadog or OpenTelemetry, redact secrets and sensitive identifiers at source; restrict sampling, retention and export destinations, and avoid logging full provider payloads. Use error metrics to drive approved alert thresholds and operational response.

## Bot protection
For Cloudflare Turnstile or reCAPTCHA verify challenge result server-side using documented API, expected action/site where supported, expiry and replay semantics. Bot proof is not user identity or authorization. Use accessible failure/retry and approved fallback policy. Do not bypass checks in production to pass tests.

For each category validate actual official docs and installed versions, record supported capabilities and constraints, and test only the approved integration path. No MCP or Webflow Designer dependency is required for this skill.
