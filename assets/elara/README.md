# Elara Voss — separated artwork specification

The approved master reference is `/elara_master.png` (1024 × 1536 px).
All layer exports must use that exact canvas size and alignment. Do not crop
individual parts to their visible bounds: transparent pixels are part of the
alignment contract.

## Required transparent PNGs

| File | Contents | Occlusion / edge rules |
|---|---|---|
| `back-hair.png` | Hair behind head, neck, shoulders and body | Include full rear locks; hide the roots beneath the head/face. |
| `body.png` | Neck, shoulders, torso, arms and visible body silhouette | Extend under face, hair and foreground coat so no gaps appear during motion. |
| `face.png` | Face, ears and skin only | Remove eyes, brows, lashes and mouth; keep clean skin under the replaceable features. |
| `eyes-open.png` | Open eyes and brows as one aligned facial-feature layer | Transparent everywhere else; same facial registration as the master. |
| `eyes-closed.png` | Closed eyelids / lashes and brows | Match the exact eye footprint and registration of the open-eye layer. |
| `mouth-neutral.png` | Neutral mouth | Transparent everywhere else; aligned to the face. |
| `mouth-smile.png` | Smile mouth | Same placement and scale as neutral mouth. |
| `coat-front.png` | Coat lapels, straps, armor and other clothing that must sit in front of the torso | Keep shoulder/neck overlaps that conceal torso seams. |
| `front-hair.png` | Bangs and hair strands in front of face | Keep transparent holes between strands; include full tips, not cropped edges. |

## Export and quality requirements

- PNG with a real alpha channel; no checkerboard, matte, or background color.
- Every file is exactly 1024 × 1536 px and shares the master image origin.
- Preserve Elara's existing face shape, eye spacing, hair silhouette, palette,
  costume details, proportions, and illustration finish.
- Do not redraw or redesign the character. Use the master as the source of truth.
- Where a part passes behind another part, extend it underneath the foreground
  part to provide overlap for motion. Avoid edge-to-edge cutouts.
- Keep antialiased edges clean and avoid white/black fringe halos.
- Do not bake shadows from one movable part onto another layer.

## Expression mapping in the rig

The rig uses the two eye states and two mouth states as reusable feature layers.
The nine expression portraits remain the visual reference set:
Aloof, Serene, Playful, Joyful, Embarrassed, Pouty, Cold Glance, Fierce, Shy.
The current rig maps these to the available eye/mouth combinations. Fine
expression-specific brows, blush, and eye-shape variants can be added as
additional feature layers after the base cutouts are validated.

## Current status

The compositor and expression switching are implemented in `elara-rig.js`.
The nine PNG artwork files are still required before the rig can report
`ELARA LAYERS READY`. This specification intentionally does not create fake
placeholder PNGs or claim the flat master has been separated.
