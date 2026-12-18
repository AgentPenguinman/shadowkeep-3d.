# Elara Voss source archive intake — 2026-12-18

## Intake result

The original source archive and canonical master have both been supplied in this session and inspected.

- Master: `elara_master(1).png`, 1024×1536 RGBA.
- Archive: `Elara_Extracted_Component_Sources(1).zip`, seven transparent RGBA PNGs.

| Source | Dimensions | Intended content |
|---|---:|---|
| `back-hair-source.png` | 380×390 | Rear hair |
| `body-torso-source.png` | 275×345 | Torso |
| `coat-front-source.png` | 410×390 | Front coat |
| `eyes-variations-source.png` | 295×310 | Eye variation atlas |
| `face-source.png` | 234×350 | Face base |
| `front-hair-source.png` | 325×390 | Front hair |
| `mouth-variations-source.png` | 305×185 | Mouth variation atlas |

All seven source images contain meaningful alpha transparency.

## Sprite extraction performed

The eye atlas was separated into five paired eye sprite sets. The mouth atlas was separated into eight mouth sprites; the eye artwork present at the top of the mouth atlas was excluded. The resulting local package contains the original source PNGs, extracted sprites, master reference, contact sheet, and an intake manifest.

## Visual and technical findings

- The master is a full-body illustration with a 1024×1536 transparent canvas.
- Source PNGs have different canvas sizes and no shared 1024×1536 registration canvas or placement metadata.
- The torso source is torso-only, not a complete body layer.
- The coat-front source is a separate garment component, not a complete body/coat composite.
- Eye and mouth sprites are atlas extractions, not yet fitted to the master face.
- The source archive does not include certified full-canvas registered layers, clean plates, or coordinates.
- The flattened master cannot reveal pixels hidden behind overlapping hair, face, arms, or clothing.

## Status

- Original source archive recovered: **complete**.
- Canonical master received and dimensions verified: **complete**.
- Eye and mouth atlas sprites extracted: **complete**.
- Full-canvas registered production layers: **not complete**.
- Composite reconstruction and visual approval: **not complete**.
- Elara-specific mesh topology, pivots, weights, and deformation QA: **not complete**.
- Generic weighted 2D mesh deformation engine: **implemented in repository**, but not yet integrated with approved Elara artwork.

## Quality gate and next operation

Do not guess layer offsets, independently stretch components to force a fit, or claim the master has been separated. Register donor components against matching visual landmarks, create full-canvas layers only when their placement is supported, reconstruct occluded artwork where possible, and inspect a complete composite against the master. After the layer composite is approved, author Elara-specific mesh topology, bone pivots, normalized vertex weights, and deformation tests.

The project remains a high-quality 2.5D illustrated-character rig. A 3D character model is explicitly out of scope.
