/* Shared footer + sliding tabs for every JKB page.
   Put where the footer goes, after nav.js:  <script src="[root]/assets/ui.js" data-page="home|la|calc"></script>
   Tabs: <div class="tt"> with <button>s, the page puts .on on the active one and the line slides to it. */
(function(){
var me=document.currentScript,ROOT=me.src.replace(/assets\/ui\.js.*$/,''),PAGE=me.dataset.page||'home';
var HERE=location.href.split('#')[0],ONHOME=HERE===ROOT||HERE===ROOT+'index.html';
var h=function(p){return ONHOME?p:ROOT+p};
var WA='https://wa.me/6281390422590?text=';
var T={
 id:{contact:'Kontak',big:{home:'Yuk, <em>ngobrol</em>',la:'Cek <em>tanggalnya</em>',calc:'Kunci <em>kamarnya</em>'},
  intro:'Umroh dan perjalanan ke luar negeri, diurus dari awal sampai pulang. Setiap pesan dibalas langsung sama tim kami.',
  official:'Resmi',explore:'Jelajahi',about:'Tentang',umroh:'Umroh',la:'Paket LA',calc:'Kalkulator',trip:'Private Trip',gal:'Galeri',cta:'Chat WhatsApp',
  photo:'Foto: dokumentasi Jejak Kelana Bhumi & Pexels',
  wa:{home:'Halo Jejak Kelana Bhumi, saya mau konsultasi soal perjalanan.',la:'Halo Jejak Kelana Bhumi, saya mau tanya soal paket LA.',calc:'Halo Jejak Kelana Bhumi, saya mau tanya soal umroh mandiri.'}},
 en:{contact:'Contact',big:{home:'Let’s <em>talk</em>',la:'Check your <em>dates</em>',calc:'Lock your <em>room</em>'},
  intro:'Umrah and trips abroad, looked after from the first chat until you are home. Our team answers every message.',
  official:'Licensed',explore:'Explore',about:'About',umroh:'Umrah',la:'Land Arrangement',calc:'Calculator',trip:'Private Trip',gal:'Gallery',cta:'Chat on WhatsApp',
  photo:'Photos: Jejak Kelana Bhumi & Pexels',
  wa:{home:'Hi Jejak Kelana Bhumi, I\'d like to ask about a trip.',la:'Hi Jejak Kelana Bhumi, I\'d like to ask about the Land Arrangement.',calc:'Hi Jejak Kelana Bhumi, I\'d like to ask about a self-guided umrah.'}}
};
var css='\
.ft{position:relative;overflow:hidden;isolation:isolate;background:#141210;color:#e9e1d5;font-family:Geist,system-ui,sans-serif}\
.ft a{text-decoration:none;color:inherit}\
.ft-bg{position:absolute;inset:-60px;z-index:-1}\
.ft-bg img{display:block;width:100%;height:100%;object-fit:cover;filter:blur(38px) saturate(.8) brightness(.6);transform:scale(1.1)}\
.ft-bg:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgba(14,12,10,.93) 0%,rgba(14,12,10,.74) 45%,rgba(14,12,10,.4) 100%),linear-gradient(0deg,rgba(14,12,10,.9),transparent 45%)}\
.ft-in{max-width:1240px;margin:0 auto;padding:clamp(88px,10vw,140px) 32px 36px}\
.ft-lab{font-size:11.5px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:#cfc5b6;margin:0 0 20px}\
.ft-head{display:flex;justify-content:space-between;align-items:flex-end;gap:36px 60px;flex-wrap:wrap;padding-bottom:clamp(48px,6vw,80px);border-bottom:1px solid rgba(255,255,255,.16)}\
.ft-big{display:inline-flex;align-items:flex-start;gap:.2em;font-size:clamp(42px,8vw,112px);line-height:1;font-weight:500;letter-spacing:-.05em;color:#fff!important}\
.ft-big em{font-style:normal;color:#e2a65c}\
.ft-big svg{width:.4em;height:.4em;margin-top:.14em;flex:none;transition:transform .4s cubic-bezier(.65,.05,.25,1)}\
.ft-big:hover svg{transform:translate(6px,-6px)}\
.ft-intro{max-width:38ch;margin:0 0 8px;font-size:17px;line-height:1.6;color:rgba(233,225,213,.74)}\
.ft-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:44px 32px;padding:clamp(44px,5vw,64px) 0;border-bottom:1px solid rgba(255,255,255,.16)}\
.ft-v{display:block;margin:0;font-size:15.5px;line-height:1.95;color:rgba(233,225,213,.84)}\
.ft a.ft-v{width:max-content;max-width:100%;transition:color .2s}\
.ft a.ft-v:hover{color:#e2a65c}\
.ft-two{display:grid;grid-template-columns:auto auto;justify-content:start;gap:0 36px}\
.ft-sis{display:block;height:34px;width:auto;margin-top:16px;background:#fff;border-radius:6px;padding:5px 8px}\
.ft-pill{display:inline-flex;align-items:center;gap:12px;min-height:54px;padding:0 28px;border:1px solid rgba(255,255,255,.7);border-radius:999px;color:#fff;font-size:15px;transition:background .3s,color .3s}\
.ft-pill:hover{background:#fff;color:#0d0c0b}\
.ft-pill i{width:8px;height:8px;border-radius:50%;background:#25d366;box-shadow:0 0 0 3px rgba(37,211,102,.2)}\
.ft-bar{display:flex;justify-content:space-between;align-items:center;gap:20px 32px;flex-wrap:wrap;padding-top:30px;font-size:13px;color:rgba(233,225,213,.6)}\
.ft-bar img{display:block;height:34px;width:auto}\
.ft-bar p{margin:0;text-align:right}\
@media(max-width:900px){.ft-cols{grid-template-columns:1fr 1fr}.ft-cta{grid-column:1/-1}}\
@media(max-width:640px){.ft-in{padding-left:22px;padding-right:22px;padding-bottom:104px}.ft-cols{grid-template-columns:1fr}.ft-bar p{text-align:left}.ft-pill{width:100%;justify-content:center}}\
.tt{display:flex;position:relative;overflow-x:auto;scrollbar-width:none;box-shadow:inset 0 -1px 0 rgba(13,12,11,.14)}\
.tt::-webkit-scrollbar{display:none}\
.tt button{flex:1 0 0;min-width:max-content;border:0;background:none;padding:12px 18px 16px;cursor:pointer;font:inherit;color:#8b837a;font-size:17px;letter-spacing:-.02em;white-space:nowrap;transition:color .35s}\
.tt button:hover,.tt button.on{color:#0d0c0b}\
.tt button:focus-visible{outline:2px solid #c98a43;outline-offset:-3px;border-radius:6px}\
.tt button small{font-size:12px;color:#8b837a;margin-left:4px}\
.tt button sup{font-size:11px;letter-spacing:.04em;margin-right:8px;color:inherit;opacity:.7}\
.tt-l{position:absolute;left:0;bottom:0;height:1.5px;width:0;background:#0d0c0b;pointer-events:none}\
.tt-l.go{transition:transform .55s cubic-bezier(.65,.05,.25,1),width .55s cubic-bezier(.65,.05,.25,1)}\
@media(max-width:640px){.tt button{padding:12px 8px 15px;font-size:16px}.tt button sup{margin-right:4px}}\
.wa-float,.sdots{transition:opacity .3s,transform .4s}.ft-on .wa-float,.ft-on .sdots{opacity:0;pointer-events:none}\
@media(prefers-reduced-motion:reduce){.tt-l.go,.ft-big svg{transition:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* FOOTER */
var v=function(k,href){return '<a class="ft-v" href="'+href+'" data-f="'+k+'"></a>'},out=' target="_blank" rel="noopener"';
me.insertAdjacentHTML('afterend','<footer class="ft" id="kontak">'+
 '<div class="ft-bg" aria-hidden="true"><img src="'+ROOT+'img/umroh/IMG_7136.jpg" alt="" loading="lazy"></div>'+
 '<div class="ft-in"><div class="ft-head"><div><p class="ft-lab" data-f="contact"></p><a class="ft-big" data-fw href="#"'+out+'><span data-f="big"></span><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 38 38 10M16 10h22v22" fill="none" stroke="currentColor" stroke-width="2"/></svg></a></div><p class="ft-intro" data-f="intro"></p></div>'+
 '<div class="ft-cols">'+
  '<div><p class="ft-lab" data-f="contact"></p><a class="ft-v" data-fw href="#"'+out+'>WhatsApp +62 813 9042 2590</a><a class="ft-v" href="mailto:Syljourneys@gmail.com">Syljourneys@gmail.com</a></div>'+
  '<div><p class="ft-lab" data-f="official"></p><p class="ft-v">PT Jejak Kelana Bhumi<br>SK PPIU 30052300262660003<br>NIB 2504260039019</p><img class="ft-sis" src="'+ROOT+'img/siskopatuh.png" alt="Terdaftar di SISKOPATUH" loading="lazy"></div>'+
  '<div><p class="ft-lab" data-f="explore"></p><div class="ft-two"><div>'+v('umroh',h('#umroh'))+v('la',ROOT+'la/')+v('calc',ROOT+'umroh-mandiri/')+'</div><div>'+v('trip',h('#destinasi'))+v('gal',h('#gallery'))+v('about',h('#about'))+'</div></div></div>'+
  '<div class="ft-cta"><a class="ft-pill" data-fw href="#"'+out+'><i></i><span data-f="cta"></span></a></div>'+
 '</div>'+
 '<div class="ft-bar"><img src="'+ROOT+'img/logo/jkb-h-light.png" alt="Jejak Kelana Bhumi" width="720" height="102" loading="lazy"><p>© 2026 PT Jejak Kelana Bhumi<br><span data-f="photo"></span></p></div></div></footer>');
var ft=document.getElementById('kontak'),L='id';
function setLang(l){L=l;var d=T[l];
 ft.querySelectorAll('[data-f]').forEach(function(el){var k=el.dataset.f;if(k==='big')el.innerHTML=d.big[PAGE];else el.textContent=d[k]});
 ft.querySelectorAll('[data-fw]').forEach(function(a){a.href=WA+encodeURIComponent(d.wa[PAGE])})}
ft.addEventListener('click',function(e){if(e.target.closest('[data-fw]')&&window.gtag)gtag('event','generate_lead',{method:'whatsapp',link_location:'footer-'+PAGE,language:L})});
window.JKBFoot={setLang:setLang};
/* floating buttons step aside while the footer is on screen */
if('IntersectionObserver' in window)new IntersectionObserver(function(e){document.body.classList.toggle('ft-on',e[0].isIntersecting)},{rootMargin:'0px 0px -120px 0px'}).observe(ft);
try{L=localStorage.getItem('jkb-lang')||'id'}catch(e){}setLang(L);

/* SLIDING TABS */
document.querySelectorAll('.tt').forEach(function(el){
 var line=document.createElement('i'),first=true;line.className='tt-l';el.appendChild(line);
 function sync(){var on=el.querySelector('button.on');if(!on||!on.offsetWidth)return;
  line.style.width=on.offsetWidth+'px';line.style.transform='translateX('+on.offsetLeft+'px)';
  el.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b===on)});
  if(first){first=false;requestAnimationFrame(function(){requestAnimationFrame(function(){line.classList.add('go')})})}}
 el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;requestAnimationFrame(function(){sync();
  el.scrollTo({left:b.offsetLeft-(el.clientWidth-b.offsetWidth)/2,behavior:'smooth'})})});
 if('ResizeObserver' in window){var ro=new ResizeObserver(sync);ro.observe(el);el.querySelectorAll('button').forEach(function(b){ro.observe(b)})}
 sync()});
})();
