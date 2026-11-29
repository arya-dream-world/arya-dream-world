/* Arya's Dream World - ortak yardimcilar (dis istek yok) */
(function(){
 var A=window.ADW=window.ADW||{};
 function oku(k){try{return localStorage.getItem(k);}catch(e){return null;}}
 function yaz(k,v){try{localStorage.setItem(k,v);}catch(e){}}
 A.sesAcikMi=function(){return !A.sessiz&&oku('adw.ses')!=='0';};
 A.sesAyarla=function(a){yaz('adw.ses',a?'1':'0');};
 A.sessiz=(function(){try{var h=location.hostname;if(h==='localhost'||h==='127.0.0.1'||h==='::1'||h==='[::1]')return true;
  if(/[?&]sessiz=1(&|$)/.test(location.search))return true;if(navigator.webdriver===true)return true;}catch(e){}return false;})();
 var AC=null;
 A.sesBaglami=function(){
  if(A.sessiz)return null;
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
  if(AC&&AC.state==='suspended'){try{AC.resume();}catch(e){}}
  return AC;};
 ['touchstart','touchend','pointerdown','click'].forEach(function(n){
  document.addEventListener(n,function f(){A.sesBaglami();if(AC&&AC.state==='running')document.removeEventListener(n,f,true);},true);});
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&AC&&AC.state!=='running'){try{AC.resume();}catch(e){}}});
 if(!window.ADW_LOBI){try{history.pushState({adw:1},'');window.addEventListener('popstate',function(){history.back();});}catch(e){}}
 /* ---- Muzik motoru + efekt kutuphanesi (Web Audio sentez) ---- */
 var CP=null,BUS_M=null,BUS_E=null;
 function zincir(){var a=A.sesBaglami();if(!a)return null;
  if(!CP){try{CP=a.createDynamicsCompressor();CP.threshold.value=-18;CP.knee.value=24;CP.ratio.value=6;CP.attack.value=0.005;CP.release.value=0.2;
   BUS_E=a.createGain();BUS_E.gain.value=0.7;BUS_E.connect(CP);CP.connect(a.destination);}catch(e){CP=null;return null;}}
  return a;}
 function nt(a,tip,f,t,sure,vol,hedef,f2){try{var o=a.createOscillator(),g=a.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+sure);
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(0.02,sure*0.3));g.gain.exponentialRampToValueAtTime(0.0001,t+sure);
  o.connect(g);g.connect(hedef);o.start(t);o.stop(t+sure+0.05);}catch(e){}}
 function gur(a,t,sure,vol,hedef,fc,q){try{var n=Math.floor(a.sampleRate*sure),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0),i;
  for(i=0;i<n;i++)d[i]=Math.random()*2-1;var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='highpass';f.frequency.value=fc||5000;if(q)f.Q.value=q;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+sure);s.connect(f);f.connect(g);g.connect(hedef);s.start(t);s.stop(t+sure+0.02);}catch(e){}}
 function rp(){return 1+(Math.random()-0.5)*0.08;}
 var EF={
  pop:function(a,t,d){var p=rp();nt(a,'sine',520*p,t,0.12,0.3,d,160*p);nt(a,'triangle',1040*p,t,0.05,0.08,d);},
  cin:function(a,t,d){var p=rp();nt(a,'sine',1318*p,t,0.6,0.16,d);nt(a,'sine',1318*p*2.01,t,0.35,0.07,d);nt(a,'triangle',1976*p,t+0.05,0.4,0.05,d);},
  fis:function(a,t,d){gur(a,t,0.35,0.18,d,3000*rp());},
  boing:function(a,t,d){var p=rp();nt(a,'sine',180*p,t,0.35,0.3,d,520*p);nt(a,'triangle',360*p,t,0.3,0.08,d,900*p);},
  kosu:function(a,t,d){var i,p=rp();for(i=0;i<4;i++){gur(a,t+i*0.09,0.05,0.14,d,1800*p,1);nt(a,'sine',140*p,t+i*0.09,0.06,0.1,d,90);}},
  alkis:function(a,t,d){var i;for(i=0;i<7;i++)gur(a,t+i*0.07+Math.random()*0.04,0.07,0.22,d,1200+Math.random()*1500,0.7);},
  yay:function(a,t,d){var p=rp(),n=[523.25,659.25,783.99,1046.5,1318.5,1568],i;for(i=0;i<n.length;i++){nt(a,'triangle',n[i]*p,t+i*0.07,0.4,0.14,d);nt(a,'sine',n[i]*p*2,t+i*0.07,0.25,0.04,d);}
   gur(a,t+0.35,0.3,0.1,d,6000);},
  tik:function(a,t,d){var p=rp();nt(a,'square',1800*p,t,0.025,0.06,d);nt(a,'sine',900*p,t,0.04,0.08,d);}};
 A.efekt=function(ad){if(!A.sesAcikMi())return;var a=zincir();if(!a||a.state!=='running'&&a.state!=='suspended')return;var f=EF[ad];if(!f)return;try{f(a,a.currentTime+0.01,BUS_E);}catch(e){}};
 /* temalar: bpm, kok (Hz), pentatonik derece (yari ses), akor ilerlemesi (kok kaymasi, yari ses), enstruman renkleri, vurus yogunlugu */
 var PEN=[0,2,4,7,9];
 var TEMA={
  kutular:{bpm:100,kok:261.63,ak:[0,5,7,5],lead:'triangle',pad:'sine',bas:'sine',perc:0.5,oktav:1},
  boyama:{bpm:84,kok:293.66,ak:[0,9,5,7],lead:'sine',pad:'triangle',bas:'sine',perc:0.25,oktav:1},
  ciftlik:{bpm:108,kok:196,ak:[0,0,5,7],lead:'square',pad:'triangle',bas:'triangle',perc:0.6,oktav:2},
  firlatma:{bpm:124,kok:220,ak:[0,7,5,10],lead:'sawtooth',pad:'triangle',bas:'sine',perc:0.9,oktav:1},
  makyaj:{bpm:92,kok:329.63,ak:[0,5,9,7],lead:'sine',pad:'sine',bas:'triangle',perc:0.35,oktav:2},
  zoo:{bpm:112,kok:293.66,ak:[0,4,7,5],lead:'triangle',pad:'sine',bas:'triangle',perc:0.5,oktav:1},
  lobi:{bpm:88,kok:261.63,ak:[0,7,9,5],lead:'triangle',pad:'sine',bas:'sine',perc:0.2,oktav:1}};
 var M={tema:null,calan:false,dans:false,d:0,bus:null,tmr:null,sonra:0,adim:0,motif:[],son:2,danOff:null,gizli:false};
 function hz(k,yari){return k*Math.pow(2,yari/12);}
 function busYap(a,hedefGain){var g=a.createGain();g.gain.value=0.0001;g.connect(CP);g.gain.setTargetAtTime(hedefGain,a.currentTime,0.5);return g;}
 function busKapat(g,a,hizli){if(!g)return;try{g.gain.cancelScheduledValues(a.currentTime);g.gain.setTargetAtTime(0.0001,a.currentTime,hizli?0.05:0.4);setTimeout(function(){try{g.disconnect();}catch(e){}},hizli?400:2500);}catch(e){}}
 function tick(){
  var a=A.sesBaglami();if(!a||!M.bus||!M.calan)return;if(!A.sesAcikMi()||M.gizli||a.state!=='running')return;
  var T=TEMA[M.tema],hedef=M.dans?1:0;M.d+=(hedef-M.d)*0.35;
  while(M.sonra<a.currentTime+0.6){
   if(M.sonra<a.currentTime)M.sonra=a.currentTime+0.05;
   var t=M.sonra,bpm=T.bpm*(1+0.28*M.d),sn=60/bpm/2,ad=M.adim,bar=Math.floor(ad/8),n=ad%8,
    ak=T.ak[bar%T.ak.length],kk=hz(T.kok,ak),B=M.bus,d=M.d,r=Math.random;
   if(n===0){nt(a,T.bas,kk/2,t,sn*7,0.5,B);nt(a,T.pad,kk,t,sn*8,0.1,B);nt(a,T.pad,hz(kk,7),t,sn*8,0.08,B);nt(a,T.pad,hz(kk,12+(bar%2?4:3)),t,sn*8,0.06,B);}
   else if(n===4&&d>0.2)nt(a,T.bas,kk/2*1.5,t,sn*3,0.3*d,B);
   /* perkusyon: kick 0,4 ; sallama kapali vurus */
   if(T.perc*(0.4+d)>0.25&&(n===0||n===4&&(d>0.3||r()<T.perc))){nt(a,'sine',140,t,0.18,0.55*Math.min(1,T.perc+d),B,45);}
   if((n%2===1&&(d>0.1||r()<T.perc*0.6))||d>0.6&&n%2===0)gur(a,t,0.05,0.07+0.05*d,B,7000);
   /* melodi: motif 4 vurus, 2 barda tekrar, rastgele sapma */
   if(n%2===0&&bar%2===0&&n===0){M.motif=[];var i,p=M.son;for(i=0;i<4;i++){p=Math.max(0,Math.min(9,p+Math.floor(r()*5)-2));M.motif.push(p);}}
   var yog=0.45+0.5*d+T.perc*0.1;
   if(r()<yog||n===0){var m=M.motif.length?M.motif[(n>>1)%M.motif.length]:2;if(r()<0.25)m=Math.max(0,Math.min(9,m+(r()<0.5?-1:1)));M.son=m;
    var f=hz(T.kok,PEN[m%5]+12*Math.floor(m/5)+12*(T.oktav-1)+ak*0);nt(a,T.lead,f,t,sn*(1.6+d),0.12,B);
    if(d>0.5)nt(a,'sine',f*2,t+sn*0.5,sn,0.05,B);}
   M.sonra+=sn;M.adim++;}
 }
 function zamanlayici(){if(M.tmr)return;M.tmr=setInterval(tick,150);}
 function zamanDur(){if(M.tmr){clearInterval(M.tmr);M.tmr=null;}}
 function esitle(){var a=A.sesBaglami();if(!a||!zincir())return;
  var calsin=M.calan&&M.tema&&A.sesAcikMi()&&!M.gizli;
  if(calsin){if(!M.bus){M.bus=busYap(a,0.2);M.sonra=a.currentTime+0.1;}zamanlayici();}
  else{if(M.bus){busKapat(M.bus,a,true);M.bus=null;}zamanDur();}}
 A.muzik={
  baslat:function(tema){if(!TEMA[tema])tema='lobi';var a=zincir();if(!a)return;
   if(M.calan&&M.tema===tema){esitle();return;}
   if(M.bus){busKapat(M.bus,a,false);M.bus=null;}
   M.tema=tema;M.calan=true;M.adim=0;M.motif=[];M.son=2;esitle();},
  dur:function(){var a=A.sesBaglami();M.calan=false;if(a&&M.bus){busKapat(M.bus,a,false);M.bus=null;}zamanDur();},
  dans:function(v,ms){M.dans=!!v;if(M.danOff){clearTimeout(M.danOff);M.danOff=null;}if(v&&ms)M.danOff=setTimeout(function(){M.dans=false;},ms);},
  durum:function(){var a=A.sesBaglami();return {calan:!!(M.calan&&M.bus&&A.sesAcikMi()&&!M.gizli),tema:M.tema,dans:M.dans,ctx:a?a.state:null};}};
 var _sa=A.sesAyarla;A.sesAyarla=function(v){_sa(v);try{esitle();}catch(e){}};
 document.addEventListener('visibilitychange',function(){M.gizli=document.hidden;try{esitle();}catch(e){}});
 A.EVE_BOYUT=72;
 A.eveDonEkle=function(){
  if(window.ADW_LOBI||document.getElementById('adw-eve'))return;
  var b=document.createElement('a');b.id='adw-eve';b.href='../index.html';b.setAttribute('aria-label','home');
  var s=A.EVE_BOYUT;
  b.addEventListener('contextmenu',function(e){e.preventDefault();});
  b.style.cssText='position:fixed;z-index:50;left:calc(16px + env(safe-area-inset-left));top:calc(16px + env(safe-area-inset-top));width:'+s+'px;height:'+s+'px;border-radius:'+Math.round(s*0.28)+'px;background:#7e57c2;border:3px solid rgba(0,0,0,.2);box-sizing:border-box;display:block;touch-action:manipulation;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent';
  b.innerHTML='<svg viewBox="0 0 80 80" width="100%" height="100%"><path d="M14 42 L40 18 L66 42" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 40 V62 H35 V47 H45 V62 H58 V40 L40 24 Z" fill="#fff"/></svg>';
  document.body.appendChild(b);};
 if(document.body)A.eveDonEkle();else document.addEventListener('DOMContentLoaded',A.eveDonEkle);
 /* G0 */
 A.PAKETLER=[{id:'temel',ad:'temel',oyunlar:['renk-kutulari','firlatma','boyama','ciftlik','makyaj']},
  {id:'boyama-temel',ad:'Temel Renkler',tur:'firca',oyunlar:['boyama'],icerik:['duz']},
  {id:'boyama-hayvanlar',ad:'Hayvanlar',tur:'sayfa',oyunlar:['boyama'],icerik:['animals-1','animals-2','animals-3','animals-4','animals-5']},
  {id:'boyama-evler',ad:'Evler',tur:'sayfa',oyunlar:['boyama'],icerik:['houses-1','houses-2','houses-3','houses-4','houses-5']},
  {id:'boyama-deniz',ad:'Deniz',tur:'sayfa',oyunlar:['boyama'],icerik:['ocean-1','ocean-2','ocean-3','ocean-4','ocean-5']},
  {id:'boyama-uzay',ad:'Uzay',tur:'sayfa',oyunlar:['boyama'],icerik:['space-1','space-2','space-3','space-4','space-5']},
  {id:'boyama-peri',ad:'Peri Bahcesi',tur:'sayfa',oyunlar:['boyama'],icerik:['fairy-1','fairy-2','fairy-3','fairy-4','fairy-5']},
  {id:'boyama-dinozorlar',ad:'Dinosaurs',tur:'sayfa',oyunlar:['boyama'],icerik:['dino-1','dino-2','dino-3','dino-4']},
  {id:'boyama-yiyecekler',ad:'Food',tur:'sayfa',oyunlar:['boyama'],icerik:['food-1','food-2','food-3','food-4']},
  {id:'boyama-mevsimler',ad:'Seasons',tur:'sayfa',oyunlar:['boyama'],icerik:['season-1','season-2','season-3','season-4']},
  {id:'boyama-araclar',ad:'Araclar',tur:'sayfa',oyunlar:['boyama'],icerik:['vehicles-1','vehicles-2','vehicles-3','vehicles-4']},
  {id:'boyama-sim-fircalar',ad:'Sim ve Desenler',tur:'firca',oyunlar:['boyama'],icerik:['sim','parilti','gokkusagi','puantiye','cizgi','kalp','yildiz']},
  {id:'boyama-sihirli-kalemler',ad:'Sihirli Kalemler',tur:'firca',oyunlar:['boyama'],icerik:['pastel','kece','sim','sprey','gokkusagi','silgi']},
  {id:'boyama-cikartma',ad:'Cikartmalar',tur:'cikartma',oyunlar:['boyama'],icerik:['cikartma-01','cikartma-02','cikartma-03','cikartma-04','cikartma-05','cikartma-06','cikartma-07','cikartma-08','cikartma-09','cikartma-10','cikartma-11','cikartma-12','cikartma-13','cikartma-14','cikartma-15','cikartma-16','cikartma-17','cikartma-18','cikartma-19','cikartma-20','cikartma-21','cikartma-22','cikartma-23','cikartma-24']},
  {id:'fling-unicorn',ad:'Fling Unicornlar',tur:'dolap',oyunlar:['firlatma'],icerik:['unicorn_beyaz','unicorn_gul','unicorn_mavi','unicorn_nane','unicorn_lila','unicorn_gunes']},
  {id:'fling-dolap',ad:'Fling Dolap',tur:'dolap',oyunlar:['firlatma'],icerik:['tac','cicek_celengi','parti_sapka','fiyonk','yildiz_gozluk','pelerin','gokkusagi','yildiz_iz','kalp_iz','baloncuk_iz','cicek_iz','dalgali','uzun','kisa_kivrik','yildizli','kucuk_tuy','buyuk_tuy','kristal','cingirak','kutu_muzigi','yildiz_telli']},
  {id:'fling-guc',ad:'Fling Gucler',tur:'dolap',oyunlar:['firlatma'],icerik:['yildiz_miknatis','uzun_onizleme','guclu_tos','tuy_suzulus']},
  {id:'fling-mekan',ad:'Fling Platformlar',tur:'dolap',oyunlar:['firlatma'],icerik:['bulut_platform','yastik_platform','jole_platform']}];
 A.PAKETLER.push({id:'ciftlik-hayvanlar',ad:'Farm Animals',tur:'hayvan',oyunlar:['ciftlik'],icerik:['inek','tavuk','ari','domuz','kopek','kedi','tavsan']},
  {id:'ciftlik-yeni-hayvanlar',ad:'New Farm Animals',tur:'hayvan',oyunlar:['ciftlik'],icerik:['koyun','ordek','keci','at','kaz']},
  {id:'ciftlik-sus',ad:'Farm Decor',tur:'dekor',oyunlar:['ciftlik'],icerik:['bahce','golet','degirmen','gokkusagi','cit']});
 A.PAKETLER.push({id:'makyaj-salon',ad:'Beauty Salon',tur:'oyun',oyunlar:['makyaj'],icerik:['m1','m2','m3','m4','m5','m6'],ucretsiz:true});
 A.PAKETLER.push({id:'makyaj-prensesler',ad:'Princesses',tur:'karakter',oyunlar:['makyaj'],icerik:['m1','m2','m3','m4','m5','m6'],ucretsiz:true},
  {id:'makyaj-odalar',ad:'Salon Rooms',tur:'oda',oyunlar:['makyaj'],icerik:['spa','makyaj','sac','dolap','balo'],ucretsiz:true});
 A.paketAcikMi=function(id){return true;};
 A.satinAlmaIste=function(id){};
 A.haklar=function(){try{return JSON.parse(oku('adw.haklar'))||{};}catch(e){return {};}};
 A.haklarYaz=function(h){yaz('adw.haklar',JSON.stringify(h||{}));};
 window.PAKETLER=A.PAKETLER;window.paketAcikMi=A.paketAcikMi;window.satinAlmaIste=A.satinAlmaIste;
})();
