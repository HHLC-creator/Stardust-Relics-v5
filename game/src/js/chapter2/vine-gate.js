// ===== v5.6.0 开发预览54《巨树与孢林》· 模块 2：藤蔓封印墙手动开启仪式与暗幕遮蔽 =====
// 1) 转动引流轮后，x=2730 的藤蔓封印墙不会自动消失，而是转入「水脉松动」状态（青金脉动 + 枝叶微颤）。
// 2) 未开启前，藤蔓墙右侧整片孢子林（x >= 2742, y: -2550..-1040）被浓密深暗树冠叶幕完全遮蔽，看不见内部构造。
// 3) 玩家回到树干中庭东侧（x≈2560..2730, y≈-1280）按 R 亲手拨开：
//    播放定制有机音效 vine_open.mp3 + 1.95s 双股藤蔓上下抽离动画 + 落叶孢尘四散 + 暗叶幕自左向右平滑揭开，露出整片立体孢子林！

const VG54_WALL={x:2730,y:-2450,w:26,h:1290};
const VG54_VEIL={x0:2742,x1:7420,y0:-2620,y1:-420};

const VG54={
 anim:0,       // >0 表示正在播放 1.95s 抽离与揭幕仪式
 dur:1.95,
 rootAnim:0,   // >0 表示正在播放 1.85s 地下古树入口「拨开重重藤蔓密林」仪式
 rootDur:1.85,
 leaves:[],    // 抽离时四散飞舞的叶片与孢光
 peekApplied:0 // 轻柔镜头右移预览偏移量
};

function vg54SpawnRootLeaves(count=42){
 for(let i=0;i<count;i++){
  const dir=i%2?1:-1;
  VG54.leaves.push({
   x:930+(Math.random()-.5)*140,
   y:555+(Math.random()-.5)*95,
   vx:dir*(55+Math.random()*165),
   vy:-115-Math.random()*120,
   rot:Math.random()*6.28,
   vrot:(Math.random()-.5)*8,
   life:1.1+Math.random()*1.1,
   max:2.2,
   r:4.5+Math.random()*5,
   gold:i%4===0
  });
 }
}

function vg54SpawnLeaves(count=38){
 for(let i=0;i<count;i++){
  VG54.leaves.push({
   x:VG54_WALL.x+10+(Math.random()-.5)*28,
   y:-1520+(Math.random()-.5)*620,
   vx:40+Math.random()*190*(Math.random()<.28?-1:1),
   vy:-80+Math.random()*150,
   rot:Math.random()*6.28,
   vrot:(Math.random()-.5)*7,
   life:1.1+Math.random()*1.1,
   max:2.2,
   r:4+Math.random()*5,
   gold:i%5===0
  });
 }
}

function vg54OpenWall(){
 if(forestState.vineWallOpened54)return;
 forestState.vineWallOpened54=true;
 VG54.anim=VG54.dur;
 VG54.peekApplied=0;
 vg54SpawnLeaves(44);
 forestApplySeal();
 // 清掉旧系统 w37 的重复退场动画，改由本模块精致双段抽离接管
 if(typeof W37_GONE!=='undefined'){
  for(let i=W37_GONE.length-1;i>=0;i--)if(W37_GONE[i].seal==='windLift')W37_GONE.splice(i,1);
 }
 if(typeof sfx==='function')sfx('vine_open');
 if(typeof shake!=='undefined')shake=Math.max(shake,5.5);
 burst(VG54_WALL.x+13,-1340,'#a8ffe0',28);
 burst(VG54_WALL.x+13,-1480,'#ffe7a8',20);
 forestWrite();
 forestToast('藤蔓缓缓抽离——幽暗树幕散开，辽阔的「立体孢子林」在前方展开！',6.2);
 forestGuideUpdate447();
}

// 1) 挂入 forestInit：复位局部动画状态
{
 const origInitVG54=forestInit;
 forestInit=function(){
  origInitVG54();
  VG54.anim=0;
  VG54.leaves=[];
  VG54.peekApplied=0;
 };
}

// 2) 挂入 forestTick 与 forestInteract：靠近松动藤蔓墙时提示按 R 手动开启
{
 const origTickVG54=forestTick;
 forestTick=function(dt){
  origTickVG54(dt);
  if(level!==1||!player)return;

  // 仪式动画与飞叶更新
  if(VG54.rootAnim>0){
   VG54.rootAnim=Math.max(0,VG54.rootAnim-dt);
   if(VG54.rootAnim>VG54.rootDur*.35&&Math.random()<.45)vg54SpawnRootLeaves(2);
  }
  if(VG54.anim>0){
   VG54.anim=Math.max(0,VG54.anim-dt);
   const k=1-VG54.anim/VG54.dur;
   // 0.35s~1.90s 轻柔右望预览孢子林（仅微调相机，不抢操作权）
   const targetPeek=k>.22?Math.sin(Math.min(1,(k-.22)/.78)*Math.PI)*135:0;
   const delta=targetPeek-VG54.peekApplied;
   cam=Math.max(0,Math.min(Math.max(0,WORLD-W/scale),cam+delta));
   VG54.peekApplied=targetPeek;
   if(VG54.anim===0)VG54.peekApplied=0;
   if(k<.65&&Math.random()<.45)vg54SpawnLeaves(2);
  }
  for(let i=VG54.leaves.length-1;i>=0;i--){
   const lf=VG54.leaves[i];
   lf.life-=dt;
   if(lf.life<=0){VG54.leaves.splice(i,1);continue}
   lf.x+=lf.vx*dt;lf.y+=lf.vy*dt;
   lf.vx*=.97;lf.vy+=95*dt;lf.rot+=lf.vrot*dt;
  }

  // 检测是否靠近藤蔓封印墙（树干中庭东缘 x=2550..2745, y=-1680..-1220）
  if(!forestState.vineWallOpened54&&!forestBattle&&player.on){
   const cx=player.x+player.w/2,feet=player.y+player.h;
   if(cx>=2540&&cx<=2745&&feet>=-1680&&feet<=-1220){
    if(forestState.windLift){
     forestTarget={kind:'vine-gate54',label:'拨开松动的藤蔓封印墙 · 揭示立体孢子林'};
     const visible=playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused;
     forestAction.classList.toggle('hide',!visible);
     forestAction.textContent=forestTarget.label+' · R';
    }
   }
  }
 };

 const origInteractVG54=forestInteract;
 forestInteract=function(){
  if(level===1&&playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused&&!forestBattle){
   forestTick(0);
   if(forestTarget?.kind==='vine-gate54'){
    vg54OpenWall();
    return;
   }
  }
  return origInteractVG54();
 };
 forestAction.onclick=forestInteract;

 // 挂入 forestRootInteract454：首次拨开地下古树入口时播放「重重藤蔓密林向两侧分开」的完整仪式与定制音效！
 if(typeof forestRootInteract454==='function'){
  const origRootInt54=forestRootInteract454;
  forestRootInteract454=function(t){
   const wasClosed=t?.node==='entry'&&!forestState.rootDoor454;
   const ret=origRootInt54(t);
   if(wasClosed&&forestState.rootDoor454){
    VG54.rootAnim=VG54.rootDur;
    vg54SpawnRootLeaves(44);
    if(typeof sfx==='function')sfx('vine_open');
    if(typeof shake!=='undefined')shake=Math.max(shake,5);
    burst(930,595,'#a8ffe0',34);
    burst(930,575,'#7da99d',22);
    burst(930,565,'#ffe8a6',16);
    forestToast('碎石与盘根轰然崩落！林瀑倾泻入井——幽深的地下秘境在脚下展开！',5.8);
   }
   return ret;
  };
 }
}

// 3) 覆盖藤蔓封印墙视觉：水脉启动后转青金脉动 + 微颤提示；抽离期间播放上下对开藤蔓动画
{
 const origPlatVG54=forestDrawPlatform;
 forestDrawPlatform=function(b){
  if(b.seal==='windLift'&&!forestState.vineWallOpened54){
   const loosened=Boolean(forestState.windLift);
   const jitter=loosened?Math.sin(time*11)*1.4:0;
   const box=loosened?{...b,x:b.x+jitter}:b;
   if(typeof w37Roots==='function'){
    w37Roots(box,{strands:4,width:18,rune:loosened?'court':'windLift',grow:1});
   }else{
    origPlatVG54(b);
   }
   // 若水脉已松动，叠加柔和青金色脉动藤光，明确传达「可亲手拨开」
   if(loosened){
    g.save();
    const p=.55+.45*Math.sin(time*4.2);
    const gr=g.createLinearGradient(b.x-28,0,b.x+b.w+28,0);
    gr.addColorStop(0,'rgba(120,255,220,0)');
    gr.addColorStop(.5,`rgba(155,255,225,${(.28*p).toFixed(3)})`);
    gr.addColorStop(1,'rgba(120,255,220,0)');
    g.fillStyle=gr;g.fillRect(b.x-28,b.y,b.w+56,b.h);
    if(typeof w37Label==='function'){
     w37Label(b,'水脉松动 · 按 R 亲手拨开藤蔓墙','#b6ffe6');
    }
    g.restore();
   }else if(typeof w37Label==='function'){
    w37Label(b,'藤蔓封印墙 · 先向上转动古树引流轮','#e6dcff');
   }
   return;
  }
  return origPlatVG54(b);
 };
}

// 4) 绘制抽离中的双段藤蔓 + 四散叶片 + 右侧完全遮蔽暗幕（画在 sc22ForestFront 顶层，彻底遮住右侧地形/敌人/星屑）
function vg54DrawVeilAndRetract(view,h){
 if(level!==1)return;
 const closed=!forestState.vineWallOpened54;
 const opening=VG54.anim>0;
 if(!closed&&!opening&&!VG54.leaves.length)return;

 g.save();
 g.translate(-cam,-camY);

 // A. 浓密树冠叶幕遮蔽（关闭时完全遮住 x >= 2742；开启时平滑向右推开！）
 if(closed||opening){
  const k=opening?1-VG54.anim/VG54.dur:0;
  // 缓动展开：前 0.25s 蓄力微颤，随后平滑扫开整片孢子林
  const sweep=opening?Math.pow(Math.max(0,(k-.12)/.88),1.45):0;
  const veilLeft=VG54_VEIL.x0+sweep*(VG54_VEIL.x1-VG54_VEIL.x0);
  const veilRight=Math.max(VG54_VEIL.x1,cam+view+240);
  const veilAlpha=opening?Math.max(0,1-Math.max(0,(k-.72)/.28)):1;

  if(veilRight>veilLeft&&veilAlpha>.01&&veilLeft<cam+view+120&&VG54_VEIL.y1>camY-60&&VG54_VEIL.y0<camY+h+60){
   g.save();
   g.globalAlpha=veilAlpha;
   // 主体不透明暗林幕（彻底挡住后方地形、花苞、星屑和敌人；左缘柔化过渡无硬竖线）
   const bg=g.createLinearGradient(veilLeft-24,0,veilLeft+90,0);
   bg.addColorStop(0,'rgba(4,16,22,0)');
   bg.addColorStop(.38,'rgba(3,13,19,.95)');
   bg.addColorStop(.75,'rgba(2,10,16,1)');
   bg.addColorStop(1,'rgba(2,10,16,1)');
   g.fillStyle=bg;
   g.fillRect(veilLeft-24,VG54_VEIL.y0,veilRight-(veilLeft-24),VG54_VEIL.y1-VG54_VEIL.y0);

   // 边缘有机树叶剪影（三排错落叶冠，自然融入森林边界，彻底消除笔直竖切感）
   if(typeof sc22Img==='function'&&typeof sc22Ok==='function'&&sc22Ok('leaves0')){
    for(let yy=VG54_VEIL.y0+60;yy<VG54_VEIL.y1-20;yy+=138){
     const sway=Math.sin(time*1.1+yy*.02)*6;
     const li=Math.abs(Math.floor(yy/138))%3;
     g.save();
     g.globalAlpha=veilAlpha*.92;
     sc22Img('leaves'+li,veilLeft-10+sway,yy,.70,.4,.5);
     sc22Img('leaves'+((li+2)%3),veilLeft+48-sway*.6,yy+48,.82,.4,.5);
     sc22Img('leaves'+((li+1)%3),veilLeft+125+sway*.4,yy+18,.88,.4,.5);
     g.restore();
    }
   }
   g.restore();
  }
 }

 // B. 藤蔓抽离动画（上下对开缩进树冠与树干）
 if(opening&&typeof w37Roots==='function'){
  const k=1-VG54.anim/VG54.dur;
  const openEase=1-Math.pow(1-Math.min(1,k/.78),3);
  const splitY=-1410;
  const gap=openEase*660;
  // 上段藤蔓向上抽离
  const topH=Math.max(0,(splitY-gap)-VG54_WALL.y);
  if(topH>12){
   w37Roots({x:VG54_WALL.x,y:VG54_WALL.y,w:VG54_WALL.w,h:topH},{strands:4,width:18,rune:'court',grow:1});
  }
  // 下段藤蔓向下抽离
  const botY=splitY+gap;
  const botH=Math.max(0,(VG54_WALL.y+VG54_WALL.h)-botY);
  if(botH>12){
   w37Roots({x:VG54_WALL.x,y:botY,w:VG54_WALL.w,h:botH},{strands:4,width:18,rune:'court',grow:1});
  }
  // 中心揭幕光缝
  if(k<.68){
   const a=Math.sin(Math.min(1,k/.68)*Math.PI)*.72;
   const gl=g.createRadialGradient(VG54_WALL.x+13,splitY,4,VG54_WALL.x+13,splitY,140+openEase*160);
   gl.addColorStop(0,`rgba(200,255,235,${a.toFixed(3)})`);
   gl.addColorStop(.5,`rgba(110,235,215,${(a*.4).toFixed(3)})`);
   gl.addColorStop(1,'rgba(40,150,150,0)');
   g.fillStyle=gl;g.beginPath();g.arc(VG54_WALL.x+13,splitY,140+openEase*160,0,7);g.fill();
  }
 }

 // C. 飞舞落叶与星尘
 for(const lf of VG54.leaves){
  g.save();
  g.globalAlpha=Math.max(0,Math.min(1,lf.life/lf.max*1.4));
  g.translate(lf.x,lf.y);g.rotate(lf.rot);
  g.fillStyle=lf.gold?'#ffe89e':'#6ad8b4';
  g.beginPath();g.ellipse(0,0,lf.r,lf.r*.45,0,0,7);g.fill();
  g.restore();
 }

 g.restore();
}

// 5) v5.9.4 预览67：林瀑下「碎石苔岩与盘根封井」（瀑布冲刷碎石渗水诱发向下探索；挥剑或按 R 击碎后向两侧崩开，瀑布直贯地底！）
function vg54DrawRootThicket(view,h){
 if(level!==1)return;
 const closed=!forestState.rootDoor454;
 const opening=VG54.rootAnim>0;
 if(cam>1260||cam+view<640||camY>780||camY+h<320)return;

 g.save();
 g.translate(-cam,-camY);
 const cx=930,yFloor=610;
 const k=opening?1-VG54.rootAnim/VG54.rootDur:0;
 const easePart=1-Math.pow(1-Math.min(1,k/.78),3);
 const part=closed?0:opening?easePart:1;

 // 辅助：绘制带湿润苔盖与柔渐变质感的森林苔岩碎石块
 const drawMossBoulder=(bx,by,rx,ry,rot,shade=0)=>{
  g.save();g.translate(bx,by);g.rotate(rot);
  const bg=g.createLinearGradient(0,-ry,0,ry);
  bg.addColorStop(0,shade?'#396966':'#2d585a');
  bg.addColorStop(.55,shade?'#1f4144':'#19353a');
  bg.addColorStop(1,'#0c1e24');
  g.fillStyle=bg;
  g.beginPath();
  g.moveTo(-rx*.92,ry*.28);
  g.quadraticCurveTo(-rx,-ry*.45,-rx*.28,-ry*.95);
  g.quadraticCurveTo(rx*.35,-ry*1.04,rx*.88,-ry*.36);
  g.quadraticCurveTo(rx*1.02,ry*.46,rx*.42,ry*.88);
  g.quadraticCurveTo(-rx*.25,ry*.96,-rx*.92,ry*.28);
  g.closePath();g.fill();
  // 顶缘湿润苍翠苔盖与水光反光
  g.fillStyle=shade?'#4f9176':'#3d7b67';
  g.beginPath();g.ellipse(-rx*.06,-ry*.66,rx*.62,ry*.28,-.08,0,7);g.fill();
  g.strokeStyle='rgba(176,246,232,.42)';g.lineWidth=1.4;
  g.beginPath();g.arc(-rx*.08,-ry*.58,rx*.46,Math.PI*1.12,Math.PI*1.78);g.stroke();
  g.restore();
 };

 // A. 门扉开启后：清透地下竖井水雾 + 左右崩裂苔岩门框（中央 x=860..1000 彻底敞开供瀑布直落）
 if(!closed){
  const mistA=opening?Math.min(1,k*1.6):1;
  g.save();g.globalAlpha=mistA;
  const shaft=g.createLinearGradient(cx,yFloor-85,cx,yFloor+40);
  shaft.addColorStop(0,'rgba(128,244,226,0)');
  shaft.addColorStop(.55,'rgba(86,216,204,.18)');
  shaft.addColorStop(1,'rgba(128,255,236,.34)');
  g.fillStyle=shaft;g.fillRect(cx-64,yFloor-85,128,125);
  // 左右护井古根拱
  if(typeof sc22Limb==='function'){
   sc22Limb(()=>{g.moveTo(844,yFloor+10);g.bezierCurveTo(826,yFloor-46,844,yFloor-92,876,yFloor-108)},13,1);
   sc22Limb(()=>{g.moveTo(1016,yFloor+10);g.bezierCurveTo(1034,yFloor-46,1016,yFloor-92,984,yFloor-108)},13,-1);
  }
  // 崩落在井口两侧的残余苔石
  drawMossBoulder(834,yFloor-8,26,18,-.18,1);
  drawMossBoulder(1026,yFloor-9,28,19,.22,0);
  drawMossBoulder(812,yFloor+2,16,11,-.3,0);
  drawMossBoulder(1048,yFloor+2,17,11,.28,1);
  for(let i=0;i<6;i++){
   const u=(time*.56+i*.17)%1;
   g.globalAlpha=mistA*Math.sin(u*Math.PI)*.76;
   g.fillStyle='#c4fff4';
   g.beginPath();g.arc(cx-40+i*16+Math.sin(time*2.2+i)*5,yFloor+10-u*86,2.2,0,7);g.fill();
  }
  g.restore();
 }

 // B. 关闭与碎裂飞散中的「碎石苔岩与盘根封井」
 if(closed||opening){
  const alpha=closed?1:Math.max(0,1-Math.max(0,(k-.22)/.55));
  if(alpha>.02){
   g.save();g.globalAlpha=alpha;
   // 井口暗影裂缝底托（清晰暗示石堆下方是空的！）
   const pit=g.createRadialGradient(cx,yFloor-2,8,cx,yFloor-2,78);
   pit.addColorStop(0,'rgba(2,14,19,.95)');
   pit.addColorStop(.7,'rgba(6,28,34,.78)');
   pit.addColorStop(1,'rgba(6,28,34,0)');
   g.fillStyle=pit;g.beginPath();g.ellipse(cx,yFloor-2,78,24,0,0,7);g.fill();

   // 5 块错落堆叠的裂纹苔岩碎石（开启时向左右上崩散）
   const spread=part*98, lift=Math.sin(Math.min(1,part)*Math.PI)*36;
   drawMossBoulder(cx-44-spread*.85,yFloor-12-lift*.5,30,22,-.22-part*.5,0);
   drawMossBoulder(cx+44+spread*.85,yFloor-13-lift*.5,31,22,.24+part*.5,1);
   drawMossBoulder(cx-16-spread*.55,yFloor-28-lift*.9,28,20,-.12-part*.7,1);
   drawMossBoulder(cx+20+spread*.55,yFloor-26-lift*.85,26,19,.18+part*.7,0);
   drawMossBoulder(cx+spread*.1,yFloor-14-lift*1.1,32,20,.04+part*.4,1);

   // 缠绕在碎石上的湿润古树盘根
   if(typeof sc22Limb==='function'){
    sc22Limb(()=>{g.moveTo(cx-68-spread*.4,yFloor+6);g.bezierCurveTo(cx-36-spread*.4,yFloor-38-lift*.5,cx-8-spread*.3,yFloor-44-lift*.6,cx+12+spread*.3,yFloor-8)},8,1);
    sc22Limb(()=>{g.moveTo(cx+68+spread*.4,yFloor+6);g.bezierCurveTo(cx+32+spread*.4,yFloor-40-lift*.5,cx+2+spread*.3,yFloor-36-lift*.5,cx-18-spread*.3,yFloor-6)},7,-1);
   }

   // 石缝中渗入地底的幽蓝水光裂隙（一眼看出瀑布正往碎石底下漏！）
   if(closed){
    const pulse=.62+.38*Math.sin(time*3.2);
    g.save();g.globalCompositeOperation='lighter';
    const gl=g.createRadialGradient(cx,yFloor-14,3,cx,yFloor-14,56);
    gl.addColorStop(0,`rgba(155,255,238,${(.56*pulse).toFixed(3)})`);
    gl.addColorStop(1,'rgba(40,160,170,0)');
    g.fillStyle=gl;g.beginPath();g.arc(cx,yFloor-14,56,0,7);g.fill();
    g.strokeStyle=`rgba(198,255,244,${(.78*pulse).toFixed(3)})`;g.lineWidth=2.1;
    g.beginPath();
    g.moveTo(cx-16,yFloor-22);g.lineTo(cx-6,yFloor-8);g.lineTo(cx-12,yFloor+12);
    g.moveTo(cx+4,yFloor-30);g.lineTo(cx+10,yFloor-10);g.lineTo(cx+6,yFloor+14);
    g.moveTo(cx+26,yFloor-18);g.lineTo(cx+20,yFloor-2);g.lineTo(cx+24,yFloor+10);
    g.stroke();
    // 顺石缝下渗的发光水滴
    for(let i=0;i<5;i++){
     const u=(time*1.35+i*.21)%1;
     const dx=[-14,-4,6,16,24][i];
     g.fillStyle=`rgba(205,255,248,${((1-u)*.85).toFixed(3)})`;
     g.beginPath();g.arc(cx+dx,yFloor-16+u*44,1.9,0,7);g.fill();
    }
    g.restore();
   }
   g.restore();
  }
 }

 // 外侧轻柔装饰叶簇（让苔岩自然融入森林，无生硬切边）
 if(typeof sc22Img==='function'&&typeof sc22Ok==='function'&&sc22Ok('leaves0')){
  g.save();g.globalAlpha=.86;
  sc22Img('leaves1',cx-76-part*22,yFloor-18,.26,.5,.55);
  sc22Img('leaves0',cx+78+part*22,yFloor-18,.26,.5,.55);
  g.restore();
 }

 // 关闭态：东向引路萤火 + 清晰胶囊提示；开启态：林瀑深井提示
 if(closed){
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<7;i++){
   const u=(time*.24+i/7)%1;
   const fx=540+u*365+Math.sin(time*2.5+i*2.1)*12;
   const fy=yFloor-28-Math.sin(u*Math.PI)*34+Math.cos(time*2.1+i)*9;
   const fa=Math.sin(u*Math.PI)*(.55+.35*Math.sin(time*4+i));
   g.globalAlpha=fa;
   g.fillStyle=i%2?'#ffeaa2':'#a4ffe8';
   g.beginPath();g.arc(fx,fy,2.5,0,7);g.fill();
   g.globalAlpha=fa*.30;
   g.beginPath();g.arc(fx,fy,8,0,7);g.fill();
  }
  g.restore();
  if(typeof forestPillLabel65==='function'){
   forestPillLabel65('林瀑碎石封井 · 挥剑或按 R 击碎探入地底',cx,yFloor-84,cx,yFloor,'#d8fff2',300,200);
  }
 }else if(!forestState.rootBloom454&&typeof forestPillLabel65==='function'){
  forestPillLabel65('林瀑深井 · ↓ 顺瀑探访地下枯树庭',cx,yFloor-84,cx,yFloor,'#e8ffd8',250,180);
 }
 g.restore();
}

{
 const origFrontVG54=sc22ForestFront;
 sc22ForestFront=function(view,h){
  origFrontVG54(view,h);
  vg54DrawVeilAndRetract(view,h);
  vg54DrawRootThicket(view,h);
 };
}
