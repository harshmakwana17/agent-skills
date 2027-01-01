import { PackButton } from "./BlueprintTools";

import RollingLink from "./RollingLink";
import React, { useState } from "react";
import {
  Boxes, ShoppingBag, PanelsTopLeft, Briefcase, Rocket, Wand2, Braces, Bug,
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
const kitIcons = [Boxes, ShoppingBag, PanelsTopLeft, Briefcase, Rocket, Wand2, Braces, Bug];
export const defaultKit = kits[0][1].join(" ");

export function Kit({ skill, select, tool, children }) {
  const [index, set] = useState(0);
  const chosen = skill.split(" ");
  const [name, items] = kits[index];
  const active = chosen.every(slug => items.includes(slug));
  return (
    <div id="kits">
      <div className="kit-picker" role="group" aria-label="Starter kits">
        {kits.map(([label, ids], i) => {
          const Icon = kitIcons[i];
          return (
            <button key={label} aria-pressed={active && index === i}
              onClick={() => {
                set(i);
                select(ids.join(" "));
              }}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
      <div className="kit-workspace">
        <div className="kit-panel">
          <div className="kit-heading">
            <Layers size={17} />
            {active ? name + " kit" : "Custom selection"}
            <span aria-live="polite">{chosen.length} selected</span>
          </div>
          <div className="kit-list" key={index}>
            {(active ? items : chosen).map(slug => {
              const item = skills.find(s => s.slug === slug);
              const on = chosen.includes(slug);
              return (
                <button key={slug} aria-pressed={on} title={item.tagline}
                  disabled={on && chosen.length === 1}
                  onClick={() => select((on ? chosen.filter(s => s !== slug) :
                    items.filter(s => chosen.includes(s) || s === slug)).join(" "))}>
                  {on ? <Check /> : <Plus />}
                  <strong>{item.title}</strong>
                </button>
              );
            })}
          </div>
          <div className="kit-bottom">
            <PackButton ids={chosen} />
            <RollingLink className="ck-link" href={composerURL(chosen, tool)}>
              Save in Studio <ArrowUpRight size={16} />
            </RollingLink>
          </div>
        </div>
        {children}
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
