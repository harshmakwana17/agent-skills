# Installing CoreKit

The `skills/` directory in this repository is a source library, not necessarily a directory automatically discovered by an AI tool. Install only the complete skill folders you need.

## CoreKit CLI

Use Node.js 18 or later. From a CoreKit checkout, run `npm link` to expose the `corekit` command on your PATH. Alternatively, run the script directly using its path. Run installation commands from your target project.

```sh
corekit list
corekit add debugging --tool codex --dry-run
corekit templates --out project-docs --dry-run
```

Remove `--dry-run` to write the selected files. The package name is `@harshmakwana17/corekit`. To load the latest CLI directly from the GitHub repository, run `npx https://api.github.com/repositories/1486967048/tarball/main add debugging --tool codex`.

## Download from GitHub (no terminal required)

1. Sign in to GitHub with access to this repository.
2. Open the repository and select **Code > Download ZIP**.
3. Extract the archive and open `skills/`.
4. Copy a selected folder, e.g. `vibe-coding`, into the target agent's skill directory. Include all supporting files if present.
5. Open or reload the target project as needed; verify that the agent can read the skill.

## Google Antigravity - recommended for this library's maintainer

For a specific project, create this directory in the target project, not in the source library:

```text
my-project/
└── .agents/
    └── skills/
        └── vibe-coding/
            └── SKILL.md
```

For user-wide installation on Windows, paste `%USERPROFILE%\.gemini\config\skills` into File Explorer's address bar. Create the directory if necessary and copy the `vibe-coding` folder into it. The equivalent home-relative location is `~/.gemini/config/skills/vibe-coding/SKILL.md`.

Antigravity documentation also describes legacy `.agent/skills/` discovery; prefer the currently documented default `.agents/skills/`. See [official Antigravity skills documentation](https://antigravity.google/docs/skills).

## Other agents

Consult [compatibility](COMPATIBILITY.md) for documented paths and the relevant tool's current instructions. Do not copy configuration for a different tool unless required by that tool. A skill that is not automatically discovered can still be referenced explicitly as a local file where the agent supports file access.

## Verify and update

Ask the agent to read the installed skill and summarize its workflow and approval gates without editing any project files. If it cannot locate the skill, check the workspace, folder name, exact `SKILL.md` casing, permissions, frontmatter, and installed tool version.

When updating, compare the installed version to the canonical repository copy. Back up local customizations and replace only after reviewing changes. Never place access tokens in download URLs or skill files.

See [usage examples](USAGE.md).
