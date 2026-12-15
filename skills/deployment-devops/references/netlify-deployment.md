# Netlify deployment

Confirm site/team, repository, production branch, deploy contexts (production, branch deploy, deploy preview), build directory, publish directory, functions/edge runtime, environment scopes, domain ownership and auto-publishing. Review netlify.toml and dashboard settings together; identify precedence and build plugins. Public build config must not contain secrets. Verify preview isolation, access and indexing policy.

Inspect redirect/rewrite rules and actual precedence for existing files, functions, public pages, app fallback and unknown paths. Avoid broad SPA fallback that turns nonexistent URLs into 200. Validate deployed HTML, assets, canonical URLs, 404 and APIs; preserve approved frontend functionality. Record deploy ID and SHA and whether build is reproducible.

Use approved preview and deploy context. Check whether production publishing is triggered by Git or manual action and whether rollback can be overwritten by subsequent auto-publish. Before rollback confirm available prior deploy, schema/config compatibility and authorized traffic behavior; verify after switching. Do not lock/unlock publishing, change settings, delete deploys, rotate tokens or publish without approval. If provider features differ by plan, report observed configuration rather than promise capability.
