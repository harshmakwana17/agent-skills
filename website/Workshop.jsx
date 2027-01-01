import { tabMotion } from "./tabs";
import { ProjectExamples } from "./Lab";
import { BlueprintTools, PackButton } from "./BlueprintTools";
import React, { useState, useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GripVertical,
  X,
  ScanLine,
  Waypoints,
  Layers,
  CodeXml,
  Terminal,
} from "lucide-react";
import Eyebrow from "./Eyebrow";
import RollingLink from "./RollingLink";
import Picker from "./Picker";
import {
  bySlug,
  options,
  phase,
  plan,
  stages,
  starters,
  masterPrompt,
  composerURL,
} from "./planner";
import { requests } from "./prompts";

export function CopyButton({ text, children }) {
  const [notice, set] = useState("");
  useEffect(() => {
    set("");
  }, [text]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => set(""), 2400);
      return () => clearTimeout(t);
    }
  }, [notice]);
  return (
    <button
      type="button"
      className="ck-btn"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set("Copied");
        } catch {
          set("Clipboard unavailable");
        }
      }}
    >
      {notice === "Copied" ? <Check /> : <Copy />}
      {notice || children}
    </button>
  );
}
const briefDefault = starters[0][1];
export function Blueprint({ select, tool, paused, preset, load }) {
  const [examples, showExamples] = useState(false);
  const [draft, write] = useState(preset?.brief ?? briefDefault),
    [brief, set] = useState(preset?.brief ?? briefDefault),
    [ids, update] = useState(() => preset?.ids ?? plan(briefDefault)),
    [error, warn] = useState("");
  const start = useRef(null);
  const list = useRef(null);
  useEffect(() => {
    if (!preset) return;
    write(preset.brief);
    set(preset.brief);
    update(preset.ids);
    warn("");
    if (list.current) list.current.scrollTop = 0;
  }, [preset]);
  function reveal(index) {
    const node = list.current?.children[index];
    if (node)
      list.current.scrollTo({
        top: node.offsetTop,
        behavior: paused ? "instant" : "smooth",
      });
  }
  const prompt = masterPrompt(brief, ids);
  const dirty = draft.trim() !== brief;
  const available = options.filter(([id]) => !ids.includes(id));
  function generate(value) {
    const next = plan(value);
    if (!next.length) {
      warn(
        "Try a more specific task such as “build an API” or pick a starter below.",
      );
      return;
    }
    warn("");
    set(value.trim());
    update(next);
    reveal(0);
  }
  function move(i, j) {
    if (i === j || i == null || j < 0 || j >= ids.length) return;
    const next = ids.slice();
    next.splice(j, 0, ...next.splice(i, 1));
    update(next);
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob(
        [
          "# CoreKit Blueprint\n\n" +
            prompt +
            "\n\n## Installation\n\n    npx https://api.github.com/repositories/1486967048/tarball/main add " +
            ids.join(" ") +
            " --tool " +
            tool +
            "\n",
        ],
        { type: "text/markdown" },
      ),
    );
    const a = document.createElement("a");
    a.download = "corekit-blueprint.md";
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section id="blueprint" className="panel ck">
      <Eyebrow number="06">Project planner</Eyebrow>
      <div className="merged-title">
        <h2>CoreKit Blueprint</h2>
        <button
          aria-expanded={examples}
          aria-controls="examples"
          className="ck-btn"
          onClick={() => showExamples(!examples)}
        >
          <Waypoints />
          {examples ? "Close examples" : "Explore project examples"}
        </button>
      </div>
      <div id="examples" hidden={!examples}>
        {examples && (
          <ProjectExamples
            load={(project) => {
              showExamples(false);
              load(project);
            }}
          />
        )}
      </div>
      <div className="blueprint-board ck-box">
        <div className="brief-pane">
          <div className="ck-kicker">
            <Waypoints /> Plan a project
          </div>
          <h3>What are you building?</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              generate(draft);
            }}
          >
            <textarea
              aria-label="Project brief"
              value={draft}
              rows={4}
              maxLength={600}
              onChange={(e) => {
                write(e.target.value);
                warn("");
              }}
            />
            <div className="ck-actions presets">
              {starters.map(([name, value]) => (
                <button
                  type="button"
                  className="ck-pill"
                  key={name}
                  aria-pressed={draft === value}
                  onClick={() => {
                    write(value);
                    generate(value);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
            <button className="ck-btn ck-orange" type="submit">
              Generate blueprint <ArrowRight />
            </button>
            {error && <p role="alert">{error}</p>}
          </form>
          <p className="ck-note">
            {dirty
              ? "Generate to update the canvas. Actions use the plan shown."
              : "Local matching. Sharing your brief is optional."}
          </p>
        </div>
        <div className="flow-pane">
          <div className="ck-between">
            <b>Workflow canvas</b>
            <span className="ck-code" aria-live="polite">
              {ids.length} skills
            </span>
          </div>
          <p className="ck-note">{brief}</p>
          <div className="phase-strip" aria-label="Jump to phase">
            {stages.map(([stage], index) => {
              const count = ids.filter((id) => phase(id) === stage).length;
              return (
                <button
                  key={stage}
                  disabled={!count}
                  title={`${count} ${count === 1 ? "skill" : "skills"}`}
                  aria-label={`Phase ${index + 1}: ${stage}, ${count} ${count === 1 ? "skill" : "skills"}`}
                  onClick={() =>
                    reveal(ids.findIndex((id) => phase(id) === stage))
                  }
                >
                  <span>{index + 1}</span>
                  {stage}
                </button>
              );
            })}
          </div>
          <ol ref={list} className="flow-list" data-lenis-prevent="">
            {ids.map((id, i) => {
              const skill = bySlug.get(id);
              return (
                <li
                  key={id}
                  draggable
                  style={{ "--i": i }}
                  onDragStart={(e) => {
                    start.current = i;
                    e.dataTransfer.setData("text/plain", id);
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDragEnd={() => (start.current = null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    move(start.current, i);
                    start.current = null;
                  }}
                >
                  <GripVertical />
                  <span className="flow-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span>{phase(id)}</span>
                    <strong>{skill.title}</strong>
                  </div>
                  <button
                    type="button"
                    aria-label={"Move " + skill.title + " up"}
                    disabled={!i}
                    onClick={() => move(i, i - 1)}
                  >
                    <ArrowUp />
                  </button>
                  <button
                    type="button"
                    aria-label={"Move " + skill.title + " down"}
                    disabled={i === ids.length - 1}
                    onClick={() => move(i, i + 1)}
                  >
                    <ArrowDown />
                  </button>
                  <button
                    type="button"
                    aria-label={"Remove " + skill.title}
                    onClick={() => update(ids.filter((x) => x !== id))}
                  >
                    <X />
                  </button>
                </li>
              );
            })}
            {!ids.length && <li>Add a skill to start your workflow.</li>}
          </ol>
          {available.length > 0 && (
            <Picker
              label="Add a skill"
              value="+"
              paused={paused}
              change={(id) => {
                if (id !== "+") {
                  update([...ids, id]);
                  requestAnimationFrame(() => reveal(ids.length));
                }
              }}
              options={[["+", "+ Add a skill"], ...available]}
            />
          )}
        </div>
      </div>
      {!!ids.length && (
        <div className="ck-actions ck-tray">
          <RollingLink
            className="ck-btn ck-orange"
            href="#quick-start"
            onClick={() => select(ids.join(" "))}
          >
            Install selected skills
            <ArrowDown />
          </RollingLink>
          <CopyButton text={prompt}>Copy master prompt</CopyButton>
          <button className="ck-btn" onClick={download}>
            <Download />
            Download blueprint
          </button>
          <PackButton ids={ids} />
          <RollingLink className="ck-link" href={composerURL(ids, tool)}>
            Open in Studio
            <ArrowUpRight />
          </RollingLink>
        </div>
      )}
      {!!ids.length && (
        <BlueprintTools ids={ids} brief={brief} tool={tool} paused={paused} />
      )}
    </section>
  );
}

const demos = [
  {
    title: "Search results",
    slug: "debugging",
    file: "search.js",
    before: [
      "async function search(query) {",
      "  const rows = await lookup(query)",
      "  show(rows)",
      "}",
    ],
    after: [
      "let latest = 0",
      "async function search(query) {",
      "  const id = ++latest",
      "  const rows = await lookup(query)",
      "  if (id === latest) show(rows)",
      "}",
    ],
    problem: "A slower response can replace the latest results.",
    fix: "Check the request ID before updating the list.",
    test: "Issue two requests and resolve the first one last. Only the second result should appear.",
  },
  {
    title: "Keyboard access",
    slug: "accessibility-audit",
    file: "menu.jsx",
    before: ["<div onClick={toggle}>", "  Menu", "</div>"],
    after: [
      '<button type="button"',
      "  aria-expanded={open}",
      "  onClick={toggle}>",
      "  Menu",
      "</button>",
    ],
    problem: "A clickable div is skipped during keyboard navigation.",
    fix: "A native button exposes the menu state and accepts keyboard input.",
    test: "Tab to Menu, press Space and check that the expanded state changes.",
  },
  {
    title: "Image loading",
    slug: "performance-optimization",
    file: "gallery.html",
    before: ['<img src="landscape.webp"', '     alt="Mountain lake">'],
    after: [
      '<img src="landscape.webp"',
      '     width="960" height="640"',
      '     loading="lazy"',
      '     alt="Mountain lake">',
    ],
    problem:
      "An offscreen image starts loading immediately and has no reserved space.",
    fix: "Reserve the image dimensions and defer offscreen loading.",
    test: "Throttle the network, reload and check that text stays in place as the image appears.",
  },
];
export function Playground({ select }) {
  const [index, choose] = useState(0),
    [after, toggle] = useState(true);
  const sample = demos[index];
  return (
    <div id="playground" className="ck">
      {" "}
      <div className="ck-actions">
        {demos.map(({ title }, i) => (
          <button
            key={title}
            className="ck-pill"
            aria-pressed={i === index}
            onClick={() => choose(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="lab-layout">
        <div className="ck-box codebox">
          <div className="ck-between">
            <div className="ck-code">
              <CodeXml />
              {sample.file}
            </div>
            <div ref={tabMotion} className="ck-tabs">
              {["Before", "After"].map((name, i) => (
                <button
                  key={name}
                  aria-pressed={after === !!i}
                  onClick={() => toggle(!!i)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <pre key={index + "" + after} aria-live="polite">
            {(after ? sample.after : sample.before).map((line, i) => {
              const changed = !(after ? sample.before : sample.after).includes(
                line,
              );
              return (
                <code
                  key={i}
                  data-diff={changed ? (after ? "add" : "drop") : ""}
                  style={{ "--i": i }}
                >
                  <i aria-hidden="true">
                    {changed ? (after ? "+" : "−") : " "}
                  </i>
                  {line}
                </code>
              );
            })}
          </pre>
          <div className="ck-between">
            <span className="ck-code">Illustrative diff</span>
            <CopyButton
              text={(after ? sample.after : sample.before).join("\n")}
            >
              Copy code
            </CopyButton>
          </div>
        </div>
        <div className="lab-notes">
          <div className="ck-kicker">
            <ScanLine />
            {bySlug.get(sample.slug).title}
          </div>
          <h3>{after ? sample.fix : sample.problem}</h3>
          <p>
            <b>Try this check</b> {sample.test}
          </p>
          <RollingLink
            className="ck-link"
            href="#quick-start"
            onClick={() => select(sample.slug)}
          >
            Install this skill
            <ArrowRight />
          </RollingLink>
        </div>
      </div>
    </div>
  );
}

export function PromptLibrary({ paused, select }) {
  const [id, choose] = useState("ui-ux-design"),
    [task, write] = useState("");
  const s = bySlug.get(id);
  const prompt =
    "Use the " +
    s.title +
    " skill (" +
    id +
    ").\n\n" +
    (task.trim() ? task.trim() + "\n\n" : "") +
    requests[id] +
    "\n\nCheck the project context first. Ask about missing constraints and return a prioritized plan with evidence and a way to verify the result. Wait for my approval before making changes.";
  return (
    <div className="ck" id="prompts">
      {" "}
      <div className="ck-pair">
        <div className="ck-box ck-pad">
          <div className="ck-kicker">
            <Layers />
            Choose from {options.length} skills
          </div>
          <Picker
            label="Prompt skill"
            options={options}
            value={id}
            change={choose}
            paused={paused}
          />
          <textarea
            rows={4}
            maxLength={600}
            aria-label="Task for your agent"
            value={task}
            onChange={(e) => write(e.target.value)}
            placeholder="Add a goal or context, e.g. review my mobile checkout…"
          />
          <RollingLink
            href="#quick-start"
            className="ck-link"
            onClick={() => select(id)}
          >
            Install {s.title}
            <ArrowDown />
          </RollingLink>
        </div>
        <div className="ck-box ck-pad prompt-out">
          <div className="ck-kicker">
            <Terminal />
            Ready to paste
          </div>
          <p key={id} className="prompt-reveal">
            {prompt}
          </p>
          <div className="ck-actions">
            <CopyButton text={prompt}>Copy prompt</CopyButton>
            <RollingLink className="ck-link" href={STUDIO + "#skill/" + id}>
              Read skill
              <ArrowUpRight />
            </RollingLink>
          </div>
        </div>
      </div>
    </div>
  );
}
