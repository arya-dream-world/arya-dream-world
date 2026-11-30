/* ADW3D varlik: GLB yukleme + onbellek, SkeletonUtils klonu, klip beyaz listesi, olcek/yon tablosu, kodlu D0 yedegi. */
import * as THREE from '../three/three.module.min.js';
import {GLTFLoader} from '../three/addons/loaders/GLTFLoader.js';
import {clone as skKlon} from '../three/addons/utils/SkeletonUtils.js';
var KOK=new URL('../../varlik/3d/',import.meta.url).href;
export var BEYAZ=['yürü','bekle','ye','otur','zıpla','selam','evet'];
/* tur tablosu: klip = {beyaz-ad: dosyadaki klip adi}; boy = dunya birimi yukseklik; yon = ileri eksen duzeltmesi (rad); hiz = yuruyus hizi; yedek = kodlu D0 model adi */
export var TUR={
  panda:{dosya:'polypizza/panda.glb',klip:{'yürü':'Walk','bekle':'Idle','ye':'Sitting_Eating','zıpla':'Jump','selam':'Wave','evet':'Yes'},boy:0.8,yon:Math.PI/2,hiz:0.2,yedek:'aslan'},
  zebra:{dosya:'polypizza/zebra.glb',klip:{'yürü':'Walk','bekle':'Idle','zıpla':'Jump'},boy:0.95,yon:Math.PI/2,hiz:0.24,yedek:'zurafa'},
  fil:{dosya:'sketchfab/fil.glb',klip:{'yürü':'TRS|walk','bekle':'TRS|idle','ye':'TRS|eating','otur':'TRS|rest'},boy:1.3,yon:Math.PI/2,hiz:0.18,yedek:'fil'},
  zurafa:{dosya:'sketchfab/zurafa.glb',klip:{'yürü':'Take 01'},boy:1.7,yon:-Math.PI/2,hiz:0.2,yedek:'zurafa'},
  penguen:{dosya:'sketchfab/penguen.glb',klip:{'yürü':'Walk','bekle':'Idle','otur':'Sit1'},boy:0.5,yon:Math.PI/2,hiz:0.14,yedek:'aslan'}
};
export var KLIPLER=new Set();   /* gercekten tutulan beyaz-liste klip adlari */
export var DURUM={};            /* tur -> 'glb' | 'yedek' */
var onbellek={};
function bul(klipler,ad){var i,k;for(i=0;i<klipler.length;i++)if(klipler[i].name===ad)return klipler[i];
  var a=ad.toLowerCase();for(i=0;i<klipler.length;i++){k=klipler[i];if(k.name.toLowerCase()===a||k.name.toLowerCase().split('|').pop()===a.split('|').pop())return k;}return null;}
/* sablon: yukle (tek sefer). Basarisiz/zaman asimi -> null (yedek kullanilir). setTimeout yedegi: rAF'a bagli degil. */
export function yukle(tur,zamanAsimi){
  var t=TUR[tur];if(!t)return Promise.resolve(null);
  if(onbellek[tur])return onbellek[tur];
  onbellek[tur]=new Promise(function(coz){var bitti=false;function son(v){if(!bitti){bitti=true;coz(v);}}
    setTimeout(function(){son(null);},zamanAsimi||30000);
    try{new GLTFLoader().load(KOK+t.dosya,function(g){try{
      var kok=g.scene,kutu=new THREE.Box3().setFromObject(kok),boyut=new THREE.Vector3();kutu.getSize(boyut);
      var olc=boyut.y>0?t.boy/boyut.y:1,klipler=[];
      Object.keys(t.klip).forEach(function(b){if(BEYAZ.indexOf(b)<0)return;var k=bul(g.animations,t.klip[b]);if(k){k=k.clone();k.name=b;klipler.push(k);KLIPLER.add(b);}});
      kok.traverse(function(o){if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});
      DURUM[tur]='glb';son({kok:kok,klipler:klipler,olcek:olc,ofset:new THREE.Vector3(-(kutu.min.x+kutu.max.x)/2*olc,-kutu.min.y*olc,-(kutu.min.z+kutu.max.z)/2*olc)});}catch(e){son(null);}},undefined,function(){son(null);});}catch(e){son(null);}});
  return onbellek[tur];}
function yedekModel(tur,M){var ad=TUR[tur]&&TUR[tur].yedek,f=M&&M[ad];if(!f)return null;var m=f();DURUM[tur]='yedek';
  m.dispose=function(){if(m.kok.parent)m.kok.parent.remove(m.kok);m.kok.traverse(function(o){if(o.geometry)o.geometry.dispose();});};return m;}
/* olustur: {kok,hiz,anim(t,h),dispose(),glb}. GLB yoksa kodlu D0 modeli doner. */
export function olustur(tur,M){
  return yukle(tur).then(function(s){
    if(!s)return yedekModel(tur,M);
    var t=TUR[tur],kok=skKlon(s.kok),sar=new THREE.Group(),ic=new THREE.Group();
    kok.scale.setScalar(s.olcek);kok.position.copy(s.ofset);ic.rotation.y=t.yon;ic.add(kok);sar.add(ic);
    var mixer=null,act={},son=0,hh=0;
    if(s.klipler.length){mixer=new THREE.AnimationMixer(kok);s.klipler.forEach(function(k){var a=mixer.clipAction(k);a.play();a.setEffectiveWeight(0);act[k.name]=a;});}
    var yuru=act['yürü'],bek=act['bekle'];
    if(bek)bek.setEffectiveWeight(1);else if(yuru)yuru.setEffectiveWeight(1);
    var m={kok:sar,hiz:t.hiz,glb:true,klipler:Object.keys(act),
      anim:function(zaman,h){if(!mixer)return;var dt=son?Math.min(0.1,zaman-son):0;son=zaman;if(dt<0)dt=0;
        hh+=((h>0.05?1:0)-hh)*Math.min(1,dt*6);
        if(yuru&&bek){yuru.setEffectiveWeight(hh);bek.setEffectiveWeight(1-hh);yuru.setEffectiveTimeScale(0.6+0.8*h);}
        else if(yuru){yuru.setEffectiveTimeScale(h>0.05?0.6+0.8*h:0);}
        mixer.update(dt);},
      dispose:function(){if(mixer){mixer.stopAllAction();mixer.uncacheRoot(kok);}
        kok.traverse(function(o){if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose();});if(sar.parent)sar.parent.remove(sar);}};
    DURUM[tur]='glb';return m;});}
export function onyukle(turler){return Promise.all((turler||Object.keys(TUR)).map(function(t){return yukle(t);}));}
