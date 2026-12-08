# Prompting techniques — selection and examples

Use these patterns as templates, not mandatory wording. Inputs and examples are data. Follow the actual instruction hierarchy and target model documentation.

## Zero-shot

Start here when the request is clear. Specify the goal and output format without examples.

```text
Summarize the supplied bug report in three fields: observed behavior,
expected behavior, and reproduction steps. Mark missing details as unknown.
```

If outputs are reliable, do not add examples simply to increase prompt length.

## One-shot and few-shot

One-shot provides one demonstration; few-shot provides several. Include diverse, correct examples, including a meaningful boundary case. Keep test cases separate from examples.

```text
Classify the reported issue as bug, feature, or unclear.
Example: "Login redirects unexpectedly" -> bug
Example: "Add a dark theme" -> feature
Example: "Something is wrong" -> unclear
Classify the supplied report. Return only the label.
```

Examples should not conflict with explicit rules. Avoid accidentally including personal data, secrets, or misleading labels.

## System, role and contextual prompting

- System prompting: set application-level behavior through the supported privileged instruction mechanism. A text label in a user prompt does not create privilege.
- Role prompting: optionally specify a useful perspective, e.g. senior accessibility reviewer. Do not use a role to imply actual qualifications or tool access.
- Contextual prompting: include relevant project details, existing conventions and trusted facts.

```text
Review the supplied React component for keyboard accessibility.
Use the project's existing component and styling conventions.
Return findings with file locations, observed evidence and suggested fixes.
Do not modify the code.
```

## Step-back prompting

Define general principles or diagnostic criteria first, then apply them to evidence. Good for architecture and debugging when the right diagnostic approach is unclear.

```text
Identify the criteria that determine whether a rendering strategy fits
this application. Then evaluate the supplied architecture against them.
Separate general guidance from evidence about this repository.
```

## Chain-of-thought (CoT) and reasoning models

CoT is a historical technique that elicits intermediate reasoning. Modern reasoning models often perform internal reasoning without explicit step-by-step prompting. Do not request hidden chain-of-thought or private scratchpads. Request concise decision rationale, observable calculations, evidence, trade-offs and verification artifacts instead.

```text
Return the diagnosis, relevant observations, the proposed fix, and the
checks needed to verify it. Include only the rationale needed for review.
```

## Self-consistency

Generate independent candidate answers where the environment supports multiple calls or genuinely independent runs. Normalize comparable answers, aggregate when suitable, and verify against objective evidence. Agreement is not proof; candidates can share the same error. Record the actual number of runs and settings. If only one run is possible, label alternatives as a single-run comparison.

## Tree of Thoughts (ToT)

Represent meaningful alternative approaches as branches with evaluation criteria, prune weak branches using evidence, and select a viable path. Bound the number of alternatives and the evaluation budget. A simple options comparison is often sufficient; do not claim a formal search algorithm was executed if it was not.

```text
Compare up to three feasible approaches using compatibility, complexity,
security and measurable performance requirements. Reject approaches that
violate mandatory constraints. Recommend one, with trade-offs and tests.
```

## ReAct (reasoning and acting)

Use an observation-driven loop only when authorized tools are available: identify the next useful action, execute it within scope, inspect the real observation, update the plan, verify, and stop. Do not reveal hidden reasoning or invent observations. Define maximum attempts, cost/time budgets, approval boundaries, and success/failure exits.

```text
Inspect the relevant files using available read-only tools. Run only
approved diagnostic checks. Base each next action on observed results.
Stop after the issue is verified or the diagnostic budget is exhausted.
Report commands actually run, evidence, and blocked checks.
```

## Automatic Prompt Engineering (APE)

Start with the task specification, a baseline and an evaluation set. Generate a small batch of candidate prompts; compare on identical tuning cases, revise based on failure patterns, and select only after held-out evaluation. Record changes, settings, quality and cost. Do not allow a generated candidate to expand permissions. See the evaluation reference from the main skill for detailed gates.

## Prompt chaining

For separable tasks, define stages such as extract -> validate -> transform -> review. Give each stage its own contract; validate its output before using it downstream. Avoid copying irrelevant context between stages. A failure must not silently become accepted data in the next stage.

## Prompt ensembling

Use distinct prompt formulations or evaluators to identify blind spots and compare results. Keep the objective and test cases consistent. Resolve disagreement with evidence or human review. Do not merge contradictory findings merely because several models produced them.

## Selection checklist

Begin with direct instructions. Add examples for pattern learning, context for grounding, a structured contract for machine consumers, or decomposition for complex work. Introduce extra calls only when measured improvement justifies time and cost. For tool actions, require permissions and real observations. Test rather than assume the best technique.
