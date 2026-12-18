# Elara Voss — Mint riggable-character generation brief

## Reference
Use the approved repository master `elara_master.png`, already imported into the Mint Project `Vanguard - Elara`, as the primary identity reference. The reference image is a front-view concept, not a source of hidden side/back anatomy. Do not invent a replacement identity.

## Generation intent
Create a full-body, animation-ready 3D interpretation of the same adult original character. Use a strict front-facing neutral T-pose with both hands empty. Keep the character centered, upright, and fully visible from head to boots.

## Identity and design locks
- Preserve the approved face shape, eye spacing, vivid blue eyes, long golden-blonde hair, and overall expression/attitude.
- Preserve the black fitted tactical uniform, gold trim, military styling, silhouette, proportions, and restrained dark navy / black / warm-gold palette.
- Do not redesign the outfit, add arbitrary armor, add weapons or handheld props, change hair color, change eye color, or add text/logos.
- Keep the character recognizably the same person as the reference; do not use the reference only as loose inspiration.
- Keep the anatomy elegant and believable for a stylized adult anime heroine. Avoid exaggerated proportions or decorative clutter.

## 3D and rigging requirements
- Full-body humanoid model suitable for downstream rigging and animation.
- Neutral T-pose, empty hands, symmetrical stance, front-facing camera.
- Clearly separated hair masses and garment components; avoid a single helmet-like hair shell.
- Distinct materials for skin, hair, fabric, leather/rubber, and metallic gold trim.
- Clean silhouette and readable garment seams/panels without inventing major new design features.
- No floor pedestal, scenery, weapons, text, watermark, or UI elements.

## Review gate
Run this as a review-mode generation, not an automatic finalization. Inspect the preview for identity drift, face mismatch, outfit changes, hand/finger defects, hair silhouette changes, missing boots, and poor material separation. Revise or reject if the master identity is not preserved. Only approve final generation after the preview is acceptable.

## Known limitation
A generated riggable model is a 3D interpretation, not a pixel-perfect conversion of the flattened 2D master. The final GLB still needs inspection for skeleton quality, morph targets, animation readiness, materials, and mobile performance against `docs/ELARA_VOSS_ASSET_SPEC.md`.
