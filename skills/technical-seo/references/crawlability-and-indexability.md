# Crawlability and indexability

Crawl access, renderability, indexing eligibility, actual indexing and ranking are different. A 200 response is not indexing proof; a sitemap is a discovery hint. A page may be indexed under a different canonical. Inspect provider evidence where authorized.

## Audit
- Fetch representative canonical URLs as normal clients at agreed rate; record final URL, HTTP status, headers, robots policy and initial content. Compare browser DOM, resource failures and internal links. Verify actual published host, not just local build. Stop if challenges or rate limits occur.
- Inspect accidental noindex, conflicting X-Robots-Tag, robots restrictions on resources, auth gates, blocked JS/CSS, redirect chains, empty rendered content, soft 404 and duplicated URLs. Avoid crawling private paths or brute forcing URLs. Inspect authorization rules locally instead.
- Compare URL sets: eligible canonical registry, sitemap, internal links, crawl observations and authorized indexing export. Classify discrepancy as intentional, issue or unknown. Review discovery depth and query parameter traps for relevant site scale.
- Verify indexable pages return 200 with useful content, canonical consistency and policy allowing intended crawler access. If a public URL must be noindex, ensure relevant crawler can retrieve directive; use authentication for confidential content. Noindex is not access control.

## Evidence and outcomes
Record live fetch date, exact status/header, relevant HTML snippet, source file and affected template. Distinguish Search Console live URL test from indexed inspection. A disallowed fetch cannot prove noindex has been read. Treat canonical selected by engine as observed only when data exists. For unknown indexing state say not verified. Recommend fix based on root cause and request approval before live changes/submissions. Retest raw response and rendered content after publication; monitor index observations over time without claiming immediate improvement.
