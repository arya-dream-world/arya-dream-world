/* Inek ahiri (v2 sahne). Zincir: ot ver -> fircala -> kovayi koy ve sag -> sut. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C)return;
var Kt=C.kit,K=Kt.K,yuv=Kt.yuvarlak,eli=Kt.elips,dai=Kt.daire,goz=Kt.goz;
var L={W:0,H:0},ST=null,lastT=0,Y=null;
var LK=[[0.34,0.48],[0.5,0.42],[0.45,0.6]];
function hy(a,b){return Math.sqrt(a*a+b*b);}
function reset(){ST={fed:false,lekeler:[{a:0,t:1},{a:0,t:1},{a:0,t:1}],sut:0,placed:false,drag:null,pull:null,saman:{x:0,y:0},firca:{x:0,y:0},kova:{x:0,y:0},
 chew:0,hop:0,turn:0,leaf:null,drops:[],full:0,sur:false,rub:0};}
function lay(b){var W=b.W,H=b.H,d=b.dikey;L.W=W;L.H=H;L.d=d;L.T=b.SA.t;L.B=b.SA.b;
 L.yH=H*0.62;
 L.rs=d?Math.min(330,W*0.9):Math.min(360,H*0.55);
 L.cx=d?W*0.5:W*0.46;L.cy=d?H*0.4:H*0.45;
 L.ud={x:L.cx-L.rs*0.04,y:L.cy+L.rs*0.17};
 L.mouth={x:L.cx+L.rs*0.25,y:L.cy-L.rs*0.02};
 var by=Math.min(H-L.B-62,d?H*0.88:H*0.84);
 L.sH={x:d?W*0.2:W*0.12,y:by};L.fH={x:d?W*0.5:W*0.22,y:by};L.kH={x:d?W*0.8:W*0.88,y:by};
 if(!ST.drag||ST.drag.t!=='saman'){ST.saman.x=L.sH.x;ST.saman.y=L.sH.y;}
 if(!ST.drag||ST.drag.t!=='firca'){ST.firca.x=L.fH.x;ST.firca.y=L.fH.y;}
 if(!ST.drag||ST.drag.t!=='kova'){var p=ST.placed?kovaYer():L.kH;ST.kova.x=p.x;ST.kova.y=p.y;}
}
function kovaYer(){return {x:L.ud.x,y:L.ud.y+L.rs*0.24};}
function bg(c,w,h){var yH=L.yH,i;
 c.fillStyle='#E8F4F8';c.fillRect(0,0,w,h);
 c.fillStyle='#C8B6A6';c.fillRect(0,L.T+70,w,yH-L.T-70);
 c.strokeStyle='#B09A86';c.lineWidth=3;for(i=0;i*56<w;i++){c.beginPath();c.moveTo(i*56,L.T+70);c.lineTo(i*56,yH);c.stroke();}
 c.beginPath();c.moveTo(0,L.T+72);c.lineTo(w*0.5,L.T+4);c.lineTo(w,L.T+72);c.closePath();c.fillStyle='#8FA3B8';c.fill();c.lineWidth=4;c.strokeStyle=K.koyu;c.stroke();
 c.fillStyle=K.sari;c.fillRect(0,yH,w,h-yH);
 c.strokeStyle='#F2BF4A';c.lineWidth=3;for(i=0;i<40;i++){var x=(i*97.3)%w,y=yH+((i*53.7)%(h-yH));c.beginPath();c.moveTo(x,y);c.lineTo(x+16,y-4);c.stroke();}
 /* pencere + tabure */
 yuv(c,w*0.04,L.T+110,86,70,8,'#A8E6FF',K.koyu,4);c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.moveTo(w*0.04+43,L.T+110);c.lineTo(w*0.04+43,L.T+180);c.stroke();
}
function sprInek(c2,w,h){c2.scale(w/300,h/300);Kt.hayvanCiz('inek',c2);}
function drawStain(c,x,y,r,a){c.globalAlpha=a;dai(c,x,y,r,'#6B5A4C');dai(c,x+r*0.7,y+r*0.3,r*0.5,'#6B5A4C');c.globalAlpha=1;}
function bale(c,x,y){var r=44;yuv(c,x-r,y-r*0.7,r*2,r*1.4,10,'#E8C547',K.koyu,3);c.strokeStyle=K.koyu;c.lineWidth=2;c.beginPath();c.moveTo(x-r*0.3,y-r*0.7);c.lineTo(x-r*0.3,y+r*0.7);c.moveTo(x+r*0.3,y-r*0.7);c.lineTo(x+r*0.3,y+r*0.7);c.stroke();
 c.strokeStyle='#B38F1F';c.lineWidth=2;for(var i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*14,y-12);c.lineTo(x+i*14+8,y+10);c.stroke();}}
function brush(c,x,y){yuv(c,x-44,y-18,88,36,10,'#B9855A',K.koyu,3);c.strokeStyle=K.koyu;c.lineWidth=3;for(var i=-3;i<=3;i++){c.beginPath();c.moveTo(x+i*11,y+16);c.lineTo(x+i*11,y+28);c.stroke();}}
function pail(c,x,y,dolu){var r=46;c.beginPath();c.moveTo(x-r*0.8,y-r*0.7);c.lineTo(x+r*0.8,y-r*0.7);c.lineTo(x+r*0.62,y+r*0.7);c.lineTo(x-r*0.62,y+r*0.7);c.closePath();c.fillStyle='#8FA3B8';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 if(dolu>0){var hh=r*1.4*dolu*0.8;c.fillStyle='#FFF8EC';c.fillRect(x-r*0.6,y+r*0.6-hh,r*1.2,hh);}
 c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.moveTo(x-r*0.8,y-r*0.7);c.lineTo(x+r*0.8,y-r*0.7);c.stroke();}
function cowRect(){var s=L.rs;return {x:L.cx-s*0.5,y:L.cy-s*0.5,w:s,h:s};}
function ici(r,x,y,m){m=m||0;return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
function lkXY(i){var s=L.rs;return {x:L.cx-s*0.5+s*LK[i][0],y:L.cy-s*0.5+s*LK[i][1]};}
function kur(ctx,b){if(!ST)reset();if(!Y)Y=C.yikama('inek');lay(b);Y.ev(L.W*(L.d?0.35:0.62),L.d?L.kH.y-95:L.kH.y);}
function cik(){if(ST){ST.drag=null;ST.pull=null;}}
function bas(x,y){if(!ST||ST.drag||ST.pull||(Y&&Y.aktif()))return;if(Y&&Y.bas(x,y))return;
 if(ST.placed&&(hy(x-ST.kova.x,y-ST.kova.y)<=95||hy(x-L.ud.x,y-L.ud.y)<=L.rs*0.3)){ST.pull={sx:x,sy:y,k:1};return;}
 if(!ST.placed&&Math.abs(x-ST.kova.x)<=60&&Math.abs(y-ST.kova.y)<=56){ST.drag={t:'kova',ox:x-ST.kova.x,oy:y-ST.kova.y};return;}
 if(Math.abs(x-ST.firca.x)<=58&&Math.abs(y-ST.firca.y)<=50){ST.drag={t:'firca',ox:x-ST.firca.x,oy:y-ST.firca.y};return;}
 if(!ST.glide&&Math.abs(x-ST.saman.x)<=58&&Math.abs(y-ST.saman.y)<=54){ST.drag={t:'saman',ox:x-ST.saman.x,oy:y-ST.saman.y};return;}
 if(ici(cowRect(),x,y)){ST.hop=0.01;C.ses('E4');}
}
function surukle(x,y,dx,dy){if(!ST)return;var i;if(Y&&Y.aktif()){Y.surukle(x,y,dx,dy,cowRect());return;}
 if(ST.pull){var p=ST.pull,mx=x-p.sx,my=y-p.sy;if(hy(mx,my)>=40){p.sx=x;p.sy=y;if(ST.full===0)sagim();}return;}
 var d=ST.drag;if(!d)return;var o=ST[d.t];o.x=x-d.ox;o.y=y-d.oy;
 if(d.t==='firca'){var s=hy(dx,dy);for(i=0;i<3;i++){var l=ST.lekeler[i];if(l.t>0){var q=lkXY(i);if(hy(o.x-q.x,o.y-q.y)<L.rs*0.2){l.a+=s;if(l.a>=130){l.t=0;C.ses('A4');C.patla(q.x,q.y,'yildiz',3);lekeBitti();}else l.t=1-l.a/160;}}}}
}
function lekeBitti(){for(var i=0;i<3;i++)if(ST.lekeler[i].t>0)return;
 C.kalpEkle('inek',1);ST.turn=0.01;C.ses('D4');
 if(!ST.sur){ST.sur=true;ST.leaf={x:L.cx,y:L.T+90,t:0};}}
function sagim(){ST.sut=Math.min(1,ST.sut+0.34);C.ses('E4');
 for(var k=0;k<3&&ST.drops.length<20;k++)ST.drops.push({x:L.ud.x+(k-1)*8,y:L.ud.y+L.rs*0.2,vx:(k-1)*10,vy:40,t:0});
 if(ST.sut>=0.99){ST.sut=1;ST.full=1;C.ses('G4');var k2=C.kalp('inek');C.urunVer('inek',Math.max(1,k2));C.patla(ST.kova.x,ST.kova.y,'kalp',3);}}
function birak(x,y){if(!ST)return;if(Y&&Y.aktif()){Y.birak();return;}if(ST.pull){ST.pull=null;return;}var d=ST.drag;if(!d)return;ST.drag=null;
 if(d.t==='saman'){ST.glide=true;}
 else if(d.t==='kova'){var kp=kovaYer();if(hy(x-kp.x,y-kp.y)<L.rs*0.35){ST.placed=true;ST.kova.x=kp.x;ST.kova.y=kp.y;C.ses('C4');}}
}
function ipucu(){if(ST.drag||ST.pull||(Y&&Y.aktif()))return;var i;
 if(ST.placed){C.elIpucu(L.ud.x,L.ud.y,54);return;}
 if(!ST.fed){C.elIpucu(ST.saman.x,ST.saman.y,54);return;}
 for(i=0;i<3;i++)if(ST.lekeler[i].t>0){C.elIpucu(ST.firca.x,ST.firca.y,54);return;}
 C.elIpucu(ST.kova.x,ST.kova.y,54);}
function ciz(c,t){if(!ST||!(L.W>0))return;var dt=lastT?Math.min(0.05,Math.max(0,t-lastT)):0.016;lastT=t;var i;
 if(ST.chew>0){ST.chew+=dt/0.9;if(ST.chew>=1)ST.chew=0;}
 if(ST.hop>0){ST.hop+=dt/0.8;if(ST.hop>=1)ST.hop=0;}
 if(ST.turn>0){ST.turn+=dt/1.2;if(ST.turn>=1)ST.turn=0;}
 if(ST.leaf){ST.leaf.t+=dt/2.2;if(ST.leaf.t>=1)ST.leaf=null;}
 for(i=ST.drops.length-1;i>=0;i--){var o=ST.drops[i];o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=500*dt;if(o.t>0.6)ST.drops.splice(i,1);}
 if(ST.full>0){ST.full+=dt/1.6;if(ST.full>=2.2){ST.full=0;ST.sut=0;ST.placed=false;ST.fed=false;ST.glide=false;for(i=0;i<3;i++){ST.lekeler[i].a=0;ST.lekeler[i].t=1;}ST.kova.x=L.kH.x;ST.kova.y=L.kH.y;}}
 var e=Math.min(1,dt*9);
 if(ST.glide&&!ST.drag){var gx=L.mouth.x-ST.saman.x,gy=L.mouth.y-ST.saman.y,gd=hy(gx,gy),gs=Math.max(260*dt,gd*Math.min(1,dt*5));if(gd<=14){ST.glide=false;ST.chew=0.01;C.ses('G4');ST.fed=true;C.kalpEkle('inek',1);C.patla(L.mouth.x,L.mouth.y,'kalp',3);ST.saman.x=L.sH.x;ST.saman.y=L.sH.y;}else{ST.saman.x+=gx/gd*Math.min(gs,gd);ST.saman.y+=gy/gd*Math.min(gs,gd);}}
 else if(!ST.drag||ST.drag.t!=='saman'){ST.saman.x+=(L.sH.x-ST.saman.x)*e;ST.saman.y+=(L.sH.y-ST.saman.y)*e;}
 if(!ST.drag||ST.drag.t!=='firca'){ST.firca.x+=(L.fH.x-ST.firca.x)*e;ST.firca.y+=(L.fH.y-ST.firca.y)*e;}
 if(!ST.drag||ST.drag.t!=='kova'){var kt=ST.placed?kovaYer():L.kH;ST.kova.x+=(kt.x-ST.kova.x)*e;ST.kova.y+=(kt.y-ST.kova.y)*e;}
 c.drawImage(C.sprite('inek-bg',bg,L.W,L.H),0,0,L.W,L.H);
 var rs=L.rs,sp=C.sprite('inek-sp',sprInek,rs,rs);
 var hopY=ST.hop>0?Math.abs(Math.sin(ST.hop*6.283))*26:0;
 var bob=C.reduce?0:Math.sin(t*1.6)*2;
 var sx=ST.turn>0?Math.cos(ST.turn*6.283):1;if(Math.abs(sx)<0.15)sx=0.15;
 var chew=ST.chew>0?Math.abs(Math.sin(ST.chew*18))*0.03:0;
 eli(c,L.cx,L.cy+rs*0.46,rs*0.42,rs*0.07,'rgba(0,0,0,.14)');
 /* tabure */
 yuv(c,L.ud.x-34,L.ud.y+rs*0.4,68,18,6,'#B9855A',K.koyu,3);
 c.save();c.translate(L.cx,L.cy+rs*0.5-hopY-bob);c.scale(sx,1+chew);c.drawImage(sp,-rs/2,-rs,rs,rs);c.restore();
 var ux=L.ud.x,uy=L.ud.y-hopY;eli(c,ux,uy,rs*0.1,rs*0.06,'#F7A8B8',K.koyu,2);for(i=-1;i<=1;i+=2)yuv(c,ux+i*rs*0.05-4,uy+rs*0.03,8,rs*0.05,4,'#F7A8B8',K.koyu,2);
 for(i=0;i<3;i++){var l=ST.lekeler[i];if(l.t>0){var q=lkXY(i);drawStain(c,q.x,q.y-hopY,rs*0.07,Math.min(1,l.t));}}
 if(ST.chew>0){var ch=L.mouth;dai(c,ch.x-8+Math.sin(ST.chew*20)*4,ch.y+12,4,'#E8C547');}
 bale(c,ST.saman.x,ST.saman.y);
 brush(c,ST.firca.x,ST.firca.y);
 pail(c,ST.kova.x,ST.kova.y,ST.sut);
 for(i=0;i<ST.drops.length;i++){var dr=ST.drops[i];dai(c,dr.x,dr.y,3.5,'#FFF8EC');}
 if(Y)Y.ciz(c,dt,t,cowRect());
 if(ST.leaf){var lf=ST.leaf,ly=lf.y+(L.yH-lf.y)*lf.t,lx=lf.x+Math.sin(lf.t*9)*30;c.save();c.translate(lx,ly);c.rotate(lf.t*6);eli(c,0,0,12,5,K.yesil,K.koyu,2);c.restore();}
 ipucu();
}
function R(x,y,w,h){return {x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};}
function dbg(){if(!ST)return {adim:'yok',nesneler:{}};var i,leke=false;for(i=0;i<3;i++)if(ST.lekeler[i].t>0)leke=true;
 var adim=ST.placed?'sag':!ST.fed?'ot':leke?'firca':'kova';var r=cowRect();
 var n={inek:R(r.x,r.y,r.w,r.h),sunger:Y?R(Y.x-62,Y.y-52,124,104):null,saman:R(ST.saman.x-58,ST.saman.y-54,116,108),firca:R(ST.firca.x-58,ST.firca.y-50,116,100),kova:R(ST.kova.x-58,ST.kova.y-54,116,108),meme:R(L.ud.x-40,L.ud.y-40,80,80),tabure:R(L.ud.x-34,L.ud.y+L.rs*0.4,68,18),lekeler:[],sut:ST.sut,yerlesti:ST.placed};
 for(i=0;i<3;i++){var q=lkXY(i),s=L.rs*0.2;var o=R(q.x-s,q.y-s,2*s,2*s);o.t=ST.lekeler[i].t;n.lekeler.push(o);}
 return {adim:adim,nesneler:n};}
C.sahne('inek',{kur:kur,ciz:ciz,bas:bas,surukle:surukle,birak:birak,cik:cik,dbg:dbg});
})();
