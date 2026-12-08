# Reusable design-system worksheets

Embed these in the relevant existing Markdown document or an authorized linked appendix. Replace placeholders with confirmed evidence or mark TBD/N/A with reason. Do not create parallel registers or approvals. All examples are drafts, not owner decisions.

## 1. Missing-information register entry (DECISIONS)
| Question ID | Input needed | Affected paths | Blocking stage | Owner | Status | Answer/evidence |
|---|---|---|---|---|---|---|
| Q-... | ... | ... | ... | ... | OPEN | TBD |

## 2. Foundation record (STYLE-GUIDE)
- Revision / requirement IDs / approved brand reference:
- Color, typography, spacing, radius/elevation, icons, motion:
- Platform, supported themes and density:
- Constraints and usage examples:
- Open decisions and exceptions:

## 3. Token table (relevant domain docs)
| Token path | Tier | Type/unit | Value or alias | Theme/context | Purpose | Source/decision |
|---|---|---|---|---|---|---|
| ... | semantic | ... | ... | ... | ... | ... |

## 4. Alias validation record
| Token | Resolved value | Type/unit | Theme | Dependency status | Evidence |
|---|---|---|---|---|---|
| ... | ... | ... | ... | pass/fail/not run | ... |

## 5. Component contract (COMPONENTS/component spec)
- CMP-ID / requirement IDs / consumers / revision:
- Purpose, anatomy, slots and semantic structure:
- Props, valid variants and state precedence:
- Tokens, responsive and content constraints:
- Keyboard/touch, accessible name, focus and error behavior:
- Acceptance checks, known exceptions and dependencies:

## 6. State matrix
| Variant | State | Token refs | Behavior | Keyboard/accessibility | Test ID |
|---|---|---|---|---|---|
| ... | ... | ... | ... | ... | ... |

## 7. Theme contract (COLORS/DESIGN)
- Supported modes / context / default:
- Preference precedence and persistence (if authorized):
- Semantic role resolution and fallback:
- Initial render, native controls and reduced motion:
- Contrast checks and evidence:

## 8. Platform mapping (CSS-RULES/NAMING)
| Canonical token/contract | Target name | Platform/version | Conversion | Loss/exception | Verification |
|---|---|---|---|---|---|
| ... | ... | ... | ... | ... | ... |

## 9. Change impact (existing CR record)
- CR-ID / baseline revision / reason / affected consumers:
- Proposed spec and migration compatibility:
- Accessibility and regression risks / tests:
- Rollback, blockers and actual approval reference:

## 10. Handoff and verification
| Check ID | Requirement/contract | Environment | Expected | Observed | Status/evidence |
|---|---|---|---|---|---|
| ... | ... | ... | ... | not observed | NOT RUN |

- Actual docs/artifacts changed versus proposals:
- Open blockers and approval status (actual evidence only):
- Next authorized action:
