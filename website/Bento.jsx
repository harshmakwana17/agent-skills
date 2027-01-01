import { gsap } from "gsap";
import RollingLink from "./RollingLink";
import React from "react";
import { ArrowUpRight, Terminal, FileCode, Check, Layers } from "lucide-react";
import { skills } from "./catalog.json";
import guides from "./guides.json";
import templates from "./templates.json";

export const agents = {
  codex: "Codex",
  claude: "Claude Code",
  cursor: "Cursor",
  antigravity: "Antigravity",
};
function ribbon(n, expanded = false) {
  return expanded
    ? `M-10 ${142 + n * 2} C110 ${15 + n * 6} 218 ${275 - n * 4} 310 ${184 - n * 2} S482 ${-32 + n * 3} 620 ${76 + n * 5}`
    : `M-10 ${70 + n * 5} C130 ${330 - n * 3} 180 ${140 - n * 3} 280 ${144 - n * 2} S450 ${210 + n * 4} 620 ${-40 + n * 6}`;
}
function LibraryTile({ paused }) {
  const tile = React.useRef(null);
  React.useLayoutEffect(() => {
    if (paused) return;
    const el = tile.current;
    const lines = el.querySelectorAll("path.wave");
    const ctx = gsap.context(() => {
      const tween = gsap.to(lines, {
        attr: { d: (i) => ribbon(i, true) },
        stagger: 0.009,
        paused: true,
        duration: 0.92,
        ease: "power3.inOut",
      });
      function enter() {
        tween.play();
      }
      function leave() {
        tween.reverse();
      }
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("focus", enter);
      el.addEventListener("blur", leave);
      return () => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("focus", enter);
        el.removeEventListener("blur", leave);
      };
    }, el);
    return () => ctx.revert();
  }, [paused]);
  return (
    <a ref={tile} className="tile signal-tile" href="#domains">
      <svg
        className="signal"
        viewBox="0 0 600 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 29 }, (_, n) => (
          <path
            className="wave"
            key={n}
            d={ribbon(n)}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        ))}
      </svg>
      <small>
        <Layers size={17} />
        Skill library
      </small>
      <strong>{skills.length} skills</strong>
      <p>From the first brief to the final code review.</p>
      <span className="browse" aria-hidden="true">
        <ArrowUpRight size={20} />
        <ArrowUpRight size={20} />
      </span>
    </a>
  );
}
export function Overview({ tool, change, paused }) {
  return (
    <section className="overview" aria-label="Library overview">
      <LibraryTile paused={paused} />
      <div className="tile targets">
        <small>
          <Terminal size={17} /> Installation target
        </small>
        <strong>Pick your agent</strong>
        <div>
          {Object.entries(agents).map(([id, name]) => (
            <button
              key={id}
              aria-pressed={tool === id}
              onClick={() => change(id)}
            >
              {name}
              {tool === id && <Check size={15} />}
            </button>
          ))}
        </div>
        <RollingLink href="#quick-start">
          {`Install for ${agents[tool]}`} <ArrowUpRight size={16} />
        </RollingLink>
      </div>
      <a className="tile count" href={STUDIO + "#all-skills"}>
        <strong>{Object.values(guides).flat().length}</strong>Field guides
        <ArrowUpRight />
      </a>
      <a className="tile count" href="#resources">
        <strong>{templates.length}</strong>Templates
        <ArrowUpRight />
      </a>
    </section>
  );
}

export function FileStack() {
  return (
    <div className="file-stack" aria-hidden="true">
      {["TASKS.md", "DESIGN.md", "AGENTS.md"].map((name) => (
        <div key={name}>
          <FileCode />
          {name}
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}
