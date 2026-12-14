# JavaScript and TypeScript

Improve readability while retaining runtime semantics, compile targets, exported contracts and type guarantees. Do not convert language, module system or framework as ordinary refactoring.

## Semantics checklist
- Preserve evaluation order, short-circuiting, coercion, equality, null/undefined, default arguments, property descriptors and mutation/identity where observed. Object spread and deep copies can differ in prototype, getters and identity.
- Preserve `this`, binding, closure capture, async rejection/exception behavior, cancellation and scheduling. Replacing serial awaits with Promise.all changes order/concurrency and is not automatically equivalent.
- Extract pure utilities with explicit dependencies; keep I/O and state mutations at existing trust/lifecycle boundaries. Preserve timestamps, random number inputs, locale, rounding, serialization and error shape.
- Do not rename serialized object keys, environment variables or public exports without compatibility review. Keep dynamic import and module side-effect ordering when relocating utilities.

## Type safety
Use existing compiler options and actual TypeScript version. Prefer precise unions, narrowing, discriminants and safe generics when they clarify a real contract. Avoid `any`, double assertion, non-null assertion or suppression as a shortcut. Type assertions are not runtime validation; preserve schema checks for external inputs. Export compatible types when downstream packages use them. Ensure declaration output and type-only imports remain appropriate for the configured toolchain.

## Example: guard clause
A nested conditional may be replaced with early returns if predicates execute in the same order and cleanup still runs. Before extraction, capture false, null, undefined, zero, empty array, success, thrown error and asynchronous failure cases relevant to the actual function. Do not normalize truthiness by assuming all falsy values mean missing.

## Verify
Run authorized compiler, lint and targeted tests. Compare public declarations where applicable; test boundaries, error identity, mutation, race behavior and side effect count/order. If compiler configuration is changed to pass, treat it as a separate proposed change, not evidence of safety.
