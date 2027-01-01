export const questions = [
  [
    "What comes with a skill?",
    "The installer copies the complete skill folder, including SKILL.md and its supporting files. Inspect the source in Studio and preview the target paths with --dry-run.",
  ],
  [
    "Where is my project brief stored?",
    "Blueprint processes your brief locally. Shared links include the text only if you opt in. Anyone with the link can read it. Studio saves favorites and collections in your browser. Public library data comes from GitHub.",
  ],

  [
    "Which skill should I install first?",
    "Pick one task you can check. If a search result keeps reverting, start with Debugging. Ask the agent to reproduce it and explain the cause before it edits anything.",
  ],
  [
    "Where does the installer put the files?",
    "By default it copies the selected folders into your project. Codex and Antigravity use .agents/skills, Claude Code uses .claude/skills and Cursor uses .cursor/skills. Add --dry-run to preview the paths first.",
  ],
  [
    "Will an update overwrite my changes?",
    "The installer skips existing skill folders by default. Review your local changes before using --force, which can overwrite files.",
  ],
  [
    "Can I use more than one skill on a task?",
    "Yes. For a checkout redesign, use UI/UX Design to sketch the states, then Software Testing to check what happens after a declined payment. Select both in Starter kits to get a single install command.",
  ],
  [
    "Does installing a skill give the agent access to my project?",
    "The installer copies files. The agent still uses the permissions configured in your coding tool. Read the skill in Studio before running the command.",
  ],
  [
    "Can I adapt the skills for client work?",
    "Yes. The library uses the MIT license. Keep the copyright and license notice with copies or substantial portions of the library.",
  ],
];
