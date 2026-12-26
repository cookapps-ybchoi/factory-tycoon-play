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
function currentDocument(url, tag, signal) {
  const target = new URL(url)
  target.search = ''
  target.hash = ''
  target.searchParams.set('__ft_check', Date.now().toString(36))
  return fetch(target, {
    cache: 'no-store', mode: 'same-origin', signal,
    headers: tag ? { 'If-None-Match': tag } : {},
  })
}
async function digest(data) {
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('')
}

// The single-file game shares this worker. Don't decode that entire document.
async function splitShell(response) {
  const reader = response.clone().body.getReader()
  let head = ''
  try {
    while (head.length < 200) {
      const { value, done } = await reader.read()
      if (done) break
      head += new TextDecoder().decode(value.subarray(0, 200))
    }
  } finally {
    reader.cancel().catch(() => {})
  }
  if (head.includes('<meta name="ft-build"')) return true
  if (!head.startsWith('<!doctype html><html lang="ko"><head><meta charset="utf-8">') ||
      !head.includes('<title>Factory Tycoon</title>')) throw Error('Unexpected document')
  return false
}

function entries(html) {
  // The same map is passed to startWeb, including the staging-only game hash.
  return JSON.parse(html.match(/\{"packs":"\.\/assets\/[^}]+\}/)?.[0] || '{}')
}

async function prepare(response, url, signal, installing) {
  const html = await response.clone().text()
  const meta = /<meta name="ft-build" content="([a-f0-9]{64})">/
  const revision = html.match(meta)?.[1]
  if (!revision || await digest(new TextEncoder().encode(html.replace(meta, ''))) !== revision)
    throw Error('Incomplete web shell')
  const files = entries(html)
  // A first visit straight to the wiki needn't download the game. Once there
  // is a saved shell, even a wiki navigation must protect the playable set.
  const wikiOnly = installing && /^#wiki(?:\/|$)/.test(new URL(url).hash) &&
    !await caches.match(ROOT, { cacheName: CACHE })
  const keys = wikiOnly ? ['packs', 'wiki'] : ['packs', 'game', 'styles']
  const cache = await caches.open(ASSETS)
  await Promise.all(keys.map(async key => {
    const file = files[key]
    const ext = key === 'styles' ? 'css' : 'js'
    const match = /^\.\/assets\/([a-f0-9]{64})\.(js|css)$/.exec(file)
    if (!match || match[2] !== ext) throw Error('Invalid web asset')
    const target = new URL(file, ROOT).href
    if (await cache.match(target)) return
    const result = await fetch(target, {
      cache: installing ? 'force-cache' : 'reload', mode: 'same-origin', signal,
    })
    const type = result.headers.get('content-type') || ''
    if (result.status !== 200 || result.redirected ||
        !(ext === 'css' ? /^text\/css\b/i : /^(application|text)\/javascript\b/i).test(type) ||
        await digest(await result.clone().arrayBuffer()) !== match[1])
      throw Error('Incomplete web asset')
    await cache.put(target, result)
  }))
}

// Only this final put switches the playable version. Partial downloads are
// immutable and can be reused on retry. Coalesce tabs and reconnect events.
let pending
function refresh(url, tag, installing = false) {
  if (!pending) pending = (async () => {
    const signal = AbortSignal.timeout(30000)
    const response = await currentDocument(url, tag, signal)
    if (response.status === 304 && tag) return false
    if (response.status !== 200 || response.redirected ||
        !response.headers.get('content-type')?.startsWith('text/html')) throw Error('Unavailable document')
    if (await splitShell(response)) await prepare(response, url, signal, installing)
    await (await caches.open(CACHE)).put(ROOT, response)
    return true
  })().finally(() => { pending = null })
  return pending
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    const page = clients.find(c => documents.includes(c.url.split(/[?#]/)[0]))
    await refresh(page?.url || ROOT, null, true)
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

async function navigate(req) {
  const saved = await caches.match(ROOT, { cacheName: CACHE }).catch(() => undefined)
  const update = refresh(req.url, saved?.headers.get('etag')).catch(() => false)
  // Give a quick update the current launch. Slow downloads get the next one.
  const changed = saved ? await Promise.race([update, new Promise(resolve => setTimeout(resolve, 1500, false))])
    : await update
  const page = changed && await caches.match(ROOT, { cacheName: CACHE }).catch(() => undefined)
  return { page: page || saved || fetch(req), update }
}

async function asset(url, priority = 'auto') {
  const cache = await caches.open(ASSETS).catch(() => null)
  const hit = await cache?.match(url)
  if (hit) return { page: hit }
  // Also reuse the browser HTTP cache on the very first visit, before control.
  const page = await fetch(url, { cache: 'force-cache', mode: 'same-origin', priority })
  if (cache && page.status === 200 && !page.redirected && !page.headers.get('content-type')?.startsWith('text/html')) {
    return { page, update: cache.put(url, page.clone()).catch(() => {}) }
  }
  return { page }
}

// After the title is interactive, cache gameplay art in small batches. Read
// the saved pack, never execute it. Leave voice, music and story plates lazy.
let warming
async function warmArt() {
  const saved = await caches.match(ROOT, { cacheName: CACHE })
  if (!saved || !await splitShell(saved)) return
  const html = await saved.text()
  const files = entries(html)
  const cache = await caches.open(ASSETS)
  const pack = await cache.match(new URL(files.packs, ROOT))
  const style = await cache.match(new URL(files.styles, ROOT))
  if (!pack || !style) return
  const images = JSON.parse((await pack.text()).match(/images:(\{[^}]*\})/)?.[1] || '{}')
  const urls = new Set()
  const add = file => {
    const url = new URL(file, ROOT).href
    if (assetURL(url)) urls.add(url)
  }
  for (const name of ['b0', 'art_A1', 'art_A2', 'art_A3', 'art_coin', 'art_star', 'art_lock',
    'art_box', 'art_hammer', 'art_clock', 'art_trophy', 'art_timber', 'art_truck']) {
    if (images[name]) add(images[name])
  }
  for (const [name, file] of Object.entries(images)) {
    if (/^(art_(?!deal|pack|story_)|b\d|l\d)/.test(name)) add(file)
  }
  for (const file of html.matchAll(/\.\/assets\/[a-f0-9]{64}\.(webp|png|svg)/g)) add(file[0])
  for (const file of (await style.text()).matchAll(/\.\/[a-f0-9]{64}\.(ttf|woff2)/g)) add('assets/' + file[0].slice(2))
  for (const request of await cache.keys()) urls.delete(request.url)
  const queue = urls.values()
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (const url of queue) await (await asset(url, 'low')).update
  }))
}

self.addEventListener('message', event => {
  if (event.data?.type === 'ft-refresh' || event.data?.type === 'ft-art') {
    event.waitUntil((async () => {
      if (event.data.type === 'ft-refresh') {
        const saved = await caches.match(ROOT, { cacheName: CACHE })
        const tag = saved?.headers.get('etag')
        try {
          await refresh(ROOT, tag)
        } catch {
          // Reconnection can race the previous navigation's failing fetch.
          // Retry once, without keeping a poller in the playing tab.
          await new Promise(resolve => setTimeout(resolve, 750))
          if (self.navigator.onLine) await refresh(ROOT, tag)
        }
      } else await pending
      warming ??= warmArt().finally(() => { warming = null })
      await warming
    })().catch(() => {}))
    return
  }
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

