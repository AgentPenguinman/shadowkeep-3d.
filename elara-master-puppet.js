/**
 * Elara Voss — master-image 2D puppet prototype.
 *
 * Uses the approved full-body illustration as a single textured mesh. This
 * provides conservative, continuous deformation for preview/idle motion while
 * preserving the master artwork. It is NOT a substitute for separately
 * painted occlusion layers; large rotations are intentionally avoided.
 */
import { ElaraMeshRig } from './elara-mesh-rig.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const bell = (x, center, radius) => Math.exp(-Math.pow((x - center) / radius, 2));

export function createElaraMasterPuppet(image, ctx) {
  const bones = [
    { name: 'root', pivot: { x: 512, y: 770 }, parent: null },
    { name: 'pelvis', pivot: { x: 512, y: 770 }, parent: 0 },
    { name: 'spine', pivot: { x: 512, y: 640 }, parent: 1 },
    { name: 'chest', pivot: { x: 512, y: 480 }, parent: 2 },
    { name: 'neck', pivot: { x: 520, y: 335 }, parent: 3 },
    { name: 'head', pivot: { x: 520, y: 235 }, parent: 4 },
    { name: 'hair-left', pivot: { x: 420, y: 220 }, parent: 5 },
    { name: 'hair-right', pivot: { x: 620, y: 220 }, parent: 5 },
    { name: 'arm-left', pivot: { x: 360, y: 470 }, parent: 3 },
    { name: 'arm-right', pivot: { x: 675, y: 470 }, parent: 3 },
    { name: 'leg-left', pivot: { x: 440, y: 900 }, parent: 1 },
    { name: 'leg-right', pivot: { x: 585, y: 900 }, parent: 1 }
  ];

  const grid = ElaraMeshRig.grid({
    width: 1024, height: 1536, columns: 20, rows: 30,
    weightsAt: p => {
      const head = bell(p.y, 205, 150) * bell(p.x, 520, 220);
      const hairL = bell(p.y, 420, 280) * bell(p.x, 260, 190);
      const hairR = bell(p.y, 420, 280) * bell(p.x, 760, 190);
      const armsL = bell(p.x, 345, 105) * bell(p.y, 560, 260);
      const armsR = bell(p.x, 680, 105) * bell(p.y, 560, 260);
      const legsL = bell(p.x, 425, 115) * smooth(760, 1040, p.y);
      const legsR = bell(p.x, 600, 115) * smooth(760, 1040, p.y);
      const chest = bell(p.y, 510, 220) * bell(p.x, 520, 245);
      const pelvis = bell(p.y, 780, 210) * bell(p.x, 520, 240);
      const spine = bell(p.y, 670, 250) * bell(p.x, 520, 240);
      const raw = [
        0.035,
        0.08 + pelvis * 1.5,
        0.08 + spine * 1.2,
        0.08 + chest * 1.25,
        0.025 + head * 0.55,
        0.03 + head * 1.6,
        0.015 + hairL * 1.3,
        0.015 + hairR * 1.3,
        0.01 + armsL * 1.6,
        0.01 + armsR * 1.6,
        0.01 + legsL * 1.5,
        0.01 + legsR * 1.5
      ];
      return raw.map((weight, bone) => ({ bone, weight }));
    }
  });
  return new ElaraMeshRig({ image, ctx, vertices: grid.vertices, triangles: grid.triangles, bones });
}

export function poseElaraMasterPuppet(rig, seconds, amount = 1) {
  const breath = Math.sin(seconds * 1.45) * amount;
  const sway = Math.sin(seconds * 0.72 + 0.5) * amount;
  rig.resetPose();
  // Extremely restrained motion: single-image mesh has no independently
  // painted occlusion surfaces, so all rotations stay below subtle thresholds.
  rig.setBone('spine', { y: -breath * 1.05, rotation: sway * 0.0025 });
  rig.setBone('chest', { y: -breath * 1.35, rotation: sway * 0.0035 });
  rig.setBone('head', { rotation: Math.sin(seconds * 0.48) * amount * 0.0018 });
  rig.setBone('hair-left', { rotation: Math.sin(seconds * 0.9) * amount * 0.004 });
  rig.setBone('hair-right', { rotation: -Math.sin(seconds * 0.9 + 0.35) * amount * 0.004 });
  rig.setBone('arm-left', { rotation: sway * 0.0015 });
  rig.setBone('arm-right', { rotation: -sway * 0.0015 });
  return rig;
}
