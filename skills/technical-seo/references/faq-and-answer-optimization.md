# FAQ and answer optimization

## Mandatory heading contract
For public FAQ sections use H2 section heading and H3 for each question. Keep H1 primary page heading and sensible hierarchy. For accordion put native button inside H3 (not H3 inside button); visible question is accessible name. Each control has unique id/aria-controls, correct aria-expanded and matching answer region visibility. Preserve existing style and approved smooth motion. FAQ answers must be included in actual initial public HTML (even when legitimately collapsed), not fetched only on click. No hidden SEO-only copy.

```html
<section aria-labelledby="faq-heading">
  <h2 id="faq-heading">Frequently Asked Questions</h2>
  <div class="faq_item">
    <h3><button type="button" aria-expanded="false" aria-controls="faq-1">
      What does the service include?
    </button></h3>
    <div id="faq-1" hidden><p>The approved answer goes here.</p></div>
  </div>
</section>
```
This is markup shape only; implement actual button/hidden/expanded synchronization and accessible animation in selected framework. Client-First class naming only if selected. With native details/summary choose a valid semantic alternative only with agreement if it conflicts with the H3 convention.

## Answer quality
Select genuine user questions from approved evidence. Answer directly in plain language, then add necessary details, conditions, examples and relevant internal links. No invented service features, prices, review claims, repeated keyword questions or irrelevant FAQs. No mandatory answer length. For AEO/GEO use clear context and verifiable facts, not formulaic content engineered solely for citations.

## Schema and tests
FAQPage is optional semantic markup for eligible genuine FAQ content, not a Google rich result tactic: Google discontinued FAQ rich results May 7, 2026. Do not add QAPage to ordinary FAQs. Validate actual content/schema parity if included. Test initial HTML H2/H3, unique IDs, keyboard Enter/Space, focus visibility, toggle state, reduced motion, answer readability and responsive design. Verify no duplicated answers or inaccessible controls. Record old and proposed questions and approval.
