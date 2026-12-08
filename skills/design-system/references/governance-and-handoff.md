# Governance, documentation and handoff

Project Orchestrator owns lifecycle and approval; Vibe Coding owns baseline and engineering policies. Reuse their canonical paths and register. The Design System skill does not grant permission to alter project state or circumvent gates. During discovery, create/refine authorized drafts and link affected docs after each owner response. If no baseline exists for a new project, route through BOOTSTRAP. A standalone design-system audit can be read-only and does not require creating project docs.

## Canonical source map
STYLE-GUIDE contains governing token model and usage rules; COLORS, TYPOGRAPHY, SPACING, ICONS, ANIMATIONS contain domain-specific specifications. COMPONENTS and existing per-component specs own contracts. DESIGN/BRAND-KIT own visual direction/identity; RESPONSIVE and ACCESSIBILITY own relevant requirements. CSS-RULES/NAMING/CONVENTIONS define platform mapping. DECISIONS owns missing questions and actual owner decisions. TESTING and QA-CHECKLIST own test criteria. Link rather than duplicate. PROJECT-STATE and approval records are governed by the Orchestrator, not self-approved by this skill.

## Change request workflow
1. Inspect baseline, existing tokens, aliases, consumers and actual behavior. Determine whether correction is within approved contract or changes it; route material changes through CHANGE-REQUEST.
2. Record CR-ID, reason, affected requirements/docs/tokens/components/screens/themes, compatibility, accessibility, migration/rollback and testing impact. Include external consumers and published sites where known.
3. Propose revised specs and mapping, version strategy and explicit deprecation period if needed. Preserve approved baseline history; avoid silently overwriting approved meaning. Ask owner to resolve material unknowns.
4. Obtain actual approval of revised scope and implementation plan via Orchestrator. No app changes beforehand. If revision changes again, prior approval may no longer cover it.
5. Implement via relevant frontend/Webflow skills after authorization. Prefer incremental migration with alias compatibility when possible; a compatibility alias must be acyclic and explicitly deprecated. Do not remove old tokens or components until affected consumers are migrated and verified; report unknown consumers.
6. Run applicable regression tests, report actual evidence, update progress and changelog; obtain separate release authorization. Use project-specific versioning; distinguish breaking contract changes, compatible additions and fixes. Do not bump versions solely for planning.

## Handoff checklist
- Approved baseline and design-system revision, requirement and decision IDs, scope/non-goals.
- Canonical token inventory, types/units, alias map, supported themes, exceptions and platform mapping.
- Component inventory, contracts, variants/states, responsive and accessibility behavior.
- Documented open issues, evidence, asset licenses, migration/rollback and tests.
- Actual files and artifacts available, actual validation status, owner decision/approval evidence and implementation gate status.

Do not claim a design system is implemented or a technical lock active merely because Markdown is ready. If actual tools are unavailable give precise implementation acceptance criteria and report not run.
