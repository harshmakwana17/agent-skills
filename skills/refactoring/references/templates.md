# Reusable refactoring templates

Use the relevant records in existing canonical project docs or a user-facing report. These are scaffolds for real evidence, not approval, executable tests or new mandatory documents. Fill with project-specific content, explicit unknowns and reasons for N/A.

## 1. Refactoring intake
```yaml
change_id: RF-001
request: "<actual request>"
maintenance_pain: "<observed issue and evidence>"
repository_revision: "<sha or unavailable>"
target_modules: []
excluded_paths: []
existing_user_changes: "<observed status>"
contract_owners: []
unknowns: []
```

## 2. Scope and approval record
| Field | Value |
| --- | --- |
| Approved documentation revision | actual identifier |
| Approved implementation plan | actual identifier |
| Permitted paths/actions | exact scope |
| Explicit exclusions | protected scope |
| Side-effect and test limits | environment and budget |
| Approval source | actual user message or pending |
| Recovery | authorized reversible approach |

## 3. Baseline inventory
| Item | Actual version/state | Evidence | Gap |
| --- | --- | --- | --- |
| Revision and worktree | record | status | unknowns |
| Runtime and dependencies | record | manifest/lock | unknowns |
| Test command and fixture | record | sanitized result | limitations |
| Known issues | record | existing finding IDs | unresolved |

## 4. Refactoring opportunity report
| ID | Affected paths | Evidence and confidence | Benefit | Risk | Recommendation |
| --- | --- | --- | --- | --- | --- |
| RF-001 | exact files/lines | observed duplication/coupling | reason | impact | leave/extract/move |

## 5. Component inventory
| Component / callers | Semantic role | Props and variants | State and refs | DOM/CSS/motion hooks | Extraction decision |
| --- | --- | --- | --- | --- | --- |
| actual component | actual role | default and states | ownership | actual selectors | reason |

## 6. Behavior contract matrix
| Contract ID | Intended behavior/source | Baseline observed | Required invariant | Verification method |
| --- | --- | --- | --- | --- |
| BC-001 | approved requirement | actual evidence | unchanged outcome | actual test/steps |

## 7. Token and CSS mapping
| Old token/class | New token/class | Computed value by state/theme | Consumers | Compatibility | Evidence |
| --- | --- | --- | --- | --- | --- |
| actual identifier | proposed identifier | actual values | selectors | alias/unchanged | screenshot/computed |

## 8. Module relocation and dependency graph
| Old path/export | Proposed path/export | Importers/dynamic consumers | Compatibility | Case/routing risk | Check |
| --- | --- | --- | --- | --- | --- |
| actual path | proposed path | actual consumers | required adapter | assessed risk | build/route test |

## 9. Dependency or dead-code candidate
| Candidate | Static evidence | Dynamic/external evidence | Confidence | Removal approval | Tests / recovery |
| --- | --- | --- | --- | --- | --- |
| actual package/file | imports/config | runtime/consumer gaps | verified/suspected | pending/approved | checks |

## 10. Incremental implementation plan
| Batch | Paths and operations | Contract IDs | Tests before/after | Stop condition | Recovery |
| --- | --- | --- | --- | --- | --- |
| B01 | exact scoped move/extract | BC-001 | actual commands | regression/conflict | owned hunks |

## 11. Visual and motion regression record
| Route/state | Device/theme/fonts | Baseline artifact | After artifact | Difference/tolerance | Interaction/motion check | Status |
| --- | --- | --- | --- | --- | --- | --- |
| actual | reproducible config | actual | actual | observed | start/mid/end/reversal | status |

## 12. API and data parity record
| Case | Baseline response/state | After response/state | Security/transaction/side effects | Evidence | Status |
| --- | --- | --- | --- | --- | --- |
| actual fixture | observed | observed | actual assertions | redacted log | status |

## 13. Test evidence ledger
| Test ID | Command/steps | Environment | Baseline result | Post-change result | Evidence | Status / reason |
| --- | --- | --- | --- | --- | --- | --- |
| T-001 | exact | actual | pass/fail/not run | actual | artifact | PASS/FAIL/BLOCKED/NOT RUN/N/A |

## 14. Before/after maintenance metrics
| Metric | Definition/tool/version | Scope and conditions | Before | After | Interpretation |
| --- | --- | --- | --- | --- | --- |
| actual metric | reproducible method | same scope | measured/unknown | measured/unknown | trade-off |

## 15. Recovery and final handoff
```markdown
# Refactoring report
- Change ID and approved scope:
- Baseline revision / existing user work:
- Actual changed paths and batch outcomes:
- Maintenance benefit and measured evidence:
- Preserved contracts and verification coverage:
- Pre-existing failures (unchanged):
- New failures, blockers and unexecuted checks:
- Remaining risks and recovery instructions:
- Documentation updated or proposed:
- Repository actions actually performed:
- Next decision required, if any:
```
