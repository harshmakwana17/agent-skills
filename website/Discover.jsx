import Eyebrow from "./Eyebrow";
import RollingLink, { RollLine } from "./RollingLink";
import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Search,
  Plus,
  Check,
  Layers,
  List,
  BookOpen,
} from "lucide-react";
import { skills } from "./catalog.json";
import guides from "./guides.json";
import "./discover.css";

const kits = [
  ["Launch a site", ["ui-ux-design", "frontend-development", "technical-seo"]],
  [
    "Animate a page",
    [
      "gsap-motion-animation",
      "performance-optimization",
      "accessibility-audit",
    ],
  ],
  ["Ship an API", ["api-development", "security-audit", "software-testing"]],
  ["Fix a bug", ["debugging", "software-testing", "code-review"]],
];
export function Kit({ select }) {
  const [index, set] = useState(0);
  const [chosen, pick] = useState(kits[0][1]);
  return (
    <section className="panel" id="kits">
      <Eyebrow number="05">Skill kits</Eyebrow>
      <h2>Build your toolkit</h2>
      <p>
        Pick a task and keep the skills you need. Install them together with one
        command.
      </p>
      <div className="kit-picker">
        {kits.map(([name, items], i) => (
          <button
            key={name}
            aria-pressed={index === i}
            onClick={() => {
              set(i);
              pick(items);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="kit-list" key={index}>
        {kits[index][1].map((slug, i) => {
          const item = skills.find((s) => s.slug === slug);
          const on = chosen.includes(slug);
          return (
            <button
              key={slug}
              aria-pressed={on}
              onClick={() =>
                pick(on ? chosen.filter((s) => s !== slug) : [...chosen, slug])
              }
            >
              <span>0{i + 1}</span>
              <strong>{item.title}</strong>
              <span>{item.tagline}</span>
              {on ? <Check /> : <Plus />}
            </button>
          );
        })}
      </div>
      <div className="kit-bottom">
        <span aria-live="polite">
          <Layers size={18} />
          {chosen.length} of 3 selected
        </span>
        {chosen.length ? (
          <RollingLink
            className="studio"
            href="#quick-start"
            onClick={() => select(chosen.join(" "))}
          >
            Install selection <ArrowRight size={18} />
          </RollingLink>
        ) : (
          <span>Select a skill to continue</span>
        )}
      </div>
    </section>
  );
}

const library = skills.flatMap((s) =>
  guides[s.slug].map(([file, title]) => ({
    skill: s.title,
    title,
    file,
    slug: s.slug,
  })),
);
const size = 5;
export function Guides() {
  const [search, set] = useState("");
  const [page, move] = useState(0);
  const matches = library.filter((g) =>
    [g.skill, g.title, g.file]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  return (
    <section id="guides" className="panel">
      <Eyebrow number="07">Reference index</Eyebrow>
      <div className="row">
        <h2>Field guides</h2>
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search guides"
            placeholder="Search 680 guides"
            value={search}
            onChange={(e) => {
              move(0);
              set(e.target.value);
            }}
          />
        </label>
      </div>
      <div className="topics">
        Try{" "}
        {["animation", "testing", "typography", "accessibility"].map((q) => (
          <button
            key={q}
            onClick={() => {
              move(0);
              set(q);
            }}
          >
            {q}
          </button>
        ))}
      </div>
      <div className="guide-list" key={search + ":" + page}>
        {matches.slice(page, page + size).map((g) => (
          <RollingLink
            key={g.slug + g.file}
            href={STUDIO + "#ref/" + g.slug + "/" + g.file}
          >
            <BookOpen size={18} />
            <strong>
              <RollLine>{g.title}</RollLine>
            </strong>
            <span>{g.skill}</span>
            <ArrowUpRight size={18} />
          </RollingLink>
        ))}
        {!matches.length && (
          <p>
            No matching guides.{" "}
            <button onClick={() => set("")}>Clear search</button>
          </p>
        )}
      </div>
      <div className="pager">
        <span aria-live="polite">
          {matches.length ? page + 1 : 0}–
          {Math.min(page + size, matches.length)} of {matches.length}
        </span>
        <button
          aria-label="Previous guides"
          disabled={page === 0}
          onClick={() => move(page - size)}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          aria-label="Next guides"
          disabled={page + size >= matches.length}
          onClick={() => move(page + size)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

const sections = [
  ["home", "Back to top"],
  ["inside", "Debug with AI"],
  ["domains", "Explore skills"],
  ["skill-graph", "Skill map"],
  ["workflow", "Workflow"],
  ["kits", "Build your toolkit"],
  ["quick-start", "Quick install"],
  ["guides", "Field guides"],
  ["templates", "Templates"],
  ["faq", "Questions"],
  ["studio", "Explore the Studio"],
];
export function SectionMenu() {
  const [active, set] = useState(0);
  const menu = React.useRef(null);
  React.useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function refresh() {
      const index = targets.findLastIndex(
        (el) => el.getBoundingClientRect().top < innerHeight * 0.34,
      );
      set(Math.max(0, index));
      if (index <= 0) menu.current?.hidePopover?.();
    }
    refresh();
    window.addEventListener("scroll", refresh, { passive: true });
    return () => window.removeEventListener("scroll", refresh);
  }, []);
  if (!active || !("showPopover" in HTMLElement.prototype)) return null;
  return (
    <>
      <button
        className="jump"
        aria-label="Jump to section"
        popoverTarget="chapters"
      >
        <List size={19} />
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r="21"
            pathLength={sections.length - 1}
            strokeDasharray={active + " " + (sections.length - 1)}
          />
        </svg>
      </button>
      <div
        id="chapters"
        popover="auto"
        role="navigation"
        aria-label="Sections"
        ref={menu}
      >
        {sections.map(([id, title], i) => (
          <RollingLink
            key={id}
            aria-current={i === active ? "location" : undefined}
            href={"#" + id}
            onClick={() => menu.current.hidePopover()}
          >
            <span>{String(i).padStart(2, "0")}</span>
            {title}
          </RollingLink>
        ))}
      </div>
    </>
  );
}
