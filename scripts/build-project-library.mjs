// Run with Node: node scripts/build-project-library.mjs [--check]
// No package manager/build dependency is needed to serve the generated site.
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {renderFeaturedProject,libraryProject} from './project-details.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => readFileSync(path.join(root, name), 'utf8').replace(/\r\n/g, '\n');
const catalogue = JSON.parse(read('data/projects.json'));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const projects = catalogue.projects.map(libraryProject);
// The generated homepage is the shared shell authority. H02 carries the
// accepted B header/footer through this existing compile-time path.
const homepage = read('index.html');
const extract = pattern => {
  const match = homepage.match(pattern);
  if (!match) throw Error('The shared homepage shell changed; review the library shell extraction');
  return match[0];
};
const siteHeader = extract(/<header class="site-header"[\s\S]*?<\/header>/)
  .replace('href="/projects"', 'href="/projects" aria-current="page"');
const siteFooter = extract(/<footer class="site-footer">[\s\S]*?<\/footer>/) + '\n' +
  extract(/<div class="utility-controls site-utilities"[\s\S]*?<\/div>/);
if (catalogue.schemaVersion !== 1 || !projects.length || new Set(projects.map(p => p.id)).size !== projects.length) throw Error('Expected unique project records');
if (projects.filter(p=>p.tier===1).length!==6 || projects.some(p=>![1,2,3].includes(p.tier))) throw Error('Preserve the six flagships and supported collection tiers');
for (const p of projects) {
  if (!/^[a-z0-9-]+$/.test(p.id) || !/^#[0-9a-f]{6}$/i.test(p.accent)) throw Error(`Invalid project identity: ${p.id}`);
  for (const link of p.links) if (new URL(link.url).protocol !== 'https:') throw Error(`Invalid destination: ${p.id}`);
  const motion = p.media.motion;
  if (motion && (motion.version !== 1 || motion.approval !== 'owner-accepted')) throw Error(`Unaccepted motion configuration: ${p.id}`);
  if (motion && (typeof motion.enabled !== 'boolean' || !motion.treatments[motion.defaultTreatment] || !motion.clips[motion.defaultClip])) throw Error(`Invalid motion defaults or enable switch: ${p.id}`);
  const motionAssets = motion ? [...motion.layers.filter(layer => layer.kind !== 'sprite'), ...Object.values(motion.clips)] : [];
  const gallery = p.media.gallery || [];
  if (!Array.isArray(p.details?.capabilities) || p.details.capabilities.length > 3 || !Array.isArray(p.aliases) || !Array.isArray(p.discovery) || p.discovery.some(value=>!['released','web','developer','creative','workshop'].includes(value))) throw Error(`Invalid details/discovery: ${p.id}`);
  if (new Set(gallery.map(m=>m.id)).size !== gallery.length) throw Error(`Duplicate gallery media: ${p.id}`);
  for (const media of gallery) {
    const provenance = media.provenance;
    const publicationReviewed = provenance?.publication === 'hold' || (provenance?.publication === 'owner-approved' && /^\d{4}-\d{2}-\d{2}$/.test(provenance.publicationApprovedAt || ''));
    const local = provenance?.clearance === 'owner-accepted-local-integration' && publicationReviewed && provenance.captureDate && provenance.captureMode;
    // Unpublished projects have no public source URL. Keep their previews on
    // the release builder's publication hold until explicitly reviewed.
    const preview = provenance?.clearance === 'local-preview' && publicationReviewed
      && provenance.sourceProject && provenance.captureDate && provenance.captureMode;
    const sourced = (local || ['published-first-party','public-site-capture'].includes(provenance?.clearance))
      && new URL(provenance.sourceUrl).protocol === 'https:';
    if (media.type !== 'image' || !media.alt || !media.caption || !media.title || media.width < 1 || media.height < 1 || !media.srcset?.some(asset=>asset.src===media.src) || !(preview || sourced)) throw Error(`Unreviewed gallery media: ${p.id}`);
  }
  const galleryAssets = gallery.flatMap(media=>[...media.srcset, media.thumbnail, media.full]);
  if (galleryAssets.some(asset=>asset.width < 1 || asset.height < 1 || !asset.bytes || !/^[a-f0-9]{64}$/.test(asset.sha256))) throw Error(`Incomplete gallery derivative: ${p.id}`);
  for (const asset of [p.media.cover, ...p.media.cover.srcset, p.media.brand, ...motionAssets, ...galleryAssets].filter(Boolean)) {
    if (!asset.src.startsWith('/public/project-library/') || asset.src.includes('..')) throw Error(`Invalid media path: ${p.id}`);
    const bytes = readFileSync(path.join(root, asset.src));
    if (asset.bytes && bytes.length !== asset.bytes) throw Error(`Media size mismatch: ${asset.src}`);
    if (asset.sha256 && createHash('sha256').update(bytes).digest('hex') !== asset.sha256) throw Error(`Media hash mismatch: ${asset.src}`);
  }
}
const image = (p, first) => {
  const c = p.media.cover;
  const sizes = p.tier === 1 ? '(max-width:600px) 54px, (max-width:1180px) 28vw, 160px'
    : p.tier === 2 ? '(max-width:600px) calc((100vw - 54px)/2), (max-width:1100px) 22vw, 260px'
    : '(max-width:600px) 82px, (max-width:1180px) 98px, 108px';
  return `<img src="${esc(c.src)}" srcset="${esc(c.srcset.map(v => `${v.src} ${v.width}w`).join(', '))}" sizes="${sizes}" width="${c.width}" height="${c.height}" alt="${esc(c.alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const capsule = p => `<a class="project-capsule" href="#project/${p.id}" data-project="${p.id}" style="--project-accent:${p.accent}" data-motion="${p.media.motion && p.media.motion.enabled !== false ? 'available' : 'static'}"${p.media.character ? ` data-character="${p.media.character.id}"` : ''} aria-label="Explore ${esc(p.name)}">
  <span class="cover">${image(p, p === projects[0])}<span class="cover-fallback" hidden>${esc(p.name)}</span><span class="selection-mark" aria-hidden="true"><svg class="selection-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg><svg class="selection-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg></span></span>
  <span class="card-label"><strong>${esc(p.name)}</strong>${p.tier === 2 ? `<span class="card-note">${esc(p.line)}</span>` : ''}<span class="card-status">${esc(p.status)}${p.tier === 2 && p.media.gallery.length ? `<span class="card-media" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="2"/><circle cx="7" cy="8" r="1"/><path d="m3 15 4-4 3 3 4-5 4 5"/></svg>${p.media.gallery.length}</span>` : ''}</span></span>
</a>`;
const first=projects[0],firstMedia=first.media.gallery[0];
// Ship the initial showcase as HTML too: no blank hero or shelf jump while
// enhancement loads. Without JS these links open genuine full-size images.
const initialGallery=`<div class="gallery-heading"><span class="gallery-title">${esc(firstMedia.title)}</span><a class="gallery-enlarge" href="${esc(firstMedia.full.src)}">Full screen ↗</a></div><figure><a class="gallery-stage" href="${esc(firstMedia.full.src)}"><img src="${esc(firstMedia.src)}" srcset="${esc([...firstMedia.srcset,firstMedia.full].map(v=>`${v.src} ${v.width}w`).join(', '))}" sizes="(max-width:600px) calc(100vw - 72px), (max-width:780px) 85vw, (max-width:1180px) 45vw, 660px" width="${firstMedia.width}" height="${firstMedia.height}" alt="${esc(firstMedia.alt)}" decoding="async" fetchpriority="high"></a><figcaption>${first.media.gallery.map((m,i)=>`<span class="gallery-caption-item${i===0?' is-current':''}"${i?' aria-hidden="true"':''}>${esc(m.caption)}</span>`).join('')}</figcaption></figure><div class="gallery-thumbs" style="--gallery-columns:3">${first.media.gallery.map(m=>`<a class="static-thumb" href="${esc(m.full.src)}"><img src="${esc(m.thumbnail.src)}" width="${m.thumbnail.width}" height="${m.thumbnail.height}" alt="" loading="lazy"><span>${esc(m.title)}</span></a>`).join('')}</div>`;
const groups = [
  ['featured','Featured projects'],
  ['collection','More projects'],
  ['workshop','From the workshop']
];
const sections = groups.map(([id,title], i) => {
  const items = projects.filter(p => p.tier === i+1);
  return `<section class="project-section ${id}" id="${id}" aria-labelledby="heading-${i+1}">
<div class="section-heading"><h2 id="heading-${i+1}">${title}</h2><span class="section-count">${String(items.length).padStart(2,'0')} projects</span></div>
${i===0?`<div id="feature-stage" class="project-detail feature-stage" style="--project-accent:${first.accent}" role="region" aria-labelledby="feature-title" tabindex="-1">${renderFeaturedProject(first,{galleryMarkup:initialGallery})}</div><div class="feature-navigation" hidden><span id="feature-count" class="mono"></span><div><button type="button" id="feature-prev" aria-label="Previous featured project">←</button><button type="button" id="feature-next" aria-label="Next featured project">→</button></div></div>`:''}<div class="capsule-grid grid-${i+1}"${i===2?` style="--workshop-count:${items.length}"`:''}>${items.map(capsule).join('\n')}</div></section>`;
}).join('\n') + '\n<p id="selection-announcement" class="sr-only" role="status" aria-live="polite"></p><section id="selection" class="project-detail detail-panel" aria-labelledby="selection-title" tabindex="-1" hidden></section>';
const details = `<section class="static-details" id="project-summaries" aria-labelledby="summaries-title"><h2 id="summaries-title">Explore the projects</h2>${projects.map(p => `<article id="project/${p.id}"><span id="project-${p.id}"></span><h3>${esc(p.name)}</h3><p>${esc(p.status)} · ${esc(p.category)}</p><p>${esc(p.description)}</p>${p.details.capabilities.length?`<ul>${p.details.capabilities.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`: ''}${p.details.note?`<p>${esc(p.details.note)}</p>`:''}${p.technologies.length ? `<p>${p.technologies.map(esc).join(' · ')}</p>` : ''}${p.links.length ? p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('') : ''}${p.media.gallery?.length?`<details><summary>Project screenshots</summary><ul>${p.media.gallery.map(m=>`<li><a href="${esc(m.full.src)}">${esc(m.title)} — view image</a><p>${esc(m.caption)}</p></li>`).join('')}</ul></details>`:''}<a href="#${groups[p.tier-1][0]}">Back to the collection ↑</a></article>`).join('\n')}</section>`;
const output = '<!-- Generated by scripts/build-project-library.mjs from data/projects.json and projects/library.template.html. -->\n' + read('projects/library.template.html')
  .replace('{{PROJECT_SECTIONS}}', sections)
  .replace('{{STATIC_DETAILS}}', details)
  .replace('{{SITE_HEADER}}', siteHeader)
  .replace('{{SITE_FOOTER}}', siteFooter)
  .replaceAll('{{PROJECT_COUNT}}', String(projects.length))
  .replace('{{PROJECT_DATA}}', JSON.stringify(catalogue).replace(/</g, '\\u003c'));
if (process.argv.includes('--check')) {
  if (read('projects/index.html') !== output) throw Error('Project page is stale. Run node scripts/build-project-library.mjs');
  console.log(`Project catalogue, media paths and generated page are current (${projects.length} projects; ${[1,2,3].map(t=>projects.filter(p=>p.tier===t).length).join('/')}).`);
} else {
  writeFileSync(path.join(root, 'projects/index.html'), output);
  console.log('Generated projects/index.html from the shared catalogue.');
}
