# Runtime validation, pagination and errors

Validate untrusted input at the transport boundary and business rules at the service boundary. Validate path IDs, query values, repeated parameters, header lengths, media type, body size, encoding, types, nullable/optional distinction, string length, number ranges, enums, nested depth, array size and unknown fields. Define coercion deliberately (e.g. string `false` must not become boolean true). Reject or strip unknown properties according to contract; always map writable fields explicitly and serialize only authorized output fields. Never trust client role, tenant, price, entitlement or timestamps that affect security/business invariants.

## Pagination and query parameters
- Offset pagination fits small stable lists; cap offset/page size, document consistency under writes. Cursor pagination fits large changing ordered sets; use a deterministic unique tie-breaker and appropriate index. Cursor is opaque, scoped to filter/sort/tenant and validated; never infer authorization from possession. Decide signing or server-side lookup to prevent tampering as needed.
- Allowlist searchable/filterable/sortable fields and operators; parameterize values and select identifiers from trusted mappings. Bound query complexity and text lengths. Do not expose raw SQL, regex or arbitrary provider query syntax.
- Return items, continuation cursor/hasMore or approved page metadata. Total counts can be expensive/sensitive; expose only when required and authorized. Define empty results and invalid/expired cursor behavior. Test insert/delete during paging and equal sort values.

## Error contract
Example RFC 9457-style response for invalid input (illustrative, no live service):
```json
{
  "type": "https://example.invalid/problems/validation",
  "title": "Invalid request",
  "status": 422,
  "detail": "One or more fields are invalid.",
  "errors": [{"field": "name", "code": "required"}]
}
```
The extension `errors` is project-defined, not standardized by RFC 9457. Use actual HTTP status and media type `application/problem+json` for this format. Stable machine codes support client mapping; localized messages must not replace stable identifiers. Distinguish malformed, unauthenticated, unauthorized, conflict, throttled, unavailable and uncertain outcomes. Avoid reflecting raw user input or private resource existence. Correlation IDs should be opaque, not credentials.

## Verification
Test boundary lengths/types, duplicate parameters, unexpected nested fields, mass assignment, unsupported content types, oversized request, unauthorized resource/field, empty list, stale cursor and concurrency conflicts. Check durable state after rejected writes; error status alone is insufficient.
