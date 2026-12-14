# Refactoring methodology

A refactor changes how software is organized, not the behavior that users and other consumers depend on. Define the observable surface first: return values, errors, interactions, side effects, security, rendering and external contracts. Internal names may change only when not consumed externally.

## Decision sequence
1. Establish a comparable baseline and known failures. Capture existing code, tests and representative runtime states in an authorized isolated environment.
2. Locate repeated decisions and coupling, not merely repeated text. Identify what must change together and what evolves separately. Compare no change, local simplification, extraction, or compatibility adapter.
3. Choose the smallest improvement that addresses the named maintenance pain. Describe ownership, dependencies, interfaces and expected costs. Avoid architecture-by-fashion; no new framework or dependency without separate approval.
4. Prepare characterization checks and batch plan. Separate moves, formatting, symbol renames and semantic edits when feasible. Avoid combining feature additions or bug fixes with refactors.
5. After approval, implement one coherent slice, review the diff, run relevant checks, then continue. If behavior differs unexpectedly, stop expansion and isolate/recover the affected batch. A successful compile is necessary where applicable, not sufficient.
6. Compare metrics against the original same-scope baseline; include actual limitations. Update canonical docs and report.

## Technique selection
| Problem | Candidate | Avoid |
| --- | --- | --- |
| Long conditional with repeated invariant | Extract named predicate or table with exhaustive cases | changing precedence or fall-through |
| Cohesive repeated calculation | Extract pure function with explicit inputs | moving side effects into it |
| Multiple modules duplicate provider mapping | Shared adapter with compatibility boundary | leaky generic provider DSL |
| Circular imports | Extract independent shared contract or invert dependency | hiding cycle behind barrel |
| Large component with independent sections | Extract stable child component | changing key/state ownership |
| Redundant wrappers | Remove only if DOM/layout/refs remain equivalent | removing semantic landmark or event target |

Use readable names and local reasoning. Preserve test seams, order, error identity and public exports. Do not optimize by replacing proven algorithms unless separately scoped and measured. Do not promise performance gains from fewer lines.

## Batch exit criteria
- Only planned paths and required references changed; unrelated user work intact.
- Baseline checks repeated with matching fixture/environment; no new unexplained failures.
- No unapproved contract or dependency change; approved documentation updated as applicable.
- Recovery route recorded; next batch risk still matches approval.
