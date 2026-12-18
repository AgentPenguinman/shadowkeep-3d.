# Elara Voss — Artwork Reconstruction Specification

## Source of truth

- Canonical image: `/elara_master.png`
- Canvas: **1024 × 1536 px**, RGBA PNG.
- The master image is the identity authority. Preserve its face, blue eyes, golden-blonde hair, black fitted tactical outfit with gold trim, silhouette, proportions, and rendering finish.
- Do not use the nine expression portrait references as anatomy cutouts. They are expression references, not registered transparent layers.

## Current constraint

The available master is flattened. It contains no recoverable hidden pixels behind overlapping features. Any pixels reconstructed for occluded regions must be treated as reconstruction, not as original artwork. Never silently substitute guessed content for source pixels.

## Required registered layers

Every production layer must use the exact 1024 × 1536 canvas and original top-left origin. Do not crop individual parts or reposition them to their visible bounds. Transparent pixels must remain transparent.

| File | Contents | Occlusion requirement |
|---|---|---|
| `back-hair.png` | Hair behind head and body | Extend beneath face/torso where needed to avoid gaps during motion |
| `body.png` | Neck, skin and body base | Cleanly continue beneath clothing and face |
| `face.png` | Face base with feature pixels removed | Reconstruct only the small regions hidden by eyes, brows and mouth |
| `eyes-open.png` | Open-eye feature artwork | Match original eye placement, shape, color and linework |
| `eyes-closed.png` | Closed-eye artwork | Registered to the same eye positions |
| `mouth-neutral.png` | Neutral mouth | Registered to original mouth position |
| `mouth-smile.png` | Smile mouth | Same feature footprint and registration |
| `coat-front.png` | Foreground clothing/straps/accessories | Preserve original trim and overlap order |
| `front-hair.png` | Hair crossing the face/body | Preserve strand contours and original silhouette |

## Extraction and reconstruction order

1. Keep an untouched copy of the master and record its dimensions and checksum.
2. Establish the silhouette and visible boundaries for rear hair, body, face, clothing, and front hair.
3. Separate only pixels that are visibly present in the master wherever possible.
4. Reconstruct hidden underlaps only where a layer needs extra coverage for motion. Keep those reconstructed regions conservative and document them.
5. Remove facial features from the face base before adding independent eye and mouth layers.
6. Build closed-eye and alternate-mouth artwork as separate registered feature layers. Do not place a cropped portrait over the flattened master.
7. Export every layer at 1024 × 1536 with alpha; do not trim transparent borders.
8. Validate the composite against the master at 100% opacity and at 50% opacity. Check for halos, seams, doubled linework, missing pixels, and silhouette drift.
9. Test each layer independently and in the complete z-order before enabling animation.

## Acceptance checks

- All nine files exist and decode as PNG.
- Every file is exactly 1024 × 1536.
- Each file contains both visible and transparent pixels.
- All layers share the same origin; no manual alignment correction is required.
- The neutral composite matches the master with no visible duplicate features or gaps.
- Closed eyes and alternate mouths replace, rather than overlay, their open/neutral counterparts.
- Any reconstructed pixels are reviewed as reconstruction; no claim is made that hidden source artwork was recovered.

## Rigging boundary

Registered cutouts enable a 2.5D layered compositor and limited parallax/rotation. They do not by themselves create a true deformable 3D mesh or skeletal rig. Mesh deformation requires separately authored geometry, pivots, and deformation weights. Keep the studio's current master-image preview available until the complete cutout set passes validation.
