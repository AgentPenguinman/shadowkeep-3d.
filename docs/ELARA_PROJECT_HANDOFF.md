# Elara Voss — Project Handoff

Last reconciled: 2026-12-18

## Source of truth
- Character: Elara Voss, original adult sci-fi military heroine.
- Approved identity reference: `/elara_master.png`, 1024 × 1536 RGBA PNG.
- Repository: [AgentPenguinman/shadowkeep-3d.](https://github.com/AgentPenguinman/shadowkeep-3d.)
- Primary studio: [Elara 2.5D Studio](https://agentpenguinman.github.io/shadowkeep-3d./elara-2d-studio.html)
- Preserve the approved face, silhouette, long golden-blonde hair, blue eyes, dark tactical outfit, gold trim, palette, proportions, and illustration finish. Do not redesign without approval.

## Established expressions
Keep these nine names and their established artwork as the expression reference set:
1. Aloof
2. Serene
3. Playful
4. Joyful
5. Embarrassed
6. Pouty
7. Cold Glance
8. Fierce
9. Shy

## Current implementation
- `elara-2d-studio.html` imports `elara-rig.js`; the previous duplicate canvas renderer has been removed from the primary page.
- The approved master auto-loads from the repository. It remains a static fallback when the production cutout set is incomplete.
- The rig checks exact 1024 × 1536 dimensions and verifies that each layer has both visible and transparent pixels.
- Expression buttons and layered animation remain disabled until all nine required layers pass validation.
- Local imports are temporary session previews, not persistent repository assets.
- The compositor supports layer z-order, mutually exclusive eye/mouth states, automatic blinking, subtle whole-character idle pulse, depth-based pointer parallax, reduced-motion handling, and cleanup.
- The code is a 2.5D cutout compositor, not a skeletal/deformable 3D model.
- GitHub Pages build and deployment completed successfully for the integrated studio.

## Artwork audit and blocker
- `elara_master.png` is the approved flattened identity reference.
- `elara_expression_assets.zip` contains nine expression portrait PNGs. They are reference images, not full-canvas transparent cutouts; do not rename or substitute them for production layers.
- The inspected private reference repository contained Draw Things UI screenshots, not clean character exports.
- No editable PSD, Krita, Procreate, or equivalent layered source was supplied.
- No production cutout PNGs are present in `assets/elara/`; that directory currently contains its README.
- Because the master is flattened, hidden pixels behind hair, face, and clothing cannot be recovered exactly. If reconstruction is used, those regions must be identified as reconstructed and reviewed; never call them recovered originals.

## Mint reference status
- The active Mint Project is `Vanguard - Elara`.
- The approved `elara_master.png` was imported directly from the public GitHub raw file into that project as a reusable reference image on 2026-12-18.
- One earlier standalone model-generation attempt is recorded as failed and has no usable model output. It is not being treated as a source asset or retried automatically.
- No new paid model generation has been started. The riggable-character generation remains a separate production step and requires explicit user approval before spending credits.

## Required 2D cutout layer package
Export each as a transparent PNG with a real alpha channel, exactly 1024 × 1536 px, sharing the master origin. Do not crop to visible bounds.

| Filename | Layer |
|---|---|
| `back-hair.png` | Rear hair behind head/body |
| `body.png` | Neck, shoulders, torso, arms, body silhouette |
| `face.png` | Face, ears, skin only; no eyes/brows/mouth |
| `eyes-open.png` | Open eyes and brows |
| `eyes-closed.png` | Closed lids/lashes and brows |
| `mouth-neutral.png` | Neutral mouth |
| `mouth-smile.png` | Smile mouth |
| `coat-front.png` | Foreground coat, lapels, straps, armor |
| `front-hair.png` | Bangs and front strands |

Preserve overlap under foreground parts, clean antialiased edges, transparent holes between hair strands, and avoid baking movable-part shadows onto other layers. Do not create fake placeholder layers or claim the master has been separated.

## Current expression limitation
The compositor currently has two eye states and two mouth states. The nine preset names are wired, but some presets share the same eye/mouth combination. Each distinct expression still needs its own reviewed feature variations (brows, lids, blush, mouth shapes) before all nine can be called visually complete.

## Current 3D target
`docs/ELARA_VOSS_ASSET_SPEC.md` defines the separate full 3D deliverable: optimized rigged GLB, editable Blender source, materials, bones, morph targets, animation clips, and a real mobile validation capture. No finished production GLB or source scene has been delivered. A static concept image or procedural placeholder does not pass the quality gate.

## Next production sequence
1. Complete a browser/device smoke test of the merged studio on iPhone Safari/Brave.
2. Produce and review the nine transparent, registered cutouts. Keep reconstructed hidden regions clearly identified.
3. Commit approved PNGs under `assets/elara/` and confirm the hosted studio loads them without manual import.
4. Expand the expression art beyond the current two-eye/two-mouth mapping.
5. Author and validate torso/hair pivots and overlap regions; add breathing and hair motion only after those checks.
6. Obtain explicit approval for the riggable-character generation, then inspect and integrate the resulting model without changing the approved identity.
7. Continue the separate 3D production track against `docs/ELARA_VOSS_ASSET_SPEC.md`.

## Important distinction
The current implementation is an interim 2D cutout-animation foundation. It is not the final 3D character model. Keep both tracks aligned to the same approved Elara identity, but do not confuse a working 2D preview with a completed 3D rig.
