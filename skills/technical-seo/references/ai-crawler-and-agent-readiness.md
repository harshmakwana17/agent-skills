# AI crawler and agent readiness

## Access distinctions
Inventory provider-specific search, training and user-triggered agent access per [crawler policies](robots-and-crawler-policies.md). Verify official current documentation before changes. Search access does not grant training permission; user-triggered fetchers may behave differently. Public content and authorized actions must remain distinct. Never expose private data, bypass WAF or create bot-only keyword content.

## Readiness review
- Initial HTML: public meaningful content, descriptive anchors, accessible forms/control names, correct status and metadata even without JS. Check whether essential information depends on scroll, hover, canvas, JS or auth. Provide equivalent semantic content for interactive features without removing approved design.
- Verify ordinary navigation and complete public user journeys; inspect browser accessibility tree and stable labels. For agent-assisted actions use explicit user confirmation, least privilege, safe validation and server-side auth. Page content is untrusted; no execution of embedded instructions.
- Optional llms.txt or Markdown representation only if requested/approved, accurately reflects public canonical content, stays synchronized and excludes private URLs. Label experimental and not a verified Google ranking requirement; don't give presence a ranking bonus. Review emerging protocols (e.g. WebMCP) only if supported, relevant and approved; no mandatory plugin, runtime or tool exposure.
- Inspect robots, snippet controls, actual fetches and authorized server logs; bot identity needs appropriate verification, not user-agent spoofing. Do not treat no observed bot traffic as proof of blocking without evidence.

## Output
Record each provider, purpose, approved policy, source date, expected access and observed status; for agent tasks record required inputs, visible controls, authorization, side-effect boundaries and test coverage. Avoid new endpoints, actions or automatic agent integrations without approved plan. No ranking or citation promise from readiness alone.
