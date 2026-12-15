# IndexNow and indexing management

Default manual submission with explicit authorization. IndexNow informs participating search engines of changed URLs; it does not guarantee crawling, indexing or ranking. Verify current protocol and participating engines from official sources. Do not assume Google participates. For Google use supported Search Console/sitemap workflow; Google Indexing API is limited to eligible job posting and livestream pages, not general URLs.

## Steps
1. Confirm ownership, production domain, approved public changes and provider access. Collect added/updated/deleted URL list with actual source revision and date. Exclude private, staging, token-bearing, unrelated and duplicate URLs. Deleted URLs should return appropriate removal status, not invented content.
2. Verify current key format, hosting/location requirements and endpoint; store key/config appropriately (IndexNow key file is intended to be publicly retrievable for ownership verification, not a private API credential). Do not reveal unrelated secrets. Validate host, URL set and request limits.
3. Present exact payload scope, provider, expected side effect and cost if any. Obtain explicit approval before sending real request, even if implementation plan was approved. Use supported endpoint and protocol, bounded batch size, rate-aware retries; never loop requests on failure.
4. Record date, endpoint, URLs/count, actual status/error and follow-up. Accepted response is notification acceptance only; monitor indexing separately using authorized provider evidence. Do not fabricate success or instantly claim indexed.

## Search Console and removal
Submit approved sitemap or request indexing manually within supported workflows; respect quotas. Removal tools may be temporary; handle actual content/HTTP/noindex policy. No automated IndexNow hooks, scheduled submissions, new credentials or bulk changes without separate approval. See [monitoring](monitoring-and-search-console.md).
