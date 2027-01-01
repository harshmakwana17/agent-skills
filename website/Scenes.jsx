import { tabMotion } from "./tabs";
import { Playground } from "./Workshop";
import Eyebrow from "./Eyebrow";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Search,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Compass,
  PenTool,
  CodeXml,
  ShieldCheck,
} from "lucide-react";
import RollingLink from "./RollingLink";
import WorkflowArt from "./WorkflowArt";
import "./scenes.css";

// Pin only while the entire scene fits below the header. Native scrolling
// remains in control, and clicks and scrolling use the same step boundaries.
export function useSteps(count, paused) {
  const track = useRef(null),
    story = useRef(null);
  const [active, set] = useState(0);
  useLayoutEffect(() => {
    const el = track.current,
      scene = story.current;
    let last = -1;
    function update() {
      if (!el.classList.contains("tracking")) return;
      const distance = el.offsetHeight - scene.offsetHeight;
      if (!distance) return;
      const start = parseFloat(el.style.getPropertyValue("--pin"));
      const progress = Math.max(
        0,
        Math.min(1, (start - el.getBoundingClientRect().top) / distance),
      );
      const next = Math.min(count - 1, Math.floor(progress * count));
      if (next !== last) {
        last = next;
        set(next);
      }
    }
    function size() {
      const fits = scene.offsetHeight + 96 <= innerHeight;
      el.classList.toggle("tracking", fits && !paused);
      el.style.setProperty(
        "--pin",
        Math.max(76, (innerHeight - scene.offsetHeight + 64) / 2) + "px",
      );
      update();
    }
    const observer = new ResizeObserver(size);
    observer.observe(scene);
    size();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", size);
    };
  }, [count, paused]);
  function choose(i) {
    const el = track.current;
    if (el.classList.contains("tracking")) {
      const start =
        scrollY +
        el.getBoundingClientRect().top -
        parseFloat(el.style.getPropertyValue("--pin"));
      window.scrollTo({
        top:
          start +
          ((el.offsetHeight - story.current.offsetHeight) * (i + 0.5)) / count,
        behavior: "instant",
      });
    }
    set(i);
  }
  return { active, choose, track, story };
}

const steps = [
  {
    title: "Reproduce",
    headline: "Search results jump back.",
    body: "Type “react”, then “react forms”. The agent repeats both searches on a slow connection to see when the wrong result appears.",
    guide: "reproduction-and-evidence",
  },
  {
    title: "Isolate",
    headline: "The first request finishes last.",
    body: "Switch the response order. The agent can trace how an older response overwrites a newer result, even though the query never changed.",
    guide: "root-cause-analysis",
  },
  {
    title: "Verify",
    headline: "Let only the latest request update the list.",
    body: "Keep a request ID and ignore stale responses. Replay both cases to check the result, then ask the agent to turn them into regression tests.",
    guide: "safe-fixes-and-verification",
  },
];
const cases = [
  [
    { name: "React", start: 0, delay: 1080 },
    { name: "React Forms", start: 120, delay: 360 },
  ],
  [
    { name: "React", start: 0, delay: 360 },
    { name: "React Forms", start: 120, delay: 960 },
  ],
];

function Simulator({ active, paused }) {
  const [mode, change] = useState(0),
    [run, restart] = useState(0);
  const [arrivals, receive] = useState([1, 0]);
  const box = useRef(null);
  const requests = cases[mode];
  useLayoutEffect(() => {
    if (!run) {
      if (paused) return;
      const watch = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            watch.disconnect();
            restart(1);
          }
        },
        { threshold: 0.45 },
      );
      watch.observe(box.current);
      return () => watch.disconnect();
    }
    const bars = box.current.querySelectorAll(".packet");
    const timers = [];
    const ctx = gsap.context(() => {
      receive([]);
      if (!paused) {
        gsap.from(".query-update", {
          width: 0,
          duration: requests[1].start / 1000,
          ease: "steps(6)",
          clearProps: "width",
        });
        gsap.fromTo(
          ".trace-head",
          { left: "0%", opacity: 1 },
          {
            left: "100%",
            duration: 1.1,
            ease: "none",
            onComplete: () =>
              gsap.set(box.current.querySelector(".trace-head"), {
                opacity: 0,
              }),
          },
        );
      }
      requests.forEach(({ start, delay }, id) => {
        // Start times are relative to the first keystroke. A newer query
        // is already pending by the time either response arrives.
        timers.push(
          setTimeout(() => receive((prev) => [...prev, id]), start + delay),
        );
        if (!paused)
          gsap.fromTo(
            bars[id],
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: delay / 1000,
              delay: start / 1000,
              ease: "none",
            },
          );
      });
    }, box);
    return () => {
      timers.forEach(clearTimeout);
      ctx.revert();
    };
  }, [run, requests, paused]);
  const latest = arrivals.at(-1);
  const checked = arrivals.find((id) => id === requests.length - 1);
  const done = arrivals.length === requests.length;
  return (
    <div className="simulator" ref={box} data-stage={active}>
      <div className="sim-toolbar">
        <span>
          <Activity size={17} /> Local simulation
        </span>
        <button onClick={() => restart((n) => n + 1)}>
          <RotateCcw size={14} />
          Replay
        </button>
      </div>
      <div className="sim-body">
        <div className="query-line">
          <Search size={17} />
          <span className="typed-query">
            react<span className="query-update"> forms</span>
          </span>
          <span className="caret" />
        </div>
        <div
          ref={tabMotion}
          className="case-tabs"
          role="group"
          aria-label="Response order"
        >
          {["Out of order", "In order"].map((label, i) => (
            <button
              aria-pressed={mode === i}
              key={label}
              onClick={() => {
                change(i);
                restart((n) => n + 1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="trace">
          <div className="trace-axis" aria-hidden="true">
            <span className="trace-head" />
          </div>
          {requests.map(({ name, start, delay }, id) => (
            <div className="lane" key={name}>
              <span>{name.toLowerCase()}</span>
              <div className="rail">
                <div
                  className="packet"
                  style={{ left: start / 11 + "%", width: delay / 11 + "%" }}
                />
              </div>
              <span>{delay} ms</span>
            </div>
          ))}
        </div>
        <div className="results" aria-live="polite" aria-atomic="true">
          {[latest, checked].map((id, i) => {
            const stale = done && id === 0;
            return (
              <div className={done ? (stale ? "fail" : "pass") : ""} key={i}>
                <span>
                  {i ? "With ID check" : "Original code"}
                  {done &&
                    (stale ? (
                      <XCircle size={16} />
                    ) : (
                      <CheckCircle2 size={16} />
                    ))}
                </span>
                <strong key={id ?? "pending"}>
                  {requests[id]?.name || "Waiting…"}
                </strong>
              </div>
            );
          })}
        </div>
      </div>
      <div className="sim-log">
        <span>&gt;_</span>
        <code key={active}>
          {!done
            ? "Waiting for both responses…"
            : active === 2
              ? "if (id === latestId) update(results)"
              : mode
                ? "Both results match the latest query."
                : "Stale response #1 arrived last."}
        </code>
      </div>
    </div>
  );
}

export function Anatomy({ select, paused }) {
  const [code, displayCode] = React.useState(false);
  const { track, story, active, choose } = useSteps(
    steps.length,
    paused || code,
  );
  const step = steps[active];
  return (
    <section className="scene" id="inside" ref={track}>
      <div className="scene-body" ref={story}>
        <div className="scene-mark">
          <Eyebrow number="03">Skill in action</Eyebrow>
          <div ref={tabMotion} className="ck-tabs">
            <button aria-pressed={!code} onClick={() => displayCode(false)}>
              Live demo
            </button>
            <button
              aria-pressed={code}
              onClick={() => {
                displayCode(true);
                track.current.scrollIntoView({ behavior: "instant" });
              }}
            >
              Code changes
            </button>
          </div>
        </div>
        {code ? (
          <Playground select={select} />
        ) : (
          <div className="action-layout">
            <div className="action-story">
              <h2>
                Debug with AI<span>.</span>
              </h2>
              <div
                className="step-buttons"
                style={{ "--fill": (active + 1) / steps.length }}
                role="group"
                aria-label="Debugging steps"
              >
                {steps.map(({ title }, i) => (
                  <button
                    key={title}
                    aria-pressed={i === active}
                    onClick={() => choose(i)}
                  >
                    <span aria-hidden="true">0{i + 1}</span>
                    {title}
                  </button>
                ))}
              </div>
              <div className="step-copy" key={active}>
                <h3>{step.headline}</h3>
                <p>{step.body}</p>
              </div>
              <div className="scene-links">
                <RollingLink
                  href="#quick-start"
                  onClick={() => select("debugging")}
                >
                  Install Debugging
                  <ArrowRight size={15} />
                </RollingLink>
                <RollingLink
                  href={STUDIO + "#ref/debugging/" + step.guide + ".md"}
                >
                  Read the guide
                  <ArrowUpRight size={15} />
                </RollingLink>
              </div>
            </div>
            <Simulator active={active} paused={paused} />
          </div>
        )}
      </div>
    </section>
  );
}

export const phases = [
  {
    name: "Plan",
    icon: Compass,
    slug: "project-orchestrator",
    title: "Define the checkout flow.",
    prompt:
      "Map the steps from cart to confirmation. Ask about missing requirements and propose acceptance criteria before writing code.",
  },
  {
    name: "Design",
    icon: PenTool,
    slug: "ui-ux-design",
    title: "Design every payment state.",
    prompt:
      "Sketch a mobile checkout. Show an expired card, a slow connection and a successful payment. Keep recovery actions within reach.",
  },
  {
    name: "Build",
    icon: CodeXml,
    slug: "gsap-motion-animation",
    title: "Bring the flow to life.",
    prompt:
      "Animate the transition from payment to confirmation with GSAP. Keep keyboard focus visible and respect reduced motion.",
  },
  {
    name: "Verify",
    icon: ShieldCheck,
    slug: "software-testing",
    title: "Test for duplicate orders.",
    prompt:
      "Test successful payments and declined cards. Verify that a second click cannot submit the same order twice.",
  },
];
function CopyPrompt({ prompt }) {
  const [label, set] = useState("Copy prompt");
  useEffect(() => {
    if (label === "Copy prompt") return;
    const timer = setTimeout(() => set("Copy prompt"), 2400);
    return () => clearTimeout(timer);
  }, [label]);
  return (
    <button
      className="prompt-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(prompt);
          set("Copied");
        } catch {
          set("Select text to copy");
        }
      }}
    >
      {label === "Copied" ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">{label}</span>
    </button>
  );
}
export function Checkout({ active, choose, paused }) {
  const phase = phases[active];
  return (
    <>
      {" "}
      <div
        className="phases"
        style={{ "--fill": (active + 1) / phases.length }}
        role="group"
        aria-label="Workflow steps"
      >
        {phases.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            aria-pressed={i === active}
            onClick={() => choose(i)}
          >
            <Icon size={17} />
            {name}
            <span aria-hidden="true">0{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="workspace">
        <WorkflowArt active={active} paused={paused} />
        <div className="brief" key={phase.slug}>
          <RollingLink href={STUDIO + "#skill/" + phase.slug}>
            {phase.slug}
            <ArrowUpRight size={16} />
          </RollingLink>
          <h3>{phase.title}</h3>
          <p>{phase.prompt}</p>
          <CopyPrompt prompt={phase.prompt} />
        </div>
      </div>
    </>
  );
}
