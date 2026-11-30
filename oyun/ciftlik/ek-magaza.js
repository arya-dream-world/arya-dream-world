/* Ciftlik ek: hediye kosesi + yildiz/sticker odul ekrani + bina seridi (tek panel, 3 sekme).
   Fiyat/para/kilit yok. CIFTLIK.ek + CIFTLIK.bgKanca ile baglanir. Canvas, dis varlik yok. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C||!C.ek)return;
var KIT=C.kit,K=KIT.K,elips=KIT.elips,daire=KIT.daire,yuvarlak=KIT.yuvarlak,yildizYol=KIT.yildizYol;
var KEY='adw.ciftlik.magaza',SKEY='adw.ciftlik.sus';
var GIFT=[{id:'cilek',e:2},{id:'misir',e:4},{id:'yonca',e:6},{id:'kabak',e:9},{id:'balik',e:12},{id:'mama',e:16},{id:'elma',e:20},{id:'tane',e:25}];
var BGE=[0,3,6,10],DEE=[3,5,8,12],NB=3,RC=['#E9695F','#F7D358','#6EC6FF','#B79CFF'],RC2=['#B04A44','#C9A22A','#3E8FBF','#7F63C9'];
var PN=['C4','D4','E4','G4','A4','C5','D5','E5','G5','A5'];
var M={acik:false,tab:0,ac:[],env:{},bg:0,sus:[],bina:0,renk:0,an:null,p:[],R:[],bt:null,top:0,ssay:0,T0:0};
function pn(i){try{C.ses(PN[((i%10)+10)%10]);}catch(e){}}
function ic(r,x,y){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}
function oku(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object'){if(Array.isArray(o.ac))M.ac=o.ac.filter(function(v){return typeof v==='string';});if(o.env&&typeof o.env==='object')for(var k in o.env)M.env[k]=Math.max(0,Math.min(99,o.env[k]|0));M.bg=Math.max(0,Math.min(3,o.bg|0));if(Array.isArray(o.sus))M.sus=o.sus.filter(function(v){return v>=0&&v<4;});M.bina=Math.max(0,Math.min(NB-1,o.bina|0));M.renk=Math.max(0,Math.min(3,o.renk|0));}}catch(e){}}
function yaz(){try{localStorage.setItem(KEY,JSON.stringify({ac:M.ac,env:M.env,bg:M.bg,sus:M.sus,bina:M.bina,renk:M.renk}));}catch(e){}}
oku();
(function(){var h=false,mv={kek:'tane',bal:'elma'};for(var a in mv){if(M.env[a]){M.env[mv[a]]=(M.env[mv[a]]|0)+M.env[a];h=true;}if(a in M.env){delete M.env[a];h=true;}var i=M.ac.indexOf(a);if(i>=0){if(M.ac.indexOf(mv[a])<0)M.ac.push(mv[a]);M.ac.splice(i,1);h=true;}}if(h)yaz();})();
function susOku(){try{var a=JSON.parse(localStorage.getItem(SKEY)||'[]');return Array.isArray(a)?a.filter(function(v){return typeof v==='number'&&v>=0&&v<24;}):[];}catch(e){return [];}}
var STK=susOku();
function yil(){try{return window.__dbg.durum.yildiz|0;}catch(e){return 0;}}
function toplam(){return yil()+STK.length;}
function miniAcik(){try{return !!window.__dbg.mini.acik;}catch(e){return false;}}
function albumAcik(){try{var s=window.__dbg.surpriz;return !!(s&&(s.albumAcik||s.yikama));}catch(e){return false;}}
/* ---------- cizimler (birim yaricap ~30) ---------- */
function ikon(c,id,x,y,s){c.save();c.translate(x,y);c.scale(s/30,s/30);c.lineCap='round';c.lineJoin='round';
 if(id==='cilek'){c.beginPath();c.moveTo(0,26);c.bezierCurveTo(-30,6,-24,-20,0,-14);c.bezierCurveTo(24,-20,30,6,0,26);c.fillStyle='#E94B5B';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();daire(c,-8,0,2.5,'#FFE7B0');daire(c,8,-2,2.5,'#FFE7B0');daire(c,0,12,2.5,'#FFE7B0');elips(c,0,-16,12,5,'#5FB874',K.koyu,2.5);}
 else if(id==='misir'){c.beginPath();c.ellipse(0,0,13,26,0,0,6.283);c.fillStyle='#FFD84E';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();c.fillStyle='#E8A92B';for(var i=0;i<3;i++)for(var j=0;j<2;j++)daire(c,-5+j*10,-12+i*10,2.6,'#E8A92B');c.beginPath();c.moveTo(0,26);c.quadraticCurveTo(-22,8,-14,-14);c.quadraticCurveTo(-4,4,0,26);c.fillStyle='#5FB874';c.fill();c.stroke();}
 else if(id==='yonca'){daire(c,-10,-6,11,'#5FB874',K.koyu,3);daire(c,10,-6,11,'#6BC46D',K.koyu,3);daire(c,0,-18,11,'#6BC46D',K.koyu,3);c.strokeStyle='#3F8F55';c.lineWidth=4;c.beginPath();c.moveTo(0,-6);c.lineTo(2,26);c.stroke();}
 else if(id==='kabak'){elips(c,-11,4,12,18,'#F29A3A',K.koyu,3);elips(c,11,4,12,18,'#F29A3A',K.koyu,3);elips(c,0,4,12,20,'#FFB04E',K.koyu,3);c.strokeStyle='#7A5A2E';c.lineWidth=5;c.beginPath();c.moveTo(0,-15);c.lineTo(3,-26);c.stroke();}
 else if(id==='balik'){c.beginPath();c.moveTo(14,0);c.lineTo(30,-14);c.lineTo(30,14);c.closePath();c.fillStyle='#4F9BE8';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();elips(c,-4,0,22,14,'#6EC6FF',K.koyu,3);daire(c,-14,-4,3.4,K.koyu);c.beginPath();c.arc(-8,4,5,0.3,2.2);c.stroke();}
 else if(id==='mama'){c.beginPath();c.moveTo(-26,-2);c.lineTo(26,-2);c.lineTo(20,26);c.lineTo(-20,26);c.closePath();c.fillStyle='#C9824A';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();c.beginPath();c.arc(0,-2,26,Math.PI,0);c.closePath();c.fillStyle='#E9A15C';c.fill();c.stroke();daire(c,-12,-12,4.5,'#8A5530');daire(c,0,-18,4.5,'#8A5530');daire(c,12,-12,4.5,'#8A5530');}
 else if(id==='elma'){daire(c,-8,2,16,'#E94B4B',K.koyu,3);daire(c,8,2,16,'#E94B4B',K.koyu,3);c.strokeStyle='#7A5A2E';c.lineWidth=4;c.beginPath();c.moveTo(0,-12);c.lineTo(2,-24);c.stroke();elips(c,10,-20,9,5,'#5FB874',K.koyu,2.5);}
 else{c.strokeStyle='#7A5A2E';c.lineWidth=4;c.beginPath();c.moveTo(0,26);c.lineTo(0,-8);c.stroke();for(var q=0;q<3;q++){elips(c,-9,14-q*12,9,5,'#F7D358',K.koyu,2.5);elips(c,9,14-q*12,9,5,'#F7D358',K.koyu,2.5);}elips(c,0,-16,6,11,'#F7D358',K.koyu,2.5);}
 c.restore();}
function kutu(c,x,y,s,ac,renk,t,soluk){/* hediye kutusu, merkez x,y, boy s */c.save();c.translate(x,y);if(soluk)c.globalAlpha=0.38;var u=s/2;
 yuvarlak(c,-u*0.8,-u*0.35,u*1.6,u*1.15,8,soluk?K.acikGri:renk,K.koyu,3);
 c.save();c.translate(0,ac?-u*0.55:0);if(ac)c.rotate(-0.35);yuvarlak(c,-u*0.9,-u*0.75,u*1.8,u*0.45,6,soluk?K.gri:renk,K.koyu,3);c.restore();
 c.fillStyle='#fff';c.fillRect(-u*0.12,-u*0.35,u*0.24,u*1.15);c.strokeStyle=K.koyu;c.lineWidth=2;c.strokeRect(-u*0.12,-u*0.35,u*0.24,u*1.15);
 if(!ac){c.fillRect(-u*0.12,-u*0.75,u*0.24,u*0.45);c.strokeRect(-u*0.12,-u*0.75,u*0.24,u*0.45);daire(c,-u*0.28,-u*0.88,u*0.2,'#fff',K.koyu,2);daire(c,u*0.28,-u*0.88,u*0.2,'#fff',K.koyu,2);}
 if(soluk){c.globalAlpha=0.7;c.fillStyle=K.koyu;c.font='bold '+Math.round(u*0.9)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',0,u*0.2);}
 c.restore();}
var SPAL=['#FFD166','#FF8FA3','#6EC6FF','#7BD389'];
function stk(c,id,x,y,r,soluk){if(soluk){c.globalAlpha=0.3;daire(c,x,y,r,'#fff',K.gri,3);c.globalAlpha=1;return;}
 daire(c,x,y,r,SPAL[id%4],'#fff',4);c.lineWidth=2;c.strokeStyle=K.koyu;c.beginPath();c.arc(x,y,r+2,0,6.283);c.stroke();var d=Math.floor(id/4)%6,u=r*0.55;
 if(d===0){yildizYol(c,x,y,u);c.fillStyle='#fff';c.fill();c.lineWidth=2.5;c.stroke();}
 else if(d===1){c.beginPath();c.moveTo(x,y+u);c.bezierCurveTo(x-u*1.8,y-u*0.2,x-u*0.6,y-u*1.4,x,y-u*0.4);c.bezierCurveTo(x+u*0.6,y-u*1.4,x+u*1.8,y-u*0.2,x,y+u);c.fillStyle='#fff';c.fill();c.lineWidth=2.5;c.stroke();}
 else if(d===2){for(var i=0;i<5;i++){var a=i*1.2566;daire(c,x+Math.cos(a)*u*0.7,y+Math.sin(a)*u*0.7,u*0.45,'#fff',K.koyu,2);}daire(c,x,y,u*0.4,K.sari,K.koyu,2);}
 else if(d===3){c.strokeStyle='#fff';c.lineWidth=3;for(var j=0;j<8;j++){var b=j*0.785;c.beginPath();c.moveTo(x+Math.cos(b)*u*0.8,y+Math.sin(b)*u*0.8);c.lineTo(x+Math.cos(b)*u*1.2,y+Math.sin(b)*u*1.2);c.stroke();}daire(c,x,y,u*0.6,'#fff',K.koyu,2.5);}
 else if(d===4){daire(c,x,y+u*0.1,u*0.8,'#fff',K.koyu,2.5);}
 else{c.lineWidth=4;var cs=['#fff',K.koyu,'#fff'];for(var k=0;k<3;k++){c.strokeStyle=cs[k];c.beginPath();c.arc(x,y+u*0.5,u*(1.2-k*0.35),3.14,6.283);c.stroke();}}}
function tik(c,x,y){daire(c,x,y,15,'#4CAF50','#fff',3);c.strokeStyle='#fff';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-7,y);c.lineTo(x-2,y+6);c.lineTo(x+8,y-6);c.stroke();}
function bina(c,tip,renk,bx,by,s){/* bx,by: ahir sol-ust (100x66 taban), s olcek (taban alt orta sabit) */var cx0=bx+50,cy0=by+66;c.save();c.translate(cx0,cy0);c.scale(s,s);c.translate(-50,-66);c.lineJoin='round';c.lineWidth=3;c.strokeStyle=K.koyu;var f=RC[renk],f2=RC2[renk];
 if(tip===0){yuvarlak(c,0,0,100,66,6,f,K.koyu,3);c.beginPath();c.moveTo(-8,4);c.lineTo(50,-34);c.lineTo(108,4);c.closePath();c.fillStyle=f2;c.fill();c.stroke();yuvarlak(c,34,26,32,40,4,K.krem,K.koyu,3);c.beginPath();c.moveTo(34,26);c.lineTo(66,66);c.moveTo(66,26);c.lineTo(34,66);c.stroke();}
 else if(tip===1){yuvarlak(c,16,20,68,46,6,f,K.koyu,3);c.beginPath();c.moveTo(8,24);c.lineTo(50,-14);c.lineTo(92,24);c.closePath();c.fillStyle=f2;c.fill();c.stroke();daire(c,50,38,11,K.koyu);yuvarlak(c,36,60,28,6,3,'#8A5E3A',K.koyu,2);c.strokeStyle='#8A5E3A';c.lineWidth=4;c.beginPath();c.moveTo(22,66);c.lineTo(22,74);c.moveTo(78,66);c.lineTo(78,74);c.stroke();}
 else{yuvarlak(c,6,16,88,50,4,'#FFF1D6',K.koyu,3);yuvarlak(c,68,-8,12,24,2,'#B9855A',K.koyu,3);c.beginPath();c.moveTo(-4,20);c.lineTo(50,-26);c.lineTo(104,20);c.closePath();c.fillStyle=f;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();yuvarlak(c,40,34,22,32,4,f2,K.koyu,3);yuvarlak(c,14,28,18,18,3,'#BFE6FF',K.koyu,2.5);yuvarlak(c,70,28,18,18,3,'#BFE6FF',K.koyu,2.5);}
 c.restore();}
function cicekCiz(c,x,y,r,f){c.strokeStyle='#3F8F55';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+r*2.2);c.stroke();for(var i=0;i<5;i++){var a=i*1.2566;daire(c,x+Math.cos(a)*r*0.8,y+Math.sin(a)*r*0.8,r*0.6,f,K.koyu,1.5);}daire(c,x,y,r*0.5,K.sari,K.koyu,1.5);}
/* ---------- arka plan kancasi (bgYap sonunda cagrilir) ---------- */
function bgK(c,W,H,D,SA){var T=toplam(),dk=H>=W,fy=D.alan.y-6,i,bx=D.kapi.x-50,by=D.kapi.y-66;
 if(M.bg===1){c.globalCompositeOperation='multiply';c.fillStyle='#FFCFA3';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';daire(c,W*0.82,SA.t+110,42,'#FF8A4C');daire(c,W*0.82,SA.t+110,30,'#FFB347');}
 else if(M.bg===2){c.globalCompositeOperation='multiply';c.fillStyle='#F3FFE8';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';for(i=0;i<18;i++){var px=(i*137.5)%W,py=SA.t+130+((i*71.3)%(H*0.22));daire(c,px,py,5,'#FFC2D4');daire(c,px+4,py+3,3.5,'#FFE3EC');}for(i=0;i<9;i++)cicekCiz(c,(i*93.7+30)%W,D.alan.y+24+((i*57)%(H-D.alan.y-D.alan.h*0.2)),7,i%2?K.pembe:K.mor);}
 else if(M.bg===3){c.globalCompositeOperation='multiply';c.fillStyle='#D9EAFF';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';c.fillStyle='rgba(255,255,255,.88)';for(i=0;i<9;i++){c.beginPath();c.ellipse((i*181.3+40)%W,D.alan.y+30+((i*83.7)%(H-D.alan.y-60)),46,12,0,0,6.283);c.fill();}for(i=0;i<26;i++){daire(c,(i*113.7)%W,SA.t+120+((i*47.9)%(H*0.28)),i%3?3:4.5,'#fff');}}
 bina(c,M.bina,M.renk,bx,by,1);
 if(M.sus.indexOf(0)>=0&&T>=DEE[0]){for(i=10;i<W;i+=46)yuvarlak(c,i,fy,10,50,4,'#FF8FA3','#C45B72',2);}
 if(M.sus.indexOf(1)>=0&&T>=DEE[1]){for(i=0;i<6;i++)cicekCiz(c,W*(0.1+0.16*i),fy+52,8,[K.pembe,K.sari,K.mor][i%3]);}
 if(M.sus.indexOf(2)>=0&&T>=DEE[2]){var fx=dk?W*0.37:W*0.3;c.strokeStyle='#7A5A2E';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(fx,fy+16);c.lineTo(fx,fy-52);c.stroke();c.beginPath();c.moveTo(fx,fy-52);c.lineTo(fx+36,fy-40);c.lineTo(fx,fy-28);c.closePath();c.fillStyle=K.pembe;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();daire(c,fx+10,fy-40,4,K.sari);}
 if(M.sus.indexOf(3)>=0&&T>=DEE[3]){var wx=dk?W*0.88:W*0.84,wy=fy-36;c.beginPath();c.moveTo(wx-18,fy+16);c.lineTo(wx-10,wy);c.lineTo(wx+10,wy);c.lineTo(wx+18,fy+16);c.closePath();c.fillStyle='#F2E4C9';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();c.strokeStyle=K.koyu;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(wx-26,wy-18);c.lineTo(wx+26,wy+18);c.moveTo(wx+26,wy-18);c.lineTo(wx-26,wy+18);c.stroke();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();daire(c,wx,wy,5,K.sari,K.koyu,2);}}
function bgYen(){try{C.bgYenile();}catch(e){}}
/* ---------- konum ---------- */
function btn(d){var D=d.D,m=D.ses.x+D.ses.w+12+80,mr1=!(m+68>D.kavanoz.x-8);
 if(mr1){var x=m+80;if(x+68<=D.kavanoz.x-8)return {x:x,y:D.ses.y,w:68,h:68};return {x:D.ses.x,y:D.ses.y+76,w:68,h:68};}
 return {x:D.ses.x+80,y:D.ses.y+76,w:68,h:68};}
function gizli(d){return !!d.popup||albumAcik()||miniAcik();}
function sayHazir(){var n=0,t=toplam();for(var i=0;i<GIFT.length;i++)if(t>=GIFT[i].e&&M.ac.indexOf(GIFT[i].id)<0)n++;return n;}
/* ---------- parcacik (<=60) ---------- */
function pat(x,y,n){for(var i=0;i<n&&M.p.length<60;i++){var a=Math.random()*6.283,v=80+Math.random()*180;M.p.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:0,k:i%3,r:5+Math.random()*5});}}
function pCiz(c,dt){for(var i=M.p.length-1;i>=0;i--){var q=M.p[i];q.t+=dt;q.vy+=360*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.t>1.4){M.p.splice(i,1);continue;}c.globalAlpha=1-q.t/1.4;if(q.k===0){yildizYol(c,q.x,q.y,q.r+3);c.fillStyle=K.sari;c.fill();}else{daire(c,q.x,q.y,q.r*0.7,q.k===1?K.pembe:K.mavi);}}c.globalAlpha=1;}
/* ---------- eylemler ---------- */
function ekle(r,f,tur,i){M.R.push({x:r.x,y:r.y,w:r.w,h:r.h,f:f,tur:tur,i:i});}
function ac(){M.acik=true;M.an=null;pn(5);}
function kapat(){M.acik=false;M.an=null;pn(2);}
function gifAc(g){var t=toplam();if(t<g.e||M.ac.indexOf(g.id)>=0)return;M.ac.push(g.id);M.env[g.id]=(M.env[g.id]|0)+3;yaz();M.an={id:g.id,t:0};var d=C.durum();pat(d.W/2,d.H/2,24);pn(5);pn(7);pn(9);}
function secBg(i){if(toplam()<BGE[i])return;M.bg=i;yaz();bgYen();pn(4+i);}
function secSus(i){if(toplam()<DEE[i])return;var k=M.sus.indexOf(i);if(k>=0)M.sus.splice(k,1);else M.sus.push(i);yaz();bgYen();pn(3+i);}
function secBina(i){M.bina=i;yaz();bgYen();pn(3+i);}
function secRenk(i){M.renk=i;yaz();bgYen();pn(5+i);}
/* ---------- cizim: panel ---------- */
function sec(c,r,on,rr){if(on){yuvarlak(c,r.x-4,r.y-4,r.w+8,r.h+8,rr+4,null,'#FF9F1C',6);}}
function sekme(c,r,i,on){yuvarlak(c,r.x,r.y,r.w,r.h,22,on?'#FFE08A':K.krem,K.koyu,4);sec(c,r,on,22);var x=r.x+r.w/2,y=r.y+r.h/2;
 if(i===0)kutu(c,x,y+4,44,false,K.pembe,0,false);else if(i===1){yildizYol(c,x,y,24);c.fillStyle=K.sari;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}else bina(c,0,0,x-50,y-40,0.55);}
function panel(c,d,T,dt){var W=d.W,H=d.H,SA=d.SA,y0=SA.t+92,xl=SA.l+12,xr=W-SA.r-12,cw=xr-xl,dik=d.dikey,tp=toplam(),i,j;
 var g=c.createLinearGradient(0,y0,0,H);g.addColorStop(0,'#FFF6D6');g.addColorStop(1,'#DDF3E4');c.fillStyle=g;c.fillRect(0,y0,W,H-y0);c.lineWidth=4;c.strokeStyle=K.koyu;c.beginPath();c.moveTo(0,y0);c.lineTo(W,y0);c.stroke();
 M.R=[];M.top=y0;var ts=72,tx0=xl+(cw-(3*ts+2*14))/2,ty=y0+10;
 for(i=0;i<3;i++)(function(k){var r={x:tx0+k*(ts+14),y:ty,w:ts,h:ts};sekme(c,r,k,M.tab===k);ekle(r,function(){M.tab=k;pn(k+2);},'sekme',k);M['t'+k]=r;})(i);
 var ct=ty+ts+18,cb=H-SA.b-10;
 if(M.tab===0){var bs=84,cols=Math.max(2,Math.min(8,Math.floor((cw+10)/(bs+10)))),gx=xl+(cw-(cols*bs+(cols-1)*10))/2;
  for(i=0;i<GIFT.length;i++){var G=GIFT[i],r2={x:gx+(i%cols)*(bs+10),y:ct+Math.floor(i/cols)*(bs+14),w:bs,h:bs},ac2=M.ac.indexOf(G.id)>=0,hz=!ac2&&tp>=G.e,cx0=r2.x+bs/2,cy0=r2.y+bs/2;
   yuvarlak(c,r2.x,r2.y,bs,bs,18,ac2?'#FFFFFF':hz?'#FFF1A8':'rgba(255,255,255,.5)',K.koyu,3);
   if(hz){var by2=C.reduce?0:Math.abs(Math.sin(T*3+i))*7;kutu(c,cx0,cy0+6-by2,bs*0.7,false,[K.pembe,K.mavi,K.mor,K.sari][i%4],0,false);yildizYol(c,r2.x+bs-12,r2.y+12,9);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();ekle(r2,(function(gg){return function(){gifAc(gg);};})(G),'hediye',i);}
   else if(ac2){ikon(c,G.id,cx0,cy0-6,bs*0.28);var n=M.env[G.id]|0;for(j=0;j<Math.min(n,6);j++)daire(c,cx0-(Math.min(n,6)-1)*5+j*10,r2.y+bs-10,3.6,K.sari,K.koyu,1.5);}
   else kutu(c,cx0,cy0+6,bs*0.7,false,K.gri,0,true);}
 }
 else if(M.tab===1){var land=!dik&&cw>=560,ss=land?40:54,lw=land?cw*0.5-8:cw,lx=xl,sy=ct;
  var ns=Math.min(tp,14),sw=Math.min(30,lw/15);for(i=0;i<ns;i++){yildizYol(c,lx+sw*0.5+i*sw,sy+13,12);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
  var scol=Math.max(4,Math.floor(lw/ss)),sg=lx+(lw-scol*ss)/2,s0=sy+34;
  for(i=0;i<24;i++)stk(c,i,sg+(i%scol)*ss+ss/2,s0+Math.floor(i/scol)*ss+ss/2,ss*0.4,STK.indexOf(i)<0);
  var rx=land?xl+cw*0.5+8:xl,rw=land?cw*0.5-8:cw,ry=land?ct:s0+Math.ceil(24/scol)*ss+14,cs=72,gp=Math.min(14,(rw-4*cs)/3);gp=Math.max(6,gp);var rx0=rx+(rw-(4*cs+3*gp))/2;
  for(i=0;i<4;i++){var rb={x:rx0+i*(cs+gp),y:ry,w:cs,h:cs},okb=tp>=BGE[i],on=M.bg===i;c.globalAlpha=okb?1:0.4;
   var cl=[['#A8E6FF','#8DD79A'],['#FFB27A','#C99A5B'],['#BFE6FF','#B7E58C'],['#DDEBFF','#FFFFFF']][i];yuvarlak(c,rb.x,rb.y,cs,cs,16,cl[0],K.koyu,3);c.fillStyle=cl[1];c.fillRect(rb.x+3,rb.y+cs*0.6,cs-6,cs*0.4-3);daire(c,rb.x+cs*0.7,rb.y+cs*0.3,9,i===1?'#FF8A4C':i===3?'#fff':K.sari);c.globalAlpha=1;
   if(okb){sec(c,rb,on,16);if(on)tik(c,rb.x+cs-6,rb.y+8);ekle(rb,(function(k){return function(){secBg(k);};})(i),'arkaplan',i);}else{c.globalAlpha=0.7;c.fillStyle=K.koyu;c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',rb.x+cs/2,rb.y+cs/2);c.globalAlpha=1;}M['b'+i]=rb;}
  var dy=ry+cs+14;
  for(i=0;i<4;i++){var rd={x:rx0+i*(cs+gp),y:dy,w:cs,h:cs},okd=tp>=DEE[i],ond=M.sus.indexOf(i)>=0;yuvarlak(c,rd.x,rd.y,cs,cs,16,okd?'#fff':'rgba(255,255,255,.5)',K.koyu,3);c.globalAlpha=okd?1:0.35;var mx=rd.x+cs/2,my=rd.y+cs/2;
   if(i===0){for(j=0;j<3;j++)yuvarlak(c,mx-24+j*17,my-18,10,36,3,'#FF8FA3','#C45B72',2);}else if(i===1){cicekCiz(c,mx-9,my-10,8,K.pembe);cicekCiz(c,mx+10,my-4,7,K.sari);}else if(i===2){c.strokeStyle='#7A5A2E';c.lineWidth=4;c.beginPath();c.moveTo(mx-10,my+24);c.lineTo(mx-10,my-24);c.stroke();c.beginPath();c.moveTo(mx-10,my-24);c.lineTo(mx+20,my-14);c.lineTo(mx-10,my-4);c.closePath();c.fillStyle=K.pembe;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
   else{c.beginPath();c.moveTo(mx-12,my+24);c.lineTo(mx-7,my-4);c.lineTo(mx+7,my-4);c.lineTo(mx+12,my+24);c.closePath();c.fillStyle='#F2E4C9';c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(mx-20,my-16);c.lineTo(mx+20,my+8);c.moveTo(mx+20,my-16);c.lineTo(mx-20,my+8);c.stroke();}c.globalAlpha=1;
   if(okd){sec(c,rd,ond,16);if(ond)tik(c,rd.x+cs-6,rd.y+8);ekle(rd,(function(k){return function(){secSus(k);};})(i),'sus',i);}else{c.globalAlpha=0.7;c.fillStyle=K.koyu;c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',mx,my);c.globalAlpha=1;}M['d'+i]=rd;}
 }
 else{var cs2=Math.min(112,(cw-24)/3),cg=12,cx1=xl+(cw-(3*cs2+2*cg))/2;
  for(i=0;i<NB;i++){var rc={x:cx1+i*(cs2+cg),y:ct,w:cs2,h:cs2},onb=M.bina===i;yuvarlak(c,rc.x,rc.y,cs2,cs2,18,'#E7F3FF',K.koyu,3);sec(c,rc,onb,18);bina(c,i,M.renk,rc.x+cs2/2-50,rc.y+cs2*0.82-66,cs2/130);if(onb)tik(c,rc.x+cs2-8,rc.y+10);ekle(rc,(function(k){return function(){secBina(k);};})(i),'bina',i);M['k'+i]=rc;}
  var ry2=ct+cs2+18,rs=68,rg=14,rx1=xl+(cw-(4*rs+3*rg))/2;
  for(i=0;i<4;i++){var rr={x:rx1+i*(rs+rg),y:ry2,w:rs,h:rs},onr=M.renk===i;daire(c,rr.x+rs/2,rr.y+rs/2,rs/2-2,RC[i],K.koyu,4);if(onr){yuvarlak(c,rr.x-4,rr.y-4,rs+8,rs+8,rs/2+4,null,'#FF9F1C',6);tik(c,rr.x+rs-8,rr.y+8);}ekle(rr,(function(k){return function(){secRenk(k);};})(i),'renk',i);M['r'+i]=rr;}
 }
 pCiz(c,dt);
 if(M.an){var a=M.an;a.t+=dt;var sc=Math.min(1,a.t*3);c.fillStyle='rgba(255,255,255,'+Math.min(0.85,a.t*3).toFixed(2)+')';c.fillRect(0,y0,W,H-y0);var s=Math.min(W,H)*0.3*(sc<1?sc*1.1:1+Math.sin(T*4)*0.04),mx2=W/2,my2=y0+(H-y0)*0.45;
  if(a.t<0.6){kutu(c,mx2+(C.reduce?0:Math.sin(a.t*50)*5),my2,s,false,K.pembe,0,false);}else{kutu(c,mx2,my2+s*0.55,s,true,K.pembe,0,false);ikon(c,a.id,mx2,my2-Math.min(1,(a.t-0.6)*2)*s*0.15,s*0.45*Math.min(1,(a.t-0.6)*3));}
  if(a.t>0.6)for(j=0;j<3;j++){yildizYol(c,mx2+(j-1)*s*0.8,my2-s*0.75+Math.abs(j-1)*14,16);c.fillStyle=K.sari;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}
  pCiz(c,0);if(a.t>3)M.an=null;}}
function ciz(c,T){var d=C.durum();if(d.mod!=='hub'){M.acik=false;return;}var dt=Math.min(0.05,Math.max(0,T-M.T0));M.T0=T;STK=susOku();
 M.bt=btn(d);
 if(!M.acik){if(gizli(d)){M.R=[];return;}var b=M.bt,x=b.x+34,y=b.y+34,hz=sayHazir();daire(c,x,y,34,K.krem,K.koyu,4);kutu(c,x,y+4+(hz&&!C.reduce?-Math.abs(Math.sin(T*4))*5:0),38,false,hz?K.pembe:K.mavi,0,false);if(hz){yildizYol(c,x+22,y-22,10);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}M.R=[];return;}
 panel(c,d,T,dt);}
function bas(x,y){var d=C.durum();if(!M.acik){if(gizli(d))return false;if(M.bt&&ic(M.bt,x,y)){ac();return true;}return false;}
 if(ic(d.D.ses,x,y))return false;
 if(M.an){if(M.an.t>0.9)M.an=null;return true;}
 for(var i=0;i<M.R.length;i++){var r=M.R[i];if(ic(r,x,y)){r.f();return true;}}
 if(y<M.top)kapat();return true;}
function geri(){if(!M.acik)return false;if(M.an){M.an=null;return true;}M.acik=false;return true;}
function rc(r){return r?{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h)}:null;}
function dbgOku(){var d=C.durum(),tp=toplam(),o={acik:M.acik,sekme:M.tab,toplam:tp,yildiz:yil(),sus:STK.length,arkaPlan:M.bg,susler:M.sus.slice(),bina:{tip:M.bina,renk:M.renk},env:JSON.parse(JSON.stringify(M.env)),parcacik:M.p.length,anim:!!M.an,dugme:rc(btn(d)),
  hediyeler:GIFT.map(function(g){return {id:g.id,esik:g.e,durum:M.ac.indexOf(g.id)>=0?'acildi':tp>=g.e?'hazir':'bekliyor'};}),sekmeler:[rc(M.t0),rc(M.t1),rc(M.t2)],kutular:M.R.filter(function(r){return r.tur!=='sekme';}).map(function(r){return {tur:r.tur,i:r.i,x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h)};})};return o;}
window.__ciftlikHediyeSay=function(id){return M.env[id]|0;};window.__ciftlikHediyeAl=function(id){if((M.env[id]|0)<=0)return false;M.env[id]--;yaz();return true;};
window.__ciftlikHediye=function(){var g=GIFT[Math.floor(Math.random()*GIFT.length)];M.env[g.id]=(M.env[g.id]|0)+1;yaz();return g.id;};
C.ekRect&&C.ekRect('magaza',btn);C.ek({bas:bas,mov:function(){},bit:function(){},ciz:ciz,geri:geri});C.ekDbg('magaza',dbgOku);if(C.bgKanca)C.bgKanca(bgK);
})();
