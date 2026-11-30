/* Zoo 3D prototip: kodla dusuk poligon hayvan ve insan modelleri. Birimler: 1 = bir izgara hucresi. */
export function kur(THREE){
  var tmpM=new THREE.Matrix4(),tmpQ=new THREE.Quaternion(),tmpE=new THREE.Euler(),tmpS=new THREE.Vector3(),tmpP=new THREE.Vector3(),tmpC=new THREE.Color();
  /* parca listesini tek mesh'e birlestirir (vertex rengi). parca: {g:geometri,c:hex,p:[x,y,z],r:[rx,ry,rz],s:[sx,sy,sz]} */
  function birlestir(parcalar,mat){
    var pos=[],nor=[],col=[],i,j;
    parcalar.forEach(function(q){
      var g=q.g.index?q.g.toNonIndexed():q.g.clone();
      tmpE.set((q.r||[0,0,0])[0],(q.r||[0,0,0])[1],(q.r||[0,0,0])[2]);tmpQ.setFromEuler(tmpE);
      var s=q.s||[1,1,1];tmpS.set(s[0],s[1],s[2]);tmpP.set(q.p[0],q.p[1],q.p[2]);
      tmpM.compose(tmpP,tmpQ,tmpS);g.applyMatrix4(tmpM);
      var pa=g.attributes.position.array,na=g.attributes.normal.array;tmpC.set(q.c);
      for(i=0;i<pa.length;i++){pos.push(pa[i]);nor.push(na[i]);}
      for(j=0;j<pa.length/3;j++)col.push(tmpC.r,tmpC.g,tmpC.b);
    });
    var bg=new THREE.BufferGeometry();
    bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    bg.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
    bg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    var m=new THREE.Mesh(bg,mat);m.castShadow=true;return m;
  }
  var mat=new THREE.MeshLambertMaterial({vertexColors:true});
  var BOX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(0.5,8,6),CYL=new THREE.CylinderGeometry(0.5,0.5,1,7),CON=new THREE.ConeGeometry(0.5,1,7);
  /* bacak: ust noktadan sarkan, pivot ustte */
  function bacak(x,z,boy,kal,renk,ayak){
    var g=new THREE.Group();g.position.set(x,boy,z);
    var p=[{g:CYL,c:renk,p:[0,-boy/2,0],s:[kal,boy,kal]}];
    if(ayak)p.push({g:BOX,c:ayak,p:[0,-boy+kal*0.15,kal*0.15],s:[kal*1.15,kal*0.4,kal*1.3]});
    g.add(birlestir(p,mat));return g;
  }
  function govde(kok,parcalar){var m=birlestir(parcalar,mat);kok.add(m);return m;}

  /* ---- ASLAN ---- */
  function aslan(){
    var k=new THREE.Group(),g=new THREE.Group();k.add(g);
    var TEN=0xFFB52E,KOYU=0xC96A12,YELE=0x9A4A10;
    govde(g,[{g:SPH,c:TEN,p:[0,0.34,0],s:[0.62,0.34,0.3]},{g:SPH,c:0xFFE2A0,p:[0.02,0.26,0],s:[0.5,0.2,0.26]}]);
    var bas=new THREE.Group();bas.position.set(0.3,0.42,0);g.add(bas);
    bas.add(birlestir([
      {g:SPH,c:YELE,p:[-0.03,0,0],s:[0.4,0.46,0.46]},{g:SPH,c:TEN,p:[0.1,-0.02,0],s:[0.26,0.24,0.26]},
      {g:SPH,c:0xFFE2A0,p:[0.2,-0.07,0],s:[0.14,0.1,0.18]},{g:SPH,c:0x3A2210,p:[0.28,-0.02,0],s:[0.05,0.045,0.07]},
      {g:SPH,c:0xFFFFFF,p:[0.2,0.06,0.09],s:[0.07,0.07,0.06]},{g:SPH,c:0xFFFFFF,p:[0.2,0.06,-0.09],s:[0.07,0.07,0.06]},
      {g:SPH,c:0x222222,p:[0.23,0.06,0.09],s:[0.035,0.04,0.035]},{g:SPH,c:0x222222,p:[0.23,0.06,-0.09],s:[0.035,0.04,0.035]},
      {g:SPH,c:KOYU,p:[0.02,0.23,0.15],s:[0.1,0.1,0.06]},{g:SPH,c:KOYU,p:[0.02,0.23,-0.15],s:[0.1,0.1,0.06]}],mat));
    var kuy=new THREE.Group();kuy.position.set(-0.3,0.4,0);g.add(kuy);
    kuy.add(birlestir([{g:CYL,c:TEN,p:[-0.15,-0.04,0],r:[0,0,1.2],s:[0.045,0.34,0.045]},{g:SPH,c:YELE,p:[-0.33,-0.12,0],s:[0.12,0.14,0.12]}],mat));
    var b=[bacak(0.2,0.1,0.26,0.1,TEN,KOYU),bacak(0.2,-0.1,0.26,0.1,TEN,KOYU),bacak(-0.2,0.1,0.26,0.1,TEN,KOYU),bacak(-0.2,-0.1,0.26,0.1,TEN,KOYU)];
    b.forEach(function(x){g.add(x);});
    return {kok:k,boy:0.8,hiz:0.28,anim:function(t,h){
      var s=Math.sin(t*7);b[0].rotation.z=s*0.6*h;b[3].rotation.z=s*0.6*h;b[1].rotation.z=-s*0.6*h;b[2].rotation.z=-s*0.6*h;
      g.position.y=Math.abs(s)*0.025*h;g.rotation.x=Math.sin(t*3.5)*0.04*h;
      bas.rotation.y=Math.sin(t*1.3)*0.5;bas.rotation.z=Math.sin(t*2.1)*0.06;kuy.rotation.y=Math.sin(t*4)*0.4;kuy.rotation.z=0.3+Math.sin(t*3)*0.15;}};
  }
  /* ---- ZURAFA ---- */
  function zurafa(){
    var k=new THREE.Group(),g=new THREE.Group();k.add(g);
    var TEN=0xFFCC33,LEK=0xB5651D;
    var lek=[];for(var i=0;i<6;i++)lek.push({g:SPH,c:LEK,p:[-0.25+(i%3)*0.25,0.82+(i<3?0.1:-0.05),(i%2?0.17:-0.17)],s:[0.13,0.1,0.05]});
    govde(g,[{g:SPH,c:TEN,p:[0,0.85,0],s:[0.78,0.45,0.4]}].concat(lek));
    var boyun=new THREE.Group();boyun.position.set(0.32,0.95,0);g.add(boyun);
    var bas=new THREE.Group();bas.position.set(0.28,1.25,0);boyun.add(bas);
    boyun.add(birlestir([{g:CYL,c:TEN,p:[0.14,0.6,0],r:[0,0,-0.4],s:[0.17,1.0,0.17]},{g:SPH,c:LEK,p:[0.1,0.5,0.09],s:[0.1,0.09,0.04]},{g:SPH,c:LEK,p:[0.18,0.8,-0.09],s:[0.1,0.09,0.04]}],mat));
    bas.position.set(0.5,1.15,0);
    bas.add(birlestir([{g:SPH,c:TEN,p:[0,0,0],s:[0.3,0.2,0.2]},{g:SPH,c:0xFFE9B0,p:[0.16,-0.04,0],s:[0.14,0.12,0.16]},
      {g:SPH,c:0xFFFFFF,p:[0.06,0.05,0.09],s:[0.07,0.07,0.05]},{g:SPH,c:0xFFFFFF,p:[0.06,0.05,-0.09],s:[0.07,0.07,0.05]},
      {g:SPH,c:0x222222,p:[0.09,0.05,0.09],s:[0.035,0.04,0.03]},{g:SPH,c:0x222222,p:[0.09,0.05,-0.09],s:[0.035,0.04,0.03]},
      {g:CYL,c:LEK,p:[-0.03,0.17,0.06],s:[0.03,0.14,0.03]},{g:CYL,c:LEK,p:[-0.03,0.17,-0.06],s:[0.03,0.14,0.03]},
      {g:SPH,c:0x7A3A0E,p:[-0.03,0.25,0.06],s:[0.07,0.07,0.07]},{g:SPH,c:0x7A3A0E,p:[-0.03,0.25,-0.06],s:[0.07,0.07,0.07]}],mat));
    var b=[bacak(0.28,0.13,0.85,0.09,TEN,0x5A3010),bacak(0.28,-0.13,0.85,0.09,TEN,0x5A3010),bacak(-0.28,0.13,0.85,0.09,TEN,0x5A3010),bacak(-0.28,-0.13,0.85,0.09,TEN,0x5A3010)];
    b.forEach(function(x){g.add(x);});
    var kuy=new THREE.Group();kuy.position.set(-0.38,0.95,0);g.add(kuy);
    kuy.add(birlestir([{g:CYL,c:TEN,p:[-0.06,-0.12,0],s:[0.03,0.3,0.03]},{g:SPH,c:0x7A3A0E,p:[-0.06,-0.3,0],s:[0.08,0.1,0.08]}],mat));
    return {kok:k,boy:1.4,hiz:0.22,anim:function(t,h){
      var s=Math.sin(t*4.5);b[0].rotation.z=s*0.4*h;b[3].rotation.z=s*0.4*h;b[1].rotation.z=-s*0.4*h;b[2].rotation.z=-s*0.4*h;
      g.position.y=Math.abs(s)*0.02*h;boyun.rotation.z=Math.sin(t*1.8)*0.1;bas.rotation.y=Math.sin(t*1.1)*0.5;kuy.rotation.z=Math.sin(t*5)*0.4;}};
  }
  /* ---- FIL ---- */
  function fil(){
    var k=new THREE.Group(),g=new THREE.Group();k.add(g);
    var TEN=0x8FA3C7,AC=0xB7C6E2,PEMBE=0xFFF6DE;
    govde(g,[{g:SPH,c:TEN,p:[0,0.62,0],s:[1.0,0.78,0.7]}]);
    var bas=new THREE.Group();bas.position.set(0.5,0.72,0);g.add(bas);
    var hort=new THREE.Group();hort.position.set(0.2,0.0,0);bas.add(hort);
    hort.add(birlestir([{g:CYL,c:TEN,p:[0.04,-0.17,0],r:[0,0,0.3],s:[0.13,0.38,0.13]},{g:CYL,c:AC,p:[0.1,-0.4,0],r:[0,0,0.5],s:[0.1,0.18,0.1]}],mat));
    bas.add(birlestir([{g:SPH,c:TEN,p:[0,0,0],s:[0.5,0.5,0.45]},
      {g:CYL,c:AC,p:[-0.06,0.02,0.3],r:[0,0,0],s:[0.05,0.4,0.28]},{g:CYL,c:AC,p:[-0.06,0.02,-0.3],s:[0.05,0.4,0.28]},
      {g:CON,c:PEMBE,p:[0.22,-0.14,0.12],r:[0,0,-1.9],s:[0.06,0.24,0.06]},{g:CON,c:PEMBE,p:[0.22,-0.14,-0.12],r:[0,0,-1.9],s:[0.06,0.24,0.06]},
      {g:SPH,c:0xFFFFFF,p:[0.18,0.1,0.15],s:[0.09,0.09,0.06]},{g:SPH,c:0xFFFFFF,p:[0.18,0.1,-0.15],s:[0.09,0.09,0.06]},
      {g:SPH,c:0x222222,p:[0.22,0.1,0.15],s:[0.045,0.05,0.04]},{g:SPH,c:0x222222,p:[0.22,0.1,-0.15],s:[0.045,0.05,0.04]}],mat));
    var b=[bacak(0.3,0.2,0.4,0.2,TEN,AC),bacak(0.3,-0.2,0.4,0.2,TEN,AC),bacak(-0.3,0.2,0.4,0.2,TEN,AC),bacak(-0.3,-0.2,0.4,0.2,TEN,AC)];
    b.forEach(function(x){g.add(x);});
    var kuy=new THREE.Group();kuy.position.set(-0.5,0.7,0);g.add(kuy);
    kuy.add(birlestir([{g:CYL,c:TEN,p:[-0.03,-0.14,0],s:[0.04,0.3,0.04]}],mat));
    return {kok:k,boy:1.3,hiz:0.18,anim:function(t,h){
      var s=Math.sin(t*3.6);b[0].rotation.z=s*0.35*h;b[3].rotation.z=s*0.35*h;b[1].rotation.z=-s*0.35*h;b[2].rotation.z=-s*0.35*h;
      g.position.y=Math.abs(s)*0.03*h;g.rotation.z=Math.sin(t*1.8)*0.03*h;g.rotation.x=s*0.04*h;
      bas.rotation.y=Math.sin(t*0.9)*0.4;hort.rotation.z=Math.sin(t*1.9)*0.45;kuy.rotation.z=Math.sin(t*3)*0.4;}};
  }
  /* ---- ZIYARETCI ---- */
  var RENK=[[0xFF4D6D,0x2E6FD8],[0x3DDC84,0xFFB000],[0xFFD23F,0x8E44AD],[0x4DC3FF,0xE53935],[0xFF8A3D,0x1E9E8A],[0xB26BFF,0x37474F],[0xFF6FB5,0x2E7D32],[0x7CE04A,0xD84315]];
  function insan(i){
    var r=RENK[i%RENK.length],ten=[0xFFD2B0,0xE9A877,0x9A6034,0xF6C79B][i%4],sac=[0x3A2210,0xE8B23A,0x1A1A1A,0xB5451B][(i+1)%4];
    var k=new THREE.Group(),g=new THREE.Group();k.add(g);
    var gv=birlestir([{g:CYL,c:r[0],p:[0,0.4,0],s:[0.22,0.3,0.16]},{g:SPH,c:ten,p:[0,0.66,0],s:[0.22,0.22,0.22]},{g:SPH,c:sac,p:[-0.01,0.71,0],s:[0.24,0.17,0.24]},
      {g:SPH,c:0x222222,p:[0.1,0.67,0.05],s:[0.035,0.04,0.03]},{g:SPH,c:0x222222,p:[0.1,0.67,-0.05],s:[0.035,0.04,0.03]}].concat(i%2?[{g:CON,c:r[1],p:[0,0.84,0],s:[0.2,0.16,0.2]}]:[]),mat);
    g.add(gv);
    function uzuv(x,z,y,boy,kal,renk){var u=new THREE.Group();u.position.set(x,y,z);u.add(birlestir([{g:CYL,c:renk,p:[0,-boy/2,0],s:[kal,boy,kal]}],mat));g.add(u);return u;}
    var kol=[uzuv(0,0.14,0.5,0.26,0.07,ten),uzuv(0,-0.14,0.5,0.26,0.07,ten)],bc=[uzuv(0,0.06,0.26,0.26,0.09,r[1]),uzuv(0,-0.06,0.26,0.26,0.09,r[1])];
    return {kok:k,hiz:0.45+0.04*(i%3),anim:function(t,h){var s=Math.sin(t*9+i);
      bc[0].rotation.z=s*0.6*h;bc[1].rotation.z=-s*0.6*h;kol[0].rotation.z=-s*0.5*h;kol[1].rotation.z=s*0.5*h;
      g.position.y=Math.abs(s)*0.02*h;g.rotation.x=s*0.05*h;}};
  }
  return {birlestir:birlestir,mat:mat,aslan:aslan,zurafa:zurafa,fil:fil,insan:insan};
}
