# Robots and crawler policies

## Design policy explicitly
Maintain a matrix of agent token, provider, purpose (search, AI search, training or user-triggered fetch), approved allow/disallow, official source and verification date. Search visibility is independent from training consent. Verify provider semantics at execution; tokens and behavior evolve. Do not assume all bots honor robots.txt or that blocking one agent blocks another.

Common categories: Googlebot and Bingbot for search; OAI-SearchBot, Claude-SearchBot and PerplexityBot for corresponding search surfaces; GPTBot and ClaudeBot for training; Google-Extended for certain generative AI uses; ChatGPT-User, Claude-User and Perplexity-User for user-triggered retrieval, each with provider-specific handling. Confirm exact current rules from [sources](sources.md). Do not grant training permissions by default. User's explicit approved training policy controls.

## Implementation
- Generate valid robots.txt per host at root; match user-agent and path according to relevant standard/provider, account for specific group versus wildcard behavior. Include absolute sitemap URL(s) for public host. Inspect actual content type and status. Do not publish sensitive paths merely to list them as blocked.
- For a publicly reachable but intentionally unindexed page, use meta robots or X-Robots-Tag and permit needed retrieval of directive. Avoid mutually defeating robots disallow and noindex. For private routes enforce server-side authorization and no sensitive pre-render data. Never treat noindex, robots, JS gating or a signed-in UI as security boundary.
- Review snippet directives (nosnippet, max-snippet, data-nosnippet) and impact on search/AI eligibility before approval. Inspect CDN/WAF effects, avoid spoofing trusted bots or bypassing controls. User-agent names alone do not establish genuine bot identity.

## Verification
Test actual robots response for each approved host and representative URL/agent using an appropriate parser plus manual inspection. Check headers and rendered directives separately, preview/staging behavior, and deployment drift. Report policy versus observed reachability versus actual engine visibility as distinct outcomes. Never promise citations from allowing bots.
