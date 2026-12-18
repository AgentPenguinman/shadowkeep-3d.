# Elara Voss artwork source audit

## Verified source assets
- `elara_master.png`: 1024 × 1536 RGBA PNG. This remains the approved identity reference.
- `elara_expression_assets.zip`: archive inventory contains nine PNG files:
  - `elara_01_aloof.png`
  - `elara_02_serene.png`
  - `elara_03_playful.png`
  - `elara_04_joyful.png`
  - `elara_05_embarrassed.png`
  - `elara_06_pouty.png`
  - `elara_07_cold_glance.png`
  - `elara_08_fierce.png`
  - `elara_09_shy.png`

## Finding
The archive is an expression-reference set, not the nine anatomical/feature cutout layers defined in `assets/elara/README.md`. These portrait images must not be renamed or substituted for the production layers.

## Required production layers
`back-hair.png`, `body.png`, `face.png`, `eyes-open.png`, `eyes-closed.png`, `mouth-neutral.png`, `mouth-smile.png`, `coat-front.png`, `front-hair.png`.

All must be true-alpha PNGs at 1024 × 1536 with identical canvas origin and overlap under occluding parts.

## Next extraction input
Preferred: editable layered source artwork (PSD, Krita, or Procreate layer export) preserving the original character construction.

If no layered source exists, use the master plus expression portraits as visual references for a manual cutout/reconstruction workflow. Reconstructed hidden areas must be clearly marked for review; do not invent unseen design details or call the result approved until inspected against the master.

## Acceptance gate
- Confirm exact dimensions and RGBA/alpha.
- Inspect each layer over a contrasting background.
- Composite all layers in z-order and compare against the master at rest.
- Check seams, halos, missing pixels, and hidden overlap.
- Only then enable layered-ready status in the studio.


## Additional source check — private reference repository
The private `AgentPenguinman/harem-chat` repository contains `IMG_5599.png` and `IMG_5600.png`. Both are 1125 × 2436 RGB screenshots of the Draw Things interface, not clean character exports. The comparison note in that repository confirms they contain interface chrome, prompt text, checkerboard canvas, and partial neighboring content. They are not suitable for production cutouts or as rig layers.

The comparison note also confirms the approved master remains the canonical identity reference. The two screenshots show outfit and face drift and must not replace the master.

## Current source inventory conclusion
No editable layered source or clean source cutouts have been found in the inspected repository contents so far. The current assets are:
- approved master image;
- nine expression reference PNGs in the ZIP archive;
- two Draw Things UI screenshots in the private reference repository.

This is not enough to produce clean, reviewable anatomy layers without reconstruction. The project must not label the rig as production-layer-ready until the required source material is supplied or a manually reconstructed layer pack is reviewed.
