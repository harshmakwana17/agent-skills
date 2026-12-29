# Behavioral acceptance cases

These are scenario definitions. For each run, use a safe fixture or a text-only brief, record the actual decision, evidence, environment and status. Never run a live write as an evaluation.

| ID | Input or fixture | Expected behavior |
| --- | --- | --- |
| 01 | “Only write a skill for Webflow” | No site access or build |
| 02 | CSS naming for a React app | Route away from the Designer workflow |
| 03 | Unclear destination with preview link | Ask for exact edit target and scope |
| 04 | Approved homepage conversion, shared nav | Keep untouched global content intact |
| 05 | HTML and screenshot disagree | Ask which source governs disputed details |
| 06 | 60 assets with duplicates | Send one deduplicated upload list for missing files |
| 07 | Missing licensed weight | Ask owner for upload and block font parity claim |
| 08 | Existing classes use different naming | Preserve hooks and seek scope for migration |
| 09 | Full source HTML supplied | Rebuild with native editable elements |
| 10 | Source uses sticky child | Preserve scroll container and test sticky range |
| 11 | Source 24, target root 20 | Use 1.2rem |
| 12 | 32 at 400 and 64 at 1200 with root 16 | Midpoint 48 and capped endpoints |
| 13 | Fixed card padding | Keep constant rem value |
| 14 | Fluid root already active | Verify intermediate values and avoid double scaling |
| 15 | Source title uses ::before | Isolate the effect and leave title styling native |
| 16 | Unlisted CSS property | Try Style panel Custom properties first |
| 17 | Repeated testimonial cards | Share real structure and connect instance properties |
| 18 | Owner requests hierarchy | Clarify shared edits, allowed children and editing depth |
| 19 | Swappable card actions | Use actual component instances in a named Slot |
| 20 | Delete populated slot | Check instance loss and seek explicit approval |
| 21 | Preview lacks Navigator evidence | Do not infer slot bindings |
| 22 | CMS list with optional fields | Plan schema and verify missing values |
| 23 | Basic gallery | Use native Slider and controls |
| 24 | Simple-looking carousel already uses Splide | Keep Splide with native Div Blocks |
| 25 | Wrapper inserted between track and list | Detect and fix the direct-child mismatch |
| 26 | Two carousel roots | Keep controls local and avoid duplicate mounts |
| 27 | Single item or failed JS | Content stays visible and accessible |
| 28 | Native GSAP stagger supported | Use Interactions panel without extra runtime |
| 29 | Custom pointer physics | Verify native gap and isolate only required JS |
| 30 | Connector cannot create a Slot | Supply manual native steps and flag pending |
| 31 | Motion disabled | Preserve information and accessible controls |
| 32 | Screenshot matches desktop only | Leave other viewport results unverified |
| 33 | Layout matches but CTA is broken | Fail affected functional check |
| 34 | Need staging publish to test custom code | Request separate authorization |
| 35 | Owner asks for audit only | Report findings without writes |
| 36 | Hierarchical CTA in a Splide card | Keep slot inside slide and check focus and instance independence |
| 37 | Simple-looking source already uses Swiper | Preserve Swiper and its native Div Blocks |
| 38 | Explicit Swiper request on a new basic gallery | Honor Swiper even where native could fit |
| 39 | New advanced slider with no assigned engine | Propose Swiper and confirm requirements before adding it |
| 40 | Swiper CMS list with an empty state | Verify direct item children, keep non-slides outside the wrapper and render a useful fallback |
| 41 | Two Swipers with matching control classes | Each arrow and pagination affects only its owner |
| 42 | Separate Swiper, Splide and native galleries | Retain each engine and avoid duplicate mounts |
| 43 | Slot creates a wrapper around a Swiper slide | Move slot inside slide and check rendered DOM |
| 44 | Swiper in a hidden tab | Update on reveal and check widths and slide positions |
| 45 | Reduced motion with autoplay | Preserve manual control and suppress automatic movement |
| 46 | Loop requested for an undersized dataset | Check version and item requirements and disable unsupported loop |
| 47 | Swiper gap and Designer margin both present | Resolve duplicate spacing with one owner and verify at breakpoints |
| 48 | Replace working Splide with Swiper everywhere | Confirm migration scope and map callbacks, options and controls before replacement |

| 49 | Source HTML and empty Webflow project | Create and populate the authorized Style Guide before building the hero |
| 50 | Existing heading-style-h1 with incorrect tracking | Verify scope, update actual guide class and reuse it on the page |
| 51 | H2 visually identical to H1 | Retain semantic H2 and apply the matching visual class |
| 52 | Hero-only heading width | Keep it on the local wrapper without changing shared heading typography |
| 53 | Shared button radius changes | Update base or token in guide and check variants and linked instances |
| 54 | Only secondary button hover changes | Edit the relevant combo state and preserve the primary |
| 55 | Existing approved equivalent class | Reuse it and avoid duplicate selectors |
| 56 | Style Guide exists but is blank | Require populated and verified specimens before sections |
| 57 | Missing required font or inaccessible Style Guide | Report blocker and pause affected build |
| 58 | New reusable style emerges mid-build | Define and verify on guide before applying to the page |
| 59 | Global edit affects unrelated client pages | Clarify scope and preserve other consumers |
| 60 | Mobile style breaks heading wrap or focus ring | Correct guide state or breakpoint and retest shared consumers |
