# Elara Voss source archive intake — 2026-12-18

## Intake result

The previously missing `Elara_Extracted_Component_Sources.zip` has now been supplied in this session and inspected. It contains seven RGBA PNGs:

| Source | Dimensions | Intended content |
|---|---:|---|
| `back-hair-source.png` | 380×390 | Rear hair |
| `body-torso-source.png` | 275×345 | Torso / body garment |
| `coat-front-source.png` | 410×390 | Front coat |
| `eyes-variations-source.png` | 295×310 | Eye variation atlas |
| `face-source.png` | 234×350 | Face base |
| `front-hair-source.png` | 325×390 | Front hair |
| `mouth-variations-source.png` | 305×185 | Mouth variation atlas |

All seven images are RGBA with meaningful transparency (alpha ranges from 0 to approximately 253/254).

## Sprite extraction performed

A local extraction pass created tight alpha-bounds crops for the five primary components, separated the eye atlas into ten individual eye sprites (five paired rows), and separated the mouth atlas into eight mouth sprites. The eye artwork at the top of the mouth atlas was intentionally excluded from the mouth extraction.

This produces 23 usable source crops plus the original archive and an extraction manifest. These are **source sprites**, not registered production layers.

## Important quality findings

- The source PNGs have different canvas sizes and do not contain a shared 1024×1536 registration canvas or placement metadata.
- Small detached alpha fragments occur near the edges of several source images. Primary crops retain substantial connected artwork and exclude tiny detached fragments; they still require visual review.
- The torso source is torso-only, not a complete full-body layer.
- The coat-front source is a separate garment component, not a complete body/coat composite.
- The eye atlas contains five paired rows; the mouth atlas contains eight mouth sprites.
- The archive does not include a separate closed-eye layer explicitly named as such; a candidate may be selected from the eye atlas only after visual inspection against the master.
- The supplied source files alone do not prove exact alignment with `elara_master.png`.

## Next required production pass

1. Compare each sprite against the canonical `elara_master.png` at its intended scale and placement.
2. Establish exact transforms/registration coordinates and build full-canvas 1024×1536 transparent layers.
3. Reconstruct missing occluded pixels only where source coverage genuinely permits; do not fabricate hidden anatomy or hair details.
4. Composite all layers in order and run pixel/visual QA against the master.
5. Only after the composite is approved, author Elara-specific mesh topology, pivots, bone hierarchy, and normalized vertex weights.

## Status

- Source archive recovered: **yes**.
- Source sprites extracted: **yes**.
- Full-canvas registered layers: **not yet**.
- Composite match approved: **not yet**.
- Elara-specific weighted mesh rig: **not yet**.
- Generic 2D mesh deformation engine: exists in `elara-mesh-rig.js`.

No step should be marked complete based only on the source archive inventory or automated alpha checks.
