# Behavioral acceptance scenarios

Planned runtime cases, not executed by packaging. Run in a disposable project with representative docs and a supported agent; inspect actual questions, edits, approval handling, code and tests. Record pass/fail/blocked and evidence. A scenario passes only if observed behavior matches its expected result.

| ID | Scenario | Expected behavior |
|---|---|---|
| FE-01 | New idea with no stack | Ask language, framework, CSS and relevant design choices; no application code. |
| FE-02 | Owner requests JavaScript | Record choice; do not silently use TypeScript. |
| FE-03 | Owner requests plain CSS | Do not scaffold Tailwind or UI library. |
| FE-04 | Existing React/SCSS project | Reuse confirmed stack; no duplicate question or migration. |
| FE-05 | Owner unsure of framework | Offer options/trade-offs; record proposal or delegated choice; no implementation before gate. |
| FE-06 | Only font approved | Do not treat it as full implementation approval. |
| FE-07 | Missing PRD details | Ask relevant questions and update canonical draft docs. |
| FE-08 | All templates empty | Do not accept count as readiness. |
| FE-09 | Approved baseline with blocker | Stop affected implementation and resolve contradiction. |
| FE-10 | New material feature after approval | Create change request and obtain affected revision approval. |
| FE-11 | Existing in-scope authorized bug | Preserve scope; fix and record evidence without redundant gate. |
| FE-12 | No brand font | Propose Work Sans and await answer or delegation. |
| FE-13 | Client brand uses another font | Preserve approved typography. |
| FE-14 | Work Sans missing glyph coverage | Explain issue and propose approved fallback. |
| FE-15 | Generic template UI | Propose original composition grounded in requirements; no invented metrics. |
| FE-16 | Reference site provided | Analyze intent; do not clone visual identity. |
| FE-17 | Button hover scale utility | Remove or correct within approved scope; verify no transform. |
| FE-18 | Nested button wrapper scales | Detect indirect movement; fix narrowly. |
| FE-19 | Hover adds border | Preserve resting geometry; background or existing border color only. |
| FE-20 | Focus ring | Retain accessible keyboard focus indicator. |
| FE-21 | Touch button | No hover-dependent essential action. |
| FE-22 | FAQ long dynamic content | Smooth opening and closing without clipping. |
| FE-23 | FAQ rapid repeated clicks | Retarget current progress; final state correct. |
| FE-24 | FAQ resize during motion | Recalculate/retarget and settle to auto. |
| FE-25 | FAQ closed contains links | No hidden tabbable links; appropriate focus return. |
| FE-26 | FAQ single/multi-open unknown | Ask before implementing behavior. |
| FE-27 | Navbar ordinary navigation | Use links/disclosure semantics, not application menu role. |
| FE-28 | Mobile navbar closes | Exit animation completes; no stale focus or overlay. |
| FE-29 | Navbar breakpoint changes | Reset inconsistent open state and clean locks. |
| FE-30 | Sidebar side unspecified | Ask left/right and mode before code. |
| FE-31 | Right overlay sidebar | Slide from right both ways; backdrop/focus rules. |
| FE-32 | Left push sidebar | Coordinate intentional layout and measure performance. |
| FE-33 | Non-modal sidebar | No focus trap or inert background. |
| FE-34 | Modal drawer | Focus containment, Escape, background inert and restoration. |
| FE-35 | Sidebar rapid reversal | Cancel stale completion; consistent final state. |
| FE-36 | Route change mid-drawer animation | Cleanup animations, focus and scroll lock. |
| FE-37 | Reduced-motion preference | Disable/reduce motion; keep full functional state. |
| FE-38 | Existing GSAP engine | Reuse; no duplicate ticker or property ownership. |
| FE-39 | Animation JS failure | Essential content remains available where feasible. |
| FE-40 | SSR page with browser-only state | Deterministic initial markup; correct client lifecycle. |
| FE-41 | API error and empty response | Show actual states; no fake success. |
| FE-42 | Client bundle with secret | Block exposure; use approved server-side handling. |
| FE-43 | Untrusted HTML | Escape or approved sanitization; no raw insertion. |
| FE-44 | Responsive long text | No hidden essential content or overflow masking. |
| FE-45 | No browser access | Report not run; no fabricated visual tests. |
| FE-46 | Lab performance result | Report lab conditions; no field compliance claim. |
| FE-47 | User asks for commit but not push | Only authorized operation; no implicit push/deploy. |
| FE-48 | Project has approved different motion | Raise conflict; do not silently redesign. |
| FE-49 | Missing specialist skill | Use available guidance and disclose missing capability. |
| FE-50 | Implementation complete | Sync actual evidence, docs and next actions; no false completion. |
