const CACHE='bunga-video-studio-v3';
const SCENES=['bloom-blue.webp','iris-violet.webp','rose-pink.webp','cosmos-neon.webp','magnolia-moon.webp'];
const SHELL=['./','./index.html','./manifest.webmanifest','./assets/app-icon.svg',...SCENES.map(name=>`./assets/scenes/${name}`)];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy))}return response}).catch(()=>caches.match('./index.html')))}));
