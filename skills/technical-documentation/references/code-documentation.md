# Code documentation

Use code comments and generated references to explain non-obvious intent, invariants, side effects, error behavior, ownership and compatibility. Prefer clear naming and existing type contracts to redundant comments. Follow language conventions: JSDoc, TSDoc, Python docstrings, PHPDoc or project-specific conventions. Read actual signatures and call sites; do not claim a parameter or exception is supported unless evidence exists.

For public interfaces record inputs, outputs, units, nullability, defaults, async behavior, errors and safe usage examples. For internal functions document constraints and why unusual logic is needed. Avoid duplicating generated type information manually. If a comment contradicts code, flag drift and preserve normative requirements until resolved.

A docs-only scope may authorize text files but not code-comment modifications inside source files; ask for explicit source-file scope before editing them. Do not refactor, change signatures or modify behavior under a documentation request. Validate examples with existing safe tests when authorized; otherwise mark not run. Acceptance: documentation matches current contracts and does not introduce functional changes.
