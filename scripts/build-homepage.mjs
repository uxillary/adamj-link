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
function buildingCard(id) {
  const p=get(id),c=p.media.cover,animated=p.media.motion?.enabled,images=p.media.gallery;
  const card=plan.homeCards?.[id]||{};
  const preview=card.preview||images[0],update=plan.updates[id]||p.line;
  const poster=card.cover?`<img src="${esc(card.cover)}" width="300" height="450" loading="lazy" alt=""><span class="cover-fallback" hidden>${esc(p.name)}</span>`:`<img src="${esc(c.src)}" srcset="${c.srcset.map(s=>`${s.src} ${s.width}w`).join(', ')}" sizes="(max-width:600px) 80px, 110px" width="600" height="900" alt="" loading="lazy" decoding="async"><span class="cover-fallback" hidden>${esc(p.name)}</span>`;
  const shots=images.map(m=>({src:m.full.src,alt:m.alt,caption:m.caption}));
  if(card.preview)shots.unshift({src:preview.src,alt:preview.alt,caption:preview.caption});
  return `<article class="project-capsule work-card${animated?' character-capsule':''}" style="--project-accent:${card.accent||p.accent}" data-home-project="${p.id}">
    ${animated?`<button type="button" class="cover" disabled data-character="${p.id}" data-surface="building-${p.id}" aria-label="Select ${esc(p.name)} artwork" aria-pressed="false" aria-describedby="motion-help">${poster}</button>`:
      `<a class="cover" href="${href(p)}" aria-label="Explore ${esc(p.name)}">${poster}</a>`}
    <div class="work-copy">
      <span class="work-state">${esc(p.status)}</span>
      <h3><a href="${href(p)}">${esc(p.name)} <span aria-hidden="true">↗</span></a></h3>
      <p>${esc(update)}</p>
    </div>
    ${preview?`<a class="work-preview" href="${esc(shots[0].src)}" data-shots="${esc(JSON.stringify(shots))}" aria-label="View ${esc(p.name)} screenshots" aria-haspopup="dialog">
      <img src="${esc(preview.srcset?.[0].src||preview.src)}" alt="${esc(preview.alt)}" loading="lazy" decoding="async" width="${preview.width}" height="${preview.height}">
      <span aria-hidden="true"><svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/></svg>${shots.length}</span>
    </a>`:''}
  </article>`;
}
const iconPaths={
  chat:'<path d="M8 18.5 3 21l1.4-5A9 9 0 0 1 3 11.5C3 6.8 7 3 12 3s9 3.8 9 8.5-4 8.5-9 8.5a10 10 0 0 1-4-1.5Z"/><path d="M8.3 11.6h.01m3.69 0h.01m3.69 0h.01" stroke-width="2.3"/>',
  whatsapp:'<path d="M7.4 20.1 2.5 21.5l1.4-4.9A9.4 9.4 0 1 1 7.4 20.1Z"/><path fill="currentColor" stroke="none" d="M8.3 6.7h1c.3 0 .5.2.6.5l1.1 2.6c.2.4-.1.7-.5 1.2l-.6.7c.8 1.5 1.9 2.5 3.5 3.1l1-1.3c.2-.3.5-.3.9-.1l2.4 1.2c.3.2.3.4.2.9-.2 1.4-1.6 2.3-3.1 2-3.4-.6-6.1-3.5-7.4-6-.9-1.9-.7-3.6.9-4.8Z"/>',
  mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6 7.2 5.5a2.2 2.2 0 0 0 2.6 0L20.5 6"/>',
  phone:'<path d="M4.5 3h3a1.5 1.5 0 0 1 1.45 1.1l1 3.5c.16.6 0 1.1-.45 1.5L8 10.5a13 13 0 0 0 5.5 5.5l1.4-1.5c.4-.45.9-.61 1.5-.45l3.5 1A1.5 1.5 0 0 1 21 16.5v3a1.6 1.6 0 0 1-1.8 1.6A18.5 18.5 0 0 1 2.9 4.8 1.6 1.6 0 0 1 4.5 3Z"/>',
  since:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4m8-4v4M3 10h18m-13 5h1m4 0h1"/>',
  branch:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 7v10m12-10c0 6-12 3-12 10"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 15v5h16v-5"/>',
  video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  calendar:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5h1m4 0h1"/>',
  book:'<path d="M12 5v15M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2Z"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/>',
};
const icon=(name,size=20)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
function hero(){return `<section class="hero section hero-library hero-with-mark" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow">Adam Johnston <span aria-hidden="true">/</span> Creative digital developer</p><h1 id="hero-title">Apps, games<br><em>and other projects.</em></h1><p class="hero-intro">I’m Adam, a developer based in Fife, Scotland. I work on apps, websites, games and music.</p><div class="hero-actions"><a class="quiet-action" href="#contact">${icon('chat',16)}Let’s talk</a><a class="quiet-action hero-whatsapp" href="https://wa.me/447396961595" target="_blank" rel="noopener">${icon('whatsapp',17)}WhatsApp</a><a class="quiet-action" href="mailto:mail@adamj.link">${icon('mail',16)}Email</a><a class="quiet-action" href="tel:+447396961595">${icon('phone',16)}Call</a></div><div class="hero-foot"><span><i aria-hidden="true"></i> Open to collaborations</span><span>${icon('since',13)}Creating since 2015</span></div></div>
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
  const p=get(plan.recentlyShipped),walkthrough=p.links.find(l=>l.label==='Watch walkthrough');
  if(!walkthrough)throw Error('Missing walkthrough link');
  const items=[p,...plan.selected.map(get)].map(q=>{
    const links=q===p
      ? `<a href="${esc(release.url)}" target="_blank" rel="noopener" aria-label="Get the ${esc(q.name)} alpha on GitHub">Get alpha ${arrow}</a>
         <a href="${esc(walkthrough.url)}" data-inline-walkthrough aria-haspopup="dialog"><span aria-hidden="true">▶</span> Walkthrough</a>`
      : '';
    return `<article class="release-item">
      <a class="release-link" href="${href(q)}">
        <img src="${esc(q.media.cover.src)}" width="48" height="72" alt="" loading="lazy">
        <strong>${esc(q.name)} <span aria-hidden="true">↗</span></strong>
        <small>${esc(q===p?'Sort CCTV clips locally for review.':q.line)}</small>
      </a>
      <div class="release-meta">${links||esc(q.status)}</div>
    </article>`;
  });
  return `<section class="shipped section" id="shipped" aria-labelledby="shipped-title">
    <span id="now" class="section-anchor" aria-hidden="true"></span><span id="projects" class="section-anchor" aria-hidden="true"></span>
    <h2 id="shipped-title" class="eyebrow">01 / Releases</h2>
    <div class="selected-work" id="selected">${items.join('')}</div>
    <dialog class="walkthrough-dialog" aria-labelledby="walkthrough-title">
      <header><h2 id="walkthrough-title">${esc(p.name)} walkthrough</h2><form method="dialog"><button autofocus>Close ×</button></form></header>
      <div class="walkthrough-frame"></div>
      <footer><a href="${esc(walkthrough.url)}" target="_blank" rel="noopener">Open on YouTube ↗</a></footer>
    </dialog>
  </section>`;
}
function building(){return `<section class="building section" id="building" aria-labelledby="building-title"><div class="section-head"><div><p class="eyebrow">02 / In progress</p><h2 id="building-title">What I’m working on</h2></div><div><a class="text-link" href="/projects">All ${data.length} projects ↗</a></div></div><div class="building-grid">${plan.building.map(buildingCard).join('')}</div></section>`}
function creativeGroup(label, category) {
  const projects=plan.creativeLinks.map(get).filter(p=>p.category===category);
  return `<section class="creative-group">
    <h3 class="eyebrow">${label}</h3>
    <div class="creative-line">${projects.map(p=>{
      const card=plan.homeCards?.[p.id]||{};
      return `<a href="${href(p)}">
        <img src="${esc(card.cover||p.media.cover.src)}" width="70" height="105" loading="lazy" alt="">
        <span>${esc(card.name||p.name)}<small>${esc(card.status||p.status)}</small></span>
      </a>`;
    }).join('')}</div>
  </section>`;
}
function writing() {
  const book=get(plan.book),blog=esc(get('infinite-curios').links[0].url);
  return `<section class="writing section" id="writing" aria-labelledby="writing-title">
    <div class="section-head">
      <div><p class="eyebrow"><b>03</b> / From the studio</p><h2 id="writing-title">Writing, books &amp; audio</h2></div>
      <a class="text-link" href="${blog}">All articles ↗</a>
    </div>
    <div class="writing-grid">
      <div class="writing-posts">
        <div class="writing-actions">
          <h3 class="eyebrow">Latest from 404cache</h3>
          <button id="refreshPosts" type="button" aria-label="Refresh posts" title="Refresh posts">↻</button>
        </div>
        <div id="blogList" class="writing-post-list" aria-live="polite"><p>Loading the latest posts…</p></div>
        <noscript><p><a href="${blog}">Read the latest writing at 404cache ↗</a></p></noscript>
      </div>
      <aside id="get-optimized" class="book-story">
        <a class="book-cover" href="${href(book)}"><img src="${esc(plan.bookImage.src)}" width="${plan.bookImage.width}" height="${plan.bookImage.height}" loading="lazy" alt="${esc(plan.bookImage.alt)}"></a>
        <div>
          <p class="eyebrow">Featured book</p>
          <h3><a href="${href(book)}">${esc(book.name)}</a></h3>
          <p class="book-description">${esc(plan.bookDescription)}</p>
          <div class="book-links">
            <a class="text-link" href="${esc(book.links[0].url)}">Free lessons ↗</a>
            <a class="text-link" href="${esc(book.publication.purchaseUrl)}">Amazon ↗</a>
          </div>
        </div>
      </aside>
    </div>
    <div class="creative-groups">
      ${creativeGroup('Books','Publishing')}
      ${creativeGroup('Audio','AI & audio')}
    </div>
  </section>`;
}
const records=[...new Set(plan.building)].map(get).filter(p=>p.media.motion).map(p=>({id:p.id,name:p.name,motion:p.media.motion}));
const replacements={HERO:hero(),ACTIVITY:activity(),SHIPPED:shipped(),BUILDING:building(),WRITING:writing(),
  CONTACT_MAIL:icon('mail',23),CONTACT_PHONE:icon('phone',17),CONTACT_WHATSAPP:icon('whatsapp',18),
  ARTWORK_DATA:JSON.stringify(records).replace(/</g,'\\u003c')};
let result=read('homepage/homepage.template.html');
for(const [key,value] of Object.entries(replacements))result=result.replace(`{{${key}}}`,value);
if(/{{[A-Z_]+}}/.test(result))throw Error('Unfilled homepage template');
if(process.argv.includes('--check')){if(read('index.html')!==result)throw Error('Homepage is stale; run node scripts/build-homepage.mjs');}else fs.writeFileSync(path.join(root,'index.html'),result);
console.log('Homepage is current; canonical project, release, purchase and media records resolved.');
