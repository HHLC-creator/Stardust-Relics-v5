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
    burst(930,595,'#a8ffe0',32);
    burst(930,565,'#ffe8a6',18);
    forestToast('重重藤蔓向两侧缓缓拨开——幽深潮湿的地下古树通道在脚下显现！',5.5);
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

// 5) 地下古树入口「重重藤蔓密林」精绘与向两侧拨开仪式（取代原本几条单薄土色小弯线！）
function vg54DrawRootThicket(view,h){
 if(level!==1)return;
 const closed=!forestState.rootDoor454;
 const opening=VG54.rootAnim>0;
 if(cam>1200||cam+view<700||camY>780||camY+h<400)return;

 g.save();
 g.translate(-cam,-camY);
 const cx=930,yFloor=610;
 const k=opening?1-VG54.rootAnim/VG54.rootDur:0;
 const easePart=1-Math.pow(1-Math.min(1,k/.82),3);
 const part=closed?0:opening?easePart:1;

 // A. 门扉开启后：雕饰感古树根拱口 + 上浮幽蓝地底水雾 + 清晰可见的地下通道（中央 x=860..1000 彻底敞开）
 if(!closed){
  const mistA=opening?Math.min(1,k*1.6):1;
  g.save();
  g.globalAlpha=mistA;
  // 幽深地下竖井光晕
  const shaft=g.createLinearGradient(cx,yFloor-85,cx,yFloor+36);
  shaft.addColorStop(0,'rgba(128,244,226,0)');
  shaft.addColorStop(.55,'rgba(86,216,204,.20)');
  shaft.addColorStop(1,'rgba(128,255,236,.38)');
  g.fillStyle=shaft;g.fillRect(cx-64,yFloor-85,128,121);
  const mist=g.createRadialGradient(cx,yFloor+14,8,cx,yFloor+14,108);
  mist.addColorStop(0,'rgba(148,255,238,.36)');
  mist.addColorStop(.55,'rgba(36,138,142,.16)');
  mist.addColorStop(1,'rgba(10,36,42,0)');
  g.fillStyle=mist;g.beginPath();g.ellipse(cx,yFloor+10,108,42,0,0,7);g.fill();
  // 左右盘根古拱柱（稳稳让开中央入口）
  if(typeof sc22Limb==='function'){
   sc22Limb(()=>{g.moveTo(844,yFloor+10);g.bezierCurveTo(824,yFloor-56,850,yFloor-116,892,yFloor-128)},16,1);
   sc22Limb(()=>{g.moveTo(1016,yFloor+10);g.bezierCurveTo(1036,yFloor-56,1010,yFloor-116,968,yFloor-128)},16,-1);
  }
  // 向上袅袅升起的地底光雾粒子
  for(let i=0;i<6;i++){
   const u=(time*.52+i*.17)%1;
   g.globalAlpha=mistA*Math.sin(u*Math.PI)*.76;
   g.fillStyle='#c4fff4';
   g.beginPath();g.arc(cx-44+i*17.5+Math.sin(time*2.2+i)*5,yFloor+10-u*92,2.4,0,7);g.fill();
  }
  g.restore();
 }

 // B. 重重藤蔓密林幕帘：关闭时严密交织成拱形幽林；开启时向左右大开 118px，停留在拱门外侧成为拨开后的绿意门框！
 g.save();
 // 关闭时中央暗洞底影（暗示密藤后另有幽深洞天）
 if(closed||opening){
  const shadeA=closed?1:Math.max(0,1-easePart*1.35);
  if(shadeA>.02){
   g.globalAlpha=shadeA;
   const shade=g.createRadialGradient(cx,yFloor-46,12,cx,yFloor-46,118);
   shade.addColorStop(0,'rgba(2,12,17,.94)');
   shade.addColorStop(.65,'rgba(5,22,26,.72)');
   shade.addColorStop(1,'rgba(5,22,26,0)');
   g.fillStyle=shade;g.beginPath();g.ellipse(cx,yFloor-46,112,76,0,0,7);g.fill();
  }
 }

 // 中央细密交错封藤（只存在于关闭态与拉开前半段，拉开即向两侧收拢淡去，保证通道敞亮）
 if(closed||opening){
  const innerA=closed?1:Math.max(0,1-Math.max(0,(k-.28)/.46));
  if(innerA>.02){
   g.save();
   g.globalAlpha=innerA;
   for(const side of [-1,1]){
    const sway=Math.sin(time*1.7+side)*2.5;
    g.save();
    g.translate(cx+side*part*86,yFloor-6);
    g.rotate(side*part*.28);
    if(typeof sc22Limb==='function'){
     sc22Limb(()=>{g.moveTo(side*6,12);g.bezierCurveTo(side*-14,-28,side*22,-72,side*-8,-118+sway)},11,side);
     sc22Limb(()=>{g.moveTo(side*28,14);g.bezierCurveTo(side*4,-36,side*38,-78,side*10,-124-sway)},9,-side);
    }
    // 细长垂叶藤丝
    g.strokeStyle='rgba(76,170,138,.78)';g.lineWidth=2.4;
    for(let i=0;i<3;i++){
     const x0=side*(10+i*18);
     g.beginPath();g.moveTo(x0,-112+i*8);g.quadraticCurveTo(x0+side*12+sway,-56,x0-side*6,8);g.stroke();
    }
    g.restore();
   }
   g.restore();
  }
 }

 // 外层左右双翼密林藤簇：关闭时紧抱中央，拨开后稳稳分开至拱门外侧（x≈810 与 x≈1050），留出 140px 宽阔清晰入口！
 g.globalAlpha=1;
 for(const side of [-1,1]){
  const shift=side*(28+part*92);
  const rot=side*part*.24;
  g.save();
  g.translate(cx+shift,yFloor-4);
  g.rotate(rot);
  if(typeof sc22Limb==='function'){
   sc22Limb(()=>{g.moveTo(side*8,12);g.bezierCurveTo(side*32,-38,side*-2,-84,side*36,-132)},14,side);
   sc22Limb(()=>{g.moveTo(side*36,14);g.bezierCurveTo(side*54,-32,side*24,-74,side*64,-116)},11,-side);
  }
  if(typeof sc22Img==='function'&&typeof sc22Ok==='function'&&sc22Ok('leaves0')){
   sc22Img('leaves'+(side>0?0:1),side*22,-32,.34,.5,.55);
   sc22Img('leaves2',side*42,-78,.36,.5,.55);
   sc22Img('leaves'+(side>0?1:0),side*14,-104,.30,.5,.55);
  }
  g.restore();
 }

 // 关闭态缝隙微光、东向引路萤火与指引胶囊
 if(closed){
  const p=.55+.45*Math.sin(time*2.8);
  const gl=g.createRadialGradient(cx,yFloor-22,2,cx,yFloor-22,68);
  gl.addColorStop(0,`rgba(155,255,235,${(.55*p).toFixed(3)})`);
  gl.addColorStop(1,'rgba(40,150,160,0)');
  g.fillStyle=gl;g.beginPath();g.arc(cx,yFloor-22,68,0,7);g.fill();
  // 东向轻柔游曳的引路萤火（吸引玩家好奇探访入口最东端的地下古树秘境）
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<7;i++){
   const u=(time*.24+i/7)%1;
   const fx=540+u*370+Math.sin(time*2.5+i*2.1)*12;
   const fy=yFloor-26-Math.sin(u*Math.PI)*34+Math.cos(time*2.1+i)*9;
   const fa=Math.sin(u*Math.PI)*(.55+.35*Math.sin(time*4+i));
   g.globalAlpha=fa;
   g.fillStyle=i%2?'#ffeaa2':'#a4ffe8';
   g.beginPath();g.arc(fx,fy,2.6,0,7);g.fill();
   g.globalAlpha=fa*.32;
   g.beginPath();g.arc(fx,fy,8.5,0,7);g.fill();
  }
  g.restore();
  if(typeof forestPillLabel65==='function'){
   forestPillLabel65('古藤密林 · 地下传出水声 · R 拨开',cx,yFloor-142,cx,yFloor,'#d8fff2',290,190);
  }
 }else if(!forestState.rootBloom454&&typeof forestPillLabel65==='function'){
  forestPillLabel65('落根门廊 · ↓ 探访地下枯树庭',cx,yFloor-142,cx,yFloor,'#e8ffd8',250,180);
 }
 g.restore();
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
