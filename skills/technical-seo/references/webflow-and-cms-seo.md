# Webflow and CMS SEO

Use native Webflow page/site SEO, CMS fields, sitemap, robots and redirects where supported by actual plan and Designer settings. Verify current official docs before suggesting a feature. No Webflow MCP dependency. Do not publish, change settings or edit live CMS without explicit authorization. Client-First naming only when selected.

## Planning
Define CMS collections, fields and public template inventory: title, slug, summary, SEO title, meta description, social image, image alt, author/update date where meaningful and related items. Required vs optional fields and approved fallback logic must be documented. Maintain unique metadata contract (59 max, hyphen separator), human descriptions, 1200x630 social images and H3 FAQ questions. If native field constraints make exact rules impractical, flag and agree implementation.

## Audit and implementation
- Review page settings and CMS bindings, global canonical base, custom head code, default/fallback meta fields, locale settings, sitemap publication and robots directives. Avoid duplicate canonicals, OG tags or JSON-LD from native features plus custom code. Use custom code only where needed and state exact placement (page head, site head, embed or body).
- Check published HTML, CMS dynamic content, nested collection links, draft/archive handling, noindex and staging domain policy. Staging should be access-controlled if confidential; noindex alone is not privacy. Ensure forms and interactions remain functional.
- Plan URL changes and approved 301 mapping before changing slugs; verify old paths and live response. Localized pages need correct alternates and self-canonicals. Check auto-generated sitemap excludes intended nonindex pages or propose supported alternative.

## Verification
Compare Designer settings with actual published response on authorized domains. Check desktop/mobile, page and CMS template instances, missing fields, social preview assets and accessibility. Record source settings/field names, published revision/date and limitations. If only Designer preview available, mark live behavior not verified.
