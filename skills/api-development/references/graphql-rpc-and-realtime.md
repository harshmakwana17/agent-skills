# GraphQL, RPC and realtime APIs

Use only approved protocol/framework versions. GraphQL is not automatically faster or safer than REST. Keep business logic in shared services and authorize at resolver/resource/field boundaries. Scope request loaders to the caller; never share private cached results across users. Define nullability and error/partial-data semantics. Use bounded depth, complexity, aliases/batches, page size and execution deadline based on workload. Introspection policy and persisted/trusted operations are defense-in-depth, not substitutes for access control. Test expensive authorized queries and forbidden nested fields. Do not expose raw resolver errors.

## RPC
Use canonical IDL, stable service/method identifiers, deadlines, cancellation, metadata allowlists and documented error mapping. With protobuf avoid reusing retired field numbers; reserve removed numbers/names as appropriate. Test old/new clients and servers, transport/proxy support and authentication metadata. Avoid relying on client deadlines alone to stop server work; propagate cancellation where supported.

## SSE vs WebSocket
| Concern | SSE | WebSocket |
|---|---|---|
| Direction | server to client | bidirectional |
| Connection | HTTP event stream | upgraded connection or supported equivalent |
| Resume | Event IDs and replay/resync contract | app-defined sequence/resume |
| Credentials | native EventSource options limited; approved cookie/origin or supported alternative | approved handshake and message auth; browser header limitations |
| Cleanup | close stream on unmount/disconnect | close socket and listeners; release subscriptions |
Native browser EventSource cannot set arbitrary headers; browser WebSocket constructor likewise does not accept arbitrary request headers. Choose a supported secure mechanism; never put long-lived bearer tokens in query strings. Validate Origin for browser sockets when relevant, authenticate handshake and authorize each action/subscription. Revalidate permission changes and expiry; close/revoke unauthorized streams.

## Stream contract
Define event names, schema/version, sequence/cursor, ordering scope, heartbeat, retry/reconnect strategy, replay retention, resync snapshot, max message size, per-principal connection/subscription limits, slow consumer handling, backpressure and disconnect cleanup. Avoid unbounded queues; coalesce/drop only events explicitly safe to lose. Reconnect with bounded exponential backoff and jitter; after cursor expiry use authorized snapshot plus deduplicated replay. Document infrastructure buffering, idle timeouts and connection lifetime. Test offline/reconnect, duplicate events, missed cursor, tenant change, permission revocation and slow consumers. Do not assume exactly-once delivery or ordered messages across independent producers.
