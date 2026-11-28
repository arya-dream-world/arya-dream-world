/* Ciftlik gorsel cila (G1): suzulen bulut, kelebek, dokunma halkasi + kalp/yildiz, ambar kapisi sallanma.
   Yalniz CIFTLIK.ek ile cizer; mekanige dokunmaz. Canvas, dis varlik yok. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C||!C.ek)return;
var K=C.kit.K,kalpYol=C.kit.kalpYol,yildizYol=C.kit.yildizYol,yuvarlak=C.kit.yuvarlak;
var reduce=false;try{reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
var par=[],hal=[],MAXP=12,sonT=0;
function bulut(c,x,y,s){c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.ellipse(x,y,40*s,15*s,0,0,6.2832);c.ellipse(x+24*s,y-9*s,26*s,14*s,0,0,6.2832);c.ellipse(x-22*s,y-5*s,20*s,11*s,0,0,6.2832);c.fill();
 c.fillStyle='rgba(168,214,240,.35)';c.beginPath();c.ellipse(x+4*s,y+8*s,34*s,6*s,0,0,6.2832);c.fill();}
function kelebek(c,x,y,T,k){var f=Math.abs(Math.sin(T*7.5+k)),col=k?'#FFD166':'#FF8FA3';c.save();c.translate(x,y);c.rotate(Math.sin(T*1.3+k)*0.25);
 c.fillStyle=col;c.strokeStyle='#3D3D3D';c.lineWidth=2;c.lineJoin='round';for(var d=-1;d<=1;d+=2){c.beginPath();c.ellipse(d*6*f,-3,7*Math.max(0.25,f),9,d*0.5,0,6.2832);c.fill();c.stroke();}
 c.fillStyle='#3D3D3D';c.beginPath();c.ellipse(0,1,1.8,7,0,0,6.2832);c.fill();c.restore();}
function ciz(c,T){var W=window.innerWidth,H=window.innerHeight,dt=sonT?Math.min(0.05,T-sonT):0.016;sonT=T;
 c.save();
 var fy0=H*0.34,span=H*0.5;for(var k=0;k<2;k++){var bx=W*(0.3+k*0.4)+Math.sin(T*0.5+k*2)*W*0.25,by=fy0+k*span*0.3+Math.sin(T*0.8+k*3)*span*0.25+(Math.sin(T*3+k)*5);if(reduce){bx=W*(0.3+k*0.4);}kelebek(c,bx,by,reduce?0.3:T,k);}
 for(var h=hal.length-1;h>=0;h--){var o=hal[h];o.t+=dt;if(o.t>=0.5){hal.splice(h,1);continue;}var u=o.t/0.5;c.globalAlpha=1-u;c.strokeStyle='#fff';c.lineWidth=5*(1-u)+1;c.beginPath();c.arc(o.x,o.y,10+u*46,0,6.2832);c.stroke();c.strokeStyle='#FFD166';c.lineWidth=2;c.beginPath();c.arc(o.x,o.y,6+u*34,0,6.2832);c.stroke();}
 for(var q=par.length-1;q>=0;q--){var p=par[q];p.t+=dt;if(p.t>=0.8){par.splice(q,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;c.globalAlpha=1-p.t/0.8;if(p.k){kalpYol(c,p.x,p.y,p.r*0.8);c.fillStyle='#FF8FA3';}else{yildizYol(c,p.x,p.y,p.r*0.8);c.fillStyle='#FFD166';}c.fill();c.lineWidth=1.5;c.strokeStyle='#3D3D3D';c.stroke();}
 c.globalAlpha=1;
 var a=C.ambar&&C.ambar();if(a){var sw=reduce?0:Math.sin(T*1.1)*0.5+0.5,w=a.w*(0.92-0.1*sw);yuvarlak(c,a.x,a.y,w,a.h,4,'#8A5A3C','#3D3D3D',3);c.fillStyle='#FFD166';c.beginPath();c.arc(a.x+w*0.8,a.y+a.h*0.55,2.5,0,6.2832);c.fill();}
 c.restore();}
function bas(x,y){if(hal.length<3)hal.push({x:x,y:y,t:0});for(var i=0;i<4&&par.length<MAXP;i++){var an=-1.2-Math.random()*0.7-i*0.3+1,v=50+Math.random()*50;par.push({x:x,y:y,vx:Math.cos(an+i*1.5)*v,vy:-70-Math.random()*40,t:0,k:i%2===0,r:9+Math.random()*4});}return false;}
C.ek({ciz:ciz,bas:bas});
})();
