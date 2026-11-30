/* Hop Little Arya - bolum verisi (birim: kare; 1 kare = 80 px). 6 bolum: B1-3 orman, B4-6 seker diyari. */
(function(G){'use strict';
var HOP=G.HOP=G.HOP||{};
function muzUret(b){
 var m=[],i,c;
 function ekle(x,y){m.push({x:x,y:y});}
 b.pits.forEach(function(p){c=p.x+p.w/2;ekle(c-1,1.4);ekle(c,2.0);ekle(c+1,1.4);});
 b.thorns.forEach(function(t){ekle(t.x-1,1.4);ekle(t.x,1.9);ekle(t.x+1,1.4);});
 b.boxes.forEach(function(q){c=q.x+q.w/2;ekle(c,q.h+1.1);});
 for(i=20;i<b.hedef-6;i+=9)ekle(i,0.6);
 b.muz=m;return b;}
/* sabit tohumlu uretici: tur dizisi dongusu, aralik/genislik bolume gore */
function uret(ad,tema,hiz,sn,gap,pw,tur,sd){
 var hedef=Math.round(hiz*sn),x=Math.round(hiz*10)+4,r=sd,k=0,b={ad:ad,tema:tema,hiz:hiz,hedef:hedef,pits:[],thorns:[],boxes:[]};
 function rnd(){r=(r*1103515245+12345)%2147483648;return r/2147483648;}
 while(x<hedef-10){var t=tur[k%tur.length],w;k++;
  if(t==='c'){w=pw[0]+Math.round(rnd()*(pw[1]-pw[0])*10)/10;b.pits.push({x:x,w:w});x+=w+gap;}
  else if(t==='d'){b.thorns.push({x:x});x+=gap;}
  else{w=rnd()<0.5?1:2;b.boxes.push({x:x,w:w,h:1});x+=w+gap;}}
 return muzUret(b);}
HOP.bolumler=[
 muzUret({ad:'Level 1',tema:'orman',hiz:4.5,hedef:172,
  pits:[{x:50,w:1.2},{x:98,w:1.4},{x:134,w:1.4},{x:158,w:1.3}],
  thorns:[{x:62},{x:110},{x:146}],
  boxes:[{x:74,w:1,h:1},{x:86,w:1,h:1},{x:120,w:2,h:1}]}),
 uret('Level 2','orman',4.7,36,11,[1.2,1.5],'dkcbdk',7),
 uret('Level 3','orman',5.0,36,9.5,[1.3,1.6],'cdkcdbk',11),
 uret('Level 4','seker',5.0,36,9,[1.4,1.7],'dkcdbck',13),
 uret('Level 5','seker',5.2,36,8,[1.6,1.9],'cdkcdkb',17),
 uret('Level 6','seker',5.5,38,7,[1.8,2.2],'cdbcdkcd',19)];
})(typeof window!=='undefined'?window:globalThis);
