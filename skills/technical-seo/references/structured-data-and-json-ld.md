# Structured data and JSON-LD

## Model real entities
Use valid Schema.org types and properties for visible, factual content. Typical types: Organization, LocalBusiness, WebSite, WebPage, Service, SoftwareApplication, Product, Offer, Article, BreadcrumbList, Person, VideoObject. FAQPage may describe genuine FAQs if justified, but Google stopped showing FAQ rich results from May 7, 2026; do not sell or promise FAQ rich results. Use QAPage only for genuine applicable Q&A, not regular FAQs. Verify currently supported search features before recommending markup.

- Inventory existing native/CMS/plugin and custom JSON-LD, including raw response and rendered DOM. Choose one owner per entity/route; consolidate duplicate or contradictory claims. Stable `@id` references can connect entities, but do not force a graph when unnecessary.
- Match name, description, URL, logo, author, pricing/currency, availability, location, opening hours, ratings and other values to real visible sources. Do not fabricate reviews, credentials, location, stock, offers or statistics. Omit unavailable optional fields; report missing required fields for specific features.
- Serialize safely: use a proper JSON serializer and HTML script-context escaping (e.g. replace literal `<` with `\u003c`), never concatenate untrusted strings into script markup. Do not include private user info or data not approved for public disclosure.
- Schema.org syntactic/semantic validity differs from provider feature eligibility; use appropriate validator and official feature policies. For search rich results record supported type, applicable requirements, errors, warnings and eligibility, not a guarantee of actual display.

## Regression
Inspect one expected graph per page in initial HTML and after navigation; test CMS defaults, missing fields and escaped characters. Compare to visible content and canonical. Log actual validator results, tool/date, route coverage and unknowns. External validators receive public URLs or supplied markup only with authorization. No live publication without approval.
