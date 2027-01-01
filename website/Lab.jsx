import { tabMotion } from "./tabs";
import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Workflow,
  GitBranch,
  Orbit,
  Monitor,
  Database,
  ChartSpline,
  Waypoints,
  ScanLine,
} from "lucide-react";
import { bySlug, options, phase } from "./planner";
import { requests } from "./prompts";

import Picker from "./Picker";
import RollingLink from "./RollingLink";
import quality from "./quality.json";
import guides from "./guides.json";

const architectures = [
  [
    "SaaS dashboard",
    "Build a team dashboard with private accounts and reliable reporting.",
    ["Workspace", "frontend-development"],
    ["Session", "authentication-authorization"],
    ["Reports API", "api-development"],
    ["Tenant store", "database-engineering"],
    ["Release", "deployment-devops"],
  ],
  [
    "E-commerce",
    "Create a storefront with checkout, payment handling and conversion checks.",
    ["Storefront", "ui-ux-design"],
    ["Cart", "frontend-development"],
    ["Payments", "third-party-integration"],
    ["Orders", "database-engineering"],
    ["Test checkout", "software-testing"],
  ],
  [
    "Webflow",
    "Create a responsive CMS site with a structured class system.",
    ["Brand", "brand-identity"],
    ["Components", "design-system"],
    ["Classes", "client-first-development"],
    ["CMS", "webflow-development"],
    ["Indexing", "technical-seo"],
  ],
  [
    "Portfolio",
    "Showcase selected work with accessible motion and a small loading budget.",
    ["Identity", "brand-identity"],
    ["Layout", "responsive-design"],
    ["Gallery", "frontend-development"],
    ["Motion", "gsap-motion-animation"],
    ["Speed", "performance-optimization"],
  ],
  [
    "Mobile app",
    "Plan a mobile app with user accounts and an API for private data.",
    ["Screens", "ui-ux-design"],
    ["Device states", "responsive-design"],
    ["Identity", "authentication-authorization"],
    ["Sync API", "api-development"],
    ["Testing", "software-testing"],
  ],
];
function Tabs({ items, value, choose, label }) {
  return (
    <div
      ref={tabMotion}
      className="ck-tabs lab-tabs"
      role="group"
      aria-label={label}
    >
      {items.map((item, i) => (
        <button key={item} aria-pressed={i === value} onClick={() => choose(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}
function Launch({ ids, brief, load }) {
  return (
    <button className="ck-btn ck-orange" onClick={() => load({ ids, brief })}>
      Use in Blueprint <ArrowRight />
    </button>
  );
}
function Trace({ items, index, choose, heading }) {
  return (
    <div className="arch-trace" key={heading}>
      {items.map(([text, slug], i) => {
        const Icon =
          [Monitor, Layers, Workflow, Database, ShieldCheck][i] || GitBranch;
        return (
          <button
            style={{ "--n": i }}
            className="trace-node"
            key={slug}
            onClick={() => choose(i)}
            aria-pressed={i === index}
          >
            <Icon />
            <span>{text}</span>
          </button>
        );
      })}
    </div>
  );
}
export function ProjectExamples({ load }) {
  const [type, set] = useState(0),
    [node, focus] = useState(0);
  const [name, brief, ...items] = architectures[type];
  const slug = items[node][1];
  return (
    <div className="console-grid ck-box">
      <div className="console-map">
        <div className="ck-actions">
          {architectures.map(([title], i) => (
            <button
              key={title}
              className="ck-pill"
              aria-pressed={i === type}
              onClick={() => {
                set(i);
                focus(0);
              }}
            >
              {title}
            </button>
          ))}
        </div>
        <Trace items={items} index={node} heading={name} choose={focus} />
        <p className="ck-note">
          Select a component to see the skill behind it.
        </p>
      </div>
      <div className="console-details">
        <div className="ck-kicker">
          <Waypoints /> {name} · {node + 1} of {items.length}
        </div>
        <h3>{bySlug.get(slug).title}</h3>
        <p>{requests[slug]}</p>
        <RollingLink className="ck-link" href={STUDIO + "#skill/" + slug}>
          Inspect skill
          <ArrowUpRight />
        </RollingLink>
        <Launch brief={brief} ids={items.map((x) => x[1])} load={load} />
      </div>
    </div>
  );
}
const workflows = [
  "ai-research product-management system-design project-management client-communication",
  "project-orchestrator vibe-coding software-testing git-github deployment-devops",
  "prompt-engineering context-engineering agent-engineering skill-creator technical-documentation",
  "brand-identity ui-ux-design design-system responsive-design accessibility-audit",
  "ui-ux-design client-first-development webflow-development technical-seo content-copywriting",
  "system-design saas-development authentication-authorization database-engineering security-audit",
  "system-design full-stack-development backend-development api-development third-party-integration",
  "design-system frontend-development gsap-motion-animation threejs-3d-development performance-optimization",
  "debugging refactoring code-review software-testing security-audit",
  "api-development frontend-development software-testing deployment-devops",
  "content-copywriting technical-seo performance-optimization accessibility-audit",
].map((chain) => chain.split(" "));
function companions(id) {
  const list = new Set();
  for (const chain of workflows) {
    const i = chain.indexOf(id);
    if (i >= 0)
      for (const delta of [-1, 1, -2, 2])
        if (chain[i + delta]) list.add(chain[i + delta]);
  }
  return [...list].slice(0, 3);
}
const maxes = ["guides", "headings", "chars"].map((key) =>
  Math.max(...Object.values(quality).map((entry) => entry[key])),
);
export function Inventory({ id, set, paused, load }) {
  const [tab, mode] = useState(0);
  const skill = bySlug.get(id),
    data = quality[id];
  const linked = companions(id);
  const evalFile = guides[id].find(([file]) => file.includes("eval"));
  return (
    <div className="ck" id="skill-dna">
      <div className="ck-between inventory-controls">
        <strong>Inspect a skill</strong>
        <Picker
          label="Inspect skill DNA"
          value={id}
          change={set}
          options={options}
          paused={paused}
        />
      </div>
      <Tabs
        items={["Capabilities", "Connections"]}
        label="Skill inspection"
        value={tab}
        choose={mode}
      />
      {tab === 0 && (
        <div className="console-grid ck-box">
          <div className="ck-pad">
            <div className="ck-kicker">
              <ScanLine /> {phase(id)} · v{data.version}
            </div>
            <h3>{skill.title}</h3>
            <p>{skill.tagline}</p>
            <div className="ck-sample">{requests[id]}</div>
            <div className="ck-actions">
              <RollingLink href={STUDIO + "#skill/" + id} className="ck-link">
                View instructions
                <ArrowUpRight />
              </RollingLink>
              {evalFile && (
                <RollingLink
                  href={STUDIO + "#ref/" + id + "/" + evalFile[0]}
                  className="ck-link"
                >
                  Evaluation guide
                  <ArrowUpRight />
                </RollingLink>
              )}
            </div>
          </div>
          <div className="dna-bars" key={id}>
            <div className="ck-kicker">
              <ChartSpline />
              Package profile
            </div>
            {["guides", "headings", "chars"].map((key, i) => (
              <div className="profile-row" key={key}>
                <span>
                  {
                    [
                      "Reference guides",
                      "Instruction sections",
                      "Instruction characters",
                    ][i]
                  }
                </span>
                <b>{data[key].toLocaleString()}</b>
                <div className="lab-progress">
                  <div style={{ width: (100 * data[key]) / maxes[i] + "%" }} />
                </div>
              </div>
            ))}
            <p className="ck-note">
              Relative to the largest count in the library. The bars measure
              file size and structure.
            </p>
          </div>
        </div>
      )}
      {tab === 1 && (
        <div className="console-grid ck-box">
          <div className="pairs-graph">
            <div className="hub">
              <Orbit />
              {skill.title}
            </div>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 50 C50 50 50 16 100 16 M0 50H100 M0 50C50 50 50 84 100 84" />
            </svg>
            <div>
              {linked.map((s) => (
                <button key={s} onClick={() => set(s)}>
                  {bySlug.get(s).title}
                  <ArrowRight size={15} />
                </button>
              ))}
            </div>
          </div>
          <div className="console-details">
            <div className="ck-kicker">
              <GitBranch />
              Skill connections
            </div>
            <h3>Useful companions</h3>
            <p>
              These skills often work together. Each installs independently.
              Select a node to explore its connections.
            </p>
            <Launch
              load={load}
              brief={"Plan a workflow around " + skill.title + "."}
              ids={[id, ...linked]}
            />
          </div>
        </div>
      )}
    </div>
  );
}
