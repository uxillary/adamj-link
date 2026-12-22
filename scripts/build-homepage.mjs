// Node-only static generation; no runtime catalogue duplication or build dependency.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=name=>fs.readFileSync(path.join(root,name),'utf8').replace(/\r\n/g,'\n');
const data=JSON.parse(read('data/projects.json')).projects,byId=new Map(data.map(p=>[p.id,p])),plan=JSON.parse(read('data/homepage.json'));
const get=id=>{if(!byId.has(id))throw Error(`Unknown homepage project: ${id}`);return byId.get(id)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=p=>`/projects#project/${p.id}`;
const arrow='<span aria-hidden="true">↗</span>';
if(plan.schemaVersion!==1)throw Error('Unsupported homepage curation');
if(plan.heroMode!=='project-library')throw Error('The homepage hero must lead to the project library');
for(const key of ['selected','building','creativeLinks']){
  if(!Array.isArray(plan[key])||new Set(plan[key]).size!==plan[key].length)throw Error(`Invalid homepage ${key} curation`);
  for(const id of plan[key])get(id);
}
const featured=get(plan.recentlyShipped),release=featured.lifecycle?.release;
if(featured.lifecycle?.phase!=='alpha'||!release||!/^\d{4}-\d{2}-\d{2}$/.test(release.publishedAt)||!featured.links.some(l=>l.url===release.url))throw Error('Homepage release needs verified canonical alpha facts');
if(!get(plan.book).publication?.purchaseUrl?.startsWith('https://'))throw Error('Missing canonical book destination');
function artwork(p,slot){const c=p.media.cover,live=!!p.media.motion?.enabled,size=slot==='hero'?260:slot==='building'?100:230;return `<article class="project-capsule ${live?'character-capsule':''}" style="--project-accent:${p.accent}" data-home-project="${p.id}">${live?`<button type="button" class="cover" disabled data-character="${p.id}" data-surface="${slot}-${p.id}" aria-label="Select ${esc(p.name)} artwork" aria-pressed="false" aria-describedby="motion-help">`:`<a class="cover" href="${href(p)}" aria-label="Explore ${esc(p.name)}">`}<img src="${c.src}" srcset="${c.srcset.map(s=>`${s.src} ${s.width}w`).join(', ')}" sizes="${slot==='building'?'(max-width:600px) 60px, 100px':`(max-width:600px) 43vw, ${size}px`}" width="600" height="900" alt="${esc(c.alt)}" ${slot==='hero'?'':'loading="lazy"'} decoding="async"><span class="cover-fallback" hidden>${esc(p.name)}</span>${live?'</button>':'</a>'}<div class="card-label"><a href="${href(p)}"><strong>${esc(p.name)}</strong></a><span>${esc(p.status)}</span>${slot!=='hero'?`<p>${esc(slot==='building'?(p.latest||p.line):p.line)}</p>`:''}</div></article>`}
const iconPaths={
  branch:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 7v10m12-10c0 6-12 3-12 10"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 15v5h16v-5"/>',
  video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  calendar:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5h1m4 0h1"/>',
  book:'<path d="M12 5v15M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2Z"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/>',
};
const icon=name=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
function hero(){return `<section class="hero section hero-library hero-with-mark" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow">Adam Johnston <span aria-hidden="true">/</span> Creative digital developer</p><h1 id="hero-title">Apps, games<br><em>and other projects.</em></h1><p class="hero-intro">I’m Adam, a developer based in Fife, Scotland. I work on apps, websites, games and music.</p><div class="hero-actions"><a class="quiet-action" href="#contact">Let’s talk →</a><a class="quiet-action hero-whatsapp" href="https://wa.me/447396961595" target="_blank" rel="noopener">WhatsApp ↗</a><a class="quiet-action" href="mailto:mail@adamj.link">Email ↗</a><a class="quiet-action" href="tel:+447396961595">Call ↗</a></div><div class="hero-foot"><span><i aria-hidden="true"></i> Open to collaborations</span><span>Creating since 2015</span></div></div>
  <div class="hero-mark-art" aria-hidden="true">
    <div class="hero-mark">
      <span class="hero-mark-stroke hero-mark-stroke-first"></span>
      <span class="hero-mark-stroke hero-mark-stroke-second"></span>
      <span class="hero-mark-stroke hero-mark-stroke-third"></span>
    </div>
  </div>
  <a class="hero-browse-link" href="/projects">
    <span class="hero-browse-label">Browse projects</span>
    <span class="hero-browse-meta"><span>${data.length} projects</span><span class="hero-browse-arrow" aria-hidden="true">→</span></span>
  </a>
</section>`}
function activity(){return `<section class="activity section" id="activity" aria-labelledby="activity-title"><div class="section-side"><h2 id="activity-title">Recent activity</h2></div><div class="activity-body"><div class="metric-strip" aria-label="Main statistics"><div class="metric"><span class="metric-icon">${icon('branch')}</span><strong id="lifetime-contributions">—</strong><span class="metric-label">GitHub contributions <small>lifetime</small></span></div><div class="metric"><span class="metric-icon">${icon('download')}</span><strong id="app-downloads-counter">—</strong><span class="metric-label">App downloads <small>released apps</small></span></div><div class="metric"><span class="metric-icon">${icon('video')}</span><strong id="youtube-counter">—</strong><span class="metric-label">Published videos <small>YouTube</small></span></div></div><div class="secondary-metrics" aria-label="More statistics"><div>${icon('eye')}<b id="views">—</b><span data-view-label>views in this browser</span></div><div>${icon('calendar')}<b id="gh-contributions">—</b><span>contributions / past year</span></div><div>${icon('book')}<b id="blog-counter">—</b><span>published blog posts</span></div><div>${icon('people')}<b id="subscriber-counter">—</b><span>YouTube subscribers</span></div></div><details class="activity-more"><summary><span>More numbers & public activity</span><span class="activity-expand-mark" aria-hidden="true">＋</span></summary><div class="activity-log"><div class="subhead"><h3>${icon('branch')} Recent GitHub activity</h3><button id="refreshContribs" type="button" aria-label="Refresh contributions">Refresh ↻</button></div><p class="activity-explainer">Recent updates from my public GitHub projects.</p><div id="ossList" aria-live="polite"><p>Loading public activity…</p></div><a class="text-link" href="https://github.com/uxillary">View all on GitHub ↗</a></div></details></div></section>`}
function shipped() {
  const p=get(plan.recentlyShipped),walkthrough=p.links.find(l=>l.label==='Watch walkthrough'),image=plan.walkthroughImage;
  if(!walkthrough||!image?.src?.startsWith('/public/'))throw Error('Missing reviewed walkthrough or local thumbnail');
  return `<section class="shipped section" id="shipped" aria-labelledby="shipped-title" style="--project-accent:${p.accent}">
  <span id="now" class="section-anchor" aria-hidden="true"></span><span id="projects" class="section-anchor" aria-hidden="true"></span>
  <div class="section-head"><div><p class="eyebrow">01 / Recently shipped</p><h2 id="shipped-title">Latest release</h2></div><span class="section-note">Public alpha · ${new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(p.lifecycle.release.publishedAt))}</span></div>
  <div class="release-story"><div class="release-media"><div class="walkthrough-embed"><a class="walkthrough-launch" href="${esc(walkthrough.url)}" data-inline-walkthrough aria-label="Play ${esc(p.name)} walkthrough here"><img src="${esc(image.src)}" srcset="${image.srcset.map(v=>`${v.src} ${v.width}w`).join(', ')}" sizes="(max-width:600px) calc(100vw - 76px), 380px" width="${image.width}" height="${image.height}" alt="${esc(image.alt)}" loading="lazy" decoding="async"><span class="walkthrough-play" aria-hidden="true">▶</span><span class="walkthrough-label">Watch the walkthrough</span></a></div><a class="video-original" href="${esc(walkthrough.url)}" target="_blank" rel="noopener">Open on YouTube ↗</a></div>
  <div class="release-copy"><p class="eyebrow">${esc(p.status)}</p><h3>${esc(p.name)}</h3><p class="release-line">${esc(p.line)}</p><p>${esc(p.description)}</p>
  <div class="release-actions"><a class="primary-action" href="${p.lifecycle.release.url}" target="_blank" rel="noopener">Get the alpha ${arrow}</a><a class="quiet-action" href="${href(p)}">Project details →</a></div>
  <details class="release-more"><summary>Features, setup & source <span aria-hidden="true">＋</span></summary><ul class="release-capabilities">${p.details.capabilities.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><p>${esc(p.details.note)}</p><div class="release-fine"><a href="${p.links.find(l=>l.label==='Visit website').url}" target="_blank" rel="noopener">Project website ↗</a><a href="${p.links.find(l=>l.label==='View source').url}" target="_blank" rel="noopener">View source ↗</a><span>AI assistance. Results need human review.</span></div></details></div></div>
  <div class="selected-work" id="selected"><p class="eyebrow">Other releases</p>${plan.selected.map(id=>{const q=get(id);return `<a class="selected-item" href="${href(q)}" style="--project-accent:${q.accent}"><img src="${q.media.cover.src}" width="54" height="81" loading="lazy" alt=""><span><strong>${esc(q.name)}</strong><small>${esc(q.line)}</small></span><span class="selected-state">${esc(q.status)}</span><span aria-hidden="true">↗</span></a>`}).join('')}</div></section>`;
}
function building(){return `<section class="building section" id="building" aria-labelledby="building-title"><div class="section-head"><div><p class="eyebrow">02 / Currently building</p><h2 id="building-title">What I’m working on</h2></div><div><a class="text-link" href="/projects">See all projects ↗</a></div></div><div class="building-grid">${plan.building.map(id=>artwork(get(id),'building')).join('')}</div><p class="building-note">See each project page for screenshots, more details and any available links.</p></section>`}
function writing(){const book=get(plan.book);return `<section class="writing section" id="writing" aria-labelledby="writing-title"><div class="section-head"><div><p class="eyebrow">03 / Blog & books</p><h2 id="writing-title">Writing &amp; updates</h2></div><div class="writing-actions"><button id="refreshPosts" type="button">Refresh posts ↻</button><a class="text-link" href="${get('infinite-curios').links[0].url}">All writing ↗</a></div></div><div class="writing-grid"><div class="writing-posts"><p class="eyebrow">Latest from 404cache</p><div id="blogList" class="writing-post-list"><p>Loading the latest posts…</p></div><noscript><p><a href="https://infinite-curios.pages.dev">Read the latest writing at 404cache ↗</a></p></noscript></div><aside class="book-story"><a href="${href(book)}"><img src="${plan.bookImage.src}" width="${plan.bookImage.width}" height="${plan.bookImage.height}" loading="lazy" alt="${esc(plan.bookImage.alt)}"></a><div><p class="eyebrow">On the bookshelf</p><h3>${esc(book.name)}</h3><p>${esc(book.description)}</p><a class="text-link" href="${book.publication.purchaseUrl}">Find the book ↗</a></div></aside></div><div class="creative-line"><span class="eyebrow">Books & music</span>${plan.creativeLinks.map(id=>{const p=get(id);return `<a href="${href(p)}">${esc(p.name)} <span>${esc(p.status)}</span> ↗</a>`}).join('')}</div></section>`}
const records=[...new Set(plan.building)].map(get).filter(p=>p.media.motion).map(p=>({id:p.id,name:p.name,motion:p.media.motion}));
const replacements={HERO:hero(),ACTIVITY:activity(),SHIPPED:shipped(),BUILDING:building(),WRITING:writing(),ARTWORK_DATA:JSON.stringify(records).replace(/</g,'\\u003c')};
let result=read('homepage/homepage.template.html');
for(const [key,value] of Object.entries(replacements))result=result.replace(`{{${key}}}`,value);
if(/{{[A-Z_]+}}/.test(result))throw Error('Unfilled homepage template');
if(process.argv.includes('--check')){if(read('index.html')!==result)throw Error('Homepage is stale; run node scripts/build-homepage.mjs');}else fs.writeFileSync(path.join(root,'index.html'),result);
console.log('Homepage is current; canonical project, release, purchase and media records resolved.');
