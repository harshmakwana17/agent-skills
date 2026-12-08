# Sources and roadmap coverage

## Requested learning source

`prompt-engineering.pdf`, page 1, Prompt Engineering roadmap (roadmap.sh), supplied by Harsh Makwana. The roadmap is a topic outline; the operational instructions, templates, test cases, release gates and integration rules in this skill are original practical extensions, not text copied from the PDF or requirements imposed by roadmap.sh.

| Roadmap topic | Where covered |
| --- | --- |
| LLMs, prompts, prompt engineering | Main skill; model configuration |
| Common terminology: tokens, context, hallucination, agents, injection, weights, fine-tuning vs prompting, AI vs AGI, RAG | Model configuration; main skill |
| Model providers: OpenAI, Google, Anthropic, Meta, xAI | Model configuration (examples, not a live model catalog) |
| Temperature, Top-K, Top-P | Model configuration |
| Max tokens, stop sequences, frequency and presence penalties | Model configuration |
| Structured outputs | Main skill; model configuration; templates |
| Zero-shot, one-shot, few-shot | Techniques |
| System, role, contextual prompting | Techniques |
| Step-back, CoT, self-consistency, ToT, ReAct | Techniques; use model-appropriate verifiable rationale rather than requesting hidden reasoning |
| Automatic Prompt Engineering | Techniques; evaluation and security |
| AI Red Teaming | Evaluation and security |
| Reliability: debiasing, ensembling, self-evaluation, calibration | Evaluation and security |
| Best practices: clarity, examples, structured formats, placeholders, output limits, format experiments, sampling, injection defenses, tests, versions, latency/cost, documented learnings, delimiters | Main skill and all operational references |

Roadmap website: https://roadmap.sh/prompt-engineering

## Official implementation references

Consult these for current capabilities when needed; the skill is not a substitute for model- or provider-specific documentation. Verified for authoring on 2026-12-08.

- Agent Skills specification: https://agentskills.io/specification — portable skill layout and metadata; use task-specific references.
- Google Antigravity skills: https://antigravity.google/docs/skills/ — supported installation and loading behavior; keep main skill body below the documented 24,000-byte preloaded limit.
- OpenAI prompt engineering: https://developers.openai.com/api/docs/guides/prompt-engineering — model-dependent prompting and evaluation.
- OpenAI reasoning best practices: https://developers.openai.com/api/docs/guides/reasoning-best-practices — prefer direct instructions and do not force reasoning transcripts.
- Google Cloud prompting strategies: https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/prompt-design-strategies — task context, output design and evaluation.

Provider capabilities, prices, model IDs and limits change. Verify rather than hardcoding universal parameter recommendations. The PDF identifies techniques but does not specify a single best model, parameter value, evaluation threshold or production architecture.
