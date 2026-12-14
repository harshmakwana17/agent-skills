# Cloud storage and media

Choose approved AWS S3, Cloudflare R2, Supabase Storage, Cloudinary or equivalent. Confirm object sizes, file types, privacy, retention, access frequency, CDN, regions, egress and transformation costs. Distinguish public assets from private user files. Set account/bucket permissions to least privilege. For Supabase verify storage policies and privileged service access separately.

## Upload protocol
1. Authorize the user and target tenant/resource; reserve storage quota.
2. Generate a server-owned unique object key; do not trust client path or extension. Record pending upload metadata.
3. Issue a short-lived operation-specific signed URL or provider upload policy. Bind supported headers/constraints and verify actual capabilities. A signed PUT may be reusable until expiry and may not enforce length; do not promise otherwise.
4. Client uploads directly or through approved server transport; handle cancellation and multipart limits.
5. Server checks actual object ownership, size, type/content signature, checksum where required and security scanning/quarantine status. Mark ready only after successful verification; reject/clean invalid pending objects through approved retention policy.
6. Release or settle reservation; record object ID rather than permanent private bearer URL.

For reads authorize first, then generate short-lived access or proxy. Signed URLs are transferable bearer capabilities; do not log them, expose through analytics/referrers or cache private content publicly. Validate CORS for intended origins; CORS is not authentication. Prevent path collisions, object overwrite, cross-tenant key access and public ACL drift. For transformations bound dimensions, processing and cost; sanitize untrusted SVG or serve with appropriate isolation. Never allow unrestricted server-side fetch of user-supplied media URL.

## Lifecycle and tests
Define deletion authorization, retention, orphan/multipart cleanup, backups and migration verification. Compare counts, checksums and access policy before cutover. Test unauthorized read/write, expired URL, oversized or mislabeled content, failed upload, duplicate completion, unsafe type, quota races and CDN privacy. Do not delete production objects or export live private files in tests.
