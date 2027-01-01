import Picker from "./Picker";
import Eyebrow from "./Eyebrow";
import { Anatomy, Workflow } from "./Scenes";
import RollingLink from "./RollingLink";
import { Kit, Guides, SectionMenu } from "./Discover";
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

const repo = "https://github.com/harshmakwana17/agent-skills";
const icons = [Orbit, CodeXml, PenTool, ShieldCheck, Layers];
function Sky({ paused }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    let frame,
      visible = true;
    const stars = Array.from({ length: 1000 }, () => [
      Math.random(),
      Math.random(),
      Math.random() ** 4,
      Math.random() * 10,
    ]);
    function resize() {
      canvas.width = canvas.clientWidth * 2;
      canvas.height = canvas.clientHeight * 2;
      draw();
    }
    function draw() {
      cancelAnimationFrame(frame);
      const t = performance.now() / 1000,
        w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      for (const [u, v, z, p] of stars.slice(
        0,
        Math.min(stars.length, w * 0.35),
      )) {
        const x = ((u + t * 0.0006 * (1 + z)) % 1) * w,
          y = v * h;
        ctx.globalAlpha =
          (0.24 + 0.5 * z + 0.17 * Math.sin(t + p)) * Math.min(1, (1 - v) * 5);
        ctx.fillStyle = p > 7 ? "#ffad72" : "#fff";
        ctx.beginPath();
        ctx.arc(x, y, 0.55 + z * 1.65, 0, Math.PI * 2);
        ctx.fill();
        if (z > 0.96) {
          ctx.globalAlpha *= 0.24;
          ctx.fillRect(x - 8, y, 16, 1);
          ctx.fillRect(x, y - 8, 1, 16);
        }
      }
      if (!paused && visible) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      draw();
    });
    observer.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [paused]);
  return <canvas ref={ref} aria-hidden="true" />;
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
      Agent Skills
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
      <div className="hero">
        <small>
          <i />
          Open source skill library
        </small>
        <h1 ref={title}>Agent Skills</h1>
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
  const results = skills.filter(
    (s) =>
      (!category || category === s.domain) &&
      [s.title, s.tagline, s.slug]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section id="domains" className="panel">
      <Eyebrow number="02">Library</Eyebrow>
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
                  <RollingLink href={STUDIO + "#skill/" + s.slug}>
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
      {!all && !category && !query && (
        <button className="more" onClick={() => expand(true)}>
          Show all {skills.length} skills <ArrowDown size={16} />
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
    "npx @harshmakwana17/agent-skills add " + skill + " --tool " + tool;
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
      <Eyebrow number="05">Installation</Eyebrow>
      <h2>Quick install</h2>
      <p>
        Choose a skill or use your toolkit, then select a coding agent. Run the
        command in your project folder with Node.js 18 or later.
      </p>
      <div className="shell">
        <div className="shell-head">
          <span />
          Terminal <span>Node.js 18+</span>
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
        <div role="status">{status}</div>
      </div>
    </section>
  );
}
function App() {
  const [tool, change] = useState("codex");
  const [skill, select] = useState(skills[0].slug);
  const [paused, pause] = useState(
    matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  useEffect(() => {
    if (paused) return;
    const stopScrolling = smoothScroll();
    const stopReveals = reveals();
    return () => {
      stopScrolling();
      stopReveals();
    };
  }, [paused]);
  return (
    <>
      <Header Brand={Brand} repo={repo} paused={paused} />
      <Hero paused={paused} pause={pause} />
      <main id="overview">
        <Overview paused={paused} tool={tool} change={change} />
        <Anatomy select={select} paused={paused} />
        <Catalog select={select} />
        <Workflow paused={paused} />
        <Kit select={select} />
        <Install
          paused={paused}
          skill={skill}
          select={select}
          tool={tool}
          change={change}
        />
        <Guides />
        <Templates repo={repo} />
        <End />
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
