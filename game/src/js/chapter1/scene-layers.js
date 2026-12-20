const SC23_SRC={"m_mid": "assets/img/sc23/m_mid.webp", "m_near": "assets/img/sc23/m_near.webp", "m_fog": "assets/img/sc23/m_fog.webp", "m_bush": "assets/img/sc23/m_bush.webp", "f_bush": "assets/img/sc23/f_bush.webp", "m_lily": "assets/img/sc23/m_lily.webp", "f_lily": "assets/img/sc23/f_lily.webp", "m_grass": "assets/img/sc23/m_grass.webp", "f_grass": "assets/img/sc23/f_grass.webp", "f_sky": "assets/img/sc23/f_sky.webp", "f_mid": "assets/img/sc23/f_mid.webp", "f_near": "assets/img/sc23/f_near.webp"};const SC23_R={"m_mid": 1.25, "m_near": 1.25, "m_fog": 1.0, "m_bush": 1.0, "f_bush": 1.0, "m_lily": 2.0, "f_lily": 2.0, "m_grass": 2.0, "f_grass": 2.0, "f_sky": 1.0, "f_mid": 1.25, "f_near": 1.25};const SC23_META={"m_mid": {"R": 1.25, "falls": [[770, 320, 640, 26], [1575, 290, 640, 22], [430, 345, 640, 16], [2050, 360, 640, 18]], "top": 148.0}, "m_near": {"R": 1.25, "banner": [112, 268, 80, 200], "top": 193.6}, "m_fog": {"R": 1.0}, "m_bush": {"R": 1.0}, "f_bush": {"R": 1.0}, "m_lily": {"R": 2.0}, "f_lily": {"R": 2.0}, "m_grass": {"R": 2.0}, "f_grass": {"R": 2.0}, "f_sky": {"R": 1.0}, "f_mid": {"R": 1.25, "falls": [[410, 420, 660, 24], [1400, 400, 660, 20]], "top": 0.0}, "f_near": {"R": 1.25, "falls": [], "top": 0.0}};
// ===== 预览23：第一章两套概念画风（月光古城 M / 松林古城 F），按区域交叉淡入 =====
// 用户的主意：概念图2（松林古城）正好接第二章幽蓝深林，所以放在第一章结尾——打完守望者，向东的「林缘古道」(6200→7400)
// 从月光古城渐变到松林古城（5450→6250），走到尽头离开月影遗迹，下一章就进幽蓝深林。前面和中段全是概念图1的月光古城。
// 每层是 2400 世界单位宽的横向平铺条，SC23_R = 像素/单位。M 的最远层沿用原来那张手绘天空（art_sky）。
const SC23={};
for(const k in SC23_SRC){const im=new Image();im.decoding='async';im.src=SC23_SRC[k];SC23[k]=im}
const sc23Ok=k=>{const i=SC23[k];return !!(i&&i.complete&&i.naturalWidth)};
function moonStyleF23(x){const k=Math.max(0,Math.min(1,(x-5450)/800));return k*k*(3-2*k)}
function sc23Strip(img,R,ratio,alpha,dy=0,drift=0,key=null){
 if(key&&SC23_META[key]&&SC23_META[key].top)dy+=SC23_META[key].top;
 if(!img||!img.naturalWidth||alpha<=0)return;
 const stepU=img.naturalWidth/R,hU=img.naturalHeight/R,view=W/scale;
 let off=((cam*ratio+drift)%stepU+stepU)%stepU;
 g.save();g.globalAlpha*=alpha;
 for(let x=-off;x<view;x+=stepU)g.drawImage(img,x,dy,stepU,hU);
 g.restore();
}
function sc23Falls(key,ratio,alpha,col){
 const m=SC23_META[key];if(!m||!m.falls||alpha<=0)return;const view=W/scale,off=((cam*ratio)%2400+2400)%2400;
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=alpha*.55;g.fillStyle=col;
 for(const [fx,top,bot,wd] of m.falls)for(let k=-1;k<=1;k++){const x=fx-off+k*2400;if(x<-40||x>view+40)continue;
  for(let j=0;j<5;j++){const yy=top+((time*(160+j*37)+j*71)%(bot-top));g.fillRect(x-wd*.35+j*wd*.16,yy,1.4,14+j*3)}}
 g.restore();
}
let moonFF23=null;
function moonFireflies23(view,h,wF){
 if(!moonFF23){moonFF23=[];const r=sc22Rng(2323);for(let i=0;i<70;i++)moonFF23.push({x:r()*2400,y:120+r()*520,ph:r()*6.28,sp:.3+r()*.6,s:r()})}
 const off=((cam*.85)%2400+2400)%2400;
 g.save();g.globalCompositeOperation='lighter';
 for(const f of moonFF23){let x=f.x-off;if(x<-20)x+=2400;if(x>view+20)continue;const y=f.y+Math.sin(time*f.sp+f.ph)*14,b=.35+.65*Math.max(0,Math.sin(time*1.7*f.sp+f.ph*2));
  g.globalAlpha=b*.8;g.drawImage(wF>.5?sc22GlowLime:sc22GlowCyan,x-9,y-9,18,18);g.globalAlpha=b;g.fillStyle=wF>.5?'#efffc4':'#e9f6ff';g.fillRect(x-1,y-1,2,2)}
 g.restore();
}
function moonEnv23(view,h){
 const wF=moonStyleF23(cam+view/2),wM=1-wF;
 // 往上看时露出的天空：两套颜色按权重混
 const top=g.createLinearGradient(0,0,0,h);
 top.addColorStop(0,wF>.5?'#04121a':'#040a1f');top.addColorStop(1,wF>.5?'#0d2e36':'#0a1838');g.fillStyle=top;g.fillRect(0,0,view,h);
 if(camY<0){if(!moonSkyStars22){moonSkyStars22=[];let q=777;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<140;i++)moonSkyStars22.push([r()*2400,r()*900,r()*1.6+.4,r()*6])}
  g.save();g.translate(0,-camY*.55);for(const [x,y,rr,ph] of moonSkyStars22){const sx=((x-cam*.045)%2400+2400)%2400,sy=y-900;if(sx>view)continue;g.globalAlpha=.35+.45*Math.sin(time*1.3+ph)**2;g.fillStyle='#dbe9ff';g.fillRect(sx,sy,rr,rr)}g.restore()}
 g.save();g.translate(0,-camY*.55);
 if(wM>0){
  g.save();g.globalAlpha=1;moonDrawLayer(art_sky,view,h,.045,1);g.restore();
  // 月光斜束
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.10*wM;const lx=view*.78-((cam*.05)%200);
  for(let i=0;i<2;i++){const gr=g.createLinearGradient(lx-200*i,0,lx-200*i-260,h);gr.addColorStop(0,'rgba(170,200,255,.9)');gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(lx-200*i,0);g.lineTo(lx-200*i+40,0);g.lineTo(lx-200*i-250,h);g.lineTo(lx-200*i-330,h);g.closePath();g.fill()}
  g.restore();
  sc23Strip(SC23.m_mid,SC23_R.m_mid,.18,1,0,0,'m_mid');sc23Falls('m_mid',.18,1,'#e8f6ff');
  sc23Strip(SC23.m_fog,SC23_R.m_fog,.26,.85,420,time*6);
  sc23Strip(SC23.m_near,SC23_R.m_near,.42,1,0,0,'m_near');
 }
 if(wF>0){
  g.save();g.globalAlpha=wF;
  sc23Strip(SC23.f_sky,SC23_R.f_sky,.045,1);
  sc23Strip(SC23.f_mid,SC23_R.f_mid,.18,1,0,0,'f_mid');sc23Falls('f_mid',.18,1,'#e6fff6');
  sc23Strip(SC23.m_fog,SC23_R.m_fog,.26,.45,430,time*5);
  sc23Strip(SC23.f_near,SC23_R.f_near,.42,1,0,0,'f_near');
  g.restore();
 }
 g.restore();
 // 低处薄雾 + 萤火（屏幕空间）
 const my0=Math.max(0,h*.6-camY*.55);if(my0<h){const mist=g.createLinearGradient(0,my0,0,h);mist.addColorStop(0,'rgba(120,150,220,0)');mist.addColorStop(1,wF>.5?'rgba(60,140,140,.22)':'rgba(90,110,200,.22)');g.fillStyle=mist;g.fillRect(0,my0,view,h-my0)}
}
// 平台顶：草皮 + 发光白花（按平台所在区域选 M/F 两套）
let moonGrassPat23={};
function moonGrass23(k){if(!moonGrassPat23[k]&&sc23Ok(k)){const p=g.createPattern(SC23[k],'repeat-x');p.setTransform(new DOMMatrix().scale(1/SC23_R[k]));moonGrassPat23[k]=p}return moonGrassPat23[k]}
function moonDecor23(b){
 if(b.h<30||b.crypt22||b.cryptWall22||b.gate22||b.arena22||b.moonPrelude&&b.w<200||b.y>700)return;
 const f=moonStyleF23(b.x+b.w/2)>.5,pat=moonGrass23(f?'f_grass':'m_grass');if(!pat)return;
 const spHole=typeof spikes!=='undefined'?spikes.filter(s=>Math.abs((s.y+22)-b.y)<=8&&s.x<b.x+b.w&&s.x+s.w>b.x):[];
 g.save();
 if(spHole.length){const ex=spHole.map(s=>[s.x-6,s.x+s.w+6]).sort((a,b)=>a[0]-b[0]);
  g.beginPath();g.rect(b.x-8,b.y-30,b.w+16,60);
  let px=-1e9;for(const [l,r] of ex){const cl=Math.max(l,px);if(r>cl){g.rect(cl,b.y-30,r-cl,60);px=r}}
  g.clip('evenodd')}
 stripX24(SC23[f?'f_grass':'m_grass'],SC23_R[f?'f_grass':'m_grass'],b.x-2,b.y-15,b.w+4,26);
 g.restore();
 const seed=Math.abs(Math.round(b.x*1.3+b.y)),n=Math.floor(b.w/140),lily=f?'f_lily':'m_lily';
 if(!sc23Ok(lily))return;const [iw,ih]=[SC23[lily].naturalWidth/SC23_R[lily],SC23[lily].naturalHeight/SC23_R[lily]];
 for(let i=0;i<n;i++){const x=b.x+40+((seed*37+i*131)%Math.max(1,b.w-80)),s=.7+((seed+i*7)%5)*.08,sway=Math.sin(time*1.6+x*.05)*.06;
  if(spHole.some(sp=>x>sp.x-16&&x<sp.x+sp.w+16))continue;
  g.save();g.translate(x,b.y+2);g.rotate(sway);g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(f?sc22GlowLime:sc22GlowCyan,-16,-ih*s*.75,32,32);g.restore();
  g.save();g.translate(x,b.y+2);g.rotate(sway);g.drawImage(SC23[lily],-iw*s/2,-ih*s,iw*s,ih*s);g.restore()}
}
// 前景：屏幕底部的深色灌木剪影（视差 1.15），只占最下面一条，不挡操作
let moonFg23=null;
function moonFront23(view,h){
 return;const wF=moonStyleF23(cam+view/2);
 if(!moonFg23){moonFg23=[];const r=sc22Rng(77);for(let x=-200;x<WORLD+600;x+=r()*420+260)moonFg23.push({x,s:.8+r()*.5,flip:r()<.5})}
 const k=wF>.5?'f_bush':'m_bush';if(!sc23Ok(k))return;const im=SC23[k],R=SC23_R[k];
 const bottom=h-(camY>500?0:Math.max(0,-camY)*0)+18;
 g.save();
 for(const b of moonFg23){const sx=b.x-cam*1.15;if(sx<-400||sx>view+200)continue;const w=im.naturalWidth/R*b.s,hh=im.naturalHeight/R*b.s;
  g.save();g.translate(sx,bottom);if(b.flip)g.scale(-1,1);g.globalAlpha=.92;g.drawImage(im,-w/2,-hh,w,hh);g.restore()}
 g.restore();
}
