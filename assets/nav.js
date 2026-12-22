/* Shared navigation for every JKB page.
   Include as the first element inside <body>:  <script src="[root]/assets/nav.js"></script>
   Pages call JKBNav.setLang(l) from their own language switcher. */
(function(){
var me=document.currentScript,ROOT=me.src.replace(/assets\/nav\.js.*$/,'');
var HERE=location.href.split('#')[0],ONHOME=HERE===ROOT||HERE===ROOT+'index.html';
var WA='https://wa.me/6281390422590?text=';
var T={
 id:{tag:'Private Umroh · Private Trip',about:'Tentang',umroh:'Umroh',trip:'Private Trip',
  u1:'Private Umroh',u2:'Paket LA',u3:'Kalkulator Umroh Mandiri',u4:'Daftar Hotel',u5:'Transportasi',
  t:{turki:'Turki',jepang:'Jepang',korea:'Korea Selatan',india:'India',rusia:'Rusia'},other:'Negara lain? Tanya aja',
  c1:'Hitung biaya umroh',c2:'Chat WhatsApp',live:'Sekarang di Tanah Suci',open:'Buka menu',close:'Tutup menu',
  wa:'Halo Jejak Kelana Bhumi, saya mau konsultasi soal perjalanan.',wat:'Halo Jejak Kelana Bhumi, saya mau tanya private trip ke negara lain.'},
 en:{tag:'Private Umrah · Private Trips',about:'About',umroh:'Umrah',trip:'Private Trip',
  u1:'Private Umrah',u2:'Land Arrangement',u3:'Self-guided Umrah Calculator',u4:'Hotel List',u5:'Transport',
  t:{turki:'Turkey',jepang:'Japan',korea:'South Korea',india:'India',rusia:'Russia'},other:'Somewhere else? Just ask',
  c1:'Calculate umrah cost',c2:'Chat on WhatsApp',live:'Now in the Holy Land',open:'Open menu',close:'Close menu',
  wa:'Hi Jejak Kelana Bhumi, I\'d like to ask about a trip.',wat:'Hi Jejak Kelana Bhumi, I\'d like to ask about a private trip to another country.'}
};
var TRIPS=['turki','jepang','korea','india','rusia'];
var L='id';try{L=localStorage.getItem('jkb-lang')||'id'}catch(e){}
var h=function(p){return (ONHOME&&p.charAt(0)==='#')?p:ROOT+p};

var css='\
.jn-bg{position:fixed;inset:0;z-index:58;background:rgba(13,12,11,.28);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;pointer-events:none;transition:opacity .5s cubic-bezier(.65,.05,.25,1)}\
.jn-open .jn-bg{opacity:1;pointer-events:auto}\
.jn{position:fixed;z-index:60;top:14px;left:50%;transform:translateX(-50%);width:min(480px,calc(100% - 24px));background:rgba(246,241,234,.86);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);border-radius:18px;box-shadow:0 10px 40px rgba(13,12,11,.10),inset 0 0 0 1px rgba(255,255,255,.55);color:#0d0c0b;font-family:Geist,system-ui,sans-serif;overflow:hidden;transition:box-shadow .4s}\
.jn-open .jn{background:rgba(246,241,234,.96);box-shadow:0 24px 70px rgba(13,12,11,.22)}\
.jn-bar{display:grid;grid-template-columns:auto 1fr auto;align-items:center;height:56px;padding:0 8px 0 18px;gap:12px}\
.jn-logo img{display:block;height:24px;width:auto}\
.jn-tag{text-align:center;font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:#8b837a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.jn-act{display:flex;align-items:center;gap:4px}\
.jn-wa{display:none;width:40px;height:40px;border-radius:12px;place-items:center}\
.jn-wa i,.jn-cta .ldot{width:8px;height:8px;border-radius:50%;background:#25d366;box-shadow:0 0 0 3px rgba(37,211,102,.2);display:inline-block}\
.jn-burger{width:40px;height:40px;border:0;background:none;cursor:pointer;position:relative;border-radius:12px;color:inherit}\
.jn-burger:hover{background:rgba(13,12,11,.05)}\
.jn-burger span{position:absolute;left:12px;right:12px;height:1.5px;background:currentColor;transition:transform .45s cubic-bezier(.65,.05,.25,1),opacity .3s}\
.jn-burger span:nth-child(1){top:15px}.jn-burger span:nth-child(2){top:20px}.jn-burger span:nth-child(3){top:25px}\
.jn-open .jn-burger span:nth-child(1){transform:translateY(5px)}.jn-open .jn-burger span:nth-child(3){transform:translateY(-5px)}\
.jn-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s cubic-bezier(.65,.05,.25,1)}\
.jn-open .jn-panel{grid-template-rows:1fr}\
.jn-in{overflow:hidden;min-height:0}\
.jn-list{list-style:none;margin:0;padding:0;border-top:1px solid rgba(13,12,11,.1)}\
.jn-list>li{border-bottom:1px solid rgba(13,12,11,.1)}\
.jn-row{display:flex;justify-content:space-between;align-items:center;width:100%;padding:15px 22px;font-size:17px;letter-spacing:-.02em;text-decoration:none;color:inherit;background:none;border:0;cursor:pointer;text-align:left;transition:background .25s}\
.jn-row:hover{background:rgba(13,12,11,.035)}\
.jn-row .jn-plus{width:14px;height:14px;position:relative;flex:none}\
.jn-row .jn-plus:before,.jn-row .jn-plus:after{content:"";position:absolute;left:0;right:0;top:6.5px;height:1.5px;background:currentColor;transition:transform .45s cubic-bezier(.65,.05,.25,1)}\
.jn-row .jn-plus:after{transform:rotate(90deg)}\
.jn-acc.on .jn-plus:after{transform:rotate(0)}\
.jn-sub{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.65,.05,.25,1);background:rgba(13,12,11,.03)}\
.jn-acc.on .jn-sub{grid-template-rows:1fr}\
.jn-sub ul{overflow:hidden;min-height:0;list-style:none;margin:0;padding:0}\
.jn-sub li a{display:flex;align-items:center;gap:14px;padding:11px 22px 11px 26px;font-size:14.5px;color:#4d4842;text-decoration:none;border-top:1px solid rgba(13,12,11,.07);transition:color .2s,background .2s}\
.jn-sub li a:before{content:"";width:3px;height:3px;border-radius:50%;background:currentColor;flex:none}\
.jn-sub li a:hover{color:#c98a43;background:rgba(13,12,11,.03)}\
.jn-sub li a.mut{color:#8b837a}\
.jn-foot{padding:14px 14px 14px}\
.jn-cta{display:flex;justify-content:center;align-items:center;gap:10px;height:50px;border-radius:12px;text-decoration:none;font-size:13px;letter-spacing:.12em;text-transform:uppercase;transition:background .25s,border-color .25s}\
.jn-cta.o{border:1px solid rgba(13,12,11,.22);color:#0d0c0b;margin-bottom:8px}\
.jn-cta.o:hover{border-color:#0d0c0b}\
.jn-cta.g{background:#0d0c0b;color:#f6f1ea}\
.jn-cta.g:hover{background:#2a2622}\
.jn-meta{display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding:0 6px;font-size:12px;color:#8b837a}\
.jn-lang{display:flex;gap:2px;background:rgba(13,12,11,.06);border-radius:999px;padding:3px}\
.jn-lang button{border:0;background:none;padding:5px 10px;border-radius:999px;font-size:11.5px;color:#8b837a;cursor:pointer;font-family:inherit}\
.jn-lang button.on{background:#fff;color:#0d0c0b;box-shadow:0 1px 3px rgba(0,0,0,.08)}\
.jn-live{position:fixed;z-index:59;top:14px;right:24px;width:200px;background:#0d0c0b;color:#f3e8d8;border-radius:16px;overflow:hidden;opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .5s .1s,transform .6s .1s cubic-bezier(.65,.05,.25,1);font-family:Geist,system-ui,sans-serif}\
.jn-open .jn-live{opacity:1;transform:none}\
.jn-live img{display:block;width:100%;height:200px;object-fit:cover}\
.jn-live div{padding:14px 16px 16px}\
.jn-live small{display:block;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:rgba(243,232,216,.5);margin-bottom:8px}\
.jn-live p{margin:0;display:flex;justify-content:space-between;font-size:14px;font-variant-numeric:tabular-nums}\
.jn-live p+p{margin-top:4px}\
.jn-live b{font-weight:400;color:rgba(243,232,216,.7)}\
.jn-ext{position:fixed;z-index:57;top:14px;right:24px;display:inline-flex;align-items:center;gap:10px;height:56px;padding:0 20px;border-radius:18px;background:rgba(246,241,234,.86);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 10px 40px rgba(13,12,11,.10),inset 0 0 0 1px rgba(255,255,255,.55);color:#0d0c0b;text-decoration:none;font:12px Geist,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;transition:opacity .3s}\
.jn-ext i{width:8px;height:8px;border-radius:50%;background:#25d366;box-shadow:0 0 0 3px rgba(37,211,102,.2)}\
.jn-open .jn-ext{opacity:0;pointer-events:none}\
@media(max-width:1100px){.jn-live{display:none}}@media(max-width:1180px){.jn-ext{display:none}.jn-wa{display:grid}}@media(min-width:1181px){.jn-wa{display:none!important}}\
@media(max-width:640px){.jn-tag{display:none}.jn-bar{grid-template-columns:auto 1fr auto}.jn-act{grid-column:3}.jn-wa{display:grid}.jn-logo img{height:20px}\
 .jn-in{max-height:calc(100dvh - 90px);overflow-y:auto}}\
body.jn-open{overflow:hidden}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function sub(items){return '<div class="jn-sub"><ul>'+items.map(function(x){return '<li><a href="'+x[1]+'"'+(x[2]?' class="mut" target="_blank" rel="noopener"':'')+' data-n="'+x[0]+'"></a></li>'}).join('')+'</ul></div>'}
var html='<div class="jn-bg" id="jnBg"></div>'+
'<header class="jn" id="nav">'+
 '<div class="jn-bar"><a class="jn-logo" href="'+h('#top')+'" aria-label="Jejak Kelana Bhumi"><img src="'+ROOT+'img/logo/jkb-h-dark.png" alt="Jejak Kelana Bhumi" width="720" height="102"></a>'+
 '<span class="jn-tag" data-n="tag"></span>'+
 '<div class="jn-act"><a class="jn-wa" id="jnWa" href="#" target="_blank" rel="noopener" aria-label="WhatsApp"><i></i></a><button class="jn-burger" id="jnBtn" type="button" aria-expanded="false" aria-controls="jnPanel"><span></span><span></span><span></span></button></div></div>'+
 '<div class="jn-panel" id="jnPanel"><div class="jn-in">'+
  '<ul class="jn-list">'+
   '<li><a class="jn-row" href="'+h('#about')+'"><span data-n="about"></span></a></li>'+
   '<li class="jn-acc"><button class="jn-row" type="button" aria-expanded="false"><span data-n="umroh"></span><i class="jn-plus"></i></button>'+
     sub([['u1',h('#umroh')],['u2',ROOT+'la/'],['u3',ROOT+'umroh-mandiri/'],['u4',ROOT+'umroh-mandiri/#hotel'],['u5',ROOT+'umroh-mandiri/#transport']])+'</li>'+
   '<li class="jn-acc"><button class="jn-row" type="button" aria-expanded="false"><span data-n="trip"></span><i class="jn-plus"></i></button>'+
     sub(TRIPS.map(function(k){return ['t.'+k,h('#trip-'+k)]}).concat([['other','#',1]]))+'</li>'+
  '</ul>'+
  '<div class="jn-foot"><a class="jn-cta o" href="'+ROOT+'umroh-mandiri/" data-n="c1"></a><a class="jn-cta g" id="jnWa2" href="#" target="_blank" rel="noopener"><i class="ldot"></i><span data-n="c2"></span></a>'+
  '<div class="jn-meta"><span>SK PPIU 30052300262660003</span><div class="jn-lang" role="group" aria-label="Bahasa / Language"><button type="button" data-l="id">ID</button><button type="button" data-l="en">EN</button></div></div></div>'+
 '</div></div>'+
'</header>'+
'<a class="jn-ext" id="jnWa3" href="#" target="_blank" rel="noopener"><i></i><span>WhatsApp</span></a>'+
'<aside class="jn-live" aria-hidden="true"><img src="'+ROOT+'img/umroh/IMG_7129.jpg" alt=""><div><small data-n="live"></small><p><b>Makkah</b><span class="jnT">--:--</span></p><p><b>Madinah</b><span class="jnT">--:--</span></p></div></aside>';
me.insertAdjacentHTML('afterend',html);

var nav=document.getElementById('nav'),btn=document.getElementById('jnBtn');
function setOpen(o){document.body.classList.toggle('jn-open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',T[L][o?'close':'open']);if(o)tick()}
btn.addEventListener('click',function(){setOpen(!document.body.classList.contains('jn-open'))});
document.getElementById('jnBg').addEventListener('click',function(){setOpen(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false)});
nav.querySelectorAll('.jn-acc>button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,on=!li.classList.contains('on');nav.querySelectorAll('.jn-acc').forEach(function(x){x.classList.remove('on');x.firstChild.setAttribute('aria-expanded','false')});li.classList.toggle('on',on);b.setAttribute('aria-expanded',on)})});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOpen(false)})});
nav.querySelectorAll('.jn-lang button').forEach(function(b){b.addEventListener('click',function(){var l=b.dataset.l;if(window.JKBPageLang)window.JKBPageLang(l);else{try{localStorage.setItem('jkb-lang',l)}catch(e){}setLang(l)}})});
function tick(){var t;try{t=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())}catch(e){t='--:--'}document.querySelectorAll('.jnT').forEach(function(s){s.textContent=t})}
setInterval(tick,20000);

function setLang(l){L=l;var d=T[l];
 document.querySelectorAll('[data-n]').forEach(function(el){var k=el.dataset.n,v=k.indexOf('t.')===0?d.t[k.slice(2)]:d[k];if(v)el.textContent=v});
 document.querySelectorAll('.jn-lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l)});
 var g=WA+encodeURIComponent(d.wa);document.getElementById('jnWa').href=g;document.getElementById('jnWa2').href=g;document.getElementById('jnWa3').href=g;
 nav.querySelector('a.mut').href=WA+encodeURIComponent(d.wat);
 btn.setAttribute('aria-label',d[document.body.classList.contains('jn-open')?'close':'open']);
}
window.JKBNav={setLang:setLang,close:function(){setOpen(false)}};
setLang(L);
})();
