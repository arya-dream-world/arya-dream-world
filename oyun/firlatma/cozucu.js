/* Rainbow Fling cozucu + seviye ureticisi.
   Node YOKSA: osascript -l JavaScript cozucu.js dogrula index.html
   Node varsa:  node cozucu.js dogrula index.html
   Uretim:      ... cozucu.js uret index.html index.orig.html   (index.html'deki SEV-BEGIN ile SEV-END isaretleri arasini yazar)
   Fizik cekirdegi index.html'den (FIZIK CEKIRDEGI .. OYUN arasi) cikarilir; oyunla birebir ayni kod kosar. */
var ISNODE=(typeof process!=='undefined'&&process.versions&&process.versions.node);
var FS=ISNODE?require('fs'):null;
if(!ISNODE){ObjC.import('Foundation');}
function oku(p){if(ISNODE)return FS.readFileSync(p,'utf8');return ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError($(p),4,$()));}
function yaz(p,t){if(ISNODE)return FS.writeFileSync(p,t);$(t).writeToFileAtomicallyEncodingError($(p),true,4,$());}
function cekirdek(html){
 var t=oku(html),a=t.indexOf('/* ===== FIZIK'),b=t.indexOf('/* ===== OYUN');
 var f=new Function("'use strict';"+t.slice(a,b)+";var BONUS_=[];try{BONUS_=BONUS;}catch(e){}return {simule:simule,yeniAtis:yeniAtis,adim:adim,yTop:yTop,SEVIYELER:SEVIYELER,BONUS:BONUS_};");
 return f();
}
var C=null;
var LOG=[];function P(s){LOG.push(s);}
/* ---------- simulasyon yardimcilari ---------- */
function yolu(L,a,g){var d=C.yeniAtis(L,a,g,true,{}),pts=[],n=0;while(!d.bitti&&n<1700){C.adim(d,L);n++;pts.push([d.x,d.y]);}return {pts:pts,d:d};}
function mkRng(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function kopya(o){return JSON.parse(JSON.stringify(o));}
/* ok: tolerans kutusu icin bellek */
function Tara(L,sart){
 var memo={};
 function sim(a,g){var k=a*1000+g;if(memo[k]===undefined)memo[k]=C.simule(L,a,g);return memo[k];}
 function basari(a,g){return sim(a,g).indi;}
 function skor(a,g){var r=0,i,j;for(r=1;r<=6;r++){for(i=-r;i<=r;i++)for(j=-2*r;j<=2*r;j+=2){if(a+i<1||a+i>89||g+j<40||g+j>198||!basari(a+i,g+j))return r-1;}}return 6;}
 var adaylar=[],a,g,s;
 for(a=3;a<=88;a+=2)for(g=60;g<=196;g+=4){s=sim(a,g);if(s.indi&&(!sart||sart(s)))adaylar.push([a,g]);}
 var L2=[];
 adaylar.forEach(function(c){
  /* hucre icinde en iyi komsu */
  var best=null;
  for(var da=-1;da<=1;da++)for(var dg=-2;dg<=2;dg+=2){var aa=c[0]+da,gg=c[1]+dg;if(gg>196)continue;var ss=sim(aa,gg);if(!ss.indi||(sart&&!sart(ss)))continue;var k=skor(aa,gg);if(!best||k>best[2])best=[aa,gg,k];}
  if(best)L2.push(best);
 });
 L2.sort(function(x,y){return y[2]-x[2]||Math.abs(x[1]-150)-Math.abs(y[1]-150);});
 return {liste:L2,sim:sim,skor:skor};
}
/* ---------- uretim ---------- */
var FE={14:{mantar:1,blok:1,balon:1},16:{balon:2,kule:1,blok:1},17:{mantar:1,kule:1},18:{blok:1,mantar:1,balon:1},19:{kule:2,balon:1},20:{mantar:2,blok:1},
 23:{ruz:1,balon:1},24:{ruz:1,kule:1},26:{ruz:1,mantar:1},28:{ruz:1,blok:1,balon:1},29:{ruz:2},30:{ruz:1,mantar:1,blok:1,kule:1},
 31:{kr:1},32:{kr:1,balon:1},33:{kr:1,mantar:1},34:{kr:2},35:{kr:1,ruz:1},36:{kr:1,blok:1,kule:1},37:{kr:2,balon:2},38:{kr:1,ruz:1,mantar:1},39:{kr:2,blok:1},40:{kr:2,ruz:1},
 11:{mantar:1,balon:1},21:{ruz:1},51:{yuz:1},
 41:{buz:1},42:{buz:1,balon:1},43:{buz:1,balon:1},45:{buz:1,mantar:1},
 46:{buz:1,ruz:1},47:{buz:1,blok:1,kule:1},48:{buz:1,balon:1,mantar:1},49:{buz:1,ruz:1,mantar:1},50:{buz:1,balon:2,ruz:1},
 52:{yuz:1,balon:1},53:{yuz:1,mantar:1},54:{yuz:1,kr:1},55:{yuz:1,buz:1},56:{yuz:1,ruz:1,blok:1},57:{yuz:1,kr:1,balon:1},58:{yuz:1,buz:1,ruz:1},59:{yuz:1,kr:1,mantar:1,blok:1},60:{yuz:1,buz:1,ruz:1,mantar:1},
 101:{balon:5,mantar:1,st:4},102:{ruz:2,mantar:2,balon:2,st:4},103:{kr:3,blok:1,st:4},104:{buz:1,yuz:1,kr:2,st:4}};
var KULE_TUR=['bulut','yastik','jole'];
function tarif(slot,att,dunya){
 var f=FE[slot]||{balon:1,blok:1},bonus=slot>100,p=bonus?0.5:(slot-1)/59,R=mkRng(slot*7919+att*104729+13);
 function rnd(a,b){return a+(b-a)*R();}function ri(a,b){return Math.floor(rnd(a,b+0.999));}
 var occ=[{x:200,y:640,r:170}];
 function bos(x,y,r){for(var i=0;i<occ.length;i++){var o=occ[i],dx=x-o.x,dy=y-o.y;if(dx*dx+dy*dy<(r+o.r)*(r+o.r))return false;}return true;}
 function koy(x,y,r){occ.push({x:x,y:y,r:r});}
 var L={dunya:dunya},r=bonus?100:Math.max(76,Math.min(125,Math.round(125-50*p)));
 if(f.buz)r=Math.max(r,96);
 var hx=ri(850,1350),hy=760;
 if(!f.buz&&R()<0.4)hy=ri(330,600);
 if(f.yuz){var gen=ri(25,55);L.yuzen={gen:gen,per:ri(6,9)};hx=Math.min(1400,Math.max(900,hx));}
 L.hedef=[hx,hy];L.r=r;koy(hx,hy,r+40+(f.yuz?60:0));
 L.yildiz=[];L.balon=[];L.blok=[];L.mantar=[];L.ruzgar=[];
 var i,t;
 if(f.buz){var x1=Math.max(300,hx-ri(380,520));L.buz=[[x1,Math.min(1560,hx+90)]];}
 if(f.kr){L.kristal=[];
  for(i=0;i<f.kr;i++){var ok=false;
   for(t=0;t<30&&!ok;t++){var x=ri(560,980)+(i>0?0:0),yc=ri(380,620);
    if(!bos(x,yc,95))continue;
    var kal=(i===0);var ys=kal?[-125,-65,65,125]:[-65,65];
    var good=true;ys.forEach(function(d){if(!bos(x,yc+d,60))good=false;});if(!good)continue;
    L.kristal.push([x,yc]);koy(x,yc,80);ys.forEach(function(d){L.blok.push([x,yc+d]);koy(x,yc+d,60);});ok=true;}
   if(!ok)return null;}}
 if(f.blok){var ok2=false;for(t=0;t<30&&!ok2;t++){var bx=ri(500,800),by=ri(250,560),bn=ri(2,4),g2=true;for(i=0;i<bn;i++)if(!bos(bx,by+60*i,60))g2=false;if(!g2)continue;for(i=0;i<bn;i++){L.blok.push([bx,by+60*i]);koy(bx,by+60*i,60);}ok2=true;}if(!ok2)return null;}
 if(f.kule){L.yapi=[];for(i=0;i<f.kule;i++){var ok3=false;for(t=0;t<30&&!ok3;t++){var kx=ri(650,1100),kn=ri(1,3);if(!bos(kx,780,90))continue;
   for(var q=0;q<kn;q++)L.yapi.push({x:kx,y:830-60*q,w:120,h:60,tur:KULE_TUR[ri(0,2)],rol:'destek'});koy(kx,780,90);ok3=true;}if(!ok3)return null;}}
 for(i=0;i<(f.mantar||0);i++){var ok4=false;for(t=0;t<30&&!ok4;t++){var mx=ri(450,950),my=ri(500,800);if(!bos(mx,my,55))continue;L.mantar.push([mx,my]);koy(mx,my,55);ok4=true;}if(!ok4)return null;}
 for(i=0;i<(f.balon||0);i++){var ok5=false;for(t=0;t<30&&!ok5;t++){var qx=ri(380,1050),qy=ri(280,700);if(!bos(qx,qy,55))continue;L.balon.push([qx,qy]);koy(qx,qy,55);ok5=true;}if(!ok5)return null;}
 for(i=0;i<(f.ruz||0);i++){var ok6=false;for(t=0;t<30&&!ok6;t++){var rx=ri(550,950),rw=ri(160,260),ry=ri(260,480),rh=ri(220,320),ra=ri(220,340)*(R()<0.5?-1:1);
   if(!bos(rx+rw/2,ry+rh/2,100))continue;L.ruzgar.push({x1:rx,x2:rx+rw,y1:ry,y2:Math.min(800,ry+rh),ax:ra});koy(rx+rw/2,ry+rh/2,100);ok6=true;}if(!ok6)return null;}
 var w=dunya;L._st=f.st||(w<=1?ri(1,2):(w===2?2:ri(2,3)));
 return L;
}
function ozellikTamam(L,a,g){
 var y=yolu(L,a,g),d=y.d,ev={};d.olay.forEach(function(e){ev[e.tur]=1;});
 if(L.kristal&&!ev.kristal)return false;
 if(L.buz&&!d.buz)return false;
 if(L.ruzgar.length){var inn=false;y.pts.forEach(function(q){L.ruzgar.forEach(function(r){if(q[0]>r.x1&&q[0]<r.x2&&q[1]>r.y1&&q[1]<r.y2)inn=true;});});if(!inn)return false;}
 return true;
}
function uzak(p,list,m){for(var i=0;i<list.length;i++){var dx=p[0]-list[i][0],dy=p[1]-list[i][1];if(dx*dx+dy*dy<m*m)return false;}return true;}
/* cozum yolundan yildiz/halka/altin yerlestir; basarisizsa false */
function yerlestir(L,a,g,n){
 var y=yolu(L,a,g),pts=y.pts,m=pts.length,used=[];
 L.balon.forEach(function(b){used.push(b);});L.mantar.forEach(function(b){used.push(b);});
 function sec(f,mes){for(var k=0;k<60;k++){var j=Math.round(m*(f+(k%2?1:-1)*Math.floor((k+1)/2)*0.012));if(j<4||j>m-6)continue;var q=pts[j];if(q[1]>790||q[1]<60)continue;
   var dh=q[0]-L.hedef[0],dv=q[1]-L.hedef[1];if(dh*dh+dv*dv<(L.r+30)*(L.r+30))continue;if(!uzak(q,used,mes))continue;used.push(q);return [Math.round(q[0]),Math.round(q[1])];}return null;}
 var ys=[];var fr={1:[0.5],2:[0.34,0.62],3:[0.28,0.5,0.72],4:[0.24,0.4,0.58,0.74]}[n];
 for(var i=0;i<n;i++){var q=sec(fr[i],110);if(!q)return false;ys.push(q);}
 var hk=sec(0.16,100),al=sec(0.86,100);
 if(!hk)hk=sec(0.2,70);if(!al)al=sec(0.88,70);if(!hk||!al)return false;
 L.yildiz=ys;L.halka=hk;L.altin=al;
 return true;
}
function bitir(L,a,g){L.cozum={aci:a,guc:g};delete L._st;return L;}
function dogru(L){var s=C.simule(L,L.cozum.aci,L.cozum.guc);return s.indi&&s.yildiz===C.yTop(L)&&s.halka&&s.altin;}
function uret(slot,dunya,req){
 for(var att=0;att<250;att++){
  var L=tarif(slot,att,dunya);if(!L)continue;
  var rq=att>40?Math.max(1,req-1):req;
  var T=Tara(L,null),n=L._st,sec=null;
  for(var k=0;k<Math.min(T.liste.length,40);k++){var c=T.liste[k];if(c[2]<rq)break;if(!ozellikTamam(L,c[0],c[1]))continue;
   var L2=kopya(L);if(!yerlestir(L2,c[0],c[1],n))continue;bitir(L2,c[0],c[1]);if(!dogru(L2))continue;sec={L:L2,sk:c[2],att:att};break;}
  if(sec)return sec;
 }
 return null;
}
/* var olan seviyeyi (yildizlari sabit) tut/yeniden coz */
function koru(E,dunya,req){
 var L=kopya(E);L.dunya=dunya;
 var T=Tara(L,function(s){return s.yildiz===C.yTop(L);});
 var cz=E.cozum,mevcut=C.simule(L,cz.aci,cz.guc);
 var ms=(mevcut.indi&&mevcut.yildiz===C.yTop(L)&&mevcut.halka&&mevcut.altin)?T.skor(cz.aci,cz.guc):-1;
 var best=T.liste.length?T.liste[0]:null;
 if(ms>=1&&(!best||ms>=best[2]-0||ms>=req))return {L:L,sk:ms,not:'korundu'};
 if(best&&best[2]>ms){
  var cand=null;for(var k=0;k<T.liste.length&&k<40;k++){var c=T.liste[k],L2=kopya(L);L2.cozum={aci:c[0],guc:c[1]};
   var y=yolu(L2,c[0],c[1]);
   /* halka/altin yeni yoldan */
   var ok=yerlestirHA(L2,y.pts);if(ok&&dogru(L2)){cand={L:L2,sk:c[2],not:'yeni cozum'};break;}}
  if(cand)return cand;}
 if(ms>=0)return {L:L,sk:ms,not:'korundu(dusuk)'};
 return null;
}
function yerlestirHA(L,pts){var m=pts.length,used=L.yildiz.slice();
 function sec(f,mes){for(var k=0;k<60;k++){var j=Math.round(m*(f+(k%2?1:-1)*Math.floor((k+1)/2)*0.012));if(j<4||j>m-6)continue;var q=pts[j];if(q[1]>790||q[1]<60)continue;var dh=q[0]-L.hedef[0],dv=q[1]-L.hedef[1];if(dh*dh+dv*dv<(L.r+30)*(L.r+30))continue;if(!uzak(q,used,mes))continue;used.push(q);return [Math.round(q[0]),Math.round(q[1])];}return null;}
 var h=sec(0.16,100),a=sec(0.86,100);if(!h||!a)return false;L.halka=h;L.altin=a;return true;}
/* ---------- plan: hangi sira hangi seviye ---------- */
var YENI={11:'mantar',16:'kule',21:'ruz',31:'kristal',41:'buz',51:'yuzen'};
var YENIDEN={1:0,2:1,3:2,4:4,5:3,6:6,7:10,8:12,9:8,10:13,12:7,13:14,15:15,22:11,25:16,27:17,44:19};
function satir(L){return JSON.stringify(L);}
function uretTum(html,orig,cf){
 var CA=cf&&oku(cf)?JSON.parse(oku(cf)):{};function ckaydet(){if(cf)yaz(cf,JSON.stringify(CA));}
 var O=cekirdek(orig).SEVIYELER,out=[],slot,info=[];
 for(slot=1;slot<=60;slot++){
  var w=Math.floor((slot-1)/15),sonuc;
  sonuc=null;if(CA[slot]){sonuc={L:CA[slot],sk:'cache',not:'c'};}else{
  if(YENIDEN[slot]!==undefined)sonuc=koru(O[YENIDEN[slot]],w,2);
  if(!sonuc)sonuc=uret(slot,w,w===0?3:2);
  if(sonuc){if(YENI[slot])sonuc.L.yeni=YENI[slot];CA[slot]=sonuc.L;ckaydet();}}
  if(!sonuc){P('BASARISIZ slot '+slot);return LOG.join('\n');}
  out.push(sonuc.L);info.push(slot+': '+(YENIDEN[slot]!==undefined?'eski e'+YENIDEN[slot]+' '+sonuc.not:'yeni')+' skor='+sonuc.sk+' coz='+sonuc.L.cozum.aci+'/'+sonuc.L.cozum.guc);P(info[info.length-1]);
 }
 var bon=[];
 for(var b=0;b<4;b++){var s=CA[101+b]?{L:CA[101+b],sk:'c'}:uret(101+b,b,2);if(s)CA[101+b]=s.L,ckaydet();if(!s){P('BASARISIZ bonus '+b);return LOG.join('\n');}s.L.bonus=true;s.L.ad=['Balloon Party','Windy Springs','Crystal Cave','Ice Palace'][b];bon.push(s.L);P('bonus '+b+' skor='+s.sk+' coz='+s.L.cozum.aci+'/'+s.L.cozum.guc);}
 var t=oku(html),a=t.indexOf('/*SEV-BEGIN*/'),e=t.indexOf('/*SEV-END*/');
 var veri='/*SEV-BEGIN*/\nvar SEVIYELER=[\n'+out.map(satir).join(',\n')+'\n];\nvar BONUS=[\n'+bon.map(satir).join(',\n')+'\n];\n';
 yaz(html,t.slice(0,a)+veri+t.slice(e));
 return LOG.join('\n');
}
/* ---------- dogrulama ---------- */
function dogrulaTum(html){
 C=cekirdek(html);var tum=C.SEVIYELER.concat(C.BONUS),gec=0,minS=99,i,bos=[];
 tum.forEach(function(L,i){
  var cz=L.cozum,s=C.simule(L,cz.aci,cz.guc),yt=C.yTop(L);
  var ok=s.indi&&s.yildiz===yt&&s.halka&&s.altin;
  var T=Tara(L,null);var sk=T.skor(cz.aci,cz.guc);
  /* ayri ayri: aci+-1 ve guc+-2 */
  var aOk=C.simule(L,cz.aci-1,cz.guc).indi&&C.simule(L,cz.aci+1,cz.guc).indi, gOk=C.simule(L,cz.aci,cz.guc-2).indi&&C.simule(L,cz.aci,cz.guc+2).indi;
  if(ok)gec++;minS=Math.min(minS,sk);
  P((i<60?'L'+(i+1):'B'+(i-59))+' d'+L.dunya+' coz='+cz.aci+'/'+cz.guc+' yildiz='+s.yildiz+'/'+yt+' indi='+s.indi+' halka='+!!s.halka+' altin='+!!s.altin+' aci+-1='+aOk+' guc+-2='+gOk+' kutu+-'+sk+(ok?'':'  <<< HATA'));
 });
 P('GECEN '+gec+'/'+tum.length+' en dusuk tolerans kutusu +-'+minS+' aci / +-'+(2*minS)+' guc');
 return LOG.join('\n');
}
function run(argv){
 var mod=argv[0],html=argv[1];
 if(mod==='uret'){C=cekirdek(html);return uretTum(html,argv[2],argv[3]);}
 C=cekirdek(html);return dogrulaTum(html);
}
if(ISNODE){var o=run(process.argv.slice(2));console.log(o);}
