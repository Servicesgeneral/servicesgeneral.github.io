function toggleDark(){var d=document.documentElement.classList.toggle('dark');try{localStorage.theme=d?'dark':'light'}catch(e){}}
function toggleMenu(){var n=document.getElementById('mainnav');if(!n)return;var o=n.classList.toggle('open');
 var b=document.getElementById('menuBtn');if(b)b.setAttribute('aria-expanded',o?'true':'false');
 var sc=document.getElementById('scrim');if(sc)sc.classList.toggle('show',o);if(o)n.querySelector('button').focus()}
function closeMenu(){var n=document.getElementById('mainnav');if(n&&n.classList.contains('open')){n.classList.remove('open');document.getElementById('menuBtn').focus()};
 var b=document.getElementById('menuBtn');if(b)b.setAttribute('aria-expanded','false');
 var sc=document.getElementById('scrim');if(sc)sc.classList.remove('show')}
function saveLang(l){try{localStorage.qiwaLang=l}catch(e){}}
try{if(localStorage.theme=='dark')document.documentElement.classList.add('dark')}catch(e){}
function closeAllSearch(){searchId++;document.querySelectorAll('.sugg').forEach(function(b){b.innerHTML=''})}
document.addEventListener('DOMContentLoaded',function(){
 try{if(!localStorage.qiwaPrivacy28){var c=document.getElementById('cookie');if(c)c.classList.add('show')}}catch(e){}
 document.addEventListener('click',function(e){if(!e.target.closest('.searchbox'))closeAllSearch()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAllSearch();closeMenu()}});
});
function cookieChoice(v){try{localStorage.qiwaPrivacy28=v}catch(e){}var c=document.getElementById('cookie');if(c)c.classList.remove('show')}
function fmt(n){return n.toLocaleString('en-US',{maximumFractionDigits:2})}
function num(id){var el=document.getElementById(id);return el?parseFloat(el.value):NaN}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function normAr(s){return String(s||'').toLowerCase()
 .replace(/[\u064B-\u065F\u0670\u0640]/g,'')
 .replace(/[أإآٱ]/g,'ا')
 .replace(/ة/g,'ه')
 .replace(/ى/g,'ي')
 .replace(/\s+/g,' ')
 .trim()}
function invalid(out,msg){var el=document.getElementById(out);if(el)el.innerHTML='<span class="err">'+esc(msg)+'</span>';return true}
var MSG={ar:'أدخل قيمًا صحيحة غير سالبة ومنطقية.',en:'Enter valid, logical, non-negative values.'};
function lang(){return document.documentElement.lang==='en'?'en':'ar'}
var _copyTimers={};
function copyResult(id){
 var el=document.getElementById(id);if(!el||el.querySelector('.err'))return;
 var clone=el.cloneNode(true);
 clone.querySelectorAll('.copy-ok').forEach(function(n){n.remove()});
 var t=clone.textContent.trim();if(!t||t==='—')return;
 const fail=()=>{const range=document.createRange();range.selectNodeContents(el);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);window.alert(lang()==='ar'?'تعذر النسخ التلقائي. انسخ النتيجة المحددة يدويًا.':'Copy failed. Copy the selected text manually.');};
 var done=function(){
  el.querySelectorAll('.copy-ok').forEach(function(n){n.remove()});
  var badge=document.createElement('span');
  badge.className='copy-ok';
  badge.textContent=lang()==='ar'?'تم النسخ ✓':'Copied ✓';
  el.appendChild(badge);
  if(_copyTimers[id])clearTimeout(_copyTimers[id]);
  _copyTimers[id]=setTimeout(function(){badge.remove()},1800);
 };
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fail)}
 else{fail()}
}
function sharePage(){if(navigator.share)navigator.share({title:document.title,url:location.href}).catch(function(){});
 else if(navigator.clipboard)navigator.clipboard.writeText(location.href)}
function calcEOS(){var w=num('eosW'),y=num('eosY'),rEl=document.getElementById('eosR'),r=rEl?rEl.value:'full';
 if(!(w>0)||!(y>=0)||y>60)return invalid('eosOut',MSG[lang()]);
 if(r==='review')return invalid('eosOut',lang()==='ar'?'توقف التقدير. راجع سبب انتهاء العقد والاستثناءات في نظام العمل قبل حساب الاستحقاق.':'Check the termination reason and statutory exceptions before estimating your entitlement.');
 var full=w*(0.5*Math.min(y,5)+Math.max(y-5,0));
 var p=r=='resign'?(y<2?0:y<=5?1/3:y<10?2/3:1):1;
 document.getElementById('eosOut').textContent=fmt(full*p)+' '+(lang()=='ar'?'ريال':'SAR')}
function calcContract(){var a=new Date(document.getElementById('cStart').value),b=new Date(document.getElementById('cEnd').value);
 if(isNaN(a)||isNaN(b)||b<a)return invalid('cOut',MSG[lang()]);
 var days=Math.round((b-a)/864e5);
 document.getElementById('cOut').textContent=days+' '+(lang()=='ar'?'يومًا ('+fmt(days/30.44)+' شهرًا تقريبًا)':'days (~'+fmt(days/30.44)+' months)')}
function calcNotice(){var w=num('nW'),d=num('nD');if(!(w>0)||!(d>=0)||d>365)return invalid('nOut',MSG[lang()]);
 document.getElementById('nOut').textContent=fmt(w/30*d)+' '+(lang()=='ar'?'ريال':'SAR')}
function calcLeave(){var m=num('lM'),y=num('lY');if(!(m>=0&&m<=12)||!(y>=0)||y>60)return invalid('lOut',MSG[lang()]);
 var rate=y>=5?30:21;document.getElementById('lOut').textContent=fmt(rate*m/12)+' '+(lang()=='ar'?'يومًا':'days')}
function calcOT(){var w=num('oW'),b=num('oB'),h=num('oH');if(!(w>0)||!(b>=0)||!(h>=0)||b>w||h>400)return invalid('oOut',MSG[lang()]);
 document.getElementById('oOut').textContent=fmt(h*(w+0.5*b)/240)+' '+(lang()=='ar'?'ريال':'SAR')}
var UQ=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric',timeZone:'UTC'});
function hijriParts(date){var p={};UQ.formatToParts(date).forEach(function(x){p[x.type]=parseInt(x.value,10)});return p}
function convG2H(){var v=document.getElementById('dIn').value;if(!v)return invalid('dOut',MSG[lang()]);
 var dt=new Date(v+'T12:00:00Z');if(isNaN(dt))return invalid('dOut',MSG[lang()]);
 var p=hijriParts(dt);if(p.year<1300||p.year>1600)return invalid("dOut",lang()==="ar"?"النطاق المدعوم من 1300 إلى 1600 هـ":"Supported range: 1300–1600 AH");
 document.getElementById('dOut').textContent=p.year+'/'+p.month+'/'+p.day+' '+(lang()=='ar'?'هـ (أم القرى)':'AH (Umm al-Qura)')}
function convH2G(){var y=num('hY'),m=num('hM'),d=num('hD');
 if(!Number.isInteger(y)||!Number.isInteger(m)||!Number.isInteger(d)||!(y>=1300&&y<=1600)||!(m>=1&&m<=12)||!(d>=1&&d<=30))return invalid('dOut2',MSG[lang()]);
 var target=y*10000+m*100+d, lo=Date.UTC(622,6,16), hi=Date.UTC(2200,0,1), found=null;
 while(lo<=hi){var mid=lo+Math.floor((hi-lo)/2/864e5)*864e5;var p=hijriParts(new Date(mid));var cur=p.year*10000+p.month*100+p.day;
  if(cur===target){found=mid;break} if(cur<target)lo=mid+864e5;else hi=mid-864e5}
 if(found===null)return invalid('dOut2',lang()=='ar'?'هذا التاريخ الهجري غير موجود في تقويم أم القرى.':'This Hijri date does not exist in Umm al-Qura.');
 document.getElementById('dOut2').textContent=new Date(found).toISOString().slice(0,10)+' '+(lang()=='ar'?'م':'CE')}
let pendingIndex;
async function loadIdx(){
 const L=lang();
 if(!pendingIndex)pendingIndex=fetch('/qiwa-platform-guide/'+L+'/search-index.json?v=28d')
 .then(r=>{if(!r.ok)throw Error();return r.json()})
 .then(list=>list.filter(x=>x.u.startsWith('/qiwa-platform-guide/'+L+'/')).map(x=>({...x,title:cleanQuery(x.t),body:cleanQuery(x.x+' '+x.s)})))
 .catch(()=>{pendingIndex=null;return null});
 return pendingIndex;
}
function cleanQuery(s){
 return normAr(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').map(w=>w.length>4?w.replace(/^ال/,''):w).join(' ');
}
let searchId=0;
async function siteSearch(input,boxId){
 const id=++searchId,box=document.getElementById(boxId),q=cleanQuery(input.value);
 box.replaceChildren();
 if(q.length<2)return;
 const list=await loadIdx();
 if(id!==searchId)return;
 const message=s=>{const p=document.createElement('div');p.className='search-message';p.textContent=s;box.append(p)};
 if(!list)return message(lang()==='ar'?'تعذر تحميل البحث. تحقق من الاتصال وأعد المحاولة.':'Search could not load. Check your connection and retry.');
 const alias={'تعريف بالراتب':'شهادة الراتب','تسجيل دخول':'تسجيل الدخول للأفراد','transfer':'employee transfer','تعريف براتب':'شهادة الراتب','تعريف راتب':'شهادة الراتب','راتب':'شهادة الراتب','كفاله':'نقل الكفالة','نقل كفيل':'نقل الكفالة','كفيل':'نقل الكفالة','رخصه':'رخصة العمل','salary':'salary certificate','sponsorship':'employee transfer','sign in':'login','نهايه خدمه':'مكافأة نهاية الخدمة'};
 const query=cleanQuery(alias[q]||q);
 const words=query.split(' ').filter(w=>!['كيف','من','في','علي','عن','the','on','to','qiwa','قوي'].includes(w));
 const tokens=words.length?words:query.split(' ');
 const score=x=>{
  const t=x.title,all=t+' '+x.body;
  const n=tokens.filter(w=>t.includes(w)).length;
  if(t===query)return 1000;
  if(t.startsWith(query))return 900;
  if(t.includes(query))return 800;
  if(n===tokens.length)return 700;
  if(tokens.every(w=>all.includes(w)))return 300+50*n;
  return 0;
 };
 const hits=list.map(x=>[x,score(x)]).filter(pair=>pair[1]).sort((a,b)=>b[1]-a[1]).slice(0,8);
 if(!hits.length)return message(lang()==='ar'?'لا نتائج. جرّب عبارة أقصر مثل عقد أو رخصة.':'No matches. Try contract or permit.');
 for(const [x] of hits){
  const a=document.createElement('a'),title=document.createElement('strong'),category=document.createElement('span');
  title.textContent=x.t;category.textContent=x.s;category.className='meta';a.href=x.u;a.append(title,category);box.append(a);
 }
}
;(function makkahClock(){
  const header=document.querySelector('header');
  if(!header || document.getElementById('makkah-clock')) return;
  const ar=lang()==='ar';
  const format=options=>new Intl.DateTimeFormat(ar?'ar-SA':'en-GB',{
    timeZone:'Asia/Riyadh',numberingSystem:'latn',...options
  });
  const time=format({hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h12'});
  const date={year:'numeric',month:'long',day:'numeric'};
  const solar=format({...date,calendar:'gregory',weekday:'long'});
  const lunar=format({...date,calendar:'islamic-umalqura',era:'short'});
  const style=document.createElement('style');
  style.textContent=`
    #makkah-clock{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;
      gap:3px 18px;padding:6px 8px;background:linear-gradient(110deg,#063640,#00616a);
      color:white;font-size:14px;line-height:1.5;font-weight:500}
    #makkah-clock strong{display:flex;align-items:center;gap:8px}
    #makkah-clock time{color:#9affe1;font:700 15px/1.4 Arial,sans-serif;font-variant-numeric:tabular-nums}
    #makkah-clock span{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:0 9px}
    #makkah-clock bdi+bdi{border-inline-start:1px solid #ffffff66;padding-inline-start:9px}
    :target{scroll-margin-top:var(--head-gap,215px)}
    @media(max-width:680px){#makkah-clock{font-size:13px;gap:2px;padding:4px}
      #makkah-clock strong{width:100%;justify-content:center;font-size:14px}}
    @media print{#makkah-clock{display:none}}`;
  document.head.append(style);
  const bar=document.createElement('div');
  bar.id='makkah-clock';
  bar.innerHTML='<strong><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#9affe1" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="10" r="8.5"/><path d="M10 5v5l3 2"/></svg>'+
    (ar?'توقيت مكة المكرمة':'Makkah time')+
    '<time dir="ltr" aria-live="off"></time></strong><span><bdi></bdi><bdi></bdi></span>';
  const clock=bar.querySelector('time');
  const [gregorian,hijri]=bar.querySelectorAll('bdi');
  let timer;
  function tick(){
    clearTimeout(timer);
    const now=new Date();
    clock.textContent=time.format(now);
    clock.dateTime=now.toISOString();
    const day=solar.format(now)+(ar?' م':'');
    if(gregorian.textContent!==day){
      gregorian.textContent=day;
      hijri.textContent=lunar.format(now);
    }
    if(!document.hidden) timer=setTimeout(tick,1000-now.getMilliseconds());
  }
  tick();
  header.prepend(bar);
  document.addEventListener('visibilitychange',tick);
  window.addEventListener('pageshow',tick);
})();

;(function compactDisclaimer(){
  const note=document.querySelector('header + div.disc');
  if(!note) return;
  const details=document.createElement('details');
  details.className='disc';
  const summary=document.createElement('summary');
  summary.textContent=lang()==='en'?'Independent, unofficial guide':'دليل مستقل وغير رسمي';
  note.replaceWith(details);
  note.classList.remove('disc');
  details.append(summary,note);
})();

;(function(){
 const head=document.querySelector('header'),nav=document.getElementById('mainnav');
 if(head&&window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--head-gap',(head.offsetHeight+12)+'px')).observe(head);
 if(!nav)return;
 const narrow=matchMedia('(max-width:1023px)');
 narrow.addEventListener('change',closeMenu);
 document.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||!narrow.matches||!nav.classList.contains('open'))return;
  const items=nav.querySelectorAll('button,a[href]'),first=items[0],last=items[items.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 });
})();
function _flashStatus(id,msg,cls){var el=document.getElementById(id);if(!el)return;el.className='c-status '+(cls||'');el.textContent=msg}
function _buildContactText(){
 var name=(document.getElementById('cfName')||{}).value||'';
 var email=(document.getElementById('cfEmail')||{}).value||'';
 var subj=(document.getElementById('cfSubject')||{}).value||'';
 var msg=(document.getElementById('cfMessage')||{}).value||'';
 name=name.trim();email=email.trim();subj=subj.trim();msg=msg.trim();
 var ar=lang()==='ar';
 var subject=(ar?'[شرح منصة قوى] ':'[Qiwa Platform Guide] ')+subj+(name?' — '+name:'');
 var body=(ar?'الاسم: ':'Name: ')+name+'\n'+(ar?'البريد الإلكتروني: ':'Email: ')+email+'\n'+(ar?'الموضوع: ':'Subject: ')+subj+'\n\n'+msg;
 return {name:name,email:email,subj:subj,msg:msg,subject:subject,body:body};
}
function sendContact(e){
 if(e&&e.preventDefault)e.preventDefault();
 var ar=lang()==='ar';
 var d=_buildContactText();
 var to='abdalkader769@gmail.com';
 var emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email);
 if(!d.name||!emailOk||!d.msg||d.msg.length<10){
  _flashStatus('cfStatus',ar?'يرجى كتابة الاسم وبريد إلكتروني صحيح ورسالة لا تقل عن 10 أحرف.':'Please enter your name, a valid email address, and a message (at least 10 characters).','err');
  return false;
 }
 var mailto='mailto:'+to+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.body);
 _flashStatus('cfStatus',ar?'تم تجهيز رسالتك وفتح تطبيق البريد. إذا لم يفتح تلقائياً اضغط «نسخ نص الرسالة» وأرسلها إلى '+to:'Your message is ready and your mail app is opening. If it did not open, click "Copy message" and send it to '+to,'ok');
 window.location.href=mailto;
 return false;
}
function copyContactDraft(){
 var ar=lang()==='ar';
 var d=_buildContactText();
 if(!d.msg){_flashStatus('cfStatus',ar?'اكتب رسالتك أولاً قبل النسخ.':'Write your message first before copying.','err');return}
 var full=(ar?'إلى: ':'To: ')+'abdalkader769@gmail.com\n'+(ar?'العنوان: ':'Subject: ')+d.subject+'\n\n'+d.body;
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(full).then(function(){_flashStatus('cfStatus',ar?'تم نسخ الرسالة كاملة ✓ يمكنك لصقها وإرسالها عبر بريدك.':'Full message copied ✓ Paste and send it from your email app.','ok')},function(){});
 }
}
function copyEmailAddr(addr,statusId){
 var ar=lang()==='ar';
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(addr).then(function(){_flashStatus(statusId,ar?'تم نسخ البريد الإلكتروني ✓':'Email address copied ✓','ok')},function(){});
 }
}
