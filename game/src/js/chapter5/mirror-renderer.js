// ================= v5.21.0 预览90《沉穹银殿》 · 手绘亚特兰蒂斯镜殿 × 实时镜面地板倒影渲染引擎 =================
// 14 张全统一绘本手绘 WebP（天空之镜、沉水海渊、澄澈深海、哥特外立面、无缝拱窗柱廊、石托架挑台、2.5D纵深白玉阶梯、主神镜、管风琴巨柱、椭圆柱镜、亚特兰蒂斯月门等）
// + 离屏预烘焙水波光斑 + 实时镜面地板倒影 + 0 g.filter 丝滑 60fps！

const CH5_ART=(()=>{
 const load=p=>{const im=new Image();im.decoding='async';im.src=p;return im};
 return {
  clean:load('assets/img/ch5/ocean_clean.webp'),
  facade:load('assets/img/ch5/ext_sanctuary93.webp'),
  gallery94:load('assets/img/ch5/hall_mirror_gallery94.webp'),
  organ94:load('assets/img/ch5/hall_organ_chamber94.webp'),
  altar94:load('assets/img/ch5/hall_central_altar94.webp'),
  belfry94:load('assets/img/ch5/hall_east_belfry94.webp'),
  window93:load('assets/img/ch5/hall_ocean_window93.webp'),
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
 if(M55&&mirrorSample93())return mirrorOcean93(view,h);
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

 // A2. 外海手绘沉水遗址远景（仅在圣殿西门外海域显现，进入圣殿后退场绝不与近景白柱打架！）
 if(under>.04&&sanctum<.96&&ch5Ok('under')){
  const uimg=CH5_ART.under;
  const uH=Math.max(h*1.08,740);
  const uW=uH*(uimg.naturalWidth/uimg.naturalHeight);
  const uTop=Math.max(-(uH-h),Math.min(0,-(camY-620)*.04));
  const uScroll=((cam*.065)%(uW*2)+uW*2)%(uW*2);
  g.save();
  g.globalAlpha=Math.min(1,under*1.06)*(1-sanctum);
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
  // 外海远景柔和蔚蓝水雾压对比度，让远景真正退回深海后方
  g.fillStyle=`rgba(14,50,98,${(.24*under*(1-sanctum)).toFixed(3)})`;
  g.fillRect(0,0,view,h);
  g.restore();
 }

 // A3. L1 雾化远景层：沉穹真殿窗外澄澈深海（压低远景对比度 + 空气透视雾 + 优雅慢游鱼影，绝不抢中景建筑与角色的戏！）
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
  // 极轻柔的远海流光与活体慢游鱼影（窗外证明圣殿深埋海下，克制而灵动）
  const t=M55.t;
  g.save();
  g.globalAlpha=Math.min(.72,under*(.42+sanctum*.30));
  const drawFish=(fx,fy,sc,dir,col,tailPh)=>{
   g.save();g.translate(fx,fy);g.scale(dir*sc,sc);
   const wag=Math.sin(t*4.5+tailPh)*2.2;
   g.fillStyle=col;
   g.beginPath();
   g.moveTo(11,0);g.quadraticCurveTo(4,-5.5,-5,-2.5);
   g.lineTo(-11,-5.5+wag);g.lineTo(-8.5,wag*.4);g.lineTo(-11,5.5+wag);
   g.lineTo(-5,2.5);g.quadraticCurveTo(4,5.5,11,0);g.closePath();g.fill();
   g.beginPath();g.moveTo(2,-3.8);g.quadraticCurveTo(-2,-8.2,-5,-2.5);g.closePath();g.fill();
   g.restore();
  };
  const school1X=((t*18-cam*.12)%(view+260)+view+260)%(view+260)-130;
  for(let k=0;k<5;k++){
   const fx=school1X+k*22+Math.sin(k*2.1)*8;
   const fy=h*.28+Math.sin(t*1.1+k*1.3)*12+(k%3-1)*13;
   drawFish(fx,fy,.78+(k%2)*.18,1,'rgba(182,232,255,.46)',k*1.1);
  }
  const bigX=view+120-(((t*24+cam*.14)%(view+260)+view+260)%(view+260));
  const bigY=h*.34+Math.sin(t*.85)*18;
  drawFish(bigX,bigY,1.65,-1,'rgba(176,228,255,.52)',0.4);
  const school2X=view+100-(((t*13+cam*.09+420)%(view+220)+view+220)%(view+220));
  for(let k=0;k<3;k++){
   drawFish(school2X+k*19,h*.20+k*9+Math.sin(t*1.4+k)*6,.62,-1,'rgba(196,242,255,.34)',k*2.3);
  }
  g.restore();
  // L1 空气透视深海蓝雾：柔化远景饱和度与对比度，让前方的白玉柱廊、镜面和角色自然跃出！
  const veil=g.createLinearGradient(0,0,0,h);
  veil.addColorStop(0,'rgba(18,68,128,.22)');
  veil.addColorStop(.52,'rgba(12,48,98,.30)');
  veil.addColorStop(1,'rgba(6,22,56,.44)');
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
// 辅助 A：通用椭圆镜面实时角色镜像引擎（0 g.filter，60fps 丝滑，路过每一面柱镜/斜镜/主镜都能真实照见自己与小猫！）
// ==============================================================================
function mirrorDrawLiveReflect92(cx,cy,rx,ry,rot=0,maxA=.52,range=290,scaleMul=1.0){
 if(!player||!M55)return;
 const px=player.x+player.w/2,py=player.y+player.h/2;
 const dist=Math.hypot(px-cx,(py-cy)*.55);
 if(dist>range)return;
 const prox=Math.max(0,1-dist/range);
 const reflA=prox*prox*(3-2*prox)*maxA;
 if(reflA<.02)return;
 g.save();
 g.translate(cx,cy);
 if(rot)g.rotate(rot);
 g.beginPath();g.ellipse(0,0,rx,ry,0,0,Math.PI*2);g.clip();
 // 镜面柔冷银光底韵
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=reflA*.42;
 g.drawImage(MC55.pearl,-rx*1.2,-ry*1.1,rx*2.4,ry*2.2);g.restore();
 // 实时水平镜像映射主角与伴飞伙伴（严格加 mirrorReflectPass88 防重复触发星技！）
 const offX=Math.max(-rx*.48,Math.min(rx*.48,(px-cx)*.24));
 const offY=Math.max(-ry*.52,Math.min(ry*.52,(py-cy)*.36));
 g.save();
 g.globalAlpha=reflA;
 g.translate(offX,offY+player.h*.34*scaleMul);
 g.scale(-scaleMul,scaleMul);
 g.translate(-(player.x+player.w/2),-(player.y+player.h));
 mirrorHeroReflection93();
 g.restore();
 // 柔和斜向镜面水波玻璃高光，确保倒影清透空灵绝不喧宾夺主
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=reflA*.34;
 const sg=g.createLinearGradient(-rx,-ry,rx,ry);
 sg.addColorStop(0,'rgba(242,253,255,0)');sg.addColorStop(.45,'rgba(226,250,255,.55)');sg.addColorStop(.55,'rgba(255,255,255,.12)');sg.addColorStop(1,'rgba(200,240,255,0)');
 g.fillStyle=sg;g.fillRect(-rx,-ry,rx*2,ry*2);
 g.restore();
 g.restore();
}

// ==============================================================================
// 辅助 B：沉穹真殿宏大无缝哥特柱廊（顶天立地石穹顶封顶 0 截断 + 每根柱脚实打实承重石墩直沉深渊 0 悬空 + 真镜像柱镜！）
// ==============================================================================
function mirrorDrawColonnadeRun90(xStart,xEnd,floorY,bayH,alpha,view,embedMirrors=true,skyWindows=[]){
 if(!ch5Ok('bay')||alpha<=.02)return;
 const img=CH5_ART.bay;
 const bayW=bayH*(img.naturalWidth/img.naturalHeight);
 const step=bayW*.828; // 相邻两跨双柱无缝合二为一，连贯宏伟零重影！
 const topY=floorY-bayH;
 const count=Math.ceil((xEnd-xStart)/step);
 const runEndX=xStart+count*step+bayW*.18;
 const visX0=Math.max(xStart-40,cam-60),visX1=Math.min(runEndX+40,cam+view+60);

 g.save();
 g.globalAlpha=alpha;

 // 1) 承重地基总层（贯穿整段柱廊底部的宏伟深海白玉连拱墩座，向下直延 420px 渐隐入深渊——彻底消灭每一处悬空柱脚与灰拱截断！）
 if(visX1>visX0){
  const baseH=420;
  const bg=g.createLinearGradient(0,floorY-2,0,floorY+baseH);
  bg.addColorStop(0,'rgba(44,88,144,.86)');
  bg.addColorStop(.26,'rgba(24,56,102,.90)');
  bg.addColorStop(.68,'rgba(11,30,64,.76)');
  bg.addColorStop(1,'rgba(6,16,38,0)');
  g.fillStyle=bg;g.fillRect(visX0,floorY,visX1-visX0,baseH);
  // 顶缘连贯白玉拱廊总梁
  g.fillStyle='rgba(206,232,250,.68)';g.fillRect(visX0,floorY,visX1-visX0,6);
  g.fillStyle='rgba(246,220,155,.46)';g.fillRect(visX0,floorY+6,visX1-visX0,1.6);
 }

 // 2) 逐跨绘制柱廊 + 每根主柱下方实心梯形白玉柱础与直沉深渊的承重石柱墩 + 柱镜实时角色映射！
 for(let i=0;i<=count;i++){
  const bx=xStart+i*step;
  // 每根承重巨柱中心坐标
  const pillarX=bx+bayW*.086;
  if(pillarX>cam-120&&pillarX<cam+view+120){
   // 实心承重石墩直沉海底深渊 (floorY .. floorY + 390)，0 悬空！
   const pierW=bayW*.195;
   const pierG=g.createLinearGradient(pillarX-pierW/2,floorY,pillarX+pierW/2,floorY);
   pierG.addColorStop(0,'rgba(72,112,158,.92)');
   pierG.addColorStop(.35,'rgba(176,210,238,.94)');
   pierG.addColorStop(.72,'rgba(114,154,196,.92)');
   pierG.addColorStop(1,'rgba(48,82,126,.92)');
   g.fillStyle=pierG;
   // 多层梯形柱础（清晰承托柱脚！）
   g.fillRect(pillarX-pierW*.66,floorY-6,pierW*1.32,12);
   g.fillRect(pillarX-pierW*.58,floorY+6,pierW*1.16,14);
   // 柱墩向下延伸至深渊并柔和渐隐
   const pFade=g.createLinearGradient(0,floorY+18,0,floorY+380);
   pFade.addColorStop(0,'rgba(132,174,214,.86)');
   pFade.addColorStop(.45,'rgba(54,92,142,.74)');
   pFade.addColorStop(.82,'rgba(18,44,86,.42)');
   pFade.addColorStop(1,'rgba(8,22,52,0)');
   g.fillStyle=pFade;
   g.fillRect(pillarX-pierW*.48,floorY+20,pierW*.96,360);
   g.fillStyle='rgba(232,248,255,.72)';g.fillRect(pillarX-pierW*.66,floorY-6,pierW*1.32,2.4);
   g.fillStyle='rgba(246,220,155,.58)';g.fillRect(pillarX-pierW*.58,floorY+6,pierW*1.16,1.6);
  }
  if(i===count)break;
  if(bx+bayW<cam-60||bx>cam+view+60)continue;

  // 柱间拱桥承重暗拱（位于 floorY 下方，连起两根柱墩形成宏伟海底拱桥！）
  const archSpan=step-bayW*.18;
  const ax0=pillarX+bayW*.09;
  const archG=g.createLinearGradient(0,floorY+10,0,floorY+190);
  archG.addColorStop(0,'rgba(16,42,84,.72)');archG.addColorStop(.75,'rgba(8,24,56,.44)');archG.addColorStop(1,'rgba(6,16,38,0)');
  g.fillStyle=archG;
  g.beginPath();
  g.moveTo(ax0,floorY+190);g.lineTo(ax0,floorY+58);
  g.quadraticCurveTo(ax0+archSpan*.5,floorY+4,ax0+archSpan,floorY+58);
  g.lineTo(ax0+archSpan,floorY+190);g.closePath();g.fill();
  g.strokeStyle='rgba(182,222,248,.46)';g.lineWidth=2.2;
  g.beginPath();g.moveTo(ax0,floorY+165);g.lineTo(ax0,floorY+58);
  g.quadraticCurveTo(ax0+archSpan*.5,floorY+4,ax0+archSpan,floorY+58);g.lineTo(ax0+archSpan,floorY+165);g.stroke();

  if(i%2===1){
   g.save();g.translate(bx+bayW,topY);g.scale(-1,1);
   g.drawImage(img,0,0,bayW,bayH);g.restore();
  }else{
   g.drawImage(img,bx,topY,bayW,bayH);
  }
  // 悬垂香槟金水晶灯柔和暖光
  const lx=i%2===1?(bx+bayW*.705):(bx+bayW*.295),ly=topY+bayH*.355;
  g.save();g.globalCompositeOperation='lighter';
  g.globalAlpha=alpha*(.42+.10*Math.sin(time*2.6+i*1.4));
  g.drawImage(MC55.gold,lx-40,ly-40,80,80);
  g.restore();
  // 每隔 2 根双联巨柱，在真实柱身正中心镶嵌雕花椭圆银镜 + 实时映照路过的角色！
  if(embedMirrors&&i>0&&i%2===0&&ch5Ok('oval')){
   const pillarY=floorY-bayH*.36;
   if(pillarX>cam-100&&pillarX<cam+view+100){
    const mw=58,mh=92;
    g.drawImage(CH5_ART.oval,pillarX-mw/2,pillarY-mh/2,mw,mh);
    mirrorDrawLiveReflect92(pillarX,pillarY,mw*.34,mh*.38,0,.52,275,.86);
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.18*alpha;
    g.drawImage(MC55.pearl,pillarX-34,pillarY-46,68,92);g.restore();
   }
  }
 }

 // 3) 顶天立地哥特石穹顶封顶结构（从 topY 向上厚重延伸 420px 直抵画面顶部以上，彻底消灭平直水平截断线！）
 if(visX1>visX0){
  const vaultH=420;
  const vaultTop=topY-vaultH;
  const vg=g.createLinearGradient(0,vaultTop,0,topY+18);
  vg.addColorStop(0,'rgba(12,30,62,.98)');
  vg.addColorStop(.45,'rgba(26,56,102,.96)');
  vg.addColorStop(.82,'rgba(76,118,168,.95)');
  vg.addColorStop(.95,'rgba(182,216,244,.94)');
  vg.addColorStop(1,'rgba(130,170,210,.92)');
  g.fillStyle=vg;g.fillRect(visX0,vaultTop,visX1-visX0,vaultH+12);

  // 穹顶哥特石肋暗拱 + 高窗浮雕纹理（让顶穹像真正宏伟的哥特石教堂天顶！）
  for(let i=0;i<count;i++){
   const bx=xStart+i*step;
   if(bx+bayW<cam-80||bx>cam+view+80)continue;
   const midX=bx+step*.54;
   // 拱肋向上汇聚
   g.strokeStyle='rgba(196,228,250,.32)';g.lineWidth=3.2;
   g.beginPath();
   g.moveTo(bx+bayW*.086,topY+4);
   g.quadraticCurveTo(bx+bayW*.086,topY-150,midX,topY-240);
   g.quadraticCurveTo(bx+step+bayW*.086,topY-150,bx+step+bayW*.086,topY+4);
   g.stroke();
   // 高窗盲拱凹槽
   g.fillStyle='rgba(14,38,76,.42)';
   g.beginPath();
   g.moveTo(midX-44,topY-28);g.lineTo(midX-44,topY-96);
   g.quadraticCurveTo(midX,topY-148,midX+44,topY-96);
   g.lineTo(midX+44,topY-28);g.closePath();g.fill();
   g.strokeStyle='rgba(246,220,155,.32)';g.lineWidth=1.4;g.stroke();
  }

  // 刻意设计的裂镜天窗透光穹顶口（只在此处洒下自然水光，合理又唯美！）
  for(const swx of skyWindows){
   if(swx<cam-200||swx>cam+view+200)continue;
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.36*alpha;
   const rg=g.createLinearGradient(swx,vaultTop+80,swx,topY+240);
   rg.addColorStop(0,'rgba(192,248,255,.52)');rg.addColorStop(.5,'rgba(148,232,255,.22)');rg.addColorStop(1,'rgba(120,210,250,0)');
   g.fillStyle=rg;
   g.beginPath();g.moveTo(swx-58,vaultTop+80);g.lineTo(swx+58,vaultTop+80);
   g.lineTo(swx+148,topY+240);g.lineTo(swx-148,topY+240);g.closePath();g.fill();
   g.restore();
  }

  // 华美双道哥特白玉鎏金主檐线（完美衔接柱冠与石穹顶！）
  g.fillStyle='#eef7ff';g.fillRect(visX0,topY-10,visX1-visX0,10);
  g.fillStyle='rgba(248,224,158,.78)';g.fillRect(visX0,topY-12,visX1-visX0,2.2);
  g.fillStyle='rgba(248,224,158,.58)';g.fillRect(visX0,topY+1,visX1-visX0,2);
  g.fillStyle='rgba(92,132,178,.72)';g.fillRect(visX0,topY-24,visX1-visX0,12);
 }

 // 4) 轻度环境幽蓝柔化层：让中景柱廊略微退后，凸显角色与交互物，同时为中央圣坛保留聚焦圣光！
 if(visX1>visX0){
  g.fillStyle='rgba(12,42,84,.11)';
  g.fillRect(visX0,topY,visX1-visX0,bayH);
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
 if(M55&&mirrorSample93())return mirrorArchitecture93(view,h);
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

  // C3. 主大圣殿内部宏伟连贯哥特尖拱柱廊（x = 4460..8560，bayH = 740 顶天立地封顶 + 0 悬空柱墩 + 实时角色镜像柱镜！）
  if(8680>cam&&4380<cam+view){
   g.save();
   // 严格裁剪在西正门石门廊以东（x >= 4450），彻底消灭与西外立面的双重曝光重影！
   g.beginPath();g.rect(4450,camY-500,4250,2600);g.clip();
   mirrorDrawColonnadeRun90(4460,8520,1520,740,under*.96,view,true,[4640,7660]);

   // 中央圣殿视觉聚焦圣光束（3 道斜射冰白丁达尔圣光聚焦于 x=7660 巨构主神镜，拉开东西明暗呼吸！）
   if(8180>cam&&7140<cam+view){
    g.save();g.globalCompositeOperation='lighter';
    for(const [rx,rw,ang,a0] of [[7520,155,.16,.24],[7660,210,.06,.34],[7810,155,-.14,.22]]){
     g.save();g.translate(rx,720);g.rotate(ang);
     const rg=g.createLinearGradient(0,0,0,820);
     rg.addColorStop(0,`rgba(222,250,255,${(a0*under).toFixed(3)})`);
     rg.addColorStop(.52,`rgba(164,230,255,${(a0*.55*under).toFixed(3)})`);
     rg.addColorStop(1,'rgba(120,210,255,0)');
     g.fillStyle=rg;
     g.beginPath();g.moveTo(-rw*.38,0);g.lineTo(rw*.38,0);g.lineTo(rw*.86,820);g.lineTo(-rw*.86,820);g.closePath();g.fill();
     g.restore();
    }
    g.restore();
   }

   // 靠柱斜倚的大古银镜（忠实复刻概念图左下角灵魂构图 + 接入真实角色实时镜像！）
   if(ch5Ok('oval')){
    g.save();g.globalAlpha=under*.96;
    for(const [lx,ly,rot,sc] of [[4560,1446,-.19,.98],[7142,1444,-.20,1.06],[8215,1448,.17,.94]]){
     if(lx<cam-160||lx>cam+view+160)continue;
     g.save();g.translate(lx,ly);g.rotate(rot);
     g.drawImage(CH5_ART.oval,-48*sc,-78*sc,96*sc,156*sc);g.restore();
     mirrorDrawLiveReflect92(lx,ly,32*sc,56*sc,rot,.52,290,.96);
     mirrorDrawCrystalCluster90(lx+(rot<0?-26:26),ly+74,sc*.98);
    }
    g.restore();
   }
   g.restore();
  }

  // C4. 东凯旋过渡拱门 (x=8445) + 东钟楼露台宏伟大拱廊（全段延展至 x=10120，顶穹封顶+底座入渊，0 矩形硬裁切！）
  if(10180>cam&&8360<cam+view){
   mirrorDrawColonnadeRun90(8490,10120,1340,660,.90*under,view,true,[]);
   // 东凯旋石门内衬暗拱（衔接主殿与东钟楼中 Boss 战场，彻底取代原本荒谬的重复外立面！）
   if(8560>cam&&8340<cam+view){
    g.save();g.globalAlpha=under*.94;
    const gx=8455;
    g.fillStyle='#19345c';g.fillRect(gx-56,640,112,880);
    g.fillStyle='rgba(10,24,52,.78)';
    g.beginPath();g.moveTo(gx-40,1520);g.lineTo(gx-40,1180);g.quadraticCurveTo(gx,1060,gx+40,1180);g.lineTo(gx+40,1520);g.closePath();g.fill();
    g.strokeStyle='#eef7ff';g.lineWidth=4;g.stroke();
    g.strokeStyle='#f6dc9b';g.lineWidth=1.8;
    g.beginPath();g.moveTo(gx-48,1520);g.lineTo(gx-48,1176);g.quadraticCurveTo(gx,1045,gx+48,1176);g.lineTo(gx+48,1520);g.stroke();
    g.restore();
   }
  }

  // C5. 宏伟哥特双尖塔「圣殿西正门外立面」（严格收齐在门墙左侧 x <= 4475，0 双重曝光重影，永不诡异消失，配实心海渊石基座！）
  if(ch5Ok('ext')){
   const extImg=CH5_ART.ext;
   const extW=760,extH=extW*(extImg.naturalHeight/extImg.naturalWidth);
   const extCenterX=4215; // 外立面主体坐镇西正门外侧，尖塔高耸、右翼厚石墙精准咬合 x=4465 西门洞！
   if(4560>cam&&extCenterX-extW*.6<cam+view){
    g.save();
    // 严格裁剪在西门洞厚石墙中心以西（x <= 4478），绝不入侵室内柱廊造成双重曝光！
    g.beginPath();g.rect(cam-200,camY-500,Math.max(0,4478-(cam-200)),2600);g.clip();
    g.globalAlpha=under;
    // 实心沉水白玉石基座直沉海底深渊（彻底消除外立面悬浮感！）
    const ebG=g.createLinearGradient(0,1516,0,1920);
    ebG.addColorStop(0,'#9ec0dc');ebG.addColorStop(.22,'#4470a2');ebG.addColorStop(.72,'#142e5c');ebG.addColorStop(1,'rgba(6,16,38,0)');
    g.fillStyle=ebG;g.fillRect(extCenterX-extW*.48,1516,extW*.96,404);
    g.fillStyle='#eef8ff';g.fillRect(extCenterX-extW*.48,1516,extW*.96,5);
    g.drawImage(extImg,extCenterX-extW*.5,1524-extH,extW,extH);
    // 门外双星灯暖金微光 + 门洞幽光召唤
    g.save();g.globalCompositeOperation='lighter';
    g.globalAlpha=under*(.52+.14*Math.sin(time*2.6));
    g.drawImage(MC55.gold,extCenterX-132,1524-extH*.42,84,84);
    g.drawImage(MC55.gold,extCenterX+48,1524-extH*.42,84,84);
    g.globalAlpha=under*(.36+.12*Math.sin(time*2.0));
    g.drawImage(MC55.pearl,extCenterX-95,1524-extH*.46,190,210);
    g.restore();
    // 门外下沉白玉阶梯旁的精致莲花水晶灯盏
    for(const [dx,dy] of [[4100,1220],[4245,1320],[4385,1420]]){
     g.fillStyle='#c4dff2';g.beginPath();g.moveTo(dx-10,dy);g.lineTo(dx-6,dy-14);g.lineTo(dx+6,dy-14);g.lineTo(dx+10,dy);g.closePath();g.fill();
     g.strokeStyle='#f6dc9b';g.lineWidth=1.4;g.stroke();
     g.save();g.globalCompositeOperation='lighter';g.globalAlpha=under*.62;
     g.drawImage(MC55.gold,dx-24,dy-44,48,48);g.restore();
     mirrorGem55(dx,dy-20,5,'#fff7d0');
    }
    g.restore();
   }
  }
 }
}

// ==============================================================================
// 3. 建筑一体化平台渲染（老弟图同款哥特石托架挑台 + 浅镜面大理石圣殿地板！）
// ==============================================================================
function mirrorDrawPlatform55(b){
 if(b.kind93)return mirrorSlab93(b);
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
  // A0) 镜渊探宝回溯「白玉哥特雕花沉井壁」（告别生硬深蓝竖方盒！）
  if(b.wellWall92){
   const wg=g.createLinearGradient(b.x,b.y,b.x+b.w,b.y);
   wg.addColorStop(0,'#76a0c8');wg.addColorStop(.38,'#dceeff');wg.addColorStop(.72,'#9ec2e0');wg.addColorStop(1,'#4c74a2');
   g.fillStyle=wg;g.fillRect(b.x,b.y,b.w,b.h);
   g.fillStyle='#f6fdff';g.fillRect(b.x-3,b.y,b.w+6,6);
   g.fillStyle='#f6dc9b';g.fillRect(b.x-2,b.y+6,b.w+4,2);
   g.strokeStyle='rgba(232,248,255,.55)';g.lineWidth=1.2;g.strokeRect(b.x+1,b.y+1,b.w-2,b.h-2);
  }else if(b.corbel90&&ch5Ok('corbel')){
   // A) 哥特拱形石托架汉白玉挑台（手绘 sanctum_corbel.webp + 承重石拱腿/连拱端托，彻底融入建筑！）
   if(b.pillarLegs92&&b.pillarLegs92>b.y+28){
    const legH=b.pillarLegs92-b.y-12;
    for(const lx of [b.x+24,b.x+b.w-24]){
     const lg=g.createLinearGradient(lx-14,b.y,lx+14,b.y);
     lg.addColorStop(0,'#5e88b4');lg.addColorStop(.4,'#d8ecfc');lg.addColorStop(.8,'#8cb4d8');lg.addColorStop(1,'#476e9a');
     g.fillStyle=lg;g.fillRect(lx-11,b.y+14,22,legH);
     g.fillStyle='#eef8ff';g.fillRect(lx-16,b.pillarLegs92-10,32,10);
     g.fillStyle='#f6dc9b';g.fillRect(lx-14,b.pillarLegs92-12,28,2);
    }
    // 两腿间雕花承重拱券
    g.strokeStyle='rgba(208,234,252,.62)';g.lineWidth=3;
    g.beginPath();g.moveTo(b.x+34,b.y+72);g.quadraticCurveTo(b.x+b.w*.5,b.y+18,b.x+b.w-34,b.y+72);g.stroke();
   }
   if(b.spanArch92){
    // 柱间挑台左右石牛腿拱肩，视觉自然锚定相邻巨柱！
    g.fillStyle='rgba(148,186,220,.78)';
    for(const [ex,dir] of [[b.x,-1],[b.x+b.w,1]]){
     g.beginPath();g.moveTo(ex,b.y+8);g.lineTo(ex+dir*26,b.y+8);g.quadraticCurveTo(ex+dir*10,b.y+36,ex,b.y+46);g.closePath();g.fill();
     g.strokeStyle='rgba(232,248,255,.72)';g.lineWidth=1.4;g.stroke();
    }
   }
   const ci=CH5_ART.corbel;
   const segs=b.w>300?2:1;
   const sw=b.w/segs;
   const sh=Math.max(44,Math.min(72,sw*(ci.naturalHeight/ci.naturalWidth)));
   for(let k=0;k<segs;k++){
    g.drawImage(ci,b.x+k*sw-2,b.y-2,sw+4,sh);
   }
   // 顶部明亮落脚白玉高光檐线，让可踩面一眼清晰！
   g.fillStyle='rgba(248,254,255,.94)';g.fillRect(b.x+2,b.y,b.w-4,2.8);
   g.fillStyle='rgba(247,223,157,.70)';g.fillRect(b.x+6,b.y+3.2,b.w-12,1.2);
  }else if(b.mirrorFloor90){
   // B) 沉穹真殿清透宽幅「浅镜面大理石主地坪」（84px 晶透蓝白镜面带 + 下方宏伟哥特白玉拱桥地基直沉深海 260px，0 截断！）
   const totalH=b.h+240;
   const fg=g.createLinearGradient(0,b.y,0,b.y+totalH);
   fg.addColorStop(0,'rgba(224,248,255,.74)');
   fg.addColorStop(.14,'rgba(148,214,248,.52)');
   fg.addColorStop(.28,'rgba(84,152,212,.58)');
   fg.addColorStop(.48,'rgba(36,84,144,.82)');
   fg.addColorStop(.78,'rgba(14,36,74,.74)');
   fg.addColorStop(1,'rgba(6,18,44,0)');
   g.fillStyle=fg;g.fillRect(b.x,b.y,b.w,totalH);
   // 清晰优雅的镜面玉石顶缘 + 细香槟金线
   g.fillStyle='#f8feff';g.fillRect(b.x,b.y,b.w,3.5);
   g.fillStyle='rgba(248,224,158,.68)';g.fillRect(b.x+4,b.y+4.2,b.w-8,1.4);
   // 宽幅镜面底边白玉饰梁 (y = b.y + 84) 与宏伟宽跨哥特石拱地基
   const archY=b.y+84;
   g.fillStyle='rgba(224,242,255,.84)';g.fillRect(b.x,archY-5,b.w,5.5);
   g.fillStyle='rgba(248,224,158,.58)';g.fillRect(b.x,archY-6.5,b.w,1.4);
   g.fillStyle='rgba(128,176,218,.78)';g.fillRect(b.x,archY+.5,b.w,3.5);
   const span=154;
   const archG=g.createLinearGradient(0,archY+4,0,b.y+totalH);
   archG.addColorStop(0,'rgba(12,34,72,.72)');archG.addColorStop(.68,'rgba(8,24,56,.46)');archG.addColorStop(1,'rgba(6,18,44,0)');
   for(let ax=b.x+14;ax<b.x+b.w-span*.5;ax+=span){
    const aw=Math.min(span-24,b.x+b.w-ax-14);
    if(aw<42)break;
    g.fillStyle=archG;
    g.beginPath();
    g.moveTo(ax,b.y+totalH);g.lineTo(ax,archY+44);
    g.quadraticCurveTo(ax+aw*.5,archY+2,ax+aw,archY+44);
    g.lineTo(ax+aw,b.y+totalH);g.closePath();g.fill();
    g.strokeStyle='rgba(196,230,252,.60)';g.lineWidth=2.2;
    g.beginPath();g.moveTo(ax,b.y+totalH-36);g.lineTo(ax,archY+44);g.quadraticCurveTo(ax+aw*.5,archY+2,ax+aw,archY+44);g.lineTo(ax+aw,b.y+totalH-36);g.stroke();
    const px=ax+aw+12;
    if(px<b.x+b.w-12){
     g.fillStyle='rgba(218,240,255,.58)';g.fillRect(px-6,archY+4,12,totalH-110);
     g.fillStyle='rgba(246,220,155,.56)';g.fillRect(px-8,archY+4,16,3.5);
    }
   }
   // 左右端点精致汉白玉界碑
   g.fillStyle='#eef8ff';g.fillRect(b.x,b.y-5,10,18);g.fillRect(b.x+b.w-10,b.y-5,10,18);
   g.fillStyle='#f6dc9b';g.fillRect(b.x+2,b.y-3,6,3);g.fillRect(b.x+b.w-8,b.y-3,6,3);
  }else{
   // C) 外海沉水汉白玉石阶（同套高明度冷白玉石与香槟金雕饰，与外海汐莲海径无缝衔接！）
   const bright94=M55?.roomId93==='courtyard';
   const gr=g.createLinearGradient(b.x,b.y,b.x,b.y+Math.min(b.h,96));
   if(bright94){
    gr.addColorStop(0,'#f6fcff');gr.addColorStop(.26,'#d9eefc');gr.addColorStop(.72,'#9bc7e6');gr.addColorStop(1,'#6b9ec6');
   }else{
    gr.addColorStop(0,'#bdd8ee');gr.addColorStop(.18,'#6a98c4');gr.addColorStop(.68,'#2c5584');gr.addColorStop(1,'#142c52');
   }
   g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
   g.fillStyle='#ffffff';g.fillRect(b.x,b.y,b.w,5);
   g.fillStyle='#e8c78d';g.fillRect(b.x+4,b.y+6,b.w-8,1.8);
   g.fillStyle='rgba(235,249,255,.78)';
   g.fillRect(b.x,b.y,6,Math.min(b.h,22));g.fillRect(b.x+b.w-6,b.y,6,Math.min(b.h,22));
   g.strokeStyle=bright94?'rgba(128,175,212,.38)':'rgba(196,232,252,.28)';g.lineWidth=1.2;
   for(let sx=b.x+32;sx<b.x+b.w-20;sx+=56){
    g.beginPath();g.moveTo(sx,b.y+8);g.lineTo(sx,b.y+Math.min(30,b.h-4));g.stroke();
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

 // --- A2. 沉穹真殿「84px 宽幅晶透镜面地板实时倒影引擎」（完整清晰映照主角、小猫、柱廊倒影、管风琴、主镜、阶梯与灯影！） ---
 if(under>.15){
  for(const b of platforms){
   if(!b.mirrorFloor90||b.gone||b.x+b.w<cam-40||b.x>cam+view+40||b.y>camY+h+20||b.y+120<camY)continue;
   const fy=b.y;
   g.save();
   g.beginPath();g.rect(b.x+2,fy+2,b.w-4,78);g.clip();
   // 流动水波光斑柔扫宽幅镜面地板
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.28;
   const cOff=((time*22)%320+320)%320;
   for(let cx=b.x-cOff;cx<b.x+b.w+320;cx+=320){
    g.drawImage(MC55.caustic,cx,fy-4,320,86);
   }
   g.restore();
   // 实时翻转倒影：主柱廊柱脚倒影、灯柱暖光、主阶梯/巨镜/管风琴光辉、斜倚古镜 + 玩家与伴飞星光小猫！
   g.save();
   g.translate(0,2*fy);g.scale(1,-.90);
   // 建筑主柱廊在镜面地板中的柔和白玉垂直倒影（呼应模拟图全空间镜面延伸感！）
   const colStep=372.42;
   const colBase=fy===1520?4499:8535;
   for(let px=colBase;px<=b.x+b.w+60;px+=colStep){
    if(px<b.x-30||px>b.x+b.w+30)continue;
    g.fillStyle='rgba(204,234,252,.22)';g.fillRect(px-18,fy-92,36,92);
    g.fillStyle='rgba(246,220,155,.16)';g.fillRect(px-22,fy-14,44,6);
   }
   if(b.organHall89){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.46;
    for(const lx of [7440,7540,7780,7880])g.drawImage(MC55.gold,lx-30,fy-96,60,96);
    g.drawImage(MC55.pearl,7540,fy-120,240,120);
    // 两侧通高管风琴冰蓝光柱倒影
    for(const ox of [7240,7410,7910,8080]){
     g.fillStyle='rgba(146,226,255,.22)';g.fillRect(ox-22,fy-88,44,88);
    }
    g.restore();
    if(ch5Ok('oval')){
     for(const [lx,rot] of [[7142,-.20],[8215,.17]]){
      g.save();g.globalAlpha=.30;g.translate(lx,1446);g.rotate(rot);
      g.drawImage(CH5_ART.oval,-48,-78,96,156);g.restore();
     }
    }
   }else if(b.bubbleFloor89){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.42;
    g.drawImage(MC55.gold,4860-56,fy-92,112,92);
    g.restore();
    if(ch5Ok('oval')){
     g.save();g.globalAlpha=.28;g.translate(4560,1446);g.rotate(-.19);
     g.drawImage(CH5_ART.oval,-47,-76,94,152);g.restore();
    }
   }else if(b.innerSanctum90){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.52;
    g.drawImage(MC55.aurora,17470,fy-120,260,120);
    g.drawImage(MC55.gold,17945,fy-72,70,72);
    g.restore();
   }
   // 玩家 & 伴飞小猫完整清晰柔和倒影（1:1 复刻模拟图镜面地板实时倒影！）
   if(player&&player.x+player.w>b.x-20&&player.x<b.x+b.w+20&&player.y+player.h<=fy+18&&player.y+player.h>fy-220){
    g.save();g.globalAlpha=.62;
    window.mirrorReflectPass88=true;
    try{hero28Draw(player);}catch(e){}
    window.mirrorReflectPass88=false;
    g.restore();
   }
   g.restore();
   // 轻薄浅镜渐变，让倒影清澈柔和绝不发闷！
   const fadeG=g.createLinearGradient(0,fy+2,0,fy+80);
   fadeG.addColorStop(0,'rgba(226,248,255,.08)');fadeG.addColorStop(.62,'rgba(92,158,214,.18)');fadeG.addColorStop(1,'rgba(36,84,144,.48)');
   g.fillStyle=fadeG;g.fillRect(b.x+2,fy+2,b.w-4,78);
   // 轻盈水平镜波高光细线
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.30;
   g.fillStyle='#ecfdff';
   for(let sx=b.x+24;sx<b.x+b.w-40;sx+=114){
    const rx=sx+Math.sin(time*1.3+sx*.02)*10;
    g.fillRect(rx,fy+12+(sx%48),48,1.6);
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

 if(mirrorSample93()){
  mirrorExplore95(view);
  if(!M55.a89.midBoss.engaged)mirrorDrawEnemies55(view,h);
  if(M55.roomId93==='sanctuary'&&cam+view>25000)mirrorDrawBell94(view,h);
  if(M55.roomId93==='courtyard'&&!mirrorFlag55('shard1'))g30DrawShard(2180,899+Math.sin(time*2)*4,time);
  return;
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
 if(M55.depthWalk90?.route93)return mirrorCurtain93(view,h);
 const {under,sanctum}=mirrorRegionWeights55();

 // A. 潜镜海渊前景：晶莹上升水泡 + 柔和荧光星尘微粒 + 圣殿底角梦幻淡蓝紫珊瑚前景框景！
 if(under>.12&&!mirrorSample93()){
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
  // 左右底角梦幻蓝紫海底珊瑚前景（随镜头极轻微视差，完美还原概念图左右底角纵深层次！）
  const coralA=under*(.48+sanctum*.36);
  if(coralA>.1){
   const sway=Math.sin(time*.85)*4;
   mirrorDrawCornerCoral90(-8+sway*.4,h+6,1,coralA);
   mirrorDrawCornerCoral90(view+8-sway*.4,h+6,-1,coralA);
  }
  // 踏入圣殿瞬间的柔和星光环境涌入微韵（0.9s，温柔提升空间过渡感）
  if(M55.sanctumGlow92>0.01){
   const ga=Math.sin(M55.sanctumGlow92*Math.PI)*.24;
   g.save();g.globalCompositeOperation='lighter';
   const gg=g.createRadialGradient(view*.5,h*.45,40,view*.5,h*.45,view*.72);
   gg.addColorStop(0,`rgba(220,248,255,${ga.toFixed(3)})`);gg.addColorStop(1,'rgba(120,200,255,0)');
   g.fillStyle=gg;g.fillRect(0,0,view,h);g.restore();
  }
 }

 // A2. 回传星灯柔和月银水幕过渡（告别 0ms 瞬切！）
 if(M55.respawnFade92>0.01){
  const ra=Math.min(1,M55.respawnFade92);
  g.save();
  g.fillStyle=`rgba(14,36,74,${(ra*.78).toFixed(3)})`;
  g.fillRect(0,0,view,h);
  g.globalCompositeOperation='lighter';g.globalAlpha=ra*.55;
  g.strokeStyle='#cef8ff';g.lineWidth=2;
  g.beginPath();g.ellipse(view*.5,h*.5,48+(1-ra)*240,22+(1-ra)*110,0,0,Math.PI*2);g.stroke();
  g.restore();
 }

 // B. 2.5D 纵深白玉阶梯穿镜过场：清透月银星纱 + 同心镜波涟漪！
 if(mirrorSample93()){
  mirrorDrawCornerCoral90(-6,h+18,1,.45);
  mirrorDrawCornerCoral90(view+6,h+18,-1,.45);
 }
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
 const bossHudOn92=!!(M55.a89?.midBoss?.engaged||M55.boss?.engaged);
 const noticeOn92=!!(M55.noticeUntil&&time<M55.noticeUntil);
 // 顶部 UI 互斥避让：Boss 血条激活时不叠区域标题；有宣纸提示条时区域标题自动下移至安全槽位，0 撞字！
 if(M55.zoneBanner&&M55.zoneBanner.t>0&&!g30Vis89&&!bossHudOn92){
  const t=M55.zoneBanner.t,a=Math.min(1,t/.6,Math.max(0,(4.2-t)/.45));
  const by=noticeOn92?188:148;
  g.save();g.globalAlpha=Math.max(0,Math.min(1,a));g.textAlign='center';
  if(mirrorSample93()){
   const pill=g.createLinearGradient(view/2-175,0,view/2+175,0);
   pill.addColorStop(0,'rgba(18,64,108,0)');pill.addColorStop(.22,'rgba(18,64,108,.44)');
   pill.addColorStop(.78,'rgba(18,64,108,.44)');pill.addColorStop(1,'rgba(18,64,108,0)');
   g.fillStyle=pill;g.fillRect(view/2-175,by-28,350,60);
  }
  g.shadowColor='rgba(6,24,48,.85)';g.shadowBlur=10;
  g.fillStyle='#ffffff';
  g.font='500 25px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif';
  g.fillText(M55.zoneBanner.name,view/2,by);
  g.fillStyle='#d8f4ff';g.font='12px system-ui';
  g.fillText(M55.zoneBanner.sub,view/2,by+22);
  g.shadowBlur=0;
  g.strokeStyle='rgba(210,248,255,.55)';g.lineWidth=1;
  g.beginPath();g.moveTo(view/2-110,by+8);g.lineTo(view/2+110,by+8);g.stroke();
  g.restore();
 }
}

// 预览93 · 海面以下的自然光，窗洞由建筑图自身的 alpha 裁出。
function mirrorOcean93(v,h){
 g.save();
 g.fillStyle='#bceafa';g.fillRect(0,0,v,h);
 const w=h*16/9,scroll=cam*.09+time*1.6;
 if(ch5Ok('clean'))for(let i=Math.floor(scroll/w);i*w<scroll+v;i++){
  g.drawImage(CH5_ART.clean,Math.floor(i*w-scroll)-1,0,Math.ceil(w)+2,h);
 }
 g.save();g.globalCompositeOperation='lighter';
 for(let j=0;j<2;j++){
  const phase=time*(j?-.76:.57)+j*3;
  g.globalAlpha=j?.095:.13;
  const span=440+j*135;
  for(let x=(phase*31%span)-span;x<v;x+=span)
   g.drawImage(MC55.caustic,x,0,span+1,h*.28);
  const wave=x=>h*(.09+.078*j+.021*Math.sin(x*.015+phase)+.012*Math.sin(x*.029-phase));
  g.beginPath();g.moveTo(0,0);
  for(let x=0;x<v+20;x+=20)g.lineTo(x,wave(x));
  g.lineWidth=3;g.strokeStyle='#fff';g.stroke();g.lineTo(v,0);
  g.fillStyle=j?'#bffaff':'#ffffff';g.fill();
  g.fillStyle='#fff';
  for(let group=0;group<6;group++){
   g.globalAlpha=.09+.32*Math.pow(Math.sin(phase*2+group*.52),6);
   g.beginPath();
   for(let k=group;k<36;k+=6){
    const x=(k+.5)*v/36+14*Math.sin(k+phase),y=wave(x)+Math.sin(k*7)*6,r=3+k%10;
    g.moveTo(x+r,y);g.ellipse(x,y,r,1.3,0,0,Math.PI*2);
   }
   g.fill();
  }
 }
 for(let i=0;i<5;i++){
  g.save();g.translate(v*(i+.4)/5+Math.sin(time*.28+i)*36,0);
  g.rotate(.075*Math.sin(time*.42+i));g.globalAlpha=.115+.05*Math.sin(time*.67+i);
  g.drawImage(MC55.godRay,-150,-40,300,h);g.restore();
 }
 g.restore();
 g.globalAlpha=.53;
 const hall=M55.roomId93==='sanctuary';
 for(let i=0;i<(hall?3:2);i++){
  const x=((time*(17+i*3)+i*391-cam*.18)%(v+60)+v+60)%(v+60)-30;
  g.save();g.translate(x,h*(.34+i*.105)+9*Math.sin(time*.78+i));
  g.scale(1-i*.17,1-i*.17);g.fillStyle='#448cb4';
  g.beginPath();g.moveTo(-12,0);g.quadraticCurveTo(1,-10,14,0);g.quadraticCurveTo(1,8,-12,0);
  g.lineTo(-20,-5);g.lineTo(-19,5+2*Math.sin(time*5));g.fill();
  mirrorOval55(8,-1,1,1,'#fff5ce');g.restore();
 }
 g.strokeStyle='#ffffff';g.lineWidth=1.1;
 for(let i=0;i<17;i++){
  const y=h-(time*(13+i%5*3)+i*63)%h;
  mirrorOval55(((i*239-cam*.12)%v+v)%v+6*Math.sin(time+i),y,2+i%4,2+i%4,'#ebffff55',1);
 }
 g.restore();
}

function mirrorStar93(x,y,doorX=x){
 if(x<cam-300||x>cam+W/scale+300)return;
 const w=M55.depthWalk90;
 const a=w?.route93&&!w.swapped&&w.route93.x===doorX?mirrorEaseDepth90(w.t-.35):0;
 const size=72+9*Math.sin(time*2.5)+a*200;
 g.save();g.translate(x,y);g.globalCompositeOperation='lighter';
 g.globalAlpha=.44+a*.54;g.drawImage(MC55.gold,-size,-size,size*2,size*2);
 g.fillStyle='#ffed9c';
 for(let i=0;i<4;i++){
  g.rotate(Math.PI/2);g.beginPath();g.moveTo(-4,0);g.lineTo(0,-size*.42);g.lineTo(4,0);g.fill();
 }
 g.restore();
}
function mirrorArch93(x,y,r,height){
 g.save();g.translate(x,y);
 const light=g.createLinearGradient(0,-height,0,0);
 light.addColorStop(0,'#85c7e9');light.addColorStop(1,'#edffff');
 g.beginPath();g.moveTo(-r,0);g.arc(0,-height+r,r,Math.PI,2*Math.PI);g.lineTo(r,0);
 g.fillStyle=light;g.fill();
 for(const [width,col] of [[22,'#f7fcff'],[10,'#b8d5ed'],[3,'#ffdf97']]){
  g.lineWidth=width;g.strokeStyle=col;g.stroke();
 }
 for(let i=0;i<6;i++)mirrorGem55(Math.sin(i*2.4)*r*.66,-24-i*height*.12+Math.sin(time+i)*6,3,'#fff');
 mirrorStar93(0,-height*.54,x);g.restore();
}
function mirrorRail93(edge,y,dir){
 g.save();g.translate(edge,y);g.scale(dir,1);
 g.fillStyle='#f9ffff';g.strokeStyle='#aacde2';g.lineWidth=2;
 for(let i=0;i<5;i++){
  const x=i*24;
  g.fillRect(x,-46,8,46);g.strokeRect(x,-46,8,46);
  mirrorGem55(x+4,-25,8,'#e9c481');
 }
 g.fillRect(0,-51,110,8);g.strokeRect(0,-51,110,8);
 g.fillRect(-4,-86,24,86);g.strokeRect(-4,-86,24,86);
 mirrorGem55(8,-91,13,'#edc774');g.restore();
}
const M94_ART=['window93','gallery94','organ94','altar94','belfry94'];
function mirrorBuilding93(hall,y){
 const end=cam+W/scale;
 if(!hall){
  if(end>6612&&cam<7308&&ch5Ok('facade'))g.drawImage(CH5_ART.facade,6612,y-581,696,581);
  return;
 }
 for(let i=mirrorWing94(cam);i<5&&20000+i*1360<end;i++){
  const key=M94_ART[i];
  if(ch5Ok(key))g.drawImage(CH5_ART[key],20000+i*1360,y-728,1360,728);
 }
 // Wing1(观海前厅)→Wing2(镜之回廊) 交界雕花白玉哥特立柱：自然衔接两翼，彻底消除竖缝
 if(cam<21410&&end>21310){
  const cx=21360,pw=46,py=y-728;
  const col=g.createLinearGradient(cx-pw/2,0,cx+pw/2,0);
  col.addColorStop(0,'#9ec2df');col.addColorStop(.28,'#f8fdff');col.addColorStop(.62,'#e5f2fc');col.addColorStop(1,'#8eb5d6');
  g.fillStyle=col;g.fillRect(cx-pw/2,py,pw,728);
  g.strokeStyle='#a8cae3';g.lineWidth=1.5;
  for(const dx of [-13,-4,5,14]){g.beginPath();g.moveTo(cx+dx,py+44);g.lineTo(cx+dx,y-36);g.stroke()}
  // 柱础与鎏金柱头
  g.fillStyle='#f4fbff';g.strokeStyle='#93bad8';g.lineWidth=2;
  g.fillRect(cx-pw/2-7,y-34,pw+14,34);g.strokeRect(cx-pw/2-7,y-34,pw+14,34);
  g.fillRect(cx-pw/2-8,py+20,pw+16,26);g.strokeRect(cx-pw/2-8,py+20,pw+16,26);
  g.fillStyle='#e8c785';g.fillRect(cx-pw/2-6,y-37,pw+12,3);g.fillRect(cx-pw/2-6,py+44,pw+12,3);
 }
}
function mirrorKeys94(){
 const a=M55.a89;
 g.save();g.textAlign='center';g.font='bold 15px Georgia';
 M89_ORGAN_PILLARS.forEach(({x,y,note},i)=>{
  const on=a.organLit[i],t=a.pianoCD[i]/.78;
  if(t>0){
   const top=y-90-440*Math.min(1,(1-t)*4+.12);
   g.save();g.globalAlpha=Math.min(1,t*3);
   mirrorBeam55({x,y:y-7,x2:x,y2:top},a.demo95||!mirrorFlag55('organSolved89')?'#ffd375':'#74defc',10);
   for(let j=-1;j<=1;j++){
    const u=x+j*15,ty=top+Math.abs(j)*40;
    mirrorLine55(u,y-9,u,ty,'#85cce2aa',8);
    mirrorLine55(u-2,y-9,u-2,ty,'#fffdee',2);
    mirrorGem55(u,ty,12,'#ffda78');
    for(let k=0;k<4;k++){
     const q=(time*1.32+k*.25+j*.13+1)%1;
     mirrorGem55(u+Math.sin(q*12)*4,y-10-q*(y-ty),4,'#fff6bd');
    }
   }
   g.restore();
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=t*.46;
   g.drawImage(i%2?MC55.gold:MC55.pearl,x-64,y-530+150*t,128,430);
   g.drawImage(MC55.gold,x-68,y-85,136,124);g.restore();
  }
  const color=t>0||on?'#edbc65':'#8bcee4';
  mirrorOval55(x,y-4,48,6,'#fcffff');
  mirrorOval55(x,y-4,48,6,color,2);
  mirrorGem55(x,y-13,9,color);
  g.lineWidth=4;g.strokeStyle='#fff';g.strokeText(note,x,y-30);
  g.fillStyle=on?'#925c26':'#346589';g.fillText(note,x,y-30);
 });
 g.restore();
}
function mirrorStele94(){
 g.save();g.translate(25760,1520);
 const on=mirrorFlag55('underObelisk');
 const marble=g.createLinearGradient(-30,0,30,0);
 marble.addColorStop(0,'#aad3ed');marble.addColorStop(.55,'#fffef6');marble.addColorStop(1,'#d9edf9');
 g.fillStyle=marble;g.strokeStyle='#c79f5c';g.lineWidth=2;
 g.beginPath();g.moveTo(-24,-12);g.lineTo(-30,-120);g.lineTo(0,-154);g.lineTo(30,-120);g.lineTo(24,-12);g.closePath();g.fill();g.stroke();
 for(let i=0;i<3;i++){g.fillRect(-44+i*6,-6-i*6,88-i*12,6);g.strokeRect(-44+i*6,-6-i*6,88-i*12,6)}
 mirrorLine55(0,-126,0,-32,'#d5af68',2);
 mirrorGem55(0,-95,19,on?'#ffd275':'#78bfe4');
 if(on)g.drawImage(MC55.gold,-70,-165,140,140);
 g.restore();
}
function mirrorArchitecture93(v,h){
 const hall=M55.roomId93==='sanctuary',room=M93_ROOMS[M55.roomId93],y=room.floorY;
 g.save();
 if(hall){
  g.fillStyle='#eef7ff';
  g.fillRect(cam-1,camY-1,v+2,Math.max(0,y-724-camY));
  mirrorBuilding93(true,y);
  mirrorDrawLiveReflect92(21050,1069,41,63,0,.88,660,.82);
  mirrorDrawLiveReflect92(21656,1422,34,58,-.18,.78,340,.76);
  mirrorDrawLiveReflect92(24760,1170,94,136,0,.72,640,1.35);
  if(cam<24040&&cam+v>23440)mirrorKeys94();
  if(cam+v>25100)mirrorStar93(25200,y-85);
  if(cam+v>25700&&cam<25820)mirrorStele94();
  mirrorStar93(26702,y-165);
  mirrorStar93(room.door,y-230);
 }else{
  if(cam<2640){
   g.globalAlpha=.38;
   for(let i=0;i<6;i++)g.drawImage(MC55.godRay,2020+i*43,545+Math.sin(time+i)*18,145,410);
   g.globalAlpha=1;
  }
  for(const x of [6640,7280])g.drawImage(MC55.pearl,x-150,y-158,300,240);
  mirrorBuilding93(hall,y);
  mirrorStar93(room.door,y-150);
  mirrorRail93(room.right,y,-1);
  mirrorRail93(room.left,platforms.find(b=>b.x===room.left).y,1);
  // 贴合手绘立面双金灯的柔暖光晕（不再叠画多余的矩形灯柱）
  const pulse=.76+.14*Math.sin(time*2.2);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=pulse;
  for(const x of [6822,7098])g.drawImage(MC55.gold,x-54,y-222,108,108);
  g.restore();
 }
 g.restore();
}

// 角色绘制会更新时间戳。镜像通道不能消耗伴飞帧，否则真身不会跟随。
function mirrorHeroReflection93(){
 const catTime=XIAOG_CAT52.t;
 window.mirrorReflectPass88=true;
 try{hero28Draw(player)}finally{window.mirrorReflectPass88=false;XIAOG_CAT52.t=catTime}
}
function mirrorSlab93(b){
 if(b.x+b.w<cam-32||b.x>cam+W/scale+32||b.y>camY+H/scale+32||b.y+b.h<camY-32)return;
 const {x,y,w,h,kind93:k}=b;
 g.save();
 if(k==='balcony'){
  if(b.bridge95||M55.roomId93==='courtyard'){
   poly([[x,y],[x+w,y],[x+w-22,y+17],[x+w/2,y+22],[x+22,y+17]],'#9bdef1');
   mirrorLine55(x+14,y+9,x+w-14,y+9,'#fff1bd',3);
   mirrorGem55(x+w/2,y+14,10,'#fff');
  }
  if(b.bridge95||y===945){
   for(let u=x+22;u<x+w-10;u+=44){
    mirrorGem55(u,y+9,7,'#fff9db');
    mirrorOval55(u,y-4+Math.sin(time*2+u)*3,2,2,'#fff');
   }
   mirrorLine55(x,y,x+w,y,'#fff',4);
  }
  g.fillStyle='#fffceb99';g.fillRect(x,y,w,3);
 }else if(k==='bed'){
  g.fillStyle='#d5effa';g.fillRect(x,y,w,h);
  mirrorLine55(x,y,x+w,y,'#fff',5);
  for(const gap of [4275,4640,5040,5380,5800])for(let i=0;i<7;i++)
   mirrorOval55(gap+Math.sin(i*4+time)*18,y-(time*40+i*31)%210,4,4,'#ffffffbc',1);
 }else if(k==='step'){
  // 哥特白玉沉海拱桥墩：宽台中央镂出优美哥特尖拱透出湛蓝海光，配鎏金挑檐与立柱浮雕
  const jade=g.createLinearGradient(x,y,x,y+h);
  jade.addColorStop(0,'#f8fdff');jade.addColorStop(.32,'#def0fc');jade.addColorStop(1,'#9ac6e4');
  if(w>=160&&h>=120){
   const pw=Math.min(54,w*.23),ax0=x+pw,ax1=x+w-pw,ay=y+78;
   g.beginPath();
   g.moveTo(x,y+h);g.lineTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h);
   g.lineTo(ax1,y+h);g.lineTo(ax1,ay+24);
   g.quadraticCurveTo(ax1,ay-14,x+w/2,ay-34);
   g.quadraticCurveTo(ax0,ay-14,ax0,ay+24);
   g.lineTo(ax0,y+h);g.closePath();
   g.fillStyle=jade;g.fill();
   g.strokeStyle='#9ec3df';g.lineWidth=2.5;g.stroke();
   // 拱券金色细描边
   g.strokeStyle='#e8c98a';g.lineWidth=1.6;
   g.beginPath();g.moveTo(ax1-5,ay+26);g.quadraticCurveTo(ax1-5,ay-10,x+w/2,ay-28);g.quadraticCurveTo(ax0+5,ay-10,ax0+5,ay+26);g.stroke();
   for(const dx of [10,w-pw+10]){
    g.fillStyle='#ffffffa8';g.fillRect(x+dx,y+18,Math.max(12,pw-20),h-24);
   }
  }else{
   g.fillStyle=jade;g.fillRect(x,y,w,h);
   g.strokeStyle='#a5cae3';g.lineWidth=2;g.strokeRect(x,y,w,h);
  }
  mirrorGem55(x+w/2,y+24,11,'#ffdb90');
  // 挑檐台面：白玉顶面 + 香槟金细线 + 柔蓝底阴影
  g.fillStyle='#ffffff';g.fillRect(x-5,y,w+10,8);
  g.strokeStyle='#a8cce6';g.lineWidth=1.5;g.strokeRect(x-5,y,w+10,8);
  g.fillStyle='#e8c78d';g.fillRect(x-2,y+9,w+4,2.2);
  g.fillStyle='rgba(86,142,188,.22)';g.fillRect(x,y+11,w,6);
 }else{
  const mf=96;
  const span=w/Math.round(w/186);
  for(let i=Math.max(0,Math.floor((cam-x)/span))*span;i<w-1&&x+i<cam+W/scale;i+=span){
   g.save();g.translate(x+i,y+mf);
   g.beginPath();g.moveTo(0,h);g.lineTo(0,0);g.lineTo(span,0);g.lineTo(span,h);
   g.lineTo(span-20,h);g.arc(span/2,92,span/2-20,0,-Math.PI,true);g.lineTo(20,h);
   g.fillStyle='#dcecf9';g.fill();g.strokeStyle='#9ec2de';g.lineWidth=3.5;g.stroke();
   g.fillStyle='#f8fdff';g.fillRect(0,0,span,7);
   g.restore();
  }
  g.fillStyle='#b8dff6';g.fillRect(x,y,w,mf);
  g.save();g.beginPath();g.rect(x,y,w,mf);g.clip();
  // 复用当前帧海洋缓冲与同一份建筑落点，避免每帧复制整张主画布。
  g.translate(0,y);g.scale(1,-1);
  g.globalAlpha=.46;
  g.drawImage(BG24,cam,-mf-2,W/scale,mf+2);
  const hall=k==='hall';
  g.save();g.scale(1,mf/(hall?728:581));g.globalAlpha=.66;
  mirrorBuilding93(hall,0);
  mirrorStar93(M93_ROOMS[M55.roomId93].door,hall?-230:-150);
  g.restore();
  if(!hall)for(const lx of [6822,7098])g.drawImage(MC55.gold,lx-36,-110,72,110);
  g.scale(1,.82);g.translate(0,-y);g.globalAlpha=.68;
  mirrorHeroReflection93();
  g.restore();
  const mist=g.createLinearGradient(0,y,0,y+mf);
  mist.addColorStop(0,'#fbffff14');mist.addColorStop(1,'#e6f7ffa6');
  g.fillStyle=mist;g.fillRect(x,y,w,mf);
  g.fillStyle='#fffef6';g.fillRect(x,y,w,3);g.fillRect(x,y+mf-5,w,5);
  g.fillStyle='#e5c481';g.fillRect(x,y+mf-8,w,2);
  g.fillStyle='#ffffff99';
  for(let i=0;i<29;i++)g.fillRect(Math.max(x,cam)+18+i*49+13*Math.sin(time+i),y+8+i*37%(mf-18),22+i%4*11,1.3);
 }
 g.restore();
}

function mirrorCurtain93(v,h){
 const w=M55.depthWalk90,t=w.t,d=w.route93;
 g.save();
 if(!w.swapped){
  const z=.085*mirrorEaseDepth90((t-.35)/1.15);
  if(z>0)g.drawImage(g.canvas,-(d.x-cam)*z,-(d.y-camY-d.light)*z,v*(1+z),h*(1+z));
 }
 const a=w.cover93?1:t<1.55?mirrorEaseDepth90((t-1.25)/.30):1-mirrorEaseDepth90((t-1.65)/.75);
 if(a>0){
  const x=w.swapped?v/2:d.x-cam,y=w.swapped?h/2:d.y-camY-d.light;
  const veil=g.createRadialGradient(x,y,0,x,y,Math.max(v,h));
  veil.addColorStop(0,'#fffef7');veil.addColorStop(1,'#d9f6ff');
  if(!w.swapped){
   g.globalAlpha=Math.sin(a*Math.PI);
   const rad=80+a*Math.max(v,h);
   g.drawImage(MC55.pearl,x-rad,y-rad,rad*2,rad*2);
  }
  g.globalAlpha=a;g.fillStyle=veil;g.fillRect(-2,-2,v+4,h+4);
 }
 g.restore();
}

function mirrorCreature95(e,t){
 const gold='#dda958',ink='#46779e',white=e.flash?'#fff':'#effcff',blue=e.flash?'#fff':'#69caf6';
 g.drawImage(e.wind95?MC55.gold:MC55.pearl,-50,-50,100,100);
 g.scale(e.facing,1);g.lineJoin='round';
 if(e.type==='jelly95'){
  for(let j=-2;j<=2;j++){
   const u=8*j,v=u+6*Math.sin(t+j);
   g.beginPath();g.moveTo(u,0);g.bezierCurveTo(u-13,12,v+13,16,v,29-j*j);
   g.strokeStyle=white;g.lineWidth=3;g.stroke();mirrorOval55(v,29-j*j,2,3,gold);
  }
  g.beginPath();g.moveTo(-26,4);g.bezierCurveTo(-26,-36,26,-36,26,4);
  g.quadraticCurveTo(0,13,-26,4);g.fillStyle=e.flash?'#fff':'#83ddf5df';g.fill();
  g.strokeStyle=ink;g.lineWidth=1.6;g.stroke();
  mirrorOval55(0,4,26,6,gold,2);mirrorOval55(-10,-14,7,3,white,0,-.55);
  mirrorGem55(0,7,6,'#fff8ac');
 }else if(e.type==='knight95'){
  for(const x of [-9,9])mirrorOval55(x,21,7,10,ink);
  poly([[-12,-7],[-29,25],[17,22],[12,-6]],blue);
  mirrorOval55(0,5,15,17,white);mirrorOval55(0,-14,17,16,ink);
  mirrorOval55(0,-17,16,12,white);mirrorOval55(4,-12,13,5,'#365578');
  mirrorGem55(0,-30,11,gold);mirrorGem55(4,-17,7,blue);
  g.save();g.translate(13,6);g.rotate(e.wind95?-.38:e.slice95?1.72:.72);
  poly([[-5,0],[0,-68],[6,0]],e.wind95?'#ffca54':ink);
  poly([[-3,0],[0,-62],[3,0]],white);mirrorLine55(-10,0,10,0,gold,4);g.restore();
  mirrorOval55(e.stagger95?-13:16,9,12,18,white);
  mirrorOval55(e.stagger95?-13:16,9,12,18,gold,3);mirrorGem55(e.stagger95?-13:16,9,9,blue);
 }else{
  mirrorOval55(0,-25,15,4,gold,2);
  for(const d of [-1,1])for(let i=0;i<3;i++){
   mirrorOval55(d*(23-i*3),-7+i*7,15-i*2,4,white,0,d*(-.64+.16*i+.18*Math.sin(t)));
  }
  if(e.type==='seraph95')mirrorChime95(0,0,.76);
  else{
   mirrorGem55(0,0,27,ink);mirrorGem55(0,0,23,white);mirrorGem55(0,0,16,blue);
   mirrorOval55(0,0,27,9,gold,2,t*.33);
  }
 }
 if(e.type!=='wisp95')for(const x of [-4,5])mirrorOval55(x,e.type==='knight95'?-12:-4,1.7,2.6,e.type==='knight95'?white:ink);
 if(e.flash>0){
  g.globalAlpha=Math.min(.86,e.flash*6);
  g.drawImage(MC55.pearl,-39,-39,78,78);
  g.globalAlpha=1;
 }
 if(e.wind95){
  mirrorOval55(0,0,33,33,'#ffcb59',3);
  mirrorGem55(0,-45,9+6*Math.sin(t*5),gold);
 }
}
function mirrorChime95(x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 g.beginPath();g.moveTo(-24,13);g.bezierCurveTo(-10,4,-23,-23,0,-24);
 g.bezierCurveTo(23,-23,10,4,24,13);g.closePath();
 g.fillStyle='#fffcf2';g.fill();g.strokeStyle='#ca9143';g.lineWidth=3;g.stroke();
 mirrorOval55(0,14,25,5,'#edbf69');mirrorGem55(0,20,7,'#64ccea');
 mirrorGem55(0,-25,8,'#f6cc72');g.restore();
}
function mirrorExplore95(v){
 const visible=x=>x>cam-100&&x<cam+v+100;
 g.save();
 if(M55.roomId93==='courtyard'){
  if(visible(5040)){
   mirrorArch93(5040,945,41,96);
   mirrorChime95(5040,890+Math.sin(time*2)*2,1.15);
   if(mirrorFlag55('oceanBell95'))mirrorOval55(5040,891,38,10,'#fff5bc',2);
  }
 }else{
  if(visible(23330)){
   poly([[23303,1520],[23318,1498],[23321,1458],[23339,1458],[23342,1498],[23357,1520]],'#faffff');
   for(const y of [1515,1506,1460])mirrorLine55(23310,y,23350,y,'#d2a057',4);
   mirrorGem55(23330,1430+Math.sin(time*2)*4,29,'#5ac8ec');
   mirrorOval55(23330,1430,31,10,'#edbf66',2,-.35);
  }
  if(cam<22660&&cam+v>21570)mirrorGallery95();
 }
 for(const b of enemyShots)if(b.echo95&&b.life>0&&visible(b.x)){
  mirrorOval55(b.x,b.y,10,10,b.col,2);
  if(b.chime95)mirrorLine55(b.x+5,b.y,b.x+5,b.y-16,'#b47c38',2);
 }
 g.restore();
}
function mirrorGallery95(){
 const ray=(x,y,x2,y2)=>{
  mirrorBeam55({x,y,x2,y2},'#edbf65',3);
  g.beginPath();g.fillStyle='#fff';
  for(let j=0;j<6;j++){
   const k=(time*.47+j/6)%1,u=x+(x2-x)*k,w=y+(y2-y)*k;
   g.moveTo(u+3,w);g.arc(u,w,3,0,Math.PI*2);
  }
  g.fill();
 };
 ray(21656,1422,...prisms95[0]);
 let lit=true;
 for(let i=0;i<2;i++){
  const [x,y]=prisms95[i],a=M55.angles95[i],turn=(a-i-1)*Math.PI/2;
  const [u,w]=i?shrine95:prisms95[1],theta=Math.atan2(w-y,u-x)+turn;
  if(lit){
   if(!turn)ray(x,y,u,w);
   else ray(x,y,x+185*Math.cos(theta),y+185*Math.sin(theta));
  }
  g.save();g.translate(x,y);g.rotate(theta);
  mirrorOval55(0,0,29,29,'#c7944c',2);mirrorGem55(0,0,26,lit?'#54c6ef':'#99b5dc');
  poly([[17,-8],[36,0],[17,8]],'#ffcb59');g.restore();
  lit=lit&&!turn;
 }
 mirrorOval55(22520,1175,27,27,'#d89e4d',4);
 mirrorGem55(22520,1175,21,lit?'#fff6b0':'#76b7dd');
 if(lit){
  g.fillStyle='#558eb4';g.fillRect(22492,1147,56,31);
  for(const u of [22502,22538])mirrorLine55(u,1148,u,1177,'#fff0bf',4);
  if(!mirrorFlag55('galleryChest95')){
   mirrorOval55(22520,1146,28,12,'#d6faff');
   mirrorOval55(22520,1146,28,12,'#daae64',3);
   mirrorGem55(22520,1116+4*Math.sin(time*3),10,'#ffc555');
  }
  g.strokeStyle='#efbb63';g.lineWidth=4;g.strokeRect(22492,1147,56,31);
  mirrorLine55(22492,1147,22548,mirrorFlag55('galleryChest95')?1123:1147,'#ffe8a1',9);
  mirrorGem55(22520,1154,10,'#fff');
 }
}
