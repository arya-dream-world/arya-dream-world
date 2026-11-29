/* Ciftlik G3: gercekci hacimli hayvanlar (bagli degil). Gerek: ../grafik-kit.js (window.GK).
   window.CiftlikG3.ciz(id,c,mod): 300x300 kutuda, eski ciz(c) ile ayni konum/olcek. mod: normal|mutlu|yuru. */
(function(){
'use strict';
var G=window.GK;if(!G)return;
var KO='#3A2F3F',DPR=2;
function el(c,x,y,rx,ry,r,rot,k){G.elips(c,x,y,rx,ry,r,rot);if(k!==0)G.kenar(c,x,y,rx,ry,'rgba(255,246,222,0.45)',rot);}
function bacak(c,x,y,w,h,r,sal,on){c.save();c.translate(x,y);c.rotate(sal*0.12);
 c.beginPath();c.moveTo(-w/2,0);c.lineTo(-w/2+2,h-6);c.quadraticCurveTo(0,h+6,w/2-2,h-6);c.lineTo(w/2,0);c.closePath();
 var g=c.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,G.acik(r,0.3));g.addColorStop(0.55,r);g.addColorStop(1,G.koyu(r,on?0.3:0.5));c.fillStyle=g;c.fill();c.restore();}
function toynak(c,x,y,w,r){el(c,x,y,w/2,6,r,0,0);}
function goz(c,x,y,r,m){
 if(m==='mutlu'){c.beginPath();c.arc(x,y+r*0.4,r*0.95,3.4,6.02);c.lineWidth=3.2;c.lineCap='round';c.strokeStyle=KO;c.stroke();return;}
 c.beginPath();c.ellipse(x,y,r,r*1.12,0,0,6.2832);c.fillStyle='#fff';c.fill();
 c.beginPath();c.ellipse(x-r*0.1,y+r*0.08,r*0.68,r*0.78,0,0,6.2832);c.fillStyle=KO;c.fill();
 c.beginPath();c.arc(x+r*0.14,y-r*0.3,r*0.27,0,6.2832);c.fillStyle='#fff';c.fill();}
function yanak(c,x,y){c.globalAlpha=0.5;G.elips(c,x,y,8,5,'#FF8FA3');c.globalAlpha=1;}
function gulus(c,x,y,w,m){c.lineCap='round';c.lineWidth=3;c.strokeStyle=KO;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-w*0.5,y+(m==='mutlu'?w*0.9:w*0.3),x-w,y);c.stroke();}
function yol(c,a,b,d,e,f,g,col){c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(d,e,f,g);c.closePath();c.fillStyle=col;c.fill();}
function kuy(c,x,y,x2,y2,w,r){c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2-14,(y+y2)/2-20,x2,y2);c.lineWidth=w;c.strokeStyle=r;c.stroke();}
function yuvarlak(c,x,y,w,h,rd,r){c.beginPath();c.moveTo(x+rd,y);c.arcTo(x+w,y,x+w,y+h,rd);c.arcTo(x+w,y+h,x,y+h,rd);c.arcTo(x,y+h,x,y,rd);c.arcTo(x,y,x+w,y,rd);c.closePath();c.fillStyle=r;c.fill();}

function inek(c,m){var s=m==='yuru'?1:0,K='#FFF8EC',L='#3D3D3D';
 G.temas(c,146,262,112,13,0.4);
 kuy(c,62,128,46,196,6,L);el(c,46,200,9,12,L,0,0);
 bacak(c,96,180,26,76,K,-s,0);bacak(c,178,180,26,76,K,s,0);toynak(c,96,258,26,L);toynak(c,178,258,26,L);
 el(c,140,150,102,68,K);
 c.save();c.beginPath();c.ellipse(140,150,100,66,0,0,6.2832);c.clip();el(c,100,128,32,28,L,0,0);el(c,170,172,28,24,L,0,0);el(c,202,120,22,20,L,0,0);c.restore();
 bacak(c,76,184,28,74,'#F2E8D6',s,1);bacak(c,198,184,28,74,'#F2E8D6',-s,1);toynak(c,76,258,28,L);toynak(c,198,258,28,L);
 el(c,208,94,24,14,'#C8B6A6',0.3);el(c,266,94,24,14,'#C8B6A6',-0.3);
 yol(c,222,72,228,44,242,66,'#E8DCC4');yol(c,248,66,260,44,266,70,'#E8DCC4');
 el(c,238,112,52,50,K);el(c,222,100,16,14,L,0,0);
 el(c,238,142,34,24,'#FF9DAF');G.elips(c,228,142,4.5,6,'#C75C74');G.elips(c,248,142,4.5,6,'#C75C74');
 goz(c,222,102,8,m);goz(c,256,102,8,m);}

function tavuk(c,m){var s=m==='yuru'?1:0,B='#FFD166',R='#E0A030';
 G.temas(c,150,264,70,10,0.4);
 c.lineCap='round';c.strokeStyle=R;c.lineWidth=7;c.beginPath();c.moveTo(130,224);c.lineTo(126+s*6,260);c.moveTo(168,224);c.lineTo(172-s*6,260);c.stroke();
 c.lineWidth=5;c.beginPath();c.moveTo(110,264);c.lineTo(126+s*6,260);c.lineTo(142,266);c.moveTo(158,266);c.lineTo(172-s*6,260);c.lineTo(188,264);c.stroke();
 yol(c,62,130,20,104,34,166,'#FFB84A');yol(c,62,164,16,152,32,204,'#F2A23A');
 el(c,152,172,86,68,B);el(c,134,178,42,28,G.koyu(B,0.12),-0.3);
 el(c,212,112,46,44,B);
 [[196,64,12],[214,56,13],[232,64,11]].forEach(function(p){el(c,p[0],p[1],p[2],p[2]+2,'#FF6A78');});
 yol(c,248,106,288,120,248,134,'#F0A030');yol(c,248,112,276,120,248,126,'#FFC060');
 el(c,236,142,8,14,'#FF6A78',0,0);
 goz(c,224,102,8,m);}

function ari(c,m){var s=m==='yuru'?Math.sin(1.2)*4:0,B='#FFD166',L='#3D3D3D';
 G.temas(c,150,236,70,9,0.3);
 c.globalAlpha=0.85;el(c,112,90+s,52,32,'#E8F4F8',-0.4);el(c,176,86-s,52,32,'#E8F4F8',0.4);c.globalAlpha=1;
 el(c,152,170,90,68,B);
 c.save();c.beginPath();c.ellipse(152,170,88,66,0,0,6.2832);c.clip();G.elips(c,132,170,12,90,L);G.elips(c,178,170,12,90,L);c.restore();
 yol(c,236,170,278,170,236,182,L);
 el(c,72,160,42,40,B);goz(c,60,152,9,m);goz(c,86,152,9,m);
 gulus(c,86,174,16,m==='yuru'?'normal':'mutlu');
 c.strokeStyle=L;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(56,122);c.quadraticCurveTo(44,94,30,98);c.moveTo(88,122);c.quadraticCurveTo(100,94,114,98);c.stroke();}

function domuz(c,m){var s=m==='yuru'?1:0,P='#FF8FA3',D='#E8738A';
 G.temas(c,142,262,106,12,0.4);
 bacak(c,86,186,30,70,D,-s,0);bacak(c,190,186,30,70,D,s,0);
 c.strokeStyle=P;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(48,140);c.bezierCurveTo(22,128,26,164,44,156);c.bezierCurveTo(32,150,40,144,46,150);c.stroke();
 el(c,140,150,100,72,P);
 bacak(c,104,190,30,70,P,s,1);bacak(c,172,190,30,70,P,-s,1);toynak(c,86,258,28,'#8A4A5A');toynak(c,190,258,28,'#8A4A5A');toynak(c,104,258,28,'#8A4A5A');toynak(c,172,258,28,'#8A4A5A');
 yol(c,200,78,214,42,236,80,P);yol(c,214,72,220,56,230,76,'#FFB3C1');
 el(c,236,118,50,48,P);
 el(c,270,130,26,22,'#FFB3C1');G.elips(c,262,130,4,6,'#B04A60');G.elips(c,278,130,4,6,'#B04A60');
 goz(c,230,106,8,m);yanak(c,222,132);}

function kopek(c,m){var s=m==='yuru'?1:0,T='#D9A066',KO2='#8A5A33',KR='#FFE9C7';
 G.temas(c,138,262,100,12,0.4);
 kuy(c,62,138,44,70,13,KO2);
 bacak(c,92,188,28,72,'#B98650',-s,0);bacak(c,184,188,28,72,'#B98650',s,0);
 el(c,140,150,90,58,T);el(c,150,174,52,24,KR,0,0);
 bacak(c,112,188,28,72,T,s,1);bacak(c,164,188,28,72,T,-s,1);el(c,112,258,16,8,KR,0,0);el(c,164,258,16,8,KR,0,0);
 yuvarlak(c,166,110,24,60,8,'#E9695F');el(c,196,184,10,10,'#FFD166');
 c.save();c.translate(256,88);c.rotate(-0.3);el(c,0,26,16,34,KO2);c.restore();
 el(c,228,114,50,48,T);
 el(c,266,136,38,26,KR);el(c,296,126,13,10,KO);G.elips(c,292,122,4,2.6,'rgba(255,255,255,.6)');
 c.strokeStyle=KO;c.lineWidth=3;c.beginPath();c.moveTo(284,138);c.quadraticCurveTo(272,154,254,146);c.stroke();el(c,268,154,9,12,'#FF8FA3',0,0);
 c.save();c.translate(200,92);c.rotate(0.28);el(c,0,30,18,40,KO2);c.restore();
 goz(c,240,102,9,m);}

function kedi(c,m){var s=m==='yuru'?1:0,B='#B79CFF',P='#FF8FA3';
 G.temas(c,150,258,86,11,0.4);
 c.lineCap='round';c.strokeStyle=B;c.lineWidth=15;c.beginPath();c.moveTo(70,190);c.bezierCurveTo(20,200,20,120,60,120);c.stroke();
 c.strokeStyle=G.koyu(B,0.25);c.lineWidth=5;c.beginPath();c.moveTo(66,194);c.bezierCurveTo(24,202,22,130,58,126);c.stroke();
 el(c,150,190,78,62,B);bacak(c,132,222,26,40,B,s,1);bacak(c,176,222,26,40,B,-s,1);
 yol(c,148,62,158,18,186,52,B);yol(c,160,54,168,34,180,52,P);
 yol(c,212,62,244,18,256,62,B);yol(c,222,54,240,34,248,54,P);
 el(c,204,102,52,48,B);
 c.save();c.beginPath();c.ellipse(204,102,50,46,0,0,6.2832);c.clip();c.strokeStyle=G.koyu(B,0.3);c.lineWidth=3;for(var i=0;i<3;i++){c.beginPath();c.moveTo(196+i*8,54);c.lineTo(198+i*8,70);c.stroke();}c.restore();
 goz(c,188,94,8,m);goz(c,220,94,8,m);el(c,204,110,6,4.5,P,0,0);
 c.strokeStyle=KO;c.lineWidth=2.2;c.beginPath();c.moveTo(196,116);c.quadraticCurveTo(204,124,212,116);c.moveTo(176,108);c.lineTo(150,102);c.moveTo(176,116);c.lineTo(150,120);c.moveTo(232,108);c.lineTo(258,102);c.moveTo(232,116);c.lineTo(258,120);c.stroke();}

function tavsan(c,m){var s=m==='yuru'?1:0,B='#E8F4F8',P='#FF8FA3';
 G.temas(c,138,262,80,11,0.4);
 el(c,110,60,21,66,B,-0.05);el(c,110,68,10,46,P,-0.05,0);el(c,172,60,21,66,B,0.05);el(c,172,68,10,46,P,0.05,0);
 el(c,130,206,66,52,B);el(c,66,214,17,17,'#FFF8EC');
 yuvarlak(c,110,236+s*2,44,26,12,G.koyu(B,0.12));yuvarlak(c,138,236-s*2,44,26,12,B);
 el(c,150,140,54,50,B);
 goz(c,132,132,9,m);goz(c,168,132,9,m);el(c,150,150,7,5,P,0,0);
 c.strokeStyle=KO;c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(150,156);c.lineTo(150,162);c.moveTo(150,162);c.quadraticCurveTo(140,172,134,165);c.moveTo(150,162);c.quadraticCurveTo(160,172,166,165);c.stroke();
 yanak(c,120,152);yanak(c,180,152);}

function koyun(c,m){var s=m==='yuru'?1:0,W='#F4F6F2',L='#3D3D3D';
 G.temas(c,146,262,100,12,0.4);
 bacak(c,92,196,22,62,L,-s,0);bacak(c,196,196,22,62,L,s,0);
 [[88,174,42],[110,150,54],[170,142,58],[140,178,54],[196,172,46],[130,128,40]].forEach(function(p){el(c,p[0],p[1],p[2],p[2],W);});
 bacak(c,114,198,22,62,'#555',s,1);bacak(c,172,198,22,62,'#555',-s,1);
 el(c,226,110,24,13,'#4A4A4A',0.3,0);el(c,278,110,24,13,'#4A4A4A',-0.3,0);
 el(c,252,126,35,40,'#4A4A4A');
 goz(c,240,118,7,m);goz(c,264,118,7,m);el(c,252,138,5,4,'#FF8FA3',0,0);
 el(c,252,78,26,22,W);el(c,240,86,12,12,W,0,0);el(c,264,86,12,12,W,0,0);}

function ordek(c,m){var s=m==='yuru'?1:0,Y='#FFD166',O='#F0A030';
 el(c,150,232,112,34,'#6EC6FF',0,0);el(c,150,228,94,22,'#9ADCFF',0,0);
 el(c,142+s*3,172,78,54,Y);el(c,124,176,40,26,'#F2BF4A',-0.2);
 yol(c,66,150,30,126,64,180,'#F2BF4A');
 el(c,208,110,42,42,Y);
 el(c,248,124,28,13,O,0.1);el(c,248,130,24,6,'#FFC060',0,0);
 goz(c,216,100,8,m);yanak(c,220,122);}

function keci(c,m){var s=m==='yuru'?1:0,K='#FFF8EC',L='#3D3D3D';
 G.temas(c,142,262,92,11,0.4);
 bacak(c,92,200,20,60,'#EFE4D0',-s,0);bacak(c,188,200,20,60,'#EFE4D0',s,0);
 c.strokeStyle=L;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(60,168);c.quadraticCurveTo(40,150,52,132);c.stroke();
 el(c,130,176,82,50,K);
 bacak(c,110,204,20,58,K,s,1);bacak(c,168,204,20,58,K,-s,1);toynak(c,92,260,20,L);toynak(c,110,260,20,L);toynak(c,168,260,20,L);toynak(c,188,260,20,L);
 [[232,96,-1],[256,96,-1]].forEach(function(h,i){var g=c.createLinearGradient(h[0],96,h[0]-26,56);g.addColorStop(0,'#CDBA98');g.addColorStop(1,'#6B6354');c.fillStyle=g;c.beginPath();c.moveTo(h[0]-7,h[1]+2);c.quadraticCurveTo(h[0]-12,h[1]-30,h[0]-30-i*2,h[1]-40);c.quadraticCurveTo(h[0]-14,h[1]-22,h[0]+5,h[1]+2);c.closePath();c.fill();});
 el(c,214,124,13,24,K,1.1);el(c,272,124,13,24,K,-1.1);
 el(c,242,120,40,44,K);
 goz(c,230,112,7,m);goz(c,254,112,7,m);el(c,238,134,4,3,KO,0,0);el(c,248,134,4,3,KO,0,0);
 yol(c,236,150,242,180,248,150,'#fff');}

var CIZ={inek:inek,tavuk:tavuk,ari:ari,domuz:domuz,kopek:kopek,kedi:kedi,tavsan:tavsan,keci:keci,koyun:koyun,ordek:ordek};
window.CiftlikG3={ids:Object.keys(CIZ),ciz:function(id,c,mod){
 if(!CIZ[id])return false;
 mod=(mod==='mutlu'||mod==='yuru')?mod:'normal';
 var cv=G.sprite('cg3|'+id+'|'+mod,300,300,DPR,function(q){q.lineJoin='round';q.lineCap='round';CIZ[id](q,mod);});
 c.drawImage(cv,0,0,300,300);return true;}};
})();
