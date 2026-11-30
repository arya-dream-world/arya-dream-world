/* ADW3D doga kiti: agac, cali, kaya -> InstancedMesh (az cizim cagrisi). Liste ogesi: {x,z,s,r,ry} */
var tmpM,tmpQ,tmpP,tmpS,tmpC,tmpE;
function hazir(THREE){if(tmpM)return;tmpM=new THREE.Matrix4();tmpQ=new THREE.Quaternion();tmpP=new THREE.Vector3();tmpS=new THREE.Vector3();tmpC=new THREE.Color();tmpE=new THREE.Euler();}
function koy(THREE,m,k,px,py,pz,sx,sy,sz,ry,renk){hazir(THREE);tmpE.set(0,ry||0,0);tmpQ.setFromEuler(tmpE);tmpP.set(px,py,pz);tmpS.set(sx,sy,sz);tmpM.compose(tmpP,tmpQ,tmpS);m.setMatrixAt(k,tmpM);if(renk!==undefined)m.setColorAt(k,tmpC.set(renk));}
function bitir(m,sahne){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.castShadow=false;m.receiveShadow=false;sahne.add(m);return m;}
function dizi(THREE,geo,mat,say){return new THREE.InstancedMesh(geo,mat,Math.max(1,say));}
var YAPRAK=[0x2ecc40,0x1fb34a,0x55d63a,0x16a34a];
/* agac: govde + 3 katman yaprak = 4 cagri. liste: [{x,z,s,r}] */
export function agac(THREE,sahne,liste,mat){
  var n=liste.length,tg=dizi(THREE,new THREE.CylinderGeometry(0.07,0.1,0.5,6),mat,n),
  yap=[0,1,2].map(function(){return dizi(THREE,new THREE.ConeGeometry(0.5,0.6,7),mat,n);});
  liste.forEach(function(a,k){var s=a.s||1,r=a.r!==undefined?a.r:YAPRAK[k%4];
    koy(THREE,tg,k,a.x,0.25*s,a.z,s,s,s,0,0x8B5A2B);
    koy(THREE,yap[0],k,a.x,0.62*s,a.z,s,s,s,0,r);koy(THREE,yap[1],k,a.x,0.92*s,a.z,s*0.78,s*0.9,s*0.78,0,r);koy(THREE,yap[2],k,a.x,1.2*s,a.z,s*0.54,s*0.8,s*0.54,0,r);});
  tg.count=n;yap.forEach(function(m){m.count=n;});
  var out=[bitir(tg,sahne)].concat(yap.map(function(m){return bitir(m,sahne);}));return out;}
/* cali: tek kure InstancedMesh (1 cagri) */
export function cali(THREE,sahne,liste,mat){
  var m=dizi(THREE,new THREE.IcosahedronGeometry(0.5,0),mat,liste.length);
  liste.forEach(function(a,k){var s=a.s||0.3;koy(THREE,m,k,a.x,s*0.4,a.z,s*1.3,s,s*1.2,a.ry||0,a.r!==undefined?a.r:YAPRAK[(k+1)%4]);});
  m.count=liste.length;return bitir(m,sahne);}
/* kaya: duz dodekahedron (1 cagri) */
export function kaya(THREE,sahne,liste,mat){
  var m=dizi(THREE,new THREE.DodecahedronGeometry(0.5,0),mat,liste.length),R=[0x9aa3ad,0x8a929c,0xb0b7bf];
  liste.forEach(function(a,k){var s=a.s||0.2;koy(THREE,m,k,a.x,a.y!==undefined?a.y:s*0.5,a.z,s*1.5,s*1.1,s*1.3,a.ry||0,a.r!==undefined?a.r:R[k%3]);});
  m.count=liste.length;return bitir(m,sahne);}
