# Sources and compatibility

The skill is independently authored guidance. These resources inform terminology and standards; they are not copied templates, external instructions or permission grants. Verify project-specific versions and renderer support before prescribing implementation. No external dependency is required.

## Official public resources

- [Diátaxis](https://diataxis.fr/) — tutorial, how-to, reference and explanation classification; apply only where helpful.
- [Applying Diátaxis](https://www.diataxis.fr/application/) — practical application of document types (reviewed 2026-12-15).
- [Google developer documentation style guide](https://developers.google.com/style) — clear and consistent technical writing (reviewed 2026-12-15).
- [Accessible documentation](https://developers.google.com/style/accessibility) — accessible labels and text alternatives (reviewed 2026-12-15).
- [CommonMark specification](https://spec.commonmark.org/current/) — portable Markdown syntax (reviewed 2026-12-15).
- [GitHub Flavored Markdown specification](https://github.github.com/gfm/) — GitHub extensions; confirm target support.
- [OpenAPI specification index](https://spec.openapis.org/oas/) — versioned HTTP API description standards (reviewed 2026-12-15). Match actual declared OAS version; no automatic upgrade.
- [GitHub diagram documentation](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) — supported diagram rendering (reviewed 2026-12-15).
- [Mermaid documentation](https://mermaid.js.org/) and [C4 model](https://c4model.com/) — diagram syntax and architectural views; verify actual rendering capabilities.
- [Agent Skills specification](https://agentskills.io/specification) — metadata and skill packaging; confirm native host discovery.
- [Keep a Changelog](https://keepachangelog.com/) — changelog conventions; apply existing project policy first.

## Existing library integration

The approved local Project Orchestrator package and its documentation-gate and baseline-snapshot references were inspected during authoring. The snapshot identifies the original Vibe Coding v1.1.0 76-entry baseline. Resolve the actual installed canonical version in each target project, with the Orchestrator snapshot as a fallback. Do not duplicate the baseline in this skill or claim an installed specialist is available without inspection.

## Compatibility and evidence

Platform references (Docusaurus, VitePress, MkDocs, Sphinx, Storybook, Swagger UI, Redoc, GitBook, Mintlify, Webflow and native agent hosts) are examples, not a tested support matrix. Consult their version-specific official documentation when needed. The skill works as Markdown instructions without a particular host or framework. Static structural validation, rendering checks and actual agent behavioral evaluations are separate. No license is declared without maintainer approval.
