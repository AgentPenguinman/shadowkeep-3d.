# Elara master-image puppet — implementation and quality status

## Implemented

The studio now initializes a weighted 2D triangle mesh from the approved 1024×1536 master image when registered production layers are unavailable.

- 20 × 30 grid (651 vertices, 1,200 triangles).
- 12-bone hierarchy: root, pelvis, spine, chest, neck, head, left/right hair, left/right arm, left/right leg.
- Per-vertex spatially blended weights normalized by the mesh engine.
- Conservative idle deformation for breathing, head drift, hair sway, and arm follow-through.
- The puppet is used as the master fallback in the existing studio; the existing nine-layer compositor remains preferred when all approved layers are supplied.
- Reduced-motion and pause controls continue to apply.
- Expression presets remain disabled until compatible eye/mouth art can be registered without changing the approved face.

## Why this is a fallback, not final NIKKE-quality rigging

The available source archive contains independent donor images at different dimensions, not registered layers or a clean layered project. The donors visibly differ in framing and facial orientation from the full-body master. Forcing them into the master would create double features, seams, and silhouette errors.

The current puppet deforms one complete flattened image. It can provide restrained mesh-based motion, but cannot produce true independent occlusion, clean hidden-surface reveal, separate coat/hair movement, or authored facial expressions. Large movements are deliberately avoided because the flattened image has no reconstructed surfaces behind overlapping parts.

## Quality decision

This is a usable technical preview and a safer fallback than fabricated layer placement. It does not pass the final artwork-separation or NIKKE-level character-rig quality gate. Do not label it as a finished production character rig.

## Next quality gate

Obtain or create compatible full-canvas registered artwork and clean plates, then build independently weighted meshes for rear hair, body, face, eyes, mouth, coat, and front hair. Validate a neutral composite against the master before enabling expressive motion.
