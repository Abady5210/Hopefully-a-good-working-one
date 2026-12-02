const C='a-euro-v17',F=['./','./index.html','./manifest.json','./icon-180.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
const page=q.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
if(page){e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put('./index.html',c))}return r}).catch(()=>caches.match('./index.html').then(r=>r||caches.match('./'))));return}
e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)))});
