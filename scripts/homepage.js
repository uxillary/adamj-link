import {LivingArtworkController} from './living-artwork.js';
const records=JSON.parse(document.querySelector('#home-artwork-data').textContent),byId=new Map(records.map(p=>[p.id,p]));
const button=document.createElement('button');button.id='artworkToggle';button.type='button';button.className='utility-control';document.querySelector('.site-utilities').prepend(button);
const player=new LivingArtworkController(),status=document.querySelector('#artworkStatus'),surfaces=[];
let saved={};try{saved=JSON.parse(localStorage.getItem('aj_artwork_preferences')||'{}')||{}}catch{}
let enabled=true,selected=null,mode=['gentle','living','expressive','random'].includes(saved.mode)?saved.mode:records.find(p=>p.motion.enabled)?.motion.defaultTreatment||'living';
const savedClip=['idle','working','random'].includes(saved.clip)?saved.clip:'idle',pick=a=>a[Math.floor(Math.random()*a.length)];
for(const root of document.querySelectorAll('[data-character]')){const p=byId.get(root.dataset.character);if(!p?.motion.enabled)continue;const item=player.register(root,{projectId:p.id,motion:p.motion,canPlay:()=>enabled,beforePlay:item=>{const treatment=mode==='random'?pick(Object.keys(p.motion.treatments)):mode;player.setTreatment(item,p.motion.treatments[treatment]?treatment:p.motion.defaultTreatment);const clips=Object.keys(p.motion.clips),clip=mode==='random'||savedClip==='random'?pick(clips):clips.includes(savedClip)?savedClip:p.motion.defaultClip;player.setClip(item,clip);}});surfaces.push(item);root.disabled=false;root.addEventListener('click',()=>{selected=item;for(const s of surfaces){s.root.setAttribute('aria-pressed',String(s===item));s.root.closest('.project-capsule').classList.toggle('is-picked',s===item)}if(enabled)player.play(item);sync()});}
function sync(){button.hidden=!surfaces.length;button.disabled=player.reduced.matches;const playing=enabled&&!player.reduced.matches;button.setAttribute('aria-label',player.reduced.matches?'Artwork motion disabled by reduced-motion preference':playing?'Pause artwork':'Play artwork');button.title=button.getAttribute('aria-label');button.innerHTML=playing?'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 3h3v10H4zM10 3h3v10h-3z"/></svg>':'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="m6 3 9 5-9 5z"/></svg>';const active=player.desired;status.textContent=player.reduced.matches?'Static artwork: reduced motion':!enabled?'Artwork paused':active?`${byId.get(active.projectId).name} artwork ${player.getState(active).state}`:'Artwork enabled. Select or hover over a character.';}
const visible=item=>{const b=item.root.getBoundingClientRect();return b.width>0&&b.bottom>0&&b.top<innerHeight},preferred=()=>surfaces.find(visible);
button.addEventListener('click',()=>{enabled=!enabled;if(enabled){if(mode==='off')mode=(selected||player.desired||preferred())?.motion.defaultTreatment||'living';const target=selected||player.desired||preferred();if(target)player.play(target,{source:selected?'explicit':player.desired?.source||'hover'});}else player.pause();try{localStorage.setItem('aj_artwork_preferences',JSON.stringify({mode,clip:savedClip,paused:!enabled}))}catch{}sync()});
document.addEventListener('artworkstatechange',sync);player.reduced.addEventListener('change',()=>{if(!player.reduced.matches&&enabled){const target=selected||preferred();if(target)player.play(target,{source:selected?'explicit':'hover'})}sync()});const intentObserver=new IntersectionObserver(()=>{if(enabled&&!player.desired&&!selected){const candidate=preferred();if(candidate)player.play(candidate,{source:'hover'})}},{threshold:.05});for(const s of surfaces)intentObserver.observe(s.root);sync();
for(const image of document.querySelectorAll('.cover>img')){const fail=()=>{image.hidden=true;const fallback=image.nextElementSibling;if(fallback)fallback.hidden=false};image.addEventListener('error',fail);if(image.complete&&!image.naturalWidth)fail();}
const view=document.querySelector('#views'),viewLabel=document.querySelector('[data-view-label]');function viewSource(){viewLabel.textContent=view.parentElement.title==='Global views'?'homepage views':'views in this browser'}new MutationObserver(viewSource).observe(view.parentElement,{attributes:true,attributeFilter:['title']});viewSource();
// Inline, click-to-load player: the local thumbnail avoids third-party requests
// until the visitor chooses the video. The ordinary YouTube link works without JS.
for(const link of document.querySelectorAll('[data-inline-walkthrough]'))link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const id=new URL(link.href).searchParams.get('v');
  if(!/^[A-Za-z0-9_-]{11}$/.test(id||''))return;
  event.preventDefault();
  const frame=document.createElement('iframe');
  frame.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=0`;
  frame.title='ClipSift published walkthrough';
  frame.allow='encrypted-media; picture-in-picture';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.allowFullscreen=true;frame.tabIndex=0;
  link.closest('.walkthrough-embed').replaceChildren(frame);
  frame.focus({preventScroll:true});
});
