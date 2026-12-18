# Elara Voss source archive intake — 2026-12-18

## Intake result

The original source archive and canonical master have both been supplied and inspected.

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

All seven source images contain meaningful alpha transparency. The master is 1024×1536 RGBA with a non-opaque alpha channel.

## Sprite extraction performed

The eye atlas was separated into five paired eye sprite sets. The mouth atlas was separated into eight mouth sprites; eye artwork appearing at the top of the mouth atlas was excluded. The local intake package includes the original source PNGs, extracted sprites, master reference, contact sheet, and manifest.

## Master-to-source visual QA

A visual comparison was performed against the newly supplied master. The source files are useful component/donor artwork, but they are not proven pixel-aligned cutouts of the master:

- The face donor is a separate face-base illustration with its own facial geometry and pre-rendered features. It is not a clean master face plate, and its eye/mouth artwork cannot simply replace the master features without a registration and style/shape check.
- The torso donor covers only the upper torso. It cannot replace the full character body or restore the lower body.
- The coat-front donor has a distinct front opening/lining treatment from the master and is not a complete master coat cutout.
- Rear-hair and front-hair donors have no certified placement coordinates or shared registration canvas. Their silhouette and overlap must be checked against the master before use.
- Eye and mouth atlas sprites are extracted source variations, not registered facial features.
- None of the seven source files contains a shared 1024×1536 registration canvas, placement metadata, or a clean plate showing the pixels hidden beneath overlapping components.

These are substantive compatibility issues, not merely missing metadata. A guessed transform or independently stretched donor could create visible doubled contours, mismatched anatomy, or a composite that no longer matches the approved identity.

## Status

- Original source archive recovered: **complete**.
- Canonical master received and dimensions verified: **complete**.
- Eye and mouth atlas sprites extracted: **complete**.
- Master/source visual compatibility audit: **complete; limitations documented**.
- Full-canvas registered production layers: **not complete**.
- Composite reconstruction and visual approval: **not complete**.
- Elara-specific mesh topology, pivots, weights, and deformation QA: **not complete**.
- Generic weighted 2D mesh deformation engine: **implemented in repository**, not yet integrated with approved Elara artwork.

## Quality gate and next operation

Do not guess layer offsets, independently stretch components to force a fit, or claim the master has been separated. For each donor, registration must be supported by matching landmarks and verified in an overlay at the master canvas size. Any incompatible donor must be treated as a reference for a newly reconstructed layer, not pasted over the master. The final composite must be visually compared against the canonical master before the artwork is approved.

After registered layers are approved, author Elara-specific mesh topology, bone pivots, normalized vertex weights, and deformation tests. A rig cannot be honestly marked complete until the actual approved Elara artwork deforms without tearing, sliding, or contour breaks.

The project remains a high-quality 2.5D illustrated-character rig. A 3D character model is explicitly out of scope.
