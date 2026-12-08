# LLM fundamentals and model configuration

## Core terminology

| Term | Meaning and practical implication |
| --- | --- |
| LLM | Large language model; produces outputs conditioned on its inputs and learned patterns. It can make mistakes even when fluent. |
| Prompt | Instructions and relevant input provided to a model for a task. |
| Prompt engineering | Designing, evaluating and iterating prompts to meet a defined outcome. |
| Tokens | Model-specific units of text or other input. Token counts are not word counts. |
| Context window | The model's finite context capacity. Account for instructions, history, examples, tools, retrieval and output/reasoning budgets according to provider rules. |
| Hallucination | Plausible but incorrect or unsupported output. Mitigate with grounding and external checks. |
| Model weights / parameters | Values learned during training; distinct from runtime sampling and output controls. |
| Agent | Model-driven workflow with tools, observations and bounded actions. A chatbot alone does not imply tool access. |
| Prompt injection | Untrusted input attempting to redirect the model or gain unauthorized actions. Use application controls, not prompts alone. |
| AI vs AGI | AI covers systems performing intelligent tasks. AGI refers to a proposed broadly general intelligence; definitions and achievement are disputed. |
| Fine-tuning | Training that adapts model parameters or additional trainable components for a behavior. Not a substitute for runtime knowledge or permissions. |
| RAG | Retrieval-augmented generation: retrieve relevant authorized context and supply it to the model at inference time. |

Use prompt engineering first for unclear instructions or formatting; consider RAG for changing or proprietary knowledge; consider fine-tuning when measured, persistent behavioral gaps justify training and evaluation. Combine approaches only if warranted.

## Model selection

Examples of providers/families in the learning roadmap: OpenAI/GPT, Google/Gemini, Anthropic/Claude, Meta/Llama, xAI/Grok. These are examples, not an exhaustive or current model catalog. Select based on measured task performance, supported modalities, context capacity, structured output, tool use, privacy/data handling, availability, latency and total cost. Verify current model identifiers, API limits and settings using official provider documentation. Never assume the user is using a particular provider because the skill is installed there.

## Sampling parameters

| Parameter | Purpose | Caveats |
| --- | --- | --- |
| Temperature | Changes the sharpness of the next-token probability distribution. | Lower often reduces variability; does not guarantee accuracy or identical results. Supported ranges vary. |
| Top-K | Restricts candidate tokens to the K most probable. | Not universally supported; interacts with other sampling controls. |
| Top-P | Retains a probability-ranked set with cumulative mass reaching the chosen threshold. | Candidate count varies by distribution. Provider implementation may differ. |

Start with supported defaults. Change one variable at a time during experiments, record the actual settings, and measure impact on representative tasks. Do not specify fixed values universally. A model's reasoning configuration may be separate from sampling controls; some models do not permit these controls.

## Output control

| Control | Purpose | Caveats |
| --- | --- | --- |
| Maximum output tokens | Limits generated tokens, including reasoning tokens where the API counts them. | Reserve capacity for a complete result. Handle truncation explicitly. |
| Stop sequences | End generation at a supported delimiter. | May truncate valid content; support and returned delimiter behavior vary. |
| Frequency penalty | Discourages repeated tokens based on occurrence count in implementations that expose it. | Can harm valid repetitions such as code or labels. |
| Presence penalty | Discourages already-used tokens to encourage novelty in implementations that expose it. | Can reduce consistency; not appropriate for exact extraction by default. |

Prompt-level length guidance is distinct from API-level limits. Use verified parameter names only, and do not pretend settings embedded in a natural-language prompt have changed the model API configuration.

## Context and cost

- Use provider token counting when available; otherwise label estimates. Include instructions, examples, retrieved passages, tool messages and the applicable output/reasoning allocation.
- Prefer targeted retrieval and concise context, not full dumps. Preserve identifiers, source provenance and required instructions during summarization.
- Define what to omit, what to retrieve, and what to do when context is incomplete.
- Measure end-to-end latency and token/tool costs for actual workflows. Separate estimates from billed usage; use dated provider prices if estimating monetary cost.
- Consider caching stable instructions only if supported and appropriate for privacy. Use lower-cost models for narrower tasks when measured quality permits; do not route sensitive input to an unapproved model.

## Structured outputs

Choose a format by consumer: Markdown for people, JSON for application logic, CSV for flat tables, XML for hierarchical interchange when needed. Define exact field names/types, required fields, enum values, missing-value representation, and how failures/refusals/truncation are represented. Use a supported schema-constrained mechanism when available; validate on the application side in every case. Schema validity alone does not establish factual accuracy.

Example illustrative JSON Schema for a source-grounded issue extraction (adapt to the provider's supported subset):

```json
{
  "type": "object",
  "properties": {
    "status": {"type": "string", "enum": ["ok", "insufficient_data"]},
    "issues": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "description": {"type": "string"},
          "severity": {"type": "string", "enum": ["low", "medium", "high", "unknown"]},
          "evidence": {"type": "string"}
        },
        "required": ["description", "severity", "evidence"],
        "additionalProperties": false
      }
    }
  },
  "required": ["status", "issues"],
  "additionalProperties": false
}
```

Require empty issues when status is insufficient_data, and verify every evidence field against input. Handle API-level errors and refusals separately from the schema. Limit sizes and nesting; reject unknown fields and invalid values when the contract requires it. Escape CSV and guard spreadsheet formula interpretation, parse XML with safe settings, sanitize rendered content, and never run generated commands automatically.
