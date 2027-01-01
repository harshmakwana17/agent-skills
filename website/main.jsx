import { tabMotion } from "./tabs";
import SkillMap from "./SkillMap";
import Picker from "./Picker";
import Eyebrow from "./Eyebrow";
import { Anatomy } from "./Scenes";
import RollingLink from "./RollingLink";
import { Kit, defaultKit, SectionMenu } from "./Discover";
import Atmosphere from "./Atmosphere";
import { Templates, End, Finale } from "./sections";
import { revealTitle, reveals, smoothScroll } from "./motion";
import React, { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Pause,
  Play,
  Terminal,
  Copy,
  Check,
  Search,
  Layers,
  CodeXml,
  PenTool,
  ShieldCheck,
  Orbit,
} from "lucide-react";
import { Header, Footer } from "./Navigation";
import { skills, domains } from "./catalog.json";
import "./style.css";
import "./bento.css";
import "./interactions.css";
import { Overview, agents } from "./Bento";

import { Blueprint, PromptLibrary } from "./Workshop";
import { GitStats, Compatibility } from "./Community";
import { matches } from "./planner";
import "./workshop.css";

import { Inside, Production } from "./Stories";
import { PointerField } from "./Effects";
import { readPlan } from "./BlueprintTools";
import "./lab.css";
import "./polish.css";

const icons = [Orbit, CodeXml, PenTool, ShieldCheck, Layers];
// Paint the star field once per size. CSS animates its drift and
// brightness without redrawing thousands of paths on the scroll thread.
function Sky({ paused }) {
  const sky = useRef(null);
  useEffect(() => {
    const root = sky.current;
    const stars = Array.from({ length: 1000 }, () => [
      Math.random(),
      Math.random(),
      Math.random() ** 4,
      Math.random() * 10,
    ]);
    function paint() {
      const width = root.clientWidth;
      const height = root.clientHeight;
      const density = Math.min(devicePixelRatio, 1.5, 2048 / width);
      const canvas = root.firstElementChild;
      const w = Math.round(width * density);
      const h = Math.round(height * density);
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.scale(density, density);
      for (let i = 0; i < Math.min(stars.length, width * 0.7); i++) {
        const [u, v, z, p] = stars[i];
        const x = u * width,
          y = v * height;
        ctx.globalAlpha = (0.34 + 0.61 * z) * Math.min(1, (1 - v) * 5);
        ctx.fillStyle = p > 7 ? "#ffad72" : "#fff";
        ctx.beginPath();
        ctx.arc(x, y, 0.32 + z * 0.85, 0, Math.PI * 2);
        ctx.fill();
        if (z > 0.96) {
          ctx.globalAlpha *= 0.24;
          ctx.fillRect(x - 4, y, 8, 0.6);
          ctx.fillRect(x, y - 4, 0.6, 8);
        }
      }
    }
    const resize = new ResizeObserver(paint);
    const visibility = new IntersectionObserver(([entry]) => {
      root.classList.toggle("visible", entry.isIntersecting);
      if (entry.isIntersecting) resize.observe(root);
      else resize.disconnect();
    });
    visibility.observe(root);
    return () => {
      visibility.disconnect();
      resize.disconnect();
    };
  }, []);
  return (
    <div className="sky" data-paused={paused} ref={sky} aria-hidden="true">
      <canvas />
    </div>
  );
}
function Brand() {
  return (
    <a className="brand" href="#home">
      <svg
        width="34"
        height="32"
        viewBox="0 0 34 32"
        fill="#ff652b"
        aria-hidden="true"
      >
        <path d="M0 27 13 4h7L7 27zm10 0L22 6l4 7-8 14zm12 0 6-10 6 10z" />
      </svg>
      CoreKit
    </a>
  );
}
function Hero({ paused, pause }) {
  const title = useRef(null);
  const played = useRef(false);
  React.useLayoutEffect(() => {
    if (paused || played.current) return;
    const stop = revealTitle(title.current);
    return () => {
      played.current = true;
      stop();
    };
  }, [paused]);
  return (
    <section id="home" className={paused ? "paused" : ""}>
      <div className="world">
        <Atmosphere paused={paused} />
      </div>
      <Sky paused={paused} />
      <div className="flare" />
      <PointerField paused={paused} />
      <div className="hero">
        <small>
          <i />
          Open source skill library
        </small>
        <h1 ref={title}>CoreKit</h1>
        <p>
          39 reusable skills for AI coding agents. From project planning
          <br className="wide" /> to production, across Claude Code, Codex,
          Cursor and Antigravity.
        </p>
        <div className="actions">
          <RollingLink className="primary" href="#domains">
            Explore skills <ArrowRight size={19} />
          </RollingLink>
          <RollingLink href="#quick-start">
            <Terminal size={18} />
            Quick install
          </RollingLink>
        </div>
      </div>
      <div className="controls">
        <RollingLink href="#overview">
          <ArrowDown size={16} />
          Scroll to explore
        </RollingLink>
        <button
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
    </section>
  );
}
function Catalog({ select }) {
  const [query, search] = useState(""),
    [category, filter] = useState(""),
    [all, expand] = useState(false);
  const results = matches(query).filter(
    (s) => !category || category === s.domain,
  );
  return (
    <section id="domains" className="panel">
      <Eyebrow number="05">Library</Eyebrow>
      <div className="row">
        <h2>Explore skills</h2>
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search skills"
            aria-label="Search skills"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="filters">
        {[{ id: "", short: "All skills" }, ...domains].map((d) => (
          <button
            key={d.id}
            aria-pressed={category === d.id}
            onClick={() => {
              filter(d.id);
              expand(false);
            }}
          >
            {d.short}
          </button>
        ))}
      </div>
      <div className="grid" data-featured={!category && !query && !all}>
        {results
          .slice(0, all || category || query ? results.length : 6)
          .map((s) => {
            const Icon = icons[domains.findIndex((d) => d.id === s.domain)];
            return (
              <article key={s.slug}>
                <Icon />
                <span className="skill-id">{s.slug}/</span>
                <h3>{s.title}</h3>
                <p>{s.tagline}</p>
                <div className="row">
                  <RollingLink
                    href={
                      SKILL_PAGES
                        ? "./skills/" + s.slug + "/"
                        : STUDIO + "#skill/" + s.slug
                    }
                  >
                    View skill <ArrowUpRight size={15} />
                  </RollingLink>
                  <RollingLink
                    href="#quick-start"
                    onClick={() => select(s.slug)}
                  >
                    <Terminal size={15} />
                    Install
                  </RollingLink>
                </div>
              </article>
            );
          })}
      </div>
      {!results.length && (
        <p role="status">
          No matching skills. Try a different search or category.
        </p>
      )}
      {!category && !query && (
        <button
          className="more"
          onClick={() => {
            expand(!all);
            if (all) document.getElementById("domains").scrollIntoView();
          }}
        >
          {all ? "Show fewer skills" : "Show all " + skills.length + " skills"}{" "}
          <ArrowDown size={16} />
        </button>
      )}
    </section>
  );
}
function Install({ skill, select, tool, change, paused }) {
  const skillOptions = skills.map(({ slug, title }) => [slug, title]);
  if (skill.includes(" ")) {
    skillOptions.unshift([
      skill,
      `Custom kit (${skill.split(" ").length} skills)`,
    ]);
  }
  const [status, set] = useState("");
  const command =
    "npx https://api.github.com/repositories/1486967048/tarball/main add " +
    skill +
    " --tool " +
    tool;
  useEffect(() => {
    set("");
  }, [command]);
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => set(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      set("Copied");
    } catch {
      set("Select the command and copy manually");
    }
  }
  return (
    <section className="panel" id="quick-start">
      <Eyebrow number="09">Installation</Eyebrow>
      <h2>Install CoreKit</h2>
      <p>Customize a starter kit or pick a single skill in the terminal. Your command updates as you choose.</p>
      <Kit skill={skill} select={select} tool={tool}>
        <div className="shell" id="terminal">
          <div className="shell-head">
            <span />
            CoreKit CLI <span>Node.js 18+</span>
          </div>
          <div className="choices">
            <Picker
              label="Skill"
              value={skill}
              change={select}
              paused={paused}
              options={skillOptions}
            />
            <Picker
              label="Coding agent"
              value={tool}
              change={change}
              paused={paused}
              options={Object.entries(agents)}
            />
          </div>
          <div className="command">
            <Terminal />
            <code>{command}</code>
            <button onClick={copy} aria-label="Copy command">
              {status === "Copied" ? <Check /> : <Copy />}
            </button>
          </div>
          <div role="status">{status || "Run this command in your project folder."}</div>
        </div>
      </Kit>
      <Compatibility
        tool={tool}
        change={change}
        skill={skill}
        paused={paused}
      />
    </section>
  );
}
function Resources({ paused, select, repo }) {
  const [tab, show] = useState(0);
  return (
    <section id="resources" className="panel">
      <Eyebrow number="10">Resources</Eyebrow>
      <div className="merged-title">
        <h2>Prompts & templates</h2>
        <div ref={tabMotion} className="ck-tabs">
          {["Templates", "Prompts"].map((title, i) => (
            <button
              key={title}
              aria-pressed={tab === i}
              onClick={() => show(i)}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <div hidden={tab !== 0}>
        <Templates repo={repo} />
      </div>
      <div hidden={tab !== 1}>
        <PromptLibrary paused={paused} select={select} />
      </div>
    </section>
  );
}
function App() {
  const [repo, setRepo] = useState("https://github.com/harshmakwana17/corekit");
  const [preset, presetTo] = useState(readPlan);
  const [tool, change] = useState(preset?.tool || "codex");
  function load(kit) {
    presetTo(kit);
    if (kit.tool) change(kit.tool);
    history.replaceState(null, "", "#blueprint");
    document.getElementById("blueprint").scrollIntoView();
  }
  const [skill, select] = useState(defaultKit);
  const [paused, pause] = useState(
    matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    function sync(event) {
      const incoming = readPlan();
      if (event && !incoming) return;
      if (event && incoming) {
        presetTo(incoming);
        change(incoming.tool);
      }
      document
        .getElementById(location.hash.slice(1).split("?")[0])
        ?.scrollIntoView({ behavior: "instant" });
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  // The animation button only controls visual effects. Lenis honors
  // the system's reduced-motion preference independently.

  useEffect(smoothScroll, []);
  useEffect(() => {
    if (!paused) return reveals();
  }, [paused]);
  return (
    <>
      <Header select={select} Brand={Brand} repo={repo} paused={paused} />
      <Hero paused={paused} pause={pause} />
      <main id="overview">
        <GitStats onRepo={setRepo} repo={repo} paused={paused} />
        <Overview paused={paused} tool={tool} change={change} />
        <Anatomy select={select} paused={paused} />
        <Inside paused={paused} />
        <Catalog select={select} />
        <Blueprint
          select={select}
          tool={tool}
          paused={paused}
          preset={preset}
          load={load}
        />
        <SkillMap paused={paused} select={select} load={load} />
        <Production paused={paused} load={load} />
        <Install
          paused={paused}
          skill={skill}
          select={select}
          tool={tool}
          change={change}
        />
        <Resources repo={repo} select={select} paused={paused} />
        <End repo={repo} />
      </main>
      <Finale paused={paused}>
        <Sky paused={paused} />
      </Finale>
      <Footer Brand={Brand} repo={repo} paused={paused} />
      <SectionMenu />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
