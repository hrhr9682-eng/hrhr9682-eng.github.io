const CACHE='bir-offline-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./adhan.ogg'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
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
    try{
     const text=await res.clone().text();
     const fixed=text.replace("if(v==='silent')return;","if(v==='silent'||v==='none')return;");
     out=new Response(fixed,{headers:res.headers});
    }catch(err){}
   }
   const copy=out.clone();
   caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
   return out;
  }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match('./index.html')))
 );
});
