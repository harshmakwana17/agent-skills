# Authentication and security documentation

Read approved security requirements, auth configuration, middleware, permission checks, RLS, session handling and relevant tests. Describe actors, trust boundaries, login/logout, token/session lifecycle, refresh, recovery, MFA and role permissions as applicable. Distinguish authentication from authorization; document actual server-side checks rather than relying on hidden UI. Record security assumptions and threat model scope.

Create a permissions matrix with role, action, resource/tenant boundary, enforcement location and evidence. Cover denial paths and safe recovery. Use synthetic identities and redacted examples. Never copy tokens, keys, passwords, production session cookies, private infrastructure details or sensitive vulnerability information into public docs. Do not bypass controls to verify a flow. Flag suspected exposure and route to authorized remediation; do not rotate credentials automatically.

Separate intended controls, observed implementation and untested claims. Link security audits and relevant test IDs; avoid saying "secure" solely because a library is installed. Acceptance: security documentation explains authorization boundaries, known limitations and safe verification without exposing sensitive material.
