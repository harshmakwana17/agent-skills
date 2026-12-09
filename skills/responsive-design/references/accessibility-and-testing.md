# Accessibility and cross-device verification

Use approved target (default WCAG 2.2 AA for web). These checks are a subset, not a complete conformance audit.
- Reflow SC 1.4.10: non-excepted vertical-scrolling content at width equivalent to 320 CSS px should not lose information/functionality or require two-dimensional scrolling (horizontal-scrolling content at height equivalent to 256 CSS px). Test desktop 1280 CSS px at 400% zoom or equivalent, not just a mobile screenshot. Two-dimensional content such as certain maps or tables may qualify for exception; scope the exception to the necessary content.
- Resize Text SC 1.4.4: text can be enlarged to 200% without loss of content/functionality, subject to criterion exceptions. Do not disable user zoom.
- Orientation SC 1.3.4: do not restrict display to one orientation unless essential. Test short landscape.
- Target Size Minimum SC 2.5.8: 24 by 24 CSS px or applicable exceptions (including spacing). Prefer larger comfortable hit areas around 44 CSS px where practical; distinguish this preference from AA requirement and from AAA 2.5.5. Measure interactive target, not icon.
- Keyboard access, visible focus, focus not entirely obscured (AA), semantic order, contrast, non-hover access and dismissible/hoverable/persistent additional hover/focus content where applicable. Respect reduced motion; evaluate flashing and pause requirements separately. Do not claim every reduced motion preference is a standalone AA criterion.

## Test matrix
Record OS, browser/version, viewport CSS dimensions, zoom, DPR, orientation, input, environment (real device / emulator / desktop resize), project revision, test ID, expected and actual outcome, evidence location and PASS/FAIL/NOT RUN. Use representative narrow/intermediate/wide sizes and actual query boundaries -1 / exact / +1 CSS px where practical. Include landscape, 200% text resize, 400% zoom, long text, RTL if approved, loading/error/empty states, keyboard, touch, reduced motion and browser chrome/keyboard changes. Test Chrome, Firefox, Safari and Edge according to approved support; Chromium emulation is not Safari or a physical device.

## Automated vs manual
If browser automation available and authorized, use existing harness (e.g. Playwright) to measure viewport/document scroll dimensions, assert important content visibility and enabled controls, exercise navigation/forms, inspect console errors and capture screenshots. Page width checks are a signal; diagnose intentional local scroll, offscreen transformed elements and subpixel rounding before deciding pass/fail. Screenshots and axe-style scans supplement rather than replace keyboard/manual/assistive technology checks. Never invent screenshots, test output or device coverage.

## Performance
Record actual environment, throttling, cache, device and repeat count. Inspect image candidates, network transfers, layout shifts, resize costs and expensive animations. Compare against approved budgets; do not use arbitrary Lighthouse thresholds as requirements. If tracking Core Web Vitals, distinguish lab diagnostics from field LCP/INP/CLS and 75th percentile populations; no field claim without field data. Verify fallback and graceful degradation when features unsupported or JS fails where relevant.
