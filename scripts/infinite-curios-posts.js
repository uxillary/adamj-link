(function () {
  const list = document.getElementById('blogList');
  if (!list) return;

  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function categoryIcon(tag) {
    const path = /guide|tutorial/.test(tag)
      ? '<path d="M12 6v15M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2Z"/>'
      : /tool/.test(tag)
      ? '<path d="m14 6 4 4m-8 4-5 5M15 3a6 6 0 0 0-7 8l-5 5a3 3 0 0 0 5 5l5-5a6 6 0 0 0 8-7l-4 4-6-6 4-4Z"/>'
      : '<path d="M3 3h8l10 10-8 8L3 11Z"/><circle cx="7.5" cy="7.5" r="1"/>';
    return `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  async function loadPosts() {
    list.innerHTML = Array.from({ length: 3 }).map((_, index) => `
      <div class="post-card ${index === 0 ? 'post-card-featured' : 'post-card-secondary'} border border-zinc-800/60 overflow-hidden animate-pulse shrink-0 snap-start">
        <div class="p-4">
          <div class="h-3 w-24 mb-2 bg-white/10"></div>
          <div class="h-4 w-3/4 mb-2 bg-white/10"></div>
          <div class="h-3 w-5/6 bg-white/10"></div>
        </div>
      </div>
    `).join('');

    try {
      const res = await fetch('/api/infinite-curios-latest', { cache: 'reload' });
      if (!res.ok) throw new Error(`Posts request failed with status ${res.status}`);
      const { items } = await res.json();
      if (!items || !items.length) {
        list.innerHTML = '<p class="text-sm text-zinc-500">No posts yet.</p>';
        return;
      }
        list.innerHTML = items.map((it, index) => {
          const d = it.pubDate ? new Date(it.pubDate) : null;
          const date = d ? d.toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
          const tag = (it.category || '').toLowerCase();
          const cat = it.category ? `<span class="post-tag">${categoryIcon(tag)}<span>${escape(it.category)}</span></span>` : '';
          return `
            <a href="${it.link}" class="post-card ${index === 0 ? 'post-card-featured' : 'post-card-secondary'} border border-zinc-800/60 overflow-hidden flex flex-col shrink-0 snap-start" data-tag="${escape(tag)}">
              <div class="p-4 flex flex-col">
                <div class="post-meta"><span>${date}</span>${cat}</div>
                <h3 class="text-lg font-semibold leading-tight">${it.title}</h3>
                <p class="mt-2 text-sm text-zinc-400/90 line-clamp-2">${it.summary || ''}</p>
                <span class="post-arrow" aria-hidden="true"><span>↗</span></span>
              </div>
            </a>
          `;
        }).join('');
    } catch (err) {
      console.error(err);
      list.innerHTML = '<p class="text-sm text-zinc-500">Posts unavailable.</p>';
    }
  }

  const btn = document.getElementById('refreshPosts');
  if (btn) btn.addEventListener('click', loadPosts);

  loadPosts();
})();
