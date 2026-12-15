/**
 * Elara Voss layered 2D rig — Vanguard
 *
 * Required transparent PNGs in /assets/elara/ (all aligned to the same
 * original canvas and exported at the same pixel dimensions):
 * back-hair.png, body.png, face.png, eyes-open.png, eyes-closed.png,
 * mouth-neutral.png, mouth-smile.png, coat-front.png, front-hair.png
 *
 * This compositor animates real cutout layers. It deliberately does not
 * pretend that a single flattened master image can bend at the joints.
 */
export class ElaraRig {
  constructor(canvas, { basePath = '/shadowkeep-3d./assets/elara/', onStatus = () => {} } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.basePath = basePath;
    this.onStatus = onStatus;
    this.layers = new Map();
    this.expression = 'aloof';
    this.blinkUntil = 0;
    this.startedAt = 0;
    this.raf = 0;
    this.loaded = false;
    this.motion = { breathing: true, hair: true };
    this.expressionMap = {
      aloof:        { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      serene:       { eyes: 'eyesClosed', mouth: 'mouthNeutral' },
      playful:      { eyes: 'eyesOpen', mouth: 'mouthSmile' },
      joyful:       { eyes: 'eyesClosed', mouth: 'mouthSmile' },
      embarrassed:  { eyes: 'eyesClosed', mouth: 'mouthNeutral' },
      pouty:        { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      'cold glance':{ eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      fierce:       { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      shy:          { eyes: 'eyesClosed', mouth: 'mouthSmile' },
      neutral:      { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      smile:        { eyes: 'eyesOpen', mouth: 'mouthSmile' }
    };
    this.names = [
      ['backHair', 'back-hair.png', 0, -5, 1],
      ['body', 'body.png', 0, 0, 2],
      ['face', 'face.png', 0, -2, 3],
      ['eyesOpen', 'eyes-open.png', 0, -2, 4],
      ['eyesClosed', 'eyes-closed.png', 0, -2, 4],
      ['mouthNeutral', 'mouth-neutral.png', 0, -2, 5],
      ['mouthSmile', 'mouth-smile.png', 0, -2, 5],
      ['coatFront', 'coat-front.png', 0, 0, 6],
      ['frontHair', 'front-hair.png', 0, -4, 7]
    ];
  }

  async load() {
    const results = await Promise.all(this.names.map(async ([key, file, x, y, z]) => {
      const img = new Image();
      img.src = this.basePath + file;
      try {
        await img.decode();
        this.layers.set(key, { img, x, y, z });
        return true;
      } catch {
        return false;
      }
    }));
    const count = results.filter(Boolean).length;
    this.loaded = count > 0;
    this.onStatus(count === this.names.length
      ? 'ELARA LAYERS READY'
      : `LAYER ART NEEDED · ${count}/${this.names.length} FILES FOUND`);
    this.resize();
    return { loaded: count, expected: this.names.length, complete: count === this.names.length };
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.width = w;
    this.height = h;
  }

  setExpression(name) {
    const key = String(name || 'neutral').toLowerCase();
    this.expression = this.expressionMap[key] ? key : 'neutral';
    this.draw();
  }

  blink(duration = 150) {
    this.blinkUntil = performance.now() + duration;
  }

  start() {
    this.stop();
    this.startedAt = performance.now();
    const frame = now => {
      this.draw(now);
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  draw(now = performance.now()) {
    const ctx = this.ctx;
    const t = (now - this.startedAt) / 1000;
    ctx.clearRect(0, 0, this.width, this.height);
    if (!this.loaded) {
      ctx.fillStyle = '#d9c49e';
      ctx.font = '11px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('Waiting for separated Elara artwork', this.width / 2, this.height / 2);
      return;
    }

    const breath = this.motion.breathing ? Math.sin(t * 1.7) * 0.006 : 0;
    const sway = this.motion.hair ? Math.sin(t * 1.25) * 0.012 : 0;
    const scale = Math.min(this.width / 900, this.height / 1100) * 1.45;
    const cx = this.width / 2;
    const cy = this.height * 0.52;
    const expression = this.expressionMap[this.expression] || this.expressionMap.neutral;
    const eyesKey = now < this.blinkUntil ? 'eyesClosed' : expression.eyes;
    const mouthKey = expression.mouth;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    const ordered = [...this.layers.entries()].sort((a, b) => a[1].z - b[1].z);
    for (const [key, layer] of ordered) {
      if ((key === 'eyesOpen' || key === 'eyesClosed') && key !== eyesKey) continue;
      if ((key === 'mouthNeutral' || key === 'mouthSmile') && key !== mouthKey) continue;
      ctx.save();
      if (key === 'body' || key === 'coatFront') {
        ctx.translate(0, breath * 30);
        ctx.scale(1, 1 + breath);
      }
      if (key === 'backHair' || key === 'frontHair') {
        ctx.rotate(sway);
      }
      ctx.drawImage(layer.img, -layer.img.width / 2 + layer.x, -layer.img.height / 2 + layer.y);
      ctx.restore();
    }
    ctx.restore();
  }
}
