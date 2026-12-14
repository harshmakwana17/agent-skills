# Folder structure and module migration

Optimize discoverability and dependency direction in the existing architecture. Do not force generic `components/services/utils` folders on every framework. Framework routing, workspaces and public package paths may depend on names and locations.

## Mapping and graph
Inventory import/export graph, aliases, tsconfig paths, bundler resolution, package entrypoints, route conventions, dynamic imports, workers, CSS/assets, tests/mocks, scripts, CI, docs and external links. Identify cycles, fan-in/fan-out and ownership. Distinguish type-only edges from runtime initialization dependencies; barrel exports can create cycles or change side effects.

## Migration sequence
1. Propose old-to-new path map, affected consumers, compatibility requirements and recovery. Keep framework-reserved paths and public exports stable unless separately approved.
2. Separate mechanical file moves and import updates from logic changes. Use exact scoped moves, preserving user edits. For case-only renames on case-insensitive systems, use a temporary distinct path when safe and verify final case in Git.
3. Update relative imports, aliases, tests, build config, code-generation inputs, assets and documentation. Do not blindly rename text in serialized data or URLs. Use compatibility reexports where necessary and verify no cycle or changed module evaluation order.
4. Check workspace package boundaries, server/client separation and package export maps; do not expose private modules through broad barrels. Avoid moving secrets or privileged code to client-visible modules.
5. Verify clean isolated build on target platform (including case sensitivity where applicable), import resolution, lazy chunks, direct routes, test mocks, workers and published API consumers. Record any unavailable checks.

## Cycle handling
For A importing B and B importing A, inspect which dependency is genuinely shared. Consider extracting a pure contract module or passing a dependency through an existing interface. Do not create an all-purpose common module or simply mask the cycle with a barrel. Verify initialization timing and side effects after extraction.

Keep Git history readable; no force push, reset, mass delete or automatic commit. See [safe-refactoring-and-rollback.md](safe-refactoring-and-rollback.md).
