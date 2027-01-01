import React, { useState, useEffect } from "react";
import {
  Check,
  Copy,
  Play,
  Pause,
  Download,
  Link2,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  Activity,
} from "lucide-react";
import { bySlug, phase } from "./planner";

import { requests } from "./prompts";
import { agents } from "./Bento";

export function readPlan() {
  if (!location.hash.startsWith("#blueprint?")) return null;
  const p = new URLSearchParams(location.hash.slice(11));
  const ids = [
    ...new Set(
      (p.get("skills") || "").split(",").filter((id) => bySlug.has(id)),
    ),
  ];
  if (!ids.length) return null;
  return {
    ids,
    tool: Object.hasOwn(agents, p.get("tool")) ? p.get("tool") : "codex",
    brief:
      p.get("brief")?.trim().slice(0, 600) ||
      "Shared workflow · add your own project brief.",
  };
}
export function PackButton({ ids }) {
  const [packing, set] = useState(false),
    [failed, fail] = useState(false);
  return (
    <button
      className="ck-btn"
      disabled={packing}
      onClick={async () => {
        set(true);
        fail(false);
        try {
          const { downloadPack } = await import("./pack.mjs");
          await downloadPack(ids);
        } catch {
          fail(true);
        } finally {
          set(false);
        }
      }}
    >
      <Download />
      {packing ? "Packing…" : failed ? "Retry download" : "Download skill pack"}
    </button>
  );
}
function Share({ ids, brief, tool }) {
  const [include, toggle] = useState(false),
    [status, set] = useState("");
  const params = new URLSearchParams({ skills: ids.join(","), tool });
  if (include) params.set("brief", brief);
  const link = location.href.split("#")[0] + "#blueprint?" + params;
  useEffect(() => set(""), [link]);
  return (
    <div className="share-panel">
      <div>
        <b>Share this workflow</b>
        <p>
          Anyone with the link can reopen your ordered selection and tool. Only
          include brief text you’re willing to share.
        </p>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={include}
            onChange={(e) => toggle(e.target.checked)}
          />
          Include project brief
        </label>
        <button
          className="ck-btn"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(link);
              set("Copied");
            } catch {
              set("Select link");
            }
          }}
        >
          {status === "Copied" ? <Check /> : <Copy />}
          {status || "Copy blueprint link"}
        </button>
        {status === "Select link" && (
          <input
            aria-label="Blueprint link"
            readOnly
            value={link}
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
    </div>
  );
}
const handoff = {
  Define: "Agree on the scope, constraints and success criteria.",
  Design: "Review the proposed structure and record the decisions.",
  Build: "Inspect the changes and run a focused check.",
  Verify: "Collect reproducible results and flag unresolved risks.",
  Launch: "Confirm the release checklist and rollback steps.",
};
function Simulator({ ids, paused }) {
  const [step, set] = useState(0),
    [playing, run] = useState(false);
  const id = ids[step];
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (step === ids.length - 1) run(false);
      else set(step + 1);
    }, 2600);
    return () => clearTimeout(timer);
  }, [step, playing, ids.length]);
  useEffect(() => {
    if (paused) run(false);
  }, [paused]);
  function next(i) {
    run(false);
    set(i);
  }
  return (
    <div className="plan-simulator">
      <div className="ck-between">
        <div className="ck-kicker">
          <Activity />
          Step {step + 1} / {ids.length} · {phase(id)}
        </div>
        <div className="ck-actions">
          <button
            aria-label="Previous simulation step"
            disabled={!step}
            onClick={() => next(step - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="ck-btn"
            onClick={() => {
              if (!playing && step === ids.length - 1) set(0);
              run(!playing);
            }}
          >
            {playing ? (
              <Pause />
            ) : step === ids.length - 1 ? (
              <RotateCcw />
            ) : (
              <Play />
            )}
            {playing
              ? "Pause"
              : step === ids.length - 1
                ? "Replay"
                : "Run simulation"}
          </button>
          <button
            aria-label="Next simulation step"
            disabled={step === ids.length - 1}
            onClick={() => next(step + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="lab-progress">
        <div style={{ width: (100 * (step + 1)) / ids.length + "%" }} />
      </div>
      <div key={id} className="run-log">
        <div>
          <a className="ck-link" href={STUDIO + "#skill/" + id}>
            {bySlug.get(id).title} ↗
          </a>
          <p>{requests[id]}</p>
        </div>
        <div>
          <div className="ck-kicker">
            {step + 1 === ids.length
              ? "Final review"
              : "Before " + bySlug.get(ids[step + 1]).title}
          </div>
          <p>{handoff[phase(id)]}</p>
        </div>
      </div>
      <p className="ck-note">
        A walkthrough of your plan. No agent runs or edits files.
      </p>
    </div>
  );
}
export function BlueprintTools({ ids, brief, tool, paused }) {
  const [mode, open] = useState("Agent simulator");
  return (
    <div className="lab-console ck-box">
      <div className="ck-actions">
        {[
          [Activity, "Agent simulator"],

          [Link2, "Share"],
        ].map(([Icon, title]) => (
          <button
            key={title}
            className="ck-pill"
            aria-pressed={mode === title}
            onClick={() => open(title)}
          >
            <Icon size={16} />
            {title}
          </button>
        ))}
      </div>
      {mode === "Agent simulator" ? (
        <Simulator key={ids.join()} ids={ids} paused={paused} />
      ) : (
        <Share key={brief} ids={ids} brief={brief} tool={tool} />
      )}
    </div>
  );
}
