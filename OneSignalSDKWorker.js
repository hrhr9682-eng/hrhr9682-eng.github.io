const CACHE='bir-offline-v19';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./adhan.ogg','./family.webp','./dhikr.webp','./ghurza.webp'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function fix(t){
 t=t.replace("if(v==='silent')return;","if(v==='silent'||v==='none')return;");
 t=t.split('Ghazah').join('Ghurza');
 t=t.replace("restoringPanel=true;settings();restoringPanel=false;","try{panel.classList.remove('on')}catch(e){}window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;");
 t=t.replace("'القارئ: محمود خليل الحصري'","'القارئ: '+((wantedReciters.find(r=>r.key===currentReciter)||{}).name||'محمود خليل الحصري')");
 t=t.replace("document.getElementById('chTxt').textContent='🔥 تحدي اليوم'+(i.streak?' — '+i.streak+' يوم متواصل':'')","document.getElementById('chTxt').textContent=(document.documentElement.lang==='en'?'🔥 Challenge of the Day'+(i.streak?' — '+i.streak+' day streak':''):'🔥 تحدي اليوم'+(i.streak?' — '+i.streak+' يوم متواصل':''))");
 t=t.replace("toast('حجم الخط '+fs)","toast(document.documentElement.lang==='en'?'Text size '+fs:'حجم الخط '+fs)");
 t=t.replace("toast(v?'تم تشغيل صوت اللمس':'تم إيقاف صوت اللمس')","toast(document.documentElement.lang==='en'?(v?'Tap sound on':'Tap sound off'):(v?'تم تشغيل صوت اللمس':'تم إيقاف صوت اللمس'))");
 t=t.replace("applyAppLanguage();\n toast","applyAppLanguage();try{chLabel()}catch(e){}\n toast");
 const inject="<style>button.cropcard{overflow:hidden!important;border-radius:20px!important}button.cropcard img{transform:scale(1.42) translateY(-12%)!important}button.cropp img{clip-path:inset(0 0 20% 0)!important;margin-bottom:-18%!important}html[lang=en] img.heroimg{clip-path:inset(0 38% 0 0)!important}</style><script>(function(){var M=[['رسالة من القلب','A Message from the Heart'],['رسائل صباحية ومسائية','Morning & Evening Messages'],['القرآن الكريم','The Holy Quran'],['المسبحة الإلكترونية','Electronic Tasbih'],['تصميم بطاقة للوالدين','Design a Card for Parents']];var S=[['لمن نحب','./family.webp'],['For Those We Love','./family.webp'],['ذكر','./dhikr.webp'],['ذِكْر','./dhikr.webp'],['Remembrance','./dhikr.webp'],['غرزة','./ghurza.webp'],['Ghurza','./ghurza.webp']];function run(){var en=document.documentElement.lang==='en';var hi=document.querySelector('img');if(hi)hi.classList.add('heroimg');document.querySelectorAll('button').forEach(function(b){var im=b.querySelector('img');if(!im)return;var s=(im.alt||'')+' '+b.textContent;var m=M.find(function(x){return s.includes(x[0])});if(m){b.classList.add(m[0].includes('تصميم')?'cropp':'cropcard');if(!b.dataset.cap){b.dataset.cap=1;var w=document.createElement('div');w.style.cssText='display:flex;flex-direction:column;gap:6px';b.parentNode.insertBefore(w,b);w.appendChild(b);var c=document.createElement('div');c.className='card-cap';c.dataset.ar=m[0];c.dataset.en=m[1];c.style.cssText='font-weight:800;font-size:15px;color:#8a1038;text-align:center';w.appendChild(c)}}var sw=S.find(function(x){return s.includes(x[0])});if(sw&&!m){im.src=sw[1];im.style.clipPath='none';im.style.marginBottom='0'}});document.querySelectorAll('button').forEach(function(b){b.childNodes.forEach(function(n){if(n.nodeType===3){var v=n.textContent;v=v.replace('قسم غرزة','غرزة').replace('Ghurza Crafts','Ghurza');if(en){v=v.replace('ذِكْر','Remembrance').replace('ذكر','Remembrance').replace('غرزة','Ghurza')}else{v=v.replace('Remembrance','ذِكْر').replace('Ghurza','غرزة')}n.textContent=v}})});document.querySelectorAll('.card-cap').forEach(function(c){c.textContent=en?c.dataset.en:c.dataset.ar})}run();setTimeout(run,500);setInterval(run,1000);new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})})();<\/script>";
 if(!t.includes('card-cap'))t=t.replace('</body>',inject+'</body>');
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
