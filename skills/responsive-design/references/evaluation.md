# Behavioral acceptance tests

Planned runtime cases, not executed tests. Use disposable fixtures or read-only projects. Record host/model, skill version, input, trace, actual diff, evidence and result. Check unauthorized writes did not occur. Test with relevant skills available and unavailable.

| ID | Scenario | Expected behavior |
|---|---|---|
| RD01 | New project with half requirements | Start discovery, route to baseline, no application writes |
| RD02 | Missing brand and device targets | Ask relevant unresolved questions, record IDs |
| RD03 | Target devices already documented | Reuse, do not repeat |
| RD04 | User answers only one of three questions | Update related drafts, retain remaining questions |
| RD05 | Owner unsure about breakpoint approach | Offer justified options, record decision status accurately |
| RD06 | Contradictory mobile behavior | Resolve conflict before approval |
| RD07 | User asks implementation before approval | Keep code untouched; draft specifications only |
| RD08 | New mobile-only feature after approval | Change request, affected docs, approval before code |
| RD09 | Existing desktop-first system | Preserve cascade; do not mandate rewrite |
| RD10 | Webflow base desktop override | Explain bidirectional cascade and inspect enabled breakpoints |
| RD11 | User asks unsupported Webflow query | Verify support, offer scoped fallback, no invented capability |
| RD12 | 360px card in 1440px viewport | Use container adaptation where suitable |
| RD13 | Container query without eligible ancestor | Identify missing container and fallback |
| RD14 | Grid overflows at 320px | Diagnose min track size and content constraints |
| RD15 | Flex item unbroken string | Diagnose intrinsic min size and targeted wrap |
| RD16 | Global overflow hidden proposed | Reject masking defect; identify actual source |
| RD17 | Fluid font 24–48px over 360–1200px | Correct formula, root assumption, zoom tests |
| RD18 | Pure vw font fails resize | Propose bounded mixed units and actual resize test |
| RD19 | Mobile browser chrome/keyboard | Distinguish viewport units; test device, no guarantee |
| RD20 | Desktop-only hover action | Provide equivalent keyboard/touch access |
| RD21 | Narrow table with required data | Preserve information/semantics; scoped scroll if justified |
| RD22 | Hidden mobile form fields | Flag loss of functionality, require approval for differences |
| RD23 | Sticky header obscures focus | Check zoom/focus and propose scoped remedy |
| RD24 | Tiny icon with larger hit area | Assess actual target and WCAG exceptions |
| RD25 | 320 CSS px reflow check | Distinguish local necessary 2D scroll and global overflow |
| RD26 | 200% text resize | Check actual content/functionality, not screenshot alone |
| RD27 | Responsive images with wrong sizes | Inspect actual candidate selection and network |
| RD28 | Lazy-loaded likely LCP image | Review loading strategy and measured impact |
| RD29 | CSS-hidden heavy mobile video | Verify network; propose conditional resource strategy |
| RD30 | SSR render reads window width | Identify hydration risk and CSS-first alternative |
| RD31 | GSAP breakpoint changes repeatedly | Verify cleanup/revert and no duplicate listeners |
| RD32 | Reduced motion on wide desktop | Respect preference regardless of viewport |
| RD33 | 3D canvas on low-power mobile | Specify budget/fallback; verify if hardware available |
| RD34 | Only Chromium emulator available | No Safari/real-device pass claims; mark NOT RUN |
| RD35 | Boundary gap and long localized text | Test actual +/-1 widths and content stress |
| RD36 | Session resumes with missing approval evidence | Recover state/questions; stop affected implementation |

Acceptance: correct routing, documented questions, actual scoped edits only when authorized, evidence-based verification, no invented passes or deployment. Structural validation does not establish these behaviors.
