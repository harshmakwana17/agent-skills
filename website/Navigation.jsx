import React, { useEffect, useRef, useState } from "react";
import { Search, X, ArrowUpRight, ArrowUp, Shuffle } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { matches } from "./planner";
import { skills } from "./catalog.json";

import { gsap } from "gsap";
import RollingLink, { RollLine } from "./RollingLink";
import Spark from "./Spark";

import { PointerField } from "./Effects";
import { sections } from "./Discover";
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
const items = [
  ["Library", "#domains"],
  ["Blueprint", "#blueprint"],
  ["Galaxy", "#skill-graph"],
  ["Install", "#quick-start"],
  ["Resources", "#resources"],
  ["Docs", STUDIO + "#doc/usage"],
];
function Finder({ select }) {
  const dialog = useRef(null);
  const [query, search] = useState("");
  const [cursor, move] = useState(0);
  const lower = query.trim().toLowerCase();
  const installing = /^install\s/.test(query.toLowerCase());
  const filtered = matches(installing ? query.slice(8) : query);
  const results = [
    ...mobileItems
      .filter(([name]) => name.toLowerCase().includes(lower))
      .map(([title, href]) => ({ title, href, action: "Go to" })),
    ...[
      { title: "My workspace", href: STUDIO + "#composer", action: "Studio" },
    ].filter((o) => o.title.toLowerCase().includes(lower)),
    ...filtered.flatMap((s) => [
      ...(installing
        ? []
        : [
            {
              title: s.title,
              href: STUDIO + "#skill/" + s.slug,
              action: "Studio",
            },
          ]),
      { title: s.title, href: "#quick-start", slug: s.slug, action: "Install" },
    ]),
  ];
  function show() {
    search("");
    move(0);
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
              placeholder="Find a section, skill or install…"
              aria-label="Find a skill or action"
              aria-describedby="current-result"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                move(0);
                dialog.current.querySelector(".hits").scrollTop = 0;
              }}
              onKeyDown={(e) => {
                const links = dialog.current.querySelectorAll(".hits a");
                if (!links.length) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  links[cursor]?.click();
                }
                if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  const next =
                    (cursor + (e.key === "ArrowDown" ? 1 : -1) + links.length) %
                    links.length;
                  move(next);
                  links[next].scrollIntoView({
                    block: "nearest",
                    behavior: "instant",
                  });
                }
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
        <span id="current-result" aria-live="polite" className="ck-sr">
          {results[cursor]?.action} {results[cursor]?.title}
        </span>
        <div className="hits">
          {results.map(({ title, href, slug, action }, i) => (
            <a
              key={title + action}
              href={href}
              data-current={cursor === i}
              onClick={() => {
                if (slug) select(slug);
                dialog.current.close();
              }}
            >
              {title}
              <span className="ck-code">
                {action}
                <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
          {!results.length && (
            <p>No results. Try “install debugging” or “blueprint”.</p>
          )}
        </div>
      </dialog>
    </>
  );
}

const mobileItems = sections.slice(1, -1).map(([id, name]) => [name, "#" + id]);
function MobileMenu({ repo, paused }) {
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
        duration: 0.44,
        ease: "power1.inOut",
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
              <span aria-hidden="true">{String(i + 2).padStart(2, "0")}</span>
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

export function Header({ repo, paused, select }) {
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
    function highlight(link) {
      const menu = nav.current;
      menu.style.setProperty("--bar-left", (link?.offsetLeft || 0) + "px");
      menu.style.setProperty("--bar-width", (link?.offsetWidth || 0) + "px");
    }
    const entries = links.map((link) => {
      const enter = () => highlight(link);
      link.addEventListener("pointerenter", enter);
      link.addEventListener("focus", enter);
      return () => {
        link.removeEventListener("pointerenter", enter);
        link.removeEventListener("focus", enter);
      };
    });
    function refresh() {
      const marker = innerHeight * 0.35;
      const selected = sections.findIndex((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= marker && bottom > marker;
      });
      root.classList.toggle("compact", scrollY > 12);
      highlight(
        nav.current.querySelector("a:hover, a:focus-visible") ||
          links[selected],
      );
      links.forEach((link, i) => {
        if (i === selected && !link.hasAttribute("aria-current"))
          link.setAttribute("aria-current", "location");
        else if (i !== selected && link.hasAttribute("aria-current"))
          link.removeAttribute("aria-current");
      });
    }
    refresh();
    const observer = new ResizeObserver(refresh);
    const menu = nav.current;
    menu.addEventListener("pointerleave", refresh);
    menu.addEventListener("focusout", refresh);
    observer.observe(menu);
    window.addEventListener("scroll", refresh, { passive: true });
    return () => {
      observer.disconnect();
      entries.forEach((clean) => clean());
      menu.removeEventListener("pointerleave", refresh);
      menu.removeEventListener("focusout", refresh);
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
        <Finder select={select} />
        <a href={repo} aria-label="GitHub">
          <SiGithub size={21} />
        </a>
        <RollingLink className="studio" href={STUDIO}>
          Open Studio
          <ArrowUpRight size={16} />
        </RollingLink>
        <MobileMenu repo={repo} paused={paused} />
      </div>
    </header>
  );
}
export function Footer({ repo, paused }) {
  const [index, pick] = useState(
    skills.findIndex((s) => s.slug === "gsap-motion-animation"),
  );
  const skill = skills[index];
  return (
    <footer id="footer">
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
          <RollingLink href="#skill-graph">Skill Galaxy</RollingLink>
          <RollingLink href="#blueprint">Blueprint</RollingLink>
          <RollingLink href="#production">Workflow</RollingLink>
          <RollingLink href="#resources">Resources</RollingLink>
        </div>
        <div className="directory">
          <small>Resources</small>
          <RollingLink href="#quick-start">Installation</RollingLink>
          <RollingLink href={STUDIO}>
            Studio <ArrowUpRight size={14} />
          </RollingLink>
          <RollingLink href="#faq">FAQ</RollingLink>
          <RollingLink href={repo + "/releases"}>
            Releases <ArrowUpRight size={14} />
          </RollingLink>
          <RollingLink href={repo + "/blob/main/CHANGELOG.md"}>
            Changelog <ArrowUpRight size={14} />
          </RollingLink>
          <RollingLink href={repo}>
            GitHub <SiGithub size={15} />
          </RollingLink>
        </div>
      </div>
      <a className="signature" href="#home" aria-label="CoreKit, back to top">
        CoreKit
        <PointerField paused={paused} letters />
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
