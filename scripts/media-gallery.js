// One selected project's images only. No framework, global catalogue or preload.
export function mountMediaGallery(root, {items, name, compact = false, initialIndex = 0, onOpen = () => {}, onClose = () => {}}) {
  if (!items?.length) return {destroy() {}};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let index = Math.max(0,Math.min(initialIndex,items.length-1)), stageIndex = -1, opener, disposed = false;
  root.classList.add('media-gallery');
  root.classList.toggle('is-feature',compact);
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', `${name} screenshots`);
  const controls = items.length > 1 ? '<button type="button" data-step="-1" aria-label="Previous image">←</button><button type="button" data-step="1" aria-label="Next image">→</button>' : '';
  root.innerHTML = `<div class="gallery-heading"><h2>Inside the project</h2><span class="gallery-count"></span></div><figure><button type="button" class="gallery-stage" aria-label="View full-size image"><span class="gallery-loading">Loading image…</span></button><figcaption aria-live="polite"></figcaption></figure><div class="gallery-navigation">${items.length > 1 ? `<div class="gallery-thumbs" role="group" aria-label="Choose an image">${items.map((m,i)=>`<button type="button" data-image="${i}" aria-label="${esc(m.title)}" aria-pressed="${i===0}"><img src="${esc(m.thumbnail.src)}" width="${m.thumbnail.width}" height="${m.thumbnail.height}" alt="" loading="lazy" decoding="async"><span>${esc(m.title)}</span></button>`).join('')}</div>` : ''}<div class="gallery-arrows">${controls}</div></div>`;
  if(compact){
    const arrows=items.length>1?'<button type="button" data-step="-1" aria-label="Previous screenshot">←</button><span class="gallery-count"></span><button type="button" data-step="1" aria-label="Next screenshot">→</button>':'<span class="gallery-count"></span>';
    root.innerHTML=`<div class="gallery-heading"><span class="gallery-title"></span><div class="gallery-tools"><div class="gallery-arrows" role="group" aria-label="Screenshot navigation">${arrows}</div><button type="button" class="gallery-enlarge" aria-label="Open screenshot full-size"><span>Full screen</span> ↗</button></div></div><figure><button type="button" class="gallery-stage" aria-label="View full-size image"></button><figcaption></figcaption></figure>${items.length>1?`<div class="gallery-thumbs" style="--gallery-columns:${Math.min(items.length,3)}" role="group" aria-label="Choose an image">${items.map((m,i)=>`<button type="button" data-image="${i}" aria-label="Show ${esc(m.title)}" aria-pressed="${i===index}"><img src="${esc(m.thumbnail.src)}" width="${m.thumbnail.width}" height="${m.thumbnail.height}" alt="" loading="lazy" decoding="async"><span>${esc(m.title)}</span></button>`).join('')}</div>`:''}`;
  }
  const stage = root.querySelector('.gallery-stage'), caption = root.querySelector('figcaption');
  caption.removeAttribute('aria-live');
  const announcement = document.createElement('p');
  announcement.className = 'gallery-announcement';
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  root.append(announcement);
  // Stack caption boxes in one grid cell: the longest reserves its space even
  // when a shorter caption is selected, without a resize/mutation observer.
  caption.innerHTML = items.map(m=>`<span class="gallery-caption-item" aria-hidden="true">${esc(m.caption)}</span>`).join('');
  root.querySelectorAll('.gallery-thumbs img').forEach(im=>im.addEventListener('error',()=>{im.hidden=true;}));
  const dialog = document.createElement('dialog');
  dialog.className = 'media-viewer';
  dialog.setAttribute('aria-label', `${name} full-size image`);
  dialog.innerHTML = `<div class="viewer-header"><span class="viewer-title"></span><button type="button" class="viewer-close" aria-label="Close full-size image">Close ×</button></div><div class="viewer-image"></div><p class="viewer-caption" aria-live="polite"></p><div class="viewer-footer"><div>${controls}</div><a target="_blank" rel="noopener" class="viewer-original">Open original image ↗</a></div>`;
  document.body.append(dialog);
  function picture(container, full = false) {
    const media = items[index], im = new Image();
    im.alt = media.alt; im.width = media.width; im.height = media.height;
    im.decoding = 'async';
    const loading = document.createElement('span'); loading.className = 'gallery-loading'; loading.textContent = 'Loading image…';
    container.replaceChildren(loading);
    im.addEventListener('load', () => {if (!disposed && container.contains(im)) loading.remove();});
    im.addEventListener('error', () => {if (!disposed && container.contains(im)) {im.remove();loading.textContent = `${media.title} — image unavailable. Try another image or visit the project website.`;if(full)dialog.querySelector('.viewer-caption').textContent=loading.textContent;else {stageIndex=-1;announcement.textContent=loading.textContent;}}});
    if (!full) {im.sizes = compact?'(max-width:600px) calc(100vw - 72px), (max-width:780px) 85vw, (max-width:1180px) 45vw, 660px':'(max-width:600px) calc(100vw - 72px), (max-width:1100px) 85vw, 1000px';const variants=compact&&!media.srcset.some(v=>v.width===media.full.width)?[...media.srcset,media.full]:media.srcset;im.srcset = variants.map(v=>`${v.src} ${v.width}w`).join(', ');}
    im.src = full ? media.full.src : media.src;
    container.append(im);
  }
  function render() {
    const media = items[index];
    root.querySelector('.gallery-count').textContent = `${index+1} / ${items.length}`;
    if(compact){root.querySelector('.gallery-title').textContent=media.title;root.querySelector('.gallery-enlarge').setAttribute('aria-label',`Open ${media.title} full-size`);}
    announcement.textContent = `Image ${index+1} of ${items.length}: ${media.title}. ${media.caption}`;
    [...caption.children].forEach((el,i)=>{el.classList.toggle('is-current',i===index);el.setAttribute('aria-hidden',String(i!==index));});
    stage.setAttribute('aria-label', `View ${media.title} full-size`);
    root.querySelectorAll('[data-image]').forEach(b=>b.setAttribute('aria-pressed', String(Number(b.dataset.image)===index)));
    if (dialog.open) renderFull();
    else renderStage();
  }
  function renderStage() {if(stageIndex!==index){stageIndex=index;picture(stage);}}
  function renderFull() {
    const media = items[index];
    dialog.querySelector('.viewer-title').textContent = `${name} · ${index+1} / ${items.length}`;
    dialog.querySelector('.viewer-caption').textContent = media.caption;
    dialog.querySelector('.viewer-original').href = media.full.src;
    picture(dialog.querySelector('.viewer-image'), true);
  }
  function step(delta) {index = (index+delta+items.length)%items.length;render();}
  function click(e) {
    const button = e.target.closest('button');
    if (button?.dataset.step) step(Number(button.dataset.step));
    if (button?.dataset.image !== undefined) {index = Number(button.dataset.image);render();}
  }
  root.addEventListener('click', click);dialog.addEventListener('click', click);
  const open = () => {opener=document.activeElement;onOpen();dialog.showModal();renderFull();dialog.querySelector('.viewer-close').focus();};
  stage.addEventListener('click', open);
  root.querySelector('.gallery-enlarge')?.addEventListener('click',open);
  dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {dialog.querySelector('.viewer-image').replaceChildren();if (!disposed) {renderStage();onClose();opener?.focus({preventScroll:true});}});
  // Native dialog handles Escape and focus trapping. Gallery arrow keys never
  // intercept controls outside this component.
  const keys = e => {if (items.length > 1 && ['ArrowLeft','ArrowRight'].includes(e.key)) {e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}};
  root.addEventListener('keydown', keys);dialog.addEventListener('keydown', keys);
  render();
  return {getIndex:()=>index,destroy() {disposed=true;if(dialog.open){dialog.close();onClose();}dialog.remove();root.replaceChildren();}};
}
