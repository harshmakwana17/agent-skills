# Motion direction and discovery

## Interview protocol
Read canonical docs and current code first. Ask only relevant missing questions in dependency order, typically 3–5 per round. For each question use a stable Q ID, impacted docs, blocking status and owner answer. Record answers in DECISIONS and affected drafts in the same authorized turn. Reuse Orchestrator's register; do not create competing files. If the owner says "you decide", record exactly what is delegated, propose an option with reasons, and retain overall approval gate.

| Area | Questions when unknown | Canonical docs |
|---|---|---|
| Intent | What should motion communicate: editorial, luxury, playful, technical, cinematic? What is the main user action? | DESIGN, PRD, ANIMATIONS |
| References | Which reference links or recordings, which moments, what should be different? | DESIGN, ANIMATIONS, DECISIONS |
| Text | Lines or words? Hero only or section headings? Split rich headings? Once or replay? | ANIMATIONS, COMPONENTS |
| Scroll | Native or Lenis? Pin, scrub, parallax, horizontal scene? Anchor behavior? | ANIMATIONS, USER-FLOW |
| Interaction | Hover, focus, tap, menus, transitions, loading? | COMPONENTS, USER-FLOW |
| Platform | Webflow/React/vanilla/WordPress? Installed versions and existing engine? | DEPENDENCIES, JS-RULES |
| Adaptation | Mobile simplification, reduced-motion fallback, supported browsers and devices? | RESPONSIVE, ACCESSIBILITY |
| Quality | Performance budgets, reference hardware, acceptance and review method? | PERFORMANCE, TESTING |

## Art direction
- A signature reveal should feel coherent: title leads, supporting copy follows, media and CTA arrive with sensible overlap. Keep CTA functional immediately and don't artificially delay essential information. Use motion to clarify hierarchy, orientation, state and relationships.
- Select one primary motif and a few supporting motions. Do not use every trick on every section. For luxury/editorial: decisive masked lines, gentle stagger, strong settling ease, minimal movement on body text. For dashboards: state change clarity, shorter feedback, avoid cinematic intros. For e-commerce: prioritize product visibility and checkout speed.
- Use rhythm intentionally: short interaction, medium reveal, longer hero. Prefer strong ease-out for entrance, ease-in for exit only where appropriate, and ease-in-out for reversible spatial motion. Consider custom ease only if reference timing requires it. Avoid excessive overshoot, random delay, uniform entrance directions and gratuitous rotations.
- Storyboard the viewport at scroll start, intermediate and end. Record purpose of each beat; protect readable text and interaction. Reference inspiration, not cloned choreography/assets.
- Review at actual text lengths, translated content, mobile wrapping and real scroll speed. Distinguish visual taste feedback from defects. Update draft specs before changed behavior; route major revisions to Orchestrator.

## Approval deliverables
Motion direction, selected effects, per-page/component contracts, timing presets, trigger/replay policy, dependency/ownership map, responsive/reduced-motion behavior, test criteria and explicit scope. Do not implement merely because a concept was liked.
