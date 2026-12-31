(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  if (!prefersReducedMotion && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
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
    all: "npx @harshmakwana17/agent-skills",
    antigravity: "npx @harshmakwana17/agent-skills --ai antigravity",
    claude: "npx @harshmakwana17/agent-skills --ai claude",
    cursor: "npx @harshmakwana17/agent-skills --ai cursor",
    codex: "npx @harshmakwana17/agent-skills --ai codex"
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

  // FAQ Accordion (100% full width with active item highlight)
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
})();
