# CoreKit skill standards

Follow the [SKILL.md specification](https://agentskills.io/specification). These library rules add authoring and review conventions.

## Structure

```text
skills/<skill-name>/
├── SKILL.md       # Required
├── references/    # Optional, focused supporting material
├── scripts/       # Optional, reviewed executable helpers
└── assets/        # Optional, templates or static resources
```

The canonical skill folder must match its frontmatter `name`. Use lowercase ASCII letters, numbers, and single hyphens; 1–64 characters, no leading, trailing, or consecutive hyphens. Descriptions must be nonempty, at most 1,024 characters, and describe the capability and activation conditions.

```yaml
---
name: example-skill
description: Perform a specific task with defined safeguards. Use when the user requests that task.
metadata:
  author: Harsh Makwana
  library: CoreKit
  version: "1.0.0"
---
```

Use string values in metadata. Optional fields such as `compatibility`, `license`, or experimental `allowed-tools` must follow the spec and applicable permissions. Do not declare a license before approval.

## Content requirements

Define purpose, activation and exclusions, prerequisites, ordered workflow, restrictions, approvals, failure handling, verification, and expected output. Include examples when useful. Keep instructions concise; prefer separate references for extensive supporting details. Use relative file paths from the skill directory and avoid deep reference chains. Existing approved content must not be silently shortened to meet a guideline.

## Versioning

Use independent semantic versions: patch for compatible corrections, minor for compatible new capabilities, major for incompatible changes. Record changes in the changelog and update the catalog. Existing legacy metadata can be normalized only through an approved focused change.

## Validation

- Parse YAML; check required keys, name, description, and metadata types.
- Check canonical folder names, duplicate names, relative links, placeholders, and secrets.
- Review safety, permissions, dependencies, scripts, and unintended changes.
- Test representative tasks, non-matching requests, approval gates, missing tools, and failure handling where available.
- Record pass, fail, blocked, and unexecuted checks separately.

The spec's reference validator can be used when installed (`skills-ref validate ./skills/<skill-name>`). This checks structure, not behavioral correctness. Automated repository validation is planned; do not claim it is running until implemented.
