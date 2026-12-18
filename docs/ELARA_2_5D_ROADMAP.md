# Elara Voss — 2.5D Production Roadmap

## Product goal
Build a polished, mobile-first 2.5D character studio for the approved Elara Voss design. The approved master artwork is the identity source of truth. Preserve her face, hair silhouette, palette, costume, proportions, and illustration finish. Do not substitute procedural geometry or claim a flat image is a deformable character rig.

## Current verified baseline
- Studio entry: `/elara-2d-studio.html`
- Master artwork: `/elara_master.png` (expected 1024 × 1536)
- Existing compositor: `/elara-rig.js`
- Layer specification: `/assets/elara/README.md`
- Nine required aligned transparent layers are specified but are not yet present as validated production assets.
- The current studio preview provides master-image display, restrained idle motion, pointer parallax, lighting controls, expression labels, and manual layer upload slots. It is a prototype, not a finished 2.5D rig.

## Production gates (in order)

### Gate 1 — Artwork integrity
Deliver nine full-canvas transparent PNGs at exactly 1024 × 1536, all registered to the master origin:
1. back-hair.png
2. body.png
3. face.png (clean skin base; no eyes, brows, lashes, or mouth)
4. eyes-open.png
5. eyes-closed.png
6. mouth-neutral.png
7. mouth-smile.png
8. coat-front.png
9. front-hair.png

Acceptance: real alpha channel; no matte/checkerboard; no cropped canvas; no visible seams at rest; hidden overlap behind occluding parts; no redesign or identity drift. Do not fabricate missing pixels or treat rough automated masks as approved final art. Record uncertain areas for review.

### Gate 2 — Rig correctness
- Load layers by stable manifest and report missing/invalid assets.
- Validate dimensions and alpha before enabling the production rig.
- Render in documented z-order with mutually exclusive eye and mouth states.
- Add a safe blink scheduler, expression selection, and deterministic pause/reset.
- Add mesh/bone deformation only after the source layers and overlap regions pass review.
- Keep a flat-master fallback and clearly label it as fallback.

### Gate 3 — Animation quality
- Add subtle breathing with torso pivot and stable shoulder/neck overlaps.
- Add separate rear/front hair motion with restrained amplitude and no detached-looking roots.
- Add blink timing and expression transitions.
- Provide pause, reduced-motion, and reset controls.
- Avoid scaling the entire character as a substitute for body deformation.

### Gate 4 — Studio and mobile performance
- Preserve iPhone-sized touch targets and responsive layout.
- Add layer/rig readiness diagnostics and clear recovery messages.
- Keep rendering resolution bounded by device pixel ratio and avoid unnecessary allocations per frame.
- Test portrait layout, browser resize/orientation, touch input, and long-running animation.
- Keep upload/import workflow optional once production assets are hosted in the repository.

## Expression set
Aloof, Serene, Playful, Joyful, Embarrassed, Pouty, Cold Glance, Fierce, Shy.

## Definition of done
A new user can open the GitHub Pages studio on an iPhone without re-uploading the master image; see the approved Elara identity; select expressions; observe believable, subtle layered motion; pause/reset; and receive honest diagnostics if an asset is missing. No feature may be described as functional unless its underlying assets and behavior are present.

## Collaboration rules
- Each workstream uses its own branch listed in `ELARA_WORKSTREAMS.md`.
- Keep changes scoped to the assigned files. Do not rewrite shared master art or merge another stream's changes.
- Before editing, inspect current `main` and the workstream branch.
- Commit focused changes with a clear message. Open a pull request into `main`; do not force-push.
- Include screenshots or a concise test report for UI changes. For asset changes, include dimensions, alpha validation, and a contact sheet.
- If a required source asset is unavailable, stop and report the missing input rather than inventing or approximating Elara.
