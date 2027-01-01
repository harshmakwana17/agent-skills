# Agent Skills landing page

Copy this directory into a new repository, excluding node_modules and dist. Use Node.js 22 and run `npm ci` followed by `npm run build`. Publish the contents of dist to any static host. For local testing, run `npm run preview` with Python 3 installed.

The standalone page links to the original hosted Studio. The searchable catalog is a local snapshot of the library's explorer-data.json. Update catalog.json when skills change.

To refresh the original agent-skills repository's docs site, run `node build.mjs ../docs` from website in that repository. This uses local Studio links. The previous homepage remains at docs/landing-backup.html alongside its original CSS and JS.

The build appends a content version to the JavaScript and CSS URLs. Deploy the generated index.html together with both bundles.

## Motion and content

Lenis smooths wheel scrolling using the GSAP ticker. Touch and keyboard scrolling stay native. The play/pause control changes visual effects independently of Lenis. System reduced motion keeps native scrolling. Each walkthrough has one progress line tied to the selected step. Both install menus use Radix Select and share the styling in interactions.css.

GSAP animates section headings, the library wave, mobile navigation and rolling link text. RollingLink.jsx keeps the full accessible name on the link. Search fields show focus on the outer label. The hero pause control also disables GSAP entrances. Reduced motion skips automatic animation.

The template search uses templates.json, a snapshot of the entries and additional files from the library's explorer-data.json. Keep the paths relative to templates/project-template when refreshing it.

Atmosphere.jsx draws the rising vapor, embers and moving light along the rim of horizon.webp. The GSAP ticker updates the visible horizon band at up to 30 frames per second. The star field is painted once per size and animated with CSS. The four 384px texture tiles in public/vapor.webp are arranged horizontally. Keep the Studio image at its natural aspect ratio so the effects stay aligned.

## Discovery sections

The interactive skill map at `#skill-graph` groups the skills in catalog.json by domain. Keep each skill’s version and slug in sync with explorer-data.json. Each bar represents the number of entries in guides.json for one skill, in catalog order. The map links directly to the selected skill and its guides in Studio. On narrow screens a domain picker replaces the branching graph.

The walkthrough uses the Debugging skill’s reproduction, root cause and verification guides. Replay simulates two local responses, with no backend or AI call. The steps follow scroll when the scene fits the viewport. The controls also work independently on smaller screens and with motion paused.

The Workflow demonstrates a checkout redesign. Each step pairs a copyable prompt with an original SVG animation built in WorkflowArt.jsx using the light Lottie player. Offscreen scenes pause. Both walkthroughs use the scroll and manual controls in Scenes.jsx.

The toolkit uses this project's CLI and supports multiple skill names. The [Vercel skills CLI](https://github.com/vercel-labs/skills) is a separate installation tool.

Refresh guides.json from the skills array in explorer-data.json when the library changes. Each skill slug maps to an array of filename and title pairs. The Studio link uses the filename verbatim.

The fixed navigation highlights the linked section crossing the upper third of the viewport. CSS scroll timelines fade the hero and reveal the footer in supported browsers. FAQ buttons use aria-expanded with reversible CSS grid transitions. Spark.jsx creates the footer shuffle animation with the light SVG player from lottie-web. Reduced motion disables these animations.

## Bento layout

The centered hero uses a GSAP SplitText word mask on entry. Bento.jsx draws the overview tiles and template artwork. The agent picker and installation command share state in App. bento.css loads after the base styles and controls layout and sizing. The skill cards continue to use the hover selectors in style.css. The hero and Studio use the same horizon.webp image.

## Studio first render

The repository's two Studio pages include an Overview preview while the catalog loads. After changing the Studio renderer or catalog, run `python website/prerender-studio.py` from the repository root with Python Playwright and Chromium installed. This refreshes the preview in both HTML files using local assets. The standalone landing page build is independent of this step.
