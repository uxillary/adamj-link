// Shared, opt-in sprite/layer player. Importing this module starts no playback
// and requests no media. Approved media and activation policy belong to callers.
export class LivingArtworkController {
  constructor() {
    this.items = new Set();
    this.images = new Map();
    this.desired = null;
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
    this.onVisibility = () => this.reconcile();
    this.onPreference = () => {
      if (this.reduced.matches) {
        this.desired = null;
        for (const item of this.items) { item.token++; this.suspend(item, 'reduced', false); }
      } else {
        for (const item of this.items) this.notify(item, 'static');
      }
    };
    document.addEventListener('visibilitychange', this.onVisibility);
    this.reduced.addEventListener('change', this.onPreference);
    this.observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const item = [...this.items].find(value => value.root === entry.target);
        if (item) item.visible = entry.isIntersecting && entry.intersectionRatio >= .05;
      }
      this.reconcile();
    }, {threshold: [0, .05]});
  }

  register(root, {projectId, motion, treatment = motion?.defaultTreatment ?? 'living', clip = motion?.defaultClip, canPlay = () => true, beforePlay = null}) {
    this.validate(motion);
    if (!motion.treatments[treatment] || !motion.clips[clip]) throw new Error('Unknown artwork treatment or clip');
    const box = root.getBoundingClientRect();
    const item = {
      root, projectId, motion, treatment, clip, canPlay, beforePlay, stage: null, canvas: null,
      elapsed: 0, startedAt: null, timer: null, frame: null, ticks: 0,
      token: 0, loading: null, loadedClip: null, paused: false,
      source: null, environmentTimes: null,
      visible: box.bottom > 0 && box.top < innerHeight && box.width > 0,
    };
    root.classList.add('living-artwork');
    root.dataset.projectId = projectId;
    item.enter = event => { if (event.pointerType === 'mouse') this.play(item, {source: 'hover'}); };
    item.leave = () => { if (this.desired === item && item.source === 'hover') this.stop(item); };
    root.addEventListener('pointerenter', item.enter);
    root.addEventListener('pointerleave', item.leave);
    this.items.add(item);
    this.observer.observe(root);
    this.notify(item, this.reduced.matches ? 'reduced' : 'static');
    return item;
  }

  validate(config) {
    if (config?.version !== 1 || config.canvas?.width !== 600 || config.canvas?.height !== 900) throw new Error('Unsupported living artwork geometry');
    const asset = value => {
      const url = new URL(value.src, location.href);
      if (url.origin !== location.origin || value.width < 1 || value.height < 1 || value.width > 8192 || value.height > 8192) throw new Error('Invalid living artwork asset');
    };
    if (config.layers.filter(layer => layer.kind === 'sprite').length !== 1) throw new Error('Expected one character layer');
    for (const layer of config.layers) if (layer.kind !== 'sprite') asset(layer);
    for (const clip of Object.values(config.clips)) {
      asset(clip);
      if (clip.width !== clip.cellWidth * clip.frames || clip.height !== clip.cellHeight || !(clip.frameMs >= 100) || !clip.sequence?.length || clip.sequence.some(frame => !Number.isInteger(frame) || frame < 0 || frame >= clip.frames)) throw new Error('Invalid sprite frames or timing');
    }
  }

  play(item, {source = 'explicit'} = {}) {
    if (!this.items.has(item)) return;
    if (item.motion.enabled === false) { this.stop(item); return; }
    if (this.reduced.matches) { this.notify(item, 'reduced'); return; }
    if (!item.canPlay()) return;
    // A deliberately selected preview keeps ownership when the pointer crosses
    // another card. Explicit Play/selection can always transfer ownership.
    if (source === 'hover' && this.desired?.source === 'explicit') return;
    if (this.desired !== item) item.beforePlay?.(item);
    if (this.desired && this.desired !== item) this.stop(this.desired);
    this.desired = item;
    item.source = source;
    item.paused = false;
    this.reconcile();
  }

  pause(item = this.desired) {
    if (!item || item !== this.desired) return;
    item.paused = true;
    this.suspend(item, 'paused', item.loadedClip === item.clip);
  }

  stop(item = this.desired, {reset = false} = {}) {
    if (!item) return;
    if (item === this.desired) this.desired = null;
    item.token++;
    item.paused = false;
    item.source = null;
    this.suspend(item, this.reduced.matches ? 'reduced' : 'static', false);
    if (reset) { item.elapsed = 0; item.environmentTimes = null; }
  }

  setClip(item, clip) {
    if (!item.motion.clips[clip]) throw new Error('Unknown artwork clip');
    if (item.clip === clip) return;
    this.suspend(item, 'static', false);
    item.clip = clip;
    item.elapsed = 0;
    item.token++;
    if (item === this.desired) this.reconcile();
  }

  setTreatment(item, treatment) {
    if (!item.motion.treatments[treatment]) throw new Error('Unknown artwork treatment');
    item.treatment = treatment;
    if (item.stage) this.applyTreatment(item);
  }

  reconcile() {
    const item = this.desired;
    if (!item) return;
    if (this.reduced.matches) { this.suspend(item, 'reduced', false); return; }
    if (document.hidden) { this.suspend(item, 'hidden', false); return; }
    if (!item.visible || !item.root.getClientRects().length) { this.suspend(item, 'offscreen', false); return; }
    if (item.paused) { this.suspend(item, 'paused', item.loadedClip === item.clip); return; }
    if (item.loadedClip !== item.clip) { this.load(item); return; }
    if (item.startedAt !== null) return;
    item.stage.hidden = false;
    // display:none cancels CSS animation timelines. Restore their phases as
    // well as the sprite clock when a suspended stage becomes visible again.
    if (item.environmentTimes) {
      item.stage.getAnimations({subtree: true}).forEach((animation, index) => {
        if (item.environmentTimes[index] != null) animation.currentTime = item.environmentTimes[index];
      });
      item.environmentTimes = null;
    }
    item.startedAt = performance.now();
    this.notify(item, 'playing');
    this.tick(item);
  }

  async image(asset) {
    if (!this.images.has(asset.src)) {
      const promise = (async () => {
        const image = new Image();
        image.decoding = 'async';
        image.src = asset.src;
        await image.decode();
        if (image.naturalWidth !== asset.width || image.naturalHeight !== asset.height) throw new Error('Sprite/layer dimensions do not match the media contract');
        return image;
      })();
      this.images.set(asset.src, promise);
      promise.catch(() => this.images.delete(asset.src));
    }
    return this.images.get(asset.src);
  }

  async load(item) {
    if (item.loading?.clip === item.clip && item.loading.token === item.token) return;
    const clipName = item.clip, clip = item.motion.clips[clipName], token = ++item.token;
    item.loading = {clip: clipName, token};
    this.notify(item, 'loading');
    try {
      const assets = item.motion.layers.filter(layer => layer.kind !== 'sprite');
      const decoded = await Promise.all([...assets.map(layer => this.image(layer)), this.image(clip)]);
      if (token !== item.token || this.desired !== item || this.reduced.matches) return;
      const stage = document.createElement('span');
      stage.className = 'living-artwork__stage';
      stage.setAttribute('aria-hidden', 'true');
      stage.hidden = true;
      let index = 0;
      for (const layer of item.motion.layers) {
        if (layer.kind === 'sprite') {
          const canvas = document.createElement('canvas');
          canvas.className = 'living-artwork__character';
          canvas.width = clip.cellWidth;
          canvas.height = clip.cellHeight;
          const rect = item.motion.character;
          Object.assign(canvas.style, {
            left: `${rect.x / 6}%`, top: `${rect.y / 9}%`,
            width: `${rect.width / 6}%`, height: `${rect.height / 9}%`,
          });
          item.canvas = canvas;
          stage.append(canvas);
        } else {
          const image = decoded[index++].cloneNode();
          image.alt = '';
          image.className = `living-artwork__layer${layer.effect ? ` living-artwork__effect--${layer.effect}` : ''}`;
          image.draggable = false;
          stage.append(image);
        }
      }
      await Promise.all([...stage.querySelectorAll('img')].map(image => image.decode()));
      if (token !== item.token || this.desired !== item || this.reduced.matches) return;
      item.sprite = decoded.at(-1);
      item.stage?.remove();
      item.stage = stage;
      item.loadedClip = clipName;
      item.root.append(stage);
      this.applyTreatment(item);
      this.draw(item, item.elapsed);
    } catch (error) {
      if (token === item.token && this.desired === item) {
        this.suspend(item, 'failed', false);
        this.desired = null;
        item.root.dispatchEvent(new CustomEvent('artworkerror', {detail: {message: error.message}}));
      }
    } finally {
      // A stale clip load must not unlock a newer request.
      if (item.loading?.token === token) item.loading = null;
    }
    if (token === item.token && this.desired === item) this.reconcile();
  }

  applyTreatment(item) {
    const settings = item.motion.treatments[item.treatment];
    item.stage.dataset.treatment = item.treatment;
    for (const [property, value] of Object.entries({
      '--art-light-low': settings.lightLow, '--art-light-high': settings.lightHigh,
      '--art-light-cycle': `${settings.lightMs}ms`,
      '--art-depth': `${settings.depthPx / 900 * 100}%`,
      '--art-particles': `${-settings.particlePx / 900 * 100}%`,
      '--art-particle-cycle': `${settings.particleMs}ms`,
    })) item.stage.style.setProperty(property, value);
  }

  draw(item, elapsed) {
    const clip = item.motion.clips[item.clip];
    const frame = clip.sequence[Math.floor(elapsed / clip.frameMs) % clip.sequence.length];
    if (item.frame === frame && item.drawnCanvas === item.canvas) return;
    const context = item.canvas.getContext('2d');
    context.imageSmoothingEnabled = false;
    context.clearRect(0, 0, clip.cellWidth, clip.cellHeight);
    context.drawImage(item.sprite, frame * clip.cellWidth, 0, clip.cellWidth, clip.cellHeight, 0, 0, clip.cellWidth, clip.cellHeight);
    item.frame = frame;
    item.drawnCanvas = item.canvas;
    item.root.dataset.frame = String(frame);
  }

  tick(item) {
    if (item !== this.desired || item.startedAt === null) return;
    const elapsed = item.elapsed + performance.now() - item.startedAt;
    item.ticks++;
    this.draw(item, elapsed);
    const frameMs = item.motion.clips[item.clip].frameMs;
    item.timer = setTimeout(() => this.tick(item), Math.max(16, frameMs - elapsed % frameMs));
  }

  suspend(item, state, showFrame) {
    if (item.startedAt !== null) {
      item.elapsed += performance.now() - item.startedAt;
      item.startedAt = null;
    }
    clearTimeout(item.timer);
    item.timer = null;
    if (item.stage) {
      if (!showFrame && !item.stage.hidden) item.environmentTimes = item.stage.getAnimations({subtree: true}).map(animation => animation.currentTime);
      item.stage.hidden = !showFrame;
    }
    this.notify(item, state);
  }

  notify(item, state) {
    if (item.root.dataset.playback === state) return;
    item.root.dataset.playback = state;
    item.root.dispatchEvent(new CustomEvent('artworkstatechange', {
      bubbles: true, detail: {projectId: item.projectId, state, source: item.source},
    }));
  }

  getState(item) {
    return {
      state: item.root.dataset.playback, projectId: item.projectId, clip: item.clip,
      frame: item.frame, ticks: item.ticks, elapsed: item.elapsed + (item.startedAt === null ? 0 : performance.now() - item.startedAt),
      scheduled: item.timer !== null, active: this.desired === item,
    };
  }

  unregister(item) {
    if (!this.items.has(item)) return;
    this.stop(item);
    this.observer.unobserve(item.root);
    item.root.removeEventListener('pointerenter', item.enter);
    item.root.removeEventListener('pointerleave', item.leave);
    item.stage?.remove();
    item.root.classList.remove('living-artwork');
    delete item.root.dataset.playback;
    delete item.root.dataset.frame;
    delete item.root.dataset.projectId;
    this.items.delete(item);
  }

  destroy() {
    this.desired = null;
    for (const item of [...this.items]) this.unregister(item);
    this.observer.disconnect();
    this.reduced.removeEventListener('change', this.onPreference);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.items.clear();
    this.images.clear();
  }
}
