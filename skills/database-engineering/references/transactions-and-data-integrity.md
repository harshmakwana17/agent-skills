# Transactions, invariants and concurrent writes

Define the invariant in business language first: e.g. one membership per workspace/user, quota never negative, a billing event applied once, balance and ledger update atomically. Identify competing writes and durable authority. Select supported mechanisms (unique/check/FK constraints, conditional update, optimistic version, row lock, transaction isolation or engine-specific atomic operations). A client-side check or a separate read-before-write is not enough.

| Risk | Preferred investigation and control |
| --- | --- |
| Duplicate creation | Unique key at correct business/tenant scope; deterministic conflict handling |
| Lost update | Conditional version update, lock or suitable isolation |
| Quota exceeded | Atomic conditional mutation or locked transaction; verify concurrent attempts |
| Partial multi-write | Transaction or documented saga/compensation if across systems |
| Duplicate webhook | Unique provider/event identity with durable processing state |
| Deadlock/serialization conflict | Consistent lock order, short transactions, bounded retry whole unit |
| Uncertain commit | Reconcile durable operation ID; do not blindly retry external effect |
| Stale read | Explicit freshness and replica/cache policy |

Illustrative PostgreSQL-style quota operation (use actual driver's bind syntax):
```sql
UPDATE workspace_quota
SET used = used + 1
WHERE workspace_id = $1 AND used < quota_limit
RETURNING used;
```
Zero affected rows is a business outcome to handle. If creation of the project must also occur, include both operations in the same approved transaction with correct idempotency/authorization. Do not call payment or email services inside a retryable transaction; use durable outbox or reconciled operation state when needed. Outbox is at-least-once delivery, not magic exactly-once external execution; consumers must deduplicate.

Isolation semantics vary: verify PostgreSQL serialization errors, MySQL InnoDB locking and gap behavior, SQLite writer contention, MongoDB concerns and Firestore retries from installed-version docs. Don't assume READ COMMITTED or REPEATABLE READ is identical across engines. Test with separate sessions/connections and synchronized concurrent attempts, not sequential mocks. Record expected final persisted state, rollback effects and retry limits. Use synthetic fixtures and isolated resources. No production stress testing without authorization.
