# Reusable 3D planning and handoff templates

Use these as sections in the canonical existing MD files or page/component specs. Do not create redundant standalone documents. Mark unresolved fields TBD and link question IDs. Examples are specifications, not approvals.

## T01 — Scene contract (DESIGN / COMPONENTS)
```yaml
scene_id: SCN-001
requirement_ids: []
page_and_mount: TBD
purpose: TBD
decorative_or_functional: TBD
model_ids: []
scene_graph_and_ownership: TBD
coordinate_system_and_units: TBD
camera_and_safe_zone: TBD
lighting_and_material_ids: []
interaction_ids: []
quality_tiers: TBD
poster_and_failure_behavior: TBD
acceptance_ids: []
status: DRAFT
```

## T02 — Model brief (ASSETS / BRAND-KIT)
```yaml
model_id: MDL-001
source_and_license: TBD
editable_master: TBD
approved_silhouette: TBD
modeling_method: TBD
units_bounds_pivot_axes: TBD
topology_and_uvs: TBD
materials_and_textures: TBD
clips_and_rig: TBD
export_format_and_extensions: TBD
triangle_count_and_transfer_bytes: TBD
runtime_variants: TBD
validation_evidence: TBD
```

## T03 — Look development (DESIGN / STYLE-GUIDE)
- Material ID, model/face assignment, approved palette and references:
- PBR parameters, map roles/color spaces, UVs and normal handling:
- Key/fill/rim/environment, tone mapping and exposure:
- Shadow, transmission and post effects by quality tier:
- Front/oblique/side reference evidence and contrast criteria:
- Approval revision, unresolved decisions and test IDs:

## T04 — Shader contract (JS-RULES / ANIMATIONS)
- Shader ID, visual goal, supported renderer/version, fallback material:
- Vertex/fragment or TSL/node stages, coordinate spaces:
- Uniform schema (type, units, range, owner, update frequency):
- Geometry bounds/normals and texture color roles:
- Maximum complexity and resolution budget, failure handling:
- Compile/render evidence, quality variants and teardown owner:

## T05 — Camera and motion storyboard (ANIMATIONS)
| Beat / label | Time or progress | Model pose | Camera position / target | DOM motion | Input owner | Reduced motion |
|---|---|---|---|---|---|---|
| intro | TBD | TBD | TBD | TBD | TBD | final pose |
| rest | TBD | TBD | TBD | TBD | TBD | static |

Record easing, overlap, delta smoothing, interruptions, scroll reversal, resize, route transitions, reset behavior, frame owner and cleanup. Link MOT/SCN IDs and approved revision.

## T06 — Interaction matrix (USER-FLOW / ACCESSIBILITY)
| Task | Pointer | Touch | Keyboard / DOM equivalent | Reduced motion | Failure fallback | Test ID |
|---|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | TBD | TBD |

## T07 — Quality and performance budget (PERFORMANCE)
| Tier | Target devices/evidence | DPR/pixel cap | Triangle/draw budgets | Transfer bytes | Frame-time target | Effects | Fallback |
|---|---|---|---|---|---|---|---|
| low | TBD | TBD | TBD | TBD | TBD | TBD | poster |
| high | TBD | TBD | TBD | TBD | TBD | TBD | low |

Include total page budget, cold/warm loading, p95 frame times, quality switching criteria, measured baseline and owner-approved tradeoffs.

## T08 — Platform integration (ARCHITECTURE / DEPENDENCIES / JS-RULES)
- Framework and installed/pinned versions; renderer/backend choice and reason:
- Mount selector/client boundary and code placement (Webflow head/body/embed if relevant):
- Asset origins, loaders, decoder paths, CORS/CSP and license:
- Render, camera, timeline, input and scroll owners:
- Cache ownership, route/CMS behavior, loading/failure and cleanup:
- Approval scope and rollback:

## T09 — Lifecycle resource registry (JS-RULES / TESTING)
| Resource ID | Creation site | Owned/shared | Consumer(s) | Stop/dispose action | Test evidence |
|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | TBD |

## T10 — Runtime test record (TESTING / QA-CHECKLIST)
| Test ID | SCN/REQ ID | Browser/device/GPU | Setup and actions | Expected | Observed | Evidence | Result |
|---|---|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | Not run | None | NOT RUN |

## T11 — Asset provenance and handoff (ASSETS / HANDOVER)
- Asset inventory, source and rights; editable files vs generated exports:
- Build/export instructions and reproducible settings, runtime paths and required versions:
- Scene IDs, public controls, customization points and ownership:
- Quality tiers, fallback and measured performance report:
- Verification, untested cases, known issues, rollback and maintenance:

## T12 — Material change request (DECISIONS / change request record)
- CR ID and current approved revision; requested model/material/motion change:
- Affected requirements, models, scene components, docs, dependencies and tests:
- Alternatives and costs, accessibility and performance implications:
- Proposed specification, approval evidence (not self-approved), implementation scope:
- Actual results and synchronization after verification:
