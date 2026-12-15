# Reusable SEO engineering templates

Use only relevant templates within existing project documents; fields are prompts for real values, not permission to invent data. Record unknowns, exclusions and owner decisions. Do not add duplicate canonical documentation or create reports during read-only work unless output is authorized.

## T01 — Audit scope
Project/domain/environment/revision/date | owner authorization | public/private boundary | business model | audience/market | primary journeys | allowed URLs/tools/rate | existing metadata lock | crawl policy | excluded actions | baseline | success criteria.

## T02 — Route and SEO inventory
URL/pattern | source component/template | expected HTTP | visibility | render mode | index directive | canonical | sitemap eligibility | locale | title/description source | schema source | OG source | data freshness | approval.

## T03 — Metadata review
URL | approved current title | current count | proposed topic - brand | proposed count (max 59) | exact delimiter | existing/proposed description | length | unique value and search intent | evidence | approval | raw/rendered test.

## T04 — Hybrid React SSG plan
Framework/build/router versions | public SSG routes | SSR exceptions/reason | private CSR routes | shared registry | public props and data source | client-only boundaries | hydration approach | head ownership | static output paths | hosting priority | refresh/revalidation | rollback | regression tests.

## T05 — HTTP and redirect matrix
Request URL | expected status sequence | actual status sequence | redirect location | final canonical | query handling | route type | evidence | migration approval | rollback.

## T06 — Crawl and index reconciliation
Canonical URL | registry | sitemap | discovered by links | crawl observation | raw/JS content | robots | noindex | live inspection | indexed inspection | selected canonical | date/source | discrepancy and priority.

## T07 — Crawler policy register
Provider | exact token | purpose (search/training/user fetch) | current official source/date | approved policy | actual robots rule | expected reachability | observed reachability | limitations | owner.

## T08 — Sitemap reconciliation
Sitemap URL | generator/source | eligible registry count | sitemap count | missing | unexpected | duplicate | lastmod provenance | locale variants | sample statuses | submission approval/status.

## T09 — Structured data review
URL | schema owner | type/@id | factual source | visible parity | required fields | duplicate/conflict | validator/version | syntax/semantic status | search feature eligibility | observed display (if any) | approval.

## T10 — OG and social asset contract
URL | current/proposed image | actual width/height | format/MIME | bytes | absolute HTTPS | status | alt | title/description | og:url/type/site_name | twitter card | branding/crop review | platform/date/actual preview or not verified.

## T11 — FAQ and direct-answer review
URL | H2 section | H3 question | actual user question source | approved answer and supporting evidence | raw HTML presence | keyboard/ARIA state | relevant link | optional schema justification | copy approval.

## T12 — Keyword and intent map
Query/topic | market/language | evidence/date | observed intent | existing target | proposed target | distinct useful information | overlap | priority | next validation.

## T13 — Content and E-E-A-T review
URL | intended audience and task | responsible author/org | source facts | first-hand evidence | claim gaps | trust/accuracy review | proposed improvements | reviewer | copy approval.

## T14 — Topic cluster map
Hub | supporting page | distinct intent | original evidence | links from/to | content status | owner | overlap decision | success metric and baseline.

## T15 — Competitor and authority review
Query/context/date | competitor URL | observed content/technical evidence | unmet user need | available backlink source/coverage | genuine mentions | opportunity | proposed action | external action approval.

## T16 — AI visibility observation
Platform/access mode (direct or proxy) | query | language/market | date/time | observed answer citation URL | mention vs citation | eligibility evidence | repeat protocol | missing data | limitations. Never invent answer or rank.

## T17 — Agent readiness and AI access
Public task | actual raw content | accessible controls | crawler policy | required input | authentication and side-effect boundary | supported optional protocol | source evidence | test status | approval.

## T18 — Programmatic page eligibility
Template/version | data source | public entity ID | genuine distinct intent | useful unique facts | required data | slug/canonical | metadata | schema | excluded reason | sample test | publish approval.

## T19 — IndexNow submission log
Owner/domain | changed URLs and change types | approved payload | endpoint/version | key ownership verification | submission authority | actual response/time | rate limit/retry | indexing observation separately.

## T20 — Migration and launch checklist
Baseline revision | target host | old-to-new URL mapping | canonical/robots/sitemap | metadata lock | private boundaries | build and preview | critical regressions | backup/rollback | release authority | live verification | follow-up.

## T21 — Finding and remediation plan
Finding ID | P0–P4 | confidence | affected URL/file/template | actual evidence | expected vs observed | user/search impact | dependency | options | proposed scope | design/security implications | tests | rollback | owner approval.

## T22 — Verification and drift report
Baseline/candidate | scope/coverage | tool/version/env | expected | actual | status PASS/FAIL/BLOCKED/NOT RUN/N/A | evidence | pre-existing/new | regression | measured delta | unverified external outcomes | release recommendation | docs sync.
