// ================= v5.21.0 预览90《沉穹银殿》 · 手绘亚特兰蒂斯镜殿 × 实时镜面地板倒影渲染引擎 =================
// 14 张全统一绘本手绘 WebP（天空之镜、沉水海渊、澄澈深海、哥特外立面、无缝拱窗柱廊、石托架挑台、2.5D纵深白玉阶梯、主神镜、管风琴巨柱、椭圆柱镜、亚特兰蒂斯月门等）
// + 离屏预烘焙水波光斑 + 实时镜面地板倒影 + 0 g.filter 丝滑 60fps！

const CH5_ART=(()=>{
 const load=p=>{const im=new Image();im.decoding='async';im.src=p;return im};
 return {
  sky:    load('assets/img/ch5/sky.webp'),
  under:  load('assets/img/ch5/underwater.webp'),
  moon:   load('assets/img/ch5/moon.webp'),
  arch:   load('assets/img/ch5/arch.webp'),
  rose:   load('assets/img/ch5/rose.webp'),
  gate:   load('assets/img/ch5/atlantis_gate.webp'),
  sea:    load('assets/img/ch5/sanctum_sea.webp'),
  ext:    load('assets/img/ch5/sanctum_exterior.webp'),
  bay:    load('assets/img/ch5/sanctum_bay.webp'),
  corbel: load('assets/img/ch5/sanctum_corbel.webp'),
  stair:  load('assets/img/ch5/sanctum_stair.webp'),
  mirror: load('assets/img/ch5/sanctum_mirror.webp'),
  organ:  load('assets/img/ch5/sanctum_organ.webp'),
  oval:   load('assets/img/ch5/sanctum_oval_mirror.webp')
 };
})();
const ch5Ok=k=>!!(CH5_ART[k]&&CH5_ART[k].complete&&CH5_ART[k].naturalWidth>0);

const MC55=(()=>{
 const makeGlow=(r,c0,c1,c2)=>{
  const cv=document.createElement('canvas');cv.width=cv.height=r*2;
  const q=cv.getContext('2d'),gr=q.createRadialGradient(r,r,1,r,r,r);
  gr.addColorStop(0,c0);gr.addColorStop(.45,c1);gr.addColorStop(1,c2);
  q.fillStyle=gr;q.fillRect(0,0,r*2,r*2);return cv;
 };
 // 预烘焙彩虹丁达尔斜射光束（单次 GPU drawImage，丝滑 60fps）
 const makeGodRay=()=>{
  const cv=document.createElement('canvas');cv.width=240;cv.height=520;
  const q=cv.getContext('2d');
  const cols=['rgba(255,186,222,.16)','rgba(255,234,174,.17)','rgba(154,238,255,.16)'];
  for(let k=0;k<3;k++){
   const rg=q.createLinearGradient(120,0,120,520);
   rg.addColorStop(0,cols[k]);rg.addColorStop(.68,cols[k].replace('.16','.05').replace('.17','.05'));rg.addColorStop(1,'rgba(255,255,255,0)');
   q.fillStyle=rg;
   q.beginPath();
   q.moveTo(64+k*36,0);q.lineTo(104+k*36,0);
   q.lineTo(148+k*44,520);q.lineTo(28+k*44,520);
   q.closePath();q.fill();
  }
  return cv;
 };
 // 预烘焙水下流动水波光斑（Caustics）纹理：离线烘焙、单次平铺，零每帧路径开销！
 const makeCaustic=()=>{
  const cv=document.createElement('canvas');cv.width=320;cv.height=160;
  const q=cv.getContext('2d');
  q.strokeStyle='rgba(195,246,255,.26)';q.lineWidth=2.2;
  for(let r=0;r<4;r++){
   q.beginPath();
   for(let x=0;x<=320;x+=16){
    const y=22+r*36+Math.sin(x*Math.PI/80+r*1.7)*11+Math.cos(x*Math.PI/160-r)*7;
    if(x===0)q.moveTo(x,y);else q.lineTo(x,y);
   }
   q.stroke();
  }
  q.strokeStyle='rgba(240,253,255,.18)';q.lineWidth=1.4;
  for(let c=0;c<6;c++){
   const cx=28+c*54,cy=40+(c%2)*56;
   q.beginPath();q.ellipse(cx,cy,26,11,(c%3-1)*.3,0,Math.PI*2);q.stroke();
  }
  return cv;
 };
 return {
  pearl:makeGlow(64,'rgba(235,255,255,.90)','rgba(130,232,255,.30)','rgba(90,190,230,0)'),
  gold:makeGlow(64,'rgba(255,244,200,.92)','rgba(255,205,120,.30)','rgba(255,170,80,0)'),
  rose:makeGlow(64,'rgba(255,214,236,.85)','rgba(220,148,238,.25)','rgba(170,110,220,0)'),
  aurora:makeGlow(72,'rgba(140,255,232,.75)','rgba(136,162,255,.22)','rgba(90,100,220,0)'),
  godRay:makeGodRay(),
  caustic:makeCaustic()
 };
})();

function mirrorWaterY55(){
 if(!M55)return MIRROR_Y55;
 const px=player?player.x+player.w/2:0;
 const tideZone=px>2200&&px<8200?1:0;
 return MIRROR_Y55+(tideZone?Math.sin(M55.t*.48)*10:0);
}

function mirrorRegionWeights55(){
 const px=player?player.x+player.w/2:0;
 const py=player?player.y+player.h:420;
 const under=(M55&&(M55.realm==='under'||M55.innerSanctum90))?1:Math.max(0,Math.min(1,(py-620)/240));
 const dome=Math.max(0,Math.min(1,(-120-py)/240));
 const black=Math.max(0,Math.min(1,(px-11350)/900))*(1-under)*(1-dome);
 const dawn=M55?M55.dawnBlend:0;
 const sanctum=M55?Math.max(0,Math.min(1,M55.sanctumInside90||0)):0;
 return {under,dome,black,dawn,sanctum};
}

// ==============================================================================
// 1. 远景全景天幕：表海天空之镜 / 外海沉没遗址 / 圣殿窗外澄澈深海与游鱼
// ==============================================================================
function mirrorEnv55(view,h){
 if(!M55)return;
 const {under,dome,black,dawn,sanctum}=mirrorRegionWeights55();
 const wy=mirrorWaterY55()-camY;
 const hz=Math.max(70,Math.min(h-50,wy));

 // A. 表海手绘全景天幕（sky.webp，偶次镜像无缝平铺）
 if(under<.72&&ch5Ok('sky')){
  const img=CH5_ART.sky;
  const drawH=Math.max(h*1.12,760);
  const drawW=drawH*(img.naturalWidth/img.naturalHeight);
  const topY=hz-drawH*.50;
  const scroll=(cam*.065)%(drawW*2);
  g.save();
  g.fillStyle=dome>.4?'#1a1738':black>.4?'#040712':'#0b142a';
  g.fillRect(0,0,view,h);
  const startX=-scroll-drawW;
  for(let i=0;i<4;i++){
   const x=startX+i*drawW;
   if(x>view+20||x+drawW<-20)continue;
   if(i%2===1){
    g.save();g.translate(x+drawW,topY);g.scale(-1,1);
    g.drawImage(img,0,0,drawW,drawH);g.restore();
   }else{
    g.drawImage(img,x,topY,drawW,drawH);
   }
  }
  if(topY>-40){
   const seamG=g.createLinearGradient(0,topY-45,0,topY+95);
   seamG.addColorStop(0,dome>.4?'#1a1738':black>.4?'#040712':'#0b142a');
   seamG.addColorStop(.55,dome>.4?'rgba(26,23,56,.62)':'rgba(11,20,42,.52)');
   seamG.addColorStop(1,'rgba(11,20,42,0)');
   g.fillStyle=seamG;g.fillRect(0,0,view,Math.max(0,topY+95));
  }
  if(dome>.08){
   const dg=g.createLinearGradient(0,0,0,h);
   dg.addColorStop(0,`rgba(34,24,68,${(dome*.78).toFixed(3)})`);
   dg.addColorStop(.52,`rgba(116,78,136,${(dome*.58).toFixed(3)})`);
   dg.addColorStop(1,`rgba(232,188,206,${(dome*.55).toFixed(3)})`);
   g.fillStyle=dg;g.fillRect(0,0,view,h);
  }else if(black>.08){
   if(dawn>.25){
    const dw=g.createLinearGradient(0,0,0,h);
    dw.addColorStop(0,`rgba(42,36,78,${(black*.52).toFixed(3)})`);
    dw.addColorStop(.54,`rgba(242,184,168,${(black*dawn*.52).toFixed(3)})`);
    dw.addColorStop(1,`rgba(28,36,68,${(black*.60).toFixed(3)})`);
    g.fillStyle=dw;g.fillRect(0,0,view,h);
   }else{
    g.fillStyle=`rgba(4,9,22,${(black*.72).toFixed(3)})`;
    g.fillRect(0,0,view,h);
   }
  }
  g.restore();
 }else{
  const sky=g.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#2277b8');sky.addColorStop(.42,'#144a8c');sky.addColorStop(1,'#092149');
  g.fillStyle=sky;g.fillRect(0,0,view,h);
 }

 // A2. 外海手绘沉水遗址远景（underwater.webp，当在圣殿外部深海时显现）
 if(under>.04&&sanctum<.98&&ch5Ok('under')){
  const uimg=CH5_ART.under;
  const uH=Math.max(h*1.08,740);
  const uW=uH*(uimg.naturalWidth/uimg.naturalHeight);
  const uTop=Math.max(-(uH-h),Math.min(0,-(camY-620)*.04));
  const uScroll=((cam*.065)%(uW*2)+uW*2)%(uW*2);
  g.save();
  g.globalAlpha=Math.min(1,under*1.12)*(1-sanctum*.85);
  const uStart=-uScroll-uW;
  for(let i=0;i<4;i++){
   const x=uStart+i*uW;
   if(x>view+20||x+uW<-20)continue;
   if(i%2===1){
    g.save();g.translate(x+uW,uTop);g.scale(-1,1);
    g.drawImage(uimg,0,0,uW,uH);g.restore();
   }else{
    g.drawImage(uimg,x,uTop,uW,uH);
   }
  }
  g.restore();
 }

 // A3. 沉穹银殿窗外澄澈深海（sanctum_sea.webp：粼粼水波顶 + 斜射柔光 + 远景拱门与淡青鱼群！）
 if(under>.04&&ch5Ok('sea')){
  const seaVis=Math.max(sanctum,under*.26);
  const simg=CH5_ART.sea;
  const sH=Math.max(h*1.06,740);
  const sW=sH*(simg.naturalWidth/simg.naturalHeight);
  const sTop=Math.max(-(sH-h),Math.min(0,-(camY-820)*.03));
  const sScroll=((cam*.055)%(sW*2)+sW*2)%(sW*2);
  g.save();
  g.globalAlpha=Math.min(1,under*seaVis);
  const sStart=-sScroll-sW;
  for(let i=0;i<4;i++){
   const x=sStart+i*sW;
   if(x>view+20||x+sW<-20)continue;
   if(i%2===1){
    g.save();g.translate(x+sW,sTop);g.scale(-1,1);
    g.drawImage(simg,0,0,sW,sH);g.restore();
   }else{
    g.drawImage(simg,x,sTop,sW,sH);
   }
  }
  // 极轻柔的远海流光与活体慢游鱼影（2小群灵动小鱼 + 1尾远景优雅大鱼影，真正让深海“活”在窗外！）
  const t=M55.t;
  g.save();
  g.globalAlpha=Math.min(.78,under*(.48+sanctum*.32));
  const drawFish=(fx,fy,sc,dir,col,tailPh)=>{
   g.save();g.translate(fx,fy);g.scale(dir*sc,sc);
   const wag=Math.sin(t*4.5+tailPh)*2.2;
   g.fillStyle=col;
   g.beginPath();
   g.moveTo(11,0);g.quadraticCurveTo(4,-5.5,-5,-2.5);
   g.lineTo(-11,-5.5+wag);g.lineTo(-8.5,wag*.4);g.lineTo(-11,5.5+wag);
   g.lineTo(-5,2.5);g.quadraticCurveTo(4,5.5,11,0);g.closePath();g.fill();
   // 优雅背鳍与微光眼
   g.beginPath();g.moveTo(2,-3.8);g.quadraticCurveTo(-2,-8.2,-5,-2.5);g.closePath();g.fill();
   g.restore();
  };
  // 左侧悠然游过的小鱼群（5尾，呼应概念图左侧拱窗外鱼影）
  const school1X=((t*18-cam*.12)%(view+260)+view+260)%(view+260)-130;
  for(let k=0;k<5;k++){
   const fx=school1X+k*22+Math.sin(k*2.1)*8;
   const fy=h*.28+Math.sin(t*1.1+k*1.3)*12+(k%3-1)*13;
   drawFish(fx,fy,.78+(k%2)*.18,1,'rgba(182,232,255,.52)',k*1.1);
  }
  // 右侧反向漫游的优雅单尾银蓝大鱼影（呼应概念图右侧窗外飞鱼影）
  const bigX=view+120-(((t*24+cam*.14)%(view+260)+view+260)%(view+260));
  const bigY=h*.34+Math.sin(t*.85)*18;
  drawFish(bigX,bigY,1.65,-1,'rgba(176,228,255,.58)',0.4);
  // 远处极淡高空小鱼群（3尾）
  const school2X=view+100-(((t*13+cam*.09+420)%(view+220)+view+220)%(view+220));
  for(let k=0;k<3;k++){
   drawFish(school2X+k*19,h*.20+k*9+Math.sin(t*1.4+k)*6,.62,-1,'rgba(196,242,255,.38)',k*2.3);
  }
  g.restore();
  // 极轻的底部自然深海压深，保住前端汉白玉建筑和主角的清晰锐利对比
  const veil=g.createLinearGradient(0,0,0,h);
  veil.addColorStop(0,'rgba(14,52,102,.04)');
  veil.addColorStop(.65,'rgba(8,28,62,.10)');
  veil.addColorStop(1,'rgba(5,16,42,.26)');
  g.fillStyle=veil;g.fillRect(0,0,view,h);
  g.restore();
 }

 // B. 轻盈闪烁星尘（表海/穹顶）
 if(under<.72){
  g.save();
  const starBaseY=-(camY*.08);
  for(let i=0;i<44;i++){
   const sx=((i*241.3-cam*(.035+(i%3)*.012))%(view+60)+view+60)%(view+60)-30;
   const sy=((i*79.1+starBaseY)%(Math.max(160,hz-20))+Math.max(160,hz-20))%Math.max(160,hz-20);
   const tw=.35+.65*Math.sin(time*(1.3+(i%4)*.35)+i*2.1)**2;
   const r=i%7===0?1.8:1.1;
   g.globalAlpha=tw*(black>.4?.92:.68)*(1-under);
   g.fillStyle=i%6===0?'#ffeab8':'#dff8ff';
   g.fillRect(sx-r*.5,sy-r*.5,r,r);
  }
  g.restore();
 }

 // C. 极光绸带（黑镜长堤 / 观潮镜台 + 轻柔暮穹）
 const aurA=Math.max(black*.74,dome*.22,.10*(1-under));
 if(aurA>.05){
  g.save();g.globalCompositeOperation='lighter';
  for(let k=0;k<2;k++){
   g.fillStyle=k===0?`rgba(104,244,218,${(aurA*.18).toFixed(3)})`:`rgba(176,140,255,${(aurA*.16).toFixed(3)})`;
   g.beginPath();
   const baseY=48+k*44;
   g.moveTo(0,baseY+70);
   for(let x=0;x<=view+64;x+=64){
    g.lineTo(x,baseY+Math.sin(x*.0045+time*.32+k*1.8)*24);
   }
   g.lineTo(view+64,baseY+145);g.lineTo(0,baseY+145);g.closePath();g.fill();
  }
  g.restore();
 }

 // D. 标志性奇观：手绘水彩巨型满月（上实下虚合圆）
 if(under<.6&&dome<.72&&ch5Ok('moon')){
  const moonX=view*.50-Math.sin(cam*.00022)*view*.10;
  const moonS=340;
  const moonY=hz-moonS*.06;
  const ma=(1-under)*(1-dome*.75)*(1-black*.22);
  g.save();
  g.save();g.beginPath();g.rect(0,0,view,hz+2);g.clip();
  g.globalCompositeOperation='screen';g.globalAlpha=ma*.96;
  g.drawImage(CH5_ART.moon,moonX-moonS/2,moonY-moonS/2,moonS,moonS);
  g.restore();
  g.save();g.beginPath();g.rect(0,hz,view,h-hz);g.clip();
  g.globalCompositeOperation='screen';g.globalAlpha=ma*.52;
  g.translate(moonX+Math.sin(time*1.6)*2.5,2*hz-moonY);g.scale(1.03,-.94);
  g.drawImage(CH5_ART.moon,-moonS/2,-moonS/2,moonS,moonS);
  g.restore();
  g.restore();
 }

 // E. 潜镜深殿顶部荡漾的液态银海波光天穹（仅外海高区靠近 y=636 顶面时显现）
 if(under>.18&&!M55.innerSanctum90){
  const ceilY=636-camY;
  if(ceilY>-60&&ceilY<h+40){
   g.save();g.globalAlpha=under*.78;
   const cg=g.createLinearGradient(0,Math.max(0,ceilY-30),0,ceilY+64);
   cg.addColorStop(0,'rgba(198,248,255,.46)');cg.addColorStop(.5,'rgba(98,202,236,.18)');cg.addColorStop(1,'rgba(10,24,48,0)');
   g.fillStyle=cg;g.fillRect(0,Math.max(0,ceilY-30),view,96);
   g.strokeStyle='rgba(228,253,255,.76)';g.lineWidth=2;
   g.beginPath();
   for(let x=0;x<=view+32;x+=32){
    const y=ceilY+Math.sin(x*.015+time*1.9)*3.8;
    if(x===0)g.moveTo(x,y);else g.lineTo(x,y);
   }
   g.stroke();
   g.restore();
  }
 }

 // F. 珍珠白发光水天线（天空之镜灵魂）
 if(under<.65&&dome<.75){
  g.save();g.globalAlpha=(1-under)*(1-dome*.8);
  g.strokeStyle=black>.5?'rgba(185,242,255,.65)':'rgba(255,255,255,.92)';
  g.lineWidth=2;g.beginPath();g.moveTo(0,hz);g.lineTo(view,hz);g.stroke();
  g.restore();
 }
}

// ==============================================================================
// 辅助：无缝拼接哥特尖拱大窗廊柱 + 精准对齐柱心的嵌柱椭圆银镜（绝不漂浮在窗外海水中！）
// ==============================================================================
function mirrorDrawColonnadeRun90(xStart,xEnd,floorY,bayH,alpha,view,embedMirrors=true){
 if(!ch5Ok('bay')||alpha<=.02)return;
 const img=CH5_ART.bay;
 const bayW=bayH*(img.naturalWidth/img.naturalHeight);
 const step=bayW*.828; // 相邻两跨双柱无缝合二为一，连贯宏伟零重影！
 const topY=floorY-bayH;
 const count=Math.ceil((xEnd-xStart)/step);
 g.save();
 g.globalAlpha=alpha;
 for(let i=0;i<count;i++){
  const bx=xStart+i*step;
  if(bx+bayW<cam-60||bx>cam+view+60)continue;
  if(i%2===1){
   g.save();g.translate(bx+bayW,topY);g.scale(-1,1);
   g.drawImage(img,0,0,bayW,bayH);g.restore();
  }else{
   g.drawImage(img,bx,topY,bayW,bayH);
  }
  // 悬垂香槟金水晶灯柔和暖光
  const lx=i%2===1?(bx+bayW*.705):(bx+bayW*.295),ly=topY+bayH*.355;
  g.save();g.globalCompositeOperation='lighter';
  g.globalAlpha=alpha*(.46+.12*Math.sin(time*2.6+i*1.4));
  g.drawImage(MC55.gold,lx-42,ly-42,84,84);
  g.restore();
  // 每隔 2 根双联巨柱，在真实柱身正中心精准镶嵌一面雕花椭圆银镜（100% 锁死柱心绝不浮空！）
  if(embedMirrors&&i>0&&i%2===0&&ch5Ok('oval')){
   const pillarX=bx+bayW*.086;
   const pillarY=floorY-bayH*.40;
   if(pillarX>cam-80&&pillarX<cam+view+80){
    const mw=50,mh=80;
    g.drawImage(CH5_ART.oval,pillarX-mw/2,pillarY-mh/2,mw,mh);
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.22*alpha;
    g.drawImage(MC55.pearl,pillarX-30,pillarY-40,60,80);g.restore();
   }
  }
 }
 // 顶檐哥特连贯白玉拱冠收口线
 const visX0=Math.max(xStart,cam-40),visX1=Math.min(xStart+count*step+bayW*.18,cam+view+40);
 if(visX1>visX0){
  const cg=g.createLinearGradient(0,topY-28,0,topY+14);
  cg.addColorStop(0,'rgba(72,112,162,0)');cg.addColorStop(.52,'rgba(176,214,242,.72)');cg.addColorStop(.82,'#eef7ff');cg.addColorStop(1,'rgba(126,164,204,.88)');
  g.fillStyle=cg;g.fillRect(visX0,topY-12,visX1-visX0,18);
  g.fillStyle='rgba(248,224,158,.78)';g.fillRect(visX0,topY+2,visX1-visX0,2);
 }
 g.restore();
}

// 绘本风冰蓝白玉晶簇 + 白莲晶花点缀（用于斜倚古镜与圣殿角落，取色严格贴合概念图！）
function mirrorDrawCrystalCluster90(x,y,sc=1){
 g.save();g.translate(x,y);g.scale(sc,sc);
 const shards=[[-22,0,-30,-22,-13,-24,-8,0],[-10,0,-14,-36,-2,-38,4,0],[4,0,6,-26,18,-24,16,0],[16,0,24,-16,32,-12,24,0]];
 for(let i=0;i<shards.length;i++){
  const [x0,y0,x1,y1,x2,y2,x3,y3]=shards[i];
  const cg=g.createLinearGradient(x0,y1,x3,y0);
  cg.addColorStop(0,'#f4fcff');cg.addColorStop(.52,'#a4dffb');cg.addColorStop(1,'#5394d4');
  g.fillStyle=cg;
  g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.closePath();g.fill();
  g.strokeStyle='rgba(232,252,255,.78)';g.lineWidth=1;g.stroke();
 }
 // 脚边两朵小巧冰白晶莲花
 for(const [lx,ly,lr] of [[-16,-4,7],[20,-3,6]]){
  g.save();g.translate(lx,ly);
  for(let k=-2;k<=2;k++){
   g.save();g.rotate(k*.42);
   g.fillStyle=k===0?'#ffffff':'#d6f2ff';
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-lr*.55,-lr*.7,0,-lr*1.35);g.quadraticCurveTo(lr*.55,-lr*.7,0,0);g.fill();
   g.restore();
  }
  g.restore();
 }
 g.restore();
}

// ==============================================================================
// 2. 中景唯美手绘建筑：表海拱廊、彩绘玫瑰花窗、沉穹海底大圣殿（外立面淡出 + 内部哥特大殿 + 柱镜斜镜！）
// ==============================================================================
function mirrorBackdrop55(view,h){
 if(!M55)return;
 const wy=mirrorWaterY55();
 const {under,sanctum}=mirrorRegionWeights55();

 // A. 表海手绘汉白玉雕花拱廊
 if(ch5Ok('arch')&&under<.85&&!M55.innerSanctum90&&camY<540&&camY+h>-380){
  const aw=268,ah=312,surfVis=Math.max(0,1-under*1.25);
  for(let i=0;i<30;i++){
   const ax=180+i*540;
   if(ax+aw<cam-80||ax>cam+view+80)continue;
   const darkArea=ax>11700;
   const topY=wy-ah+10;
   g.save();
   g.globalAlpha=(darkArea?.54:.92)*surfVis;
   g.drawImage(CH5_ART.arch,ax,topY,aw,ah);
   g.save();g.globalCompositeOperation='lighter';
   g.globalAlpha=((darkArea?.32:.48)+.14*Math.sin(time*2.4+i))*surfVis;
   g.drawImage(MC55.gold,ax+aw*.5-42,topY+ah*.30-42,84,84);
   g.restore();
   g.save();
   g.globalAlpha=(darkArea?.20:.30)*surfVis;
   g.translate(0,2*wy);g.scale(1,-1);
   g.drawImage(CH5_ART.arch,ax,topY,aw,ah);
   g.restore();
   g.restore();
  }
 }

 // B. 手绘碎裂彩绘玫瑰花窗 + 预烘焙彩虹丁达尔光束（琉璃钟顶 / 玫瑰花窗天桥 / 观潮镜台）
 if(!M55.innerSanctum90){
  const roses=[
   {x:3240,y:-860,s:1.08,ang:.26},{x:4680,y:-1040,s:1.38,ang:.10},{x:6140,y:-940,s:1.10,ang:-.24},
   {x:7580,y:-860,s:1.15,ang:.28},{x:9140,y:-960,s:1.25,ang:.18},{x:10320,y:-700,s:.98,ang:-.22},
   {x:14260,y:65,s:.88,ang:.34},{x:14920,y:-15,s:.96,ang:.04},{x:15580,y:65,s:.88,ang:-.34}
  ];
  for(let idx=0;idx<roses.length;idx++){
   const rw=roses[idx];
   if(rw.x+380<cam||rw.x-380>cam+view||rw.y+620<camY||rw.y-240>camY+h)continue;
   const bob=Math.sin(time*.7+idx*1.5)*7;
   const rx=rw.x,ry=rw.y+bob,sz=230*rw.s;
   g.save();g.globalCompositeOperation='lighter';
   g.translate(rx,ry);g.rotate(-rw.ang);
   g.drawImage(MC55.godRay,-120*rw.s,10,240*rw.s,520);
   g.restore();
   if(ch5Ok('rose')){
    g.save();g.translate(rx,ry);g.rotate(Math.sin(time*.22+idx)*.07);
    g.globalCompositeOperation='screen';g.globalAlpha=.94;
    g.drawImage(CH5_ART.rose,-sz/2,-sz/2,sz,sz);
    g.restore();
   }
  }
 }

 // C. 沉穹银殿 · 海底宏伟哥特镜之圣殿（外立面远眺 + 穿门淡出 + 内部三厅连贯拱窗柱廊 + 独立沉穹镜心内殿！）
 if(camY+h>580&&under>.12){
  if(typeof mirrorDrawAtlantisBg89==='function')mirrorDrawAtlantisBg89(view,h,under);

  // C1. 独立「沉穹镜心内殿」 (x = 17000..18200, y = 1520)：全手绘连贯哥特尖拱大殿 + 精准嵌柱镜 + 斜倚古镜！
  if(M55.innerSanctum90){
   mirrorDrawColonnadeRun90(16920,18280,1520,665,.96,view,true);
   if(ch5Ok('oval')){
    for(const [lx,rot] of [[17090,-.18],[18105,.18]]){
     g.save();g.translate(lx,1452);g.rotate(rot);
     g.drawImage(CH5_ART.oval,-44,-72,88,144);g.restore();
     mirrorDrawCrystalCluster90(lx+(rot<0?-16:16),1520,.92);
    }
   }
   return;
  }

  // C2. 西翼外海（x < 4380）：保留极淡雅的倒悬远古遗址拱影与逆流银瀑（绝不入侵主圣殿！）
  if(ch5Ok('arch')&&cam<4500){
   for(let i=0;i<3;i++){
    const ux=2320+i*760;
    if(ux+220<cam-80||ux-60>cam+view+80)continue;
    g.save();g.globalAlpha=.20*under;
    g.translate(ux+110,636);g.scale(1,-1);
    g.drawImage(CH5_ART.arch,-110,-242,220,242);
    g.restore();
   }
  }
  if(2320>cam&&2060<cam+view){
   g.save();
   const wg=g.createLinearGradient(2180,1080,2180,640);
   wg.addColorStop(0,'rgba(165,244,255,.32)');wg.addColorStop(.5,'rgba(220,252,255,.52)');wg.addColorStop(1,'rgba(150,235,255,.12)');
   g.fillStyle=wg;g.fillRect(2135,640,92,440);
   g.strokeStyle='rgba(240,255,255,.68)';g.lineWidth=2;
   for(let j=0;j<6;j++){
    const sx=2144+j*15,off=(time*140+j*70)%440;
    g.beginPath();g.moveTo(sx,1080-off);g.lineTo(sx,Math.max(640,1080-off-68));g.stroke();
   }
   g.restore();
  }

  // C3. 主大圣殿内部连贯哥特尖拱柱廊（横跨 x = 4450..8360，嵌柱镜自动精准贴合真实巨柱！）
  if(8480>cam&&4360<cam+view){
   const insideVis=under*(.38+sanctum*.58);
   mirrorDrawColonnadeRun90(4440,8380,1520,665,insideVis,view,true);

   // 靠柱斜倚的大古银镜（忠实复刻老弟概念图左下角灵魂构图！）
   if(ch5Ok('oval')&&insideVis>.2){
    g.save();g.globalAlpha=insideVis*.96;
    for(const [lx,ly,rot,sc] of [[4560,1452,-.19,.95],[7142,1450,-.20,1.02],[8210,1454,.17,.88]]){
     if(lx<cam-140||lx>cam+view+140)continue;
     g.save();g.translate(lx,ly);g.rotate(rot);
     g.drawImage(CH5_ART.oval,-46*sc,-74*sc,92*sc,148*sc);g.restore();
     mirrorDrawCrystalCluster90(lx+(rot<0?-24:24),ly+70,sc*.95);
    }
    g.restore();
   }
  }

  // C4. 东钟楼露台（中 Boss「银穹摆钟灵」战场背衬，x = 8520..9440, y = 1340）
  if(9520>cam&&8440<cam+view){
   mirrorDrawColonnadeRun90(8520,9440,1340,540,.78*under,view,false);
  }

  // C5. 宏伟哥特双尖塔「圣殿外立面门楼」（站在外面震撼远眺双尖塔正门，穿门入殿优雅淡出！）
  if(ch5Ok('ext')){
   const extImg=CH5_ART.ext;
   const extW=630,extH=extW*(extImg.naturalHeight/extImg.naturalWidth);
   const extAlpha=under*(1-sanctum*.88);
   if(4460+extW*.6>cam&&4460-extW*.6<cam+view&&extAlpha>.04){
    g.save();g.globalAlpha=extAlpha;
    g.drawImage(extImg,4460-extW*.5,1528-extH,extW,extH);
    g.save();g.globalCompositeOperation='lighter';
    g.globalAlpha=extAlpha*(.55+.16*Math.sin(time*2.6));
    g.drawImage(MC55.gold,4460-112,1528-extH*.42,76,76);
    g.drawImage(MC55.gold,4460+36,1528-extH*.42,76,76);
    g.globalAlpha=extAlpha*(.42+.14*Math.sin(time*2.0));
    g.drawImage(MC55.pearl,4460-85,1528-extH*.48,170,190);
    g.restore();
    // 门外下沉白玉阶梯旁的精致莲花水晶灯盏
    if(extAlpha>.25){
     for(const [dx,dy] of [[4115,1215],[4270,1315],[4410,1415]]){
      g.fillStyle='#c4dff2';g.beginPath();g.moveTo(dx-10,dy);g.lineTo(dx-6,dy-14);g.lineTo(dx+6,dy-14);g.lineTo(dx+10,dy);g.closePath();g.fill();
      g.strokeStyle='#f6dc9b';g.lineWidth=1.4;g.stroke();
      g.save();g.globalCompositeOperation='lighter';g.globalAlpha=extAlpha*.64;
      g.drawImage(MC55.gold,dx-24,dy-44,48,48);g.restore();
      mirrorGem55(dx,dy-20,5,'#fff7d0');
     }
    }
    g.restore();
   }
   // 东侧出殿门楼（收齐在圣殿东出口 x=8180，绝不挤压东钟楼中 Boss 左锁墙！）
   if(8180+extW*.6>cam&&8180-extW*.6<cam+view&&extAlpha>.04){
    g.save();g.globalAlpha=extAlpha*.88;
    g.drawImage(extImg,8180-extW*.5,1528-extH,extW,extH);
    g.restore();
   }
  }
 }
}

// ==============================================================================
// 3. 建筑一体化平台渲染（老弟图同款哥特石托架挑台 + 浅镜面大理石圣殿地板！）
// ==============================================================================
function mirrorDrawPlatform55(b){
 if(b.gone)return;
 if(b.reflectTruth55&&!b.revealed){
  g.save();
  g.globalAlpha=.16+.09*Math.sin(time*3+b.x*.02);
  g.strokeStyle='#c4f8ff';g.lineWidth=1.4;g.setLineDash([5,8]);
  g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4);
  g.setLineDash([]);
  g.restore();
  return;
 }

 g.save();
 if(b.skin==='kintsugi'){
  const frac=b.timer>0?1-b.timer/.85:0;
  const gr=g.createLinearGradient(b.x,b.y,b.x,b.y+b.h);
  gr.addColorStop(0,'rgba(232,250,255,.92)');gr.addColorStop(.5,'rgba(138,196,230,.78)');gr.addColorStop(1,'rgba(64,106,152,.82)');
  g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
  g.strokeStyle=frac>0?'#ffe292':'rgba(235,252,255,.9)';
  g.lineWidth=frac>0?2.2:1.5;g.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);
  g.strokeStyle=frac>0?`rgba(255,224,116,${(.65+frac*.35).toFixed(2)})`:'rgba(255,228,154,.55)';
  g.lineWidth=frac>0?2.4:1.3;
  g.beginPath();
  g.moveTo(b.x+b.w*.22,b.y);g.lineTo(b.x+b.w*.34,b.y+b.h*.55);g.lineTo(b.x+b.w*.28,b.y+b.h);
  g.moveTo(b.x+b.w*.34,b.y+b.h*.55);g.lineTo(b.x+b.w*.62,b.y+b.h*.38);g.lineTo(b.x+b.w*.78,b.y+b.h);
  g.moveTo(b.x+b.w*.62,b.y+b.h*.38);g.lineTo(b.x+b.w*.71,b.y);
  g.stroke();
 }else if(b.skin==='reflect'){
  const gr=g.createLinearGradient(b.x,b.y,b.x,b.y+b.h);
  gr.addColorStop(0,'rgba(234,254,255,.96)');gr.addColorStop(1,'rgba(110,214,242,.74)');
  g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
  g.strokeStyle='#ffffff';g.lineWidth=1.8;g.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);
 }else if(b.skin==='glass'){
  // 中 Boss 符文光柱墙 / 镜心内殿透光结界墙 / 彩绘玻璃高廊
  if(b.midBossWall89){
   const wg=g.createLinearGradient(b.x,b.y,b.x+b.w,b.y);
   wg.addColorStop(0,'rgba(130,230,255,.22)');wg.addColorStop(.5,'rgba(235,253,255,.78)');wg.addColorStop(1,'rgba(130,230,255,.22)');
   g.fillStyle=wg;g.fillRect(b.x,b.y,b.w,b.h);
   g.strokeStyle='#ffe7a6';g.lineWidth=1.6;g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4);
   for(let ry=b.y+36;ry<b.y+b.h-24;ry+=56){
    g.fillStyle='rgba(255,242,192,.85)';
    g.beginPath();g.moveTo(b.x+b.w*.5,ry-8);g.lineTo(b.x+b.w*.5+5,ry);g.lineTo(b.x+b.w*.5,ry+8);g.lineTo(b.x+b.w*.5-5,ry);g.closePath();g.fill();
   }
  }else if(b.innerSanctum90){
   const wg=g.createLinearGradient(b.x,b.y,b.x+b.w,b.y);
   wg.addColorStop(0,'rgba(180,224,252,.18)');wg.addColorStop(.5,'rgba(236,250,255,.42)');wg.addColorStop(1,'rgba(180,224,252,.18)');
   g.fillStyle=wg;g.fillRect(b.x,b.y,b.w,b.h);
  }else{
   const gr=g.createLinearGradient(b.x,b.y,b.x+b.w,b.y+b.h);
   gr.addColorStop(0,'rgba(248,210,236,.84)');gr.addColorStop(.5,'rgba(196,238,255,.82)');gr.addColorStop(1,'rgba(255,234,186,.84)');
   g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
   g.fillStyle='rgba(255,255,255,.78)';g.fillRect(b.x,b.y,b.w,3);
   g.strokeStyle='#e8c488';g.lineWidth=1.8;g.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);
  }
 }else if(b.skin==='obsidian'){
  if(b.shallow){
   const wg=g.createLinearGradient(0,b.y,0,b.y+22);
   wg.addColorStop(0,'rgba(155,244,255,.38)');wg.addColorStop(.45,'rgba(24,52,92,.22)');wg.addColorStop(1,'rgba(6,12,28,0)');
   g.fillStyle=wg;g.fillRect(b.x,b.y,b.w,22);
   g.fillStyle='#bdf6ff';g.fillRect(b.x,b.y,b.w,3);
   g.fillStyle='rgba(195,248,255,.45)';
   g.fillRect(b.x,b.y-3,6,11);g.fillRect(b.x+b.w-6,b.y-3,6,11);
  }else{
   const gr=g.createLinearGradient(b.x,b.y,b.x,b.y+Math.min(b.h,96));
   gr.addColorStop(0,'#172848');gr.addColorStop(.25,'#0b1428');gr.addColorStop(1,'#040814');
   g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
   g.fillStyle='#9ff6ff';g.fillRect(b.x,b.y,b.w,2.5);
  }
 }else if(b.skin==='under'){
  // A) 哥特拱形石托架汉白玉挑台（手绘 sanctum_corbel.webp 零塑料感！）
  if(b.corbel90&&ch5Ok('corbel')){
   const ci=CH5_ART.corbel;
   const segs=b.w>300?2:1;
   const sw=b.w/segs;
   const sh=Math.max(44,Math.min(72,sw*(ci.naturalHeight/ci.naturalWidth)));
   for(let k=0;k<segs;k++){
    g.drawImage(ci,b.x+k*sw-2,b.y-2,sw+4,sh);
   }
   // 顶部明亮落脚白玉高光檐线，让可踩面一眼清晰！
   g.fillStyle='rgba(248,254,255,.92)';g.fillRect(b.x+2,b.y,b.w-4,2.6);
   g.fillStyle='rgba(247,223,157,.65)';g.fillRect(b.x+6,b.y+3.2,b.w-12,1.2);
  }else if(b.mirrorFloor90){
   // B) 沉穹银殿宽幅「浅镜面大理石主地坪」（上方 68px 晶透蓝白镜面承接主角/小猫/柱灯柔和实时倒影 + 下方优雅宽跨哥特白玉拱桥地基渐入深海雾！）
   const totalH=b.h+120;
   const fg=g.createLinearGradient(0,b.y,0,b.y+totalH);
   fg.addColorStop(0,'rgba(226,248,255,.86)');
   fg.addColorStop(.14,'rgba(154,212,246,.68)');
   fg.addColorStop(.34,'rgba(92,158,214,.62)');
   fg.addColorStop(.52,'rgba(44,96,158,.78)');
   fg.addColorStop(.82,'rgba(16,42,84,.82)');
   fg.addColorStop(1,'rgba(8,22,52,0)');
   g.fillStyle=fg;g.fillRect(b.x,b.y,b.w,totalH);
   // 清晰优雅的镜面玉石顶缘 + 细香槟金线
   g.fillStyle='#f6fdff';g.fillRect(b.x,b.y,b.w,3.5);
   g.fillStyle='rgba(248,224,158,.62)';g.fillRect(b.x+4,b.y+4.2,b.w-8,1.3);
   // 宽幅镜面底边白玉饰梁 (y = b.y + 66) 与优雅大跨度哥特石拱地基（彻底告别密密麻麻小黑格！）
   const archY=b.y+66;
   g.fillStyle='rgba(224,242,255,.82)';g.fillRect(b.x,archY-5,b.w,5.5);
   g.fillStyle='rgba(248,224,158,.52)';g.fillRect(b.x,archY-6.5,b.w,1.4);
   g.fillStyle='rgba(128,176,218,.78)';g.fillRect(b.x,archY+.5,b.w,3.5);
   const span=136;
   const archG=g.createLinearGradient(0,archY+4,0,b.y+totalH);
   archG.addColorStop(0,'rgba(12,34,72,.68)');archG.addColorStop(.72,'rgba(8,24,56,.52)');archG.addColorStop(1,'rgba(6,18,44,0)');
   for(let ax=b.x+14;ax<b.x+b.w-span*.5;ax+=span){
    const aw=Math.min(span-22,b.x+b.w-ax-14);
    if(aw<38)break;
    // 柔美宽跨哥特弧拱
    g.fillStyle=archG;
    g.beginPath();
    g.moveTo(ax,b.y+totalH);g.lineTo(ax,archY+36);
    g.quadraticCurveTo(ax+aw*.5,archY+2,ax+aw,archY+36);
    g.lineTo(ax+aw,b.y+totalH);g.closePath();g.fill();
    g.strokeStyle='rgba(196,230,252,.58)';g.lineWidth=2.2;
    g.beginPath();g.moveTo(ax,b.y+totalH-16);g.lineTo(ax,archY+36);g.quadraticCurveTo(ax+aw*.5,archY+2,ax+aw,archY+36);g.lineTo(ax+aw,b.y+totalH-16);g.stroke();
    // 拱间立柱白玉高光与柱头
    const px=ax+aw+11;
    if(px<b.x+b.w-12){
     g.fillStyle='rgba(218,240,255,.62)';g.fillRect(px-5,archY+4,10,totalH-84);
     g.fillStyle='rgba(246,220,155,.55)';g.fillRect(px-7,archY+4,14,3.5);
    }
   }
   // 左右端点精致汉白玉界碑
   g.fillStyle='#eef8ff';g.fillRect(b.x,b.y-5,10,18);g.fillRect(b.x+b.w-10,b.y-5,10,18);
   g.fillStyle='#f6dc9b';g.fillRect(b.x+2,b.y-3,6,3);g.fillRect(b.x+b.w-8,b.y-3,6,3);
  }else{
   // C) 外海沉水汉白玉石阶（同套冷白玉石与香槟金雕饰，绝无粗糙绿藻！）
   const gr=g.createLinearGradient(b.x,b.y,b.x,b.y+Math.min(b.h,90));
   gr.addColorStop(0,'#bdd8ee');gr.addColorStop(.18,'#6a98c4');gr.addColorStop(.68,'#2c5584');gr.addColorStop(1,'#142c52');
   g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
   g.fillStyle='#eef9ff';g.fillRect(b.x,b.y,b.w,3.2);
   g.fillStyle='rgba(247,223,157,.60)';g.fillRect(b.x+4,b.y+4.2,b.w-8,1.2);
   g.fillStyle='rgba(218,244,255,.62)';
   g.fillRect(b.x,b.y,5,Math.min(b.h,18));g.fillRect(b.x+b.w-5,b.y,5,Math.min(b.h,18));
   g.strokeStyle='rgba(196,232,252,.28)';g.lineWidth=1.2;
   for(let sx=b.x+32;sx<b.x+b.w-20;sx+=56){
    g.beginPath();g.moveTo(sx,b.y+6);g.lineTo(sx,b.y+Math.min(26,b.h-4));g.stroke();
   }
  }
 }else{
  if(b.shallow){
   const wg=g.createLinearGradient(0,b.y,0,b.y+22);
   wg.addColorStop(0,'rgba(244,254,255,.72)');wg.addColorStop(.45,'rgba(176,226,246,.34)');wg.addColorStop(1,'rgba(36,74,110,0)');
   g.fillStyle=wg;g.fillRect(b.x,b.y,b.w,22);
   g.fillStyle='#ffffff';g.fillRect(b.x,b.y,b.w,3.5);
   g.fillStyle='rgba(205,238,252,.55)';g.fillRect(b.x,b.y+3.5,b.w,4.5);
   g.fillStyle='rgba(92,138,172,.45)';
   for(let sx=b.x+32;sx<b.x+b.w-20;sx+=72)g.fillRect(sx,b.y+3,1.6,7);
   g.fillStyle='#e6f6ff';
   g.fillRect(b.x,b.y-5,7,14);g.fillRect(b.x+b.w-7,b.y-5,7,14);
   g.fillStyle='#ffe7a6';
   g.fillRect(b.x+1.5,b.y-3,4,3);g.fillRect(b.x+b.w-5.5,b.y-3,4,3);
  }else{
   const gr=g.createLinearGradient(b.x,b.y,b.x,b.y+Math.min(b.h,96));
   gr.addColorStop(0,'#edf6fc');gr.addColorStop(.32,'#adc8dc');gr.addColorStop(1,'#4d7193');
   g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
   g.fillStyle='#ffffff';g.fillRect(b.x,b.y,b.w,2.8);
   g.fillStyle='rgba(255,255,255,.22)';
   for(let sx=b.x+28;sx<b.x+b.w-20;sx+=64)g.fillRect(sx,b.y+3,1.5,Math.min(20,b.h-4));
  }
 }
 g.restore();
}

// ==============================================================================
// 4. 世界层核心奇观：表海实时倒影 + 沉穹圣殿浅镜面地板实时倒影 + 星灯/月井/碑/机关/敌人/Boss
// ==============================================================================
function mirrorWorld55(view,h){
 if(!M55)return;
 const wy=mirrorWaterY55();
 const {under}=mirrorRegionWeights55();

 // --- A. 表海实时镜海倒影层 ---
 if(wy<camY+h+60&&camY<540&&under<.75&&!M55.innerSanctum90){
  g.save();
  g.globalAlpha=Math.max(0,1-under*1.35);
  g.beginPath();g.rect(cam-40,wy,view+80,Math.max(120,camY+h-wy+60));g.clip();
  const wg=g.createLinearGradient(0,wy,0,wy+240);
  wg.addColorStop(0,'rgba(195,244,255,.16)');wg.addColorStop(.45,'rgba(36,84,124,.12)');wg.addColorStop(1,'rgba(8,20,42,.30)');
  g.fillStyle=wg;g.fillRect(cam-40,wy,view+80,300);

  g.save();
  g.translate(0,2*wy);g.scale(1,-1);
  for(const b of platforms){
   if(!b.reflectTruth55||b.y>wy+10||b.x+b.w<cam-60||b.x>cam+view+60)continue;
   const pulse=.70+.30*Math.sin(time*3.2+b.x*.02);
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=b.revealed?.42:.90*pulse;
   g.fillStyle='#9ef4ff';g.fillRect(b.x,b.y,b.w,b.h);
   g.strokeStyle='#ffffff';g.lineWidth=2.2;g.strokeRect(b.x,b.y,b.w,b.h);
   for(let sx=b.x+16;sx<b.x+b.w-10;sx+=22){g.fillStyle='rgba(255,255,255,.65)';g.fillRect(sx,b.y+3,2,b.h-6)}
   g.restore();
  }
  g.globalAlpha=.46;
  for(const s of collect){
   if(s.got||s.y>wy||s.x<cam-30||s.x>cam+view+30)continue;
   const yy=s.y+Math.sin(time*3+s.x)*6;
   poly([[s.x,yy-10],[s.x+8,yy],[s.x,yy+10],[s.x-8,yy]],'#ffe6a4');
  }
  if(player&&player.y+player.h<=wy+14){
   g.save();g.globalAlpha=.58;
   window.mirrorReflectPass88=true;
   try{hero28Draw(player);hero28Slash(player);}catch(e){}
   window.mirrorReflectPass88=false;
   g.restore();
  }
  if(M55.boss&&M55.boss.alive&&M55.boss.x>cam-240&&M55.boss.x<cam+view+240&&typeof mirrorDrawBossBody55==='function'){
   g.save();g.globalAlpha=.56;
   mirrorDrawBossBody55(M55.boss,true);
   g.restore();
  }
  g.restore();

  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<12;i++){
   const rx=cam+((i*211+time*(14+(i%3)*6))%(view+120))-60;
   const ry=wy+10+((i*47)%185);
   g.globalAlpha=.10+.08*Math.sin(time*2.4+i);
   g.fillStyle='#dafaff';g.fillRect(rx,ry,36+(i%4)*24,1.6);
  }
  g.restore();
  g.restore();
 }

 // --- A2. 沉穹银殿「宽幅浅镜面大理石地板实时倒影引擎」（66px 宽阔镜面带：清晰柔和倒映主角、星光小猫、阶梯灯影、斜镜与水波光斑！） ---
 if(under>.15){
  for(const b of platforms){
   if(!b.mirrorFloor90||b.gone||b.x+b.w<cam-40||b.x>cam+view+40||b.y>camY+h+20||b.y+120<camY)continue;
   const fy=b.y;
   g.save();
   g.beginPath();g.rect(b.x+2,fy+2,b.w-4,61);g.clip();
   // 流动水波光斑柔扫宽幅镜面地板
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.26;
   const cOff=((time*22)%320+320)%320;
   for(let cx=b.x-cOff;cx<b.x+b.w+320;cx+=320){
    g.drawImage(MC55.caustic,cx,fy-4,320,72);
   }
   g.restore();
   // 实时翻转倒影：柱基、灯柱暖光、主阶梯/巨镜光晕 + 玩家与伴飞星光小猫团子！
   g.save();
   g.translate(0,2*fy);g.scale(1,-.86);
   if(b.organHall89){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.46;
    for(const lx of [7475,7555,7765,7845])g.drawImage(MC55.gold,lx-28,fy-88,56,88);
    g.drawImage(MC55.pearl,7580,fy-108,160,108);
    g.restore();
    // 靠柱斜镜柔和倒影
    if(ch5Ok('oval')){
     g.save();g.globalAlpha=.26;g.translate(7142,1450);g.rotate(-.20);
     g.drawImage(CH5_ART.oval,-47,-75,94,150);g.restore();
    }
   }else if(b.innerSanctum90){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.52;
    g.drawImage(MC55.aurora,17470,fy-120,260,120);
    g.drawImage(MC55.gold,17945,fy-72,70,72);
    g.restore();
   }
   // 玩家 & 伴飞小猫完整清晰柔和倒影（1:1 复刻概念图镜面地板倒影！）
   if(player&&player.x+player.w>b.x-20&&player.x<b.x+b.w+20&&player.y+player.h<=fy+18&&player.y+player.h>fy-160){
    g.save();g.globalAlpha=.54;
    window.mirrorReflectPass88=true;
    try{hero28Draw(player);}catch(e){}
    window.mirrorReflectPass88=false;
    g.restore();
   }
   g.restore();
   // 顶部浅镜柔雾渐变，让倒影随深度柔和淡出，绝不抢主体！
   const fadeG=g.createLinearGradient(0,fy+2,0,fy+63);
   fadeG.addColorStop(0,'rgba(226,248,255,.10)');fadeG.addColorStop(.68,'rgba(92,158,214,.22)');fadeG.addColorStop(1,'rgba(44,96,158,.52)');
   g.fillStyle=fadeG;g.fillRect(b.x+2,fy+2,b.w-4,61);
   // 轻盈水平镜波高光细线
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.26;
   g.fillStyle='#ecfdff';
   for(let sx=b.x+24;sx<b.x+b.w-40;sx+=114){
    const rx=sx+Math.sin(time*1.3+sx*.02)*10;
    g.fillRect(rx,fy+10+(sx%36),44,1.6);
   }
   g.restore();
   g.restore();
  }
 }

 // --- B. 潜镜里世界的「水中藏真」阶梯微光提示 ---
 if(camY+h>560&&!M55.innerSanctum90){
  for(const b of platforms){
   if(!b.reflectTruth55||b.y<560||b.revealed||b.x+b.w<cam-60||b.x>cam+view+60)continue;
   const p=.55+.45*Math.sin(time*3.2+b.x*.02);
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.62*p;
   g.strokeStyle='#a8f8ff';g.lineWidth=2;g.strokeRect(b.x,b.y,b.w,b.h);
   g.fillStyle='rgba(155,244,255,.28)';g.fillRect(b.x,b.y,b.w,b.h);
   g.restore();
  }
 }

 // --- C. 镜海星灯（8 座琉璃灯柱） ---
 if(!M55.innerSanctum90)for(const lp of M55_LAMPS){
  if(lp.x<cam-90||lp.x>cam+view+90||lp.y<camY-140||lp.y>camY+h+140)continue;
  const on=M55.s.lamps.includes(lp.id);
  const pulse=.65+.35*Math.sin(time*2.6+lp.x*.01);
  g.save();
  g.fillStyle=on?'#e2f7ff':'#68849e';
  g.fillRect(lp.x-4,lp.y-74,8,74);g.fillRect(lp.x-14,lp.y-6,28,6);
  g.strokeStyle=on?'#fff0bc':'#7d9bb5';g.lineWidth=2;
  g.beginPath();g.moveTo(lp.x,lp.y-102);g.lineTo(lp.x+14,lp.y-84);g.lineTo(lp.x,lp.y-66);g.lineTo(lp.x-14,lp.y-84);g.closePath();g.stroke();
  if(on){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.7*pulse;
   g.drawImage(MC55.pearl,lp.x-48,lp.y-132,96,96);g.restore();
   g.fillStyle='#ffffff';g.beginPath();g.arc(lp.x,lp.y-84,6,0,Math.PI*2);g.fill();
  }
  g.restore();
 }

 // --- D. 月井镜池 ---
 if(!M55.innerSanctum90)for(const w of M55_WELLS){
  if(w.x<cam-120||w.x>cam+view+120||w.y<camY-140||w.y>camY+h+140)continue;
  const p=.55+.45*Math.sin(time*2.8+w.x*.01);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.25*p;
  g.drawImage(MC55.pearl,w.x-72,w.y-46,144,76);
  for(let k=0;k<3;k++){
   const u=(time*.55+k/3)%1;
   const ry=w.dir==='down'?w.y-4-u*42:w.y-46+u*42;
   g.globalAlpha=Math.sin(u*Math.PI)*.72;
   g.strokeStyle='#d4fcff';g.lineWidth=2;
   g.beginPath();g.ellipse(w.x,ry,42-u*12,8,0,0,Math.PI*2);g.stroke();
  }
  g.globalCompositeOperation='source-over';g.globalAlpha=.92;
  g.fillStyle='#e6fbff';g.beginPath();g.ellipse(w.x,w.y-2,48,8,0,0,Math.PI*2);g.fill();
  g.strokeStyle='#ffe7a6';g.lineWidth=2;g.stroke();
  g.restore();
 }

 // --- E. 潜镜倒影镇海碑 (5600,1300) & 镜影圣坛 (9120,1340) ---
 if(!M55.innerSanctum90&&5740>cam&&5460<cam+view&&camY+h>1040){
  const on=mirrorFlag55('underObelisk'),oy=1300;
  g.save();
  g.fillStyle='#3b618a';g.fillRect(5564,oy-10,72,10);
  g.fillStyle='#72a2cc';g.fillRect(5572,oy-20,56,10);
  g.fillStyle='rgba(232,250,255,.78)';g.fillRect(5572,oy-20,56,2);
  const sg=g.createLinearGradient(5600,oy-146,5600,oy-18);
  sg.addColorStop(0,on?'#f0fcff':'#a4cce8');sg.addColorStop(.45,on?'#7edbf5':'#5582ad');sg.addColorStop(1,on?'#346ca0':'#26486e');
  poly([[5600,oy-146],[5624,oy-104],[5617,oy-18],[5583,oy-18],[5576,oy-104]],sg);
  poly([[5600,oy-146],[5600,oy-18],[5583,oy-18],[5576,oy-104]],on?'rgba(255,255,255,.32)':'rgba(215,242,255,.16)');
  g.strokeStyle=on?'#ffe9a8':'#9fd0ea';g.lineWidth=1.8;
  g.beginPath();g.moveTo(5600,oy-146);g.lineTo(5624,oy-104);g.lineTo(5617,oy-18);g.lineTo(5583,oy-18);g.lineTo(5576,oy-104);g.closePath();g.stroke();
  g.strokeStyle=on?'#fff2be':'rgba(195,234,252,.65)';g.lineWidth=1.5;
  g.beginPath();g.moveTo(5600,oy-126);g.lineTo(5600,oy-36);
  g.moveTo(5591,oy-96);g.lineTo(5600,oy-106);g.lineTo(5609,oy-96);g.lineTo(5600,oy-86);g.closePath();g.stroke();
  if(on){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.68+.22*Math.sin(time*2.6);
   g.drawImage(MC55.pearl,5536,oy-176,128,128);
   g.strokeStyle='rgba(255,238,176,.75)';g.lineWidth=1.4;
   g.beginPath();g.ellipse(5600,oy-96,32,9,Math.sin(time)*.15,0,Math.PI*2);g.stroke();
   g.restore();
  }
  g.restore();
 }
 if(!M55.innerSanctum90&&9260>cam&&8980<cam+view&&camY+h>1080){
  const got=mirrorFlag55('mirrorEcho')||(typeof g30HasArt==='function'&&g30HasArt('mirror_echo')),ay=1340;
  g.save();
  g.fillStyle='#396088';g.fillRect(9066,ay-10,108,10);
  g.fillStyle='#7aa8d2';g.fillRect(9078,ay-22,84,12);
  g.fillStyle='rgba(232,250,255,.82)';g.fillRect(9078,ay-22,84,2.5);
  g.globalCompositeOperation='lighter';g.globalAlpha=.68+.24*Math.sin(time*2.6);
  g.drawImage(got?MC55.pearl:MC55.rose,9045,ay-160,150,150);
  g.globalCompositeOperation='source-over';
  g.strokeStyle='#ffe4a2';g.lineWidth=2.4;g.beginPath();g.arc(9120,ay-80,38,0,Math.PI*2);g.stroke();
  g.save();g.translate(9120,ay-80);g.rotate(time*.9);
  g.strokeStyle='#aef4ff';g.lineWidth=2;g.strokeRect(-23,-23,46,46);g.restore();
  g.restore();
 }
 if(!M55.innerSanctum90&&typeof mirrorDrawSanctum88==='function')mirrorDrawSanctum88(view,h);
 if(typeof mirrorDrawAtlantis89==='function')mirrorDrawAtlantis89(view,h);

 // --- F. 机制、原创敌人与三阶段 Boss ---
 if(!M55.innerSanctum90){
  if(typeof mirrorDrawMechanics55==='function')mirrorDrawMechanics55(view,h);
  if(typeof mirrorDrawEnemies55==='function')mirrorDrawEnemies55(view,h);
  if(typeof mirrorDrawBoss55==='function')mirrorDrawBoss55(view,h);
 }

 // --- G. 水波涟漪、水珠、金缮碎镜飞片与光蝶 ---
 g.save();
 for(const r of M55.ripples){
  const k=1-r.life/r.max;
  g.globalAlpha=Math.max(0,(1-k)*.82);
  g.strokeStyle=r.col||'#d8fcff';g.lineWidth=2.2*(1-k*.6);
  g.beginPath();g.ellipse(r.x,r.y,r.r,r.r*.22,0,0,Math.PI*2);g.stroke();
 }
 for(const d of M55.drops){
  g.globalAlpha=Math.max(0,d.life/d.max);
  g.fillStyle=d.col||'#e8fdff';
  g.beginPath();g.arc(d.x,d.y,d.r,0,Math.PI*2);g.fill();
 }
 for(const sh of M55.shards){
  g.save();g.globalAlpha=Math.max(0,sh.life/sh.max);
  g.translate(sh.x,sh.y);g.rotate(sh.rot);
  g.fillStyle=sh.gold?'#ffe8a4':'#cbf7ff';
  g.beginPath();g.moveTo(0,-sh.r);g.lineTo(sh.r*.7,0);g.lineTo(0,sh.r);g.lineTo(-sh.r*.7,0);g.closePath();g.fill();
  g.restore();
 }
 for(const bf of M55.butterflies){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,Math.min(1,bf.life));
  g.translate(bf.x,bf.y);
  const fl=Math.sin(time*14+bf.ph)*bf.r;
  g.fillStyle=bf.gold?'#ffe9aa':'#baf8ff';
  g.beginPath();g.ellipse(-bf.r*.5,0,bf.r,Math.abs(fl)+2,-.3,0,Math.PI*2);g.fill();
  g.beginPath();g.ellipse(bf.r*.5,0,bf.r,Math.abs(fl)+2,.3,0,Math.PI*2);g.fill();
  g.restore();
 }
 g.restore();
}

// ==============================================================================
// 5. 前景氛围层：梦幻柔和紫蓝前景珊瑚剪影框景（还原概念图！）+ 水泡星尘 + 2.5D 穿镜光幕 + 潜入水幕
// ==============================================================================
function mirrorDrawCornerCoral90(x,y,flip,alpha){
 g.save();
 g.translate(x,y);g.scale(flip,1);
 g.globalAlpha=alpha;
 // 柔和远景失焦感双层蓝紫珊瑚剪影（忠实呼应模拟图左下与右下前景框景，绝不遮挡操作区！）
 const drawBranch=(col,sc,ox)=>{
  g.save();g.translate(ox,0);g.scale(sc,sc);
  g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineJoin='round';
  const stems=[
   [[0,10],[14,-28],[28,-66],[48,-96]],
   [[14,-28],[38,-44],[58,-54]],
   [[22,-48],[18,-86],[26,-112]],
   [[36,-76],[60,-84],[74,-96]],
   [[4,8],[44,-14],[76,-28],[96,-42]],
   [[52,-18],[64,-42]]
  ];
  for(let i=0;i<stems.length;i++){
   const s=stems[i];
   g.lineWidth=i===0||i===4?11:7;
   g.beginPath();g.moveTo(s[0][0],s[0][1]);
   for(let j=1;j<s.length;j++)g.lineTo(s[j][0],s[j][1]);
   g.stroke();
   const tip=s[s.length-1];
   g.beginPath();g.arc(tip[0],tip[1],g.lineWidth*.62,0,Math.PI*2);g.fill();
  }
  g.restore();
 };
 drawBranch('rgba(88,118,196,.42)',1.14,-8);
 drawBranch('rgba(142,174,236,.52)',.88,6);
 g.restore();
}

function mirrorFront55(view,h){
 if(!M55)return;
 const {under,sanctum}=mirrorRegionWeights55();

 // A. 潜镜海渊前景：晶莹上升水泡 + 柔和荧光星尘微粒 + 圣殿底角梦幻淡蓝紫珊瑚前景框景！
 if(under>.12){
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<24;i++){
   const baseX=((i*137.5-cam*.42)%(view+80)+view+80)%(view+80)-40;
   const sx=baseX+Math.sin(time*(1.1+(i%4)*.28)+i*1.7)*11;
   const sy=h-(((time*(24+(i%5)*9)+i*71)%(h+70))-35);
   const r=2.0+(i%5)*1.4;
   g.globalAlpha=under*(.20+.18*Math.sin(time*2+i));
   if(i%3===0){
    g.fillStyle=i%6===0?'#ffeab8':'#b2f6ff';
    g.beginPath();g.arc(sx,sy,r*.55,0,Math.PI*2);g.fill();
   }else{
    g.strokeStyle='rgba(205,248,255,.85)';g.lineWidth=1.1;
    g.beginPath();g.arc(sx,sy,r,0,Math.PI*2);g.stroke();
    g.fillStyle='rgba(255,255,255,.78)';
    g.beginPath();g.arc(sx-r*.34,sy-r*.34,Math.max(.8,r*.24),0,Math.PI*2);g.fill();
   }
  }
  g.restore();
  // 左右底角梦幻蓝紫海底珊瑚前景（随镜头极轻微视差，完美还原老弟模拟图左右底角纵深层次！）
  const coralA=under*(.48+sanctum*.36);
  if(coralA>.1){
   const sway=Math.sin(time*.85)*4;
   mirrorDrawCornerCoral90(-8+sway*.4,h+6,1,coralA);
   mirrorDrawCornerCoral90(view+8-sway*.4,h+6,-1,coralA);
  }
 }

 // B. 2.5D 纵深白玉阶梯穿镜过场：清透月银星纱 + 同心镜波涟漪！
 if(M55.depthFade90>0.005){
  const a=Math.max(0,Math.min(1,M55.depthFade90));
  g.save();
  const mg=g.createRadialGradient(view*.5,h*.48,24,view*.5,h*.5,Math.max(view,h)*.72);
  mg.addColorStop(0,`rgba(240,252,255,${(a*.96).toFixed(3)})`);
  mg.addColorStop(.52,`rgba(136,208,248,${(a*.92).toFixed(3)})`);
  mg.addColorStop(1,`rgba(18,46,96,${(a*.96).toFixed(3)})`);
  g.fillStyle=mg;g.fillRect(0,0,view,h);
  g.globalCompositeOperation='lighter';
  g.strokeStyle=`rgba(255,248,214,${(a*.82).toFixed(3)})`;g.lineWidth=2.4;
  for(let r=0;r<3;r++){
   const rad=45+a*220+r*68;
   g.beginPath();g.ellipse(view*.5,h*.5,rad,rad*.56,0,0,Math.PI*2);g.stroke();
  }
  g.restore();
 }

 // C. 诗意潜入/浮出镜海缓冲过场
 if(M55.diveAnim>0){
  const k=1-M55.diveAnim;
  const down=M55.diveDir!=='up';
  const curtain=k<.38?(k/.38)**1.2:k>.62?((1-k)/.38)**1.2:1;
  g.save();
  const wg=g.createLinearGradient(0,0,0,h);
  wg.addColorStop(0,`rgba(128,236,248,${(curtain*.88).toFixed(3)})`);
  wg.addColorStop(.38,`rgba(30,98,148,${(curtain*.94).toFixed(3)})`);
  wg.addColorStop(1,`rgba(8,24,56,${(curtain*.96).toFixed(3)})`);
  g.fillStyle=wg;g.fillRect(0,0,view,h);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=curtain*.42;
  for(let b=0;b<5;b++){
   const bx=view*(.14+b*.18)+Math.sin(k*5+b)*26;
   g.drawImage(MC55.godRay,bx-120,-30,240,h+60);
  }
  const dirSign=down?-1:1;
  for(let i=0;i<36;i++){
   const bx=((i*173.7)%view)+Math.sin(k*9+i)*18;
   const rawY=(i*61.3+k*h*1.9*dirSign)%h;
   const by=(rawY+h)%h;
   const r=2.5+(i%6)*1.8;
   g.globalAlpha=curtain*(.32+.35*(i%3)/2);
   g.strokeStyle='rgba(220,252,255,.9)';g.lineWidth=1.4;
   g.beginPath();g.arc(bx,by,r,0,Math.PI*2);g.stroke();
   g.fillStyle='rgba(255,255,255,.85)';
   g.beginPath();g.arc(bx-r*.32,by-r*.32,Math.max(.9,r*.24),0,Math.PI*2);g.fill();
  }
  g.globalAlpha=Math.sin(k*Math.PI)*.78;
  g.strokeStyle='rgba(235,254,255,.92)';g.lineWidth=2.6;
  for(let r=0;r<3;r++){
   const rad=Math.max(6,36+(k*view*.72)+r*52);
   g.beginPath();g.ellipse(view/2,h*.52,rad,rad*.28,0,0,Math.PI*2);g.stroke();
  }
  g.restore();
  const labelA=Math.max(0,Math.sin(Math.max(0,Math.min(1,(k-.18)/.64))*Math.PI));
  if(labelA>.02){
   g.globalAlpha=labelA*.95;g.textAlign='center';
   g.fillStyle='#eefcff';
   g.font='500 22px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif';
   g.fillText(down?'穿 破 镜 面 · 潜 入 银 渊':'乘 潮 上 浮 · 归 回 镜 海',view/2,h*.50);
  }
  g.restore();
 }

 const g30b89=document.getElementById('g30banner');
 const g30Vis89=g30b89&&parseFloat(getComputedStyle(g30b89).opacity||'0')>.06;
 if(M55.zoneBanner&&M55.zoneBanner.t>0&&!g30Vis89){
  const t=M55.zoneBanner.t,a=Math.min(1,t/.6,Math.max(0,(4.2-t)/.45));
  g.save();g.globalAlpha=Math.max(0,Math.min(1,a));g.textAlign='center';
  g.fillStyle='#f4fdff';
  g.font='500 26px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif';
  g.fillText(M55.zoneBanner.name,view/2,158);
  g.fillStyle='#bfe8ff';g.font='12px system-ui';
  g.fillText(M55.zoneBanner.sub,view/2,180);
  g.strokeStyle='rgba(210,248,255,.55)';g.lineWidth=1;
  g.beginPath();g.moveTo(view/2-110,166);g.lineTo(view/2+110,166);g.stroke();
  g.restore();
 }
}
