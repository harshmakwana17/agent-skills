(() => {
  "use strict";

  const REPO_URL = "https://github.com/harshmakwana17/agent-skills";
  const RAW_BASE = "https://raw.githubusercontent.com/harshmakwana17/agent-skills/main/";

  let DATA = null;
  const state = {
    query: "",
    openDomains: new Set(["ai", "seo"]),
    expandedSkills: new Set(["project-orchestrator"]),
    expandedRefFolders: new Set(),
    activeView: { type: "overview" }, // overview | all-skills | templates | workflow | faq | skill | ref | doc
    tabs: [{ id: "overview", label: "Overview", view: { type: "overview" }, pinned: true }],
    activeTabId: "overview",
    domainFilter: "all",
    skillSubtab: "doc", // doc | refs | install
    installTool: "antigravity",
    composerSelected: new Set(["project-orchestrator", "vibe-coding"]),
    composerTool: "antigravity",
    composerFilter: "",
    refCache: new Map(),
  };

  const TOOL_PATHS = {
    antigravity: { name: "Google Antigravity", proj: ".agents/skills/", global: "~/.gemini/config/skills/", win: "%USERPROFILE%\\.gemini\\config\\skills\\" },
    claude: { name: "Claude Code", proj: ".claude/skills/", global: "~/.claude/skills/", win: "%USERPROFILE%\\.claude\\skills\\" },
    cursor: { name: "Cursor", proj: ".cursor/skills/", global: "~/.cursor/skills/", win: "%USERPROFILE%\\.cursor\\skills\\" },
    codex: { name: "OpenAI Codex", proj: ".agents/skills/", global: "~/.agents/skills/", win: "%USERPROFILE%\\.agents\\skills\\" },
  };

  const FAQ_ITEMS = [
    {
      q: "What is an AI agent skill?",
      a: "An AI agent skill is a self-contained folder containing a SKILL.md file (with YAML frontmatter name, description, and metadata) plus optional references/ guides. Following the Agent Skills specification, compatible AI coding tools read these instructions to execute repeatable, domain-specific workflows safely."
    },
    {
      q: "How do you install Agent Skills in Google Antigravity, Claude Code, Cursor, or OpenAI Codex?",
      a: "Clone or download the repository, then copy only the individual <skill-name>/ folders you need (including references/) into .agents/skills/ for Google Antigravity and OpenAI Codex, .claude/skills/ for Claude Code, or .cursor/skills/ for Cursor."
    },
    {
      q: "Can I install just one skill instead of all 39?",
      a: "Yes. Every skill under skills/ is packaged independently. Selecting only the smallest skill set needed for your task avoids cluttering the agent's context window."
    },
    {
      q: "How is Agent Skills different from a single system prompt?",
      a: "A single system prompt must either stay vague or stuff every engineering discipline into every conversation. Agent Skills splits knowledge into 39 modular packages with 680 focused reference guides, explicit approval gates, 82 documentation templates, and honest evidence reporting (PASS, FAIL, BLOCKED, NOT RUN, N/A)."
    },
    {
      q: "Does installing a skill grant permissions or run scripts automatically?",
      a: "No. Skills are Markdown instructions only. They do not grant filesystem, Git, network, or cloud permissions, install dependencies, run tests automatically, or bypass tool approval prompts."
    },
    {
      q: "What do SEO, AEO, and GEO mean in this repository?",
      a: "SEO covers technical crawlability, indexing, metadata, and Core Web Vitals; AEO covers direct factual answers and structured comparisons; GEO covers consistent entity identity, verifiable facts, and optional llms.txt indexing. None guarantees rankings or AI citations."
    },
    {
      q: "Who maintains Agent Skills and is there a distribution license?",
      a: "Agent Skills is created and maintained by Harsh Makwana at github.com/harshmakwana17/agent-skills. No distribution license has been selected yet; repository access does not grant redistribution rights without maintainer approval."
    }
  ];

  // ---------- Helpers ----------
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined) continue;
      if (k === "className") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, String(v));
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function svgChev() {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 16 16");
    s.setAttribute("class", "chev");
    s.setAttribute("aria-hidden", "true");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", "M6 4l4 4-4 4");
    p.setAttribute("fill", "none");
    p.setAttribute("stroke", "currentColor");
    p.setAttribute("stroke-width", "1.6");
    p.setAttribute("stroke-linecap", "square");
    s.appendChild(p);
    return s;
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => t.classList.remove("show"), 2200);
  }

  async function copyText(txt, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(txt);
      showToast(label);
    } catch {
      const ta = el("textarea", { value: txt, style: "position:fixed;opacity:0" });
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label);
    }
  }

  function safeHref(url) {
    if (!url) return "#";
    const s = url.trim();
    if (s.startsWith("http://") || s.startsWith("https://") || s.startsWith("#")) return s;
    if (/^[a-zA-Z0-9._\/-]+$/.test(s)) return `${REPO_URL}/blob/main/${s}`;
    return "#";
  }

  // Pure DOM Markdown renderer (zero innerHTML injection)
  function appendInline(parent, text) {
    const tokenRe = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
    let last = 0;
    let m;
    while ((m = tokenRe.exec(text)) !== null) {
      if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      const tok = m[0];
      if (tok.startsWith("`")) {
        parent.appendChild(el("code", { text: tok.slice(1, -1) }));
      } else if (tok.startsWith("**")) {
        parent.appendChild(el("strong", { text: tok.slice(2, -2) }));
      } else if (tok.startsWith("[")) {
        const lm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
        if (lm) {
          parent.appendChild(el("a", {
            href: safeHref(lm[2]),
            target: lm[2].startsWith("#") ? null : "_blank",
            rel: lm[2].startsWith("#") ? null : "noopener noreferrer",
            text: lm[1]
          }));
        } else {
          parent.appendChild(document.createTextNode(tok));
        }
      }
      last = tokenRe.lastIndex;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  function renderMarkdown(md) {
    const container = el("div", { className: "md-doc" });
    const lines = (md || "").replace(/\r\n/g, "\n").split("\n");
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }

      // Fenced code block
      if (line.startsWith("```")) {
        const lang = line.slice(3).trim() || "text";
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].startsWith("```")) {
          buf.push(lines[i]);
          i++;
        }
        i++;
        const codeStr = buf.join("\n");
        const wrap = el("div", { className: "code-block-wrap" }, [
          el("div", { className: "code-block-bar" }, [
            el("span", { text: lang.toUpperCase() }),
            el("button", {
              type: "button",
              className: "mini-icon-btn",
              text: "Copy",
              onClick: () => copyText(codeStr, "Code block copied")
            })
          ]),
          el("pre", {}, el("code", { text: codeStr }))
        ]);
        container.appendChild(wrap);
        continue;
      }

      // Headings
      const hm = /^(#{1,4})\s+(.+)$/.exec(line);
      if (hm) {
        const h = el(`h${hm[1].length}`);
        appendInline(h, hm[2].trim());
        container.appendChild(h);
        i++;
        continue;
      }

      // Blockquote
      if (line.startsWith("> ")) {
        const bqLines = [];
        while (i < lines.length && lines[i].startsWith("> ")) {
          bqLines.push(lines[i].slice(2));
          i++;
        }
        const bq = el("blockquote");
        appendInline(bq, bqLines.join(" "));
        container.appendChild(bq);
        continue;
      }

      // Markdown table
      if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
        const parseRow = r => r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
        const headers = parseRow(line);
        i += 2;
        const tbl = el("table");
        const thead = el("thead");
        const thr = el("tr");
        headers.forEach(h => {
          const th = el("th");
          appendInline(th, h);
          thr.appendChild(th);
        });
        thead.appendChild(thr);
        tbl.appendChild(thead);
        const tbody = el("tbody");
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
          const tr = el("tr");
          parseRow(lines[i]).forEach(cell => {
            const td = el("td");
            appendInline(td, cell);
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
          i++;
        }
        tbl.appendChild(tbody);
        container.appendChild(tbl);
        continue;
      }

      // Lists (unordered / ordered)
      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        const isOrdered = /^\s*\d+\./.test(line);
        const list = el(isOrdered ? "ol" : "ul");
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
          const li = el("li");
          appendInline(li, lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
          list.appendChild(li);
          i++;
        }
        container.appendChild(list);
        continue;
      }

      // Horizontal rule
      if (/^---+\s*$/.test(line)) {
        container.appendChild(el("hr", { style: "border:0;border-top:1px solid var(--border);margin:18px 0" }));
        i++;
        continue;
      }

      // Paragraph
      const pLines = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>\s|\s*([-*]|\d+\.)\s|---)/.test(lines[i])) {
        pLines.push(lines[i].trim());
        i++;
      }
      const p = el("p");
      appendInline(p, pLines.join(" "));
      container.appendChild(p);
    }
    return container;
  }

  // ---------- Navigation & Tabs ----------
  function tabIdForView(view) {
    if (view.type === "skill") return `skill:${view.slug}`;
    if (view.type === "ref") return `ref:${view.slug}:${view.file}`;
    if (view.type === "doc") return `doc:${view.id}`;
    return view.type;
  }

  function labelForView(view) {
    if (view.type === "overview") return "Overview";
    if (view.type === "composer") return "Stack Composer";
    if (view.type === "all-skills") return "All Skills (39)";
    if (view.type === "templates") return "Templates (82)";
    if (view.type === "workflow") return "Workflow & Gates";
    if (view.type === "faq") return "SEO · AEO · GEO & FAQ";
    if (view.type === "skill") {
      const sk = DATA.skills.find(s => s.slug === view.slug);
      return sk ? sk.title : view.slug;
    }
    if (view.type === "ref") return view.file;
    if (view.type === "doc") {
      const d = DATA.docs.find(x => x.id === view.id);
      return d ? d.title : view.id;
    }
    return "Studio";
  }

  function navigateTo(view, opts = {}) {
    state.activeView = view;
    if (view.type === "skill") {
      const sk = DATA.skills.find(s => s.slug === view.slug);
      if (sk) {
        state.openDomains.add(sk.domain);
        state.expandedSkills.add(sk.slug);
      }
      if (!opts.keepSubtab) state.skillSubtab = "doc";
    }
    if (view.type === "ref") {
      const sk = DATA.skills.find(s => s.slug === view.slug);
      if (sk) {
        state.openDomains.add(sk.domain);
        state.expandedSkills.add(sk.slug);
        state.expandedRefFolders.add(sk.slug);
      }
    }

    const tid = tabIdForView(view);
    if (!state.tabs.some(t => t.id === tid)) {
      state.tabs.push({ id: tid, label: labelForView(view), view });
      if (state.tabs.length > 8) {
        const idx = state.tabs.findIndex(t => !t.pinned);
        if (idx !== -1) state.tabs.splice(idx, 1);
      }
    }
    state.activeTabId = tid;

    // Update rail active icon
    const railMap = {
      overview: "overview",
      composer: "composer",
      "all-skills": "all-skills",
      skill: "all-skills",
      ref: "all-skills",
      templates: "templates",
      workflow: "workflow",
      faq: "faq",
      doc: "docs",
    };
    const rTarget = railMap[view.type] || "overview";
    document.querySelectorAll(".rail-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.rail === rTarget);
    });

    // Close mobile sidebar drawer on navigation
    document.getElementById("sidebar")?.classList.remove("mobile-open");

    renderSidebar();
    renderTabs();
    renderMain();
  }

  // ---------- Render Sidebar Tree ----------
  function renderSidebar() {
    const q = state.query.trim().toLowerCase();
    const scroll = document.getElementById("sidebar-scroll");
    scroll.replaceChildren();

    // Top Quick Views
    scroll.appendChild(el("div", { className: "sidebar-section-label", text: "WORKSPACE" }));
    const quickItems = [
      { id: "overview", label: "Overview", count: "LIVE", color: "#DC2626" },
      { id: "composer", label: "Skill Stack Composer", count: "NEW", color: "#F05A24" },
      { id: "all-skills", label: "All Skills", count: String(DATA.meta.skillCount), color: "#F59E0B" },
      { id: "templates", label: "Project Templates", count: "82", color: "#FACC15" },
      { id: "workflow", label: "Workflow & Gates", count: "02", color: "#DC2626" },
      { id: "faq", label: "SEO · AEO · GEO & FAQ", count: "07", color: "#F05A24" },
    ];
    for (const qi of quickItems) {
      const isAct = state.activeView.type === qi.id;
      scroll.appendChild(el("button", {
        type: "button",
        className: `nav-item${isAct ? " active" : ""}`,
        onClick: () => navigateTo({ type: qi.id })
      }, [
        el("span", { className: "nav-item-left" }, [
          el("span", { className: "domain-sq", style: `background:${qi.color}` }),
          el("span", { className: "nav-item-label", text: qi.label })
        ]),
        el("span", { className: "count-pill", text: qi.count })
      ]));
    }

    // Domain Folders & Nested Skill Trees
    scroll.appendChild(el("div", { className: "sidebar-section-label", text: "SKILL DOMAINS (39)" }));

    let matchesTotal = 0;
    for (const dom of DATA.domains) {
      const domSkills = DATA.skills.filter(s => s.domain === dom.id).filter(s => {
        if (!q) return true;
        return (
          s.title.toLowerCase().includes(q) ||
          s.slug.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.refs.some(r => r.file.toLowerCase().includes(q) || r.title.toLowerCase().includes(q))
        );
      });
      if (q && domSkills.length === 0) continue;
      matchesTotal += domSkills.length;

      const isDomOpen = q ? true : state.openDomains.has(dom.id);
      const folder = el("div", { className: "tree-folder", "data-open": String(isDomOpen) });

      const trig = el("button", {
        type: "button",
        className: "tree-trigger",
        "aria-expanded": String(isDomOpen),
        onClick: () => {
          if (state.openDomains.has(dom.id)) state.openDomains.delete(dom.id);
          else state.openDomains.add(dom.id);
          folder.setAttribute("data-open", String(state.openDomains.has(dom.id)));
          trig.setAttribute("aria-expanded", String(state.openDomains.has(dom.id)));
        }
      }, [
        el("span", { className: "tree-trigger-left" }, [
          svgChev(),
          el("span", { className: "domain-sq", style: `background:${dom.color}` }),
          el("span", { className: "nav-item-label", text: dom.short })
        ]),
        el("span", { className: "count-pill", text: String(domSkills.length) })
      ]);

      const childrenWrap = el("div", { className: "tree-children-wrap" });
      const childrenInner = el("div", { className: "tree-children-inner" });

      for (const sk of domSkills) {
        const isSkOpen = q ? true : state.expandedSkills.has(sk.slug);
        const isSkActive =
          (state.activeView.type === "skill" && state.activeView.slug === sk.slug) ||
          (state.activeView.type === "ref" && state.activeView.slug === sk.slug);

        const skNode = el("div", { className: "skill-node", "data-expanded": String(isSkOpen) });
        const skRow = el("div", { className: `skill-row${isSkActive ? " active" : ""}` });

        const expBtn = el("button", {
          type: "button",
          className: "skill-expand-btn",
          "aria-label": `Toggle ${sk.title} files`,
          "aria-expanded": String(isSkOpen),
          onClick: e => {
            e.stopPropagation();
            if (state.expandedSkills.has(sk.slug)) state.expandedSkills.delete(sk.slug);
            else state.expandedSkills.add(sk.slug);
            const openNow = state.expandedSkills.has(sk.slug);
            skNode.setAttribute("data-expanded", String(openNow));
            expBtn.setAttribute("aria-expanded", String(openNow));
          }
        }, svgChev());

        const rowBtn = el("button", {
          type: "button",
          className: "skill-row-btn",
          onClick: () => navigateTo({ type: "skill", slug: sk.slug })
        }, [
          el("span", { className: "nav-item-label", text: sk.title })
        ]);

        const countBadge = el("span", {
          className: "count-pill",
          text: sk.refCount ? `${sk.refCount}` : "CORE"
        });

        skRow.append(expBtn, rowBtn, countBadge);
        skNode.appendChild(skRow);

        // Nested files inside skill (API-tree style: SKILL / TMPL / EVAL / SRCS / REFS)
        const skWrap = el("div", { className: "tree-children-wrap" });
        const skInner = el("div", { className: "tree-children-inner" });

        skInner.appendChild(el("button", {
          type: "button",
          className: `tree-leaf-btn${state.activeView.type === "skill" && state.activeView.slug === sk.slug ? " active" : ""}`,
          onClick: () => navigateTo({ type: "skill", slug: sk.slug })
        }, [
          el("span", { className: "nav-item-left" }, [
            el("span", { className: "method-tag skill", text: "SKILL" }),
            el("span", { className: "tree-leaf-name", text: "SKILL.md" })
          ]),
          el("span", { className: "count-pill", text: `v${sk.version}` })
        ]));

        const keyRefs = sk.refs.filter(r => ["TMPL", "EVAL", "SRCS"].includes(r.kind));
        const otherRefs = sk.refs.filter(r => r.kind === "REF");

        for (const r of keyRefs) {
          const isRAct = state.activeView.type === "ref" && state.activeView.slug === sk.slug && state.activeView.file === r.file;
          skInner.appendChild(el("button", {
            type: "button",
            className: `tree-leaf-btn${isRAct ? " active" : ""}`,
            onClick: () => navigateTo({ type: "ref", slug: sk.slug, file: r.file })
          }, [
            el("span", { className: "nav-item-left" }, [
              el("span", { className: `method-tag ${r.kind.toLowerCase()}`, text: r.kind }),
              el("span", { className: "tree-leaf-name", text: r.file })
            ])
          ]));
        }

        if (otherRefs.length > 0) {
          const matchingOther = q
            ? otherRefs.filter(r => r.file.toLowerCase().includes(q) || r.title.toLowerCase().includes(q))
            : otherRefs;
          const refsToShow = matchingOther.length ? matchingOther : otherRefs;
          const isRefOpen = q && matchingOther.length > 0 ? true : state.expandedRefFolders.has(sk.slug);

          const subF = el("div", { className: "sub-folder", "data-open": String(isRefOpen) });
          const subBtn = el("button", {
            type: "button",
            className: "sub-folder-btn",
            "aria-expanded": String(isRefOpen),
            onClick: () => {
              if (state.expandedRefFolders.has(sk.slug)) state.expandedRefFolders.delete(sk.slug);
              else state.expandedRefFolders.add(sk.slug);
              const openNow = state.expandedRefFolders.has(sk.slug);
              subF.setAttribute("data-open", String(openNow));
              subBtn.setAttribute("aria-expanded", String(openNow));
            }
          }, [
            el("span", { className: "nav-item-left" }, [
              svgChev(),
              el("span", { text: `references/ (${otherRefs.length})` })
            ])
          ]);

          const subWrap = el("div", { className: "tree-children-wrap" });
          const subInner = el("div", { className: "tree-children-inner" });
          for (const r of refsToShow) {
            const isRAct = state.activeView.type === "ref" && state.activeView.slug === sk.slug && state.activeView.file === r.file;
            subInner.appendChild(el("button", {
              type: "button",
              className: `tree-leaf-btn${isRAct ? " active" : ""}`,
              onClick: () => navigateTo({ type: "ref", slug: sk.slug, file: r.file })
            }, [
              el("span", { className: "nav-item-left" }, [
                el("span", { className: "method-tag ref", text: "REF" }),
                el("span", { className: "tree-leaf-name", text: r.file })
              ])
            ]));
          }
          subWrap.appendChild(subInner);
          subF.append(subBtn, subWrap);
          skInner.appendChild(subF);
        }

        skWrap.appendChild(skInner);
        skNode.appendChild(skWrap);
        childrenInner.appendChild(skNode);
      }

      childrenWrap.appendChild(childrenInner);
      folder.append(trig, childrenWrap);
      scroll.appendChild(folder);
    }

    if (q && matchesTotal === 0) {
      scroll.appendChild(el("div", {
        style: "padding:14px 10px;font-family:var(--font-mono);font-size:12px;color:var(--text-muted);",
        text: `No skills or refs matching "${state.query}".`
      }));
    }

    // Core Docs Folder
    scroll.appendChild(el("div", { className: "sidebar-section-label", text: "DOCUMENTATION (9)" }));
    for (const d of DATA.docs) {
      const isAct = state.activeView.type === "doc" && state.activeView.id === d.id;
      scroll.appendChild(el("button", {
        type: "button",
        className: `nav-item${isAct ? " active" : ""}`,
        onClick: () => navigateTo({ type: "doc", id: d.id })
      }, [
        el("span", { className: "nav-item-left" }, [
          el("span", { className: "method-tag ref", text: "DOC" }),
          el("span", { className: "nav-item-label", text: d.title })
        ])
      ]));
    }
  }

  // ---------- Render IDE Tab Strip ----------
  function renderTabs() {
    const bar = document.getElementById("editor-tabs");
    bar.replaceChildren();
    for (const tab of state.tabs) {
      const tBtn = el("button", {
        type: "button",
        className: `etab${tab.id === state.activeTabId ? " active" : ""}`,
        onClick: () => navigateTo(tab.view, { keepSubtab: true })
      }, [
        el("span", { text: tab.label }),
        tab.pinned ? null : el("span", {
          className: "etab-close",
          title: "Close tab",
          text: "×",
          onClick: e => {
            e.stopPropagation();
            const idx = state.tabs.findIndex(x => x.id === tab.id);
            if (idx !== -1) state.tabs.splice(idx, 1);
            if (state.activeTabId === tab.id) {
              const fallback = state.tabs[Math.max(0, idx - 1)] || state.tabs[0];
              navigateTo(fallback.view);
            } else {
              renderTabs();
            }
          }
        })
      ]);
      bar.appendChild(tBtn);
    }
  }

  // ---------- Render Main Workspace Views ----------
  function renderMain() {
    const container = document.getElementById("main-scroll");
    container.scrollTop = 0;
    const stage = el("div", { className: "view-stage" });

    const v = state.activeView;
    if (v.type === "overview") renderOverview(stage);
    else if (v.type === "composer") renderComposer(stage);
    else if (v.type === "all-skills") renderAllSkills(stage);
    else if (v.type === "templates") renderTemplates(stage);
    else if (v.type === "workflow") renderWorkflow(stage);
    else if (v.type === "faq") renderFaqSection(stage);
    else if (v.type === "skill") renderSkillInspector(stage, v.slug);
    else if (v.type === "ref") renderRefInspector(stage, v.slug, v.file);
    else if (v.type === "doc") renderDocInspector(stage, v.id);

    container.replaceChildren(stage);
  }

  function renderComposer(stage) {
    const PRESETS = {
      saas: ["project-orchestrator", "saas-development", "authentication-authorization", "software-testing", "security-audit"],
      webflow: ["project-orchestrator", "ui-ux-design", "client-first-development", "webflow-development", "responsive-design"],
      seo: ["technical-seo", "content-copywriting", "performance-optimization", "accessibility-audit"],
      release: ["code-review", "software-testing", "security-audit", "git-github", "deployment-devops"],
    };

    const sec = el("section", { className: "sec-block" }, [
      el("div", { className: "sec-kicker", text: "[ SKILL STACK COMPOSER · LIVE LOADOUT BUILDER ]" }),
      el("h1", { className: "sec-title", text: "Compose your custom skill bundle & auto-generate CLI + Prompt" }),
    ]);

    const presetRow = el("div", { className: "subtabs", style: "border-top:none;padding-top:0;margin-bottom:14px" });
    [
      ["saas", "Preset: SaaS Launch"],
      ["webflow", "Preset: Webflow + Client-First"],
      ["seo", "Preset: SEO / AEO / GEO Audit"],
      ["release", "Preset: Release Gate"],
    ].forEach(([key, label]) => {
      presetRow.appendChild(el("button", {
        type: "button",
        className: "subtab",
        text: label,
        onClick: () => {
          state.composerSelected = new Set(PRESETS[key]);
          renderMain();
          showToast(`Loaded ${label}`);
        }
      }));
    });

    const toolTabs = el("div", { className: "subtabs", style: "border-top:none;padding-top:0;margin-bottom:14px" });
    for (const [k, info] of Object.entries(TOOL_PATHS)) {
      toolTabs.appendChild(el("button", {
        type: "button",
        className: `subtab${state.composerTool === k ? " active" : ""}`,
        text: info.name,
        onClick: () => { state.composerTool = k; renderMain(); }
      }));
    }

    const picked = DATA.skills.filter(s => state.composerSelected.has(s.slug));
    const totalRefs = picked.reduce((a, b) => a + (b.refCount || 0), 0);
    const slugs = picked.length ? picked.map(s => s.slug) : ["project-orchestrator"];
    const cliCmd = `npx @harshmakwana17/agent-skills add ${slugs.join(" ")} --tool ${state.composerTool}`;
    const masterPrompt = `Use ${slugs.join(", ")} for this task.\nInspect existing docs first, ask only missing consequential decisions, populate applicable baseline worksheets, and wait for my explicit approval before writing code or running Git/external actions.\nReport verification checks as PASS, FAIL, BLOCKED, NOT RUN, or N/A.`;

    const stats = el("div", { className: "card-grid-3", style: "margin-bottom:14px" }, [
      buildMiniCard("LOADOUT", `${picked.length} Skills`, "Selected packages", "var(--red)"),
      buildMiniCard("COVERAGE", `${totalRefs} Refs`, "Specialist reference guides", "var(--orange)"),
      buildMiniCard("TARGET", TOOL_PATHS[state.composerTool].proj, TOOL_PATHS[state.composerTool].name, "var(--yellow)"),
    ]);

    const cliBox = el("div", { className: "code-block-wrap" }, [
      el("div", { className: "code-block-bar" }, [
        el("span", { text: "1-COMMAND CLI INSTALL" }),
        el("button", { type: "button", className: "mini-icon-btn", text: "Copy CLI", onClick: () => copyText(cliCmd, "CLI command copied") })
      ]),
      el("pre", {}, el("code", { text: cliCmd }))
    ]);

    const promptBox = el("div", { className: "code-block-wrap" }, [
      el("div", { className: "code-block-bar" }, [
        el("span", { text: "GENERATED MASTER AGENT PROMPT" }),
        el("button", { type: "button", className: "mini-icon-btn", text: "Copy Prompt", onClick: () => copyText(masterPrompt, "Master prompt copied") })
      ]),
      el("pre", {}, el("code", { text: masterPrompt }))
    ]);

    const pickerGrid = el("div", { className: "card-grid-2", style: "margin-top:16px" });
    for (const sk of DATA.skills) {
      const on = state.composerSelected.has(sk.slug);
      pickerGrid.appendChild(el("button", {
        type: "button",
        className: "tcard clickable",
        style: on ? `border-color:${sk.color};border-top:2px solid ${sk.color};background:var(--bg-active)` : "",
        onClick: () => {
          if (state.composerSelected.has(sk.slug)) state.composerSelected.delete(sk.slug);
          else state.composerSelected.add(sk.slug);
          renderMain();
        }
      }, [
        el("div", { className: "tcard-top" }, [
          el("span", { className: "tcard-tag", style: `color:${on ? sk.color : "var(--text-muted)"}`, text: on ? "[ ✓ SELECTED ]" : "[ + ADD ]" }),
          el("span", { className: "tcard-badge", text: `v${sk.version} · ${sk.refCount || 0}r` })
        ]),
        el("div", { className: "tcard-title", text: sk.title })
      ]));
    }

    sec.append(presetRow, toolTabs, stats, cliBox, promptBox, pickerGrid);
    stage.appendChild(sec);
  }

  function renderOverview(stage) {
    // 1. Industrial Telemetry Hero + Interactive Breakdown
    const hero = el("section", { className: "telemetry-hero" });

    const dots = el("div", { className: "pixel-dots" }, [
      el("span"), el("span"), el("span"), el("span"), el("span"),
      el("span", { className: "hot-1" }), el("span", { className: "hot-2" }),
      el("span", { className: "hot-3" }), el("span", { className: "hot-4" })
    ]);
    hero.appendChild(el("div", { className: "telemetry-strip" }, [
      dots,
      el("span", { text: "CANONICAL REPOSITORY · HARSH MAKWANA" })
    ]));

    const leftHero = el("div", {}, [
      el("h1", { className: "hero-title", text: "AGENT SKILLS" }),
      el("p", {
        className: "hero-sub",
        text: "A documentation-first library of 39 portable SKILL.md packages, 680 specialist reference guides, and 82 project templates for Google Antigravity, Claude Code, Cursor, and OpenAI Codex."
      })
    ]);

    const rightHero = el("div", { className: "bracket-stats" }, [
      el("div", { className: "bracket-row" }, [el("span", { className: "lbl", text: "Skills:" }), el("span", { className: "val", text: "39" })]),
      el("div", { className: "bracket-row" }, [el("span", { className: "lbl", text: "Ref Guides:" }), el("span", { className: "val", text: "680" })]),
      el("div", { className: "bracket-row" }, [el("span", { className: "lbl", text: "Templates:" }), el("span", { className: "val", text: "82" })]),
      el("div", { className: "bracket-row" }, [el("span", { className: "lbl", text: "AI Tools:" }), el("span", { className: "val", text: "4+" })]),
    ]);

    hero.appendChild(el("div", { className: "hero-grid" }, [leftHero, rightHero]));

    // Interactive Breakdown Chart + Smooth Animated Dropdown Filter
    const breakdown = el("div", { className: "breakdown-box" });
    const dropWrap = el("div", { className: "dropdown-wrap" });
    const activeDomObj = DATA.domains.find(d => d.id === state.domainFilter);
    const dropBtn = el("button", {
      type: "button",
      className: "dropdown-btn",
      "aria-expanded": "false",
      onClick: e => {
        e.stopPropagation();
        const open = !dropMenu.classList.contains("open");
        dropMenu.classList.toggle("open", open);
        dropBtn.setAttribute("aria-expanded", String(open));
      }
    }, [
      el("span", { text: `Domain: ${activeDomObj ? activeDomObj.short : "All (39)"}` }),
      el("span", { className: "caret", text: "▾" })
    ]);

    const dropMenu = el("div", { className: "dropdown-menu" });
    const filterOpts = [{ id: "all", label: "All Domains (39)" }, ...DATA.domains.map(d => ({ id: d.id, label: `${d.num} · ${d.short}` }))];
    for (const opt of filterOpts) {
      dropMenu.appendChild(el("button", {
        type: "button",
        className: `dropdown-opt${state.domainFilter === opt.id ? " selected" : ""}`,
        onClick: () => {
          state.domainFilter = opt.id;
          renderMain();
        }
      }, [
        el("span", { text: opt.label }),
        state.domainFilter === opt.id ? el("span", { style: "color:var(--yellow)", text: "✓" }) : null
      ]));
    }
    dropWrap.append(dropBtn, dropMenu);

    breakdown.appendChild(el("div", { className: "breakdown-head" }, [
      el("span", { className: "breakdown-title", text: "SKILL COVERAGE BREAKDOWN (CLICK ANY BAR TO INSPECT)" }),
      dropWrap
    ]));

    breakdown.appendChild(el("div", { className: "chart-legend" }, [
      el("span", { className: "legend-chip" }, [el("i", { style: "background:var(--red)" }), "AI & Search/SEO"]),
      el("span", { className: "legend-chip" }, [el("i", { style: "background:var(--orange)" }), "Product & Engineering"]),
      el("span", { className: "legend-chip" }, [el("i", { style: "background:var(--amber)" }), "Design & Webflow"]),
      el("span", { className: "legend-chip" }, [el("i", { style: "background:var(--yellow)" }), "Quality, Security & Ops"]),
    ]));

    const hoverBar = el("div", { className: "chart-hover-bar" }, [
      el("span", { text: "Hover or click any of the 39 skill bars above to inspect SKILL.md" }),
      el("span", { style: "color:var(--amber)", text: "680 TOTAL REFS" })
    ]);

    const barsCanvas = el("div", { className: "bars-canvas" });
    const maxRefs = Math.max(...DATA.skills.map(s => s.refCount || 6));
    DATA.skills.forEach((sk, idx) => {
      const pct = Math.max(20, Math.round(((sk.refCount || 8) / maxRefs) * 100));
      const dimmed = state.domainFilter !== "all" && sk.domain !== state.domainFilter;
      const btn = el("button", {
        type: "button",
        className: `tbar${dimmed ? " dimmed" : ""}`,
        title: `${sk.title} (v${sk.version} · ${sk.refCount} refs)`,
        onMouseenter: () => {
          hoverBar.replaceChildren(
            el("span", {}, ["[ ", el("strong", { text: sk.title }), ` ] · v${sk.version} · ${sk.refCount} reference guides`]),
            el("span", { style: `color:${sk.color}`, text: "CLICK TO OPEN ↗" })
          );
        },
        onClick: () => navigateTo({ type: "skill", slug: sk.slug })
      }, [
        el("span", { className: "tbar-seg r", style: `height:${Math.round(pct * 0.28)}%` }),
        el("span", { className: "tbar-seg o", style: `height:${Math.round(pct * 0.26)}%` }),
        el("span", { className: "tbar-seg a", style: `height:${Math.round(pct * 0.24)}%` }),
        el("span", { className: "tbar-seg y", style: `height:${Math.round(pct * 0.22)}%` }),
      ]);
      barsCanvas.appendChild(btn);
    });

    breakdown.append(barsCanvas, hoverBar);
    hero.appendChild(breakdown);
    stage.appendChild(hero);

    // 2. What It Does & Comparison Matrix
    const cmpSec = el("section", { className: "sec-block" }, [
      el("div", { className: "sec-kicker", text: "[ WHAT IT DOES & COMPARISON ]" }),
      el("h2", { className: "sec-title", text: "Why use Agent Skills instead of ad-hoc prompts?" }),
      el("p", {
        style: "margin:0 0 14px;font-size:13.5px;color:var(--text-secondary)",
        text: "Copy only the skill folders you need into your AI coding tool so agents follow domain rules, stop at human approval gates, and report honest PASS / FAIL / BLOCKED / NOT RUN evidence."
      })
    ]);

    const cmpRows = [
      ["Capability", "Ad-Hoc Prompts", "Single Rules File", "Agent Skills Library"],
      ["Domain depth", "Short, lost between chats", "Bloats every conversation", "Modular: 39 skills · 680 reference guides"],
      ["Approval safety", "Jumps straight into code", "Hard to enforce per task", "Explicit owner sign-off gates before edits"],
      ["Portability", "Locked in chat history", "Tied to one IDE or tool", "Google Antigravity · Claude Code · Cursor · Codex"],
      ["Docs baseline", "Rarely consistent", "Usually missing", "82 worksheets mapped via manifest.json"],
      ["Verification", "Assumes tests passed", "No reporting contract", "Distinct PASS · FAIL · BLOCKED · NOT RUN"],
    ];
    const cmpGrid = el("div", { className: "cmp-table" });
    cmpRows.forEach((r, idx) => {
      cmpGrid.appendChild(el("div", { className: `cmp-row${idx === 0 ? " head" : ""}` }, r.map(c => el("span", { className: "cmp-cell", text: c }))));
    });
    cmpSec.appendChild(cmpGrid);
    stage.appendChild(cmpSec);

    // 3. 4-Step How It Works
    const howSec = el("section", { className: "sec-block" }, [
      el("div", { className: "sec-kicker", text: "[ HOW IT WORKS ]" }),
      el("h2", { className: "sec-title", text: "4-Step Execution Pipeline" }),
      el("div", { className: "card-grid-4" }, [
        buildMiniCard("STEP 01", "Select & Install", "Copy only the skill folders needed into .agents/skills/ or .claude/skills/.", "var(--red)"),
        buildMiniCard("STEP 02", "Load Rules", "Agent reads SKILL.md metadata, exclusions & relevant references/*.md.", "var(--orange)"),
        buildMiniCard("STEP 03", "Approval Gates", "Asks missing decisions, drafts plan & waits for explicit owner sign-off.", "var(--amber)"),
        buildMiniCard("STEP 04", "Verified Delivery", "Runs scoped changes and reports honest PASS / FAIL / BLOCKED status.", "var(--yellow)"),
      ])
    ]);
    stage.appendChild(howSec);

    // 4. Interactive Quick Start Switcher
    const qsSec = el("section", { className: "sec-block" }, [
      el("div", { className: "sec-kicker", text: "[ QUICK START ]" }),
      el("h2", { className: "sec-title", text: "Install in under 60 seconds" })
    ]);
    const toolTabs = el("div", { className: "subtabs", style: "border-top:none;padding-top:0;margin-bottom:12px" });
    for (const [k, info] of Object.entries(TOOL_PATHS)) {
      toolTabs.appendChild(el("button", {
        type: "button",
        className: `subtab${state.installTool === k ? " active" : ""}`,
        text: info.name,
        onClick: () => { state.installTool = k; renderMain(); }
      }));
    }
    const tp = TOOL_PATHS[state.installTool];
    const cmd = `git clone ${REPO_URL}.git\nmkdir -p my-project/${tp.proj}\ncp -r agent-skills/skills/project-orchestrator agent-skills/skills/vibe-coding my-project/${tp.proj}`;
    qsSec.append(
      toolTabs,
      el("div", { className: "code-block-wrap" }, [
        el("div", { className: "code-block-bar" }, [
          el("span", { text: `${tp.name.toUpperCase()} · PROJECT: ${tp.proj} · GLOBAL: ${tp.global}` }),
          el("button", { type: "button", className: "mini-icon-btn", text: "Copy Commands", onClick: () => copyText(cmd, `${tp.name} install commands copied`) })
        ]),
        el("pre", {}, el("code", { text: cmd }))
      ])
    );
    stage.appendChild(qsSec);

    // 5. Smooth Animated FAQ Section
    renderFaqSection(stage);
  }

  function buildMiniCard(tag, title, desc, color) {
    return el("div", { className: "tcard", style: `border-top:2px solid ${color}` }, [
      el("div", { className: "tcard-top" }, el("span", { className: "tcard-tag", style: `color:${color}`, text: `[ ${tag} ]` })),
      el("h3", { className: "tcard-title", text: title }),
      el("p", { className: "tcard-desc", text: desc })
    ]);
  }

  function renderAllSkills(stage) {
    const head = el("section", { className: "sec-block" }, [
      el("div", { className: "sec-kicker", text: "[ SKILL CATALOG · 39 PACKAGES · 680 REFERENCES ]" }),
      el("h2", { className: "sec-title", text: "Click any skill to open its SKILL.md, references & install prompt" })
    ]);

    for (const dom of DATA.domains) {
      const domSkills = DATA.skills.filter(s => s.domain === dom.id);
      head.appendChild(el("h3", {
        style: `margin:20px 0 10px;font-family:var(--font-mono);font-size:13px;color:${dom.color};letter-spacing:0.06em`,
        text: `[ DOMAIN ${dom.num} ] ${dom.name.toUpperCase()} (${domSkills.length})`
      }));

      const grid = el("div", { className: "card-grid-2" });
      for (const sk of domSkills) {
        grid.appendChild(el("button", {
          type: "button",
          className: "tcard clickable",
          style: `border-top:2px solid ${sk.color}`,
          onClick: () => navigateTo({ type: "skill", slug: sk.slug })
        }, [
          el("div", { className: "tcard-top" }, [
            el("span", { className: "tcard-tag", style: `color:${sk.color}`, text: dom.short.toUpperCase() }),
            el("span", { className: "tcard-badge", text: `v${sk.version} · ${sk.refCount ? `${sk.refCount} REFS` : "CORE"}` })
          ]),
          el("h4", { className: "tcard-title", text: sk.title }),
          el("p", { className: "tcard-desc", text: sk.description })
        ]));
      }
      head.appendChild(grid);
    }
    stage.appendChild(head);
  }

  function renderSkillInspector(stage, slug) {
    const sk = DATA.skills.find(s => s.slug === slug);
    if (!sk) return;
    const dom = DATA.domains.find(d => d.id === sk.domain);

    const head = el("section", { className: "inspector-head", style: `border-top:3px solid ${sk.color}` });
    const promptTxt = `Use ${sk.slug} for this task.\nInspect existing docs and constraints first, ask only missing consequential decisions, propose a scoped plan, and wait for my explicit approval before editing code or running external actions.`;
    const tp = TOOL_PATHS[state.installTool];
    const installCmd = `cp -r agent-skills/skills/${sk.slug} my-project/${tp.proj}`;

    head.appendChild(el("div", { className: "inspector-top" }, [
      el("div", {}, [
        el("div", { className: "tcard-tag", style: `color:${sk.color}`, text: `[ DOMAIN ${dom.num} · ${dom.short.toUpperCase()} · v${sk.version} · ${sk.refCount || 0} REFS ]` }),
        el("h1", { className: "inspector-title", text: sk.title }),
        el("p", { style: "margin:0;color:var(--text-secondary);font-size:13.5px;max-width:640px", text: sk.description })
      ]),
      el("div", { className: "inspector-actions" }, [
        el("button", { type: "button", className: "top-btn accent", text: "Copy Activation Prompt", onClick: () => copyText(promptTxt, `${sk.title} prompt copied`) }),
        el("button", { type: "button", className: "top-btn", text: "Copy Install Cmd", onClick: () => copyText(installCmd, `Install command copied`) }),
        el("a", { className: "top-btn", href: `${REPO_URL}/blob/main/${sk.path}`, target: "_blank", rel: "noopener noreferrer", text: "GitHub ↗" })
      ])
    ]));

    const subtabs = el("div", { className: "subtabs" }, [
      el("button", { type: "button", className: `subtab${state.skillSubtab === "doc" ? " active" : ""}`, text: "SKILL.md", onClick: () => { state.skillSubtab = "doc"; renderMain(); } }),
      el("button", { type: "button", className: `subtab${state.skillSubtab === "refs" ? " active" : ""}`, text: `References (${sk.refCount})`, onClick: () => { state.skillSubtab = "refs"; renderMain(); } }),
      el("button", { type: "button", className: `subtab${state.skillSubtab === "install" ? " active" : ""}`, text: "Install & Prompt", onClick: () => { state.skillSubtab = "install"; renderMain(); } }),
    ]);
    head.appendChild(subtabs);
    stage.appendChild(head);

    if (state.skillSubtab === "doc") {
      stage.appendChild(renderMarkdown(sk.markdown));
    } else if (state.skillSubtab === "refs") {
      const box = el("section", { className: "sec-block" });
      if (sk.refs.length === 0) {
        box.appendChild(el("p", { style: "margin:0;color:var(--text-secondary)", text: "This standalone core skill keeps all instructions inside SKILL.md." }));
      } else {
        box.appendChild(el("div", { className: "sec-kicker", text: `[ ${sk.refs.length} REFERENCE FILES IN skills/${sk.slug}/references/ ]` }));
        const grid = el("div", { className: "card-grid-2" });
        for (const r of sk.refs) {
          grid.appendChild(el("button", {
            type: "button",
            className: "tcard clickable",
            onClick: () => navigateTo({ type: "ref", slug: sk.slug, file: r.file })
          }, [
            el("div", { className: "tcard-top" }, [
              el("span", { className: `method-tag ${r.kind.toLowerCase()}`, text: r.kind }),
              el("span", { className: "count-pill", text: "OPEN ↗" })
            ]),
            el("div", { style: "font-weight:700;font-size:14px;color:var(--text-primary);margin-bottom:3px", text: r.title }),
            el("div", { style: "font-family:var(--font-mono);font-size:11.5px;color:var(--text-muted)", text: r.file })
          ]));
        }
        box.appendChild(grid);
      }
      stage.appendChild(box);
    } else {
      const ins = el("section", { className: "sec-block" }, [
        el("div", { className: "sec-kicker", text: "[ INSTALL & ACTIVATION ]" }),
        el("h2", { className: "sec-title", text: `Use ${sk.title} in your project` }),
        el("div", { className: "code-block-wrap" }, [
          el("div", { className: "code-block-bar" }, [
            el("span", { text: "SHELL COPY COMMANDS (ALL 4 TOOLS)" }),
            el("button", {
              type: "button",
              className: "mini-icon-btn",
              text: "Copy",
              onClick: () => copyText(
                Object.values(TOOL_PATHS).map(t => `# ${t.name}\ncp -r agent-skills/skills/${sk.slug} my-project/${t.proj}`).join("\n\n"),
                "Commands copied"
              )
            })
          ]),
          el("pre", {}, el("code", {
            text: Object.values(TOOL_PATHS).map(t => `# ${t.name}\ncp -r agent-skills/skills/${sk.slug} my-project/${t.proj}`).join("\n\n")
          }))
        ]),
        el("div", { className: "code-block-wrap" }, [
          el("div", { className: "code-block-bar" }, [
            el("span", { text: "READY-TO-PASTE AGENT PROMPT" }),
            el("button", { type: "button", className: "mini-icon-btn", text: "Copy Prompt", onClick: () => copyText(promptTxt, "Activation prompt copied") })
          ]),
          el("pre", {}, el("code", { text: promptTxt }))
        ])
      ]);
      stage.appendChild(ins);
    }
  }

  async function renderRefInspector(stage, slug, file) {
    const sk = DATA.skills.find(s => s.slug === slug);
    const refObj = sk?.refs.find(r => r.file === file);
    const relPath = `skills/${slug}/references/${file}`;

    const head = el("section", { className: "inspector-head" }, [
      el("div", { className: "inspector-top" }, [
        el("div", {}, [
          el("div", { className: "tcard-tag", style: `color:${sk?.color || "var(--amber)"}`, text: `[ ${sk?.title || slug} · ${refObj?.kind || "REF"} ]` }),
          el("h1", { className: "inspector-title", text: refObj?.title || file }),
          el("div", { style: "font-family:var(--font-mono);font-size:12px;color:var(--text-muted)", text: relPath })
        ]),
        el("div", { className: "inspector-actions" }, [
          el("button", { type: "button", className: "top-btn", text: "← Back to Skill", onClick: () => navigateTo({ type: "skill", slug }) }),
          el("a", { className: "top-btn accent", href: `${REPO_URL}/blob/main/${relPath}`, target: "_blank", rel: "noopener noreferrer", text: "Open on GitHub ↗" })
        ])
      ])
    ]);
    stage.appendChild(head);

    const bodySlot = el("div", { className: "md-doc", text: "Loading reference document..." });
    stage.appendChild(bodySlot);

    if (state.refCache.has(relPath)) {
      bodySlot.replaceWith(renderMarkdown(state.refCache.get(relPath)));
      return;
    }

    let md = null;
    for (const url of [`../${relPath}`, `${RAW_BASE}${relPath}`]) {
      try {
        const res = await fetch(url);
        if (res.ok) { md = await res.text(); break; }
      } catch { /* try next */ }
    }

    if (md !== null) {
      state.refCache.set(relPath, md);
      bodySlot.replaceWith(renderMarkdown(md));
    } else {
      bodySlot.replaceChildren(
        el("p", { text: "Direct file preview is unavailable in offline single-file mode." }),
        el("a", { className: "top-btn accent", href: `${REPO_URL}/blob/main/${relPath}`, target: "_blank", rel: "noopener noreferrer", text: `Read ${file} on GitHub ↗` })
      );
    }
  }

  function renderDocInspector(stage, id) {
    const doc = DATA.docs.find(d => d.id === id);
    if (!doc) return;
    stage.appendChild(el("section", { className: "inspector-head" }, [
      el("div", { className: "inspector-top" }, [
        el("div", {}, [
          el("div", { className: "tcard-tag", style: "color:var(--amber)", text: `[ REPOSITORY DOC · ${doc.path} ]` }),
          el("h1", { className: "inspector-title", text: doc.title })
        ]),
        el("a", { className: "top-btn accent", href: `${REPO_URL}/blob/main/${doc.path}`, target: "_blank", rel: "noopener noreferrer", text: "Open on GitHub ↗" })
      ])
    ]));
    stage.appendChild(renderMarkdown(doc.markdown));
  }

  function renderTemplates(stage) {
    const sec = el("section", { className: "sec-block" }, [
      el("div", { className: "sec-kicker", text: `[ PROJECT DOCUMENTATION TEMPLATES · v${DATA.templates.version} ]` }),
      el("h2", { className: "sec-title", text: "76 Baseline Worksheets + 6 Supplementary Templates" }),
      el("p", { style: "margin:0 0 16px;font-size:13.5px;color:var(--text-secondary)", text: "Mapped in templates/project-template/manifest.json. Expand any category below for smooth inspection and direct GitHub links." })
    ]);

    const groups = new Map();
    for (const entry of DATA.templates.entries) {
      const cat = entry.template_path.split("/")[0];
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(entry);
    }

    const catLabels = {
      root: "Root Project Records",
      planning: "Planning & Requirements",
      design: "Design & Experience",
      "content-and-seo": "Content & SEO",
      coding: "Engineering & Integrations",
      "testing-and-launch": "Testing, Release & Operations",
      "agent-system": "Agent Configuration & Context",
    };

    const accGroup = el("div", { className: "accordion-group" });
    let first = true;
    for (const [cat, items] of groups.entries()) {
      const det = el("details", { className: "smooth-acc", open: first ? "" : null }, [
        el("summary", { text: `[ ${String(items.length).padStart(2, "0")} ] ${catLabels[cat] || cat}` }),
        el("div", { className: "acc-body" }, [
          el("ul", { style: "margin:6px 0 0;padding-left:18px" }, items.map(it => el("li", {}, [
            el("a", {
              href: `${REPO_URL}/blob/main/templates/project-template/${it.template_path}`,
              target: "_blank",
              rel: "noopener noreferrer",
              text: it.recommended_path
            }),
            el("span", { style: "font-family:var(--font-mono);font-size:11.5px;color:var(--text-muted)", text: ` — ${it.template_path}` })
          ])))
        ])
      ]);
      accGroup.appendChild(det);
      first = false;
    }

    accGroup.appendChild(el("details", { className: "smooth-acc" }, [
      el("summary", { text: `[ +${DATA.templates.additional.length} ] Supplementary Worksheets` }),
      el("div", { className: "acc-body" }, [
        el("ul", { style: "margin:6px 0 0;padding-left:18px" }, DATA.templates.additional.map(it => el("li", {}, [
          el("a", {
            href: `${REPO_URL}/blob/main/templates/project-template/${it.template_path}`,
            target: "_blank",
            rel: "noopener noreferrer",
            text: it.id
          }),
          el("span", { style: "font-family:var(--font-mono);font-size:11.5px;color:var(--text-muted)", text: ` — ${it.template_path}` })
        ])))
      ])
    ]));

    sec.appendChild(accGroup);
    stage.appendChild(sec);
  }

  function renderWorkflow(stage) {
    const stages = [
      { n: "01", title: "Idea & Discovery", color: "var(--red)", desc: "Project Orchestrator inspects existing docs and asks only missing consequential decisions." },
      { n: "02", title: "Baseline Docs (76)", color: "var(--orange)", desc: "Populate applicable worksheets from templates/project-template/ without overwriting accepted files." },
      { n: "GATE 1", title: "Owner Sign-Off Gate", color: "var(--red)", desc: "Execution stops before scaffolding, dependency install, or coding until the owner explicitly approves exact revisions." },
      { n: "03", title: "Route Specialist Skills", color: "var(--amber)", desc: "Select the smallest useful skill set (frontend, backend, SaaS, Webflow, UI/UX, SEO) for authorized tasks." },
      { n: "04", title: "Scoped Implementation", color: "var(--orange)", desc: "Build incrementally against approved baseline docs and record material changes via CHANGE-REQUEST.md." },
      { n: "05", title: "Evidence Verification", color: "var(--yellow)", desc: "Verify against acceptance criteria and report PASS, FAIL, BLOCKED, NOT RUN, and N/A honestly." },
      { n: "GATE 2", title: "Release Authorization Gate", color: "var(--yellow)", desc: "Git commits, pushes, merges, deployments, and public releases require separate explicit authorization." },
    ];

    const sec = el("section", { className: "sec-block" }, [
      el("div", { className: "sec-kicker", text: "[ APPROVAL-GATED LIFECYCLE ]" }),
      el("h2", { className: "sec-title", text: "Two human approval gates keep every AI agent inside scope" }),
      el("div", { className: "card-grid-2" }, stages.map(s => buildMiniCard(s.n, s.title, s.desc, s.color)))
    ]);
    stage.appendChild(sec);
  }

  function renderFaqSection(stage) {
    const sec = el("section", { className: "sec-block", id: "faq-accordion" });
    const toggleBtn = el("button", {
      type: "button",
      className: "top-btn",
      "data-toggle-all": "true",
      "aria-expanded": "false",
      onClick: () => {
        const expand = toggleBtn.getAttribute("aria-expanded") !== "true";
        sec.querySelectorAll("details.smooth-acc").forEach(d => { d.open = expand; });
        toggleBtn.setAttribute("aria-expanded", String(expand));
      }
    }, [
      el("span", { className: "lbl-expand", text: "Expand all" }),
      el("span", { className: "lbl-collapse", text: "Collapse all" })
    ]);

    sec.appendChild(el("div", { className: "accordion-head" }, [
      el("div", {}, [
        el("div", { className: "sec-kicker", text: "[ SEO · AEO · GEO · FAQ ]" }),
        el("h2", { className: "sec-title", style: "margin:0", text: "Frequently Asked Questions" })
      ]),
      toggleBtn
    ]));

    const acc = el("div", { className: "accordion-group" });
    FAQ_ITEMS.forEach((item, idx) => {
      const det = el("details", { className: "smooth-acc", open: idx === 0 ? "" : null }, [
        el("summary", { text: item.q }),
        el("div", { className: "acc-body", text: item.a })
      ]);
      det.addEventListener("toggle", () => {
        const allOpen = Array.from(acc.querySelectorAll("details.smooth-acc")).every(d => d.open);
        toggleBtn.setAttribute("aria-expanded", String(allOpen));
      });
      acc.appendChild(det);
    });
    sec.appendChild(acc);
    stage.appendChild(sec);
  }

  // ---------- Boot & Event Wiring ----------
  async function boot() {
    if (window.__STUDIO_DATA__) {
      DATA = window.__STUDIO_DATA__;
    } else {
      const res = await fetch("./explorer-data.json");
      DATA = await res.json();
    }

    // Search input
    const searchInput = document.getElementById("sidebar-search");
    searchInput.addEventListener("input", e => {
      state.query = e.target.value;
      renderSidebar();
    });

    // Cmd/Ctrl+K or '/' focuses search
    document.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "/" && document.activeElement !== searchInput && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    // Close open custom dropdowns on outside click
    document.addEventListener("click", () => {
      document.querySelectorAll(".dropdown-menu.open").forEach(m => {
        m.classList.remove("open");
        m.previousElementSibling?.setAttribute("aria-expanded", "false");
      });
    });

    // Sidebar Expand/Collapse All Folders
    document.getElementById("btn-expand-folders").addEventListener("click", () => {
      if (state.openDomains.size === DATA.domains.length) {
        state.openDomains.clear();
        state.expandedSkills.clear();
      } else {
        DATA.domains.forEach(d => state.openDomains.add(d.id));
      }
      renderSidebar();
    });

    // Activity Rail clicks
    document.querySelectorAll(".rail-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.rail;
        if (target === "docs") navigateTo({ type: "doc", id: "installation" });
        else navigateTo({ type: target });
      });
    });

    // Mobile drawer toggle
    document.getElementById("mobile-menu-btn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("mobile-open");
    });

    // Topbar Copy CLI button
    document.getElementById("btn-copy-clone").addEventListener("click", () => {
      copyText("npx @harshmakwana17/agent-skills add project-orchestrator vibe-coding", "CLI install command copied");
    });

    // Support URL hash deep linking (#skill/technical-seo)
    const hash = location.hash.replace(/^#/, "");
    if (hash.startsWith("skill/")) {
      const slug = hash.slice(6);
      if (DATA.skills.some(s => s.slug === slug)) {
        navigateTo({ type: "skill", slug });
        return;
      }
    } else if (["composer", "all-skills", "templates", "workflow", "faq"].includes(hash)) {
      navigateTo({ type: hash });
      return;
    }

    renderSidebar();
    renderTabs();
    renderMain();
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
