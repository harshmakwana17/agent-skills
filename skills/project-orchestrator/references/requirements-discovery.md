# Proactive requirements discovery — mandatory interview protocol

## Objective and authority
A partial project idea is the beginning of discovery, not a complete specification. The agent owns finding information gaps, the owner owns business/design decisions unless explicitly delegated, and reliable evidence establishes facts. All 76 logical baseline entries and applicable page/component specifications must be checked. The existing baseline and approval gates remain unchanged. Use the installed template library and manifest if accessible; otherwise inspect actual docs and the canonical baseline. Never claim inaccessible templates were loaded.

## Repeatable interview loop
1. Confirm project root, scope and documentation write authority. Inspect existing approved sources, actual user statements, reference assets, requirements, prior answers and current decisions. Do not reuse another project's brand or assumptions without explicit relevance.
2. Draft the known project information immediately when authorized, even if partial. Map each known fact to the canonical document; label unconfirmed proposals. Create the required baseline files with real known content and explicit unknowns. This does not authorize application files, app dependencies or scaffolding.
3. Audit each entry's purpose, required content, applicable sections, placeholders, acceptance criteria and cross-document dependencies. Classify missing information as owner decision, researchable fact, implementation evidence not yet available, non-applicable item, or future-scope choice. Identify contradictions and ambiguous statements, not only blank fields.
4. Record unique question IDs (Q-001 etc.) in the existing DECISIONS.md. Link affected document sections and requirement IDs. Consolidate duplicates. Prioritize current-phase blockers, then dependent decisions, then optional refinements. Track all discovered gaps even when not asking them this turn.
5. Resolve researchable facts from authorized reliable sources before asking; do not ask the owner to supply facts you can safely verify. Ask the owner directly about decisions, preferences, constraints and inaccessible artifacts. Ask 1–5 related questions per round by default; adapt to owner preference. Start with project identity and core scope when missing. Use plain language matching the owner's conversation; write canonical docs in the project language. Do not present a huge 76-document questionnaire at once. Explain why a question matters, give meaningful options and a recommendation if useful, and allow free-form answers. Do not repeatedly ask answered questions or force an arbitrary answer.
6. After each answer, update the relevant canonical draft documents, linked summaries, acceptance criteria, decisions and README/state status in the same turn when authorized. Record concise source/owner evidence and actual paths. For an approved project, capture answers in proposed revisions/change records until approved; preserve existing baseline. If tools cannot write, show proposed updates and disclose they were not persisted. Never leave decisions only in chat.
7. Re-audit impacted docs and dependencies. A correction supersedes previous answers with history; don't erase evidence or keep conflicting values. If a reply answers several questions, record all. If ambiguous, ask a focused follow-up. Present a concise captured/updated/pending summary and the next question batch. Continue until all relevant decisions are resolved or validly deferred. Do not demand a response to irrelevant or future-only detail.
8. Before requesting approval, run a full semantic gap audit across all 76 entries, additional required page/component specs and the implementation plan. Show unresolved blockers, explicitly accepted deferrals and N/A rationale; don't treat a file count, a filled field, or generic checklist as proof. With any in-scope blocker, remain in DISCOVERY/REFINE/BOOTSTRAP; ask for resolution and do not code. Only request baseline and plan approval once ready. Approval remains separate from answering interview questions.

## Question register and decision outcomes
Use the existing DECISIONS.md (no new mandatory baseline file). Record ID, exact missing question, affected path/section, priority, blocking phase, status, answer or evidence, dependency and linked DEC/REQ ID. States: OPEN, ASKED, ANSWERED, RESOLVED, DEFERRED, N/A, SUPERSEDED. ANSWERED becomes RESOLVED only when the answer is reflected in applicable draft docs and dependencies checked. DEFERRED needs owner acceptance, phase, rationale, no current impact and revisit trigger. N/A needs an applicability reason. An unanswered question is never automatically resolved by silence or a timeout. Preserve history and avoid retaining unnecessary personal details.

## What if the owner doesn't know or says “you decide”?
- Recommend 2–3 relevant options with concise rationale, constraints and trade-offs. If the owner wants the agent to choose, record explicit delegation scope and the chosen proposal with rationale. Do not invent an existing company name, real logo, budget, client commitment, test result or credential. New proposed names or palettes are allowed only when identified as proposals, not real facts.
- If delegated and safe within the stated scope, resolve the decision as an agent-selected draft choice with delegation evidence; present it for final baseline approval. If not delegated, keep it open and ask for selection. If missing information blocks the current phase, stay in planning even if the owner asks to skip ahead; explain the missing requirement and request an explicit scope revision or decision.
- Do not ask for passwords, API secret values, production access tokens or sensitive user data in chat or docs. Ask only integration requirements, environment variable names and approved secure provisioning process. Do not require future test evidence before implementation: record planned checks and genuine initial state.

## Interview routing examples (not a fixed exhaustive questionnaire)
| Missing / unclear information | Ask or verify | Canonical documents and dependent updates |
| --- | --- | --- |
| Project name, problem, intended audience, outcome | Owner: name, purpose, users, success criteria | CLIENT-BRIEF, PRD, USER-PERSONAS, README, REQUIREMENTS |
| Brand name, logo, primary/secondary colors, typography, visual reference | Owner: existing brand or new direction? actual values/assets or delegation? | BRAND-KIT, COLORS, TYPOGRAPHY, DESIGN, STYLE-GUIDE, ASSETS |
| Pages, content, navigation, CTA, interactions | Owner: required routes, user journeys, content source and behaviors | SITEMAP, USER-FLOW, CONTENT, DESIGN, COMPONENTS, ANIMATIONS, page specs |
| Features, exclusions, MVP, roles, permissions | Owner: required behavior and scope; recommend options | PRD, REQUIREMENTS, SCOPE, ROADMAP, USER-FLOW, SECURITY, TASKS, TESTING |
| Technical stack and integrations | Owner constraints; verify compatibility and alternatives | ARCHITECTURE, DEPENDENCIES, API, INTEGRATIONS, ENV (names only), DATABASE, CMS-STRUCTURE |
| SEO, accessibility, performance, devices | Ask business constraints; research standards and actual platform capabilities | SEO, KEYWORDS, SCHEMA, META-TAGS, ACCESSIBILITY, RESPONSIVE, PERFORMANCE, QA-CHECKLIST |
| Budget, deadlines, hosting, deployment, ownership | Owner decisions; verify accessible environments, not credentials | CLIENT-BRIEF, SCOPE, ROADMAP, DEPLOY, MAINTENANCE, HANDOVER |
| Operational records not yet available | Verify current state; plan future work without demanding future facts | PROGRESS, BUGS, KNOWN-ISSUES, CHANGELOG, TESTING, LAUNCH-CHECKLIST |
| Agent platform or tool-specific paths | Inspect host support and permissions; ask if unclear | AGENTS, CLAUDE pointer, agent-system mapping, PROMPTS, README |

## Example (synthetic, not a project fact)
Owner: “Build a premium web design agency website.”
Agent: records agency website and premium direction as confirmed draft inputs. “What's the agency name? Do you have existing brand colors/logo, or should I propose a brand direction? Which main service and audience should the site focus on?” Records missing decisions before asking.
Owner: “Nova Studio, dark navy primary, white secondary; propose the exact hex codes.”
Agent: writes owner-provided name to BRAND-KIT and project identity records, writes confirmed color direction plus explicitly delegated draft palette options/selection in COLORS, links DESIGN and STYLE-GUIDE, records the decision evidence. No fake existing logo. Asks the next unanswered service/audience or page question. No code. Later exact color correction updates all affected drafts and linked specifications. No approval inferred from answers.

## Per-turn output
- Captured / corrected: concise confirmed decisions and any proposals.
- Updated docs: actual paths and relevant sections; disclose no writes if unavailable.
- Open questions: next focused batch, with reasons and choices if useful.
- Current readiness and gate: actual counts/status, blocking reasons and whether development is still locked by policy.

On RESUME, recover this register and answers from actual project files and available evidence. Do not restart the interview or repeat questions without a reason. On CHANGE-REQUEST, audit only affected requirements plus dependencies, then apply the same interview and revised approval loop.
