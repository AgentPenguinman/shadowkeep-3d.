/**
 * Elara Voss layered 2D rig — production foundation.
 *
 * All artwork layers must be full-canvas, registered PNGs. This module
 * validates dimensions and transparency before enabling layered rendering.
 * It does not claim skeletal/mesh deformation: that requires approved
 * deformation meshes and pivots derived from the final cutout artwork.
 */
export class ElaraRig {
  constructor(canvas, {
    basePath = '/shadowkeep-3d./assets/elara/',
    masterSrc = '/shadowkeep-3d./elara_master.png',
    expectedWidth = 1024,
    expectedHeight = 1536,
    onStatus = () => {},
    reducedMotion = false
  } = {}) {
    if (!canvas) throw new Error('ElaraRig requires a canvas element.');
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    if (!this.ctx) throw new Error('A 2D canvas context is unavailable.');
    this.basePath = basePath.endsWith('/') ? basePath : basePath + '/';
    this.masterSrc = masterSrc;
    this.expectedWidth = expectedWidth;
    this.expectedHeight = expectedHeight;
    this.onStatus = onStatus;
    this.layers = new Map();
    this.expression = 'aloof';
    this.blinkUntil = 0;
    this.nextBlinkAt = 0;
    this.startedAt = 0;
    this.lastFrameAt = 0;
    this.raf = 0;
    this.loaded = false;
    this.layeredReady = false;
    this.master = null;
    this.width = 0;
    this.height = 0;
    this.motion = { breathing: true, hair: true, reduced: Boolean(reducedMotion) };
    this.expressionMap = {
      aloof:         { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      serene:        { eyes: 'eyesClosed', mouth: 'mouthNeutral' },
      playful:       { eyes: 'eyesOpen', mouth: 'mouthSmile' },
      joyful:        { eyes: 'eyesClosed', mouth: 'mouthSmile' },
      embarrassed:   { eyes: 'eyesClosed', mouth: 'mouthNeutral' },
      pouty:         { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      'cold glance': { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      fierce:        { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      shy:            { eyes: 'eyesClosed', mouth: 'mouthSmile' },
      neutral:        { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
      smile:          { eyes: 'eyesOpen', mouth: 'mouthSmile' }
    };
    // z values are explicit and stable; facial features sit above the clean face.
    this.names = [
      ['backHair', 'back-hair.png', 0, -5, 10],
      ['body', 'body.png', 0, 0, 20],
      ['face', 'face.png', 0, -2, 30],
      ['eyesOpen', 'eyes-open.png', 0, -2, 40],
      ['eyesClosed', 'eyes-closed.png', 0, -2, 40],
      ['mouthNeutral', 'mouth-neutral.png', 0, -2, 50],
      ['mouthSmile', 'mouth-smile.png', 0, -2, 50],
      ['coatFront', 'coat-front.png', 0, 0, 60],
      ['frontHair', 'front-hair.png', 0, -4, 70]
    ];
  }

  setStatus(message) {
    this.onStatus(message);
  }

  async load() {
    this.stop();
    this.layers.clear();
    this.layeredReady = false;
    const masterPromise = this.loadImage(this.masterSrc).then(img => {
      this.master = img;
      return true;
    }).catch(() => false);

    const checks = await Promise.all(this.names.map(async ([key, file, x, y, z]) => {
      try {
        const img = await this.loadImage(this.basePath + file);
        const validation = this.validateLayer(img, file);
        if (!validation.valid) {
          this.setStatus('INVALID LAYER · ' + file + ' · ' + validation.reason);
          return false;
        }
        this.layers.set(key, { img, x, y, z, file });
        return true;
      } catch {
        return false;
      }
    }));
    const masterReady = await masterPromise;
    const count = checks.filter(Boolean).length;
    this.layeredReady = count === this.names.length;
    this.loaded = this.layeredReady;
    this.resize();

    if (this.layeredReady) {
      this.setStatus('ELARA LAYERS VALIDATED · 9/9 READY');
    } else if (masterReady) {
      this.setStatus('MASTER FALLBACK ACTIVE · ' + count + '/9 VALID LAYERS · ARTWORK REQUIRED');
    } else {
      this.setStatus('ARTWORK MISSING · MASTER AND LAYER ASSETS COULD NOT LOAD');
    }
    this.draw();
    return {
      loaded: count,
      expected: this.names.length,
      complete: this.layeredReady,
      masterFallback: masterReady,
      missing: this.names.filter(([key]) => !this.layers.has(key)).map(([, file]) => file)
    };
  }

  loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not load ' + src));
      img.src = src;
    });
  }

  validateLayer(img, fileName = 'layer') {
    if (img.naturalWidth !== this.expectedWidth || img.naturalHeight !== this.expectedHeight) {
      return {
        valid: false,
        reason: 'expected ' + this.expectedWidth + ' × ' + this.expectedHeight +
          ', received ' + img.naturalWidth + ' × ' + img.naturalHeight
      };
    }
    // Verify that the image has both transparent and visible pixels. This
    // rejects flattened exports with a solid background and empty PNGs.
    try {
      const probe = document.createElement('canvas');
      probe.width = this.expectedWidth;
      probe.height = this.expectedHeight;
      const pctx = probe.getContext('2d', { willReadFrequently: true });
      pctx.drawImage(img, 0, 0);
      const pixels = pctx.getImageData(0, 0, probe.width, probe.height).data;
      let transparent = false;
      let visible = false;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparent = true;
        else visible = true;
        if (transparent && visible) break;
      }
      if (!transparent || !visible) {
        return { valid: false, reason: !visible ? 'image is fully transparent' : 'no transparent pixels; background is flattened' };
      }
    } catch (error) {
      return { valid: false, reason: 'alpha validation failed (' + error.message + ')' };
    }
    return { valid: true, reason: '' };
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
    this.draw();
  }

  setExpression(name) {
    const key = String(name || 'neutral').toLowerCase();
    this.expression = this.expressionMap[key] ? key : 'neutral';
    this.draw();
  }

  setReducedMotion(enabled) {
    this.motion.reduced = Boolean(enabled);
    if (this.motion.reduced) this.blinkUntil = 0;
    this.draw();
  }

  setMotion({ breathing, hair } = {}) {
    if (typeof breathing === 'boolean') this.motion.breathing = breathing;
    if (typeof hair === 'boolean') this.motion.hair = hair;
    this.draw();
  }

  blink(duration = 140) {
    if (this.motion.reduced) return;
    this.blinkUntil = performance.now() + Math.max(60, duration);
    this.draw();
  }

  scheduleBlink(now) {
    if (this.motion.reduced) return;
    if (!this.nextBlinkAt) this.nextBlinkAt = now + 2200 + Math.random() * 2600;
    if (now >= this.nextBlinkAt) {
      this.blink(130);
      this.nextBlinkAt = now + 2400 + Math.random() * 3600;
    }
  }

  start() {
    this.stop();
    this.startedAt = performance.now();
    this.nextBlinkAt = this.startedAt + 2200;
    const frame = now => {
      this.scheduleBlink(now);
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

    if (!this.layeredReady) {
      if (this.master) {
        const scale = Math.min(this.width / this.master.naturalWidth, this.height / this.master.naturalHeight) * 0.96;
        const w = this.master.naturalWidth * scale;
        const h = this.master.naturalHeight * scale;
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(this.master, (this.width - w) / 2, (this.height - h) / 2, w, h);
        ctx.restore();
      } else {
        ctx.fillStyle = '#d9c49e';
        ctx.font = '11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Waiting for approved Elara artwork', this.width / 2, this.height / 2);
      }
      return;
    }

    const reduced = this.motion.reduced;
    const breath = !reduced && this.motion.breathing ? Math.sin(t * 1.7) * 0.004 : 0;
    const sway = !reduced && this.motion.hair ? Math.sin(t * 1.15) * 0.008 : 0;
    const scale = Math.min(this.width / this.expectedWidth, this.height / this.expectedHeight) * 0.96;
    const drawW = this.expectedWidth * scale;
    const drawH = this.expectedHeight * scale;
    const cx = (this.width - drawW) / 2;
    const cy = (this.height - drawH) / 2;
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
        ctx.translate(0, breath * 22);
        ctx.scale(1, 1 + breath);
      }
      if (key === 'backHair' || key === 'frontHair') {
        ctx.translate(this.expectedWidth / 2, this.expectedHeight * 0.34);
        ctx.rotate(sway * (key === 'frontHair' ? 0.65 : 1));
        ctx.translate(-this.expectedWidth / 2, -this.expectedHeight * 0.34);
      }
      ctx.drawImage(layer.img, layer.x, layer.y);
      ctx.restore();
    }
    ctx.restore();
  }

  destroy() {
    this.stop();
    this.layers.clear();
    this.master = null;
  }
}
