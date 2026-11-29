/* zoo: hayvanlar-1 - aslan, fil, cano (timsah). Modlar: normal, mutlu, agiz. Yerel koordinat -50..50. */
(function(){
var C=window.C;if(!C)return;
var KO='#3D3D3D',LW=3.2,onceki=C.hayvanCiz,onb={};
function el(c,x,y,rx,ry,f,s,lw){c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);if(f){c.fillStyle=f;c.fill();}if(s!==0){c.lineWidth=lw||LW;c.strokeStyle=s||KO;c.stroke();}}
function gozler(c,x1,x2,y,r,mod){
 [x1,x2].forEach(function(x){
  if(mod==='mutlu'){c.beginPath();c.arc(x,y+r*0.3,r*0.9,3.4,6.02);c.lineWidth=3.4;c.strokeStyle=KO;c.lineCap='round';c.stroke();}
  else{el(c,x,y,r,r*1.1,'#fff',KO,2.6);el(c,x+r*0.1,y+r*0.1,r*0.58,r*0.66,KO,0);el(c,x+r*0.3,y-r*0.2,r*0.24,r*0.24,'#fff',0);}
 });}
function yanak(c,x1,x2,y){c.globalAlpha=0.55;el(c,x1,y,4.2,2.8,'#FF8FA3',0);el(c,x2,y,4.2,2.8,'#FF8FA3',0);c.globalAlpha=1;}
function agizCiz(c,x,y,w,h,dil){c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y+h*1.6,x+w,y);c.quadraticCurveTo(x,y-h*0.2,x-w,y);c.closePath();c.fillStyle='#B8323F';c.fill();c.lineWidth=LW;c.strokeStyle=KO;c.stroke();
 if(dil){c.save();c.clip();el(c,x,y+h*1.05,w*0.5,h*0.5,'#FF8FA3',0);c.restore();}}
function gulus(c,x,y,w,mod){c.beginPath();c.arc(x-w*0.5,y,w*0.5,0.15,2.9);c.arc(x+w*0.5,y,w*0.5,0.25,3.0);c.lineWidth=LW;c.strokeStyle=KO;c.lineCap='round';c.stroke();}
function aslan(c,mod){
 var yal=[-34,-18,0,18,34,40,-40];
 c.lineJoin='round';
 for(var i=0;i<12;i++){var a=i*0.5236;el(c,Math.cos(a)*33,Math.sin(a)*33+2,13,13,'#D9822B');}
 el(c,0,2,36,34,'#E8973A');
 el(c,-26,-28,9,9,'#FFD166');el(c,26,-28,9,9,'#FFD166');el(c,-26,-28,4.5,4.5,'#FF8FA3',0);el(c,26,-28,4.5,4.5,'#FF8FA3',0);
 el(c,0,4,26,25,'#FFD166');
 gozler(c,-10,10,-5,5.6,mod);yanak(c,-19,19,6);
 c.beginPath();c.moveTo(-5,3);c.lineTo(5,3);c.lineTo(0,9);c.closePath();c.fillStyle='#7A4A2E';c.fill();c.lineWidth=2.4;c.strokeStyle=KO;c.stroke();
 if(mod==='agiz')agizCiz(c,0,12,11,9,true);
 else if(mod==='mutlu'){c.beginPath();c.arc(-5,10,5,0.1,2.9);c.arc(5,10,5,0.25,3.04);c.lineWidth=LW;c.strokeStyle=KO;c.stroke();}
 else gulus(c,0,11,4.5);
}
function fil(c,mod){
 var g='#9DB4C8',gk='#7F98B0';
 el(c,-31,-2,19,24,gk);el(c,31,-2,19,24,gk);el(c,-31,0,11,16,'#FFB3C1',0);el(c,31,0,11,16,'#FFB3C1',0);
 el(c,0,-6,27,27,g);
 // hortum
 c.lineCap='round';c.lineJoin='round';
 var t=mod==='agiz'?-1:1;
 c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(0,32,t*12,36);c.lineWidth=17;c.strokeStyle=KO;c.stroke();
 c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(0,32,t*12,36);c.lineWidth=11.5;c.strokeStyle=g;c.stroke();
 if(mod==='agiz'){c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(0,-22,-4,-40);c.lineWidth=17;c.strokeStyle=KO;c.stroke();
  c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(0,-22,-4,-40);c.lineWidth=11.5;c.strokeStyle=g;c.stroke();
  el(c,0,-6,27,27,g);gozler(c,-11,11,-12,5.8,mod);yanak(c,-19,19,0);
  c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(0,-22,-4,-40);c.lineWidth=11.5;c.strokeStyle=g;c.stroke();
  agizCiz(c,0,12,8,6,true);return;}
 gozler(c,-11,11,-12,5.8,mod);yanak(c,-19,19,0);
 c.beginPath();c.moveTo(-3,10);c.quadraticCurveTo(-8,16,-15,14);c.lineWidth=LW;c.strokeStyle=KO;c.stroke();
 if(mod==='mutlu'){c.beginPath();c.arc(-17,14,4,0.2,2.9);c.lineWidth=LW;c.strokeStyle=KO;c.stroke();}
}
function cano(c,mod){
 var g='#5DBB63',gk='#4AA552';
 c.lineJoin='round';c.lineCap='round';
 el(c,-22,-26,8.5,8.5,g);el(c,22,-26,8.5,8.5,g);el(c,0,-4,31,28,g);
 // atki
 c.beginPath();c.moveTo(-30,22);c.quadraticCurveTo(0,36,30,22);c.lineTo(30,36);c.quadraticCurveTo(0,50,-30,36);c.closePath();c.fillStyle='#fff';c.fill();c.lineWidth=LW;c.strokeStyle=KO;c.stroke();
 c.save();c.clip();for(var i=-5;i<6;i++){if(i%2===0){c.fillStyle='#3FA85A';c.fillRect(i*6-3,20,6,34);}}c.restore();
 c.beginPath();c.moveTo(-30,22);c.quadraticCurveTo(0,36,30,22);c.lineTo(30,36);c.quadraticCurveTo(0,50,-30,36);c.closePath();c.lineWidth=LW;c.strokeStyle=KO;c.stroke();
 // gozler ustte
 el(c,-13,-24,9,9.5,g);el(c,13,-24,9,9.5,g);
 gozler(c,-13,13,-24,5.6,mod);
 // burun
 el(c,0,8,22,15,gk);el(c,-7,3,2.6,2.6,KO,0);el(c,7,3,2.6,2.6,KO,0);
 yanak(c,-22,22,-6);
 if(mod==='agiz'){agizCiz(c,0,14,16,10,true);
  c.fillStyle='#fff';[-9,9].forEach(function(x){c.beginPath();c.moveTo(x-2.4,14);c.lineTo(x+2.4,14);c.lineTo(x,19);c.closePath();c.fill();});}
 else{c.beginPath();c.moveTo(-15,14);c.quadraticCurveTo(0,mod==='mutlu'?24:18,15,14);c.lineWidth=LW;c.strokeStyle=KO;c.stroke();
  c.fillStyle='#fff';[-7,7].forEach(function(x){c.beginPath();c.moveTo(x-2.2,mod==='mutlu'?18.5:16.5);c.lineTo(x+2.2,mod==='mutlu'?18.5:16.5);c.lineTo(x,mod==='mutlu'?14:12);c.closePath();c.fill();});}
}
var CIZ={aslan:aslan,fil:fil,cano:cano};
C.hayvanlar1=['aslan','fil','cano'];
C.hayvanCiz=function(c,id,x,y,s,mod){
 if(!CIZ[id]){onceki(c,id,x,y,s,mod);return;}
 mod=mod||'normal';
 var o=C.ortam&&C.ortam(),dpr=(o&&o.DPR)||1,sz=Math.max(8,Math.round(s)),k=id+'|'+mod+'|'+sz+'|'+dpr,e=onb[k];
 if(!e){var pad=1.3,px=Math.ceil(sz*pad*dpr),cv=document.createElement('canvas');cv.width=cv.height=px;
  var g=cv.getContext('2d');g.setTransform(px/(100*pad),0,0,px/(100*pad),px/2,px/2);
  CIZ[id](g,mod);e=onb[k]={cv:cv,pad:pad};}
 var d=sz*e.pad;c.drawImage(e.cv,x-d/2,y-d/2,d,d);
};
})();
