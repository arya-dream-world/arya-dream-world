/* zoo: cano-kulup (P4) - Cano's Club merkez sahnesi: 3 bakim + gardirop + Match dugmesi. Arma/logo yok. */
(function(){'use strict';
var C=window.C;if(!C)return;
var K=C.K,KEY='adw-zoo-v1',MINB=64;
var YG='#3FA85A',YK='#2E8A47',BEYAZ='#FFFFFF';
var GIYSI=['forma','atki','sapka','bere','tac'];
var BAKIM=[{ad:'yemek',t:'balik'},{ad:'yikama',t:'dus'},{ad:'oyun',t:'top'}];
var giysi='',st=null,ip=0;
/* ---- kayit: adw-zoo-v1 icindeki diger alanlara dokunmadan giysi yazilir ---- */
function oku(){giysi='';try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o==='object'&&GIYSI.indexOf(o.giysi)>=0)giysi=o.giysi;}catch(e){}}
function yaz(){try{var o={};try{o=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}if(typeof o!=='object')o={};o.giysi=giysi;localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
oku();
function dp(c,x,y,r,f,s,lw){C.daire(c,x,y,r,f,s,lw);}
/* ---- giysi cizimi: Cano yerel koordinati (-50..50), c zaten x,y,olcek ile donusturulmus ---- */
function giyCiz(c,id){c.save();c.lineJoin='round';c.lineCap='round';c.lineWidth=3;c.strokeStyle=K.koyu;
 if(id==='forma'){c.beginPath();c.moveTo(-28,14);c.quadraticCurveTo(-34,24,-31,34);c.lineTo(31,34);c.quadraticCurveTo(34,24,28,14);c.quadraticCurveTo(0,30,-28,14);c.closePath();c.fillStyle=BEYAZ;c.fill();c.save();c.clip();
  for(var i=-6;i<7;i++){if(i%2===0){c.fillStyle=YG;c.fillRect(i*5-2.5,10,5,30);}}c.restore();c.stroke();}
 else if(id==='atki'){c.beginPath();c.moveTo(-31,19);c.quadraticCurveTo(0,38,31,19);c.lineTo(32,29);c.quadraticCurveTo(0,48,-32,29);c.closePath();c.fillStyle=YG;c.fill();c.save();c.clip();
  for(var j=-8;j<9;j+=2){c.fillStyle=BEYAZ;c.fillRect(j*4-2,10,4,44);}c.restore();c.stroke();
  c.beginPath();c.moveTo(14,36);c.lineTo(10,52);c.lineTo(24,50);c.lineTo(26,34);c.closePath();c.fillStyle=YG;c.fill();c.stroke();}
 else if(id==='sapka'){c.beginPath();c.moveTo(-26,-27);c.quadraticCurveTo(0,-62,26,-27);c.closePath();c.fillStyle=YG;c.fill();c.stroke();
  c.beginPath();c.moveTo(-6,-28);c.quadraticCurveTo(22,-34,34,-26);c.quadraticCurveTo(22,-22,-4,-24);c.closePath();c.fillStyle=YK;c.fill();c.stroke();
  C.elips(c,0,-46,5,4,BEYAZ,K.koyu,2);}
 else if(id==='bere'){c.beginPath();c.moveTo(-26,-28);c.quadraticCurveTo(-26,-56,0,-56);c.quadraticCurveTo(26,-56,26,-28);c.closePath();c.fillStyle=BEYAZ;c.fill();c.save();c.clip();
  for(var k=-6;k<7;k+=2){c.fillStyle=YG;c.fillRect(k*5-2.5,-60,5,34);}c.restore();c.stroke();
  C.yuvarlak(c,-28,-33,56,9,4,YG,K.koyu,3);dp(c,0,-58,6,BEYAZ,K.koyu,2.5);}
 else if(id==='tac'){c.beginPath();c.moveTo(-20,-30);c.lineTo(-24,-52);c.lineTo(-10,-42);c.lineTo(0,-56);c.lineTo(10,-42);c.lineTo(24,-52);c.lineTo(20,-30);c.closePath();c.fillStyle=K.sari;c.fill();c.stroke();
  dp(c,0,-39,3.2,YG,K.koyu,2);dp(c,-12,-37,2.4,BEYAZ,K.koyu,2);dp(c,12,-37,2.4,BEYAZ,K.koyu,2);}
 c.restore();}
function giyer(c,id,x,y,s){if(!id)return;c.save();c.translate(x,y);c.scale(s/100,s/100);giyCiz(c,id);c.restore();}
function giyIkon(c,id,x,y,s){c.save();c.translate(x,y);c.scale(s/100,s/100);c.translate(0,id==='forma'||id==='atki'?-22:30);giyCiz(c,id);c.restore();}
/* ---- bakim simgeleri ---- */
function simge(c,t,x,y,s){var r=s*0.5;c.save();c.lineCap='round';c.lineJoin='round';
 if(t==='balik'){C.elips(c,x-r*0.1,y,r*0.7,r*0.4,K.mavi,K.koyu,3);c.beginPath();c.moveTo(x+r*0.5,y);c.lineTo(x+r*0.95,y-r*0.4);c.lineTo(x+r*0.95,y+r*0.4);c.closePath();c.fillStyle=K.mavi;c.fill();c.stroke();dp(c,x-r*0.4,y-r*0.1,r*0.07,K.koyu);}
 else if(t==='dus'){c.beginPath();c.moveTo(x,y-r*0.8);c.quadraticCurveTo(x+r*0.8,y+r*0.1,x,y+r*0.75);c.quadraticCurveTo(x-r*0.8,y+r*0.1,x,y-r*0.8);c.fillStyle=K.mavi;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();dp(c,x-r*0.2,y+r*0.15,r*0.12,'#fff');}
 else if(t==='top'){dp(c,x,y,r*0.7,YG,K.koyu,3);c.beginPath();c.arc(x,y,r*0.7,0.5,2.6);c.lineWidth=3;c.strokeStyle='#fff';c.stroke();dp(c,x,y,r*0.2,'#fff',K.koyu,2);}
 else if(t==='hanger'){c.lineWidth=4;c.strokeStyle=K.koyu;c.beginPath();c.arc(x,y-r*0.55,r*0.18,3.6,0.6+3.14*0);c.stroke();c.beginPath();c.moveTo(x,y-r*0.3);c.lineTo(x+r*0.8,y+r*0.5);c.lineTo(x-r*0.8,y+r*0.5);c.closePath();c.stroke();c.fillStyle=YG;c.fill();c.stroke();}
 else if(t==='mac'){dp(c,x,y,r*0.75,BEYAZ,K.koyu,3);c.beginPath();c.moveTo(x,y-r*0.28);c.lineTo(x+r*0.27,y-r*0.08);c.lineTo(x+r*0.17,y+r*0.24);c.lineTo(x-r*0.17,y+r*0.24);c.lineTo(x-r*0.27,y-r*0.08);c.closePath();c.fillStyle=K.koyu;c.fill();}
 else if(t==='x'){c.lineWidth=7;c.strokeStyle=K.koyu;c.beginPath();c.moveTo(x-r*0.4,y-r*0.4);c.lineTo(x+r*0.4,y+r*0.4);c.moveTo(x+r*0.4,y-r*0.4);c.lineTo(x-r*0.4,y+r*0.4);c.stroke();}
 c.restore();}
function icinde(r,x,y){return r&&x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}
function r8(r){return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h)};}
function reset(){return {yapilan:[],mutlu:false,bitti:false,dolap:false,araclar:[],surukle:null,hx:0,hy:0,hs:0,anim:null,sallanT:0,sonEt:Date.now(),part:[],W:0,H:0,bDolap:null,bMac:null,bKapat:null,gSlot:[],tmr:0,sec:''};}
function duzen(){var o=C.ortam(),W=o.W,H=o.H,SA=o.SA;st.W=W;st.H=H;
 var s=Math.max(MINB,Math.min(80,(W-SA.l-SA.r-20)/5)),n=BAKIM.length,gap=Math.min(14,(W-SA.l-SA.r-n*s)/(n+1)),tot=n*s+(n-1)*gap,x0=(W-tot)/2,y=H-SA.b-s-12;
 st.araclar=BAKIM.map(function(a,i){return {ad:a.ad,t:a.t,x:x0+i*(s+gap),y0:y,w:s,h:s,cx:x0+i*(s+gap)+s/2,cy:y+s/2};});
 var bs=Math.max(MINB,68);st.bMac={x:W-SA.r-bs-10,y:SA.t+16,w:bs,h:bs};st.bDolap={x:W-SA.r-bs-10,y:SA.t+16+bs+10,w:bs,h:bs};
 st.hs=Math.max(120,Math.min(Math.min(W-SA.l-SA.r-20,y-SA.t-130)*0.8,420));st.hx=W/2;st.hy=SA.t+110+(y-SA.t-110)*0.45;
 /* gardirop paneli */
 var cols=W<470?3:5,rows=Math.ceil(GIYSI.length/cols),g=Math.max(MINB,Math.min(84,(W-SA.l-SA.r-24-(cols-1)*10)/cols)),pw=cols*g+(cols-1)*10,px=(W-pw)/2,py=H-SA.b-rows*(g+10)-16;
 st.gSlot=GIYSI.map(function(id,i){return {id:id,x:px+(i%cols)*(g+10),y:py+Math.floor(i/cols)*(g+10),w:g,h:g};});
 st.bKapat={x:W-SA.r-bs-10,y:py-bs-10,w:bs,h:bs};
 if(st.dolap){st.hy=SA.t+110+(py-SA.t-130-110)*0.5+10;st.hs=Math.max(120,Math.min(Math.min(W-SA.l-SA.r-20,py-SA.t-150)*0.8,380));}}
function parcacik(x,y,renk,n,tur){for(var i=0;i<n;i++){var a=Math.random()*6.283,v=60+Math.random()*140;st.part.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:0,om:0.9+Math.random()*0.6,r:renk,tur:tur||'k'});}}
function yap(a){var s0=st;if(st.yapilan.indexOf(a.ad)>=0)return;st.yapilan.push(a.ad);
 C.efekt(a.ad==='yikama'?'fis':(a.ad==='yemek'?'pop':'tik'));try{C.yildizEkle(1);}catch(e){}
 try{var nt=a.ad==='yemek'?'ac':(a.ad==='oyun'?'nese':'temiz');if(C.ihtiyacDoldur)C.ihtiyacDoldur('cano',nt);var gt=a.ad==='yemek'?'besle':(a.ad==='oyun'?'oyna':'yika');if(C.gorevVar&&C.gorevVar('cano',gt))C.olay('gorevBitti',{id:'cano',tur:gt});}catch(e){}
 st.anim={t0:Date.now(),yeme:a.ad==='yemek'};st.mutlu=false;parcacik(st.hx,st.hy-st.hs*0.1,a.ad==='yikama'?K.mavi:YG,12,a.ad==='yikama'?'k':'h');
 clearTimeout(st.tmr);st.tmr=setTimeout(function(){if(st===s0)s0.anim=null;},1200);
 if(st.yapilan.length>=3){try{ADW.muzik&&ADW.muzik.dans&&ADW.muzik.dans(true,1600);}catch(e){}C.efekt('alkis');st.mutlu=true;st.bitti=true;for(var i=0;i<30;i++)parcacik(st.W/2,st.H*0.35,[K.sari,YG,'#fff',K.mavi][i%4],1,'y');}}
function hayvanda(x,y){var r=st.hs*0.6;return Math.abs(x-st.hx)<r&&Math.abs(y-st.hy)<r;}
function sec(id){giysi=(giysi===id)?'':id;yaz();C.efekt(giysi?'pop':'tik');st.mutlu=true;st.sec=id;parcacik(st.hx,st.hy-st.hs*0.2,YG,8,'h');}
C.sahne('cano',{
 kur:function(){st=reset();oku();duzen();},
 cik:function(){if(st)clearTimeout(st.tmr);st=null;},
 bas:function(x,y){if(!st)return;st.sonEt=Date.now();
  if(st.dolap){if(icinde(st.bKapat,x,y)){st.dolap=false;C.efekt('tik');duzen();return;}
   for(var i=0;i<st.gSlot.length;i++)if(icinde(st.gSlot[i],x,y)){sec(st.gSlot[i].id);return;}return;}
  if(icinde(st.bMac,x,y)){C.efekt('pop');C.olay('canoMac',{giysi:giysi});return;}
  if(icinde(st.bDolap,x,y)){st.dolap=true;C.efekt('tik');duzen();return;}
  for(var j=0;j<st.araclar.length;j++){var a=st.araclar[j];if(icinde({x:a.x,y:a.y0,w:a.w,h:a.h},x,y)&&st.yapilan.indexOf(a.ad)<0){st.surukle={a:a,ox:x-a.cx,oy:y-a.cy};C.efekt('tik');return;}}},
 surukle:function(x,y){if(!st||!st.surukle)return;st.sonEt=Date.now();st.surukle.a.cx=x-st.surukle.ox;st.surukle.a.cy=y-st.surukle.oy;},
 birak:function(x,y){if(!st||!st.surukle)return;var a=st.surukle.a;st.surukle=null;st.sonEt=Date.now();if(hayvanda(x,y))yap(a);a.cx=a.x+a.w/2;a.cy=a.y0+a.h/2;},
 ciz:function(c,t,W,H,dt){if(!st)return;if(W!==st.W||H!==st.H)duzen();var now=Date.now(),SA=C.ortam().SA;
  c.fillStyle='#CDEFC8';c.fillRect(0,0,W,H);c.fillStyle='#A9DDA2';c.fillRect(0,H*0.62,W,H*0.38);
  for(var b=0;b<W;b+=44){c.fillStyle=(b/44)%2?BEYAZ:YG;c.fillRect(b,0,44,SA.t+6);}
  /* tabela */
  var tw=Math.min(W-SA.l-SA.r-200,260),tx=(W-tw)/2-10,ty=SA.t+14;if(tw>120){C.yuvarlak(c,tx,ty,tw,52,14,YG,K.koyu,4);c.fillStyle='#fff';c.font='800 24px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText("Cano's Club",tx+tw/2,ty+27);}
  var sy=0,mod='normal';if(st.anim){mod=st.anim.yeme?'agiz':'mutlu';sy=-Math.abs(Math.sin((now-st.anim.t0)*0.012))*st.hs*0.05;}
  if(st.bitti||st.mutlu){mod='mutlu';sy=-Math.abs(Math.sin(now*0.008))*st.hs*0.06;}
  C.elips(c,st.hx,st.hy+st.hs*0.42,st.hs*0.45,st.hs*0.09,'rgba(0,0,0,0.12)');
  (C.hayvanCizEski||C.hayvanCiz)(c,'cano',st.hx,st.hy+sy,st.hs,mod);giyer(c,giysi,st.hx,st.hy+sy,st.hs);
  for(var k=0;k<3;k++)dp(c,W/2+(k-1)*34,ty+76,11,k<st.yapilan.length?K.sari:K.krem,K.koyu,3);
  var d=Math.min(0.05,dt||0.016);for(var i=st.part.length-1;i>=0;i--){var p=st.part[i];p.t+=d;p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=260*d;if(p.t>p.om){st.part.splice(i,1);continue;}
   c.globalAlpha=Math.max(0,1-p.t/p.om);if(p.tur==='y'){C.yildizYol(c,p.x,p.y,10);c.fillStyle=p.r;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}else if(p.tur==='h')dp(c,p.x,p.y,6,p.r,K.koyu,2);else dp(c,p.x,p.y,5,p.r,'#fff',2);c.globalAlpha=1;}
  if(st.part.length>80)st.part.length=80;
  if(st.dolap){var gs=st.gSlot;for(var m=0;m<gs.length;m++){var q=gs[m],on=giysi===q.id;C.yuvarlak(c,q.x,q.y,q.w,q.h,16,on?K.sari:K.krem,K.koyu,on?5:3);giyIkon(c,q.id,q.x+q.w/2,q.y+q.h/2,q.w*0.85);}
   var kb=st.bKapat;C.yuvarlak(c,kb.x,kb.y,kb.w,kb.h,kb.h/2,K.krem,K.koyu,4);simge(c,'x',kb.x+kb.w/2,kb.y+kb.h/2,kb.w);return;}
  var bm=st.bMac,bd=st.bDolap;C.yuvarlak(c,bm.x,bm.y,bm.w,bm.h,bm.h/2,YG,K.koyu,4);simge(c,'mac',bm.x+bm.w/2,bm.y+bm.h/2,bm.w);
  c.fillStyle='#fff';c.font='800 13px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Match',bm.x+bm.w/2,bm.y+bm.h*0.86);
  C.yuvarlak(c,bd.x,bd.y,bd.w,bd.h,bd.h/2,K.krem,K.koyu,4);simge(c,'hanger',bd.x+bd.w/2,bd.y+bd.h/2,bd.w*0.8);
  for(var j=0;j<st.araclar.length;j++){var a=st.araclar[j],bit=st.yapilan.indexOf(a.ad)>=0,s=a.w;if(st.surukle&&st.surukle.a===a)continue;
   C.yuvarlak(c,a.x,a.y0,s,s,16,bit?'#E2E2E2':K.krem,K.koyu,3);c.globalAlpha=bit?0.4:1;simge(c,a.t,a.x+s/2,a.y0+s/2,s*0.7);c.globalAlpha=1;
   if(bit){C.yildizYol(c,a.x+s*0.78,a.y0+s*0.22,12);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}}
  if(st.surukle){var qa=st.surukle.a;c.save();c.shadowColor='rgba(0,0,0,0.25)';c.shadowBlur=12;C.yuvarlak(c,qa.cx-qa.w*0.6,qa.cy-qa.w*0.6,qa.w*1.2,qa.w*1.2,18,K.krem,K.koyu,3);c.restore();simge(c,qa.t,qa.cx,qa.cy,qa.w*0.85);}
  else if(!st.bitti&&now-st.sonEt>5000){var hd=null;for(var z=0;z<st.araclar.length;z++)if(st.yapilan.indexOf(st.araclar[z].ad)<0){hd=st.araclar[z];break;}
   if(hd){var ph=(now%1600)/1600,e=ph<0.15?0:Math.min(1,(ph-0.15)/0.6),hx=hd.x+hd.w/2+(st.hx-hd.x-hd.w/2)*e,hy=hd.y0+hd.h/2+(st.hy-hd.y0-hd.h/2)*e;
    c.globalAlpha=ph>0.85?(1-ph)/0.15:1;dp(c,hx,hy,16,'#FFE0C2',K.koyu,3);c.globalAlpha=1;}}},
 dbg:function(){if(!st)return null;return {canoBakim:st.yapilan.length,yapilan:st.yapilan.slice(),giysi:giysi,dolap:st.dolap,bitti:st.bitti,
  hayvanKonum:{x:Math.round(st.hx),y:Math.round(st.hy),s:Math.round(st.hs)},
  araclar:st.araclar.map(function(a){return {ad:a.ad,x:Math.round(a.x),y:Math.round(a.y0),w:Math.round(a.w),h:Math.round(a.h)};}),
  dugmeler:{mac:r8(st.bMac),dolap:r8(st.bDolap),kapat:r8(st.bKapat)},giysiSlot:st.gSlot.map(function(q){var r=r8(q);r.id=q.id;return r;}),giysiler:GIYSI.slice()};}
});
})();
