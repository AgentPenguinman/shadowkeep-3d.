# Elara Voss artwork source audit

Last reconciled: 2026-12-18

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

## Additional source check
The inspected private `AgentPenguinman/harem-chat` repository contains `IMG_5599.png` and `IMG_5600.png`. Both are 1125 × 2436 RGB screenshots of the Draw Things interface, not clean character exports. They include interface chrome, prompt text, checkerboard canvas and partial neighboring content. They are not suitable for production cutouts or rig layers. The comparison note also reports face/outfit drift; the approved master remains canonical.

## Current source inventory conclusion
No editable layered source or clean source cutouts have been found in the inspected repository contents. The user confirmed no layered PSD, Procreate, or Krita source is available.

Available assets:
- approved flattened master image;
- nine expression-reference PNGs in the ZIP archive;
- two Draw Things UI screenshots in the private reference repository.

This is not enough to recover hidden pixels exactly. The master can support visible-pixel extraction, but regions occluded by hair, face, and clothing require reconstruction. Any reconstructed pixels must be clearly identified and reviewed; they must not be described as recovered original artwork.

## Required production layers
`back-hair.png`, `body.png`, `face.png`, `eyes-open.png`, `eyes-closed.png`, `mouth-neutral.png`, `mouth-smile.png`, `coat-front.png`, `front-hair.png`.

All must be true-alpha PNGs at 1024 × 1536 with identical canvas origin and overlap under occluding parts.

## Acceptance gate
- Confirm exact dimensions and RGBA/alpha.
- Inspect each layer over a contrasting background.
- Composite all layers in z-order and compare against the master at rest.
- Check seams, halos, missing pixels, and hidden overlap.
- Review all reconstructed regions against the approved identity.
- Only then enable layered-ready status in the studio.
