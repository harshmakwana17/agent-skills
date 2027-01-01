(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  // Scroll Progress Hairline
  const progressEl = document.getElementById("scroll-progress");
  function updateProgress() {
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressEl.style.transform = `scaleX(${ratio})`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Lenis + GSAP ScrollTrigger Sync
  if (!prefersReducedMotion && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on("scroll", window.ScrollTrigger.update);
    }
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Split-Mask Text + Clip-Path Choreography (never hides content if GSAP isn't loaded)
  function splitHeadingIntoMaskWords(el) {
    if (!el || el.dataset.splitDone) return [];
    const text = el.textContent.trim();
    if (!text) return [];
    el.dataset.splitDone = "true";
    const words = text.split(/\s+/);
    el.textContent = "";
    const innerSpans = [];
    words.forEach((word, i) => {
      const wrap = document.createElement("span");
      wrap.className = "split-mask-wrap";
      const inner = document.createElement("span");
      inner.className = "split-mask-word";
      inner.textContent = word;
      wrap.appendChild(inner);
      el.appendChild(wrap);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
      innerSpans.push(inner);
    });
    return innerSpans;
  }

  if (!prefersReducedMotion && window.gsap) {
    const g = window.gsap;
    const heroWords = splitHeadingIntoMaskWords(document.querySelector(".hero h1"));

    if (heroWords.length) {
      g.from(heroWords, {
        yPercent: 115,
        opacity: 0,
        duration: 0.72,
        stagger: 0.045,
        ease: "power4.out",
        clearProps: "transform,opacity"
      });
    }

    g.from(".hero .tool-pills, .hero .hero-sub, .hero .cli-box, .hero .hero-ctas, .hero .kpi-strip", {
      clipPath: "inset(0 0 100% 0)",
      y: 16,
      opacity: 0,
      duration: 0.65,
      stagger: 0.07,
      ease: "power3.out",
      clearProps: "clipPath,transform,opacity"
    });

    if (window.ScrollTrigger) {
      g.utils.toArray(".section").forEach((sec) => {
        const heading = sec.querySelector(".section-head h2");
        const eyebrow = sec.querySelector(".section-head .eyebrow");
        const sub = sec.querySelector(".section-head p");
        const words = splitHeadingIntoMaskWords(heading);

        if (words.length) {
          g.from(words, {
            yPercent: 115,
            opacity: 0,
            duration: 0.65,
            stagger: 0.04,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sec,
              start: "top 84%",
              once: true
            }
          });
        }

        if (eyebrow || sub) {
          g.from([eyebrow, sub].filter(Boolean), {
            opacity: 0,
            y: 12,
            duration: 0.5,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sec,
              start: "top 84%",
              once: true
            }
          });
        }

        const targets = sec.querySelectorAll(".card, .compare-card, .wf-card, .gate-card, .faq-item, .eco-shell, .graph-shell, .tpl-card");
        if (!targets.length) return;
        g.from(targets, {
          clipPath: "inset(0 0 20% 0)",
          opacity: 0,
          y: 18,
          duration: 0.58,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: sec,
            start: "top 80%",
            once: true
          }
        });
      });
    }
  }

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -84 });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  });

  const CLI_COMMANDS = {
    all: "npx https://api.github.com/repositories/1486967048/tarball/main list",
    antigravity: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool antigravity",
    claude: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool claude",
    cursor: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool cursor",
    codex: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool codex"
  };

  const ECOSYSTEM_TOOLS = {
    antigravity: {
      title: "Google Antigravity",
      badge: "AUTO-DISCOVERED · WORKSPACE & GLOBAL",
      desc: "Antigravity reads SKILL.md frontmatter and triggers automatically from .agents/skills/ or global ~/.agents/skills/.",
      cmd: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool antigravity",
      tree: `.agents/skills/\n├── project-orchestrator/\n│   ├── SKILL.md          # Triggers & 8-point gates\n│   ├── evaluation.md     # Quality rubric\n│   └── references/       # Loaded on demand\n├── ui-ux-design/\n└── system-design/`
    },
    claude: {
      title: "Claude Code",
      badge: "NATIVE SKILL PACKAGES · .claude/skills/",
      desc: "Claude Code discovers modular skills directly inside .claude/skills/ with zero runtime wrappers or custom plugins.",
      cmd: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool claude",
      tree: `.claude/skills/\n├── project-orchestrator/\n│   ├── SKILL.md          # Portable instructions\n│   ├── templates.md      # 82-template hooks\n│   └── references/       # Domain guides\n├── backend-development/\n└── security-engineering/`
    },
    cursor: {
      title: "Cursor",
      badge: "PROJECT RULES & SKILLS · .cursor/skills/",
      desc: "Drop skills into .cursor/skills/ so Composer and Agent modes follow deterministic architecture and UI checklists.",
      cmd: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool cursor",
      tree: `.cursor/skills/\n├── frontend-development/\n│   ├── SKILL.md\n│   └── references/\n├── design-system/\n└── testing-qa/`
    },
    codex: {
      title: "OpenAI Codex",
      badge: "PORTABLE MARKDOWN · .agents/skills/",
      desc: "Codex CLI and cloud tasks read structured SKILL.md files and reference docs cleanly from .agents/skills/.",
      cmd: "npx https://api.github.com/repositories/1486967048/tarball/main add project-orchestrator --tool codex",
      tree: `.agents/skills/\n├── api-development/\n│   ├── SKILL.md\n│   └── references/\n├── database-engineering/\n└── devops-cicd/`
    },
    vscode: {
      title: "VS Code & Copilot",
      badge: "WORKSPACE CONTEXT · .github/skills/",
      desc: "Share versioned engineering skills across your entire repository under .github/skills/ for consistent team reviews.",
      cmd: "cp -r corekit/skills/code-review .github/skills/",
      tree: `.github/skills/\n├── code-review/\n│   ├── SKILL.md\n│   └── evaluation.md\n├── technical-seo/\n└── release-management/`
    }
  };

  const TEMPLATES_BY_LAYER = [
    { layer: "strategy", meta: "01 · Strategy & Product", title: "Product Requirements (PRD)", desc: "Problem statement, user flows, non-goals, and acceptance criteria.", slug: "product-management" },
    { layer: "strategy", meta: "01 · Strategy & Product", title: "SaaS Multi-Tenant Spec", desc: "Tenant isolation, billing tiers, RBAC, and onboarding checklist.", slug: "saas-development" },
    { layer: "strategy", meta: "01 · Strategy & Product", title: "Project Orchestration Plan", desc: "Phase gates, specialist handoffs, and quality verification.", slug: "project-orchestrator" },
    { layer: "arch", meta: "02 · Architecture & API", title: "System Architecture ADR", desc: "Service boundaries, data flow, failure modes, and scaling limits.", slug: "system-design" },
    { layer: "arch", meta: "02 · Architecture & API", title: "REST & GraphQL API Contract", desc: "Versioning, pagination, idempotency, and error envelope specs.", slug: "api-development" },
    { layer: "arch", meta: "02 · Architecture & API", title: "Database Schema & Migration", desc: "Indexing strategy, zero-downtime migrations, and rollback notes.", slug: "database-engineering" },
    { layer: "ui", meta: "03 · UI/UX & Frontend", title: "Design Token Architecture", desc: "Semantic color, typography, spacing, and surface contrast tokens.", slug: "design-system" },
    { layer: "ui", meta: "03 · UI/UX & Frontend", title: "Accessible UI Audit", desc: "Keyboard navigation, focus states, landmarks, and WCAG AA checks.", slug: "ui-ux-design" },
    { layer: "ui", meta: "03 · UI/UX & Frontend", title: "Motion & Scroll Choreography", desc: "Reduced-motion safe transitions, timing curves, and GPU props.", slug: "gsap-motion-animation" },
    { layer: "ops", meta: "04 · QA, Security & Ops", title: "Security & Auth Threat Model", desc: "OWASP checks, token lifecycles, session hardening, and RBAC.", slug: "security-engineering" },
    { layer: "ops", meta: "04 · QA, Security & Ops", title: "Test Strategy & E2E Matrix", desc: "Unit, integration, visual regression, and release sign-off gates.", slug: "testing-qa" },
    { layer: "ops", meta: "05 · Delivery & Release", title: "CI/CD & Production Runbook", desc: "Rollback steps, health probes, alerting, and post-deploy checks.", slug: "devops-cicd" }
  ];

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Copied to clipboard");
    } catch {
      showToast("Copy failed — select text manually");
    }
  }

  // Hero CLI Tabs
  const cliTextEl = document.getElementById("hero-cli-text");
  const cliTabs = document.querySelectorAll(".cli-tab");
  let currentCli = CLI_COMMANDS.all;

  cliTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      cliTabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      const key = tab.dataset.target || "all";
      currentCli = CLI_COMMANDS[key] || CLI_COMMANDS.all;
      if (cliTextEl) cliTextEl.textContent = currentCli;
    });
  });

  document.getElementById("btn-hero-copy")?.addEventListener("click", () => copyText(currentCli, "CLI command copied"));
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, "Command copied"));
  });

  // Interactive Cross-Tool Portability Inspector
  const ecoTabs = document.querySelectorAll(".eco-tab");
  const ecoTitle = document.getElementById("eco-title");
  const ecoBadge = document.getElementById("eco-badge");
  const ecoDesc = document.getElementById("eco-desc");
  const ecoTree = document.getElementById("eco-tree");
  const ecoCmd = document.getElementById("eco-cmd");
  const ecoCopyBtn = document.getElementById("eco-copy-btn");

  function renderEcosystem(key) {
    const info = ECOSYSTEM_TOOLS[key] || ECOSYSTEM_TOOLS.antigravity;
    if (ecoTitle) ecoTitle.textContent = info.title;
    if (ecoBadge) ecoBadge.textContent = info.badge;
    if (ecoDesc) ecoDesc.textContent = info.desc;
    if (ecoTree) ecoTree.textContent = info.tree;
    if (ecoCmd) ecoCmd.textContent = info.cmd;
    if (ecoCopyBtn) ecoCopyBtn.dataset.copy = info.cmd;
  }

  ecoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      ecoTabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderEcosystem(tab.dataset.tool || "antigravity");
    });
  });

  // Template Layer Filter
  const tplGrid = document.getElementById("tpl-grid");
  const layerTabs = document.querySelectorAll(".layer-tab");

  function renderTemplates(filter) {
    if (!tplGrid) return;
    const items = filter === "all"
      ? TEMPLATES_BY_LAYER
      : TEMPLATES_BY_LAYER.filter((t) => t.layer === filter);

    tplGrid.innerHTML = "";
    items.forEach((t) => {
      const card = document.createElement("article");
      card.className = "tpl-card";

      const top = document.createElement("div");
      const meta = document.createElement("div");
      meta.className = "tpl-meta";
      meta.textContent = t.meta;

      const title = document.createElement("h3");
      title.className = "tpl-title";
      title.textContent = t.title;

      const desc = document.createElement("p");
      desc.className = "tpl-desc";
      desc.textContent = t.desc;

      top.append(meta, title, desc);

      const link = document.createElement("a");
      link.className = "tpl-link";
      link.href = `./studio/#skill/${t.slug}`;
      link.textContent = "Inspect in Studio →";

      card.append(top, link);
      tplGrid.appendChild(card);
    });
  }

  layerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      layerTabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderTemplates(tab.dataset.layer || "all");
    });
  });
  renderTemplates("all");

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const item = btn.closest(".faq-item");
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.classList.toggle("open", !expanded);
      if (item) item.dataset.open = String(!expanded);
    });
  });

  // Search Modal (⌘K)
  const dlg = document.getElementById("search-dialog");
  const dlgInput = document.getElementById("dlg-input");
  const dlgResults = document.getElementById("dlg-results");
  let searchIndex = null;

  async function ensureIndex() {
    if (searchIndex && searchIndex.length) return searchIndex;
    try {
      const res = await fetch("./explorer-data.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const domainMap = {};
      (data.domains || []).forEach((d) => {
        domainMap[d.id] = d.name || d.short || d.id;
      });
      const items = (data.skills || []).map((s) => ({
        kind: "SKILL",
        title: s.title || s.slug,
        sub: `${domainMap[s.domain] || s.domain || "Skill"} · ${s.refCount || (s.refs || []).length} refs`,
        href: `./studio/#skill/${s.slug}`
      }));
      if (items.length) {
        searchIndex = items;
        return searchIndex;
      }
    } catch {
      /* fallback below */
    }
    const fallback = [];
    document.querySelectorAll(".domain-card").forEach((card) => {
      const domain = card.querySelector("h3")?.textContent?.trim() || "Skill";
      card.querySelectorAll(".skill-chip").forEach((chip) => {
        fallback.push({
          kind: "SKILL",
          title: chip.textContent.trim(),
          sub: domain,
          href: chip.getAttribute("href") || "./studio/"
        });
      });
    });
    searchIndex = fallback;
    return searchIndex;
  }

  function renderSearchResults(query) {
    if (!dlgResults || !searchIndex) return;
    const q = query.trim().toLowerCase();
    const matches = (q
      ? searchIndex.filter((x) => x.title.toLowerCase().includes(q) || x.sub.toLowerCase().includes(q))
      : searchIndex
    ).slice(0, 14);

    dlgResults.innerHTML = "";
    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "dlg-item";
      empty.textContent = "No matching skills found.";
      dlgResults.appendChild(empty);
      return;
    }

    matches.forEach((m) => {
      const a = document.createElement("a");
      a.className = "dlg-item";
      a.href = m.href;

      const left = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = m.title;
      const sub = document.createElement("div");
      sub.style.fontSize = "12px";
      sub.style.color = "var(--text-muted)";
      sub.textContent = m.sub;
      left.append(strong, sub);

      const badge = document.createElement("span");
      badge.className = "dlg-kind";
      badge.textContent = m.kind;

      a.append(left, badge);
      dlgResults.appendChild(a);
    });
  }

  async function openSearch() {
    if (!dlg) return;
    if (lenis) lenis.stop();
    if (typeof dlg.showModal === "function") dlg.showModal();
    await ensureIndex();
    renderSearchResults(dlgInput ? dlgInput.value : "");
    if (dlgInput) dlgInput.focus();
  }

  function closeSearch() {
    dlg?.close();
    if (lenis) lenis.start();
  }

  dlg?.addEventListener("close", () => { if (lenis) lenis.start(); });
  document.getElementById("btn-open-search")?.addEventListener("click", openSearch);
  document.getElementById("btn-close-search")?.addEventListener("click", closeSearch);
  dlgInput?.addEventListener("input", () => renderSearchResults(dlgInput.value));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dlg?.open) {
      e.preventDefault();
      closeSearch();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dlg?.open) closeSearch();
      else openSearch();
    }
  });

  // Interactive Animated Skill Graph Explorer
  const gCanvas = document.getElementById("graph-canvas");
  const gSvg = document.getElementById("graph-svg");
  const gCore = document.getElementById("g-core-hub");
  const gDomainsEl = document.getElementById("g-domains");
  const gLeavesEl = document.getElementById("g-leaves");

  const giDomainTag = document.getElementById("gi-domain-tag");
  const giTitle = document.getElementById("gi-title");
  const giDesc = document.getElementById("gi-desc");
  const giCoverage = document.getElementById("gi-coverage");
  const giBars = document.getElementById("gi-bars");
  const giRefs = document.getElementById("gi-refs");
  const giVersion = document.getElementById("gi-version");
  const giOpenLink = document.getElementById("gi-open-link");

  const GRAPH_FALLBACK = [
    {
      id: "ai", num: "01", short: "AI & Orchestration", count: 7,
      skills: [
        { slug: "project-orchestrator", title: "Project Orchestrator", version: "1.1.0", refCount: 8, description: "Coordinates multi-agent phases, specialist handoffs, and deterministic quality gates." },
        { slug: "vibe-coding", title: "Vibe Coding", version: "1.0.0", refCount: 6, description: "Rapid structured prototyping with clean architecture and documentation baselines." },
        { slug: "skill-creator", title: "Skill Creator", version: "1.0.0", refCount: 5, description: "Author, validate, and package portable SKILL.md modules with eval rubrics." },
        { slug: "prompt-engineering", title: "Prompt Engineering", version: "1.0.0", refCount: 7, description: "Structured system prompts, few-shot rubrics, and deterministic output schemas." },
        { slug: "context-engineering", title: "Context Engineering", version: "1.0.0", refCount: 6, description: "Token budgeting, progressive reference loading, and memory compaction." },
        { slug: "agent-engineering", title: "Agent Engineering", version: "1.0.0", refCount: 5, description: "Tool design, multi-agent delegation, and guardrail verification loops." },
        { slug: "ai-research", title: "AI Research", version: "1.0.0", refCount: 3, description: "Source verification, benchmark synthesis, and technical literature review." }
      ]
    },
    {
      id: "product", num: "02", short: "Product & Engineering", count: 10,
      skills: [
        { slug: "product-management", title: "Product Management", version: "1.0.0", refCount: 18, description: "PRDs, user journeys, prioritization matrices, and acceptance criteria." },
        { slug: "system-design", title: "System Design", version: "1.0.0", refCount: 22, description: "Service boundaries, caching, queues, and fault-tolerant scaling." },
        { slug: "saas-development", title: "SaaS Development", version: "1.0.0", refCount: 19, description: "Multi-tenant isolation, RBAC, billing webhooks, and onboarding." },
        { slug: "full-stack-development", title: "Full Stack Development", version: "1.0.0", refCount: 20, description: "End-to-end TypeScript, Next.js, API routes, and typed data layers." },
        { slug: "backend-development", title: "Backend Development", version: "1.0.0", refCount: 18, description: "Clean service architecture, background jobs, and structured logging." },
        { slug: "api-development", title: "API Development", version: "1.0.0", refCount: 16, description: "REST/GraphQL contracts, idempotency, rate limits, and error envelopes." }
      ]
    },
    {
      id: "design", num: "03", short: "Design & Frontend", count: 8,
      skills: [
        { slug: "ui-ux-design", title: "UI/UX Design", version: "1.0.0", refCount: 12, description: "Visual hierarchy, accessible contrast, flows, and interaction feedback." },
        { slug: "brand-identity", title: "Brand Identity", version: "1.0.0", refCount: 9, description: "Typography systems, color tokens, and consistent voice guidelines." },
        { slug: "design-system", title: "Design System", version: "1.0.0", refCount: 11, description: "Three-layer design tokens, component specs, and spacing scales." },
        { slug: "responsive-design", title: "Responsive Design", version: "1.0.0", refCount: 10, description: "Fluid grids, container queries, and mobile-first touch targets." },
        { slug: "webflow-development", title: "Webflow Development", version: "1.2.0", refCount: 14, description: "Client-First class naming, CMS architecture, and clean interactions." },
        { slug: "gsap-motion-animation", title: "GSAP & Motion", version: "1.0.0", refCount: 11, description: "Reduced-motion safe scroll choreography and GPU-composited easing." }
      ]
    },
    {
      id: "quality", num: "04", short: "Quality, Security & Ops", count: 7,
      skills: [
        { slug: "testing-qa", title: "Testing & QA", version: "1.0.0", refCount: 16, description: "Unit, integration, E2E Playwright suites, and release sign-off." },
        { slug: "security-engineering", title: "Security Engineering", version: "1.0.0", refCount: 18, description: "OWASP hardening, threat modeling, secrets hygiene, and auth audits." },
        { slug: "performance-optimization", title: "Performance Optimization", version: "1.0.0", refCount: 14, description: "Core Web Vitals, bundle trimming, caching, and query tuning." },
        { slug: "devops-cicd", title: "DevOps & CI/CD", version: "1.0.0", refCount: 15, description: "Automated pipelines, zero-downtime deploys, and rollback runbooks." },
        { slug: "cloud-infrastructure", title: "Cloud Infrastructure", version: "1.0.0", refCount: 13, description: "IaC modules, least-privilege IAM, and resilient networking." }
      ]
    },
    {
      id: "growth", num: "05", short: "Growth & Delivery", count: 7,
      skills: [
        { slug: "technical-seo", title: "Technical SEO", version: "1.0.0", refCount: 12, description: "JSON-LD schemas, canonicals, sitemaps, and AEO/GEO discoverability." },
        { slug: "technical-writing", title: "Technical Writing", version: "1.0.0", refCount: 10, description: "Developer docs, changelogs, API guides, and clear onboarding." },
        { slug: "analytics-telemetry", title: "Analytics & Telemetry", version: "1.0.0", refCount: 9, description: "Event taxonomies, funnels, and privacy-safe instrumentation." },
        { slug: "release-management", title: "Release Management", version: "1.0.0", refCount: 8, description: "Semver releases, migration notes, and launch checklists." },
        { slug: "code-review", title: "Code Review", version: "1.0.0", refCount: 11, description: "Risk-focused PR audits, maintainability checks, and test coverage." }
      ]
    }
  ];

  let graphDomains = GRAPH_FALLBACK;
  let activeDomainIdx = 0;
  let activeSkillIdx = 0;

  function drawGraphEdges() {
    if (!gCanvas || !gSvg || !gCore || !gDomainsEl || !gLeavesEl) return;
    const cRect = gCanvas.getBoundingClientRect();
    if (!cRect.width || !cRect.height) return;

    const svgNS = "http://www.w3.org/2000/svg";
    gSvg.innerHTML = "";
    gSvg.setAttribute("viewBox", `0 0 ${cRect.width} ${cRect.height}`);

    const coreOrb = gCore.querySelector(".core-orb-wrap") || gCore;
    const orbRect = coreOrb.getBoundingClientRect();
    const x0 = orbRect.right - cRect.left;
    const y0 = orbRect.top + orbRect.height / 2 - cRect.top;

    const domBtns = gDomainsEl.querySelectorAll(".g-domain-btn");
    const activeDomBtn = domBtns[activeDomainIdx];

    domBtns.forEach((btn, idx) => {
      const r = btn.getBoundingClientRect();
      const x1 = r.left - cRect.left;
      const y1 = r.top + r.height / 2 - cRect.top;
      const mx = (x0 + x1) / 2;
      const d = `M ${x0} ${y0} C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      path.setAttribute("class", idx === activeDomainIdx ? "graph-edge active" : "graph-edge");
      gSvg.appendChild(path);

      if (idx === activeDomainIdx) {
        const pulse = document.createElementNS(svgNS, "path");
        pulse.setAttribute("d", d);
        pulse.setAttribute("class", "graph-edge-pulse");
        gSvg.appendChild(pulse);
      }
    });

    if (activeDomBtn) {
      const dr = activeDomBtn.getBoundingClientRect();
      const sx = dr.right - cRect.left;
      const sy = dr.top + dr.height / 2 - cRect.top;

      const leafBtns = gLeavesEl.querySelectorAll(".g-leaf-btn");
      leafBtns.forEach((leaf, idx) => {
        const lr = leaf.getBoundingClientRect();
        const lx = lr.left - cRect.left;
        const ly = lr.top + lr.height / 2 - cRect.top;
        const mx = (sx + lx) / 2;
        const d = `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ly}, ${lx} ${ly}`;

        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", d);
        path.setAttribute("class", idx === activeSkillIdx ? "graph-edge active" : "graph-edge");
        gSvg.appendChild(path);

        if (idx === activeSkillIdx) {
          const pulse = document.createElementNS(svgNS, "path");
          pulse.setAttribute("d", d);
          pulse.setAttribute("class", "graph-edge-pulse");
          gSvg.appendChild(pulse);
        }
      });
    }
  }

  function updateInspector(domain, skill) {
    if (!domain || !skill) return;
    if (giDomainTag) giDomainTag.textContent = `DOMAIN ${domain.num} · ${domain.short.toUpperCase()}`;
    if (giTitle) giTitle.textContent = skill.title || skill.slug;
    if (giDesc) giDesc.textContent = skill.description || "Portable SKILL.md workflow with verified quality gates.";
    const refs = skill.refCount || (skill.refs ? skill.refs.length : 8);
    if (giRefs) giRefs.textContent = String(refs);
    if (giVersion) giVersion.textContent = skill.version ? `v${skill.version.replace(/^v/, "")}` : "v1.0.0";
    const pct = Math.min(99, Math.max(78, 72 + refs * 2));
    if (giCoverage) giCoverage.textContent = `${pct}%`;
    if (giOpenLink) giOpenLink.href = `./studio/#skill/${skill.slug}`;

    if (giBars) {
      giBars.innerHTML = "";
      const seed = (skill.slug || "skill").split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      for (let i = 0; i < 18; i++) {
        const bar = document.createElement("span");
        const h = 24 + ((seed * (i + 3) + i * 17) % 74);
        bar.className = h > 72 ? "gi-bar hot" : h > 48 ? "gi-bar mid" : "gi-bar";
        bar.style.height = `${h}%`;
        giBars.appendChild(bar);
      }
    }
  }

  function renderGraph() {
    if (!gDomainsEl || !gLeavesEl) return;
    const domain = graphDomains[activeDomainIdx] || graphDomains[0];
    const skills = (domain.skills || []).slice(0, 7);
    if (activeSkillIdx >= skills.length) activeSkillIdx = 0;

    gDomainsEl.innerHTML = "";
    graphDomains.forEach((d, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "g-domain-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === activeDomainIdx));

      const left = document.createElement("span");
      const num = document.createElement("span");
      num.className = "g-domain-num";
      num.textContent = String(d.count || (d.skills || []).length);
      const lbl = document.createElement("span");
      lbl.className = "g-domain-lbl";
      lbl.textContent = d.short;
      left.append(num, lbl);

      const code = document.createElement("span");
      code.className = "g-leaf-meta";
      code.textContent = d.num;

      btn.append(left, code);
      btn.addEventListener("click", () => {
        activeDomainIdx = idx;
        activeSkillIdx = 0;
        renderGraph();
      });
      gDomainsEl.appendChild(btn);
    });

    gLeavesEl.innerHTML = "";
    skills.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "g-leaf-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === activeSkillIdx));

      const name = document.createElement("span");
      name.textContent = s.title || s.slug;
      const meta = document.createElement("span");
      meta.className = "g-leaf-meta";
      meta.textContent = `${s.refCount || 6} refs`;

      btn.append(name, meta);
      btn.addEventListener("click", () => {
        activeSkillIdx = idx;
        renderGraph();
      });
      gLeavesEl.appendChild(btn);
    });

    updateInspector(domain, skills[activeSkillIdx]);
    requestAnimationFrame(drawGraphEdges);
  }

  async function initGraphFromData() {
    renderGraph();
    try {
      const res = await fetch("./explorer-data.json");
      if (!res.ok) return;
      const data = await res.json();
      if (!Array.isArray(data.domains) || !Array.isArray(data.skills)) return;
      const byDomain = {};
      data.skills.forEach((s) => {
        if (!byDomain[s.domain]) byDomain[s.domain] = [];
        byDomain[s.domain].push(s);
      });
      const mapped = data.domains.map((d) => ({
        id: d.id,
        num: d.num || "01",
        short: d.short || d.name,
        count: (byDomain[d.id] || []).length,
        skills: byDomain[d.id] || []
      })).filter((d) => d.skills.length);
      if (mapped.length) {
        graphDomains = mapped;
        renderGraph();
      }
    } catch {
      /* keep fallback graph */
    }
  }

  if (gCanvas && gDomainsEl && gLeavesEl) {
    initGraphFromData();
    window.addEventListener("resize", () => requestAnimationFrame(drawGraphEdges));
  }
})();
