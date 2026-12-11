import {createProjectArtwork} from './project-artwork.js';
import {mountMediaGallery} from './media-gallery.js';
import {escape,actions,tech,projectHref,renderProjectShowcase} from './project-details.js';

(() => {
 const projects=JSON.parse(document.querySelector('#project-data').textContent).projects, byId=new Map(projects.map(p=>[p.id,p]));
 const cards=[...document.querySelectorAll('[data-project]')], panel=document.querySelector('#selection');
 const library=document.querySelector('#library'), view=document.querySelector('#project-view');
 const artwork=createProjectArtwork({projects,cards,panel,view});
 // Keep compact keyboard targets clear of the fixed utility stack at high
 // browser zoom. Large cover surfaces retain their normal scroll behaviour.
 document.addEventListener('focusin',event=>{
  const target=event.target;
  if(!target.closest('.project-library'))return;
  requestAnimationFrame(()=>{
   if(document.activeElement!==target||document.querySelector('dialog[open]'))return;
   const box=target.getBoundingClientRect(),utility=document.querySelector('.utility-controls').getBoundingClientRect();
   const header=document.querySelector('body>header').getBoundingClientRect();
   if(box.height>innerHeight-header.bottom-16)return;
   if(box.right>utility.left&&box.left<utility.right&&box.bottom>utility.top&&box.top<utility.bottom){window.scrollBy({top:box.bottom-utility.top+8,behavior:'instant'})}
  });
 });
 let selected=null,filter='All',lastCard=null,gallery=null,showingDetail=false,detailId=null,returnScroll=0,returnViaHistory=false;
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
  panel.innerHTML=`<button type="button" class="close-detail" aria-label="Close project details">×</button>${p.media.brand?.src?`<div class="panel-identity"><img src="${escape(p.media.brand?.src)}" width="78" height="78" alt="${escape(p.name)} brand symbol"></div>`:''}<div class="panel-copy"><p class="eyebrow">${escape(p.category)} / In focus</p><h3 id="selection-title">${escape(p.name)}</h3><p class="description">${escape(p.description)}</p></div><div class="detail-meta"><p class="state">${escape(p.status)}</p>${tech(p,true)}</div><div class="detail-actions">${actions(p)}<a class="detail-more" href="${projectHref(p)}">Details${p.media.gallery?.length?' & media':''} →</a></div>`;
  panel.querySelector('.detail-more').addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){returnScroll=scrollY;returnViaHistory=true;}});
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
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented&&!document.querySelector('dialog[open]')&&!panel.hidden&&!library.hidden){e.preventDefault();close(true)}});
 function apply(){
  close();const query=document.querySelector('#search').value.trim().toLowerCase(),collection=document.querySelector('#discovery-collection').value;let count=0;
  cards.forEach(c=>{const p=byId.get(c.dataset.project),text=`${p.name} ${p.description} ${p.category} ${p.technologies.join(' ')} ${p.status} ${(p.aliases||[]).join(' ')} ${(p.details?.capabilities||[]).join(' ')}`.toLowerCase(),match=(filter==='All'||p.category===filter)&&(!collection||p.discovery.includes(collection))&&query.split(/\s+/).every(word=>text.includes(word));c.hidden=!match;if(match)count++});
  document.querySelectorAll('.project-section').forEach(s=>{const n=s.querySelectorAll('.project-capsule:not([hidden])').length;s.hidden=!n;s.querySelector('.section-count').textContent=`${String(n).padStart(2,'0')} project${n===1?'':'s'}`});
  library.classList.toggle('filtered',filter!=='All'||!!query||!!collection);document.querySelector('.empty').hidden=!!count;document.querySelector('#results').textContent=`${count} project${count===1?'':'s'} shown`;
 }
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply()}));
 document.querySelector('#search').addEventListener('input',apply);
 document.querySelector('#discovery-collection').addEventListener('change',apply);
 document.querySelector('#reset').addEventListener('click',()=>{document.querySelector('#search').value='';document.querySelector('#discovery-collection').value='';document.querySelector('[data-filter="All"]').click();document.querySelector('#search').focus()});
 // An image can fail before this deferred enhancement runs.
 function imageFallback(im){im.hidden=true;const fallback=im.nextElementSibling;if(fallback)fallback.hidden=false}
 document.querySelectorAll('.cover img').forEach(im=>{im.addEventListener('error',()=>imageFallback(im));if(im.complete&&!im.naturalWidth)imageFallback(im)});
 function route(){
  const id=location.hash.startsWith('#project/')?location.hash.slice(9):null,p=byId.get(id);
  gallery?.destroy();gallery=null;
  const returning=showingDetail&&!p;
  const fromCollection=!showingDetail&&returnViaHistory;
  library.hidden=!!p;view.hidden=!p;
  if(p){returnViaHistory=fromCollection||history.state?.projectLibraryReturn===p.id;
   if(fromCollection)history.replaceState({...history.state,projectLibraryReturn:p.id},'');
   view.classList.add('project-detail');view.style.setProperty('--project-accent',p.accent);view.innerHTML=renderProjectShowcase(p);document.title=`${p.name} — Adam J | adamj.link`;view.focus({preventScroll:true});window.scrollTo(0,0);
   view.querySelector('.back-library').addEventListener('click',e=>{if(returnViaHistory&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();history.back();}});
  }
  else{document.title='Projects — Adam J | adamj.link';if(returning&&lastCard&&!lastCard.hidden){window.scrollTo({top:returnScroll,behavior:'instant'});lastCard.focus({preventScroll:true});}else if(returning){const card=cards.find(c=>c.dataset.project===detailId);card?.scrollIntoView({block:'center',behavior:'instant'});card?.focus({preventScroll:true});}returnViaHistory=false;}
  showingDetail=!!p;
  detailId=p?.id||null;
  artwork.showView(p||null);
  if(returning&&selected)artwork.select(selected);
  if(p){const cover=view.querySelector('.project-full img');cover.addEventListener('error',()=>{cover.hidden=true;const fallback=document.createElement('p');fallback.className='detail-cover-fallback';fallback.textContent=`${p.name} — cover unavailable`;cover.after(fallback);});
   if(p.media.gallery?.length)gallery=mountMediaGallery(view.querySelector('.project-gallery'),{items:p.media.gallery,name:p.name,onOpen:artwork.suspend,onClose:artwork.resume});
  }
  const legacy=location.hash.startsWith('#project-')?location.hash.slice(9):null;
  if(!p&&byId.has(legacy)&&selected!==legacy)select(legacy,false);
 }
 let layoutWidth=innerWidth;window.addEventListener('hashchange',route);window.addEventListener('resize',()=>{if(innerWidth===layoutWidth)return;layoutWidth=innerWidth;if(selected){const hadFocus=panel.contains(document.activeElement);select(selected,false,true);if(hadFocus)panel.focus({preventScroll:true})}});
 document.querySelector('.static-details').hidden=true;
 document.querySelector('.browse-bar').hidden=false;
 route();
 if(!location.hash)select('font-size-tweak-pro',false);
})();
