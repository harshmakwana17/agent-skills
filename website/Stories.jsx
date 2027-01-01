import { tabMotion } from "./tabs";
import React from "react";
import {
  Braces,
  BookOpen,
  ScanLine,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { useSteps, Checkout, phases } from "./Scenes";

import Eyebrow from "./Eyebrow";
import RollingLink from "./RollingLink";

const layers = [
  [
    "Metadata",
    ScanLine,
    "Match the task",
    "The name and description help a coding agent recognize a debugging request.",
    "name: debugging\nversion: 1.0.0",
    "skill/debugging",
  ],
  [
    "Instructions",
    Braces,
    "Find the cause",
    "SKILL.md guides the agent through reproduction, evidence gathering, a targeted fix and verification.",
    "SKILL.md\n→ Reproduce the failure",
    "skill/debugging",
  ],
  [
    "References",
    BookOpen,
    "Open the right guide",
    "A reproduction guide tells the agent which environment details to record and how to isolate a failing test.",
    "references/\nreproduction-and-evidence.md",
    "ref/debugging/reproduction-and-evidence.md",
  ],
  [
    "Evaluations",
    ShieldCheck,
    "Check the behavior",
    "Review a proposed test scenario. For a diagnosis-only request, the expected response is an investigation without editing any files.",
    "evaluation.md · DBG-001\nDiagnosis only",
    "ref/debugging/evaluation.md",
  ],
];
export function Inside({ paused }) {
  const { track, story, active, choose } = useSteps(4, paused);
  const [, , title, body, snippet, href] = layers[active];
  return (
    <section className="scene ck" id="anatomy" ref={track}>
      <div className="scene-body layers-story" ref={story}>
        <div className="layer-text">
          <Eyebrow number="04">Skill anatomy</Eyebrow>
          <h2>Inside CoreKit</h2>
          <p>Explore four parts of the Debugging skill.</p>
          <div ref={tabMotion} className="layer-tabs">
            {layers.map(([name, Icon], i) => (
              <button
                key={name}
                aria-pressed={active === i}
                onClick={() => choose(i)}
              >
                <Icon size={17} />
                {name}
              </button>
            ))}
          </div>
          <div className="lab-progress anatomy-progress">
            <div
              style={{
                transform: "scaleX(" + (active + 1) / layers.length + ")",
              }}
            />
          </div>
          <div key={active} className="layer-info">
            <h3>{title}</h3>
            <p>{body}</p>
            <RollingLink className="ck-link" href={STUDIO + "#" + href}>
              Inspect in Studio
              <ArrowUpRight />
            </RollingLink>
          </div>
        </div>
        <div className="stack-art" style={{ "--step": active }}>
          <div className="stack-stage">
            {layers.map(([name, Icon], i) => (
              <button
                key={name}
                onClick={() => choose(i)}
                aria-pressed={active === i}
                aria-label={"Select " + name}
                style={{
                  "--layer": i,
                  "--gap": i > active ? 1 : i < active ? -1 : 0,
                }}
              >
                <Icon strokeWidth={1.35} />
                <span>0{i + 1}</span>
              </button>
            ))}
          </div>
          <code key={active}>{snippet}</code>
        </div>
      </div>
    </section>
  );
}
export function Production({ paused, load }) {
  const { track, story, active, choose } = useSteps(phases.length, paused);
  return (
    <section ref={track} id="production" className="scene ck">
      <div className="scene-body" ref={story}>
        <Eyebrow number="08">Checkout workflow</Eyebrow>
        <h2>One prompt to production</h2>
        <Checkout active={active} choose={choose} paused={paused} />
        <button
          className="ck-link workflow-use"
          onClick={() =>
            load({
              ids: phases.map((p) => p.slug),
              brief:
                "Design, build and verify a mobile checkout with clear payment recovery.",
            })
          }
        >
          Use this checkout in Blueprint <ArrowRight />
        </button>
      </div>
    </section>
  );
}
