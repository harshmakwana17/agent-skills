# Technical diagrams and Mermaid

Choose the diagram according to the question: context for system boundary; container for deployable units; sequence for interactions; ERD for entities; state for lifecycle; deployment for environments; flowchart for process. Use C4 terminology consistently when chosen. Label direction, relationship semantics, cardinality, trust boundaries and external dependencies. Distinguish synchronous calls, asynchronous events and proposed connections.

For Mermaid, PlantUML or another renderer check installed version and syntax support. Avoid private hostnames, credentials, internal customer identifiers and unsafe remote includes. Use readable node IDs and quoted labels; avoid complex styling that reduces portability. Include an equivalent prose description and legend. Test rendering in the target environment if authorized; syntax review is not a rendered test.

Example (illustrative, not observed): a browser requests an API; the API checks authorization before reading a database; the database response returns through the API. Represent that flow only if the project actually matches it. For an ERD verify nullable keys, uniqueness and relationship cardinality against schema constraints. Deliver source diagram, text alternative, version and evidence. Acceptance: relationships match code, labels remain legible and diagrams do not assert unverified flows.
