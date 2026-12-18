import test from 'node:test';
import assert from 'node:assert/strict';
import { ElaraMeshRig, normalizeWeights } from '../elara-mesh-rig.js';

test('normalizes and combines vertex weights', () => {
  const weights = normalizeWeights([
    { bone: 0, weight: 0.25 },
    { bone: 0, weight: 0.25 },
    { bone: 1, weight: 0.5 }
  ], 2);
  assert.equal(weights.length, 2);
  assert.equal(weights[0].weight + weights[1].weight, 1);
});

test('rejects invalid or zero-sum weights', () => {
  assert.throws(() => normalizeWeights([{ bone: 0, weight: 0 }], 1));
  assert.throws(() => normalizeWeights([{ bone: 2, weight: 1 }], 1));
});

test('deforms vertices through a parent-child bone chain', () => {
  const ctx = {};
  const rig = new ElaraMeshRig({
    image: { width: 100, height: 100 },
    ctx,
    bones: [
      { name: 'root', pivot: { x: 0, y: 0 } },
      { name: 'tip', parent: 0, pivot: { x: 10, y: 0 } }
    ],
    vertices: [
      { x: 10, y: 0, weights: [{ bone: 1, weight: 1 }] },
      { x: 20, y: 0, weights: [{ bone: 1, weight: 1 }] },
      { x: 10, y: 10, weights: [{ bone: 1, weight: 1 }] }
    ],
    triangles: [[0, 1, 2]]
  });
  rig.setBone('root', { rotation: Math.PI / 2 });
  const points = rig.deform();
  assert.ok(Math.abs(points[0].x) < 1e-8);
  assert.ok(Math.abs(points[0].y - 10) < 1e-8);
});

test('rejects degenerate triangles and missing influence maps', () => {
  assert.throws(() => new ElaraMeshRig({
    image: {}, ctx: {},
    bones: [{ name: 'root', pivot: { x: 0, y: 0 } }],
    vertices: [
      { x: 0, y: 0, weights: [{ bone: 0, weight: 1 }] },
      { x: 1, y: 0, weights: [{ bone: 0, weight: 1 }] },
      { x: 2, y: 0, weights: [{ bone: 0, weight: 1 }] }
    ],
    triangles: [[0, 1, 2]]
  }));
});
