// Keeps a full copy of the game on the device, so it opens with no internet.
// Every time the game is opened it asks the site for the newest build first. A new build is only used once every
// file has arrived and matches its fingerprint in build.json, so there is never half an old game and half a new one.
const PRE = 'weathercrown-', DONE = 'complete', ROOT = new URL('./', self.location).href;
const CHECK = 2500, FETCH = 5000; // how long to wait for "is there a new one?", and then for the new one itself
const wait = ms => new Promise(r => setTimeout(() => r(null), ms));
const build = name => +name.slice(PRE.length);

// the newest copy that is all there
async function newest() {
  const names = (await caches.keys()).filter(n => n.startsWith(PRE)).sort((a, b) => build(b) - build(a));
  for (const n of names) if (await (await caches.open(n)).match(ROOT + DONE)) return n;
  return null;
}
const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
async function ask() {
  const r = await fetch(ROOT + 'build.json', { cache: 'no-store' });
  if (!r.ok) throw Error('no build.json');
  return r.json();
}
const busy = {};
function download(info) {
  return busy[info.build] = busy[info.build] || (async () => {
    const name = PRE + info.build, c = await caches.open(name);
    // files that have not changed since the copy we already hold are carried over instead of fetched again
    const last = await newest(), old = last && last !== name && await caches.open(last);
    const had = old && await old.match(ROOT + 'build.json'), same = had ? (await had.json()).files : {};
    await Promise.all(Object.entries(info.files).map(async ([path, sum]) => {
      if (await c.match(ROOT + path)) return; // arrived last time, before the signal went
      const kept = same[path] === sum && await old.match(ROOT + path);
      if (kept) return c.put(ROOT + path, kept);
      const r = await fetch(ROOT + path + '?v=' + info.build, { cache: 'reload' });
      if (!r.ok) throw Error(path + ' ' + r.status);
      const body = await r.arrayBuffer();
      if (await hex(body) !== sum) throw Error(path + ' is not the one expected');
      await c.put(ROOT + path, new Response(body, { headers: { 'content-type': r.headers.get('content-type') || '' } }));
    }));
    await c.put(ROOT + 'build.json', new Response(JSON.stringify(info), { headers: { 'content-type': 'application/json' } }));
    await c.put(ROOT + DONE, new Response('1'));
    return name;
  })().finally(() => { delete busy[info.build]; });
}
async function tidy(keep) {
  for (const n of await caches.keys()) if (n.startsWith(PRE) && n !== keep && build(n) < build(keep)) await caches.delete(n);
}

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(ask().then(download)); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function open(e) {
  const have = await newest();
  if (have) e.waitUntil(tidy(have));
  let use = have;
  const asked = ask();
  const got = asked.then(info => have && build(have) === info.build ? have : download(info));
  e.waitUntil(got.catch(() => {})); // if it is slow, let it finish anyway: it will be ready next time
  try {
    const info = have ? await Promise.race([asked, wait(CHECK)]) : await asked;
    if (info) use = (have ? await Promise.race([got, wait(FETCH)]) : await got) || have;
  } catch (err) { /* no internet, or the new one did not arrive whole: play the copy we have */ }
  const page = use && await (await caches.open(use)).match(ROOT + 'index.html');
  return page || fetch(e.request);
}
async function file(req, url) {
  const v = url.searchParams.get('v'), path = ROOT + url.href.slice(ROOT.length).split(/[?#]/)[0];
  const name = v ? PRE + v : await newest();
  const hit = name && await caches.has(name) && await (await caches.open(name)).match(path);
  return hit || fetch(req);
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(ROOT)) return;
  const path = url.pathname.slice(new URL(ROOT).pathname.length);
  if (e.request.mode === 'navigate') { if (path === '' || path === 'index.html') e.respondWith(open(e)); return; }
  if (path === 'build.json' || path === 'sw.js') return;
  e.respondWith(file(e.request, url));
});
