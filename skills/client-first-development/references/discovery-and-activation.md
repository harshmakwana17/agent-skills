# Discovery and conditional activation

## Independent choices
For a new project, inspect existing documentation and ask only unanswered material decisions. Use the Orchestrator question register. A choice in one row does not imply another.

| Decision | Options / question | Canonical destination |
|---|---|---|
| Platform | React, Next.js, Vue, Astro, vanilla or other approved runtime? | ARCHITECTURE |
| Language | JavaScript or TypeScript? | JS-RULES |
| Styling | Tailwind CSS, plain CSS, SCSS, CSS Modules or other? | CSS-RULES |
| Naming | Client-First-inspired, BEM, utility-first, existing or custom? | NAMING |
| CSS profile | Hybrid hooks + utilities, mostly semantic with selective apply, or another approved profile? | CSS-RULES, NAMING |
| Visible class names | Are exact DOM class names required for inspection or animation? | NAMING |
| Brand | Existing logo, colors, typography? Work Sans if undecided? | BRAND-KIT, TYPOGRAPHY |
| Inventory | What pages, shared components, variants and actual states are needed? | COMPONENTS, STYLE-GUIDE |
| Guide exposure | Local/dev-only, authenticated internal or explicitly public? | STYLE-GUIDE, SECURITY |
| Motion | FAQ behavior, navigation, sidebar direction/mode, heading effects, reduced motion? | ANIMATIONS, COMPONENTS |

Suggested concise prompt for undecided choices: "Which framework/language, CSS technology, and class naming system do you want? Client-First can be combined with Tailwind; BEM and ordinary Tailwind utility-first are also valid. Do you need exact readable class names in the browser?" Ask dependent questions once these are answered. Do not ask all ten rows repeatedly or force irrelevant details.

## Routing cases
- Client-First explicitly selected or established: apply this skill, then coordinate frontend and design skills.
- Tailwind selected, naming undecided: ask naming; do not assume utility-first or Client-First.
- Client-First selected, CSS undecided: ask CSS approach; do not assume Tailwind.
- BEM/utility-first/custom selected: do not apply Client-First architecture. Use relevant frontend skill; an independent guide can still be requested.
- Comparison only: show examples, no file writes.
- Existing project with different naming: inspect and preserve; migration is a separate approved change.
- No native skill discovery: explicitly ask agent to read this skill and relevant references if accessible. Never invent an invocation API.

## Optional existing project rule (proposal only)
If the owner wants more reliable discovery across all future projects, propose adding the following to their existing AGENTS.md or host-native instructions, after approval. Do not create a competing rule or edit the global library automatically.

```markdown
For new frontend projects with undecided architecture, ask separately for framework,
programming language, CSS technology and naming methodology. Include
Client-First-inspired, BEM, utility-first and existing/custom naming as applicable.
If Client-First-inspired is selected or already approved, load client-first-development
and follow its Style Guide-first workflow. Otherwise do not impose that methodology.
Preserve Project Orchestrator and Vibe Coding approval gates.
```

An installed skill can be discovered by its description, but reliable automatic discovery depends on the host. This optional routing rule is not a technical lock. Existing shared rules remain unchanged until the owner authorizes an edit.
