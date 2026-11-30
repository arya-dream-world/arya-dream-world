/* Ciftlik G2 (video maddeleri): urun tasima izi + sepet pati, yumusak mekan gecisi, ortak parti dansi.
   Ceza/olum/enerji/bekleme/fiyat yok. CIFTLIK.videoKanca + tepkiKanca + ek. */
(function(){'use strict';
var C=window.CIFTLIK;if(!C||!C.ek||!C.videoKanca)return;
var KIT=C.kit,K=KIT.K,daire=KIT.daire,yuvarlak=KIT.yuvarlak,yildizYol=KIT.yildizYol,PI=Math.PI;
var cv=document.getElementById('c'),SKEY='adw.ciftlik.sus';
var reduce=!!C.reduce;
var PAT=[0,2,4,5,4,2,3,1,0,2,4,6,5,4,3,2];
var iz=[],IZMAX=30,notlar=[],NMAX=16,izSay=0,ucan=0,sq=-9,gecT=-9,gecId=null,gecDir='',acSon=-9,ms=0;
var P={acik:false,t0:0,tEnd:0,sira:[],hop:{},son:-1,beat:0,odul:false,ring:null,tap:0};
var BTN={x:0,y:0,w:68,h:68},btnKey='',btnT=-9,lastTes=-1;C.ekRect&&C.ekRect('video',function(){return BTN;});
function nowS(){return performance.now()/1000;}
function ease(u){u=u<0?0:u>1?1:u;return u*u*(3-2*u);}
function dur(){try{return C.durum();}catch(e){return null;}}
function bos(){try{var d=dur();if(!d||d.mod!=='hub'||d.popup)return false;var g=window.__dbg;if(g.mini&&g.mini.acik)return false;if(g.magaza&&g.magaza.acik)return false;return true;}catch(e){return false;}}
function ses(i){try{C.ses(((i%10)+10)%10);}catch(e){}}
function maxd(x,y,W,H){return Math.sqrt(Math.max(x,W-x)*Math.max(x,W-x)+Math.max(y,H-y)*Math.max(y,H-y))+10;}
function halka(c,x,y,r){c.lineWidth=7;c.strokeStyle=K.koyu;c.beginPath();c.arc(x,y,r,0,2*PI);c.stroke();c.lineWidth=3;c.strokeStyle=K.krem;c.beginPath();c.arc(x,y,r-5,0,2*PI);c.stroke();}
/* ---- 2) mekan gecisi ---- */
function acCiz(c,q,id,fn,T){var d=dur(),k=null;try{k=C.konum(id);}catch(e){}acSon=performance.now();gecT=-9;
 var W=d?d.W:cv.clientWidth,H=d?d.H:cv.clientHeight,DPR=cv.width/Math.max(1,W),x=k?k.px:W/2,y=k?k.py:H/2,r=maxd(x,y,W,H)*(1-Math.pow(1-q,3));
 c.save();c.setTransform(DPR,0,0,DPR,0,0);c.beginPath();c.arc(x,y,r,0,2*PI);c.clip();fn(T);c.restore();
 c.setTransform(DPR,0,0,DPR,0,0);if(q<0.97)halka(c,x,y,r);}
function kapa(id){gecT=nowS();gecId=id;gecDir='kapa';}
function kapaCiz(c,T){var u=(T-gecT)/0.36;if(u>=1||u<0||reduce){gecT=-9;return;}
 var d=dur(),k=null;try{k=C.konum(gecId);}catch(e){}if(!d)return;var W=d.W,H=d.H,x=k?k.px:W/2,y=k?k.py:H/2,r=maxd(x,y,W,H)*(1-Math.pow(1-u,3));
 c.save();c.globalAlpha=0.92*(1-u*u);c.fillStyle=K.krem;c.beginPath();c.rect(0,0,W,H);c.arc(x,y,r,0,2*PI,true);c.fill('evenodd');c.restore();if(u<0.97)halka(c,x,y,r);}
/* ---- 1) urun izi + sepet pati ---- */
function izFn(f,fx,fy,e){izSay++;var ok=f.kind==='urun'||f.kind==='teslim'||f.kind==='havuc'||f.kind==='yildiz';if(!ok)return;
 var cx=window.__cxv;if(cx){}
 if(!f.zi||performance.now()-f.zi>45){f.zi=performance.now();if(iz.length>=IZMAX)iz.shift();iz.push({x:fx+(Math.random()-0.5)*10,y:fy+(Math.random()-0.5)*10,t:0,d:0.55,r:7+Math.random()*5});}}
function haloCiz(c,f,fx,fy){if(f.kind==='yildiz')return;c.globalAlpha=0.6;daire(c,fx,fy,27,'#FFFFFF',K.koyu,4);c.globalAlpha=1;}
function vardi(f){if(f.kind==='urun'&&!reduce)sq=nowS();}
function sepetCiz(c,bg,b,DPR){if(sq<0)return;var u=(nowS()-sq)/0.42;if(u>=1){sq=-9;return;}if(!bg||!bg.width)return;
 var sy=1+0.14*Math.sin(u*PI),sx=1+0.09*Math.abs(Math.sin(u*PI*2))*(1-u),ox=b.x-8,oy=b.y-b.h*0.28,ow=b.w+16,oh=b.h*1.28+6,sc=bg.width/Math.max(1,bg.width/DPR);
 c.save();c.translate(ox+ow/2,oy+oh);c.scale(sx,sy);c.drawImage(bg,ox*sc,oy*sc,ow*sc,oh*sc,-ow/2,-oh,ow,oh);c.restore();}
function parcGuncelle(c,dt){var i,o;
 for(i=iz.length-1;i>=0;i--){o=iz[i];o.t+=dt;if(o.t>=o.d){iz.splice(i,1);continue;}var a=1-o.t/o.d;c.globalAlpha=a;yildizYol(c,o.x,o.y-o.t*14,o.r*(0.5+a*0.5));c.fillStyle=K.sari;c.fill();c.lineWidth=2.5;c.strokeStyle=K.koyu;c.stroke();c.globalAlpha=a*0.9;daire(c,o.x-o.r*0.2,o.y-o.t*14-o.r*0.2,1.8,'#fff');}
 for(i=notlar.length-1;i>=0;i--){o=notlar[i];o.t+=dt;if(o.t>=1.1){notlar.splice(i,1);continue;}var a2=1-o.t/1.1,nx=o.x+Math.sin(o.t*5+o.p)*8,ny=o.y-o.t*70;c.globalAlpha=a2;c.fillStyle=o.c;c.strokeStyle=K.koyu;c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny);c.lineTo(nx+6,ny-20);c.stroke();c.beginPath();c.ellipse(nx,ny,7,5,-0.4,0,2*PI);c.fill();c.stroke();}
 c.globalAlpha=1;}
/* ---- 3) parti ---- */
function sticker(){try{var a=JSON.parse(localStorage.getItem(SKEY)||'[]');if(!Array.isArray(a))a=[];var e=[],i;for(i=0;i<24;i++)if(a.indexOf(i)<0)e.push(i);if(!e.length)return -1;var n=e[Math.floor(Math.random()*e.length)];a.push(n);localStorage.setItem(SKEY,JSON.stringify(a));return n;}catch(x){return -1;}}
function partiBasla(){if(P.acik||gecT>0)return;var l=[];try{l=window.__dbg.hayvanlar.map(function(h){return h.id;});}catch(e){}if(l.length<2)return;
 P.acik=true;P.t0=nowS();P.tEnd=P.t0+1.2+15;P.sira=l;P.hop={};P.beat=0;P.odul=false;P.rwd=false;P.son=-1;P.tap=0;P.bit=false;}
function partiBit(){if(P.bit)return;P.bit=true;P.tEnd=Math.min(P.tEnd,nowS()-0.0);P.t0=Math.min(P.t0,P.tEnd-1.2);P.odul=true;}
function faz(T){/* gather 0-1.2, dans, return 1.2 sn */var u1=(T-P.t0)/1.2,u2=(T-P.tEnd)/1.2;if(u2>=1)return -1;return u2>0?1-ease(u2):ease(u1);}
var MO={dx:0,dy:0,rot:0,sx:1,sy:1,gizli:false};
function hook(h,T){if(!P.acik)return null;var i=P.sira.indexOf(h.d.id);if(i<0)return null;var p=faz(T);if(p<0)return null;
 var d=dur();if(!d)return null;var n=P.sira.length,A=d.D.alan,cxp=A.x+A.w/2,cyp=A.y+A.h*0.5,rx=Math.min(A.w*0.34,200),ry=Math.min(A.h*0.3,150),an=i/n*2*PI-PI/2;
 var tx=cxp+Math.cos(an)*rx,ty=cyp+Math.sin(an)*ry,ph=T*PI*2+i*0.9,m=reduce?0.3:1;
 var dy=-Math.abs(Math.sin(T*PI*2+i*0.5))*h.s*0.12*p*m,rot=Math.sin(ph)*0.1*p*m,hp=P.hop[h.d.id];
 if(hp){var u=(T-hp)/0.45;if(u>=1)delete P.hop[h.d.id];else if(u>=0)dy-=Math.sin(u*PI)*h.s*0.4*m;}
 MO.dx=(tx-h.px)*p;MO.dy=(ty-h.py)*p+dy;MO.rot=rot;MO.sx=MO.sy=1-0.2*p;MO.gizli=true;return MO;}
function topla(id,T){var k=null;try{k=C.konum(id);}catch(e){}return k;}
function dokun(x,y,T){var d=dur();if(!d)return;var best=null,bd=1e9;for(var i=0;i<P.sira.length;i++){var id=P.sira[i],k=topla(id,T);if(!k)continue;var A=d.D.alan,n=P.sira.length,an=i/n*2*PI-PI/2,p=faz(T);if(p<0)p=0;var tx=A.x+A.w/2+Math.cos(an)*Math.min(A.w*0.34,200),ty=A.y+A.h*0.5+Math.sin(an)*Math.min(A.h*0.3,150),dx=x-(k.px+(tx-k.px)*p),dy=y-(k.py+(ty-k.py)*p),dd=dx*dx+dy*dy;if(dd<bd){bd=dd;best=id;}}
 if(best&&bd<Math.pow(Math.max(64,(topla(best,T)||{s:100}).s*0.55),2)){P.hop[best]=T;P.tap++;ses(P.sira.indexOf(best)+P.tap);if(notlar.length<NMAX)notlar.push({x:x,y:y-10,t:0,p:Math.random()*6,c:K.pembe});C.patla(x,y,'yildiz',2);}}
function partiGuncelle(T){if(!P.acik)return;var p=faz(T);if(p<0){P.acik=false;return;}
 if(T>=P.tEnd&&!P.odul){P.odul=true;}
 if(T>=P.tEnd-0.001&&!P.rwd){P.rwd=true;var n=sticker(),d=dur(),A=d&&d.D.alan;if(A){C.patla(A.x+A.w/2,A.y+A.h/2,'yildiz',10);C.patla(A.x+A.w/2,A.y+A.h/2,'kalp',n<0?10:5);}ses(9);}
 if(T<P.tEnd){var b=Math.floor((T-P.t0-1.0)/0.5);if(b>P.beat&&T-P.t0>1.0){P.beat=b;ses(PAT[b%PAT.length]);if(notlar.length<NMAX){var d2=dur(),A2=d2&&d2.D.alan;if(A2)notlar.push({x:A2.x+A2.w*(0.2+0.6*((b*37)%10)/10),y:A2.y+A2.h*0.55,t:0,p:b,c:b%2?K.sari:K.pembe});}}}}
/* ---- dugme ---- */
function rcs(){var l=[],g=window.__dbg,d=g.dugmeler,m=g.magaza,s=g.surpriz,mi=g.mini;if(d){['ses','kavanoz','geri','sepet','tezgah','ziyaretci'].forEach(function(k){if(d[k])l.push(d[k]);});}
 if(m&&m.dugme)l.push(m.dugme);if(s&&s.albumDugme)l.push(s.albumDugme);if(mi&&mi.dugme)l.push(mi.dugme);if(s&&s.yikamaDugme)l.push(s.yikamaDugme);return l;}
function kes(a,b,p){return a.x<b.x+b.w+p&&a.x+a.w+p>b.x&&a.y<b.y+b.h+p&&a.y+a.h+p>b.y;}
function btnKonum(){var d=dur();if(!d)return;var W=d.W,H=d.H,SA=d.SA,l;try{l=rcs();}catch(e){return;}
 var ys=[SA.t+8,SA.t+84,SA.t+160],x0=SA.l+108,i,j,r;
 for(j=0;j<ys.length;j++)for(i=0;x0+i*76+68<=W-SA.r;i++){r={x:x0+i*76,y:ys[j],w:68,h:68};var ok=true;for(var q=0;q<l.length;q++)if(kes(r,l[q],4)){ok=false;break;}if(ok){BTN=r;return;}}
 BTN={x:W-SA.r-76,y:SA.t+160,w:68,h:68};}
function btnCiz(c,T){var b=BTN,x=b.x+b.w/2,y=b.y+b.h/2,pl=P.acik?1:(reduce?1:1+0.04*Math.sin(T*3));
 daire(c,x,y+3,b.w/2*pl,'rgba(61,61,61,.25)');daire(c,x,y,b.w/2*pl,P.acik?K.sari:K.krem,K.koyu,4);c.globalAlpha=0.7;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(x,y,b.w/2*pl-8,3.5,4.6);c.stroke();c.globalAlpha=1;
 c.fillStyle=K.pembe;c.strokeStyle=K.koyu;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x-7,y+11);c.lineTo(x-7,y-12);c.lineTo(x+13,y-16);c.lineTo(x+13,y+7);c.stroke();c.beginPath();c.ellipse(x-12,y+12,7,5,-0.4,0,2*PI);c.fill();c.stroke();c.beginPath();c.ellipse(x+8,y+8,7,5,-0.4,0,2*PI);c.fill();c.stroke();}
/* ---- ek ---- */
var sonT=0;
C.ek({
 bas:function(x,y){var T=nowS();if(gecT>0&&gecDir==='kapa'&&T-gecT<0.36)return true;
  if(P.acik){if(P.bit)return true;if(x>=BTN.x&&x<=BTN.x+BTN.w&&y>=BTN.y&&y<=BTN.y+BTN.h){if(T-P.t0>0.3)partiBit();return true;}dokun(x,y,T);return true;}
  if(bos()&&x>=BTN.x-4&&x<=BTN.x+BTN.w+4&&y>=BTN.y-4&&y<=BTN.y+BTN.h+4){partiBasla();return true;}return false;},
 geri:function(){if(P.acik){partiBit();return true;}return false;},
 ciz:function(c,T){var t0=performance.now(),dt=sonT?Math.min(0.05,T-sonT):0.016;sonT=T;ucan=izSay;izSay=0;
  var d=dur();if(d&&d.mod==='hub'){var key=d.W+'|'+d.H;if(key!==btnKey||t0-btnT>2000){btnKey=key;btnT=t0;btnKonum();}
   var tes=d.teslim|0;if(lastTes<0)lastTes=tes;if(tes>=lastTes+6&&bos()&&!P.acik){lastTes=tes;partiBasla();}}
  partiGuncelle(T);parcGuncelle(c,dt);if(gecT>0)kapaCiz(c,T);
  if(d&&d.mod==='hub'&&(P.acik||bos()))btnCiz(c,T);
  ms+=(performance.now()-t0-ms)*0.05;},
 dbg:null});
C.tepkiKanca(hook);
C.videoKanca({acCiz:acCiz,kapa:kapa,iz:izFn,halo:haloCiz,vardi:vardi,sepetCiz:sepetCiz});
C.ekDbg('video',function(){return {gecis:(performance.now()-acSon<120)||(gecT>0&&nowS()-gecT<0.4),ucan:ucan,parti:{acik:P.acik&&!P.bit,kapaniyor:P.acik&&!!P.bit,dansci:P.acik?P.sira.length:0,tap:P.tap},parcacik:iz.length+notlar.length,ms:+ms.toFixed(3),dugme:{x:Math.round(BTN.x),y:Math.round(BTN.y),w:BTN.w,h:BTN.h}};});
})();
