// Cache only our self-contained public HTML. Never intercept Firebase or OAuth requests.
const ROOT = new URL('./', self.registration.scope).href
const CACHE = 'ft-shell-' + self.registration.scope
async function remember(response) {
  if (response.ok && response.headers.get('content-type')?.startsWith('text/html')) {
    await (await caches.open(CACHE)).put(ROOT, response)
  }
}
self.addEventListener('install', (event) => {
  event.waitUntil(
    fetch(ROOT, { cache: 'reload' })
      .then(remember)
      .then(() => self.skipWaiting()),
  )
})
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.mode !== 'navigate' || req.method !== 'GET') return
  const url = new URL(req.url)
  if (![ROOT, ROOT + 'index.html', ROOT + 'Factory-Tycoon.html'].includes(url.origin + url.pathname))
    return
  const live = fetch(req, { cache: 'no-store' })
  event.waitUntil(live.then((response) => remember(response.clone())).catch(() => {}))
  event.respondWith(
    (async () => {
      try {
        const response = await live
        if (response.ok) return response
        return (await caches.match(ROOT, { cacheName: CACHE })) || response
      } catch {
        return (await caches.match(ROOT, { cacheName: CACHE })) || Response.error()
      }
    })(),
  )
})
