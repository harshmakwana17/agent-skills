# Reusable Performance Engineering Templates

Copy only applicable records into the canonical project documents or approved evidence artifacts. Replace every field with observed data, a decision reference, or an explicit unknown/blocker. Do not create empty duplicate project files. Never include secrets or private user data. These are templates, not measured results.

## Template 01 — Scope and permission record

- Objective: 
- mode: 
- owner: 
- target revision: 
- environment and routes: 
- protected features: 
- user roles: 
- allowed tools/actions: 
- network/cost cap: 
- exclusions: 
- test data: 
- evidence storage/retention: 
- stop conditions: 
- approvals with date and scope: 

## Template 02 — Route and journey inventory

- Route ID: 
- URL or redacted local path: 
- rendering mode: 
- role: 
- critical journey and steps: 
- device/viewport: 
- dataset: 
- expected UI and interactions: 
- key dependency: 
- current bottleneck: 
- evidence gap: 

## Template 03 — Benchmark protocol

- Protocol ID/version: 
- build command and revision: 
- tool/browser version: 
- hardware/device or emulator: 
- viewport/DPR: 
- CPU/network profile: 
- region: 
- browser/origin cache state: 
- auth state: 
- fixture version: 
- interaction steps: 
- repetitions: 
- sampling/aggregation: 
- variance rule: 
- evidence locations: 

## Template 04 — Raw measurement record

- Run ID: 
- protocol ID: 
- revision: 
- timestamp: 
- environment: 
- cold/warm: 
- metric names and units: 
- actual values: 
- errors: 
- trace/report ID: 
- anomalies: 
- included/excluded with documented reason: 
- operator: 

## Template 05 — Core Web Vitals record

- Route or origin: 
- field/lab source: 
- observation dates: 
- device: 
- sample availability: 
- LCP/INP/CLS values and units: 
- p75 if field: 
- LCP candidate/subparts: 
- interaction/shift attribution: 
- TBT separate: 
- missing metrics: 
- comparison eligibility: 

## Template 06 — Finding and bottleneck report

- PERF ID: 
- severity P0–P4: 
- route/role: 
- observed symptom: 
- metric/baseline: 
- protocol and evidence: 
- hypothesis: 
- confidence and measured/suspected status: 
- cause test: 
- business impact: 
- suggested minimal change: 
- alternatives: 
- risk and acceptance criteria: 
- owner and status: 

## Template 07 — Experiment ledger

- Experiment ID: 
- PERF ID: 
- single hypothesis: 
- predicted observation: 
- authorized target: 
- variable changed: 
- controls: 
- stop conditions: 
- actual runs: 
- result supports/refutes/inconclusive: 
- evidence: 
- cleanup: 
- next evidence-based step: 

## Template 08 — Bundle inventory

- Route: 
- chunk/module and initiator: 
- initial/async: 
- source/minified/raw/compressed bytes: 
- actual transfer: 
- execution time: 
- dependency/version: 
- usage paths: 
- duplicate candidates: 
- approved change: 
- before/after result: 

## Template 09 — Media and font inventory

- Asset/face ID: 
- original path: 
- dimensions/weight/axes/glyphs: 
- role and LCP relevance: 
- codec: 
- byte size: 
- license: 
- crop/quality/alt: 
- candidate variants: 
- delivery priority: 
- comparison screenshots: 
- fallback: 
- rollback mapping: 

## Template 10 — Animation and WebGL profile

- Scene/route: 
- owner: 
- GSAP/Lenis/Three versions: 
- approved visual and timing contract: 
- device/DPR: 
- camera/scroll sequence: 
- RAF drivers: 
- trigger/timeline counts: 
- frame distribution: 
- draw calls/triangles: 
- texture/geometry counts: 
- memory trend: 
- cleanup evidence: 
- quality tier approval: 

## Template 11 — API and database profile

- Endpoint/query ID (redacted): 
- fixture cardinality: 
- concurrency: 
- region/cache: 
- sample count: 
- p50/p95/p99: 
- error rate: 
- throughput: 
- spans: 
- query count/plan reference: 
- lock/pool wait: 
- resource/cost impact: 
- RLS/contract verification: 
- approved migration and recovery: 

## Template 12 — Cache and integration inventory

- Layer/provider: 
- data classification: 
- key and tenant scope: 
- TTL/freshness: 
- invalidation: 
- consent/owner: 
- hit/miss: 
- failure behavior: 
- current cost: 
- approved change: 
- privacy and event/transaction tests: 
- rollback: 

## Template 13 — Performance budget

- Budget ID: 
- route/cohort: 
- metric/unit: 
- target: 
- measurement protocol: 
- aggregation: 
- variance: 
- quality/security/error guardrails: 
- owner: 
- approval revision: 
- review trigger: 
- actual status: 
- manual vs implemented enforcement: 

## Template 14 — Implementation approval and batch plan

- PERF IDs: 
- approved documentation revision: 
- exact files/contracts: 
- candidate changes: 
- dependencies/config/data impacts: 
- protected behavior: 
- anticipated metric (estimate only): 
- test plan: 
- rollback: 
- separate authorizations: 
- approval reference: 
- batch status: 

## Template 15 — Before/after comparison

- Protocol ID: 
- revisions: 
- sample count: 
- before median/spread: 
- after median/spread: 
- absolute delta: 
- relative delta if comparable/nonzero: 
- direction better/worse: 
- variance and confidence: 
- tradeoffs: 
- field/lab distinction: 
- raw artifacts: 
- inconclusive reason: 

## Template 16 — Regression and release report

- Requirement/test ID: 
- baseline/current revision: 
- environment: 
- exact test steps: 
- expected/actual: 
- PASS/FAIL/FLAKY/BLOCKED/NOT RUN/N/A: 
- evidence: 
- existing vs new failure: 
- UI/animation/SEO/security/API coverage: 
- remaining risks: 
- release advice: 
- documentation sync: 
- next authorized action: 

## Template 17 — Rollback and monitoring decision

- Batch: 
- failure/budget trigger: 
- owned diff: 
- preserved user changes: 
- security/data/availability implications: 
- recovery method and authorization: 
- rollback verification: 
- monitoring owner/destination/sampling/retention/cost: 
- manual or approved implemented process: 
- residual risk:
