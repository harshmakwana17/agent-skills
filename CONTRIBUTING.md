# Contributing to CoreKit

This library is maintained by Harsh Makwana. Contributions require maintainer review.

## Add a skill

1. Propose the skill name, use cases, scope, non-goals, expected results, and safety boundaries.
2. Check for overlap with existing skills. Extend an existing skill only if approved.
3. After approval, create a feature branch such as `feat/prompt-engineering`.
4. Copy the [template](templates/skill-template/SKILL.md) into `skills/<skill-name>/SKILL.md`; replace all placeholders and set the initial version to `1.0.0` for the first stable release.
5. Add supporting references or scripts only when necessary. Document dependencies and permissions.
6. Run structural checks and representative positive, negative, boundary, and approval-gate scenarios. Do not claim runtime tests that did not occur.
7. Update the catalog and changelog. Review the complete diff and open a pull request after authorization.

## Update an existing skill

Keep changes focused and preserve approved instructions. Record behavioral changes, assess backward compatibility, and update the independent skill version as appropriate. Follow [skill standards](docs/SKILL-STANDARDS.md).

## Commit conventions

- `feat(skills): add <skill-name> skill`
- `fix(vibe-coding): correct <issue>`
- `docs: update installation guide`
- `test: validate <skill-name> scenarios`

## Pull request checklist

- [ ] Scope and acceptance criteria are clear.
- [ ] Skill folder and metadata agree.
- [ ] No placeholders, secrets, or broken relative links.
- [ ] Existing behavior preserved or changes explicitly approved.
- [ ] Actual tests and limitations documented.
- [ ] Catalog, changelog, and version updated where relevant.

A pull request does not itself authorize merge, release, or public distribution. Do not add a license or third-party materials without appropriate permissions.
