/**
 * Elara Voss — registered 2.5D layer compositor.
 *
 * This renderer accepts only full-canvas transparent layers registered to the
 * approved 1024 × 1536 master. It keeps the master image as a static fallback.
 * It is not a skeletal or deformable 3D rig; those require authored geometry,
 * pivots and deformation weights.
 */

import { createElaraMasterPuppet, poseElaraMasterPuppet } from './elara-master-puppet.js';

const LAYER_DEFS = [
  { key: 'backHair', file: 'back-hair.png', label: 'Rear hair', z: 10 },
  { key: 'body', file: 'body.png', label: 'Body / uniform', z: 20 },
  { key: 'face', file: 'face.png', label: 'Clean face base', z: 30 },
  { key: 'eyesOpen', file: 'eyes-open.png', label: 'Open eyes', z: 40 },
  { key: 'eyesClosed', file: 'eyes-closed.png', label: 'Closed eyes', z: 40 },
  { key: 'mouthNeutral', file: 'mouth-neutral.png', label: 'Neutral mouth', z: 50 },
  { key: 'mouthSmile', file: 'mouth-smile.png', label: 'Smile mouth', z: 50 },
  { key: 'coatFront', file: 'coat-front.png', label: 'Foreground coat', z: 60 },
  { key: 'frontHair', file: 'front-hair.png', label: 'Front hair', z: 70 }
];

const EXPRESSIONS = {
  aloof: { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
  serene: { eyes: 'eyesClosed', mouth: 'mouthNeutral' },
  playful: { eyes: 'eyesOpen', mouth: 'mouthSmile' },
  joyful: { eyes: 'eyesClosed', mouth: 'mouthSmile' },
  embarrassed: { eyes: 'eyesClosed', mouth: 'mouthNeutral' },
  pouty: { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
  'cold glance': { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
  fierce: { eyes: 'eyesOpen', mouth: 'mouthNeutral' },
  shy: { eyes: 'eyesClosed', mouth: 'mouthSmile' },
  neutral: { eyes: 'eyesOpen', mouth: 'mouthNeutral' }
};

export class ElaraRig {
  constructor(canvas, options = {}) {
    if (!canvas) throw new Error('ElaraRig requires a canvas element.');
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    if (!this.ctx) throw new Error('A 2D canvas context is unavailable.');

    this.expectedWidth = options.expectedWidth || 1024;
    this.expectedHeight = options.expectedHeight || 1536;
    this.basePath = options.basePath || new URL('./assets/elara/', import.meta.url).href;
    if (!this.basePath.endsWith('/')) this.basePath += '/';
    this.masterSrc = options.masterSrc || new URL('./elara_master.png', import.meta.url).href;
    this.onStatus = options.onStatus || (() => {});
    this.onReadiness = options.onReadiness || (() => {});

    this.definitions = LAYER_DEFS;
    this.expressions = EXPRESSIONS;
    this.layers = new Map();
    this.objectUrls = new Map();
    this.master = null;
    this.masterPuppet = null;
    this.layeredReady = false;
    this.expression = 'aloof';
    this.expressionArtworkApproved = false;
    this.blinkUntil = 0;
    this.nextBlinkAt = 0;
    this.startedAt = 0;
    this.raf = 0;
    this.playing = false;
    this.width = 0;
    this.height = 0;
    this.pointer = { x: 0, y: 0 };
    this.parallaxStrength = 0.35;
    this.motion = { idlePulse: 0.25, reduced: false };
    this.lastReadiness = null;
  }

  setStatus(message) {
    this.onStatus(message);
  }

  async load() {
    this.stop();
    const masterPromise = this.loadImage(this.masterSrc)
      .then(img => { this.master = img; return true; })
      .catch(() => false);

    const results = await Promise.all(this.definitions.map(async def => {
      try {
        const img = await this.loadImage(this.basePath + def.file);
        const check = this.validateLayer(img);
        if (!check.valid) return { key: def.key, valid: false, reason: check.reason };
        this.layers.set(def.key, { ...def, img, x: 0, y: 0 });
        return { key: def.key, valid: true };
      } catch {
        return { key: def.key, valid: false, reason: 'file not found or could not be decoded' };
      }
    }));

    const masterReady = await masterPromise;
    if (masterReady) this.masterPuppet = createElaraMasterPuppet(this.master, this.ctx);
    this.resize();
    this.updateReadiness();
    if (!this.layeredReady && masterReady) {
      this.setStatus('WEIGHTED MASTER PUPPET ACTIVE · ' + this.layers.size + '/9 REGISTERED LAYERS');
    } else if (!masterReady && !this.layeredReady) {
      this.setStatus('ARTWORK COULD NOT LOAD · CHECK THE MASTER IMAGE PATH');
    }
    this.draw();
    if (masterReady && !this.layeredReady) this.start();
    return {
      complete: this.layeredReady,
      masterFallback: masterReady,
      loaded: this.layers.size,
      expected: this.definitions.length,
      invalid: results.filter(item => !item.valid)
    };
  }

  loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not load image: ' + src));
      img.src = src;
    });
  }

  validateLayer(img) {
    if (img.naturalWidth !== this.expectedWidth || img.naturalHeight !== this.expectedHeight) {
      return {
        valid: false,
        reason: 'expected ' + this.expectedWidth + ' × ' + this.expectedHeight +
          ', received ' + img.naturalWidth + ' × ' + img.naturalHeight
      };
    }

    try {
      const probe = document.createElement('canvas');
      probe.width = 128;
      probe.height = 192;
      const pctx = probe.getContext('2d', { willReadFrequently: true });
      pctx.clearRect(0, 0, probe.width, probe.height);
      pctx.drawImage(img, 0, 0, probe.width, probe.height);
      const pixels = pctx.getImageData(0, 0, probe.width, probe.height).data;
      let transparent = false;
      let visible = false;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparent = true;
        if (pixels[i] > 0) visible = true;
        if (transparent && visible) break;
      }
      if (!visible) return { valid: false, reason: 'image is fully transparent' };
      if (!transparent) return { valid: false, reason: 'no transparent pixels; export is flattened' };
    } catch (error) {
      return { valid: false, reason: 'alpha validation failed: ' + error.message };
    }
    return { valid: true, reason: '' };
  }

  async setLayerFile(key, file) {
    const def = this.definitions.find(item => item.key === key);
    if (!def || !file) return { valid: false, reason: 'unknown layer or empty file' };
    if (String(file.name || '').toLowerCase() !== def.file.toLowerCase()) {
      return { valid: false, reason: 'expected exact filename ' + def.file };
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await this.loadImage(url);
      const check = this.validateLayer(img);
      if (!check.valid) {
        URL.revokeObjectURL(url);
        return check;
      }
      const previousUrl = this.objectUrls.get(key);
      if (previousUrl) URL.revokeObjectURL(previousUrl);
      this.objectUrls.set(key, url);
      this.layers.set(key, { ...def, img, x: 0, y: 0 });
      this.updateReadiness();
      this.draw();
      return { valid: true, reason: '' };
    } catch (error) {
      URL.revokeObjectURL(url);
      return { valid: false, reason: error.message };
    }
  }

  updateReadiness() {
    const missing = this.definitions.filter(def => !this.layers.has(def.key)).map(def => def.file);
    this.layeredReady = missing.length === 0;
    const snapshot = {
      ready: this.layeredReady,
      loaded: this.layers.size,
      expected: this.definitions.length,
      missing
    };
    this.lastReadiness = snapshot;
    this.onReadiness(snapshot);
    if (this.layeredReady) this.setStatus('9/9 FILE CHECKS PASSED · VISUAL REGISTRATION REVIEW REQUIRED · MESH RIG NOT YET AUTHORED');
    else this.setStatus('MASTER FALLBACK ACTIVE · ' + this.layers.size + '/9 FILE CHECKS PASSED · ' + missing.length + ' NEEDED');
    // Layer readiness alone does not certify nine distinct expression states.
    // Keep expression controls locked until authored facial-state validation exists.
    if (this.layeredReady && !this.playing) this.start();
  }

  setExpression(name) {
    const key = String(name || 'aloof').toLowerCase();
    if (!this.layeredReady || !this.expressionArtworkApproved) return false;
    if (!this.expressions[key]) return false;
    this.expression = key;
    this.draw();
    return true;
  }

  setParallax(value) {
    this.parallaxStrength = Math.max(0, Math.min(1, Number(value) || 0));
    this.draw();
  }

  setPointer(x, y) {
    this.pointer.x = Math.max(-1, Math.min(1, Number(x) || 0));
    this.pointer.y = Math.max(-1, Math.min(1, Number(y) || 0));
    this.draw();
  }

  setMotion({ idlePulse, reduced } = {}) {
    if (typeof idlePulse === 'number') this.motion.idlePulse = Math.max(0, Math.min(1, idlePulse));
    if (typeof reduced === 'boolean') this.motion.reduced = reduced;
    if (this.motion.reduced) {
      this.blinkUntil = 0;
      this.pointer = { x: 0, y: 0 };
    }
    this.draw();
  }

  setReducedMotion(enabled) {
    this.setMotion({ reduced: Boolean(enabled) });
  }

  scheduleBlink(now) {
    if (this.motion.reduced || !this.layeredReady) return;
    if (!this.nextBlinkAt) this.nextBlinkAt = now + 2200 + Math.random() * 2600;
    if (now >= this.nextBlinkAt) {
      this.blinkUntil = now + 130;
      this.nextBlinkAt = now + 2600 + Math.random() * 3400;
    }
  }

  start() {
    if ((!this.layeredReady && !this.masterPuppet) || this.playing || this.motion.reduced) {
      this.draw();
      return;
    }
    this.playing = true;
    this.startedAt = performance.now();
    this.nextBlinkAt = this.startedAt + 2200;
    const frame = now => {
      if (!this.playing) return;
      this.scheduleBlink(now);
      this.draw(now);
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  stop() {
    this.playing = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.draw();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width || this.canvas.clientWidth || window.innerWidth;
    const h = rect.height || this.canvas.clientHeight || window.innerHeight;
    this.canvas.width = Math.max(1, Math.round(w * dpr));
    this.canvas.height = Math.max(1, Math.round(h * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.width = w;
    this.height = h;
    this.draw();
  }

  draw(now = performance.now()) {
    if (!this.width || !this.height) this.resize();
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    if (!this.layeredReady) {
      if (this.master) {
        const scale = Math.min(this.width / this.expectedWidth, this.height / this.expectedHeight) * 0.96;
        const w = this.expectedWidth * scale;
        const h = this.expectedHeight * scale;
        const originX = (this.width - w) / 2;
        const originY = (this.height - h) / 2;
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        if (this.masterPuppet) {
          const seconds = (now - (this.startedAt || now)) / 1000;
          poseElaraMasterPuppet(
            this.masterPuppet,
            seconds,
            this.playing && !this.motion.reduced ? this.motion.idlePulse : 0,
            this.motion.reduced ? { x: 0, y: 0 } : this.pointer,
            this.parallaxStrength
          );
          ctx.translate(originX, originY);
          ctx.scale(scale, scale);
          this.masterPuppet.draw();
        } else {
          ctx.drawImage(this.master, originX, originY, w, h);
        }
        ctx.restore();
      } else {
        ctx.fillStyle = '#d9c49e';
        ctx.font = '12px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Waiting for approved Elara artwork', this.width / 2, this.height / 2);
      }
      return;
    }

    const t = (now - this.startedAt) / 1000;
    const pulse = !this.motion.reduced && this.playing
      ? Math.sin(t * 1.55) * this.motion.idlePulse * 0.0018
      : 0;
    const scale = Math.min(this.width / this.expectedWidth, this.height / this.expectedHeight) * 0.96;
    const drawW = this.expectedWidth * scale;
    const drawH = this.expectedHeight * scale;
    const originX = (this.width - drawW) / 2;
    const originY = (this.height - drawH) / 2;
    const expression = this.expressions[this.expression] || this.expressions.aloof;
    const eyesKey = now < this.blinkUntil ? 'eyesClosed' : expression.eyes;
    const mouthKey = expression.mouth;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.save();
    ctx.translate(originX, originY);
    ctx.translate(this.expectedWidth / 2, this.expectedHeight / 2);
    ctx.scale(scale * (1 + pulse), scale * (1 - pulse));
    ctx.translate(-this.expectedWidth / 2, -this.expectedHeight / 2);

    const ordered = [...this.layers.values()].sort((a, b) => a.z - b.z);
    for (const layer of ordered) {
      if ((layer.key === 'eyesOpen' || layer.key === 'eyesClosed') && layer.key !== eyesKey) continue;
      if ((layer.key === 'mouthNeutral' || layer.key === 'mouthSmile') && layer.key !== mouthKey) continue;

      const depth = (layer.z / 70) - 0.5;
      const pointerX = this.motion.reduced ? 0 : this.pointer.x;
      const pointerY = this.motion.reduced ? 0 : this.pointer.y;
      const px = pointerX * this.parallaxStrength * depth * 5;
      const py = pointerY * this.parallaxStrength * depth * 3;
      ctx.drawImage(layer.img, layer.x + px, layer.y + py);
    }
    ctx.restore();
  }

  destroy() {
    this.stop();
    for (const url of this.objectUrls.values()) URL.revokeObjectURL(url);
    this.objectUrls.clear();
    this.layers.clear();
    this.master = null;
    this.masterPuppet = null;
    this.layeredReady = false;
  }
}

export { LAYER_DEFS };
