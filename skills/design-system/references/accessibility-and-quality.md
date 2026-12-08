# Accessibility and quality

Default design target WCAG 2.2 AA for web unless applicable project requirements say otherwise. Check the normative criteria and exceptions rather than treating these summaries as exhaustive. Distinguish design-spec review, static checks and actual implementation testing.

- Text contrast: at least 4.5:1 for normal text and 3:1 for large text (WCAG definition), subject to exceptions. Evaluate actual composited pairs, including overlays, images and gradients; don't average a background gradient. Non-text contrast: required visual information for controls/states and graphical objects generally 3:1 against adjacent colors, subject to exceptions. Do not demand that every decorative border meet it.
- Focus: visible keyboard focus and not entirely obscured at AA; do not confuse the AAA Focus Appearance criterion with an AA requirement. Define focus tokens and verify in actual layout, including sticky headers and dialogs.
- Target size: WCAG 2.2 AA minimum target size 24 by 24 CSS px or applicable spacing/other exceptions; larger targets often improve usability. Evaluate real hit areas, not only icon glyphs.
- Reflow and resize: test applicable 320 CSS px equivalent reflow and 200% text resize; respect exceptions for intrinsically two-dimensional content. Avoid clipped text, inaccessible controls and fixed-height labels. Test user text spacing overrides where applicable.
- Keyboard, semantic names, roles and states: native controls first, verify custom patterns with keyboard and assistive technology when available. Do not use ARIA to mask broken interaction. Provide non-color cues and meaningful error messages.
- Motion: respect reduced-motion preferences and avoid unnecessary motion; test pause/stop controls and flashing criteria where applicable. Motion alternatives must preserve functionality.
- Theme and forced colors: inspect all approved themes and important user modes; avoid inaccessible focus/selection or hidden status. Do not promise universal conformance from token checks.

## Verification matrix
Run checks only when environment and authorization permit. Mark pass/fail/not run and capture evidence, actual environment, baseline, test steps and observed result.
| Layer | Checks |
|---|---|
| Token source | Unique names, type/unit validity, alias graph, theme resolution |
| Component contracts | States, variants, semantics, accessibility, content overflow |
| Rendered UI | Actual computed styles, interaction, focus, contrast, breakpoints |
| Regression | Existing feature flows, theme switch, compatibility, no unexpected visual change |
| Handoff | Requirement traceability, canonical doc consistency, open blockers and approvals |

Use automated checks where available, but complement with manual keyboard, screen reader and content checks when relevant. Visual snapshot comparisons require an approved baseline and controlled viewport, font and data. Do not claim visual parity without inspectable artifacts. Record known gaps and test limitations. If no browser or design tool exists, deliver a verification plan only.
