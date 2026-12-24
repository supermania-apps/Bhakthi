// Network first: online = always the latest repo files; offline = last saved copy.
const V='bhakthi-v6',A=['./','index.html','app.js','style.css','manifest.json','stotras/index.json','assets/logo.png','assets/supermania.png','assets/bg.jpg','audio/om.mp3','audio/tanpura.mp3','audio/bell.mp3','fonts/noto-serif-kannada-kannada-400-normal.woff2','fonts/noto-serif-kannada-kannada-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='bhakthi-data').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
