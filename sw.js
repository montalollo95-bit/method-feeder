// Tiene l'app disponibile anche senza campo. Meteo e mappe nuove richiedono la rete.
const C='mf-87af82b553';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','laghi/mini-ninfa.webp','laghi/mini-segugio.webp','laghi/mini-molinella.webp','laghi/mini-bezze.webp','laghi/ninfa.webp','laghi/segugio.webp','laghi/molinella.webp','laghi/bezze.webp','laghi/vista-ninfa-2.webp','laghi/vista-segugio.webp','laghi/vista-molinella.webp','laghi/vista-bezze.webp'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mf-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),H=r.mode==='navigate'&&u.pathname===new URL('./',location.href).pathname?'./':r;if(r.method!=='GET')return;
 if(u.origin===location.origin){e.respondWith((async()=>{const c=await caches.open(C);try{const a=new AbortController(),t=setTimeout(()=>a.abort(),4000);const n=await fetch(r.url,{signal:a.signal});clearTimeout(t);if(n.ok&&!n.redirected)c.put(H,n.clone());return n}catch{return(await c.match(H))||Response.error()}})());return}
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(C),m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n})());
});
