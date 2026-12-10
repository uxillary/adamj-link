import {createProjectArtwork} from './project-artwork.js';

(() => {
 const projects=JSON.parse(document.querySelector('#project-data').textContent).projects, byId=new Map(projects.map(p=>[p.id,p]));
 const cards=[...document.querySelectorAll('[data-project]')], panel=document.querySelector('#selection');
 const library=document.querySelector('#library'), view=document.querySelector('#project-view');
 const artwork=createProjectArtwork({projects,cards,panel,view});
 let selected=null,filter='All',lastCard=null;
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function actions(p){return p.links.map((l,i)=>`<a class="${i?'text-link':'primary-link'}" href="${escape(l.url)}" target="_blank" rel="noopener noreferrer">${escape(l.label)} ↗</a>`).join('')}
 function tech(p,compact=false){return `<div class="tech-list" aria-label="${compact?'Key technologies':'Technologies'}">${(compact?p.technologies.slice(0,4):p.technologies).map(t=>`<span>${escape(t)}</span>`).join('')}</div>`}
 function close(restore=false,keepArtwork=false){panel.hidden=true;cards.forEach(c=>c.setAttribute('aria-expanded','false'));selected=null;if(!keepArtwork)artwork.closeSelection();if(restore&&lastCard)lastCard.focus({preventScroll:true})}
 function select(id,keyboard=false,refresh=false){
  const p=byId.get(id),card=cards.find(c=>c.dataset.project===id);if(!p||!card)return;
  if(selected===id&&!refresh){close(true);return}
  const anchorTop=card.getBoundingClientRect().top;
  close(false,refresh);lastCard=card;selected=id;
  // Insert after the selected visual row, in natural keyboard/reading order.
  const grid=card.parentElement, siblings=[...grid.querySelectorAll(':scope > .project-capsule')].filter(c=>!c.hidden),top=card.getBoundingClientRect().top;
  const row=siblings.filter(c=>Math.abs(c.getBoundingClientRect().top-top)<6);row.at(-1).after(panel);
  panel.style.setProperty('--project-accent',p.accent);panel.classList.toggle('has-visual',!!p.media.brand?.src);
  panel.innerHTML=`<button type="button" class="close-detail" aria-label="Close project details">×</button>${p.media.brand?.src?`<div class="panel-identity"><img src="${escape(p.media.brand?.src)}" width="78" height="78" alt="${escape(p.name)} brand symbol"></div>`:''}<div class="panel-copy"><p class="eyebrow">${escape(p.category)} / In focus</p><h3 id="selection-title">${escape(p.name)}</h3><p class="description">${escape(p.description)}</p></div><div class="detail-meta"><p class="state">${escape(p.status)}</p>${tech(p,true)}</div><div class="detail-actions">${actions(p)}<a class="detail-more" href="#project/${p.id}">More about this project →</a></div>`;
  panel.hidden=false;card.setAttribute('aria-expanded','true');panel.querySelector('.close-detail').addEventListener('click',()=>close(true));
  // Keep the invoking cover anchored when the previous panel was above it.
  const delta=card.getBoundingClientRect().top-anchorTop;if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
  document.querySelector('#selection-announcement').textContent=`${p.name} details opened after this row.`;
  artwork.select(id);
  if(keyboard){panel.focus({preventScroll:true});const box=panel.getBoundingClientRect();if(box.top<80||box.bottom>innerHeight)panel.scrollIntoView({block:'nearest',behavior:'instant'})}
 }
 cards.forEach(c=>{
  c.setAttribute('role','button');c.setAttribute('aria-expanded','false');c.setAttribute('aria-controls','selection');
  c.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();select(c.dataset.project,e.detail===0)});
  c.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();select(c.dataset.project,true)}});
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&!library.hidden){e.preventDefault();close(true)}});
 function apply(){
  close();const query=document.querySelector('#search').value.trim().toLowerCase();let count=0;
  cards.forEach(c=>{const p=byId.get(c.dataset.project),match=(filter==='All'||p.category===filter)&&(`${p.name} ${p.description} ${p.category} ${p.technologies.join(' ')}`).toLowerCase().includes(query);c.hidden=!match;if(match)count++});
  document.querySelectorAll('.project-section').forEach(s=>{const n=s.querySelectorAll('.project-capsule:not([hidden])').length;s.hidden=!n;s.querySelector('.section-count').textContent=`${String(n).padStart(2,'0')} project${n===1?'':'s'}`});
  library.classList.toggle('filtered',filter!=='All'||!!query);document.querySelector('.empty').hidden=!!count;document.querySelector('#results').textContent=`${count} project${count===1?'':'s'} shown`;
 }
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply()}));
 document.querySelector('#search').addEventListener('input',apply);
 document.querySelector('#reset').addEventListener('click',()=>{document.querySelector('#search').value='';document.querySelector('[data-filter="All"]').click();document.querySelector('#search').focus()});
 // An image can fail before this deferred enhancement runs.
 function imageFallback(im){im.hidden=true;const fallback=im.nextElementSibling;if(fallback)fallback.hidden=false}
 document.querySelectorAll('.cover img').forEach(im=>{im.addEventListener('error',()=>imageFallback(im));if(im.complete&&!im.naturalWidth)imageFallback(im)});
 function route(){
  const id=location.hash.startsWith('#project/')?location.hash.slice(9):null,p=byId.get(id);
  library.hidden=!!p;view.hidden=!p;
  if(p){view.classList.add('project-detail');view.style.setProperty('--project-accent',p.accent);view.innerHTML=`<a class="back-library" href="#library">← Back to the collection</a><div class="project-full"><img src="${escape(p.media.cover.srcset.at(-1).src)}" width="600" height="900" alt="${escape(p.name)} project cover"><div><p class="eyebrow">${escape(p.category)} / ${p.tier===3?'In the Workshop':'The project library'}</p><h1>${escape(p.name)}</h1><p class="lead">${escape(p.line)}</p><p class="description">${escape(p.description)}</p><p class="state">${escape(p.status)}</p>${tech(p)}<div class="detail-actions">${actions(p)}</div><p class="project-note">${p.links.length?'Explore the documented project destinations above for more about the work.':'This project is still taking shape. A public website, source or download is not yet available.'}</p></div></div>`;document.title=`${p.name} — Adam J | adamj.link`;view.focus({preventScroll:true});window.scrollTo(0,0)}
  else{document.title='Projects — Adam J | adamj.link';if(location.hash==='#library'&&lastCard){lastCard.scrollIntoView({block:'center'});lastCard.focus({preventScroll:true})}}
  artwork.showView(p||null);
 }
 let layoutWidth=innerWidth;window.addEventListener('hashchange',route);window.addEventListener('resize',()=>{if(innerWidth===layoutWidth)return;layoutWidth=innerWidth;if(selected){const hadFocus=panel.contains(document.activeElement);select(selected,false,true);if(hadFocus)panel.focus({preventScroll:true})}});route();
 document.querySelector('.static-details').hidden=true;
 document.querySelector('.browse-bar').hidden=false;
 if(location.hash.startsWith('#project-')&&byId.has(location.hash.slice(9)))select(location.hash.slice(9),false);
 else if(!location.hash)select('font-size-tweak-pro',false);
})();
