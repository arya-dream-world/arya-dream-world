/* Kovan ve cicek tarlasi (v2 sahne). Zincir: ariyi cicekten cicege surukle (polen, nota) -> kovana doner, petek gozlerine dokun (dolar) -> peteği kavanoza suruklep dok -> bal. Cicek suyu her an verilebilir. Surpriz: gokkusagi + kelebek. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C)return;
var Kt=C.kit,K=Kt.K,yuv=Kt.yuvarlak,eli=Kt.elips,dai=Kt.daire,yildiz=Kt.yildizYol;
var L={W:0,H:0},ST=null,lastT=0,Y=null;
var NT=['C4','E4','G4','C5'],PC=[K.pembe,K.mor,K.mavi,'#FFB347'],PN=[5,6,4,7],BAL='#F2A900';
function hy(a,b){return Math.sqrt(a*a+b*b);}
function reset(keep){var o=keep?ST:null;
 ST={ph:0,pt:0,px:o?o.px:0,py:o?o.py:0,yon:o?o.yon:1,drag:null,pol:0,fl:[0,0,0,0],fo:[0,0,0,0],cell:[0,0,0,0,0,0],hop:0,chew:0,
  cup:o?o.cup:{x:0,y:0},cg:false,cd:null,yd:o?o.yd:0,cb:{x:L.cbx||0,y:L.cby||0,r:0},cdrag:null,cgl:false,jar:0,dr:[],rb:0,bf:{t:0,x:-60,y:0,hit:0,on:0},arr:false};}
function lay(b){var W=b.W,H=b.H,d=b.dikey;L.W=W;L.H=H;L.d=d;L.T=b.SA.t;L.B=b.SA.b;
 L.yH=H*(d?0.38:0.4);L.s=Math.min(140,W*0.3,H*0.2);L.hs=Math.min(140,W*0.27,H*0.2);
 L.hv={x:W*0.82,y:L.T+(d?H*0.2:H*0.24)};
 L.cw=Math.min(150,W*0.34);L.cbx=W*(d?0.36:0.6);L.cby=L.hv.y+L.hs*0.15;
 var by=Math.min(H-L.B-62,d?H*0.9:H*0.86);
 L.fx=d?[0.22,0.74,0.28,0.72]:[0.16,0.36,0.56,0.74];L.fy=d?[0.47,0.55,0.65,0.73]:[0.58,0.72,0.6,0.72];
 L.home={x:W*0.5,y:H*(d?0.43:0.45)};L.hiv={x:L.hv.x-L.hs*0.1,y:L.hv.y+L.hs*0.75};
 L.jar={x:W*0.5,y:by};L.cup0={x:d?W*0.14:W*0.1,y:by};L.sp={x:d?W*0.8:W*0.9,y:by};
 if(!ST.px){ST.px=L.home.x;ST.py=L.home.y;}
 if(!ST.cd||ST.cd.t!=='cup'){ST.cup.x=L.cup0.x;ST.cup.y=L.cup0.y;}
 if(ST.ph<2||ST.ph>=4){ST.cb.x=L.cbx;ST.cb.y=L.cby;}}
function fpos(i){return {x:L.W*L.fx[i],y:L.H*L.fy[i]};}
function bg(c,w,h){var yH=L.yH,i;c.fillStyle='#E8F4F8';c.fillRect(0,0,w,yH);dai(c,w*0.14,L.T+80,30,K.sari);eli(c,w*0.4,L.T+70,46,15,'#fff');eli(c,w*0.62,L.T+110,38,12,'#fff');
 c.fillStyle=K.yesil;c.fillRect(0,yH,w,h-yH);c.fillStyle='#6CC57A';for(i=0;i<14;i++)eli(c,(i*0.137%1)*w,yH+((i*0.31)%1)*(h-yH)*0.9+12,26,6,'#6CC57A');
 c.fillStyle='#8A6A4A';c.fillRect(L.hv.x-6,L.hv.y+L.hs*0.4,12,yH-L.hv.y-L.hs*0.4+4);}
function beeS(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('ari',c2);}
function beeR(){var s=L.s,r=Math.max(64,s*0.55);return {x:ST.px-r,y:ST.py-r,w:r*2,h:r*2};}
function mouth(){return {x:ST.px-ST.yon*L.s*0.26,y:ST.py};}
function hive(c){var x=L.hv.x,y=L.hv.y,s=L.hs;eli(c,x,y+s*0.5,s*0.55,s*0.1,'rgba(0,0,0,.12)');
 for(var i=0;i<4;i++)yuv(c,x-s*(0.4-i*0.02),y-s*0.5+i*s*0.25,s*(0.8-i*0.04),s*0.27,s*0.1,i%2?'#E8B547':'#F5CB5C',K.koyu,3);
 dai(c,L.hiv.x+s*0.1,L.hv.y+s*0.2,s*0.11,K.koyu);}
function hexY(c,x,y,r){c.beginPath();for(var i=0;i<6;i++){var a=i*1.0472+0.5236;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}c.closePath();}
function cellP(i){var r=L.cw*0.16,row=i<3?0:1,k=i%3;return {x:(k-1)*1.75*r+(row?0.875:-0.875)*r*0.5,y:(row?0.85:-0.85)*r,r:r};}
function combC(c,x,y,rot,fill){var w=L.cw,h=w*0.75;c.save();c.translate(x,y);c.rotate(rot);yuv(c,-w/2,-h/2,w,h,10,'#E8C547',K.koyu,3);
 for(var i=0;i<6;i++){var p=cellP(i),v=fill?ST.cell[i]:0;hexY(c,p.x,p.y,p.r);c.fillStyle='#F3DFA0';c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();if(v>0){hexY(c,p.x,p.y,p.r*(0.35+0.65*v));c.fillStyle=BAL;c.fill();}}c.restore();}
function flower(c,i,t){var p=fpos(i),o=ST.fo[i],e=Math.min(1,o),n=PN[i],k;
 c.strokeStyle='#4FA35F';c.lineWidth=6;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,p.y+L.H*0.1);c.stroke();eli(c,p.x-14,p.y+L.H*0.06,14,6,'#4FA35F');
 if(e<=0.02){eli(c,p.x,p.y,13,19,PC[i],K.koyu,3);return;}
 var pr=10+e*18;for(k=0;k<n;k++){var a=k*6.2832/n+(C.reduce?0:Math.sin(t*1.5+i)*0.05);dai(c,p.x+Math.cos(a)*pr,p.y+Math.sin(a)*pr,8+e*11,PC[i],K.koyu,3);}
 dai(c,p.x,p.y,8+e*5,K.sari,K.koyu,3);}
function jarC(c){var x=L.jar.x,y=L.jar.y,w=84,h=98,f=ST.jar;yuv(c,x-w/2,y-h/2,w,h,14,'#EEF8FC',K.koyu,3);
 if(f>0){var fh=(h-12)*f;yuv(c,x-w/2+4,y+h/2-4-fh,w-8,fh,8,BAL);if(fh>6){c.fillStyle='rgba(255,255,255,.45)';c.fillRect(x-w/2+10,y+h/2-4-fh+3,6,Math.max(0,fh-10));}}yuv(c,x-w/2-3,y-h/2-10,w+6,14,5,K.pembe,K.koyu,3);}
function cupC(c,x,y){eli(c,x,y+4,40,14,'#B8A593',K.koyu,3);eli(c,x,y-2,36,11,'#8FD3FF',K.koyu,2);eli(c,x-14,y-3,9,4,K.acikGri,K.koyu,2);eli(c,x+8,y,11,5,K.acikGri,K.koyu,2);eli(c,x+22,y-4,6,3,K.acikGri,K.koyu,1.5);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x-6,y-4,7,3.4,4.6);c.stroke();}
function butter(c,t){var b=ST.bf,f=C.reduce?0.5:Math.abs(Math.sin(t*14)),x=b.x,y=b.y-b.hit*40;
 eli(c,x-10,y-4,13*(0.4+f*0.6),16,K.mor,K.koyu,2);eli(c,x+10,y-4,13*(0.4+f*0.6),16,K.mor,K.koyu,2);yuv(c,x-3,y-12,6,24,3,K.koyu);}
function kur(ctx,b){if(!ST)reset();if(!Y)Y=C.yikama('ari');lay(b);Y.ev(L.sp.x,L.d?L.sp.y-90:L.sp.y);}
function cik(){if(ST){ST.drag=null;ST.cdrag=null;ST.cd=null;ST.cg=false;}}
function ph(p){ST.ph=p;ST.pt=0;}
function bas(x,y){if(!ST||(Y&&Y.aktif()))return;
if(ST.ph===1&&Math.abs(x-ST.cb.x)<=L.cw*0.5+40&&Math.abs(y-ST.cb.y)<=L.cw*0.4+40){var bi=-1,bd=1e9;for(var i=0;i<6;i++){if(ST.cell[i]>0)continue;var p=cellP(i),d=hy(x-ST.cb.x-p.x,y-ST.cb.y-p.y);if(d<bd){bd=d;bi=i;}}
  if(bi>=0){ST.cell[bi]=0.01;C.ses(NT[bi%4]);C.patla(ST.cb.x,ST.cb.y,'kalp',1);}return;}
 if(ST.drag||ST.cdrag)return;if(Y&&Y.bas(x,y))return;
 if(!ST.cg&&Math.abs(x-ST.cup.x)<=60&&Math.abs(y-ST.cup.y)<=56){ST.drag={t:'cup',ox:x-ST.cup.x,oy:y-ST.cup.y};ST.cd=ST.drag;return;}
 if(ST.ph===2&&Math.abs(x-ST.cb.x)<=L.cw*0.5+14&&Math.abs(y-ST.cb.y)<=L.cw*0.4+14){ST.cdrag={ox:x-ST.cb.x,oy:y-ST.cb.y};return;}

 if(ST.bf.on!==0&&hy(x-ST.bf.x,y-ST.bf.y)<=64){ST.bf.hit=1;C.patla(ST.bf.x,ST.bf.y,'yildiz',4);C.ses('G5');return;}
 var r=beeR();if(Math.abs(x-ST.px)<=r.w/2&&Math.abs(y-ST.py)<=r.h/2){
  if(ST.ph===0&&!ST.cg){ST.drag={t:'ari',ox:x-ST.px,oy:y-ST.py};return;}
  ST.hop=0.01;C.ses('D4');}}
function surukle(x,y,dx,dy){if(!ST)return;if(Y&&Y.aktif()){Y.surukle(x,y,dx,dy,beeR());return;}
 if(ST.cdrag){ST.cb.x=x-ST.cdrag.ox;ST.cb.y=y-ST.cdrag.oy;var dj=hy(ST.cb.x-L.jar.x,ST.cb.y-L.jar.y+60);ST.cb.r=dj<160?-0.7*(1-dj/160):0;return;}
 var d=ST.drag;if(!d)return;
 if(d.t==='cup'){ST.cup.x=x-d.ox;ST.cup.y=y-d.oy;return;}
 var nx=x-d.ox,ny=y-d.oy;if(Math.abs(nx-ST.px)>1)ST.yon=nx>ST.px?-1:1;ST.px=nx;ST.py=ny;
 for(var i=0;i<4;i++){if(ST.fl[i])continue;var p=fpos(i);if(hy(ST.px-p.x,ST.py-p.y)<=64){ST.fl[i]=1;ST.fo[i]=0.01;ST.pol++;C.ses(NT[i]);C.patla(p.x,p.y,'yildiz',2);pollen(p.x,p.y);
  if(ST.pol>=4){ST.drag=null;ST.arr=false;ph(1);C.ses('G5');ST.bf.on=1;ST.bf.t=0;}}}}
function pollen(x,y){for(var i=0;i<6&&ST.dr.length<28;i++)ST.dr.push({x:x,y:y,vx:(Math.random()-0.5)*220,vy:-100-Math.random()*140,t:0,c:K.sari});}
function birak(x,y){if(!ST)return;if(Y&&Y.aktif()){Y.birak();return;}
 if(ST.cdrag){ST.cdrag=null;if(hy(ST.cb.x-L.jar.x,ST.cb.y-L.jar.y+60)<=170){ph(3);ST.cgl=true;C.ses('E4');}else ST.cgl=true;return;}
 var d=ST.drag;if(!d)return;ST.drag=null;ST.cd=null;if(d.t==='cup')ST.cg=true;}
function guncelle(dt){var i,s=L.s;
 if(ST.hop>0){ST.hop+=dt/0.6;if(ST.hop>=1)ST.hop=0;}if(ST.chew>0){ST.chew+=dt/0.9;if(ST.chew>=1)ST.chew=0;}
 for(i=ST.dr.length-1;i>=0;i--){var o=ST.dr[i];o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=600*dt;if(o.t>0.7)ST.dr.splice(i,1);}
 for(i=0;i<4;i++)if(ST.fo[i]>0&&ST.fo[i]<1)ST.fo[i]=Math.min(1,ST.fo[i]+dt/0.4);
 if(ST.ph>=1)ST.rb=Math.min(0.75,ST.rb+dt*0.3);else ST.rb=Math.max(0,ST.rb-dt*0.5);
 if(ST.bf.on!==0){ST.bf.t+=dt;ST.bf.x=-40+(L.W+80)*((ST.bf.t/10)%1);ST.bf.y=L.yH*0.45+Math.sin(ST.bf.t*2)*30;ST.bf.hit=Math.max(0,ST.bf.hit-dt*1.5);}else{ST.bf.x=-99;}
 if(!ST.cd&&!ST.cg){ST.cup.x+=(L.cup0.x-ST.cup.x)*Math.min(1,dt*8);ST.cup.y+=(L.cup0.y-ST.cup.y)*Math.min(1,dt*8);}
 if(ST.cg&&!ST.cd){var m=mouth(),gx=m.x-ST.cup.x,gy=m.y-ST.cup.y,gd=hy(gx,gy),gs=Math.min(gd,Math.max(280*dt,gd*Math.min(1,dt*5)));
  if(gd<=18){ST.cg=false;ST.chew=0.01;C.kalpEkle('ari',1);C.ses('G4');C.patla(m.x,m.y,'kalp',2);ST.cup.x=L.cup0.x;ST.cup.y=L.cup0.y;}else{ST.cup.x+=gx/gd*gs;ST.cup.y+=gy/gd*gs;}}
 if(Y.done>ST.yd){ST.yd=Y.done;}
 if(ST.ph===1){var gt=hy(L.hiv.x-ST.px,L.hiv.y-ST.py);if(gt>4&&!ST.drag){var mv=Math.min(gt,230*dt);if(Math.abs(L.hiv.x-ST.px)>4)ST.yon=L.hiv.x>ST.px?-1:1;ST.px+=(L.hiv.x-ST.px)/gt*mv;ST.py+=(L.hiv.y-ST.py)/gt*mv;}else ST.arr=true;
  var all=true;for(i=0;i<6;i++){if(ST.cell[i]>0&&ST.cell[i]<1)ST.cell[i]=Math.min(1,ST.cell[i]+dt/0.5);if(ST.cell[i]<1)all=false;}
  if(all){ST.pt+=dt;if(ST.pt>0.5){ph(2);C.ses('C5');}}}
 else if(ST.ph===2||ST.ph===3||ST.ph===4){for(i=0;i<6;i++)ST.cell[i]=ST.ph===4?0:(ST.ph===3?Math.max(0,1-Math.max(0,ST.pt-0.5)/3):1);
  if(ST.cgl&&!ST.cdrag){var tx=ST.ph===3?L.jar.x+30:L.cbx,ty=ST.ph===3?L.jar.y-95:L.cby,ex=tx-ST.cb.x,ey=ty-ST.cb.y,ed=hy(ex,ey),es=Math.min(ed,Math.max(300*dt,ed*Math.min(1,dt*6)));if(ed>2){ST.cb.x+=ex/ed*es;ST.cb.y+=ey/ed*es;}
   if(ST.ph!==3){ST.cb.r+=(0-ST.cb.r)*Math.min(1,dt*8);if(ed<=2)ST.cgl=false;}}
  if(ST.ph===3){ST.pt+=dt;ST.cb.r+=(-0.8-ST.cb.r)*Math.min(1,dt*4);
   if(ST.pt>0.5&&ST.pt<3.5){ST.jar=Math.min(1,(ST.pt-0.5)/3);if(ST.dr.length<28&&Math.random()<0.5)ST.dr.push({x:L.jar.x-12+Math.random()*10,y:L.jar.y-50,vx:0,vy:60,t:0.5,c:BAL});}
   if(ST.pt>=3.7){ST.jar=1;var n=Math.max(1,Math.min(3,C.kalp('ari')||1));C.urunVer('ari',n);C.kalpEkle('ari',1);C.ses('G5');C.patla(L.jar.x,L.jar.y-40,'kalp',3);C.patla(L.jar.x,L.jar.y-40,'yildiz',3);ST.cgl=true;ph(4);}}
  else if(ST.ph===4){ST.pt+=dt;if(ST.pt>3.5)reset(true);}}}
function ipucu(){if(ST.drag||ST.cdrag||(Y&&Y.aktif()))return;
 if(ST.ph===0){if(ST.pol===0)C.elIpucu(ST.px,ST.py,56);else for(var i=0;i<4;i++)if(!ST.fl[i]){var p=fpos(i);C.elIpucu(p.x,p.y,56);return;}}
 else if(ST.ph===1){var ci=-1;for(var j=0;j<6;j++)if(ST.cell[j]<=0){ci=j;break;}if(ci>=0){var cp=cellP(ci);C.elIpucu(ST.cb.x+cp.x,ST.cb.y+cp.y,40);}}else if(ST.ph===2)C.elIpucu(ST.cb.x,ST.cb.y,60);}
function ciz(c,t){if(!ST||!(L.W>0))return;var dt=lastT?Math.min(0.05,Math.max(0,t-lastT)):0.016;lastT=t;var i,s=L.s;
 guncelle(dt);c.drawImage(C.sprite('ari-bg',bg,L.W,L.H),0,0,L.W,L.H);
 if(ST.rb>0){c.globalAlpha=ST.rb;c.lineWidth=9;var rc=[K.pembe,K.sari,K.yesil,K.mavi,K.mor];for(i=0;i<5;i++){c.strokeStyle=rc[i];c.beginPath();c.arc(L.W*0.4,L.yH+8,L.W*0.3-i*9,3.1416,6.2832);c.stroke();}c.globalAlpha=1;}
 hive(c);for(i=0;i<4;i++)flower(c,i,t);
 if(ST.ph>=1)combC(c,ST.cb.x,ST.cb.y,ST.cb.r,true);
 jarC(c);if(ST.ph===3&&ST.pt>0.5&&ST.pt<3.5){c.strokeStyle=BAL;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(ST.cb.x-L.cw*0.28,ST.cb.y+L.cw*0.29);c.lineTo(L.jar.x-8,L.jar.y+35-(98-12)*ST.jar);c.stroke();c.lineCap='butt';}
 cupC(c,ST.cup.x,ST.cup.y);if(ST.bf.on!==0)butter(c,t);
 var hop=ST.hop>0?Math.abs(Math.sin(ST.hop*3.14))*22:0,bob=C.reduce?0:Math.sin(t*5)*4,ch=ST.chew>0?Math.abs(Math.sin(ST.chew*18))*0.05:0;
 eli(c,ST.px,Math.max(ST.py+s*0.55,L.yH+10),s*0.3,s*0.05,'rgba(0,0,0,.14)');
 c.save();c.translate(ST.px,ST.py-hop+bob);c.scale(ST.yon,1+ch);c.drawImage(C.sprite('ari-sp',beeS,s,s),-s/2,-s*0.55,s,s);
 for(i=0;i<ST.pol;i++)dai(c,-s*0.08+i*s*0.08,s*0.28,5,K.sari,K.koyu,2);c.restore();
 Y.ciz(c,dt,t,beeR());
 for(i=0;i<ST.dr.length;i++){var o=ST.dr[i];dai(c,o.x,o.y,4,o.c);}
 ipucu();}
function R(x,y,w,h){return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};}
function dbg(){if(!ST)return {adim:'yok',nesneler:{}};var r=beeR(),n={ari:R(r.x,r.y,r.w,r.h),kovan:R(L.hv.x-L.hs*0.5,L.hv.y-L.hs*0.5,L.hs,L.hs),petek:R(ST.cb.x-L.cw/2,ST.cb.y-L.cw*0.375,L.cw,L.cw*0.75),kavanoz:R(L.jar.x-45,L.jar.y-45,90,90),
  bardak:R(ST.cup.x-60,ST.cup.y-56,120,112),sunger:R(Y.x-62,Y.y-52,124,104),kelebek:ST.bf.on!==0?R(ST.bf.x-64,ST.bf.y-64,128,128):null,polen:ST.pol,bal:+ST.jar.toFixed(2),temizlik:Y.done};
 for(var i=0;i<4;i++){var p=fpos(i);n['cicek'+i]=R(p.x-64,p.y-64,128,128);}
 return {adim:['cicek','petek','kavanoz','dok','son'][ST.ph],nesneler:n};}
C.sahne('ari',{kur:kur,ciz:ciz,bas:bas,surukle:surukle,birak:birak,cik:cik,dbg:dbg});
})();
