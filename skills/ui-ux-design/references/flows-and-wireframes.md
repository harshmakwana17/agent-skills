# Information architecture, flows and wireframes

## Architecture and interaction
Build a screen inventory from approved/draft scope. Map routes, roles, entry points, navigation labels, user intent, content, primary CTA, dependencies, exits and fallback paths. Check duplicate routes and missing destinations. For marketing sites distinguish service discovery, proof and contact; for SaaS distinguish onboarding, workspace, settings and data operations; for ecommerce distinguish product selection, cart, checkout and order confirmation. Do not add these features automatically.

For each key task define starting state, user goal, prerequisites, happy path, alternate path, validation failure, network failure, permission failure, cancel/back, retry and recovery. Model destructive actions with confirmation and safe recovery where feasible. Keep user control and avoid irreversible default actions. Record state-dependent behavior with condition, visual feedback, accessible announcement where appropriate, resulting state and test.

## Wireframe specification
Use a labeled block hierarchy rather than arbitrary decoration. Define content order and semantic regions (header/nav/main/footer where relevant), heading hierarchy, primary/secondary actions, content priority, image/media intent, component reuse and interaction notes. Sketch with Markdown tables or ASCII if visual tools unavailable; label fidelity. Realistic content lengths and representative data are required. Placeholder claims, fake logos, ratings or invented metrics must not appear as production content.

Review mobile task flow before finalizing desktop. Define which sections stack, reorder, collapse or remain visible; preserve logical reading and focus order. If complex tables require horizontal scroll, specify discoverable scroll and alternatives as needed. Design dense app tools differently from a marketing page; no mandatory hero or card grid for every screen.

## Coverage checklist
- Every in-scope route linked to requirement and user goal.
- Every primary action has a destination or state transition.
- Forms cover labels, required/optional fields, help, error, success, submission and retry.
- Dynamic sections cover loading, empty, partial, error and populated states.
- Relevant authentication/authorization flows include session expiration and denial without exposing protected data.
- Navigation includes current location, return paths and appropriate search/filter states.
- Wireframes are labeled draft until owner approval; changes map to affected docs and tests.
