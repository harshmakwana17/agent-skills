/* ==========================================================================
   CoreKit — Swiss Architectural Studio Runtime
   Lenis Smooth Scroll + GSAP 3.13 SplitText + Lottie Control-Plane Vector
   Zero Hover Scale/Lift · Zero Gradients · WCAG Reduced-Motion Safe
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
    lenis: null,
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
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--orange);text-decoration:underline;">$1</a>');
      return s;
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("```")) {
        closeList(); closeTable();
        if (!inCode) { inCode = true; codeBuf = []; }
        else { out.push(`<pre><code>${escHtml(codeBuf.join("\n"))}</code></pre>`); inCode = false; }
        continue;
      }
      if (inCode) { codeBuf.push(line); continue; }

      const trimmed = line.trim();
      if (!trimmed) { closeList(); closeTable(); continue; }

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
        if (!inList) { out.push("<ul>"); inList = true; }
        out.push(`<li>${inlineFormat(trimmed.replace(/^[-*]\s+/, ""))}</li>`);
        continue;
      }

      closeList();
      out.push(`<p>${inlineFormat(trimmed)}</p>`);
    }
    closeList(); closeTable();
    return out.join("\n");
  }

  /* ---------- Scroll Progress Fallback ---------- */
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

  /* ---------- Row 03: Signal Orange Pixel-Matrix Wave + Active Trace Cycle ---------- */
  function initPixelMatrix() {
    const canvas = $("#pixel-canvas");
    const nodes = $$(".trace-node");
    if (nodes.length) {
      let activeIdx = 0;
      setInterval(() => {
        if (reducedMotion.matches) return;
        nodes.forEach((n, i) => n.classList.toggle("is-active", i === activeIdx));
        activeIdx = (activeIdx + 1) % nodes.length;
      }, 2200);
    }

    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    let phase = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const cell = 10;
      const size = 6;
      const cols = Math.floor(width / cell);
      const rows = Math.floor(height / cell);
      const mid = cols / 2;

      for (let c = 0; c < cols; c++) {
        const distNorm = Math.abs(c - mid) / Math.max(1, mid);
        const envelope = Math.max(0.08, 1 - distNorm * 1.15);
        const wave = Math.sin(c * 0.22 - phase) * 0.25 + 0.75;
        const maxRows = Math.round(rows * envelope * wave);

        for (let r = 0; r < maxRows; r++) {
          const y = height - (r + 1) * cell;
          if (r > maxRows - 3 && (c + r) % 2 === 0) continue;
          ctx.fillStyle = r < 2 ? "#ff4d00" : r < 5 ? "#ff6826" : "#ff9b6e";
          ctx.fillRect(c * cell + 2, y + 2, size, size);
        }
      }
    }

    function loop() {
      if (!isVisible || document.hidden || reducedMotion.matches) {
        rafId = null;
        return;
      }
      phase += 0.035;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    resize();
    drawFrame();
    if (!reducedMotion.matches) rafId = requestAnimationFrame(loop);

    window.addEventListener("resize", () => { resize(); drawFrame(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId && !reducedMotion.matches) rafId = requestAnimationFrame(loop);
      }, { threshold: 0.05 }).observe(canvas);
    }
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
          <span class="skill-open-cue">Inspect SKILL.md <span class="action-arrow-chip" aria-hidden="true">→</span></span>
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

    const installCmd = `npx https://api.github.com/repositories/1486967048/tarball/main add ${skill.slug}`;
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
            : `# ${refObj ? refObj.title : btn.dataset.doc}\n\nPath: \`${refObj ? refObj.path : ""}\`\n\nView full reference file on GitHub: [Open ${btn.dataset.doc}](https://github.com/harshmakwana17/corekit/blob/main/${refObj ? refObj.path : ""})`;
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
    const targetFlag = state.composerAgent === "antigravity" ? "" : ` --tool ${state.composerAgent}`;
    outEl.textContent = selected.length
      ? `npx https://api.github.com/repositories/1486967048/tarball/main add ${selected.join(" ")}${targetFlag}`
      : `npx https://api.github.com/repositories/1486967048/tarball/main list`;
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
            <div style="font-size:0.78rem;color:var(--ink-soft);font-family:var(--font-mono);">${escHtml(s.slug)} · ${s.refCount} guides</div>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--orange);">Open ↵</span>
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

  /* ---------- Lenis + GSAP 3.13 + SplitText Choreography ---------- */
  function initCinematicMotion() {
    if (typeof window.gsap === "undefined") return;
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
          lerp: 0.085,
          smoothWheel: true,
        });
        state.lenis = lenis;
        if (hasST) lenis.on("scroll", window.ScrollTrigger.update);
        tick = (seconds) => lenis.raf(seconds * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        $$('a[href^="#"]').forEach((anchor) => {
          anchor.addEventListener("click", (e) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;
            const target = $(href);
            if (target) {
              e.preventDefault();
              lenis.scrollTo(target, { offset: -64 });
            }
          });
        });
      }

      // Hero SplitText reveal — auto-reverts on complete so descenders never clip
      const heroTitle = $("#hero-title");
      if (heroTitle && hasSplit) {
        window.SplitText.create(heroTitle, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.9,
              stagger: 0.1,
              ease: "power4.out",
              clearProps: "transform",
              onComplete: () => self.revert(),
            });
          },
        });
      }

      gsap.from(".hero-stagger", {
        y: 14,
        opacity: 0,
        duration: 0.62,
        stagger: 0.07,
        delay: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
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
                  scrollTrigger: { trigger: heading, start: "top 94%", once: true },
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
            y: 16,
            duration: 0.55,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: group, start: "top 94%", once: true },
          });
        });

        const monumentWord = $("#footer-monument-word");
        if (monumentWord) {
          gsap.from(".monument-text, .monument-square", {
            yPercent: 32,
            opacity: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: monumentWord, start: "top 96%", once: true },
          });
        }

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => window.ScrollTrigger.refresh());
        }
      }

      return () => {
        if (tick) gsap.ticker.remove(tick);
        if (lenis) {
          lenis.destroy();
          state.lenis = null;
        }
      };
    });
  }

  /* ---------- Unique Split-Index Console FAQ Choreography ---------- */
  function initSmoothFAQ() {
    const items = $$(".faq-item");
    if (!items.length) return;

    const closeItem = (details) => {
      if (!details.open) return;
      const body = $(".faq-body", details);
      if (!body || typeof window.gsap === "undefined" || reducedMotion.matches) {
        details.open = false;
        return;
      }
      const gsap = window.gsap;
      gsap.killTweensOf(body);
      gsap.set(body, { height: body.offsetHeight });
      gsap.to(body, {
        height: 0,
        opacity: 0,
        duration: 0.28,
        ease: "power2.inOut",
        onComplete: () => {
          details.open = false;
          gsap.set(body, { clearProps: "height,opacity" });
        },
      });
    };

    const openItem = (details) => {
      const body = $(".faq-body", details);
      const scanRule = $(".faq-scan-rule", details);
      const meta = $(".faq-answer-meta", details);
      const para = $("p", details);
      if (!body) { details.open = true; return; }

      if (typeof window.gsap === "undefined" || reducedMotion.matches) {
        details.open = true;
        return;
      }

      const gsap = window.gsap;
      gsap.killTweensOf([body, scanRule, meta, para].filter(Boolean));
      details.open = true;
      const targetH = body.scrollHeight;

      const tl = gsap.timeline();
      tl.fromTo(body, { height: 0, opacity: 0 }, {
        height: targetH,
        opacity: 1,
        duration: 0.38,
        ease: "power3.out",
        clearProps: "height,opacity",
      });
      if (scanRule) {
        tl.fromTo(scanRule, { scaleX: 0 }, {
          scaleX: 1,
          duration: 0.44,
          ease: "power3.out",
          clearProps: "transform",
        }, 0.05);
      }
      if (meta || para) {
        tl.from([meta, para].filter(Boolean), {
          y: 10,
          opacity: 0,
          duration: 0.32,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }, 0.12);
      }
    };

    items.forEach((details) => {
      const summary = $("summary", details);
      if (!summary) return;
      summary.addEventListener("click", (e) => {
        if (typeof window.gsap === "undefined" || reducedMotion.matches) return;
        e.preventDefault();
        if (details.open) {
          closeItem(details);
        } else {
          items.forEach((other) => { if (other !== details && other.open) closeItem(other); });
          openItem(details);
        }
      });
    });
  }

  /* ---------- Rich Multi-Layer Lottie Vector Control Plane (Row 05) ---------- */
  function initLottieOrchestrator() {
    const container = $("#lottie-orchestrator");
    if (!container || typeof window.lottie === "undefined") return;

    const ease1 = { i: { x: [0.42], y: [1] }, o: { x: [0.58], y: [0] } };
    const linear1 = { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] } };
    const ease3 = { i: { x: [0.42, 0.42, 0.42], y: [1, 1, 1] }, o: { x: [0.58, 0.58, 0.58], y: [0, 0, 0] } };
    const linear3 = { i: { x: [0.833, 0.833, 0.833], y: [0.833, 0.833, 0.833] }, o: { x: [0.167, 0.167, 0.167], y: [0.167, 0.167, 0.167] } };

    const animData = {
      v: "5.7.4",
      fr: 60,
      ip: 0,
      op: 180,
      w: 340,
      h: 210,
      nm: "OrchestratorControlPlane",
      ddd: 0,
      assets: [],
      layers: [
        // 1. Signal-Orange Packet Orbiting Outer Isometric Perimeter
        {
          ddd: 0, ind: 1, ty: 4, nm: "OrbitPacketOrange", sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 0, k: 0 },
            p: {
              a: 1,
              k: [
                { t: 0, s: [170, 26, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 45, s: [302, 105, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 90, s: [170, 184, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 135, s: [38, 105, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 180, s: [170, 26, 0] }
              ]
            },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          shapes: [
            { ty: "rc", d: 1, s: { a: 0, k: [10, 10] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, nm: "Pkt1" },
            { ty: "fl", c: { a: 0, k: [1, 0.302, 0, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill1" }
          ],
          ip: 0, op: 180, st: 0
        },
        // 2. Counter-Phase Crisp White Packet on Outer Isometric Perimeter
        {
          ddd: 0, ind: 2, ty: 4, nm: "OrbitPacketWhite", sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 0, k: 0 },
            p: {
              a: 1,
              k: [
                { t: 0, s: [170, 184, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 45, s: [38, 105, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 90, s: [170, 26, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 135, s: [302, 105, 0], to: [0, 0, 0], ti: [0, 0, 0], ...linear1 },
                { t: 180, s: [170, 184, 0] }
              ]
            },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          shapes: [
            { ty: "rc", d: 1, s: { a: 0, k: [8, 8] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, nm: "Pkt2" },
            { ty: "fl", c: { a: 0, k: [0.97, 0.965, 0.95, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill2" }
          ],
          ip: 0, op: 180, st: 0
        },
        // 3. Inner Cutout Square on Center Core
        {
          ddd: 0, ind: 3, ty: 4, nm: "CoreInnerCutout", sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 1, k: [{ t: 0, s: [0], ...linear1 }, { t: 90, s: [45], ...linear1 }, { t: 180, s: [90] }] },
            p: { a: 1, k: [{ t: 0, s: [170, 105, 0], ...ease1 }, { t: 90, s: [170, 96, 0], ...ease1 }, { t: 180, s: [170, 105, 0] }] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          shapes: [
            { ty: "rc", d: 1, s: { a: 0, k: [8, 8] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, nm: "Hole" },
            { ty: "fl", c: { a: 0, k: [0.067, 0.067, 0.067, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "HoleFill" }
          ],
          ip: 0, op: 180, st: 0
        },
        // 4. Rotating Signal Orange Core Cube
        {
          ddd: 0, ind: 4, ty: 4, nm: "CoreCube", sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 1, k: [{ t: 0, s: [0], ...linear1 }, { t: 90, s: [45], ...linear1 }, { t: 180, s: [90] }] },
            p: { a: 1, k: [{ t: 0, s: [170, 105, 0], ...ease1 }, { t: 90, s: [170, 96, 0], ...ease1 }, { t: 180, s: [170, 105, 0] }] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 1, k: [{ t: 0, s: [100, 100, 100], ...ease3 }, { t: 90, s: [115, 115, 100], ...ease3 }, { t: 180, s: [100, 100, 100] }] }
          },
          shapes: [
            { ty: "rc", d: 1, s: { a: 0, k: [22, 22] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, nm: "Cube" },
            { ty: "fl", c: { a: 0, k: [1, 0.302, 0, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "CubeFill" }
          ],
          ip: 0, op: 180, st: 0
        },
        // 5. Radar Scan Pulse Diamond Expanding Outward
        {
          ddd: 0, ind: 5, ty: 4, nm: "RadarPulse", sr: 1,
          ks: {
            o: { a: 1, k: [{ t: 0, s: [88], ...ease1 }, { t: 120, s: [0], ...linear1 }, { t: 180, s: [0] }] },
            r: { a: 0, k: 0 },
            p: { a: 0, k: [170, 105, 0] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 1, k: [{ t: 0, s: [55, 55, 100], ...ease3 }, { t: 120, s: [130, 130, 100], ...linear3 }, { t: 180, s: [130, 130, 100] }] }
          },
          shapes: [
            {
              ty: "sh", d: 1, nm: "PulsePath",
              ks: { a: 0, k: { i: [[0,0],[0,0],[0,0],[0,0]], o: [[0,0],[0,0],[0,0],[0,0]], v: [[0,-48],[80,0],[0,48],[-80,0]], c: true } }
            },
            { ty: "st", c: { a: 0, k: [1, 0.302, 0, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 1.6 }, lc: 2, lj: 2, nm: "PulseStroke" }
          ],
          ip: 0, op: 180, st: 0
        },
        // 6. Floating Mid Execution Wireframe Plane
        {
          ddd: 0, ind: 6, ty: 4, nm: "MidExecutionPlane", sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 0, k: 0 },
            p: { a: 1, k: [{ t: 0, s: [170, 105, 0], ...ease1 }, { t: 90, s: [170, 96, 0], ...ease1 }, { t: 180, s: [170, 105, 0] }] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          shapes: [
            {
              ty: "sh", d: 1, nm: "MidDiamond",
              ks: { a: 0, k: { i: [[0,0],[0,0],[0,0],[0,0]], o: [[0,0],[0,0],[0,0],[0,0]], v: [[0,-44],[74,0],[0,44],[-74,0]], c: true } }
            },
            { ty: "st", c: { a: 0, k: [1, 0.302, 0, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 1.8 }, lc: 2, lj: 2, nm: "MidStroke" },
            { ty: "fl", c: { a: 0, k: [1, 0.302, 0, 1] }, o: { a: 0, k: 14 }, r: 1, nm: "MidFill" }
          ],
          ip: 0, op: 180, st: 0
        },
        // 7. Cross Axis Lines
        {
          ddd: 0, ind: 7, ty: 4, nm: "AxisHLine", sr: 1,
          ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [170, 105, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
          shapes: [
            { ty: "sh", d: 1, nm: "AxisH", ks: { a: 0, k: { i: [[0,0],[0,0]], o: [[0,0],[0,0]], v: [[-132,0],[132,0]], c: false } } },
            { ty: "st", c: { a: 0, k: [0.22, 0.22, 0.22, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 1 }, lc: 1, lj: 1, nm: "AxisHStroke" }
          ],
          ip: 0, op: 180, st: 0
        },
        {
          ddd: 0, ind: 8, ty: 4, nm: "AxisVLine", sr: 1,
          ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [170, 105, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
          shapes: [
            { ty: "sh", d: 1, nm: "AxisV", ks: { a: 0, k: { i: [[0,0],[0,0]], o: [[0,0],[0,0]], v: [[0,-79],[0,79]], c: false } } },
            { ty: "st", c: { a: 0, k: [0.22, 0.22, 0.22, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 1 }, lc: 1, lj: 1, nm: "AxisVStroke" }
          ],
          ip: 0, op: 180, st: 0
        },
        // 8. Base Architectural Plane
        {
          ddd: 0, ind: 9, ty: 4, nm: "BaseGridPlane", sr: 1,
          ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [170, 105, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
          shapes: [
            {
              ty: "sh", d: 1, nm: "OuterDiamond",
              ks: { a: 0, k: { i: [[0,0],[0,0],[0,0],[0,0]], o: [[0,0],[0,0],[0,0],[0,0]], v: [[0,-79],[132,0],[0,79],[-132,0]], c: true } }
            },
            { ty: "st", c: { a: 0, k: [0.3, 0.3, 0.3, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 1.5 }, lc: 2, lj: 2, nm: "OuterStroke" },
            { ty: "fl", c: { a: 0, k: [0.09, 0.09, 0.09, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "OuterFill" }
          ],
          ip: 0, op: 180, st: 0
        }
      ]
    };

    container.innerHTML = "";
    window.lottie.loadAnimation({
      container,
      renderer: "svg",
      loop: true,
      autoplay: !reducedMotion.matches,
      animationData: animData,
    });
  }

  /* ---------- Blueprint 82 Templates Interactive Inspector ---------- */
  function initBlueprintInspector() {
    const cards = $$("#templates .tpl-card[data-bp-layer]");
    const layerEl = $("#bp-ins-layer");
    const pathEl = $("#bp-ins-path");
    const gateEl = $("#bp-ins-gate");
    const barEl = $(".blueprint-inspector");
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

      if (barEl && typeof window.gsap !== "undefined" && !reducedMotion.matches) {
        window.gsap.fromTo([layerEl, pathEl, gateEl], { opacity: 0.42, y: 4 }, {
          opacity: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.03,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      }
    };

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => selectCard(card, idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCard(card, idx);
        }
      });
    });
  }

  /* ---------- Active Section Scroll-Spy ---------- */
  function initNavScrollSpy() {
    const links = $$('.nav-box a[href^="#"]');
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map();
    links.forEach((a) => {
      const target = $(a.getAttribute("href"));
      if (target) map.set(target, a);
    });
    const setActive = (activeLink) => {
      links.forEach((a) => a.classList.toggle("is-active", a === activeLink));
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const link = map.get(entry.target);
          if (link) setActive(link);
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 });
    map.forEach((_, el) => obs.observe(el));
  }

  /* ---------- Bootstrap ---------- */
  async function boot() {
    initScrollProgressFallback();
    initPixelMatrix();
    initComposerControls();
    initBlueprintInspector();
    initCommandPalette();
    initSmoothFAQ();
    initLottieOrchestrator();
    initNavScrollSpy();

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
        if (btn.classList.contains("domain-jump")) {
          const cat = $("#catalog");
          if (cat) {
            if (state.lenis) state.lenis.scrollTo(cat, { offset: -64 });
            else cat.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
          }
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
        copyText("npx https://api.github.com/repositories/1486967048/tarball/main", heroCopy, "$ npx https://api.github.com/repositories/1486967048/tarball/main");
      });
    }

    const bpCopy = $("#bp-copy-init");
    if (bpCopy) {
      bpCopy.addEventListener("click", () => {
        copyText("npx https://api.github.com/repositories/1486967048/tarball/main templates", bpCopy, "Copy templates CLI");
      });
    }

    const footerCopy = $("#footer-copy-cli");
    if (footerCopy) {
      footerCopy.addEventListener("click", () => {
        copyText("npx https://api.github.com/repositories/1486967048/tarball/main list", footerCopy, "COPY");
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
        grid.innerHTML = `<div class="tpl-card" style="grid-column:1/-1;"><h3>Catalog offline fallback</h3><p style="font-size:0.9rem;color:var(--ink-muted);">Run <code>npx https://api.github.com/repositories/1486967048/tarball/main list</code> in your terminal or browse <code>skills/</code> on GitHub.</p></div>`;
      }
    }

    initCinematicMotion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
