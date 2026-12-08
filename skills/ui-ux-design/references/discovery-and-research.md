# Discovery and user research

## Interview protocol
Read project context and existing DECISIONS first. Distinguish confirmed facts, owner preferences, research observations, assumptions and unknowns. Ask in rounds of roughly 3–5 related questions (one if only one decision is needed). Do not block safe documentation work while awaiting unrelated decisions. Write actual answers into authorized drafts; link each decision to affected docs and recheck downstream dependencies. If a user says "you decide", confirm the scope of delegation, explain the proposed choice and record it; do not infer permission for other choices. If the user cannot answer, offer 2–3 practical options, a rationale and a recommended choice; mark unresolved items TBD until accepted/delegated.

| Topic | Questions if unanswered | Canonical docs |
|---|---|---|
| Business | Name, purpose, audience, geographic market, value proposition, conversion goal? | PRD, CLIENT-BRIEF, BRAND-KIT |
| Product | Core features, primary tasks, roles, MVP, exclusions? | PRD, REQUIREMENTS, SCOPE |
| Identity | Existing logo/rights, primary/secondary colors, fonts, personality, approved assets? | BRAND-KIT, COLORS, TYPOGRAPHY, ASSETS |
| Navigation | Required pages, routes, hierarchy, search, account flows? | SITEMAP, USER-FLOW |
| Experience | Reference sites and specific liked/disliked traits, density, tone, motion? | DESIGN, STYLE-GUIDE, ANIMATIONS |
| Content | Real copy, CMS fields, localization, images, testimonials and permissions? | CONTENT, COPY-GUIDELINES, CMS-STRUCTURE |
| Constraints | Devices, platform, accessibility target, performance, budget, deadline? | RESPONSIVE, ACCESSIBILITY, PERFORMANCE, SCOPE |
| Data | Roles, authorization, validation, empty/error/permission states? | REQUIREMENTS, API, SECURITY, COMPONENTS |
| Success | Conversion or task-completion criteria, research access and review owners? | PRD, TESTING, DECISIONS |

Treat existing brand assets as evidence only within their actual approved scope. Do not apply a prior project's identity to a new project. Never request real passwords, personal test data or payment details in Markdown. Use synthetic data and authorized references.

## Research methods
Pick methods that resolve the decision: interviews for motivations and constraints; observation for actual behavior; analytics for measured patterns; card sorting for labels and grouping; tree tests for findability; moderated task testing for usability. For a competitor review, record source URL, access date, observed pattern, relevance, limitation and original adaptation. Research is not authorization to copy. Avoid invented competitor stats or unsupported claims about users. If no participants are available, document hypotheses and a research plan; do not invent quotes or personas as validated facts. Use AI Research for current evidence and technical verification if installed.

## Findings to requirements
Assign stable requirement IDs using the project's scheme. For each finding, capture user need, supporting evidence, confidence/limits, potential response and success criterion. Distinguish owner decisions from research findings. Avoid solution-first assumptions: e.g., "users need to find a saved project" is a need, "add a sidebar" is one option. Rank blockers by dependency and consequence, then route the next question to the owner. Keep question history in DECISIONS, not a second competing register.
