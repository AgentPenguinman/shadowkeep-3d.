# Elara Voss — Project Handoff

Last reconciled: 2026-12-14

## Source of truth

- Character: Elara Voss, original adult sci-fi military heroine.
- Approved identity reference: `/elara_master.png`, 1024 × 1536 px.
- Repository: [AgentPenguinman/shadowkeep-3d.](https://github.com/AgentPenguinman/shadowkeep-3d.)
- Studio: [Elara Animation Studio](https://agentpenguinman.github.io/shadowkeep-3d./elara-layer-studio.html)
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

## Existing work

- The repository master image and expression ZIP are present.
- `elara-rig.js` contains a nine-layer compositor, expression switching, blinking, breathing, and hair-sway foundations.
- `elara-layer-studio.html` contains the mobile-first preview, expression panel, joint controls, layer manager, and keyframe timeline.
- `docs/ELARA_VOSS_ASSET_SPEC.md` defines the eventual production 3D character requirements and quality gate.
- `assets/elara/README.md` defines the nine aligned transparent PNG exports.
- The nine separated PNGs are not yet present. The `assets/elara/` directory currently contains its README only. Existing flattened expression/construction assets are references, not substitutes for aligned cutouts.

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

## Recent studio maintenance

- Corrected the studio layer key from `rearHair` to `backHair`, matching the rig's expected key.
- Added dimension checks so imported cutouts must match the master (or the first imported layer) before they are accepted.
- Changed the preview to draw the published master through the canvas compositor, so imported aligned layers can actually render over it instead of remaining hidden behind the master preview image.

## Mint snapshot

- Mint Project `Vanguard - Elara` exists and is active.
- The project currently reports 0 chats and 0 project-linked assets.
- Account-wide Mint assets show one model generation in progress, but it is not currently associated with the Vanguard - Elara project. Do not assume it is the completed Elara model or import it without inspecting its result.

## Next development sequence

1. Audit the existing master and expression/construction references for reusable pixel regions; do not redraw or alter the approved identity.
2. Produce the nine transparent, full-canvas cutouts from the approved master/reference artwork.
3. Validate dimensions, alpha transparency, alignment, facial registration, and occlusion overlaps.
4. Add the PNGs under `assets/elara/` using the exact filenames above.
5. Connect the studio to `elara-rig.js`, validate every layer and expression, and test the compositor on iPhone Safari/Brave.
6. Continue the separate 3D production track against `docs/ELARA_VOSS_ASSET_SPEC.md`. The final 3D deliverables are a rigged, optimized GLB, editable source scene, embedded animations/morph targets, and a real validation capture. A static image or procedural placeholder does not pass the quality gate.

## Important distinction

The current nine-layer compositor is an interim 2D cutout-animation foundation. It is not the final 3D character model. Keep both tracks aligned to the same approved Elara identity, but do not confuse a working 2D preview with a completed 3D rig.
