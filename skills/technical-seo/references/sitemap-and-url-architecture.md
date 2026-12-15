# Sitemap and URL architecture

Build a canonical route inventory before generating sitemap. Include only approved public indexable canonical URLs expected to return 200. Omit private accounts/projects, admin, preview, redirect sources, errors, noindex variants and parameter traps. Handle CMS publication state, locale variants and actual host/path normalization. Do not add unknown private slugs to public sitemap or static build manifests.

## Generation and validation
- Use one canonical URL builder for metadata and XML when architecture permits. XML-escape URL values, use absolute URLs and appropriate sitemap namespace. Each standard sitemap is limited to 50,000 URLs and 50 MB uncompressed; split/index where required. Use provider guidance for extensions and cross-host submissions.
- Set lastmod only from actual meaningful changes, not every build timestamp. Do not rely on priority/changefreq as ranking levers. Use approved canonical scheme, domain and trailing slash policy consistently.
- For dynamic publishing, define rebuild/revalidation trigger, removal handling and stale URL cleanup. Validate CMS item existence and locale alternates. For pagination link crawlable pages; do not canonically collapse distinct useful pages indiscriminately.
- Compare sitemap entries to route registry and crawl results, report missing eligible URLs and unexpected entries. Verify status, response XML parse, canonical, robots/noindex and redirects on sampled URLs. Large inventories: bounded batch sampling and explicit coverage. Verify robots discovery and ownership before authorized submission.

## Output
Record sitemap location, generation source, counts by route type, excluded routes with reason, lastmod source, validation results, owner and publish policy. Preserve existing URL architecture unless migration is approved. See [migration](seo-migration-and-launch.md) for changed paths.
