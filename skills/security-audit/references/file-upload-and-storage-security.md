# Files, media and storage access

## Review
Identify allowed file types, size/count limits, private/public classes, owner and lifecycle. Validate server-side extension and content signature where appropriate; declared MIME is not sufficient. Generate storage keys server-side; constrain paths, object ownership and namespace. Quarantine untrusted content if necessary and approve scanning/conversion services and data transfer. Prevent execution of uploaded files and unsafe active content rendering; isolate downloads on appropriate origins and set safe content disposition where needed. Bound decompression and image processing resources.

Inspect object storage IAM/policies, public access, signed URL creation and expiry, upload finalization, metadata, CDN caches and deletes. A signed URL is a bearer capability; issue only after authorization, restrict method/object/duration and do not log it. Direct upload constraints and finalization must validate ownership and actual content. Public media can be intentional; private buckets alone do not prove safe application access. Consider versioned objects, backup retention and orphan cleanup.

## Verification
Use benign fixture files with allowed and disallowed types, size boundary, invalid metadata and separate tenant object IDs. Verify unauthorized list/read/write/delete/sign operations denied, expired fixture URL behavior, and allowed downloads work. Test malformed archives only as bounded harmless fixtures in isolation; avoid malware samples or resource exhaustion. Record storage provider and policy revision, not real signed links or object contents.

## Remediation
Preserve approved media workflow and accessibility. Route provider setup to Third-Party Integration. No live object deletion, bucket permission change or paid scan without authorization.
