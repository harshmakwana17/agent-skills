# Verification, drift and change control

## Gates and traceability
Baseline approval precedes app code. Style Guide approval precedes product pages. Record exact scope/revision and real owner evidence in existing state/decisions records. On resuming, inspect actual approvals; absent/unverified evidence blocks affected work. A request to change a feature or shared visual contract is not automatically implementation authorization. Use Orchestrator change request, impact assessment and draft updates; get revised approval and update affected shared components/guide before dependent page changes. Unaffected work may continue only if still authorized. Do not reset user changes or remove existing functionality.

## Audit checklist
- Naming: meaningful roles, valid custom/utility/variant convention, exact DOM hooks if approved, no unintended globals or class collisions.
- CSS: installed compiler version, source detection, token ownership, production utilities, cascade, intentional overrides and no extra dependencies.
- Components: actual shared imports and consumers, variant contract, no guide-only clones, no unused speculative variants, no nested interactive controls.
- Guide: minimal inventory matches approved requirements; actual examples, safe actions, correct route exposure and review evidence.
- UI: original approved design; typography; no button transform/dimension/border appearance change on hover; smooth FAQ/navbar/sidebar; keyboard/focus/reduced motion.
- Responsive: narrow/wide layout, content reflow, long text, theme if applicable, no arbitrary hidden overflow.
- Engineering: actual lint/typecheck/build/tests where configured; no secrets, hydration errors, duplicate animation engine or unauthorized release.

## Test and evidence table
For each check record requirement ID, test command or manual steps, environment/browser, fixture, expected result, actual result, status PASS/FAIL/NOT RUN and evidence location. Automated class inspection does not prove usability, accessibility or visual quality. Browser emulation is not real-device testing. Compare actual before/after where relevant; report blockers honestly. Do not weaken tests to match a defect.

## Shared changes
Find consumers and affected variant states, document proposed revision, approval and rollback. Update source component/token and guide together. Check all impacted pages and CSS build. Confirm no old aliases remain only after verifying actual consumers. Update STYLE-GUIDE, COMPONENTS, NAMING, CSS-RULES, TESTING and existing progress/changelog as applicable. No unauthorized commit, push, merge or deploy.
