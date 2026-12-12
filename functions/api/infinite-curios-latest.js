export const onRequestGet = async ({ request }) => {
  const FEED_URL = "https://infinite-curios.pages.dev/feed.xml";
  const CURRENT_HOST = "infinite-curios.pages.dev";
  const cache = caches.default;
  // Keep cached pre-fix slug badges out of the corrected feed response.
  const cacheUrl = new URL(request.url);
  cacheUrl.searchParams.set('feed-format', 'post-tags-v1');
  const cacheKey = new Request(cacheUrl.toString(), request);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const resp = await fetch(FEED_URL, { cf: { cacheTtl: 300 } });
  if (!resp.ok) {
    return new Response(JSON.stringify({ items: [], error: "feed fetch failed" }), {
      status: 502, headers: { "content-type": "application/json" }
    });
  }
  const xml = await resp.text();

  const items = [];
  const blocks = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const b of blocks.slice(0, 3)) {
    const pick = (tag) => {
      const m = b.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
      return (m ? m[1] : "").replace(/<!\[CDATA\[|\]\]>/g, "").trim();
    };
    const title = pick("title");
    const link = pick("link");
    const pubDate = pick("pubDate");
    const desc = pick("description")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .slice(0, 180);

    const url = new URL(link);
    if (url.hostname !== CURRENT_HOST) {
      url.hostname = CURRENT_HOST;
      url.protocol = "https:";
    }
    // RSS tag order belongs to the blog. Never turn a canonical post slug into a badge.
    const decodeCategory = value => value
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
      .replace(/&(amp|lt|gt|quot|apos|#x[0-9a-f]+|#[0-9]+);/gi, (match, entity) => {
        const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
        const key = entity.toLowerCase();
        if (key in named) return named[key];
        const code = key.startsWith('#x') ? parseInt(key.slice(2), 16) : Number(key.slice(1));
        return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
          ? String.fromCodePoint(code) : match;
      }).trim();
    const tags = [...b.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
      .map(match => decodeCategory(match[1])).filter(Boolean);
    const parts = url.pathname.split('/').filter(Boolean);
    const legacy = { guides: 'Guide', tutorials: 'Tutorial', tools: 'Tool', news: 'News', essays: 'Essay' };
    const category = tags[0] || (parts[0] === 'blog' && parts.length >= 3 && legacy[parts[1].toLowerCase()]) || 'Article';

    items.push({ title, link: url.toString(), pubDate, summary: desc, category });
  }

  const out = new Response(JSON.stringify({ items }), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=900",
    },
  });
  await cache.put(cacheKey, out.clone());
  return out;
};
