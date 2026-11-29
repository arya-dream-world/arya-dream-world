/* zoo: hayvanlar-2 — maymun, penguen, zurafa, panda (normal/mutlu/agiz). 100x100 birim kutuda cizilir, offscreen onbellek. */
(function(){
'use strict';
var C=window.C;if(!C)return;
var D='#3D3D3D',LW=3.5,ONB={};
function el(c,x,y,rx,ry,f,s,lw){c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);if(f){c.fillStyle=f;c.fill();}if(s){c.lineWidth=lw||LW;c.strokeStyle=s;c.stroke();}}
function yay(c,x,y,r,a0,a1,lw,col){c.beginPath();c.arc(x,y,r,a0,a1);c.lineWidth=lw||LW;c.strokeStyle=col||D;c.lineCap='round';c.stroke();}
/* buyuk goz: mutlu'da kapali ^ yay */
function goz(c,x,y,r,mod){
 if(mod==='mutlu'){yay(c,x,y+r*0.5,r*0.8,3.4,6.02,LW+0.5);return;}
 el(c,x,y,r,r*1.1,'#fff',D,3);el(c,x+r*0.1,y+r*0.15,r*0.58,r*0.66,D);el(c,x+r*0.3,y-r*0.15,r*0.2,r*0.2,'#fff');}
function agiz(c,x,y,w,mod){
 if(mod==='agiz'){c.beginPath();c.moveTo(x-w,y-w*0.3);c.quadraticCurveTo(x,y-w*0.1,x+w,y-w*0.3);c.quadraticCurveTo(x+w*0.9,y+w*1.5,x,y+w*1.5);c.quadraticCurveTo(x-w*0.9,y+w*1.5,x-w,y-w*0.3);c.closePath();c.fillStyle='#B23A48';c.fill();c.lineWidth=LW;c.strokeStyle=D;c.stroke();el(c,x,y+w*1.05,w*0.5,w*0.35,'#FF8FA3');}
 else if(mod==='mutlu'){c.beginPath();c.moveTo(x-w,y-w*0.2);c.quadraticCurveTo(x,y+w*1.4,x+w,y-w*0.2);c.closePath();c.fillStyle='#B23A48';c.fill();c.lineWidth=LW;c.strokeStyle=D;c.lineJoin='round';c.stroke();}
 else yay(c,x,y-w*0.3,w,0.4,2.74,LW);}
function yanak(c,x,y,r,mod){if(mod==='mutlu')el(c,x,y,r,r*0.7,'rgba(255,110,130,0.55)');}
function maymun(c,m){
 var K='#B98B5E',A='#E8C79A';
 el(c,50,92,26,8,'rgba(0,0,0,0.08)');
 c.lineWidth=7;c.lineCap='round';c.strokeStyle=D;c.beginPath();c.moveTo(78,78);c.bezierCurveTo(98,76,98,50,86,48);c.stroke();
 c.lineWidth=3;c.strokeStyle=K;c.beginPath();c.moveTo(78,78);c.bezierCurveTo(98,76,98,50,86,48);c.stroke();
 el(c,50,76,23,19,K,D);el(c,50,80,14,12,A);
 el(c,29,86,9,6,K,D);el(c,71,86,9,6,K,D);
 el(c,14,46,12,12,K,D);el(c,14,46,7,7,A);el(c,86,46,12,12,K,D);el(c,86,46,7,7,A);
 el(c,50,44,32,30,K,D);
 c.beginPath();c.moveTo(50,28);c.bezierCurveTo(32,26,26,44,34,52);c.bezierCurveTo(40,60,46,52,50,56);c.bezierCurveTo(54,52,60,60,66,52);c.bezierCurveTo(74,44,68,26,50,28);c.closePath();c.fillStyle=A;c.fill();c.lineWidth=3;c.strokeStyle=D;c.stroke();
 goz(c,40,44,6.5,m);goz(c,60,44,6.5,m);
 el(c,50,58,15,11,A,D,3);el(c,45,54,1.8,1.8,D);el(c,55,54,1.8,1.8,D);
 agiz(c,50,61,6.5,m);yanak(c,29,56,6,m);yanak(c,71,56,6,m);}
function penguen(c,m){
 el(c,50,93,27,6,'rgba(0,0,0,0.08)');
 el(c,38,90,10,5,'#FFA94D',D,3);el(c,62,90,10,5,'#FFA94D',D,3);
 el(c,17,62,8,18,'#2F4A6B',D);el(c,83,62,8,18,'#2F4A6B',D);
 el(c,50,60,30,32,'#2F4A6B',D);el(c,50,66,21,24,'#fff',D,3);
 el(c,50,34,28,26,'#2F4A6B',D);
 c.beginPath();c.moveTo(50,24);c.bezierCurveTo(36,22,28,34,38,42);c.bezierCurveTo(44,46,48,40,50,44);c.bezierCurveTo(52,40,56,46,62,42);c.bezierCurveTo(72,34,64,22,50,24);c.closePath();c.fillStyle='#fff';c.fill();c.lineWidth=3;c.strokeStyle=D;c.stroke();
 goz(c,40,34,6,m);goz(c,60,34,6,m);
 if(m==='agiz'){c.beginPath();c.moveTo(41,44);c.quadraticCurveTo(50,40,59,44);c.quadraticCurveTo(58,56,50,56);c.quadraticCurveTo(42,56,41,44);c.closePath();c.fillStyle='#FFA94D';c.fill();c.lineWidth=3;c.strokeStyle=D;c.stroke();el(c,50,52,5,3,'#B23A48');}
 else{c.beginPath();c.moveTo(42,44);c.quadraticCurveTo(50,39,58,44);c.quadraticCurveTo(50,52,42,44);c.closePath();c.fillStyle='#FFA94D';c.fill();c.lineWidth=3;c.strokeStyle=D;c.stroke();if(m==='mutlu')yay(c,50,46,5,0.5,2.64,2.5);}
 yanak(c,30,44,5,m);yanak(c,70,44,5,m);}
function zurafa(c,m){
 var Y='#FFD166',L='#C98A3E';
 function leke(x,y,r){el(c,x,y,r,r*0.85,L);}
 el(c,50,96,24,4,'rgba(0,0,0,0.08)');
 c.beginPath();c.moveTo(38,76);c.lineTo(41,40);c.lineTo(59,40);c.lineTo(62,76);c.closePath();c.fillStyle=Y;c.fill();c.lineWidth=LW;c.strokeStyle=D;c.lineJoin='round';c.stroke();
 leke(49,52,3.5);leke(54,64,3);
 el(c,50,82,25,15,Y,D);leke(38,80,4);leke(60,84,4);leke(50,78,3);
 c.lineWidth=LW;c.strokeStyle=D;
 c.beginPath();c.moveTo(66,88);c.quadraticCurveTo(80,82,82,90);c.stroke();
 c.lineWidth=3;
 el(c,41,10,0,0);
 c.lineWidth=3;c.strokeStyle=D;c.beginPath();c.moveTo(42,16);c.lineTo(42,8);c.moveTo(58,16);c.lineTo(58,8);c.stroke();
 el(c,42,7,3.5,3.5,L,D,2.5);el(c,58,7,3.5,3.5,L,D,2.5);
 el(c,29,24,9,5.5,Y,D);el(c,71,24,9,5.5,Y,D);el(c,29,24,5,3,'#FF8FA3');el(c,71,24,5,3,'#FF8FA3');
 el(c,50,26,23,19,Y,D);leke(38,16,3);leke(63,17,2.8);
 el(c,50,36,16,11,'#FFE9B0',D,3);el(c,44,34,1.8,2.4,D);el(c,56,34,1.8,2.4,D);
 goz(c,40,24,5.5,m);goz(c,60,24,5.5,m);
 agiz(c,50,39,5,m);yanak(c,32,33,4.5,m);yanak(c,68,33,4.5,m);}
function panda(c,m){
 var B='#3D3D3D',W='#FDFDFD';
 el(c,50,95,28,5,'rgba(0,0,0,0.08)');
 el(c,32,90,10,7,B,D);el(c,68,90,10,7,B,D);
 el(c,50,74,25,20,W,D);
 el(c,22,70,8,15,B,D);el(c,78,70,8,15,B,D);
 el(c,21,18,10,10,B,D);el(c,79,18,10,10,B,D);
 el(c,50,38,33,29,W,D);
 c.save();c.translate(36,38);c.rotate(0.5);el(c,0,0,8.5,11.5,B);c.restore();
 c.save();c.translate(64,38);c.rotate(-0.5);el(c,0,0,8.5,11.5,B);c.restore();
 goz(c,36,38,5.5,m==='mutlu'?m:'x');goz(c,64,38,5.5,m==='mutlu'?m:'x');
 if(m!=='mutlu'){/* koyu yamada beyaz goz: yeniden ciz */
  [36,64].forEach(function(x){el(c,x,38,5.5,6,'#fff');el(c,x+0.8,39,3.4,3.9,D);el(c,x+2,37,1.3,1.3,'#fff');});}
 else{[36,64].forEach(function(x){yay(c,x,40,4.5,3.4,6.02,LW+0.5,'#fff');});}
 el(c,50,48,6,4.2,D);
 agiz(c,50,53,5.5,m);yanak(c,26,50,5,m);yanak(c,74,50,5,m);}
var CIZ={maymun:maymun,penguen:penguen,zurafa:zurafa,panda:panda};
function onbellek(id,mod,s,dpr){
 var px=Math.max(8,Math.round(s*dpr)),k=id+'|'+mod+'|'+px,o=ONB[k];
 if(o)return o;
 o=document.createElement('canvas');o.width=o.height=px;
 var c=o.getContext('2d');c.scale(px/100,px/100);c.lineJoin='round';c.lineCap='round';
 try{CIZ[id](c,mod);}catch(e){}
 ONB[k]=o;return o;}
var onceki=C.hayvanCiz;
C.hayvanCiz=function(c,id,x,y,s,mod){
 if(CIZ[id]){
  mod=(mod==='mutlu'||mod==='agiz')?mod:'normal';
  var dpr=1;try{dpr=C.ortam().DPR||1;}catch(e){}
  var o=onbellek(id,mod,s,dpr);
  c.drawImage(o,x-s/2,y-s/2,s,s);
 }else onceki(c,id,x,y,s,mod);};
C.hayvanlar2=['maymun','penguen','zurafa','panda'];
})();
