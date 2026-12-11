// Run with Node: node scripts/build-project-library.mjs [--check]
// No package manager/build dependency is needed to serve the generated site.
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => readFileSync(path.join(root, name), 'utf8').replace(/\r\n/g, '\n');
const catalogue = JSON.parse(read('data/projects.json'));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const projects = catalogue.projects;
// Existing homepage markup is the shell authority until a separately approved
// site-wide template pass. Reuse it at generation time; no runtime HTML fetches.
const homepage = read('index.html');
const extract = pattern => {
  const match = homepage.match(pattern);
  if (!match) throw Error('The shared homepage shell changed; review the library shell extraction');
  return match[0];
};
const siteHeader = extract(/<header class="relative sticky[\s\S]*?<\/header>/)
  .replace('href="#writing"', 'href="/#writing"')
  .replace('href="/projects"', 'href="/projects" aria-current="page"')
  .replace('src="/public/AJ-inverted.png"', 'src="/public/brand/adamj-mark-64.webp" srcset="/public/brand/adamj-mark-64.webp 64w, /public/brand/adamj-mark-128.webp 128w" sizes="32px" width="32" height="32"')
  .replace('h-px w-0 bg-brand', 'h-px w-full bg-brand');
const siteFooter = extract(/<footer class="site-footer">[\s\S]*?<\/footer>/) + '\n' +
  extract(/<div class="utility-controls[\s\S]*?<\/div>/).replace('role="group"', 'role="region"');
if (catalogue.schemaVersion !== 1 || projects.length !== 20 || new Set(projects.map(p => p.id)).size !== 20) throw Error('Expected the approved twenty unique projects');
if (JSON.stringify([1,2,3].map(t => projects.filter(p => p.tier === t).length)) !== '[6,8,6]') throw Error('Expected 6/8/6 tiers');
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
    if (media.type !== 'image' || !media.alt || !media.caption || !media.title || media.width < 1 || media.height < 1 || !media.srcset?.some(asset=>asset.src===media.src) || !['published-first-party','public-site-capture'].includes(media.provenance?.clearance) || new URL(media.provenance.sourceUrl).protocol !== 'https:') throw Error(`Unreviewed gallery media: ${p.id}`);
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
  // B uses side captions above 1250px, then full-width covers in 3/4/6-column shelves.
  const sizes = p.tier === 1 ? '(max-width:600px) calc((100vw - 54px)/2), (max-width:1250px) 220px, 200px'
    : p.tier === 2 ? '(max-width:600px) calc((100vw - 54px)/2), (max-width:1100px) 22vw, 260px'
    : '(max-width:600px) calc((100vw - 54px)/2), (max-width:1100px) 28vw, 195px';
  return `<img src="${esc(c.src)}" srcset="${esc(c.srcset.map(v => `${v.src} ${v.width}w`).join(', '))}" sizes="${sizes}" width="${c.width}" height="${c.height}" alt="${esc(c.alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const capsule = p => `<a class="project-capsule" href="#project/${p.id}" data-project="${p.id}" style="--project-accent:${p.accent}" data-motion="${p.media.motion && p.media.motion.enabled !== false ? 'available' : 'static'}"${p.media.character ? ` data-character="${p.media.character.id}"` : ''} aria-label="Explore ${esc(p.name)}">
  <span class="cover">${image(p, p === projects[0])}<span class="cover-fallback" hidden>${esc(p.name)}</span><span class="selection-mark" aria-hidden="true">↗</span></span>
  <span class="card-label">${p.tier === 1 ? `<span class="card-category">${esc(p.category)}</span>` : ''}<strong>${esc(p.name)}</strong>${p.tier === 1 ? `<span class="card-note">${esc(p.line)}</span>` : ''}<span>${esc(p.status)}</span>${p.tier === 1 ? '<span class="card-open" aria-hidden="true">Explore project <b>↗</b></span>' : ''}</span>
</a>`;
const groups = [
  ['featured','featured','01 / Selected work','Independent by design.','Six projects with a world of their own.'],
  ['collection','collection','02 / The collection','More to discover.','Useful tools, curious ideas and creative work.'],
  ['workshop','workshop','03 / In the workshop','Still taking shape.','A look at what’s being explored and built.']
];
const sections = groups.map(([id,cls,kicker,title,description], i) => {
  const items = projects.filter(p => p.tier === i+1);
  return `<section class="project-section ${cls}" id="${id}" aria-labelledby="heading-${i+1}">
<div class="section-heading"><div><p class="eyebrow">${kicker}</p><h2 id="heading-${i+1}">${title}</h2><p>${description}</p></div><span class="section-count">${String(items.length).padStart(2,'0')} projects</span></div>
<div class="capsule-grid grid-${i+1}">${items.map(capsule).join('\n')}</div></section>`;
}).join('\n') + '\n<p id="selection-announcement" class="sr-only" role="status" aria-live="polite"></p><section id="selection" class="project-detail detail-panel" aria-labelledby="selection-title" tabindex="-1" hidden></section>';
const details = `<section class="static-details" id="project-summaries" aria-labelledby="summaries-title"><h2 id="summaries-title">Explore the projects</h2>${projects.map(p => `<article id="project/${p.id}"><span id="project-${p.id}"></span><h3>${esc(p.name)}</h3><p>${esc(p.status)} · ${esc(p.category)}</p><p>${esc(p.description)}</p><ul>${p.details.capabilities.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>${p.details.note?`<p>${esc(p.details.note)}</p>`:''}${p.technologies.length ? `<p>${p.technologies.map(esc).join(' · ')}</p>` : ''}${p.links.length ? p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('') : '<p>A public website, source or download is not yet available.</p>'}${p.media.gallery?.length?`<details><summary>Project screenshots</summary><ul>${p.media.gallery.map(m=>`<li><a href="${esc(m.full.src)}">${esc(m.title)} — view image</a><p>${esc(m.caption)}</p></li>`).join('')}</ul></details>`:''}<a href="#${groups[p.tier-1][0]}">Back to the collection ↑</a></article>`).join('\n')}</section>`;
const output = '<!-- Generated by scripts/build-project-library.mjs from data/projects.json and projects/library.template.html. -->\n' + read('projects/library.template.html')
  .replace('{{PROJECT_SECTIONS}}', sections)
  .replace('{{STATIC_DETAILS}}', details)
  .replace('{{SITE_HEADER}}', siteHeader)
  .replace('{{SITE_FOOTER}}', siteFooter)
  .replace('{{PROJECT_DATA}}', JSON.stringify(catalogue).replace(/</g, '\\u003c'));
if (process.argv.includes('--check')) {
  if (read('projects/index.html') !== output) throw Error('Project page is stale. Run node scripts/build-project-library.mjs');
  console.log('Project catalogue, media paths and generated page are current (20 projects; 6/8/6).');
} else {
  writeFileSync(path.join(root, 'projects/index.html'), output);
  console.log('Generated projects/index.html from the shared catalogue.');
}
