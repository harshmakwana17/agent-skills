# Discovery and breakpoint policy

## Start from project evidence
Read actual RESPONSIVE.md, DESIGN.md, COMPONENTS.md, ACCESSIBILITY.md and target page specs. Inspect approved brand tokens, CMS content, analytics if authorized, existing media queries, platform cascade and supported browsers. Do not infer user demographics or device usage from a design screenshot. Note source and date for any usage data. Use the existing DECISIONS register, not a competing question file.

## Targeted questions (ask only unresolved, relevant items)
| Input | Example question | Affected docs |
|---|---|---|
| Platform and stack | Is this Webflow, React, WordPress or another existing stack? | ARCHITECTURE, CSS-RULES, RESPONSIVE |
| Audience and targets | Are there required devices, kiosk widths, browser versions or accessibility targets? | RESPONSIVE, REQUIREMENTS, TESTING |
| Layout references | Do you have approved desktop/mobile designs or reference screenshots? | DESIGN, page specs |
| Content priority | Which information must remain visible on small screens? | PRD, CONTENT, DESIGN |
| Navigation | Should mobile use a disclosure menu, drawer or another approved pattern? | USER-FLOW, COMPONENTS |
| Data density | How should tables, dashboards, filters and long text behave when narrow? | COMPONENTS, RESPONSIVE |
| Media/motion | Should mobile use lighter video/3D or static fallback? | ANIMATIONS, ASSETS, PERFORMANCE |
| Localization | Are long translated labels or RTL required? | CONTENT, TYPOGRAPHY, TESTING |
| Acceptance | What browser/device evidence and performance targets are required? | TESTING, PERFORMANCE |

Ask the highest-dependency questions first. After partial answers, update relevant drafts and keep unanswered IDs open. If user delegates a decision, propose a rationale and record the delegated scope. Do not interpret silence as consent. Unknown blockers stay TBD; irrelevant items N/A with reason.

## Breakpoints are content-driven
Start with the narrowest usable layout for new CSS projects. Increase width until a specific content/layout constraint justifies a change. Existing desktop-first frameworks may be safer to extend without changing the cascade. Record why each query exists, actual inclusive/exclusive conditions, affected components and boundary tests. Prefer base styles plus additive changes; avoid simultaneous contradictory queries or fractional pixel gaps. A viewport width is measured in CSS pixels, not hardware pixels; device-pixel ratio changes asset density, not layout breakpoints.

Illustrative test widths only: 320, 360, 390, 480, 768, 991, 1024, 1280, 1440, 1920. These are not mandatory CSS breakpoints. Test continuously and around actual boundaries, including narrow embedded components in wide viewports. Verify larger sizes have a sensible max content width rather than stretched paragraphs.

## Query policy
- Viewport media queries: global navigation, page columns, app shell, orientation or user preferences where appropriate.
- Container size queries: reusable component adaptation in different layout contexts. Establish an eligible ancestor and avoid applying a size query to the container itself. Provide usable base styles without query support.
- Capability queries: hover/pointer and any-hover/any-pointer for enhancement, not blocking essential controls. Hybrid hardware may offer multiple inputs; keyboard behavior remains independent.
- Height and aspect-ratio queries: use only when real viewport constraints justify changes. Keep content accessible in short landscape layouts and browser chrome changes.

Document actual query syntax, tested support, fallback, rationale and owner. Do not equate desktop with mouse or mobile with touch.
