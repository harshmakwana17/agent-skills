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
    <section id="templates" className="panel split">
      <div>
        <Eyebrow number="08">Templates</Eyebrow>
        <h2>82 project templates</h2>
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
    </section>
  );
}
const questions = [
  [
    "Which skill should I install first?",
    "Pick one task you can check. If a search result keeps reverting, start with Debugging. Ask the agent to reproduce it and explain the cause before it edits anything.",
  ],
  [
    "Where does the installer put the files?",
    "By default it copies the selected folders into your project. Codex and Antigravity use .agents/skills, Claude Code uses .claude/skills and Cursor uses .cursor/skills. Add --dry-run to preview the paths first.",
  ],
  [
    "Will an update overwrite my changes?",
    "The installer skips existing skill folders by default. Review your local changes before using --force, which can overwrite files.",
  ],
  [
    "Can I use more than one skill on a task?",
    "Yes. For a checkout redesign, use UI/UX Design to sketch the states, then Software Testing to check what happens after a declined payment. Select both under Build your toolkit to get a single install command.",
  ],
  [
    "Does installing a skill give the agent access to my project?",
    "The installer copies files. The agent still uses the permissions configured in your coding tool. Read the skill in Studio before running the command.",
  ],
  [
    "Can I adapt the skills for client work?",
    "Yes. The library uses the MIT license. Keep the copyright and license notice with copies or substantial portions of the library.",
  ],
];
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
export function End() {
  return (
    <>
      <section className="panel split" id="faq">
        <div>
          <Eyebrow number="09">FAQ</Eyebrow>
          <h2>Common questions</h2>
          <RollingLink className="deep" href={STUDIO + "#doc/usage"}>
            See the usage guide <ArrowUpRight size={16} />
          </RollingLink>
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
