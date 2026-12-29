/* Keeps EyeWise on the phone. Change V whenever any file changes, so phones fetch the new version. */
const V='eyewise-4.2-web4';
const FILES=["./", "a-eyewise.webp", "a-itihas.webp", "a-meridian.webp", "a-noor.webp", "a-parsec.webp", "a-torque.webp", "a-writ.webp", "app.js", "data.js", "dmsans.woff", "extra.js", "globe.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "icons.js", "logo.js", "manifest.webmanifest", "motion.js", "pwa.js", "world.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eyewise-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>x.ok?x:caches.match('./').then(c=>c||x)).catch(()=>caches.match('./')));return;}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r)));});
