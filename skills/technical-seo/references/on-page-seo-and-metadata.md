# On-page SEO and metadata

## Mandatory project title contract
For newly generated or approved revised titles use `Primary topic or keyword - Brand Name`. The separator is ASCII hyphen with one space on both sides, never a pipe or en/em dash as brand delimiter. Count the complete decoded visible string (brand, delimiter and spaces included): strictly fewer than 60 characters, maximum 59 Unicode code points after trimming/normalizing whitespace. Include meaningful brand once; do not truncate in the middle of a word, cut brand blindly, or pad with irrelevant terms. If a long brand makes the limit impractical, ask for an approved shorter brand label. Existing approved metadata is locked during audit; report violations and proposed alternatives before editing.

Example: `Webflow Design & Development Agency - Orevia Agency` (51 characters). Validate against code, not a visual estimate. Internal title length convention is not Google's ranking limit; display depends on device and query.

```js
// Example validation, not an installed script. Use approved brand suffix.
const title = `${topic.trim()} - ${brand.trim()}`.replace(/\s+/gu, ' ');
const count = Array.from(title).length;
const valid = Boolean(topic.trim() && brand.trim()) && count < 60;
```

## Description quality
Write unique, human-readable copy that identifies the page topic, meaningful benefit and differentiator, with an honest action where appropriate. Preferred 140–155 characters, not a mandatory Google limit. Avoid unverifiable superlatives, keyword lists, duplicate template filler, unsupported prices and calls to action unrelated to intent. Important facts first. Verify character count and content alignment. Search engines may select their own snippets; do not guarantee display.

## Page structure
Use a clear primary H1, logical H2/H3 headings, descriptive anchor text, semantic sections and image alternatives. FAQ H2 + questions H3 per [FAQ contract](faq-and-answer-optimization.md). Keep metadata distinct from visible copy; align topic, not exact text everywhere. No hidden keyword text or keyword meta-tag ranking claims.

## Verification
Inspect exactly one effective title, description and canonical in initial response and rendered document; compare route transitions and build output. Escape text/attributes correctly. For localized pages use accurate localized title/description and approved brand. Record old and proposed values, length, evidence and approval; check that unrelated routes remain unchanged. See [social metadata](open-graph-and-social-metadata.md) for share cards.
