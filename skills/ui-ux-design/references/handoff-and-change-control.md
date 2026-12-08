# Documentation, approval and specialist handoff

## Canonical documents
Use the project index and its approved paths. The library's v1.1.0 template manifest maps planning to docs/planning/, design to docs/design/, content to docs/content-seo/, quality to docs/quality/ and coding to docs/coding/. These are defaults, not reasons to relocate existing files. Keep the 76-entry baseline intact. For each screen/component use applicable page/component templates and stable requirement IDs. Link requirements rather than duplicating inconsistent descriptions.

| Change | Update applicable canonical draft docs |
|---|---|
| Brand name/color/font | CLIENT-BRIEF, BRAND-KIT, COLORS, TYPOGRAPHY, STYLE-GUIDE, DESIGN, DECISIONS |
| New screen/feature | PRD, SCOPE, REQUIREMENTS, SITEMAP, USER-FLOW, DESIGN, page spec, TESTING |
| Layout revision | DESIGN, page/component spec, RESPONSIVE, ACCESSIBILITY, QA-CHECKLIST |
| New interaction/motion | COMPONENTS, ANIMATIONS, ACCESSIBILITY, PERFORMANCE, TESTING |
| Copy/asset changes | CONTENT, COPY-GUIDELINES, ASSETS, page spec, SEO where affected |

Do not change approved intent silently. If a new feature or redesign affects approved scope, use Project Orchestrator CHANGE-REQUEST, record impact and draft changes, obtain explicit approval of revision and plan before implementation. Design-only feedback can refine authorized drafts immediately. Preserve prior approvals and existing changes; stop affected work if scope changes mid-task.

## Gate and handoff packet
Record project/task ID, design revision and baseline revision, approval evidence, screen inventory and links, requirement IDs, actual asset paths, component/state specifications, approved tokens, responsive behavior, accessibility targets, motion fallbacks, data/API assumptions, technical constraints, scope exclusions, and acceptance tests. Distinguish draft vs approved artifacts. No real secrets. If a visual design artifact is unavailable, explicitly provide text spec only and identify any visual review still needed. Require owner approval of material design decisions; the orchestrator controls complete documentation and implementation approval. A handoff packet is not code authorization.

## Specialist collaboration
Design System manages reusable tokens and components; Brand Identity manages brand decisions and assets; Responsive Design specializes in complex adaptations; GSAP & Motion and Three.js specialize in approved animation execution; Frontend/Webflow/WordPress implement UI after the gate; Accessibility/Testing verify behavior. These skill names are routing suggestions until installation and instructions are verified. If unavailable, provide authorized specifications with capability limits; do not invent subagents or tools. System Design handles architecture and feasibility. Prompt Engineering clarifies requirements; Context Engineering handles handoff; AI Research verifies evidence. Do not recursively invoke Project Orchestrator from a delegated task or grant yourself wider permissions.

## Actual implementation review
Inspect the real UI or authorized screenshots; check at agreed viewport sizes and states. Compare to the approved revision; record visual and functional discrepancies with reproduction steps and evidence. Track issues in BUGS/QA and actual progress in TASKS/PROGRESS/CHANGELOG as applicable. Only mark tests passed if executed. Do not replace approved design to make a failing UI look compliant. No Git or release actions without explicit authorization.
