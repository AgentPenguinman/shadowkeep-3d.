# Elara Voss — Character Asset Production Specification

**Project:** Vanguard Character Studio  
**Character:** Elara Voss  
**Asset status:** Approved visual direction; production model not yet supplied  
**Target runtime:** Three.js / GLB, mobile Safari and Brave first

This document is the handoff contract for the production character. The approved concept is the source of truth. Do not redesign her silhouette, outfit, palette, or overall attitude without approval.

## 1. Character identity and visual target

Elara Voss is an original adult sci-fi military heroine. The visual benchmark is premium anime-style character presentation from high-end gacha action games: refined facial construction, appealing but believable anatomy, clean silhouette, layered materials, expressive eyes, and carefully authored hair.

- Adult woman; confident, composed, subtly seductive expression.
- Long, flowing golden-blonde hair with distinct large locks and finer strand groups.
- Clear blue eyes, carefully layered iris, pupil, limbal ring, and catchlights.
- Fitted midnight/black tactical bodysuit with gold military trim and insignia.
- Tailored officer-jacket elements, tasteful armored chest and waist pieces, gloves, thigh equipment/holster, and tall combat boots.
- Premium dark navy, black, warm gold, and restrained cool-blue accents.
- Keep the design elegant and military, not cluttered with arbitrary sci-fi greebles.

## 2. Required deliverables

The character is not complete until all of these are delivered:

1. elara_voss.glb — optimized runtime model, skeleton, skinning, materials, and embedded textures.
2. elara_voss_source.blend — editable source scene with named collections and a clean rig.
3. Texture source files — packed in the GLB and retained separately in the source project.
4. Animation clips embedded in the GLB.
5. A short validation capture showing the model rotating, blinking, smiling, and responding to a touch target.

A single front-view render or concept image is not a substitute for the model.

## 3. Model and material requirements

- Full-body model with clean, deformation-friendly topology and smooth silhouette transitions.
- High-quality anime face: shaped eyelids, eye sockets, nose, lips, ears, jaw, and cheek planes; avoid a flat painted face.
- Separate, layered hair meshes with authored clumps and tapered ends. Avoid a single helmet-like hair shell.
- Outfit must read as tailored garments and hard-surface armor, with visible seams, panel breaks, stitching, trim, fasteners, and controlled surface roughness.
- Separate materials for skin, hair, fabric, leather/rubber, polished metal, and emissive details.
- Use physically based materials; bake or author detail into textures rather than relying on excessive real-time lights.
- Keep transparent materials to a minimum. Hair cards, if used, must have clean alpha sorting and mobile-friendly overdraw.
- Include a neutral bind pose and a clean, centered origin. Character faces local +Z.

## 4. Skeleton naming contract

Use a humanoid hierarchy compatible with Three.js SkinnedMesh and GLTFLoader. Prefer these stable names so the studio can target reactions reliably:

- Root: Root
- Hips / torso: Hips, Spine, Chest, UpperChest, Neck, Head
- Arms: LeftShoulder, LeftUpperArm, LeftLowerArm, LeftHand and mirrored Right...
- Legs: LeftUpperLeg, LeftLowerLeg, LeftFoot, LeftToes and mirrored Right...
- Eyes: LeftEye, RightEye (or equivalent eye aim controls)
- Hair: HairRoot, plus named secondary chains such as HairFront_L_01, HairSide_R_01, HairBack_01 with numbered child joints
- Clothing: optional secondary chains for jacket tails, straps, and loose accessories

The rig must have sensible joint placement, normalized weights, no visible candy-wrapper twisting, and no detached accessory bones.

## 5. Facial expression and gaze targets

Provide morph targets (blend shapes) with these exact names where possible:

- Blink_L, Blink_R, Blink_Both
- EyeWide_L, EyeWide_R
- Smile
- Smile_L, Smile_R
- MouthOpen
- BrowUp_L, BrowUp_R
- BrowDown_L, BrowDown_R
- LookUp, LookDown, LookLeft, LookRight (or eye aim bones)

Expressions must deform the eyelids, brows, and mouth naturally. Do not implement a smile by rotating the head or swapping the entire face texture. Eye tracking should move the eyeballs/irises within the eyelids without clipping.

## 6. Animation clips

Include clips with these names:

- Idle_Breathing — subtle breathing, weight shifts, natural blink timing, and restrained hair follow-through.
- Idle_Confident — a distinct composed commander stance, not a frozen T-pose.
- Blink — natural bilateral blink with slight timing variation.
- Smile_Subtle — small, confident smile with matching cheek and eye response.
- Look_Around — slow eye-led gaze shifts followed by slight head motion.
- Touch_Reaction — small, localized response with a brief facial reaction; no exaggerated or sexualized response.

The base idle must loop cleanly. Expressions should also be available as morph targets so the runtime can blend them independently of animation clips.

## 7. Secondary motion and touch interaction

Secondary motion should be authored with lightweight bone chains and runtime spring/damped response, not simulated cloth or hair at full physical-simulation cost.

- Hair: several independent chains with delayed follow-through and damping.
- Jacket tails and loose straps: small constrained motion, no wild flapping.
- Touch: raycast the visible character, identify the nearest semantic body region, and trigger a subtle local response plus a context-appropriate facial cue.
- Touch response must be bounded, short-lived, and interruptible. It must never distort the body or move the character out of pose.
- Add eye tracking toward the user's touch position, then ease back to idle gaze.

## 8. Runtime and mobile budgets

Primary device target includes iPhone 11 Pro-class hardware.

- Prefer a single GLB with embedded, compressed textures.
- Target roughly 60k–100k triangles for the primary character where quality permits; use authored LODs if the final asset exceeds this.
- Keep active material slots and draw calls controlled; merge static outfit pieces where it does not compromise material quality or rigging.
- Use 2K textures for hero face/hair/outfit where justified; 1K for smaller accessories. Avoid many simultaneous 4K maps.
- Use KTX2/Basis textures and meshopt or Draco geometry compression when the export pipeline supports them and the loader is configured accordingly.
- Keep hair alpha overdraw, shadow-map cost, post-processing, and real-time lights conservative.
- The viewer must remain responsive while animations and touch reactions run. Provide a quality fallback for thermal or frame-rate pressure.

These are targets, not permission to sacrifice the face, silhouette, or deformation quality. Profile the actual exported asset on device.

## 9. Acceptance checklist

- [ ] Full-body front, side, and back inspection shows consistent proportions and outfit construction.
- [ ] Face remains attractive and stable at close camera distance.
- [ ] No visible skinning collapse at shoulders, elbows, hips, knees, or neck.
- [ ] Hair and jacket secondary chains move naturally and settle without jitter.
- [ ] Blink, smile, brow, and gaze controls work independently.
- [ ] Idle loops without a visible pop.
- [ ] Touch response is localized, subtle, and works on touchscreens.
- [ ] GLB loads in the existing Vanguard studio through GLTFLoader.
- [ ] Mobile test confirms acceptable frame rate, memory use, and responsive controls.

## 10. Integration notes

The current studio is a viewer foundation, not the finished character. Once the GLB is available, update its loader to:

1. Validate required bones and morph targets and report missing names.
2. Fit the model using its measured bounds, not a hard-coded assumed height.
3. Bind expression controls by exact morph-target names.
4. Use semantic bone groups for touch response instead of choosing an arbitrary nearest bone.
5. Add damped secondary-motion controllers for hair and clothing chains.
6. Dispose of the previous model and revoke temporary object URLs after replacement.
7. Expose a clear asset validation panel so missing rig features are visible rather than silently ignored.

**Quality gate:** Do not label Elara complete until a real authored and rigged GLB passes the acceptance checklist. Procedural primitives and a static concept render do not pass this gate.
