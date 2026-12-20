function moonDrawLayer(img,view,h,ratio,opacity=1){if(!img.complete||!img.naturalWidth)return;
 const step=img.naturalWidth, offset=((cam*ratio)%step+step)%step;
 g.save();g.globalAlpha=opacity;
 let x=0;
 while(x<view){const sx=(offset+x)%step,sw=Math.min(step-sx,view-x);
  g.drawImage(img,sx,0,sw,img.naturalHeight,x,0,sw,720);x+=sw;}
 g.restore()}
function moonDrawEnvironment(view,h){
 g.fillStyle='#081532';g.fillRect(0,0,view,h);
 moonDrawLayer(art_sky,view,h,.045,1);
 moonDrawLayer(art_far,view,h,.13,.64);
 moonDrawLayer(art_mid,view,h,.33,.43);
 moonDrawLayer(art_vines,view,h,.46,.27);
 // Waterfall reflections follow the ancient arches rather than screen coordinates.
 g.save();g.globalAlpha=.32;g.globalCompositeOperation='screen';
 for(let i=0;i<4;i++){
   const px=((610+i*760)-cam*.045)%2400;
   if(px<-100||px>view+100)continue;
   const w=23+(i%2)*11,y=340+(i%2)*16;
   const col=g.createLinearGradient(px,0,px+w,0);
   col.addColorStop(0,'rgba(91,190,255,0)');col.addColorStop(.53,'rgba(138,235,255,.68)');col.addColorStop(1,'rgba(91,190,255,0)');
   g.fillStyle=col;g.fillRect(px,y,w,255);
   g.fillStyle='rgba(230,254,255,.36)';
   for(let j=0;j<6;j++){const xx=px+4+j*4;
    const ry=y+(time*(49+j*17)+j*53)%250;g.fillRect(xx,ry,1,19+j*3);}
   g.fillStyle='rgba(143,218,249,.34)';g.beginPath();g.ellipse(px+w*.55,y+254,54,10,0,0,7);g.fill();
 }
 g.restore();
 // Warm lunar scattering near crumbling waterfalls; very cheap gradients.
 for(let i=0;i<3;i++){
  const px=((650+i*720)-cam*.13)%2400;
  if(px<-200||px>view+200)continue;
  const grad=g.createRadialGradient(px,340,2,px,340,225);
  grad.addColorStop(0,'rgba(97,194,255,.12)');grad.addColorStop(1,'rgba(48,117,192,0)');
  g.fillStyle=grad;g.fillRect(px-225,115,450,490);
 }
 // Moon dust, slowly drifting fireflies; visual sparkle is grounded in world positions.
 for(const dot of moonAmbient){
  const sx=dot.x-cam*.47;
  if(sx<-8||sx>view+8)continue;
  const sy=dot.y+Math.sin(time*dot.s+dot.p)*7;
  g.globalAlpha=.16+.32*(.5+.5*Math.sin(time*1.6+dot.p));
  g.fillStyle=dot.p>3?'#9bf0fc':'#cbe8ff';g.beginPath();g.arc(sx,sy,dot.r,0,Math.PI*2);g.fill();
 }g.globalAlpha=1;
 // Valleys between the old stone bridges retain silver-blue water and drifting ripples.
 const moonGaps=[[990,1100],[1850,1950],[2820,2920],[3590,3690],[4410,4490]];
 g.save();g.translate(-cam,-camY);
 for(const [a,b] of moonGaps){if(a>cam+view+70||b<cam-70)continue;
  const water=g.createLinearGradient(0,656,0,720);
  water.addColorStop(0,'rgba(131,228,255,.47)');water.addColorStop(.18,'rgba(37,112,159,.53)');water.addColorStop(1,'rgba(11,34,67,.92)');
  g.fillStyle=water;g.fillRect(a,662,b-a,85);
  g.strokeStyle='rgba(183,245,255,.50)';g.lineWidth=1.8;
  for(let j=0;j<2;j++){const yy=668+j*14;g.beginPath();
   for(let x=a-10;x<b+10;x+=6){let y=yy+Math.sin(x*.065+time*1.6+j)*2;
    if(x===a-10)g.moveTo(x,y);else g.lineTo(x,y);}g.stroke();}
 }
 g.restore();
 // Delicate ground fog layer; silhouettes remain distinct against glowing ruins.
 const fog=g.createLinearGradient(0,380,0,720);
 fog.addColorStop(0,'rgba(35,72,121,0)');fog.addColorStop(.6,'rgba(66,114,171,.12)');fog.addColorStop(1,'rgba(9,22,49,.44)');
 g.fillStyle=fog;g.fillRect(0,380,view,340);
}
function moonBuildStone(b){const art=document.createElement('canvas'),ratio=2;
 art.width=Math.ceil(b.w*ratio);art.height=Math.ceil(Math.min(b.h,130)*ratio);
 const q=art.getContext('2d');q.setTransform(ratio,0,0,ratio,0,0);
 const w=b.w,h=Math.min(b.h,130);const seedv=Math.round((b.baseX??b.x)*1.7+b.y*3),rng=(n)=>{
  let v=(Math.sin(n*15.17+seedv*2.71)*43758.5453);return v-Math.floor(v)};
 const base=q.createLinearGradient(0,0,0,h);base.addColorStop(0,'#385b80');base.addColorStop(.13,'#243c62');base.addColorStop(.75,'#13284a');base.addColorStop(1,'#0b1c34');
 q.fillStyle=base;q.fillRect(0,0,w,h);
 // Carved stone bricks at alternating joints; high-resolution static cache.
 q.strokeStyle='#7296bc33';q.lineWidth=1;
 for(let y=22,row=0;y<h;y+=27,row++){
  q.beginPath();q.moveTo(0,y);q.lineTo(w,y);q.stroke();
  for(let x=(row%2?19:0);x<w;x+=53){q.beginPath();q.moveTo(x,y);q.lineTo(x,y+27);q.stroke()}
 }
 q.fillStyle='#0d243d';q.fillRect(0,12,w,5);q.fillStyle='#5c85ae';q.fillRect(0,7,w,8);
 q.fillStyle='#a9efff';q.fillRect(0,0,w,2);
 q.fillStyle='#4382b2';q.fillRect(0,2,w,3);
 q.fillStyle='#4b998d';q.fillRect(0,5,w,3);
 q.strokeStyle='#a7d3ed27';q.lineWidth=1;
 for(let ii=7;ii<w;ii+=23){const xx=ii+rng(ii+34)*9;
  const yy=20+(ii%4)*15;
  q.beginPath();q.moveTo(xx,yy);q.lineTo(xx+7,yy-6);q.lineTo(xx+11,yy-5);q.stroke();
  q.fillStyle='#c6edff22';q.fillRect(xx,4,7+rng(ii+2)*7,1);
 }
 q.fillStyle='#b7daff35';q.fillRect(3,10,4,Math.min(h-10,20));
 q.fillRect(Math.max(0,w-8),10,4,Math.min(h-10,20));
 for(let i=0;i<w;i+=34){const x=i+8+rng(i)*12;
  if(rng(i+77)<.62){q.strokeStyle='#367b85';q.lineWidth=1.8;q.beginPath();q.moveTo(x,1);
    q.bezierCurveTo(x-6,-8,x+10,-16,x+3,-27);q.stroke();
    q.strokeStyle='#5ed3c3';q.lineWidth=1;q.beginPath();q.moveTo(x,-5);q.lineTo(x+5,-15);q.stroke();}
  if(rng(i+213)<.36){q.fillStyle='#b5f9ff';q.beginPath();q.arc(x,-13,1.7+rng(i+85)*2,0,7);q.fill()}
  if(rng(i+17)<.5){let len=12+rng(i+35)*33;
   q.strokeStyle='#1d596c';q.lineWidth=2;q.beginPath();q.moveTo(x,13);q.bezierCurveTo(x-6,23,x+4,len,x-3,len);q.stroke();
   q.fillStyle='#287a84';q.beginPath();q.ellipse(x+4,len-10,6,2.5,.7,0,7);q.fill();}
 }
 b.moonArt=art;
}
function moonDrawStone(b){if(!b.moonArt)moonBuildStone(b);if(!b.moonArt)return;
 const x=b.x,y=b.y,w=b.w,h=Math.min(b.h,130);
 moonStoneShadow24(b,x,y,w,h);
 // Hand-placed moss and descending ivy are deterministic per platform, not randomly flickering.
 g.save();g.strokeStyle='#306f82';g.lineWidth=2;
 for(let k=0;k<Math.min(6,Math.floor(w/92));k++){
  const seed=b.decorSeed451??(b.decorSeed451=Math.round(b.baseX??b.x));const ix=x+24+k*87+((seed+k*19)%21),len=12+(k*17+seed)%38;
  g.beginPath();g.moveTo(ix,y+7);g.bezierCurveTo(ix-7,y+10,ix+5,y+len*.55,ix-6,y+len);g.stroke();
  g.fillStyle='#397f88';g.beginPath();g.ellipse(ix+1,y+len*.57,7,2.5,-.7,0,7);g.fill();
  g.fillStyle='#5fa99d';g.beginPath();g.ellipse(ix-4,y+len*.88,5,2,.9,0,7);g.fill();
 }
 if(level===0&&b.x===3470){g.strokeStyle='#a7eafbb0';g.lineWidth=2;for(let i=x+12;i<x+w-9;i+=16){g.beginPath();g.moveTo(i,y+13);g.lineTo(i+6,y+6);g.stroke();}}
 if(b.moving){g.strokeStyle='#9be8ff77';g.lineWidth=3;g.strokeRect(x+5,y+5,w-10,4)}
 g.restore();
}
function moonDrawLamps(){
 for(const l of moonLamps){if(l.x<cam-80||l.x>cam+W/scale+80)continue;
  const pulse=.85+.15*Math.sin(time*3+l.x);
  g.save();g.translate(l.x,l.y);
  g.shadowColor=l.on?'#c4f9ff':'#6dc6e8';g.shadowBlur=l.on?36:15;
  g.fillStyle=l.on?'#badfff':'#506c96';g.fillRect(-8,-58,16,58);
  g.fillStyle='#9ecdf4';g.fillRect(-15,-63,30,9);
  g.beginPath();g.moveTo(0,-105);g.lineTo(21,-81);g.lineTo(0,-55);g.lineTo(-21,-81);g.closePath();
  g.fillStyle=l.on?'#e5fcff':'#8cb5d1';g.fill();g.shadowBlur=0;
  g.strokeStyle='#8ce7ff';g.lineWidth=3;g.stroke();
  if(l.on){g.strokeStyle='#a6f3ff99';g.beginPath();g.arc(0,-81,32+pulse*5,0,7);g.stroke();
   g.fillStyle='#dcfcff';for(let i=0;i<6;i++){const a=time*.8+i*1.047;
    g.beginPath();g.arc(Math.sin(a)*35,-81+Math.cos(a)*23,2,0,7);g.fill()}}
  else{g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#deefff';g.fillText('星 灯',0,-116)}
  g.restore();
 }
 for(const h of moonHeals){if(h.used||h.x<cam-30||h.x>cam+W/scale+30)continue;
  g.save();g.translate(h.x,h.y+Math.sin(time*3+h.x)*5);
  g.shadowColor='#99ffda';g.shadowBlur=20;g.fillStyle='#8debd7';
  g.beginPath();g.ellipse(0,0,10,16,0,0,7);g.fill();g.fillStyle='#f8ffef';
  g.beginPath();g.moveTo(0,-9);g.lineTo(4,-2);g.lineTo(0,8);g.lineTo(-4,-2);g.fill();g.restore();
 }
}
function moonDrawDeath(view,h){if(!moonDeath)return;
 const d=moonDeathTime;
 const alpha=d<.44?d/.44*.72:d<.75?.72:(1-(d-.75)/.30)*.72;
 g.fillStyle=`rgba(5,13,32,${Math.max(0,Math.min(.92,alpha))})`;
 g.fillRect(0,0,view,h);
 g.save();g.globalAlpha=Math.max(0,1-Math.abs(d-.5)*1.65);g.textAlign='center';
 g.font='bold 25px system-ui';g.fillStyle='#cbeeff';
 g.fillText('✦ 星光暂时沉寂……',view/2,h*.39);g.restore();
}

