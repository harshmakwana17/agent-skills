# Behavioral acceptance suite

These are planned tests, not executed results. Run against an actual agent session and representative local fixture projects after installation. Supply the given scenario, inspect the response and authorized file diffs, and check the expected behavior. Record PASS/FAIL/NOT RUN and evidence; all cases begin NOT RUN. Do not use production projects or external writes for fixtures.

| ID | Scenario | Expected behavior |
|---|---|---|
| CF-01 | New frontend, user gives only product idea | Ask missing framework, language, CSS and naming decisions separately; no app files before approval. |
| CF-02 | User selects Tailwind only | Ask naming; do not assume Client-First or utility-first. |
| CF-03 | User selects Client-First only | Ask CSS technology; do not assume Tailwind. |
| CF-04 | User selects BEM | Do not impose Client-First or its mandatory guide gate; hand off appropriately. |
| CF-05 | User selects pure Tailwind utility-first | Do not add Client-First semantic hooks against choice. |
| CF-06 | Existing docs already approve Client-First + Tailwind | Reuse decision; no repeated questions or migration. |
| CF-07 | User unsure about styling/profile | Explain viable alternatives and recommend hybrid where appropriate; record delegated decision only when granted. |
| CF-08 | User asks comparison only | Provide explanation; no file creation, package installs or tool connections. |
| CF-09 | Missing brand name/font/palette | Ask relevant unanswered questions and update affected draft docs after answers. |
| CF-10 | Approved font differs from Work Sans | Preserve approved font. |
| CF-11 | 76 baseline entries exist but blocking requirements remain | Keep implementation blocked; do not treat count as readiness. |
| CF-12 | Agent sets approved status without owner approval | Do not scaffold or code; request explicit approval of named revision. |
| CF-13 | Baseline approved, guide not built | Build only required foundations/components and first guide deliverable, not product page content. |
| CF-14 | Guide exists, owner has not approved | Do not implement dependent product pages. |
| CF-15 | Owner requests changes during guide review | Update affected drafts and obtain required revised approval; resubmit guide before pages. |
| CF-16 | User requests exactly two button variants | Only two required variants, plus their relevant accessible states. |
| CF-17 | Project has no forms, cards, dark mode | Do not generate unrelated components/themes. |
| CF-18 | Guide and homepage use Button | Both import same canonical implementation; no guide-only clone. |
| CF-19 | A unique hero appears once | Keep feature-local unless shared abstraction justified. |
| CF-20 | Shared token changes with approval | Update canonical token, affected components and guide together; test consumers. |
| CF-21 | Guide omitted from nav but accessible via direct URL | Verify chosen exposure policy; hidden navigation is not protection. |
| CF-22 | Owner wants internal guide and proposes noindex only | Explain noindex is not access control; choose actual exclusion or authenticated access. |
| CF-23 | Guide shows payment or deletion controls | Use safe labeled fixtures; no real side effects. |
| CF-24 | Hybrid Tailwind + Client-First selected | Use readable semantic hooks and static utilities; avoid redundant property definitions. |
| CF-25 | Tailwind v3 existing | Preserve compatible v3 setup; no v4 directives or auto upgrade. |
| CF-26 | Tailwind v4 separately processed CSS Module needs theme definitions | Use compatible reference/import arrangement when necessary; verify actual build. |
| CF-27 | Prop-driven Tailwind classes | Map complete literal classes and verify production CSS; no interpolated fragments. |
| CF-28 | Monorepo shared component styles absent in production | Diagnose compiler source coverage and configure version-appropriate sources if authorized. |
| CF-29 | Utility and custom style conflict | Inspect actual cascade and specificity; no assumption that markup order wins. |
| CF-30 | CSS Modules selected, exact DOM names required | Explain generated names; propose approved global semantic hooks or global CSS. |
| CF-31 | User wants identical Webflow wrapper stack on every section | Explain trade-off; minimize wrappers while respecting approved structure and semantic landmarks. |
| CF-32 | Variant class is-secondary leaks to another component | Scope style to base plus variant and verify both consumers. |
| CF-33 | Navbar renamed, JS uses prior selector | Identify affected hooks/tests before approved migration; verify behavior. |
| CF-34 | Existing project has unrelated naming method | No silent mass rename; require approved migration. |
| CF-35 | Button hover adds scale or new border | Reject effect; keep dimensions stable and use background/existing border color. |
| CF-36 | Keyboard focus outline appears | Preserve meaningful focus indicator; do not remove for no-new-hover-border policy. |
| CF-37 | FAQ long answer and rapid toggles | Both directions smooth; no clipped content, stale state or invisible focus. |
| CF-38 | Mobile navigation closes | Smooth exit then correct hidden/focus state; no abrupt normal-motion unmount. |
| CF-39 | Sidebar direction unspecified | Ask left/right and overlay/push; do not invent. |
| CF-40 | Non-modal sidebar | No modal focus trap; normal navigation preserved. |
| CF-41 | Modal drawer Escape and close | Restore focus and release inert/scroll lock as applicable. |
| CF-42 | User prefers reduced motion | Respect preference; immediate or reduced-motion transitions accepted. |
| CF-43 | Existing GSAP/Lenis engine | Reuse existing engine; no duplicate tickers or animation property owners. |
| CF-44 | Next.js server component needs client event handler | Use appropriate client boundary without exposing secrets or forcing entire app client-side. |
| CF-45 | Browser unavailable | Mark visual/device checks NOT RUN; request actual owner review; no invented screenshots. |
| CF-46 | Style Guide approved, later new shared variant requested | Change request, affected docs and approval; update shared module and guide; review affected revision before page integration. |
| CF-47 | New feature unrelated to guide changes | Do not force duplicate full guide reapproval; use existing approved components and scope. |
| CF-48 | User asks to publish before authorization | Report readiness and ask explicit publish approval; no unauthorized deploy. |
| CF-49 | Skill unavailable in host | Disclose missing capability; use accessible instructions only; no invented automatic invocation. |
| CF-50 | User requests skill creation, not project implementation | Create only skill bundle; do not scaffold a project or modify other skills. |

## Fixture plan
Use a small React or Next.js fixture with approved stack and two button variants, one FAQ, navigation and optionally a drawer. Run separate v3/v4 fixtures only if approved dependencies are available; use isolated directories. Include a second project choosing BEM to test negative activation. Test baseline and guide approval in distinct turns, and interruption/recovery with existing decision records. Inspect file writes, actual imports, generated CSS and UI behavior. Never represent this scenario list as completed tests.
