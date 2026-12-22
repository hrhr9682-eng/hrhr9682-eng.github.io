const CACHE='bir-offline-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./adhan.ogg'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function fix(t){
 t=t.replace("if(v==='silent')return;","if(v==='silent'||v==='none')return;");
 t=t.split('Ghazah').join('Ghurza');
 t=t.replace("restoringPanel=true;settings();restoringPanel=false;","try{panel.classList.remove('on')}catch(e){}window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;");
 t=t.replace("'القارئ: محمود خليل الحصري'","'القارئ: '+((wantedReciters.find(r=>r.key===currentReciter)||{}).name||'محمود خليل الحصري')");
 return t;
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=e.request.url;
 if(url.includes('Beautiful_adhan')){
  e.respondWith(caches.match('./adhan.ogg').then(hit=>hit||fetch('./adhan.ogg')).catch(()=>fetch(e.request)));
  return;
 }
 e.respondWith(
  fetch(e.request).then(async res=>{
   let out=res;
   if(url.endsWith('/')||url.includes('index.html')){
    try{out=new Response(fix(await res.clone().text()),{headers:res.headers})}catch(err){}
   }
   const copy=out.clone();
   caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
   return out;
  }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match('./index.html')))
 );
});
