/* Ortak isik kiti (G1). Isik sol ustten gelir. Global: window.GK */
(function(){
'use strict';
var IX=-0.6,IY=-0.8; /* isik yonu (normalize edilmis, sol ust) */
var cache={},cacheN=0,MAXC=64;
function hex(h){if(h.charAt(0)==='r'){var m=h.match(/[\d.]+/g);return[+m[0],+m[1],+m[2]];}h=h.replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)];}
function mix(a,b,t){var x=hex(a),y=hex(b);return'rgb('+Math.round(x[0]+(y[0]-x[0])*t)+','+Math.round(x[1]+(y[1]-x[1])*t)+','+Math.round(x[2]+(y[2]-x[2])*t)+')';}
function acik(h,t){return mix(h,'#FFF6E0',t);}
function koyu(h,t){return mix(h,'#2A2440',t);}
/* hacim gradyani: isik tarafi acik, golge tarafi koyu (sicak isik, soguk golge) */
function hacim(c,x,y,rx,ry,renk){
 var g=c.createRadialGradient(x+IX*rx*0.55,y+IY*ry*0.55,Math.min(rx,ry)*0.1,x,y,Math.max(rx,ry)*1.05);
 g.addColorStop(0,acik(renk,0.38));g.addColorStop(0.5,renk);g.addColorStop(1,koyu(renk,0.42));return g;}
function elips(c,x,y,rx,ry,renk,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,6.2832);c.fillStyle=hacim(c,x,y,rx,ry,renk);c.fill();}
/* kenar isigi: sol ust kenarda ince acik yay */
function kenar(c,x,y,rx,ry,renk,rot){
 c.save();c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,6.2832);c.clip();
 c.beginPath();c.ellipse(x-rx*0.07,y-ry*0.07,rx,ry,rot||0,0,6.2832);c.ellipse(x+rx*0.1,y+ry*0.1,rx*1.02,ry*1.02,rot||0,0,6.2832,true);
 c.fillStyle=renk||'rgba(255,244,214,0.55)';c.fill('evenodd');c.restore();}
/* temas golgesi: zeminde yumusak elips */
function temas(c,x,y,rx,ry,a){
 c.save();c.translate(x,y);c.scale(1,ry/rx);
 var g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(30,24,50,'+(a||0.4)+')');g.addColorStop(0.6,'rgba(30,24,50,'+((a||0.4)*0.45)+')');g.addColorStop(1,'rgba(30,24,50,0)');
 c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,6.2832);c.fill();c.restore();}
/* gren: kucuk desenli doku (tekrar eden kucuk canvas) */
var grenPat=null;
function gren(c,w,h,a){
 if(!grenPat){var o=document.createElement('canvas');o.width=o.height=64;var q=o.getContext('2d'),s=7;
  for(var i=0;i<260;i++){s=(s*9301+49297)%233280;var px=s/233280*64;s=(s*9301+49297)%233280;var py=s/233280*64;s=(s*9301+49297)%233280;
   q.fillStyle=(s%2)?'rgba(255,255,255,0.5)':'rgba(30,20,40,0.5)';q.fillRect(px,py,1.3,1.3);}
  grenPat=c.createPattern(o,'repeat');}
 c.save();c.globalAlpha=a||0.07;c.fillStyle=grenPat;c.fillRect(0,0,w,h);c.restore();}
/* offscreen sprite onbellegi */
function sprite(anahtar,w,h,dpr,ciz){
 var k=anahtar+'|'+w+'x'+h+'@'+dpr;if(cache[k])return cache[k];
 if(cacheN>=MAXC){cache={};cacheN=0;}
 var o=document.createElement('canvas');o.width=Math.ceil(w*dpr);o.height=Math.ceil(h*dpr);
 var q=o.getContext('2d');q.scale(dpr,dpr);ciz(q,w,h);cache[k]=o;cacheN++;return o;}
window.GK={IX:IX,IY:IY,hex:hex,mix:mix,acik:acik,koyu:koyu,hacim:hacim,elips:elips,kenar:kenar,temas:temas,gren:gren,sprite:sprite};
})();
