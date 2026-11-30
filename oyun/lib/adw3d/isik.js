/* ADW3D isik: HDRI ortam (PMREM bir kez), yumusak gunes, yuvarlak golge lekesi (tek InstancedMesh). */
import {HDRLoader} from '../three/addons/loaders/HDRLoader.js';
var pmremYapildi=false;
export function gunes(THREE,sahne,siddet){
  var g=new THREE.DirectionalLight(0xfff1d0,siddet||2.0);g.position.set(-9,16,7);g.castShadow=false;sahne.add(g);
  sahne.add(new THREE.HemisphereLight(0xbfe6ff,0x6fbf3a,1.0));return g;}
/* HDRI -> sahne.environment. PMREM yalniz bir kez; hata olursa sessizce yalniz gunes/hemisfer kalir. */
export function ortam(THREE,ren,sahne,url,siddet){
  if(pmremYapildi)return Promise.resolve(false);
  return new Promise(function(coz){var bitti=false;function son(v){if(!bitti){bitti=true;coz(v);}}
    setTimeout(function(){son(false);},20000);
    try{new HDRLoader().load(url,function(tex){if(bitti)return;try{
      tex.mapping=THREE.EquirectangularReflectionMapping;
      var pm=new THREE.PMREMGenerator(ren),rt=pm.fromEquirectangular(tex);
      sahne.environment=rt.texture;sahne.environmentIntensity=siddet||0.8;
      tex.dispose();pm.dispose();pmremYapildi=true;son(true);}catch(e){son(false);}},undefined,function(){son(false);});}catch(e){son(false);}});}
/* golge lekeleri: lekeler(n) -> {mesh, koy(k,x,z,yaricap), say(n)} ; 1 cizim cagrisi */
var lekeTex=null;
function lekeDoku(THREE){if(lekeTex)return lekeTex;var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);
  g.addColorStop(0,'rgba(0,0,0,0.45)');g.addColorStop(0.6,'rgba(0,0,0,0.22)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
  lekeTex=new THREE.CanvasTexture(c);return lekeTex;}
export function lekeler(THREE,sahne,enFazla){
  var geo=new THREE.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);
  var mat=new THREE.MeshBasicMaterial({map:lekeDoku(THREE),transparent:true,depthWrite:false,fog:true});
  var m=new THREE.InstancedMesh(geo,mat,enFazla);m.renderOrder=1;m.frustumCulled=false;m.count=0;sahne.add(m);
  var mt=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3();
  return {mesh:m,
    koy:function(k,x,z,r,y){p.set(x,y===undefined?0.09:y,z);s.set(r*2,1,r*2);mt.compose(p,q,s);m.setMatrixAt(k,mt);m.instanceMatrix.needsUpdate=true;},
    say:function(n){m.count=Math.min(n,enFazla);},
    yok:function(){sahne.remove(m);geo.dispose();mat.dispose();}};}
