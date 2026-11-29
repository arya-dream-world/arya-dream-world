/* Kopek bahcesi (v2 sahne). Zincir: topu firlat, kopek getirir -> citin arkasinda tilki belirir, kopege dokun "hav", tilki gulerek kacar -> kayip civciv calida saklidir, calilari ovala, kopek koklar -> civcivi anneye surukle -> madalya. Mama kabi her an, yikama sunger. Surpriz: gokten kauçuk cigneme oyuncagi (kemik seklinde) duser, kopek yutmaz, cigner. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C)return;
var Kt=C.kit,K=Kt.K,yuv=Kt.yuvarlak,eli=Kt.elips,dai=Kt.daire,yildiz=Kt.yildizYol;
var L={W:0,H:0},ST=null,lastT=0,Y=null;
function hy(a,b){return Math.sqrt(a*a+b*b);}
function cl(v,a,b){return Math.max(a,Math.min(b,v));}
function reset(keep){var o=keep?ST:null;
 ST={ph:0,pt:0,px:o?o.px:0,py:o?o.py:0,yon:o?o.yon:1,cy:o?o.cy+1:0,drag:null,b:{x:L.ball0?L.ball0.x:0,y:L.ball0?L.ball0.y:0,st:'dur',t:0,sx:0,sy:0,tx:0,ty:0},fch:0,carry:false,
  fx:{x:0,pop:0,st:'yok'},bark:0,hop:0,chew:0,shake:0,cup:o?o.cup:{x:0,y:0},cg:false,cd:null,yd:o?o.yd:0,
  racc:[0,0,0],sh:[0,0,0],wr:[0,0,0],wrong:0,rub:false,rev:false,sn:0,ch:null,bone:null,medal:0,dr:[],yy:0};
 ST.hid=ST.cy%3;}
function lay(b){var W=b.W,H=b.H,d=b.dikey;L.W=W;L.H=H;L.d=d;L.T=b.SA.t;L.B=b.SA.b;
 L.yH=H*0.36;L.fy=H*0.33;L.s=Math.min(200,W*0.42,H*0.28);L.ks=Math.min(150,W*0.3);
 L.home={x:W*(d?0.6:0.5),y:H*0.6};L.kn={x:W*(d?0.8:0.84),y:H*0.5};
 L.bush=[0,1,2].map(function(i){return {x:W*(d?[0.18,0.42,0.66][i]:[0.12,0.3,0.48][i]),y:H*0.47};});
 var by=Math.min(H-L.B-62,d?H*0.9:H*0.86);L.by=by;L.hen={x:W*(d?0.17:0.12),y:H*(d?0.65:0.72)};L.hs=Math.min(130,W*0.28);
 L.ball0={x:W*(d?0.42:0.38),y:by};L.cup0={x:W*(d?0.14:0.1),y:by};L.sp={x:d?W*0.8:W*0.9,y:by};
 if(!ST.px){ST.px=L.home.x;ST.py=L.home.y;}
 if(!ST.cd||ST.cd.t!=='cup'){ST.cup.x=L.cup0.x;ST.cup.y=L.cup0.y;}
 if(ST.b.st==='dur'){ST.b.x=L.ball0.x;ST.b.y=L.ball0.y;}}
function bg(c,w,h){c.fillStyle='#E8F4F8';c.fillRect(0,0,w,L.yH);dai(c,w*0.85,L.T+80,30,K.sari);eli(c,w*0.3,L.T+80,46,15,'#fff');
 c.fillStyle=K.yesil;c.fillRect(0,L.yH,w,h-L.yH);for(var i=0;i<14;i++)eli(c,(i*0.137%1)*w,L.yH+((i*0.31)%1)*(h-L.yH)*0.9+12,26,6,'#6CC57A');}
function fence(c){c.strokeStyle=K.kovaMavi;c.lineWidth=5;c.beginPath();c.moveTo(0,L.fy);c.lineTo(L.W,L.fy);c.moveTo(0,L.fy+22);c.lineTo(L.W,L.fy+22);
 for(var i=0;i*70<L.W;i++){c.moveTo(i*70+20,L.fy-10);c.lineTo(i*70+20,L.yH+18);}c.stroke();}
function sprD(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('kopek',c2);}
function sprH(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('tavuk',c2);}
function dogR(){var s=L.s;return {x:ST.px-s*0.5,y:ST.py-s*0.87,w:s,h:s*0.87};}
function mouth(){return {x:ST.px+ST.yon*L.s*0.35,y:ST.py-L.s*0.44};}
function bushC(c,i,t){var p=L.bush[i],sh=ST.sh[i]>0?Math.sin(t*50)*5*ST.sh[i]:0,x=p.x+sh;
 dai(c,x-30,p.y+6,30,'#4FA35F',K.koyu,3);dai(c,x+30,p.y+6,30,'#4FA35F',K.koyu,3);dai(c,x,p.y-14,36,'#5DBB6E',K.koyu,3);
 for(var k=0;k<3;k++)dai(c,x-18+k*18,p.y-8+(k%2)*10,4,'#9BE3A8');}
function kennel(c){var x=L.kn.x,y=L.kn.y,s=L.ks;yuv(c,x-s*0.5,y-s*0.3,s,s*0.7,8,'#D9A066',K.koyu,3);
 c.beginPath();c.moveTo(x-s*0.6,y-s*0.28);c.lineTo(x,y-s*0.72);c.lineTo(x+s*0.6,y-s*0.28);c.closePath();c.fillStyle=K.pembe;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 c.beginPath();c.arc(x,y+s*0.25,s*0.2,3.1416,6.2832);c.lineTo(x+s*0.2,y+s*0.4);c.lineTo(x-s*0.2,y+s*0.4);c.closePath();c.fillStyle=K.koyu;c.fill();}
function fox(c,t){var f=ST.fx;if(f.st==='yok')return;var y=L.fy-6+(1-f.pop)*80,x=f.x,run=f.st==='run';
 c.strokeStyle=K.gri;c.lineWidth=10;c.beginPath();c.moveTo(x+50,y+8);c.quadraticCurveTo(x+90,y-20,x+78,y-40);c.stroke();
 eli(c,x,y,56,36,K.gri,K.koyu,3);dai(c,x-38,y-18,26,K.gri,K.koyu,3);
 c.beginPath();c.moveTo(x-56,y-34);c.lineTo(x-48,y-62);c.lineTo(x-36,y-38);c.closePath();c.moveTo(x-34,y-40);c.lineTo(x-22,y-62);c.lineTo(x-16,y-32);c.closePath();c.fillStyle=K.koyu;c.fill();
 c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.arc(x-46,y-24,5,3.4,6.0);c.moveTo(x-30,y-24);c.arc(x-30,y-24,5,3.4,6.0);c.stroke();
 c.beginPath();c.arc(x-38,y-12,9,0.2,2.9);c.stroke();dai(c,x-50,y-14,4,K.koyu);}
function henC(c,t){var s=L.hs,h=L.hen,hop=ST.hop>0?Math.abs(Math.sin(ST.hop*3.14))*14:0;c.drawImage(C.sprite('kopek-hen',sprH,s,s),h.x-s/2,h.y-hop-s*0.87,s,s);}
function chickC(c,x,y,t,hop){dai(c,x,y-hop,20,K.sari,K.koyu,3);c.beginPath();c.moveTo(x+18,y-hop-2);c.lineTo(x+30,y-hop+2);c.lineTo(x+18,y-hop+6);c.closePath();c.fillStyle=K.pembe;c.fill();dai(c,x+6,y-hop-6,3,K.koyu);}
function boneC(c,x,y,r){c.save();c.translate(x,y);c.rotate(r||0);yuv(c,-22,-6,44,12,6,'#4F9BE8',K.koyu,3);dai(c,-22,-7,8,'#E9695F',K.koyu,3);dai(c,-22,7,8,'#E9695F',K.koyu,3);dai(c,22,-7,8,'#E9695F',K.koyu,3);dai(c,22,7,8,'#E9695F',K.koyu,3);c.fillStyle='#FFD166';c.fillRect(-9,-6,5,12);c.fillRect(4,-6,5,12);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-16,-4,32,2.5);c.restore();}
function bowl(c,x,y){c.beginPath();c.moveTo(x-34,y-12);c.lineTo(x+34,y-12);c.lineTo(x+24,y+18);c.lineTo(x-24,y+18);c.closePath();c.fillStyle=K.mavi;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 eli(c,x,y-12,34,7,'#7A4A28',K.koyu,3);c.fillStyle='#A8683A';for(var i=0;i<12;i++){c.beginPath();c.arc(x-26+(i%6)*10.4,y-15+(i<6?-3:2)+(i%2),4.2,0,6.2832);c.fill();}c.fillStyle='#C98650';for(var j=0;j<4;j++){c.beginPath();c.arc(x-15+j*10,y-19,3.6,0,6.2832);c.fill();}}
function ballC(c,x,y){dai(c,x,y,20,K.pembe,K.koyu,3);yildiz(c,x,y,9);c.fillStyle=K.krem;c.fill();}
function kur(ctx,b){if(!ST)reset();if(!Y)Y=C.yikama('kopek');lay(b);Y.ev(L.sp.x,L.d?L.sp.y-90:L.sp.y);}
function cik(){if(ST){ST.drag=null;ST.cd=null;ST.cg=false;ST.rub=false;}}
function ph(p){ST.ph=p;ST.pt=0;}
function bushAt(x,y){for(var i=0;i<3;i++){var p=L.bush[i];if(Math.abs(x-p.x)<=62&&y>=p.y-62&&y<=p.y+40)return i;}return -1;}
function bark(){ST.bark=1;C.ses('A4');ST.bk2=0.3;}
function bas(x,y){if(!ST||ST.drag||ST.rub||(Y&&Y.aktif()))return;if(Y&&Y.bas(x,y))return;
 if(!ST.cg&&Math.abs(x-ST.cup.x)<=62&&Math.abs(y-ST.cup.y)<=56){ST.drag={t:'cup',ox:x-ST.cup.x,oy:y-ST.cup.y};ST.cd=ST.drag;return;}
 if(ST.bone&&ST.bone.st!=='cig'&&hy(x-ST.bone.x,y-ST.bone.y)<=64){ST.bone.st='yut';C.ses('E4');return;}
 if(ST.ph===3&&ST.ch&&ST.ch.st==='dur'&&hy(x-ST.ch.x,y-ST.ch.y)<=56){ST.drag={t:'ch',ox:x-ST.ch.x,oy:y-ST.ch.y};return;}
 if(ST.ph===0&&ST.b.st==='dur'&&hy(x-ST.b.x,y-ST.b.y)<=60){ST.drag={t:'ball',ox:x-ST.b.x,oy:y-ST.b.y,x0:x,y0:y};return;}
 if(ST.ph===2&&!ST.rev&&bushAt(x,y)>=0){ST.rub=true;return;}
 var r=dogR();if(x>=r.x-10&&x<=r.x+r.w+10&&y>=r.y-10&&y<=r.y+r.h+10){
  if(ST.ph===1&&ST.fx.pop>=0.8&&ST.fx.st==='peek'){bark();ST.fx.st='run';}else{ST.hop=0.01;C.ses('D4');}}}
function surukle(x,y,dx,dy){if(!ST)return;if(Y&&Y.aktif()){Y.surukle(x,y,dx,dy,dogR());return;}
 if(ST.rub){var i=bushAt(x,y);if(i<0)return;var st=hy(dx,dy);ST.racc[i]+=st;ST.sh[i]=0.4;
  if(ST.racc[i]>=170&&!ST.rev){if(i===ST.hid){ST.rev=true;C.ses('G4');}else if(!ST.wr[i]){ST.wr[i]=1;ST.wrong++;C.ses('D4');if(ST.wrong>=2){ST.rev=true;}}}return;}
 var d=ST.drag;if(!d)return;
 if(d.t==='cup'){ST.cup.x=x-d.ox;ST.cup.y=y-d.oy;}
 else if(d.t==='ball'){ST.b.x=x-d.ox;ST.b.y=y-d.oy;}
 else if(d.t==='ch'){ST.ch.x=x-d.ox;ST.ch.y=y-d.oy;}}
function birak(x,y){if(!ST)return;if(Y&&Y.aktif()){Y.birak();return;}ST.rub=false;var d=ST.drag;if(!d)return;ST.drag=null;
 if(d.t==='cup'){ST.cd=null;ST.cg=true;return;}
 if(d.t==='ch'){if(hy(ST.ch.x-L.hen.x,ST.ch.y-L.hen.y+L.hs*0.4)<=150){ST.ch.st='ev';}else ST.ch.st='dur2';return;}
 var b=ST.b,vx=x-d.x0,vy=y-d.y0,m=hy(vx,vy);if(m<8){vx=0;vy=-1;m=1;}var k=Math.max(m,40)/m;
 b.sx=b.x;b.sy=b.y;b.tx=cl(L.ball0.x+vx*k*2.2,L.W*0.08,L.W*0.92);b.ty=cl(L.ball0.y+vy*k*2.2,L.yH+60,L.by-70);b.st='uc';b.t=0;C.ses('C4');}
function git(tx,ty,dt,sp){var dx=tx-ST.px,dy=ty-ST.py,d=hy(dx,dy),m=(sp||230)*dt;if(d<=m){ST.px=tx;ST.py=ty;return true;}ST.px+=dx/d*m;ST.py+=dy/d*m;if(Math.abs(dx)>4)ST.yon=dx>0?1:-1;return false;}
function drop(x,y,c){if(ST.dr.length<28)ST.dr.push({x:x,y:y,vx:(Math.random()-0.5)*300,vy:-120-Math.random()*200,t:0,c:c});}
function guncelle(dt){var i,s=L.s,b=ST.b,f=ST.fx;
 if(ST.hop>0){ST.hop+=dt/0.6;if(ST.hop>=1)ST.hop=0;}if(ST.chew>0){ST.chew+=dt/0.9;if(ST.chew>=1)ST.chew=0;}
 if(ST.bark>0){ST.bark-=dt*2;if(ST.bk2>0){ST.bk2-=dt;if(ST.bk2<=0){C.ses('E4');ST.bark=1;}}}
 if(ST.shake>0)ST.shake=Math.max(0,ST.shake-dt/1.2);
 for(i=0;i<3;i++)if(ST.sh[i]>0)ST.sh[i]=Math.max(0,ST.sh[i]-dt);
 for(i=ST.dr.length-1;i>=0;i--){var o=ST.dr[i];o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=700*dt;if(o.t>0.7)ST.dr.splice(i,1);}
 if(!ST.cd&&!ST.cg){ST.cup.x+=(L.cup0.x-ST.cup.x)*Math.min(1,dt*8);ST.cup.y+=(L.cup0.y-ST.cup.y)*Math.min(1,dt*8);}
 if(ST.cg&&!ST.cd){var m=mouth(),gx=m.x-ST.cup.x,gy=m.y-ST.cup.y,gd=hy(gx,gy),gs=Math.min(gd,Math.max(280*dt,gd*Math.min(1,dt*5)));
  if(gd<=18){ST.cg=false;ST.chew=0.01;C.kalpEkle('kopek',1);C.ses('G4');C.patla(m.x,m.y,'kalp',2);ST.cup.x=L.cup0.x;ST.cup.y=L.cup0.y;}else{ST.cup.x+=gx/gd*gs;ST.cup.y+=gy/gd*gs;}}
 if(Y.done>ST.yd){ST.yd=Y.done;ST.shake=1;for(i=0;i<10;i++)drop(ST.px,ST.py-s*0.5,K.mavi);}
 if(ST.shake>0&&Math.random()<0.4)drop(ST.px+(Math.random()-0.5)*s*0.5,ST.py-s*0.5,K.mavi);
 /* top */
 if(b.st==='uc'){b.t+=dt/0.7;var u=Math.min(1,b.t);b.x=b.sx+(b.tx-b.sx)*u;b.y=b.sy+(b.ty-b.sy)*u-Math.sin(u*3.1416)*110;if(u>=1){b.st='yer';ST.fch=1;}}
 else if(b.st==='dur'&&!ST.drag){b.x+=(L.ball0.x-b.x)*Math.min(1,dt*8);b.y+=(L.ball0.y-b.y)*Math.min(1,dt*8);}
 else if(b.st==='don'){b.x+=(L.ball0.x-b.x)*Math.min(1,dt*6);b.y+=(L.ball0.y-b.y)*Math.min(1,dt*6);if(hy(b.x-L.ball0.x,b.y-L.ball0.y)<4)b.st='dur';}
 /* kopek hedefi */
 if(ST.fch===1){if(git(b.x,b.y,dt,420)){ST.fch=2;ST.carry=true;b.st='tasi';C.ses('G4');}}
 else if(ST.fch===2){b.x=mouth().x;b.y=mouth().y;if(git(L.home.x,L.home.y,dt,380)){ST.fch=0;ST.carry=false;b.st='don';C.ses('E4');C.patla(ST.px,ST.py-s*0.7,'kalp',2);if(ST.ph===0){ph(1);f.st='peek';f.x=L.W*(L.d?0.3:0.22);f.pop=0;}}}
 else if(ST.ph===2&&ST.rev){var p=L.bush[ST.hid];if(git(p.x-s*0.3,p.y+s*0.45,dt,330)){ST.sn+=dt;if(ST.sn>1.1){ST.rev=false;ST.ch={x:p.x,y:p.y+10,st:'pop',t:0};ST.sn=0;C.ses('G5');C.patla(p.x,p.y-30,'yildiz',3);ph(3);}}}
 else if(!ST.cd||true)git(L.home.x,L.home.y,dt,230);
 /* tilki */
 if(f.st==='peek'){f.pop=Math.min(1,f.pop+dt/1);if(f.pop>=0.8){ST.al=(ST.al||0)+dt;if(ST.al>1.4&&ST.hop===0){ST.al=0;ST.hop=0.01;C.ses('D4');}}}
 else if(f.st==='run'){f.pop=1;f.x-=380*dt;if(f.x<-120){f.st='yok';ph(2);}}
 /* civciv */
 var c=ST.ch;if(c){if(c.st==='pop'){c.t+=dt/0.5;if(c.t>=1)c.st='dur';}
  else if(c.st==='dur2'){var tx=L.bush[ST.hid].x,ty=L.bush[ST.hid].y+40;c.x+=(tx-c.x)*Math.min(1,dt*6);c.y+=(ty-c.y)*Math.min(1,dt*6);if(hy(c.x-tx,c.y-ty)<4)c.st='dur';}
  else if(c.st==='ev'){var hx=L.hen.x+L.hs*0.3,hyy=L.hen.y-L.hs*0.1,ex=hx-c.x,ey=hyy-c.y,ed=hy(ex,ey),es=Math.min(ed,Math.max(280*dt,ed*Math.min(1,dt*6)));
   if(ed<=6){c.st='bitti';ST.hop=0.01;ST.medal=1;C.kalpEkle('kopek',1);C.ses('G5');C.patla(L.hen.x,L.hen.y-L.hs*0.6,'kalp',3);C.patla(ST.px,ST.py-s,'yildiz',4);ph(4);ST.bone={x:L.W*0.5,y:-20,vy:0,st:'dus',t:0};}else{c.x+=ex/ed*es;c.y+=ey/ed*es;}}}
 if(ST.hop>0&&ST.ph===4){}
 var bo=ST.bone;if(bo){if(bo.st==='dus'){bo.vy+=500*dt;bo.y+=bo.vy*dt;var gy2=L.by-40;if(bo.y>=gy2){bo.y=gy2;bo.vy=-bo.vy*0.4;if(Math.abs(bo.vy)<40){bo.vy=0;bo.st='dur';}}}
  else if(bo.st==='yut'){var m2=mouth(),bx=m2.x-bo.x,by2=m2.y-bo.y,bd=hy(bx,by2),bs=Math.min(bd,Math.max(300*dt,bd*Math.min(1,dt*5)));if(bd<=18){bo.st='cig';bo.ct=0;bo.cs=0;ST.chew=0.01;C.kalpEkle('kopek',1);C.ses('G4');C.patla(m2.x,m2.y,'kalp',3);}else{bo.x+=bx/bd*bs;bo.y+=by2/bd*bs;}}
  else if(bo.st==='cig'){var m3=mouth();bo.ct+=dt;bo.x=m3.x+Math.sin(bo.ct*14)*3;bo.y=m3.y+Math.abs(Math.sin(bo.ct*9))*5;if(ST.chew===0)ST.chew=0.01;if(bo.ct>bo.cs){bo.cs+=0.5;C.ses(bo.cs%1?'C4':'E4');}if(bo.ct>2.6){bo.st='dur';bo.x=m3.x+ST.yon*54;bo.y=L.by-40;C.kalpEkle('kopek',1);C.patla(m3.x,m3.y-10,'yildiz',3);}}}
 if(ST.ph===4){ST.pt+=dt;if(ST.pt>6){var keepB=ST.bone;reset(true);}}}
function ipucu(){if(ST.drag||ST.rub||(Y&&Y.aktif()))return;var r=dogR();
 if(ST.ph===0&&ST.b.st==='dur')C.elIpucu(ST.b.x,ST.b.y,56);else if(ST.ph===1&&ST.fx.pop>=0.8)C.elIpucu(ST.px,ST.py-L.s*0.4,56);
 else if(ST.ph===2&&!ST.rev){var p=L.bush[ST.hid];C.elIpucu(p.x,p.y,56);}else if(ST.ph===3&&ST.ch&&ST.ch.st==='dur')C.elIpucu(ST.ch.x,ST.ch.y,50);
 else if(ST.ph===3&&ST.ch&&ST.ch.st==='dur2')C.elIpucu(ST.ch.x,ST.ch.y,50);else if(ST.ph===4&&ST.bone&&ST.bone.st==='dur')C.elIpucu(ST.bone.x,ST.bone.y,50);}
function ciz(c,t){if(!ST||!(L.W>0))return;var dt=lastT?Math.min(0.05,Math.max(0,t-lastT)):0.016;lastT=t;var i,s=L.s;
 guncelle(dt);c.drawImage(C.sprite('kopek-bg',bg,L.W,L.H),0,0,L.W,L.H);
 fox(c,t);fence(c);kennel(c);
 for(i=0;i<3;i++){if(ST.ch&&ST.ch.st==='pop'&&i===ST.hid){}bushC(c,i,t);}
 henC(c,t);
 var ch=ST.ch;if(ch&&ch.st!=='bitti'){var pp=ch.st==='pop'?Math.abs(Math.sin(ch.t*3.14))*40:0;chickC(c,ch.x,ch.y,t,pp);}
 else if(ch&&ch.st==='bitti')chickC(c,L.hen.x+L.hs*0.3,L.hen.y-L.hs*0.1,t,0);
 else if(ST.ph<3||ST.ph===2){}
 bowl(c,ST.cup.x,ST.cup.y);if(ST.b.st!=='tasi'||true)ballC(c,ST.b.x,ST.b.y);
 if(ST.bone)boneC(c,ST.bone.x,ST.bone.y,t);
 var wag=C.reduce?0:Math.sin(t*(ST.hop>0?18:6))*0.03,sh=ST.shake>0?Math.sin(t*40)*0.09*ST.shake:0,hop=ST.hop>0?Math.abs(Math.sin(ST.hop*3.14))*22:0,chw=ST.chew>0?Math.abs(Math.sin(ST.chew*18))*0.04:0;
 eli(c,ST.px,ST.py+2,s*0.42,s*0.06,'rgba(0,0,0,.14)');
 c.save();c.translate(ST.px,ST.py-hop);c.rotate(wag+sh);c.scale(ST.yon,1+chw);c.drawImage(C.sprite('kopek-sp',sprD,s,s),-s/2,-s*0.87,s,s);c.restore();
 if(ST.medal>0&&ST.ph===4){var mx=ST.px,my=ST.py-s*1.0;dai(c,mx,my,16,K.sari,K.koyu,3);yildiz(c,mx,my,9);c.fillStyle=K.krem;c.fill();}
 if(ST.bark>0){var m=mouth();c.globalAlpha=Math.min(1,ST.bark);c.strokeStyle=K.koyu;c.lineWidth=4;for(i=0;i<3;i++){c.beginPath();c.arc(m.x,m.y,16+i*12+(1-ST.bark)*16,-0.7*ST.yon+(ST.yon<0?3.14:0)-0.5,-0.7*ST.yon+(ST.yon<0?3.14:0)+0.5);c.stroke();}c.globalAlpha=1;}
 Y.ciz(c,dt,t,dogR());
 for(i=0;i<ST.dr.length;i++){var o=ST.dr[i];dai(c,o.x,o.y,4,o.c);}
 ipucu();}
function R(x,y,w,h){return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};}
function dbg(){if(!ST)return {adim:'yok',nesneler:{}};var r=dogR(),n={kopek:R(r.x,r.y,r.w,r.h),top:R(ST.b.x-60,ST.b.y-60,120,120),kulube:R(L.kn.x-L.ks/2,L.kn.y-L.ks/2,L.ks,L.ks),mama:R(ST.cup.x-62,ST.cup.y-56,124,112),sunger:R(Y.x-62,Y.y-52,124,104),
  tilki:ST.fx.st!=='yok'?R(ST.fx.x-60,L.fy-60,120,100):null,civciv:ST.ch?R(ST.ch.x-56,ST.ch.y-56,112,112):null,anne:R(L.hen.x-L.hs/2,L.hen.y-L.hs*0.87,L.hs,L.hs),oyuncak:ST.bone?R(ST.bone.x-64,ST.bone.y-64,128,128):null,kemik:ST.bone?R(ST.bone.x-64,ST.bone.y-64,128,128):null,gizli:ST.hid,temizlik:Y.done};
 for(var i=0;i<3;i++)n['cali'+i]=R(L.bush[i].x-62,L.bush[i].y-62,124,102);return {adim:['top','tilki','cali','civciv','son'][ST.ph],nesneler:n};}
C.sahne('kopek',{kur:kur,ciz:ciz,bas:bas,surukle:surukle,birak:birak,cik:cik,dbg:dbg});
})();
