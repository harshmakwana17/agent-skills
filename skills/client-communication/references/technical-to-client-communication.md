# Technical-to-client communication

Translate technical details into impact, current status, reason and requested decision. Use plain English, then optional technical context for the client's technical contact. Keep precise terms when necessary: redirect, H1, staging, CMS, DNS, SSL, authorization, API and backup. Avoid suggesting a fix was tested or deployed when only identified.
Explain tradeoffs honestly: changing a shared component may affect multiple pages; updating DNS can affect website and email; database rollback can be different from application rollback. Refer to specialists for implementation. Do not exaggerate risk or make security assurances unsupported by evidence.
A useful pattern: issue → observed effect → what has been checked → proposed next step → required access/approval. For unresolved causes say investigation is pending, not a guessed diagnosis. Keep credentials and private logs out of client drafts.
