// ================= v5.7.0 预览55 · 第五章《镜海回廊》手绘贴图 × 实时天空之镜倒影渲染引擎 =================
// 采用真实手绘 WebP 远景、满月、汉白玉雕花拱门与彩绘玫瑰花窗贴图 + 单次 GPU drawImage 批绘，兼顾唯美画质与丝滑 60fps！

const CH5_ART=(()=>{
 const load=p=>{const im=new Image();im.decoding='async';im.src=p;return im};
 return {
  sky: load('assets/img/ch5/sky.webp'),
  moon:load('assets/img/ch5/moon.webp'),
  arch:load('assets/img/ch5/arch.webp'),
  rose:load('assets/img/ch5/rose.webp')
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
 // 预烘焙彩虹丁达尔斜射光束（单次 drawImage 取代每帧 3 次渐变路径，帧率飞跃！）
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
 return {
  pearl:makeGlow(64,'rgba(235,255,255,.90)','rgba(130,232,255,.30)','rgba(90,190,230,0)'),
  gold:makeGlow(64,'rgba(255,244,200,.92)','rgba(255,205,120,.30)','rgba(255,170,80,0)'),
  rose:makeGlow(64,'rgba(255,214,236,.85)','rgba(220,148,238,.25)','rgba(170,110,220,0)'),
  aurora:makeGlow(72,'rgba(140,255,232,.75)','rgba(136,162,255,.22)','rgba(90,100,220,0)'),
  godRay:makeGodRay()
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
 const under=Math.max(0,Math.min(1,(py-520)/180));
 const dome=Math.max(0,Math.min(1,(-120-py)/240));
 const black=Math.max(0,Math.min(1,(px-11350)/900))*(1-under)*(1-dome);
 const dawn=M55?M55.dawnBlend:0;
 return {under,dome,black,dawn};
}

// ==============================================================================
// 1. 手绘天空之镜全景、水彩满月、极光绸带与潜镜银海穹顶（稳定视差，跳跃绝不抖动！）
// ==============================================================================
function mirrorEnv55(view,h){
 if(!M55)return;
 const {under,dome,black,dawn}=mirrorRegionWeights55();
 const wy=mirrorWaterY55()-camY;
 const hz=Math.max(70,Math.min(h-50,wy));

 // A. 手绘远景全景天幕（sky.webp 的 50% 高度正好是发光水天线，精准贴合 hz，支持无缝镜像循环平移！）
 if(under<.72&&ch5Ok('sky')){
  const img=CH5_ART.sky;
  const drawH=Math.max(h*1.12,760);
  const drawW=drawH*(img.naturalWidth/img.naturalHeight);
  const topY=hz-drawH*.50; // 50% 地平线精准咬合镜海平面！
  const scroll=(cam*.065)%(drawW*2);
  g.save();
  // 先铺极深星夜底，防高穹仰望时露出顶边
  g.fillStyle=dome>.4?'#1a1738':black>.4?'#040712':'#0b142a';
  g.fillRect(0,0,view,h);
  const startX=-scroll-drawW;
  for(let i=0;i<4;i++){
   const x=startX+i*drawW;
   if(x>view+20||x+drawW<-20)continue;
   if(i%2===1){
    // 偶次镜像翻贴实现 100% 无接缝水彩云海全景！
    g.save();g.translate(x+drawW,topY);g.scale(-1,1);
    g.drawImage(img,0,0,drawW,drawH);g.restore();
   }else{
    g.drawImage(img,x,topY,drawW,drawH);
   }
  }
  // 随四重区域自然调色（玫瑰霞穹 / 极夜黑镜 / 粉金黎明）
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
  // 潜镜深殿（里世界）深海蓝银天幕
  const sky=g.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#173252');sky.addColorStop(.18,'#0a1a34');sky.addColorStop(.6,'#061124');sky.addColorStop(1,'#030814');
  g.fillStyle=sky;g.fillRect(0,0,view,h);
 }

 // B. 轻盈闪烁星尘（极轻 0.08x 垂直视差，跳跃绝不跟着乱蹦！）
 g.save();
 const starBaseY=-(camY*.08);
 for(let i=0;i<44;i++){
  const sx=((i*241.3-cam*(.035+(i%3)*.012))%(view+60)+view+60)%(view+60)-30;
  const sy=((i*79.1+starBaseY)%(Math.max(160,under>.5?h:hz-20))+Math.max(160,under>.5?h:hz-20))%Math.max(160,under>.5?h:hz-20);
  const tw=.35+.65*Math.sin(time*(1.3+(i%4)*.35)+i*2.1)**2;
  const r=i%7===0?1.8:1.1;
  g.globalAlpha=tw*(black>.4?.92:.68);
  g.fillStyle=i%6===0?'#ffeab8':'#dff8ff';
  g.fillRect(sx-r*.5,sy-r*.5,r,r);
 }
 g.restore();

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

 // D. 标志性奇观：手绘水彩巨型满月（上实下虚合圆，仅 2 次 GPU drawImage！）
 if(under<.6&&dome<.72&&ch5Ok('moon')){
  const moonX=view*.50-Math.sin(cam*.00022)*view*.10;
  const moonS=340; // 宏伟精美的巨月尺寸！
  const moonY=hz-moonS*.06;
  const ma=(1-under)*(1-dome*.75)*(1-black*.22);
  g.save();
  // 上半手绘实月
  g.save();g.beginPath();g.rect(0,0,view,hz+2);g.clip();
  g.globalCompositeOperation='screen';
  g.globalAlpha=ma*.96;
  g.drawImage(CH5_ART.moon,moonX-moonS/2,moonY-moonS/2,moonS,moonS);
  g.restore();
  // 下半水中柔和倒影月（单次翻转 + 轻柔水平波纹）
  g.save();g.beginPath();g.rect(0,hz,view,h-hz);g.clip();
  g.globalCompositeOperation='screen';
  g.globalAlpha=ma*.52;
  g.translate(moonX+Math.sin(time*1.6)*2.5,2*hz-moonY);
  g.scale(1.03,-.94);
  g.drawImage(CH5_ART.moon,-moonS/2,-moonS/2,moonS,moonS);
  g.restore();
  g.restore();
 }

 // E. 潜镜深殿（里世界）：头顶波动的液态银海天花板 + 倒悬远景石柱
 if(under>.15){
  g.save();g.globalAlpha=under;
  const ceilY=Math.max(26,Math.min(156,640-camY));
  const cg=g.createLinearGradient(0,0,0,ceilY+46);
  cg.addColorStop(0,'rgba(195,244,255,.52)');cg.addColorStop(.5,'rgba(116,204,232,.24)');cg.addColorStop(1,'rgba(10,24,48,0)');
  g.fillStyle=cg;g.fillRect(0,0,view,ceilY+46);
  g.strokeStyle='rgba(220,252,255,.78)';g.lineWidth=2.2;
  g.beginPath();
  for(let x=0;x<=view+32;x+=32){
   const y=ceilY+Math.sin(x*.018+time*2.2)*4.5;
   if(x===0)g.moveTo(x,y);else g.lineTo(x,y);
  }
  g.stroke();
  if(ch5Ok('arch')){
   const stride=340,off=((cam*.20)%stride+stride)%stride;
   g.globalAlpha=under*.26;
   for(let x=-off-stride;x<view+stride;x+=stride){
    g.save();g.translate(x+110,ceilY);g.scale(1,-1);
    g.drawImage(CH5_ART.arch,-110,-240,220,240);
    g.restore();
   }
  }
  g.restore();
 }

 // F. 珍珠白发光水天线（天空之镜灵魂）
 if(under<.65&&dome<.75){
  g.save();
  g.globalAlpha=(1-under)*(1-dome*.8);
  g.strokeStyle=black>.5?'rgba(185,242,255,.65)':'rgba(255,255,255,.92)';
  g.lineWidth=2;g.beginPath();g.moveTo(0,hz);g.lineTo(view,hz);g.stroke();
  g.restore();
 }
}

// ==============================================================================
// 2. 中景唯美手绘建筑：雕花汉白玉拱门 + 彩绘玫瑰花窗 + 彩虹丁达尔光束（全 GPU 贴图 60fps！）
// ==============================================================================
function mirrorBackdrop55(view,h){
 if(!M55)return;
 const wy=mirrorWaterY55();

 // A. 手绘经典汉白玉雕花拱廊（自带科林斯柱头、金缮裂纹、悬吊金莲灯！单次 drawImage 正倒各一）
 if(ch5Ok('arch')&&camY<620&&camY+h>-380){
  const aw=268,ah=312;
  for(let i=0;i<30;i++){
   const ax=180+i*540;
   if(ax+aw<cam-80||ax>cam+view+80)continue;
   const darkArea=ax>11700;
   const topY=wy-ah+10;
   g.save();
   g.globalAlpha=darkArea?.54:.92;
   g.drawImage(CH5_ART.arch,ax,topY,aw,ah);
   // 柔和金莲灯光晕
   g.save();g.globalCompositeOperation='lighter';
   g.globalAlpha=(darkArea?.32:.48)+.14*Math.sin(time*2.4+i);
   g.drawImage(MC55.gold,ax+aw*.5-42,topY+ah*.30-42,84,84);
   g.restore();
   // 水下对称拱门倒影（1 次翻贴，极速 60fps！）
   g.save();
   g.globalAlpha=darkArea?.20:.30;
   g.translate(0,2*wy);g.scale(1,-1);
   g.drawImage(CH5_ART.arch,ax,topY,aw,ah);
   g.restore();
   g.restore();
  }
 }

 // B. 手绘碎裂彩绘玫瑰花窗 + 预烘焙彩虹丁达尔光束（琉璃钟顶 / 玫瑰花窗天桥 / 观潮镜台）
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
  // 预烘焙彩虹丁达尔光柱（单次 GPU drawImage！）
  g.save();
  g.globalCompositeOperation='lighter';
  g.translate(rx,ry);g.rotate(-rw.ang);
  g.drawImage(MC55.godRay,-120*rw.s,10,240*rw.s,520);
  g.restore();
  // 手绘碎裂彩绘玫瑰花窗
  if(ch5Ok('rose')){
   g.save();g.translate(rx,ry);g.rotate(Math.sin(time*.22+idx)*.07);
   g.globalCompositeOperation='screen';
   g.globalAlpha=.94;
   g.drawImage(CH5_ART.rose,-sz/2,-sz/2,sz,sz);
   g.restore();
  }
 }

 // C. 潜镜深殿 / 逆流月渊（y > 540）：倒悬手绘雕花石拱 + 逆流银瀑
 if(camY+h>560){
  if(ch5Ok('arch')){
   for(let i=0;i<16;i++){
    const ux=2150+i*520;
    if(ux+260<cam-80||ux-60>cam+view+80)continue;
    g.save();g.globalAlpha=.42;
    g.translate(ux+130,640);g.scale(1,-1);
    g.drawImage(CH5_ART.arch,-130,-290,260,290);
    g.restore();
   }
  }
  // 逆流银瀑（x=2180, y=640..1080）
  if(2320>cam&&2060<cam+view){
   g.save();
   const wg=g.createLinearGradient(2180,1080,2180,640);
   wg.addColorStop(0,'rgba(165,244,255,.35)');wg.addColorStop(.5,'rgba(220,252,255,.55)');wg.addColorStop(1,'rgba(150,235,255,.15)');
   g.fillStyle=wg;g.fillRect(2135,640,92,440);
   g.strokeStyle='rgba(240,255,255,.72)';g.lineWidth=2;
   for(let j=0;j<6;j++){
    const sx=2144+j*15,off=(time*140+j*70)%440;
    g.beginPath();g.moveTo(sx,1080-off);g.lineTo(sx,Math.max(640,1080-off-68));g.stroke();
   }
   g.restore();
  }
 }
}

// ==============================================================================
// 3. 六种唯美建筑材质平台绘制（浅滩石板与深水断口边界清晰分明，绝不误踩掉坑！）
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
  const gr=g.createLinearGradient(b.x,b.y,b.x+b.w,b.y+b.h);
  gr.addColorStop(0,'rgba(248,210,236,.84)');gr.addColorStop(.5,'rgba(196,238,255,.82)');gr.addColorStop(1,'rgba(255,234,186,.84)');
  g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
  g.fillStyle='rgba(255,255,255,.78)';g.fillRect(b.x,b.y,b.w,3);
  g.strokeStyle='#e8c488';g.lineWidth=1.8;g.strokeRect(b.x+.5,b.y+.5,b.w-1,b.h-1);
 }else if(b.skin==='obsidian'){
  if(b.shallow){
   // 无垠黑镜浅水海面：通透留出倒影 + 清晰可辨的极光踏石缘线与端点石墩（一眼看清哪里可落脚！）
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
  const gr=g.createLinearGradient(b.x,b.y,b.x,b.y+Math.min(b.h,90));
  gr.addColorStop(0,'#2e5478');gr.addColorStop(.22,'#162c4a');gr.addColorStop(1,'#091428');
  g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
  g.fillStyle='#cef6ff';g.fillRect(b.x,b.y,b.w,3);
  g.fillStyle='rgba(155,232,255,.24)';
  for(let sx=b.x+16;sx<b.x+b.w-16;sx+=44)g.fillRect(sx,b.y+9,24,2);
 }else{
  if(b.shallow){
   // 天空之镜浅滩玉石步道：既完全通透让下方无限镜海倒影纤毫毕现，又用精致水下汉白玉条石与两端立石标出清晰落脚边界（绝不误踩断口！）
   const wg=g.createLinearGradient(0,b.y,0,b.y+22);
   wg.addColorStop(0,'rgba(244,254,255,.72)');wg.addColorStop(.45,'rgba(176,226,246,.34)');wg.addColorStop(1,'rgba(36,74,110,0)');
   g.fillStyle=wg;g.fillRect(b.x,b.y,b.w,22);
   // 清晰玉白可踏石面顶缘 + 雕饰砖缝
   g.fillStyle='#ffffff';g.fillRect(b.x,b.y,b.w,3.5);
   g.fillStyle='rgba(205,238,252,.55)';g.fillRect(b.x,b.y+3.5,b.w,4.5);
   g.fillStyle='rgba(92,138,172,.45)';
   for(let sx=b.x+32;sx<b.x+b.w-20;sx+=72)g.fillRect(sx,b.y+3,1.6,7);
   // 左右断口玉石界碑（每段浅滩的边缘都有精致矮石墩，视觉一眼区分“安全玉道”与“深水断崖”！）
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
// 4. 世界层核心奇观：实时镜海倒影、水中藏真阶梯、星灯、月井、棱镜光路、双面镜厅与 Boss
// ==============================================================================
function mirrorWorld55(view,h){
 if(!M55)return;
 const wy=mirrorWaterY55();

 // --- A. 实时镜海倒影层（天空之镜灵魂！倒映隐藏阶梯、星屑、Boss 与玩家本体！） ---
 if(wy<camY+h+60&&camY<620){
  g.save();
  g.beginPath();g.rect(cam-40,wy,view+80,Math.max(120,camY+h-wy+60));g.clip();
  const wg=g.createLinearGradient(0,wy,0,wy+240);
  wg.addColorStop(0,'rgba(195,244,255,.16)');wg.addColorStop(.45,'rgba(36,84,124,.12)');wg.addColorStop(1,'rgba(8,20,42,.30)');
  g.fillStyle=wg;g.fillRect(cam-40,wy,view+80,300);

  g.save();
  g.translate(0,2*wy);g.scale(1,-1);

  // 1) 「水中藏真」隐形阶梯在水面倒影里闪闪发光！
  for(const b of platforms){
   if(!b.reflectTruth55||b.y>wy+10||b.x+b.w<cam-60||b.x>cam+view+60)continue;
   const pulse=.70+.30*Math.sin(time*3.2+b.x*.02);
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=b.revealed?.42:.90*pulse;
   g.fillStyle='#9ef4ff';g.fillRect(b.x,b.y,b.w,b.h);
   g.strokeStyle='#ffffff';g.lineWidth=2.2;g.strokeRect(b.x,b.y,b.w,b.h);
   for(let sx=b.x+16;sx<b.x+b.w-10;sx+=22){g.fillStyle='rgba(255,255,255,.65)';g.fillRect(sx,b.y+3,2,b.h-6)}
   g.restore();
  }

  // 2) 星屑倒影
  g.globalAlpha=.46;
  for(const s of collect){
   if(s.got||s.y>wy||s.x<cam-30||s.x>cam+view+30)continue;
   const yy=s.y+Math.sin(time*3+s.x)*6;
   poly([[s.x,yy-10],[s.x+8,yy],[s.x,yy+10],[s.x-8,yy]],'#ffe6a4');
  }

  // 3) 玩家实时倒影（含 4 位主角造型与挥剑刀光！）
  if(player&&player.y+player.h<=wy+14){
   g.save();g.globalAlpha=.58;
   try{hero28Draw(player);hero28Slash(player);}catch(e){}
   g.restore();
  }

  // 4) Boss 实时倒影
  if(M55.boss&&M55.boss.alive&&M55.boss.x>cam-240&&M55.boss.x<cam+view+240&&typeof mirrorDrawBossBody55==='function'){
   g.save();g.globalAlpha=.56;
   mirrorDrawBossBody55(M55.boss,true);
   g.restore();
  }
  g.restore();

  // 轻盈水波水平反光条纹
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

 // --- B. 潜镜里世界的「水中藏真」阶梯微光提示 ---
 if(camY+h>560){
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
 for(const lp of M55_LAMPS){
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
 for(const w of M55_WELLS){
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

 // --- E. 潜镜倒影镇海碑 (5600,1180) & 镜影圣坛 (9120,1140) ---
 if(5720>cam&&5480<cam+view&&camY+h>920){
  const on=mirrorFlag55('underObelisk');
  g.save();g.fillStyle=on?'#cfefff':'#395776';
  poly([[5600,1040],[5624,1080],[5618,1180],[5582,1180],[5576,1080]],g.fillStyle);
  g.strokeStyle=on?'#ffe9a8':'#88b8d6';g.lineWidth=2;g.stroke();
  if(on){g.globalCompositeOperation='lighter';g.drawImage(MC55.pearl,5540,1010,120,120)}
  g.restore();
 }
 if(9260>cam&&8980<cam+view&&camY+h>900){
  const got=mirrorFlag55('mirrorEcho');
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.65+.25*Math.sin(time*2.6);
  g.drawImage(got?MC55.pearl:MC55.rose,9045,980,150,150);
  g.globalCompositeOperation='source-over';
  g.strokeStyle='#ffe4a2';g.lineWidth=2.4;g.beginPath();g.arc(9120,1060,36,0,Math.PI*2);g.stroke();
  g.save();g.translate(9120,1060);g.rotate(time*.9);
  g.strokeStyle='#aef4ff';g.lineWidth=2;g.strokeRect(-22,-22,44,44);g.restore();
  g.fillStyle='#f4fdff';g.font='600 12px system-ui';g.textAlign='center';
  g.fillText(got?'镜影圣坛 · 已习得「镜影步」':'镜影圣坛 · 按 R 领悟「镜影步」',9120,1004);
  g.restore();
 }

 // --- F. 机制、原创敌人与三阶段 Boss ---
 if(typeof mirrorDrawMechanics55==='function')mirrorDrawMechanics55(view,h);
 if(typeof mirrorDrawEnemies55==='function')mirrorDrawEnemies55(view,h);
 if(typeof mirrorDrawBoss55==='function')mirrorDrawBoss55(view,h);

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
// 5. 前景氛围层：逆流星雨、破镜水银转场、镜影步图标与诗意区名横幅
// ==============================================================================
function mirrorFront55(view,h){
 if(!M55)return;
 const {under}=mirrorRegionWeights55();

 if(under>.12){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=under*.60;
  g.strokeStyle='#ccf8ff';g.lineWidth=1.5;
  for(let i=0;i<30;i++){
   const sx=((i*113.3-cam*.6)%(view+40)+view+40)%(view+40)-20;
   const sy=h-(((time*(55+(i%4)*18)+i*63)%(h+60))-30);
   g.beginPath();g.moveTo(sx,sy);g.lineTo(sx,sy+14+(i%3)*6);g.stroke();
  }
  g.restore();
 }

 if(M55.diveAnim>0){
  const k=1-M55.diveAnim,flash=Math.sin(k*Math.PI);
  g.save();
  g.fillStyle=`rgba(195,244,255,${(flash*.72).toFixed(3)})`;g.fillRect(0,0,view,h);
  g.strokeStyle=`rgba(255,255,255,${(flash*.92).toFixed(3)})`;g.lineWidth=3;
  for(let r=0;r<3;r++){g.beginPath();g.arc(view/2,h/2,30+(k*view*.85)+r*44,0,Math.PI*2);g.stroke()}
  g.restore();
 }

 if(mirrorFlag55('mirrorEcho')){
  const active=!!M55.echo,ready=M55.echoCD<=0;
  g.save();
  const bx=18,by=h-56;
  g.fillStyle=active?'rgba(34,76,108,.86)':'rgba(12,26,48,.76)';
  g.strokeStyle=active?'#ffe49e':ready?'#9cf2ff':'#4b6a88';g.lineWidth=1.6;
  g.beginPath();g.roundRect(bx,by,138,34,12);g.fill();g.stroke();
  g.fillStyle=active?'#fff1c2':ready?'#e4fbff':'#89a8c4';
  g.font='600 12px system-ui';g.textAlign='left';
  g.fillText(active?'✦ 镜影换位 · E':ready?'✧ 镜影步 · E':'✧ 冷却中…',bx+14,by+21);
  g.restore();
 }

 if(M55.zoneBanner&&M55.zoneBanner.t>0){
  const t=M55.zoneBanner.t,a=Math.min(1,t/.6,Math.max(0,(4.2-t)/.45));
  g.save();g.globalAlpha=Math.max(0,Math.min(1,a));g.textAlign='center';
  g.fillStyle='#f4fdff';
  g.font='500 26px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif';
  g.fillText(M55.zoneBanner.name,view/2,126);
  g.fillStyle='#bfe8ff';g.font='12px system-ui';
  g.fillText(M55.zoneBanner.sub,view/2,148);
  g.strokeStyle='rgba(210,248,255,.55)';g.lineWidth=1;
  g.beginPath();g.moveTo(view/2-110,134);g.lineTo(view/2+110,134);g.stroke();
  g.restore();
 }
}
