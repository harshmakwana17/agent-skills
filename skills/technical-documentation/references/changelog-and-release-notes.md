# Changelog and release notes

Read actual Git history, approved changes, release tags, version metadata, issue references and verified release status. Use existing changelog convention and versioning policy; group relevant changes under Added, Changed, Fixed, Deprecated, Removed or Security as appropriate. Separate Unreleased work from published releases. Do not invent dates, tags, authorship, fixes or release claims.

Write user-facing release notes in terms of observable effects, compatibility, required migrations and limitations. Keep internal implementation details and sensitive security findings restricted. For breaking changes document impacted consumers, upgrade path and rollback limits; obtain approval before changing version policy or publishing. Do not silently erase older entries or rewrite Git history.

Cross-check entries against actual diff and test evidence. A merged PR is not proof of deployment or publication. Mark unverified items as such. Acceptance: each change maps to real evidence, version/date are grounded, and the notes do not expose sensitive details or imply unapproved release.
