/**
 * Elara Voss — weighted 2D mesh deformation core.
 *
 * This module is deliberately separate from the flat compositor. It provides
 * textured triangle-mesh deformation driven by authored 2D bones and per-vertex
 * weights. It does not invent Elara-specific geometry or weights: those must be
 * authored against approved, registered layer artwork and visually reviewed.
 */

const EPSILON = 1e-8;

function finite(value, label) {
  if (!Number.isFinite(value)) throw new TypeError(label + ' must be finite');
  return value;
}

function normalizeWeights(weights, boneCount) {
  if (!Array.isArray(weights) || !weights.length) {
    throw new TypeError('Every mesh vertex needs at least one bone influence');
  }
  const merged = new Map();
  for (const influence of weights) {
    const bone = Number(influence.bone);
    const weight = finite(Number(influence.weight), 'weight');
    if (!Number.isInteger(bone) || bone < 0 || bone >= boneCount) {
      throw new RangeError('Vertex references an unknown bone');
    }
    if (weight < 0) throw new RangeError('Bone weights cannot be negative');
    merged.set(bone, (merged.get(bone) || 0) + weight);
  }
  const total = [...merged.values()].reduce((sum, value) => sum + value, 0);
  if (total <= EPSILON) throw new RangeError('Vertex weights must sum above zero');
  return [...merged].map(([bone, weight]) => ({ bone, weight: weight / total }));
}

function boneMatrix(bone) {
  const angle = finite(Number(bone.rotation || 0), 'bone rotation');
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const px = bone.pivot.x;
  const py = bone.pivot.y;
  return {
    a: c, b: s, c: -s, d: c,
    e: px + Number(bone.x || 0) - c * px + s * py,
    f: py + Number(bone.y || 0) - s * px - c * py
  };
}

function multiplyMatrix(parent, local) {
  return {
    a: parent.a * local.a + parent.c * local.b,
    b: parent.b * local.a + parent.d * local.b,
    c: parent.a * local.c + parent.c * local.d,
    d: parent.b * local.c + parent.d * local.d,
    e: parent.a * local.e + parent.c * local.f + parent.e,
    f: parent.b * local.e + parent.d * local.f + parent.f
  };
}

function applyMatrix(point, matrix) {
  return {
    x: matrix.a * point.x + matrix.c * point.y + matrix.e,
    y: matrix.b * point.x + matrix.d * point.y + matrix.f
  };
}

function affineFromTriangle(source, target) {
  const [s0, s1, s2] = source;
  const [t0, t1, t2] = target;
  const den = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y);
  if (Math.abs(den) < EPSILON) return null;
  const a = (t0.x * (s1.y - s2.y) + t1.x * (s2.y - s0.y) + t2.x * (s0.y - s1.y)) / den;
  const c = (t0.x * (s2.x - s1.x) + t1.x * (s0.x - s2.x) + t2.x * (s1.x - s0.x)) / den;
  const e = (t0.x * (s1.x * s2.y - s2.x * s1.y) + t1.x * (s2.x * s0.y - s0.x * s2.y) + t2.x * (s0.x * s1.y - s1.x * s0.y)) / den;
  const b = (t0.y * (s1.y - s2.y) + t1.y * (s2.y - s0.y) + t2.y * (s0.y - s1.y)) / den;
  const d = (t0.y * (s2.x - s1.x) + t1.y * (s0.x - s2.x) + t2.y * (s1.x - s0.x)) / den;
  const f = (t0.y * (s1.x * s2.y - s2.x * s1.y) + t1.y * (s2.x * s0.y - s0.x * s2.y) + t2.y * (s0.x * s1.y - s1.x * s0.y)) / den;
  return { a, b, c, d, e, f };
}

export class ElaraMeshRig {
  constructor({ image, vertices, triangles, bones, ctx }) {
    if (!image || !ctx) throw new TypeError('Mesh rig requires a texture image and 2D context');
    if (!Array.isArray(vertices) || !vertices.length || !Array.isArray(triangles) || !triangles.length) {
      throw new TypeError('Mesh rig requires authored vertices and triangles');
    }
    if (!Array.isArray(bones) || !bones.length) throw new TypeError('Mesh rig requires an authored bone hierarchy');
    this.image = image;
    this.ctx = ctx;
    this.bones = bones.map((bone, index) => {
      if (!bone || !bone.pivot) throw new TypeError('Bone ' + index + ' needs a pivot');
      return {
        name: String(bone.name || 'bone-' + index),
        parent: bone.parent == null ? null : Number(bone.parent),
        pivot: { x: finite(Number(bone.pivot.x), 'pivot x'), y: finite(Number(bone.pivot.y), 'pivot y') },
        x: 0, y: 0, rotation: 0
      };
    });
    this.bones.forEach((bone, index) => {
      if (bone.parent != null && (!Number.isInteger(bone.parent) || bone.parent < 0 || bone.parent >= index)) {
        throw new RangeError('Bones must be ordered parent-before-child');
      }
    });
    this.vertices = vertices.map((vertex, index) => ({
      x: finite(Number(vertex.x), 'vertex x'),
      y: finite(Number(vertex.y), 'vertex y'),
      weights: normalizeWeights(vertex.weights, this.bones.length),
      bind: { x: Number(vertex.x), y: Number(vertex.y) }
    }));
    this.triangles = triangles.map((triangle, index) => {
      if (!Array.isArray(triangle) || triangle.length !== 3 ||
          triangle.some(i => !Number.isInteger(i) || i < 0 || i >= this.vertices.length)) {
        throw new RangeError('Invalid triangle at index ' + index);
      }
      return triangle.slice();
    });
    this.deformed = this.vertices.map(vertex => ({ x: vertex.x, y: vertex.y }));
    this.validateTopology();
  }

  validateTopology() {
    for (const [index, tri] of this.triangles.entries()) {
      const [a, b, c] = tri.map(i => this.vertices[i]);
      const area = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y);
      if (Math.abs(area) < EPSILON) throw new RangeError('Degenerate bind triangle ' + index);
    }
    return true;
  }

  setBone(name, pose = {}) {
    const bone = this.bones.find(item => item.name === name);
    if (!bone) throw new Error('Unknown bone: ' + name);
    if (pose.x != null) bone.x = finite(Number(pose.x), 'bone x');
    if (pose.y != null) bone.y = finite(Number(pose.y), 'bone y');
    if (pose.rotation != null) bone.rotation = finite(Number(pose.rotation), 'bone rotation');
    return this;
  }

  resetPose() {
    for (const bone of this.bones) bone.x = bone.y = bone.rotation = 0;
    return this;
  }

  deform() {
    const world = [];
    for (let index = 0; index < this.bones.length; index++) {
      const bone = this.bones[index];
      const local = boneMatrix(bone);
      world[index] = bone.parent == null ? local : multiplyMatrix(world[bone.parent], local);
    }
    this.deformed = this.vertices.map(vertex => {
      let x = 0;
      let y = 0;
      for (const influence of vertex.weights) {
        const point = applyMatrix(vertex.bind, world[influence.bone]);
        x += point.x * influence.weight;
        y += point.y * influence.weight;
      }
      return { x, y };
    });
    return this.deformed;
  }

  draw() {
    this.deform();
    const ctx = this.ctx;
    const image = this.image;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (const tri of this.triangles) {
      const source = tri.map(i => this.vertices[i]);
      const target = tri.map(i => this.deformed[i]);
      const matrix = affineFromTriangle(source, target);
      if (!matrix) continue;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(target[0].x, target[0].y);
      ctx.lineTo(target[1].x, target[1].y);
      ctx.lineTo(target[2].x, target[2].y);
      ctx.closePath();
      ctx.clip();
      ctx.transform(matrix.a, matrix.b, matrix.c, matrix.d, matrix.e, matrix.f);
      ctx.drawImage(image, 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  static grid({ width, height, columns = 8, rows = 12, weightsAt }) {
    if (!(width > 0 && height > 0) || columns < 1 || rows < 1) {
      throw new RangeError('Grid dimensions and subdivisions must be positive');
    }
    if (typeof weightsAt !== 'function') {
      throw new TypeError('Grid generation requires an explicit weightsAt callback');
    }
    const vertices = [];
    for (let y = 0; y <= rows; y++) {
      for (let x = 0; x <= columns; x++) {
        const point = { x: width * x / columns, y: height * y / rows };
        vertices.push({ ...point, weights: weightsAt(point, x, y) });
      }
    }
    const triangles = [];
    const stride = columns + 1;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const a = y * stride + x;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        triangles.push([a, c, b], [b, c, d]);
      }
    }
    return { vertices, triangles };
  }
}

export { normalizeWeights };
