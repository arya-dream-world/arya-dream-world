/* Arya's Dream World - ortak yardimcilar (dis istek yok) */
(function(){
 var A=window.ADW=window.ADW||{};
 function oku(k){try{return localStorage.getItem(k);}catch(e){return null;}}
 function yaz(k,v){try{localStorage.setItem(k,v);}catch(e){}}
 A.sesAcikMi=function(){return oku('adw.ses')!=='0';};
 A.sesAyarla=function(a){yaz('adw.ses',a?'1':'0');};
 var AC=null;
 A.sesBaglami=function(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
  if(AC&&AC.state==='suspended'){try{AC.resume();}catch(e){}}
  return AC;};
 ['touchstart','touchend','pointerdown','click'].forEach(function(n){
  document.addEventListener(n,function f(){A.sesBaglami();if(AC&&AC.state==='running')document.removeEventListener(n,f,true);},true);});
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&AC&&AC.state!=='running'){try{AC.resume();}catch(e){}}});
 if(!window.ADW_LOBI){try{history.pushState({adw:1},'');window.addEventListener('popstate',function(){history.back();});}catch(e){}}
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
