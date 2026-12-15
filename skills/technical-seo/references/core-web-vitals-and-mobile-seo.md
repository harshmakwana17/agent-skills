# Core Web Vitals and mobile SEO

Use actual performance evidence and the Performance Optimization skill if installed. Good CWV thresholds: LCP <=2.5s, INP <=200ms, CLS <=0.1 at 75th percentile for field assessment, separate device groups. Lighthouse lab TBT is not field INP. Missing CrUX data is not proof of good or poor experience. No guarantee of rankings from a perfect score.

- Verify mobile/desktop content, meta directives, structured data, images and links remain equivalent where appropriate. Check viewport, reflow, readable text, touch controls, keyboard focus, media, sticky overlays and responsive states. Don't remove useful content on mobile solely for speed.
- Inspect network/render bottlenecks, hero asset priority, font loading, JS bundles, hydration and third-party costs. Preserve GSAP/Lenis/Three.js and editor features; optimize implementation before proposing design compromises. Respect reduced motion and accessibility. Use measured baseline and comparable runs.
- Record field data source/window, origin vs URL scope, device, availability; record lab tool/version, environment, throttling, cache and repeated-run median/variance. Differentiate benchmark and real-user outcomes. No invented scores or artificial optimization.

## Verification
Test approved page samples at relevant device sizes and network profiles, raw and hydrated content, functional flows and visual regression. Report measured performance deltas with limitations. Do not install monitoring, remove analytics or run production load tests without separate authorization. See [regression](seo-regression-and-verification.md).
