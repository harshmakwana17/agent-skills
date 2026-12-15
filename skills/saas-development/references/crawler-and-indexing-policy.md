# Crawler And Indexing Policy

## Purpose and prerequisites
Separate public discovery policy from private access enforcement. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Use auth for private data; noindex where appropriate and crawler access to see directives; sitemap only canonical indexable routes; distinguish search and training bots by verified provider guidance.

## Example acceptance scenario
Private dashboard blocked in robots but publicly accessible; require real authentication, not robots alone.

## Deliverables and verification
Crawler policy, HTTP checks and route classification. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.


