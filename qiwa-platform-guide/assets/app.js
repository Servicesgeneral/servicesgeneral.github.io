function toggleDark(){var d=document.documentElement.classList.toggle('dark');try{localStorage.theme=d?'dark':'light'}catch(e){}}
function toggleMenu(){var n=document.getElementById('mainnav');if(!n)return;var o=n.classList.toggle('open');
 var b=document.getElementById('menuBtn');if(b)b.setAttribute('aria-expanded',o?'true':'false');
 var sc=document.getElementById('scrim');if(sc)sc.classList.toggle('show',o)}
function closeMenu(){var n=document.getElementById('mainnav');if(n)n.classList.remove('open');
 var b=document.getElementById('menuBtn');if(b)b.setAttribute('aria-expanded','false');
 var sc=document.getElementById('scrim');if(sc)sc.classList.remove('show')}
function saveLang(l){try{localStorage.qiwaLang=l}catch(e){}}
try{if(localStorage.theme=='dark')document.documentElement.classList.add('dark')}catch(e){}
function closeAllSearch(){document.querySelectorAll('.sugg').forEach(function(b){b.innerHTML=''})}
document.addEventListener('DOMContentLoaded',function(){
 try{if(!localStorage.cookieChoice){var c=document.getElementById('cookie');if(c)c.classList.add('show')}}catch(e){}
 document.addEventListener('click',function(e){if(!e.target.closest('.searchbox'))closeAllSearch()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAllSearch();closeMenu()}});
});
function cookieChoice(v){try{localStorage.cookieChoice=v}catch(e){}var c=document.getElementById('cookie');if(c)c.classList.remove('show')}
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
 var t=clone.textContent.trim();if(!t)return;
 var done=function(){
  el.querySelectorAll('.copy-ok').forEach(function(n){n.remove()});
  var badge=document.createElement('span');
  badge.className='copy-ok';
  badge.textContent=lang()==='ar'?'تم النسخ ✓':'Copied ✓';
  el.appendChild(badge);
  if(_copyTimers[id])clearTimeout(_copyTimers[id]);
  _copyTimers[id]=setTimeout(function(){badge.remove()},1800);
 };
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){})}
 else{done()}
}
function sharePage(){if(navigator.share)navigator.share({title:document.title,url:location.href}).catch(function(){});
 else if(navigator.clipboard)navigator.clipboard.writeText(location.href)}
function calcEOS(){var w=num('eosW'),y=num('eosY'),rEl=document.getElementById('eosR'),r=rEl?rEl.value:'full';
 if(!(w>0)||!(y>=0)||y>60)return invalid('eosOut',MSG[lang()]);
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
 var rate=y>=5?30:21;document.getElementById('lOut').textContent=fmt(rate*m/12)+' '+(lang()=='ar'?'يوم':'days')}
function calcOT(){var w=num('oW'),b=num('oB'),h=num('oH');if(!(w>0)||!(b>=0)||!(h>=0)||b>w||h>400)return invalid('oOut',MSG[lang()]);
 document.getElementById('oOut').textContent=fmt(h*(w+0.5*b)/240)+' '+(lang()=='ar'?'ريال':'SAR')}
var UQ=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric',timeZone:'UTC'});
function hijriParts(date){var p={};UQ.formatToParts(date).forEach(function(x){p[x.type]=parseInt(x.value,10)});return p}
function convG2H(){var v=document.getElementById('dIn').value;if(!v)return invalid('dOut',MSG[lang()]);
 var dt=new Date(v+'T12:00:00Z');if(isNaN(dt))return invalid('dOut',MSG[lang()]);
 var p=hijriParts(dt);
 document.getElementById('dOut').textContent=p.year+'/'+p.month+'/'+p.day+' '+(lang()=='ar'?'هـ (أم القرى)':'AH (Umm al-Qura)')}
function convH2G(){var y=num('hY'),m=num('hM'),d=num('hD');
 if(!Number.isInteger(y)||!Number.isInteger(m)||!Number.isInteger(d)||!(y>=1300&&y<=1600)||!(m>=1&&m<=12)||!(d>=1&&d<=30))return invalid('dOut2',MSG[lang()]);
 var target=y*10000+m*100+d, lo=Date.UTC(622,6,16), hi=Date.UTC(2100,0,1), found=null;
 while(lo<=hi){var mid=lo+Math.floor((hi-lo)/2/864e5)*864e5;var p=hijriParts(new Date(mid));var cur=p.year*10000+p.month*100+p.day;
  if(cur===target){found=mid;break} if(cur<target)lo=mid+864e5;else hi=mid-864e5}
 if(found===null)return invalid('dOut2',lang()=='ar'?'هذا التاريخ الهجري غير موجود في تقويم أم القرى.':'This Hijri date does not exist in Umm al-Qura.');
 document.getElementById('dOut2').textContent=new Date(found).toISOString().slice(0,10)+' '+(lang()=='ar'?'م':'CE')}
var SYN={'كفاله':'نقل الكفالة','كفيل':'نقل','راتب':'مكافأة نهاية الخدمة','عقد':'عقود','رخصه':'رخصة','دخول':'تسجيل الدخول','استقاله':'الاستقالة','اجازه':'إجازة','اضافي':'عمل إضافي','تاشيره':'تأشيرات','نطاق':'نطاقات','مهنه':'تغيير المهنة','رسوم':'الرسوم','sponsorship':'transfer','salary':'end of service','permit':'work permit','login':'sign in','leave':'annual leave','overtime':'overtime'};
async function loadIdx(){var L=lang();
 if(window._idxLang===L&&window._idx)return window._idx;
 try{
  var raw=await(await fetch('/qiwa-platform-guide/'+L+'/search-index.json')).json();
  window._idx=raw.map(function(x){return {t:x.t,u:x.u,s:x.s,x:x.x,_n:normAr(x.t+' '+x.x+' '+x.s)}});
 }catch(e){window._idx=[]}
 window._idxLang=L;return window._idx}
async function siteSearch(input,boxId){var rawQ=input.value.trim();var q=normAr(rawQ);var box=document.getElementById(boxId);if(!box)return;
 if(q.length<2){box.innerHTML='';return}
 var idx=await loadIdx();var terms=[q];
 Object.keys(SYN).forEach(function(k){var nk=normAr(k);if(q.includes(nk))terms.push(normAr(SYN[k]))});
 var hits=idx.filter(function(x){return terms.some(function(t){return x._n.includes(t)})}).slice(0,8);
 box.innerHTML=hits.length?hits.map(function(x){return '<a href="'+esc(x.u)+'"><strong>'+esc(x.t)+'</strong> <span class="meta">'+esc(x.s)+'</span></a>'}).join('')
  :'<a class="nohit" href="javascript:void(0)">'+(lang()=='ar'?'لا نتائج مطابقة. جرّب: نقل الكفالة، عقد، رخصة.':'No matches. Try: transfer, contract, permit.')+'</a>'}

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
    :target{scroll-margin-top:145px}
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
