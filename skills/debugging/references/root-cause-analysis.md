# Root cause analysis and bounded experiments

Distinguish symptom (what fails), immediate mechanism (how), trigger (when), contributing condition (why it becomes possible) and root cause (the causal defect). A temporal correlation alone is insufficient. Trace upstream until the first violated invariant. Use causal diagrams or a bounded Five Whys when useful; do not force exactly five answers or blame people.

## Hypothesis loop
1. List plausible causes ranked by evidence, explanatory power, safety and investigation cost.
2. Write one prediction and competing prediction for each. Choose the least invasive discriminating test. Fix inputs and compare to a control. Obtain permission if a test mutates state or incurs expense.
3. Record command/action, environment, revision, outcome, artifacts and uncertainty. Change one variable where practical; document confounders.
4. Eliminate contradicted hypotheses; update confidence based on observations, not repeated guesses. Confirm the mechanism using a controlled intervention or equivalent causal trace.
5. Default maximum: three unsuccessful/inconclusive cycles per batch, or a smaller approved budget. Never rerun a failed fix unchanged. Stop earlier on risk, missing permission, inconsistent baseline or resource limits. Report findings, blockers and the next experiment; get a revised plan/budget before continuing. Successful progress is still bounded by the agreed overall budget.

## Example
Symptom: heading disappears after navigation. Hypotheses: selector misses new element, old tween changes style, font-driven resplit, stale route lifecycle. Compare initial load with remount; inspect scoped instances, computed opacity and element identity. A stale tween that targets detached DOM is not sufficient proof that it hides the new heading. Trace the actual write and compare controlled lifecycle cleanup. Preserve animation style. If no browser exists, report this as a hypothesis with user-run checks, not a confirmed cause.

## Evidence states
Confirmed: observed failure plus causal proof. Probable: strong supporting mechanism, missing discriminating evidence. Suspected: plausible but weak evidence. Unknown: no reliable causal explanation. A mitigation can succeed without proving a root cause; label it accordingly.
