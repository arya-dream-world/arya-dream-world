/* zoo: ziyaretci (P3) - visitors, ice cream stall, area-opening ceremony. No text, no network. */
(function(){'use strict';
var C=window.C;if(!C)return;
var K=C.K,MAXV=6,WALK=110,WAVE_MS=2600,TORAN_MS=3600,SKIN=['#F6D2B0','#E3B089','#B98760','#8D5E3F'],SHIRT=['#FF8FA3','#6EC6FF','#7BD389','#FFD166','#B79CFF','#F4B04A'];
var V=[],nextId=1,lastT=Date.now(),sonGelis=0,bekleyen=[],tor=null,torenSayi=0,torenBitti=false,dondurma=0,confetti=[],lastTop=null;
function rnd(a){return a[Math.floor(Math.random()*a.length)];}
function acikAlanlar(){var d=C.durum().acik,sl=C.slotlar();return sl.filter(function(q){return d[q.id];});}
function slotMerkez(q,k){return {x:q.x+q.w/2+(k%2?1:-1)*q.w*0.18,y:q.y+q.h+6};}
function kapiNok(){var o=C.ortam();return {x:o.W/2,y:o.H-o.SA.b-(o.dikey?84:70)};}
function tezgahNok(){var o=C.ortam();return lastTop||{x:o.W*0.5,y:o.H*0.5};}
/* ===== ziyaretci olusturma ===== */
function gel(){if(V.length>=MAXV)return null;var g=kapiNok();
 var v={id:nextId++,x:g.x+(Math.random()-0.5)*40,y:g.y+8,tx:0,ty:0,hedef:null,durum:'yuru',wt:0,ph:Math.random()*6,skin:rnd(SKIN),shirt:rnd(SHIRT),sapka:V.length%3,kon:false,gez:0,dond:false};
 V.push(v);hedefSec(v);return v;}
function hedefSec(v){var a=acikAlanlar();v.dond=false;
 if(v.gez>=2||!a.length){v.durum='cik';v.hedef='kapi';var g=kapiNok();v.tx=g.x;v.ty=g.y+10;return;}
 if(v.gez===1&&!v.kon&&Math.random()<0.6&&C.slotlar().length){v.durum='yuru';v.hedef='tezgah';v.tx=0;v.ty=0;return;}
 var q=rnd(a),k=v.id;v.hedef=q.id;v.durum='yuru';var p=slotMerkez(q,k);v.tx=p.x;v.ty=p.y;}
function hedefGuncelle(v){/* recompute target from live layout (resize safe) */
 var s=C.slotlar();
 if(v.hedef==='kapi'){var g=kapiNok();v.tx=g.x;v.ty=g.y+10;}
 else if(v.hedef==='tezgah'){var tz=C.ortam();var t=tezgahNok();v.tx=t.x;v.ty=t.y;}
 else{var q=s.filter(function(z){return z.id===v.hedef;})[0];if(q){var p=slotMerkez(q,v.id);v.tx=p.x;v.ty=p.y;}}}
/* ===== simulasyon (setInterval, rAF'tan bagimsiz) ===== */
function adim(){var now=Date.now(),dt=Math.min(0.25,(now-lastT)/1000);lastT=now;
 for(var i=V.length-1;i>=0;i--){var v=V[i];hedefGuncelle(v);
  if(v.durum==='yuru'||v.durum==='cik'){var dx=v.tx-v.x,dy=v.ty-v.y,d=Math.sqrt(dx*dx+dy*dy),st=WALK*dt;
   if(d<=st+1){v.x=v.tx;v.y=v.ty;
    if(v.durum==='cik'){V.splice(i,1);continue;}
    if(v.hedef==='tezgah'){v.durum='dur';v.wt=now+1500;v.kon=true;dondurma++;C.efekt('pop');}
    else{v.durum='sal';v.wt=now+WAVE_MS;}}
   else{v.x+=dx/d*st;v.y+=dy/d*st;}}
  else if(now>=v.wt){v.gez++;hedefSec(v);}}
 /* arrivals: queued after-care visits + gentle trickle */
 if(bekleyen.length&&V.length<MAXV&&now-sonGelis>350){bekleyen.shift();gel();sonGelis=now;}
 else if(!bekleyen.length&&V.length<3&&acikAlanlar().length&&now-sonGelis>9000){gel();sonGelis=now;}
 /* ceremony */
 if(!tor&&torSira.length){tor={id:torSira.shift(),t0:now};torenBitti=false;
  setTimeout(function(){torBitir(tor);},TORAN_MS);
  for(var k=0;k<28;k++)confetti.push({x:0,y:0,vx:(Math.random()-0.5)*260,vy:-120-Math.random()*260,t:0,om:1.4+Math.random(),r:rnd(SHIRT),b:1});}
 if(tor&&now-tor.t0>=TORAN_MS)torBitir(tor);}
var torSira=[];
function torBitir(t){if(!tor||tor!==t)return;tor=null;torenSayi++;torenBitti=true;confetti=[];}
/* ===== olaylar ===== */
C.dinle('yildiz',function(){/* a care finished: send 2 visitors (cap applied in gel) */
 bekleyen.push(1,2);sonGelis=0;adim();});
C.dinle('alanAcildi',function(id){torSira.push(id);torenBitti=false;adim();});
/* ===== cizim ===== */
function kisi(c,v,t){var bob=(v.durum==='yuru'||v.durum==='cik')?Math.abs(Math.sin(t*0.012+v.ph))*3:0,x=v.x,y=v.y-bob,r=14;
 c.save();c.globalAlpha=0.25;C.elips(c,x,v.y+2,r*0.9,4,'#000');c.globalAlpha=1;
 C.yuvarlak(c,x-r*0.7,y-r*1.5,r*1.4,r*1.7,6,v.shirt,K.koyu,3);
 var wav=v.durum==='sal'?Math.sin(t*0.014+v.ph)*0.6:0;
 c.lineWidth=5;c.lineCap='round';c.strokeStyle=v.skin;c.beginPath();c.moveTo(x-r*0.7,y-r*1.2);c.lineTo(x-r*1.2,y-r*0.5);c.moveTo(x+r*0.7,y-r*1.2);
 if(v.durum==='sal')c.lineTo(x+r*1.1+wav*r,y-r*2.3);else c.lineTo(x+r*1.2,y-r*0.5);c.stroke();
 C.daire(c,x,y-r*2,r*0.8,v.skin,K.koyu,3);C.daire(c,x-r*0.28,y-r*2.05,1.8,K.koyu);C.daire(c,x+r*0.28,y-r*2.05,1.8,K.koyu);
 c.beginPath();c.arc(x,y-r*1.85,r*0.32,0.2,2.9);c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();
 if(v.sapka===1){C.yuvarlak(c,x-r*0.85,y-r*2.85,r*1.7,r*0.55,4,K.pembe,K.koyu,2);}
 else if(v.sapka===2){C.daire(c,x,y-r*2.8,r*0.4,K.sari,K.koyu,2);}
 if(v.kon){c.beginPath();c.moveTo(x+r*1.2,y-r*0.5);c.lineTo(x+r*0.8,y-r*1.4);c.lineTo(x+r*1.6,y-r*1.4);c.closePath();c.fillStyle=K.kahve;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();C.daire(c,x+r*1.2,y-r*1.65,r*0.5,K.pembe,K.koyu,2);}
 c.restore();}
function toren(c,t){if(!tor)return;var o=C.ortam(),q=C.slotlar().filter(function(z){return z.id===tor.id;})[0];if(!q)return;
 var p=Math.min(1,(Date.now()-tor.t0)/TORAN_MS),cxx=q.x+q.w/2,cyy=q.y+q.h/2;
 /* ribbon halves slide apart, glow ring pulses */
 var ring=Math.sin(p*Math.PI);c.save();c.globalAlpha=0.55*ring;C.daire(c,cxx,cyy,q.w*(0.55+0.2*p),'#FFF3A8',K.sari,6);c.globalAlpha=1;
 var sp=Math.min(1,p*3)*q.w*0.55;c.lineWidth=10;c.lineCap='round';c.strokeStyle=K.pembe;c.beginPath();c.moveTo(cxx-sp,cyy-q.h*0.45);c.lineTo(cxx-sp-q.w*0.25*(1-p),cyy+q.h*0.45);c.stroke();
 c.beginPath();c.moveTo(cxx+sp,cyy-q.h*0.45);c.lineTo(cxx+sp+q.w*0.25*(1-p),cyy+q.h*0.45);c.stroke();
 for(var i=0;i<3;i++){var a=-1.57+i*2.094+p*3;C.yildizYol(c,cxx+Math.cos(a)*q.w*0.62,cyy+Math.sin(a)*q.w*0.62,14+4*ring);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
 c.restore();
 for(var j=confetti.length-1;j>=0;j--){var f=confetti[j];if(f.b){f.b=0;f.x=cxx;f.y=cyy;}f.t+=0.016;f.x+=f.vx*0.016;f.y+=f.vy*0.016;f.vy+=420*0.016;
  if(f.t>f.om){confetti.splice(j,1);continue;}c.globalAlpha=Math.max(0,1-f.t/f.om);C.yildizYol(c,f.x,f.y,8);c.fillStyle=f.r;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
 c.globalAlpha=1;}
var onceki=C.haritaUst;
C.haritaUst=function(c,t,faz){if(onceki){try{onceki(c,t,faz);}catch(e){}}
 if(faz===0){var s=C.slotlar();/* stall position = the cell after the last slot (same as index layout) */
  var o=C.ortam(),n=s.length,cols=o.dikey?2:4;if(n>cols){var B=s[n-cols],pi=s[cols].y-s[0].y;lastTop={x:B.x+B.w/2,y:B.y+pi+B.h*0.9};}
  var ord=V.slice().sort(function(a,b){return a.y-b.y;});for(var i=0;i<ord.length;i++)kisi(c,ord[i],t);}
 else toren(c,t);};
/* ===== dbg (yalniz okunur) ===== */
C.ziyaretciDbg=function(){return {sayi:V.length,max:MAXV,bekleyen:bekleyen.length,dondurma:dondurma,toren:{aktif:!!tor,sayi:torenSayi,bitti:torenBitti,id:tor?tor.id:null,sira:torSira.length}};};
if(window.ZOO&&ZOO.dbg){var ed=ZOO.dbg;ZOO.dbg=function(){var r=ed();try{r.ziyaretci=C.ziyaretciDbg();}catch(e){}return r;};}
setInterval(adim,100);
})();
