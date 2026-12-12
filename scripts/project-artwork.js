import {LivingArtworkController} from './living-artwork.js';

// Projects-page wiring only. The reusable player knows nothing about this page,
// its selection panel, settings storage or editorial layout.
export function createProjectArtwork({projects, cards, view, feature}) {
  const controller = new LivingArtworkController();
  const byId = new Map(projects.map(project => [project.id, project]));
  const handles = new Map();
  const storageKey = 'aj_artwork_preferences';
  const modes = ['off', 'gentle', 'living', 'expressive', 'random'];
  const available = project => project?.media.motion && project.media.motion.enabled !== false;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch {}
  const settings = {
    mode: modes.includes(saved.mode) && saved.mode !== 'off' ? saved.mode : projects.find(available)?.media.motion.defaultTreatment || 'living',
    clip: ['idle', 'working', 'random'].includes(saved.clip) ? saved.clip : 'idle',
    // Start enabled on each visit, keeping the chosen treatment and clip.
    // The shared controller still respects reduced-motion and visibility.
    paused: false,
  };
  let selectedId = null, detailHandle = null, featureHandle = null, showingView = false;
  const floatingToggle = document.createElement('button');
  floatingToggle.type = 'button';
  floatingToggle.className = 'artwork-utility-toggle utility-control r focus-ring';
  floatingToggle.hidden = true;
  document.querySelector('.utility-controls').prepend(floatingToggle);
  const status = document.createElement('span');
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  document.querySelector('.project-library').append(status);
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
    const item = controller.desired;
    const state = item ? controller.getState(item).state : 'static';
    floatingToggle.hidden = handles.size === 0;
    floatingToggle.disabled = controller.reduced.matches;
    const label = controller.reduced.matches ? 'Artwork motion disabled by reduced-motion preference' : settings.paused ? 'Play artwork' : 'Pause artwork';
    floatingToggle.setAttribute('aria-label', label);
    floatingToggle.title = label;
    floatingToggle.innerHTML = settings.paused || controller.reduced.matches ? '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m5 3 8 5-8 5z" fill="currentColor"/></svg>' : '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM10 3h3v10h-3z" fill="currentColor"/></svg>';
    if (controller.reduced.matches) status.textContent = 'Static · reduced motion';
    else if (settings.mode === 'off') status.textContent = 'Static artwork';
    else if (settings.paused) status.textContent = 'Artwork paused';
    else if (state === 'playing') status.textContent = `${byId.get(item.projectId).name} · ${item.treatment} · ${item.clip}`;
    else if (state === 'loading') status.textContent = 'Loading artwork…';
    else if (state === 'failed') status.textContent = 'Static artwork · preview unavailable';
    else status.textContent = 'Artwork enabled · hover or select Ember or Elma';
  }

  for (const card of cards) {
    const project = byId.get(card.dataset.project);
    if (available(project)) handles.set(project.id, register(card.querySelector('.cover'), project));
  }
  // Events bubble from both the persistent shelves and recreated detail view.
  document.querySelector('.project-library').addEventListener('artworkstatechange', sync);
  controller.reduced.addEventListener('change', sync);
  function currentSurface() { return showingView ? detailHandle : featureHandle || handles.get(selectedId); }
  function applyPlayback() {
    persist();
    const active = controller.desired || currentSurface() || (!showingView && [...handles.values()].find(item => {
      const box = item.root.getBoundingClientRect();
      return box.width > 0 && box.bottom > 0 && box.top < innerHeight;
    }));
    if (settings.paused) {
      controller.pause();
    } else if (active) {
      controller.play(active, {source: active === currentSurface() ? 'explicit' : controller.desired?.source || 'hover'});
    }
    sync();
  }
  floatingToggle.addEventListener('click', () => {
    settings.paused = !settings.paused;
    if (!settings.paused && settings.mode === 'off') settings.mode = projects.find(available).media.motion.defaultTreatment;
    applyPlayback();
  });
  sync();

  // The same utility control serves shelves and directly addressable details.
  return {
    showFeature(project) {
      controller.stop();
      if(featureHandle){controller.unregister(featureHandle);featureHandle=null;}
      if(available(project)){
        featureHandle=register(feature.querySelector('.feature-poster'),project);
        if(!showingView)controller.play(featureHandle);
      }
      sync();
    },
    select(id) {
      selectedId = id;
      const item = featureHandle?.projectId===id ? featureHandle : handles.get(id);
      if (item) controller.play(item);
      sync();
    },
    closeSelection() {
      selectedId = null;
      if (!showingView) {controller.stop();if(featureHandle)controller.play(featureHandle);}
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
        controller.play(detailHandle);
      }
      sync();
    },
    suspend() { if (controller.desired) controller.pause(); },
    resume() { const item = currentSurface();if(item && !settings.paused && settings.mode !== 'off' && !controller.reduced.matches) controller.play(item); },
  };
}
