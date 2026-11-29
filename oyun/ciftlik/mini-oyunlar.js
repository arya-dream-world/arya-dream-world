/* Ciftlik mini oyunlar: hub dugmesi + 6 karti menu + 6 bir dakikalik oyun (ceza yok, her bitis sticker).
   CIFTLIK.ek zincirine baglanir. Canvas, dis varlik yok. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C||!C.ek)return;
var KIT=C.kit,K=KIT.K,elips=KIT.elips,daire=KIT.daire,yuvarlak=KIT.yuvarlak,yildizYol=KIT.yildizYol;
var SKEY='adw.ciftlik.sus',DUR=60,NG=6,AD=['yumurta','sagma','elma','kuzu','saklambac','ari'];
var M={acik:false,g:-1,kal:0,t:0,kut:0,sid:-1,sus:[],cf:[],kart:[],ucn:0};
var CO=['#FF6B6B','#6EC6FF','#B79CFF'],NP=[4,5,6];
function rnd(a){return Math.floor(Math.random()*a);}
function ic(r,x,y,m){m=m||0;return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
function ses(n){try{C.ses(n);}catch(e){}}
var PN=['C4','D4','E4','G4','A4','C5','D5','E5','G5','A5'];
function pn(i){ses(PN[((i%10)+10)%10]);}
function susOku(){try{var a=JSON.parse(localStorage.getItem(SKEY)||'[]');if(Array.isArray(a))M.sus=a.filter(function(v){return typeof v==='number';});}catch(e){M.sus=[];}}
function susYaz(){try{localStorage.setItem(SKEY,JSON.stringify(M.sus));}catch(e){}}
susOku();
/* ---------- parcacik havuzu (en cok 80) ---------- */
function pat(x,y,n,k){for(var i=0;i<n;i++){if(M.cf.length>=80)M.cf.shift();var a=Math.random()*6.283,v=60+Math.random()*140;M.cf.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,t:0,k:k||0,c:[K.pembe,K.sari,K.mavi,K.yesil,K.mor][rnd(5)],r:5+Math.random()*5});}}
function cfGun(dt){for(var i=M.cf.length-1;i>=0;i--){var p=M.cf[i];p.t+=dt;p.vy+=380*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t>1.6)M.cf.splice(i,1);}}
function cfCiz(c){for(var i=0;i<M.cf.length;i++){var p=M.cf[i];c.globalAlpha=Math.max(0,1-p.t/1.6);if(p.k===1){yildizYol(c,p.x,p.y,p.r+3);c.fillStyle=K.sari;c.fill();}else if(p.k===2){daire(c,p.x,p.y,p.r*0.7,'#fff',K.mavi,2);}else{c.fillStyle=p.c;c.fillRect(p.x-p.r/2,p.y-p.r/2,p.r,p.r*0.7);}}c.globalAlpha=1;}
/* ---------- cizim yardimcilari ---------- */
function egg(c,x,y,s){elips(c,x,y,s*0.7,s*0.9,'#FFF8EC',K.koyu,3);}
function hen(c,x,y,s,z){var h=z?-Math.abs(Math.sin(z*12))*8:0;y+=h;elips(c,x,y,s,s*0.85,'#fff',K.koyu,3);elips(c,x-s*0.35,y+s*0.1,s*0.55,s*0.4,'#EDE7DD',K.koyu,2);daire(c,x+s*0.7,y-s*0.65,s*0.5,'#fff',K.koyu,3);daire(c,x+s*0.7,y-s*1.2,s*0.2,'#E9695F',K.koyu,2);daire(c,x+s*0.85,y-s*0.72,s*0.09,K.koyu);
 c.beginPath();c.moveTo(x+s*1.1,y-s*0.7);c.lineTo(x+s*1.5,y-s*0.55);c.lineTo(x+s*1.1,y-s*0.45);c.closePath();c.fillStyle='#F4A259';c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
function apple(c,x,y,s,f){daire(c,x,y,s,f||'#E9534F',K.koyu,3);elips(c,x+s*0.35,y-s*1.05,s*0.4,s*0.2,'#5FB874',K.koyu,2);c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.moveTo(x,y-s*0.9);c.lineTo(x,y-s*1.25);c.stroke();}
function lamb(c,x,y,s,hz){y-=hz||0;daire(c,x-s*0.5,y,s*0.55,'#fff',K.koyu,3);daire(c,x+s*0.1,y-s*0.2,s*0.6,'#fff',K.koyu,3);daire(c,x-s*0.1,y+s*0.15,s*0.55,'#fff',K.koyu,3);daire(c,x+s*0.75,y-s*0.1,s*0.4,'#6B5B57',K.koyu,3);
 daire(c,x+s*0.88,y-s*0.18,s*0.07,'#fff');c.strokeStyle=K.koyu;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x-s*0.4,y+s*0.6);c.lineTo(x-s*0.4,y+s*1.0);c.moveTo(x+s*0.2,y+s*0.6);c.lineTo(x+s*0.2,y+s*1.0);c.stroke();}
function hay(c,x,y,s,w){var o=w?Math.sin(w*30)*4*w:0;c.save();c.translate(x+o,y);c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(-s,-s*1.5,0,-s*1.5);c.quadraticCurveTo(s,-s*1.5,s,0);c.closePath();c.fillStyle='#E8C35A';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 c.strokeStyle='#C9A03D';c.lineWidth=2;c.beginPath();c.moveTo(-s*0.5,-s*0.2);c.lineTo(-s*0.2,-s*1.2);c.moveTo(s*0.1,-s*0.1);c.lineTo(s*0.2,-s*1.3);c.moveTo(s*0.6,-s*0.2);c.lineTo(s*0.4,-s*1.1);c.stroke();c.restore();}
function bunny(c,x,y,s,t){elips(c,x-s*0.35,y-s*1.2,s*0.2,s*0.55,'#fff',K.koyu,3);elips(c,x+s*0.35,y-s*1.2,s*0.2,s*0.55,'#fff',K.koyu,3);elips(c,x-s*0.35,y-s*1.2,s*0.08,s*0.35,K.pembe);elips(c,x+s*0.35,y-s*1.2,s*0.08,s*0.35,K.pembe);daire(c,x,y,s*0.8,'#fff',K.koyu,3);daire(c,x-s*0.28,y-s*0.1,s*0.08,K.koyu);daire(c,x+s*0.28,y-s*0.1,s*0.08,K.koyu);daire(c,x,y+s*0.15,s*0.1,K.pembe);}
function chick(c,x,y,s){daire(c,x,y,s*0.8,'#FFE070',K.koyu,3);daire(c,x-s*0.28,y-s*0.15,s*0.08,K.koyu);daire(c,x+s*0.28,y-s*0.15,s*0.08,K.koyu);c.beginPath();c.moveTo(x-s*0.15,y+s*0.05);c.lineTo(x+s*0.15,y+s*0.05);c.lineTo(x,y+s*0.3);c.closePath();c.fillStyle='#F4A259';c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
function flower(c,x,y,s,col,np,pl){s*=1+(pl||0)*0.2;c.strokeStyle='#5FB874';c.lineWidth=5;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+s*1.8);c.stroke();for(var i=0;i<np;i++){var a=i*6.2832/np;daire(c,x+Math.cos(a)*s*0.7,y+Math.sin(a)*s*0.7,s*0.45,col,K.koyu,2.5);}daire(c,x,y,s*0.42,K.sari,K.koyu,2.5);}
function bee(c,x,y,s,col,np,T){var w=Math.sin(T*40)*0.3;elips(c,x-s*0.3,y-s*0.7,s*0.35,s*0.55*(1+w),'rgba(255,255,255,.85)',K.koyu,2);elips(c,x+s*0.3,y-s*0.7,s*0.35,s*0.55*(1-w),'rgba(255,255,255,.85)',K.koyu,2);elips(c,x,y,s,s*0.75,col,K.koyu,3);
 c.fillStyle=K.koyu;c.fillRect(x-s*0.15,y-s*0.7,s*0.18,s*1.4);c.fillRect(x+s*0.35,y-s*0.55,s*0.15,s*1.1);for(var i=0;i<np;i++)daire(c,x-s*0.7+(i%3)*s*0.28,y-s*0.3+Math.floor(i/3)*s*0.35,s*0.09,'#fff');daire(c,x-s*0.95,y-s*0.1,s*0.1,K.koyu);}
function cow(c,x,y,s){elips(c,x,y,s*1.0,s*0.75,'#fff',K.koyu,4);elips(c,x-s*0.35,y-s*0.1,s*0.25,s*0.2,'#4A4A4A');elips(c,x+s*0.4,y+s*0.2,s*0.2,s*0.15,'#4A4A4A');daire(c,x-s*0.85,y-s*0.35,s*0.45,'#fff',K.koyu,4);elips(c,x-s*0.85,y-s*0.1,s*0.35,s*0.22,K.pembe,K.koyu,3);daire(c,x-s*0.95,y-s*0.5,s*0.07,K.koyu);daire(c,x-s*0.7,y-s*0.5,s*0.07,K.koyu);
 elips(c,x-s*1.2,y-s*0.7,s*0.15,s*0.1,'#fff',K.koyu,3);elips(c,x-s*0.5,y-s*0.7,s*0.15,s*0.1,'#fff',K.koyu,3);elips(c,x+s*0.1,y+s*0.8,s*0.28,s*0.2,K.pembe,K.koyu,3);}
function kova(c,x,y,w,h,f){c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x+w/2,y);c.lineTo(x+w*0.38,y+h);c.lineTo(x-w*0.38,y+h);c.closePath();c.fillStyle='#EEF3F7';c.fill();
 if(f>0){c.save();c.clip();c.fillStyle='#fff';c.fillRect(x-w,y+h*(1-f),w*2,h*f+2);c.fillStyle='#CFE9FF';c.fillRect(x-w,y+h*(1-f),w*2,4);c.restore();}
 c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x+w/2,y);c.lineTo(x+w*0.38,y+h);c.lineTo(x-w*0.38,y+h);c.closePath();c.lineWidth=4;c.strokeStyle=K.koyu;c.lineJoin='round';c.stroke();}
function sepetCiz(c,x,y,w,h){yuvarlak(c,x-w/2,y,w,h,12,'#C98A4B',K.koyu,4);c.strokeStyle='#A06A33';c.lineWidth=3;for(var i=1;i<5;i++){c.beginPath();c.moveTo(x-w/2+i*w/5,y+4);c.lineTo(x-w/2+i*w/5,y+h-4);c.stroke();}}
/* ---------- sticker ---------- */
var SPAL=['#FFD166','#FF8FA3','#6EC6FF','#7BD389'];
function stk(c,id,x,y,r){daire(c,x,y,r,SPAL[id%4],'#fff',5);c.lineWidth=2;c.strokeStyle=K.koyu;c.beginPath();c.arc(x,y,r+2,0,6.283);c.stroke();var d=Math.floor(id/4)%6,u=r*0.55;
 if(d===0){yildizYol(c,x,y,u);c.fillStyle='#fff';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}
 else if(d===1){c.beginPath();c.moveTo(x,y+u);c.bezierCurveTo(x-u*1.8,y-u*0.2,x-u*0.6,y-u*1.4,x,y-u*0.4);c.bezierCurveTo(x+u*0.6,y-u*1.4,x+u*1.8,y-u*0.2,x,y+u);c.fillStyle='#fff';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}
 else if(d===2){for(var i=0;i<5;i++){var a=i*1.2566;daire(c,x+Math.cos(a)*u*0.7,y+Math.sin(a)*u*0.7,u*0.45,'#fff',K.koyu,2);}daire(c,x,y,u*0.4,K.sari,K.koyu,2);}
 else if(d===3){c.strokeStyle='#fff';c.lineWidth=4;for(var j=0;j<8;j++){var b=j*0.785;c.beginPath();c.moveTo(x+Math.cos(b)*u*0.8,y+Math.sin(b)*u*0.8);c.lineTo(x+Math.cos(b)*u*1.2,y+Math.sin(b)*u*1.2);c.stroke();}daire(c,x,y,u*0.6,'#fff',K.koyu,3);}
 else if(d===4){apple(c,x,y+u*0.1,u*0.8,'#fff');}
 else{c.lineWidth=5;var cs=['#fff',K.koyu,'#fff'];for(var k=0;k<3;k++){c.strokeStyle=cs[k];c.beginPath();c.arc(x,y+u*0.5,u*(1.2-k*0.35),3.14,6.283);c.stroke();}}}
/* ---------- oyunlar ---------- */
var R={x:0,y:0,w:0,h:0},T0=0,D=null,SS={};
var G=[];
/* 0 yumurta */
G[0]={init:function(){var s=Math.min(40,R.w/9);SS={s:s,hens:[],drag:null,n:0,bx:R.x+R.w/2,by:R.y+R.h-86,bw:Math.min(240,R.w*0.55)};for(var i=0;i<3;i++)SS.hens.push({x:R.x+R.w*(0.2+0.3*i),y:R.y+R.h*0.2,tm:0.8+i*0.9,egg:null,hop:0});},
 upd:function(dt){SS.hens.forEach(function(h){h.hop=Math.max(0,h.hop-dt);if(h.egg){h.egg.sc=Math.min(1,h.egg.sc+dt*4);if(h.egg!==SS.drag)h.egg.x+=(h.x-h.egg.x)*Math.min(1,dt*12),h.egg.y+=(h.y+SS.s*1.5-h.egg.y)*Math.min(1,dt*12);}else{h.tm-=dt;if(h.tm<=0){h.egg={x:h.x,y:h.y+SS.s*0.8,sc:0};h.hop=0.4;h.tm=1.5+Math.random()*2;pn(2);}}});},
 draw:function(c){c.fillStyle='#8FD0A0';c.fillRect(R.x,R.y+R.h*0.34,R.w,R.h);SS.hens.forEach(function(h){elips(c,h.x,h.y+SS.s*1.4,SS.s*1.5,SS.s*0.35,'#E6C98A');hen(c,h.x,h.y,SS.s,h.hop);if(h.egg)egg(c,h.egg.x,h.egg.y,SS.s*0.8*h.egg.sc);});
  sepetCiz(c,SS.bx,SS.by,SS.bw,70);for(var i=0;i<Math.min(SS.n,10);i++)egg(c,SS.bx-SS.bw*0.36+(i%5)*SS.bw*0.18,SS.by+8-Math.floor(i/5)*14,16);if(SS.drag)egg(c,SS.drag.x,SS.drag.y,SS.s*0.9);},
 down:function(x,y){var b=null,bd=48;SS.hens.forEach(function(h){if(h.egg&&h.egg.sc>0.6){var d=Math.hypot(x-h.egg.x,y-h.egg.y);if(d<bd){bd=d;b=h.egg;}}});SS.drag=b;if(b){b.x=x;b.y=y;pn(1);}},
 move:function(x,y){if(SS.drag){SS.drag.x=x;SS.drag.y=y;}},
 up:function(){var e=SS.drag;if(!e)return;SS.drag=null;if(Math.abs(e.x-SS.bx)<SS.bw*0.6&&e.y>SS.by-70&&e.y<SS.by+90){SS.hens.forEach(function(h){if(h.egg===e)h.egg=null;});SS.n++;pn(5+SS.n%4);pat(SS.bx,SS.by,6,1);}},
 dbg:function(){var o=[{k:'sepet',x:SS.bx,y:SS.by+30}];SS.hens.forEach(function(h,i){if(h.egg)o.push({k:'yumurta'+i,x:h.egg.x,y:h.egg.y});});return o;}};
/* 1 sagma */
G[1]={init:function(){var s=Math.min(R.w*0.26,R.h*0.26,110);SS={s:s,cx:R.x+R.w/2,cy:R.y+R.h*0.3,f:0,n:0,p:0,pk:0};SS.ux=SS.cx+s*0.1;SS.uy=SS.cy+s*0.95;SS.ky=SS.uy+s*0.75;},
 upd:function(dt){SS.p=(M.t%0.9)/0.9;SS.pk=Math.max(0,SS.pk-dt);},
 draw:function(c,r,T){c.fillStyle='#CFEFC4';c.fillRect(R.x,R.y+R.h*0.45,R.w,R.h);cow(c,SS.cx,SS.cy,SS.s);var u=SS.s*0.28+18;c.globalAlpha=0.9;c.strokeStyle=SS.pk>0?K.sari:'#fff';c.lineWidth=6;c.beginPath();c.arc(SS.ux,SS.uy,48+(1-SS.p)*46,0,6.283);c.stroke();c.globalAlpha=1;
  c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.arc(SS.ux,SS.uy,48,0,6.283);c.stroke();var bw=Math.min(150,R.w*0.4);kova(c,SS.ux,SS.ky,bw,Math.min(100,R.h*0.2),SS.f);},
 down:function(x,y){if(Math.hypot(x-SS.ux,y-SS.uy)>84)return;var good=SS.p>0.78||SS.p<0.14;SS.f+=good?0.1:0.05;pat(SS.ux,SS.uy+20,good?5:2,good?1:2);if(good){SS.pk=0.4;pn(5+rnd(4));}else pn(rnd(4));if(SS.f>=1){SS.f=0;SS.n++;pat(SS.ux,SS.ky,10,0);pn(9);}},
 dbg:function(){return [{k:'meme',x:SS.ux,y:SS.uy}];}};
/* 2 elma */
G[2]={init:function(){SS={a:[],tm:0.4,bx:R.x+R.w/2,tx:R.x+R.w/2,n:0,by:R.y+R.h-80,bw:Math.min(150,R.w*0.4),dr:false};},
 upd:function(dt){SS.tm-=dt;if(SS.tm<=0){SS.tm=0.7+Math.random()*0.4;SS.a.push({x:R.x+R.w*(0.12+0.76*Math.random()),y:R.y+R.h*0.2,vy:50,g:Math.random()<0.2,l:0});}
  SS.bx+=(SS.tx-SS.bx)*Math.min(1,dt*14);var gy=R.y+R.h-26;for(var i=SS.a.length-1;i>=0;i--){var a=SS.a[i];if(a.l>0){a.l+=dt;if(a.l>1.6)SS.a.splice(i,1);continue;}a.vy+=240*dt;a.y+=a.vy*dt;
   if(a.vy>0&&a.y>=SS.by-12&&a.y<SS.by+30&&Math.abs(a.x-SS.bx)<SS.bw/2+8){SS.a.splice(i,1);SS.n++;pn(4+SS.n%6);pat(SS.bx,SS.by,3,1);}else if(a.y>=gy){a.y=gy;a.l=0.01;}}},
 draw:function(c){c.fillStyle='#BFE6A8';c.fillRect(R.x,R.y+R.h*0.5,R.w,R.h);c.fillStyle='#8B5E3C';c.fillRect(R.x+R.w/2-14,R.y+R.h*0.12,28,R.h*0.3);elips(c,R.x+R.w/2,R.y+R.h*0.13,Math.min(R.w*0.45,260),R.h*0.14,'#5FB874',K.koyu,4);
  SS.a.forEach(function(a){c.globalAlpha=a.l>1?Math.max(0,1.6-a.l)/0.6:1;apple(c,a.x,a.y,20,a.g?'#FFD54A':null);c.globalAlpha=1;});sepetCiz(c,SS.bx,SS.by,SS.bw,60);for(var i=0;i<Math.min(SS.n,6);i++)apple(c,SS.bx-SS.bw*0.3+i*SS.bw*0.12,SS.by+4,13);},
 down:function(x){SS.dr=true;SS.tx=Math.max(R.x+SS.bw/2,Math.min(R.x+R.w-SS.bw/2,x));},move:function(x){if(SS.dr)SS.tx=Math.max(R.x+SS.bw/2,Math.min(R.x+R.w-SS.bw/2,x));},up:function(){SS.dr=false;},
 dbg:function(){return [{k:'sepet',x:SS.bx,y:SS.by}].concat(SS.a.slice(0,3).map(function(a,i){return {k:'elma'+i,x:a.x,y:a.y};}));}};
/* 3 kuzu */
G[3]={init:function(){SS={l:[],tm:0.3,n:0,gy:R.y+R.h*0.62,fx:R.x+R.w/2};},
 upd:function(dt){SS.tm-=dt;if(SS.tm<=0){SS.tm=1.6+Math.random()*0.8;SS.l.push({x:R.x-40,h:-1,sc:Math.random()*6});}
  for(var i=SS.l.length-1;i>=0;i--){var a=SS.l[i];a.x+=62*dt;if(a.h>=0){a.h+=dt;if(a.h>0.7)a.h=-1;}if(a.x>R.x+R.w+60)SS.l.splice(i,1);}},
 draw:function(c){c.fillStyle='#BFE6A8';c.fillRect(R.x,SS.gy-30,R.w,R.h);var fx=SS.fx;c.strokeStyle='#C98A4B';c.lineWidth=8;c.lineCap='round';for(var k=-1;k<=1;k++){c.beginPath();c.moveTo(fx+k*30,SS.gy-60);c.lineTo(fx+k*30,SS.gy+20);c.stroke();}c.lineWidth=7;c.beginPath();c.moveTo(fx-42,SS.gy-35);c.lineTo(fx+42,SS.gy-35);c.moveTo(fx-42,SS.gy-8);c.lineTo(fx+42,SS.gy-8);c.stroke();
  SS.l.forEach(function(a){var hz=a.h>=0?Math.sin(a.h/0.7*3.1416)*90:0;lamb(c,a.x,SS.gy+(a.h<0?Math.sin(a.x*0.08)*2:0)-14,32,hz);});
  for(var i=0;i<10;i++){var on=i<SS.n%10||(SS.n>0&&SS.n%10===0);daire(c,R.x+R.w/2-117+i*26,R.y+26,10,on?K.sari:'rgba(255,255,255,.7)',K.koyu,2.5);}},
 down:function(x,y){var b=null,bd=70;SS.l.forEach(function(a){if(a.h<0){var d=Math.hypot(x-a.x,y-(SS.gy-14));if(d<bd){bd=d;b=a;}}});if(b){b.h=0;SS.n++;pn(SS.n%10);pat(b.x,SS.gy-30,3,1);}},
 dbg:function(){return SS.l.slice(0,3).map(function(a,i){return {k:'kuzu'+i,x:a.x,y:SS.gy-14};});}};
/* 4 saklambac */
G[4]={init:function(){var cols=Math.max(2,Math.min(5,Math.floor(R.w/130))),n=cols>3?5:6;if(R.h>R.w)n=6;var rows=Math.ceil(n/cols),s=Math.min(62,R.w/cols/2.2,R.h/rows/2.2);SS={s:s,st:[],a:-1,f:-1,tf:0,hint:0,n:0,tp:rnd(2)};
  for(var i=0;i<n;i++){var r0=Math.floor(i/cols),cin=Math.min(cols,n-r0*cols);SS.st.push({x:R.x+R.w/2+((i%cols)-(cin-1)/2)*(R.w/cols),y:R.y+R.h*(0.3+0.6*(r0+0.5)/rows)*0.9+s*0.8,w:0});}SS.a=rnd(n);},
 upd:function(dt){SS.hint+=dt;SS.st.forEach(function(s){s.w=Math.max(0,s.w-dt);});if(SS.f>=0){SS.tf-=dt;if(SS.tf<=0){var o=SS.f;SS.f=-1;do{SS.a=rnd(SS.st.length);}while(SS.a===o);SS.hint=0;SS.tp=rnd(2);}}},
 draw:function(c,r,T){c.fillStyle='#CFEFC4';c.fillRect(R.x,R.y,R.w,R.h);SS.st.forEach(function(s,i){var hid=i===SS.a,f=i===SS.f,s2=SS.s;if(hid||f){var up=f?Math.min(1,(1.4-SS.tf)/0.3)*s2*0.9:(SS.hint>6?Math.abs(Math.sin(T*3))*s2*0.25:0);var ax=s.x,ay=s.y-s2*0.9-up;if(SS.tp)bunny(c,ax,ay,s2*0.55);else chick(c,ax,ay,s2*0.6);}
   hay(c,s.x,s.y,s2,s.w*0.4);if(f){c.globalAlpha=Math.max(0,SS.tf/1.4);yildizYol(c,s.x,s.y-s2*2.2,16);c.fillStyle=K.sari;c.fill();c.globalAlpha=1;}});},
 down:function(x,y){for(var i=0;i<SS.st.length;i++){var s=SS.st[i];if(Math.hypot(x-s.x,y-(s.y-SS.s*0.6))<SS.s*1.2){if(SS.f>=0)return;s.w=0.4;if(i===SS.a){SS.f=i;SS.tf=1.4;SS.n++;pn(7);pn(9);pat(s.x,s.y-SS.s*1.5,10,1);}else pn(rnd(3));return;}}},
 dbg:function(){return SS.st.map(function(s,i){return {k:(i===SS.a?'saklanan':'saman')+i,x:s.x,y:s.y-SS.s*0.6};});}};
/* 5 ari-cicek */
G[5]={init:function(){var s=Math.min(R.w/8,54);SS={s:s,fl:[],b:null,n:0,tm:0,hx:R.x+R.w/2,hy:R.y+R.h*0.8};for(var i=0;i<3;i++)SS.fl.push({x:R.x+R.w*(1+2*i)/6,y:R.y+R.h*0.3,pl:0});SS.b={x:SS.hx,y:SS.hy,c:rnd(3),st:0,fx:0,fy:0,t:0};},
 upd:function(dt){SS.fl.forEach(function(f){f.pl=Math.max(0,f.pl-dt*2);});var b=SS.b;if(!b){SS.tm-=dt;if(SS.tm<=0)SS.b={x:SS.hx,y:SS.hy+60,c:rnd(3),st:0,t:0};return;}
  if(b.st===0){b.y+=(SS.hy-b.y)*Math.min(1,dt*8);}else if(b.st===2){b.x+=(SS.hx-b.x)*Math.min(1,dt*7);b.y+=(SS.hy-b.y)*Math.min(1,dt*7);if(Math.hypot(b.x-SS.hx,b.y-SS.hy)<6)b.st=0;}else if(b.st===3){b.t+=dt;b.x+=(b.fx-b.x)*Math.min(1,dt*10);b.y+=(b.fy-b.y)*Math.min(1,dt*10);if(b.t>0.7){SS.b=null;SS.tm=0.3;}}},
 draw:function(c,r,T){c.fillStyle='#CFEFC4';c.fillRect(R.x,R.y,R.w,R.h);c.fillStyle='#B8E0A0';c.fillRect(R.x,R.y+R.h*0.6,R.w,R.h);SS.fl.forEach(function(f,i){flower(c,f.x,f.y,SS.s,CO[i],NP[i],f.pl);});var b=SS.b;if(b)bee(c,b.x,b.y+(b.st===0?Math.sin(T*4)*4:0),SS.s*0.7,CO[b.c],NP[b.c],T);},
 down:function(x,y){var b=SS.b;if(b&&b.st===0&&Math.hypot(x-b.x,y-b.y)<64){b.st=1;pn(3);}},
 move:function(x,y){var b=SS.b;if(b&&b.st===1){b.x=x;b.y=y;}},
 up:function(){var b=SS.b;if(!b||b.st!==1)return;for(var i=0;i<3;i++){var f=SS.fl[i];if(Math.hypot(b.x-f.x,b.y-f.y)<SS.s*1.5){if(i===b.c){b.st=3;b.t=0;b.fx=f.x;b.fy=f.y;f.pl=1;SS.n++;pn(6);pn(9);pat(f.x,f.y,8,1);return;}}}b.st=2;pn(0);},
 dbg:function(){var o=SS.fl.map(function(f,i){return {k:'cicek'+i,x:f.x,y:f.y};});if(SS.b)o.push({k:'ari',renk:SS.b.c,x:SS.b.x,y:SS.b.y});return o;}};
/* ---------- iskelet ---------- */
function alan(d){R.x=d.SA.l+10;R.y=d.SA.t+124;R.w=d.W-d.SA.l-d.SA.r-20;R.h=d.H-d.SA.t-d.SA.b-R.y-10;}
function btn(d){var D=d.D,a=D.ses.x+D.ses.w+12,m=a+80;if(m+68>D.kavanoz.x-8)return {x:D.ses.x,y:D.ses.y+76,w:68,h:68};return {x:m,y:D.ses.y,w:68,h:68};}
function albumAcik(){try{var s=window.__dbg.surpriz;return !!(s&&(s.albumAcik||s.yikama));}catch(e){return false;}}
function ikon(c,i,x,y,s){var T=0;if(i===0){sepetCiz(c,x,y+s*0.2,s*1.2,s*0.5);egg(c,x-s*0.3,y+s*0.15,s*0.35);egg(c,x+s*0.25,y+s*0.1,s*0.35);hen(c,x,y-s*0.45,s*0.3);}
 else if(i===1){cow(c,x-s*0.1,y-s*0.2,s*0.4);kova(c,x+s*0.15,y+s*0.2,s*0.6,s*0.5,0.6);}
 else if(i===2){c.fillStyle='#5FB874';elips(c,x,y-s*0.4,s*0.7,s*0.35,'#5FB874',K.koyu,3);apple(c,x-s*0.3,y-s*0.05,s*0.2);apple(c,x+s*0.35,y+s*0.1,s*0.2);sepetCiz(c,x,y+s*0.4,s*0.9,s*0.4);}
 else if(i===3){lamb(c,x-s*0.1,y,s*0.5,0);c.strokeStyle='#C98A4B';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x+s*0.55,y-s*0.4);c.lineTo(x+s*0.55,y+s*0.6);c.moveTo(x+s*0.2,y+s*0.1);c.lineTo(x+s*0.9,y+s*0.1);c.stroke();}
 else if(i===4){bunny(c,x-s*0.1,y-s*0.2,s*0.35);hay(c,x+s*0.15,y+s*0.6,s*0.6,0);}
 else{flower(c,x-s*0.3,y-s*0.2,s*0.35,CO[0],4,0);bee(c,x+s*0.35,y+s*0.1,s*0.3,CO[1],5,0);}}
var KC=['#FFE7B0','#FFD3D9','#CFEFC4','#E7F3FF','#EBDDFF','#FFF1A8'];
function menuYerles(){var d=C.durum(),cols=d.W>d.H?3:2,rows=NG/cols,gp=14;alan(d);var cw=(R.w-(cols-1)*gp)/cols,ch=(R.h-(rows-1)*gp)/rows;cw=Math.max(120,Math.min(cw,300));ch=Math.max(120,Math.min(ch,260));var tw=cols*cw+(cols-1)*gp,x0=R.x+(R.w-tw)/2;M.kart=[];for(var i=0;i<NG;i++)M.kart.push({x:x0+(i%cols)*(cw+gp),y:R.y+Math.floor(i/cols)*(ch+gp),w:cw,h:ch});}
function ac(){M.acik=true;M.g=-1;menuYerles();pn(5);}
function oyunBasla(i){var d=C.durum();alan(d);M.g=i;M.kal=DUR;M.t=0;M.kut=0;M.cf=[];G[i].init();pn(7);}
function bitir(){var sah=[],k;for(k=0;k<24;k++)if(M.sus.indexOf(k)<0)sah.push(k);M.sid=sah.length?sah[rnd(sah.length)]:rnd(24);if(M.sus.indexOf(M.sid)<0){M.sus.push(M.sid);susYaz();}M.kut=0.001;M.cf=[];pat(0,0,0);var d=C.durum();for(k=0;k<4;k++)pat(d.W*(0.2+0.2*k),d.H*0.3,18,0);pn(5);pn(7);pn(9);try{ADW.efekt('yay');ADW.muzik.dans(true,1600);}catch(e){}}
function geri(){if(!M.acik)return false;if(M.g>=0){M.g=-1;M.kut=0;M.cf=[];menuYerles();return true;}M.acik=false;return true;}
function bas(x,y){var d=C.durum();if(!M.acik){if(d.popup||albumAcik())return false;if(ic(btn(d),x,y)){ac();return true;}return false;}
 if(ic(d.D.ses,x,y))return false;
 if(M.g<0){for(var i=0;i<NG;i++)if(ic(M.kart[i],x,y)){oyunBasla(i);return true;}return true;}
 if(M.kut>0){if(M.kut>1.2)geri();return true;}
 if(G[M.g].down)G[M.g].down(x,y);return true;}
function mov(x,y){if(M.acik&&M.g>=0&&M.kut===0&&G[M.g].move)G[M.g].move(x,y);}
function bit(){if(M.acik&&M.g>=0&&M.kut===0&&G[M.g].up)G[M.g].up();}
function ciz(c,T){var d=C.durum();if(d.mod!=='hub'){M.acik=false;return;}var dt=Math.min(0.05,Math.max(0,T-T0));T0=T;
 if(!M.acik){if(d.popup||albumAcik())return;var b=btn(d),x=b.x+34,y=b.y+34;daire(c,x,y,34,K.krem,K.koyu,4);var q=[K.pembe,K.mavi,K.yesil,K.sari];for(var i=0;i<4;i++)daire(c,x+(i%2?10:-10),y+(i<2?-10:10),9,q[i],K.koyu,2);return;}
 var g=c.createLinearGradient(0,0,0,d.H);g.addColorStop(0,'#BFE6FF');g.addColorStop(1,'#E6F6D5');c.fillStyle=g;c.fillRect(0,0,d.W,d.H);alan(d);
 if(M.g<0){if(M.kart.length!==NG||Math.abs(M.kart[0].y-R.y)>1)menuYerles();for(var j=0;j<NG;j++){var k=M.kart[j];yuvarlak(c,k.x,k.y,k.w,k.h,22,KC[j],K.koyu,5);ikon(c,j,k.x+k.w/2,k.y+k.h/2,Math.min(k.w,k.h)*0.46);}
  for(var s=0;s<Math.min(M.sus.length,12);s++)stk(c,M.sus[s],d.SA.l+120+s*34,d.SA.t+110,13);return;}
 var cw=d.W-d.SA.l-d.SA.r-32,bx=d.SA.l+16,by=d.SA.t+84;
 if(M.kut===0){M.t+=dt;M.kal-=dt;if(M.kal<=0){M.kal=0;bitir();}else{G[M.g].upd(dt);}}
 else{M.kut+=dt;if(M.kut<5&&M.cf.length<60&&Math.random()<0.4)pat(d.W*Math.random(),d.H*0.15,2,0);if(M.kut>7)geri();}
 if(M.g>=0){G[M.g].draw(c,R,T);cfGun(dt);
  yuvarlak(c,bx,by,cw,26,13,'#fff',K.koyu,4);var fr=1-M.kal/DUR;if(fr>0){yuvarlak(c,bx+2,by+2,Math.max(22,(cw-4)*fr),22,11,'#FFE08A');}var sx=bx+13+(cw-26)*fr;
  for(var r2=0;r2<8;r2++){var a=r2*0.785+T;c.strokeStyle=K.sari;c.lineWidth=3;c.beginPath();c.moveTo(sx+Math.cos(a)*20,by+13+Math.sin(a)*20);c.lineTo(sx+Math.cos(a)*27,by+13+Math.sin(a)*27);c.stroke();}daire(c,sx,by+13,17,'#FFC93C',K.koyu,3);
  cfCiz(c);
  if(M.kut>0){c.fillStyle='rgba(255,255,255,'+Math.min(0.7,M.kut)+')';c.fillRect(0,0,d.W,d.H);var sc=Math.min(1,M.kut*2.5);sc=sc<1?sc*1.15:1+Math.sin(T*4)*0.04;var rr=Math.min(d.W,d.H)*0.24*sc;stk(c,M.sid,d.W/2,d.H/2,rr);for(var e=0;e<3;e++){yildizYol(c,d.W/2+(e-1)*rr*1.5,d.H/2-rr*1.4+Math.abs(e-1)*18,20+(e===1?8:0));c.fillStyle=K.sari;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}cfCiz(c);}}}
function dbgOku(){var d=C.durum(),o={acik:M.acik,oyun:M.g>=0?AD[M.g]:null,kal:Math.ceil(M.kal),durum:!M.acik?'kapali':M.g<0?'menu':M.kut>0?'kutlama':'oyun',sticker:M.sus.length,son:M.sid,parcacik:M.cf.length,dugme:btn(d),kartlar:M.kart.map(function(k){return {x:Math.round(k.x),y:Math.round(k.y),w:Math.round(k.w),h:Math.round(k.h)};})};
 if(M.g>=0&&M.kut===0){try{o.hedefler=G[M.g].dbg().map(function(h){var r={};for(var k in h)r[k]=typeof h[k]==='number'?Math.round(h[k]):h[k];return r;});}catch(e){}}return o;}
C.ek({bas:bas,mov:mov,bit:bit,ciz:ciz,geri:geri});C.ekDbg('mini',dbgOku);
})();
