/* Ciftlik ek: hayvanlar arasi tepki, dokunma tepkisi + saklanma, hayvan mektup balonu.
   Ceza/olum/enerji/fiyat/gercek zamanli bekleme yok. CIFTLIK.ek + CIFTLIK.tepkiKanca + CIFTLIK.olayKanca. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C||!C.ek||!C.tepkiKanca)return;
var KIT=C.kit,K=KIT.K,daire=KIT.daire,yuvarlak=KIT.yuvarlak,yildizYol=KIT.yildizYol,kalpYol=KIT.kalpYol;
var KEY='adw.ciftlik.tepki',SKEY='adw.ciftlik.sus',PI=Math.PI;
var ID=['inek','tavuk','kopek','kedi','ordek','tavsan','koyun','keci','domuz','ari'];
var reduce=false;try{reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
var S={sayac:0,acilan:0};
try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object'){S.sayac=o.sayac|0;S.acilan=o.acilan|0;}}catch(e){}
function yaz(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
var R={},GIZ=null,MEK=null,ODUL=null,PEND=null,GOR=[],par=[],SAHNEDE=false,sonYk=0,bekP=9,son=null,say={tepki:0,mektup:0,acilan:0,teslim:0,saklan:0,donus:0};
var OUT={dx:0,dy:0,rot:0,sx:1,sy:1,gizli:false};
function now(){return performance.now()/1000;}
function ses(i){try{C.ses(((i%10)+10)%10);}catch(e){}}
function nIdx(id){var i=ID.indexOf(id);return i<0?0:i;}
function gorunen(){try{GOR=window.__dbg.hayvanlar.map(function(h){return h.id;});}catch(e){GOR=[];}return GOR;}
function kon(id){try{return C.konum(id);}catch(e){return null;}}
function bos(){try{var d=C.durum();if(d.mod!=='hub'||d.popup)return false;var g=window.__dbg;if(g.mini&&g.mini.acik)return false;if(g.magaza&&g.magaza.acik)return false;return true;}catch(e){return false;}}
function patla(x,y,tur,n){for(var i=0;i<n;i++){if(par.length>=40)par.shift();var a=Math.random()*6.28,v=40+Math.random()*70;par.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,d:0.9,tur:tur,r:9+Math.random()*5});}}
/* ---- tepki baslat ---- */
function tepki(id,tur,gec,dir,T){var k=kon(id);if(!k)return;R[id]={tur:tur,t0:T+(gec||0),d:tur==='kac'?1.0:(tur==='sallan'?0.5:0.8),dir:dir||1};son={id:id,tur:tur};say.tepki++;}
function yonu(a,b){var p=kon(a),q=kon(b);if(!p||!q)return 1;return q.px>=p.px?1:-1;}
function komsular(id,T){/* dokunulan hayvana komsu tepkileri */
 var l=gorunen().filter(function(x){return x!==id;}),p=kon(id);if(!p)return;
 l.sort(function(a,b){var qa=kon(a),qb=kon(b);return Math.abs((qa?qa.px:0)-p.px)+Math.abs((qa?qa.py:0)-p.py)-(Math.abs((qb?qb.px:0)-p.px)+Math.abs((qb?qb.py:0)-p.py));});
 l.slice(0,4).forEach(function(x,i){var tur='hop';
  if(id==='kopek'&&(x==='tavuk'||x==='ordek'||x==='tavsan'))tur='kac';
  else if(x==='kedi')tur='kabar';else if(x==='ordek')tur='kanat';else if(x==='inek'||x==='koyun')tur='don';else if(x==='tavuk')tur='kac';
  tepki(x,tur,0.05*i,-yonu(x,id),T);});}
function ciftEtkilesim(T){/* kendiliginden kucuk etkilesim */
 var g=gorunen().filter(function(x){return x!==GIZ;});if(g.length<2||!bos())return;
 var ikili=[['kopek','kedi'],['koyun','keci'],['tavuk','ordek'],['inek','koyun']],sec=null,i;
 for(i=0;i<ikili.length;i++){var a=ikili[(i+Math.floor(Math.random()*4))%4];if(g.indexOf(a[0])>=0&&g.indexOf(a[1])>=0){sec=a;break;}}
 if(!sec){var x=g[Math.floor(Math.random()*g.length)],y=g[Math.floor(Math.random()*g.length)];if(x===y)return;sec=[x,y];}
 var d=yonu(sec[0],sec[1]);
 if(sec[0]==='kopek'&&sec[1]==='kedi'){tepki('kopek','yaklas',0,d,T);tepki('kedi','kabar',0.35,-d,T);}
 else if(sec[0]==='koyun'&&sec[1]==='keci'){tepki('koyun','tokus',0,d,T);tepki('keci','tokus',0,-d,T);}
 else{tepki(sec[0],'yaklas',0,d,T);tepki(sec[1],'hop',0.3,-d,T);}
 ses(nIdx(sec[0])+2);}
/* ---- hook: animasyon degerleri ---- */
function hook(h,T){var id=h.d.id,r=R[id],s=h.s,dy=0,dx=0,rot=0,sx=1,sy=1,giz=false,u;
 if(GIZ&&GIZ.id===id){giz=true;u=Math.min(1,(T-GIZ.t0)/0.4);u=Math.max(0,u);dy=s*0.12*u;rot=Math.sin(T*3)*0.04*u;}
 if(r){u=(T-r.t0)/r.d;if(u>=1){delete R[id];r=null;}else if(u>=0){var m=reduce?0.3:1,e=Math.sin(u*PI),f=1-u;
  if(r.tur==='hop'||r.tur==='sallan'){dy-=Math.abs(Math.sin(u*PI*(r.tur==='hop'?2:3)))*s*0.12*f*m;if(r.tur==='sallan')rot+=Math.sin(u*28)*0.14*f*m;}
  else if(r.tur==='kac'){dx+=r.dir*s*0.55*e*m;dy-=Math.abs(Math.sin(u*PI*3))*s*0.1*m;}
  else if(r.tur==='kabar'){sx=sy=1+0.16*e*m;rot+=Math.sin(u*34)*0.07*f*m;}
  else if(r.tur==='kanat'){rot+=Math.sin(u*42)*0.18*f*m;dy-=Math.abs(Math.sin(u*PI*4))*s*0.05*m;}
  else if(r.tur==='don'){sx=1-0.22*e*m;}
  else if(r.tur==='tokus'){dx+=r.dir*s*0.28*e*m;rot+=r.dir*0.2*e*m;}
  else if(r.tur==='yaklas'){dx+=r.dir*s*0.32*e*m;dy-=Math.abs(Math.sin(u*PI*4))*s*0.03*m;}}}
 if(!giz&&!r&&dx===0&&dy===0&&rot===0&&sx===1)return null;
 OUT.dx=dx;OUT.dy=dy;OUT.rot=rot;OUT.sx=sx;OUT.sy=sy;OUT.gizli=giz;return OUT;}
C.tepkiKanca(hook);
/* ---- mektup ---- */
function mektupCik(){if(MEK||ODUL)return;var g=gorunen();if(!g.length)return;var id=g[Math.floor(Math.random()*g.length)];MEK={id:id,t:0,x:0,y:0,r:34};say.mektup++;}
function sayac(){S.sayac++;yaz();if(S.sayac%3===0)mektupCik();}
C.olayKanca&&C.olayKanca(function(ad){if(ad==='teslim'){say.teslim++;sayac();}});
function mektupKonum(){if(!MEK)return false;var k=kon(MEK.id);if(!k){MEK=null;return false;}var ce=cellOf(MEK.id),r,d=C.durum(),x,y;if(ce){r=Math.max(24,Math.min(36,k.s*0.24,ce.w*0.2,ce.h*0.3));x=ce.x+r+4;y=ce.y+r+7;}else{r=Math.max(32,Math.min(36,k.s*0.24));x=Math.max(r+4,Math.min(d.W-r-4,k.px-k.s*0.42));y=Math.max(d.SA.t+r+4,k.py-k.s*0.5);}MEK.r=r;MEK.x=x;MEK.y=y;return true;}
function cellOf(id){try{var a=C.kartlar(),i;for(i=0;i<a.length;i++)if(a[i].id===id)return a[i].cell;}catch(e){}return null;}
function gizBy(k){var ce=cellOf(GIZ.id),by=k.py+k.s*0.3;if(ce)by=Math.min(by,ce.y+ce.h-k.s*0.21-4);return by;}
C.ekRect&&(C.ekRect('mektup',function(){if(!MEK||ODUL||!mektupKonum())return null;var r=MEK.r+4;return {x:MEK.x-r,y:MEK.y-r-3,w:2*r,h:2*r+16,ic:MEK.id};}),C.ekRect('cali',function(){if(!GIZ)return null;var k=kon(GIZ.id);if(!k)return null;var by=gizBy(k),s=k.s;return {x:k.px-0.41*s-2,y:by-0.2*s-2,w:0.82*s+4,h:0.41*s+4,ic:GIZ.id};}));
function stickerVer(){try{var a=JSON.parse(localStorage.getItem(SKEY)||'[]');if(!Array.isArray(a))a=[];var e=[],i;for(i=0;i<24;i++)if(a.indexOf(i)<0)e.push(i);if(!e.length)return -1;var n=e[Math.floor(Math.random()*e.length)];a.push(n);localStorage.setItem(SKEY,JSON.stringify(a));return n;}catch(x){return -1;}}
function hediyeVer(){try{if(window.__ciftlikHediye)return window.__ciftlikHediye();}catch(e){}return null;}
function mektupAc(){var tur=S.acilan%3;S.acilan++;say.acilan++;
 if(tur===1){var n=stickerVer();if(n<0)tur=2;}
 if(tur===2){hediyeVer();}
 if(tur===0){S.kalp=(S.kalp|0)+1;hediyeVer();tepki(MEK.id,'sallan',0,1,now());}
 yaz();
 ODUL={tur:tur,t:0};patla(MEK.x,MEK.y,tur===0?'kalp':'yildiz',8);ses(5);ses(7);ses(9);MEK=null;}
/* ---- saklanma ---- */
function saklaDene(T,haric){if(GIZ)return;var g=gorunen().filter(function(x){return x!==haric;});if(g.length<3||Math.random()>0.3)return;GIZ={id:g[Math.floor(Math.random()*g.length)],t0:T+0.3};say.saklan++;}
function ac(T){var id=GIZ.id,k=kon(id);GIZ=null;tepki(id,'hop',0,1,T);if(k)patla(k.px,k.py-k.s*0.3,'yildiz',5);ses(nIdx(id)+4);}
/* ---- girdi ---- */
function bul(x,y){var g=gorunen(),b=null,bd=1e9,i;for(i=0;i<g.length;i++){var k=kon(g[i]);if(!k)continue;var dx=Math.abs(x-k.px),dy=y-k.py;if(dx<=k.s*0.5+8&&dy>=-k.s*0.5-8&&dy<=k.s*0.5+8){var dd=dx+Math.abs(dy);if(dd<bd){bd=dd;b=g[i];}}}return b;}
function bas(x,y){var T=now();
 if(ODUL){if(ODUL.t>0.5)ODUL=null;return true;}
 if(MEK&&mektupKonum()&&Math.hypot(x-MEK.x,y-MEK.y)<=MEK.r+6){mektupAc();return true;}
 if(GIZ){var k=kon(GIZ.id);if(k&&Math.abs(x-k.px)<=k.s*0.5&&y>=k.py-k.s*0.45&&y<=k.py+k.s*0.5){ac(T);return true;}}
 var id=bul(x,y);if(id&&!(GIZ&&GIZ.id===id)){tepki(id,'sallan',0,1,T);ses(nIdx(id));PEND={id:id,t:T};}
 return false;}
function geri(){if(ODUL){ODUL=null;return true;}return false;}
/* ---- cizim ---- */
function calisKonum(T,dt){var i;
 for(i=par.length-1;i>=0;i--){var p=par[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt;if(p.t>=p.d)par.splice(i,1);}}
function ciz(c,T){var dt=Math.min(0.05,Math.max(0,T-sonYk));sonYk=T;
 var md=null;try{md=C.durum().mod;}catch(e){}
 if(md!=='hub'){SAHNEDE=true;return;}
 var gapT=SAHNEDE;SAHNEDE=false;if(gapT){say.donus++;var tp=PEND;PEND=null;sayac();if(tp){gorunen();komsular(tp.id,T+0.25);saklaDene(T,tp.id);}bekP=7;}
 else if(PEND&&now()-PEND.t>0.12){gorunen();komsular(PEND.id,T);saklaDene(T,PEND.id);PEND=null;}
 if(!gapT){bekP-=dt;if(bekP<=0){bekP=9+Math.random()*7;gorunen();ciftEtkilesim(T);}}
 calisKonum(T,dt);
 /* calilar */
 if(GIZ){var k=kon(GIZ.id);if(k){var u=Math.max(0,Math.min(1,(T-GIZ.t0)/0.4)),by=gizBy(k);c.save();c.globalAlpha=Math.min(1,u*2);
  daire(c,k.px-k.s*0.26,by+k.s*0.06,k.s*0.15,'#4FA866',K.koyu,3);daire(c,k.px+k.s*0.26,by+k.s*0.06,k.s*0.15,'#4FA866',K.koyu,3);daire(c,k.px,by,k.s*0.2,'#5FB874',K.koyu,3);
  daire(c,k.px-k.s*0.08,by-k.s*0.06,k.s*0.04,'#E9695F');daire(c,k.px+k.s*0.1,by,k.s*0.04,'#F7D358');c.restore();}}
 /* mektup balonu */
 if(MEK&&mektupKonum()&&!ODUL){MEK.t+=dt;var r=MEK.r,bob=reduce?0:Math.sin(T*3)*3,pu=reduce?1:1+Math.sin(T*5)*0.05,x=MEK.x,y=MEK.y+bob;
  c.save();c.translate(x,y);c.scale(pu,pu);c.beginPath();c.arc(0,0,r,0,6.2832);c.moveTo(-6,r-2);c.lineTo(0,r+10);c.lineTo(6,r-2);c.fillStyle='#FFF3C4';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
  var w=r*1.15,h=r*0.8;yuvarlak(c,-w/2,-h/2,w,h,4,'#fff',K.koyu,2.5);c.beginPath();c.moveTo(-w/2,-h/2);c.lineTo(0,h*0.05);c.lineTo(w/2,-h/2);c.lineWidth=2.5;c.strokeStyle=K.koyu;c.stroke();
  kalpYol(c,0,h*0.2,r*0.14);c.fillStyle=K.pembe;c.fill();c.restore();}
 /* odul ekrani */
 if(ODUL){ODUL.t+=dt;var d=C.durum(),W=d.W,H=d.H,cx0=W/2,cy0=H/2,e=Math.min(1,ODUL.t*4),sz=Math.min(W,H)*0.3*(0.6+0.4*e);
  c.fillStyle='rgba(25,35,90,'+(0.45*e).toFixed(3)+')';c.fillRect(0,0,W,H);
  daire(c,cx0,cy0,sz*0.9,'#FFF3C4',K.koyu,4);
  if(ODUL.tur===0){kalpYol(c,cx0,cy0,sz*0.5);c.fillStyle=K.pembe;c.fill();c.lineWidth=4;c.strokeStyle=K.koyu;c.stroke();}
  else if(ODUL.tur===1){yildizYol(c,cx0,cy0,sz*0.6);c.fillStyle=K.sari;c.fill();c.lineWidth=4;c.strokeStyle=K.koyu;c.stroke();}
  else{var u2=sz*0.5;yuvarlak(c,cx0-u2*0.8,cy0-u2*0.2,u2*1.6,u2*1.1,8,'#6EC6FF',K.koyu,4);yuvarlak(c,cx0-u2*0.9,cy0-u2*0.6,u2*1.8,u2*0.45,6,'#4F9BE8',K.koyu,4);c.fillStyle='#fff';c.fillRect(cx0-u2*0.12,cy0-u2*0.6,u2*0.24,u2*1.5);daire(c,cx0-u2*0.3,cy0-u2*0.8,u2*0.2,'#fff',K.koyu,3);daire(c,cx0+u2*0.3,cy0-u2*0.8,u2*0.2,'#fff',K.koyu,3);}
  if(ODUL.t>2.2)ODUL=null;}
 /* parcaciklar */
 for(var q=0;q<par.length;q++){var o=par[q];c.globalAlpha=1-o.t/o.d;if(o.tur==='kalp'){kalpYol(c,o.x,o.y,o.r*0.8);c.fillStyle=K.pembe;c.fill();}else{yildizYol(c,o.x,o.y,o.r*0.8);c.fillStyle=K.sari;c.fill();}}c.globalAlpha=1;}
C.ek({bas:bas,mov:function(){},bit:function(){},ciz:ciz,geri:geri});
C.ekDbg('tepki',function(){var m=null;if(MEK&&mektupKonum())m={hayvan:MEK.id,x:Math.round(MEK.x),y:Math.round(MEK.y),r:MEK.r};return {son:son?{id:son.id,tur:son.tur}:null,mektup:m,saklanan:GIZ?GIZ.id:null,odul:ODUL?ODUL.tur:null,aktif:Object.keys(R),parcacik:par.length,sayaclar:{teslim:say.teslim,donus:say.donus,tepki:say.tepki,mektup:say.mektup,acilan:say.acilan,kalp:S.kalp|0,saklan:say.saklan,sayac:S.sayac}};});
})();
