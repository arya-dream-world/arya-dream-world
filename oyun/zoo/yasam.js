/* zoo: yasayan zoo (P7) - ihtiyaclar, gunluk gorevler, sandik, gunduz/gece. Yazi yok, ceza yok. */
(function(){'use strict';
var C=window.C;if(!C)return;
var K=C.K,KEY='adw-zoo-v1';
var HAY=['aslan','fil','maymun','penguen','zurafa','panda'];
var TURLER={aslan:['besle','yika'],fil:['besle','yika','oyna'],maymun:['besle','yika','oyna'],penguen:['besle','yika'],zurafa:['besle','yika'],panda:['besle','yika','oyna']};
var IHT={besle:'ac',yika:'temiz',oyna:'nese',penalti:'nese'};
var SAATLIK=70/8,TABAN=20,MINB=64;
var ofs=0,Y={sonZaman:0,ihtiyac:{},gun:'',gorevler:[],sandikAcildi:false,takvim:[]};
var acik=false,konfeti=[],btn={x:0,y:0,w:MINB+4,h:MINB+4},kart=[],kapat={x:0,y:0,w:MINB,h:MINB},sandikR={x:0,y:0,w:0,h:0},panelR={x:0,y:0,w:0,h:0},sonT=0,sonKaydet=0;
function simdi(){return Date.now()+ofs;}
function gunStr(ms){var d=new Date(ms);function p(n){return n<10?'0'+n:''+n;}return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function tamIht(){var o={};HAY.forEach(function(h){o[h]={ac:100,temiz:100,nese:100};});return o;}
function sifirla(){Y.sonZaman=simdi();Y.ihtiyac=tamIht();Y.gun='';Y.gorevler=[];Y.sandikAcildi=false;}
function yukle(){var r=null;try{r=JSON.parse(localStorage.getItem(KEY));}catch(e){}
 Y.takvim=[];Y.ihtiyac=tamIht();Y.gun='';Y.gorevler=[];Y.sandikAcildi=false;Y.sonZaman=simdi();
 if(!r||typeof r!=='object')return;
 var z=+r.sonZaman;if(!isFinite(z)||z<=0)return;
 if(Array.isArray(r.takvim))Y.takvim=r.takvim.filter(function(t){return t&&typeof t.gun==='string';}).map(function(t){return {gun:t.gun,k:(t.k|0)%12};}).slice(-60);
 if(z>Date.now()+60000){sifirla();return;}/* gelecek tarihli kayit: guvenli sifirla */
 if(r.ihtiyac&&typeof r.ihtiyac==='object')HAY.forEach(function(h){var q=r.ihtiyac[h];if(q&&typeof q==='object'){['ac','temiz','nese'].forEach(function(k){var v=+q[k];if(isFinite(v))Y.ihtiyac[h][k]=Math.max(0,Math.min(100,v));});}});
 Y.sonZaman=z;Y.gun=typeof r.gun==='string'?r.gun:'';Y.sandikAcildi=!!r.sandikAcildi;
 if(Array.isArray(r.gorevler))Y.gorevler=r.gorevler.filter(function(g){return g&&typeof g.h==='string'&&TURLER[g.h]||g&&g.h==='cano';}).slice(0,3).map(function(g){return {h:g.h,t:String(g.t),b:!!g.b};});}
function kaydet(){try{var o={};try{o=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
 o.sonZaman=Math.min(Date.now(),Y.sonZaman);o.ihtiyac=Y.ihtiyac;o.gun=Y.gun;o.gorevler=Y.gorevler;o.sandikAcildi=Y.sandikAcildi;o.takvim=Y.takvim;
 localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
function acikHay(){var d=C.durum().acik;return HAY.filter(function(h){return d[h];});}
function yeniGun(g){var rg=rng(hash(g)),havuz=[];
 acikHay().forEach(function(h){TURLER[h].forEach(function(t){havuz.push({h:h,t:t,b:false});});});
 for(var i=havuz.length-1;i>0;i--){var j=Math.floor(rg()*(i+1)),x=havuz[i];havuz[i]=havuz[j];havuz[j]=x;}
 var sec=[],kul={};havuz.forEach(function(g2){if(sec.length<3&&!kul[g2.h]){kul[g2.h]=1;sec.push(g2);}});
 havuz.forEach(function(g2){if(sec.length<3&&sec.indexOf(g2)<0)sec.push(g2);});
 if(C.penaltiHazir&&C.durum().acik.cano&&sec.length&&rg()<0.4)sec[sec.length-1]={h:'cano',t:'penalti',b:false};
 Y.gorevler=sec;Y.gun=g;Y.sandikAcildi=false;}
function tik(){var n=simdi(),dt=n-Y.sonZaman;
 if(dt<0){Y.sonZaman=n;}else if(dt>0){var sa=Math.min(dt,14*86400000)/3600000*SAATLIK;
  HAY.forEach(function(h){var q=Y.ihtiyac[h];['ac','temiz','nese'].forEach(function(k){q[k]=Math.max(TABAN,q[k]-sa);});});Y.sonZaman=n;}
 var g=gunStr(n);if(g!==Y.gun||(Y.gorevler.length<3&&acikHay().length>=3&&!Y.sandikAcildi)){yeniGun(g);}
 }
function ihtiyac(id){var q=Y.ihtiyac[id];return q?{ac:Math.round(q.ac),temiz:Math.round(q.temiz),nese:Math.round(q.nese)}:null;}
function doldur(id,tur){var q=Y.ihtiyac[id];if(!q)return false;var k=IHT[tur]||tur;if(!(k in q))return false;q[k]=100;kaydet();return true;}
function gorevVar(id,tur){return Y.gorevler.some(function(g){return g.h===id&&g.t===tur&&!g.b;});}
function bitenSay(){return Y.gorevler.filter(function(g){return g.b;}).length;}
function hazir(){return Y.gorevler.length>0&&bitenSay()>=Y.gorevler.length&&!Y.sandikAcildi;}
/* olay: bakim (ve cano) gorevBitti gonderir. {id,tur}; tur: besle|yika|oyna|penalti */
C.dinle('gorevBitti',function(v){if(!v)return;tik();var g=Y.gorevler.filter(function(q){return q.h===v.id&&q.t===v.tur&&!q.b;})[0];if(!g)return;g.b=true;kaydet();C.efekt('pop');if(hazir())acik=true;});
C.dinle('alanAcildi',function(){tik();kaydet();});
function sandikAc(){if(!hazir())return false;Y.sandikAcildi=true;try{C.yildizEkle(2);}catch(e){}
 var k=(hash(Y.gun)+Y.takvim.length)%12;Y.takvim.push({gun:Y.gun,k:k});if(Y.takvim.length>60)Y.takvim.shift();kaydet();
 C.efekt('alkis');try{if(window.ADW&&ADW.muzik&&ADW.muzik.dans)ADW.muzik.dans(true,1600);}catch(e){}
 var o=C.ortam();for(var i=0;i<50&&konfeti.length<60;i++){var a=Math.random()*6.283,v=120+Math.random()*260;konfeti.push({x:o.W/2,y:o.H*0.45,vx:Math.cos(a)*v,vy:Math.sin(a)*v-160,t:0,om:1.2+Math.random()*0.8,r:[K.sari,K.pembe,K.mavi,K.yesil][i%4]});}
 return true;}
/* ===== gece / gunduz ===== */
function saat(){var d=new Date(simdi());return d.getHours()+d.getMinutes()/60;}
function gece(){var s=saat();return s>=20||s<6;}
function ton(){var s=saat();if(s>=20||s<6)return 'rgba(18,28,90,0.38)';if(s>=17)return 'rgba(255,140,50,'+(0.06+0.14*Math.min(1,(s-17)/3))+')';if(s<7)return 'rgba(255,170,90,0.12)';return null;}
/* ===== balonlar ===== */
function balonlar(){var b=[];var d=C.durum().acik;HAY.forEach(function(h){if(!d[h])return;var q=Y.ihtiyac[h],m=null;['ac','temiz','nese'].forEach(function(k){if(q[k]<50&&(!m||q[k]<q[m]))m=k;});if(m)b.push({id:h,tur:m});});return b;}
/* ===== simgeler ===== */
function simge(c,t,x,y,s){var r=s*0.5;c.save();c.lineCap='round';c.lineJoin='round';
 if(t==='ac'||t==='besle'){C.elips(c,x,y,r*0.7,r*0.5,'#E8636F',K.koyu,3);C.daire(c,x+r*0.25,y,r*0.2,'#FFF8EC',K.koyu,2);}
 else if(t==='temiz'||t==='yika'){c.beginPath();c.moveTo(x,y-r*0.8);c.quadraticCurveTo(x+r*0.8,y+r*0.1,x,y+r*0.75);c.quadraticCurveTo(x-r*0.8,y+r*0.1,x,y-r*0.8);c.fillStyle=K.mavi;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}
 else if(t==='penalti'){C.daire(c,x,y,r*0.75,'#fff',K.koyu,3);C.daire(c,x,y,r*0.28,K.koyu);for(var i=0;i<5;i++){var a=i*1.2566-1.5708;C.daire(c,x+Math.cos(a)*r*0.6,y+Math.sin(a)*r*0.6,r*0.12,K.koyu);}}
 else{C.daire(c,x,y,r*0.7,K.pembe,K.koyu,3);c.beginPath();c.arc(x,y,r*0.7,0.5,2.6);c.lineWidth=3;c.strokeStyle='#fff';c.stroke();C.daire(c,x,y,r*0.2,K.sari,K.koyu,2);}
 c.restore();}
function cikartma(c,k,x,y,r){var rn=[K.sari,K.pembe,K.mavi,K.yesil,K.mor,'#FFB347'];C.daire(c,x,y,r,rn[k%6],K.koyu,3);if(k<6){C.yildizYol(c,x,y,r*0.7);c.fillStyle='#fff';c.fill();}else{C.daire(c,x,y,r*0.45,'#fff',K.koyu,2);}}
/* ===== yaşayan hayvan ofseti (haritaCiz cagirir) ===== */
function ofset(id,t,q,i){var gc=gece(),ph=t*0.0004+i*2.1;
 if(gc)return {dx:0,dy:0,uyku:true};
 var dx=Math.sin(ph)*q.w*0.08,sk=(t*0.001+i*1.7)%5,dy=sk<0.7?-Math.abs(Math.sin(sk/0.7*3.1416))*q.w*0.09:0;
 return {dx:dx,dy:dy,uyku:false};}
/* ===== duzen ===== */
function duzen(){var o=C.ortam(),W=o.W,H=o.H,SA=o.SA;btn.x=W-SA.r-btn.w-12;btn.y=H-SA.b-btn.h-12;
 var pw=Math.min(W-SA.l-SA.r-24,520),ph=Math.min(H-SA.t-SA.b-24,Math.max(360,H*0.75));panelR={x:(W-pw)/2,y:Math.max(SA.t+8,(H-ph)/2),w:pw,h:ph};
 kapat={x:panelR.x+panelR.w-MINB-6,y:panelR.y+6,w:MINB,h:MINB};
 var dik=pw<420,n=3,gap=10,aw=panelR.w-24,ah=panelR.h-MINB-20-110-(dik?0:0),cw,ch,i;
 kart=[];if(dik){ch=Math.max(MINB+8,(ah-gap*2)/3);for(i=0;i<n;i++)kart.push({x:panelR.x+12,y:panelR.y+MINB+16+i*(ch+gap),w:aw,h:ch});}
 else{cw=(aw-gap*2)/3;ch=Math.min(ah,cw*1.3);for(i=0;i<n;i++)kart.push({x:panelR.x+12+i*(cw+gap),y:panelR.y+MINB+16,w:cw,h:ch});}
 var sb=MINB+16;sandikR={x:panelR.x+panelR.w/2-sb,y:panelR.y+panelR.h-sb*1.0-52,w:sb*2,h:sb};}
function ic(r,x,y){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}
/* ===== cizim ===== */
function kutuHay(c,id,x,y,w,h){c.save();C.yuvarlak(c,x,y,w,h,16,'#FFF8EC',K.koyu,3);var s=Math.min(w,h)*0.62;C.hayvanCiz(c,id,x+w*0.5,y+h*0.45,s,'normal');c.restore();}
function sandikCiz(c,r,acikMi,tik2){c.save();var x=r.x,y=r.y,w=r.w,h=r.h;
 C.yuvarlak(c,x+w*0.1,y+h*0.3,w*0.8,h*0.65,10,acikMi?'#D9B47A':K.kahve,K.koyu,4);C.yuvarlak(c,x+w*0.06,y+(acikMi?h*0.02:h*0.12),w*0.88,h*0.28,10,acikMi?'#E8CB95':'#C9A06E',K.koyu,4);
 C.yuvarlak(c,x+w*0.44,y+h*0.42,w*0.12,h*0.2,4,K.sari,K.koyu,3);if(tik2){C.yildizYol(c,x+w*0.5,y+h*0.1+Math.sin(sonT*0.006)*4,h*0.28);c.fillStyle=K.sari;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}c.restore();}
function ust(c,t,faz){sonT=t;
 if(faz===0){var tn=ton();if(tn){var o0=C.ortam();c.fillStyle=tn;c.fillRect(0,0,o0.W,o0.H);}
  var sl=C.slotlar(),B=balonlar();B.forEach(function(b){var q=sl.filter(function(z){return z.id===b.id;})[0];if(!q)return;var r=Math.max(20,q.w*0.2),x=q.x+q.w*0.78,y=q.y+r*0.2+Math.sin(t*0.004)*3;
   C.daire(c,x,y,r,'#fff',K.koyu,3);C.daire(c,x-r*0.7,y+r*1.05,r*0.16,'#fff',K.koyu,2);simge(c,b.tur,x,y,r*1.3);});
  if(gece()){sl.forEach(function(q,i){if(!C.durum().acik[q.id])return;c.save();c.fillStyle='#fff';c.strokeStyle=K.koyu;c.lineWidth=3;c.font='bold '+Math.round(q.w*0.2)+'px sans-serif';c.textAlign='center';c.globalAlpha=0.5+0.5*Math.sin(t*0.003+i);c.strokeText('z',q.x+q.w*0.2,q.y+q.h*0.15);c.fillText('z',q.x+q.w*0.2,q.y+q.h*0.15);c.restore();});}
  return;}
 var o=C.ortam();
 /* pano dugmesi */
 var hz=hazir();duzen();var by=btn.y+(hz?-Math.abs(Math.sin(t*0.006))*8:0);
 C.yuvarlak(c,btn.x,by,btn.w,btn.h,18,K.krem,K.koyu,4);
 for(var i=0;i<3;i++){var g=Y.gorevler[i];C.daire(c,btn.x+btn.w*0.25+i*btn.w*0.25,by+btn.h*0.35,btn.w*0.09,g&&g.b?K.yesil:'#fff',K.koyu,2);}
 C.yuvarlak(c,btn.x+btn.w*0.18,by+btn.h*0.58,btn.w*0.64,btn.h*0.22,6,K.pembe,K.koyu,3);
 if(hz){C.yildizYol(c,btn.x+btn.w-6,by+6,16);c.fillStyle=K.sari;c.fill();c.lineWidth=3;c.strokeStyle=K.koyu;c.stroke();}
 /* konfeti */
 var d=Math.min(0.05,(t-(ust.son||t))/1000||0.016);ust.son=t;
 for(var j=konfeti.length-1;j>=0;j--){var p=konfeti[j];p.t+=d;p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=380*d;if(p.t>p.om){konfeti.splice(j,1);continue;}c.globalAlpha=Math.max(0,1-p.t/p.om);C.yildizYol(c,p.x,p.y,9);c.fillStyle=p.r;c.fill();c.lineWidth=2;c.strokeStyle=K.koyu;c.stroke();}
 c.globalAlpha=1;
 if(!acik)return;
 c.fillStyle='rgba(0,0,0,0.35)';c.fillRect(0,0,o.W,o.H);
 C.yuvarlak(c,panelR.x,panelR.y,panelR.w,panelR.h,26,'#FFF3D6',K.koyu,5);
 C.yuvarlak(c,kapat.x,kapat.y,kapat.w,kapat.h,MINB/2,K.pembe,K.koyu,4);c.beginPath();c.lineWidth=7;c.lineCap='round';c.strokeStyle='#fff';var m=kapat.w*0.3;
 c.moveTo(kapat.x+m,kapat.y+m);c.lineTo(kapat.x+kapat.w-m,kapat.y+kapat.h-m);c.moveTo(kapat.x+kapat.w-m,kapat.y+m);c.lineTo(kapat.x+m,kapat.y+kapat.h-m);c.stroke();
 for(var k=0;k<3;k++){var g2=Y.gorevler[k],r=kart[k];if(!r)continue;C.yuvarlak(c,r.x,r.y,r.w,r.h,18,'#fff',K.koyu,3);
  if(!g2)continue;var yatay=r.w>r.h*1.4,hs=yatay?r.h:r.w*0.9,hh=yatay?r.h-8:r.h*0.62;
  c.save();c.globalAlpha=g2.b?0.55:1;
  if(g2.h==='cano'){C.hayvanCiz(c,'cano',r.x+(yatay?r.h*0.5:r.w/2),r.y+(yatay?r.h*0.5:r.h*0.36),Math.min(r.w,r.h)*0.55,'normal');}else C.hayvanCiz(c,g2.h,r.x+(yatay?r.h*0.5:r.w/2),r.y+(yatay?r.h*0.5:r.h*0.36),Math.min(r.w,r.h)*0.6,'normal');
  var sx=yatay?r.x+r.w*0.62:r.x+r.w/2,sy=yatay?r.y+r.h/2:r.y+r.h*0.78,ss=Math.min(r.w,r.h)*(yatay?0.5:0.3);
  C.daire(c,sx,sy,ss*0.75,K.krem,K.koyu,3);simge(c,g2.t,sx,sy,ss);c.restore();
  if(g2.b){var tx=r.x+r.w-26,ty=r.y+26;C.daire(c,tx,ty,20,K.yesil,K.koyu,3);c.beginPath();c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.strokeStyle='#fff';c.moveTo(tx-9,ty);c.lineTo(tx-2,ty+8);c.lineTo(tx+10,ty-8);c.stroke();}}
 if(Y.sandikAcildi||hazir())sandikCiz(c,sandikR,Y.sandikAcildi,hazir());
 else sandikCiz(c,{x:sandikR.x+sandikR.w*0.25,y:sandikR.y+sandikR.h*0.1,w:sandikR.w*0.5,h:sandikR.h*0.8},false,false);
 /* takvim: son 7 cikartma */
 var tk=Y.takvim.slice(-7),tw=Math.min(36,(panelR.w-24)/7),tx0=panelR.x+panelR.w/2-tk.length*tw/2;
 tk.forEach(function(q,i){cikartma(c,q.k,tx0+i*tw+tw/2,panelR.y+panelR.h-24,tw*0.4);});}
function bas(x,y){if(acik){if(ic(kapat,x,y)||!ic(panelR,x,y)){acik=false;C.efekt('tik');return true;}
  if(hazir()&&ic(sandikR,x,y)){sandikAc();return true;}return true;}
 if(ic(btn,x,y)){tik();duzen();acik=true;C.efekt('tik');return true;}
 return false;}
C.zamanIleri=function(sa){sa=+sa;if(!isFinite(sa))return;ofs+=sa*3600000;tik();kaydet();};
C.ihtiyac=ihtiyac;C.ihtiyacDoldur=doldur;C.gorevVar=gorevVar;C.yasamOfs=ofset;C.haritaUst=ust;C.haritaBas=bas;
C.yasamDbg=function(){return {ihtiyac:Object.keys(Y.ihtiyac).reduce(function(o,h){o[h]=ihtiyac(h);return o;},{}),gun:Y.gun,gorevler:Y.gorevler.map(function(g){return {h:g.h,t:g.t,b:g.b};}),sandikAcildi:Y.sandikAcildi,gece:gece(),balonlar:balonlar(),pano:{x:Math.round(btn.x),y:Math.round(btn.y),w:btn.w,h:btn.h,acik:acik},takvim:Y.takvim.length};};
yukle();tik();kaydet();duzen();window.addEventListener('resize',function(){setTimeout(duzen,60);});
setInterval(function(){tik();if(Date.now()-sonKaydet>30000){sonKaydet=Date.now();kaydet();}},60000);
})();
