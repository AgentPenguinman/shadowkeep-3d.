# Elara Voss — 2.5D Production Roadmap

## Product goal
Build a polished, mobile-first 2.5D character studio for the approved Elara Voss design. The approved master artwork is the identity source of truth. Preserve her face, hair silhouette, palette, costume, proportions, and illustration finish. Do not substitute procedural geometry or claim a flat image is a deformable character rig.

## Current verified baseline — 2026-12-18
- Primary studio: [elara-2d-studio.html](../elara-2d-studio.html)
- Approved master: `/elara_master.png` (1024 × 1536 RGBA PNG)
- Shared compositor: `/elara-rig.js`
- Layer requirements: `/assets/elara/README.md`
- Reconstruction rules: `/docs/ELARA_RECONSTRUCTION_SPEC.md`
- Source audit: `/docs/ELARA_ARTWORK_SOURCE_AUDIT.md`
- The studio now imports the shared compositor. It auto-loads the master from the repository and displays it as a static fallback.
- The compositor checks full-canvas dimensions and transparent alpha before accepting a layer. These checks do not prove visual registration or production readiness. Expressions and layered preview remain locked until all nine files are present.
- Local layer imports are session-only previews. Production files must be committed under `assets/elara/` before they persist across visits.
- **No production cutout layers are currently present.** The expression ZIP contains portrait references, not the nine required cutouts. No editable layered source was supplied.
- The live GitHub Pages build was triggered by the integration merge. A browser/device smoke test is still required before declaring the page visually accepted.

## Current runtime behavior
- With no valid layer pack, the studio shows the approved master image without applying fake facial overlays or pretending that the flattened art is deformable.
- With all nine valid layers, the compositor can render registered layers, switch the currently supported eye/mouth combinations, schedule blinks, apply mild whole-character idle pulse, and use depth-based pointer parallax.
- The nine named expression presets currently map to only two eye states and two mouth states. Several therefore share a feature combination. Unique brows, blush, eye shapes, and mouth artwork are still required for nine genuinely distinct expressions.
- Torso breathing, independent hair sway, and mesh deformation are not complete. They require reviewed pivots, adequate hidden overlap, and eventually authored geometry/weights.

## Production gates (in order)

### Gate 1 — Artwork integrity (BLOCKED)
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

The available master is flattened. Visible pixels can be separated, but occluded pixels cannot be recovered exactly from that file. Any hidden-region reconstruction must be labeled as reconstruction and reviewed before production use.

### Gate 2 — Rig correctness (COMPOSITOR FOUNDATION PRESENT; DEFORMABLE RIG NOT YET BUILT)
- Load layers by stable manifest and report missing/invalid assets.
- Validate dimensions and alpha before enabling the layered compositor.
- Render in documented z-order with mutually exclusive eye and mouth states.
- Add safe blink scheduling, expression selection, pause/reduced-motion behavior, and a flat-master fallback.
- Still required: authored 2D meshes, bone hierarchy, pivots, normalized vertex weights, deformation tests, and independent face/hair/body controls.

### Gate 3 — Animation quality (PARTIAL)
- Current foundation: blink scheduling, mild global idle pulse, depth-based pointer parallax, and reduced-motion support.
- Remaining: subtle torso breathing with a reviewed torso pivot; independent rear/front hair motion with stable roots; expression transitions; additional facial feature art.
- Avoid scaling the entire character as a substitute for body deformation.

### Gate 4 — Studio and mobile performance (CODE INTEGRATION MERGED; DEVICE QA PENDING)
- Preserve iPhone-sized touch targets and responsive layout.
- Add layer/rig readiness diagnostics and clear recovery messages.
- Keep rendering resolution bounded by device pixel ratio and avoid unnecessary allocations per frame.
- Test portrait layout, browser resize/orientation, touch input, page visibility, and long-running animation on iPhone Safari/Brave.
- Keep import workflow optional once production assets are hosted in the repository.

## Expression set
Aloof, Serene, Playful, Joyful, Embarrassed, Pouty, Cold Glance, Fierce, Shy.

## Definition of done
For the 2.5D studio: a new user can open the GitHub Pages studio on an iPhone without re-uploading the master image; see the approved Elara identity; use nine visually distinct expressions; observe believable, pivot-aware layered motion; pause/reset; and receive honest diagnostics if an asset is missing. No feature may be described as functional unless its underlying assets and behavior are present.

A 3D character model is not part of this project scope. The 2.5D release requires approved registered artwork and a real deformable 2D mesh rig; the flat compositor alone does not meet the definition of done.

## Collaboration rules
- Each workstream uses its own branch listed in `ELARA_WORKSTREAMS.md`.
- Keep changes scoped to the assigned files. Do not rewrite shared master art or merge another stream's changes.
- Before editing, inspect current `main` and the workstream branch.
- Commit focused changes with a clear message. Open a pull request into `main`; do not force-push.
- Include screenshots or a concise test report for UI changes. For asset changes, include dimensions, alpha validation, and a contact sheet.
- If a required source asset is unavailable, stop and report the missing input rather than inventing or approximating Elara.


## 2026-12-18 production correction
- Studio import is restricted to PNG, matching the production layer contract.
- Runtime readiness copy now distinguishes automated file checks from visual registration approval.
- `ELARA_VOSS_ASSET_SPEC.md` now describes the agreed 2.5D workflow; no 3D model is required.


## 2026-12-18 — deformation-core implementation
- Added `elara-mesh-rig.js`: textured triangle-mesh renderer, parent-before-child 2D bone hierarchy, pivot transforms, per-vertex normalized multi-bone weights, mesh topology validation, and an explicit grid helper that requires caller-authored weight maps.
- Added `tests/elara-mesh-rig.test.mjs` for weight normalization, invalid weights, hierarchical deformation, and degenerate topology.
- This is reusable rigging infrastructure, **not yet Elara's authored production rig**. It is not wired into the studio because no registered production layer artwork, Elara-specific mesh topology, pivots, or weights have passed review.
- The original component-source archive described in the handoff is not currently present in the GitHub repository or retrievable Library files in this session. The repo contains the flattened master and the separate expression archive only. The expression archive is not a substitute for the component-source archive.
- Artwork production remains blocked until the original component-source archive is made accessible again or its component files are committed to the repository. The flattened master alone cannot reveal the hidden pixels behind eyes, mouth, hair, or clothing.
