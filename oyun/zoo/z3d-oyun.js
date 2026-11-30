/* Happy Zoo 3D: kurma modu (arac cubugu, yerlestirme, kalp HUD, acilma, kayit). Sahne API'si z3d-sahne.js'ten gelir. */
import {kur as zKur} from './z3d-ziyaret.js?v=z3';
import {API as S} from './z3d-sahne.js?v=z3';
var COLS=S.COLS,ROWS=S.ROWS,KEY='adw-zoo-3d-v1',GATE=5+8*COLS;
var HAYV=[['aslan','🦁',0,0xE0B060],['zebra','🦓',5,0xCDB070],['panda','🐼',12,0xE8B866],['fil','🐘',20,0xC9A06A],['zurafa','🦒',30,0xD9A850],['penguen','🐧',45,0xB8C9D6]];
var ZEM={};HAYV.forEach(function(h){ZEM[h[0]]=h[3];});
var ARAC=[['yol','🛣️'],['habitat','🏞️'],['hayvan','🦁'],['sus','🌳'],['tezgah','🍦'],['silgi','❌']];
var ZY=null,ilkAcilis=false,st=null,arac=null,altSec=null,sonHucre=null,kaydT=0,kalp=0,acikSay=1;
function bos(){var g=[];for(var i=0;i<COLS*ROWS;i++)g.push(0);return g;}
function baslangic(){var g=bos();[[5,7],[5,6],[5,5],[6,5],[5,4],[5,3],[5,2],[6,2],[4,3],[3,3]].forEach(function(p){g[p[1]*COLS+p[0]]=1;});g[GATE]=3;
  var h={x:6,y:3,hayvan:'aslan',n:1,kapi:{k:'W',i:0},zemin:ZEM.aslan};[0,1].forEach(function(a){[0,1].forEach(function(b){g[(h.y+b)*COLS+h.x+a]=2;});});
  var r={g:g,hab:[h],tez:[],sus:[{x:4,y:5,t:'agac'},{x:7,y:6,t:'cicek'}]};[[4,5],[7,6]].forEach(function(p){g[p[1]*COLS+p[0]]=4;});return r;}
function gecerli(o){if(!o||o.v!==1||!Array.isArray(o.g)||o.g.length!==COLS*ROWS||o.g[GATE]!==3||!Array.isArray(o.hab)||!Array.isArray(o.tez)||!Array.isArray(o.sus)||typeof o.kalp!=='number'||!(o.kalp>=0))return false;
  if(!o.g.every(function(v){return v===0||v===1||v===2||v===3||v===4;}))return false;
  var ok=o.hab.length<=8&&o.hab.every(function(h){return h&&h.x>=0&&h.y>=0&&h.x<COLS-1&&h.y<ROWS-1&&(h.hayvan===null?h.n===0:((h.n===1||h.n===2)&&!!ZEM[h.hayvan]))&&h.kapi&&'NSWE'.indexOf(h.kapi.k)>=0&&(h.kapi.i===0||h.kapi.i===1)&&o.g[h.y*COLS+h.x]===2;});
  return ok&&o.tez.concat(o.sus).every(function(p){return p&&p.x>=0&&p.y>=0&&p.x<COLS&&p.y<ROWS&&o.g[p.y*COLS+p.x]===4;});}
function oku(){try{var o=JSON.parse(localStorage.getItem(KEY));if(gecerli(o)){o.hab.forEach(function(h){h.zemin=ZEM[h.hayvan]||0xE8B866;});kalp=Math.floor(o.kalp);return o;}}catch(e){}return null;}
function kaydet(){try{localStorage.setItem(KEY,JSON.stringify({v:1,g:st.g,hab:st.hab.map(function(h){return {x:h.x,y:h.y,hayvan:h.hayvan,n:h.n,kapi:h.kapi};}),tez:st.tez,sus:st.sus,kalp:kalp}));}catch(e){}}
function kaydetSoon(){clearTimeout(kaydT);kaydT=setTimeout(kaydet,500);}
window.addEventListener('pagehide',kaydet);document.addEventListener('visibilitychange',function(){if(document.hidden)kaydet();});
/* ses */
function pop(){var A=window.ADW;try{if(!A||!A.sesAcikMi||!A.sesAcikMi())return;var a=A.sesBaglami();if(!a)return;var o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(900,t+0.08);g.gain.setValueAtTime(0.12,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.12);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+0.14);}catch(e){}}
/* kurallar */
function idx(x,y){return y*COLS+x;}
function ic(x,y){return x>=0&&y>=0&&x<COLS&&y<ROWS;}
function bosMu(x,y){return ic(x,y)&&st.g[idx(x,y)]===0;}
function habAt(x,y){for(var i=0;i<st.hab.length;i++){var h=st.hab[i];if(x>=h.x&&x<=h.x+1&&y>=h.y&&y<=h.y+1)return h;}return null;}
function habOk(x,y){if(st.hab.length>=8)return false;for(var a=0;a<2;a++)for(var b=0;b<2;b++)if(!bosMu(x+a,y+b))return false;return true;}
function kapiBul(x,y){var yolMu=function(a,b){return ic(a,b)&&(st.g[idx(a,b)]===1||st.g[idx(a,b)]===3);},C=[];
  [0,1].forEach(function(i){C.push(['W',i,x-1,y+i],['E',i,x+2,y+i],['N',i,x+i,y-1],['S',i,x+i,y+2]);});
  for(var k=0;k<C.length;k++)if(yolMu(C[k][2],C[k][3]))return {k:C[k][0],i:C[k][1]};return {k:'S',i:0};}
function acikMi(tur){for(var i=0;i<HAYV.length;i++)if(HAYV[i][0]===tur)return kalp>=HAYV[i][2];return false;}
function hayvanOk(x,y){var h=habAt(x,y);return !!h&&acikMi(altSec)&&(!h.hayvan||(h.hayvan===altSec&&h.n<2));}
function gecerliMi(c){if(!c||!arac)return false;var x=c[0],y=c[1];
  if(arac==='yol'||arac==='sus'||arac==='tezgah')return bosMu(x,y);
  if(arac==='habitat')return habOk(x,y);if(arac==='hayvan')return hayvanOk(x,y);
  if(arac==='silgi'){var v=st.g[idx(x,y)];return v===1||v===2||v===4;}return false;}
function yenile(){S.kur(st);}
function yerles(c){if(!c||!gecerliMi(c))return false;var x=c[0],y=c[1],w=1;
  if(arac==='yol')st.g[idx(x,y)]=1;
  else if(arac==='sus'){st.g[idx(x,y)]=4;st.sus.push({x:x,y:y,t:altSec==='cicek'?'cicek':'agac'});}
  else if(arac==='tezgah'){st.g[idx(x,y)]=4;st.tez.push({x:x,y:y});}
  else if(arac==='habitat'){w=2;for(var a=0;a<2;a++)for(var b=0;b<2;b++)st.g[idx(x+a,y+b)]=2;st.hab.push({x:x,y:y,hayvan:null,n:0,kapi:kapiBul(x,y),zemin:0xE8B866});}
  else if(arac==='hayvan'){var h=habAt(x,y);if(!h.hayvan){h.hayvan=altSec;h.n=1;h.zemin=ZEM[altSec];}else h.n=2;w=2;x=h.x;y=h.y;}
  else if(arac==='silgi'){var v=st.g[idx(x,y)];
    if(v===2){var hb=habAt(x,y);st.hab.splice(st.hab.indexOf(hb),1);for(var a2=0;a2<2;a2++)for(var b2=0;b2<2;b2++)st.g[idx(hb.x+a2,hb.y+b2)]=0;x=hb.x;y=hb.y;w=2;}
    else{st.g[idx(x,y)]=0;st.sus=st.sus.filter(function(p){return p.x!==x||p.y!==y;});st.tez=st.tez.filter(function(p){return p.x!==x||p.y!==y;});}}
  yenile();S.pop(x,y,w);pop();if(ZY)ZY.ilkYerlesti();kaydetSoon();return true;}
/* girdi */
function onizle(c){if(!c||!arac){S.onizle(null);return;}var w=arac==='habitat'?2:1;S.onizle(c[0],c[1],w,w,gecerliMi(c));}
function cizgi(a,b){var x=a[0],y=a[1],dx=Math.abs(b[0]-x),dy=Math.abs(b[1]-y),sx=x<b[0]?1:-1,sy=y<b[1]?1:-1,e=dx-dy,n=0;
  for(;n<40;n++){yerles([x,y]);if(x===b[0]&&y===b[1])break;var e2=2*e;if(e2>-dy){e-=dy;x+=sx;}if(e2<dx){e+=dx;y+=sy;}}}
S.down=function(c){sonHucre=c;onizle(c);};
S.move=function(c){if(arac==='yol'&&c&&sonHucre){cizgi(sonHucre,c);}sonHucre=c||sonHucre;onizle(c);};
S.up=function(c){if(arac==='yol'){if(c&&sonHucre)cizgi(sonHucre,c);}else yerles(c);sonHucre=null;S.onizle(null);};
S.iptal=function(){sonHucre=null;S.onizle(null);};
/* arayuz */
var kok=document.createElement('div'),btn={},kart={},kalpEl,altEl,cubukEl;
var css=document.createElement('style');css.textContent='#zh,#za,#zk{position:fixed;left:0;right:0;z-index:5;display:flex;gap:8px;padding:8px 10px;pointer-events:none;-webkit-user-select:none;user-select:none}'+
 '#zh{top:0;padding-top:calc(8px + env(safe-area-inset-top,0px));padding-left:calc(98px + env(safe-area-inset-left,0px))}'+
 '#zkalp{pointer-events:none;display:flex;align-items:center;gap:6px;background:#fff;border-radius:26px;padding:6px 16px;font:700 26px/1 system-ui,sans-serif;color:#e53b6a;box-shadow:0 3px 10px #0003}'+
 '#za{bottom:0;padding-bottom:calc(8px + env(safe-area-inset-bottom,0px));flex-direction:column;align-items:center}#zk{position:static;padding:0;max-width:100%;flex-wrap:wrap;pointer-events:auto;justify-content:center}'+
 '#za .sat{display:flex;flex-wrap:wrap;gap:8px;max-width:100%;pointer-events:auto;padding:2px 4px;justify-content:center}@media(max-width:480px){.zb{width:64px;height:64px;font-size:32px}}'+
 '.zb{flex:0 0 auto;width:72px;height:72px;border-radius:20px;border:4px solid #fff;background:#ffffffe6;font-size:38px;line-height:1;display:flex;align-items:center;justify-content:center;position:relative;box-shadow:0 3px 8px #0003;cursor:pointer;touch-action:manipulation;padding:0}'+
 '.zb.sec{border-color:#2e9bff;background:#dff1ff;transform:translateY(-4px)}.zb.kilit span{filter:brightness(0);opacity:.25}.zb i{position:absolute;left:8px;right:8px;bottom:5px;height:7px;border-radius:4px;background:#0002;overflow:hidden}.zb i b{display:block;height:100%;background:#e53b6a}.zb.yeni{animation:zy .5s 4}@keyframes zy{50%{transform:scale(1.2)}}';
document.head.appendChild(css);
kok.innerHTML='<div id="zh"><div id="zkalp"><span>❤️</span><span id="zn">0</span></div></div><div id="za"><div class="sat" id="zalt"></div><div class="sat" id="zan"></div></div>';document.body.appendChild(kok);
kalpEl=document.getElementById('zn');altEl=document.getElementById('zalt');cubukEl=document.getElementById('zan');
function dugme(ust,ik,tikla,ad){var b=document.createElement('button');b.className='zb';b.type='button';b.setAttribute('aria-label',ad);b.innerHTML='<span>'+ik+'</span>';b.addEventListener('click',tikla);ust.appendChild(b);return b;}
ARAC.forEach(function(a){btn[a[0]]=dugme(cubukEl,a[1],function(){sec(arac===a[0]?null:a[0]);},a[0]);});
function altKur(){altEl.innerHTML='';kart={};
  if(arac==='hayvan')HAYV.forEach(function(h){var b=dugme(altEl,h[1],function(){if(!acikMi(h[0]))return;altSec=h[0];altGuncelle();},h[0]);b.insertAdjacentHTML('beforeend','<i><b></b></i>');kart[h[0]]=b;});
  if(arac==='sus')[['agac','🌳'],['cicek','🌸']].forEach(function(s){kart[s[0]]=dugme(altEl,s[1],function(){altSec=s[0];altGuncelle();},s[0]);});
  altGuncelle();}
function altGuncelle(){Object.keys(kart).forEach(function(k){var b=kart[k],h=HAYV.filter(function(q){return q[0]===k;})[0];b.classList.toggle('sec',altSec===k);
  if(h){var k2=kalp<h[2];b.classList.toggle('kilit',k2);var f=b.querySelector('i');f.style.display=k2?'':'none';f.firstChild.style.width=Math.min(100,kalp/h[2]*100)+'%';}});}
function sec(a){arac=a;S.arac=!!a;S.onizle(null);altSec=a==='hayvan'?(acikMi(altSec)&&altSec||'aslan'):a==='sus'?'agac':null;
  Object.keys(btn).forEach(function(k){btn[k].classList.toggle('sec',k===a);});altKur();}
function kalpYaz(){var onceki=kalpEl.textContent;kalpEl.textContent=kalp;var acik=HAYV.filter(function(h){return kalp>=h[2];}).length;
  if(acik>acikSay){acikSay=acik;var h=HAYV[acik-1];if(kart[h[0]]){kart[h[0]].classList.add('yeni');}btn.hayvan.classList.add('yeni');setTimeout(function(){btn.hayvan.classList.remove('yeni');},2200);if(ZY)ZY.konfeti();pop();}else acikSay=acik;altGuncelle();}
function kalpEkle(n){kalp=Math.max(0,kalp+(n||0));kalpYaz();if(ZY&&n>0)ZY.kalpPop();kaydetSoon();return kalp;}
/* baslat */
var kayitli=oku();ilkAcilis=!kayitli;st=kayitli||baslangic();acikSay=HAYV.filter(function(h){return kalp>=h[2];}).length;yenile();kalpYaz();
ZY=zKur({S:S,st:function(){return st;},kalp:kalpEkle,btn:function(){return btn;},ilk:ilkAcilis});
window.__dbg=Object.freeze({get kalp(){return kalp;},kalpEkle:kalpEkle,
  durum:function(){return {kalp:kalp,arac:arac,altSec:altSec,yol:st.g.filter(function(v){return v===1||v===3;}).length,hab:st.hab.map(function(h){return {x:h.x,y:h.y,hayvan:h.hayvan,n:h.n,kapi:h.kapi};}),tez:st.tez.length,sus:st.sus.length,acik:HAYV.filter(function(h){return kalp>=h[2];}).map(function(h){return h[0];})};},
  sec:function(a,alt){sec(a);if(alt)altSec=alt;altGuncelle();},dokun:function(x,y){return yerles([x,y]);},kaydet:kaydet,ziyaretciSay:function(){return ZY.ziyaretciSay();},sev:function(a){return ZY.sev(a);},istekler:function(){return ZY.istekler();},mutlu:function(a){return ZY.mutlu(a);},sahne:S.dbg});
