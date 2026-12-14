# Reusable debugging templates

Use these fields in existing canonical documents or authorized reports; do not create duplicate files or empty placeholder docs. Fields below are record schemas, not completed evidence. Redact all secrets.

## 1. Bug intake

- Bug ID / severity / confidence
- Requested mode and authorized scope
- Expected behavior and source
- Actual behavior / sanitized error
- Affected routes, roles, devices and frequency
- Environment / revision / last known good
- Reproduction steps and unknowns
- Next discriminating action

## 2. Reproduction record

- Case ID / date and timezone
- Revision / runtime / browser / viewport
- Synthetic fixture and preconditions
- Exact steps / expected / actual
- Control case and observed result
- Attempts / failures / timing
- Artifacts and redactions
- Reproduction status and limitations

## 3. Hypothesis ledger

- Hypothesis ID / causal mechanism
- Supporting and contradictory evidence
- Predicted observation and competing prediction
- Discriminating experiment / control
- Required authorization and budget
- Actual observation / artifact
- Confidence before and after
- Eliminated, probable, confirmed or unknown / next step

## 4. Debugging batch budget

- Scope and permitted environment
- Total resource/time budget
- Maximum unsuccessful cycles (default 3 or lower approved)
- Experiment count and outcomes
- New evidence required for retry
- Risk / cost / stop conditions
- Blockers and proposed next batch

## 5. Cross-layer trace

- Correlation ID (sanitized) / revision
- UI event and state
- Network request and status
- Middleware / identity / authorization
- Service and business invariant
- Persistence / provider effects
- Response and rendered outcome
- First failed boundary / evidence

## 6. Browser and animation checklist

- Route / browser / viewport / reduced motion
- Initial load / hydration / console
- Navigation / remount / resize
- GSAP, SplitText, ScrollTrigger and Lenis ownership
- Three.js resource ownership if applicable
- Computed styles / keyboard / focus
- Expected visual behavior / before-after evidence
- Actual outcomes and untested cases

## 7. Environment comparison

- Good and bad environment names
- Git SHA and lockfile
- Runtime / package manager / OS
- Build command / output / working directory
- Environment variable names and presence only
- Provider and deployment configuration differences
- Known differences / discriminating test
- Evidence and unknowns

## 8. Root cause report

- Bug ID / severity / impact
- Reproduction and first failure
- Symptom / trigger / causal mechanism
- Evidence supporting causal link
- Alternative hypotheses ruled out
- Confidence and remaining unknowns
- Mitigation versus durable fix
- Recommended next action

## 9. Fix plan and approval

- Bug ID / approved behavior
- Proposed change and exact affected paths
- Alternatives and tradeoffs
- Impact on docs / consumers / data / UI / security
- Regression and negative cases
- Recovery plan and ownership
- Documentation revision / implementation plan ID
- User approval source / scope / status

## 10. Regression evidence

- Case ID / bug ID
- Before revision / observed failure
- After revision / actual outcome
- Command or browser steps / environment
- Positive / negative / adjacent cases
- PASS / FAIL / BLOCKED / NOT RUN / NOT APPLICABLE
- Artifacts and sample size
- Residual risks and limitations

## 11. Incident timeline

- Incident ID / time window / owner
- Observed impact / unknowns
- Evidence and timestamped events
- Mitigation option / scope / authorization
- Action actually performed and actor
- Health and data reconciliation evidence
- Outstanding risks / communication authorization

## 12. Postmortem

- Incident summary and verified impact
- Timeline with sources
- Cause and confidence / contributing factors
- Detection and response effectiveness
- Mitigation vs permanent correction
- Preventive tasks / owners / target dates
- Verification criteria and remaining unknowns

## 13. Final debugging handoff

- Bug ID / severity / current status
- Expected vs actual / cause confidence
- Approved files and actual changes
- Tests and evidence / untested areas
- Temporary artifacts cleanup status
- Documentation updates / unresolved issues
- Git and production action status
- Next user decision or action
