/* zoo: cano-mac (P5) - Cano tribun/davul + penalti. Yesil-beyaz, arma/logo yok. */
(function(){'use strict';
var C=window.C;if(!C)return;
var K=C.K,MINB=64,YG='#3FA85A',YK='#2E8A47',BEYAZ='#FFFFFF',KEY='adw-zoo-v1';
var st=null,giysi='';
function oku(){try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o.giysi==='string')giysi=o.giysi;}catch(e){}}
function icinde(r,x,y){return r&&x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}
function r8(r){return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h)};}
function reset(){return {mod:'tribun',dans:false,danT0:0,tmr:0,tmr2:0,W:0,H:0,sut:0,gol:0,bitti:false,kutla:0,top:null,kaleci:{x:0.5,dx:0,mut:false,t0:0},part:[],bDavul:null,bCik:null,bPen:null,bTrb:null,kale:null,sonEt:Date.now(),fan:[],ip:''};}
function parca(x,y,n,tur){for(var i=0;i<n;i++){var a=Math.random()*6.283,v=70+Math.random()*180;st.part.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,t:0,om:0.9+Math.random()*0.7,r:[K.sari,YG,BEYAZ,K.mavi][i%4],tur:tur});}
 if(st.part.length>90)st.part.splice(0,st.part.length-90);}
function duzen(){var o=C.ortam(),W=o.W,H=o.H,SA=o.SA;st.W=W;st.H=H;var b=Math.max(MINB,68);
 st.bCik={x:SA.l+88,y:SA.t+12,w:b,h:b};st.bPen={x:W-SA.r-b-10,y:SA.t+12,w:b,h:b};st.bTrb=st.bPen;
 var dw=Math.min(150,W*0.34);st.bDavul={x:W/2-dw/2,y:H*0.5,w:dw,h:dw*0.9};
 var gw=Math.min(W-SA.l-SA.r-40,340),gh=gw*0.5;st.kale={x:(W-gw)/2,y:SA.t+Math.max(90,H*0.14),w:gw,h:gh};
 st.fan=[];var n=W<470?7:11;for(var r=0;r<2;r++)for(var i=0;i<n;i++)st.fan.push({x:(i+0.5+(r?0.5:0))*(W/(n+0.5)),y:SA.t+100+r*54,f:(i+r)%2,ph:i*0.7+r});}
function davulVur(){if(st.mod!=='tribun')return;st.dans=true;st.danT0=Date.now();C.efekt('pop');parca(st.W/2,st.bDavul.y,10,'k');
 try{ADW.muzik&&ADW.muzik.dans&&ADW.muzik.dans(true,2600);}catch(e){}
 clearTimeout(st.tmr);var s0=st;st.tmr=setTimeout(function(){if(st===s0)s0.dans=false;},2600);}
function modGec(m){st.mod=m;st.dans=false;st.top=null;st.sonEt=Date.now();duzen();C.efekt('tik');
 if(m==='pen'){st.sut=0;st.gol=0;st.bitti=false;st.kutla=0;st.kaleci={x:0.5,dx:0,mut:false,t0:0};}}
function topBas(){var k=st.kale;return {x:st.W/2,y:Math.min(st.H-90-C.ortam().SA.b,k.y+k.h+Math.max(160,st.H*0.3))};}
function sut(x,y){if(st.mod!=='pen'||st.top||st.bitti)return;var k=st.kale,b=topBas(),hx=Math.max(k.x+k.w*0.1,Math.min(k.x+k.w*0.9,x)),hy=Math.max(k.y+k.h*0.2,Math.min(k.y+k.h*0.85,y<k.y+k.h+30?y:k.y+k.h*0.5));
 st.sut++;st.sonEt=Date.now();C.efekt('tik');var s0=st,n=st.sut;
 /* kaleci yanlis yone ucar, kacirir */
 var yon=hx<k.x+k.w/2?1:-1;st.kaleci.dx=yon;st.kaleci.t0=Date.now();st.kaleci.mut=false;
 st.top={x0:b.x,y0:b.y,x1:hx,y1:hy,t0:Date.now(),d:0,bit:false};
 clearTimeout(st.tmr2);st.tmr2=setTimeout(function(){if(st===s0&&s0.top&&n===s0.sut)golOldu();},1100);}
function golOldu(){var t=st.top;if(!t||t.bit)return;t.bit=true;st.gol++;st.kutla=Date.now();C.efekt('alkis');try{C.yildizEkle(1);}catch(e){}
 if(st.gol===1){try{C.olay('gorevBitti',{id:'cano',tur:'penalti'});}catch(e){}}
 parca(t.x1,t.y1,26,'y');st.kaleci.mut=true;var s0=st,n=st.sut;
 setTimeout(function(){if(st!==s0||n!==s0.sut)return;s0.top=null;s0.kaleci.dx=0;
  if(s0.gol>=5){s0.bitti=true;C.efekt('alkis');for(var i=0;i<4;i++)parca(s0.W*(0.2+i*0.2),s0.H*0.3,12,i%2?'y':'k');}},900);}
function giyCiz(c,id,s){c.save();c.scale(s/100,s/100);c.lineWidth=3;c.lineJoin='round';c.strokeStyle=K.koyu;
 if(id==='forma'||id==='atki'){c.fillStyle=id==='forma'?BEYAZ:YG;c.beginPath();c.moveTo(-30,16);c.quadraticCurveTo(0,32,30,16);c.lineTo(32,34);c.lineTo(-32,34);c.closePath();c.fill();c.stroke();c.fillStyle=YG;for(var i=-2;i<3;i+=2)c.fillRect(i*8-3,20,6,13);}
 else if(id==='sapka'||id==='bere'){c.fillStyle=id==='sapka'?YG:BEYAZ;c.beginPath();c.moveTo(-26,-28);c.quadraticCurveTo(0,-62,26,-28);c.closePath();c.fill();c.stroke();C.daire(c,0,-52,5,YG,K.koyu,2);}
 else if(id==='tac'){c.fillStyle=K.sari;c.beginPath();c.moveTo(-20,-30);c.lineTo(-24,-52);c.lineTo(-10,-42);c.lineTo(0,-56);c.lineTo(10,-42);c.lineTo(24,-52);c.lineTo(20,-30);c.closePath();c.fill();c.stroke();}
 c.restore();}
function canoCiz(c,x,y,s,mod,sy){(C.hayvanCizEski||C.hayvanCiz)(c,'cano',x,y+sy,s,mod);if(giysi){c.save();c.translate(x,y+sy);giyCiz(c,giysi,s);c.restore();}}
function dugme(c,r,renk,ad,simge){C.yuvarlak(c,r.x,r.y,r.w,r.h,r.h/2,renk,K.koyu,4);c.fillStyle=renk===YG?BEYAZ:K.koyu;c.font='800 14px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ad,r.x+r.w/2,r.y+r.h*0.5);}
function topCiz(c,x,y,r){C.daire(c,x,y,r,BEYAZ,K.koyu,3);c.fillStyle=K.koyu;c.beginPath();for(var i=0;i<5;i++){var a=i*1.2566-1.5708;c.lineTo(x+Math.cos(a)*r*0.4,y+Math.sin(a)*r*0.4);}c.closePath();c.fill();}
function ciz(c,t,W,H,dt){if(!st)return;if(W!==st.W||H!==st.H)duzen();var now=Date.now(),SA=C.ortam().SA,pen=st.mod==='pen';
 c.fillStyle=pen?'#BFE8B8':'#CDEFC8';c.fillRect(0,0,W,H);c.fillStyle='#A9DDA2';c.fillRect(0,H*0.45,W,H*0.55);
 for(var q=0;q<H*0.55;q+=70){c.fillStyle='rgba(255,255,255,0.18)';c.fillRect(0,H*0.45+q,W,35);}
 var dn=st.dans?(now-st.danT0)*0.012:0;
 if(!pen){c.fillStyle='#8FB38C';c.fillRect(0,SA.t+60,W,H*0.4-SA.t-60>0?H*0.4-SA.t-60:80);
  for(var i=0;i<st.fan.length;i++){var f=st.fan[i],by=st.dans?-Math.abs(Math.sin(dn+f.ph))*16:0;C.daire(c,f.x,f.y+by,17,f.f?BEYAZ:YG,K.koyu,3);c.fillStyle=K.koyu;c.fillRect(f.x-7,f.y+by-4,3,4);c.fillRect(f.x+4,f.y+by-4,3,4);
   if(st.dans){c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.moveTo(f.x-17,f.y+by+6);c.lineTo(f.x-26,f.y+by-8-Math.sin(dn+f.ph)*8);c.moveTo(f.x+17,f.y+by+6);c.lineTo(f.x+26,f.y+by-8+Math.sin(dn+f.ph)*8);c.stroke();}}
  var d=st.bDavul,sq=st.dans?1+Math.sin(dn*2)*0.06:1;c.save();c.translate(d.x+d.w/2,d.y+d.h/2);c.scale(sq,sq);
  C.yuvarlak(c,-d.w/2,-d.h/2,d.w,d.h,18,YG,K.koyu,5);C.elips(c,0,-d.h/2+8,d.w/2,12,BEYAZ,K.koyu,4);c.fillStyle=BEYAZ;for(var z=-2;z<3;z+=2){c.beginPath();c.moveTo(z*d.w*0.2,-d.h*0.35);c.lineTo((z+1)*d.w*0.2,d.h*0.4);c.lineTo((z+2)*d.w*0.2,-d.h*0.35);c.closePath();c.fill();}c.restore();
  var hs=Math.min(W*0.5,H*0.3,240);canoCiz(c,W/2,d.y-hs*0.2,hs,st.dans?'mutlu':'normal',st.dans?-Math.abs(Math.sin(dn))*hs*0.08:0);
  c.fillStyle=K.koyu;c.font='800 20px system-ui,sans-serif';c.textAlign='center';c.fillText(st.dans?'Dance!':'Tap the drum!',W/2,Math.min(H-SA.b-30,d.y+d.h+30));
  dugme(c,st.bPen,YG,'Penalty');}
 else{var k=st.kale;c.fillStyle='rgba(255,255,255,0.55)';c.fillRect(k.x,k.y,k.w,k.h);c.strokeStyle='rgba(60,60,60,0.35)';c.lineWidth=1;for(var g=1;g<10;g++){c.beginPath();c.moveTo(k.x+g*k.w/10,k.y);c.lineTo(k.x+g*k.w/10,k.y+k.h);c.stroke();}
  c.strokeStyle=BEYAZ;c.lineWidth=9;c.lineCap='round';c.strokeRect(k.x,k.y,k.w,k.h);c.strokeStyle=K.koyu;c.lineWidth=2;c.strokeRect(k.x-4,k.y-4,k.w+8,k.h+8);
  var kl=st.kaleci,kp=Math.min(1,(now-kl.t0)/500),kx=k.x+k.w*(0.5-kl.dx*0.22*Math.sin(kp*1.57)),ky=k.y+k.h*0.62+(kl.dx?-Math.sin(kp*3.14)*8:0),ks=k.h*0.9;
  c.save();c.translate(kx,ky);c.rotate(kl.dx?kl.dx*0.5*Math.min(1,kp*2)*-1:Math.sin(now*0.004)*0.05);C.hayvanCiz(c,'maymun',0,0,ks,kl.mut?'mutlu':'normal');c.restore();
  if(kl.mut||kl.dx){c.fillStyle=K.koyu;c.font='800 18px system-ui,sans-serif';c.textAlign='center';c.fillText(kl.mut?'Oops!':'',kx,ky-ks*0.6);}
  var b=topBas(),br=Math.max(28,Math.min(40,W*0.09)),tx=b.x,ty=b.y,ts=br;
  if(st.top){var T=st.top,p=Math.min(1,(now-T.t0)/650);tx=T.x0+(T.x1-T.x0)*p;ty=T.y0+(T.y1-T.y0)*p-Math.sin(p*3.14)*30;ts=br*(1-0.45*p);if(p>=1)golOldu();}
  C.elips(c,tx,ty+ts*0.9,ts*0.9,ts*0.25,'rgba(0,0,0,0.15)');topCiz(c,tx,ty,ts);
  var hy=Math.min(H-SA.b-40,b.y+br*3);canoCiz(c,W*0.22,hy-10,Math.min(120,W*0.3),st.kutla&&now-st.kutla<1600?'mutlu':'normal',0);
  for(var s=0;s<5;s++){C.daire(c,W/2+(s-2)*34,SA.t+14+st.bCik.h+22,11,s<st.gol?K.sari:K.krem,K.koyu,3);}
  c.fillStyle=K.koyu;c.font='800 20px system-ui,sans-serif';c.textAlign='center';c.fillText(st.bitti?'Champions!':(st.top?'':'Tap the ball or goal!'),W/2,H-SA.b-14);
  if(!st.top&&!st.bitti&&now-st.sonEt>4000){var ph=(now%1400)/1400;c.globalAlpha=1-ph*0.4;C.daire(c,b.x+(k.x+k.w/2-b.x)*ph,b.y+(k.y+k.h/2-b.y)*ph,16,'#FFE0C2',K.koyu,3);c.globalAlpha=1;}
  if(st.bitti)dugme(c,st.bTrb,YG,'Stand');}
 dugme(c,st.bCik,K.krem,'Exit');
 var d2=Math.min(0.05,dt||0.016);for(var m=st.part.length-1;m>=0;m--){var p2=st.part[m];p2.t+=d2;p2.x+=p2.vx*d2;p2.y+=p2.vy*d2;p2.vy+=300*d2;if(p2.t>p2.om){st.part.splice(m,1);continue;}
  c.globalAlpha=Math.max(0,1-p2.t/p2.om);if(p2.tur==='y'){C.yildizYol(c,p2.x,p2.y,11);c.fillStyle=p2.r;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}else{c.fillStyle=p2.r;c.fillRect(p2.x-4,p2.y-4,8,8);}c.globalAlpha=1;}}
C.sahne('mac',{
 kur:function(){st=reset();oku();duzen();},
 cik:function(){if(st){clearTimeout(st.tmr);clearTimeout(st.tmr2);}st=null;},
 bas:function(x,y){if(!st)return;st.sonEt=Date.now();
  if(icinde(st.bCik,x,y)){C.efekt('tik');C.git('harita');return;}
  if(st.mod==='tribun'){if(icinde(st.bPen,x,y)){modGec('pen');return;}if(icinde(st.bDavul,x,y)||Math.abs(x-st.W/2)<st.bDavul.w*0.8&&y>st.bDavul.y-80&&y<st.bDavul.y)davulVur();return;}
  if(st.bitti){if(icinde(st.bTrb,x,y))modGec('tribun');return;}
  var b=topBas();if(Math.abs(x-b.x)<60&&Math.abs(y-b.y)<60)sut(st.kale.x+st.kale.w*(0.2+Math.random()*0.6),st.kale.y+st.kale.h*0.5);else sut(x,y);},
 surukle:function(){},birak:function(x,y){},
 ciz:ciz,
 dbg:function(){if(!st)return null;return {mod:st.mod,dans:st.dans,gol:st.gol,sut:st.sut,bitti:st.bitti,giysi:giysi,dugmeler:{davul:r8(st.bDavul),cikis:r8(st.bCik),penalti:r8(st.bPen),kale:r8(st.kale)}};}
});
C.penaltiHazir=true;
C.dinle('canoMac',function(v){giysi=(v&&v.giysi)||'';C.git('mac');});
})();
