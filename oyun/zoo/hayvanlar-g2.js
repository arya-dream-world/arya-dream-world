/* zoo: hayvanlar-g2 - G1 tarzi (yan profil, gradyan hacim, yumusak golge, ince kenar isigi). Gerek: grafik-kit.js (window.GK), hayvanlar-1/2'den SONRA yuklenir.
   Ids: aslan fil cano maymun penguen zurafa panda. Modlar: normal, mutlu, agiz, yuru. Kutu: 100 birim, merkez (x,y), boyut s. Bilinmeyen id -> onceki. */
(function(){
'use strict';
var C=window.C,G=window.GK;if(!C||!G)return;
var onceki=C.hayvanCiz,onb={},PAD=1.2,KO='#3A2F3F';
function el(c,x,y,rx,ry,r,rot,k){G.elips(c,x,y,rx,ry,r,rot);if(k!==0)G.kenar(c,x,y,rx,ry,'rgba(255,246,222,0.45)',rot);}
function bacak(c,x,y,w,h,r,sal,on){c.save();c.translate(x,y);c.rotate(sal*0.03);
 c.beginPath();c.moveTo(-w/2,0);c.lineTo(-w/2+1,h-3);c.quadraticCurveTo(0,h+3,w/2-1,h-3);c.lineTo(w/2,0);c.closePath();
 var g=c.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,G.acik(r,0.3));g.addColorStop(0.55,r);g.addColorStop(1,G.koyu(r,on?0.35:0.5));c.fillStyle=g;c.fill();c.restore();}
function goz(c,x,y,r,mod){
 if(mod==='mutlu'){c.beginPath();c.arc(x,y+r*0.4,r*0.95,3.4,6.02);c.lineWidth=2.4;c.lineCap='round';c.strokeStyle=KO;c.stroke();return;}
 if(mod==='agiz')r*=1.2;
 c.beginPath();c.ellipse(x,y,r,r*1.12,0,0,6.2832);c.fillStyle='#fff';c.fill();
 c.beginPath();c.ellipse(x-r*0.1,y+r*0.08,r*0.66,r*0.76,0,0,6.2832);c.fillStyle=KO;c.fill();
 c.beginPath();c.arc(x+r*0.12,y-r*0.28,r*0.26,0,6.2832);c.fillStyle='#fff';c.fill();}
function agiz(c,x,y,w,mod){c.lineCap='round';
 if(mod==='agiz'){c.beginPath();c.moveTo(x,y-1);c.quadraticCurveTo(x-w*0.4,y+w*1.5,x-w,y+w*0.3);c.quadraticCurveTo(x-w*0.4,y,x,y-1);c.fillStyle='#A8303D';c.fill();
  c.beginPath();c.ellipse(x-w*0.5,y+w*0.65,w*0.3,w*0.2,0,0,6.2832);c.fillStyle='#F58CA0';c.fill();return;}
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-w*0.5,y+(mod==='mutlu'?w*0.95:w*0.3),x-w,y-(mod==='mutlu'?w*0.1:0));c.lineWidth=2;c.strokeStyle=KO;c.stroke();}
function yanak(c,x,y){c.globalAlpha=0.5;G.elips(c,x,y,4,2.8,'#FF8FA3');c.globalAlpha=1;}
function govde(c,x,y,rx,ry,r){el(c,x,y,rx,ry,r);}
function kuyruk(c,x,y,x2,y2,w,r){c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2,y2+8,x2,y2);c.lineWidth=w;c.strokeStyle=r;c.stroke();}
function yuru(mod){return mod==='yuru'?1:0;}
function aslan(c,m){var s=yuru(m)*5,B='#E8973A',M='#B8641F';
 G.temas(c,2,43,40,6,0.4);
 bacak(c,-6,20,10,22,G.koyu(B,0.2),s,0);bacak(c,24,20,10,22,G.koyu(B,0.2),-s,0);
 kuyruk(c,32,10,44,-4+s,3.4,M);G.elips(c,44,-5+s,5,6,M);
 govde(c,8,10,28,17,B);bacak(c,-10,22,11,22,B,-s,1);bacak(c,20,22,11,22,B,s,1);
 for(var i=0;i<9;i++){var a=i*0.7;el(c,-22+Math.cos(a)*14,-6+Math.sin(a)*14,9,9,M,0,0);}
 el(c,-22,-6,17,17,'#C97A2C');
 el(c,-26,-10,15,14,'#F2AE55');el(c,-18,-24,5,5,'#F2AE55');
 el(c,-37,0,8,6.5,'#FFE0A8');G.elips(c,-43,-2,2.5,2,'#7A4A2E');
 goz(c,-27,-12,3.4,m);agiz(c,-38,5,6,m);yanak(c,-24,-1);}
function fil(c,m){var B='#9AAFC3',K='#7F95AB',s=yuru(m)*5;
 G.temas(c,0,44,42,6,0.42);
 bacak(c,-16,18,13,26,K,s,0);bacak(c,22,18,13,26,K,-s,0);
 kuyruk(c,34,0,42,16,2.6,K);
 govde(c,6,6,32,23,B);bacak(c,-22,22,14,24,B,-s,1);bacak(c,16,22,14,24,B,s,1);
 el(c,-26,-8,17,17,B);
 el(c,-14,-8,12,18,K,0.15);el(c,-14,-6,7,12,'#E9A5B5',0.15,0);
 c.lineCap='round';var up=m==='agiz'||m==='mutlu';c.beginPath();c.moveTo(-38,-6);
 if(up)c.quadraticCurveTo(-52,-14,-47,-32);else c.quadraticCurveTo(-48,10,-42,32);
 c.lineWidth=11;c.strokeStyle=K;c.stroke();c.lineWidth=7.5;c.strokeStyle=B;c.stroke();
 c.beginPath();c.moveTo(-37,2);c.quadraticCurveTo(-47,6,-45,12);c.lineWidth=3;c.strokeStyle='#F4EBDD';c.stroke();
 goz(c,-30,-13,3.4,m);yanak(c,-24,-3);}
function cano(c,m){var B='#5DBB63',K='#3F9A4D',s=yuru(m)*5;
 G.temas(c,2,40,44,5,0.4);
 bacak(c,-18,20,9,16,K,s,0);bacak(c,26,20,9,16,K,-s,0);
 c.lineCap='round';c.beginPath();c.moveTo(36,10);c.quadraticCurveTo(52,16,48,2);c.lineWidth=11;c.strokeStyle=K;c.stroke();c.lineWidth=6;c.strokeStyle=B;c.stroke();
 govde(c,8,12,34,13,B);bacak(c,-10,22,10,16,B,-s,1);bacak(c,18,22,10,16,B,s,1);
 c.fillStyle='#8FD694';[-14,-2,10,22,32].forEach(function(x){c.beginPath();c.moveTo(x-4,1);c.lineTo(x,-5);c.lineTo(x+4,1);c.closePath();c.fill();});
 el(c,-26,4,10,24,B,1.4);el(c,-14,2,15,11,B);el(c,-14,19,24,5,'#E7F3B0',0,0);
 if(m==='agiz'){c.beginPath();c.moveTo(-50,4);c.lineTo(-24,6);c.lineTo(-30,22);c.lineTo(-50,12);c.closePath();c.fillStyle='#A8303D';c.fill();
  c.fillStyle='#fff';[-46,-40,-34].forEach(function(x){c.beginPath();c.moveTo(x-2,4);c.lineTo(x+2,5);c.lineTo(x,9);c.closePath();c.fill();});}
 goz(c,-18,-7,3.4,m);G.elips(c,-45,2,1.4,1.4,KO);if(m!=='agiz')agiz(c,-24,12,7,m);}
function maymun(c,m){var B='#B98B5E',A='#E8C79A',s=yuru(m)*5;
 G.temas(c,2,43,34,5,0.4);
 c.lineCap='round';c.beginPath();c.moveTo(24,22);c.bezierCurveTo(52,26,52,-6,38,-4);c.lineWidth=7;c.strokeStyle=G.koyu(B,0.2);c.stroke();c.lineWidth=5;c.strokeStyle=B;c.stroke();
 bacak(c,-6,24,9,18,G.koyu(B,0.2),s,0);govde(c,6,14,22,22,B);el(c,-2,18,11,15,A,0,0);
 bacak(c,10,30,10,14,B,-s,1);el(c,0,43,9,4,B);el(c,20,43,9,4,B);
 bacak(c,-14,6,8,24,B,s,1);
 el(c,-12,-18,18,17,B);el(c,2,-22,6,6,B);el(c,2,-22,3.4,3.4,A,0,0);
 el(c,-22,-16,12,11,A);el(c,-30,-12,6,4.4,A);
 goz(c,-23,-22,3,m);G.elips(c,-33,-14,1,1,KO);agiz(c,-29,-8,5,m);yanak(c,-17,-10);}
function penguen(c,m){var B='#2F4A6B',s=yuru(m)*4;
 G.temas(c,0,46,26,5,0.4);
 el(c,-6+s*0.4,44,9,4.4,'#FFA94D');el(c,10-s*0.4,44,9,4.4,'#FFA94D');
 el(c,6,8,22,38,B);el(c,-2,12,15,31,'#fff',0,0);
 c.save();c.translate(18,6);c.rotate(0.3+(m==='mutlu'?-0.6:0));el(c,0,8,6,17,'#243B57');c.restore();
 el(c,-4,-28,15,15,B);el(c,-9,-26,9,10,'#fff',0,0);
 c.beginPath();c.moveTo(-17,-24);c.quadraticCurveTo(-32,-22+(m==='agiz'?-3:0),-30,-19);c.quadraticCurveTo(-24,-14,-17,-20);c.closePath();
 c.fillStyle='#FFA94D';c.fill();
 if(m==='agiz'){c.beginPath();c.moveTo(-17,-20);c.quadraticCurveTo(-27,-13,-29,-17);c.lineTo(-24,-12);c.closePath();c.fillStyle='#E88A2E';c.fill();}
 goz(c,-10,-29,3,m);yanak(c,-8,-20);}
function zurafa(c,m){var B='#F5C04A',K='#C98A2B',s=yuru(m)*5;
 G.temas(c,0,44,34,5,0.4);
 bacak(c,-12,18,7,26,G.koyu(B,0.2),s,0);bacak(c,22,18,7,26,G.koyu(B,0.2),-s,0);
 kuyruk(c,28,4,36,20,2,K);
 govde(c,6,8,26,17,B);bacak(c,-16,20,8,26,B,-s,1);bacak(c,16,20,8,26,B,s,1);
 c.beginPath();c.moveTo(-24,6);c.lineTo(-28,-30);c.lineTo(-14,-30);c.lineTo(-8,6);c.closePath();
 var g=c.createLinearGradient(-28,0,-8,0);g.addColorStop(0,G.acik(B,0.3));g.addColorStop(0.6,B);g.addColorStop(1,G.koyu(B,0.4));c.fillStyle=g;c.fill();
 c.fillStyle='#B8741F';[[8,2,4],[-2,6,3.4],[16,14,3.4],[-8,22,4],[26,10,3.4],[-22,-8,3.2],[-17,-18,3]].forEach(function(p){c.beginPath();c.ellipse(p[0],p[1]+4,p[2],p[2]*0.8,0,0,6.2832);c.fill();});
 el(c,-26,-36,11,9,B);el(c,-36,-33,8,6.4,'#F7D68A');
 c.lineCap='round';c.strokeStyle=K;c.lineWidth=2;[-30,-23].forEach(function(x){c.beginPath();c.moveTo(x,-43);c.lineTo(x-1,-50);c.stroke();G.elips(c,x-1,-50,2.4,2.4,'#7A4A2E');});
 el(c,-17,-38,4,6,K,0.5,0);
 goz(c,-27,-39,2.8,m);G.elips(c,-41,-34,1,1,KO);agiz(c,-37,-30,4,m);yanak(c,-26,-31);}
function panda(c,m){var W='#F7F4EE',K='#3A3440',s=yuru(m)*5;
 G.temas(c,2,44,36,5,0.4);
 bacak(c,-8,18,11,26,K,s,0);bacak(c,22,18,11,26,K,-s,0);
 govde(c,6,8,28,20,W);el(c,-8,8,13,20,K,0,0);
 bacak(c,-14,20,12,25,K,-s,1);bacak(c,16,20,12,25,K,s,1);
 G.elips(c,34,6,6,6,W);
 el(c,-26,-10,19,17,W);el(c,-16,-26,6.4,6.4,K,0,0);el(c,-36,-24,6.4,6.4,K,0,0);
 el(c,-27,-12,5.4,6.4,K,-0.4,0);
 el(c,-40,-5,6.5,5,'#EDE4D4');G.elips(c,-45,-6,2.2,1.8,K);
 goz(c,-27,-12,2.8,m);if(m!=='mutlu'){c.beginPath();c.arc(-26.4,-12.4,1,0,6.3);c.fillStyle='#fff';c.fill();}
 agiz(c,-40,0,5,m);yanak(c,-30,-2);}
var CIZ={aslan:aslan,fil:fil,cano:cano,maymun:maymun,penguen:penguen,zurafa:zurafa,panda:panda};
C.hayvanlarG2=Object.keys(CIZ);C.hayvanCizEski=onceki;
C.hayvanCiz=function(c,id,x,y,s,mod){
 if(!CIZ[id]){onceki(c,id,x,y,s,mod);return;}
 mod=(mod==='mutlu'||mod==='agiz'||mod==='yuru')?mod:'normal';
 var o=C.ortam&&C.ortam(),dpr=(o&&o.DPR)||1,sz=Math.max(8,Math.round(s)),d=sz*PAD;
 var cv=G.sprite('g2|'+id+'|'+mod,d,d,dpr,function(q,w,h){q.translate(w/2,h/2);q.scale(w/(100*PAD),h/(100*PAD));q.lineJoin='round';q.lineCap='round';CIZ[id](q,mod);});
 c.drawImage(cv,x-d/2,y-d/2,d,d);};
})();
