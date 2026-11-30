/* Happy Zoo 3D: ziyaretci davranisi (hayvan onunde durma, kalp, istek balonu), sevme, ilk acilis ipucu, konfeti. */
export function kur(C){
  var S=C.S,V=[],hearts=0,bal=[],sonT=performance.now(),ipucu=null,ipT=0,ISTEK=[['dondurma','🍦'],['agac','🌳'],['cicek','🌸']];
  var css=document.createElement('style');css.textContent='.zf{position:fixed;z-index:6;pointer-events:none;font-size:28px;line-height:1;transform:translate(-50%,-50%)}'+
   '.zh{animation:zhu 1.3s ease-out forwards}@keyframes zhu{0%{opacity:0;margin-top:0;scale:.5}15%{opacity:1;scale:1.2}100%{opacity:0;margin-top:-70px;scale:1}}'+
   '.zbal{background:#fff;border-radius:18px;padding:4px 8px;box-shadow:0 2px 8px #0003;font-size:26px;margin-top:-26px}.zbal.ok{background:#fff6b8}'+
   '.zcf{animation:zcd 1.8s ease-in forwards}@keyframes zcd{0%{opacity:1;margin-top:0;rotate:0deg}100%{opacity:0;margin-top:70vh;rotate:540deg}}'+
   '.zip{font-size:56px;animation:zpk 1.1s ease-in-out infinite}@keyframes zpk{50%{margin-top:-14px;scale:.88}}'+
   '#zkalp.zp{animation:zkz .35s}@keyframes zkz{40%{transform:scale(1.25)}}.zb.zpar{animation:zy .5s infinite;border-color:#ffd23f}';
  document.head.appendChild(css);
  function yaz(h){return h&&h.mutlu&&h.mutlu>performance.now();}
  function el(ic,cls,x,y){var d=document.createElement('div');d.className='zf '+cls;d.textContent=ic;d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);return d;}
  function kalpUc(x,y,n){for(var i=0;i<n&&hearts<14;i++){hearts++;(function(){var d=el('❤️','zh',x+(i-(n-1)/2)*26,y);d.style.animationDelay=i*0.12+'s';setTimeout(function(){d.remove();hearts--;},1600+i*120);})();}}
  function konfeti(){var K=['🎉','⭐','🎊','💖'],w=window.innerWidth;for(var i=0;i<24;i++){(function(i){var d=el(K[i%4],'zcf',Math.random()*w,-20);d.style.animationDelay=Math.random()*0.5+'s';setTimeout(function(){d.remove();},2500);})(i);}}
  function yakin(h,v){var dx=Math.max(h.x-v.x,0,v.x-h.x-1),dy=Math.max(h.y-v.y,0,v.y-h.y-1);return Math.max(dx,dy)<=2;}
  function parkVar(t){var st=C.st();if(t==='dondurma')return st.tez;if(t==='agac')return st.sus.filter(function(p){return p.t==='agac';});return st.sus.filter(function(p){return p.t==='cicek';});}
  function aracBtn(t){return t==='dondurma'?'tezgah':'sus';}
  function yenile(){var vs=S.ziyaretciler();while(V.length<vs.length)V.push({dur:0,hab:null,cd:{},istek:null,sonraki:4+Math.random()*8});return vs;}
  function adim(){var n=performance.now(),dt=Math.min(1,(n-sonT)/1000);sonT=n;var vs=yenile(),st=C.st();
    vs.forEach(function(p,i){var z=V[i];
      if(z.dur>0){z.dur-=dt;if(z.dur<=0){var h=z.hab;z.cd[h.x+','+h.y]=n+9000;kalpUc(p.sx,p.sy-20,yaz(h)?2:1);C.kalp(yaz(h)?2:1);z.hab=null;}}
      else{for(var k=0;k<st.hab.length;k++){var h2=st.hab[k];if(!h2.hayvan||(z.cd[h2.x+','+h2.y]||0)>n||!yakin(h2,p))continue;if(S.zBekle(i,3)){z.dur=3;z.hab=h2;break;}}}
      var q=z.istek;
      if(q){q.t-=dt;var ps=parkVar(q.tur),yk=ps.some(function(o){return Math.max(Math.abs(o.x-p.x),Math.abs(o.y-p.y))<=2;});
        if(yk){kalpUc(p.sx,p.sy-20,1);C.kalp(1);kapat(q);z.istek=null;z.sonraki=10+Math.random()*10;}
        else if(q.t<=0){kapat(q);z.istek=null;z.sonraki=10+Math.random()*10;}}
      else if(z.dur<=0&&(z.sonraki-=dt)<=0){var tr=ISTEK[Math.floor(Math.random()*3)],kar=parkVar(tr[0]).length>0;
        z.istek={tur:tr[0],t:kar?14:6,kar:kar,d:el(tr[1],'zbal'+(kar?' ok':''),-99,-99)};
        if(!kar){var b=C.btn()[aracBtn(tr[0])];if(b){b.classList.add('zpar');setTimeout(function(){b.classList.remove('zpar');},6000);}}}
    });}
  function kapat(q){if(q.d)q.d.remove();q.d=null;}
  function konum(){var vs=S.ziyaretciler();V.forEach(function(z,i){if(z.istek&&z.istek.d&&vs[i]){z.istek.d.style.left=vs[i].sx+'px';z.istek.d.style.top=vs[i].sy-30+'px';}});
    if(ipucu)ipucuKonum();requestAnimationFrame(konum);}
  /* ilk acilis ipucu: parmak once yol dugmesini, sonra cimeni gosterir; ilk yerlestirmede kaybolur */
  function ipucuKonum(){var n=performance.now(),b=C.btn().yol,r=b&&b.getBoundingClientRect(),p;
    if(((n-ipT)/2400|0)%2===0&&r){p={x:r.left+r.width/2,y:r.top+r.height/2+22};}else p=S.hucreEkran(9,5,0.2);
    ipucu.style.left=p.x+'px';ipucu.style.top=p.y+'px';}
  function sevHayvan(ad,h,x,y){if(h)h.mutlu=performance.now()+60000;kalpUc(x,y,3);}
  S.hayvanDokun=sevHayvan;
  if(C.ilk){ipT=performance.now();ipucu=el('👆','zip',-99,-99);}
  requestAnimationFrame(konum);setInterval(adim,250);
  return {ilkYerlesti:function(){if(ipucu){ipucu.remove();ipucu=null;}},konfeti:konfeti,
    kalpPop:function(){var k=document.getElementById('zkalp');if(!k)return;k.classList.remove('zp');void k.offsetWidth;k.classList.add('zp');},
    ziyaretciSay:function(){return S.ziyaretciler().length;},
    sev:function(ad){var h=S.hayvanHab(ad),n=S.sev(ad);if(h){h.mutlu=performance.now()+60000;var vs=S.ziyaretciler();var p=S.hucreEkran(Math.floor(h.x+1),Math.floor(h.y+1),1);kalpUc(p.x,p.y,3);}return n;},
    istekler:function(){return V.map(function(z,i){return z.istek?{i:i,tur:z.istek.tur,kalan:Math.round(z.istek.t*10)/10,karsilik:z.istek.kar}:null;}).filter(Boolean);},
    mutlu:function(ad){var h=S.hayvanHab(ad);return !!yaz(h);}};
}
