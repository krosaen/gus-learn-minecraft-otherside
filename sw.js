const prefix = 'gus-otherside-shell-'
const cacheName = prefix + '3'
const assets = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./vendor/abcjs-basic-min.js']
const urls = assets.map(path => new URL(path,self.registration.scope).href)

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName)
  await cache.addAll(urls.map(url => new Request(url,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  url.search = ''
  if (event.request.method !== 'GET' || !urls.includes(url.href)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    return await cache.match(url.href) || fetch(event.request)
  })())
})
