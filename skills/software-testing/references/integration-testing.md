# Integration testing

Select actual boundaries that matter: route → validator → service → data access; component → API client; queue → handler; webhook → event record → entitlement. Use real local dependencies or approved sandbox services when feasible. Mocks are useful for deterministic fault simulation but label boundaries replaced. Verify request/response schema, serialization, errors, auth, transactionality, persistence and cleanup. Include denied and duplicate events, concurrent requests, timeouts and partial failure. Inspect service config before launch: approved local database, queue, email sink and provider sandbox; fail closed for unknown endpoints.

Example matrix:
| Boundary | Positive | Negative / recovery |
| --- | --- | --- |
| API + database | Valid request creates one record | Invalid input creates none; duplicate request follows contract |
| Queue + worker | One durable successful result | Retry after transient failure does not duplicate side effect |
| Auth + service | Own-resource request succeeds | Other actor denied; DB unchanged |
| Storage + DB | Metadata and authorized object retrieval | Upload failure leaves no invalid committed state |

Use a disposable schema/database or isolated namespace and deterministic seeds. A transaction rollback in test process may not isolate an app using separate connections; verify teardown strategy. Do not substitute admin/service credentials for normal roles when testing authorization. Use independent fixture identifiers per worker. Record actual boundary types, provider mode, request IDs, assertions and whether state was read back. No unapproved live requests, email sends, uploads or costs. Test adapter contracts against official schemas and approved fixtures; version them. Do not claim production parity solely from mocks. Capture regression failures and route changes through approved fixes.
