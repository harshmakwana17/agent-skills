# Clean code and design patterns

Prefer clarity and cohesive responsibilities over maximal abstraction. Use existing conventions and language features; do not impose a pattern catalog.

## Practical choices
- Rename local symbols to express intent, but inspect reflection, object serialization, exported names, dependency injection tokens and test mocks before renaming. A string-based name can be a public contract.
- Extract functions where inputs, outputs and side effects are understandable. Keep side-effect order, exception behavior, async scheduling and shared mutable references explicit. Avoid hidden global state and broad service locators.
- Separate policy from mechanism when stable policy has multiple consumers. Make validation or authorization explicit at trust boundaries; do not turn it into optional convenience logic.
- Replace deeply nested branches with guard clauses only if short-circuit order, cleanup and error paths stay equivalent. Preserve null, undefined, false, zero and empty-string distinctions.
- Prefer composition and narrow interfaces. Introduce a strategy or adapter only when actual variations justify it. Avoid premature inheritance trees, generic factories for one caller and boolean prop explosions.
- Keep purposeful repetition when two business rules evolve independently. Document why they are independent rather than forcing them together.

## Illustrative transformation
Before: two calculations repeat the same discount rule with the same rounding and inputs. After: both call a shared pure function implementing that exact rule. First verify decimal representation, rounding boundaries, taxes and currency behavior; similar-looking calculations with different tax timing must remain separate. Do not change money precision as a side effect of clean-up.

## Review criteria
- Does a new abstraction have a clear owner and a stable reason to change?
- Can callers understand the contract without tracing multiple wrappers?
- Is error handling still explicit and correct? Are resources cleaned up at the same boundary?
- Does the refactor decrease coupling or repeated maintenance work without increasing incidental complexity?
- Are tests for boundary values, denied paths and exceptions preserved?

Report concrete reasons and actual changed responsibilities. Avoid subjective claims such as perfect architecture or universal clean code.
