import { tabMotion } from "./tabs";
import { Inventory } from "./Lab";
import React, { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Braces,
  Layers,
  Network,
  Orbit,
  PenTool,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import Galaxy from "./Galaxy";
import Eyebrow from "./Eyebrow";
import Picker from "./Picker";
import RollingLink from "./RollingLink";
import { domains, skills } from "./catalog.json";
import guides from "./guides.json";
import "./skill-map.css";

const icons = {
  ai: Orbit,
  engineering: Braces,
  design: PenTool,
  quality: ShieldCheck,
  seo: Layers,
};
const groups = domains.map((domain) => ({
  ...domain,
  members: skills.filter((skill) => skill.domain === domain.id),
}));
const counts = skills.map((skill) => guides[skill.slug].length);
const total = counts.reduce((sum, count) => sum + count, 0);
const peak = Math.max(...counts);
const domainOptions = groups.map((group) => [group.id, group.short]);

// Measure only when the graph changes size or selection. The SVG is an
// overlay, so its strokes can't affect layout or intercept button presses.
function Connections({ selected }) {
  const wires = useRef(null);
  const [paths, setPaths] = useState([]);
  useLayoutEffect(() => {
    const root = wires.current.parentElement;
    const core = root.querySelector(".map-orb");
    const branches = [...root.querySelectorAll(".map-domain")];
    const leaves = [...root.querySelectorAll(".map-leaf")];
    function draw() {
      const bounds = root.getBoundingClientRect();
      if (!branches[0].offsetWidth) return;
      function connect(from, to) {
        const a = from.getBoundingClientRect(),
          b = to.getBoundingClientRect();
        const x1 = a.right - bounds.left,
          y1 = a.top + a.height / 2 - bounds.top;
        const x2 = b.left - bounds.left,
          y2 = b.top + b.height / 2 - bounds.top;
        const mid = (x1 + x2) / 2;
        return {
          d: `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`,
          active: to.getAttribute("aria-pressed") === "true",
        };
      }
      const domain = branches.find(
        (node) => node.getAttribute("aria-pressed") === "true",
      );
      setPaths([
        ...branches.map((node) => connect(core, node)),
        ...leaves.map((node) => connect(domain, node)),
      ]);
    }
    const observer = new ResizeObserver(draw);
    [root, core, ...branches, ...leaves].forEach((node) =>
      observer.observe(node),
    );
    draw();
    return () => observer.disconnect();
  }, [selected]);
  return (
    <svg ref={wires} aria-hidden="true" className="map-wires">
      {paths.map(({ d }, i) => (
        <path d={d} key={i} />
      ))}
      {paths
        .filter((path) => path.active)
        .map(({ d }, i) => (
          <g key={d}>
            <path className="map-route" d={d} />
            <path
              className="map-pulse"
              d={d}
              pathLength="100"
              style={{ animationDelay: i * 0.4 + "s" }}
            />
          </g>
        ))}
    </svg>
  );
}

function Inspector({ skill, select, group, details }) {
  const refs = guides[skill.slug];
  const highlights = refs
    .filter(
      ([file]) =>
        !["evaluation.md", "sources.md", "templates.md"].includes(file),
    )
    .slice(0, 2);
  const href = STUDIO + "#skill/" + skill.slug;
  return (
    <aside ref={details} className="map-inspector" aria-label="Selected skill">
      <div className="map-summary" aria-live="polite" aria-atomic="true">
        <div className="map-meta">
          <span>{group.short}</span>
          <span>v{skill.version}</span>
        </div>
        <div key={skill.slug} className="map-copy">
          <h3>{skill.title}</h3>
          <p>{skill.tagline}</p>
        </div>
      </div>
      <div className="map-chart">
        <div>
          <strong>{refs.length}</strong> reference guides
        </div>
        <div
          className="map-bars"
          role="img"
          aria-label={`Guide counts for all ${skills.length} skills. ${skill.title} has ${refs.length} guides. The highest count is ${peak}.`}
        >
          {skills.map((entry, i) => (
            <span
              key={entry.slug}
              title={entry.title + " · " + counts[i] + " guides"}
              data-current={entry === skill}
              data-related={entry.domain === skill.domain}
              style={{ height: (100 * counts[i]) / peak + "%" }}
            />
          ))}
        </div>
        <div className="map-legend">
          <span>This skill</span>
          <span>Same domain</span>
          <span>Other</span>
        </div>
      </div>
      <div className="map-read">
        {highlights.length ? (
          highlights.map(([file, title]) => (
            <a key={file} href={STUDIO + "#ref/" + skill.slug + "/" + file}>
              <BookOpen size={15} />
              <span>{title}</span>
              <ArrowUpRight size={14} />
            </a>
          ))
        ) : (
          <a href={href}>
            <BookOpen size={15} />
            Read SKILL.md
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>
      <div className="map-actions">
        <RollingLink href={href}>
          Explore in Studio
          <ArrowUpRight size={16} />
        </RollingLink>
        <RollingLink
          href="#quick-start"
          onClick={() => select(skill.slug)}
          aria-label={"Install " + skill.title}
        >
          <Terminal size={16} />
          Install
        </RollingLink>
      </div>
    </aside>
  );
}

export default function SkillMap({ paused, select, load }) {
  const [skill, choose] = useState(skills[0]);
  const [view, changeView] = useState("3D Galaxy");
  const board = useRef(null);
  const details = useRef(null);
  useLayoutEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle("in-view", entry.isIntersecting);
    });
    observer.observe(board.current);
    return () => observer.disconnect();
  }, []);

  function inspect(item, event) {
    choose(item);
    // Keep focus on keyboard controls. On touch layouts reveal the panel
    // below the tree only if it would otherwise be out of view.
    if (event.detail && matchMedia("(max-width: 1150px)").matches) {
      requestAnimationFrame(() =>
        details.current?.scrollIntoView({
          block: "nearest",
          behavior: paused ? "instant" : "smooth",
        }),
      );
    }
  }

  const group = groups.find((item) => item.id === skill.domain);
  function selectDomain(id) {
    if (id !== group.id)
      choose(groups.find((item) => item.id === id).members[0]);
  }
  return (
    <section
      className="panel"
      id="skill-graph"
      aria-labelledby="map-heading"
      data-paused={paused}
    >
      <Eyebrow number="07">Interactive explorer</Eyebrow>
      <div className="map-heading">
        <h2 id="map-heading">Skill Galaxy</h2>
        <div ref={tabMotion} className="ck-tabs">
          {["3D Galaxy", "Map", "Skill DNA"].map((name) => (
            <button
              key={name}
              aria-pressed={view === name}
              onClick={() => changeView(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      {view === "Skill DNA" && (
        <Inventory
          paused={paused}
          load={load}
          id={skill.slug}
          set={(id) => choose(skills.find((item) => item.slug === id))}
        />
      )}
      <div className="map-shell" ref={board} hidden={view === "Skill DNA"}>
        <div className="map-bar">
          <span>
            <Network size={17} />
            CoreKit Topology
          </span>
          <span>
            {domains.length} domains <b>·</b> {skills.length} skills <b>·</b>{" "}
            {total} guides
          </span>
        </div>
        <div className="map-workspace">
          {view === "3D Galaxy" ? (
            <Galaxy
              groups={groups}
              group={group}
              selectDomain={selectDomain}
              skill={skill}
              choose={choose}
              paused={paused}
            />
          ) : (
            <div className="map-graph">
              <Connections selected={skill} />
              <div className="map-core">
                <div className="map-orb">
                  <strong>{skills.length}</strong>
                  <span>Skills</span>
                </div>
                <span>CoreKit</span>
              </div>
              <div className="map-domains" role="group" aria-label="Domains">
                {groups.map((item) => {
                  const Icon = icons[item.id];
                  return (
                    <button
                      type="button"
                      className="map-domain"
                      key={item.id}
                      aria-pressed={item === group}
                      onClick={() => selectDomain(item.id)}
                    >
                      <Icon size={18} />
                      <span>{item.short}</span>
                      <b>{item.members.length}</b>
                    </button>
                  );
                })}
              </div>
              <div className="map-mobile">
                <Picker
                  label="Skill domain"
                  options={domainOptions}
                  value={group.id}
                  change={selectDomain}
                  paused={paused}
                />
              </div>
              <div
                className="map-leaves"
                role="group"
                aria-label={group.short + " skills"}
              >
                {group.members.map((item, i) => (
                  <button
                    type="button"
                    key={item.slug}
                    className="map-leaf"
                    style={{ "--order": i }}
                    aria-pressed={item === skill}
                    onClick={(event) => inspect(item, event)}
                  >
                    <span>{item.title}</span>
                    <b>{guides[item.slug].length} refs</b>
                  </button>
                ))}
              </div>
            </div>
          )}
          <Inspector
            skill={skill}
            select={select}
            group={group}
            details={details}
          />
        </div>
      </div>
    </section>
  );
}
