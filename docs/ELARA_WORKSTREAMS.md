# Elara Voss — Parallel Workstreams

This file coordinates independent contributors (including separately opened AI chats). ChatGPT cannot create or operate those chats; use these branch names and task briefs to keep work isolated.

| Workstream | Branch | Scope | Primary deliverable |
|---|---|---|---|
| Artwork | `workstream/elara-artwork` | Recover/prepare registered source cutouts; preserve identity | Validated nine-layer artwork pack and validation report |
| Rigging | `workstream/elara-rigging` | Compositor, manifest, validation, expression/blink mechanics | Reliable layered renderer; no fake mesh rig |
| Animation | `workstream/elara-animation` | Breathing, hair motion, expression transitions, reduced motion | Subtle, controllable animation behaviors |
| Studio | `workstream/elara-studio` | Mobile UI, diagnostics, import flow, performance | iPhone-ready studio experience |

## Task briefs

### 1. Artwork — `workstream/elara-artwork`
Use `elara_master.png` and existing project artwork as the sole identity reference. Inspect existing assets before creating anything. Produce the nine files listed in `assets/elara/README.md`, each 1024 × 1536 with transparent background and exact shared registration. Preserve Elara's face, blue eyes, blonde hair, black/gold costume, silhouette, and illustration finish. Do not redraw her. Do not use rough automatic segmentation as final without edge/occlusion review. If the available source does not permit a clean cutout, document the exact missing source material and stop. Include a contact sheet and validation report.

### 2. Rigging — `workstream/elara-rigging`
Inspect `elara-rig.js` and `assets/elara/README.md`. Improve asset manifest loading, dimensions/alpha checks, z-order, expression state selection, and blink behavior. Maintain a graceful master-image fallback. Do not claim mesh deformation or skeletal rigging unless real deformation data and pivots are implemented. Do not alter artwork.

### 3. Animation — `workstream/elara-animation`
Build on the existing rig API, coordinating interface changes with Rigging through documented contracts. Implement restrained breathing, hair sway with stable roots, blink timing, and smooth expression transitions. Add pause/reduced-motion behavior. Do not animate the flattened master as if it were separated anatomy, and do not change the character design.

### 4. Studio — `workstream/elara-studio`
Improve `elara-2d-studio.html` for iPhone portrait use: readable controls, touch targets, readiness/error diagnostics, import state, resize/orientation handling, and bounded rendering cost. Keep the approved master auto-loading from the repository. Do not duplicate rig logic that belongs in `elara-rig.js`.

## Shared integration contract
- Master: `/elara_master.png`, 1024 × 1536.
- Layer directory: `/assets/elara/`.
- Required layer filenames and export rules: `/assets/elara/README.md`.
- Expression labels: Aloof, Serene, Playful, Joyful, Embarrassed, Pouty, Cold Glance, Fierce, Shy.
- Keep all nine layer canvases registered to the same top-left origin.
- Pull latest `main` before opening a PR. Avoid editing the same file across streams without coordination.
- PRs must state changed files, tests performed, known limitations, and whether the change depends on another stream.
