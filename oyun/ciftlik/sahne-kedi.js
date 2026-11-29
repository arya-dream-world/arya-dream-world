/* Kedi verandasi (v2 sahne). Zincir: kedi mamasi dok, kedi yer (yaninda su kasesi) -> yumakla oynat -> okSa (murla) -> tara -> kedi minderde kivrilip uyur. Sut her an verilebilir. Surpriz: sepetten yavru kediler cikar. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C)return;
var Kt=C.kit,K=Kt.K,yuv=Kt.yuvarlak,eli=Kt.elips,dai=Kt.daire,yildiz=Kt.yildizYol;
var L={W:0,H:0},ST=null,lastT=0,Y=null;
function hy(a,b){return Math.sqrt(a*a+b*b);}
function cl(v,a,b){return Math.max(a,Math.min(b,v));}
function reset(keep){var o=keep?ST:null;
 ST={ph:0,pt:0,px:o?o.px:0,py:o?o.py:0,yon:o?o.yon:1,drag:null,milk:0,lk:0,pour:0,jg:{x:0,y:0,r:0},ya:{x:L.ya0?L.ya0.x:0,y:L.ya0?L.ya0.y:0},cm:{x:L.cm0?L.cm0.x:0,y:L.cm0?L.cm0.y:0},
  yacc:0,racc:0,cacc:0,paw:0,hop:0,shake:0,shine:0,pur:0,pn:0,n:1,fl:0,sleep:0,kit:[],dr:[],rub:false,cdrag:false,yd:o?o.yd:0,ku:0};}
function lay(b){var W=b.W,H=b.H,d=b.dikey;L.W=W;L.H=H;L.d=d;L.T=b.SA.t;L.B=b.SA.b;
 L.yH=H*0.42;L.s=Math.min(210,W*0.42,H*0.28);var by=Math.min(H-L.B-62,d?H*0.9:H*0.86);L.by=by;
 L.home={x:W*0.5,y:H*0.64};L.bowl={x:W*0.28,y:H*0.7};L.cush={x:W*(d?0.76:0.8),y:H*0.62};L.bsk={x:W*(d?0.16:0.1),y:H*0.58};
 L.hw=d?42:58;L.jg0={x:W*(d?0.15:0.08),y:by};L.cm0={x:W*(d?0.46:0.37),y:by};L.ya0={x:W*(d?0.64:0.5),y:by};L.sp={x:d?W*0.84:W*0.92,y:by};
 if(!ST.px){ST.px=L.home.x;ST.py=L.home.y;}
 if(!ST.drag||ST.drag.t!=='jug'){if(ST.pour===0){ST.jg.x=L.jg0.x;ST.jg.y=L.jg0.y;}}
 if(!ST.drag||ST.drag.t!=='cm'){ST.cm.x=L.cm0.x;ST.cm.y=L.cm0.y;}
 if(ST.ya.x===0){ST.ya.x=L.ya0.x;ST.ya.y=L.ya0.y;}}
function bg(c,w,h){var yH=L.yH,i;c.fillStyle=K.krem;c.fillRect(0,0,w,yH);dai(c,w*0.5,L.T+90,46,K.mavi,K.koyu,4);c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.moveTo(w*0.5-46,L.T+90);c.lineTo(w*0.5+46,L.T+90);c.moveTo(w*0.5,L.T+44);c.lineTo(w*0.5,L.T+136);c.stroke();
 c.fillStyle=K.gri;c.fillRect(0,yH,w,h-yH);c.strokeStyle='#B8A593';c.lineWidth=3;for(i=0;i<9;i++){var y=yH+(h-yH)*i/9;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
 c.fillStyle='#8A6A4A';c.fillRect(0,yH-8,w,10);
 var px=w*0.88,py=yH-6;c.beginPath();c.moveTo(px-26,py-40);c.lineTo(px+26,py-40);c.lineTo(px+18,py);c.lineTo(px-18,py);c.closePath();c.fillStyle='#D9A066';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 c.strokeStyle=K.yesil;c.lineWidth=5;c.beginPath();c.moveTo(px,py-40);c.lineTo(px,py-78);c.stroke();dai(c,px,py-84,16,K.sari,K.koyu,3);dai(c,px-16,py-60,10,K.yesil);dai(c,px+16,py-64,10,K.yesil);}
function sprC(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('kedi',c2);}
function catR(){var s=L.s;return {x:ST.px-s*0.5,y:ST.py-s*0.88,w:s,h:s*0.88};}
function ici(r,x,y,m){return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
function bowlC(c){var x=L.bowl.x,y=L.bowl.y;eli(c,x,y+10,44,12,K.mavi,K.koyu,3);yuv(c,x-40,y-6,80,18,8,K.mavi,K.koyu,3);eli(c,x,y-4,38,10,K.acikGri,K.koyu,2);if(ST.milk>0){var n=Math.ceil(9*ST.milk);c.fillStyle='#9A6232';for(var k=0;k<n;k++){var kx=x+((k*37)%11-5)*5.2,ky=y-7+((k*53)%5-2)*1.6+(k%3)*2;c.beginPath();c.arc(kx,ky,4.6,0,6.2832);c.fill();}}
 var wx=Math.min(L.W-52,x+96);eli(c,wx,y+10,38,11,K.mavi,K.koyu,3);yuv(c,wx-34,y-4,68,16,7,K.mavi,K.koyu,3);eli(c,wx,y-3,32,9,'#8FD3FF',K.koyu,2);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(wx-8,y-4,6,3.3,4.6);c.stroke();}
function jugC(c,x,y,r){c.save();c.translate(x,y);c.rotate(r);yuv(c,-26,-26,52,52,10,'#D9A066',K.koyu,3);yuv(c,-30,-34,60,14,6,'#C9824A',K.koyu,3);c.fillStyle='#9A6232';for(var k=0;k<7;k++){c.beginPath();c.arc(-16+(k%4)*11,-8+Math.floor(k/4)*14,4.6,0,6.2832);c.fill();}c.beginPath();c.arc(0,-34,5,3.14,0);c.fill();c.restore();}
function combC(c,x,y){yuv(c,-30+x,y-12,60,22,6,K.kovaMavi,K.koyu,3);c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();for(var i=0;i<6;i++){c.moveTo(x-24+i*10,y+10);c.lineTo(x-24+i*10,y+26);}c.stroke();}
function yarnC(c,x,y){c.strokeStyle=K.pembe;c.lineWidth=3;c.beginPath();c.moveTo(x,y+18);c.quadraticCurveTo(x-30,y+40,x-60,y+30);c.stroke();dai(c,x,y,22,K.pembe,K.koyu,3);c.strokeStyle=K.koyu;c.lineWidth=2;c.beginPath();c.arc(x,y,13,0.5,4);c.moveTo(x-14,y-2);c.lineTo(x+12,y+8);c.stroke();}
function cushC(c){var x=L.cush.x,y=L.cush.y;eli(c,x,y+4,L.s*0.62,L.s*0.2,K.mor,K.koyu,4);eli(c,x,y,L.s*0.42,L.s*0.12,'#CDB8FF');}
function basket(c,t){var x=L.bsk.x,y=L.bsk.y;eli(c,x,y+6,50,14,'#D9A066',K.koyu,3);
 for(var i=0;i<ST.kit.length;i++){var k=ST.kit[i],j=Math.abs(Math.sin(Math.min(1,k.t)*3.14*(1+k.h)))*(k.h>0?30:20)*(k.t<1?1:0.2),kx=x+(i-1)*28,ky=y-14-Math.min(k.t,1)*22-j;
  dai(c,kx,ky,20,[K.sari,K.pembe,K.acikGri][i],K.koyu,3);c.beginPath();c.moveTo(kx-16,ky-12);c.lineTo(kx-12,ky-28);c.lineTo(kx-4,ky-16);c.closePath();c.moveTo(kx+4,ky-16);c.lineTo(kx+12,ky-28);c.lineTo(kx+16,ky-12);c.closePath();c.fillStyle=[K.sari,K.pembe,K.acikGri][i];c.fill();c.strokeStyle=K.koyu;c.lineWidth=2;c.stroke();dai(c,kx-7,ky-2,2.5,K.koyu);dai(c,kx+7,ky-2,2.5,K.koyu);}
 yuv(c,x-50,y-8,100,24,8,'#E3B07A',K.koyu,3);}
function kur(ctx,b){if(!ST)reset();if(!Y)Y=C.yikama('kedi');lay(b);Y.ev(L.sp.x,L.d?L.sp.y-90:L.sp.y);}
function cik(){if(ST){ST.drag=null;ST.rub=false;ST.pour=0;}}
function ph(p){ST.ph=p;ST.pt=0;}
function bas(x,y){if(!ST||ST.drag||ST.rub||(Y&&Y.aktif()))return;
 if(ST.pour===0&&Math.abs(x-ST.jg.x)<=L.hw&&Math.abs(y-ST.jg.y)<=56){ST.drag={t:'jug',ox:x-ST.jg.x,oy:y-ST.jg.y};return;}
 if(Math.abs(x-ST.cm.x)<=L.hw&&Math.abs(y-ST.cm.y)<=50){ST.drag={t:'cm',ox:x-ST.cm.x,oy:y-ST.cm.y};return;}
 if(hy(x-ST.ya.x,y-ST.ya.y)<=L.hw){ST.drag={t:'ya',ox:x-ST.ya.x,oy:y-ST.ya.y};return;}
 for(var i=0;i<ST.kit.length;i++){var kx=L.bsk.x+(i-1)*28;if(hy(x-kx,y-L.bsk.y+30)<=48){ST.kit[i].t=0.01;ST.kit[i].h=1;C.ses(['E4','G4','C5'][i]);C.patla(kx,L.bsk.y-40,'kalp',1);return;}}
 if(Y&&Y.bas(x,y))return;
 if(ici(catR(),x,y,10)){ST.rub=true;ST.hop=0.01;C.ses('C4');}}
function pur(){ST.pn=(ST.pn+1)%4;C.ses(['C4','E4','G4','E4'][ST.pn]);}
function surukle(x,y,dx,dy){if(!ST)return;if(Y&&Y.aktif()){Y.surukle(x,y,dx,dy,catR());return;}
 var st=hy(dx,dy);
 if(ST.rub){if(!ici(catR(),x,y,20))return;ST.racc+=st;ST.pur=1;ST.pacc=(ST.pacc||0)+st;if(ST.pacc>60){ST.pacc=0;pur();if(Math.random()<0.4)C.patla(x,y-20,'kalp',1);}
  if(ST.ph===2&&ST.racc>=260){ph(3);C.ses('G5');C.patla(ST.px,ST.py-L.s*0.7,'kalp',3);}return;}
 var d=ST.drag;if(!d)return;d.m=(d.m||0)+st;var nx=x-d.ox,ny=y-d.oy;
 if(d.t==='jug'){ST.jg.x=nx;ST.jg.y=ny;ST.jg.r=hy(nx-L.bowl.x,ny-L.bowl.y+70)<170?-0.7:0;}
 else if(d.t==='cm'){ST.cm.x=nx;ST.cm.y=ny;if(ST.ph===3&&ici(catR(),x,y,10)){ST.cacc+=st;ST.shine=0.8;if(ST.dr.length<28&&st>2)ST.dr.push({x:x,y:y,vx:(Math.random()-0.5)*160,vy:-60,t:0,c:K.acikGri});
   if(ST.cacc>=240){ST.fl=1;ST.n=1;ST.drag=null;ph(4);ST.shine=1.5;C.ses('C5');C.patla(ST.px,ST.py-L.s*0.5,'yildiz',4);}}}
 else{ST.ya.x=cl(nx,30,L.W-30);ST.ya.y=cl(ny,L.yH+30,L.by);if(ST.ph===1){ST.yacc+=st;if(ST.yacc>=320){ph(2);C.ses('G5');C.patla(ST.ya.x,ST.ya.y,'yildiz',3);}}}}
function birak(x,y){if(!ST)return;if(Y&&Y.aktif()){Y.birak();return;}ST.rub=false;var d=ST.drag;if(!d)return;ST.drag=null;
 if(d.t==='jug'){ST.pour=1;C.ses('E4');}
 else if(d.t==='ya'&&(d.m||0)<14&&ST.ph===1){ph(2);C.ses('G5');C.patla(ST.ya.x,ST.ya.y,'yildiz',3);}}
function git(tx,ty,dt,sp){var dx=tx-ST.px,dy=ty-ST.py,d=hy(dx,dy),m=(sp||230)*dt;if(d<=m){ST.px=tx;ST.py=ty;return true;}ST.px+=dx/d*m;ST.py+=dy/d*m;if(Math.abs(dx)>4)ST.yon=dx>0?1:-1;return false;}
function guncelle(dt){var i,s=L.s;
 if(ST.hop>0){ST.hop+=dt/0.6;if(ST.hop>=1)ST.hop=0;}if(ST.paw>0)ST.paw=Math.max(0,ST.paw-dt*2);if(ST.shake>0)ST.shake=Math.max(0,ST.shake-dt/1.2);if(ST.shine>0)ST.shine=Math.max(0,ST.shine-dt/1.6);
 if(ST.pur>0)ST.pur=Math.max(0,ST.pur-dt*2);
 for(i=ST.dr.length-1;i>=0;i--){var o=ST.dr[i];o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=600*dt;if(o.t>0.7)ST.dr.splice(i,1);}
 for(i=0;i<ST.kit.length;i++){var k=ST.kit[i];if(k.t<1)k.t=Math.min(1,k.t+dt/0.7);}
 if(!ST.drag&&ST.pour===0){var tj=L.jg0;ST.jg.x+=(tj.x-ST.jg.x)*Math.min(1,dt*8);ST.jg.y+=(tj.y-ST.jg.y)*Math.min(1,dt*8);ST.jg.r+=(0-ST.jg.r)*Math.min(1,dt*8);}
 if(!ST.drag||ST.drag.t!=='cm'){ST.cm.x+=(L.cm0.x-ST.cm.x)*Math.min(1,dt*8);ST.cm.y+=(L.cm0.y-ST.cm.y)*Math.min(1,dt*8);}
 if(Y.done>ST.yd){ST.yd=Y.done;ST.shake=1;for(i=0;i<8;i++)if(ST.dr.length<28)ST.dr.push({x:ST.px,y:ST.py-s*0.5,vx:(Math.random()-0.5)*360,vy:-150,t:0,c:K.mavi});}
 /* dokme */
 if(ST.pour>0){ST.pour+=dt;var tx=L.bowl.x+34,ty=L.bowl.y-82;ST.jg.x+=(tx-ST.jg.x)*Math.min(1,dt*9);ST.jg.y+=(ty-ST.jg.y)*Math.min(1,dt*9);ST.jg.r+=(-0.9-ST.jg.r)*Math.min(1,dt*9);
  if(ST.pour>0.4&&ST.pour<1.4){ST.milk=Math.min(1,(ST.pour-0.4));if(ST.dr.length<28)ST.dr.push({x:L.bowl.x+8,y:L.bowl.y-60,vx:0,vy:30,t:0.5,c:'#9A6232'});}
  if(ST.pour>=1.5){ST.pour=0;ST.milk=1;ST.lk=0.001;}}
 /* kedi */
 var tgt=null;
 if(ST.ph===4){if(git(L.cush.x,L.cush.y,dt,250)){if(!ST.sleep){ST.sleep=1;C.urunVer('kedi',ST.n);C.kalpEkle('kedi',1);C.ses('G5');C.patla(ST.px,ST.py-s*0.6,'kalp',3);ST.kit=[{t:0.01,h:0},{t:-0.3,h:0},{t:-0.6,h:0}];C.ses('C5');}ST.pt+=dt;if(ST.pt>7){var kt=0;reset(true);ST.ph=0;}}}
 else if(ST.lk>0||ST.milk>0&&ST.pour===0&&ST.lk>0){var bx=L.bowl.x-s*0.42,by=L.bowl.y+14;if(ST.lk<0.01){if(git(bx,by,dt,300))ST.lk=0.01;}
  else if(ST.lk>=0.01){ST.yon=1;ST.lk+=dt;ST.milk=Math.max(0,1-(ST.lk-0.01)/1.8);if(Math.floor(ST.lk*4)!==Math.floor((ST.lk-dt)*4))C.ses('C4');if(ST.lk>1.8){ST.lk=0;ST.milk=0;C.kalpEkle('kedi',1);C.ses('E4');C.patla(ST.px+s*0.3,ST.py-s*0.5,'kalp',3);if(ST.ph===0)ph(1);}}}
 else if(ST.ph===1){var ya=ST.ya,dx=ya.x-ST.px,sg=dx>0?-1:1,gx=ya.x+sg*s*0.55,gy=cl(ya.y+8,L.yH+s*0.9,L.by+12);
  if(git(gx,gy,dt,270)){ST.yon=dx>0?1:-1;if(ST.paw===0&&ST.drag&&ST.drag.t==='ya'){ST.paw=1;C.ses('D4');}}}
 else if(ST.ph===2||ST.ph===3||ST.ph===0){if(!ST.rub)git(L.home.x,L.home.y,dt,200);}}
function ipucu(){if(ST.drag||ST.rub||(Y&&Y.aktif()))return;
 if(ST.ph===0&&ST.pour===0&&ST.milk===0)C.elIpucu(ST.jg.x,ST.jg.y,56);else if(ST.ph===1)C.elIpucu(ST.ya.x,ST.ya.y,50);else if(ST.ph===2)C.elIpucu(ST.px,ST.py-L.s*0.4,56);else if(ST.ph===3)C.elIpucu(ST.cm.x,ST.cm.y,50);}
function ciz(c,t){if(!ST||!(L.W>0))return;var dt=lastT?Math.min(0.05,Math.max(0,t-lastT)):0.016;lastT=t;var i,s=L.s;
 guncelle(dt);c.drawImage(C.sprite('kedi-bg',bg,L.W,L.H),0,0,L.W,L.H);
 basket(c,t);cushC(c);bowlC(c);yarnC(c,ST.ya.x,ST.ya.y);
 var hop=ST.hop>0?Math.abs(Math.sin(ST.hop*3.14))*18:0,sh=ST.shake>0?Math.sin(t*38)*0.1*ST.shake:0,lick=ST.lk>0.01?Math.abs(Math.sin(t*9))*0.16:0,sl=ST.sleep?0.72:1,pz=ST.pur>0&&!C.reduce?Math.sin(t*30)*0.012:0;
 eli(c,ST.px,ST.py+2,s*0.42,s*0.06,'rgba(0,0,0,.14)');
 c.save();c.translate(ST.px,ST.py-hop);c.rotate(sh+lick*ST.yon+(ST.paw>0?-0.08*ST.yon:0));c.scale(ST.yon,sl+pz);c.drawImage(C.sprite('kedi-sp',sprC,s,s),-s/2,-s*0.88,s,s);c.restore();
 if(ST.shine>0){c.globalAlpha=Math.min(1,ST.shine);for(i=0;i<5;i++){yildiz(c,ST.px-s*0.35+i*s*0.17,ST.py-s*(0.25+(i%2)*0.35),7+(i%2)*3);c.fillStyle='#fff';c.fill();c.lineWidth=2;c.strokeStyle=K.sari;c.stroke();}c.globalAlpha=1;}
 if(ST.ph===4)for(i=0;i<ST.fl;i++){var fx=ST.px+s*0.6+i*26-(ST.sleep?0:0);for(var q=0;q<5;q++)dai(c,fx+Math.cos(q*1.26)*6,ST.py-8+Math.sin(q*1.26)*5,7,K.acikGri,K.koyu,1.5);}
 if(ST.sleep){for(i=0;i<2;i++){c.fillStyle=K.mor;c.font='bold '+(20+i*8)+'px sans-serif';c.fillText('z',ST.px+s*0.3+i*18,ST.py-s*0.75-i*20-(C.reduce?0:Math.sin(t*2+i)*4));}}
 if(ST.pur>0&&ST.ph!==4){c.globalAlpha=ST.pur;c.strokeStyle=K.koyu;c.lineWidth=3;for(i=0;i<2;i++){c.beginPath();c.arc(ST.px,ST.py-s*0.5,s*0.5+i*10,-0.4,0.4);c.stroke();}c.globalAlpha=1;}
 combC(c,ST.cm.x,ST.cm.y);jugC(c,ST.jg.x,ST.jg.y,ST.jg.r);
 Y.ciz(c,dt,t,catR());
 for(i=0;i<ST.dr.length;i++){var o=ST.dr[i];dai(c,o.x,o.y,4,o.c);}
 ipucu();}
function R(x,y,w,h){return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};}
function dbg(){if(!ST)return {adim:'yok',nesneler:{}};var r=catR(),n={kedi:R(r.x,r.y,r.w,r.h),sut:R(ST.jg.x-L.hw,ST.jg.y-56,2*L.hw,112),kase:R(L.bowl.x-44,L.bowl.y-20,88,40),yumak:R(ST.ya.x-Math.min(56,L.hw),ST.ya.y-56,2*Math.min(56,L.hw),112),tarak:R(ST.cm.x-L.hw,ST.cm.y-50,2*L.hw,100),minder:R(L.cush.x-60,L.cush.y-30,120,60),sepet:R(L.bsk.x-50,L.bsk.y-30,100,50),sunger:R(Y.x-62,Y.y-52,124,104),yavru:ST.kit.length,sut_seviye:+ST.milk.toFixed(2),temizlik:Y.done};
 return {adim:['sut','yumak','oksa','tara','uyku'][ST.ph],nesneler:n};}
C.sahne('kedi',{kur:kur,ciz:ciz,bas:bas,surukle:surukle,birak:birak,cik:cik,dbg:dbg});
})();
