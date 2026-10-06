#!/usr/bin/env node
/**
 * Tell IndexNow search engines (Bing, Yandex, Naver, Seznam) which URLs changed.
 * Bing's index also feeds Copilot and other AI answer tools.
 *
 *   npm run indexnow                        # every URL in the live sitemap
 *   npm run indexnow -- /services/air-ambulance /chardham
 *
 * Run it after a deploy is live, never before: the engines fetch the key file
 * and the URLs straight away.
 */
const KEY = process.env.INDEXNOW_KEY || 'af2693eabc01714209a78bbcb87af3fd';
const HOST = 'bookmycharter.in';
const ORIGIN = `https://${HOST}`;

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) => (p.startsWith('http') ? p : `${ORIGIN}${p}`))
  : await sitemapUrls();

// The protocol accepts up to 10,000 URLs per request.
for (let i = 0; i < urlList.length; i += 10_000) {
  const batch = urlList.slice(i, i + 10_000);
  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: batch }),
  });
  // 200 = accepted, 202 = accepted while the key is being checked.
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow ${res.status}: submitted ${batch.length} URL(s)`);
  } else {
    console.error(`IndexNow failed ${res.status} ${res.statusText}`);
    console.error(await res.text());
    process.exit(1);
  }
}
