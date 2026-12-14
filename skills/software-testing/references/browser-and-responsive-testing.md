# Browser and responsive testing

Derive supported browsers, device classes, orientations, actual CSS breakpoints and user input methods from project requirements. Example viewport widths in CSS pixels: 1920, 1440, 1280, 1024, 768, 667, 390, 375, 320. Test breakpoint minus one, exact and plus one where relevant, with realistic viewport heights. Do not treat these as a universal device list. Record actual viewport, DPR, engine/version, OS, input type, zoom, theme, locale and real vs simulated device. Browser engine coverage differs from installed branded Chrome/Edge and physical Safari; report accurately. Use real devices when required and available, otherwise mark device coverage pending.

## Website QA checklist
- Navbar: every required route, dropdown, mobile toggle, keyboard and focus, sticky behavior, history and back/forward.
- Buttons and links: targets, accessible name, hover/focus/disabled state, anchors and offset, external destination policy. No new scale/lift/bounce/translation or new hover border when prohibited by approved design. Visible focus remains mandatory.
- Forms: labels, valid/invalid submissions, pending state, double-submit prevention, server failure and sandbox delivery.
- FAQ/sidebar/modal: open/close animation, Escape and focus behavior where appropriate, directional slide, scroll locking, long content and touch.
- CMS and list pages: real dynamic data, loading/empty/error, pagination/load-more, search/sort/filter combinations, URL state, back navigation, large/long content, special characters.
- Images/media: load/decode, aspect ratio, meaningful alternative text, fallback, video mobile and autoplay policies. Footer contact links and external links with safe GET only; avoid following sensitive or state-changing URLs.
- SEO/release checks: status codes, 404, redirect destination, title, description, canonical, robots, sitemap, structured data as required; distinguish rendered DOM from server HTML and real indexing. Technical SEO skill handles deep verification.

Look for horizontal overflow, clipping, overlapping content, offscreen focus, sticky headers obscuring anchors, safe area, virtual keyboard, scroll, orientation, 200% zoom and reflow as applicable. Measure overflow and locate the actual element; do not hide it globally. Verify responsive layout with screenshots and interaction, including drag/touch and keyboard. Record coverage by route/template and engine, not a vague 'mobile passed'.
