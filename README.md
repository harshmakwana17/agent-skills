# Agent Skills

A growing library of reusable, professional AI agent skills for software development, engineering quality, design, and automation.

**Created and maintained by [Harsh Makwana](https://github.com/harshmakwana17).**

## Available skills

| Skill | Version | Purpose |
| --- | --- | --- |
| [Vibe Coding](skills/vibe-coding/SKILL.md) | 1.0.0 | Documentation-first software development, scoped implementation, debugging, testing, Git safety, security, and verification. |

Additional skills will be introduced independently after review. See the [roadmap](ROADMAP.md).

## Quick start

1. Download this repository (Code > Download ZIP) while signed in with access to it.
2. Extract it and locate `skills/vibe-coding/`.
3. Copy that complete folder into your coding agent's supported skill directory. For Antigravity, use `.agents/skills/` inside the target project.
4. Open the target project and explicitly ask the agent to use the skill.

```text
Use the vibe-coding skill in PLAN mode. Inspect this project and prepare the required documentation baseline and implementation plan. Do not begin implementation before approval.
```

The repository is the canonical source; installed copies must be updated when a skill changes. See [installation](docs/INSTALLATION.md), [compatibility](docs/COMPATIBILITY.md), and [usage](docs/USAGE.md).

## Repository layout

```text
agent-skills/
├── skills/       # Reviewed, independently versioned skills
├── docs/         # Installation, compatibility, standards, usage
├── templates/    # Starting points; not active skills
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── ROADMAP.md
├── SECURITY.md
└── .gitignore
```

## Principles

- One canonical skill per capability; no unnecessary tool-specific duplicates.
- Clear scope, explicit approvals for sensitive actions, and evidence-based reporting.
- Portable instructions based on the [Agent Skills specification](https://agentskills.io/specification).
- No credentials, client secrets, or unverified compatibility claims.

## Contributing and security

Read the [contribution guide](CONTRIBUTING.md), [skill standards](docs/SKILL-STANDARDS.md), [change history](CHANGELOG.md), and [security policy](SECURITY.md).

## License

No distribution license has been selected. Repository access does not grant permission to redistribute its contents. A license may be added after the maintainer approves it.
