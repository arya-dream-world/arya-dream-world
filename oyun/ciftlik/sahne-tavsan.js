/* Tavsan bahcesi (v2 sahne). Zincir: tohum ek -> sula (kovayi ovala) -> buyut -> havucu cek -> tavsana ver (once ot/saman, sonra havuc odulu). */
(function(){'use strict';
var C=window.CIFTLIK;if(!C)return;
var Kt=C.kit,K=Kt.K,yuv=Kt.yuvarlak,eli=Kt.elips,dai=Kt.daire,simge=Kt.simge,goz=Kt.goz;
var TOPRAK='#B9855A',ISLAK='#7A5230',PARSEL='#9C6B43',HAV='#F4A259';
var L={W:0,H:0,dpr:1},ST=null,lastT=0,Y=null;
function hy(a,b){return Math.sqrt(a*a+b*b);}
function reset(){ST={sp:[],hav:[],food:[],drops:[],drag:null,pull:null,yavru:false,yv:[{p:0,hop:0},{p:0,hop:0}],hop:0,ears:0,eaten:0,want:0,tilt:0,ot:0,rf:0,bag:{x:0,y:0},can:{x:0,y:0}};
 for(var i=0;i<3;i++)ST.sp.push({st:0,su:0,acc:0,mound:0});}
function spotXY(i){return {x:L.P.x+L.P.w*(i+0.5)/3,y:L.P.y+L.P.h*0.58};}
function lay(b){
 var ow=L.W,oh=L.H,W=b.W,H=b.H,d=b.dikey;
 L.W=W;L.H=H;L.dpr=b.DPR;L.d=d;L.T=b.SA.t;L.B=b.SA.b;
 L.yH=L.T+H*0.2;
 L.rs=d?Math.min(190,W*0.5):Math.min(200,H*0.3);
 L.rx=d?W*0.3:W*0.2;L.ry=d?H*0.36:H*0.4;
 L.bu={x:d?W*0.8:W*0.86,y:d?H*0.33:H*0.36,r:d?50:58};
 L.P=d?{x:W*0.06,y:H*0.5,w:W*0.88,h:Math.min(H*0.21,190)}:{x:W*0.3,y:H*0.52,w:W*0.44,h:Math.min(H*0.27,200)};
 L.sr=Math.min(L.P.w/6,L.P.h*0.48);L.bs=44;
 L.bagH={x:d?W*0.22:W*0.14,y:Math.min(H-L.B-60,d?H*0.87:H*0.82)};
 L.canH={x:d?W*0.76:W*0.88,y:Math.min(H-L.B-60,d?H*0.86:H*0.8)};
 if(!ST.drag||ST.drag.t!=='tohum'){ST.bag.x=L.bagH.x;ST.bag.y=L.bagH.y;}
 if(!ST.drag||ST.drag.t!=='kova'){ST.can.x=L.canH.x;ST.can.y=L.canH.y;}
 if(ow>0&&oh>0&&(ow!==W||oh!==H))ST.hav.forEach(function(h){h.x=h.x*W/ow;h.y=h.y*H/oh;});
}
function bg(c,w,h){var yH=L.yH,P=L.P,u=L.bu,i,x;
 var g=c.createLinearGradient(0,0,0,yH);g.addColorStop(0,'#A8E6FF');g.addColorStop(1,K.acikGri);c.fillStyle=g;c.fillRect(0,0,w,yH+4);
 dai(c,w*0.84,L.T+84,32,K.sari);
 [[0.28,0.06],[0.58,0.1]].forEach(function(p){var cx=w*p[0],cy=L.T+64+h*p[1];eli(c,cx,cy,44,16,'#fff');eli(c,cx+26,cy-9,28,15,'#fff');});
 c.fillStyle=K.yesil;c.fillRect(0,yH,w,h-yH);
 c.fillStyle='#8DD79A';c.beginPath();c.moveTo(0,yH+4);c.quadraticCurveTo(w*0.5,yH-30,w,yH+4);c.lineTo(w,yH+40);c.lineTo(0,yH+40);c.fill();
 c.strokeStyle='#C8A27A';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,yH+22);c.lineTo(w,yH+22);c.moveTo(0,yH+38);c.lineTo(w,yH+38);c.stroke();
 for(x=8;x<w;x+=46)yuv(c,x,yH+6,10,50,4,'#DDB98E','#B08A60',2);
 c.strokeStyle='#5FB874';c.lineWidth=3;for(i=0;i<34;i++){var gx=(i*137.5)%w,gy=yH+60+((i*91.3)%(h-yH-80));c.beginPath();c.moveTo(gx,gy);c.lineTo(gx-4,gy-10);c.moveTo(gx,gy);c.lineTo(gx+4,gy-9);c.stroke();}
 eli(c,u.x,u.y+u.r*0.2,u.r*1.45,u.r*0.8,TOPRAK,K.koyu,4);
 c.beginPath();c.arc(u.x,u.y+u.r*0.5,u.r*0.55,Math.PI,0);c.closePath();c.fillStyle=K.koyu;c.fill();
 yuv(c,P.x,P.y,P.w,P.h,18,PARSEL,K.koyu,4);
 c.strokeStyle='#8A5E3A';c.lineWidth=2;for(i=1;i<6;i++){c.beginPath();c.moveTo(P.x+14,P.y+P.h*i/6);c.lineTo(P.x+P.w-14,P.y+P.h*i/6);c.stroke();}
}
function bebek(c,x,y,r,hop){y-=hop;eli(c,x,y+r*1.05,r*0.9,r*0.22,'rgba(0,0,0,.14)');
 eli(c,x-r*0.5,y-r*1.25,r*0.28,r*0.75,'#F8F4EC',K.koyu,2);eli(c,x+r*0.5,y-r*1.25,r*0.28,r*0.75,'#F8F4EC',K.koyu,2);
 dai(c,x,y,r,'#F8F4EC',K.koyu,3);goz(c,x-r*0.4,y-r*0.1,r*0.17);goz(c,x+r*0.4,y-r*0.1,r*0.17);dai(c,x,y+r*0.3,r*0.15,K.pembe);}
function bitki(c,s,x,y,u,t,i,pull){var bx=x,by=y+u*0.15,n,len,k;
 var islak=s.su>0;
 eli(c,x,y+u*0.3,u*1.0,u*0.52,islak?ISLAK:TOPRAK,K.koyu,2);
 if(s.mound>0)eli(c,x,y+u*0.15,u*0.7*s.mound+u*0.2,u*0.3*s.mound,'#C9A07A',K.koyu,2);
 if(s.st===1){simge(c,'tohum',x,y+u*0.2,u*0.5);return;}
 if(s.st<2)return;
 var sway=C.reduce?0:Math.sin(t*(s.st===4?6:3)+i)*(s.st===4?0.1:0.05);
 if(pull){bx+=pull.dx*0.4;by+=Math.min(0,pull.dy*0.3);}
 if(s.st===4)dai(c,bx,by-u*0.02,u*0.26,HAV,K.koyu,2);
 len=u*[0,0,0.7,1.05,1.4][s.st];n=s.st===2?2:(s.st===3?4:6);
 for(k=0;k<n;k++){var a=(k-(n-1)/2)*0.42+sway+(pull?pull.dx*0.003:0);c.save();c.translate(bx,by);c.rotate(a);eli(c,0,-len*0.5,len*0.2,len*0.5,K.yesil,K.koyu,2);c.restore();}
}
function bag(c,x,y){var r=L.bs;yuv(c,x-r*0.78,y-r*0.7,r*1.56,r*1.5,12,K.sari,K.koyu,3);yuv(c,x-r*0.85,y-r*0.86,r*1.7,r*0.38,6,'#F2BF4A',K.koyu,3);dai(c,x,y+r*0.15,r*0.5,K.krem,K.koyu,2);simge(c,'tohum',x,y+r*0.15,r*0.5);}
function kova(c,x,y,tilt){var r=L.bs;c.save();c.translate(x,y);c.rotate(tilt);
 c.beginPath();c.moveTo(r*0.6,-r*0.05);c.lineTo(r*1.4,-r*0.62);c.lineTo(r*1.52,-r*0.42);c.lineTo(r*0.65,r*0.3);c.closePath();c.fillStyle=K.kovaMavi;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 c.beginPath();c.moveTo(-r*0.5,-r*0.5);c.quadraticCurveTo(-r*0.4,-r*1.25,r*0.5,-r*0.55);c.lineWidth=5;c.strokeStyle=K.koyu;c.stroke();
 yuv(c,-r*0.78,-r*0.5,r*1.5,r*1.1,10,K.mavi,K.koyu,3);yuv(c,-r*0.6,-r*0.3,r*0.5,r*0.14,5,'rgba(255,255,255,.7)');c.restore();}
function tilt0(){return ST.drag&&ST.drag.t==='kova'&&ST.can.y<L.P.y+L.P.h+30&&ST.can.y>L.P.y-L.sr*2?0.55:0;}
function tavsanRect(){var s=L.rs;return {x:L.rx-s*0.55,y:L.ry-s*0.55,w:s*1.1,h:s*1.1};}
function ici(r,x,y){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}
function yavruXY(i){var u=L.bu,p=ST.yv[i].p,hx=u.x,hyy=u.y+u.r*0.5,tx=u.x+(i?36:-62),ty=u.y+u.r*(i?1.15:0.95);var e=p*p*(3-2*p);return {x:hx+(tx-hx)*e,y:hyy+(ty-hyy)*e-Math.sin(e*3.14)*18};}
function kur(ctx,b){if(!ST)reset();if(!Y)Y=C.yikama('tavsan');lay(b);L.crH={x:L.d?L.W*0.36:L.W*0.5,y:L.d?L.bagH.y-92:L.bagH.y};Y.ev(L.d?L.W*0.78:L.W*0.9,L.d?L.bagH.y-92:L.bagH.y-130);}
function cik(){if(ST){ST.drag=null;ST.pull=null;}}
function bas(x,y){if(!ST||ST.drag||ST.pull||(Y&&Y.aktif()))return;var i,h;if(Y&&Y.bas(x,y))return;
 for(i=ST.hav.length-1;i>=0;i--){h=ST.hav[i];if(h.t>=1&&hy(x-h.x,y-h.y)<=48){ST.drag={t:'havuc',i:i,ox:x-h.x,oy:y-h.y};return;}}
 if(Math.abs(x-L.crH.x)<=58&&Math.abs(y-L.crH.y)<=54){ST.hav.push({x:L.crH.x,y:L.crH.y,t:1,k:1,o:1});ST.drag={t:'havuc',i:ST.hav.length-1,ox:0,oy:0};return;}
 for(i=0;i<3;i++){var s=ST.sp[i],p=spotXY(i);if(s.st===4&&Math.abs(x-p.x)<=L.sr*1.1&&y>=p.y-L.sr*1.5&&y<=p.y+L.sr*0.7){ST.pull={i:i,sx:x,sy:y,dx:0,dy:0};return;}}
 if(Math.abs(x-ST.can.x)<=58&&Math.abs(y-ST.can.y)<=54){ST.drag={t:'kova',ox:x-ST.can.x,oy:y-ST.can.y};return;}
 if(Math.abs(x-ST.bag.x)<=58&&Math.abs(y-ST.bag.y)<=54){ST.drag={t:'tohum',ox:x-ST.bag.x,oy:y-ST.bag.y};return;}
 for(i=0;i<2;i++){if(ST.yavru&&ST.yv[i].p>=1){var q=yavruXY(i);if(hy(x-q.x,y-q.y)<=38){ST.yv[i].hop=0.01;C.ses(i?'G4':'D4');return;}}}
 if(ici(tavsanRect(),x,y)){ST.hop=0.01;C.ses('G4');}
}
function sula(i,x,y){var s=ST.sp[i];s.su++;s.st=1+s.su;s.acc=0;C.ses('E4');
 for(var k=0;k<3&&ST.drops.length<30;k++)ST.drops.push({x:x+(k-1)*10,y:y,vx:(k-1)*20,vy:-30,t:0,col:K.mavi});}
function surukle(x,y,dx,dy){if(!ST)return;if(Y&&Y.aktif()){Y.surukle(x,y,dx,dy,tavsanRect());return;}var d=ST.drag,i,step=hy(dx,dy);
 if(ST.pull){var pl=ST.pull;pl.dx=x-pl.sx;pl.dy=y-pl.sy;if(hy(pl.dx,pl.dy)>=40){var s=ST.sp[pl.i],p=spotXY(pl.i);s.st=0;s.su=0;s.acc=0;s.mound=1;ST.pull=null;
   ST.hav.push({x0:p.x,y0:p.y,x:p.x,y:p.y,x1:p.x+(pl.i-1)*14,y1:Math.min(L.H-L.B-70,L.P.y+L.P.h+54),t:0});C.ses('G4');
   for(var k=0;k<6&&ST.drops.length<30;k++)ST.drops.push({x:p.x,y:p.y,vx:(k-2.5)*40,vy:-120,t:0,col:TOPRAK});}return;}
 if(!d)return;
 if(d.t==='havuc'){var h=ST.hav[d.i];if(h){h.x=x-d.ox;h.y=y-d.oy;}return;}
 var o=d.t==='kova'?ST.can:ST.bag;o.x=x-d.ox;o.y=y-d.oy;
 if(d.t==='kova'){for(i=0;i<3;i++){var sp=ST.sp[i],q=spotXY(i);
   if(sp.st>=1&&sp.st<4&&Math.abs(o.x-q.x)<L.sr*1.05&&Math.abs(o.y-(q.y-L.sr*0.3))<L.sr*1.4){sp.acc+=step;if(sp.acc>=110)sula(i,q.x,q.y);}}
  if(tilt0()>0&&step>2&&ST.drops.length<24&&Math.random()<0.5){var t=0.55,r=L.bs;ST.drops.push({x:o.x+r*1.4*Math.cos(t)+r*0.45*Math.sin(t),y:o.y+r*1.4*Math.sin(t)-r*0.45*Math.cos(t),vx:30,vy:20,t:0,col:K.mavi});}}
}
function birak(x,y){if(!ST)return;if(Y&&Y.aktif()){Y.birak();return;}var d=ST.drag;
 if(ST.pull){ST.pull=null;return;}
 if(!d)return;ST.drag=null;
 if(d.t==='tohum'){var P=L.P;if(x>=P.x-20&&x<=P.x+P.w+20&&y>=P.y-30&&y<=P.y+P.h+30){var bi=-1,bd=1e9;for(var i=0;i<3;i++){if(ST.sp[i].st!==0)continue;var dd=Math.abs(x-spotXY(i).x);if(dd<bd){bd=dd;bi=i;}}
   if(bi>=0){var s=ST.sp[bi];s.st=1;s.su=0;s.acc=0;s.mound=0;C.ses('C4');var p=spotXY(bi);for(var k=0;k<3&&ST.drops.length<30;k++)ST.drops.push({x:p.x,y:p.y-30,vx:(k-1)*20,vy:0,t:0,col:K.gri});}}}
 else if(d.t==='havuc'){var h=ST.hav[d.i];if(!h)return;var r=tavsanRect();
  if(!(x>=r.x-120&&x<=r.x+r.w+120&&y>=r.y-120&&y<=r.y+r.h+120)){if(h.o){h.bk=0.01;h.sx=h.x;h.sy=h.y;}return;}
  if(h.o||ST.ot>0){ST.hav.splice(d.i,1);ST.food.push({x:h.x,y:h.y,t:0,k:h.k,o:h.o});if(!h.o)ST.ot=0;}else{ST.rf=0.6;ST.want=2.5;C.ses('C3');}}
}
function yedi(k,o){if(o)ST.ot=1;C.ses('A4');ST.ears=1;if(!C.reduce)ST.hop=0.01;if(k){C.kalpEkle('tavsan',1);C.patla(L.rx,L.ry-L.rs*0.4,'kalp',2);return;}ST.eaten++;
 var k=C.kalpEkle('tavsan',1);C.urunVer('tavsan',Math.max(1,k));C.patla(L.rx,L.ry-L.rs*0.4,'kalp',5);
 ST.yavru=true;}
function ipucu(){if(ST.drag||ST.pull||(Y&&Y.aktif()))return;var i,p;
 for(i=0;i<ST.hav.length;i++)if(ST.hav[i].t>=1){if(ST.hav[i].o||ST.ot>0){C.elIpucu(ST.hav[i].x,ST.hav[i].y,46);}else C.elIpucu(L.crH.x,L.crH.y,56);return;}
 for(i=0;i<3;i++)if(ST.sp[i].st===4){p=spotXY(i);C.elIpucu(p.x,p.y-L.sr*0.4,52);return;}
 for(i=0;i<3;i++)if(ST.sp[i].st>=1){C.elIpucu(ST.can.x,ST.can.y,54);return;}
 if(ST.eaten>0&&ST.yavru&&!ST.hav.length){C.elIpucu(L.crH.x,L.crH.y,54);return;}
 C.elIpucu(ST.bag.x,ST.bag.y,54);}
function ciz(c,t){if(!ST||!(L.W>0))return;var dt=lastT?Math.min(0.05,Math.max(0,t-lastT)):0.016;lastT=t;var i,j,p;
 /* guncelle */
 for(i=0;i<3;i++)if(ST.sp[i].mound>0)ST.sp[i].mound=Math.max(0,ST.sp[i].mound-dt*0.9);
 for(i=ST.hav.length-1;i>=0;i--){var hv=ST.hav[i];if(hv.t<1){hv.t=Math.min(1,hv.t+dt/0.5);var e=hv.t*hv.t*(3-2*hv.t);hv.x=hv.x0+(hv.x1-hv.x0)*e;hv.y=hv.y0+(hv.y1-hv.y0)*e-Math.sin(e*3.1416)*80;}}
 for(i=ST.food.length-1;i>=0;i--){var f=ST.food[i];f.t+=dt/(f.k?0.6:0.35);if(f.t>=1){ST.food.splice(i,1);yedi(f.k,f.o);}}
 for(i=ST.drops.length-1;i>=0;i--){var dr=ST.drops[i];dr.t+=dt;dr.x+=dr.vx*dt;dr.y+=dr.vy*dt;dr.vy+=600*dt;if(dr.t>0.7)ST.drops.splice(i,1);}
 if(ST.hop>0){ST.hop+=dt/0.9;if(ST.hop>=1)ST.hop=0;}
 for(i=0;i<2;i++){var y=ST.yv[i];if(ST.yavru&&y.p<1)y.p=Math.min(1,y.p+dt/(1.2+i*0.5));if(y.hop>0){y.hop+=dt/0.6;if(y.hop>=1)y.hop=0;}}
 for(i=ST.hav.length-1;i>=0;i--){var hb=ST.hav[i];if(hb.bk){hb.bk+=dt/0.35;var ee=Math.min(1,hb.bk);hb.x=hb.sx+(L.crH.x-hb.sx)*ee;hb.y=hb.sy+(L.crH.y-hb.sy)*ee-Math.sin(ee*3.14)*50;if(hb.bk>=1)ST.hav.splice(i,1);}}
 if(ST.rf>0)ST.rf=Math.max(0,ST.rf-dt);if(ST.want>0)ST.want=Math.max(0,ST.want-dt);if(ST.ears>0)ST.ears=Math.max(0,ST.ears-dt/1.4);
 var tg=tilt0();ST.tilt+=(tg-ST.tilt)*Math.min(1,dt*10);
 if(!ST.drag||ST.drag.t!=='tohum'){ST.bag.x+=(L.bagH.x-ST.bag.x)*Math.min(1,dt*9);ST.bag.y+=(L.bagH.y-ST.bag.y)*Math.min(1,dt*9);}
 if(!ST.drag||ST.drag.t!=='kova'){ST.can.x+=(L.canH.x-ST.can.x)*Math.min(1,dt*9);ST.can.y+=(L.canH.y-ST.can.y)*Math.min(1,dt*9);}
 /* ciz */
 var b=C.sprite('tavsan-bg',bg,L.W,L.H);c.drawImage(b,0,0,L.W,L.H);
 for(i=0;i<2;i++)if(ST.yavru&&ST.yv[i].p>0){p=yavruXY(i);bebek(c,p.x,p.y,22,ST.yv[i].hop>0&&!C.reduce?Math.abs(Math.sin(ST.yv[i].hop*6.283))*26:0);}
 var rs=L.rs,sp=C.sprite('tavsan-sp',function(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('tavsan',c2);},rs,rs);
 var hopY=ST.hop>0?Math.abs(Math.sin(ST.hop*6.283))*34:0,bob=C.reduce?0:Math.sin(t*2)*3,sy=1+ST.ears*0.14,sx=1-ST.ears*0.05;
 eli(c,L.rx,L.ry+rs*0.46,rs*0.4,rs*0.07,'rgba(0,0,0,.14)');
 c.save();c.translate(L.rx,L.ry+rs*0.5-hopY-bob);if(ST.rf>0&&!C.reduce)c.rotate(Math.sin(ST.rf*34)*0.14*ST.rf/0.6);c.scale(sx,sy);c.drawImage(sp,-rs/2,-rs,rs,rs);c.restore();
 for(i=0;i<3;i++){var s=ST.sp[i];p=spotXY(i);bitki(c,s,p.x,p.y,L.sr*0.95,t,i,ST.pull&&ST.pull.i===i?ST.pull:null);}
 for(i=0;i<ST.hav.length;i++)if(!(ST.drag&&ST.drag.t==='havuc'&&ST.drag.i===i)){var q=ST.hav[i],wg=(q.t>=1&&!C.reduce)?Math.sin(t*6)*0.12:0;c.save();c.translate(q.x,q.y);c.rotate(wg);yemC(c,q.o,0,0,34);c.restore();}
crate(c,L.crH.x,L.crH.y);bag(c,ST.bag.x,ST.bag.y);kova(c,ST.can.x,ST.can.y,ST.tilt);
 if(ST.drag&&ST.drag.t==='havuc'&&ST.hav[ST.drag.i]){var dq=ST.hav[ST.drag.i];yemC(c,dq.o,dq.x,dq.y-6,38);}
 for(i=0;i<ST.food.length;i++){var fo=ST.food[i],e2=fo.t*fo.t;yemC(c,fo.o,fo.x+(L.rx+L.rs*0.2-fo.x)*e2,fo.y+(L.ry-fo.y)*e2,34*(1-fo.t*0.6));}
 for(i=0;i<ST.drops.length;i++){var o=ST.drops[i];dai(c,o.x,o.y,o.col===K.mavi?3.5:3,o.col);}
 var tut=ST.drag&&ST.drag.t==='havuc'&&ST.hav[ST.drag.i]&&(ST.hav[ST.drag.i].o||ST.ot>0);
 if(tut||ST.want>0){var ay=L.ry-rs*0.95-Math.abs(Math.sin(t*5))*12;c.fillStyle='#fff';c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.arc(L.rx+rs*0.45,ay-26,32,0,6.283);c.fill();c.stroke();
  c.fillStyle=K.pembe;c.beginPath();c.moveTo(L.rx,ay+6);c.lineTo(L.rx-12,ay-8);c.lineTo(L.rx+12,ay-8);c.fill();
  if(tut)yemC(c,ST.hav[ST.drag.i].o,L.rx+rs*0.45,ay-26,30);else otC(c,L.rx+rs*0.45,ay-26,30);}
 if(Y)Y.ciz(c,dt,t,tavsanRect());
 ipucu();
}
function otC(c,x,y,s){var u=s*0.5;c.save();c.translate(x,y);c.strokeStyle=K.koyu;c.lineWidth=2.5;c.lineCap='round';var cs=['#E8C766','#D9B04A','#F2D77C','#CFA23E','#E8C766'];for(var i=0;i<9;i++){var a=-1.1+i*0.275;c.strokeStyle=K.koyu;c.lineWidth=5;c.beginPath();c.moveTo((i-4)*u*0.14,u*0.7);c.lineTo(Math.sin(a)*u*1.2,-u*(0.5+0.35*Math.cos(a*2)));c.stroke();c.strokeStyle=cs[i%5];c.lineWidth=3;c.stroke();}c.fillStyle='#C9524A';c.fillRect(-u*0.5,u*0.2,u,u*0.22);c.strokeStyle=K.koyu;c.lineWidth=2;c.strokeRect(-u*0.5,u*0.2,u,u*0.22);c.restore();}
function yemC(c,o,x,y,s){if(o)otC(c,x,y,s);else simge(c,'havuc',x,y,s);}
function crate(c,x,y){yuv(c,x-46,y-8,92,42,8,'#C98F55',K.koyu,3);otC(c,x,y-20,52);}
function R(x,y,w,h){return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};}
function dbg(){if(!ST)return {adim:'yok',nesneler:{}};var i,adim='tohum',hazir=false,sulu=false,buy=false,verme=false;
 for(i=0;i<ST.hav.length;i++)if(ST.hav[i].t>=1&&!ST.hav[i].k)verme=true;
 for(i=0;i<3;i++){var st=ST.sp[i].st;if(st===4)hazir=true;else if(st===1)sulu=true;else if(st>1)buy=true;}
 adim=verme?'ver':hazir?'cek':sulu?'sula':buy?'buyut':'tohum';
 var r=tavsanRect(),u=L.bu,nn={tavsan:R(r.x,r.y,r.w,r.h),yuva:R(u.x-u.r*1.45,u.y-u.r*0.6,u.r*2.9,u.r*1.6),parsel:R(L.P.x,L.P.y,L.P.w,L.P.h),
  tohumKesesi:R(ST.bag.x-58,ST.bag.y-54,116,108),kova:R(ST.can.x-58,ST.can.y-54,116,108),noktalar:[],havuclar:[],yavrular:[]};
 for(i=0;i<3;i++){var p=spotXY(i),q=R(p.x-L.sr,p.y-L.sr*1.4,L.sr*2,L.sr*2);q.st=ST.sp[i].st;q.su=ST.sp[i].su;nn.noktalar.push(q);}
 nn.sepet=R(L.crH.x-58,L.crH.y-54,116,108);nn.sunger=Y?R(Y.x-62,Y.y-52,124,104):null;ST.hav.forEach(function(h){if(h.t>=1&&!h.k)nn.havuclar.push(R(h.x-40,h.y-40,80,80));});
 for(i=0;i<2;i++)if(ST.yavru&&ST.yv[i].p>=1){var y=yavruXY(i);nn.yavrular.push(R(y.x-38,y.y-38,76,76));}
 nn.yedi=ST.eaten;nn.istek=ST.want;nn.otYigini=nn.sepet;nn.otYendi=ST.ot;return {adim:adim,nesneler:nn};}
C.sahne('tavsan',{kur:kur,ciz:ciz,bas:bas,surukle:surukle,birak:birak,cik:cik,dbg:dbg});
})();
