/**
 * Elara Voss — master-image weighted 2D puppet.
 *
 * This is a conservative full-image fallback rig. It provides articulated
 * influence zones, but does not create missing hidden pixels or independently
 * movable artwork planes. Keep motion subtle until clean occlusion layers exist.
 */
import { ElaraMeshRig } from './elara-mesh-rig.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const bell = (x, center, radius) => Math.exp(-Math.pow((x - center) / radius, 2));
const band = (y, top, bottom, feather = 70) =>
  clamp((y - top + feather) / feather, 0, 1) *
  clamp((bottom + feather - y) / feather, 0, 1);

export function createElaraMasterPuppet(image, ctx) {
  const bones = [
    { name: 'root', pivot: { x: 512, y: 770 }, parent: null },
    { name: 'pelvis', pivot: { x: 512, y: 790 }, parent: 0 },
    { name: 'spine', pivot: { x: 512, y: 650 }, parent: 1 },
    { name: 'chest', pivot: { x: 512, y: 475 }, parent: 2 },
    { name: 'neck', pivot: { x: 515, y: 330 }, parent: 3 },
    { name: 'head', pivot: { x: 520, y: 205 }, parent: 4 },
    { name: 'hair-left', pivot: { x: 425, y: 235 }, parent: 5 },
    { name: 'hair-right', pivot: { x: 625, y: 235 }, parent: 5 },
    { name: 'arm-left-upper', pivot: { x: 355, y: 465 }, parent: 3 },
    { name: 'arm-left-forearm', pivot: { x: 285, y: 615 }, parent: 8 },
    { name: 'arm-right-upper', pivot: { x: 685, y: 465 }, parent: 3 },
    { name: 'arm-right-forearm', pivot: { x: 745, y: 625 }, parent: 10 },
    { name: 'leg-left-thigh', pivot: { x: 440, y: 875 }, parent: 1 },
    { name: 'leg-left-shin', pivot: { x: 425, y: 1190 }, parent: 12 },
    { name: 'leg-right-thigh', pivot: { x: 585, y: 875 }, parent: 1 },
    { name: 'leg-right-shin', pivot: { x: 605, y: 1190 }, parent: 14 }
  ];

  const grid = ElaraMeshRig.grid({
    width: 1024, height: 1536, columns: 24, rows: 36,
    weightsAt: p => {
      const head = bell(p.y, 205, 145) * bell(p.x, 520, 205);
      const hairL = bell(p.y, 420, 310) * bell(p.x, 245, 205);
      const hairR = bell(p.y, 420, 310) * bell(p.x, 775, 205);
      const armLUpper = bell(p.x, 355, 95) * bell(p.y, 500, 170);
      const armLFore = bell(p.x, 295, 100) * bell(p.y, 640, 145);
      const armRUpper = bell(p.x, 685, 95) * bell(p.y, 500, 170);
      const armRFore = bell(p.x, 740, 100) * bell(p.y, 650, 150);
      const thighL = bell(p.x, 440, 100) * band(p.y, 800, 1120, 100);
      const shinL = bell(p.x, 425, 100) * band(p.y, 1080, 1450, 110);
      const thighR = bell(p.x, 590, 100) * band(p.y, 800, 1120, 100);
      const shinR = bell(p.x, 605, 100) * band(p.y, 1080, 1450, 110);
      const chest = bell(p.y, 495, 190) * bell(p.x, 515, 240);
      const pelvis = bell(p.y, 800, 170) * bell(p.x, 515, 230);
      const spine = bell(p.y, 660, 245) * bell(p.x, 515, 220);
      const raw = [
        0.012,
        0.04 + pelvis * 1.7,
        0.045 + spine * 1.5,
        0.04 + chest * 1.5,
        0.018 + head * 0.5,
        0.025 + head * 1.8,
        0.012 + hairL * 1.45,
        0.012 + hairR * 1.45,
        0.008 + armLUpper * 1.65,
        0.008 + armLFore * 1.75,
        0.008 + armRUpper * 1.65,
        0.008 + armRFore * 1.75,
        0.008 + thighL * 1.7,
        0.008 + shinL * 1.7,
        0.008 + thighR * 1.7,
        0.008 + shinR * 1.7
      ];
      return raw.map((weight, bone) => ({ bone, weight }));
    }
  });

  return new ElaraMeshRig({
    image, ctx, vertices: grid.vertices, triangles: grid.triangles, bones
  });
}

export function poseElaraMasterPuppet(rig, seconds, amount = 1, pointer = { x: 0, y: 0 }, parallax = 0) {
  const breath = Math.sin(seconds * 1.45) * amount;
  const sway = Math.sin(seconds * 0.72 + 0.5) * amount;
  const hair = Math.sin(seconds * 0.9) * amount;
  rig.resetPose();

  // Small deformations only: the master is still one flattened image.
  // Pointer parallax is deliberately global and tiny: a flattened image has no
  // independent depth planes, so this is view response rather than true parallax.
  rig.setBone('root', {
    x: clamp(Number(pointer.x) || 0, -1, 1) * clamp(parallax, 0, 1) * 3.5,
    y: clamp(Number(pointer.y) || 0, -1, 1) * clamp(parallax, 0, 1) * 2.5
  });
  rig.setBone('spine', { y: -breath * 0.9, rotation: sway * 0.0018 });
  rig.setBone('chest', { y: -breath * 1.25, rotation: sway * 0.0024 });
  rig.setBone('head', { rotation: Math.sin(seconds * 0.48) * amount * 0.0015 });
  rig.setBone('hair-left', { rotation: hair * 0.0035 });
  rig.setBone('hair-right', { rotation: -Math.sin(seconds * 0.9 + 0.35) * amount * 0.0035 });
  rig.setBone('arm-left-forearm', { rotation: sway * 0.0008 });
  rig.setBone('arm-right-forearm', { rotation: -sway * 0.0008 });
  rig.setBone('leg-left-shin', { rotation: Math.sin(seconds * 0.72) * amount * 0.00045 });
  rig.setBone('leg-right-shin', { rotation: -Math.sin(seconds * 0.72 + 0.4) * amount * 0.00045 });
  return rig;
}
