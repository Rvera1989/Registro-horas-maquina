const CACHE = 'rh-cache-v1'
const toCache = ['/', '/index.html', '/src/main.css']
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(toCache)))
  self.skipWaiting()
})
self.addEventListener('activate', e=>{
  e.waitUntil(clients.claim())
})
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url)
  if(url.origin === location.origin){
    e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request).then(res=>{ const c = res.clone(); caches.open(CACHE).then(cache=>cache.put(e.request, c)); return res })))
  }
})
