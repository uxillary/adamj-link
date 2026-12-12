import {test, afterEach, mock} from 'node:test';
import assert from 'node:assert/strict';
import {onRequestGet} from '../functions/api/infinite-curios-latest.js';

afterEach(() => mock.restoreAll());
async function readPost({link='https://infinite-curios.pages.dev/blog/cloudflare-pages-vs-github-pages/', categories=''}) {
  mock.method(globalThis, 'fetch', async () => new Response(`<rss><channel><item><title>Hosting comparison</title><link>${link}</link><pubDate>Sat, 12 Dec 2026 00:00:00 GMT</pubDate><description>Compare hosting.</description>${categories}</item></channel></rss>`));
  const previousCaches=globalThis.caches;
  globalThis.caches={default:{match:async()=>undefined,put:async()=>{}}};
  try {
    const response=await onRequestGet({request:new Request('https://adamj.link/api/infinite-curios-latest')});
    return (await response.json()).items[0];
  } finally { globalThis.caches=previousCaches; }
}

test('uses the first real RSS tag for a category-independent canonical URL', async () => {
  const post=await readPost({categories:'<category>Hosting</category><category>Web Development</category>'});
  assert.equal(post.category,'Hosting');
  assert.equal(post.link,'https://infinite-curios.pages.dev/blog/cloudflare-pages-vs-github-pages/');
});
test('decodes escaped XML, numeric references and CDATA in category labels', async () => {
  assert.equal((await readPost({categories:'<category domain="topics">AI &amp; audio &#x26; tools</category>'})).category,'AI & audio & tools');
  assert.equal((await readPost({categories:'<category><![CDATA[Hosting & deployment]]></category>'})).category,'Hosting & deployment');
});
test('skips blank tags and keeps the next available editorial topic', async () => {
  assert.equal((await readPost({categories:'<category> </category><category>Hosting</category>'})).category,'Hosting');
});
test('keeps readable legacy section labels when an older feed omits tags', async () => {
  assert.equal((await readPost({link:'https://infinite-curios.pages.dev/blog/Guides/post/'})).category,'Guide');
});
test('uses Article for an untagged canonical URL, never its post slug', async () => {
  assert.equal((await readPost({})).category,'Article');
});
