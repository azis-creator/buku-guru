const V='bag-1798756167',F=['./','privasi.html','exceljs.min.js','lexend.woff2','ikon.svg','ikon-180.png','ikon-192.png','ikon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bag-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
if(r.mode==='navigate'&&!r.url.includes('privasi')){e.respondWith((async()=>{const c=await caches.open(V);try{const x=await fetch(r,{cache:'no-cache',signal:AbortSignal.timeout(4000)});if(x.ok)c.put('./',x.clone());return x}catch{return await c.match('./')||Response.error()}})());return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
