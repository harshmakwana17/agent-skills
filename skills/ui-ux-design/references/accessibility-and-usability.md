# Accessibility, usability and ethical design

Use the project's documented target, normally WCAG 2.2 AA for web. Design checks are not a conformance claim. Verify applicable criteria against the normative standard, actual content and implementation. Example thresholds: normal text contrast at least 4.5:1; qualifying large text 3:1; applicable non-text controls/graphics 3:1; WCAG 2.2 AA target size minimum 24 by 24 CSS pixels subject to exceptions. Prefer larger touch targets where useful. Specify contrast in all relevant states and themes; do not infer it from colors without calculation. Do not treat AAA criteria as mandatory AA criteria.

## Design acceptance checks
- Logical headings, landmarks, meaningful links and labels; decorative images identified separately from informative images.
- Keyboard-operable controls, visible focus, no keyboard traps, no focused element fully obscured by author-created content at AA; dialog focus entry/return and escape behavior where appropriate.
- Do not rely on color, position, hover, sound or gesture alone; provide alternatives to dragging where required.
- Forms: persistent labels, instructions, errors linked to fields, clear correction and success; preserve user input appropriately and avoid needless redundant entry.
- Text zoom and reflow, including applicable WCAG reflow requirements; responsive layouts not clipped by fixed heights. Check language direction and expansion when applicable.
- Reduced-motion alternatives, captions/transcripts where applicable, meaningful status announcements; respect user control over moving or auto-updating content.
- Accessible authentication and permission/error flows; no disclosure of sensitive information.

## Heuristic review
Check feedback, familiar language, undo/escape, consistency, error prevention, recognition over recall, efficient repeated tasks, useful visual hierarchy, recoverable errors and contextual help. For each issue cite screen/state, observed behavior, impact, evidence and recommended fix. Rate severity using impact and frequency (critical blocker, high, medium, low); distinguish observed defects from predicted risks. Do not claim to have tested keyboard or screen-reader behavior from a static image.

## Usability evaluation
Define research question, target participants, realistic neutral tasks, consent/data handling, success metric and method before sessions. Observe task completion, errors, time and participant feedback; avoid leading questions. Report sample size and limitations; do not generalize from small samples without qualification. For remote/automated tests verify what was actually run. No user participants means a test plan or heuristic review only, not user-tested results. Capture findings and revise affected design docs through approval as necessary.

## Ethical UX
Make consent and cancellation clear, respect privacy, show total costs when relevant, avoid forced registration unless justified, deceptive visual hierarchy, fake reviews and manipulative urgency. Design for user goals, not conversion at any cost. Escalate conflicting business requirements rather than silently implementing harmful patterns.
