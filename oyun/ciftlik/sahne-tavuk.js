/* Kumes (v2 sahne). Zincir: yem serp -> tavuk gagalar -> folluga gider, yumurtlar -> yumurtalari sepete topla -> urun. Surpriz: bir yumurtadan civciv. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C)return;
var Kt=C.kit,K=Kt.K,yuv=Kt.yuvarlak,eli=Kt.elips,dai=Kt.daire;
var L={W:0,H:0},ST=null,lastT=0,Y=null;
function hy(a,b){return Math.sqrt(a*a+b*b);}
function N(){return Math.max(1,Math.min(3,C.kalp('tavuk')||1));}
function reset(){ST={ph:0,pt:0,n:1,bowl:{x:0,y:0},drag:null,acc:0,grains:[],xg:[],xt:0,nod:0,peck:0,hx:0,hy:0,yon:1,sit:0,eggs:[],topl:0,civ:null,hop:0,ses:0,bekle:0,said:0};
 ST.hx=L.W*0.45;ST.hy=L.hy0||0;}
function lay(b){var W=b.W,H=b.H,d=b.dikey;L.W=W;L.H=H;L.T=b.SA.t;L.B=b.SA.b;L.d=d;
 L.yH=H*0.6;L.hy0=L.yH+(H-L.yH)*0.34;L.s=Math.min(210,W*0.42,H*0.32);
 var by=Math.min(H-L.B-62,d?H*0.88:H*0.85);
 L.bH={x:d?W*0.2:W*0.12,y:by};L.kx=d?W*0.8:W*0.88;L.ky=by;
 L.nx=W*0.72;L.ny=L.hy0+6;L.wx=d?W*0.5:W*0.4;L.wy=by+4;
 if(!ST.drag){ST.bowl.x=L.bH.x;ST.bowl.y=L.bH.y;}
 if(!ST.hx||ST.hx<0)ST.hx=W*0.45;if(ST.ph===0||!ST.hy)ST.hy=L.hy0;}
function bg(c,w,h){var yH=L.yH,i;
 c.fillStyle='#E8F4F8';c.fillRect(0,0,w,h);
 c.fillStyle='#C8B6A6';c.fillRect(0,L.T+70,w,yH-L.T-70);
 c.strokeStyle='#B09A86';c.lineWidth=3;for(i=0;i*50<w;i++){c.beginPath();c.moveTo(i*50,L.T+70);c.lineTo(i*50,yH);c.stroke();}
 c.beginPath();c.moveTo(0,L.T+72);c.lineTo(w*0.5,L.T+4);c.lineTo(w,L.T+72);c.closePath();c.fillStyle=K.pembe;c.fill();c.lineWidth=4;c.strokeStyle=K.koyu;c.stroke();
 c.fillStyle=K.sari;c.fillRect(0,yH,w,h-yH);
 c.strokeStyle='#F2BF4A';c.lineWidth=3;for(i=0;i<46;i++){var x=(i*89.3)%w,y=yH+((i*47.7)%(h-yH));c.beginPath();c.moveTo(x,y);c.lineTo(x+16,y-4);c.stroke();}
 yuv(c,w*0.06,L.T+110,70,yH-L.T-110,10,K.kovaMavi,K.koyu,4);dai(c,w*0.06+56,(L.T+110+yH)/2,5,K.krem,K.koyu,2);
 /* tunek */
 var py=L.T+150;c.strokeStyle='#8A6A4A';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(w*0.3,py);c.lineTo(w*0.62,py);c.moveTo(w*0.3,py);c.lineTo(w*0.3,py+40);c.moveTo(w*0.62,py);c.lineTo(w*0.62,py+40);c.stroke();c.lineCap='butt';
 /* su kabi */
 eli(c,L.wx,L.wy,50,18,'#8FA3B8',K.koyu,3);eli(c,L.wx,L.wy-3,38,11,'#6EC6FF');
}
function sprHen(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('tavuk',c2);}
function bowl(c,x,y){c.beginPath();c.moveTo(x-46,y-12);c.lineTo(x+46,y-12);c.lineTo(x+32,y+22);c.lineTo(x-32,y+22);c.closePath();c.fillStyle='#B9855A';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 eli(c,x,y-12,46,9,'#F0D060',K.koyu,3);for(var i=0;i<12;i++){var kx=x-34+(i%6)*13.6,ky=y-15+(i<6?-3:3)+(i%2)*2;if(i%3===2){c.save();c.translate(kx,ky);c.rotate(0.6);eli(c,0,0,5.5,3,'#D9A441',K.koyu,1.2);c.restore();}else dai(c,kx,ky,4.2,'#FFD83A',K.koyu,1.2);}}
function nest(c,x,y,on){var r=L.s*0.34;eli(c,x,y+4,r,r*0.28,on?'#D9AE3A':'#E8C547',K.koyu,3);
 c.strokeStyle='#B38F1F';c.lineWidth=2;for(var i=-3;i<=3;i++){c.beginPath();c.moveTo(x+i*r*0.25,y-2);c.lineTo(x+i*r*0.3,y+r*0.2);c.stroke();}}
function basket(c,x,y,cnt){var w=96,h=60;for(var i=0;i<cnt;i++)eli(c,x-22+i*22,y-h*0.5-4,14,18,K.krem,K.gri,2);
 c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x+w/2,y-h/2);c.lineTo(x+w*0.38,y+h/2);c.lineTo(x-w*0.38,y+h/2);c.closePath();c.fillStyle='#C98F55';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 c.strokeStyle='#8A5A2A';c.lineWidth=2;for(i=1;i<4;i++){c.beginPath();c.moveTo(x-w/2+i*w/4,y-h/2);c.lineTo(x-w*0.38+i*w*0.19,y+h/2);c.stroke();}
 c.beginPath();c.moveTo(x-w/2,y-h/2);c.quadraticCurveTo(x,y-h*1.6,x+w/2,y-h/2);c.strokeStyle=K.koyu;c.lineWidth=4;c.stroke();}
function egg(c,x,y,sc,crack){eli(c,x,y,20*sc,26*sc,K.krem,K.gri,3);if(crack){c.strokeStyle=K.koyu;c.lineWidth=2;c.beginPath();c.moveTo(x-16*sc,y);c.lineTo(x-8*sc,y-7*sc);c.lineTo(x,y);c.lineTo(x+8*sc,y-7*sc);c.lineTo(x+16*sc,y);c.stroke();}}
function chick(c,x,y,sc){eli(c,x,y,18*sc,16*sc,K.sari,K.koyu,2);dai(c,x+9*sc,y-12*sc,9*sc,K.sari,K.koyu,2);dai(c,x+12*sc,y-14*sc,2*sc,K.koyu);
 c.beginPath();c.moveTo(x+17*sc,y-12*sc);c.lineTo(x+25*sc,y-10*sc);c.lineTo(x+17*sc,y-8*sc);c.closePath();c.fillStyle='#FF9F43';c.fill();}
function kur(ctx,b){if(!ST)reset();if(!Y)Y=C.yikama('tavuk');lay(b);Y.ev(L.d?L.W*0.5:L.W*0.6,L.d?L.bH.y-85:L.bH.y);}
function cik(){if(ST){ST.drag=null;}}
function henR(){var s=L.s;return {x:ST.hx-s*0.4,y:ST.hy-s*0.85,w:s*0.8,h:s*0.85};}
function basR(){return {x:L.kx-58,y:L.ky-52,w:116,h:104};}
function bas(x,y){if(!ST||ST.drag||(Y&&Y.aktif()))return;var i;if(Y&&Y.bas(x,y))return;
 if(Math.abs(x-ST.bowl.x)<=62&&Math.abs(y-ST.bowl.y)<=56){ST.drag={t:'yem',ox:x-ST.bowl.x,oy:y-ST.bowl.y};return;}
 if(ST.ph===4){for(i=0;i<ST.eggs.length;i++){var e=ST.eggs[i];if(e.st==='dur'&&hy(x-e.x,y-e.y)<=56){e.st='tut';ST.drag={t:'egg',i:i,ox:x-e.x,oy:y-e.y,m:0};return;}}}
 var r=henR();if(x>=r.x-12&&x<=r.x+r.w+12&&y>=r.y-12&&y<=r.y+r.h+12){ST.hop=0.01;C.ses('A4');C.patla(ST.hx,ST.hy-L.s*0.7,'kalp',1);}
}
function surukle(x,y,dx,dy){if(Y&&Y.aktif()){Y.surukle(x,y,dx,dy,henR());return;}if(!ST||!ST.drag)return;var d=ST.drag,s=hy(dx,dy);
 if(d.t==='yem'){ST.bowl.x=x-d.ox;ST.bowl.y=y-d.oy;ST.acc+=s;
  var gl=ST.ph===0?ST.grains:ST.xg,gm=ST.ph===0?12:8;
  while(ST.acc>=22&&gl.length<gm){ST.acc-=22;gl.push({x:ST.bowl.x+(Math.random()-0.5)*40,y:ST.bowl.y,vy:60,gy:L.hy0+(Math.random()-0.2)*(L.H-L.hy0)*0.3,on:false});C.ses('C4');}
  if(ST.ph===0&&ST.grains.length>=12){ST.drag=null;basla(1);}}
 else{var e=ST.eggs[d.i];e.x=x-d.ox;e.y=y-d.oy;d.m+=s;}}
function birak(x,y){if(Y&&Y.aktif()){Y.birak();return;}if(!ST||!ST.drag)return;var d=ST.drag;ST.drag=null;
 if(d.t==='yem'){if(ST.grains.length>0&&ST.ph===0){basla(1);}else if(ST.ph===0)ST.hop=0.01;return;}
 var e=ST.eggs[d.i];if(!e)return;
 if(d.i===0&&!ST.civ&&!ST.hatched){ST.hatched=true;e.st='catla';e.t=0;C.ses('G4');return;}
 e.st='ucus';e.t=0;e.sx=e.x;e.sy=e.y;}
function basla(p){ST.ph=p;ST.pt=0;ST.peck=0;if(p===1)ST.bekle=0;if(p===1)C.ses('E4');}
function git(tx,ty,dt){var dx=tx-ST.hx,dy=ty-ST.hy,d=hy(dx,dy),sp=230*dt;if(d<=sp){ST.hx=tx;ST.hy=ty;return true;}ST.hx+=dx/d*sp;ST.hy+=dy/d*sp;if(Math.abs(dx)>4)ST.yon=dx>0?1:-1;return false;}
function guncelle(dt){var i,s=L.s;
 if(ST.hop>0){ST.hop+=dt/0.6;if(ST.hop>=1)ST.hop=0;}
 for(i=0;i<ST.grains.length;i++){var g=ST.grains[i];if(!g.on){g.vy+=700*dt;g.y+=g.vy*dt;if(g.y>=g.gy){g.y=g.gy;g.on=true;}}}
 for(i=0;i<ST.xg.length;i++){var g2=ST.xg[i];if(!g2.on){g2.vy+=700*dt;g2.y+=g2.vy*dt;if(g2.y>=g2.gy){g2.y=g2.gy;g2.on=true;}}}
 if(ST.nod>0){ST.nod+=dt/0.35;if(ST.nod>=1)ST.nod=0;}
 if(ST.xg.length){ST.xt+=dt;if(ST.xt>0.3&&ST.xg[0].on){ST.xg.shift();ST.xt=0;ST.nod=0.01;C.ses('C5');if(ST.xg.length%3===0)C.patla(ST.hx,ST.hy-s*0.7,'kalp',1);if(!ST.xg.length){C.kalpEkle('tavuk',1);C.ses('G4');C.patla(ST.hx,ST.hy-s*0.7,'kalp',2);}}}else ST.xt=0;
 if(!ST.drag){ST.bowl.x+=(L.bH.x-ST.bowl.x)*Math.min(1,dt*8);ST.bowl.y+=(L.bH.y-ST.bowl.y)*Math.min(1,dt*8);}
 var ph=ST.ph;ST.pt+=dt;
 if(ph===0){ST.sit=Math.max(0,ST.sit-dt*3);var tx=L.W*0.45+Math.sin(lastT*0.5)*30;if(Math.abs(tx-ST.hx)>2)ST.hx+=Math.max(-40*dt,Math.min(40*dt,tx-ST.hx));ST.hy+=(L.hy0-ST.hy)*Math.min(1,dt*5);
  if(ST.grains.length>0&&!ST.drag&&ST.grains.length<12&&ST.pt>3){basla(1);}else if(ST.grains.length===0)ST.pt=0;}
 else if(ph===1){var mx=0;for(i=0;i<ST.grains.length;i++)mx+=ST.grains[i].x;mx=ST.grains.length?mx/ST.grains.length:ST.hx;mx=Math.max(L.W*0.1,Math.min(L.W*0.9,mx));
  if(!ST.bekle){if(git(mx,L.hy0,dt)){ST.bekle=1;ST.peck=0;}}
  else{ST.peck+=dt;if(ST.peck>=ST.said*0.0+0.45){ST.peck=0;ST.said++;C.ses('C5');var k=Math.ceil(ST.grains.length/2);ST.grains.splice(0,k>=1?Math.max(1,k):0);
    if(ST.grains.length===0||ST.said>=4){ST.grains.length=0;ST.said=0;ST.n=N();C.kalpEkle('tavuk',1);C.patla(ST.hx,ST.hy-s*0.7,'kalp',3);ST.bekle=0;basla(2);}}}
  ST.bowl.x+=(L.bH.x-ST.bowl.x)*Math.min(1,dt*8);ST.bowl.y+=(L.bH.y-ST.bowl.y)*Math.min(1,dt*8);}
 else if(ph===2){if(git(L.nx,L.ny,dt)){ST.yon=1;basla(3);ST.laid=0;C.ses('G4');}}
 else if(ph===3){ST.sit=Math.min(1,ST.sit+dt*3);
  if(ST.pt>0.9&&ST.laid<ST.n){var i2=ST.laid;ST.eggs.push({x:L.nx+(i2-(ST.n-1)/2)*58,y:L.ny+s*0.16,st:'dur',t:0});ST.laid++;ST.pt=0.2;C.ses('E4');C.patla(L.nx,L.ny,'yildiz',2);}
  if(ST.laid>=ST.n&&ST.pt>0.8){ST.sit=0;basla(4);}}
 else if(ph===4){ST.sit=Math.max(0,ST.sit-dt*4);git(L.W*0.4,L.hy0,dt);}
 else if(ph===5){git(L.W*0.45,L.hy0,dt);if(ST.pt>3){var civ=ST.civ;reset();lay({W:L.W,H:L.H,dikey:L.d,SA:{t:L.T,b:L.B}});}}
 for(i=0;i<ST.eggs.length;i++){var e=ST.eggs[i];
  if(e.st==='ucus'){e.t+=dt/0.45;var u=Math.min(1,e.t),bx=L.kx,by=L.ky-30;e.x=e.sx+(bx-e.sx)*u;e.y=e.sy+(by-e.sy)*u-Math.sin(u*3.14)*80;if(u>=1){e.st='bitti';ST.topl++;C.ses('D4');C.patla(bx,L.ky-40,'yildiz',3);kontrol();}}
  else if(e.st==='catla'){e.t+=dt/0.9;if(e.t>=1){e.st='bitti';ST.topl++;ST.civ={x:e.x,y:e.y,t:0};C.ses('G4');C.kalpEkle('tavuk',1);C.patla(e.x,e.y-10,'kalp',3);kontrol();}}}
 if(ST.civ){ST.civ.t+=dt;}
}
function kontrol(){if(ST.ph===4&&ST.topl>=ST.n){C.urunVer('tavuk',ST.n);C.patla(L.kx,L.ky-40,'kalp',3);basla(5);}}
function ipucu(){if(ST.drag||(Y&&Y.aktif()))return;if(ST.ph===0){C.elIpucu(ST.bowl.x,ST.bowl.y,54);return;}
 if(ST.ph===1){C.elIpucu(ST.hx,ST.hy-L.s*0.4,56);return;}
 if(ST.ph===2||ST.ph===3){C.elIpucu(L.nx,L.ny,56);return;}
 if(ST.ph===4){for(var i=0;i<ST.eggs.length;i++)if(ST.eggs[i].st==='dur'){C.elIpucu(ST.eggs[i].x,ST.eggs[i].y,44);return;}}}
function ciz(c,t){if(!ST||!(L.W>0))return;var dt=lastT?Math.min(0.05,Math.max(0,t-lastT)):0.016;lastT=t;var i,s=L.s;
 guncelle(dt);
 c.drawImage(C.sprite('tavuk-bg',bg,L.W,L.H),0,0,L.W,L.H);
 nest(c,L.nx,L.ny,ST.sit>0.5);
 var sp=C.sprite('tavuk-sp',sprHen,s,s);
 var wob=C.reduce?0:Math.sin(t*3)*1.5,hop=ST.hop>0?Math.abs(Math.sin(ST.hop*3.14))*26:0;
 var pk=(ST.ph===1&&ST.bekle)?Math.abs(Math.sin(ST.peck/0.45*3.14))*0.5:0;if(ST.nod>0)pk=Math.max(pk,Math.sin(ST.nod*3.14)*0.5);
 eli(c,ST.hx,ST.hy+2,s*0.32,s*0.06,'rgba(0,0,0,.14)');
 c.save();c.translate(ST.hx,ST.hy-hop+wob);c.scale(ST.yon,1-ST.sit*0.14);c.rotate(pk);c.drawImage(sp,-s/2,-s*0.88,s,s);c.restore();
 if(ST.sit>0.5){eli(c,L.nx,L.ny+s*0.08,s*0.3,s*0.07,'#E8C547',K.koyu,3);}
 for(i=0;i<ST.grains.length;i++){var g=ST.grains[i];dai(c,g.x,g.y,4,'#E8C547',K.koyu,1);}
 for(i=0;i<ST.xg.length;i++){var g3=ST.xg[i];dai(c,g3.x,g3.y,4,'#E8C547',K.koyu,1);}
 if(ST.ph===0||(ST.drag&&ST.drag.t==='yem')||ST.ph===1)bowl(c,ST.bowl.x,ST.bowl.y);
 else bowl(c,ST.bowl.x,ST.bowl.y);
 var cnt=0;for(i=0;i<ST.eggs.length;i++)if(ST.eggs[i].st==='bitti')cnt++;
 basket(c,L.kx,L.ky,Math.min(3,cnt));
 for(i=0;i<ST.eggs.length;i++){var e=ST.eggs[i];if(e.st==='bitti')continue;var ex=e.x,ey=e.y,sh=0;
  if(e.st==='catla')sh=Math.sin(e.t*40)*(4+e.t*5);
  var sc=e.st==='tut'?1.15:1;
  if(e.st==='dur')ey+=C.reduce?0:Math.sin(t*3+i)*1.5;
  egg(c,ex+sh,ey,sc,e.st==='catla'&&e.t>0.4);}
 if(ST.civ){var cv=ST.civ,tt=cv.t,tx=ST.hx-s*0.45,hx=cv.x+(tx-cv.x)*Math.min(1,tt/1.4),hyy=cv.y+(L.hy0+8-cv.y)*Math.min(1,tt/1.4)-Math.abs(Math.sin(tt*7))*Math.min(30,tt<1.4?30:0);chick(c,hx,hyy,Math.min(1,0.4+tt*1.5));}
 if(Y)Y.ciz(c,dt,t,henR());
 ipucu();
}
function R(x,y,w,h){return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};}
function dbg(){if(!ST)return {adim:'yok',nesneler:{}};var a=['yem','gaga','yuva','yumurta','topla','son'][ST.ph],h=henR(),n={tavuk:R(h.x,h.y,h.w,h.h),yemKabi:R(ST.bowl.x-62,ST.bowl.y-56,124,112),folluk:R(L.nx-L.s*0.34,L.ny-20,L.s*0.68,50),sepet:(function(){var r=basR();return R(r.x,r.y,r.w,r.h);})(),tunek:R(L.W*0.3-20,L.T+130,L.W*0.32+40,70),suKabi:R(L.wx-50,L.wy-20,100,40),sunger:Y?R(Y.x-62,Y.y-52,124,104):null,yumurtalar:[],toplanan:ST.topl,civciv:!!ST.civ};
 for(var i=0;i<ST.eggs.length;i++){var e=ST.eggs[i];n.yumurtalar.push({x:Math.round(e.x-56),y:Math.round(e.y-56),w:112,h:112,durum:e.st});}
 return {adim:a,nesneler:n};}
C.sahne('tavuk',{kur:kur,ciz:ciz,bas:bas,surukle:surukle,birak:birak,cik:cik,dbg:dbg});
})();
