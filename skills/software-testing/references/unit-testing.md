# Unit testing

Test deterministic units at their public boundary. Arrange representative inputs, act once on intended behavior, assert observable outputs and side effects. Use approved contract as oracle; avoid duplicating implementation in assertions. Pick equivalence partitions, exact boundaries, empty/null/undefined values, invalid types where accepted at runtime, errors and recovery. Test rounding, currency minor units, locale/timezone, dates and Unicode when domain-relevant. Avoid floating-point equality where tolerance is appropriate; define tolerance based on contract.

Illustrative Vitest example (adapt to existing function contract):
```ts
import { describe, it, expect } from 'vitest';
import { canApplyDiscount } from './discount';
describe('minimum order discount', () => {
  it.each([[999, false], [1000, true], [1001, true]])(
    'subtotal %i has eligibility %s', (minorUnits, expected) => {
      expect(canApplyDiscount(minorUnits)).toBe(expected);
    }
  );
});
```
The sample assumes threshold 1000 minor units; it is not a project requirement. Test rejected async operations using awaited rejection assertions. Use fake timers only when time behavior is the unit under test; restore real timers and mocks even on failure. Test real serialization, parsing and validation at integration boundaries rather than mocking the function under test. Verify mutation does not leak across cases. Don't force every private helper into its own test or assert all implementation details. For state machines cover allowed/denied transitions and idempotent repeats. For numerical boundaries validate units and rounding policy. A test passing because it did not await the async work is invalid.

Check test discovery, assertion execution, correct test target and failure sensitivity. Use an isolated intentionally failing assertion only when approved to verify harness behavior; restore only owned temporary changes. Record runner/version, executed cases and failures.
