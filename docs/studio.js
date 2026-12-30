/* ==========================================================================
   Agent Skills — Cinematic Studio Runtime
   Follows Harsh Makwana's gsap-motion-animation & ui-ux-design skills
   ========================================================================== */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const state = {
    data: null,
    activeDomain: "all",
    searchQuery: "",
    composerSkills: new Set(["project-orchestrator", "vibe-coding", "ui-ux-design", "gsap-motion-animation", "technical-seo"]),
    composerAgent: "antigravity",
    terminalPaused: false,
    tickerPaused: false,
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
        setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1600);
      }
    } catch {
      if (btn) {
        btn.textContent = "Select & Copy";
      }
    }
  }

  /*Lightweight, XSS-safe Markdown renderer for SKILL.md & reference docs*/
  function renderMarkdown(md) {
    if (!md) return "<p>No content available.</p>";
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inCode = false;
    let codeBuf = [];
    let inList = false;
    let inTable = false;

    const closeList = () => {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
    };
    const closeTable = () => {
      if (inTable) {
        out.push("</tbody></table>");
        inTable = false;
      }
    };

    const inlineFormat = (text) => {
      let s = escHtml(text);
      s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--amber);text-decoration:underline;">$1</a>');
      return s;
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("```")) {
        closeList();
        closeTable();
        if (!inCode) {
          inCode = true;
          codeBuf = [];
        } else {
          out.push(`<pre><code>${escHtml(codeBuf.join("\n"))}</code></pre>`);
          inCode = false;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(line);
        continue;
      }

      const trimmed = line.trim();
      if (!trimmed) {
        closeList();
        closeTable();
        continue;
      }

      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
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
      }
      closeTable();

      const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
      if (hMatch) {
        closeList();
        const lvl = Math.min(hMatch[1].length + 1, 4);
        out.push(`<h${lvl}>${inlineFormat(hMatch[2])}</h${lvl}>`);
        continue;
      }

      if (/^[-*]\s+/.test(trimmed)) {
        if (!inList) {
          out.push("<ul>");
          inList = true;
        }
        out.push(`<li>${inlineFormat(trimmed.replace(/^[-*]\s+/, ""))}</li>`);
        continue;
      }

      closeList();
      out.push(`<p>${inlineFormat(trimmed)}</p>`);
    }
    closeList();
    closeTable();
    return out.join("\n");
  }

  /* ---------- Scroll Progress Fallback (for browsers without animation-timeline) ---------- */
  function initScrollProgressFallback() {
    if (CSS.supports && CSS.supports("animation-timeline", "scroll()")) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty("--scroll-p", p.toFixed(4));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Ambient Neural Constellation Canvas ---------- */
  function initHeroCanvas() {
    const canvas = $("#hero-canvas");
    if (!canvas || reducedMotion.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    const pointer = { x: 0.5, y: 0.5 };
    const nodes = [];
    const COUNT = 46;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      nodes.length = 0;
      for (let i = 0; i < COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.2 + Math.random() * 1.8,
          hue: i % 3 === 0 ? "rgba(245,158,11,0.75)" : "rgba(240,90,36,0.6)",
        });
      }
    }

    function draw() {
      if (!isVisible || document.hidden || reducedMotion.matches) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const px = (pointer.x - 0.5) * 18;
      const py = (pointer.y - 0.5) * 18;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.22;
            ctx.strokeStyle = `rgba(240, 90, 36, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x + px * 0.4, a.y + py * 0.4);
            ctx.lineTo(b.x + px * 0.4, b.y + py * 0.4);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.hue;
        ctx.beginPath();
        ctx.arc(a.x + px * 0.6, a.y + py * 0.6, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    seed();
    rafId = requestAnimationFrame(draw);

    window.addEventListener("resize", () => {
      resize();
      seed();
    });
    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX / Math.max(1, window.innerWidth);
      pointer.y = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    const heroEl = $("#hero");
    if (heroEl && "IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId && !reducedMotion.matches) {
          rafId = requestAnimationFrame(draw);
        }
      }, { threshold: 0.05 }).observe(heroEl);
    }
  }

  /* ---------- Interactive Live Terminal Showcase ---------- */
  function initTerminalShowcase() {
    const body = $("#terminal-body");
    const toggleBtn = $("#terminal-toggle");
    const copyBtn = $("#terminal-copy");
    if (!body) return;

    const scenes = [
      {
        cmd: "npx @harshmakwana17/agent-skills install gsap-motion-animation ui-ux-design",
        lines: [
          { cls: "term-dim", text: "Resolving @harshmakwana17/agent-skills@1.0.0..." },
          { cls: "term-ok", text: "✓ Found 39 portable skills · 680 reference guides" },
          { cls: "term-ok", text: "✓ Installed gsap-motion-animation (v1.0.0) → .agent/skills/" },
          { cls: "term-ok", text: "✓ Installed ui-ux-design (v1.0.0) → .agent/skills/" },
          { cls: "term-warn", text: "→ Ready for Antigravity, Claude Code, Cursor & Codex." },
        ],
      },
      {
        cmd: "npx @harshmakwana17/agent-skills init --target claude",
        lines: [
          { cls: "term-dim", text: "Bootstrapping documentation-first project workspace..." },
          { cls: "term-ok", text: "✓ Linked Project Orchestrator (v1.1.0) & Vibe Coding (v1.0.0)" },
          { cls: "term-ok", text: "✓ Staged 76 baseline entries + 6 supplementary records" },
          { cls: "term-warn", text: "→ Gate: DISCOVERY mode active. Awaiting owner approval." },
        ],
      },
      {
        cmd: "npx @harshmakwana17/agent-skills info technical-seo",
        lines: [
          { cls: "term-dim", text: "Skill: Technical SEO (v1.0.0) · Domain: 05 Search & Delivery" },
          { cls: "term-ok", text: "✓ Core Web Vitals, JSON-LD @graph, Crawlability, AEO & GEO" },
          { cls: "term-ok", text: "✓ 16 specialist reference guides bundled" },
          { cls: "term-warn", text: "→ Run `install technical-seo` to equip your agent." },
        ],
      },
    ];

    let idx = 0;
    const renderScene = (i) => {
      const s = scenes[i];
      body.innerHTML =
        `<span class="term-line"><span class="term-prompt">$</span> ${escHtml(s.cmd)}</span>` +
        s.lines.map((l) => `<span class="term-line ${l.cls}">${escHtml(l.text)}</span>`).join("");
      if (copyBtn) copyBtn.dataset.cmd = s.cmd;
    };

    renderScene(0);

    const timer = setInterval(() => {
      if (state.terminalPaused || reducedMotion.matches) return;
      idx = (idx + 1) % scenes.length;
      renderScene(idx);
    }, 4500);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        state.terminalPaused = !state.terminalPaused;
        toggleBtn.textContent = state.terminalPaused ? "Play" : "Pause";
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(copyBtn.dataset.cmd || scenes[idx].cmd, copyBtn, "Copy");
      });
    }
    window.addEventListener("beforeunload", () => clearInterval(timer), { once: true });
  }

  /* ---------- Spotlight Bento Mouse Tracking ---------- */
  function initSpotlightCards() {
    $$(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  /* ---------- Accessible Ticker Control ---------- */
  function initTicker() {
    const wrap = $("#ticker-wrap");
    const btn = $("#ticker-toggle");
    if (!wrap || !btn) return;
    btn.addEventListener("click", () => {
      state.tickerPaused = !state.tickerPaused;
      wrap.classList.toggle("is-paused", state.tickerPaused);
      btn.textContent = state.tickerPaused ? "Play Ticker" : "Pause Ticker";
    });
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

    if (countEl) countEl.textContent = `Showing ${list.length} of ${state.data.skills.length} skills`;

    if (!list.length) {
      grid.innerHTML = `<div class="tpl-card" style="grid-column:1/-1;text-align:center;"><h3>No matching skills</h3><p>Try clearing your search or switching domain filters.</p></div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (s) => `
      <button type="button" class="skill-card" data-slug="${escHtml(s.slug)}" style="--card-accent:${escHtml(s.color || "#f05a24")}">
        <div>
          <div class="skill-card-head">
            <span class="skill-domain-tag">${escHtml(s.tag || s.domain.toUpperCase())}</span>
            <span class="skill-ver">v${escHtml(s.version || "1.0.0")}</span>
          </div>
          <h3>${escHtml(s.title)}</h3>
          <p>${escHtml(s.description)}</p>
        </div>
        <div class="skill-card-foot">
          <span>${s.refCount || 0} reference guides</span>
          <span class="skill-open-cue">Inspect SKILL.md →</span>
        </div>
      </button>`
      )
      .join("");

    $$(".skill-card", grid).forEach((btn) => {
      btn.addEventListener("click", () => openSkillModal(btn.dataset.slug));
    });
  }

  function openSkillModal(slug) {
    const dialog = $("#skill-dialog");
    if (!dialog || !state.data) return;
    const skill = state.data.skills.find((s) => s.slug === slug);
    if (!skill) return;

    $("#dialog-skill-title").textContent = `${skill.title} (v${skill.version})`;
    $("#dialog-skill-meta").textContent = `${skill.tag} · ${skill.refCount} references · ${skill.path}`;

    const installCmd = `npx @harshmakwana17/agent-skills install ${skill.slug}`;
    const copyBtn = $("#dialog-copy-cmd");
    copyBtn.textContent = "Copy npx install";
    copyBtn.onclick = () => copyText(installCmd, copyBtn, "Copy npx install");

    const stackBtn = $("#dialog-toggle-stack");
    const syncStackBtn = () => {
      const inStack = state.composerSkills.has(skill.slug);
      stackBtn.textContent = inStack ? "✓ In Stack Composer" : "+ Add to Stack";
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
    const cmd = selected.length
      ? `npx @harshmakwana17/agent-skills install ${selected.join(" ")}${targetFlag}`
      : `npx @harshmakwana17/agent-skills install-all${targetFlag}`;
    outEl.textContent = cmd;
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
        if (p) {
          state.composerSkills = new Set(p);
          renderComposer();
        }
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
        copyText($("#composer-cmd").textContent, copyBtn, "Copy Command");
      });
    }
  }

  /* ---------- Cmd+K Command Palette ---------- */
  function initCommandPalette() {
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
            <div style="font-size:0.8rem;color:var(--text-2);font-family:var(--font-mono);">${escHtml(s.slug)} · ${s.refCount} guides</div>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--amber);">Open ↵</span>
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

    if (trigger) {
      trigger.addEventListener("click", () => {
        dialog.showModal();
        renderResults(input.value);
        input.focus();
      });
    }

    input.addEventListener("input", () => renderResults(input.value));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.open) dialog.close();
        else {
          dialog.showModal();
          renderResults(input.value);
          input.focus();
        }
      }
    });
  }

  /* ---------- GSAP Choreography (per gsap-motion-animation/SKILL.md) ---------- */
  function initGSAPMotion() {
    if (typeof window.gsap === "undefined") return;
    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero masked line reveal (0.95s, 0.11s stagger, power4.out)
      const heroLines = $$(".hero .line-inner");
      if (heroLines.length) {
        gsap.from(heroLines, {
          yPercent: 105,
          opacity: 0,
          duration: 1.0,
          stagger: 0.11,
          ease: "power4.out",
          clearProps: "transform,opacity",
        });
      }

      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.18,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (typeof window.ScrollTrigger !== "undefined") {
        // Animated stat counters
        $$("[data-count]").forEach((el) => {
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || "";
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.25,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
          });
        });

        // Bento & workflow group staggers
        $$(".gsap-group").forEach((group) => {
          const items = $$(".gsap-item", group);
          if (!items.length) return;
          gsap.from(items, {
            y: 26,
            opacity: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          });
        });
      }
    });
  }

  /* ---------- Bootstrap ---------- */
  async function boot() {
    initScrollProgressFallback();
    initHeroCanvas();
    initTerminalShowcase();
    initSpotlightCards();
    initTicker();
    initComposerControls();
    initCommandPalette();

    // Wire close buttons on native <dialog> elements
    $$("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dlg = btn.closest("dialog");
        if (dlg) dlg.close();
      });
    });

    // Domain filter buttons & bento jump buttons
    $$("[data-domain-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDomain = btn.dataset.domainFilter;
        $$(".filter-pills .filter-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.domainFilter === state.activeDomain)
        );
        renderCatalog();
        if (btn.classList.contains("domain-jump")) {
          $("#catalog")?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
        }
      });
    });

    const searchInput = $("#catalog-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        renderCatalog();
      });
    }

    const heroCopy = $("#hero-copy-npx");
    if (heroCopy) {
      heroCopy.addEventListener("click", () => {
        copyText("npx @harshmakwana17/agent-skills", heroCopy, "$ npx @harshmakwana17/agent-skills");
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
        grid.innerHTML = `<div class="tpl-card" style="grid-column:1/-1;"><h3>Catalog offline fallback</h3><p>Run <code>npx @harshmakwana17/agent-skills list</code> in your terminal or browse <code>skills/</code> on GitHub.</p></div>`;
      }
    }

    initGSAPMotion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
