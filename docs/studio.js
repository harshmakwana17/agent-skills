/* ==========================================================================
   Agent Skills — Zero-Inspired Atmospheric WebGL & Editorial Runtime
   Single-Ticker Lenis + GSAP 3.13 + Three.js WebGL Multi-Act Storytelling
   MWG Compliant Dialogs, FAQ Disclosures & WCAG 2.2.2 Ambient Motion Toggle
   ========================================================================== */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const CAMPUS_DOMAINS = [
    {
      num: "DOMAIN 01",
      count: "7 SPECIALIST SKILLS",
      eyebrow: "ORCHESTRATION & GOVERNANCE",
      title: "AI & Project Orchestration",
      desc: "Structured discovery interviews, 76-entry documentation baselines, prompt defense, context hygiene, and multi-agent routing.",
      filter: "ai",
      skills: ["project-orchestrator", "vibe-coding", "prompt-engineering", "context-engineering", "agent-engineering"],
    },
    {
      num: "DOMAIN 02",
      count: "10 SPECIALIST SKILLS",
      eyebrow: "SYSTEMS & ARCHITECTURE",
      title: "Product & Full-Stack Engineering",
      desc: "PRDs, system design, multi-tenant SaaS architecture, API contracts, relational schemas, auth boundaries, and third-party adapters.",
      filter: "engineering",
      skills: ["product-management", "system-design", "saas-development", "full-stack-development", "database-engineering"],
    },
    {
      num: "DOMAIN 03",
      count: "8 SPECIALIST SKILLS",
      eyebrow: "BRAND, UI & THREE.JS MOTION",
      title: "Design, Motion & 3D Craft",
      desc: "Editorial visual systems, brand identity kits, responsive tokens, GSAP SplitText choreography, and optimized Three.js WebGL scenes.",
      filter: "design",
      skills: ["ui-ux-design", "brand-identity", "design-system", "gsap-motion-animation", "threejs-3d-development"],
    },
    {
      num: "DOMAIN 04",
      count: "9 SPECIALIST SKILLS",
      eyebrow: "SECURITY, TESTING & DEVOPS",
      title: "Quality, Security & Accessibility",
      desc: "Evidence-backed code reviews, test pyramids, OWASP security audits, WCAG 2.2 AA contrast verification, and safe Git releases.",
      filter: "quality",
      skills: ["code-review", "software-testing", "security-audit", "accessibility-audit", "performance-optimization"],
    },
    {
      num: "DOMAIN 05",
      count: "5 SPECIALIST SKILLS",
      eyebrow: "SEARCH, COPY & HANDOVER",
      title: "SEO, AEO & Delivery",
      desc: "Technical SEO/AEO/GEO metadata, structured schema graphs, high-clarity technical copywriting, runbooks, and client handoff.",
      filter: "seo",
      skills: ["technical-seo", "content-copywriting", "technical-documentation", "project-management", "client-communication"],
    },
  ];

  const state = {
    data: null,
    activeDomain: "all",
    searchQuery: "",
    composerSkills: new Set(["project-orchestrator", "vibe-coding", "ui-ux-design", "gsap-motion-animation", "technical-seo"]),
    composerAgent: "antigravity",
    lenis: null,
    ambientPaused: reducedMotion.matches,
    bonusXp: 0,
    visitedSlugs: new Set(),
    campusIdx: 0,
    campusZoom: 1,
    joyYaw: 0,
    joyPitch: 0,
    portalPulse: 0,
    selectedBlueprintLayer: 0,
  };

  /* ---------- Utilities ---------- */
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function copyText(text, btn, originalLabel) {
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = originalLabel; }, 1600);
      }
    } catch {
      if (btn) btn.textContent = "Select & Copy";
    }
  }

  function lerpColorRGB(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * k);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * k);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * k);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function renderMarkdown(md) {
    if (!md) return "<p>No content available.</p>";
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inCode = false;
    let codeBuf = [];
    let inList = false;
    let inTable = false;

    const closeList = () => { if (inList) { out.push("</ul>"); inList = false; } };
    const closeTable = () => { if (inTable) { out.push("</tbody></table>"); inTable = false; } };

    const inlineFormat = (text) => {
      let s = escHtml(text);
      s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--emerald);text-decoration:underline;">$1</a>');
      return s;
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        closeList(); closeTable();
        if (inCode) {
          out.push(`<pre><code>${escHtml(codeBuf.join("\n"))}</code></pre>`);
          inCode = false; codeBuf = [];
        } else {
          inCode = true;
        }
        continue;
      }
      if (inCode) { codeBuf.push(line); continue; }

      const trimmed = line.trim();
      if (!trimmed) { closeList(); closeTable(); continue; }

      if (/^#{1,4}\s+/.test(trimmed)) {
        closeList(); closeTable();
        const level = trimmed.match(/^(#+)/)[1].length;
        const txt = trimmed.replace(/^#+\s+/, "");
        out.push(`<h${Math.min(level + 1, 4)}>${inlineFormat(txt)}</h${Math.min(level + 1, 4)}>`);
        continue;
      }
      if (/^\|.+\|$/.test(trimmed)) {
        closeList();
        const cells = trimmed.slice(1, -1).split("|").map((c) => c.trim());
        if (cells.every((c) => /^[-:]+$/.test(c))) continue;
        if (!inTable) {
          inTable = true;
          out.push("<table><thead><tr>" + cells.map((c) => `<th>${inlineFormat(c)}</th>`).join("") + "</tr></thead><tbody>");
        } else {
          out.push("<tr>" + cells.map((c) => `<td>${inlineFormat(c)}</td>`).join("") + "</tr>");
        }
        continue;
      } else { closeTable(); }

      if (/^[-*+]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
        closeTable();
        if (!inList) { out.push("<ul>"); inList = true; }
        const txt = trimmed.replace(/^([-*+]|\d+\.)\s+/, "");
        out.push(`<li>${inlineFormat(txt)}</li>`);
        continue;
      } else { closeList(); }

      out.push(`<p>${inlineFormat(trimmed)}</p>`);
    }
    closeList(); closeTable();
    return out.join("\n");
  }

  /* ---------- Catalog, Composer & Modals ---------- */
  function renderCatalog() {
    const grid = $("#skills-grid");
    const countEl = $("#catalog-count");
    if (!grid || !state.data) return;

    const q = state.searchQuery.trim().toLowerCase();
    const list = state.data.skills.filter((s) => {
      const domainOk = state.activeDomain === "all" || s.domain === state.activeDomain;
      if (!domainOk) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.tag || "").toLowerCase().includes(q)
      );
    });

    if (countEl) countEl.textContent = `SHOWING ${list.length} OF ${state.data.skills.length} SKILLS`;

    if (!list.length) {
      grid.innerHTML = `<div class="tpl-card" style="grid-column:1/-1;text-align:center;"><h3>No matching skills</h3><p style="font-size:0.9rem;color:var(--ink-muted);">Try clearing your search or switching domain filters.</p></div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (s) => `
      <button type="button" class="skill-card" data-slug="${escHtml(s.slug)}">
        <div>
          <div class="skill-card-head">
            <span class="skill-domain-tag">${escHtml(s.tag || s.domain.toUpperCase())}</span>
            <span class="skill-ver">v${escHtml(s.version || "1.0.0")}</span>
          </div>
          <h3>${escHtml(s.title)}</h3>
          <p>${escHtml(s.description)}</p>
        </div>
        <div class="skill-card-foot">
          <span>${s.refCount || 0} guides</span>
          <span class="skill-open-cue">Inspect SKILL.md →</span>
        </div>
      </button>`
      )
      .join("");

    $$(".skill-card", grid).forEach((btn) => {
      btn.addEventListener("click", () => openSkillModal(btn.dataset.slug));
    });
    if (state.recomputeWebglStops) state.recomputeWebglStops();
  }

  function openSkillModal(slug) {
    const dialog = $("#skill-dialog");
    if (!dialog || !state.data) return;
    const skill = state.data.skills.find((s) => s.slug === slug);
    if (!skill) return;

    if (!state.visitedSlugs.has(slug)) {
      state.visitedSlugs.add(slug);
      state.bonusXp = Math.min(200, state.visitedSlugs.size * 15);
    }

    $("#dialog-skill-title").textContent = `${skill.title} (v${skill.version})`;
    $("#dialog-skill-meta").textContent = `${skill.tag} · ${skill.refCount} references · ${skill.path}`;

    const installCmd = `npx @harshmakwana17/agent-skills install ${skill.slug}`;
    const copyBtn = $("#dialog-copy-cmd");
    copyBtn.textContent = "Copy npx install";
    copyBtn.onclick = () => copyText(installCmd, copyBtn, "Copy npx install");

    const stackBtn = $("#dialog-toggle-stack");
    const syncStackBtn = () => {
      const inStack = state.composerSkills.has(skill.slug);
      stackBtn.textContent = inStack ? "In Stack Composer" : "+ Add to Stack";
    };
    syncStackBtn();
    stackBtn.onclick = () => {
      if (state.composerSkills.has(skill.slug)) state.composerSkills.delete(skill.slug);
      else state.composerSkills.add(skill.slug);
      syncStackBtn();
      renderComposer();
    };

    const refBar = $("#dialog-ref-pills");
    const bodyEl = $("#dialog-md-body");
    const refs = skill.refs || [];

    const showDoc = (label, md) => {
      $$(".filter-btn", refBar).forEach((b) => b.classList.toggle("active", b.dataset.doc === label));
      bodyEl.innerHTML = renderMarkdown(md);
    };

    refBar.innerHTML =
      `<button type="button" class="filter-btn active" data-doc="SKILL.md">SKILL.md</button>` +
      refs
        .slice(0, 12)
        .map((r) => `<button type="button" class="filter-btn" data-doc="${escHtml(r.file)}">${escHtml(r.file)}</button>`)
        .join("");

    $$(".filter-btn", refBar).forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.doc === "SKILL.md") {
          showDoc("SKILL.md", skill.markdown);
        } else {
          const refObj = refs.find((r) => r.file === btn.dataset.doc);
          const refContent = refObj && refObj.markdown
            ? refObj.markdown
            : `# ${refObj ? refObj.title : btn.dataset.doc}\n\nPath: \`${refObj ? refObj.path : ""}\`\n\nView full reference file on GitHub: [Open ${btn.dataset.doc}](https://github.com/harshmakwana17/agent-skills/blob/main/${refObj ? refObj.path : ""})`;
          showDoc(btn.dataset.doc, refContent);
        }
      });
    });

    showDoc("SKILL.md", skill.markdown);
    if (state.lenis) state.lenis.stop();
    dialog.showModal();
  }

  function renderComposer() {
    const chipsEl = $("#composer-chips");
    const outEl = $("#composer-cmd");
    if (!chipsEl || !outEl || !state.data) return;

    chipsEl.innerHTML = state.data.skills
      .map((s) => {
        const sel = state.composerSkills.has(s.slug) ? "selected" : "";
        return `<button type="button" class="chip-toggle ${sel}" data-slug="${escHtml(s.slug)}">${escHtml(s.slug)}</button>`;
      })
      .join("");

    $$(".chip-toggle", chipsEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const slug = btn.dataset.slug;
        if (state.composerSkills.has(slug)) state.composerSkills.delete(slug);
        else state.composerSkills.add(slug);
        renderComposer();
      });
    });

    const selected = Array.from(state.composerSkills);
    const targetFlag = state.composerAgent === "antigravity" ? "" : ` --target ${state.composerAgent}`;
    outEl.textContent = selected.length
      ? `npx @harshmakwana17/agent-skills install ${selected.join(" ")}${targetFlag}`
      : `npx @harshmakwana17/agent-skills install-all${targetFlag}`;
  }

  function initComposerControls() {
    const presets = {
      saas: ["project-orchestrator", "vibe-coding", "product-management", "system-design", "saas-development", "authentication-authorization", "security-audit"],
      cinematic: ["ui-ux-design", "brand-identity", "design-system", "gsap-motion-animation", "threejs-3d-development", "responsive-design", "performance-optimization"],
      seo: ["technical-seo", "content-copywriting", "client-first-development", "accessibility-audit", "performance-optimization"],
      qa: ["code-review", "debugging", "software-testing", "security-audit", "accessibility-audit", "git-github"],
    };

    $$("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = presets[btn.dataset.preset];
        if (p) { state.composerSkills = new Set(p); renderComposer(); }
      });
    });

    $$("[data-agent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-agent]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.composerAgent = btn.dataset.agent;
        renderComposer();
      });
    });

    const copyBtn = $("#composer-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText($("#composer-cmd").textContent, copyBtn, "Copy Install Command");
      });
    }
  }

  /* ---------- Interactive Blueprint Inspector ---------- */
  function initBlueprintInspector() {
    const cards = $$("#templates .tpl-card[data-bp-layer]");
    const layerEl = $("#bp-ins-layer");
    const pathEl = $("#bp-ins-path");
    const gateEl = $("#bp-ins-gate");
    if (!cards.length || !layerEl || !pathEl || !gateEl) return;

    const selectCard = (card, index) => {
      cards.forEach((c) => {
        const active = c === card;
        c.classList.toggle("is-selected", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      layerEl.textContent = card.dataset.bpLayer || "";
      pathEl.textContent = card.dataset.bpPaths || "";
      gateEl.textContent = card.dataset.bpGate || "";
      state.selectedBlueprintLayer = index;

      if (typeof window.gsap !== "undefined" && !reducedMotion.matches) {
        window.gsap.fromTo([layerEl, pathEl, gateEl], { opacity: 0.45, y: 4 }, {
          opacity: 1, y: 0, duration: 0.28, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity",
        });
      }
    };

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => selectCard(card, idx));
    });
  }

  /* ---------- MWG-Compliant FAQ Disclosures ---------- */
  function initEditorialFAQ() {
    const triggers = $$(".faq-trigger");
    if (!triggers.length) return;

    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        if (!isOpen) {
          triggers.forEach((other) => {
            if (other !== btn && other.getAttribute("aria-expanded") === "true") {
              other.setAttribute("aria-expanded", "false");
              const oid = other.getAttribute("aria-controls");
              const op = oid ? document.getElementById(oid) : null;
              if (op) op.hidden = true;
            }
          });
          btn.setAttribute("aria-expanded", "true");
          panel.hidden = false;
          if (typeof window.gsap !== "undefined" && !reducedMotion.matches) {
            window.gsap.fromTo(panel, { opacity: 0, y: -6 }, {
              opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "transform,opacity",
            });
          }
        } else {
          btn.setAttribute("aria-expanded", "false");
          panel.hidden = true;
        }
      });
    });
  }

  /* ---------- Morphing Frosted Bottom Dock & Command Palette ---------- */
  function initDockAndPalette() {
    const menuBtn = $("#dock-menu-btn");
    const drawer = $("#dock-drawer");
    const cliBtn = $("#dock-cli-btn");
    const cliLabel = $("#dock-cli-label");

    if (menuBtn && drawer) {
      const toggleDrawer = (open) => {
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        drawer.hidden = !open;
        if (open && typeof window.gsap !== "undefined" && !reducedMotion.matches) {
          window.gsap.fromTo(drawer, { opacity: 0, y: 8 }, {
            opacity: 1, y: 0, duration: 0.25, ease: "power2.out", clearProps: "transform,opacity",
          });
        }
      };

      menuBtn.addEventListener("click", () => {
        const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
        toggleDrawer(!isOpen);
      });

      $$("a", drawer).forEach((link) => {
        link.addEventListener("click", () => toggleDrawer(false));
      });
    }

    if (cliBtn && cliLabel) {
      cliBtn.addEventListener("click", () => {
        copyText("npx @harshmakwana17/agent-skills install-all", cliLabel, "npx @harshmakwana17/agent-skills");
      });
    }

    // MWG Dialog Light Dismiss Fallback (for closedby="any")
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dlg of $$('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dlg.addEventListener("pointerdown", (e) => { pressedOutside = outside(e, dlg); });
        dlg.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e, dlg)) dlg.close(); });
      }
    }

    const dialog = $("#cmdk-dialog");
    const input = $("#cmdk-input");
    const listEl = $("#cmdk-results");
    const trigger = $("#cmdk-trigger");
    if (!dialog || !input || !listEl) return;

    const renderResults = (query) => {
      if (!state.data) return;
      const q = query.trim().toLowerCase();
      const matches = state.data.skills
        .filter((s) => !q || s.title.toLowerCase().includes(q) || s.slug.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
        .slice(0, 10);

      listEl.innerHTML = matches
        .map(
          (s) => `
        <button type="button" class="cmdk-item" data-slug="${escHtml(s.slug)}">
          <div>
            <strong>${escHtml(s.title)}</strong>
            <div style="font-size:0.76rem;color:var(--ink-soft);font-family:var(--font-mono);">${escHtml(s.slug)} · ${s.refCount} guides</div>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--emerald);">Open ↵</span>
        </button>`
        )
        .join("");

      $$(".cmdk-item", listEl).forEach((item) => {
        item.addEventListener("click", () => {
          dialog.close();
          openSkillModal(item.dataset.slug);
        });
      });
    };

    const openPalette = () => {
      if (state.lenis) state.lenis.stop();
      dialog.showModal();
      renderResults(input.value);
      input.focus();
    };

    if (trigger) trigger.addEventListener("click", openPalette);
    input.addEventListener("input", () => renderResults(input.value));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.open) dialog.close();
        else openPalette();
      }
    });
  }

  /* ---------- Interactive Act IV Campus Explorer (.map-panel, Joystick, D-Pad) ---------- */
  function initCampusExplorer() {
    const numEl = $("#panel-domain-num");
    const countEl = $("#panel-skill-count");
    const eyeEl = $("#panel-eyebrow");
    const titleEl = $("#panel-title");
    const descEl = $("#panel-desc");
    const chipsEl = $("#panel-skill-chips");
    const focusLabel = $("#campus-focus-label");
    const filterBtn = $("#panel-filter-catalog");
    const panelEl = $("#domain-map-panel");

    const setDomain = (idx) => {
      const nextIdx = (idx + CAMPUS_DOMAINS.length) % CAMPUS_DOMAINS.length;
      state.campusIdx = nextIdx;
      const d = CAMPUS_DOMAINS[nextIdx];

      if (numEl) numEl.textContent = d.num;
      if (countEl) countEl.textContent = d.count;
      if (eyeEl) eyeEl.textContent = d.eyebrow;
      if (titleEl) titleEl.textContent = d.title;
      if (descEl) descEl.textContent = d.desc;
      if (focusLabel) focusLabel.textContent = `${d.num} · ${d.title.toUpperCase()}`;

      if (chipsEl) {
        chipsEl.innerHTML = d.skills
          .map((slug) => `<button type="button" class="tool-chip" data-open-skill="${escHtml(slug)}">${escHtml(slug)}</button>`)
          .join("");
        $$("[data-open-skill]", chipsEl).forEach((chip) => {
          chip.addEventListener("click", () => openSkillModal(chip.dataset.openSkill));
        });
      }

      $$(".campus-tab").forEach((tab) => {
        const active = Number(tab.dataset.campusIdx) === nextIdx;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (panelEl && typeof window.gsap !== "undefined" && !reducedMotion.matches) {
        window.gsap.fromTo([titleEl, descEl, chipsEl], { opacity: 0.45, y: 6 }, {
          opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity",
        });
      }
    };

    $$(".campus-tab").forEach((tab) => {
      tab.addEventListener("click", () => setDomain(Number(tab.dataset.campusIdx)));
    });

    const prevBtn = $("#cam-prev-domain");
    const nextBtn = $("#cam-next-domain");
    const zoomInBtn = $("#cam-zoom-in");
    const zoomOutBtn = $("#cam-zoom-out");
    if (prevBtn) prevBtn.addEventListener("click", () => setDomain(state.campusIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => setDomain(state.campusIdx + 1));
    if (zoomInBtn) zoomInBtn.addEventListener("click", () => { state.campusZoom = Math.min(1.45, state.campusZoom + 0.12); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { state.campusZoom = Math.max(0.75, state.campusZoom - 0.12); });

    if (filterBtn) {
      filterBtn.addEventListener("click", () => {
        const dom = CAMPUS_DOMAINS[state.campusIdx];
        state.activeDomain = dom.filter;
        $$(".filter-pills .filter-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.domainFilter === state.activeDomain)
        );
        renderCatalog();
        const cat = $("#catalog");
        if (cat) {
          if (state.lenis) state.lenis.scrollTo(cat, { offset: -80 });
          else cat.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
        }
      });
    }

    // Orbital Joystick Drag Interaction
    const joy = $("#s5-joystick");
    const puck = $("#joystick-puck");
    if (joy && puck) {
      let dragging = false;
      const updateJoy = (clientX, clientY) => {
        const r = joy.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const maxR = 26;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR) {
          dx = (dx / dist) * maxR;
          dy = (dy / dist) * maxR;
        }
        puck.style.transform = `translate(${dx}px, ${dy}px)`;
        state.joyYaw = (dx / maxR) * 0.55;
        state.joyPitch = (dy / maxR) * 0.32;
      };
      const resetJoy = () => {
        dragging = false;
        puck.style.transform = "translate(0px, 0px)";
        state.joyYaw = 0;
        state.joyPitch = 0;
      };
      joy.addEventListener("pointerdown", (e) => {
        dragging = true;
        joy.setPointerCapture(e.pointerId);
        updateJoy(e.clientX, e.clientY);
      });
      joy.addEventListener("pointermove", (e) => { if (dragging) updateJoy(e.clientX, e.clientY); });
      joy.addEventListener("pointerup", resetJoy);
      joy.addEventListener("pointercancel", resetJoy);
    }

    setDomain(0);
  }

  /* ---------- Full-Screen Multi-Act Three.js WebGL & Atmospheric Engine ---------- */
  function initZeroWebGL() {
    const canvas = $("#zero-webgl");
    const THREE = window.THREE;
    if (!canvas || !THREE) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 100);
    camera.position.set(0, 0, 10);

    const ambient = new THREE.AmbientLight(0xdff7ef, 1.35);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(5, 7, 8);
    const rimLight = new THREE.DirectionalLight(0x49d198, 1.35);
    rimLight.position.set(-7, -3, 5);
    const emberLight = new THREE.PointLight(0xff7a18, 0, 18);
    emberLight.position.set(0, 1, 4);
    scene.add(ambient, keyLight, rimLight, emberLight);

    const stageRoot = new THREE.Group();
    const pointerGroup = new THREE.Group();
    scene.add(stageRoot);
    stageRoot.add(pointerGroup);

    const geometries = [];
    const materials = [];
    const textures = [];
    const trackGeo = (g) => { geometries.push(g); return g; };
    const trackMat = (m) => { materials.push(m); return m; };

    // Soft circular particle sprite (zero external PNG dependency)
    function makeGlowTexture() {
      const c = document.createElement("canvas");
      c.width = 64; c.height = 64;
      const ctx = c.getContext("2d");
      const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.35, "rgba(255,210,130,0.65)");
      g.addColorStop(1, "rgba(255,120,20,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(c);
      textures.push(tex);
      return tex;
    }
    const particleTex = makeGlowTexture();

    // 1. ACT I: Ribbed Emerald Sphere & Glass Orbital Rings
    const heroGroup = new THREE.Group();
    pointerGroup.add(heroGroup);

    const sphereCoreGeo = trackGeo(new THREE.IcosahedronGeometry(1.12, 3));
    const sphereCoreMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0x39a87a,
      roughness: 0.24,
      metalness: 0.16,
      transparent: true,
      opacity: 0.88,
      emissive: 0x164a35,
      emissiveIntensity: 0.32,
    }));
    const sphereCore = new THREE.Mesh(sphereCoreGeo, sphereCoreMat);
    const sphereWireMat = trackMat(new THREE.LineBasicMaterial({ color: 0xd4f6eb, transparent: true, opacity: 0.45 }));
    const sphereWire = new THREE.LineSegments(trackGeo(new THREE.EdgesGeometry(sphereCoreGeo)), sphereWireMat);
    heroGroup.add(sphereCore, sphereWire);

    const haloRings = [];
    const ringMatA = trackMat(new THREE.MeshStandardMaterial({
      color: 0xdff7ef, roughness: 0.18, metalness: 0.35, transparent: true, opacity: 0.75,
    }));
    const ringMatB = trackMat(new THREE.MeshStandardMaterial({
      color: 0x2c8a62, roughness: 0.28, metalness: 0.25, transparent: true, opacity: 0.65,
    }));
    [1.62, 2.04, 2.46].forEach((r, idx) => {
      const geo = trackGeo(new THREE.TorusGeometry(r, 0.022, 16, 84));
      const mesh = new THREE.Mesh(geo, idx % 2 === 0 ? ringMatA : ringMatB);
      mesh.rotation.set(0.6 + idx * 0.42, idx * 0.55, idx * 0.24);
      mesh.userData.baseRot = mesh.rotation.clone();
      heroGroup.add(mesh);
      haloRings.push(mesh);
    });

    // 2. ACT II: Crimson Refractive Glass Shards
    const shardGroup = new THREE.Group();
    shardGroup.visible = false;
    pointerGroup.add(shardGroup);

    const shardGeo = trackGeo(new THREE.ConeGeometry(0.48, 1.45, 4));
    const shardMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xb8241c,
      roughness: 0.14,
      metalness: 0.58,
      transparent: true,
      opacity: 0.74,
      emissive: 0x450606,
      emissiveIntensity: 0.5,
    }));
    const shardWireMat = trackMat(new THREE.LineBasicMaterial({ color: 0xffb8a6, transparent: true, opacity: 0.52 }));
    const shardWireGeo = trackGeo(new THREE.EdgesGeometry(shardGeo));

    const shards = [];
    for (let i = 0; i < 16; i++) {
      const holder = new THREE.Group();
      holder.add(new THREE.Mesh(shardGeo, shardMat));
      holder.add(new THREE.LineSegments(shardWireGeo, shardWireMat));
      const angle = (i / 16) * Math.PI * 2;
      const radius = 2.1 + (i % 3) * 0.85;
      holder.userData.basePos = new THREE.Vector3(
        Math.cos(angle) * radius,
        ((i % 5) - 2) * 0.75,
        Math.sin(angle) * (radius * 0.65)
      );
      holder.userData.rotSeed = new THREE.Vector3(i * 0.5, i * 0.8, i * 0.35);
      holder.scale.setScalar(0.55 + (i % 3) * 0.22);
      shardGroup.add(holder);
      shards.push(holder);
    }

    // 3. ACT III: Swirling Amber Embers & Forest Specification Ribbons
    const emberGroup = new THREE.Group();
    emberGroup.visible = false;
    pointerGroup.add(emberGroup);

    const EMBER_COUNT = 180;
    const emberPos = new Float32Array(EMBER_COUNT * 3);
    for (let i = 0; i < EMBER_COUNT; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 11;
      emberPos[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      emberPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const emberGeo = trackGeo(new THREE.BufferGeometry());
    emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPos, 3));
    const emberMat = trackMat(new THREE.PointsMaterial({
      size: 0.24,
      map: particleTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xffad42,
    }));
    const emberPoints = new THREE.Points(emberGeo, emberMat);
    emberGroup.add(emberPoints);

    const ribbonGeo = trackGeo(new THREE.TorusKnotGeometry(1.45, 0.045, 96, 12, 2, 3));
    const ribbonMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0x9de8ca,
      roughness: 0.28,
      metalness: 0.45,
      transparent: true,
      opacity: 0.45,
      emissive: 0x2a4f3c,
      emissiveIntensity: 0.4,
    }));
    const forestRibbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    emberGroup.add(forestRibbon);

    // 4. ACT IV: Isometric 3D Domain Campus Archipelago
    const campusGroup = new THREE.Group();
    campusGroup.visible = false;
    pointerGroup.add(campusGroup);

    const plinthGeo = trackGeo(new THREE.CylinderGeometry(3.1, 3.25, 0.14, 48));
    const plinthMat = trackMat(new THREE.MeshStandardMaterial({
      color: 0xd9efe5, roughness: 0.65, metalness: 0.08, transparent: true, opacity: 0.9,
    }));
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.9;
    campusGroup.add(plinthMesh);

    const centerPavilion = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.68, 2)),
      trackMat(new THREE.MeshStandardMaterial({
        color: 0x49d198, roughness: 0.22, metalness: 0.2, transparent: true, opacity: 0.88, emissive: 0x1a6e48, emissiveIntensity: 0.4,
      }))
    );
    centerPavilion.position.y = -0.35;
    campusGroup.add(centerPavilion);

    const pavilionHaloMat = trackMat(new THREE.MeshBasicMaterial({
      color: 0x1a6e48, transparent: true, opacity: 0.55,
    }));
    const pavilionHalo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.18, 0.028, 12, 72)), pavilionHaloMat);
    pavilionHalo.rotation.x = Math.PI * 0.5;
    pavilionHalo.position.y = -0.68;
    campusGroup.add(pavilionHalo);

    const plinthEdge = new THREE.LineSegments(
      trackGeo(new THREE.EdgesGeometry(plinthGeo)),
      trackMat(new THREE.LineBasicMaterial({ color: 0x1a6e48, transparent: true, opacity: 0.22 }))
    );
    plinthEdge.position.y = -0.9;
    campusGroup.add(plinthEdge);

    const domainTowers = [];
    const towerGeo = trackGeo(new THREE.BoxGeometry(0.62, 1.0, 0.62));
    const towerEdgeGeo = trackGeo(new THREE.EdgesGeometry(towerGeo));
    const towerEdgeMat = trackMat(new THREE.LineBasicMaterial({ color: 0x1c4839, transparent: true, opacity: 0.34 }));
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 - Math.PI * 0.35;
      const tMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0xffffff, roughness: 0.38, metalness: 0.12,
      }));
      const tower = new THREE.Mesh(towerGeo, tMat);
      tower.add(new THREE.LineSegments(towerEdgeGeo, towerEdgeMat));
      tower.position.set(Math.cos(ang) * 2.15, -0.35, Math.sin(ang) * 2.15);
      tower.userData.baseY = -0.35;
      tower.userData.mat = tMat;
      campusGroup.add(tower);
      domainTowers.push(tower);
    }

    // Atmosphere stops calibrated dynamically to real DOM section positions
    const stops = [
      { p: 0.0, core: [238, 251, 246], mid: [188, 231, 216], edge: [44, 98, 80], dark: false, label: "ACT I · THE ILLUSION" },
      { p: 0.14, core: [98, 12, 12], mid: [44, 5, 5], edge: [16, 2, 2], dark: true, label: "ACT II · SILENT DRIFT" },
      { p: 0.28, core: [23, 39, 30], mid: [13, 23, 17], edge: [5, 10, 7], dark: true, label: "ACT III · PROOF OF SPEC" },
      { p: 0.42, core: [242, 250, 246], mid: [215, 238, 228], edge: [148, 194, 176], dark: false, label: "ACT IV · DOMAIN CAMPUS" },
      { p: 0.56, core: [246, 250, 248], mid: [238, 244, 241], edge: [220, 231, 225], dark: false, label: "ACT V · CONTROL PLANE" },
    ];

    const progressAt = (sel, offsetRatio) => {
      const el = $(sel);
      if (!el) return null;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const topAbs = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.25 + el.offsetHeight * offsetRatio;
      return Math.max(0.02, Math.min(0.95, topAbs / docH));
    };

    const recomputeStops = () => {
      const p1 = progressAt("#problem", 0.35);
      const p2 = progressAt("#standard", 0.35);
      const p3 = progressAt("#campus", 0.55);
      const p4 = progressAt("#workspace-control", 0.05);
      if (p1 !== null) stops[1].p = p1;
      if (p2 !== null) stops[2].p = Math.max(stops[1].p + 0.06, p2);
      if (p3 !== null) stops[3].p = Math.max(stops[2].p + 0.06, p3);
      if (p4 !== null) stops[4].p = Math.max(stops[3].p + 0.06, p4);
    };
    state.recomputeWebglStops = recomputeStops;

    const tent = (x, a, peak, b) => {
      if (x <= a || x >= b) return 0;
      return x < peak ? (x - a) / Math.max(0.001, peak - a) : (b - x) / Math.max(0.001, b - peak);
    };

    const docStyle = document.documentElement.style;
    const bodyEl = document.body;
    const egTrack = $("#eg-track");
    const needleEl = $("#ruler-needle");
    const rulerScaleEl = $(".ruler-scale");
    const actLabelEl = $("#hud-act-label");
    const xpCounterEl = $("#xp-counter");
    const footerTelEl = $("#footer-telemetry");

    let lastDark = null;
    let lastLabel = "";
    let lastXp = "";

    const updateAtmosphereAndHud = (p) => {
      let s0 = stops[0];
      let s1 = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) {
        if (p >= stops[i].p && p <= stops[i + 1].p) {
          s0 = stops[i];
          s1 = stops[i + 1];
          break;
        }
      }
      if (p >= stops[stops.length - 1].p) {
        s0 = stops[stops.length - 1];
        s1 = stops[stops.length - 1];
      }
      const span = Math.max(0.0001, s1.p - s0.p);
      const localT = s0 === s1 ? 0 : (p - s0.p) / span;

      docStyle.setProperty("--bg-core", lerpColorRGB(s0.core, s1.core, localT));
      docStyle.setProperty("--bg-mid", lerpColorRGB(s0.mid, s1.mid, localT));
      docStyle.setProperty("--bg-edge", lerpColorRGB(s0.edge, s1.edge, localT));

      const activeStop = localT > 0.5 ? s1 : s0;
      if (activeStop.dark !== lastDark) {
        lastDark = activeStop.dark;
        bodyEl.setAttribute("data-theme", activeStop.dark ? "dark" : "light");
        if (egTrack) egTrack.classList.toggle("nav-black", activeStop.dark);
      }

      if (actLabelEl && activeStop.label !== lastLabel) {
        actLabelEl.textContent = activeStop.label;
        lastLabel = activeStop.label;
      }

      if (needleEl && rulerScaleEl) {
        const w = Math.max(0, rulerScaleEl.clientWidth - 4);
        needleEl.style.transform = `translateX(${Math.round(p * w)}px)`;
      }

      if (xpCounterEl) {
        const xp = Math.round(100 + p * 400 + state.bonusXp);
        const s = String(xp);
        if (s !== lastXp) {
          xpCounterEl.textContent = s;
          lastXp = s;
        }
      }
    };

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      if (state.ambientPaused) return;
      pointerTarget.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerTarget.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let contextLost = false;
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); contextLost = true; });
    canvas.addEventListener("webglcontextrestored", () => { contextLost = false; });

    const resize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      recomputeStops();
    };
    window.addEventListener("resize", resize, { passive: true });
    resize();

    let prevSec = 0;
    let accumSec = 0;

    const getScrollProgress = () => {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return Math.max(0, Math.min(1, window.scrollY / docH));
    };

    const renderScene = (sec) => {
      if (contextLost || document.hidden) return;
      const dt = prevSec ? Math.min(Math.max(sec - prevSec, 0.001), 0.05) : 0.016;
      prevSec = sec;
      if (!state.ambientPaused) accumSec += dt;

      const p = getScrollProgress();
      updateAtmosphereAndHud(p);

      // Smooth pointer + joystick damping
      const alpha = 1 - Math.exp(-5.5 * dt);
      pointerCurrent.x += (pointerTarget.x + state.joyYaw - pointerCurrent.x) * alpha;
      pointerCurrent.y += (pointerTarget.y - state.joyPitch - pointerCurrent.y) * alpha;
      pointerGroup.rotation.y = pointerCurrent.x * 0.28;
      pointerGroup.rotation.x = pointerCurrent.y * 0.16;

      // Smooth stage visibility blends anchored to actual DOM stops
      const p1 = stops[1].p;
      const p2 = stops[2].p;
      const p3 = stops[3].p;
      const p4 = stops[4].p;
      const heroW = Math.max(0, 1 - p / Math.max(0.05, p1 * 0.85));
      const shardW = tent(p, p1 * 0.32, p1, (p1 + p2) * 0.56);
      const emberW = tent(p, (p1 + p2) * 0.42, p2, p3 * 0.88);
      const campusW = tent(p, (p2 + p3) * 0.46, p3, p4 + 0.08);

      // Act 1 Hero Sphere & Halo Rings
      heroGroup.visible = heroW > 0.02;
      if (heroGroup.visible) {
        const pulse = state.portalPulse;
        if (pulse > 0.001) state.portalPulse *= Math.exp(-4 * dt);
        heroGroup.scale.setScalar(heroW * (1 + pulse * 0.18));
        heroGroup.position.set(0, p * 2.2, 0);
        sphereCoreMat.opacity = 0.56 * heroW;
        sphereWireMat.opacity = 0.28 * heroW;
        ringMatA.opacity = 0.62 * heroW;
        ringMatB.opacity = 0.52 * heroW;
        sphereCore.rotation.y = accumSec * (0.28 + pulse * 2.2);
        sphereWire.rotation.y = sphereCore.rotation.y;
        haloRings.forEach((r, idx) => {
          r.rotation.y = r.userData.baseRot.y + accumSec * (0.18 + idx * 0.06);
          r.rotation.z = r.userData.baseRot.z + accumSec * 0.08;
        });
      }

      // Act 2 Crimson Glass Shards
      shardGroup.visible = shardW > 0.02;
      if (shardGroup.visible) {
        shardMat.opacity = 0.76 * shardW;
        shardWireMat.opacity = 0.52 * shardW;
        shards.forEach((sh, i) => {
          sh.position.copy(sh.userData.basePos);
          sh.position.y += Math.sin(accumSec * 0.8 + i) * 0.22;
          sh.rotation.set(
            sh.userData.rotSeed.x + accumSec * 0.24,
            sh.userData.rotSeed.y + accumSec * 0.34,
            sh.userData.rotSeed.z
          );
        });
      }

      // Act 3 Forest Embers & Specification Ribbon
      emberGroup.visible = emberW > 0.02;
      if (emberGroup.visible) {
        emberMat.opacity = 0.88 * emberW;
        ribbonMat.opacity = 0.42 * emberW;
        emberLight.intensity = 1.6 * emberW;
        emberPoints.rotation.y = accumSec * 0.05;
        emberPoints.position.y = Math.sin(accumSec * 0.35) * 0.35;
        forestRibbon.rotation.set(accumSec * 0.14, accumSec * 0.22, 0.3);
      } else {
        emberLight.intensity = 0;
      }

      // Act 4 Isometric Domain Campus Archipelago
      campusGroup.visible = campusW > 0.02;
      if (campusGroup.visible) {
        const mobShiftX = window.innerWidth < 860 ? 0 : -1.55;
        campusGroup.position.set(mobShiftX, -0.08, 0);
        campusGroup.scale.setScalar(campusW * state.campusZoom * 0.92);
        campusGroup.rotation.set(0.36 + state.joyPitch * 0.45, accumSec * 0.08 + state.joyYaw * 1.4, 0);
        centerPavilion.rotation.y = accumSec * 0.4;
        pavilionHalo.rotation.z = accumSec * 0.35;
        domainTowers.forEach((t, idx) => {
          const isSel = idx === state.campusIdx;
          const targetY = isSel ? 0.05 : -0.35;
          t.position.y += (targetY - t.position.y) * Math.min(1, dt * 8);
          t.scale.y += ((isSel ? 1.55 : 0.95) - t.scale.y) * Math.min(1, dt * 8);
          t.userData.mat.color.setHex(isSel ? 0x1a6e48 : 0xffffff);
          t.userData.mat.emissive.setHex(isSel ? 0x145336 : 0x000000);
        });
      }

      if (footerTelEl) {
        const az = Math.round(((accumSec * 12) % 360 + 360) % 360);
        footerTelEl.textContent = `AZIMUTH ${String(az).padStart(3, "0")}° · 39 SKILLS INDEXED`;
      }

      renderer.render(scene, camera);
    };

    renderScene(0);
    state.webglTick = renderScene;
    state.webglDispose = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }

  /* ---------- Motion Choreography (Lenis + GSAP + Portal Ritual + WCAG Pause) ---------- */
  function initMotionAndControls() {
    const motionBtn = $("#motion-toggle");
    if (motionBtn) {
      const syncMotionLabel = () => {
        motionBtn.setAttribute("aria-label", state.ambientPaused ? "Resume background motion" : "Pause background motion");
        motionBtn.classList.toggle("is-paused", state.ambientPaused);
      };
      syncMotionLabel();
      motionBtn.addEventListener("click", () => {
        state.ambientPaused = !state.ambientPaused;
        syncMotionLabel();
      });
    }

    const portalBtn = $("#portal-charge-btn");
    if (portalBtn) {
      portalBtn.addEventListener("click", () => {
        state.portalPulse = 1.4;
        state.bonusXp = Math.min(200, state.bonusXp + 25);
        const prob = $("#problem");
        if (prob) {
          setTimeout(() => {
            if (state.lenis) state.lenis.scrollTo(prob, { offset: -24 });
            else prob.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
          }, 260);
        }
      });
    }

    if (typeof window.gsap === "undefined") {
      window.addEventListener("scroll", () => {
        if (state.webglTick) state.webglTick(performance.now() * 0.001);
      }, { passive: true });
      return;
    }

    const gsap = window.gsap;
    const hasST = typeof window.ScrollTrigger !== "undefined";
    const hasSplit = typeof window.SplitText !== "undefined";
    if (hasST) gsap.registerPlugin(window.ScrollTrigger);
    if (hasSplit) gsap.registerPlugin(window.SplitText);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let lenis = null;
      let tick = null;

      if (typeof window.Lenis !== "undefined") {
        lenis = new window.Lenis({
          autoRaf: false,
          duration: 1.22,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        state.lenis = lenis;
        if (hasST) lenis.on("scroll", window.ScrollTrigger.update);
        tick = (seconds) => {
          lenis.raf(seconds * 1000);
          if (state.webglTick) state.webglTick(seconds);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        $$('a[href^="#"]').forEach((anchor) => {
          anchor.addEventListener("click", (e) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;
            const target = $(href);
            if (target) {
              e.preventDefault();
              lenis.scrollTo(target, { offset: -24 });
            }
          });
        });
      } else {
        tick = (seconds) => { if (state.webglTick) state.webglTick(seconds); };
        gsap.ticker.add(tick);
      }

      const heroTitle = $("#hero-title");
      if (heroTitle && hasSplit) {
        window.SplitText.create(heroTitle, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.92,
              stagger: 0.1,
              ease: "power4.out",
              clearProps: "transform",
              onComplete: () => self.revert(),
            });
          },
        });
      }

      gsap.from(".hero-stagger", {
        y: 14, opacity: 0, duration: 0.65, stagger: 0.08, delay: 0.15, ease: "power3.out", clearProps: "transform,opacity",
      });

      if (hasST) {
        $$(".split-heading").forEach((heading) => {
          if (hasSplit) {
            window.SplitText.create(heading, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 0.72,
                  stagger: 0.07,
                  ease: "power3.out",
                  clearProps: "transform",
                  scrollTrigger: { trigger: heading, start: "top 92%", once: true },
                  onComplete: () => self.revert(),
                });
              },
            });
          }
        });

        $$(".gsap-group").forEach((group) => {
          const items = $$(".gsap-item", group);
          if (!items.length) return;
          gsap.from(items, {
            y: 18,
            duration: 0.55,
            stagger: 0.05,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: group, start: "top 94%", once: true },
          });
        });

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => window.ScrollTrigger.refresh());
        }
      }

      return () => {
        if (tick) gsap.ticker.remove(tick);
        if (lenis) { lenis.destroy(); state.lenis = null; }
        if (state.webglDispose) state.webglDispose();
      };
    });
  }

  /* ---------- Bootstrap ---------- */
  async function boot() {
    initComposerControls();
    initBlueprintInspector();
    initEditorialFAQ();
    initDockAndPalette();
    initCampusExplorer();
    initZeroWebGL();

    $$("dialog").forEach((dlg) => {
      dlg.addEventListener("close", () => {
        if (state.lenis) state.lenis.start();
      });
    });

    $$("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dlg = btn.closest("dialog");
        if (dlg) dlg.close();
      });
    });

    $$("[data-domain-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDomain = btn.dataset.domainFilter;
        $$(".filter-pills .filter-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.domainFilter === state.activeDomain)
        );
        renderCatalog();
      });
    });

    const searchInput = $("#catalog-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        renderCatalog();
      });
    }

    const bpCopy = $("#bp-copy-init");
    if (bpCopy) {
      bpCopy.addEventListener("click", () => {
        copyText("npx @harshmakwana17/agent-skills init", bpCopy, "Copy init CLI");
      });
    }

    const footerCopy = $("#footer-copy-cli");
    if (footerCopy) {
      footerCopy.addEventListener("click", () => {
        copyText("npx @harshmakwana17/agent-skills install-all", footerCopy, "Copy");
      });
    }

    const backTop = $("#back-to-top");
    if (backTop) {
      backTop.addEventListener("click", () => {
        if (state.lenis) state.lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
      });
    }

    try {
      const res = await fetch("./explorer-data.json");
      if (res.ok) {
        state.data = await res.json();
        renderCatalog();
        renderComposer();
      }
    } catch {
      const grid = $("#skills-grid");
      if (grid) {
        grid.innerHTML = `<div class="zero-surface-card" style="grid-column:1/-1;"><h3>Catalog offline fallback</h3><p>Run <code>npx @harshmakwana17/agent-skills list</code> in your terminal or browse <code>skills/</code> on GitHub.</p></div>`;
      }
    }

    initMotionAndControls();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
