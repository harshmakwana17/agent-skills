import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Star,
  FileCode,
  GitFork,
  GitCommitHorizontal,
  Users,
  Terminal,
} from "lucide-react";

import { agents } from "./Bento";

import { Counter } from "./Effects";
const api = "https://api.github.com/repositories/1486967048";
async function read(path, signal) {
  const response = await fetch(api + path, { signal, credentials: "omit" });
  if (!response.ok) throw Error(response.status);
  const rows = await response.json();
  const last = response.headers
    .get("link")
    ?.match(/[?&]page=(\d+)>; rel="last"/);
  return { rows, count: last ? Number(last[1]) : rows.length };
}
const stats = [
  ["Stars", Star, "/stargazers"],
  ["Forks", GitFork, "/forks"],
  ["Commits", GitCommitHorizontal, "/commits/main"],
  ["Contributors", Users, "/graphs/contributors"],
];
export function GitStats({ repo, paused, onRepo }) {
  const [current, show] = useState(null);
  useEffect(() => {
    const key = "ck-github-v2";
    // Use the canonical repository returned for this ID through a rename.
    function resolve(url) {
      if (/^https:\/\/github\.com\/harshmakwana17\/[\w.-]+$/.test(url))
        onRepo(url);
    }
    try {
      const cached = JSON.parse(sessionStorage.getItem(key));
      if (cached?.time > Date.now() - 300000 && cached.values?.length === 4) {
        resolve(cached.url);
        show(cached);
        return;
      }
    } catch {}
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8500);
    Promise.all(
      ["", "/commits?per_page=1", "/contributors?per_page=1"].map((p) =>
        read(p, controller.signal),
      ),
    )
      .then(([meta, commits, authors]) => {
        const values = [
          meta.rows.stargazers_count,
          meta.rows.forks_count,
          commits.count,
          authors.count,
        ];
        if (!values.every(Number.isInteger)) return;
        const result = { time: Date.now(), values, url: meta.rows.html_url };
        resolve(result.url);
        show(result);
        try {
          sessionStorage.setItem(key, JSON.stringify(result));
        } catch {}
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [onRepo]);
  return (
    <div className="git-stats" aria-label="GitHub activity">
      <a href={repo}>
        <div>
          GitHub <ArrowUpRight size={14} />
        </div>
        <span>
          {current
            ? "Updated " +
              new Date(current.time).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "Snapshot · 80d4541"}
        </span>
      </a>
      {stats.map(([label, Icon, path], i) => (
        <a key={label} href={repo + path}>
          <Icon size={19} />
          <Counter
            paused={paused}
            value={(current?.values ?? [3, 1, 126, 1])[i]}
          />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
const tools = [
  [
    "codex",
    ".agents/skills/",
    "~/.agents/skills/",
    "https://developers.openai.com/codex/skills",
  ],
  [
    "claude",
    ".claude/skills/",
    "~/.claude/skills/",
    "https://code.claude.com/docs/en/skills",
  ],
  [
    "cursor",
    ".cursor/skills/",
    "~/.cursor/skills/",
    "https://cursor.com/docs/skills",
  ],
  [
    "antigravity",
    ".agents/skills/",
    "~/.gemini/config/skills/",
    "https://antigravity.google/docs/skills",
  ],
];
export function Compatibility({ tool, change, skill, paused }) {
  const [active, run] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        run(true);
        obs.disconnect();
      }
    });
    obs.observe(root.current);
    return () => obs.disconnect();
  }, []);
  const location = tools.find((t) => t[0] === tool)[1];
  const [first, ...rest] = skill.split(" ");
  return (
    <div className="ck ck-pair support" ref={root}>
      <div className="ck-box ck-pad">
        <div className="ck-kicker">
          <FileCode />
          Compatibility
        </div>
        <p>
          All 39 skills use the same format. Pick a tool to update the command
          above.
        </p>
        <div className="tool-matrix">
          <div>
            <b>Tool</b>
            <b>Project</b>
            <b>User</b>
          </div>
          {tools.map(([id, proj, user, docs]) => (
            <div key={id}>
              <button aria-pressed={id === tool} onClick={() => change(id)}>
                {agents[id]}
              </button>
              <code>{proj}</code>
              <a href={docs} title={agents[id] + " documentation"}>
                <code>{user}</code>
                <ArrowUpRight size={13} />
              </a>
            </div>
          ))}
        </div>
      </div>
      <div className="ck-box ck-pad ck-term">
        <div className="ck-between">
          <div className="ck-kicker">
            <Terminal />
            Install preview
          </div>
          <button
            className="ck-link"
            onClick={() => {
              run(false);
              requestAnimationFrame(() =>
                requestAnimationFrame(() => run(true)),
              );
            }}
          >
            Replay
          </button>
        </div>
        <div key={skill + tool} data-playing={active || paused}>
          {[
            "$ corekit add " + first + " --tool " + tool,
            "› Target  " + agents[tool],
            "› Copy  " + location + first + "/SKILL.md",
            rest.length
              ? "› Repeat for " + rest.length + " more skills"
              : "✓ Ready for review",
          ].map((line, i) => (
            <code key={i} style={{ "--i": i }}>
              {line}
            </code>
          ))}
        </div>
        <div className="lab-progress terminal-meter">
          <div />
        </div>
        <span className="ck-note">
          Simulation only. Add --dry-run in your terminal to check real paths.
        </span>
      </div>
    </div>
  );
}
