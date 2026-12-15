# Reusable accessibility audit templates

Use these as working structures within approved canonical project docs, not as mandatory new files. Replace placeholders with actual evidence; unknown means TBD/BLOCKED, not a pass. Do not include secrets or private user content. Template examples do not imply execution.

## 1. Scope and authorization
```text
Audit ID / owner / authorized reviewer:
Goal / WCAG version and target / contractual constraints:
Revision / environment / authorized URLs and roles:
Essential user journeys / pages / components / states:
Supported devices, browsers, assistive technologies:
Approved test actions, tools, network and data permissions:
Design constraints / selected naming / exclusions and reasons:
Missing prerequisites / approval reference:
```

## 2. Inventory and representative sample
| Route/template | State/role | Task | Shared component | Sample reason | Included? | Evidence ID |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | TBD | — |

## 3. Criterion traceability matrix
| WCAG version / SC / level | Applicability and rationale | Route/state | Test ID / method | Evidence | Status | Finding ID |
| --- | --- | --- | --- | --- | --- | --- |
| — | TBD | — | — | — | NOT RUN | — |

Include all applicable criteria for comprehensive evaluation; separate outside-target enhancements. Document N/A precisely.

## 4. Browser and assistive technology matrix
| Test ID | OS/device | Browser/version | AT/version/settings | Journey/state | Actual observation | Status |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | Not observed | NOT RUN |

## 5. Keyboard and focus record
```text
Test ID / revision / route / state:
Start focus / exact key sequence:
Expected focus and action:
Actual focus / action / visibility / scroll:
Exit and restoration / trap check:
Evidence / criterion / status / finding:
```

## 6. Screen reader evidence
```text
AT/browser/OS versions and actual device:
Reading or interaction mode / command:
Expected name, role, value, state or announcement:
Actual observed speech/braille (redacted):
Task completion and recovery:
Evidence / criterion / status / limitations:
```

## 7. Contrast and token audit
| Component/state | FG/BG/compositing | Text size/weight | Measured ratio | Required ratio/exception | Token alternative | Status |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | Not measured | TBD | — | NOT RUN |

## 8. Zoom, spacing and touch checks
| Route/state | Actual zoom / CSS viewport | Text overrides | Target size/exception | Clipping/scroll | Task outcome | Status |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | Not observed | NOT RUN |

## 9. Interactive component contract
```text
Component / variant / actual style-guide location:
Native semantics or APG pattern / name and description:
Supported states and associated IDs:
Keyboard contract / focus entry and exit:
Pointer/touch alternatives / target size:
Screen reader expectation / status changes:
Contrast / responsive / reduced motion:
Tests, evidence, findings and owner:
```

## 10. Form and authentication flow
| Step | Role/fixture | Label/instructions | Error/validation | Paste/autofill/alternative | Focus/status | Actual task result |
| --- | --- | --- | --- | --- | --- | --- |
| — | Synthetic | — | — | — | — | NOT RUN |

## 11. Motion and 3D equivalent interaction
| Scene/animation | Essential information/action | Normal experience | Reduced-motion path | Keyboard/simple-pointer/DOM alternative | Failure fallback | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | NOT RUN |

## 12. CMS authoring checklist
```text
Template / representative items / locale:
Heading hierarchy, link purpose and language:
Image purpose, alt field and rendered alternative:
Captions, transcript, audio description as applicable:
Repeated IDs, list semantics and filtering announcements:
Long content, missing content and empty/error states:
Authoring guidance / evidence / unresolved findings:
```

## 13. Automated scan ledger
| Tool/version | Target/state/revision | Rules/config | Violations/incomplete | Manual triage | Artifact | Limits |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | Not executed | Pending | — | — |

## 14. Finding and severity
```text
A11Y-ID / title / P0-P4 / confirmed or suspected:
WCAG version / criterion / level / applicability:
Affected users, tasks, pages, component/state/file/line:
Expected vs actual / reproduction / evidence:
Breadth / workaround / impact / confidence:
Recommended alternatives / design impact / dependencies:
Acceptance tests / owner / status / approval reference:
```

## 15. Remediation approval and rollback
```text
Approved finding IDs / documentation revision / plan:
Allowed files and token or behavior changes:
Preserved visual, functional, security and SEO contracts:
Dependency/tool permissions / excluded changes:
Implementation batches / baseline / regression matrix:
Rollback conditions and scoped recovery:
User approval reference / additional approval required:
```

## 16. Regression test result
| Finding/test ID | Before revision/status | After revision | Same reproduction | Related states / visual / AT | Actual result / evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | NOT RUN |

## 17. Final audit and release recommendation
```text
Target, scope, revision, date and methodology:
Sample and coverage (criteria, routes, states, complete processes):
Test counts by status and method; actual evidence references:
Confirmed, suspected, optional and unresolved findings:
Approved fixes and regression results:
Unverified areas, unavailable AT and vendor dependencies:
Conformance conclusion limited to evidence / release recommendation:
Risk acceptance decisions (not conformance) / owner / next steps:
Updated canonical documentation / unapproved changes not performed:
```

## 18. Accessibility statement draft
```text
Product and covered scope:
Target / actual verified status / assessment date and method:
Known barriers and alternatives currently available:
Accessibility feedback channel (verified contact only):
Improvement plan and review date (approved commitments only):
Limitations and third-party dependencies:
Publication approval:
```

A statement is not a certificate. Never invent accessibility support, dates, contact details or commitments. Do not publish without authorization.
