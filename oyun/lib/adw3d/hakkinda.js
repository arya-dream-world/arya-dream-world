/* ADW3D Hakkinda: yazisiz buyuk "i" dugmesi; icerik Ingilizce atif (CC BY 4.0 zorunlu). */
export var ATIF=[
  {dosya:'oyun/varlik/3d/sketchfab/fil.glb',baslik:'Elephant',yazar:'Rukh3D',lisans:'CC BY 4.0',kaynak:'https://sketchfab.com/3d-models/elephant-4ae161372d6a4219a87340339d1ffe03'},
  {dosya:'oyun/varlik/3d/sketchfab/zurafa.glb',baslik:'Giraffe',yazar:'BlueMesh',lisans:'CC BY 4.0',kaynak:'https://sketchfab.com/3d-models/giraffe-522c042aad9f4348a74c2985ec3f99f9'},
  {dosya:'oyun/varlik/3d/sketchfab/penguen.glb',baslik:'African penguin (Spheniscus demersus) Low poly',yazar:'Major',lisans:'CC BY 4.0',kaynak:'https://sketchfab.com/3d-models/african-penguin-spheniscus-demersus-low-poly-9e59070815fe451d93398e2ebdb9bb92'}
];
var CC0='Panda and zebra models from Poly Pizza, textures and HDRI from Poly Haven (CC0 1.0, public domain). Rendering with three.js (MIT).';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
export function kur(ust){
  ust=ust||document.body;
  var st=document.createElement('style');
  st.textContent='.adw-i{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));width:56px;height:56px;border-radius:50%;border:3px solid #fff;background:#2e9bff;color:#fff;font:bold 32px/50px Georgia,serif;text-align:center;z-index:50;padding:0;cursor:pointer;touch-action:manipulation}'+
  '.adw-ab{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:60;display:none;align-items:center;justify-content:center;padding:16px}.adw-ab.ac{display:flex}'+
  '.adw-kt{position:relative;background:#fff;color:#222;max-width:560px;max-height:84vh;overflow:auto;border-radius:18px;padding:20px 20px 16px;font:15px/1.45 system-ui,sans-serif}'+
  '.adw-kt h2{margin:0 0 8px;font-size:18px}.adw-kt ul{margin:0 0 10px;padding-left:20px}.adw-kt li{margin-bottom:8px;word-break:break-word}.adw-kt small{color:#555}'+
  '.adw-x{position:sticky;float:right;top:0;width:56px;height:56px;border-radius:50%;border:0;background:#e53935;color:#fff;font:bold 34px/52px sans-serif;cursor:pointer;padding:0;margin:-6px -6px 6px 8px;touch-action:manipulation}';
  document.head.appendChild(st);
  var b=document.createElement('button');b.className='adw-i';b.type='button';b.textContent='i';b.setAttribute('aria-label','About');
  var ab=document.createElement('div');ab.className='adw-ab';
  var h='<div class="adw-kt" role="dialog" aria-modal="true"><button class="adw-x" type="button" aria-label="Close">×</button><h2>Credits</h2><ul>';
  ATIF.forEach(function(a){h+='<li data-dosya="'+esc(a.dosya)+'">&ldquo;'+esc(a.baslik)+'&rdquo; by '+esc(a.yazar)+' (Sketchfab), '+esc(a.lisans)+'.<br><small>Source: '+esc(a.kaynak)+'</small></li>';});
  h+='</ul><small>'+esc(CC0)+'</small></div>';ab.innerHTML=h;
  function ac(e){if(e)e.preventDefault();ab.classList.add('ac');}function kapat(e){if(e)e.preventDefault();ab.classList.remove('ac');}
  b.addEventListener('click',ac);ab.addEventListener('click',function(e){if(e.target===ab||e.target.className==='adw-x')kapat(e);});
  ust.appendChild(b);ust.appendChild(ab);return {ac:ac,kapat:kapat,dugme:b,pencere:ab};}
