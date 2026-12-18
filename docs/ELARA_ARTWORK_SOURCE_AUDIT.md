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
