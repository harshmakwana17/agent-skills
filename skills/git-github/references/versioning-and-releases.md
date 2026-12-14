# Versioning and release engineering

Follow current version scheme; adopt SemVer only with owner approval and defined public compatibility surface (API, config, behavior or package contract). Major incompatible, minor compatible additions, patch compatible fixes. Pre-release labels and build metadata follow scheme; 0.x policy must be explicit. Do not assume every feat commit requires immediate minor release. Determine actual current version from canonical manifest and tags, including remote evidence when permitted.

## Release checklist
- Confirm release scope, candidate commit, review and test evidence, open blockers, compatibility and migration requirements.
- Propose version bump and canonical files, release note sections (Added, Changed, Fixed, Security, Breaking, migration). Do not claim changes not in candidate diff. Record known issues and upgrade instructions.
- Produce approved artifact reproducibly, record actual hash, runtime, build inputs and source SHA. Never attach credentials or private debug bundles. Verify package content and license.
- Tag only approved SHA and name; annotated/signed tags according to policy. Check existing local/remote tag, avoid silent move or reissue of published version. Version bump commit, tag creation, tag push, release publication and production deploy are separate authorized actions (explicitly bundled only if scope names them).
- Check tag/release workflow triggers and visibility. A draft GitHub release is still a write. Verify remote release/tag/assets and distinguish artifact built, release published and deployment successful.

If version is wrong, do not retag an already published release; propose corrective release and document problem. If rollback required, coordinate DEPLOY and database specialists. No deletion of release/assets automatically. No automatic release bot installation.
