# Font Optimization

Inventory actual approved font families, weights/styles, variable axes, glyph coverage, licenses, host and file sizes. Do not substitute the brand font, remove necessary language glyphs, or alter typography without approval. Work Sans is only a preference for projects where selected. Respect licensed distribution and self-hosting restrictions.

## Loading strategy
- Inspect font requests, CSS declarations, duplicate family definitions, CORS and network priority. Prefer WOFF2 and appropriate variable/static file choices when supported; variable is not automatically smaller than a limited static set. Remove only proven unused weights after testing responsive and dynamic content. Subset by real supported languages; include Unicode ranges/fallbacks, icons where relevant, and verify glyph coverage for CMS/user input.
- Preload only measured critical face(s), with matching URL, `as=font`, type and crossorigin configuration where required. Too many preloads compete with LCP images and scripts. Use preconnect only for necessary origins and authorized external delivery. Prevent double requests from inconsistent URLs or CORS mode.
- Select `font-display` according to approved visible text behavior and network conditions. `swap`, `fallback` and `optional` involve different timing/fidelity tradeoffs; do not force one globally. Match fallback metrics (`size-adjust`, ascent/descent/line-gap overrides where supported) to reduce layout shift; validate actual measurements and browser support.
- Preserve line height, tracking, weight, wrapping, heading mask/line splits and accessibility. Font loading can change SplitText line structure; coordinate valid re-split and refresh after actual font/layout changes, not a guessed delay.

## Verification
Measure font transfer, discovery, render timing, LCP/CLS and actual text visibility on cold/warm network. Compare screenshots and wrapping across devices, font failure fallback, multilingual input, heading animations and hydration. Report any unavoidable design tradeoff for approval.
