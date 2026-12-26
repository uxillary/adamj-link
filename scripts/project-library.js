import {createProjectArtwork} from './project-artwork.js?v=autoplay1';
import {mountMediaGallery} from './media-gallery.js?v=d1';
import {escape,actions,tech,projectHref,renderProjectShowcase,renderFeaturedProject,libraryProject} from './project-details.js?v=shelves2';

(() => {
 const projects=JSON.parse(document.querySelector('#project-data').textContent).projects.map(libraryProject), byId=new Map(projects.map(p=>[p.id,p]));
 const cards=[...document.querySelectorAll('[data-project]')], panel=document.querySelector('#selection');
 const library=document.querySelector('#library'), view=document.querySelector('#project-view');
 const feature=document.querySelector('#feature-stage'),featureNavigation=document.querySelector('.feature-navigation');
 const artwork=createProjectArtwork({projects,cards,panel,view,feature});
 let selected=null,filter='All',lastCard=null,gallery=null,showingDetail=false,detailId=null,returnScroll=0,returnViaHistory=false;
 let featured=null,featuredGallery=null,panelGallery=null,returnTarget=null;const imageSelections=new Map();
 const flagships=()=>cards.filter(c=>byId.get(c.dataset.project).tier===1&&!c.hidden);
 function rememberReturn(e){if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){returnScroll=scrollY;returnViaHistory=true;returnTarget=feature.contains(e.currentTarget)?e.currentTarget:null;}}
 function selectFeature(id,keyboard=false){
  const p=byId.get(id);if(!p||p.tier!==1)return;
  if(featured&&featuredGallery)imageSelections.set(featured,featuredGallery.getIndex());
  featuredGallery?.destroy();featuredGallery=null;artwork.showFeature(null);
  featured=id;feature.style.setProperty('--project-accent',p.accent);feature.innerHTML=renderFeaturedProject(p);feature.hidden=false;featureNavigation.hidden=false;
  cards.filter(c=>byId.get(c.dataset.project).tier===1).forEach(c=>c.setAttribute('aria-expanded',String(c.dataset.project===id)));
  const visible=flagships(),i=visible.findIndex(c=>c.dataset.project===id);
  document.querySelector('#feature-count').textContent=`${String(i+1).padStart(2,'0')} / ${String(visible.length).padStart(2,'0')} · SELECT A PROJECT`;
  for(const name of ['feature-prev','feature-next'])document.querySelector('#'+name).disabled=visible.length<2;
  feature.querySelector('.detail-more').addEventListener('click',rememberReturn);
  feature.querySelector('.feature-poster img').addEventListener('error',e=>{e.target.hidden=true;const fallback=document.createElement('p');fallback.textContent=p.name+' — cover unavailable';e.target.after(fallback);});
  artwork.showFeature(p);
  if(p.media.gallery?.length)featuredGallery=mountMediaGallery(feature.querySelector('.featured-gallery'),{items:p.media.gallery,name:p.name,compact:true,initialIndex:imageSelections.get(id)||0,onOpen:artwork.suspend,onClose:artwork.resume});
  document.querySelector('#selection-announcement').textContent=p.name+' is now featured.';
  if(keyboard)feature.focus({preventScroll:true});
 }
 function close(restore=false,keepArtwork=false){
  if(panelGallery){imageSelections.set(selected,panelGallery.getIndex());panelGallery.destroy();panelGallery=null;}
  panel.hidden=true;cards.filter(c=>byId.get(c.dataset.project).tier!==1).forEach(c=>c.setAttribute('aria-expanded','false'));selected=null;if(!keepArtwork)artwork.closeSelection();if(restore&&lastCard)lastCard.focus({preventScroll:true})
 }
 function select(id,keyboard=false,refresh=false){
  const p=byId.get(id),card=cards.find(c=>c.dataset.project===id);if(!p||!card)return;
  if(p.tier===1){close();lastCard=card;selectFeature(id,keyboard);feature.scrollIntoView({block:'nearest',behavior:'instant'});return;}
  if(selected===id&&!refresh){close(true);return}
  const anchorTop=card.getBoundingClientRect().top;
  close(false,refresh);lastCard=card;selected=id;
  // Insert after the selected visual row, in natural keyboard/reading order.
  const grid=card.parentElement, siblings=[...grid.querySelectorAll(':scope > .project-capsule')].filter(c=>!c.hidden),top=card.getBoundingClientRect().top;
  const row=siblings.filter(c=>Math.abs(c.getBoundingClientRect().top-top)<6);row.at(-1).after(panel);
  const hasGallery=!!p.media.gallery.length;
  panel.style.setProperty('--project-accent',p.accent);
  panel.classList.toggle('has-gallery',hasGallery);
  panel.innerHTML=`<button type="button" class="close-detail" aria-label="Close project details">×</button>
    <div class="panel-copy">
      <p class="eyebrow">${escape(p.category)} / ${escape(p.status)}</p>
      <h3 id="selection-title">${escape(p.name)}</h3>
      <p class="description">${escape(p.description)}</p>
      ${tech(p,true)}
      <div class="detail-actions">${actions(p)}<a class="detail-more" href="${projectHref(p)}">Project details →</a></div>
    </div>${hasGallery?'<div class="panel-gallery"></div>':''}`;
  if(hasGallery)panelGallery=mountMediaGallery(panel.querySelector('.panel-gallery'),{items:p.media.gallery,name:p.name,compact:true,initialIndex:imageSelections.get(id)||0,onOpen:artwork.suspend,onClose:artwork.resume});
  panel.querySelector('.detail-more').addEventListener('click',rememberReturn);
  panel.hidden=false;card.setAttribute('aria-expanded','true');panel.querySelector('.close-detail').addEventListener('click',()=>close(true));
  // Keep the invoking cover anchored when the previous panel was above it.
  const delta=card.getBoundingClientRect().top-anchorTop;if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
  document.querySelector('#selection-announcement').textContent=`${p.name} details opened after this row.`;
  artwork.select(id);
  if(keyboard)panel.focus({preventScroll:true});
  if(!refresh)panel.scrollIntoView({block:'nearest',behavior:'instant'});
 }
 cards.forEach(c=>{
  c.setAttribute('role','button');c.setAttribute('aria-expanded','false');c.setAttribute('aria-controls',byId.get(c.dataset.project).tier===1?'feature-stage':'selection');
  c.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();select(c.dataset.project,e.detail===0)});
  c.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();select(c.dataset.project,true)}});
 });
 for(const [name,delta] of [['feature-prev',-1],['feature-next',1]])document.querySelector('#'+name).addEventListener('click',()=>{const visible=flagships();if(!visible.length)return;const i=visible.findIndex(c=>c.dataset.project===featured),card=visible[(i+delta+visible.length)%visible.length];lastCard=card;selectFeature(card.dataset.project);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented&&!document.querySelector('dialog[open]')&&!panel.hidden&&!library.hidden){e.preventDefault();close(true)}});
 function apply(){
  close();const query=document.querySelector('#search').value.trim().toLowerCase(),collection=document.querySelector('#discovery-collection').value;let count=0;
  cards.forEach(c=>{const p=byId.get(c.dataset.project),text=`${p.name} ${p.line} ${p.description} ${p.category} ${p.technologies.join(' ')} ${p.status} ${(p.aliases||[]).join(' ')} ${(p.details?.capabilities||[]).join(' ')}`.toLowerCase(),match=(filter==='All'||p.category===filter)&&(!collection||p.discovery.includes(collection))&&query.split(/\s+/).every(word=>text.includes(word));c.hidden=!match;if(match)count++});
  document.querySelectorAll('.project-section').forEach(s=>{const n=s.querySelectorAll('.project-capsule:not([hidden])').length;s.hidden=!n;s.querySelector('.section-count').textContent=`${String(n).padStart(2,'0')} project${n===1?'':'s'}`});
  for(const link of library.querySelectorAll('.collection-note a'))link.hidden=document.querySelector(link.hash).hidden;
  library.classList.toggle('filtered',filter!=='All'||!!query||!!collection);document.querySelector('.empty').hidden=!!count;document.querySelector('#results').textContent=`${count} project${count===1?'':'s'} shown`;
  const visible=flagships(),choice=visible.find(c=>c.dataset.project===featured)||visible[0];
  if(choice)selectFeature(choice.dataset.project);else{featuredGallery?.destroy();featuredGallery=null;artwork.showFeature(null);feature.hidden=true;featureNavigation.hidden=true;}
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
  if(p&&panelGallery)imageSelections.set(selected,panelGallery.getIndex());
  if(p&&featuredGallery){imageSelections.set(featured,featuredGallery.getIndex());featuredGallery.destroy();featuredGallery=null;}
  const returning=showingDetail&&!p;
  const fromCollection=!showingDetail&&returnViaHistory;
  library.hidden=!!p;view.hidden=!p;
  if(p){returnViaHistory=fromCollection||history.state?.projectLibraryReturn===p.id;
   if(fromCollection)history.replaceState({...history.state,projectLibraryReturn:p.id},'');
   view.classList.add('project-detail');view.style.setProperty('--project-accent',p.accent);view.innerHTML=renderProjectShowcase(p);document.title=`${p.name} — Adam J | adamj.link`;view.focus({preventScroll:true});window.scrollTo(0,0);
   view.querySelector('.back-library').addEventListener('click',e=>{if(returnViaHistory&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();history.back();}});
  }
  else{document.title='Projects — Adam J | adamj.link';if(returning&&returnTarget){window.scrollTo({top:returnScroll,behavior:'instant'});}else if(returning&&lastCard&&!lastCard.hidden){window.scrollTo({top:returnScroll,behavior:'instant'});lastCard.focus({preventScroll:true});}else if(returning){const card=cards.find(c=>c.dataset.project===detailId);card?.scrollIntoView({block:'center',behavior:'instant'});card?.focus({preventScroll:true});}returnViaHistory=false;}
  showingDetail=!!p;
  detailId=p?.id||null;
  if(p)artwork.showFeature(null);
  artwork.showView(p||null);
  if(returning&&featured&&!feature.hidden){selectFeature(featured);if(returnTarget)feature.querySelector('.detail-more').focus({preventScroll:true});returnTarget=null;}
  if(returning&&selected)artwork.select(selected);
  if(p){const cover=view.querySelector('.project-full img');cover.addEventListener('error',()=>{cover.hidden=true;const fallback=document.createElement('p');fallback.className='detail-cover-fallback';fallback.textContent=`${p.name} — cover unavailable`;cover.after(fallback);});
   if(p.media.gallery?.length)gallery=mountMediaGallery(view.querySelector('.project-gallery'),{items:p.media.gallery,name:p.name,initialIndex:imageSelections.get(p.id)||0,onOpen:artwork.suspend,onClose:artwork.resume});
  }
  const legacy=location.hash.startsWith('#project-')?location.hash.slice(9):null;
  if(!p&&byId.has(legacy)&&selected!==legacy)select(legacy,false);
 }
 let layoutWidth=innerWidth;window.addEventListener('hashchange',route);window.addEventListener('resize',()=>{if(innerWidth===layoutWidth)return;layoutWidth=innerWidth;if(selected){const hadFocus=panel.contains(document.activeElement);select(selected,false,true);if(hadFocus)panel.focus({preventScroll:true})}});
 document.querySelector('.static-details').hidden=true;
 document.querySelector('.browse-bar').hidden=false;
 route();
 if(!showingDetail)selectFeature('font-size-tweak-pro');else featured='font-size-tweak-pro';
})();
