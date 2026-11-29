/* zoo: bakim sahnesi (P2) - veri gudumlu, 6 hayvan. Yazi yok. */
(function(){'use strict';
var C=window.C;if(!C)return;
var K=C.K;
/* hayvan -> 3 eylem. t: arac cizim turu, y: 1 ise yeme (agiz modu) */
var TABLO={
 aslan:[{ad:'et',t:'et',y:1},{ad:'su',t:'su'},{ad:'firca',t:'firca'}],
 fil:[{ad:'yaprak',t:'yaprak',y:1},{ad:'dus',t:'su'},{ad:'top',t:'top'}],
 maymun:[{ad:'muz',t:'muz',y:1},{ad:'su',t:'su'},{ad:'top',t:'top'}],
 penguen:[{ad:'balik',t:'balik',y:1},{ad:'su',t:'su'},{ad:'firca',t:'firca'}],
 zurafa:[{ad:'yaprak',t:'yaprak',y:1},{ad:'su',t:'su'},{ad:'firca',t:'firca'}],
 panda:[{ad:'bambu',t:'bambu',y:1},{ad:'su',t:'su'},{ad:'top',t:'top'}]};
var YANLIS={aslan:{ad:'muz',t:'muz'},fil:{ad:'et',t:'et'},maymun:{ad:'balik',t:'balik'},penguen:{ad:'bambu',t:'bambu'},zurafa:{ad:'et',t:'et'},panda:{ad:'balik',t:'balik'}};
var IPUCU_MS=5000,MINB=64;
function dp(c,x,y,r,f,s,lw){C.daire(c,x,y,r,f,s,lw);}
/* arac simgesi: merkez x,y, boyut s */
function simge(c,t,x,y,s){var r=s*0.5;c.save();c.lineCap='round';c.lineJoin='round';
 if(t==='et'){C.elips(c,x,y,r*0.7,r*0.5,'#E8636F',K.koyu,3);dp(c,x+r*0.25,y,r*0.2,'#FFF8EC',K.koyu,2);}
 else if(t==='su'){c.beginPath();c.moveTo(x,y-r*0.8);c.quadraticCurveTo(x+r*0.8,y+r*0.1,x,y+r*0.75);c.quadraticCurveTo(x-r*0.8,y+r*0.1,x,y-r*0.8);c.fillStyle=K.mavi;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();dp(c,x-r*0.2,y+r*0.15,r*0.12,'#fff');}
 else if(t==='firca'){C.yuvarlak(c,x-r*0.2,y-r*0.8,r*0.4,r*0.9,6,K.kahve,K.koyu,3);C.yuvarlak(c,x-r*0.7,y+r*0.1,r*1.4,r*0.6,8,K.pembe,K.koyu,3);for(var i=0;i<4;i++){c.beginPath();c.moveTo(x-r*0.5+i*r*0.33,y+r*0.3);c.lineTo(x-r*0.5+i*r*0.33,y+r*0.55);c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}}
 else if(t==='top'){dp(c,x,y,r*0.7,K.pembe,K.koyu,3);c.beginPath();c.arc(x,y,r*0.7,0.5,2.6);c.lineWidth=3;c.strokeStyle='#fff';c.stroke();dp(c,x,y,r*0.2,K.sari,K.koyu,2);}
 else if(t==='yaprak'){c.beginPath();c.moveTo(x-r*0.7,y+r*0.6);c.quadraticCurveTo(x-r*0.7,y-r*0.7,x+r*0.7,y-r*0.7);c.quadraticCurveTo(x+r*0.7,y+r*0.6,x-r*0.7,y+r*0.6);c.fillStyle=K.yesil;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();c.beginPath();c.moveTo(x-r*0.6,y+r*0.5);c.lineTo(x+r*0.3,y-r*0.3);c.stroke();}
 else if(t==='muz'){c.beginPath();c.arc(x,y-r*0.2,r*0.8,0.3,2.9);c.lineWidth=r*0.5;c.strokeStyle=K.koyu;c.stroke();c.lineWidth=r*0.38;c.strokeStyle='#FFE066';c.stroke();}
 else if(t==='balik'){C.elips(c,x-r*0.1,y,r*0.7,r*0.4,K.mavi,K.koyu,3);c.beginPath();c.moveTo(x+r*0.5,y);c.lineTo(x+r*0.95,y-r*0.4);c.lineTo(x+r*0.95,y+r*0.4);c.closePath();c.fillStyle=K.mavi;c.fill();c.stroke();dp(c,x-r*0.4,y-r*0.1,r*0.07,K.koyu);}
 else if(t==='bambu'){for(var j=0;j<2;j++){C.yuvarlak(c,x-r*0.45+j*r*0.5,y-r*0.8,r*0.38,r*1.6,5,'#8FD16F',K.koyu,3);c.beginPath();c.moveTo(x-r*0.45+j*r*0.5,y-r*0.1);c.lineTo(x-r*0.07+j*r*0.5,y-r*0.1);c.stroke();}}
 c.restore();}
var st=null,tl=[],eklenen=[];
function reset(id){return {id:id,hayvan:id,yapilan:[],mutlu:false,araclar:[],surukle:null,hx:0,hy:0,hs:0,anim:null,sallanT:0,sonEt:Date.now(),bitti:false,btn:null,part:[],kutla:0,tmr:0,W:0,H:0};}
function duzen(){if(!st)return;var o=C.ortam(),W=o.W,H=o.H,SA=o.SA;st.W=W;st.H=H;
 var s=Math.min(MINB+0,72);s=Math.max(MINB,Math.min(80,(W-SA.l-SA.r-20)/5));
 var list=st.liste,n=list.length,gap=Math.min(14,(W-SA.l-SA.r-n*s)/(n+1)),tot=n*s+(n-1)*gap,x0=(W-tot)/2,y=H-SA.b-s-12;
 st.araclar=list.map(function(a,i){return {ad:a.ad,t:a.t,yem:a.y,dogru:!!a.dogru,x:x0+i*(s+gap),y:y,y0:y,yy:y,w:s,h:s,cx:x0+i*(s+gap),cy:y};});
 st.hs=Math.min(W-SA.l-SA.r-20,(y-SA.t-110))*0.78;st.hs=Math.max(120,Math.min(st.hs,420));
 st.hx=W/2;st.hy=SA.t+100+(y-SA.t-100)*0.5;
 var bs=Math.max(MINB,72);st.btn={x:W/2-bs,y:y-bs*0.1,w:bs*2,h:bs};}
function karis(a){var r=a.slice();var k=[2,0,1];return k.map(function(i){return r[i];}).filter(Boolean);}
function parcacik(x,y,renk,n,tur){for(var i=0;i<n;i++){var a=Math.random()*6.283,v=60+Math.random()*140;st.part.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:0,om:0.9+Math.random()*0.6,r:renk,tur:tur||'k'});}}
function bitir(){if(!st||st.bitti)return;st.bitti=true;st.mutlu=true;try{C.yildizEkle(3);}catch(e){}
 try{if(ADW.muzik&&ADW.muzik.dans)ADW.muzik.dans(true,1600);}catch(e){}C.efekt('alkis');
 for(var i=0;i<30;i++)parcacik(st.W/2,st.H*0.35,[K.sari,K.pembe,K.mavi,K.yesil][i%4],1,'y');st.kutla=Date.now();
 var s0=st;setTimeout(function(){if(st===s0)s0.btnGor=true;},1800);}
function yap(a){var s0=st;if(st.yapilan.indexOf(a.ad)>=0){return false;}
 st.yapilan.push(a.ad);C.efekt(a.ad==='su'||a.ad==='dus'?'fis':(a.yem?'pop':'tik'));
 var nt=a.yem?'ac':(a.t==='top'?'nese':'temiz'),gt=a.yem?'besle':(a.t==='top'?'oyna':'yika');try{if(C.ihtiyacDoldur)C.ihtiyacDoldur(st.id,nt);if(C.gorevVar&&C.gorevVar(st.id,gt))C.olay('gorevBitti',{id:st.id,tur:gt});}catch(e){}
 st.anim={t0:Date.now(),yeme:!!a.yem,tur:a.t};st.mutlu=false;
 parcacik(st.hx,st.hy-st.hs*0.1,a.t==='su'?K.mavi:K.pembe,12,a.t==='su'?'k':'h');
 clearTimeout(st.tmr);st.tmr=setTimeout(function(){if(st===s0&&!s0.bitti){s0.anim=null;}},1200);
 if(st.yapilan.length>=3){setTimeout(function(){if(st===s0)bitir();},900);}
 return true;}
function icinde(r,x,y){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}
function hayvanda(x,y){var r=st.hs*0.6;return Math.abs(x-st.hx)<r&&Math.abs(y-st.hy)<r;}
function kayit(id){var tb=TABLO[id];
 C.sahne(id,{
  kur:function(){st=reset(id);var l=tb.map(function(a){return {ad:a.ad,t:a.t,y:a.y,dogru:true};});l.splice(1,0,{ad:YANLIS[id].ad,t:YANLIS[id].t,dogru:false});st.liste=l;
   st.tbl=tb;duzen();},
  cik:function(){if(st)clearTimeout(st.tmr);st=null;},
  bas:function(x,y){if(!st)return;st.sonEt=Date.now();
   if(st.bitti){if(st.btnGor&&icinde(st.btn,x,y)){C.efekt('tik');C.git('harita');}return;}
   for(var i=0;i<st.araclar.length;i++){var a=st.araclar[i];if(icinde(a,x,y)){var d=a.dogru&&st.yapilan.indexOf(a.ad)>=0;if(d)return;st.surukle={a:a,ox:x-a.cx,oy:y-a.cy};a.cx=x-st.surukle.ox;a.cy=y-st.surukle.oy;C.efekt('tik');return;}}},
  surukle:function(x,y){if(!st||!st.surukle)return;st.sonEt=Date.now();st.surukle.a.cx=x-st.surukle.ox;st.surukle.a.cy=y-st.surukle.oy;},
  birak:function(x,y){if(!st||!st.surukle)return;var a=st.surukle.a;st.surukle=null;st.sonEt=Date.now();
   if(hayvanda(x,y)){
    if(a.dogru){var e=st.tbl.filter(function(q){return q.ad===a.ad;})[0];yap(e);}
    else{st.sallanT=Date.now();C.efekt('boing');}}
   a.cx=a.x;a.cy=a.y0;},
  ciz:function(c,t,W,H,dt){if(!st)return;if(W!==st.W||H!==st.H)duzen();
   var now=Date.now(),ip=!st.bitti&&!st.surukle&&now-st.sonEt>IPUCU_MS;
   /* hayvan */
   var sx=0,sy=0,mod='normal';
   if(now-st.sallanT<600){sx=Math.sin((now-st.sallanT)*0.04)*st.hs*0.06;}
   if(st.anim){mod=st.anim.yeme?'agiz':'mutlu';sy=-Math.abs(Math.sin((now-st.anim.t0)*0.012))*st.hs*0.05;}
   if(st.bitti||st.mutlu){mod='mutlu';sy=-Math.abs(Math.sin(now*0.008))*st.hs*0.06;}
   C.elips(c,st.hx,st.hy+st.hs*0.42,st.hs*0.45,st.hs*0.09,'rgba(0,0,0,0.12)');
   C.hayvanCiz(c,st.hayvan,st.hx+sx,st.hy+sy,st.hs,mod);
   /* ilerleme noktalari */
   for(var k=0;k<3;k++){var px=st.W/2+(k-1)*34,py=C.ortam().SA.t+84;dp(c,px,py,11,k<st.yapilan.length?K.sari:K.krem,K.koyu,3);}
   /* parcaciklar */
   var d=Math.min(0.05,dt||0.016);for(var i=st.part.length-1;i>=0;i--){var p=st.part[i];p.t+=d;p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=260*d;if(p.t>p.om){st.part.splice(i,1);continue;}
    c.globalAlpha=Math.max(0,1-p.t/p.om);if(p.tur==='y'){C.yildizYol(c,p.x,p.y,10);c.fillStyle=p.r;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}else if(p.tur==='h'){dp(c,p.x,p.y,6,p.r,K.koyu,2);}else dp(c,p.x,p.y,5,p.r,'#fff',2);c.globalAlpha=1;}
   if(st.part.length>80)st.part.length=80;
   if(st.bitti){if(st.btnGor){var b=st.btn;C.yuvarlak(c,b.x,b.y,b.w,b.h,b.h/2,K.yesil,K.koyu,4);c.beginPath();c.moveTo(b.x+b.w*0.62,b.y+b.h*0.28);c.lineTo(b.x+b.w*0.36,b.y+b.h*0.5);c.lineTo(b.x+b.w*0.62,b.y+b.h*0.72);c.lineWidth=7;c.lineCap='round';c.lineJoin='round';c.strokeStyle='#fff';c.stroke();}return;}
   /* araclar */
   for(var j=0;j<st.araclar.length;j++){var a=st.araclar[j],bitmis=a.dogru&&st.yapilan.indexOf(a.ad)>=0,s=a.w;
    if(st.surukle&&st.surukle.a===a)continue;
    C.yuvarlak(c,a.cx-s/2,a.cy-s/2,s,s,16,bitmis?'#E2E2E2':K.krem,K.koyu,3);c.globalAlpha=bitmis?0.4:1;simge(c,a.t,a.cx,a.cy,s*0.7);c.globalAlpha=1;
    if(bitmis){C.yildizYol(c,a.cx+s*0.28,a.cy-s*0.28,12);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}}
   if(st.surukle){var q=st.surukle.a;c.save();c.shadowColor='rgba(0,0,0,0.25)';c.shadowBlur=12;C.yuvarlak(c,q.cx-q.w*0.6,q.cy-q.w*0.6,q.w*1.2,q.w*1.2,18,K.krem,K.koyu,3);c.restore();simge(c,q.t,q.cx,q.cy,q.w*0.85);}
   if(ip){var hd=null;for(var m=0;m<st.araclar.length;m++){var z=st.araclar[m];if(z.dogru&&st.yapilan.indexOf(z.ad)<0){hd=z;break;}}
    if(hd){var ph=(now%1600)/1600,e=ph<0.15?0:Math.min(1,(ph-0.15)/0.6),hx=hd.x+hd.w/2+(st.hx-hd.x-hd.w/2)*e,hy=hd.y0+hd.w/2+(st.hy-hd.y0-hd.w/2)*e;
     c.globalAlpha=ph>0.85?(1-ph)/0.15:1;dp(c,hx,hy,16,'#FFE0C2',K.koyu,3);for(var f=0;f<3;f++)C.yuvarlak(c,hx-12+f*9,hy-30,8,18,4,'#FFE0C2',K.koyu,2);c.globalAlpha=1;}}
  },
  dbg:function(){if(!st)return null;var ip=!st.bitti&&!st.surukle&&Date.now()-st.sonEt>IPUCU_MS;
   return {hayvan:st.hayvan,yapilan:st.yapilan.slice(),mutlu:!!(st.mutlu||st.bitti),ipucu:ip,bitti:st.bitti,hayvanKonum:{x:Math.round(st.hx),y:Math.round(st.hy),s:Math.round(st.hs)},
    araclar:st.araclar.map(function(a){return {ad:a.ad,dogru:a.dogru,x:Math.round(a.x),y:Math.round(a.y0),w:Math.round(a.w),h:Math.round(a.h)};}),
    btn:st.btnGor?{x:Math.round(st.btn.x),y:Math.round(st.btn.y),w:Math.round(st.btn.w),h:Math.round(st.btn.h)}:null};}
 });}
Object.keys(TABLO).forEach(kayit);
})();
