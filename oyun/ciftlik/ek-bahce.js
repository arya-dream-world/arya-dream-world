/* Ciftlik ek: bahce (budama, sulama, rozetli kulube, ayri ekim topragi, hediye tohum/yem).
   Yazisiz, resimli; ceza/olum/enerji/gercek zamanli bekleme/fiyat yok. CIFTLIK.bahceKanca + CIFTLIK.ek ile baglanir. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C||!C.ek||!C.bahce||!C.bahceKanca)return;
var K=C.kit.K,daire=C.kit.daire,yuvarlak=C.kit.yuvarlak,yildizYol=C.kit.yildizYol,kalpYol=C.kit.kalpYol;
var KEY='adw.ciftlik.bahce',TOH=['cilek','misir','kabak'],YEM=['yonca','balik','mama','elma','tane'],UYG={yonca:['inek','tavsan','koyun','keci'],balik:['kedi'],mama:['kopek'],elma:['domuz'],tane:['tavuk','ordek']},red=null;
function yemUygun(h,y){return !!(UYG[y]&&UYG[y].indexOf(h)>=0);}
var TH=[[3,10,25],[3,10,25],[2,6,15]],TC=['#CFC8BC','#D9A066','#C9D3DC','#FFD166'],RIK=['yaprak','damla','havuc'];
var S={dal:[2,1,0,1],su:0,bud:0,has:0,ev:0,rz:[0,0,0],suYatak:[0,0,0,0]};
function sn(v,d){return typeof v==='number'&&isFinite(v)&&v>=0?Math.floor(v):d;}
try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object'){for(var i0=0;i0<4;i0++){S.dal[i0]=Math.min(3,sn(o.dal&&o.dal[i0],S.dal[i0]));S.suYatak[i0]=sn(o.suYatak&&o.suYatak[i0],0);}
 S.su=sn(o.su,0);S.bud=sn(o.bud,0);S.has=sn(o.has,0);S.ev=sn(o.ev,0);for(var j0=0;j0<3;j0++)S.rz[j0]=Math.min(3,sn(o.rz&&o.rz[j0],0));}}catch(e){}
var yk=null,ykOk=false,ykSig='',ykZ=0;
try{var o2=JSON.parse(localStorage.getItem(KEY)||'null');if(o2&&Array.isArray(o2.yatak))yk=o2.yatak;}catch(e){}
function geriYukle(){if(ykOk||!info||!info.y)return;ykOk=true;if(!yk)return;for(var i=0;i<4&&i<yk.length;i++){var q=yk[i],y=info.y[i];if(!q||typeof q!=='object'||!y)continue;var st=q.st,t=q.t;if(typeof st!=='number'||!(st>=0&&st<=3)||st!==Math.floor(st))continue;if(typeof t!=='number'||!isFinite(t)||t<0||t>600)t=0;var th=(typeof q.tohum==='string'&&TOH.indexOf(q.tohum)>=0)?q.tohum:null;y.st=st;y.t=t;prev[i]=st;tohum[i]=st>0?th:null;}}
function ykSig2(){var s='';for(var i=0;i<4;i++)s+=info.y[i].st+'/'+(tohum[i]||'')+',';return s;}
function yaz(){try{if(info&&info.y&&ykOk){S.yatak=info.y.map(function(y,k){return {st:y.st,t:+y.t.toFixed(1),tohum:tohum[k]||null};});}localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function ses(i){try{C.ses(i);}catch(e){}}
function sesDizi(a){for(var i=0;i<a.length;i++)setTimeout(ses,i*110,a[i]);}
function say(id){try{return window.__ciftlikHediyeSay(id)|0;}catch(e){return 0;}}
function al(id){try{return !!window.__ciftlikHediyeAl(id);}catch(e){return false;}}
function ic(r,x,y,p){p=p||0;return !!r&&x>=r.x-p&&x<=r.x+r.w+p&&y>=r.y-p&&y<=r.y+r.h+p;}
function rc(r){return r?{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h)}:null;}

/* ---- resimler (birim cizim, r olcegi) ---- */
function ik(c,id,x,y,r,a){c.save();c.translate(x,y);c.scale(r,r);c.lineWidth=2.5/r;c.lineJoin='round';c.lineCap='round';c.strokeStyle=K.koyu;if(a!=null)c.globalAlpha=a;
 function f(col){c.fillStyle=col;c.fill();c.stroke();}function el(ex,ey,rx,ry,rot,col){c.beginPath();c.ellipse(ex,ey,rx,ry,rot,0,6.2832);f(col);}function dot(dx,dy,rr,col){c.beginPath();c.arc(dx,dy,rr,0,6.2832);c.fillStyle=col;c.fill();}
 switch(id){
 case 'havuc':c.beginPath();c.moveTo(-0.34,-0.45);c.lineTo(0.34,-0.45);c.lineTo(0,0.95);c.closePath();f('#F28C28');el(-0.18,-0.68,0.13,0.28,-0.4,'#5FB874');el(0.18,-0.68,0.13,0.28,0.4,'#5FB874');break;
 case 'cilek':c.beginPath();c.moveTo(-0.7,-0.3);c.quadraticCurveTo(-0.7,-0.75,0,-0.65);c.quadraticCurveTo(0.7,-0.75,0.7,-0.3);c.quadraticCurveTo(0.6,0.5,0,0.95);c.quadraticCurveTo(-0.6,0.5,-0.7,-0.3);f('#E94B4B');el(0,-0.7,0.3,0.12,0,'#5FB874');dot(-0.22,-0.1,0.06,'#FFE9A8');dot(0.22,-0.1,0.06,'#FFE9A8');dot(0,0.3,0.06,'#FFE9A8');break;
 case 'misir':c.beginPath();c.moveTo(-0.1,0.95);c.quadraticCurveTo(-0.95,0.4,-0.55,-0.3);c.quadraticCurveTo(-0.35,0.3,-0.1,0.95);f('#5FB874');c.beginPath();c.moveTo(0.1,0.95);c.quadraticCurveTo(0.95,0.4,0.55,-0.3);c.quadraticCurveTo(0.35,0.3,0.1,0.95);f('#5FB874');el(0,-0.05,0.34,0.78,0,'#F7D358');for(var q=0;q<6;q++)dot(-0.12+(q%2)*0.24,-0.5+Math.floor(q/2)*0.3,0.05,'#D9AE3A');break;
 case 'kabak':el(0,0.1,0.85,0.62,0,'#F29A2E');c.beginPath();c.moveTo(-0.3,-0.45);c.quadraticCurveTo(-0.42,0.1,-0.3,0.65);c.moveTo(0.3,-0.45);c.quadraticCurveTo(0.42,0.1,0.3,0.65);c.stroke();c.beginPath();c.moveTo(-0.1,-0.5);c.lineTo(-0.06,-0.88);c.lineTo(0.14,-0.88);c.lineTo(0.1,-0.5);c.closePath();f('#5FB874');break;
 case 'yonca':dot(0,0,0,'#000');c.beginPath();c.moveTo(0,0.1);c.lineTo(0.15,0.95);c.stroke();c.beginPath();c.arc(0,-0.4,0.38,0,6.2832);f('#5FB874');c.beginPath();c.arc(-0.38,0.08,0.38,0,6.2832);f('#5FB874');c.beginPath();c.arc(0.38,0.08,0.38,0,6.2832);f('#5FB874');break;
 case 'balik':el(-0.1,0,0.65,0.4,0,'#6EC6FF');c.beginPath();c.moveTo(0.5,0);c.lineTo(0.95,-0.38);c.lineTo(0.95,0.38);c.closePath();f('#6EC6FF');dot(-0.42,-0.08,0.07,K.koyu);break;
 case 'mama':c.beginPath();c.moveTo(-0.8,-0.1);c.lineTo(0.8,-0.1);c.lineTo(0.6,0.8);c.lineTo(-0.6,0.8);c.closePath();f('#C9824A');c.beginPath();c.arc(0,-0.1,0.8,Math.PI,0);c.closePath();f('#E9A15C');dot(-0.4,-0.3,0.14,'#8A5530');dot(0,-0.5,0.14,'#8A5530');dot(0.4,-0.3,0.14,'#8A5530');dot(0,-0.15,0.12,'#8A5530');break;
 case 'tane':c.beginPath();c.moveTo(0,0.95);c.lineTo(0,-0.2);c.stroke();for(var q=0;q<3;q++){el(-0.3,0.35-q*0.4,0.2,0.1,-0.7,'#F7D358');el(0.3,0.35-q*0.4,0.2,0.1,0.7,'#F7D358');}el(0,-0.55,0.14,0.28,0,'#F7D358');break;
 case 'elma':c.beginPath();c.arc(0,0.1,0.7,0,6.2832);f('#E94B4B');c.beginPath();c.moveTo(0,-0.55);c.lineTo(0.06,-0.88);c.stroke();el(0.28,-0.72,0.22,0.1,-0.5,'#5FB874');break;
 case 'damla':c.beginPath();c.moveTo(0,-0.9);c.quadraticCurveTo(0.8,0,0.55,0.45);c.quadraticCurveTo(0.35,0.88,0,0.88);c.quadraticCurveTo(-0.35,0.88,-0.55,0.45);c.quadraticCurveTo(-0.8,0,0,-0.9);f('#6EC6FF');c.beginPath();c.arc(-0.1,0.4,0.28,2.4,3.8);c.strokeStyle='#fff';c.stroke();break;
 case 'yaprak':c.beginPath();c.moveTo(0,0.9);c.quadraticCurveTo(-1,0.2,0,-0.9);c.quadraticCurveTo(1,0.2,0,0.9);f('#5FB874');c.beginPath();c.moveTo(0,0.8);c.lineTo(0,-0.5);c.stroke();break;
 case 'can':c.beginPath();c.arc(-0.62,0.2,0.34,-1.7,1.7,true);c.stroke();c.beginPath();c.moveTo(0.3,0.05);c.lineTo(0.95,-0.5);c.lineTo(1.08,-0.35);c.lineTo(0.32,0.32);c.closePath();f('#6EC6FF');c.beginPath();c.moveTo(-0.6,-0.25);c.lineTo(0.35,-0.25);c.lineTo(0.3,0.7);c.lineTo(-0.55,0.7);c.closePath();f('#6EC6FF');el(1.05,-0.45,0.1,0.22,0.7,'#8FA3B8');break;
 case 'tohum':c.beginPath();c.moveTo(-0.55,0.88);c.quadraticCurveTo(-0.75,0,-0.25,-0.35);c.lineTo(0.25,-0.35);c.quadraticCurveTo(0.75,0,0.55,0.88);c.closePath();f('#D9B382');c.beginPath();c.rect(-0.32,-0.5,0.64,0.16);f('#C9524A');el(0,0.3,0.13,0.22,0,'#7A5230');break;
 default:break;}
 c.restore();}
function makas(c,x,y,r,o){c.save();c.translate(x,y);c.scale(r,r);c.lineCap='round';
 for(var s=-1;s<=1;s+=2){c.save();c.rotate(s*o);c.strokeStyle=K.koyu;c.lineWidth=0.36;c.beginPath();c.moveTo(-0.45,0);c.lineTo(0.95,0);c.stroke();c.strokeStyle='#D8E0E6';c.lineWidth=0.2;c.stroke();c.beginPath();c.arc(-0.72,0,0.24,0,6.2832);c.fillStyle='#E9695F';c.fill();c.lineWidth=0.1;c.strokeStyle=K.koyu;c.stroke();c.restore();}c.restore();}
function rozet(c,k,tier,x,y,r,T){var tc=TC[tier];daire(c,x,y,r,tier?tc:'#F3E7D0',K.koyu,3);if(tier){daire(c,x,y,r*0.74,'#FFF8EC',K.koyu,2);}ik(c,RIK[k],x,y-(tier?r*0.04:0),r*0.46,tier?1:0.22);
 for(var t=0;t<3;t++){var sx=x+(t-1)*r*0.42,sy=y+r*0.72;if(tier>t){yildizYol(c,sx,sy,r*0.2);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}else daire(c,sx,sy,r*0.07,'#C8B6A6');}}
function tier(k){var n=k===0?S.bud:k===1?S.su:S.has,t=0;while(t<3&&n>=TH[k][t])t++;return t;}

/* ---- durum ---- */
var P=[],snip=null,glow=[0,0,0,0],tohum=[null,null,null,null],prev=[0,0,0,0],sel='tohum',drag=null,panel=0,panelT=0,shake=0,T0=0,dd=null,info=null;
var G={hut:null,bush:[],R:[]},BR=null;
function nar(d){return !!d&&d.dikey&&d.W<520;}
function patla(x,y,tur,n){for(var i=0;i<n;i++){if(P.length>=60)P.shift();var a=Math.random()*6.28,v=40+Math.random()*80;P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,d:0.9,tur:tur,r:7+Math.random()*5,a:a});}}
function pCiz(c){for(var q=0;q<P.length;q++){var p=P[q];c.globalAlpha=Math.max(0,1-p.t/p.d);if(p.tur==='kalp'){kalpYol(c,p.x,p.y,p.r*0.9);c.fillStyle=K.pembe;c.fill();}else if(p.tur==='yildiz'){yildizYol(c,p.x,p.y,p.r*0.9);c.fillStyle=K.sari;c.fill();}else if(p.tur==='damla'){c.beginPath();c.arc(p.x,p.y,p.r*0.4,0,6.2832);c.fillStyle='#6EC6FF';c.fill();}else{c.beginPath();c.ellipse(p.x,p.y,p.r*0.7,p.r*0.35,p.a+p.t*4,0,6.2832);c.fillStyle='#5FB874';c.fill();c.lineWidth=1.5;c.strokeStyle=K.koyu;c.stroke();}}c.globalAlpha=1;}
function olay(){S.ev++;if(S.ev%4===0){var b=Math.floor(Math.random()*4);for(var i=0;i<4;i++){var k=(b+i)%4;if(S.dal[k]<3){S.dal[k]++;break;}}}yaz();}
function rozetKontrol(){for(var k=0;k<3;k++){var t=tier(k);if(t>S.rz[k]){S.rz[k]=t;shake=1.6;yaz();if(G.hut){patla(G.hut.x+G.hut.w/2,G.hut.y+20,'yildiz',8);patla(G.hut.x+G.hut.w/2,G.hut.y+20,'kalp',3);}sesDizi([5,7,9]);}}}
function geoNar(r,d){var W=d.W,H=d.H,SA=d.SA,hw=Math.min(68,r.w*0.9),hh=hw*54/68;G.hut={x:r.x+(r.w-hw)/2,y:r.y+(r.h-hh)/2,w:hw,h:hh};
 if(panel!==2){BR=null;G.bush=[];G.R=[];if(sel!=='can'&&sel!=='tohum'&&say(sel)<=0)sel='tohum';return;}
 var its=['can','tohum'],i2,iw=68,gp=6;for(i2=0;i2<TOH.length;i2++)if(say(TOH[i2])>0)its.push(TOH[i2]);for(i2=0;i2<YEM.length;i2++)if(say(YEM[i2])>0)its.push(YEM[i2]);
 var ax=SA.l+8,ax2=W-SA.r-8,per=Math.max(1,Math.floor((ax2-ax+gp)/(iw+gp))),rows=Math.ceil(its.length/per),ty=H-SA.b-8-rows*(iw+gp)+gp;
 var by0=SA.t+92,avail=ty-by0-72-16,s0=Math.max(128,Math.min(W-SA.l-SA.r-24,avail,320));BR={x:(W-s0)/2,y:by0,w:s0,h:s0};
 var bw=(W-SA.l-SA.r-16)/4;G.bush=[];for(i2=0;i2<4;i2++)G.bush.push({x:SA.l+8+bw*(i2+0.5),y:by0+s0+16+36});
 G.R=[];for(var n=0;n<its.length;n++){var row=Math.floor(n/per),cnt=Math.min(per,its.length-row*per),tw=cnt*(iw+gp)-gp,x0=(ax+ax2)/2-tw/2;G.R.push({id:its[n],x:x0+(n%per)*(iw+gp),y:ty+row*(iw+gp),w:iw,h:iw});}
 if(sel!=='can'&&sel!=='tohum'&&say(sel)<=0)sel='tohum';}
function kapatBtn(d){return {x:d.W-d.SA.r-76,y:d.SA.t+8,w:64,h:64};}
function geo(r,d){if(nar(d))return geoNar(r,d);var W=d.W,H=d.H,SA=d.SA,cx0=r.x+r.w/2,B=[],P0=18,xs=[r.x-P0,r.x+r.w+P0],ys=[r.y+r.h*0.27,r.y+r.h*0.73];
 for(var i=0;i<4;i++){var bx=Math.max(SA.l+20,Math.min(W-SA.r-20,xs[i%2]));B.push({x:bx,y:ys[Math.floor(i/2)]});}
 G.bush=B;G.hut={x:cx0-34,y:Math.max(SA.t+4,r.y-52),w:68,h:54};
 var its=['can','tohum'],i2;for(i2=0;i2<TOH.length;i2++)if(say(TOH[i2])>0)its.push(TOH[i2]);for(i2=0;i2<YEM.length;i2++)if(say(YEM[i2])>0)its.push(YEM[i2]);
 var iw=68,gp=6,Dd=d.D,ax=Dd.sepet.x+Dd.sepet.w+10,ax2=Dd.tezgah.x-10;if(ax2-ax<iw*3){ax=SA.l+4;ax2=W-SA.r-4;}
 var per=Math.max(1,Math.floor((ax2-ax+gp)/(iw+gp))),rows=Math.ceil(its.length/per),y0=H-SA.b-4-rows*(iw+gp)+gp,acx=(ax+ax2)/2;
 G.R=[];for(var n=0;n<its.length;n++){var row=Math.floor(n/per),cnt=Math.min(per,its.length-row*per),tw=cnt*(iw+gp)-gp,x0=acx-tw/2;G.R.push({id:its[n],x:x0+(n%per)*(iw+gp),y:y0+row*(iw+gp),w:iw,h:iw});}
 if(sel!=='can'&&sel!=='tohum'&&say(sel)<=0)sel='tohum';}
function bedBul(x,y){if(!info)return -1;var r=BR||info.r,w=r.w/2,h=r.h/2;if(!ic(r,x,y))return -1;return (x>=r.x+w?1:0)+(y>=r.y+h?2:0);}
function yatakRect(i){var r=BR||info.r,w=r.w/2,h=r.h/2;return {x:r.x+(i%2)*w,y:r.y+Math.floor(i/2)*h,w:w,h:h};}

/* ---- eylemler ---- */
function sula(i){var y=info.y[i],q=yatakRect(i),mx=q.x+q.w/2;patla(mx,q.y+8,'damla',6);ses(2);
 if(y.st===1){y.st=2;y.t=0;prev[i]=2;}else if(y.st===2){y.t+=2.2;}else return false;
 glow[i]=1.2;S.su++;S.suYatak[i]++;olay();patla(mx,q.y+q.h*0.4,'yildiz',3);ses(5);rozetKontrol();yaz();return true;}
function ek(i,id){var y=info.y[i];if(y.st!==0||say(id)<=0||!al(id))return false;tohum[i]=id;y.st=1;prev[i]=1;olay();ses(3);var q=yatakRect(i);patla(q.x+q.w/2,q.y+q.h/2,'yaprak',4);return true;}
function buda(k){if(snip)return false;var b=G.bush[k];if(S.dal[k]<=0){snip={i:k,t:0,prev:0};ses(4);return true;}snip={i:k,t:0,prev:S.dal[k]};S.dal[k]=0;S.bud++;patla(b.x,b.y-6,'yaprak',10);ses(8);setTimeout(ses,140,5);rozetKontrol();yaz();return true;}
function besle(id,x,y){var h=[];try{h=window.__dbg.hayvanlar;}catch(e){}for(var i=0;i<h.length;i++){var a=h[i];if(ic(a.rect,x,y,14)||Math.abs(x-a.x)+Math.abs(y-a.y)<a.rect.w*0.7){if(say(id)<=0)return true;if(!yemUygun(a.id,id)){red={id:a.id,t0:null};ses(0);return true;}if(!al(id))return true;C.kalpEkle(a.id,1);C.patla(a.x,a.y-a.rect.h*0.3,'kalp',4);patla(a.x,a.y-a.rect.h*0.3,'yildiz',8);patla(a.x,a.y-a.rect.h*0.3,'kalp',3);sesDizi([5,7,9,6]);olay();return true;}}return false;}
function uygula(id,x,y){var i=bedBul(x,y);
 if(id==='can'){if(i>=0)return sula(i);return false;}
 if(TOH.indexOf(id)>=0){if(i>=0&&ek(i,id))return true;return false;}
 if(YEM.indexOf(id)>=0)return besle(id,x,y);return false;}

function mesgul(){try{var g=window.__dbg;if(g.mini&&g.mini.acik)return true;if(g.magaza&&g.magaza.acik)return true;if(C.durum().popup)return true;}catch(e){}return false;}
function animalVar(x,y){try{var h=window.__dbg.hayvanlar;for(var i=0;i<h.length;i++)if(ic(h[i].rect,x,y))return true;}catch(e){}return false;}
function bas(x,y){if(panel===1){if(panelT>0.2){panel=0;}return true;}
 if(panel===2&&dd&&ic(kapatBtn(dd),x,y,4)){panel=0;pf();ses(1);return true;}
 if(!info||!info.gor||mesgul())return false;
 for(var i=0;i<G.R.length;i++)if(ic(G.R[i],x,y)){drag={id:G.R[i].id,sx:x,sy:y,x:x,y:y,mv:false};return true;}
 if(dd&&nar(dd)&&panel!==2){if(ic(info.r,x,y,2)){panel=2;panelT=0;ses(6);return true;}if(YEM.indexOf(sel)>=0&&besle(sel,x,y))return true;return false;}
 if(panel!==2&&ic(G.hut,x,y,4)){panel=1;panelT=0;ses(6);return true;}
 if(panel!==2&&animalVar(x,y))return false;
 var b=bedBul(x,y);
 if(b>=0){if(info.y[b].st===3&&C.hasatYatak&&C.hasatYatak(b)){ses(6);return true;}if(sel==='tohum'){if(panel===2&&info.y[b].st===0&&C.ekYatak&&C.ekYatak(b)){prev[b]=1;olay();yaz();}return panel===2;}if(uygula(sel,x,y))return true;return panel===2;}
 if(panel!==2&&YEM.indexOf(sel)>=0&&besle(sel,x,y))return true;
 for(var k=0;k<4;k++){var bs=G.bush[k];if(Math.abs(x-bs.x)<=32&&Math.abs(y-bs.y)<=32)return buda(k);}
 return panel===2;}
function mov(x,y){if(!drag)return;drag.x=x;drag.y=y;if(Math.abs(x-drag.sx)+Math.abs(y-drag.sy)>14)drag.mv=true;}
function bit(x,y){if(!drag)return;var d=drag;drag=null;if(!d.mv){sel=(sel===d.id&&d.id!=='tohum')?'tohum':d.id;ses(1);return;}sel=d.id;if(d.id==='tohum'){if(panel===2){var bb=bedBul(x,y);if(bb>=0&&info.y[bb].st===0&&C.ekYatak&&C.ekYatak(bb)){prev[bb]=1;olay();yaz();}}}else if(!(panel===2&&YEM.indexOf(d.id)>=0))uygula(d.id,x,y);}
function pf(){window.__bahcePanel=(panel===2);}
function geri(){if(panel){panel=0;pf();return true;}return false;}

/* ---- guncelle ---- */
function guncelle(dt){
 if(ykOk){var sg=ykSig2();ykZ+=dt;if(sg!==ykSig||ykZ>=4){ykSig=sg;ykZ=0;yaz();}}
 for(var i=0;i<4;i++){var y=info.y[i];if(y.st!==prev[i]){if(prev[i]===3&&y.st===0){S.has++;tohum[i]=null;olay();rozetKontrol();yaz();}else if(y.st===0)tohum[i]=null;else if(prev[i]===0&&y.st===1)olay();prev[i]=y.st;}if(glow[i]>0)glow[i]-=dt;}
 if(snip){snip.t+=dt;if(snip.t>0.55)snip=null;}if(shake>0)shake-=dt;panelT+=dt;
 for(var p=P.length-1;p>=0;p--){var a=P[p];a.t+=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=200*dt;if(a.t>=a.d)P.splice(p,1);}}

/* ---- cizim: bahce (hub kancasi, hayvanlarla ayni sira) ---- */
function bush(c,k,T){var b=G.bush[k],L=S.dal[k];if(snip&&snip.i===k&&snip.t<0.25)L=snip.prev;var x=b.x,y=b.y,sw=C.reduce?0:Math.sin(T*2+k)*1.5;c.save();c.translate(x,y+14);c.scale(0.62,0.62);c.translate(-x,-y-14);
 c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.ellipse(x,y+22,28,7,0,0,6.2832);c.fill();
 for(var j=0;j<L*2;j++){var an=-(0.25+(((j*0.83+k*0.37)%1)*2.65)),sx=x+Math.cos(an)*20,sy=y+Math.sin(an)*14,ln=10+8*L+(j%3)*4,ex=sx+Math.cos(an)*ln+sw,ey=sy+Math.sin(an)*ln;
  c.lineCap='round';c.strokeStyle=K.koyu;c.lineWidth=7;c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.stroke();c.strokeStyle='#8A5E3A';c.lineWidth=4;c.stroke();daire(c,ex,ey,5.5,'#5FB874',K.koyu,2);}
 yuvarlak(c,x-25,y-18,50,40,15,'#4FA66A',K.koyu,3);c.fillStyle='#6CC27F';c.beginPath();c.ellipse(x-6,y-8,13,6,-0.2,0,6.2832);c.fill();
 if(L===0){daire(c,x-9,y+2,4,'#FFD166',K.koyu,1.5);daire(c,x+9,y-5,4,'#FF8FA3',K.koyu,1.5);daire(c,x+5,y+9,3.5,'#fff',K.koyu,1.5);}
 else{makas(c,x,y-30-(C.reduce?0:Math.abs(Math.sin(T*4+k))*5),12,0.3);}
 if(snip&&snip.i===k)makas(c,x+Math.sin(snip.t*20)*4,y-8,20,0.08+Math.abs(Math.sin(snip.t*22))*0.55);c.restore();}
function kulube(c,T){var h=G.hut,cx0=h.x+h.w/2,rot=shake>0&&!C.reduce?Math.sin(T*30)*0.05:0;c.save();c.translate(cx0,h.y+h.h);c.rotate(rot);c.translate(-cx0,-(h.y+h.h));
 yuvarlak(c,h.x+6,h.y+20,h.w-12,h.h-20,6,'#E9B872',K.koyu,3);c.beginPath();c.moveTo(h.x-4,h.y+24);c.lineTo(cx0,h.y);c.lineTo(h.x+h.w+4,h.y+24);c.closePath();c.fillStyle='#C9524A';c.fill();c.lineWidth=3;c.lineJoin='round';c.strokeStyle=K.koyu;c.stroke();
 for(var k=0;k<3;k++){var t=S.rz[k],sx=h.x+15+k*19,sy=h.y+h.h-15;if(t>0){daire(c,sx,sy,9,TC[t],K.koyu,2);ik(c,RIK[k],sx,sy,5.5);}else daire(c,sx,sy,8,'#F3E3C3','#C9A878',2);}
 if(shake>0)for(var q=0;q<3;q++){yildizYol(c,h.x+8+q*32,h.y+4+Math.sin(T*8+q)*4,7);c.fillStyle=K.sari;c.fill();}
 c.restore();}
var FL=['#FF8FA3','#FFD166','#fff','#B79CFF','#6EC6FF'];
function isaret(c,r){var o=false;for(var q=0;q<4;q++)if(info.y[q].st===3)o=true;if(o)daire(c,r.x+r.w-8,r.y+8,9,K.sari,K.koyu,2);}
function bahceKanca(c,T,r,Y,yeni){if(!info){info=C.bahce();}geriYukle();var d=C.durum();dd=d;geo(r,d);
 if(nar(d)){yuvarlak(c,r.x,r.y,r.w,r.h,18,'#8FD694','#5FB874',3);kulube(c,T);isaret(c,r);return true;}
 return bedler(c,T,r,Y,yeni);}
function bedler(c,T,r,Y,yeni,hub){
 if(!hub){var d=dd;var lx=Math.max(d.SA.l+2,r.x-24),lr=Math.min(d.W-d.SA.r-2,r.x+r.w+24),ly=Math.max(d.SA.t+2,r.y-56);
 yuvarlak(c,lx,ly,lr-lx,r.y+r.h+16-ly,28,'#8FD694','#5FB874',3);
 for(var f=0;f<16;f++){var u=((f*53)%97)/97,v=((f*31)%89)/89,fx,fy;if(f%4===0){fx=lx+14+u*(lr-lx-28);fy=r.y+r.h+4+v*8;}else if(f%4===1){fx=lx+10+u*Math.max(4,r.x-lx-18);fy=r.y+v*r.h;}else if(f%4===2){fx=r.x+r.w+8+u*Math.max(4,lr-r.x-r.w-18);fy=r.y+v*r.h;}else{fx=lx+14+u*(lr-lx-28);fy=ly+10+v*(r.y-ly-12);}
  var sw=C.reduce?0:Math.sin(T*2+f)*1.5;c.fillStyle=FL[f%5];for(var pt=0;pt<5;pt++){c.beginPath();c.arc(fx+sw+Math.cos(pt*1.2566)*4.5,fy+Math.sin(pt*1.2566)*4.5,3.2,0,6.2832);c.fill();}daire(c,fx+sw,fy,2.8,'#FFD166');}
 kulube(c,T);
 }
 yuvarlak(c,r.x-4,r.y-4,r.w+8,r.h+8,12,'#B98A55',K.koyu,3);
 for(var i=0;i<4;i++){var q=yatakRect(i),y=Y[i],mx=q.x+q.w/2,my=q.y+q.h/2,iw=q.w-12,ih=q.h-12;
  yuvarlak(c,q.x+3,q.y+3,q.w-6,q.h-6,10,'#C79A63',K.koyu,3);yuvarlak(c,q.x+9,q.y+9,iw-0,ih-0,7,y.st===2&&glow[i]>0?'#5E3C22':'#4A2F1D',null);
  c.lineCap='round';for(var fr=0;fr<4;fr++){var fy2=q.y+16+fr*(ih-16)/3.4;c.strokeStyle='#33200F';c.lineWidth=3.5;c.beginPath();c.moveTo(q.x+16,fy2);c.quadraticCurveTo(mx,fy2+(fr%2?4:-4),q.x+q.w-16,fy2);c.stroke();c.strokeStyle='#6A442A';c.lineWidth=1.6;c.beginPath();c.moveTo(q.x+18,fy2-3.5);c.quadraticCurveTo(mx,fy2-3.5+(fr%2?4:-4),q.x+q.w-18,fy2-3.5);c.stroke();}
  daire(c,q.x+8,q.y+8,2.5,'#8A6238');daire(c,q.x+q.w-8,q.y+8,2.5,'#8A6238');daire(c,q.x+8,q.y+q.h-8,2.5,'#8A6238');daire(c,q.x+q.w-8,q.y+q.h-8,2.5,'#8A6238');
  var bs=Math.min(q.w,q.h),pl=C.reduce?0:Math.sin(T*4+i);
  if(y.st===0){ik(c,'tohum',mx,my,bs*0.26,0.85);if(sel!=='tohum'&&sel!=='can'&&TOH.indexOf(sel)>=0)ik(c,sel,mx+bs*0.2,my-bs*0.18,bs*0.15+pl);}
  else if(y.st===1){c.fillStyle='#6B4630';c.beginPath();c.ellipse(mx,my+bs*0.1,bs*0.25,bs*0.1,0,0,6.2832);c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();ik(c,'damla',mx,my-bs*0.18,bs*(sel==='can'?0.19+0.02*pl:0.15),0.95);}
  else if(y.st===2){var gr=Math.min(1,y.t/6),hh=bs*(0.1+gr*0.34),by=my+bs*0.2;c.strokeStyle=K.koyu;c.lineWidth=7;c.beginPath();c.moveTo(mx,by);c.lineTo(mx,by-hh);c.stroke();c.strokeStyle=K.yesil;c.lineWidth=4;c.stroke();
   var ls=bs*(0.1+gr*0.1);c.beginPath();c.ellipse(mx-ls*0.9,by-hh*0.7,ls,ls*0.45,-0.5,0,6.2832);c.fillStyle='#5FB874';c.fill();c.lineWidth=2;c.stroke();c.beginPath();c.ellipse(mx+ls*0.9,by-hh,ls,ls*0.45,0.5,0,6.2832);c.fill();c.stroke();
   if(glow[i]>0){var ga=Math.min(1,glow[i]);c.globalAlpha=ga;for(var sp=0;sp<4;sp++){yildizYol(c,mx+Math.cos(T*4+sp*1.57)*bs*0.28,by-hh*0.6+Math.sin(T*4+sp*1.57)*bs*0.2,6+sp%2*2);c.fillStyle='#fff';c.fill();c.lineWidth=2;c.strokeStyle=K.sari;c.stroke();}c.globalAlpha=1;}}
  else{ik(c,tohum[i]||'havuc',mx,my+(C.reduce?0:pl*3),bs*0.34);}}
 if(yeni>0){c.strokeStyle=K.sari;c.lineWidth=5;c.strokeRect(r.x-6,r.y-6,r.w+12,r.h+12);}
 for(var k=0;k<4;k++)bush(c,k,T);
 return true;}

/* ---- cizim: arac cubugu, surukleme, rozet paneli (ek) ---- */
function ciz(c,T){var d=C.durum();if(d.mod!=='hub'){T0=T;drag=null;panel=0;pf();return;}pf();var dt=Math.min(0.05,Math.max(0,T-T0));T0=T;info=C.bahce();geriYukle();if(!info.gor)return;if(!dd)dd=d;guncelle(dt);
 if(nar(d)&&panel===2&&BR){c.fillStyle='rgba(40,30,20,.55)';c.fillRect(0,0,d.W,d.H);c.fillStyle='#BDE9C0';c.fillRect(0,0,d.W,d.H);yuvarlak(c,BR.x-14,BR.y-14,BR.w+28,BR.h+28,22,'#8FD694','#5FB874',3);bedler(c,T,BR,info.y,0,true);var kb=kapatBtn(d);daire(c,kb.x+32,kb.y+32,30,'#E9695F',K.koyu,3);c.strokeStyle='#fff';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(kb.x+22,kb.y+22);c.lineTo(kb.x+42,kb.y+42);c.moveTo(kb.x+42,kb.y+22);c.lineTo(kb.x+22,kb.y+42);c.stroke();}
 if(!mesgul()||panel){for(var n=0;n<G.R.length;n++){var rr=G.R[n],on=sel===rr.id;yuvarlak(c,rr.x,rr.y,rr.w,rr.h,16,on?'#FFF3C4':K.krem,on?K.sari:K.koyu,on?6:3);
  var cn=(rr.id==='can'||rr.id==='tohum')?0:say(rr.id);ik(c,rr.id,rr.x+rr.w/2,rr.y+rr.h/2-(cn?3:0),rr.w*0.3);for(var j=0;j<Math.min(cn,5);j++)daire(c,rr.x+rr.w/2+(j-(Math.min(cn,5)-1)/2)*9,rr.y+rr.h-9,3.4,K.sari,K.koyu,1);}}
 pCiz(c);
 if(drag&&drag.mv)ik(c,drag.id,drag.x,drag.y-8,34,0.95);
 if(panel===1){var W=d.W,H=d.H,SA=d.SA;c.fillStyle='rgba(40,30,20,.45)';c.fillRect(0,0,W,H);var cw=Math.min(W-SA.l-SA.r-16,430),ch=Math.min(H-SA.t-SA.b-16,330),x0=(W-cw)/2,y0=SA.t+(H-SA.t-SA.b-ch)/2;
  yuvarlak(c,x0,y0,cw,ch,24,'#E9B872',K.koyu,4);yuvarlak(c,x0+10,y0+10,cw-20,ch-20,18,'#FFF3DC',null);
  var rowH=(ch-80)/3,br=Math.max(24,Math.min(36,rowH/2-4,cw/8));
  for(var k=0;k<3;k++){var ry=y0+60+rowH*(k+0.5)+10;ik(c,RIK[k],x0+cw*0.14,ry,br*0.9);for(var t=0;t<3;t++)rozet(c,k,S.rz[k]>t?t+1:0,x0+cw*(0.34+t*0.23),ry-4,br,T);}
  var cb={x:x0+cw-58,y:y0-6,w:64,h:64};daire(c,cb.x+32,cb.y+32,30,'#E9695F',K.koyu,3);c.strokeStyle='#fff';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(cb.x+22,cb.y+22);c.lineTo(cb.x+42,cb.y+42);c.moveTo(cb.x+42,cb.y+22);c.lineTo(cb.x+22,cb.y+42);c.stroke();}}

C.bahceKanca(bahceKanca);
if(C.tepkiKanca)C.tepkiKanca(function(h,T){if(!red||h.d.id!==red.id)return null;if(red.t0===null)red.t0=T;var u=(T-red.t0)/0.7;if(u>=1){red=null;return null;}var f=1-u;return {dx:Math.sin(u*30)*h.s*0.04*f,dy:0,rot:Math.sin(u*30)*0.12*f,sx:1,sy:1,gizli:false};});
C.ek({bas:bas,mov:mov,bit:bit,ciz:ciz,geri:geri});
C.ekDbg('bahce',function(){if(!info)info=C.bahce();geriYukle();var i=info,h={};TOH.concat(YEM).forEach(function(id){h[id]=say(id);});
 return {dallar:S.dal.slice(),sulanan:{toplam:S.su,yatak:S.suYatak.slice()},rozetler:{budama:S.bud,sulama:S.su,hasat:S.has,seviye:S.rz.slice()},olay:S.ev,
  yataklar:i.y.map(function(y,k){return {st:y.st,t:+y.t.toFixed(1),tohum:tohum[k],rect:rc(yatakRect(k))};}),hediyeTohum:{cilek:h.cilek,misir:h.misir,kabak:h.kabak},hediyeYem:{yonca:h.yonca,balik:h.balik,mama:h.mama,elma:h.elma,tane:h.tane},yemUygun:yemUygun,uygunluk:UYG,
  secili:sel,panel:!!panel,panelNo:panel,dar:!!(dd&&nar(dd)),kapat:dd?rc(kapatBtn(dd)):null,kulube:rc(G.hut),kulubeHit:info?rc(info.r):null,calilar:G.bush.map(function(b){return {x:Math.round(b.x),y:Math.round(b.y)};}),tepsi:G.R.map(function(r){return {id:r.id,x:Math.round(r.x),y:Math.round(r.y),w:r.w,h:r.h};}),parcacik:P.length,bahce:rc(i.r)};});
})();
