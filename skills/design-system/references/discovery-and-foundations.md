# Discovery and visual foundations

## Requirements interview
Read the canonical docs and existing assets first. For each applicable category compare required fields with confirmed evidence. Track question ID, affected docs, blocking stage, owner, state and answer in the existing DECISIONS register. Use manageable rounds ordered by dependencies; ask only unanswered material questions. Do not use a fixed questionnaire indiscriminately. Persist each answer and synchronize affected drafts before continuing.

| Category | Example question | Documents |
|---|---|---|
| Identity | What brand name, logo and color palette are approved? | BRAND-KIT, COLORS, DESIGN |
| Typography | Existing fonts, licenses, language coverage and hierarchy? | TYPOGRAPHY, ASSETS |
| Product | Which screens, audiences, tasks and content types are in scope? | PRD, REQUIREMENTS, COMPONENTS |
| Platform | Webflow, existing React stack or another target? Which library/version? | ARCHITECTURE, CONVENTIONS, CSS-RULES |
| Theme | Light, dark, both, high contrast or brand variants? | DESIGN, COLORS, ACCESSIBILITY |
| Density | Comfortable or compact; which contexts need different density? | SPACING, COMPONENTS |
| Responsive | Supported viewports, content breakpoints and device/input needs? | RESPONSIVE, ACCESSIBILITY |
| Components | Existing components, required variants, form and status behavior? | COMPONENTS, USER-FLOW |
| Governance | Who owns token changes, exceptions and approvals? | DECISIONS, STYLE-GUIDE |

If user does not know, offer two or three viable choices when useful, with rationale and consequences. Record proposed vs accepted decisions. If explicitly delegated, record scope of delegation; preserve separate baseline approval. Never invent brand or approval. If user skips a blocking question, keep it TBD and explain what cannot be finalized; continue unaffected planning. Do not make the user decide every trivial derived value: derive within confirmed constraints, label proposals, and request approval of the combined specification.

## Foundation specifications
- Color: approved palette, neutral ramp, surfaces, text, border, action, focus, feedback and selection roles. State pairings, not merely individual swatches. Avoid status encoded only by color.
- Typography: font families/fallbacks, license/source, weights, type roles, line height, tracking, text wrapping, responsive behavior and language support. Use semantic headings independent of visual size. Avoid pixel-only assumptions that disable text resize.
- Spacing and layout: choose a scale based on real content and density; define gap, inset, container, grid and section rules. Distinguish component spacing from layout spacing where useful. Do not impose a universal 4/8px scale.
- Borders, radii and shadows: limited intentional roles and elevation hierarchy; preserve focus visibility and clipping behavior.
- Icons: consistent family, stroke/size and optical alignment, accessible names or decorative semantics; verify licensing and RTL direction where relevant.
- Motion: duration, easing, purpose, interruptions and reduced-motion alternatives; route advanced implementation to motion skill. Avoid novelty at cost of usability.
- Imagery: use approved asset direction and usage rights; route brand creation to Brand Identity and screen composition to UI/UX.

For existing products inventory actual values and repeated patterns; identify useful consolidation opportunities, not arbitrary replacement. Document exceptions with rationale, consumers and review trigger. Define an achievable minimum system, then extend for observed needs.
