// Year
document.getElementById('y').textContent = new Date().getFullYear();

// Theme toggle with flair (fade + icon spin)
const toggle = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');
const updateThemeIcon = (isDark) => {
  const action = isDark ? 'light' : 'dark';
  icon.classList.toggle('fa-sun', isDark);
  icon.classList.toggle('fa-moon', !isDark);
  toggle.setAttribute('aria-label', `Switch to ${action} theme`);
  toggle.setAttribute('title', `Switch to ${action} theme`);
};
updateThemeIcon(document.documentElement.classList.contains('dark'));

// Every page uses the same saved theme, including already-open tabs.
window.addEventListener('storage', event => {
  if (event.key !== 'theme' || !['dark', 'light'].includes(event.newValue)) return;
  const isDark = event.newValue === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  updateThemeIcon(isDark);
});
toggle.addEventListener('click', () => {
  icon.classList.add('spin-anim');
  setTimeout(() => icon.classList.remove('spin-anim'), 400);

  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');

  updateThemeIcon(isDark);
});

// Contact form handling
(function(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  const fields = form.querySelectorAll('input[required], textarea[required]');
  const cfStatus = form.querySelector('#cf-status');
  const btn = form.querySelector('button[type="submit"]');
  const submitLabel = btn?.querySelector('span') || btn;
  const idleLabel = submitLabel?.textContent;
  let sending = false;
  let checking = false;
  let connectionRevision = 0;
  // Only the standalone contact page has a disclosure button.
  const humanChallenge = document.getElementById('humanChallenge');
  const humanToggle = document.getElementById('humanToggle');
  const messageField = document.getElementById('cf-message');
  let challengeShown = !humanToggle;

  const setChallengeCollapsed = (collapsed) => {
    if (!humanChallenge) return;
    humanChallenge.classList.toggle('is-collapsed', collapsed);
    humanChallenge.setAttribute('aria-hidden', collapsed ? 'true' : 'false');
    humanChallenge.inert = collapsed;
  };

  const showChallenge = () => {
    if (!humanChallenge || challengeShown) return;
    challengeShown = true;
    setChallengeCollapsed(false);
    if (humanToggle) {
      humanToggle.setAttribute('aria-expanded', 'true');
      humanToggle.setAttribute('hidden', 'true');
    }
  };

  if (humanToggle) {
    setChallengeCollapsed(true);
    humanToggle.setAttribute('aria-expanded', 'false');
    humanToggle.addEventListener('click', () => {
      showChallenge();
      if (humanChallenge) {
        const focusable = humanChallenge.querySelector('.mc-you') || humanChallenge.querySelector('button');
        if (focusable) focusable.focus();
      }
    });
  }

  if (messageField) {
    messageField.addEventListener('focus', showChallenge, { once: true });
  }

  if (btn) {
    btn.addEventListener('click', () => { showChallenge(); }, { once: false });
  }

  const updateSubmit = () => {
    if (!btn) return;
    btn.disabled = sending || form.dataset.validated !== 'true';
    btn.classList.toggle('opacity-60', btn.disabled);
    btn.classList.toggle('cursor-not-allowed', btn.disabled);
    submitLabel.textContent = checking ? 'Checking…' : sending ? 'Sending…' : idleLabel;
    const resetButton = document.getElementById('hcRefresh');
    if (resetButton) resetButton.disabled = sending;
  };
  updateSubmit();

  // Listen for completion from the challenge renderer
  window.addEventListener('human:solved', () => {
    form.dataset.validated = 'true';
    updateSubmit();
  });

  window.addEventListener('human:reset', () => {
    connectionRevision++;
    window.contactProtection?.reset();
    form.dataset.validated = '';
    updateSubmit();
  });

  fields.forEach(f=>{
    f.addEventListener('input',()=>{
      f.setAttribute('aria-invalid', f.checkValidity() ? 'false' : 'true');
    });
  });

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    if (sending) return;
    if (!form.dataset.validated) {
      showChallenge();
      humanChallenge?.querySelector('.mc-you')?.focus();
      return;
    }
    sending = true;
    updateSubmit();
    if(cfStatus){
      cfStatus.textContent = '';
      cfStatus.classList.remove('text-red-500');
    }
    const data = Object.fromEntries(new FormData(form).entries());
    for(const f of fields){
      if(!f.checkValidity()){
        f.setAttribute('aria-invalid','true');
        sending = false;
        updateSubmit();
        f.focus();
        return;
      }
    }
    try{
      const revision = connectionRevision;
      checking = true;
      updateSubmit();
      if (cfStatus) cfStatus.textContent = 'Checking your connection…';
      if (!window.contactProtection) throw new Error('The security check could not load. Please reload or email mail@adamj.link.');
      data.turnstileToken = await window.contactProtection.getToken(text => { if (cfStatus) cfStatus.textContent = text; });
      if (revision !== connectionRevision || form.dataset.validated !== 'true') throw new DOMException('Connection reset', 'AbortError');
      checking = false;
      updateSubmit();
      if (cfStatus) cfStatus.textContent = '';
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type':'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000)
      });
      const result = await res.json().catch(()=>({}));
      if(res.ok && result.success){
        form.innerHTML = '<p class="text-green-500">Thanks — your message has been sent.</p>';
      }else{
        throw new Error(result.error || 'Failed to send. Please try again later.');
      }
    }catch(err){
      if(cfStatus && err.name !== 'AbortError'){
        cfStatus.textContent = err.message;
        cfStatus.classList.add('text-red-500');
      }
    }finally{
      window.contactProtection?.reset();
      sending = false;
      checking = false;
      updateSubmit();
    }
  });
})();

// Ultra-subtle grid parallax (background-position)
(function(){
  const el = document.getElementById('bgGrid');
  if (!el) return;
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    // Move 1px per 100px scroll — extremely subtle
    const offset = Math.round((y / 100));
    // Shift diagonally a touch
    el.style.backgroundPosition = `${offset}px ${offset}px`;
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Tiny analytics:
// 1) Page views — global with local fallback
(function(){
  const k = 'aj_views';
  const n = parseInt(localStorage.getItem(k) || '0', 10) + 1;
  localStorage.setItem(k, String(n));
  const el = document.getElementById('views');
  if (!el) return;
  const wrap = el.parentElement;

  countUp(el, n); // local count first

  const cacheKey = 'aj_views_global';
  const maxAge = 15 * 60 * 1000;
  const now = Date.now();

  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const { v, t } = JSON.parse(cached);
      if (typeof v === 'number' && now - t < maxAge) {
        wrap.title = 'Global views';
        countUp(el, v);
        return;
      }
    }
  } catch {}

  document.addEventListener('DOMContentLoaded', async () => {
    const path = encodeURIComponent(location.pathname);
    try {
      let res = await fetch(`/api/views?path=${path}`, { method: 'POST' });
      if (!res.ok) {
        res = await fetch(`/api/views?path=${path}`);
      }
      const d = res.ok ? await res.json() : null;
      if (!d || typeof d.count !== 'number') { el.title = 'Temporarily unavailable'; return; }
      wrap.title = 'Global views';
      el.removeAttribute('title');
      countUp(el, d.count);
      sessionStorage.setItem(cacheKey, JSON.stringify({ v: d.count, t: Date.now() }));
    } catch {
      el.title = 'Temporarily unavailable';
    }
  });
})();

// Scroll-to-top button
(function(){
  const btn = document.getElementById('scrollTop');
  if(!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
})();

// One shared keyboard policy keeps compact targets clear of the utility stack.
// Large artwork and controls that cannot fit retain native browser scrolling.
document.addEventListener('focusin', event => {
  const target = event.target;
  if (!target.closest('main, .site-footer') || !target.matches(':focus-visible')) return;
  requestAnimationFrame(() => {
    if (document.activeElement !== target || document.querySelector('dialog[open]')) return;
    const utility = document.querySelector('.utility-controls')?.getBoundingClientRect();
    const header = document.querySelector('body>header')?.getBoundingClientRect();
    if (!utility || !header) return;
    const box = target.getBoundingClientRect();
    const headerBottom = Math.max(0, header.bottom);
    if (box.height > utility.top - headerBottom - 16) return;
    if (box.right > utility.left && box.left < utility.right && box.bottom > utility.top && box.top < utility.bottom) {
      window.scrollBy({top: box.bottom - utility.top + 8, behavior: 'instant'});
    }
  });
});

const UPCOMING_PROJECTS = [
  { title: 'Digital World', type: 'GAME / PLATFORM', status: 'ACTIVE', stage: 'BUILD', description: 'Persistent browser-based world built around profiles, progression, collectibles, cards, badges, mini-games, community features and a player-driven economy.' },
  { title: 'Pure Scottish', type: 'PUBLISHING', status: 'IN PROGRESS', stage: 'BUILD', description: 'Illustrated Scottish slang book combining language, humour and visual design, being prepared for print/KDP.' },
  { title: 'EP_01', type: 'MUSIC / AUDIO', status: 'IN PROGRESS', stage: 'BUILD', description: 'Dark-pop electronic project blending processed vocals, cyber/trance textures and pop-culture energy into a connected series of tracks.' },
  { title: 'AJ Digital Services', type: 'SERVICE', status: 'PLANNED', stage: 'DESIGN', description: 'Local digital and technology support service designed to make everyday tech easier and more approachable.' },
  { title: 'Hex Colour Book', type: 'PUBLISHING', status: 'QUEUED', stage: 'IDEA', description: 'Visual book concept exploring hexadecimal colour through design, reference and creative presentation.' },
  { title: 'GitHub XP Tracker', type: 'DEV TOOL', status: 'EXPERIMENT', stage: 'IDEA', description: 'Gamified developer dashboard that turns GitHub activity, commits and contributions into XP, levels and progression.' }
];

// Projects use local images first, then adopt automated captures only after they load.
// Keeping the remote host and paths here avoids coupling the page markup to storage details.
(function enhanceProjectPreviews(){
  const images = Array.from(document.querySelectorAll('[data-project-remote-preview]'));
  if(!images.length) return;

  const remoteRoot = 'https://raw.githubusercontent.com/uxillary/automated/main/generated/project-previews';
  const manifestUrl = `${remoteRoot}/manifest.json`;
  const capturedAt = (manifest, slug) => {
    const projects = manifest?.projects || manifest?.previews || manifest;
    const entry = Array.isArray(projects)
      ? projects.find(item => item?.slug === slug)
      : projects?.[slug];
    return entry?.capturedAt || entry?.generatedAt || manifest?.generatedAt || '';
  };
  const adoptRemote = (image, version = '') => {
    const slug = image.dataset.projectRemotePreview;
    const query = version ? `?v=${encodeURIComponent(version)}` : '';
    const remoteUrl = `${remoteRoot}/${slug}.webp${query}`;
    const candidate = new Image();
    candidate.onload = () => {
      image.onerror = () => {
        image.onerror = null;
        image.src = image.dataset.projectFallback;
      };
      image.src = remoteUrl;
    };
    candidate.src = remoteUrl;
  };

  fetch(manifestUrl)
    .then(response => response.ok ? response.json() : Promise.reject())
    .catch(() => null)
    .then(manifest => {
      const load = image => adoptRemote(image, manifest ? capturedAt(manifest, image.dataset.projectRemotePreview) : '');
      if(!('IntersectionObserver' in window)){
        images.forEach(load);
        return;
      }
      const observer = new IntersectionObserver((entries, instance) => {
        entries.forEach(entry => {
          if(!entry.isIntersecting) return;
          load(entry.target);
          instance.unobserve(entry.target);
        });
      }, { rootMargin:'300px 0px' });
      images.forEach(image => observer.observe(image));
    });
})();

(function renderBuildQueue(){
  const queue = document.getElementById('buildQueue');
  if(!queue) return;
  const count = document.getElementById('projectQueueCount');
  if(count) count.textContent = `${UPCOMING_PROJECTS.length} projects`;
  const stages = ['IDEA', 'DESIGN', 'BUILD', 'TEST', 'SHIP'];

  queue.innerHTML = UPCOMING_PROJECTS.map((project, index) => {
    const currentStage = stages.indexOf(project.stage);
    const segments = stages.map((stage, stageIndex) =>
      `<span class="build-stage-segment${stageIndex <= currentStage ? ' is-reached' : ''}${stageIndex === currentStage ? ' is-current' : ''}" aria-hidden="true"></span>`
    ).join('');
    return `<li class="build-row r${project.status === 'ACTIVE' ? ' is-active' : ''}" tabindex="0">
      <span class="build-queue-number" aria-label="Queue position ${index + 1}">${String(index + 1).padStart(2, '0')}</span>
      <div class="build-project">
        <div class="build-project-meta">
          <span class="build-status"><span class="build-status-dot" aria-hidden="true"></span>${project.status}</span>
          <span>${project.type}</span>
        </div>
        <h4>${project.title}</h4>
        <p>${project.description}</p>
      </div>
      <div class="build-stage" aria-label="Current project stage: ${project.stage}">
        <div class="build-stage-heading"><span>Stage</span><strong>${project.stage}</strong></div>
        <div class="build-stage-track">${segments}</div>
        <div class="build-stage-labels" aria-hidden="true"><span>Idea</span><span>Ship</span></div>
      </div>
    </li>`;
  }).join('');
})();

const COUNTERS = [
  { id: 'youtube-counter', url: 'https://uxillary.github.io/automated/video-count.txt' },
  { id: 'app-downloads-counter', url: 'https://uxillary.github.io/automated/release-downloads.txt' },
  { id: 'lifetime-contributions', url: 'https://uxillary.github.io/automated/lifetime-contributions.txt' },
  { id: 'gh-contributions', url: 'https://uxillary.github.io/automated/contributions.txt' },
  { id: 'blog-counter', url: 'https://uxillary.github.io/automated/blog-total.txt' },
  { id: 'subscriber-counter', url: 'https://uxillary.github.io/automated/total-subscribers.txt' }
];
const MIRRORS = {
  'youtube-counter': 'statVideos',
  'gh-contributions': 'statContribs',
  'blog-counter': 'statBlog'
};

function fmt(n){
  return new Intl.NumberFormat('en-GB').format(n);
}

function countUp(el, to, ms=800){
  if(!el) return;
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const labelMatch = el.textContent.match(/^[^:]+:\s*/);
  const label = labelMatch ? labelMatch[0] : '';
  if(prefersReduced){
    el.textContent = label + fmt(to);
    return;
  }
  const from = parseInt(el.textContent.replace(/[^0-9]/g,'') || '0', 10);
  const start = performance.now();
  function frame(now){
    const progress = Math.min((now - start) / ms, 1);
    const value = Math.round(from + (to - from) * progress);
    el.textContent = label + fmt(value);
    if(progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function setNumber(id, value){
  const el = document.getElementById(id);
  if(el) countUp(el, value);
  const mirrorId = MIRRORS[id];
  if(mirrorId){
    const mirrorEl = document.getElementById(mirrorId);
    if(mirrorEl) countUp(mirrorEl, value);
  }
}

async function readCounter(url, options){
  const res = await fetch(url, options);
  if(!res.ok) throw new Error('fetch failed');
  const value = (await res.text()).trim();
  if(!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) throw new Error('invalid counter value');
  return Number(value);
}

function displayCounter(el, value, store){
  el.removeAttribute('title');
  if(el.id === 'app-downloads-counter'){
    const card = el.closest('.metric');
    const label = card.querySelector('.metric-label');
    const hasStore = Number.isSafeInteger(store) && store >= 0 && Number.isSafeInteger(value + store);
    label.firstChild.textContent = hasStore ? 'Downloads & installs ' : 'App downloads ';
    label.querySelector('small').textContent = hasStore ? 'GitHub + Store' : 'GitHub releases';
    if(hasStore){
      card.title = fmt(value) + ' GitHub downloads · ' + fmt(store) + ' Microsoft Store installs';
      el.setAttribute('aria-description', card.title);
      value += store;
    }else{
      card.removeAttribute('title');
      el.removeAttribute('aria-description');
    }
  }
  setNumber(el.id, value);
}

async function refreshCounters(){
  const maxAge = 10 * 60 * 1000;
  const now = Date.now();
  for(const {id, url} of COUNTERS){
    const el = document.getElementById(id);
    if(!el) continue;
    try{
      const cached = sessionStorage.getItem(id);
      if(cached){
        const {v, t, store} = JSON.parse(cached);
        if(now - t < maxAge){
          displayCounter(el, v, store);
          continue;
        }
      }
      const [num, store] = await Promise.all([
        readCounter(url),
        id === 'app-downloads-counter' ? readCounter(new URL('store-installs.txt', url), {signal: AbortSignal.timeout?.(5000)}).catch(() => null) : null
      ]);
      displayCounter(el, num, store);
      sessionStorage.setItem(id, JSON.stringify({v:num, t:now, store}));
    }catch{
      el.title = 'Temporarily unavailable';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const analyticsSection = document.getElementById('views')?.closest('section');
  if(!analyticsSection) return;
  const obs = new IntersectionObserver((entries, observer) => {
    if(entries.some(e => e.isIntersecting)){
      refreshCounters();
      observer.disconnect();
    }
  }, { threshold:0.3 });
  obs.observe(analyticsSection);
});

// Project filters and on-demand desktop previews. The complete index remains usable without JS.
(() => {
  const filters = document.getElementById('projectFilters');
  const summary = document.getElementById('projectsSummary');
  const index = document.querySelector('.project-index');
  const preview = document.getElementById('projectPreview');
  if(!filters || !summary || !index) return;

  const rows = Array.from(index.children).filter(row => row.matches('[data-project-tags]'));
  const buttons = Array.from(filters.querySelectorAll('[data-project-filter]'));
  const total = rows.length;
  const live = rows.filter(row => row.dataset.projectStatus === 'live').length;
  const categoryCount = buttons.filter(button => button.dataset.projectFilter !== 'all').length;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = value => String(value).padStart(2, '0');

  const updateSummary = (visible, filter) => {
    summary.textContent = filter === 'all'
      ? `${pad(total)} projects · ${pad(live)} live · ${pad(categoryCount)} categories`
      : `${pad(visible)} / ${pad(total)} projects · ${filter}`;
  };

  const hidePreview = () => preview?.classList.remove('is-visible');
  const applyFilter = filter => {
    let visible = 0;
    hidePreview();
    rows.forEach(row => {
      const matches = filter === 'all' || row.dataset.projectTags.split(/\s+/).includes(filter);
      row.hidden = !matches;
      if(matches){
        visible += 1;
        if(!reduceMotion && row.animate){
          row.animate([{ opacity:0 }, { opacity:1 }], { duration:160, easing:'ease-out' });
        }
      }
    });
    buttons.forEach(button => {
      const active = button.dataset.projectFilter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    updateSummary(visible, filter);
  };

  filters.hidden = false;
  updateSummary(total, 'all');
  buttons.forEach(button => button.addEventListener('click', () => {
    applyFilter(button.dataset.projectFilter || 'all');
  }));

  if(!preview) return;
  const image = preview.querySelector('img');
  const label = preview.querySelector('span');
  const canPreview = window.matchMedia('(min-width: 801px)');

  const showPreview = link => {
    const source = link.dataset.projectPreview;
    if(!source || !image || !label || !canPreview.matches) return;
    if(image.getAttribute('src') !== source) image.setAttribute('src', source);
    label.textContent = link.dataset.projectPreviewLabel || 'Project preview';
    const rect = link.getBoundingClientRect();
    const previewHeight = Math.max(280, Math.min(window.innerWidth * .24, 340)) * 9 / 16;
    const top = Math.max(16, Math.min(window.innerHeight - previewHeight - 16, rect.top + rect.height / 2 - previewHeight / 2));
    preview.style.setProperty('--preview-top', `${top}px`);
    preview.classList.add('is-visible');
  };

  index.querySelectorAll('[data-project-preview]').forEach(link => {
    link.addEventListener('pointerenter', () => showPreview(link));
    link.addEventListener('pointerleave', () => {
      if(document.activeElement !== link) hidePreview();
    });
    link.addEventListener('focus', () => showPreview(link));
    link.addEventListener('blur', hidePreview);
  });
  canPreview.addEventListener('change', event => { if(!event.matches) hidePreview(); });
})();


// Section + element reveal animation
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(document.querySelectorAll('main .section'));
  if(!sections.length) return;

  sections.forEach(section => {
    section.setAttribute('data-animate', '');
    const revealItems = section.querySelectorAll(
      '.project-list-item, .stat-pill, #blogList > a, .oss-card, .build-row, .t-card'
    );
    if(revealItems.length){
      section.setAttribute('data-animate-group', '');
      revealItems.forEach(item => item.setAttribute('data-animate', ''));
    }
  });

  if(prefersReduced){
    sections.forEach(section => section.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      obs.unobserve(entry.target);
    });
  }, {
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.14
  });

  document.querySelectorAll('[data-animate]').forEach(node => observer.observe(node));
})();
