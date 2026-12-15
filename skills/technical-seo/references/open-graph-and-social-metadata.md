# Open Graph and large social previews

## Mandatory social contract
Default 1200 x 630 px landscape (about 1.91:1), high-quality PNG/JPEG, optimized bytes within target platform limits, relevant page-specific artwork when appropriate, consistent brand identity and safe cropping margins. LinkedIn recommends about 1.91:1 (1200 x 627); platforms may crop or choose different layout. Use approved design assets and text, not unapproved logos or invented content. Do not promise exact large display on every client.

Use absolute public HTTPS image URL returning image bytes with correct MIME and 200 without auth or expiring signature. Verify crawler access and response. Declare width/height matching actual image, meaningful alt, canonical og:url, appropriate type, site_name, title and description. Use Twitter/X `summary_large_image` and page-specific image, alt, title and description. Keep actual route head available in initial HTML, not JS-only tags. Avoid duplicate/conflicting tags from native/plugin plus custom code. Use versioned asset URLs if approved cache refresh strategy requires.

```html
<meta property="og:title" content="Page Topic - Brand Name">
<meta property="og:description" content="Approved page description">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/page">
<meta property="og:site_name" content="Brand Name">
<meta property="og:image" content="https://example.com/og/page.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Meaningful description of the artwork">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Page Topic - Brand Name">
<meta name="twitter:description" content="Approved page description">
<meta name="twitter:image" content="https://example.com/og/page.png">
<meta name="twitter:image:alt" content="Meaningful description of the artwork">
```
Example only; HTML-escape actual text/URL, use real dimensions/type and approved values. Keep normal title/description contract independently verified.

## Verification
Check initial head on every approved public route or documented sample, actual image download/size/MIME, contrast/readability/crop at small preview sizes, metadata uniqueness, canonical and asset response. Use LinkedIn Post Inspector, Meta Sharing Debugger and platform preview tools when available and authorized (external fetch/cache refresh can be a live action). Test WhatsApp/X preview where possible without publishing unapproved posts. Record platform/client/date, actual observed layout or not verified. Caches can retain previous images; don't assume fresh scrape or guaranteed presentation. Social preview is not a ranking guarantee.
