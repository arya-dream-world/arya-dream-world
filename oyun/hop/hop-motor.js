/* Hop Little Arya - fizik cekirdegi (DOM yok; node ve tarayicida ayni kod). Y yukari, zemin y=0. */
(function(G){'use strict';
var HOP=G.HOP=G.HOP||{};
var P=HOP.P={dt:1/60,g:54.11,v0:16.77,hiz:4.5,coyote:0.1,tampon:0.15,hw:0.25,hwT:0.15,tw:0.315,th:0.49,
 olumY:-1.5,kdt:0.0045};
HOP.yeni=function(b){return {b:b,x:0,y:0,vy:0,zemin:true,coy:P.coyote,buf:0,dur:'hazir',t:0,muz:0,alinan:{},ev:[],blocked:false,ziplandi:false};};
function destek(s,py){var b=s.b,i,q,sup=null,top;
 for(i=0;i<b.boxes.length;i++){q=b.boxes[i];top=q.h;
  if(Math.abs(s.x-(q.x+q.w/2))<q.w/2+0.2&&py>=top-0.02&&s.y<=top&&(sup===null||top>sup))sup=top;}
 var cuk=false;for(i=0;i<b.pits.length;i++)if(s.x>b.pits[i].x&&s.x<b.pits[i].x+b.pits[i].w)cuk=true;
 if(!cuk&&py>=-0.02&&s.y<=0&&(sup===null||0>sup))sup=0;
 return sup;}
HOP.adim=function(s,tap){
 var b=s.b,dt=P.dt,i,q,m,nx;
 if(s.dur==='hazir'){if(!tap)return;s.dur='kos';tap=false;}
 if(s.dur==='olu'){s.t+=dt;s.vy-=P.g*dt*0.5;s.y+=s.vy*dt;return;}
 if(s.dur==='bitti')return;
 s.t+=dt;
 if(tap)s.buf=P.tampon;else s.buf-=dt;
 if(s.zemin)s.coy=P.coyote;else if(s.coy>0)s.coy-=dt;
 if(s.buf>0&&(s.zemin||s.coy>0)){s.vy=P.v0;s.zemin=false;s.coy=0;s.buf=0;s.ev.push('zipla');s.ziplandi=true;}
 nx=s.x+(b.hiz||P.hiz)*dt;s.blocked=false;
 for(i=0;i<b.boxes.length;i++){q=b.boxes[i];
  if(s.y<q.h-0.08&&s.x+P.hw<=q.x+1e-9&&nx+P.hw>q.x&&nx-P.hw<q.x+q.w){nx=q.x-P.hw;s.blocked=true;}}
 var py=s.y;s.vy-=P.g*dt;s.y+=s.vy*dt;s.x=nx;
 var sup=s.vy<=0?destek(s,py):null;
 if(sup!==null){s.y=sup;s.vy=0;s.zemin=true;}else s.zemin=false;
 for(i=0;i<b.thorns.length;i++){q=b.thorns[i];
  if(Math.abs(s.x-q.x)<P.tw+P.hwT&&s.y<P.th){s.dur='olu';s.vy=6;s.ev.push('dus');return;}}
 if(s.y<P.olumY){s.dur='olu';s.vy=0;s.ev.push('dus');return;}
 for(i=0;i<b.muz.length;i++){m=b.muz[i];
  if(!s.alinan[i]&&Math.abs(s.x-m.x)<0.55&&Math.abs(s.y+0.6-m.y)<0.8){s.alinan[i]=1;s.muz++;s.ev.push('muz');}}
 if(s.x>=b.hedef){s.dur='bitti';s.ev.push('bitti');}
};
/* tehlike listesi: x = on kenar (cukur/kutu) ya da merkez (diken) */
HOP.tehlikeler=function(b){var h=[];
 b.pits.forEach(function(p){h.push({tip:'cukur',x:p.x,w:p.w,ref:p});});
 b.thorns.forEach(function(t){h.push({tip:'diken',x:t.x,w:0,ref:t});});
 b.boxes.forEach(function(q){h.push({tip:'kutu',x:q.x,w:q.w,ref:q});});
 h.sort(function(a,c){return a.x-c.x;});h.forEach(function(q){q.hiz=b.hiz;});return h;};
/* tek tehlike icin basarili zipla penceresi (ms) ve en iyi mesafe (kare); simulasyon, 1 ms cozunurluk */
HOP.pencere=function(h){
 var X=10,lv={hiz:h.hiz,hedef:1e9,muz:[],pits:[],thorns:[],boxes:[]};
 if(h.tip==='cukur')lv.pits.push({x:X,w:h.w});
 else if(h.tip==='diken')lv.thorns.push({x:X});
 else lv.boxes.push({x:X,w:h.w,h:h.ref.h});
 var bitis=X+h.w+2.5,d,okRuns=[],run=null,n=0;
 for(d=0;d<7;d+=P.kdt){
  var s=HOP.yeni(lv);s.dur='kos';s.x=X-d;s.y=0;
  var t=0,ok=false;
  for(var k=0;k<300;k++){HOP.adim(s,k===0);
   if(s.dur==='olu')break;
   if(s.x>bitis&&s.zemin){ok=true;break;}
   if(s.blocked&&k>40&&s.zemin&&s.y<0.01&&h.tip==='kutu'&&false)break;}
  if(ok){if(!run){run={a:d,b:d};okRuns.push(run);}run.b=d;n++;}else run=null;}
 var best=null;okRuns.forEach(function(r){if(!best||r.b-r.a>best.b-best.a)best=r;});
 if(!best)return {tip:h.tip,x:h.x,w:h.w,ms:0,opt:0,toplam:0};
 return {tip:h.tip,x:h.x,w:h.w,ms:Math.round((best.b-best.a)/P.kdt)+1,opt:(best.a+best.b)/2,toplam:n};};
HOP.pencereler=function(b){return HOP.tehlikeler(b).map(function(h){var r=HOP.pencere(h);r.ref=undefined;return r;});};
/* basiz bot: pencerenin ortasinda zipla */
HOP.bot=function(b,maxSn){
 var hz=HOP.tehlikeler(b),opt=hz.map(function(h){return HOP.pencere(h).opt;}),
  s=HOP.yeni(b),dusus=0,jumped={},pi=0,i,adimlar=Math.round((maxSn||120)/P.dt),toplam=0;
 s.dur='kos';
 for(i=0;i<adimlar;i++){
  while(pi<hz.length&&s.x>hz[pi].x+hz[pi].w+0.5)pi++;
  var tap=false;
  if(pi<hz.length&&s.zemin&&s.x>=hz[pi].x-opt[pi]&&(!jumped[pi]||s.blocked)){tap=true;jumped[pi]=true;}
  HOP.adim(s,tap);s.ev.length=0;toplam+=P.dt;
  if(s.dur==='bitti')return {bitti:true,dusus:dusus,sure:Math.round(toplam*10)/10,muz:s.muz};
  if(s.dur==='olu'){dusus++;toplam+=0.8;s=HOP.yeni(b);s.dur='kos';jumped={};pi=0;if(dusus>20)break;}}
 return {bitti:false,dusus:dusus,sure:Math.round(toplam*10)/10,muz:s.muz};};
})(typeof window!=='undefined'?window:globalThis);
