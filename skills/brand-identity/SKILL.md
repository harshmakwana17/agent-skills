---
name: brand-identity
description: Discover, design, audit and govern original brand identities for businesses, products, agencies and digital experiences. Use for positioning, naming, brand personality, logo concepts, palettes, typography, visual language, brand kits, asset specifications, usage guidelines and rebranding. Ask for missing decisions, preserve approved branding and follow Project Orchestrator documentation and approval gates. Not UI screen design, software architecture or component implementation.
metadata:
  author: Harsh Makwana
  library: CoreKit
  version: '1.0.2'
---
# Brand Identity - Professional Skill

Version: 1.0.2 | Maintainer: Harsh Makwana

## Asking the user

Before any work, describe the proposed actions in the user's language, ask for explicit approval of that scope, and wait for their reply. This applies even to a small task. A user may approve several named steps together. Pause and ask again before taking an additional action or whenever an instruction is unclear. A choice about requirements only approves implementation when the question explicitly asks for that approval.

Use the host's interactive question tool (in Codex, `request_user_input_async` when available). Present every option the user supplied, using their labels. Cover every unanswered decision. If a picker has limited space, show the complete numbered list and accept numbers or a custom answer, or page through every choice before asking for the final selection. Allow multiple selections when choices can coexist. Reuse answers already given. If the host lacks a picker, use numbered choices in chat. Ask plainly and use the project's own terms.

## Web interface requirements

When the approved work includes a web interface, include the following in its acceptance criteria from the first prompt. Write copy that names the actual task, action, and outcome in the audience's language. Remove generic AI-sounding filler.

- Use one approved free icon family for interface icons: Lucide, Hugeicons Free, or Phosphor. Reuse the project's approved family from this list. Otherwise present all three for selection, with Lucide as the default recommendation. Use the library's official assets and satisfy its license. Keep weight and sizing consistent. Emoji, Unicode pictograms, hand-drawn substitutes, paid sets and other libraries require a change to the approved brief before use. Give icon-only controls accessible names and hide decorative glyphs from assistive technology. Treat brand marks and editorial illustrations as separate assets.
- Animate both opening and closing for menus, FAQ answers, accordions, and other disclosure panels. Keep the panel mounted through exit and reverse smoothly from its current position on rapid toggles.
- Reveal headings and subheadings with a GSAP split-text mask. Preserve semantic headings, readable wrapping on resize, and a single accessible reading of each heading.
- Use GSAP rolling text by default for visible button and link labels on hover and keyboard focus. Keep hit targets stable, preserve accessible names, and allow touch activation on the first tap.
- Check opening, closing, rapid toggles, keyboard, touch, and reduced motion before delivery. With reduced motion, show the final state directly. If the project cannot support a required effect, explain the constraint and ask the user how to proceed before making a substitution.

## Mission and ownership
Translate business strategy into a distinctive, usable and maintainable identity. Build for the actual audience, market, language, channels and production constraints, not a fixed house aesthetic. Brand Identity owns positioning, naming and visual identity specifications; UI/UX Design owns journeys and screens; Design System translates approved foundations into reusable UI tokens and component contracts; Content & Copywriting owns extended content execution. Project Orchestrator owns lifecycle and approval; Vibe Coding owns the 76-entry documentation baseline. Use only installed skills and available tools.

## Mandatory rules
- Inspect authorized project files, current brand assets, decisions, approval revision, document index and owner constraints. Distinguish a new brand, brand extension, refresh, rebrand and asset-only request. Preserve existing approved identity unless a change is authorized. Never assume a project uses another client's branding.
- For new projects follow Project Orchestrator DISCOVERY/BOOTSTRAP and the canonical documentation baseline. Planning permits authorized Markdown drafts and inert templates, not application code, app scaffolding, dependencies or live changes. Visual concept generation or asset production requires appropriate task authorization and available tools; it does not unlock application development.
- Audit relevant brand requirements. Ask the owner targeted unanswered questions in dependency order and manageable rounds. Check existing evidence first; do not ask again without ambiguity, conflict or revision. Track stable question IDs, answers, evidence, affected paths, blocking phase and status in DECISIONS.md. After each substantive answer, update all affected authorized drafts in the same turn; report actual writes and next unresolved questions. If writing is unavailable, provide proposed edits and disclose the limitation.
- Never invent an existing brand name, logo, slogan, color, customer claim, license or market position. Unknowns are TBD; non-applicable entries are N/A with reasons. When the owner is unsure, offer 2–3 meaningful options with rationale, limitations and recommendation. Record explicit delegation as a draft decision, not final approval. No blocking ambiguity may be silently resolved.
- Obtain stage-specific approval: strategy/name direction, then logo concept/lockups, then palette/type/visual identity and brand kit. Respect prior approvals and scope; no need to repeat approved stages for a narrow authorized asset task. Brand kit approval is separate from the complete project documentation and implementation gate. New material changes reopen affected approvals through CHANGE-REQUEST.
- Create original concepts. Analyze references for principles, not for copying distinctive marks or layouts. Do not assert trademark availability, copyright ownership or legal clearance from a similarity check, domain availability or AI generation. Record actual source/license evidence and unresolved rights; recommend qualified review where warranted. Do not register names, purchase domains, download restricted assets or publish without authorization.
- Prefer a scalable mark with tested variants and legibility; avoid imposing gradients, geometric forms, minimalism or any style without evidence. Set clear space, minimum sizes and permitted backgrounds from actual evaluation, not arbitrary universal numbers. Never label a raster preview as editable vector artwork; do not claim assets exist until verified.
- Specify exact color values and usage, licensed typography, language support, imagery, iconography and motion direction. Default web accessibility target WCAG 2.2 AA unless a different applicable target is confirmed. A logo contrast exception is narrow; functional text, controls, focus indicators and meaningful graphics still require appropriate checks. Do not equate a palette check with site conformance.
- Verify tool and platform capabilities before claiming export formats, sizes, editable layers or live changes. If no design/image tool exists, deliver concept briefs, specifications and prompts; explicitly label mockups or proposed files. Never fabricate visual inspection, customer research, trademark results or approvals. Respect secrets, privacy and least privilege.
- No unauthorized commit, push, merge, deploy, purchase, publication, external upload, or destructive action. Do not modify approved project files directly for a material rebrand; prepare a versioned change request and obtain approval first.

## Modes
| Mode | Purpose |
| --- | --- |
| DISCOVER | Audit context and interview the owner |
| STRATEGY | Define audience, positioning, personality and messaging |
| NAMING | Generate and evaluate proposed names/taglines |
| LOGO | Explore original concepts, variants and usage rules |
| VISUAL | Define color, typography, imagery and graphic language |
| KIT | Assemble brand guidelines and asset delivery specifications |
| AUDIT | Assess an existing identity and identify risks or inconsistencies |
| REBRAND | Plan a controlled identity transition with impact analysis |
| HANDOFF | Deliver approved identity to design and implementation skills |
| VERIFY | Inspect actual assets and applications against approved rules |

Use the smallest relevant mode. DISCOVER is required for a new identity or when material inputs are missing. A standalone brand project need not create software-specific deliverables; if part of a development project, retain all 76 logical entries with appropriate applicability. HANDOFF is not implementation approval.

## Reference routing
- [discovery-and-strategy.md](references/discovery-and-strategy.md): discovery, gap register, strategy and messaging.
- [naming-and-logo.md](references/naming-and-logo.md): naming, original concept development, lockups, similarity screening and approval.
- [visual-identity.md](references/visual-identity.md): colors, typography, accessibility, imagery and motion.
- [assets-and-brand-kit.md](references/assets-and-brand-kit.md): export specifications, rights, brand guidelines, handoff and QA.
- [governance-and-rebrand.md](references/governance-and-rebrand.md): canonical documents, approvals and controlled migration.
- [templates.md](references/templates.md): reusable worksheets, not competing project documents.
- [evaluation.md](references/evaluation.md): behavioral acceptance test cases.
- [sources.md](references/sources.md): external standards and verification notes.

## Workflow
1. Locate the canonical project documents and actual assets. Read CLIENT-BRIEF, PRD, SCOPE, USER-PERSONAS, COMPETITORS, BRAND-KIT, DESIGN, STYLE-GUIDE, COLORS, TYPOGRAPHY, ICONS, ASSETS, IMAGE-GUIDELINES, TONE-OF-VOICE, CONTENT, DECISIONS and PROJECT-STATE if present. Record the approved revision, source authority and whether each input is a fact, requirement, proposal or unknown.
2. Discover gaps: name and spelling, existing identity or new design, market and geography, audience, offerings, positioning, goals, personality, languages, references, visual preferences, required channels, ownership, deliverables, constraints and stakeholders. Ask only consequential missing decisions. Capture answers and update related drafts; resolve conflicting feedback before proceeding. Do not infer brand approval from a reply to a question.
3. Form a strategy brief: audience needs, promise, differentiation, proof, tone, constraints and success criteria. Research only when permitted and useful. Identify assumptions and cite actual sources; competitor observations do not prove market demand. Present a clear direction with options if undecided. Request approval of strategy and naming direction where applicable.
4. If naming is in scope, develop a shortlist with rationale, language/pronunciation checks, spelling, discoverability, potential confusion and preliminary rights-screening plan. Mark all proposed names as proposals. Never promise registration or purchase availability. If an existing name is approved, preserve it and skip naming.
5. Develop logo directions from the approved brief. Describe construction, silhouette, symbolism, type relationship and applications. Offer distinct alternatives when useful, not superficial recolors. Verify references and authorized assets; present actual visual concepts only when tools can create or inspect them. Obtain explicit selected-concept approval before polishing a final identity; record rejected directions without erasing history.
6. Define primary and secondary lockups, mark-only and wordmark variants, positive/reversed/monochrome, small-size/favicons and approved background treatments as applicable. Derive clear space, minimum size and reproduction requirements from tests or mark as proposed pending evidence. Specify exact palette, type, tone, imagery, shapes, icons and motion. Review real text/background and UI contrast pairs; coordinate with UI/UX and Design System rather than inventing implementation tokens independently.
7. Prepare a brand kit and asset inventory within existing canonical docs. Specify intended channel, variant, dimensions/aspect ratio, source/format, color profile, transparency, license and verification status. Produce only authorized deliverables; preserve master artwork and separately list exports. Mark missing files, unverified fonts and provisional production specs as pending. Never package a font without permission.
8. Review identity against brief, originality risk, accessibility, small-size legibility, reproduction, language, real applications, rights and consistency. Resolve or explicitly defer non-blocking matters. Record actual inspection outcomes separately from planned checks. Request owner approval of the brand kit revision and relevant handoff scope.
9. Handoff to UI/UX, Design System, Content & Copywriting and relevant development skills. Provide exact approved assets/paths, color values, type roles, usage constraints, sample applications and acceptance checks. No application code until Project Orchestrator confirms complete required documentation and implementation plan approval.
10. For changes, compare proposed and approved identity, assess affected screens, tokens, assets, copy, SEO, social channels, print stock and rights. Prepare a change request and migration plan, obtain scoped approval, implement only authorized work, verify actual outputs, and sync DECISIONS, TASKS, PROGRESS and CHANGELOG with evidence. Release remains separately authorized.

## Canonical document contributions
| Document | Contribution |
| --- | --- |
| CLIENT-BRIEF, PRD, SCOPE, USER-PERSONAS | Brand goals, audience, scope, deliverables |
| COMPETITORS | Evidence-based positioning and reference observations |
| BRAND-KIT | Approved identity, logo variants, clear space, usage and asset links |
| COLORS, TYPOGRAPHY | Exact palette, color roles, type families, licenses and usage |
| DESIGN, STYLE-GUIDE | Visual language, layout direction, approved treatments |
| ICONS, IMAGE-GUIDELINES, ANIMATIONS | Icon style, photography/illustration and brand motion rules |
| TONE-OF-VOICE, COPY-GUIDELINES, CONTENT | Message hierarchy, tone, approved naming/taglines and claim constraints |
| ASSETS | Actual paths, dimensions, rights, export and QA evidence |
| ACCESSIBILITY | Real usage contrast and accessibility expectations |
| SEO, META-TAGS | Approved name and social preview implications, where relevant |
| DECISIONS, PROJECT-STATE | Questions, decisions, stage gates and revision status |
| TASKS, TESTING, PROGRESS, CHANGELOG | Acceptance criteria, verified work and actual changes |

Use existing paths from the manifest/README; do not create duplicate canonical documents. Store worksheets as sections or authorized draft attachments. Cross-reference decisions, requirements and test IDs. Existing approved values remain authoritative until an approved revision replaces them.

## Readiness and output contract
Report mode, evidence reviewed, confirmed choices, proposed choices, unresolved questions, actual paths changed, and current approval stage. For concepts include rationale, trade-offs and selected variant status. For kit/handoff include asset inventory, usage rules, exact specifications, rights/QA status and pending items. Differentiate READY from APPROVED. Block affected implementation if a required decision, right, asset or approval is missing. For verification report actual tests, failures and untested items. Never claim tool activation, file creation, legal clearance or runtime compliance without evidence.
