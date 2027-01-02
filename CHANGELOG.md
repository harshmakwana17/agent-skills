# Changelog

Record meaningful changes to the library and each skill. Skill versions are independent; do not confuse a repository commit with a published release.

## Unreleased

### CoreKit

- Set Lucide, Hugeicons Free and Phosphor as the supported default UI icon families across all skills.

- All 39 skills require explicit scope approval, present every supplied option, and define web motion requirements for panels, headings, buttons, and links.

- Refresh labels, hover colors, animated tabs, progress rails and the full-width animated footer. Load the animation player on demand.
- Add server-readable HTML, structured data, and a Vercel build with 39 skill pages, a sitemap and configurable canonical domain.

- Consolidate the landing page into thirteen areas including the hero and footer. Keep an interactive demo, project planner, shared skill explorer, a checkout workflow, toolkit installation, resources and security answers.
- Add Blueprint simulation, opt-in brief sharing, Markdown export and combined ZIP downloads across Blueprint, kits and Studio.
- Retain all reference guides in Studio. Remove the landing page guide index, checklist, learning tracks, estimator, version viewer, skill comparison, community feed and public work report.
- Add Studio collections, favorites, recent skills, raw Markdown, share links and downloadable skill archives.
- Apply CoreKit branding to the website, Studio, documentation, skill metadata, templates and repository URLs. The CLI now exposes only `corekit`. Existing skill IDs, versions and installation paths stay the same.

### Repository discoverability & animated README

- Add 6 self-contained animated SVG visuals under `assets/` (`hero-banner.svg`, `stats-bar.svg`, `how-it-works.svg`, `categories-overview.svg`, `workflow-animated.svg`, `footer-wave.svg`) with accessible `<title>`, `<desc>`, and reduced-motion fallbacks.
- Restructure `README.md` with clear **What It Does**, **How It Works**, comparison table, quick start, verified reference counts (**680** reference guides across **39** skills and **82** templates), accessible Mermaid workflow fallback, and direct-answer FAQ for SEO, AEO, and GEO clarity.
- Add an optional, experimental `llms.txt` index mirroring public canonical content (explicitly labeled as not a verified Google ranking requirement).
- Update GitHub repository description and topics (20 accurate topics aligned with library contents).
- Upgrade the lower README into a full animated, webpage-style layout with 11 additional SVG panels (`comparison-matrix.svg`, `inventory-grid.svg`, `quickstart-panel.svg`, 5 domain header banners, `templates-showcase.svg`, `repo-layout.svg`, `seo-aeo-geo-pillars.svg`), 2-column card grids, and collapsible `<details>` accordions (17 SVGs total, 0 raw Markdown tables remaining).
- Redesign all 17 animated SVGs in an authentic industrial telemetry aesthetic (`#050505` void black, `#0A0A0A` surfaces, `#222222` hairlines, 14-segment display typography, square-bracket telemetry readouts, and `#DC2626`/`#F05A24`/`#F59E0B`/`#FACC15` thermal spectrum bars).
- Add 47 clickable industrial SVG cards under `assets/cards/` (39 skill cards + 8 documentation cards), boost mobile legibility on domain headers, and replace all remaining raw HTML `<table>` grids in `README.md` for clean mobile stacking and desktop 2-column layout.
- Add interactive CoreKit Studio (`docs/index.html`, `docs/studio.css`, `docs/studio.js`, `docs/explorer-data.json`, `docs/sitemap.xml`, `docs/robots.txt`) featuring a left-sidebar IDE skill tree, smoothly animated dropdowns/accordions, live search, IDE tabs, safe Markdown inspector, and JSON-LD SEO/AEO/GEO metadata while keeping `README.md` intact.
- Embed animated `assets/studio-showcase.svg` clickable preview and collapsible Explorer quick-jump tree directly inside `README.md`, linking to the live GitHub Pages Studio while preserving all 64 existing thermal cards and banners.
- Upgrade `README.md` Skill Catalog into a GitHub-native collapsible IDE Skill Explorer framed by `assets/editor-frame-top.svg` and `assets/editor-frame-bottom.svg`, grouping all 39 thermal skill cards into 5 expandable domain folders with per-skill install command, activation prompt, and reference drawers.
- Upgrade all 47 thermal SVG cards (`assets/cards/*.svg`), animate all 7 previously static telemetry banners (`categories-overview.svg`, `comparison-matrix.svg`, `inventory-grid.svg`, `templates-showcase.svg`, `repo-layout.svg`, `seo-aeo-geo-pillars.svg`, `editor-frame-bottom.svg`), and expand `README.md` with open 2-column animated card grids and compact per-domain CLI/reference drawers while fixing truncated multi-line YAML descriptions for `skill-creator`, `ai-research`, and `system-design`.
- Upgrade CoreKit Studio (`docs/index.html`, `docs/studio.css`, `docs/studio.js`, `docs/explorer-data.json`) with a global `⌘K` Command Palette across all 39 skills, 680 references, and 10 docs, interactive 5-domain and thermal skill cards on Overview, responsive thermal coverage chart scrolling, `SKILL.md` section jump outline, Windows PowerShell install commands, mobile sidebar backdrop, and synced `CHANGELOG.md` + `llms.txt` metadata.
- Fix mobile Studio horizontal clipping/overflow (`min-width: 0` grid containment, wrapped `.telemetry-strip`, mobile bottom quick-nav, and `16px` search input), upgrade ranked 811-item search with instant live dropdown, scope filter chips (`All`, `Skills`, `Refs`, `Templates`, `Docs`), and keyword highlighting, boost dark-mode text color contrast and medium typography scale, and add compositor-only thermal specular card motion.
- Adopt the MIT License (`LICENSE`) and update `README.md` license metadata.
- Upgrade `docs/` (`index.html`, `og-image.png`, `llms.txt`, `sitemap.xml`, `studio.js`) with custom thermal `og:image`/`twitter:image`, pre-rendered semantic HTML for crawlers, `ItemList` + `HowTo` + `SoftwareSourceCode` + 7-question `FAQPage` JSON-LD, and an interactive **Skill Stack Composer** view.
- Add zero-dependency NPM CLI package (`package.json` + `bin/cli.mjs`) supporting `list`, `add`, `templates`, `--tool`, `--global`, `--dry-run`, and `--force`.
- Add GitHub Actions CI workflow (`.github/workflows/validate.yml`) to validate skill frontmatter, SVGs, relative links, template manifest, secrets, and CLI dry-run on every push and PR.

### Webflow Development - 1.2.0

- Require native Style Guide samples and verified shared classes before page construction. Cover heading styles, base buttons, variants, states and responsive values.
- Add a Style Guide coverage worksheet and 12 scenarios for 60 total evaluation cases.

### Webflow Development - 1.1.0

- Add Swiper alongside Splide and the native Slider, with per-carousel selection, editable Div Blocks, CMS and slot placement, scoped controls and lifecycle examples.
- Add a carousel worksheet and 12 evaluation scenarios, bringing the skill to 8 templates and 48 scenarios.

### Webflow Development - 1.0.0

- Add a Client-First workflow for native Webflow builds and HTML/CSS/JS conversions, including asset handoff, reusable components, slots, rem and clamp() sizing, sliders, motion and visual verification.
- Include seven working templates and 36 behavioral scenarios for evaluation.

### Repository foundation

- Add library introduction, maintenance rules, contribution guidelines, roadmap, and security guidance.
- Add installation, compatibility, skill standards, usage documentation, and a reusable skill template.
- Add repository ignore rules.

### Vibe Coding - 1.0.0 (existing skill)

- Includes planning, modular development, documentation-first bootstrap, context management, debugging, Git safety, testing, security, and completion reporting.
- Existing skill is preserved by the repository foundation update.

No release tag or runtime compatibility certification is implied by this changelog. Record verified platform tests and release dates when they occur.
