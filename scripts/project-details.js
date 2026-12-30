// Render from one authoritative project record. No duplicated project copy.
export const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Home and the library share the same record but can use different summaries.
export const libraryProject = p => ({...p,description:p.featured?.summary||p.summary||p.description,details:p.featured?.details||p.details,links:p.featured?.links||p.links});
export const projectHref = project => `#project/${project.id}`;
const action = (l,i)=>`<a class="${i?'text-link':'primary-link'}" href="${escape(l.url)}" target="_blank" rel="noopener noreferrer">${escape(l.label)} ↗</a>`;
export const actions = p => p.links.map(action).join('');
export const tech = (p,compact=false) => p.technologies.length ? `<div class="tech-list" role="list" aria-label="${compact?'Key technologies':'Technologies'}">${(compact?p.technologies.slice(0,4):p.technologies).map(t=>`<span role="listitem">${escape(t)}</span>`).join('')}</div>` : '';
const facts = (p,cls) => p.details.capabilities.length ? `<ul class="${cls}">${p.details.capabilities.map(s=>`<li>${escape(s)}</li>`).join('')}</ul>` : '';
export function renderFeaturedProject(p,{galleryMarkup=''}={}) {
  return `<div class="feature-frame">
    <div class="feature-copy">
      <div class="feature-heading">
        <div class="feature-poster"><img src="${escape(p.media.cover.srcset.at(-1).src)}" width="600" height="900" alt="${escape(p.media.cover.alt)}" decoding="async"></div>
        <p class="eyebrow">${escape(p.category)} / ${escape(p.featured.platform)}</p>
        <h3 id="feature-title">${escape(p.name)}</h3>
        <p class="feature-status">${escape(p.status)}</p>
      </div>
      <p class="description">${escape(p.description)}</p>
      ${facts(p,'feature-facts')}
      ${tech(p,true)}
      <div class="detail-actions">
        ${p.links.length ? action(p.links[0],0) : ''}
        <a class="detail-more" href="${projectHref(p)}">Project details →</a>
        ${p.links.slice(1).map(l=>action(l,1)).join('')}
      </div>
      <p class="feature-note">${escape(p.details.note)}</p>
    </div>
    <div class="feature-media"><div class="featured-gallery media-gallery is-feature">${galleryMarkup}</div></div>
  </div>`;
}
export function renderProjectShowcase(p) {
  return `<a class="back-library" href="#library">← Back to the collection</a>
    <div class="project-full">
      <img src="${escape(p.media.cover.srcset.at(-1).src)}" width="600" height="900" alt="${escape(p.media.cover.alt)}">
      <div class="project-full-copy">
        <p class="eyebrow">${escape(p.category)} / ${escape(p.status)}</p>
        <div class="project-title">${p.media.brand?`<img src="${escape(p.media.brand.src)}" width="48" height="48" alt="">`:''}<h1>${escape(p.name)}</h1></div>
        <p class="description">${escape(p.description)}</p>
        ${facts(p,'project-capabilities')}
        ${p.links.length?`<div class="detail-actions">${actions(p)}</div>`:''}
        ${p.details.note?`<p class="project-note">${escape(p.details.note)}</p>`:''}
        ${p.technologies.length?`<details class="project-technology"><summary>Built with <span aria-hidden="true">＋</span></summary>${tech(p)}</details>`:''}
      </div>
    </div>${p.media.gallery?.length?'<div class="project-gallery"></div>':''}`;
}
