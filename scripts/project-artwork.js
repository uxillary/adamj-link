import {LivingArtworkController} from './living-artwork.js';

// Projects-page wiring only. The reusable player knows nothing about this page,
// its selection panel, settings storage or editorial layout.
export function createProjectArtwork({projects, cards, panel, view}) {
  const controller = new LivingArtworkController();
  const byId = new Map(projects.map(project => [project.id, project]));
  const handles = new Map();
  const storageKey = 'aj_artwork_preferences';
  const modes = ['off', 'gentle', 'living', 'expressive', 'random'];
  const available = project => project?.media.motion && project.media.motion.enabled !== false;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch {}
  const settings = {
    mode: modes.includes(saved.mode) ? saved.mode : projects.find(available)?.media.motion.defaultTreatment || 'living',
    clip: ['idle', 'working', 'random'].includes(saved.clip) ? saved.clip : 'idle',
    paused: saved.paused === true,
  };
  let selectedId = null, detailHandle = null, showingView = false;
  const toolbar = document.createElement('div');
  toolbar.className = 'artwork-toolbar';
  toolbar.setAttribute('role', 'group');
  toolbar.setAttribute('aria-label', 'Project artwork controls');
  toolbar.innerHTML = `<label>Artwork <select aria-label="Artwork treatment"><option value="off">Static</option><option value="gentle">Gentle</option><option value="living">Living</option><option value="expressive">Expressive</option><option value="random">Random</option></select></label><label>Elma <select aria-label="Elma animation"><option value="idle">Idle</option><option value="working">Working</option><option value="random">Random</option></select></label><button type="button" class="artwork-toggle"></button><span class="artwork-status" role="status" aria-live="polite"></span>`;
  document.querySelector('.browse-bar').after(toolbar);
  const modeSelect = toolbar.querySelector('[aria-label="Artwork treatment"]');
  const clipSelect = toolbar.querySelector('[aria-label="Elma animation"]');
  const toggle = toolbar.querySelector('button');
  const floatingToggle = document.createElement('button');
  floatingToggle.type = 'button';
  floatingToggle.className = 'artwork-utility-toggle utility-control r focus-ring';
  floatingToggle.hidden = true;
  document.querySelector('.utility-controls').prepend(floatingToggle);
  const status = toolbar.querySelector('.artwork-status');
  const pick = values => values[Math.floor(Math.random() * values.length)];
  const persist = () => { try { localStorage.setItem(storageKey, JSON.stringify(settings)); } catch {} };

  function configure(item) {
    const treatment = settings.mode === 'random' ? pick(Object.keys(item.motion.treatments)) : settings.mode;
    const clips = Object.keys(item.motion.clips);
    const clip = settings.mode === 'random' || settings.clip === 'random' ? pick(clips) : clips.includes(settings.clip) ? settings.clip : item.motion.defaultClip;
    controller.setTreatment(item, treatment === 'off' ? 'living' : treatment);
    controller.setClip(item, clip);
    item.root.dataset.artworkTreatment = item.treatment;
    item.root.dataset.artworkClip = item.clip;
  }

  function register(root, project) {
    return controller.register(root, {
      projectId: project.id, motion: project.media.motion,
      canPlay: () => settings.mode !== 'off' && !settings.paused,
      beforePlay: configure,
    });
  }

  function sync() {
    modeSelect.value = settings.mode;
    clipSelect.value = settings.mode === 'random' ? 'random' : settings.clip;
    clipSelect.disabled = settings.mode === 'random' || controller.reduced.matches;
    const item = controller.desired;
    const state = item ? controller.getState(item).state : 'static';
    toggle.disabled = controller.reduced.matches || settings.mode === 'off';
    toggle.textContent = settings.paused ? 'Resume' : 'Pause';
    toggle.setAttribute('aria-label', settings.paused ? 'Resume artwork' : 'Pause artwork');
    toggle.setAttribute('aria-pressed', String(settings.paused));
    floatingToggle.hidden = handles.size === 0 || controller.reduced.matches || settings.mode === 'off' || (!item && !settings.paused);
    floatingToggle.disabled = toggle.disabled;
    floatingToggle.setAttribute('aria-label', toggle.getAttribute('aria-label'));
    floatingToggle.title = toggle.getAttribute('aria-label');
    floatingToggle.innerHTML = settings.paused ? '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m5 3 8 5-8 5z" fill="currentColor"/></svg>' : '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM10 3h3v10h-3z" fill="currentColor"/></svg>';
    if (controller.reduced.matches) status.textContent = 'Static · reduced motion';
    else if (settings.mode === 'off') status.textContent = 'Static artwork';
    else if (settings.paused) status.textContent = 'Artwork paused';
    else if (state === 'playing') status.textContent = `${byId.get(item.projectId).name} · ${item.treatment} · ${item.clip}`;
    else if (state === 'loading') status.textContent = 'Loading artwork…';
    else if (state === 'failed') status.textContent = 'Static artwork · preview unavailable';
    else status.textContent = 'Hover or select a character project';
  }

  for (const card of cards) {
    const project = byId.get(card.dataset.project);
    if (available(project)) handles.set(project.id, register(card.querySelector('.cover'), project));
  }
  toolbar.hidden = handles.size === 0;
  // Events bubble from both the persistent shelves and recreated detail view.
  document.querySelector('.project-library').addEventListener('artworkstatechange', sync);
  controller.reduced.addEventListener('change', sync);
  function currentSurface() { return showingView ? detailHandle : handles.get(selectedId); }
  function applySettings({reconfigure = true} = {}) {
    persist();
    const active = controller.desired || currentSurface();
    if (reconfigure && active === controller.desired && active && settings.mode !== 'off') configure(active);
    if (settings.mode === 'off' || settings.paused) {
      if (controller.desired) settings.paused && settings.mode !== 'off' ? controller.pause() : controller.stop();
    } else if (active) {
      controller.play(active);
    }
    sync();
  }
  modeSelect.addEventListener('change', () => { settings.mode = modeSelect.value; applySettings(); });
  clipSelect.addEventListener('change', () => { settings.clip = clipSelect.value; applySettings(); });
  toggle.addEventListener('click', () => { settings.paused = !settings.paused; applySettings({reconfigure: false}); });
  floatingToggle.addEventListener('click', () => { settings.paused = !settings.paused; applySettings({reconfigure: false}); });
  sync();

  // The same visible controls accompany a directly addressable project view.
  const home = toolbar.parentElement;
  return {
    select(id) {
      selectedId = id;
      const item = handles.get(id);
      if (item) controller.play(item);
      sync();
    },
    closeSelection() {
      selectedId = null;
      if (!showingView) controller.stop();
      sync();
    },
    showView(project) {
      controller.stop();
      if (detailHandle) { controller.unregister(detailHandle); detailHandle = null; }
      showingView = !!project;
      if (available(project)) {
        const image = view.querySelector('.project-full > img');
        const surface = document.createElement('div');
        surface.className = 'project-full-artwork';
        image.replaceWith(surface);
        surface.append(image);
        detailHandle = register(surface, project);
        view.prepend(toolbar);
        controller.play(detailHandle);
      } else if (project) toolbar.hidden = true;
      else {
        home.querySelector('.browse-bar').after(toolbar);
        toolbar.hidden = handles.size === 0;
      }
      if (available(project)) toolbar.hidden = false;
      sync();
    },
  };
}
