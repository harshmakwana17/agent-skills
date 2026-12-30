#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(PKG_ROOT, "skills");
const TEMPLATES_DIR = path.join(PKG_ROOT, "templates", "project-template");

const TOOL_DEST = {
  antigravity: { project: ".agents/skills", global: path.join(os.homedir(), ".gemini", "config", "skills") },
  claude: { project: ".claude/skills", global: path.join(os.homedir(), ".claude", "skills") },
  cursor: { project: ".cursor/skills", global: path.join(os.homedir(), ".cursor", "skills") },
  codex: { project: ".agents/skills", global: path.join(os.homedir(), ".agents", "skills") },
};

function readPkgVersion() {
  const pkg = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, "package.json"), "utf8"));
  return pkg.version;
}

function getAllSkills() {
  return fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(SKILLS_DIR, d.name, "SKILL.md")))
    .map((d) => {
      const md = fs.readFileSync(path.join(SKILLS_DIR, d.name, "SKILL.md"), "utf8");
      const vm = md.match(/version:\s*['"]?([0-9]+\.[0-9]+\.[0-9]+)['"]?/) || md.match(/Version:\s*([0-9]+\.[0-9]+\.[0-9]+)/);
      const refsDir = path.join(SKILLS_DIR, d.name, "references");
      const refsCount = fs.existsSync(refsDir)
        ? fs.readdirSync(refsDir).filter((f) => f.endsWith(".md")).length
        : 0;
      return { slug: d.name, version: vm ? vm[1] : "1.0.0", refs: refsCount };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

function printHelp() {
  console.log(`
@harshmakwana17/agent-skills v${readPkgVersion()}
Install reusable AI agent skills & 82 project documentation templates.

USAGE:
  npx @harshmakwana17/agent-skills list
  npx @harshmakwana17/agent-skills add <skill...> [--tool antigravity|claude|cursor|codex] [--global] [--dry-run] [--force]
  npx @harshmakwana17/agent-skills templates [--out <dir>] [--dry-run] [--force]

OPTIONS:
  --tool <name>   Target AI tool (antigravity, claude, cursor, codex). Default: antigravity
  --global        Install into the user-wide skill directory instead of current project
  --out <dir>     Output directory for templates command (default: ./project-docs)
  --dry-run       Preview file operations without writing anything to disk
  --force         Overwrite existing installed skill or template files
  -v, --version   Show package version
  -h, --help      Show this help message
`);
}

function parseFlags(argv) {
  const args = [];
  const flags = { tool: "antigravity", global: false, dryRun: false, force: false, out: "project-docs" };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--tool" && argv[i + 1]) flags.tool = argv[++i].toLowerCase();
    else if (a === "--out" && argv[i + 1]) flags.out = argv[++i];
    else if (a === "--global" || a === "-g") flags.global = true;
    else if (a === "--dry-run") flags.dryRun = true;
    else if (a === "--force" || a === "-f") flags.force = true;
    else if (a === "-h" || a === "--help") flags.help = true;
    else if (a === "-v" || a === "--version") flags.version = true;
    else args.push(a);
  }
  return { args, flags };
}

function copyDir(src, dest, { dryRun, force }) {
  if (fs.existsSync(dest) && !force) {
    return { status: "skipped", reason: "already exists (pass --force to overwrite)" };
  }
  if (!dryRun) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.cpSync(src, dest, { recursive: true, force: true });
  }
  return { status: dryRun ? "dry-run" : "installed" };
}

function main() {
  const { args, flags } = parseFlags(process.argv.slice(2));
  if (flags.version) {
    console.log(readPkgVersion());
    return;
  }
  if (flags.help || args.length === 0) {
    printHelp();
    return;
  }

  const cmd = args[0];
  const skills = getAllSkills();

  if (cmd === "list") {
    console.log(`\nAvailable skills (${skills.length}):\n`);
    for (const s of skills) {
      console.log(`  ${s.slug.padEnd(32)} v${s.version.padEnd(8)} (${s.refs} refs)`);
    }
    console.log(`\nInstall example:\n  npx @harshmakwana17/agent-skills add project-orchestrator vibe-coding --tool antigravity\n`);
    return;
  }

  if (cmd === "add") {
    const requested = args.slice(1);
    if (requested.length === 0) {
      console.error("Error: specify at least one skill slug (or run `list`).");
      process.exit(1);
    }
    const mapping = TOOL_DEST[flags.tool];
    if (!mapping) {
      console.error(`Error: unknown --tool "${flags.tool}". Choose: ${Object.keys(TOOL_DEST).join(", ")}`);
      process.exit(1);
    }
    const baseDir = flags.global ? mapping.global : path.resolve(process.cwd(), mapping.project);
    const validMap = new Map(skills.map((s) => [s.slug, s]));

    let hadError = false;
    for (const slug of requested) {
      if (!validMap.has(slug)) {
        console.error(`FAIL  ${slug}: unknown skill (run 'list' to see valid names)`);
        hadError = true;
        continue;
      }
      const src = path.join(SKILLS_DIR, slug);
      const dest = path.join(baseDir, slug);
      const res = copyDir(src, dest, flags);
      console.log(`${res.status.toUpperCase().padEnd(10)} ${slug} -> ${dest}${res.reason ? ` (${res.reason})` : ""}`);
    }
    if (hadError) process.exit(1);
    return;
  }

  if (cmd === "templates") {
    const dest = path.resolve(process.cwd(), flags.out);
    const res = copyDir(TEMPLATES_DIR, dest, flags);
    console.log(`${res.status.toUpperCase().padEnd(10)} project-template -> ${dest}${res.reason ? ` (${res.reason})` : ""}`);
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  printHelp();
  process.exit(1);
}

main();
