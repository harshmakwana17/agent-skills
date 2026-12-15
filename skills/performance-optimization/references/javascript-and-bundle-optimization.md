# JavaScript and Bundle Optimization

Inspect existing package manager, lockfile, bundler, target browsers and production build. Use an already available analyzer or approved generated build manifest; do not install packages automatically. Distinguish source, minified, gzip/Brotli transfer, decoded, parsed/executed bytes and source maps. Identify initial route chunks versus async chunks and shared costs. Use actual network waterfall; preload/prefetch can make a nominally split chunk still load early.

## Procedure
1. Inventory large dependencies, duplicate versions, dynamic imports, global registrations, side effects and shared barrels. Review usage paths including workers, runtime plugin registries, CSS side effects, package exports and code loaded after navigation.
2. Confirm unused code through static graph plus representative runtime coverage; coverage from one page visit is not proof of dead code. Prefer proper package export entry points and tree shaking supported by the installed bundler. Do not mark side effects false globally to force removal.
3. Split route-level and optional expensive modules where measured. Avoid too many tiny network-dependent chunks, duplicated vendor code, suspense flicker and delayed first interaction. Keep critical route content and essential motion initialized correctly.
4. Minify using approved production configuration. Verify browser compatibility, sourcemap exposure policy and error reporting. Compare compression and caching on actual delivery environment; avoid deceptive bundle claims based on uncompressed filesystem size alone.
5. For CPU-heavy parsing/processing, consider streaming/chunking, cooperative scheduling or workers if serialization, memory and cancellation costs justify them. Preserve error behavior, ordering, permissions and shared data integrity. A worker is not automatically faster or a security sandbox.

## Evidence and rollback
Record initial and async chunk names, raw/compressed sizes, execution cost, duplication and network timings per route. Verify editor, imported/exported functionality, clipboard, syntax highlighting, animation modules and error boundaries as relevant. Keep dependencies and lockfile unchanged unless separately approved. No wholesale framework/library replacement or deletion of unused-looking code without evidence and permission.
