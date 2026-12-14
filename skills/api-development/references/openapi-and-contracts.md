# OpenAPI and contract engineering

API.md links the single authoritative machine-readable specification and maps requirement IDs to operation IDs. Choose design-first or code-first generation based on approved architecture; ensure both directions cannot drift silently. OpenAPI versions, JSON Schema dialects and generator support differ. Use the installed compatible version (example below is 3.1.0); never blindly upgrade.

## Contract review
For every operation define stable operationId, method/path, consumer, request media type, required/optional fields, validation constraints, response schemas/statuses, security scheme and operation-level requirements, errors, resource authorization, examples and side effects. Avoid ambiguous optional/null semantics; confirm generated clients handle unions/enums and unknown fields. Security schemes describe credential transport, not complete runtime authorization. Omit live URLs and credentials in shared examples. Resolve references from trusted sources only; no unapproved external fetch during generation.

```yaml
openapi: 3.1.0
info:
  title: Example Projects API
  version: 1.0.0
paths:
  /v1/projects/{projectId}:
    get:
      operationId: getProject
      security:
        - bearerAuth: []
      parameters:
        - name: projectId
          in: path
          required: true
          schema:
            type: string
      responses:
        '200':
          description: Authorized project
          content:
            application/json:
              schema:
                type: object
                required: [id, name]
                properties:
                  id: {type: string}
                  name: {type: string}
        '401': {description: Authentication required}
        '404': {description: Not found or not visible to caller}
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
```
Illustrative minimal contract, not a complete production specification. Add standard error schemas, header challenges, limits, examples and runtime resource-level checks according to actual project.

## Verification gates
1. Lint/parse spec with project-approved tools; verify dialect, `$ref` resolution, unique IDs, security overrides (including accidental anonymous operations) and examples.
2. Compare spec against actual routing, runtime schema validators and response serialization. Test valid and invalid payloads with actual boundary calls; generated types alone prove nothing.
3. Regenerate SDK/types only if authorized; compare diffs and compile consumers. Check known deployed older clients against compatible test server. Distinguish additive changes from breaking behavioral changes.
4. For GraphQL use canonical SDL and operation validation; for RPC use approved IDL and compatibility rules; event schemas identify version, payload, producer and delivery guarantees. Document cross-protocol mapping rather than maintaining conflicting sources.
