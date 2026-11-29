/* Domuz ciftligi (v2 sahne). Zincir: domuzu camura surukle -> dokun, camur sicrar -> YIKA (sunger, ovala) -> toprakta truf ara -> urun. Yem her an verilebilir. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C)return;
var Kt=C.kit,K=Kt.K,yuv=Kt.yuvarlak,eli=Kt.elips,dai=Kt.daire,yildiz=Kt.yildizYol;
var L={W:0,H:0},ST=null,lastT=0,Y=null;
var BL=[[110,140,28],[160,128,24],[140,176,26],[192,160,20],[88,172,18],[236,112,18],[205,98,16],[118,108,16],[70,150,16],[170,190,16]];
function hy(a,b){return Math.sqrt(a*a+b*b);}
function reset(keep){var px=keep?ST.px:0,py=keep?ST.py:0,yon=keep?ST.yon:1,yem=keep?ST.yem:{x:0,y:0},yd=keep?ST.yd:0;
 ST={ph:0,pt:0,px:px,py:py,yon:yon,drag:null,glide:false,taps:0,mud:0,hop:0,chew:0,yem:yem,yd:yd,rub:null,racc:0,hm:false,tr:null,dr:[],kus:[],n:1,tx:0};}
function lay(b){var W=b.W,H=b.H,d=b.dikey;L.W=W;L.H=H;L.d=d;L.T=b.SA.t;L.B=b.SA.b;
 L.yH=H*0.4;L.s=Math.min(230,W*0.5,H*0.3);
 L.home={x:d?W*0.7:W*0.68,y:d?H*0.5:H*0.55};
 L.pit={x:d?W*0.3:W*0.3,y:d?H*0.64:H*0.6,rx:d?W*0.28:Math.min(W*0.2,170)};L.pit.ry=L.pit.rx*0.4;
 L.soil={x:d?W*0.5:W*0.62,y:d?H*0.74:H*0.74,rx:d?W*0.3:110};L.soil.ry=L.soil.rx*0.36;
 var by=Math.min(H-L.B-62,d?H*0.9:H*0.86);
 L.yH0={x:d?W*0.2:W*0.12,y:by};L.sp={x:d?W*0.8:W*0.88,y:by};L.fy=H*0.36;
 if(!ST.px){ST.px=L.home.x;ST.py=L.home.y;}
 if(!ST.drag||ST.drag.t!=='yem'){ST.yem.x=L.yH0.x;ST.yem.y=L.yH0.y;}}
function bg(c,w,h){var yH=L.yH,i;
 c.fillStyle='#E8F4F8';c.fillRect(0,0,w,yH);dai(c,w*0.85,L.T+90,30,K.sari);eli(c,w*0.3,L.T+90,46,16,'#fff');
 c.fillStyle=K.yesil;c.fillRect(0,yH,w,h-yH);
 c.strokeStyle=K.kovaMavi;c.lineWidth=5;c.beginPath();c.moveTo(0,L.fy);c.lineTo(w,L.fy);c.moveTo(0,L.fy+22);c.lineTo(w,L.fy+22);c.stroke();
 for(i=0;i*70<w;i++){c.beginPath();c.moveTo(i*70+20,L.fy-10);c.lineTo(i*70+20,yH+18);c.stroke();}
 eli(c,L.pit.x,L.pit.y,L.pit.rx,L.pit.ry,'#8A6A4A',K.koyu,4);eli(c,L.pit.x,L.pit.y+4,L.pit.rx*0.8,L.pit.ry*0.7,'#6E5238');
 eli(c,L.soil.x,L.soil.y,L.soil.rx,L.soil.ry,'#B9855A',K.koyu,4);c.strokeStyle='#9C6B43';c.lineWidth=3;for(i=-3;i<=3;i++){c.beginPath();c.moveTo(L.soil.x+i*L.soil.rx*0.26-8,L.soil.y-6);c.lineTo(L.soil.x+i*L.soil.rx*0.26+8,L.soil.y+8);c.stroke();}}
function sprPig(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('domuz',c2);}
function trough(c,x,y){c.beginPath();c.moveTo(x-48,y-10);c.lineTo(x+48,y-10);c.lineTo(x+34,y+24);c.lineTo(x-34,y+24);c.closePath();c.fillStyle='#B9855A';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 eli(c,x,y-10,48,9,'#8A5A33',K.koyu,3);eli(c,x-24,y-15,13,7,'#7CC86A',K.koyu,2);eli(c,x+26,y-15,12,6,'#5FB874',K.koyu,2);dai(c,x-4,y-16,8,'#F28C28',K.koyu,2);dai(c,x-4,y-16,3,'#FFC27A');dai(c,x+12,y-18,8,'#E94B4B',K.koyu,2);dai(c,x+10,y-20,2.5,'#FFE9E9');dai(c,x-14,y-12,6,'#F28C28',K.koyu,2);}
function mushroom(c,x,y,sc,t){var j=t<1?Math.abs(Math.sin(t*9))*14*(1-t):0;y-=j;
 yuv(c,x-7*sc,y-4*sc,14*sc,24*sc,5,K.krem,K.koyu,2);
 c.beginPath();c.moveTo(x-20*sc,y);c.quadraticCurveTo(x,y-34*sc,x+20*sc,y);c.closePath();c.fillStyle=K.pembe;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();dai(c,x-6*sc,y-8*sc,3*sc,K.krem);dai(c,x+7*sc,y-12*sc,3*sc,K.krem);}
function pigR(){var s=L.s;return {x:ST.px-s*0.5,y:ST.py-s*0.87,w:s,h:s*0.87};}
function ici(r,x,y,m){return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
function mouth(){return {x:ST.px+ST.yon*L.s*0.3,y:ST.py-L.s*0.44};}
function pitT(){return {x:L.pit.x,y:L.pit.y+L.pit.ry*0.2};}
function soilT(){return {x:L.soil.x-L.s*0.28,y:L.soil.y-L.soil.ry*0.5};}
function soilR(){return {x:L.soil.x-L.soil.rx,y:L.soil.y-L.soil.ry,w:L.soil.rx*2,h:L.soil.ry*2};}
function kur(ctx,b){if(!ST)reset();if(!Y)Y=C.yikama('domuz');lay(b);Y.ev(L.sp.x,L.d?L.sp.y-90:L.sp.y);}
function cik(){if(ST){ST.drag=null;ST.rub=null;}}
function ph(p){ST.ph=p;ST.pt=0;}
function bas(x,y){if(!ST||ST.drag||ST.rub||(Y&&Y.aktif()))return;
 if(Y&&Y.bas(x,y))return;
 if(!ST.glide&&Math.abs(x-ST.yem.x)<=62&&Math.abs(y-ST.yem.y)<=56){ST.drag={t:'yem',ox:x-ST.yem.x,oy:y-ST.yem.y};return;}
 if(ST.tr&&hy(x-ST.tr.x,y-ST.tr.y)<=50){ST.tr.t=0;C.ses('G5');return;}
 if(ST.ph===3&&ici(soilR(),x,y,24)){ST.rub={};return;}
 if(ici(pigR(),x,y,10)){
  if(ST.ph===0&&!ST.glide){ST.drag={t:'domuz',ox:x-ST.px,oy:y-ST.py};return;}
  ST.hop=0.01;C.ses('D4');
  if(ST.ph===1){ST.taps++;ST.mud=Math.min(1,ST.taps/3);splash(ST.px,ST.py-L.s*0.3,8);if(ST.taps>=3){ST.mud=1;kuslar();C.ses('E4');ph(2);}}}}
function splash(x,y,n){for(var i=0;i<n&&ST.dr.length<28;i++)ST.dr.push({x:x,y:y,vx:(Math.random()-0.5)*320,vy:-120-Math.random()*220,t:0,c:'#8A5A3A'});}
function kuslar(){for(var i=0;i<3;i++)ST.kus.push({x:ST.px,y:ST.py-L.s*0.6,tx:L.W*(0.25+i*0.25),ty:L.fy-9,t:-i*0.25});}
function surukle(x,y,dx,dy){if(!ST)return;if(Y&&Y.aktif()){Y.surukle(x,y,dx,dy,pigR());return;}
 if(ST.drag){var d=ST.drag;if(d.t==='yem'){ST.yem.x=x-d.ox;ST.yem.y=y-d.oy;}else{ST.px=x-d.ox;ST.py=y-d.oy;}return;}
 if(ST.rub){var st=hy(dx,dy);if(!ici(soilR(),x,y,30))return;ST.racc+=st;ST.fx=x;
  if(st>1&&ST.dr.length<28)ST.dr.push({x:x,y:y,vx:(Math.random()-0.5)*160,vy:-90,t:0,c:'#9C6B43'});
  if(ST.racc>=110&&!ST.hm){ST.hm=true;C.ses('G4');}
  if(ST.racc>=230&&!ST.tr){ST.n=Math.max(1,Math.min(3,C.kalp('domuz')||1));ST.tr={x:L.soil.x+(((ST.n*37)%10)/10-0.5)*L.soil.rx,y:L.soil.y,t:0};C.urunVer('domuz',ST.n);C.kalpEkle('domuz',1);C.ses('G5');C.patla(ST.tr.x,ST.tr.y-20,'kalp',3);ph(4);}}}
function birak(x,y){if(!ST)return;if(Y&&Y.aktif()){Y.birak();return;}ST.rub=null;var d=ST.drag;if(!d)return;ST.drag=null;
 if(d.t==='yem')ST.glide=true;else ST.glide=true;ST.gt=d.t;}
function git(tx,ty,dt,sp){var dx=tx-ST.px,dy=ty-ST.py,d=hy(dx,dy),m=(sp||230)*dt;if(d<=m){ST.px=tx;ST.py=ty;return true;}ST.px+=dx/d*m;ST.py+=dy/d*m;if(Math.abs(dx)>4)ST.yon=dx>0?1:-1;return false;}
function guncelle(dt){var i,s=L.s;
 if(ST.hop>0){ST.hop+=dt/0.6;if(ST.hop>=1)ST.hop=0;}
 if(ST.chew>0){ST.chew+=dt/0.9;if(ST.chew>=1)ST.chew=0;}
 for(i=ST.dr.length-1;i>=0;i--){var o=ST.dr[i];o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=700*dt;if(o.t>0.7)ST.dr.splice(i,1);}
 if(ST.tr&&ST.tr.t<1)ST.tr.t=Math.min(1,ST.tr.t+dt/0.8);
 for(i=0;i<ST.kus.length;i++){var k=ST.kus[i];k.t=Math.min(1,k.t+dt/2);}
 if(!ST.drag&&!(ST.glide&&ST.gt==='yem')){ST.yem.x+=(L.yH0.x-ST.yem.x)*Math.min(1,dt*8);ST.yem.y+=(L.yH0.y-ST.yem.y)*Math.min(1,dt*8);}
 if(ST.glide&&ST.gt==='yem'){var m=mouth(),gx=m.x-ST.yem.x,gy=m.y-ST.yem.y,gd=hy(gx,gy),gs=Math.min(gd,Math.max(280*dt,gd*Math.min(1,dt*5)));
  if(gd<=16){ST.glide=false;ST.chew=0.01;C.kalpEkle('domuz',1);C.ses('G4');C.patla(m.x,m.y,'kalp',2);ST.yem.x=L.yH0.x;ST.yem.y=L.yH0.y;}else{ST.yem.x+=gx/gd*gs;ST.yem.y+=gy/gd*gs;}}
 if(Y.done>ST.yd){ST.yd=Y.done;ST.mud=0;ST.taps=Math.max(ST.taps,3);if(ST.ph===2){ph(3);}}
 if(ST.ph===0){if(ST.glide&&ST.gt==='domuz'){var t=pitT();if(git(t.x,t.y,dt,340)){ST.glide=false;ST.taps=0;ph(1);splash(ST.px,ST.py-s*0.2,10);C.ses('C4');}}
  else if(!ST.drag&&!ST.glide)git(L.home.x,L.home.y,dt);}
 else if(ST.ph===3)git(soilT().x,soilT().y,dt);
 else if(ST.ph===4){ST.pt+=dt;if(ST.pt>3.5)reset(true);}}
function ph3(){return ST.ph===3||ST.ph===4;}
function ipucu(){if(ST.drag||ST.rub||(Y&&Y.aktif()))return;
 if(ST.ph===0)C.elIpucu(ST.px,ST.py-L.s*0.4,56);else if(ST.ph===1)C.elIpucu(ST.px,ST.py-L.s*0.4,56);else if(ST.ph===2)C.elIpucu(Y.x,Y.y,56);else if(ST.ph===3)C.elIpucu(L.soil.x,L.soil.y,56);else if(ST.ph===4&&ST.tr&&ST.tr.t>=1)C.elIpucu(ST.tr.x,ST.tr.y-10,50);}
function ciz(c,t){if(!ST||!(L.W>0))return;var dt=lastT?Math.min(0.05,Math.max(0,t-lastT)):0.016;lastT=t;var i,s=L.s;
 guncelle(dt);
 c.drawImage(C.sprite('domuz-bg',bg,L.W,L.H),0,0,L.W,L.H);
 trough(c,ST.yem.x,ST.yem.y);
 for(i=0;i<ST.kus.length;i++){var k=ST.kus[i];if(k.t<0)continue;var u=k.t,bx=k.x+(k.tx-k.x)*u,by=k.y+(k.ty-k.y)*u-Math.sin(u*3.14)*90+(u<1?Math.sin(t*20)*3:0);
  dai(c,bx,by,9,K.kovaMavi,K.koyu,2);c.beginPath();c.moveTo(bx+8,by-2);c.lineTo(bx+15,by);c.lineTo(bx+8,by+3);c.closePath();c.fillStyle='#FF9F43';c.fill();if(u<1){eli(c,bx-4,by-9,9,4,K.kovaMavi,K.koyu,2);}}
 var hop=ST.hop>0?Math.abs(Math.sin(ST.hop*3.14))*(ST.ph===1?44:24):0,wob=C.reduce?0:Math.sin(t*2)*1.5,ch=ST.chew>0?Math.abs(Math.sin(ST.chew*18))*0.04:0;
 if(ST.ph===1&&!C.reduce&&ST.hop===0)hop+=Math.abs(Math.sin(t*3))*4;
 eli(c,ST.px,ST.py+2,s*0.42,s*0.06,'rgba(0,0,0,.14)');
 var sp=C.sprite('domuz-sp',sprPig,s,s);
 c.save();c.translate(ST.px,ST.py-hop+wob);c.scale(ST.yon,1+ch);c.drawImage(sp,-s/2,-s*0.87,s,s);
 var mv=ST.mud*(1-Y.acc/260),nb=Math.ceil(mv*BL.length);
 for(i=0;i<nb;i++){var b=BL[i];dai(c,-s/2+b[0]*s/300,-s*0.87+b[1]*s/300,b[2]*s/300*1.15,'#8A5A3A');dai(c,-s/2+b[0]*s/300-3,-s*0.87+b[1]*s/300-3,b[2]*s/300*0.4,'#A0714A');}
 c.restore();
 Y.ciz(c,dt,t,pigR());
 for(i=0;i<ST.dr.length;i++){var o=ST.dr[i];dai(c,o.x,o.y,4,o.c);}
 if(ST.tr){for(i=0;i<ST.n;i++)mushroom(c,ST.tr.x+(i-(ST.n-1)/2)*34,ST.tr.y,1,ST.tr.t);}
 ipucu();}
function R(x,y,w,h){return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};}
function dbg(){if(!ST)return {adim:'yok',nesneler:{}};var r=pigR();
 return {adim:['camur','sicra','yika','truf','son'][ST.ph],nesneler:{domuz:R(r.x,r.y,r.w,r.h),camurHavuzu:R(L.pit.x-L.pit.rx,L.pit.y-L.pit.ry,L.pit.rx*2,L.pit.ry*2),yemTeknesi:R(ST.yem.x-62,ST.yem.y-56,124,112),
  sunger:R(Y.x-62,Y.y-52,124,104),toprak:R(L.soil.x-L.soil.rx,L.soil.y-L.soil.ry,L.soil.rx*2,L.soil.ry*2),mantar:ST.tr?R(ST.tr.x-50,ST.tr.y-50,100,100):null,camur:+ST.mud.toFixed(2),kus:ST.kus.length,temizlik:Y.done}};}
C.sahne('domuz',{kur:kur,ciz:ciz,bas:bas,surukle:surukle,birak:birak,cik:cik,dbg:dbg});
})();
