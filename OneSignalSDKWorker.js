importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js"); const CACHE='bir-offline-v36 ';
const CACHE='bir-offline-v41'; self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./adhan.ogg','./family.webp','./dhikr.webp','./ghurza.webp','./hero.webp','./sabahmasa.webp'])).catch(()=>{}))});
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
 t=t.replace("r.onload=()=>finish(r.result)","r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');const s=Math.min(1,800/Math.max(im.width,im.height));c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);finish(c.toDataURL('image/jpeg',.7))};im.onerror=()=>finish(r.result);im.src=r.result}");
 t=t.replace("b.textContent=it.name||''","b.textContent=(document.documentElement.lang==='en'&&it.nameEn)?it.nameEn:(it.name||'')");
 t=t.replace("pp.textContent=it.desc","pp.textContent=(document.documentElement.lang==='en'&&it.descEn)?it.descEn:it.desc");
 t=t.replace("const finish=img=>{items.push({name:name.value.trim(),desc:desc.value.trim(),img:img||''});saveItems();msg.textContent='انضافت القطعة ✓';name.value='';desc.value='';file.value=''}",
 "const finish=async img=>{msg.textContent='عم تترجم وتنضاف…';const tr=async s=>{if(!s)return '';try{const r=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(s.slice(0,450))+'&langpair=ar|en');const j=await r.json();return (j.responseData&&j.responseData.translatedText)||''}catch(e){return ''}};const ne=await tr(name.value.trim());const de=await tr(desc.value.trim());items.push({name:name.value.trim(),desc:desc.value.trim(),nameEn:ne,descEn:de,img:img||''});saveItems();msg.textContent='انضافت القطعة ✓';name.value='';desc.value='';file.value=''}");
 const inject="<style>button.cropcard{overflow:hidden!important;border-radius:20px!important}button.cropcard img{transform:scale(1.42) translateY(-12%)!important}button.fullcard{overflow:hidden!important;border-radius:20px!important}button.fullcard img{transform:none!important;width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}button.cropp{overflow:hidden!important}button.cropp img{clip-path:inset(0 0 20% 0)!important;margin-bottom:-18%!important}.card-cap{position:relative!important;z-index:5!important;background:transparent!important}div:has(>button.cropp)>.card-cap{margin-top:22px!important}img.heroimg{clip-path:none!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important;display:block!important}</style><script>(function(){var M=[['رسالة من القلب','A Message from the Heart'],['رسائل صباحية ومسائية','Morning & Evening Messages'],['القرآن الكريم','The Holy Quran'],['المسبحة الإلكترونية','Electronic Tasbih'],['تصميم بطاقة للوالدين','Design a Card for Parents']];var ID={barSectionBtn:['./family.webp','لمن نحب','For Those We Love'],dhikrSectionBtn:['./dhikr.webp','ذِكْر','Remembrance'],craftSectionBtn:['./ghurza.webp','غرزة','Ghurza']};function run(){var en=document.documentElement.lang==='en';var hi=document.querySelector('img:not(#welcomeSplash img)');if(hi){hi.classList.add('heroimg');if(!hi.src.endsWith('hero.webp'))hi.src='./hero.webp';var p=hi.parentElement;while(p&&p!==document.body){p.style.height='auto';p.style.maxHeight='none';p.style.overflow='visible';p=p.parentElement}}Object.keys(ID).forEach(function(id){var b=document.getElementById(id);if(!b)return;var im=b.querySelector('img');if(im&&!im.src.endsWith(ID[id][0].slice(2)))im.src=ID[id][0];if(im){im.style.clipPath='none';im.style.marginBottom='0';im.style.transform='none'}(function walk(n){n.childNodes.forEach(function(c){if(c.nodeType===3){var x=c.textContent.trim();if(['لمن نحب','For Those We Love','ذكر','ذِكْر','Remembrance','غرزة','Ghurza','قسم غرزة','Ghurza Crafts'].includes(x))c.textContent=c.textContent.replace(x,en?ID[id][2]:ID[id][1])}else if(c.nodeType===1)walk(c)})})(b)});document.querySelectorAll('button').forEach(function(b){if(ID[b.id])return;var im=b.querySelector('img');if(!im)return;var s=(im.alt||'')+' '+b.textContent;var m=M.find(function(x){return s.includes(x[0])});if(m){if(m[0].includes('صباحية')){b.classList.add('fullcard');if(!im.src.endsWith('sabahmasa.webp'))im.src='./sabahmasa.webp'}else b.classList.add(m[0].includes('تصميم')?'cropp':'cropcard');if(!b.dataset.cap){b.dataset.cap=1;var w=document.createElement('div');w.style.cssText='display:flex;flex-direction:column;gap:6px';b.parentNode.insertBefore(w,b);w.appendChild(b);var c=document.createElement('div');c.className='card-cap';c.dataset.ar=m[0];c.dataset.en=m[1];c.style.cssText='font-weight:800;font-size:15px;color:#8a1038;text-align:center';w.appendChild(c)}}});document.querySelectorAll('.card-cap').forEach(function(c){c.textContent=en?c.dataset.en:c.dataset.ar})}run();setTimeout(run,500);setInterval(run,1000);new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})})();<\/script>";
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
