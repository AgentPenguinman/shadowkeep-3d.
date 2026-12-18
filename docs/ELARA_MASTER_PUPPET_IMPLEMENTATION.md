# Elara master-image puppet — implementation and quality status

## Implemented

The studio initializes a weighted 2D triangle mesh from the approved 1024×1536 master image when registered production layers are unavailable.

- 24 × 36 grid: 925 vertices and 1,728 triangles.
- 16-bone hierarchy: root, pelvis, spine, chest, neck, head, left/right hair, upper/lower left/right arms, and left/right thigh/shin.
- Spatially blended per-vertex weights normalized by the mesh engine.
- Conservative idle deformation for breathing, head drift, hair sway, forearm follow-through, and minimal shin motion.
- The puppet is used as the master fallback in the existing studio; the nine-layer compositor remains preferred when approved registered layers are supplied.
- Reduced-motion, pause, recenter, and mobile-friendly canvas scaling remain supported.
- Pointer response is applied as a bounded whole-puppet offset (maximum 3.5 px horizontal / 2.5 px vertical in master coordinates); this is not depth-separated parallax.
- The rig-guide overlay now draws the actual 24 × 36 mesh grid and the 16-bone pivot hierarchy over the preview.
- Expression buttons remain disabled even if nine files pass dimension/alpha checks. The runtime requires explicit distinct-expression artwork approval before `setExpression` can switch facial states.
- Expression presets remain disabled until compatible eye/mouth artwork can be registered without changing the approved face.

## Automated checks

The expression gate has a dedicated test ensuring facial presets cannot be selected before explicit artwork approval. The master-puppet suite also tests bounded pointer offsets and neutral reset.

A Node test workflow was added at `.github/workflows/elara-rig-tests.yml`. It runs the mesh-core and master-puppet tests with Node 22, covering topology, bone references, normalized weights, parent transforms, and finite pose deformation. Check the GitHub Actions run before treating the suite as passing.

## Why this is a fallback, not final NIKKE-quality rigging

The supplied source archive contains independent donor images at different dimensions, not registered layers or a clean layered project. The donors visibly differ in framing and facial rendering from the full-body master. Forcing them into the master would create double features, seams, and silhouette errors.

The current puppet deforms one complete flattened image. It provides restrained mesh-based motion, but cannot produce true independent occlusion, clean hidden-surface reveal, separate coat/hair movement, or authored facial expressions. Large movements are deliberately avoided because the flattened image has no reconstructed surfaces behind overlapping parts.

## Quality decision

This is a usable technical preview and a safer fallback than fabricated layer placement. It does not pass the final artwork-separation or NIKKE-level character-rig quality gate. Do not label it as a finished production character rig.

## Next quality gate

Create compatible full-canvas registered artwork and clean plates from the approved master, then build independently weighted meshes for rear hair, body, face, eyes, mouth, coat, and front hair. Validate a neutral composite against the master before enabling expressive motion.
