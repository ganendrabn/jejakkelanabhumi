/* Mesin hitung bersama: kalkulator lengkap (/umroh-mandiri/) dan kalkulator mini di homepage.
   Data dari harga.js, muat setelah file itu. Hari dihitung sebagai nomor hari UTC. */
var JKBHitung=(function(){
function D(s){var a=s.split('-');return Date.UTC(+a[0],a[1]-1,+a[2])/864e5}
function iso(d){return new Date(d*864e5).toISOString().slice(0,10)}
var RAM=D('2027-02-08'),SYA=D('2027-03-09'),R={},V=JKB_KENDARAAN,H=JKB_HOTEL;
JKB_RUTE.forEach(function(r){R[r.k]=r});
/* h.P: s/e = awal/akhir, m = makan, r = harga double/triple/quad, pk = paket sekian malam */
H.forEach(function(h){h.P=h.p.map(function(x){return{s:D(x[0]),e:D(x[1]),m:x[2],r:[x[3],x[4],x[5]],pk:x[6]||0}})});

/* price a stay */
function stay(h,ci,n,occ,pax){
  var tot=0,used=[],pk=[];
  if(h.min25&&pax<25&&ci+n>RAM)return{ok:false,why:'min25'};
  for(var i=0;i<n;i++){var d=ci+i,p=null;
    for(var j=0;j<h.P.length;j++){var x=h.P[j];if(!x.pk&&x.s<=d&&d<x.e){p=x;break}}
    if(!p)for(j=0;j<h.P.length;j++){x=h.P[j];if(!x.pk&&x.e===d&&h.P.some(function(y){return y.s===d+1})){p=x;break}}
    if(p){tot+=p.r[occ];continue}
    for(j=0;j<h.P.length;j++){x=h.P[j];if(x.pk&&x.s<=d&&d<x.e){p=x;break}}
    if(!p)return{ok:false,why:'date'};
    if(used.indexOf(p)<0){used.push(p);tot+=p.r[occ];pk.push(p.pk)}
  }
  return{ok:true,tot:tot,pk:pk};
}
/* cost of one vehicle type for the whole trip: routes, extra hours, Madinah Airport parking */
function mobil(i,routes,pax,xtra){var v=V[i],c=Math.ceil(pax/v.kursi),s=0;routes.forEach(function(r){s+=R[r].r[i]*c});
  var x=xtra*JKB_TAMBAHAN_JAM[i]*c,p=routes.indexOf('madAp_mad')<0?0:JKB_PARKIR_MADINAH*c;return{v:v,i:i,c:c,s:s,x:x,p:p,all:s+x+p}}
function mobilHemat(routes,pax,xtra){return V.map(function(v,i){return mobil(i,routes,pax,xtra)}).reduce(function(a,b){return b.all<a.all?b:a})}
function visaUsd(pax){return JKB_VISA.filter(function(x){return pax>=x.min})[0].usd}

/* kurs harian: disimpan 6 jam di browser, ditolak kalau meleset lebih dari 15% dari kurs cadangan. cb jalan hanya kalau kursnya berubah */
function kurs(cb){
  var C=JKB_KURS,sar0=C.sar,usd0=C.usd,K='jkb-kurs';
  function pas(d){return d&&Math.abs(d.sar/sar0-1)<.15&&Math.abs(d.usd/usd0-1)<.15&&/^\d{4}-\d\d-\d\d$/.test(d.tanggal)}
  function pakai(d){C.sar=d.sar;C.usd=d.usd;C.tanggal=d.tanggal.split('-').reverse().join('/');cb()}
  try{var s=JSON.parse(localStorage.getItem(K));if(s&&Date.now()-s.t<216e5&&pas(s.d)){pakai(s.d);return}}catch(e){}
  if(!window.fetch)return;
  fetch(JKB_KURS_URL).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(!pas(d))return;try{localStorage.setItem(K,JSON.stringify({t:Date.now(),d:d}))}catch(e){}pakai(d)}).catch(function(){})}

/* estimasi cepat, sama dengan pilihan awal kalkulator lengkap: Makkah dulu, lewat Jeddah, hotel termurah yang bisa jalan kaki ke masjid (kalau penuh baru yang naik kendaraan), mobil termurah, ziarah dua kota, visa, Siskopatuh */
function cepat(o){
  function hemat(kota,ci,n){return H.filter(function(h){return h.kota===kota}).map(function(h){return{h:h,r:stay(h,ci,n,o.room,o.pax)}}).filter(function(x){return x.r.ok}).sort(function(a,b){return(a.h.mobil?1:0)-(b.h.mobil?1:0)||a.r.tot-b.r.tot||(a.h.jarak||9e9)-(b.h.jarak||9e9)})[0]}
  var rooms=Math.ceil(o.pax/[2,3,4][o.room]),a=hemat('mak',o.tiba,o.nMak),b=hemat('mad',o.tiba+o.nMak,o.nMad);
  if(!a||!b)return null;
  var m=mobilHemat(['jed_mak','mak_mad','mad_jed','zMak','zMad'],o.pax,0),sar=(a.r.tot+b.r.tot)*rooms+m.all;
  return{total:sar*JKB_KURS.sar+(visaUsd(o.pax)*JKB_KURS.usd+JKB_SISKO)*o.pax,rooms:rooms,mak:a.h,mad:b.h,mobil:m}}
/* '± 750 m' atau '± 7,5 km', kosong kalau jaraknya belum ada */
function jarak(h,en){if(!h.jarak)return'';return'± '+(h.jarak<1000?h.jarak+' m':(h.jarak/1000).toLocaleString(en?'en-US':'id-ID')+' km')+(h.mobil?(en?' by car':' naik kendaraan'):'')}
return{jarak:jarak,D:D,iso:iso,RAM:RAM,SYA:SYA,R:R,stay:stay,mobil:mobil,mobilHemat:mobilHemat,visaUsd:visaUsd,cepat:cepat,kurs:kurs}})();
