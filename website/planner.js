import { skills } from "./catalog.json";
import { requests } from "./prompts";

export const bySlug = new Map(skills.map((skill) => [skill.slug, skill]));
export const options = skills.map(({ slug, title }) => [slug, title]);
export const starters = [
  ["SaaS", "Build a SaaS dashboard with sign-in, payments and animations."],
  [
    "E-commerce",
    "Launch an online store with a mobile checkout and product SEO.",
  ],
  [
    "Webflow",
    "Build a responsive Webflow CMS site with accessible navigation.",
  ],
  ["Portfolio", "Create a fast portfolio with GSAP scroll animations."],
];
const rules = [
  [
    /saas|dashboard|subscription/i,
    "product-management ui-ux-design system-design saas-development database-engineering frontend-development deployment-devops",
  ],
  [
    /shop|e.?commerce|checkout|online store|cart/i,
    "product-management ui-ux-design frontend-development third-party-integration",
  ],
  [
    /webflow|client.first/i,
    "client-first-development webflow-development responsive-design",
  ],
  [
    /portfolio|landing page|website/i,
    "brand-identity ui-ux-design frontend-development responsive-design",
  ],
  [
    /login|sign.?in|auth|account|password/i,
    "authentication-authorization security-audit",
  ],
  [
    /pay(ment|pal)|stripe|integrat|webhook/i,
    "third-party-integration security-audit",
  ],
  [
    /animat|gsap|motion|scroll/i,
    "gsap-motion-animation performance-optimization accessibility-audit",
  ],
  [/mobile|responsive|small screen/i, "responsive-design"],
  [/accessible|accessibility|a11y|keyboard/i, "accessibility-audit"],
  [/\bapi\b|endpoint|server|backend/i, "api-development backend-development"],
  [/database|sql|schema/i, "database-engineering"],
  [/3d|webgl|three\.?js/i, "threejs-3d-development"],
  [/slow|speed|lag|load time/i, "performance-optimization debugging"],
  [/fast|performance/i, "performance-optimization"],
  [/error|bug|broken|fix|crash/i, "debugging software-testing"],
  [/seo|rank|google|search engine/i, "technical-seo content-copywriting"],
  [/launch|deploy|production|release/i, "deployment-devops git-github"],
  [/review|pull request/i, "code-review"],
  [/react|interface|figma|\bui\b/i, "ui-ux-design frontend-development"],
  [/secure|security|threat/i, "security-audit"],
  [/test|regression/i, "software-testing"],
  [
    /android|ios|mobile app/i,
    "product-management ui-ux-design system-design api-development",
  ],
  [
    /project plan|milestone|organize project/i,
    "project-orchestrator project-management",
  ],
  [/copywriting|write copy|blog/i, "content-copywriting"],
  [/docs|documentation|readme/i, "technical-documentation"],
  [/refactor/i, "refactoring code-review"],
  [/ai agent|chatbot/i, "agent-engineering prompt-engineering"],
];
export const stages = [
  [
    "Define",
    "project-orchestrator product-management project-management ai-research client-communication",
  ],
  [
    "Design",
    "system-design database-engineering brand-identity design-system ui-ux-design",
  ],
  [
    "Build",
    "saas-development full-stack-development client-first-development webflow-development api-development backend-development authentication-authorization third-party-integration frontend-development responsive-design gsap-motion-animation threejs-3d-development",
  ],
  [
    "Verify",
    "debugging refactoring code-review accessibility-audit performance-optimization software-testing security-audit",
  ],
  [
    "Launch",
    "technical-seo content-copywriting technical-documentation git-github deployment-devops",
  ],
];
export const phase = (id) =>
  stages.find(([, list]) => list.split(" ").includes(id))?.[0] || "Build";
export function matches(query) {
  const q = query.toLowerCase().trim();
  const ids = new Set(
    skills
      .filter((s) =>
        [s.title, s.slug, s.tagline].join(" ").toLowerCase().includes(q),
      )
      .map((s) => s.slug),
  );
  if (q.length > 2)
    for (const [pattern, list] of rules)
      if (pattern.test(q)) list.split(" ").forEach((id) => ids.add(id));
  return [...ids].map((id) => bySlug.get(id));
}
export function plan(brief) {
  const ids = new Set();
  for (const [pattern, list] of rules)
    if (pattern.test(brief)) list.split(" ").forEach((id) => ids.add(id));
  for (const s of skills)
    if (
      [s.slug, s.title.toLowerCase()].some((word) =>
        brief.toLowerCase().includes(word),
      )
    )
      ids.add(s.slug);
  if (!ids.size) return [];
  if ([...ids].some((id) => phase(id) === "Build") || ids.has("debugging"))
    ids.add("software-testing");
  return [...ids].sort(
    (a, b) =>
      stages.findIndex(([s]) => s === phase(a)) -
      stages.findIndex(([s]) => s === phase(b)),
  );
}
export function masterPrompt(brief, ids) {
  return [
    brief,
    "",
    "Work through these skills in order.",
    ...ids.map(
      (id, i) =>
        i + 1 + ". " + bySlug.get(id).title + " (" + id + ") — " + requests[id],
    ),
    "",
    "Check the available project context first. Ask about missing requirements and wait for approval before editing. Report the checks performed, remaining risks and next steps.",
  ].join("\n");
}
export function composerURL(ids, tool) {
  return STUDIO + "#composer/" + tool + "/" + ids.join(",");
}
