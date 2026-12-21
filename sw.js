// Handle only the game document and its same-scope, content-addressed assets.
const ROOT = self.registration.scope
const CACHE = 'ft-shell-' + ROOT
const ASSETS = 'ft-assets-' + ROOT
const documents = [ROOT, ROOT + 'index.html', ROOT + 'Factory-Tycoon.html']
function assetURL(url) {
  return url.startsWith(ROOT) &&
    /^assets\/[a-f0-9]{64}\.(js|css|webp|png|jpg|svg|mp3|ttf|woff2)$/.test(url.slice(ROOT.length))
}
// GitHub Pages can serve the bare URL from a different edge cache entry than
// a versioned URL. Only the document gets a fresh lookup. Keep its ETag so
// an unchanged build can still return 304 without downloading another body.
function currentDocument(url, tag) {
  const target = new URL(url)
  target.search = ''
  target.hash = ''
  target.searchParams.set('__ft_check', Date.now().toString(36))
  return fetch(target, {
    cache: 'no-store', mode: 'same-origin',
    headers: tag ? { 'If-None-Match': tag } : {},
  })
}
async function remember(response) {
  if (response.ok && response.headers.get('content-type')?.startsWith('text/html')) {
    await (await caches.open(CACHE)).put(ROOT, response)
  }
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    const page = clients.find(c => documents.includes(c.url.split(/[?#]/)[0]))
    const response = await currentDocument(page?.url || ROOT)
    await remember(response)
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

async function navigate(req) {
  const saved = await caches.match(ROOT, { cacheName: CACHE }).catch(() => undefined)
  const tag = saved?.headers.get('etag')
  try {
    const response = await currentDocument(req.url, tag)
    if (response.status === 304 && saved) return { page: saved }
    if (!response.ok) return { page: saved || response }
    return { page: response, update: remember(response.clone()).catch(() => {}) }
  } catch {
    return { page: saved || Response.error() }
  }
}

async function asset(url) {
  const cache = await caches.open(ASSETS).catch(() => null)
  const hit = await cache?.match(url)
  if (hit) return { page: hit }
  // Also reuse the browser HTTP cache on the very first visit, before control.
  const page = await fetch(url, { cache: 'force-cache', mode: 'same-origin' })
  if (cache && page.status === 200 && !page.redirected && !page.headers.get('content-type')?.startsWith('text/html')) {
    return { page, update: cache.put(url, page.clone()).catch(() => {}) }
  }
  return { page }
}

self.addEventListener('message', event => {
  if (event.data?.type !== 'ft-loaded' || !Array.isArray(event.data.urls)) return
  const urls = [...new Set(event.data.urls)].filter(url => typeof url === 'string' && assetURL(url))
  event.waitUntil(Promise.allSettled(urls.map(async url => (await asset(url)).update)))
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET') return
  let result
  if (req.mode === 'navigate' && documents.includes(req.url.split(/[?#]/)[0])) result = navigate(req)
  else if (assetURL(req.url) && !req.headers.has('range')) result = asset(req.url)
  else return
  event.waitUntil(result.then(({ update }) => update, () => {}))
  event.respondWith(result.then(({ page }) => page))
})

