/* Happy Zoo 3D prototip sahnesi (three.js, yerel). Tycoon baslangic parkini (12x9, giris 5,8) egik 3D'de kurar. */
import * as THREE from '../lib/three/three.module.min.js';
import {kur} from './z3d-model.js?v=z3';
import * as Varlik from '../lib/adw3d/varlik.js?v=z3';
import * as Isik from '../lib/adw3d/isik.js?v=z3';
import * as Doga from '../lib/adw3d/doga-kit.js?v=z3';
import * as Hakkinda from '../lib/adw3d/hakkinda.js?v=z3';
var COLS=12,ROWS=9,M=kur(THREE);
export var API={COLS:COLS,ROWS:ROWS,arac:false,aktif:false,down:null,move:null,up:null,iptal:null};
function rngYap(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
var rnd=rngYap(20261129);
var cvs=document.getElementById('c');
var ren=new THREE.WebGLRenderer({canvas:cvs,antialias:true,powerPreference:'default',preserveDrawingBuffer:/[?&]dbg=1/.test(location.search)});
ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
ren.shadowMap.enabled=false;
var sahne=new THREE.Scene();
/* gok gradyani + sis */
(function(){var c=document.createElement('canvas');c.width=2;c.height=256;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
 g.addColorStop(0,'#3aa0ff');g.addColorStop(0.55,'#9ad8ff');g.addColorStop(1,'#d9f2ff');x.fillStyle=g;x.fillRect(0,0,2,256);
 var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;sahne.background=t;})();
sahne.fog=new THREE.Fog(0xcdeeff,26,60);
var gunes=Isik.gunes(THREE,sahne,2.0);
var lekeler=Isik.lekeler(THREE,sahne,16);
Isik.ortam(THREE,ren,sahne,'../varlik/3d/polyhaven/kloofendal_48d_partly_cloudy_puresky_1k.hdr',0.8);

/* ---- koordinat ve dinamik dunya (oyun durumundan yeniden kurulur) ---- */
function mx(x){return x-COLS/2+0.5;}function mz(y){return y-ROWS/2+0.5;}
var g=[],hab=[],yol=[],i,x,y,sonImza='',dyn=new THREE.Group();sahne.add(dyn);
function yolMu(a,b){return a>=0&&b>=0&&a<COLS&&b<ROWS&&(g[b*COLS+a]===1||g[b*COLS+a]===3);}
var buyuk=new THREE.Mesh(new THREE.PlaneGeometry(120,120),new THREE.MeshLambertMaterial({color:0x6cc83a}));buyuk.rotation.x=-Math.PI/2;buyuk.position.y=-0.05;sahne.add(buyuk);
var kutu=new THREE.BoxGeometry(1,1,1);
function tekDizi(geo,mat,say){var m=new THREE.InstancedMesh(geo,mat,Math.max(1,say));m.castShadow=false;m.receiveShadow=false;return m;}
var mtx=new THREE.Matrix4(),q=new THREE.Quaternion(),pp=new THREE.Vector3(),ss=new THREE.Vector3(),col=new THREE.Color(),eu=new THREE.Euler();
function koy(m,k,px,py,pz,sx,sy,sz,ry,renk){eu.set(0,ry||0,0);q.setFromEuler(eu);pp.set(px,py,pz);ss.set(sx,sy,sz);mtx.compose(pp,q,ss);m.setMatrixAt(k,mtx);if(renk!==undefined)m.setColorAt(k,col.set(renk));}
function bitir(m,say){if(say!==undefined)m.count=say;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;dyn.add(m);return m;}
var lm=new THREE.MeshLambertMaterial({color:0xffffff}),postG=new THREE.CylinderGeometry(0.035,0.04,0.34,6),suM=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.03,14),new THREE.MeshLambertMaterial({color:0x35b6ff}));
var cimR=[0x7ad33d,0x72cb36,0x84da45,0x6ec234],cR=[0xFF4D6D,0xFFD23F,0xFFFFFF,0xB26BFF,0xFF8A3D];
function dunyaKur(st){
  dyn.children.slice().forEach(function(c){dyn.remove(c);if(c.isInstancedMesh)c.dispose();});
  g=st.g;hab=st.hab;rnd=rngYap(20261129);yol=[];
  var gm=tekDizi(kutu,lm,COLS*ROWS),gk=0;
  for(y=0;y<ROWS;y++)for(x=0;x<COLS;x++){koy(gm,gk++,mx(x),-0.04,mz(y),1,0.1,1,0,cimR[Math.floor(rnd()*4)]);}
  bitir(gm);
  var ym=tekDizi(kutu,lm,COLS*ROWS),yk=0;
  for(y=0;y<ROWS;y++)for(x=0;x<COLS;x++)if(g[y*COLS+x]===1||g[y*COLS+x]===3){yol.push([x,y]);koy(ym,yk++,mx(x),0.0,mz(y),0.96,0.14,0.96,0,(x+y)%2?0xF0A24B:0xE58E36);}
  bitir(ym,yk);
  var gx=mx(5),gz=mz(8),ap=[{g:kutu,c:0xE53935,p:[-0.42,0.45,0],s:[0.12,0.9,0.12]},{g:kutu,c:0xE53935,p:[0.42,0.45,0],s:[0.12,0.9,0.12]},{g:kutu,c:0xFFD23F,p:[0,0.95,0],s:[1.0,0.2,0.14]},{g:kutu,c:0x2E9BFF,p:[0,0.95,0.08],s:[0.6,0.1,0.04]}];
  var km=M.birlestir(ap,M.mat);km.position.set(gx,0,gz);dyn.add(km);
  var hz=tekDizi(kutu,lm,hab.length*4),hk=0,kayaL=[];
  hab.forEach(function(h){for(var a=0;a<2;a++)for(var b=0;b<2;b++)koy(hz,hk++,mx(h.x+a),0.0,mz(h.y+b),1,0.12,1,0,(a+b)%2?h.zemin:(h.zemin-0x0a0a05));});
  bitir(hz,hk);
  hab.forEach(function(h,hi){
    var cx=mx(h.x)+0.5,cz=mz(h.y)+0.5;
    for(var r=0;r<3;r++){var ax=cx+(r%2?-0.55:0.55)*(0.6+rnd()*0.5),az=cz+(r<2?0.62:-0.62)*(0.5+rnd()*0.5),sz=0.16+rnd()*0.14;kayaL.push({x:ax,y:0.13+sz*0.3,z:az,s:sz,ry:rnd()*3});}
    var su=suM.clone();su.position.set(cx+(hi%2?0.45:-0.45),0.075,cz+(hi%2?-0.45:0.45));su.scale.set(1+hi*0.1,1,0.75);dyn.add(su);h.cx=cx;h.cz=cz;});
  if(kayaL.length)Doga.kaya(THREE,dyn,kayaL,lm);
  var postM=tekDizi(postG,lm,hab.length*30),railM=tekDizi(kutu,lm,hab.length*40),pn=0,rn=0;
  hab.forEach(function(h){
    var x0=mx(h.x)-0.5,z0=mz(h.y)-0.5;
    ['N','S','W','E'].forEach(function(s){for(var a=0;a<4;a++){var t=(a+0.5)/2,px,pz,ns=s==='N'||s==='S';
      if(s==='N'){px=x0+t;pz=z0;}if(s==='S'){px=x0+t;pz=z0+2;}if(s==='W'){px=x0;pz=z0+t;}if(s==='E'){px=x0+2;pz=z0+t;}
      if(h.kapi.k===s&&h.kapi.i===Math.floor(t))continue;
      koy(railM,rn++,px,0.2,pz,ns?0.5:0.05,0.04,ns?0.05:0.5,0,0xFFFFFF);koy(railM,rn++,px,0.31,pz,ns?0.5:0.05,0.04,ns?0.05:0.5,0,0xFFFFFF);
      koy(postM,pn++,ns?px-0.25:px,0.17,ns?pz:pz-0.25,1,1,1,0,0xC0392B);}});
    [[x0,z0],[x0+2,z0],[x0,z0+2],[x0+2,z0+2]].forEach(function(c){koy(postM,pn++,c[0],0.17,c[1],1.3,1.1,1.3,0,0xC0392B);});
    var s2=h.kapi.k,t0=h.kapi.i,we=s2==='W'||s2==='E',kx=s2==='W'?x0:s2==='E'?x0+2:x0+t0,kz=we?z0+t0:(s2==='N'?z0:z0+2);
    koy(postM,pn++,kx,0.17,kz,1.3,1.1,1.3,0,0xFFD23F);koy(postM,pn++,we?kx:kx+1,0.17,we?kz+1:kz,1.3,1.1,1.3,0,0xFFD23F);});
  bitir(postM,pn);bitir(railM,rn);
  var agL=[],cs=[],ti=0;
  (st.sus||[]).forEach(function(s){if(s.t==='agac')agL.push({x:mx(s.x),z:mz(s.y),s:1.0});else cs.push(s);});
  for(y=-4;y<ROWS+4;y++)for(x=-5;x<COLS+5;x++){var r1=rnd(),r2=rnd(),r3=rnd(),sc=0.8+r3*0.7;if(x>=0&&y>=0&&x<COLS&&y<ROWS)continue;if(r1<0.38)agL.push({x:mx(x)+(r2-0.5)*0.4,z:mz(y)+(r2-0.5)*0.4,s:sc});}
  if(agL.length)Doga.agac(THREE,dyn,agL,lm);
  var cm=tekDizi(new THREE.SphereGeometry(0.06,6,4),lm,cs.length*3),sm=tekDizi(new THREE.CylinderGeometry(0.01,0.01,0.1,4),lm,cs.length*3),ck=0;
  cs.forEach(function(c,ci){for(var k=0;k<3;k++){var px=mx(c.x)+(k-1)*0.22,pz=mz(c.y)+(k%2?0.15:-0.15);koy(sm,ck,px,0.06,pz,1,1,1,0,0x2E9A3A);koy(cm,ck,px,0.13,pz,1,1,1,0,cR[(ci+k)%5]);ck++;}});
  bitir(cm,ck);bitir(sm,ck);
  (st.tez||[]).forEach(function(p,ti){var c1=ti%2?0x2E9BFF:0xFF4D6D,c2=ti%2?0xFFD23F:0xFFFFFF,P=[{g:kutu,c:0x8B5A2B,p:[0,0.2,0.05],s:[0.7,0.4,0.4]},{g:kutu,c:0xFFD9A0,p:[0,0.42,0.05],s:[0.74,0.05,0.44]}];
    for(var d=-3;d<=3;d++)P.push({g:kutu,c:d%2?c2:c1,p:[d*0.1,0.78,-0.02],r:[0.35,0,0],s:[0.1,0.04,0.55]});
    P.push({g:kutu,c:0x8B5A2B,p:[-0.33,0.45,-0.15],s:[0.04,0.7,0.04]},{g:kutu,c:0x8B5A2B,p:[0.33,0.45,-0.15],s:[0.04,0.7,0.04]},{g:kutu,c:0xFF6FB5,p:[-0.15,0.5,0.05],s:[0.12,0.12,0.12]},{g:kutu,c:0x7CE04A,p:[0.12,0.5,0.05],s:[0.12,0.12,0.12]});
    var m=M.birlestir(P,M.mat);m.position.set(mx(p.x),0.07,mz(p.y));m.rotation.y=p.x<5?-Math.PI/2:Math.PI/2;dyn.add(m);});
  var im=hab.map(function(h){return h.x+','+h.y+h.hayvan+h.n;}).join('|');
  if(im!==sonImza){sonImza=im;hayvanlariYik();hayvanlariKur();}
}

/* ---- hayvanlar ---- */
var hayvanlar=[],kurulum=0;
function hayvanlariKur(){var tok=++kurulum,bekleyen=0,list=[];
  hab.forEach(function(h){if(!h.hayvan)return;for(var n=0;n<h.n;n++){(function(h,n){bekleyen++;
    (h.hayvan==='aslan'?Promise.resolve(M.aslan()):Varlik.olustur(h.hayvan,M)).then(function(m){if(tok!==kurulum){if(m&&m.dispose)m.dispose();return;}
      if(m){var a={m:m,h:h,x:h.cx+(n?0.35:-0.3),z:h.cz+(n?-0.3:0.3),yon:rnd()*6.28,hx:0,hz:0,bekle:rnd()*2,t:rnd()*10,sk:m.glb?1:(h.hayvan==='zurafa'?0.78:h.hayvan==='aslan'?0.7:0.66),leke:0.35};
        if(!m.glb)m.kok.scale.setScalar(a.sk);a.hx=a.x;a.hz=a.z;m.kok.position.set(a.x,0.1,a.z);sahne.add(m.kok);list.push(a);hayvanlar.push(a);}
      bekleyen--;if(!bekleyen)D.hayvanSay=hayvanlar.length;});})(h,n);}});}
function hayvanlariYik(){kurulum++;hayvanlar.forEach(function(a){if(a.m.dispose)a.m.dispose();else sahne.remove(a.m.kok);});hayvanlar.length=0;}
function acEs(a,b){var d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d;}
var HK=1;
function hayvanGuncelle(a,dt){a.t+=dt;var dx=a.hx-a.x,dz=a.hz-a.z,d=Math.sqrt(dx*dx+dz*dz),h=0;
  if(a.bekle>0){a.bekle-=dt;}else if(d<0.06){a.bekle=1+rnd()*2.5;var mg=0.4+0.2*a.sk;a.hx=a.h.cx+(rnd()*2-1)*(1-mg);a.hz=a.h.cz+(rnd()*2-1)*(1-mg);}
  else{var hd=Math.atan2(-dz,dx);a.yon+=acEs(a.yon,hd)*Math.min(1,dt*4);var sp=a.m.hiz*Math.min(1,d*3+0.3);var ddx=Math.cos(a.yon)*sp*dt*HK,ddz=-Math.sin(a.yon)*sp*dt*HK;a.x+=ddx;a.z+=ddz;a.vx=ddx;a.vz=ddz;h=Math.min(1,sp/a.m.hiz);}
  var zy=0,sp=0;if(a.zip>0){a.zip-=dt;var f=1-Math.max(0,a.zip)/0.9;zy=Math.abs(Math.sin(f*Math.PI*2))*0.35;sp=f*Math.PI*2;if(a.zip<=0)a.zip=0;}
  a.m.kok.position.set(a.x,0.1+zy,a.z);a.m.kok.rotation.y=a.yon+sp;a.m.anim(a.t,h);}

/* ---- ziyaretciler ---- */
var zvs=[],ZS=4;
function komsu(a,b){var r=[];[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){if(yolMu(a+d[0],b+d[1]))r.push([a+d[0],b+d[1]]);});return r;}
for(i=0;i<ZS;i++){var mi=M.insan(i);
  var v={m:mi,cx:5,cy:8,px:5,py:8,tx:5,ty:8,ilerle:1,yon:0,t:rnd()*10,yan:(rnd()-0.5)*0.3,once:null,bekle:i*1.2};
  mi.kok.scale.setScalar(0.78);mi.kok.position.set(mx(5),-5,mz(8));sahne.add(mi.kok);zvs.push(v);}
function ziyaretciGuncelle(v,dt){v.t+=dt;if(v.bekle>0){v.bekle-=dt;return;}
  if(v.ilerle>=1){v.cx=v.tx;v.cy=v.ty;var k=komsu(v.cx,v.cy);if(!k.length){v.cx=v.tx=v.px=5;v.cy=v.ty=v.py=8;v.once=null;v.ilerle=1;v.m.kok.position.set(mx(5),0.07,mz(8));return;}var aday=k.filter(function(c){return !v.once||c[0]!==v.px||c[1]!==v.py;});if(!aday.length)aday=k;
    var s=aday[Math.floor(rnd()*aday.length)];v.px=v.cx;v.py=v.cy;v.tx=s[0];v.ty=s[1];v.ilerle=0;v.once=1;v.yan=(rnd()-0.5)*0.3;}
  v.ilerle=Math.min(1,v.ilerle+dt*v.m.hiz/0.75*1.0);
  var e=v.ilerle,ax=v.px,ay=v.py,bx=v.tx,by=v.ty,dx=bx-ax,dy=by-ay,gx=mx(ax+dx*e),gz=mz(ay+dy*e);
  /* serit kaymasi: hareket dikine */
  gx+=-dy*v.yan;gz+=dx*v.yan;
  var hd=Math.atan2(-dy,dx);v.yon+=acEs(v.yon,hd)*Math.min(1,dt*8);
  v.m.kok.position.set(gx,0.07,gz);v.m.kok.rotation.y=v.yon;v.m.anim(v.t,1);}

/* ---- kamera: egik izometrik, kaydirma + yakinlastirma ---- */
var kam=new THREE.PerspectiveCamera(28,1,1,150);
var hedef=new THREE.Vector3(0,0,0.3),mesafe=22,mesMin=8,mesMax=34,YAW=Math.PI/4,PITCH=0.82;
function kamGuncelle(){var cp=Math.cos(PITCH),sp=Math.sin(PITCH);
  kam.position.set(hedef.x+Math.sin(YAW)*cp*mesafe,hedef.y+sp*mesafe,hedef.z+Math.cos(YAW)*cp*mesafe);kam.lookAt(hedef);}
function sinirla(){var lx=COLS/2-1.5+(mesafe/mesMax)*2,lz=ROWS/2-1.2+(mesafe/mesMax)*2;hedef.x=Math.max(-lx,Math.min(lx,hedef.x));hedef.z=Math.max(-lz,Math.min(lz,hedef.z));mesafe=Math.max(mesMin,Math.min(mesMax,mesafe));}
function sigdir(w,h){/* tum izgara ekrana sigsin: mesafe, gorunur genislik/yukseklige gore */
  var asp=w/h,fovv=kam.fov*Math.PI/180,hh=Math.tan(fovv/2),ww=hh*asp,R=Math.sqrt(COLS*COLS+ROWS*ROWS)/2+0.8;
  var dv=R*0.78/hh,dh=R*0.95/ww;mesMax=Math.max(30,Math.max(dv,dh)*1.4);return Math.max(mesMin+2,Math.min(mesMax,Math.max(dv*0.8,dh*0.75,mesMin+4)));}
function boyut(){var w=Math.max(1,Math.floor(window.innerWidth||document.documentElement.clientWidth||1)),h=Math.max(1,Math.floor(window.innerHeight||document.documentElement.clientHeight||1));
  ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ren.setSize(w,h,false);kam.aspect=w/h;kam.updateProjectionMatrix();
  var bak=w<h;kam.fov=bak?34:28;kam.updateProjectionMatrix();mesafe=sigdir(w,h);sinirla();kamGuncelle();}
var yerC=new THREE.Vector3();
API.hucre=function(px,py){if(!yerBul(px,py,yerC))return null;var cx=Math.floor(yerC.x+COLS/2),cy=Math.floor(yerC.z+ROWS/2);return (cx<0||cy<0||cx>=COLS||cy>=ROWS)?null:[cx,cy];};
var raycast=new THREE.Raycaster(),zemP=new THREE.Plane(new THREE.Vector3(0,1,0),0),nd=new THREE.Vector2(),yerA=new THREE.Vector3(),yerB=new THREE.Vector3();
function yerBul(px,py,out){var r=cvs.getBoundingClientRect();nd.set((px-r.left)/r.width*2-1,-((py-r.top)/r.height)*2+1);raycast.setFromCamera(nd,kam);return raycast.ray.intersectPlane(zemP,out);}
var ptr={},sonOrta=null,sonMes=0;
function ptrList(){return Object.keys(ptr).map(function(k){return ptr[k];});}
cvs.addEventListener('pointerdown',function(e){try{cvs.setPointerCapture(e.pointerId);}catch(_){}ptr[e.pointerId]={x:e.clientX,y:e.clientY};var l=ptrList();if(l.length===2){if(API.aktif){API.aktif=false;if(API.iptal)API.iptal();}sonMes=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);}
  else if(API.arac&&API.down){API.aktif=true;API.down(API.hucre(e.clientX,e.clientY));}e.preventDefault();});
cvs.addEventListener('pointermove',function(e){var p=ptr[e.pointerId];if(!p)return;var l=ptrList();
  if(l.length===1&&API.aktif){if(API.move)API.move(API.hucre(e.clientX,e.clientY));}
  else if(l.length===1){if(yerBul(p.x,p.y,yerA)&&yerBul(e.clientX,e.clientY,yerB)){hedef.x+=yerA.x-yerB.x;hedef.z+=yerA.z-yerB.z;sinirla();kamGuncelle();}}
  p.x=e.clientX;p.y=e.clientY;
  if(l.length===2){var d=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);if(sonMes>0&&d>0){mesafe*=sonMes/d;sinirla();kamGuncelle();}sonMes=d;}
  e.preventDefault();});
function birak(e,tamam){if(API.aktif){API.aktif=false;if(tamam&&API.up)API.up(API.hucre(e.clientX,e.clientY));else if(API.iptal)API.iptal();}delete ptr[e.pointerId];sonMes=0;}
cvs.addEventListener('pointerup',function(e){birak(e,true);});cvs.addEventListener('pointercancel',function(e){birak(e,false);});cvs.addEventListener('lostpointercapture',function(e){birak(e,false);});
cvs.addEventListener('wheel',function(e){e.preventDefault();mesafe*=Math.exp(e.deltaY*0.0012);sinirla();kamGuncelle();},{passive:false});
window.addEventListener('resize',boyut);window.addEventListener('orientationchange',function(){setTimeout(boyut,200);});

/* ---- onizleme ve pop ---- */
var onM=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x2ecc40,transparent:true,opacity:0.55,depthWrite:false}));onM.rotation.x=-Math.PI/2;onM.visible=false;onM.renderOrder=5;sahne.add(onM);
API.onizle=function(cx,cy,w,h,ok){if(cx==null){onM.visible=false;return;}onM.visible=true;onM.scale.set(w,h,1);onM.position.set(mx(cx)+(w-1)/2,0.16,mz(cy)+(h-1)/2);onM.material.color.set(ok?0x2ecc40:0xe53935);};
var pops=[],popG=new THREE.BoxGeometry(0.4,0.4,0.4);
API.pop=function(cx,cy,w){var m=new THREE.Mesh(popG,new THREE.MeshBasicMaterial({color:0xFFE066,transparent:true,opacity:0.9}));m.position.set(mx(cx)+((w||1)-1)/2,0.3,mz(cy)+((w||1)-1)/2);sahne.add(m);pops.push({m:m,t:0});};
function popGuncelle(dt){for(var k=pops.length-1;k>=0;k--){var p=pops[k];p.t+=dt;var f=Math.min(1,p.t/0.45);p.m.position.y=0.3+Math.sin(f*Math.PI)*0.6;p.m.scale.setScalar(1+f*1.5);p.m.material.opacity=0.9*(1-f);if(f>=1){sahne.remove(p.m);p.m.material.dispose();pops.splice(k,1);}}}
var pv=new THREE.Vector3();
API.proje=function(wx,wy,wz){var r=cvs.getBoundingClientRect();pv.set(wx,wy,wz).project(kam);return {x:r.left+(pv.x+1)/2*r.width,y:r.top+(1-pv.y)/2*r.height};};
API.hucreEkran=function(cx,cy,y){return API.proje(mx(cx),y||0,mz(cy));};
API.ziyaretciler=function(){return zvs.map(function(v){var p=v.m.kok.position,e=API.proje(p.x,1.5,p.z);return {x:v.cx,y:v.cy,ilerle:v.ilerle,bekle:v.bekle,sx:e.x,sy:e.y};});};
API.zBekle=function(i,sn){var v=zvs[i];if(!v||v.ilerle<1||v.bekle>0)return false;v.bekle=sn;return true;};
/* sevme: hayvanlari zipla/dondur; sev(ad) o turun hepsini, dokunma tek hayvani */
API.sev=function(ad){var n=0;hayvanlar.forEach(function(a){if(a.h.hayvan===ad){a.zip=0.9;n++;}});return n;};
API.hayvanHab=function(ad){for(var k=0;k<hayvanlar.length;k++)if(hayvanlar[k].h.hayvan===ad)return hayvanlar[k].h;return null;};
API.hayvanDokun=null;
var tp=null,hk=new THREE.Vector2(),hr=new THREE.Raycaster();
cvs.addEventListener('pointerdown',function(e){tp=(!API.arac&&!API.aktif)?{x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId}:null;});
cvs.addEventListener('pointerup',function(e){var q=tp;tp=null;if(!q||q.id!==e.pointerId||API.arac||Object.keys(ptr).length>1)return;
  if(Math.hypot(e.clientX-q.x,e.clientY-q.y)>10||performance.now()-q.t>600)return;
  var r=cvs.getBoundingClientRect();hk.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);hr.setFromCamera(hk,kam);
  var best=null,bd=1e9;hayvanlar.forEach(function(a){var h=hr.intersectObject(a.m.kok,true);if(h.length&&h[0].distance<bd){bd=h[0].distance;best=a;}});
  if(!best){var pp=yerBul(e.clientX,e.clientY,yerA);if(pp){hayvanlar.forEach(function(a){var d=Math.hypot(a.x-yerA.x,a.z-yerA.z);if(d<1.3&&d<bd){bd=d;best=a;}});}}
  if(!best)return;best.zip=0.9;var p=API.proje(best.x,1.0,best.z);if(API.hayvanDokun)API.hayvanDokun(best.h.hayvan,best.h,p.x,p.y);});
API.kur=dunyaKur;
/* ---- dongu ---- (rAF + setTimeout yedegi: gizli sekmede de ilerler) ---- */
var son=0,bekliyor=false,kareMs=16,rafId=0,tmoId=0;
function kare(ts){if(!bekliyor)return;bekliyor=false;if(rafId){cancelAnimationFrame(rafId);rafId=0;}if(tmoId){clearTimeout(tmoId);tmoId=0;}
  ts=ts||performance.now();var dt=son?Math.min(0.05,Math.max(0,(ts-son)/1000)):0.016;son=ts;var t0=performance.now();
  hayvanlar.forEach(function(a){hayvanGuncelle(a,dt);lekeler.koy(hayvanlar.indexOf(a),a.x,a.z,a.leke||0.35);});lekeler.say(hayvanlar.length);
  zvs.forEach(function(v){ziyaretciGuncelle(v,dt);});popGuncelle(dt);
  odakUygula();ren.render(sahne,kam);
  var ms=performance.now()-t0;kareMs=kareMs*0.9+ms*0.1;
  var inf=ren.info;D.kareMs=Math.round(kareMs*100)/100;D.drawCalls=inf.render.calls;D.ucgen=inf.render.triangles;
  R3.calls=inf.render.calls;R3.tris=inf.render.triangles;R3.kareMs=D.kareMs;R3.geo=inf.memory.geometries;R3.tex=inf.memory.textures;R3.klipler=Array.from(Varlik.KLIPLER);
  D.kamera={x:Math.round(hedef.x*100)/100,z:Math.round(hedef.z*100)/100,mesafe:Math.round(mesafe*100)/100};
  baslat();}
function baslat(){if(bekliyor)return;bekliyor=true;rafId=requestAnimationFrame(kare);tmoId=setTimeout(function(){tmoId=0;kare(performance.now());},document.hidden?100:250);}
document.addEventListener('visibilitychange',function(){son=0;});
var R3={calls:0,tris:0,kareMs:0,geo:0,tex:0,klipler:[]};
var D={kareMs:0,drawCalls:0,ucgen:0,kamera:{x:0,z:0,mesafe:0},hayvanSay:0,ziyaretciSay:zvs.length,r3d:R3};
boyut();hayvanlariKur();Hakkinda.kur(document.body);baslat();
/* dbg: yalniz okunur gorunum; en son satir */
window.Z3D={};
Object.defineProperty(window.Z3D,'dbg',{get:function(){return D;},enumerable:true});
D.hakkindaKayit=Hakkinda.ATIF.length;
D.kurYik=function(n){n=n||1;for(var q=0;q<n;q++){hayvanlariYik();hayvanlariKur();}};
var odakAd=null,odakV=new THREE.Vector3();
function dunyaXZ(a){a.m.kok.updateMatrixWorld(true);return a.m.kok.getWorldPosition(new THREE.Vector3());}
function odakUygula(){if(!odakAd)return;var a=null;hayvanlar.forEach(function(q){if(!a&&q.h.hayvan===odakAd)a=q;});if(!a)return;
  var p=dunyaXZ(a),y=a.yon;kam.position.set(p.x+Math.sin(y)*4,p.y+0.9,p.z+Math.cos(y)*4);odakV.set(p.x,p.y+0.5,p.z);kam.lookAt(odakV);}
D.hayvanlar=function(){return hayvanlar.map(function(a){var p=dunyaXZ(a);return {tur:a.h.hayvan,x:p.x,z:p.z,glb:!!a.m.glb};});};
D.odak=function(ad){odakAd=ad||null;if(!odakAd)kamGuncelle();return odakAd;};
D.foto=function(){odakUygula();ren.render(sahne,kam);return cvs.toDataURL('image/png');};
function bakisAcisi(a){var kok=a.m.kok;kok.updateMatrixWorld(true);var bx=new THREE.Box3().setFromObject(kok),mrk=bx.getCenter(new THREE.Vector3()),bas=null,i;
  kok.traverse(function(o){if(o.name&&/head/i.test(o.name)&&!/band/i.test(o.name)&&(!bas||o.name.length>bas.name.length&&/end/i.test(o.name)&&o.name.indexOf(bas.name.split('_end')[0])===0))bas=o;});
  var hp=new THREE.Vector3();
  if(bas)bas.getWorldPosition(hp);
  else{var best=-1e9;kok.traverse(function(o){if(o.isMesh&&o.geometry&&o.geometry.attributes.position){var ps=o.geometry.attributes.position,v=new THREE.Vector3();for(i=0;i<ps.count;i+=3){v.fromBufferAttribute(ps,i).applyMatrix4(o.matrixWorld);if(v.y>best){best=v.y;hp.copy(v);}}}});}
  return Math.atan2(-(hp.z-mrk.z),hp.x-mrk.x)*180/Math.PI;}
function nrm(d){while(d>180)d-=360;while(d<-180)d+=360;return d;}
var yonKanca=function(){return hayvanlar.map(function(a){var hz=(a.vx||a.vz)?Math.atan2(-a.vz,a.vx)*180/Math.PI:null,bk=a.m.glb?bakisAcisi(a):null;
  return {ad:a.h.hayvan,hizAci:hz,bakisAci:bk,fark:(hz!==null&&bk!==null)?nrm(bk-hz):null};});};
var hizliKanca=function(k){HK=+k||1;return HK;};
API.dbg={yon:yonKanca,hizli:hizliKanca,r3d:R3,durum:Varlik.DURUM,hakkindaKayit:D.hakkindaKayit,kurYik:D.kurYik,hayvanlar:D.hayvanlar,odak:D.odak,foto:D.foto,get dbg(){return D;}};
