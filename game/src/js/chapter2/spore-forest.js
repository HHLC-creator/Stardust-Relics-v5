// ===== v5.6.0 开发预览54《巨树与孢林》· 模块 3：立体三层孢子林 =====
// 位于藤蔓封印墙后方（x: 2780..4590, y: -1950..-1120），以《丝之歌·猎者小径》式的立体枝径与生态节奏打造三层连通孢林：
// - 中层 · 孢林主径（y ≈ -1400..-1625）：跨跃可跳越的矮荆棘路障 + 扎根断木的荧光花苞下劈连跳 + 孢林树心安全休整台 + 桥尾星脉孢冠碑。
// - 下层 · 幽苔溪谷（y ≈ -1180..-1350）：从 crown1 或树心台均可进入的替代探索路线，含矮荆棘跨栏、扎实地面敌人与「古林孢泉」（唤醒永久孢子上升气流 + 粉弹跳菇直冲桥尾！）。
// - 上层 · 穹冠密枝（y ≈ -1740..-1880）：从树心台下劈升空花苞直达的高技巧立体树冠，西探「穹冠露珠碑」获 +140 ✦星屑与入口气流捷径，中段借完全无遮挡的「穹冠捷藤（x=3742）」直登树冠钟台！

const SF54_BUDS_DEF=[
 // 中层断沟 1（扎根于断沟弯木 y=-1434）
 {id:'bud1',x:3455,y:-1550,rx:30,ry:24,stemY:-1434,lean:-10},
 {id:'bud2',x:3615,y:-1600,rx:30,ry:24,stemY:-1434,lean:12},
 // 中层断沟 2（分高段节奏，无挡头垂藤！）
 {id:'bud3',x:4045,y:-1555,rx:30,ry:24,stemY:-1434,lean:-8},
 {id:'bud4',x:4310,y:-1575,rx:30,ry:24,stemY:-1434,lean:10},
 // 上层起跳花苞（扎根于孢林树心台 sporeHub y=-1520）
 {id:'budUp1',x:3845,y:-1655,rx:30,ry:24,stemY:-1520,lean:0},
 // 上层西冠飞跃花苞（扎根于高枝根弧 y=-1680）
 {id:'budSky1',x:3280,y:-1795,rx:30,ry:24,stemY:-1680,lean:-8}
];

// 有机荆棘危险区：
// - kind:'pit'：断木桥底凹槽内缠绕的深苔翠绿荆棘床（紧连两端断木）
// - kind:'hurdle'：矮拱形地面荆棘路障（高仅 28px，明快跨栏跳越，绝不挡头！）
const SF54_THORNS=[
 {id:'pit1',kind:'pit',x:3345,y:-1454,w:385,h:32,respawn:[3260,-1570]},
 {id:'pit2',kind:'pit',x:3965,y:-1454,w:405,h:32,respawn:[3840,-1570]},
 // 三处地面矮荆棘路障（每处均牢牢长在实心平台表面，高度仅 28px，单跳轻松越过！）
 {id:'hurdle_mid1',kind:'hurdle',x:3172,y:-1548,w:42,h:28,respawn:[3085,-1570]},
 {id:'hurdle_low1',kind:'hurdle',x:3425,y:-1208,w:40,h:28,respawn:[3325,-1230]},
 {id:'hurdle_low2',kind:'hurdle',x:3805,y:-1208,w:40,h:28,respawn:[3735,-1230]}
];

const SF54_SHRINE={x:4480,y:-1520};       // 中层桥尾：星脉孢冠碑（+120✦ & 永久藤桥捷径）
const SF54_SPRING={x:4270,y:-1240};       // 下层溪谷：古林孢泉（+100✦ & 永久孢子上升气流直冲桥尾）
const SF54_CANOPY_SHRINE={x:3010,y:-1835};// 上层西冠：穹冠露珠碑（+140✦ & 入口气流捷径）

const SF54={
 buds:[],
 spores:[],
 chain:0,
 chainT:0,
 chainX:0,
 chainY:0,
 thornCool:0,
 shrinePulse:0,
 springPulse:0,
 canopyPulse:0
};

function sf54SpawnSpores(x,y,count=16,goldBias=false){
 for(let i=0;i<count;i++){
  const a=Math.PI*.9+Math.random()*Math.PI*1.2;
  const sp=55+Math.random()*145;
  SF54.spores.push({
   x:x+(Math.random()-.5)*26,
   y:y+(Math.random()-.5)*12,
   vx:Math.cos(a)*sp,
   vy:Math.sin(a)*sp-42,
   life:.55+Math.random()*.55,
   max:1.1,
   r:2+Math.random()*2.6,
   gold:goldBias?(i%2===0):(i%4===0)
  });
 }
}

function sf54SyncDynamicWorld(){
 // 1) 中层断桥荧光藤桥捷径（星脉孢冠碑或敲响林光钟后常驻）
 const bridgeOpen=Boolean(forestState?.sporeTrial53||forestState?.crownBell);
 for(const [id,x,y,w,h] of [['crownBridge1_53',3335,-1520,405,20],['crownBridge2_53',3955,-1520,425,20]]){
  const idx=platforms.findIndex(b=>b.id===id);
  if(bridgeOpen&&idx<0)platforms.push({id,x,y,w,h,forest:true,specialShortcut08:true,twig22:true,glowBridge53:true});
  else if(!bridgeOpen&&idx>=0)platforms.splice(idx,1);
 }

 // 2) 下层幽苔溪谷 -> 入口回跳粉菇（永远存在，防软锁！）
 if(!bouncePads.some(p=>p.id==='sf54_lowReturnMush')){
  bouncePads.push({id:'sf54_lowReturnMush',x:2900,y:-1240,w:46,pulse:0,power21:890,mush21:true});
 }

 // 3) 下层「古林孢泉」唤醒后：在桥尾东侧完全无遮挡的露天通道（x=4550..4670）开启跳跃升空孢子气流（不再放强制弹跳菇，按住跳跃键才上升！）
 const springOn=Boolean(forestState?.lowSpring54);
 bouncePads=bouncePads.filter(p=>p.id!=='sf54_springMush'&&p.id!=='sf54_canopyMush');
 const zIdx=windZones.findIndex(z=>z.id==='sf54_springWind');
 if(springOn&&zIdx<0){
  windZones.push({id:'sf54_springWind',x:4550,y:-1635,w:122,h:400,spore21:true,jumpLift54:true});
 }else if(!springOn&&zIdx>=0){
  windZones.splice(zIdx,1);
 }

 // 4) 上层「穹冠露珠碑」唤醒后：把旧台 oldCrownPerch 移离风道（2600..2785），在 crown1 开启纯露天跳跃升空孢子气流（按住跳跃才上升！）
 const canopyOn=Boolean(forestState?.canopyShrine54);
 const ocp=platforms.find(b=>b.id==='oldCrownPerch');
 if(ocp){ocp.x=2600;ocp.w=185;ocp.specialShortcut08=true;ocp.twig22=true;}
 const cIdx=windZones.findIndex(z=>z.id==='sf54_canopyWind');
 if(canopyOn&&cIdx<0){
  windZones.push({id:'sf54_canopyWind',x:2805,y:-1885,w:96,h:485,spore21:true,jumpLift54:true});
 }else if(!canopyOn&&cIdx>=0){
  windZones.splice(cIdx,1);
 }

 // 5) 上层无遮挡「穹冠捷藤」（x=3742，避开 crown 左缘 x=3790 与 canopyWest 右缘 x=3680，100% 畅通直上钟台！）
 if(!FOREST_VINES45.some(v=>v.id==='canopy-short-vine')){
  FOREST_VINES45.push({
   id:'canopy-short-vine',
   x:3742,top:-2035,bottom:-1755,
   name:'穹冠捷藤',
   exit:{x:3835,y:-2000}
  });
 }
}

function sf54BounceBud(b,p,isPogo){
 if(b.cool>0)return false;
 b.cool=.15;
 b.squash=1;
 b.glow=1;
 sf54SpawnSpores(b.x,b.y-b.ry*.3,isPogo?18:7,isPogo);
 if(isPogo){
  pogoBounce24(p,b.x,b.y-b.ry*.35);
  p.vy=-620;
  SF54.chain=SF54.chainT>0?SF54.chain+1:1;
  SF54.chainT=2.5;
  SF54.chainX=b.x;
  SF54.chainY=b.y-b.ry-24;
 }else{
  p.vy=-330;p.on=false;
  if(typeof coyote!=='undefined')coyote=0;
  if(typeof sfx==='function')sfx('bounce');
  burst(b.x,b.y-b.ry*.3,'#a8fff0',6);
 }
 return true;
}

function sf54CheckPogoHit(p,box){
 if(level!==1||!p||p.on)return false;
 for(const b of SF54.buds){
  if(b.cool>0)continue;
  const padX=b.rx+16,padY=b.ry+16;
  if(b.x+padX>box.x&&b.x-padX<box.x+box.w&&b.y+padY>box.y&&b.y-padY<box.y+box.h){
   return sf54BounceBud(b,p,true);
  }
 }
 return false;
}

function sf54HitThorn(p,th){
 if(SF54.thornCool>0||p.inv>0){
  if(th.ea59&&th.kind==='pit')ea59Reset(p,th.respawn);
  return;
 }
 SF54.thornCool=.9;
 p.inv=1.1;
 p.hp=Math.max(1,p.hp-1);
 if(typeof sfx==='function')sfx('hurt');
 if(typeof shake!=='undefined')shake=Math.max(shake,6);
 burst(p.x+p.w/2,p.y+p.h/2,'#7ef5b4',18);
 hpEl.textContent=growthHpText30();
 if(th.ea59&&th.kind==='pit'){
  ea59Reset(p,th.respawn);
  forestToast('已回到本段落脚点 · 下劈花苞可再次冲刺',2);
 }else if(th.kind==='wall'){
  p.dash=0;p.vx=th.left?-270:270;p.vy=-360;p.on=false;p.dashReady=true;
  forestToast('贴近嫩枝，避开侧壁的翠棘。',2);
 }else if(th.kind==='pit'){
  p.x=th.respawn[0];p.y=th.respawn[1];
  p.vx=0;p.vy=0;p.on=false;p.dash=0;
  SF54.chain=0;
  forestToast('跌入荆棘断沟！已回到本段安全桥台，善用下劈花苞复位与冲刺！',2.6);
 }else{
  // 矮荆棘路障：轻柔弹开而非强行传送，手感更爽快自然！
  const pushDir=(p.x+p.w/2)<(th.x+th.w/2)?-1:1;
  p.vx=pushDir*240;p.vy=-380;p.on=false;
  forestToast('碰到了矮荆棘路障 · 跳跃即可轻盈越过！',2.2);
 }
}

// 1) 挂入 forestInit：搭建三层立体孢子林所有实心/枝条平台与分布星屑
{
 const origInitSF54=forestInit;
 forestInit=function(){
  origInitSF54();
  // 重塑原 crown2 (3010..4540, y=-1520) 为中层 3 段主桥 + 分高段树枝
  const c2=platforms.find(b=>b.id==='crown2');
  if(c2){c2.x=3010;c2.w=325;} // sporeEntry: 3010..3335
  const addP=(id,x,y,w,h,twig=false)=>{
   if(!platforms.some(b=>b.id===id))platforms.push({id,x,y,w,h,forest:true,specialShortcut08:twig,twig22:twig});
  };
  // 中层 · 孢林主径
  addP('crown2_mid',3740,-1520,215,32,false);     // 孢林树心休整台（3740..3955）
  addP('sf54_midPerch',4130,-1625,115,24,true);   // 中层高枝踏板（4130..4245）
  addP('crown2_end',4380,-1520,165,32,false);     // 桥尾孢冠碑台（4380..4545，东侧 x>=4550 留出畅通无顶盖上升气流井！）

  // 下层 · 幽苔溪谷（y=-1180..-1350）
  addP('sf54_lowEntry',2860,-1240,350,32,false);  // 溪谷西入口（含回跳粉菇）
  addP('sf54_lowCreek1',3280,-1180,330,32,false); // 幽苔溪段 1（矮荆棘 + 巡逻甲虫）
  addP('sf54_lowDropStep',3690,-1350,130,24,true);// 树心台 ↔ 溪谷双向枝阶
  addP('sf54_lowCreek2',3695,-1180,350,32,false); // 幽苔溪段 2（矮荆棘 + 扎实地面孢子花）
  addP('sf54_lowSanctum',4130,-1240,550,32,false);// 古林孢泉秘台（延展至 4680 托住东侧露天弹跳菇与上升气流！）

  // 上层 · 穹冠密枝（y=-1760..-1835）
  addP('sf54_canopyWest',3410,-1760,270,28,false); // 西冠主枝（右侧 x=3742 接穹冠捷藤直登钟台）
  addP('sf54_canopyVista',2910,-1835,260,30,false);// 穹冠露珠碑台（俯瞰藤蔓墙）
  addP('sf54_canopyEast',3945,-1785,220,28,false); // 东冠眺望枝（俯瞰断沟 2）

  // 移除旧孤立尖刺（x=3400, y=-1542 原本在断沟上空）
  spikes=spikes.filter(sp=>!(Math.abs(sp.x-3400)<25&&Math.abs(sp.y+1542)<25));

  // 将原 crown2 上 3 枚星屑自然挂在中层花苞跳跃弧线上
  const arcMap={'3320:-1690':[3455,-1630],'3540:-1810':[3615,-1680],'3760:-1930':[4185,-1680]};
  for(const s of collect){
   const m=arcMap[s.saveKey452];
   if(m){s.x=m[0];s.y=m[1]}
  }

  // 下层溪谷与上层穹冠专属星屑
  const bonusStars=[
   ['sf54_low1',3445,-1265],
   ['sf54_low2',3825,-1265],
   ['sf54_low3',4315,-1310],
   ['sf54_sky1',3280,-1875],
   ['sf54_sky2',4055,-1845]
  ];
  let savedGot=new Set();
  try{
   const raw=localStorage.getItem(FOREST_SAVE);
   if(raw){
    const d=JSON.parse(raw);
    if(Array.isArray(d?.collected))savedGot=new Set(d.collected);
   }
  }catch{}
  for(const [k,x,y] of bonusStars){
   if(!collect.some(s=>s.saveKey452===k)){
    collect.push({x,y,saveKey452:k,got:savedGot.has(k)});
   }
  }
  if(typeof total!=='undefined')total=collect.length;
  score=collect.filter(s=>s.got).length;

  SF54.buds=SF54_BUDS_DEF.map((b,i)=>({...b,squash:0,glow:0,phase:i*1.15,cool:0}));
  SF54.spores=[];
  SF54.chain=0;SF54.chainT=0;SF54.thornCool=0;
  SF54.shrinePulse=0;SF54.springPulse=0;SF54.canopyPulse=0;
  sf54SyncDynamicWorld();
 };
}

// 2) 挂入 pogoStart24 与 pogoTick24
{
 const origPogoStartSF54=pogoStart24;
 pogoStart24=function(p){
  origPogoStartSF54(p);
  if(level===1&&POGO24.t>0&&!POGO24.done)sf54CheckPogoHit(p,pogoBox24(p));
 };
 const origPogoTickSF54=pogoTick24;
 pogoTick24=function(dt){
  origPogoTickSF54(dt);
  if(level===1&&POGO24.t>0&&!POGO24.done&&player)sf54CheckPogoHit(player,pogoBox24(player));
 };
}

// 3) 挂入 forestTick 与 forestInteract
{
 const origTickSF54=forestTick;
 forestTick=function(dt){
  origTickSF54(dt);
  if(level!==1||!player)return;
  const p=player,cx=p.x+p.w/2,feet=p.y+p.h;

  if(SF54.thornCool>0)SF54.thornCool=Math.max(0,SF54.thornCool-dt);
  if(SF54.shrinePulse>0)SF54.shrinePulse=Math.max(0,SF54.shrinePulse-dt);
  if(SF54.springPulse>0)SF54.springPulse=Math.max(0,SF54.springPulse-dt);
  if(SF54.canopyPulse>0)SF54.canopyPulse=Math.max(0,SF54.canopyPulse-dt);

  if(forestState.crownBell&&!platforms.some(b=>b.id==='crownBridge1_53'))sf54SyncDynamicWorld();

  // 预览54 两道孢子上升气流：仅在玩家「按住跳跃（K）」或跳入风柱时才优雅乘风上升，平时路过绝不强行吸起！
  if(p.dash<=0&&typeof input==='function'&&input('jump')){
   for(const z of windZones){
    if(z.jumpLift54&&p.x+p.w>z.x&&p.x<z.x+z.w&&p.y+p.h>z.y&&p.y<z.y+z.h){
     p.on=false;
     p.vy=Math.max(-520,p.vy-1150*dt);
    }
   }
  }

  // 有机荆棘判定（冲刺期间可优雅无伤掠过矮荆棘路障！）
  const dashActive=p.dash>0;
  for(const th of SF54_THORNS){
   if(th.kind==='hurdle'&&dashActive)continue;
   // 隐巢内的玩家处在上层棘床背面；回风柱出口位于两床之外。
   if(th.ea59&&ea59Nest&&th.kind==='pit'&&th.y<=-865)continue;
   if(p.x+p.w-4>th.x&&p.x+4<th.x+th.w&&p.y+p.h-3>th.y&&p.y+4<th.y+th.h){
    sf54HitThorn(p,th);
    break;
   }
  }

  // 荧光花苞回弹 & 轻踩微弹
  if(p.on&&SF54.chain>0)SF54.chain=0;
  if(SF54.chainT>0)SF54.chainT=Math.max(0,SF54.chainT-dt);
  for(const b of SF54.buds){
   if(b.cool>0)b.cool=Math.max(0,b.cool-dt);
   if(b.squash>0)b.squash=Math.max(0,b.squash-dt*2.8);
   if(b.glow>0)b.glow=Math.max(0,b.glow-dt*2.0);
   if(!p.on&&p.vy>60&&Math.abs(cx-b.x)<b.rx+4&&feet>=b.y-b.ry-4&&feet<=b.y+6){
    sf54BounceBud(b,p,false);
   }
  }

  for(let i=SF54.spores.length-1;i>=0;i--){
   const s=SF54.spores[i];
   s.life-=dt;
   if(s.life<=0){SF54.spores.splice(i,1);continue}
   s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=.95;s.vy=s.vy*.95-16*dt;
  }

  // 互动目标：中层星脉孢冠碑、下层古林孢泉、上层穹冠露珠碑
  if(!forestTarget&&!forestBattle&&p.on){
   if(Math.abs(cx-SF54_SHRINE.x)<56&&Math.abs(feet-SF54_SHRINE.y)<28){
    forestTarget={kind:'crown-shrine53',label:forestState.sporeTrial53?'星脉孢冠碑 · 荧光藤桥已连通':'唤醒星脉孢冠碑 · 展开藤桥捷径并领 +30 ✦星屑'};
   }else if(Math.abs(cx-SF54_SPRING.x)<58&&Math.abs(feet-SF54_SPRING.y)<28){
    forestTarget={kind:'sf54-spring',label:forestState.lowSpring54?'古林孢泉 · 涌泉气流已开启':'唤醒古林孢泉 · 开启直通桥尾的上升气流并领 +25 ✦星屑'};
   }else if(Math.abs(cx-SF54_CANOPY_SHRINE.x)<56&&Math.abs(feet-SF54_CANOPY_SHRINE.y)<28){
    forestTarget={kind:'sf54-canopy',label:forestState.canopyShrine54?'穹冠露珠碑 · 上层捷径已开启':'收取穹冠星露 · 领 +35 ✦星屑并开启入口气流'};
   }
   if(forestTarget){
    const visible=playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused;
    forestAction.classList.toggle('hide',!visible);
    forestAction.textContent=forestTarget.label+' · R';
   }
  }
 };

 const origInteractSF54=forestInteract;
 forestInteract=function(){
  if(level===1&&playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused&&!forestBattle){
   forestTick(0);
   const t=forestTarget;
   if(t?.kind==='crown-shrine53'){
    if(!forestState.sporeTrial53){
     forestState.sporeTrial53=true;
     SF54.shrinePulse=2.2;
     if(typeof g30ChangeDust==='function')g30ChangeDust(30);
     if(player){player.hp=growthMaxHp30();hpEl.textContent=growthHpText30()}
     if(typeof sfx==='function')sfx('lamp');
     burst(SF54_SHRINE.x,SF54_SHRINE.y-36,'#a8fff0',36);
     sf54SpawnSpores(SF54_SHRINE.x,SF54_SHRINE.y-38,32,true);
     sf54SyncDynamicWorld();
     forestWrite();
     forestToast('星脉孢冠盛放！获得 +30 ✦星屑与满生命，断桥间已长出荧光藤桥捷径！',6);
    }else{
     SF54.shrinePulse=1.1;
     sf54SpawnSpores(SF54_SHRINE.x,SF54_SHRINE.y-36,14,true);
     forestToast('断桥藤桥已常驻 · 东侧树冠悬藤直通树冠钟台',3.5);
    }
    forestGuideUpdate447();
    return;
   }
   if(t?.kind==='sf54-spring'){
    if(!forestState.lowSpring54){
     forestState.lowSpring54=true;
     SF54.springPulse=2.4;
     if(typeof g30ChangeDust==='function')g30ChangeDust(25);
     if(typeof sfx==='function')sfx('lamp');
     burst(SF54_SPRING.x,SF54_SPRING.y-28,'#a8ffe0',34);
     sf54SpawnSpores(4610,-1340,28,true);
     sf54SyncDynamicWorld();
     forestWrite();
     forestToast('古林孢泉苏醒！获得 +25 ✦星屑，进入右侧气流按住跳跃（K）即可乘风直上桥尾！',6);
    }else{
     SF54.springPulse=1.0;
     forestToast('孢子涌泉已涌动 · 踩右侧粉弹跳菇顺气流可直上桥尾！',3.6);
    }
    forestGuideUpdate447();
    return;
   }
   if(t?.kind==='sf54-canopy'){
    if(!forestState.canopyShrine54){
     forestState.canopyShrine54=true;
     SF54.canopyPulse=2.4;
     if(typeof g30ChangeDust==='function')g30ChangeDust(35);
     if(player){player.hp=growthMaxHp30();hpEl.textContent=growthHpText30()}
     if(typeof sfx==='function')sfx('lamp');
     burst(SF54_CANOPY_SHRINE.x,SF54_CANOPY_SHRINE.y-36,'#fff3b0',38);
     sf54SpawnSpores(SF54_CANOPY_SHRINE.x,SF54_CANOPY_SHRINE.y-34,30,true);
     sf54SyncDynamicWorld();
     forestWrite();
     forestToast('穹冠星露已收录！获得 +35 ✦星屑，入口已升起孢子气流（按住跳跃 K 即可乘风直飞上层）！',6);
    }else{
     SF54.canopyPulse=1.0;
     forestToast('穹冠露珠碑闪耀微光 · 向东可借「穹冠捷藤」直抵树冠钟台！',3.6);
    }
    forestGuideUpdate447();
    return;
   }
  }
  return origInteractSF54();
 };
 forestAction.onclick=forestInteract;
}

// 4) 立体孢子林背景结构（树干拱枝、溪谷水流反光、三层路标）与有机植物绘制
function sf54DrawArchitecture(){
 if(typeof sc22Limb!=='function')return;
 const vw=W/scale,vh=H/scale;
 const vis=(x,y,rw=500,rh=500)=>x+rw>cam&&x-rw<cam+vw&&y+rh>camY&&y-rh<camY+vh;
 if(!vis(3680,-1550,1150,620))return;

 // 支撑上层穹冠西枝与高空花苞的粗壮古树分枝弧（让 budSky1 的花茎有真实生长依托！）
 sc22Limb(()=>{g.moveTo(2820,-1220);g.bezierCurveTo(2980,-1680,3260,-1710,3470,-1748)},28,1);
 sc22Limb(()=>{g.moveTo(4540,-1220);g.bezierCurveTo(4360,-1620,4180,-1720,4060,-1772)},24,-1);
 // 树心台下方的垂根承托
 sc22Limb(()=>{g.moveTo(3760,-1500);g.quadraticCurveTo(3750,-1340,3790,-1180)},22,-1);
 sc22Limb(()=>{g.moveTo(3935,-1500);g.quadraticCurveTo(3945,-1340,3910,-1180)},18,1);
 // 穹冠捷藤（x=3742）顶部挂枝（自然伸自树冠左侧）
 sc22Limb(()=>{g.moveTo(3805,-2000);g.quadraticCurveTo(3770,-2060,3725,-2050)},16,-1);
 if(typeof sc22Img==='function'&&typeof sc22Ok==='function'&&sc22Ok('leaves0')){
  sc22Img('leaves2',3742,-2038,.45,.5,.75);
  sc22Img('leaves1',3280,-1672,.38,.5,.7);
 }

 // 下层幽苔溪谷底部的柔和青蓝浅溪微光（环境叙事：林间水脉在此汇聚）
 if(vis(3680,-1180,950,240)){
  g.save();
  const creek=g.createLinearGradient(0,-1180,0,-1080);
  creek.addColorStop(0,'rgba(72,208,216,.18)');
  creek.addColorStop(.5,'rgba(36,136,162,.28)');
  creek.addColorStop(1,'rgba(8,36,48,0)');
  g.fillStyle=creek;
  g.fillRect(2840,-1165,1720,95);
  // 溪面柔和微光波纹
  g.strokeStyle='rgba(170,255,244,.32)';g.lineWidth=1.5;
  for(let x=2900;x<4480;x+=135){
   const off=Math.sin(time*1.6+x*.02)*10;
   g.beginPath();g.moveTo(x+off,-1145);g.lineTo(x+off+44,-1145);g.stroke();
  }
  g.restore();
 }
}

// 以刺尖为局部 y=0。侧壁旋转整株，包围盒与尖端保持一致。
function sf54DrawThorn(th){
 const wall=th.kind==='wall',arch=th.kind==='hurdle';
 const w=wall?th.h:th.w,h=wall?th.w:th.h,n=Math.ceil(w/(arch?11:17));
 g.save();
 if(wall){
  if(th.left){g.translate(th.x,th.y+th.h);g.rotate(-Math.PI/2)}
  else{g.translate(th.x+th.w,th.y);g.rotate(Math.PI/2)}
 }else g.translate(th.x,th.y);
 if(!arch){
  // 垂须和木质根带在碰撞面下方，顶缘完全留给尖刺。
  g.fillStyle='#102e29';g.beginPath();g.moveTo(0,h-7);
  g.quadraticCurveTo(w*.5,h+26,w,h-7);g.closePath();g.fill();
  g.strokeStyle='#1e5242';g.lineWidth=4;
  g.beginPath();g.moveTo(0,h-6);g.quadraticCurveTo(w*.5,h+18,w,h-6);g.stroke();
  for(let k=13;k<w;k+=36){
   const v=8+Math.sin(k)*6;
   g.fillStyle=k%5?'#285f46':'#438365';g.beginPath();g.ellipse(k,h+3,v,3,.8*Math.sin(k*.1),0,7);g.fill();
  }
 }
 const mist=g.createLinearGradient(0,-10,0,h);
 mist.addColorStop(0,'rgba(42,148,104,0)');mist.addColorStop(1,'rgba(42,148,104,.24)');
 g.fillStyle=mist;g.fillRect(0,-10,w,h+12);
 const bed=t=>arch?h-3-10*Math.sin(t*Math.PI):h-8;
 g.lineCap='round';
 for(const sign of [-1,1]){
  g.beginPath();
  for(let i=0;i<=n*4;i++){
   const t=i/(n*4);
   g.lineTo(w*t,bed(t)+sign*3*Math.sin(t*n*Math.PI));
  }
  g.strokeStyle=sign<0?'#0e2c26':'#1e5242';g.lineWidth=sign<0?9:5;g.stroke();
 }
 // 后排错落暗翠副刺（打破机械等距感，增加荆棘丛纵深层次）
 for(let i=0;i<n;i++){
  const seed=(i*37+Math.round(w))%19;
  const t=(i+.28+(seed%5)*.08)/n;
  if(t<=.02||t>=.98)continue;
  const x=t*w,b=bed(t),r=(w/n)*(.36+(seed%4)*.05);
  const lean=(seed%7-3)*2.6;
  const ty=(arch?9*(1-Math.sin(Math.PI*t)):3)+(seed%5)*1.5;
  g.beginPath();g.moveTo(x-r,b+2);g.quadraticCurveTo(x+lean*.4,b*.52,x+lean,ty);
  g.quadraticCurveTo(x+r*.6,b*.62,x+r,b+2);g.closePath();
  g.fillStyle='#0d2922';g.fill();
  g.strokeStyle='rgba(72,166,118,.55)';g.lineWidth=.9;g.stroke();
 }
 // 前排有机微弯主刺（高低错落、带自然钩尖与清脆亮翠叶脉边，高辨识又不发荧光）
 for(let i=0;i<n;i++){
  const seed=(i*53+Math.round(w*3))%23;
  const t=(i+.5+(seed%5-2)*.05)/n,x=t*w,b=bed(t);
  const r=(w/n)*(.38+(seed%3)*.06);
  const hook=(arch?(t-.5)*9:((seed%9)-4)*1.9);
  const ty=arch?6*(1-Math.sin(Math.PI*t))+(seed%3):((seed%6)*.95);
  g.beginPath();g.moveTo(x-r,b+1);g.quadraticCurveTo(x-hook*.25,b*.48,x+hook,ty);
  g.quadraticCurveTo(x+r*.45+hook*.35,b*.58,x+r,b+1);g.closePath();
  g.fillStyle='#143c30';g.fill();
  g.strokeStyle='#6ad898';g.lineWidth=1.15;g.stroke();
  g.fillStyle='#cef8a4';g.beginPath();g.arc(x+hook,ty+1.2,1.35,0,7);g.fill();
  if(seed%5===0&&!arch){
   g.fillStyle='#245c43';
   g.beginPath();g.ellipse(x+r*.7,b-2,4.5,2.1,.45*(seed%2?1:-1),0,7);g.fill();
  }
  if(i%6===2){
   const u=(time*.48+i*.31)%1;
   g.globalAlpha=.72*Math.sin(Math.PI*u);g.fillStyle='#f7f0a6';
   g.fillRect(x+4*Math.sin(time+i),-u*26,2,2);g.globalAlpha=1;
  }
 }
 g.restore();
}


function sf54DrawWorld(visible){
 g.save();

 // 1) 已开启的断桥荧光藤桥捷径
 if(forestState.sporeTrial53||forestState.crownBell){
  for(const [x0,w] of [[3335,405],[3955,425]]){
   if(!visible(x0+w/2,-1520,w))continue;
   g.strokeStyle='rgba(116,238,214,.62)';g.lineWidth=4;
   g.beginPath();g.moveTo(x0,-1516);g.quadraticCurveTo(x0+w*.5,-1508,x0+w,-1516);g.stroke();
   g.strokeStyle='rgba(220,255,244,.82)';g.lineWidth=1.5;
   g.beginPath();g.moveTo(x0,-1519);g.lineTo(x0+w,-1519);g.stroke();
  }
 }

 // 2) 有机断沟荆棘与矮荆棘跨栏路障
 for(const th of SF54_THORNS){
  if(!visible(th.x+th.w/2,th.y+th.h/2,Math.max(th.w,th.h)+100))continue;
  sf54DrawThorn(th);
 }

 // 3) 孢林树心台木质生态路标（无文字喧宾夺主，走近清晰指明三层岔路！）
 if(visible(3885,-1520,160)){
  const x=3895,y=-1520;
  g.strokeStyle='#2b5952';g.lineWidth=5;g.lineCap='round';
  g.beginPath();g.moveTo(x,y);g.lineTo(x,y-48);g.stroke();
  g.fillStyle='#1d4347';g.strokeStyle='#88e2cf';g.lineWidth=1.2;
  g.beginPath();g.roundRect(x-18,y-44,36,11,3);g.fill();g.stroke();
  if(player&&Math.hypot(player.x-x,player.y+player.h-y)<170){
   g.fillStyle='#d8fff2';g.font='11px system-ui';g.textAlign='center';
   g.shadowColor='#031016';g.shadowBlur=4;
   g.fillText('↑ 穹冠密枝 · → 孢林主径 · ↓ 幽苔溪谷',x,y-58);
  }
 }

 // 4) 多朵扎根生长的《丝之歌》风荧光下劈花苞
 for(const b of SF54.buds){
  if(!visible(b.x,b.y,170))continue;
  const breath=.5+.5*Math.sin(time*2.6+b.phase);
  const sq=b.squash>0?Math.sin(b.squash*Math.PI*2.5)*b.squash*.30:0;
  const sx=1+sq,sy=1-sq;
  g.strokeStyle='#1b4d4a';g.lineWidth=5.5;g.lineCap='round';
  g.beginPath();g.moveTo(b.x+b.lean,b.stemY);g.quadraticCurveTo(b.x-b.lean*.8,(b.stemY+b.y)*.5,b.x,b.y+10);g.stroke();
  g.strokeStyle='#4da89b';g.lineWidth=2;g.stroke();
  g.fillStyle='#2a6e63';
  g.beginPath();g.ellipse(b.x-10,b.y+12,9,4,-.4,0,7);g.ellipse(b.x+10,b.y+12,9,4,.4,0,7);g.fill();

  g.save();g.translate(b.x,b.y);
  const rad=b.rx*2.05+b.glow*22;
  const gr=g.createRadialGradient(0,-2,3,0,-2,rad);
  gr.addColorStop(0,`rgba(155,255,240,${.38+breath*.14+b.glow*.35})`);
  gr.addColorStop(.55,`rgba(72,208,225,${.15+breath*.08})`);
  gr.addColorStop(1,'rgba(30,120,160,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,-2,rad,0,7);g.fill();
  g.scale(sx,sy);
  const cg=g.createRadialGradient(-4,-6,3,0,0,b.rx);
  cg.addColorStop(0,'#fff9d6');cg.addColorStop(.45,'#7ef5e2');cg.addColorStop(1,'#1e7288');
  g.fillStyle=cg;g.strokeStyle='#e4fff9cc';g.lineWidth=1.7;
  g.beginPath();
  g.moveTo(0,-b.ry);
  g.bezierCurveTo(b.rx*1.05,-b.ry*.7,b.rx*.95,b.ry*.75,0,b.ry*.78);
  g.bezierCurveTo(-b.rx*.95,b.ry*.75,-b.rx*1.05,-b.ry*.7,0,-b.ry);
  g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1;
  g.beginPath();g.moveTo(0,-b.ry+3);g.quadraticCurveTo(9,0,0,b.ry*.65);g.moveTo(0,-b.ry+3);g.quadraticCurveTo(-9,0,0,b.ry*.65);g.stroke();
  g.fillStyle='#ffffff';g.beginPath();g.arc(0,-b.ry*.35,3,0,7);g.fill();
  g.restore();
 }

 // 孢子粒子 & 连弹飘字
 for(const s of SF54.spores){
  if(!visible(s.x,s.y,24))continue;
  g.globalAlpha=Math.max(0,Math.min(1,s.life*1.3));
  g.fillStyle=s.gold?'#fff3b0':'#a8ffff';
  g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill();
 }
 g.globalAlpha=1;
 if(SF54.chain>=2&&SF54.chainT>0){
  g.globalAlpha=Math.min(1,SF54.chainT);
  g.fillStyle='#e8fff8';g.font='bold 12px system-ui';g.textAlign='center';
  g.shadowColor='#072536';g.shadowBlur=6;
  g.fillText(`✦ 花苞连弹 ×${SF54.chain}`,SF54.chainX,SF54.chainY-(2.5-SF54.chainT)*12);
  g.globalAlpha=1;
 }

 // 5) 三座生态地标绘制：桥尾星脉孢冠碑、下层古林孢泉、上层穹冠露珠碑
 const drawShrine=(x,y,lit,pulseBoost,titleOn,titleOff,tint)=>{
  if(!visible(x,y,160))return;
  const pulse=.5+.5*Math.sin(time*2.6)+pulseBoost*.45;
  g.save();g.translate(x,y);
  g.fillStyle='#223b45';g.strokeStyle='#6db8b8';g.lineWidth=1.4;
  g.beginPath();g.moveTo(-34,0);g.lineTo(-26,-12);g.lineTo(26,-12);g.lineTo(34,0);g.closePath();g.fill();g.stroke();
  const rad=lit?76+pulse*16:44+pulse*8;
  const gr=g.createRadialGradient(0,-40,3,0,-40,rad);
  gr.addColorStop(0,lit?tint:'rgba(110,215,230,.32)');
  gr.addColorStop(1,'rgba(30,100,140,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,-40,rad,0,7);g.fill();
  const spread=lit?.52:.2;
  for(const dir of [-1,1]){
   g.save();g.translate(0,-16);g.rotate(dir*spread);
   const pg=g.createLinearGradient(0,-40,0,0);
   pg.addColorStop(0,lit?'#e8ffff':'#8ed9e6');pg.addColorStop(1,'#184759');
   g.fillStyle=pg;g.strokeStyle=lit?'#d8ffff':'#7cc7d6';g.lineWidth=1.2;
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(dir*18,-20,dir*9,-40);g.quadraticCurveTo(0,-28,0,0);g.closePath();g.fill();g.stroke();
   g.restore();
  }
  g.save();g.translate(0,-42+Math.sin(time*3)*2.5);
  const sr=lit?8.5+pulse*2:5.5;
  g.fillStyle=lit?'#fff6cc':'#c4fbff';
  g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+time*.7,r=i%2?sr*.36:sr;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
  g.closePath();g.fill();g.restore();
  g.fillStyle=lit?'#e4fff8':'#beeaf0';g.font='12px system-ui';g.textAlign='center';
  g.shadowColor='#04141f';g.shadowBlur=4;
  g.fillText(lit?titleOn:titleOff,0,-78);
  g.restore();
 };

 drawShrine(SF54_SHRINE.x,SF54_SHRINE.y,Boolean(forestState.sporeTrial53),SF54.shrinePulse,'星脉孢冠碑 · 捷径已通','星脉孢冠碑 · R 唤醒','rgba(175,255,240,.68)');
 drawShrine(SF54_CANOPY_SHRINE.x,SF54_CANOPY_SHRINE.y,Boolean(forestState.canopyShrine54),SF54.canopyPulse,'穹冠露珠碑 · 气流已通','穹冠露珠碑 · R 收取星露','rgba(255,242,175,.70)');

 // 下层古林孢泉（涌泉石盆）
 if(visible(SF54_SPRING.x,SF54_SPRING.y,150)){
  const x=SF54_SPRING.x,y=SF54_SPRING.y,on=Boolean(forestState.lowSpring54);
  const p=.5+.5*Math.sin(time*2.8)+SF54.springPulse*.4;
  g.save();g.translate(x,y);
  const gr=g.createRadialGradient(0,-16,3,0,-16,on?68+p*14:38);
  gr.addColorStop(0,on?'rgba(145,255,225,.70)':'rgba(110,200,210,.28)');
  gr.addColorStop(1,'rgba(20,90,110,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,-16,on?68+p*14:38,0,7);g.fill();
  g.fillStyle='#1f474c';g.strokeStyle='#8ce6d4';g.lineWidth=1.6;
  g.beginPath();g.moveTo(-32,0);g.quadraticCurveTo(-28,-22,-18,-22);g.lineTo(18,-22);g.quadraticCurveTo(28,-22,32,0);g.closePath();g.fill();g.stroke();
  g.fillStyle=on?'#b8fff0':'#599ca6';
  g.beginPath();g.ellipse(0,-20,17,5,0,0,7);g.fill();
  if(on){
   for(let i=0;i<4;i++){
    const u=(time*1.3+i*.25)%1;
    g.globalAlpha=Math.sin(u*Math.PI)*.9;
    g.fillStyle='#d8fff8';
    g.beginPath();g.arc((i-1.5)*7,-22-u*46,2.5,0,7);g.fill();
   }
   g.globalAlpha=1;
  }
  g.fillStyle=on?'#d6fff4':'#b8e4e6';g.font='12px system-ui';g.textAlign='center';
  g.shadowColor='#04141f';g.shadowBlur=4;
  g.fillText(on?'古林孢泉 · 涌泉已开':'古林孢泉 · R 唤醒气流',0,-48);
  g.restore();
 }

 g.restore();
}

{
 const origArchSF54=forestDrawArchitecture447;
 forestDrawArchitecture447=function(){
  origArchSF54();
  sf54DrawArchitecture();
 };
 const origDrawWorldSF54=forestDrawWorld;
 forestDrawWorld=function(){
  origDrawWorldSF54();
  const visible=(x,y,r=100)=>x>cam-r&&x<cam+W/scale+r&&y>camY-r&&y<camY+H/scale+r;
  sf54DrawWorld(visible);
 };
}
