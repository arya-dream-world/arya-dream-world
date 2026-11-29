/* zoo: jasmin-kulup - Jasmin Club kedi evi: kedi sev, tuy cubugu, yumak, mama. Kaybettirmez, yazi yok (yalniz tabela). */
(function(){'use strict';
var C=window.C;if(!C)return;
var K=C.K,MINB=64;
var RENK=[{c:'#F2A24A',d:'#C97A22',b:'#FBD9A8',t:'tekir'},{c:'#FFFFFF',d:'#D8D8E4',b:'#FFFFFF',t:''},{c:'#A9B0BA',d:'#7E8794',b:'#D5D9DF',t:''},{c:'#3A3A44',d:'#1F1F26',b:'#FFFFFF',t:'sb'}];
var ARAC=['tuy','yumak','mama'];
var st=null,bgC=null,bgW=0,bgH=0,onceki=C.hayvanCiz;
function dp(c,x,y,r,f,s,lw){C.daire(c,x,y,r,f,s,lw);}
function icinde(r,x,y){return r&&x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}
function r8(r){return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h)};}
/* ---- kedi cizimi: merkez x,y, boyut s; o={r,goz:0/1,yuv:0/1,wag:-1..1} ---- */
function kedi(c,x,y,s,o){var R=o.r,w=o.wag||0,kapali=o.goz,yuv=o.yuv,i,sg;c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';
 c.beginPath();c.moveTo(s*0.24,s*0.2);c.quadraticCurveTo(s*(0.58+0.08*w),s*0.2,s*(0.5+0.2*w),-s*0.14);
 c.lineWidth=s*0.15;c.strokeStyle=K.koyu;c.stroke();c.lineWidth=s*0.1;c.strokeStyle=R.c;c.stroke();
 if(yuv){C.elips(c,0,s*0.2,s*0.4,s*0.22,R.b,K.koyu,3);for(i=-1;i<=1;i+=2){C.elips(c,i*s*0.26,-s*0.02,s*0.07,s*0.12,R.c,K.koyu,3);C.elips(c,i*s*0.1,s*0.02,s*0.07,s*0.12,R.c,K.koyu,3);}}
 else{C.elips(c,0,s*0.16,s*0.31,s*0.27,R.c,K.koyu,3);if(R.t==='tekir'){c.lineWidth=3;c.strokeStyle=R.d;for(i=-1;i<=1;i++){c.beginPath();c.moveTo(i*s*0.14-s*0.05,s*0.06);c.lineTo(i*s*0.14+s*0.02,s*0.18);c.stroke();}}
  if(R.t==='sb')C.elips(c,0,s*0.26,s*0.15,s*0.16,R.b);
  C.elips(c,-s*0.13,s*0.37,s*0.1,s*0.065,R.t==='sb'?R.b:R.c,K.koyu,3);C.elips(c,s*0.13,s*0.37,s*0.1,s*0.065,R.t==='sb'?R.b:R.c,K.koyu,3);}
 var hy=yuv?-s*0.1:-s*0.2;
 for(sg=-1;sg<=1;sg+=2){c.beginPath();c.moveTo(sg*s*0.25,hy-s*0.1);c.lineTo(sg*s*0.2,hy-s*0.4);c.lineTo(sg*s*0.04,hy-s*0.24);c.closePath();c.fillStyle=R.c;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
  c.beginPath();c.moveTo(sg*s*0.2,hy-s*0.2);c.lineTo(sg*s*0.18,hy-s*0.32);c.lineTo(sg*s*0.1,hy-s*0.23);c.closePath();c.fillStyle='#FFB3C7';c.fill();}
 dp(c,0,hy,s*0.27,R.c,K.koyu,3);
 if(R.t==='tekir'){c.lineWidth=3;c.strokeStyle=R.d;for(i=-1;i<=1;i++){c.beginPath();c.moveTo(i*s*0.07,hy-s*0.27);c.lineTo(i*s*0.07,hy-s*0.18);c.stroke();}}
 if(R.t==='sb'){C.elips(c,0,hy+s*0.08,s*0.14,s*0.11,R.b);c.beginPath();c.moveTo(0,hy-s*0.27);c.lineTo(-s*0.03,hy-s*0.1);c.lineTo(s*0.03,hy-s*0.1);c.closePath();c.fillStyle=R.b;c.fill();}
 for(sg=-1;sg<=1;sg+=2){var ex=sg*s*0.11,ey=hy-s*0.02;
  if(kapali){c.beginPath();c.arc(ex,ey+s*0.02,s*0.05,3.4,6.0);c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}
  else{dp(c,ex,ey,s*0.05,K.koyu);dp(c,ex+s*0.015,ey-s*0.015,s*0.017,'#fff');}
  dp(c,sg*s*0.19,hy+s*0.06,s*0.04,'rgba(255,120,150,0.35)');}
 c.beginPath();c.moveTo(-s*0.03,hy+s*0.05);c.lineTo(s*0.03,hy+s*0.05);c.lineTo(0,hy+s*0.09);c.closePath();c.fillStyle='#FF8FAB';c.fill();
 c.lineWidth=2.5;c.strokeStyle=K.koyu;c.beginPath();c.moveTo(0,hy+s*0.09);c.quadraticCurveTo(-s*0.04,hy+s*0.14,-s*0.07,hy+s*0.11);c.moveTo(0,hy+s*0.09);c.quadraticCurveTo(s*0.04,hy+s*0.14,s*0.07,hy+s*0.11);c.stroke();
 c.lineWidth=1.8;c.strokeStyle=K.koyu;for(sg=-1;sg<=1;sg+=2)for(i=-1;i<=1;i++){c.beginPath();c.moveTo(sg*s*0.16,hy+s*0.09);c.lineTo(sg*s*0.38,hy+s*0.07+i*s*0.05);c.stroke();}
 c.restore();}
/* harita slotu: jasmin icin turuncu kedi */
C.hayvanCiz=function(c,id,x,y,s,mod){if(id==='jasmin'){kedi(c,x,y+s*0.05,s*0.85,{r:RENK[0],goz:mod==='mutlu'?1:0,wag:0});return;}return onceki.apply(this,arguments);};
/* ---- simgeler ---- */
function simge(c,t,x,y,s){var r=s*0.5;c.save();c.lineCap='round';c.lineJoin='round';
 if(t==='tuy'){c.lineWidth=4;c.strokeStyle=K.koyu;c.beginPath();c.moveTo(x-r*0.7,y+r*0.7);c.lineTo(x+r*0.1,y-r*0.1);c.stroke();
  C.elips(c,x+r*0.3,y-r*0.35,r*0.5,r*0.2,'#FF8FAB',K.koyu,3);C.elips(c,x+r*0.45,y-r*0.1,r*0.4,r*0.16,'#B58CFF',K.koyu,3);}
 else if(t==='yumak'){dp(c,x,y,r*0.62,'#B58CFF',K.koyu,3);c.lineWidth=2.5;c.strokeStyle='#E8D8FF';c.beginPath();c.arc(x,y,r*0.38,0.3,3.8);c.moveTo(x-r*0.5,y+r*0.1);c.quadraticCurveTo(x,y-r*0.5,x+r*0.5,y+r*0.2);c.stroke();}
 else if(t==='mama'){c.beginPath();c.moveTo(x-r*0.7,y-r*0.1);c.lineTo(x+r*0.7,y-r*0.1);c.lineTo(x+r*0.5,y+r*0.5);c.lineTo(x-r*0.5,y+r*0.5);c.closePath();c.fillStyle='#FF8FAB';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
  for(var i=-1;i<=1;i++)dp(c,x+i*r*0.3,y-r*0.2,r*0.14,'#C97A22',K.koyu,2);}
 else if(t==='ev'){c.beginPath();c.moveTo(x-r*0.7,y);c.lineTo(x,y-r*0.65);c.lineTo(x+r*0.7,y);c.lineTo(x+r*0.5,y);c.lineTo(x+r*0.5,y+r*0.6);c.lineTo(x-r*0.5,y+r*0.6);c.lineTo(x-r*0.5,y);c.closePath();c.fillStyle='#fff';c.fill();c.lineWidth=3.5;c.strokeStyle=K.koyu;c.stroke();}
 c.restore();}
function kalp(c,x,y,r){c.beginPath();c.moveTo(x,y+r*0.9);c.bezierCurveTo(x-r*1.6,y-r*0.2,x-r*0.6,y-r*1.3,x,y-r*0.4);c.bezierCurveTo(x+r*0.6,y-r*1.3,x+r*1.6,y-r*0.2,x,y+r*0.9);c.closePath();c.fillStyle='#FF5C8A';c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
/* ---- durum ---- */
function reset(){return {k:[],yildiz:0,drag:null,pet:null,part:[],bKapi:null,arac:[],W:0,H:0,cs:90,son:Date.now(),tmr:0};}
function duzen(){var o=C.ortam(),W=o.W,H=o.H,SA=o.SA,i,n=RENK.length;st.W=W;st.H=H;
 var yat=W>H*1.15,P=yat?[[0.16,0.62],[0.36,0.62],[0.56,0.62],[0.76,0.62]]:[[0.28,0.5],[0.68,0.5],[0.28,0.7],[0.68,0.7]];
 st.cs=yat?Math.min(W*0.17,H*0.3,150):Math.min(W*0.3,H*0.14,130);
 for(i=0;i<n;i++){var k=st.k[i];if(!k){k={r:RENK[i],ilk:false,oks:0,oyunT:0,gozT:0,yuvT:0,ox:0,oy:0,hs:0,kalpT:0,ad:''};st.k.push(k);}k.hx=W*P[i][0];k.hy=H*P[i][1];}
 var bs=Math.max(MINB,68),gap=14,tot=3*bs+2*gap,x0=(W-tot)/2,y=H-SA.b-bs-12;
 st.arac=ARAC.map(function(a,j){return {t:a,x:x0+j*(bs+gap),y:y,w:bs,h:bs};});
 st.bKapi={x:SA.l+96,y:SA.t+16,w:bs,h:bs};bgC=null;}
function bgYap(W,H){var b=document.createElement('canvas'),d=C.ortam().DPR||1,c,i;b.width=Math.round(W*d);b.height=Math.round(H*d);c=b.getContext('2d');c.scale(d,d);
 var fy=H*0.4;c.fillStyle='#FFD9E6';c.fillRect(0,0,W,fy);for(i=0;i<W;i+=48){c.fillStyle=(i/48)%2?'#FFCADB':'#FFD9E6';c.fillRect(i,0,24,fy);}
 c.fillStyle='#E4D2F7';c.fillRect(0,fy,W,H-fy);c.fillStyle='#CDB4EE';c.fillRect(0,fy,W,8);
 for(i=0;i<8;i++){c.fillStyle=i%2?'#EBDDFA':'#DCC8F3';c.fillRect(0,fy+16+i*(H-fy)/8,W,2);}
 /* pencere */
 var ww=Math.min(130,W*0.3),wh=ww*0.95,wx=W*0.5-ww/2,wy=Math.max(st.bKapi.y+st.bKapi.h+8,fy*0.45);if(wy+wh>fy-6)wh=Math.max(60,fy-6-wy);
 C.yuvarlak(c,wx,wy,ww,wh,14,'#BFE6FF',K.koyu,5);dp(c,wx+ww*0.7,wy+wh*0.3,ww*0.1,'#FFF3B0');c.lineWidth=4;c.strokeStyle=K.koyu;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
 C.yuvarlak(c,wx-8,wy+wh-4,ww+16,10,5,'#B58CFF',K.koyu,3);
 /* tirmalama agaci (sag) */
 var tx=W-Math.max(36,W*0.1),ty=fy+H*0.06;c.fillStyle='#E2B77A';c.fillRect(tx-9,fy-H*0.18,18,ty-(fy-H*0.18)+H*0.08);c.lineWidth=2;c.strokeStyle='#A8793E';for(i=0;i<9;i++){var yy=fy-H*0.18+i*((ty-(fy-H*0.18)+H*0.08)/9);c.beginPath();c.moveTo(tx-9,yy);c.lineTo(tx+9,yy+6);c.stroke();}
 C.yuvarlak(c,tx-34,fy-H*0.2,68,16,8,'#B58CFF',K.koyu,3);C.yuvarlak(c,tx-34,ty+H*0.06,68,16,8,'#B58CFF',K.koyu,3);dp(c,tx+26,fy-H*0.2-10,9,'#FF8FAB',K.koyu,2);
 /* yastiklar + mama kabi dekoru */
 var cu=[['#FF9EBB',0.1,0.9],['#C3A4F2',0.5,0.9],['#FFC2D6',0.9,0.9]];
 /* tabela */
 var tw=Math.min(W-st.bKapi.x-st.bKapi.w-SA0()-100,240);if(tw>110){var sx=st.bKapi.x+st.bKapi.w+14;C.yuvarlak(c,sx,SA0()+16,tw,54,16,'#B58CFF',K.koyu,4);c.fillStyle='#fff';c.font='800 22px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Jasmin Club',sx+tw/2,SA0()+43);}
 for(i=0;i<st.k.length;i++){var k=st.k[i];C.elips(c,k.hx,k.hy+st.cs*0.42,st.cs*0.52,st.cs*0.17,cu[i%3][0],K.koyu,3);}
 bgC=b;bgW=W;bgH=H;}
function SA0(){return C.ortam().SA.t;}
function kedide(k,x,y){var r=st.cs*0.6;return Math.abs(x-k.hx-k.ox)<r&&Math.abs(y-k.hy-k.oy)<r;}
function kalpAt(x,y,n){for(var i=0;i<n&&st.part.length<40;i++)st.part.push({x:x+(Math.random()-0.5)*st.cs*0.5,y:y,vx:(Math.random()-0.5)*40,vy:-50-Math.random()*40,t:0,om:1+Math.random()*0.5});}
function mutlu(k,tur,s0){var now=Date.now();k.gozT=now+2800;k.yuvT=tur==='oks'?now+2400:0;k.oks=0;k.oyunT=0;C.efekt('pop');kalpAt(k.hx,k.hy-st.cs*0.3,6);
 if(!k.ilk){k.ilk=true;if(st.yildiz<3){st.yildiz++;try{C.yildizEkle(1);}catch(e){}C.efekt('cin');}}
 setTimeout(function(){if(st===s0&&Date.now()>=k.gozT-60){k.gozT=0;k.yuvT=0;}},2900);}
function pozOku(x,y){return {x:x,y:y};}
C.sahne('jasmin',{
 kur:function(){st=reset();duzen();},
 cik:function(){if(st)clearTimeout(st.tmr);st=null;bgC=null;},
 bas:function(x,y){if(!st)return;st.son=Date.now();
  if(icinde(st.bKapi,x,y)){C.efekt('tik');C.git('harita');return;}
  for(var i=0;i<st.arac.length;i++)if(icinde(st.arac[i],x,y)){st.drag={t:st.arac[i].t,x:x,y:y};C.efekt('tik');return;}
  var best=null,j;for(j=0;j<st.k.length;j++)if(kedide(st.k[j],x,y)&&(!best||st.k[j].hy>best.hy))best=st.k[j];
  if(best)st.pet={k:best,x:x,y:y};},
 surukle:function(x,y){if(!st)return;st.son=Date.now();
  if(st.drag){st.drag.x=x;st.drag.y=y;return;}
  if(st.pet){var p=st.pet,k=p.k,d=Math.hypot(x-p.x,y-p.y);p.x=x;p.y=y;if(!kedide(k,x,y))return;k.oks+=d;
   if(k.oks>=240&&!(k.gozT>Date.now()))mutlu(k,'oks',st);else if(k.oks>=240)k.oks=240;
   if(Math.random()<d/70)kalpAt(x,y-st.cs*0.2,1);}},
 birak:function(x,y){if(!st)return;if(st.drag){var d=st.drag;st.drag=null;for(var i=0;i<st.k.length;i++)if(kedide(st.k[i],x,y)){mutlu(st.k[i],d.t==='mama'?'mama':'oyun',st);C.efekt('yay');break;}}
  st.pet=null;},
 ciz:function(c,t,W,H,dt){if(!st)return;if(W!==st.W||H!==st.H)duzen();if(!bgC||bgW!==W||bgH!==H)bgYap(W,H);
  var now=Date.now(),i,k,SA=C.ortam().SA,d=Math.min(0.05,dt||0.016);c.drawImage(bgC,0,0,W,H);
  var ord=st.k.slice().sort(function(a,b){return a.hy-b.hy;});
  for(i=0;i<ord.length;i++){k=ord[i];var mt=k.gozT>now,yv=k.yuvT>now,tx=0,ty=0;
   if(st.drag&&st.drag.t!=='mama'){var dx=st.drag.x-k.hx,dy=st.drag.y-k.hy,dd=Math.hypot(dx,dy);if(dd<W*0.6&&dd>1){var m=Math.min(dd*0.4,st.cs*0.7);tx=dx/dd*m;ty=dy/dd*m*0.5;}
    if(dd<st.cs*1.8){k.oyunT+=d;if(k.oyunT>0.6&&!mt)mutlu(k,'oyun',st);}}
   k.ox+=(tx-k.ox)*Math.min(1,d*9);k.oy+=(ty-k.oy)*Math.min(1,d*9);
   var hop=(Math.abs(tx)+Math.abs(ty)>6)?-Math.abs(Math.sin(now*0.012))*st.cs*0.12:(mt&&!yv?Math.sin(now*0.01)*st.cs*0.015:0);
   if(mt&&now>k.kalpT){k.kalpT=now+450;kalpAt(k.hx+k.ox,k.hy-st.cs*0.35,1);}
   C.elips(c,k.hx+k.ox,k.hy+st.cs*0.42,st.cs*0.36,st.cs*0.07,'rgba(0,0,0,0.12)');
   kedi(c,k.hx+k.ox,k.hy+k.oy+hop,st.cs,{r:k.r,goz:mt?1:0,yuv:yv?1:0,wag:Math.sin(now*(mt?0.02:0.004)+i)*(mt?1:0.4)});}
  for(i=st.part.length-1;i>=0;i--){var p=st.part[i];p.t+=d;p.x+=p.vx*d;p.y+=p.vy*d;if(p.t>p.om){st.part.splice(i,1);continue;}c.globalAlpha=Math.max(0,1-p.t/p.om);kalp(c,p.x,p.y,9);c.globalAlpha=1;}
  var q=st.bKapi;C.yuvarlak(c,q.x,q.y,q.w,q.h,q.h/2,K.krem,K.koyu,4);simge(c,'ev',q.x+q.w/2,q.y+q.h/2,q.w*0.8);
  for(i=0;i<3;i++)dp(c,W/2+(i-1)*34,SA.t+92,11,i<st.yildiz?K.sari:K.krem,K.koyu,3);
  for(i=0;i<st.arac.length;i++){var a=st.arac[i];C.yuvarlak(c,a.x,a.y,a.w,a.h,16,K.krem,K.koyu,3);simge(c,a.t,a.x+a.w/2,a.y+a.h/2,a.w*0.7);}
  if(st.drag){c.save();c.shadowColor='rgba(0,0,0,0.25)';c.shadowBlur=10;simge(c,st.drag.t,st.drag.x,st.drag.y-20,78);c.restore();}
  else if(!st.pet&&now-st.son>5000){var h=null;for(i=0;i<st.k.length;i++)if(!st.k[i].ilk){h=st.k[i];break;}
   if(h){var ph=Math.sin(now*0.006);dp(c,h.hx+ph*st.cs*0.25,h.hy-st.cs*0.1,16,'#FFE0C2',K.koyu,3);}}},
 dbg:function(){if(!st)return null;return {kediler:st.k.map(function(k){return {mutlu:k.ilk,'okşama':Math.round(k.oks)};}),yildizVerilen:st.yildiz,
  dugmeler:{kapi:r8(st.bKapi),araclar:st.arac.map(function(a){var r=r8(a);r.t=a.t;return r;})},
  kedikonum:st.k.map(function(k){return {x:Math.round(k.hx),y:Math.round(k.hy),r:Math.round(st.cs*0.6)};})};}
});
})();
