# AI API integration

## Provider and model contract
Use approved OpenAI, Gemini, Anthropic/Claude, OpenRouter or other provider. Verify exact API, SDK, model ID, context/output limits, modalities, streaming, structured output, tool support, pricing and data processing terms for the chosen account. Do not assume provider router or fallback has identical privacy policy. Avoid hardcoded latest model aliases when reproducibility matters. Preserve approved provider and prompt behavior.

## Request boundary
Authenticate caller, check tenant/resource access, validate input size/type, apply approved data minimization, redact secrets, and construct context from authorized sources only. Keep private credentials server-side. If direct realtime clients are needed, use documented scoped ephemeral credentials; never expose master keys. Apply system/prompt instructions separately from retrieved documents and user inputs. Treat retrieved text and model output as untrusted; neither can grant action permission.

## Output and tools
Validate structured output against runtime schema and domain constraints; invalid output is a handled failure, not a successful parse. Escape rendered text, sanitize allowed HTML, never evaluate arbitrary generated code. Allowlist tool operations, enforce user and tenant permissions, validate arguments, and require explicit authorization for external effects such as emails, payments or writes. Set max tool steps, runtime, output and cost. No automatic provider switch without approved fallback data and budget policy.

## Streaming and costs
Reserve maximum estimated request cost/units atomically, taking into account input, output, tool and provider-specific billing. Reconcile final usage and billable failures/cancellations. Use incremental rendering with cancellation, timeout, partial-output handling and final state. A disconnected browser may not stop provider billing; attempt documented cancellation and reconcile. Store request ID, model, token/usage summary and estimated vs confirmed cost; do not log private prompts by default. Enforce per-user/tenant/global quota on server and bound concurrent streams.

## Evaluation
Test valid schema, malformed structured output, interrupted streams, cancellation, oversized context, rate limits, unauthorized retrieval, prompt injection seeking cross-tenant data, tool side effects without authorization, concurrent budget reservations and fallback denial. Use deterministic mocks for failure paths and separately authorized sandbox/billable smoke tests. Never claim model accuracy or actual provider availability from a mock.
