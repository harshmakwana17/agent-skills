import React, { useEffect, useRef, useState } from "react";
import { Search, X, ArrowUpRight, ArrowUp, Shuffle } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { skills } from "./catalog.json";

import { gsap } from "gsap";
import RollingLink, { RollLine } from "./RollingLink";
import Spark from "./Spark";

const items = [
  ["Overview", "#overview"],
  ["Library", "#domains"],
  ["Skill kits", "#kits"],
  ["Install", "#quick-start"],
  ["Resources", "#guides"],
  ["Docs", STUDIO + "#doc/usage"],
];

function Finder() {
  const dialog = useRef(null);
  const [query, search] = useState("");
  const filtered = skills.filter((s) =>
    (s.title + " " + s.slug).toLowerCase().includes(query.toLowerCase().trim()),
  );
  function show() {
    search("");
    dialog.current.showModal();
    dialog.current.querySelector("input").focus();
    dialog.current.querySelector(".hits").scrollTop = 0;
  }
  useEffect(() => {
    function shortcut(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]")) show();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <>
      <button aria-label="Find a skill" className="finder" onClick={show}>
        <Search size={17} />
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            dialog.current.close();
          }
        }}
        ref={dialog}
        aria-label="Find a skill"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="lookup">
          <label>
            <Search size={18} />
            <input
              type="search"
              placeholder="Find a skill…"
              aria-label="Find by name"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter")
                  dialog.current.querySelector(".hits a")?.click();
              }}
            />
          </label>
          <button
            aria-label="Close search"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        <div className="hits">
          {filtered.map((s) => (
            <RollingLink key={s.slug} href={STUDIO + "#skill/" + s.slug}>
              <RollLine>{s.title}</RollLine>
              <ArrowUpRight size={15} />
            </RollingLink>
          ))}
          {!filtered.length && <p>No skills found. Try another name.</p>}
        </div>
      </dialog>
    </>
  );
}

const mobileItems = [
  ["Overview", "#overview"],
  ["Skill in action", "#inside"],
  ["Skill library", "#domains"],
  ["Skill map", "#skill-graph"],
  ["Workflow", "#workflow"],
  ["Skill kits", "#kits"],
  ["Installation", "#quick-start"],
  ["Field guides", "#guides"],
  ["Templates", "#templates"],
  ["FAQ", "#faq"],
];
function MobileMenu({ Brand, repo, paused }) {
  const dialog = useRef(null);
  const slide = useRef(null);
  const destination = useRef(null);
  const [open, setOpen] = useState(false);
  function show() {
    const el = dialog.current;
    el.showModal();
    el.scrollTop = 0;
    setOpen(true);
    if (paused) return;
    slide.current = gsap.fromTo(
      el,
      { yPercent: -100 },
      {
        yPercent: 0,
        duration: 0.64,
        ease: "power2.inOut",
        onReverseComplete: () => el.close(),
      },
    );
  }
  function hide(href = null) {
    const tween = slide.current;
    if (tween?.reversed()) return;
    destination.current = href;
    // Keep focus and scroll locked until the panel has left the viewport.
    if (tween?.progress()) tween.timeScale(1.25).reverse();
    else dialog.current.close();
  }
  function afterClose() {
    slide.current?.revert();
    slide.current = null;
    setOpen(false);
    const href = destination.current;
    destination.current = null;
    if (href) window.location.assign(href);
  }
  useEffect(() => {
    const desktop = matchMedia("(min-width:901px)");
    function dismiss() {
      if (desktop.matches) dialog.current.close();
    }
    desktop.addEventListener("change", dismiss);
    return () => {
      desktop.removeEventListener("change", dismiss);
      slide.current?.kill();
    };
  }, []);
  return (
    <>
      <button
        className="menu"
        aria-controls="mobile-navigation"
        aria-haspopup="dialog"
        aria-label="Navigation"
        aria-expanded={open}
        onClick={show}
      >
        <span />
        <span />
      </button>
      <dialog
        id="mobile-navigation"
        ref={dialog}
        aria-label="Navigation"
        onClose={afterClose}
        onCancel={(e) => {
          e.preventDefault();
          hide();
        }}
        onClick={(e) => {
          const link = e.target.closest("a");
          if (
            !link ||
            e.defaultPrevented ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey
          )
            return;
          e.preventDefault();
          hide(link.href);
        }}
      >
        <div className="mobile-head">
          <Brand />
          <button aria-label="Close navigation" onClick={() => hide()}>
            <X size={21} />
          </button>
        </div>
        <div className="mobile-list" role="navigation" aria-label="Explore">
          {mobileItems.map(([title, href], i) => (
            <RollingLink href={href} key={href}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <RollLine>{title}</RollLine>
              <ArrowUpRight size={18} />
            </RollingLink>
          ))}
        </div>
        <div className="mobile-bottom">
          <RollingLink className="launch" href={STUDIO}>
            Open Studio
            <ArrowUpRight size={18} />
          </RollingLink>
          <RollingLink href={STUDIO + "#doc/usage"}>Docs</RollingLink>
          <a href={repo} aria-label="GitHub">
            <SiGithub size={21} />
          </a>
        </div>
      </dialog>
    </>
  );
}

export function Header({ Brand, repo, paused }) {
  const header = useRef(null),
    nav = useRef(null);
  useEffect(() => {
    const root = header.current;
    const links = Array.from(nav.current.querySelectorAll('a[href^="#"]'));
    const sections = links.map((link) =>
      document.querySelector(
        link.hash === "#overview" ? ".overview" : link.hash,
      ),
    );
    function refresh() {
      const marker = innerHeight * 0.35;
      const selected = sections.findIndex((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= marker && bottom > marker;
      });
      root.classList.toggle("compact", scrollY > 55);
      links.forEach((link, i) => {
        if (i === selected && !link.hasAttribute("aria-current"))
          link.setAttribute("aria-current", "location");
        else if (i !== selected && link.hasAttribute("aria-current"))
          link.removeAttribute("aria-current");
      });
    }
    refresh();
    const observer = new ResizeObserver(refresh);
    observer.observe(nav.current);
    window.addEventListener("scroll", refresh, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", refresh);
    };
  }, []);
  return (
    <header ref={header}>
      <Brand />
      <nav ref={nav} id="primary" aria-label="Main">
        {items.map(([label, href]) => (
          <RollingLink key={label} href={href}>
            {label}
            {label === "Docs" && <ArrowUpRight size={14} />}
          </RollingLink>
        ))}
      </nav>
      <div className="links">
        <Finder />
        <a href={repo} aria-label="GitHub">
          <SiGithub size={21} />
        </a>
        <RollingLink className="studio" href={STUDIO}>
          Open Studio
          <ArrowUpRight size={16} />
        </RollingLink>
        <MobileMenu Brand={Brand} repo={repo} paused={paused} />
      </div>
    </header>
  );
}
export function Footer({ Brand, repo, paused }) {
  const [index, pick] = useState(
    skills.findIndex((s) => s.slug === "gsap-motion-animation"),
  );
  const skill = skills[index];
  return (
    <footer>
      <div className="foot-top">
        <div className="feature">
          <small>Skill spotlight</small>
          <div aria-live="polite">
            <RollingLink
              key={skill.slug}
              href={STUDIO + "#skill/" + skill.slug}
            >
              {skill.title}
              <ArrowUpRight size={23} />
            </RollingLink>
          </div>
          <button
            onClick={() =>
              pick(
                (i) =>
                  (i + 1 + Math.floor(Math.random() * (skills.length - 1))) %
                  skills.length,
              )
            }
          >
            <Shuffle size={16} />
            Shuffle skills
            <Spark index={index} paused={paused} />
          </button>
        </div>
        <div className="directory">
          <small>Explore</small>
          <RollingLink href="#domains">All skills</RollingLink>
          <RollingLink href="#skill-graph">Skill map</RollingLink>
          <RollingLink href="#kits">Build a kit</RollingLink>
          <RollingLink href="#guides">Field guides</RollingLink>
          <RollingLink href="#templates">Templates</RollingLink>
        </div>
        <div className="directory">
          <small>Resources</small>
          <RollingLink href="#quick-start">Installation</RollingLink>
          <RollingLink href={STUDIO}>
            Studio <ArrowUpRight size={14} />
          </RollingLink>
          <RollingLink href="#faq">FAQ</RollingLink>
          <RollingLink href={repo}>
            GitHub <SiGithub size={15} />
          </RollingLink>
        </div>
      </div>
      <a
        className="signature"
        href="#home"
        aria-label="Agent Skills, back to top"
      >
        Agent Skills
      </a>
      <div className="foot-base">
        <Brand />
        <RollingLink
          href="https://www.linkedin.com/in/harshmakwana17/"
          target="_blank"
          rel="noopener noreferrer"
        >
          By Harsh Makwana <ArrowUpRight size={15} />
        </RollingLink>
        <RollingLink href="#home">
          Back to top <ArrowUp size={16} />
        </RollingLink>
      </div>
    </footer>
  );
}
