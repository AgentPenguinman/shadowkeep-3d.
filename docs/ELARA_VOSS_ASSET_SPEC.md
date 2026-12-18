# Elara Voss — 2.5D Character Asset Specification

**Project:** Vanguard / Elara Voss 2.5D Studio  
**Visual benchmark:** premium NIKKE-level 2D character presentation  
**Runtime target:** mobile Safari / iPhone first  
**Production approach:** layered 2D illustration, authored deformation meshes, and depth-aware animation. **No 3D character model is required.**

## 1. Identity lock

- Canonical source: `elara_master.png`, 1024 × 1536 RGBA.
- Preserve Elara's approved face, blue eyes, golden-blonde hair, black fitted tactical outfit, gold trim, silhouette, proportions, palette, and illustration finish.
- Do not redesign, restyle, or replace the master.
- Keep the untouched master available as the studio fallback and visual comparison target.

## 2. Artwork deliverables

Required registered full-canvas PNG layers (all exactly 1024 × 1536, same top-left origin):

1. `back-hair.png` — rear hair and underlap coverage.
2. `body.png` — neck, skin, and body base beneath clothing.
3. `face.png` — clean face base with eyes, brows, and mouth removed.
4. `eyes-open.png` — original open-eye artwork.
5. `eyes-closed.png` — registered closed-eye artwork.
6. `mouth-neutral.png` — neutral mouth.
7. `mouth-smile.png` — alternate smile.
8. `coat-front.png` — foreground garment, straps, and accessories.
9. `front-hair.png` — hair strands crossing the face and body.

Requirements:
- PNG with real transparency; no flattened background or opaque canvas.
- Exact common canvas and origin; never trim transparent borders.
- Preserve edge quality, linework, color, highlights, and silhouette.
- Include conservative hidden underlap reconstruction where animation needs coverage. Document reconstructed pixels; never describe them as recovered source pixels.
- Keep provisional assets out of the production folder until native-resolution composite review passes.

## 3. Visual quality gates

A layer is not production-ready merely because its dimensions and alpha channel pass automated checks.

Each layer must pass:
- Native-resolution visual inspection against the master.
- Composite review at 100% and 50% opacity.
- No doubled features, ghosted strands, gaps, halos, color seams, or silhouette drift.
- Correct occlusion order and enough underlap for intended movement.
- PNG decode, dimensions, alpha, and source checksum checks.

The neutral composite must visually match the approved master before animation is enabled.

## 4. Deformable 2D rig deliverables

The layered compositor is only the first stage. The production rig also needs:
- Authored 2D meshes for the face, hair groups, torso, and flexible garment pieces.
- Named pivots and a documented bone hierarchy.
- Per-vertex bone weights with normalized influence totals.
- Facial controls for eyelids, brows, eye gaze, cheeks, and mouth shapes.
- Independent left/right hair groups with constrained secondary motion.
- A stable neutral pose and reproducible rest-pose geometry.
- A reduced-motion mode and bounded mobile runtime costs.

Do not call the character mesh-rigged until actual mesh geometry, pivots, weights, and deformation tests are present.

## 5. Expression requirements

The nine established expression labels are:
Aloof, Serene, Playful, Joyful, Embarrassed, Pouty, Cold Glance, Fierce, and Shy.

Each must have visually distinct authored feature artwork or independently controllable facial parameters. Reusing the same two eye states and two mouth states under different labels does not count as nine finished expressions.

Blinking must replace the open-eye feature cleanly and return to the current expression without a pop.

## 6. Animation requirements

- Idle breathing with subtle upper-body deformation.
- Natural blink timing and independent eye gaze.
- Hair follow-through with damped, restrained motion.
- Small head and torso movement without silhouette collapse.
- Expression transitions with easing.
- Reduced-motion and pause controls.
- Mobile performance checks on iPhone-class hardware.

## 7. Production workflow

1. Preserve and checksum the master.
2. Recover the best available original component sources and source-relative coordinates.
3. Separate visible pixels without changing their appearance.
4. Reconstruct only missing hidden areas, documenting them.
5. Build and review the clean face base before enabling facial overlays.
6. Register all layers to the master canvas and validate the neutral composite.
7. Author mesh topology, pivots, and weights on approved layers.
8. Test deformations at intended movement limits.
9. Add expressions and animation only after the underlying artwork and deformation pass review.
10. Integrate approved assets into the mobile studio.

## 8. Current status

- Master image: approved identity reference.
- Existing browser studio: registered-layer compositor plus a 16-bone master-image mesh-puppet fallback, bounded pointer response, and an on-stage mesh/bone guide.
- Existing layer imports: dimension/alpha checks only; not visual approval.
- Production registered artwork: not yet approved; the recovered donor sprites are different sizes and have no shared master registration.
- Master-image mesh puppet: implemented and automated tests pass; this is not a separated-part production rig and cannot reveal hidden surfaces.
- Elara-specific multi-layer mesh rig: not yet authored or visually validated.

**Release rule:** never sacrifice Elara's identity or NIKKE-level visual quality to make a checklist appear complete.