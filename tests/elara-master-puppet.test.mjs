import test from 'node:test';
import assert from 'node:assert/strict';
import { createElaraMasterPuppet, poseElaraMasterPuppet } from '../elara-master-puppet.js';

test('Elara master puppet builds a dense articulated 2D mesh', () => {
  const image = { width: 1024, height: 1536 };
  const ctx = {};
  const rig = createElaraMasterPuppet(image, ctx);
  assert.equal(rig.bones.length, 16);
  assert.equal(rig.vertices.length, 25 * 37);
  assert.equal(rig.triangles.length, 24 * 36 * 2);
  assert.equal(rig.image, image);
});

test('Elara puppet vertex weights are normalized and reference valid bones', () => {
  const rig = createElaraMasterPuppet({ width: 1024, height: 1536 }, {});
  for (const vertex of rig.vertices) {
    const total = vertex.weights.reduce((sum, influence) => sum + influence.weight, 0);
    assert.ok(Math.abs(total - 1) < 1e-9);
    for (const influence of vertex.weights) {
      assert.ok(influence.bone >= 0 && influence.bone < rig.bones.length);
      assert.ok(influence.weight >= 0);
    }
  }
});

test('idle pose remains finite and reset restores bind pose', () => {
  const rig = createElaraMasterPuppet({ width: 1024, height: 1536 }, {});
  poseElaraMasterPuppet(rig, 1.75, 1);
  const deformed = rig.deform();
  assert.equal(deformed.length, rig.vertices.length);
  for (const point of deformed) {
    assert.ok(Number.isFinite(point.x));
    assert.ok(Number.isFinite(point.y));
  }
  rig.resetPose();
  const reset = rig.deform();
  for (let i = 0; i < reset.length; i++) {
    assert.ok(Math.abs(reset[i].x - rig.vertices[i].x) < 1e-8);
    assert.ok(Math.abs(reset[i].y - rig.vertices[i].y) < 1e-8);
  }
});


test('pointer parallax is bounded and returns to neutral', () => {
  const rig = createElaraMasterPuppet({ width: 1024, height: 1536 }, {});
  poseElaraMasterPuppet(rig, 0, 0, { x: 8, y: -8 }, 1);
  assert.equal(rig.bones[0].x, 3.5);
  assert.equal(rig.bones[0].y, -2.5);
  poseElaraMasterPuppet(rig, 0, 0, { x: 0, y: 0 }, 1);
  assert.equal(rig.bones[0].x, 0);
  assert.equal(rig.bones[0].y, 0);
});
