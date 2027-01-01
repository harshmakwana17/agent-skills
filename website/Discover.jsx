import { PackButton } from "./BlueprintTools";

import RollingLink from "./RollingLink";
import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Check,
  Layers,
  List,
} from "lucide-react";
import { skills } from "./catalog.json";

import "./discover.css";

import { composerURL } from "./planner";
const kits = [
  [
    "SaaS",
    [
      "saas-development",
      "authentication-authorization",
      "database-engineering",
      "third-party-integration",
      "security-audit",
      "software-testing",
    ],
  ],
  [
    "E-commerce",
    [
      "ui-ux-design",
      "frontend-development",
      "third-party-integration",
      "security-audit",
      "technical-seo",
      "software-testing",
    ],
  ],
  [
    "Webflow",
    ["client-first-development", "webflow-development", "responsive-design"],
  ],
  [
    "Portfolio",
    [
      "brand-identity",
      "frontend-development",
      "gsap-motion-animation",
      "responsive-design",
      "performance-optimization",
      "accessibility-audit",
    ],
  ],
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
export function Kit({ select, tool }) {
  const [index, set] = useState(0);
  const [chosen, pick] = useState(kits[0][1]);
  return (
    <div id="kits">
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
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
              <span>{item.tagline}</span>
              {on ? <Check /> : <Plus />}
            </button>
          );
        })}
      </div>
      <div className="kit-bottom">
        {chosen.length > 0 && <PackButton ids={chosen} />}
        <span aria-live="polite">
          <Layers size={18} />
          {chosen.length} of {kits[index][1].length} selected
        </span>
        {chosen.length > 0 && (
          <RollingLink className="ck-link" href={composerURL(chosen, tool)}>
            Save in Studio <ArrowUpRight size={16} />
          </RollingLink>
        )}
        {chosen.length ? (
          <RollingLink
            className="studio"
            href="#terminal"
            onClick={() => select(chosen.join(" "))}
          >
            Use this kit <ArrowRight size={18} />
          </RollingLink>
        ) : (
          <span>Select a skill to continue</span>
        )}
      </div>
    </div>
  );
}

export const sections = [
  ["home", "Home"],
  ["overview", "Overview"],
  ["inside", "Skill in action"],
  ["anatomy", "Inside CoreKit"],
  ["domains", "Skill library"],
  ["blueprint", "CoreKit Blueprint"],
  ["skill-graph", "Skill Galaxy"],
  ["production", "One prompt to production"],
  ["quick-start", "Starter kits & installation"],
  ["resources", "Resources"],
  ["faq", "Security & FAQ"],
  ["studio", "Explore the Studio"],
  ["footer", "Footer"],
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
            <span>{String(i + 1).padStart(2, "0")}</span>
            {title}
          </RollingLink>
        ))}
      </div>
    </>
  );
}
