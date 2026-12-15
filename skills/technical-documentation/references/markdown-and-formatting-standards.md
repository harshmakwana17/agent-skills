# Markdown and formatting standards

Identify the target renderer and supported Markdown dialect before using extensions. Prefer portable CommonMark headings, paragraphs, lists, links and fenced code; use GFM tables or task lists only where supported. Use one meaningful document title, semantic heading nesting, descriptive link labels and alt text for informative images. Avoid manual line breaks that damage rendering, layout tables, color-only meaning and deep nested lists.

Use language-labelled code fences, keep commands distinct from output, and avoid copying terminal prompts into runnable commands. Escape pipes in tables and verify literal placeholders render correctly. Use repository-relative links with case-sensitive paths; resolve anchors using the actual renderer rather than assuming a slug algorithm. Verify nested lists, tables, escaping, image paths and frontmatter in the intended preview. In MDX distinguish ordinary prose from executable components; do not insert untrusted JSX or run arbitrary examples.

Inspect source and rendered view separately; report unavailable renderer checks. Use absolute official links for external standards, with version and access context where relevant. Acceptance: no broken local links or malformed fences, usable headings, readable mobile layout where relevant, and no unsupported rendering claims.
