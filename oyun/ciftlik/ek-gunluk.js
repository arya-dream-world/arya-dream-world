/* Ciftlik ek: gunluk gizli surpriz + surpriz albumu + koyun/ordek/keci yikama (popup).
   CIFTLIK cercevesine CIFTLIK.ek(...) ile baglanir. Canvas, dis varlik yok. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C||!C.ek)return;
var KIT=C.kit,K=KIT.K,elips=KIT.elips,daire=KIT.daire,yuvarlak=KIT.yuvarlak,yol=KIT.yol,goz=KIT.goz,yildizYol=KIT.yildizYol,kalpYol=KIT.kalpYol;
var KEY='adw.ciftlik.surpriz',YIKA={koyun:1,ordek:1,keci:1},NS=6;
function rnd(a){return Math.floor(Math.random()*a);}
/* ---------- yaratiklar (merkez 0,0; yaricap ~30) ---------- */
function dn(c,pts,f){yol(c,pts);c.fillStyle=f;c.fill();c.lineWidth=2.5;c.strokeStyle=K.koyu;c.lineJoin='round';c.stroke();}
function cicek(c,x,y,r,f){for(var i=0;i<5;i++){var a=i*1.2566;daire(c,x+Math.cos(a)*r*0.8,y+Math.sin(a)*r*0.8,r*0.6,f,K.koyu,2);}daire(c,x,y,r*0.5,K.sari,K.koyu,2);}
var CR=[
{id:'kirpi',ciz:function(c){var i;for(i=0;i<9;i++){var a=-3.0+i*0.32;dn(c,[Math.cos(a)*14-4,Math.sin(a)*10+4,Math.cos(a)*30-4,Math.sin(a)*22+2,Math.cos(a+0.3)*14-4,Math.sin(a+0.3)*10+4],'#6B4527');}
 elips(c,-4,6,22,15,'#8A5E3A',K.koyu,3);elips(c,14,9,12,9,'#F2D2A9',K.koyu,3);daire(c,24,9,3,K.koyu);goz(c,15,4,2.8);elips(c,-2,22,16,3,'rgba(0,0,0,.12)');}},
{id:'kaplumbaga',ciz:function(c){yuvarlak(c,-14,10,8,10,3,'#A8D88F',K.koyu,2.5);yuvarlak(c,8,10,8,10,3,'#A8D88F',K.koyu,2.5);daire(c,24,2,8,'#A8D88F',K.koyu,3);goz(c,27,0,2.6);
 c.beginPath();c.ellipse(0,4,23,16,0,Math.PI,0);c.closePath();c.fillStyle='#5FB874';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();
 c.strokeStyle='#3F8F55';c.lineWidth=2;c.beginPath();c.moveTo(-8,-10);c.lineTo(-4,4);c.moveTo(8,-10);c.lineTo(4,4);c.moveTo(-14,-2);c.lineTo(14,-2);c.stroke();}},
{id:'ugurBocegi',ciz:function(c){c.strokeStyle=K.koyu;c.lineWidth=2.5;c.beginPath();c.moveTo(-4,-18);c.quadraticCurveTo(-8,-28,-14,-26);c.moveTo(4,-18);c.quadraticCurveTo(8,-28,14,-26);c.stroke();
 daire(c,0,-16,8,K.koyu);daire(c,0,2,19,'#E94B4B',K.koyu,3);c.beginPath();c.moveTo(0,-16);c.lineTo(0,21);c.stroke();daire(c,-9,-3,3.4,K.koyu);daire(c,9,-3,3.4,K.koyu);daire(c,-9,9,3,K.koyu);daire(c,9,9,3,K.koyu);}},
{id:'sincap',ciz:function(c){elips(c,-18,-2,9,18,'#E0A15A',K.koyu,3);elips(c,-3,8,13,17,'#C9803B',K.koyu,3);daire(c,4,-10,11,'#C9803B',K.koyu,3);dn(c,[-2,-18,0,-28,6,-19],'#C9803B');dn(c,[8,-19,13,-27,14,-16],'#C9803B');
 daire(c,8,-11,2.6,K.koyu);daire(c,13,-6,2.2,K.koyu);elips(c,8,10,8,9,'#F2D2A9');daire(c,12,15,5,'#8A5E3A',K.koyu,2);}},
{id:'baykus',ciz:function(c){dn(c,[-12,-16,-14,-28,-5,-20],'#9C7A5B');dn(c,[12,-16,14,-28,5,-20],'#9C7A5B');elips(c,0,4,19,23,'#9C7A5B',K.koyu,3);elips(c,0,10,11,14,'#E8D5B7');
 daire(c,-9,-6,8,'#fff',K.koyu,3);daire(c,9,-6,8,'#fff',K.koyu,3);goz(c,-9,-6,4.2);goz(c,9,-6,4.2);dn(c,[-3,0,3,0,0,6],K.sari);c.strokeStyle='#7B5A3E';c.lineWidth=2;c.beginPath();c.moveTo(-5,14);c.lineTo(0,18);c.lineTo(5,14);c.stroke();}},
{id:'kurbaga',ciz:function(c){elips(c,0,8,23,16,'#6BC46D',K.koyu,3);elips(c,0,13,13,8,'#B7E8A8');daire(c,-12,-8,8,'#6BC46D',K.koyu,3);daire(c,12,-8,8,'#6BC46D',K.koyu,3);goz(c,-12,-9,4.2);goz(c,12,-9,4.2);
 c.strokeStyle=K.koyu;c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.arc(0,4,10,0.25,2.9);c.stroke();}},
{id:'kelebek',ciz:function(c){elips(c,-13,-8,13,15,K.pembe,K.koyu,3);elips(c,13,-8,13,15,K.pembe,K.koyu,3);elips(c,-10,11,9,11,K.mor,K.koyu,3);elips(c,10,11,9,11,K.mor,K.koyu,3);daire(c,-13,-9,4.5,'#fff');daire(c,13,-9,4.5,'#fff');
 elips(c,0,0,3.4,16,K.koyu);c.strokeStyle=K.koyu;c.lineWidth=2;c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(-4,-24,-9,-24);c.moveTo(0,-14);c.quadraticCurveTo(4,-24,9,-24);c.stroke();}},
{id:'cicek',ciz:function(c){c.strokeStyle='#3F8F55';c.lineWidth=3.5;c.lineCap='round';c.beginPath();c.moveTo(-10,-8);c.lineTo(0,18);c.moveTo(10,-12);c.lineTo(0,18);c.moveTo(0,-14);c.lineTo(0,18);c.stroke();
 cicek(c,-11,-12,7,K.pembe);cicek(c,11,-15,7,K.mor);cicek(c,0,-20,7,K.sari);dn(c,[-14,14,14,14,10,28,-10,28],'#E9695F');}},
{id:'tas',ciz:function(c){dn(c,[0,-26,18,-12,14,14,0,26,-14,14,-18,-12],K.mor);dn(c,[0,-26,18,-12,0,-4,-18,-12],'#D6C6FF');c.strokeStyle=K.koyu;c.lineWidth=2;c.beginPath();c.moveTo(0,-4);c.lineTo(0,26);c.moveTo(0,-4);c.lineTo(14,14);c.moveTo(0,-4);c.lineTo(-14,14);c.stroke();yildizYol(c,-8,-14,5);c.fillStyle='#fff';c.fill();}},
{id:'salyangoz',ciz:function(c){yuvarlak(c,-26,8,46,12,6,'#C8D9A3',K.koyu,3);c.strokeStyle=K.koyu;c.lineWidth=2.5;c.beginPath();c.moveTo(14,12);c.lineTo(14,-8);c.moveTo(20,12);c.lineTo(23,-6);c.stroke();daire(c,14,-9,3,K.koyu);daire(c,23,-7,3,K.koyu);
 daire(c,-6,-4,17,'#E0A15A',K.koyu,3);c.strokeStyle='#A86A2A';c.lineWidth=2.5;c.beginPath();c.arc(-6,-4,10,0.3,5.2);c.arc(-6,-4,4,5.2,2.2);c.stroke();}}
];
var NC=CR.length;
function crCiz(c,i,x,y,s){c.save();c.translate(x,y);c.scale(s/30,s/30);c.lineCap='round';CR[i].ciz(c);c.restore();}
/* ---------- gizli yerler ---------- */
function propCiz(c,i,x,y,T,w){c.save();c.translate(x,y+30);if(!C.reduce)c.rotate(Math.sin(T*2)*0.03+Math.sin(T*27)*0.09*Math.pow(Math.max(0,Math.sin(T*1.1)),10)+(w||0)*Math.sin(T*40)*0.12);c.translate(0,-30);c.lineCap='round';
 if(i===0){daire(c,-16,6,18,'#5FB874',K.koyu,3);daire(c,16,6,18,'#5FB874',K.koyu,3);daire(c,0,-6,22,'#6BC46D',K.koyu,3);daire(c,-8,-8,3,K.pembe);daire(c,10,-2,3,K.pembe);daire(c,2,8,3,K.pembe);}
 else if(i===1){c.beginPath();c.moveTo(-34,30);c.quadraticCurveTo(-24,-26,0,-28);c.quadraticCurveTo(24,-26,34,30);c.closePath();c.fillStyle='#F7D358';c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();c.strokeStyle='#D9AE3A';c.lineWidth=2.5;c.beginPath();c.moveTo(-12,10);c.lineTo(8,-8);c.moveTo(4,22);c.lineTo(20,6);c.moveTo(-22,22);c.lineTo(-8,12);c.stroke();}
 else if(i===2){yuvarlak(c,-18,-26,36,56,12,'#8A5E3A',K.koyu,3);daire(c,-18,-26,0,null);elips(c,0,-6,10,14,'#3A2616',K.koyu,3);c.strokeStyle='#6B4527';c.lineWidth=2.5;c.beginPath();c.moveTo(-9,-22);c.lineTo(-9,-30);c.moveTo(9,-24);c.lineTo(12,-32);c.stroke();daire(c,-14,-34,10,'#5FB874',K.koyu,3);daire(c,14,-34,10,'#6BC46D',K.koyu,3);}
 else if(i===3){dn(c,[-20,-14,20,-14,15,30,-15,30],K.kovaMavi);elips(c,0,-14,20,5,'#6F8296',K.koyu,3);c.strokeStyle=K.koyu;c.lineWidth=3;c.beginPath();c.arc(0,-14,16,Math.PI,0);c.stroke();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(-9,-4);c.lineTo(-7,20);c.stroke();}
 else if(i===4){elips(c,0,12,34,20,'#A9A39B',K.koyu,3);elips(c,-8,4,22,14,'#BDB7AE',K.koyu,3);elips(c,14,-4,12,9,'#C9C3BA',K.koyu,3);daire(c,-14,-2,3,'#8F8982');daire(c,2,8,3,'#8F8982');}
 else{dn(c,[-18,0,18,0,13,30,-13,30],'#D9825B');yuvarlak(c,-21,-8,42,10,4,'#E8956E',K.koyu,3);c.strokeStyle='#3F8F55';c.lineWidth=3;c.beginPath();c.moveTo(-8,-8);c.lineTo(-10,-22);c.moveTo(6,-8);c.lineTo(8,-26);c.stroke();cicek(c,-10,-26,7,K.pembe);cicek(c,8,-30,7,K.sari);}
 c.restore();}
/* ---------- kayit ---------- */
var S={gun:'',bugun:0,buldu:false,bulunan:[]};
function gunKey(){var n=new Date();return n.getFullYear()+'-'+(n.getMonth()+1)+'-'+n.getDate();}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;}
function oku(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object'){S.gun=String(o.gun||'');S.bugun=(o.bugun|0)%NC;S.buldu=!!o.buldu;if(Array.isArray(o.bulunan))S.bulunan=o.bulunan.filter(function(v){return typeof v==='number'&&v>=0&&v<NC;});}}catch(e){}}
function yaz(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function gunKontrol(){var k=gunKey();if(S.gun===k)return;S.gun=k;S.buldu=false;var h=hash('arya'+k),i=(h>>>8)%NC,n=0;while(S.bulunan.indexOf(i)>=0&&n<NC){i=(i+1)%NC;n++;}S.bugun=i;yaz();}
function spotNo(){return hash('yer'+S.gun)%NS;}
oku();gunKontrol();
/* ---------- yerlesim ---------- */
var spC={k:'',p:null};
function spotPoz(d){var D=d.D,n0=spotNo(),ca=C.kartlar?C.kartlar():[],key=d.W+'|'+d.H+'|'+d.SA.t+'|'+n0+'|'+ca.map(function(e){var c=e.cell;return Math.round(c.x)+','+Math.round(c.y)+','+Math.round(c.w)+','+Math.round(c.h);}).join(';');
 if(spC.k===key)return spC.p;
 var ob=[D.sepet,D.tezgah,D.kavanoz,D.ses,D.ziy,albumBtn(d)],fr=[],x,y,i,ok;for(i=0;i<ca.length;i++)ob.push(ca[i].cell);
 for(y=D.alan.y+46;y<=d.H-d.SA.b-46;y+=10)for(x=d.SA.l+42;x<=d.W-d.SA.r-42;x+=10){ok=true;for(i=0;i<ob.length;i++){var o=ob[i];if(x+40>o.x-6&&x-40<o.x+o.w+6&&y+44>o.y-6&&y-44<o.y+o.h+6){ok=false;break;}}if(ok)fr.push({x:x,y:y,r:36});}
 var p=fr.length?fr[hash('yer'+S.gun)%fr.length]:spotPoz0(d);spC.k=key;spC.p=p;return p;}
function spotPoz0(d){var D=d.D,xa=D.sepet.x+D.sepet.w+34,xb=D.tezgah.x-34;if(xb-xa<40){xa=d.W*0.4;xb=d.W*0.6;}var n=spotNo(),f=[0.15,0.5,0.85][n%3],row=n<3?0:1;return {x:xa+(xb-xa)*f,y:D.cali.y+(row?4:-40),r:36};}
function albumBtn(d){var D=d.D;return {x:D.ses.x+D.ses.w+12,y:D.ses.y,w:68,h:68};}
function washBtn(d){var ik=d.ikon;if(!d.popup||!YIKA[d.popup.id]||!ik.length)return null;var l=ik[ik.length-1],g=ik.length>1?ik[1].x-ik[0].x:84,x=l.x+g;if(x+l.w>d.W-d.SA.r-4)x=ik[0].x-g;return {x:x,y:l.y,w:l.w,h:l.h};}
C.ekRect&&(C.ekRect('album',albumBtn),C.ekRect('spot',function(d){if(rv)return null;var sp=spotPoz(d);return {x:sp.x-40,y:sp.y-44,w:80,h:88};}),C.ekRect('mini',function(d){var D=d.D,m=D.ses.x+D.ses.w+12+80;return m+68>D.kavanoz.x-8?{x:D.ses.x,y:D.ses.y+76,w:68,h:68}:{x:m,y:D.ses.y,w:68,h:68};}));
function doneBtn(d){return {x:d.D.cali.x-36,y:d.D.cali.y-36,w:72,h:72};}
function ic(r,x,y,m){m=m||0;return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
/* ---------- durum ---------- */
var rv=null,albOpen=false,albBounce={},wash=null,lastT=0,sonGun=0,dpr=1;
var sil={};
function silCiz(c,i,px){var key=i+'|'+px+'|'+dpr,e=sil[key];if(!e){var cv=document.createElement('canvas'),n=Math.ceil(px*dpr);cv.width=cv.height=n;var c2=cv.getContext('2d');c2.scale(n/60,n/60);c2.translate(30,30);c2.lineCap='round';CR[i].ciz(c2);c2.setTransform(1,0,0,1,0,0);c2.globalCompositeOperation='source-in';c2.fillStyle='#CDC3B6';c2.fillRect(0,0,n,n);e=sil[key]=cv;}
 c.drawImage(e,-px/2,-px/2,px,px);}
function nota(a,b,c3){var i;for(i=0;i<arguments.length;i++)(function(n,k){setTimeout(function(){try{C.ses(n);}catch(e){}},k*110);})(arguments[i],i);}
/* ---------- giris ---------- */
function bas(x,y){try{ADW.sesBaglami();}catch(e){}var d=C.durum();
 if(wash){if(ic(doneBtn(d),x,y)){bitirYika(true);return true;}wash.lx=x;wash.ly=y;wash.Y.bas(x,y);return true;}
 if(albOpen){albumTik(d,x,y);return true;}
 var ab=albumBtn(d);if(ic(ab,x,y)){albOpen=true;C.popupKapat();nota('C4','E4','G4');return true;}
 var wb=washBtn(d);if(wb&&ic(wb,x-0,y-0,4)){yikaBasla(d);return true;}
 if(!rv){var sp=spotPoz(d);if(Math.abs(x-sp.x)<=40&&Math.abs(y-sp.y)<=44){C.popupKapat();acRv();return true;}}
 return false;}
function mov(x,y){if(wash&&wash.Y.aktif()){var d=C.durum(),k=C.konum(wash.id);if(!k)return;wash.Y.surukle(x,y,x-wash.lx,y-wash.ly,{x:k.px-k.s*0.5,y:k.py-k.s*0.5,w:k.s,h:k.s});wash.lx=x;wash.ly=y;wash.dokun=true;if(wash.Y.done>=3&&!wash.fin)wash.fin=1.4;}}
function bit(){if(wash)wash.Y.birak();}
function acRv(){var d=C.durum(),sp=spotPoz(d),yeni=!S.buldu;rv={t:0,yeni:yeni,x:sp.x,y:sp.y};C.patla(sp.x,sp.y-20,'yildiz',yeni?6:3);
 if(yeni)nota('C5','E5','G5','A5');else nota(['E5','G5','D5'][rnd(3)],'C5');}
function rvGuncelle(dt,d){if(!rv)return;var t0=rv.t;rv.t+=dt;if(rv.yeni&&t0<0.5&&rv.t>=0.5){if(S.bulunan.indexOf(S.bugun)<0)S.bulunan.push(S.bugun);S.buldu=true;yaz();C.patla(rv.x,rv.y-40,'yildiz',5);C.patla(rv.x,rv.y-40,'kalp',3);}
 if(!rv.yeni&&t0<0.4&&rv.t>=0.4)C.patla(rv.x+rnd(40)-20,rv.y-44,rnd(2)?'kalp':'yildiz',3);
 if(rv.t>(rv.yeni?2.0:1.2))rv=null;}
/* ---------- yikama ---------- */
function yikaBasla(d){var id=d.popup.id;C.popupKapat();var Y=C.yikama(id),k=C.konum(id);if(!k)return;wash={id:id,Y:Y,lx:0,ly:0,dokun:false,fin:0,t:0};nota('C4','G4');}
function bitirYika(el){if(!wash)return;var k=C.konum(wash.id);if(k&&wash.Y.done>=1){C.patla(k.px,k.py-k.s*0.2,'yildiz',6);nota('E5','G5','C5');}wash=null;}
function yikaCiz(c,d,dt,T){var k=C.konum(wash.id);if(!k){wash=null;return;}var r={x:k.px-k.s*0.5,y:k.py-k.s*0.5,w:k.s,h:k.s},Y=wash.Y;
 var hx=Math.max(d.SA.l+70,Math.min(d.W-d.SA.r-70,k.px+k.s*0.42)),hy=Math.min(d.D.cali.y-60,k.py+k.s*0.45);Y.ev(hx,hy);
 c.globalAlpha=0.28;c.strokeStyle=K.mavi;c.lineWidth=6;c.beginPath();c.arc(k.px,k.py,k.s*0.56,0,6.2832);c.stroke();c.globalAlpha=1;
 Y.ciz(c,dt,T,r);
 if(!wash.dokun&&!Y.aktif()&&!C.reduce){c.globalAlpha=0.5+0.4*Math.sin(T*6);c.strokeStyle=K.sari;c.lineWidth=5;c.beginPath();c.arc(Y.x,Y.y,56,0,6.2832);c.stroke();c.globalAlpha=1;}
 var b=doneBtn(d),bx=b.x+36,by=b.y+36,pl=wash.Y.done>=1&&!C.reduce?1+0.08*Math.sin(T*8):1;daire(c,bx,by,34*pl,wash.Y.done>=1?'#BFEFC9':K.krem,K.koyu,4);
 c.strokeStyle=K.koyu;c.lineWidth=7;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(bx-14,by);c.lineTo(bx-4,by+11);c.lineTo(bx+16,by-12);c.stroke();
 if(wash.fin>0){wash.fin-=dt;if(wash.fin<=0)bitirYika(false);}}
function sungerIkon(c,x,y,T){daire(c,x,y,36,K.krem,K.koyu,4);yuvarlak(c,x-20,y-12,40,26,9,'#F7D358',K.koyu,3);daire(c,x-9,y-1,2.6,'#D9AE3A');daire(c,x+3,y+4,2.6,'#D9AE3A');daire(c,x+10,y-3,2.6,'#D9AE3A');
 var o=C.reduce?0:Math.sin(T*3)*2;daire(c,x+16,y-20+o,7,'#fff',K.mavi,2);daire(c,x+8,y-28+o,5,'#fff',K.mavi,2);}
/* ---------- album ---------- */
function albumPanel(d){var pw=Math.min(d.W-d.SA.l-d.SA.r-20,640),av=d.H-d.SA.t-d.SA.b-100,ph=Math.min(av,520),px=(d.W-pw)/2+(d.SA.l-d.SA.r)/2,py=d.SA.t+92+(av-ph)/2;
 var cols=d.dikey?3:5,rows=Math.ceil(NC/cols),hd=84,cs=Math.min((pw-24)/cols,(ph-hd-14)/rows);return {x:px,y:py,w:pw,h:ph,cols:cols,rows:rows,cs:cs,hd:hd,gx:px+(pw-cs*cols)/2,gy:py+hd};}
function albumTik(d,x,y){var P=albumPanel(d);if(Math.hypot(x-(P.x+P.w-44),y-(P.y+44))<=40||!ic(P,x,y)){albOpen=false;nota('G4','C4');return;}
 for(var i=0;i<NC;i++){var cx0=P.gx+(i%P.cols)*P.cs,cy0=P.gy+Math.floor(i/P.cols)*P.cs;if(ic({x:cx0,y:cy0,w:P.cs,h:P.cs},x,y)){if(S.bulunan.indexOf(i)>=0){albBounce[i]=0.7;C.patla(cx0+P.cs/2,cy0+P.cs/2,'yildiz',3);nota(['C5','E5','G5','A5'][rnd(4)]);}else{albBounce[i]=0.4;nota('D4');}return;}}}
function albumCiz(c,d,dt,T){var P=albumPanel(d),i;c.fillStyle='rgba(30,40,60,.55)';c.fillRect(0,0,d.W,d.H);yuvarlak(c,P.x,P.y,P.w,P.h,26,'#FFF3DC',K.koyu,5);
 var bx=P.x+54,by=P.y+42;yuvarlak(c,bx-22,by-24,44,48,6,'#E9695F',K.koyu,3);yuvarlak(c,bx-14,by-18,30,36,3,'#fff',K.koyu,2);yildizYol(c,bx+1,by,9);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();
 c.fillStyle=K.koyu;c.font='bold 34px sans-serif';c.textBaseline='middle';c.textAlign='left';c.fillText(S.bulunan.length+' / '+NC,P.x+96,by+2);
 var cb={x:P.x+P.w-44,y:P.y+44};daire(c,cb.x,cb.y,34,'#FFB3B3',K.koyu,4);c.strokeStyle=K.koyu;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(cb.x-11,cb.y-11);c.lineTo(cb.x+11,cb.y+11);c.moveTo(cb.x+11,cb.y-11);c.lineTo(cb.x-11,cb.y+11);c.stroke();
 for(i=0;i<NC;i++){var x0=P.gx+(i%P.cols)*P.cs,y0=P.gy+Math.floor(i/P.cols)*P.cs,m=Math.max(4,P.cs*0.05),f=S.bulunan.indexOf(i)>=0,bo=albBounce[i]||0;if(bo>0){albBounce[i]=Math.max(0,bo-dt);}
  yuvarlak(c,x0+m,y0+m,P.cs-2*m,P.cs-2*m,16,f?'#fff':'#F2EADB',f?K.koyu:'#D9CDB9',3);
  var sz=(P.cs-2*m)*0.72,hop=C.reduce?0:Math.sin(Math.min(1,bo/0.7)*3.14)*(f?10:3)*(f?1:Math.sin(T*40));
  c.save();c.translate(x0+P.cs/2,y0+P.cs/2-hop);if(f)crCiz(c,i,0,0,sz/2);else silCiz(c,i,Math.round(sz));c.restore();
  if(f&&S.bugun===i&&S.buldu){yildizYol(c,x0+P.cs-m-16,y0+m+16,11);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}}}
/* ---------- cizim ---------- */
function ciz(c,T){var d=C.durum();if(d.mod!=='hub')return;var dt=Math.min(0.05,Math.max(0,T-lastT));lastT=T;dpr=Math.min(2,window.devicePixelRatio||1);
 if(T-sonGun>2){sonGun=T;gunKontrol();}rvGuncelle(dt,d);
 if(!albOpen){var sp=spotPoz(d);propCiz(c,spotNo(),sp.x,sp.y,T,rv&&rv.t<0.5?1:0);
  if(rv){var u=rv.t,yeni=rv.yeni,tot=yeni?2.0:1.2,up=Math.min(1,u/0.5),sc=0.4+0.6*Math.min(1,u/0.4),yy=sp.y-10-up*58-(C.reduce?0:Math.sin(u*9)*5),xx=sp.x,al=1;
   if(yeni&&u>1.2){var q=Math.min(1,(u-1.2)/0.8),ab=albumBtn(d);xx=sp.x+(ab.x+34-sp.x)*q*q;yy=yy+(ab.y+34-yy)*q*q;sc*=1-0.6*q;}else if(!yeni&&u>0.8){al=Math.max(0,1-(u-0.8)/0.4);}
   c.globalAlpha=al;if(u>0.12)crCiz(c,S.bugun,xx,yy,34*sc);c.globalAlpha=1;}
  else if(!S.buldu&&!C.reduce){var s2=Math.sin(T*3);c.globalAlpha=0.5+0.5*s2;yildizYol(c,sp.x+26,sp.y-34,7);c.fillStyle=K.sari;c.fill();c.globalAlpha=1;}}
 var ab2=albumBtn(d),ax=ab2.x+34,ay=ab2.y+34;daire(c,ax,ay,34,K.krem,K.koyu,4);yuvarlak(c,ax-17,ay-20,34,40,6,'#E9695F',K.koyu,3);yuvarlak(c,ax-10,ay-14,24,28,3,'#fff',K.koyu,2);yildizYol(c,ax+2,ay,8);c.fillStyle=K.sari;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();
 if(!S.buldu&&!C.reduce){c.globalAlpha=0.5+0.5*Math.sin(T*4);daire(c,ax+24,ay-24,6,K.pembe,K.koyu,2);c.globalAlpha=1;}
 var wb=washBtn(d);if(wb&&!wash&&!albOpen)sungerIkon(c,wb.x+36,wb.y+36,T);
 if(wash)yikaCiz(c,d,dt,T);
 if(albOpen)albumCiz(c,d,dt,T);}
function dbgOku(){var d=C.durum(),sp=spotPoz(d),ab=albumBtn(d),wb=washBtn(d);return {gun:S.gun,bugun:CR[S.bugun].id,buldu:S.buldu,bulunan:S.bulunan.map(function(i){return CR[i].id;}),yer:spotNo(),konum:{x:Math.round(sp.x),y:Math.round(sp.y),r:sp.r},albumDugme:{x:Math.round(ab.x),y:Math.round(ab.y),w:ab.w,h:ab.h},albumAcik:albOpen,yikamaDugme:wb?{x:Math.round(wb.x),y:Math.round(wb.y),w:wb.w,h:wb.h}:null,yikama:wash?{id:wash.id,tamam:wash.Y.done}:null,tamamDugme:wash?(function(b){return {x:Math.round(b.x),y:Math.round(b.y),w:b.w,h:b.h};})(doneBtn(d)):null,sayi:NC};}
C.ek({bas:bas,mov:mov,bit:bit,ciz:ciz,dbg:dbgOku});
})();
