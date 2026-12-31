// Funcionamiento sin internet: primero la red (siempre la versión más nueva) y, si falla, la copia guardada
const C='entrenador-v1';
const PROPIOS=['./','fuentes.css','data.js','logic.js','clases.js','musica.js','cuerpo.js','app.js','manifest.webmanifest','iconos/icono-192.png'];
const FIJOS=['vendor/three.min.js',...[400,500,600,700].map(w=>`vendor/saira-latin-${w}-normal.woff2`),...[600,700].map(w=>`vendor/saira-condensed-latin-${w}-normal.woff2`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([...PROPIOS,...FIJOS].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('entrenador-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return; // videos y música van directo a la red
  const k=r.mode==='navigate'?new URL('./',self.registration.scope).href:u.origin+u.pathname;
  if(u.pathname.includes('/vendor/')){e.respondWith(caches.match(k).then(x=>x||fetch(r)));return}
  e.respondWith((async()=>{
    const c=await caches.open(C),red=fetch(r.mode==='navigate'?k:r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(k,x.clone());return x});
    red.catch(()=>{});
    const copia=await c.match(k);if(!copia)return red;
    // con mala señal no espera más de 3 segundos
    return Promise.race([red.then(x=>x.ok?x:copia).catch(()=>copia),new Promise(ok=>setTimeout(()=>ok(copia),3000))]);
  })());
});
