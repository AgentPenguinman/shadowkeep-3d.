import test from 'node:test';
import assert from 'node:assert/strict';
import { ElaraRig } from '../elara-rig.js';

test('expression presets stay locked until distinct facial artwork is approved', () => {
  const rig = new ElaraRig({ getContext: () => ({}) });
  rig.layeredReady = true;
  // Avoid canvas/browser APIs; this test isolates the expression approval gate.
  rig.draw = () => {};
  assert.equal(rig.setExpression('joyful'), false);
  rig.expressionArtworkApproved = true;
  assert.equal(rig.setExpression('joyful'), true);
});
