import {questions} from "./questions.mjs";
import Eyebrow from "./Eyebrow";
import RollingLink, { RollLine } from "./RollingLink";
import { FileStack } from "./Bento";
import Atmosphere from "./Atmosphere";
import React, { useState } from "react";
import { ArrowUpRight, Search, FileText, Plus } from "lucide-react";
import templates from "./templates.json";

export function Templates({ repo }) {
  const [query, set] = useState("");
  const files = templates.filter((t) =>
    t.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div id="templates" className="split">
      <div>
        <h3>82 project templates</h3>
        <p>
          Give your agent a place to record decisions, requirements and test
          plans. Start with a single Markdown file or browse the full
          collection.
        </p>
        <RollingLink className="studio" href={STUDIO + "#templates"}>
          Browse in Studio <ArrowUpRight size={17} />
        </RollingLink>
        <FileStack />
      </div>
      <div className="files">
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search templates"
            placeholder="Search templates"
            value={query}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <div key={query}>
          {files.map((t) => (
            <RollingLink
              key={t.path}
              href={repo + "/blob/main/templates/project-template/" + t.path}
            >
              <FileText size={18} />
              <span>
                <RollLine>{t.name}</RollLine>
                {t.summary && <p>{t.summary}</p>}
              </span>
              <ArrowUpRight size={16} />
            </RollingLink>
          ))}
          {!files.length && <p role="status">No matching templates.</p>}
        </div>
      </div>
    </div>
  );
}
function Question({ question, answer }) {
  const [open, setOpen] = useState(false);
  const id = React.useId();
  return (
    <div className="question">
      <button
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {question}
        <Plus size={20} />
      </button>
      <div id={id} aria-hidden={!open} className="answer">
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}
export function End({ repo }) {
  return (
    <>
      <section className="panel split" id="faq">
        <div>
          <Eyebrow number="11">Security & FAQ</Eyebrow>
          <h2>Security & FAQ</h2>
          <p>
            Review what gets installed and how your project data is handled.
          </p>
          <div className="trust-links">
            <RollingLink
              className="deep"
              href={repo + "/blob/main/SECURITY.md"}
            >
              Security policy <ArrowUpRight size={16} />
            </RollingLink>
            <RollingLink className="deep" href={STUDIO + "#doc/usage"}>
              See the usage guide <ArrowUpRight size={16} />
            </RollingLink>
          </div>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <Question key={q} question={q} answer={a} />
          ))}
        </div>
      </section>
    </>
  );
}
export function Finale({ paused, children }) {
  return (
    <section className="finale" id="studio">
      {children}
      <div className="studio-world" aria-hidden="true">
        <img src="./horizon.webp" width="2600" height="1350" alt="" />
        <Atmosphere paused={paused} studio />
      </div>
      <small>Interactive workspace</small>
      <h2>Explore the Studio</h2>
      <RollingLink className="studio" href={STUDIO}>
        Open Studio <ArrowUpRight size={17} />
      </RollingLink>
    </section>
  );
}
