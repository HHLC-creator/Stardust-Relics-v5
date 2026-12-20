// ===== v5.5.5 开发预览53《青苔萤火》主线原位翻新版（初代小G 精修设计）=====
// 彻底告别“外挂飞地”与“浮空方块”，直接原位翻新第二章两段主线必经之路：
// 1) 「古树内部（heart → inner1..6 → hollow → valve）」原位升级为「真·深邃萤火树腹主线」：
//    利用原有 8 层高低错落立体树台，沉入 0.91 深邃树腹暗幕，靠主角微光 + 聚拢萤火 + 随行伙伴柔光探索，
//    沿途点亮 3 盏原生花茎「古树幽灯花」（并在第 3 盏照亮隐藏的倒悬月庭岔口），三灯全亮或转动引流轮后彻底破暗并赠 +100 ✦星屑。
// 2) 「树冠长桥（crown2: x=3010..4540, y=-1520）」原位翻新为《丝之歌·猎者小径》式「断桥荆棘花苞主线跑酷」：
//    将原本 1530px 空旷直桥自然拆成 3 段断木主桥 + 两道长在断木地沟里的有机缠绕荆棘丛 + 从上方树冠自然垂落的带刺老藤，
//    必须结合下劈花苞（自动重置空中冲刺与二段跳）+ 空中冲刺穿越垂藤才能抵达东端树冠悬藤（x=4578）登上树冠钟台；
//    抵达桥尾或敲响树冠钟后开启单向荧光藤桥捷径，后续回访不再重复受苦。

// 1. 古树内部深邃树腹范围与 3 盏主线幽灯花（全部落在原有主线平台上！）
const INNER53_BOUNDS={x0:1170,x1:2750,y0:-1840,y1:-775};
const INNER53_LAMPS=[
 {idx:0,bit:1,x:2070,y:-1040,name:'下腹初灯'},
 {idx:1,bit:2,x:2555,y:-1280,name:'中庭幽灯'},
 {idx:2,bit:4,x:2050,y:-1520,name:'高枝引灯'}
];

// 2. 树冠长桥（crown2）断桥拆分与《猎者小径》式荧光花苞布局
// 原 crown2: x=3010..4540, y=-1520 -> 拆为 桥头(3010..3320) + 断沟1(3320..3740) + 中段树桩(3740..3895) + 断沟2(3895..4375) + 桥尾(4375..4545)
const CROWN53_BUDS_DEF=[
 // 第一段断桥（教学+节奏：2 朵错落荧光花苞）
 {id:'bud1',x:3445,y:-1552,rx:30,ry:24,stemY:-1432,lean:-10},
 {id:'bud2',x:3612,y:-1605,rx:30,ry:24,stemY:-1432,lean:12},
 // 第二段断桥（组合+高潮：3 朵高低花苞 + 上方垂落带刺老藤需空中冲刺掠过下方）
 {id:'bud3',x:4010,y:-1562,rx:30,ry:24,stemY:-1432,lean:-8},
 {id:'bud4',x:4170,y:-1638,rx:30,ry:24,stemY:-1432,lean:6},
 {id:'bud5',x:4295,y:-1570,rx:30,ry:24,stemY:-1432,lean:10}
];

// 有机荆棘危险区（全部紧贴断桥地沟或从上方真实树冠枝干垂落，绝无浮空方块！）
const CROWN53_THORNS=[
 {id:'pit1',kind:'pit',x:3328,y:-1454,w:404,h:34,respawn:[3235,-1570]},
 {id:'pit2',kind:'pit',x:3903,y:-1454,w:464,h:34,respawn:[3790,-1570]},
 // 从上方 crown 树冠（y=-1968）自然垂落的弯曲带刺老藤，底部停在 y=-1710（给下方冲刺留出宽裕 140px 净空！）
 {id:'hang1',kind:'vine',x:4082,y:-1968,w:26,h:258,respawn:[3790,-1570]}
];

const CROWN53_SHRINE={x:4455,y:-1520}; // 桥尾树冠花苞碑（点亮即永久展开荧光藤桥捷径）

const F53={
 buds:[],
 spores:[],
 flies:[],
 guideFlies:[],
 gloamAlpha:0,
 chain:0,
 chainT:0,
 chainX:0,
 chainY:0,
 thornCool:0,
 shrinePulse:0,
 maskCv:null,
 maskCtx:null
};

function f53InitEntities(){
 F53.buds=CROWN53_BUDS_DEF.map((b,i)=>({...b,squash:0,glow:0,phase:i*1.25,cool:0}));
 F53.spores=[];
 F53.guideFlies=[];
 F53.gloamAlpha=0;
 F53.chain=0;
 F53.chainT=0;
 F53.thornCool=0;
 F53.shrinePulse=0;
 // 古树内部盘旋路引萤火群（顺着 inner1..6 -> hollow -> valve 自然分布）
 const anchors=[
  [1840,-960],[1970,-1020],[2070,-1085],[2180,-1150],[2295,-1210],
  [2445,-1310],[2560,-1325],[2340,-1380],[2210,-1440],[2065,-1560],
  [1920,-1610],[1810,-1680],[1620,-1760],[2250,-1675],[2120,-1740]
 ];
 F53.flies=anchors.map(([hx,hy],i)=>({
  hx,hy,x:hx,y:hy,vx:0,vy:0,ph:i*1.57,r:2.2+(i%3)*.65,warm:i%3===0
 }));
}

function f53LampCount(){
 const b=forestState?.gloamLamps53||0;
 return (b&1?1:0)+(b&2?1:0)+(b&4?1:0);
}

function f53InInner(x,y){
 const B=INNER53_BOUNDS;
 return x>=B.x0&&x<=B.x1&&y>=B.y0&&y<=B.y1;
}
function f53InCrownPath(x,y){
 return x>=2980&&x<=4610&&y>=-1880&&y<=-1360;
}

function f53SyncBridgeShortcut(){
 const open=Boolean(forestState?.sporeTrial53||forestState?.crownBell);
 for(const [id,x,y,w,h] of [['crownBridge1_53',3320,-1520,420,20],['crownBridge2_53',3895,-1520,480,20]]){
  const idx=platforms.findIndex(b=>b.id===id);
  if(open&&idx<0){
   platforms.push({id,x,y,w,h,forest:true,twig22:true,glowBridge53:true});
  }else if(!open&&idx>=0){
   platforms.splice(idx,1);
  }
 }
}

function f53SpawnSpores(x,y,count=16,goldBias=false){
 for(let i=0;i<count;i++){
  const a=Math.PI*.9+Math.random()*Math.PI*1.2;
  const sp=55+Math.random()*145;
  F53.spores.push({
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

function f53SpawnGuideFlies(fromX,fromY,toX,toY){
 for(let i=0;i<7;i++){
  F53.guideFlies.push({
   x:fromX+(Math.random()-.5)*22,
   y:fromY-26+(Math.random()-.5)*18,
   tx:toX+(Math.random()-.5)*26,
   ty:toY-36+(Math.random()-.5)*20,
   t:0,
   dur:1.35+i*.14,
   warm:i%2===0
  });
 }
}

function f53BounceBud(b,p,isPogo){
 if(b.cool>0)return false;
 b.cool=.15;
 b.squash=1;
 b.glow=1;
 f53SpawnSpores(b.x,b.y-b.ry*.3,isPogo?18:7,isPogo);
 if(isPogo){
  pogoBounce24(p,b.x,b.y-b.ry*.35);
  p.vy=-625;
  F53.chain=F53.chainT>0?F53.chain+1:1;
  F53.chainT=2.5;
  F53.chainX=b.x;
  F53.chainY=b.y-b.ry-24;
 }else{
  p.vy=-330;p.on=false;
  if(typeof coyote!=='undefined')coyote=0;
  if(typeof sfx==='function')sfx('bounce');
  burst(b.x,b.y-b.ry*.3,'#a8fff0',6);
 }
 return true;
}

function f53CheckPogoHit(p,box){
 if(level!==1||!p||p.on)return false;
 for(const b of F53.buds){
  if(b.cool>0)continue;
  const padX=b.rx+16,padY=b.ry+16;
  if(b.x+padX>box.x&&b.x-padX<box.x+box.w&&b.y+padY>box.y&&b.y-padY<box.y+box.h){
   return f53BounceBud(b,p,true);
  }
 }
 return false;
}

function f53HitThorn(p,th){
 if(F53.thornCool>0||p.inv>0)return;
 F53.thornCool=.95;
 p.inv=1.1;
 p.hp=Math.max(1,p.hp-1);
 if(typeof sfx==='function')sfx('hurt');
 if(typeof shake!=='undefined')shake=Math.max(shake,6);
 burst(p.x+p.w/2,p.y+p.h/2,'#a87cff',18);
 p.x=th.respawn[0];
 p.y=th.respawn[1];
 p.vx=0;p.vy=0;p.on=false;p.dash=0;
 F53.chain=0;
 forestToast('触碰古林荆棘！已瞬回本段安全桥台，善用下劈花苞复位与冲刺！',2.8);
}

// 1) 挂入 forestInit：原位将 crown2 改造成 3 段断桥，并安放怪物与星屑不悬空
{
 const origInit53=forestInit;
 forestInit=function(){
  origInit53();
  // 原位拆分 crown2 (3010..4540, y=-1520)
  const c2=platforms.find(b=>b.id==='crown2');
  if(c2){
   c2.x=3010;c2.w=310; // 桥头安全台 3010..3320
  }
  const addPlat=(id,x,y,w,h)=>{
   if(!platforms.some(b=>b.id===id))platforms.push({id,x,y,w,h,forest:true,twig22:false});
  };
  addPlat('crown2_mid',3740,-1520,155,32);
  addPlat('crown2_end',4375,-1520,170,32);

  // 移除原本落在断桥缺口处(x=3400)的旧孤立尖刺，避免悬空
  spikes=spikes.filter(sp=>!(Math.abs(sp.x-3400)<25&&Math.abs(sp.y+1542)<25));

  // 调整原 crown2 上两只怪的巡逻区间，让它们稳稳待在桥头和桥尾，不悬空也不堵落脚点
  for(const e of enemies){
   if(e.id==='crown-left'){e.x=3120;e.l=3045;e.r=3215}
   if(e.id==='crown-right'){e.x=4425;e.l=4390;e.r=4500}
   if(e.id==='crown-bat'){e.x=3815;e.l=3750;e.r=3885;e.baseY=-1710;e.y=-1710}
  }

  // 把原 crown2 缺口上的三枚星屑顺手挂在花苞跳跃弧线正上方，边弹边收超爽！
  const arcMap={'3320:-1690':[3445,-1630],'3540:-1810':[3612,-1685],'3760:-1930':[4170,-1720]};
  for(const s of collect){
   const m=arcMap[s.saveKey452];
   if(m){s.x=m[0];s.y=m[1]}
  }

  if(typeof forestState.gloamLamps53!=='number')forestState.gloamLamps53=forestState.gloamCleared53?7:0;
  if(forestState.gloamLamps53===7||forestState.windLift)forestState.gloamCleared53=true;
  f53InitEntities();
  f53SyncBridgeShortcut();
 };
}

// 2) 挂入 pogoStart24 与 pogoTick24：复用原生下劈判定与冲刺/二段跳重置
{
 const origPogoStart53=pogoStart24;
 pogoStart24=function(p){
  origPogoStart53(p);
  if(level===1&&POGO24.t>0&&!POGO24.done)f53CheckPogoHit(p,pogoBox24(p));
 };
 const origPogoTick53=pogoTick24;
 pogoTick24=function(dt){
  origPogoTick53(dt);
  if(level===1&&POGO24.t>0&&!POGO24.done&&player)f53CheckPogoHit(player,pogoBox24(player));
 };
}

// 3) 挂入主线星引提示：走进古树内部或树冠断桥时给出清晰贴合的引导
{
 const origObj53=forestObjective447;
 forestObjective447=function(){
  if(player){
   const cx=player.x+player.w/2,feet=player.y+player.h;
   if(f53InInner(cx,feet)&&!forestState.gloamCleared53){
    const lit=f53LampCount();
    const nextLamp=INNER53_LAMPS.find(l=>!((forestState.gloamLamps53||0)&l.bit));
    return {
     step:'★',
     title:`古树内部 · 萤火破暗（${lit}/3）`,
     detail:'随微光向上攀登古树内部，按 R 点亮三盏幽灯花或直抵顶端转动引流轮驱散浓雾。',
     target:nextLamp?[nextLamp.x,nextLamp.y]:[1265,-1760],
     route:[]
    };
   }
   if(f53InCrownPath(cx,feet)&&!forestState.sporeTrial53&&!forestState.crownBell){
    return {
     step:'★',
     title:'树冠长桥 · 荆棘花苞试炼',
     detail:'空中 ↓+攻击 下劈荧光花苞并配合冲刺跃过断桥，点亮桥尾孢冠碑并攀上树冠悬藤。',
     target:[CROWN53_SHRINE.x,CROWN53_SHRINE.y],
     route:[]
    };
   }
  }
  return origObj53();
 };
}

// 4) 挂入 forestTick 与 forestInteract
{
 const origTick53=forestTick;
 forestTick=function(dt){
  origTick53(dt);
  if(level!==1||!player)return;
  const p=player,cx=p.x+p.w/2,feet=p.y+p.h;

  if(F53.thornCool>0)F53.thornCool=Math.max(0,F53.thornCool-dt);
  if(F53.shrinePulse>0)F53.shrinePulse=Math.max(0,F53.shrinePulse-dt);

  // 若转动了古树引流轮，自动散去古树内部暗雾；若敲响树冠钟，自动展开藤桥捷径
  if(forestState.windLift&&!forestState.gloamCleared53){
   forestState.gloamCleared53=true;
  }
  if(forestState.crownBell&&!platforms.some(b=>b.id==='crownBridge1_53')){
   f53SyncBridgeShortcut();
  }

  // 断桥荆棘与垂挂老藤碰撞（捷径藤桥未展开或玩家掉入断桥下时生效）
  for(const th of CROWN53_THORNS){
   if(th.kind==='vine'&&(forestState.sporeTrial53||forestState.crownBell))continue;
   if(p.x+p.w-4>th.x&&p.x+4<th.x+th.w&&p.y+p.h-3>th.y&&p.y+4<th.y+th.h){
    f53HitThorn(p,th);
    break;
   }
  }

  // 荧光花苞回弹 & 轻踩微弹
  if(p.on&&F53.chain>0)F53.chain=0;
  if(F53.chainT>0)F53.chainT=Math.max(0,F53.chainT-dt);
  for(const b of F53.buds){
   if(b.cool>0)b.cool=Math.max(0,b.cool-dt);
   if(b.squash>0)b.squash=Math.max(0,b.squash-dt*2.8);
   if(b.glow>0)b.glow=Math.max(0,b.glow-dt*2.0);
   if(!p.on&&p.vy>60&&Math.abs(cx-b.x)<b.rx+4&&feet>=b.y-b.ry-4&&feet<=b.y+6){
    f53BounceBud(b,p,false);
   }
  }

  // 孢子粒子更新
  for(let i=F53.spores.length-1;i>=0;i--){
   const s=F53.spores[i];
   s.life-=dt;
   if(s.life<=0){F53.spores.splice(i,1);continue}
   s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=.95;s.vy=s.vy*.95-16*dt;
  }

  // 引路萤火更新
  for(let i=F53.guideFlies.length-1;i>=0;i--){
   const gf=F53.guideFlies[i];
   gf.t+=dt;
   if(gf.t>=gf.dur){F53.guideFlies.splice(i,1);continue}
   const k=gf.t/gf.dur,e=1-Math.pow(1-k,3);
   gf.cx=gf.x+(gf.tx-gf.x)*e;
   gf.cy=gf.y+(gf.ty-gf.y)*e-Math.sin(k*Math.PI)*48;
  }

  // 古树内部深邃暗幕（0.91 -> 0.85 -> 0.79，三灯全亮或开引流轮后柔和散去）
  const inInner=f53InInner(cx,feet);
  const lit=f53LampCount();
  const targetAlpha=(inInner&&!forestState.gloamCleared53)?Math.max(.75,.91-lit*.06):0;
  const step=dt/.32;
  if(F53.gloamAlpha<targetAlpha)F53.gloamAlpha=Math.min(targetAlpha,F53.gloamAlpha+step);
  else if(F53.gloamAlpha>targetAlpha)F53.gloamAlpha=Math.max(targetAlpha,F53.gloamAlpha-step);

  for(const f of F53.flies){
   f.ph+=dt*2.2;
   const dist=Math.hypot(cx-f.x,p.y+p.h*.4-f.y);
   let tx=f.hx+Math.sin(f.ph)*24,ty=f.hy+Math.cos(f.ph*1.3)*14;
   if(inInner&&dist<210){
    const ang=f.ph*1.5;
    tx=cx+Math.cos(ang)*(32+(f.ph%3)*12);
    ty=p.y+p.h*.25+Math.sin(ang)*(22+(f.ph%2)*10);
   }
   f.vx+=((tx-f.x)*3.5-f.vx*2.8)*dt;
   f.vy+=((ty-f.y)*3.5-f.vy*2.8)*dt;
   f.x+=f.vx*dt;f.y+=f.vy*dt;
  }

  // 互动目标：桥尾星脉孢冠碑 + 古树内部 3 盏幽灯花
  if(!forestTarget&&!forestBattle&&p.on){
   if(Math.abs(cx-CROWN53_SHRINE.x)<56&&Math.abs(feet-CROWN53_SHRINE.y)<28){
    forestTarget={kind:'crown-shrine53',label:forestState.sporeTrial53?'星脉孢冠碑 · 荧光藤桥已连通':'唤醒星脉孢冠碑 · 展开藤桥捷径并领 +120 ✦星屑'};
   }else{
    for(const l of INNER53_LAMPS){
     if(Math.abs(cx-l.x)<50&&Math.abs(feet-l.y)<28){
      const on=Boolean((forestState.gloamLamps53||0)&l.bit);
      forestTarget={kind:'inner-lamp53',lamp:l,label:on?l.name+' · 萤光长明':'点亮'+l.name+' · 驱散树腹暗雾'};
      break;
     }
    }
   }
   if(forestTarget){
    const visible=playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused;
    forestAction.classList.toggle('hide',!visible);
    forestAction.textContent=forestTarget.label+' · R';
   }
  }
 };

 const origInteract53=forestInteract;
 forestInteract=function(){
  if(level===1&&playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused&&!forestBattle){
   forestTick(0);
   const t=forestTarget;
   if(t?.kind==='crown-shrine53'){
    if(!forestState.sporeTrial53){
     forestState.sporeTrial53=true;
     F53.shrinePulse=2.2;
     if(typeof g30ChangeDust==='function')g30ChangeDust(120);
     if(player){player.hp=player.maxHp||5;if(typeof starEnergy!=='undefined')starEnergy=typeof starMax!=='undefined'?starMax:100}
     if(typeof sfx==='function')sfx('lamp');
     burst(CROWN53_SHRINE.x,CROWN53_SHRINE.y-36,'#a8fff0',36);
     f53SpawnSpores(CROWN53_SHRINE.x,CROWN53_SHRINE.y-38,32,true);
     f53SyncBridgeShortcut();
     forestWrite();
     forestToast('星脉孢冠盛放！获得 +120 ✦星屑与满状态，断桥间已长出荧光藤桥捷径！',6);
    }else{
     F53.shrinePulse=1.1;
     f53SpawnSpores(CROWN53_SHRINE.x,CROWN53_SHRINE.y-36,14,true);
     forestToast('断桥藤桥已常驻 · 东侧树冠悬藤直通树冠钟台',3.5);
    }
    forestGuideUpdate447();
    return;
   }
   if(t?.kind==='inner-lamp53'){
    const l=t.lamp;
    const prev=forestState.gloamLamps53||0;
    if(!(prev&l.bit)){
     forestState.gloamLamps53=prev|l.bit;
     const lit=f53LampCount();
     if(typeof sfx==='function')sfx('lamp');
     burst(l.x,l.y-34,'#d8ffe8',28);
     const nextLamp=INNER53_LAMPS.find(o=>!((forestState.gloamLamps53||0)&o.bit));
     if(nextLamp)f53SpawnGuideFlies(l.x,l.y,nextLamp.x,nextLamp.y);
     else f53SpawnGuideFlies(l.x,l.y,1265,-1760);
     if(lit>=3&&!forestState.gloamCleared53){
      forestState.gloamCleared53=true;
      if(typeof g30ChangeDust==='function')g30ChangeDust(100);
      forestToast('古树三盏幽灯全亮！树腹暗雾散尽，获得 +100 ✦星屑，右侧暗隐的「倒悬月庭」岔路也清晰可见！',6.2);
     }else if(l.idx===2){
      forestToast(`${l.name}已点亮（${lit}/3）· 右侧微光隐约照出了通往「倒悬月庭」的暗枝！`,4.8);
     }else{
      forestToast(`${l.name}已点亮（${lit}/3）· 惊起的萤火正飞往上一层幽灯指引方向！`,4.2);
     }
     forestWrite();
    }else{
     forestToast(forestState.gloamCleared53?'古树内部微光长明 · 继续向上前往引流轮或东去树冠长桥':`${l.name}已常明 · 循着萤火继续寻找其余幽灯（${f53LampCount()}/3）`,3.6);
    }
    forestGuideUpdate447();
    return;
   }
  }
  return origInteract53();
 };
 forestAction.onclick=forestInteract;
}

// 5) 原生古树美术风格精绘：断木荆棘沟、上方垂落老藤、荧光花苞、原创星脉孢冠碑、古树幽灯花、深邃破暗光罩
function f53DrawCrownThornsAndBridge(visible){
 g.save();
 // 若捷径荧光藤桥已展开，在两道断沟间画柔和发光的有机编织藤桥
 if(forestState.sporeTrial53||forestState.crownBell){
  for(const [x0,w] of [[3320,420],[3895,480]]){
   if(!visible(x0+w/2,-1520,w))continue;
   g.strokeStyle='rgba(116,238,214,.62)';g.lineWidth=4;
   g.beginPath();g.moveTo(x0,-1516);g.quadraticCurveTo(x0+w*.5,-1508,x0+w,-1516);g.stroke();
   g.strokeStyle='rgba(220,255,244,.82)';g.lineWidth=1.5;
   g.beginPath();g.moveTo(x0,-1519);g.lineTo(x0+w,-1519);g.stroke();
  }
 }
 // 有机断木荆棘沟与上方树冠垂落带刺老藤（使用第二章原生 sc22Limb 与弯曲藤蔓！）
 for(const th of CROWN53_THORNS){
  if(th.kind==='vine'&&(forestState.sporeTrial53||forestState.crownBell))continue;
  if(!visible(th.x+th.w/2,th.y+th.h/2,Math.max(th.w,th.h)+120))continue;
  if(th.kind==='pit'){
   // 先画托住断沟的弯曲腐朽断木桥梁（紧连左右桥头，完全符合结构逻辑！）
   if(typeof sc22Limb==='function'){
    sc22Limb(()=>{g.moveTo(th.x-18,th.y-42);g.bezierCurveTo(th.x+32,th.y+28,th.x+th.w-32,th.y+28,th.x+th.w+18,th.y-42)},18);
    sc22Limb(()=>{g.moveTo(th.x+10,th.y+12);g.quadraticCurveTo(th.x+th.w*.5,th.y+26,th.x+th.w-10,th.y+12)},14);
   }
   // 纠缠起伏的暗绿/深紫有机荆棘藤丛（绝非直板矩形！）
   g.strokeStyle='#192a36';g.lineWidth=7;g.lineCap='round';
   g.beginPath();
   for(let xx=th.x;xx<=th.x+th.w;xx+=22){
    const yy=th.y+16+Math.sin(xx*.045)*5;
    if(xx===th.x)g.moveTo(xx,yy);else g.lineTo(xx,yy);
   }
   g.stroke();
   g.strokeStyle='#433368';g.lineWidth=3.2;
   g.beginPath();
   for(let xx=th.x+4;xx<=th.x+th.w-4;xx+=18){
    const yy=th.y+12+Math.cos(xx*.06)*5;
    if(xx===th.x+4)g.moveTo(xx,yy);else g.lineTo(xx,yy);
   }
   g.stroke();
   // 错落弯刺与幽紫微光点
   for(let xx=th.x+8;xx<th.x+th.w-8;xx+=16){
    const h=13+((xx*13)%9),lean=((xx%32)-16)*.18;
    const by=th.y+18+Math.sin(xx*.05)*4;
    g.fillStyle='#2a2048';g.strokeStyle='#b492f5';g.lineWidth=1.1;
    g.beginPath();g.moveTo(xx-5,by);g.quadraticCurveTo(xx+lean,by-h*.6,xx+lean*1.5,by-h);g.quadraticCurveTo(xx+3,by-h*.5,xx+5,by);g.closePath();g.fill();g.stroke();
   }
   // 沟底柔和紫雾警示
   const gr=g.createLinearGradient(0,th.y-16,0,th.y+28);
   gr.addColorStop(0,'rgba(155,112,235,0)');gr.addColorStop(1,'rgba(128,84,210,.28)');
   g.fillStyle=gr;g.fillRect(th.x-8,th.y-16,th.w+16,44);
  }else{
   // 从上方 crown 树冠底部自然垂落的两股纠缠带刺老藤（绝非浮空黑方块！）
   const cx=th.x+th.w/2,y0=th.y,y1=th.y+th.h;
   if(typeof sc22Limb==='function'){
    sc22Limb(()=>{g.moveTo(cx-6,y0);g.bezierCurveTo(cx-14,y0+80,cx+12,y0+170,cx-2,y1)},13);
    sc22Limb(()=>{g.moveTo(cx+8,y0);g.bezierCurveTo(cx+16,y0+95,cx-10,y0+185,cx+4,y1-8)},9);
   }
   // 顶部连接树冠的茂密树叶团，完全融入上方枝干
   if(typeof sc22Img==='function')sc22Img('leaves1',cx,y0+14,.38,.5,.3);
   // 沿弯曲藤身生长的天然弯刺
   for(let yy=y0+26;yy<y1-10;yy+=24){
    const sway=Math.sin((yy-y0)*.032)*5;
    for(const d of [-1,1]){
     g.fillStyle='#2a214a';g.strokeStyle='#bfa0ff';g.lineWidth=1.1;
     g.beginPath();g.moveTo(cx+sway+d*4,yy);g.quadraticCurveTo(cx+sway+d*13,yy+4,cx+sway+d*14,yy+10);g.lineTo(cx+sway+d*4,yy+11);g.closePath();g.fill();g.stroke();
    }
   }
   // 藤尖微弱紫光提示玩家从下方冲刺穿过
   const tipG=g.createRadialGradient(cx,y1,2,cx,y1,28);
   tipG.addColorStop(0,'rgba(196,158,255,.45)');tipG.addColorStop(1,'rgba(140,96,220,0)');
   g.fillStyle=tipG;g.beginPath();g.arc(cx,y1,28,0,7);g.fill();
  }
 }
 g.restore();
}

function f53DrawBudsAndShrine(visible){
 f53DrawCrownThornsAndBridge(visible);
 g.save();
 // 桥头极轻柔提示
 if(visible(3240,-1520,220)&&player&&Math.hypot(player.x-3240,player.y+player.h+1520)<240&&!forestState.sporeTrial53){
  g.fillStyle='#d4fff2';g.font='12px system-ui';g.textAlign='center';
  g.shadowColor='#031016';g.shadowBlur=4;
  g.fillText('树冠断桥 · 空中 ↓+攻击 下劈荧光花苞，冲刺掠过垂藤',3240,-1582);
 }
 // 5 朵从断木沟底蜿蜒长出的《丝之歌》风荧光花苞（每朵都有自然弯曲花茎连接沟底，绝不凭空悬空！）
 for(const b of F53.buds){
  if(!visible(b.x,b.y,150))continue;
  const breath=.5+.5*Math.sin(time*2.6+b.phase);
  const sq=b.squash>0?Math.sin(b.squash*Math.PI*2.5)*b.squash*.30:0;
  const sx=1+sq,sy=1-sq;
  // 蜿蜒连至沟底的天然藤茎
  g.strokeStyle='#1b4d4a';g.lineWidth=5.5;g.lineCap='round';
  g.beginPath();g.moveTo(b.x+b.lean,b.stemY);g.quadraticCurveTo(b.x-b.lean*.8,(b.stemY+b.y)*.5,b.x,b.y+10);g.stroke();
  g.strokeStyle='#4da89b';g.lineWidth=2;g.stroke();
  // 花萼小叶
  g.fillStyle='#2a6e63';
  g.beginPath();g.ellipse(b.x-10,b.y+12,9,4,-.4,0,7);g.ellipse(b.x+10,b.y+12,9,4,.4,0,7);g.fill();

  g.save();g.translate(b.x,b.y);
  // 柔和发光光晕
  const rad=b.rx*2.05+b.glow*22;
  const gr=g.createRadialGradient(0,-2,3,0,-2,rad);
  gr.addColorStop(0,`rgba(155,255,240,${.38+breath*.14+b.glow*.35})`);
  gr.addColorStop(.55,`rgba(72,208,225,${.15+breath*.08})`);
  gr.addColorStop(1,'rgba(30,120,160,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,-2,rad,0,7);g.fill();

  g.scale(sx,sy);
  // 饱满晶莹的发光花苞（外瓣青蓝 + 内芯暖粉金，一眼识别可下劈弹射！）
  const cg=g.createRadialGradient(-4,-6,3,0,0,b.rx);
  cg.addColorStop(0,'#fff9d6');cg.addColorStop(.45,'#7ef5e2');cg.addColorStop(1,'#1e7288');
  g.fillStyle=cg;g.strokeStyle='#e4fff9cc';g.lineWidth=1.7;
  g.beginPath();
  g.moveTo(0,-b.ry);
  g.bezierCurveTo(b.rx*1.05,-b.ry*.7,b.rx*.95,b.ry*.75,0,b.ry*.78);
  g.bezierCurveTo(-b.rx*.95,b.ry*.75,-b.rx*1.05,-b.ry*.7,0,-b.ry);
  g.closePath();g.fill();g.stroke();
  // 花苞纹理线与顶部星光点
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1;
  g.beginPath();g.moveTo(0,-b.ry+3);g.quadraticCurveTo(9,0,0,b.ry*.65);g.moveTo(0,-b.ry+3);g.quadraticCurveTo(-9,0,0,b.ry*.65);g.stroke();
  g.fillStyle='#ffffff';g.beginPath();g.arc(0,-b.ry*.35,3,0,7);g.fill();
  g.restore();
 }
 // 孢子粒子
 for(const s of F53.spores){
  if(!visible(s.x,s.y,24))continue;
  g.globalAlpha=Math.max(0,Math.min(1,s.life*1.3));
  g.fillStyle=s.gold?'#fff3b0':'#a8ffff';
  g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill();
 }
 g.globalAlpha=1;
 if(F53.chain>=2&&F53.chainT>0){
  g.globalAlpha=Math.min(1,F53.chainT);
  g.fillStyle='#e8fff8';g.font='bold 12px system-ui';g.textAlign='center';
  g.shadowColor='#072536';g.shadowBlur=6;
  g.fillText(`✦ 花苞连弹 ×${F53.chain}`,F53.chainX,F53.chainY-(2.5-F53.chainT)*12);
  g.globalAlpha=1;
 }
 // 桥尾原创精绘「星脉孢冠碑」
 if(visible(CROWN53_SHRINE.x,CROWN53_SHRINE.y,160)){
  const x=CROWN53_SHRINE.x,y=CROWN53_SHRINE.y,lit=Boolean(forestState.sporeTrial53);
  const pulse=.5+.5*Math.sin(time*2.6)+F53.shrinePulse*.45;
  g.save();g.translate(x,y);
  g.fillStyle='#223b45';g.strokeStyle='#6db8b8';g.lineWidth=1.4;
  g.beginPath();g.moveTo(-36,0);g.lineTo(-28,-12);g.lineTo(28,-12);g.lineTo(36,0);g.closePath();g.fill();g.stroke();
  const rad=lit?78+pulse*16:46+pulse*8;
  const gr=g.createRadialGradient(0,-42,3,0,-42,rad);
  gr.addColorStop(0,lit?'rgba(175,255,240,.68)':'rgba(110,215,230,.32)');
  gr.addColorStop(1,'rgba(30,100,140,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,-42,rad,0,7);g.fill();
  const spread=lit?.52:.2;
  for(const dir of [-1,1]){
   g.save();g.translate(0,-16);g.rotate(dir*spread);
   const pg=g.createLinearGradient(0,-42,0,0);
   pg.addColorStop(0,lit?'#e8ffff':'#8ed9e6');pg.addColorStop(1,'#184759');
   g.fillStyle=pg;g.strokeStyle=lit?'#d8ffff':'#7cc7d6';g.lineWidth=1.2;
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(dir*18,-20,dir*9,-42);g.quadraticCurveTo(0,-30,0,0);g.closePath();g.fill();g.stroke();
   g.restore();
  }
  g.save();g.translate(0,-44+Math.sin(time*3)*2.5);
  const sr=lit?8.5+pulse*2:5.5;
  g.fillStyle=lit?'#fff6cc':'#c4fbff';
  g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+time*.7,r=i%2?sr*.36:sr;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
  g.closePath();g.fill();g.restore();
  g.fillStyle=lit?'#e4fff8':'#beeaf0';g.font='12px system-ui';g.textAlign='center';
  g.shadowColor='#04141f';g.shadowBlur=4;
  g.fillText(lit?'星脉孢冠碑 · 捷径已通':'星脉孢冠碑 · R 唤醒',0,-82);
  g.restore();
 }
 g.restore();
}

function f53DrawInnerLampsAndFlies(visible){
 g.save();
 // 古树内部 3 盏原生风格古树幽灯花
 for(const l of INNER53_LAMPS){
  if(!visible(l.x,l.y,140))continue;
  const on=Boolean((forestState.gloamLamps53||0)&l.bit);
  const pulse=.5+.5*Math.sin(time*2.8+l.idx*2);
  g.strokeStyle=on?'#7de3c4':'#315f5a';g.lineWidth=4;g.lineCap='round';
  g.beginPath();g.moveTo(l.x,l.y);g.quadraticCurveTo(l.x-8,l.y-24,l.x,l.y-46);g.stroke();
  const r=on?13+pulse*2.2:8;
  const lg=g.createRadialGradient(l.x,l.y-48,1,l.x,l.y-48,on?62:26);
  lg.addColorStop(0,on?'rgba(240,255,215,.92)':'rgba(130,220,210,.38)');
  lg.addColorStop(1,'rgba(60,180,190,0)');
  g.fillStyle=lg;g.beginPath();g.arc(l.x,l.y-48,on?62:26,0,7);g.fill();
  g.fillStyle=on?'#f4ffc4':'#4f928f';
  g.beginPath();g.arc(l.x,l.y-48,r*.65,0,7);g.fill();
  g.strokeStyle=on?'#b2ffe2':'#72b0aa';g.lineWidth=1.6;
  g.beginPath();g.arc(l.x,l.y-48,r,Math.PI*.15,Math.PI*.85);g.stroke();
  if(player&&Math.hypot(player.x+player.w/2-l.x,player.y+player.h-l.y)<135){
   g.fillStyle=on?'#d7ffdf':'#c5ece6';g.font='11px system-ui';g.textAlign='center';
   g.fillText(on?l.name+' · 已点亮':l.name+' · R 点亮',l.x,l.y-68);
  }
 }
 // 游曳萤火与引路萤火
 for(const f of F53.flies){
  if(!visible(f.x,f.y,45))continue;
  const glow=g.createRadialGradient(f.x,f.y,0,f.x,f.y,15);
  glow.addColorStop(0,f.warm?'#fff6b8dd':'#a8fff0dd');
  glow.addColorStop(1,'rgba(168,255,240,0)');
  g.fillStyle=glow;g.beginPath();g.arc(f.x,f.y,15,0,7);g.fill();
  g.fillStyle=f.warm?'#fff4aa':'#c4fff4';
  g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill();
 }
 for(const gf of F53.guideFlies){
  const gx=gf.cx??gf.x,gy=gf.cy??gf.y;
  const glow=g.createRadialGradient(gx,gy,0,gx,gy,22);
  glow.addColorStop(0,gf.warm?'#fff9c2ff':'#b8fff5ff');
  glow.addColorStop(1,'rgba(184,255,245,0)');
  g.fillStyle=glow;g.beginPath();g.arc(gx,gy,22,0,7);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(gx,gy,2.8,0,7);g.fill();
 }
 g.restore();
}

function f53DrawInnerOverlay(){
 if(level!==1||F53.gloamAlpha<=.005||!player)return;
 if(!F53.maskCv){
  F53.maskCv=document.createElement('canvas');
  F53.maskCv.width=512;F53.maskCv.height=320;
  F53.maskCtx=F53.maskCv.getContext('2d');
 }
 const vw=W/scale,vh=H/scale,mw=F53.maskCv.width,mh=F53.maskCv.height;
 const sx=mw/vw,sy=mh/vh,mc=F53.maskCtx;
 const toMx=wx=>(wx-cam)*sx,toMy=wy=>(wy-camY)*sy;
 const punch=(wx,wy,rad,strength=1)=>{
  const mx=toMx(wx),my=toMy(wy),mr=rad*(sx+sy)*.5;
  if(mx+mr<0||mx-mr>mw||my+mr<0||my-mr>mh)return;
  const gr=mc.createRadialGradient(mx,my,mr*.08,mx,my,mr);
  gr.addColorStop(0,`rgba(0,0,0,${strength})`);
  gr.addColorStop(.52,`rgba(0,0,0,${strength*.62})`);
  gr.addColorStop(1,'rgba(0,0,0,0)');
  mc.fillStyle=gr;mc.beginPath();mc.arc(mx,my,mr,0,7);mc.fill();
 };

 mc.globalCompositeOperation='source-over';
 mc.clearRect(0,0,mw,mh);
 mc.fillStyle=`rgba(2,7,16,${F53.gloamAlpha.toFixed(3)})`;
 mc.fillRect(0,0,mw,mh);

 mc.globalCompositeOperation='destination-out';
 const px=player.x+player.w/2,py=player.y+player.h*.45;
 let nearFlies=0;
 for(const f of F53.flies){
  if(Math.hypot(px-f.x,py-f.y)<170)nearFlies++;
  punch(f.x,f.y,38,.74);
 }
 for(const gf of F53.guideFlies){
  punch(gf.cx??gf.x,gf.cy??gf.y,58,.92);
 }
 punch(px,py,124+Math.min(76,nearFlies*12),1);
 for(const l of INNER53_LAMPS){
  const on=Boolean((forestState.gloamLamps53||0)&l.bit);
  punch(l.x,l.y-46,on?265:52,on?.98:.54);
 }
 // 巨树心室与中庭星门处保留温柔辨识微光
 punch(1640,-860,130,.75);
 punch(2472,-1340,120,.72);

 const pet52=window.selectedPet52||(typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog'?'cat':'paper');
 const hasStar=typeof STAR37!=='undefined'&&STAR37.init&&(pet52==='paper'||pet52==='both');
 const hasCat=typeof XIAOG_CAT52!=='undefined'&&XIAOG_CAT52.init&&(pet52==='cat'||pet52==='both');
 if(hasStar)punch(STAR37.x,STAR37.y,94,.88);
 if(hasCat)punch(XIAOG_CAT52.x,XIAOG_CAT52.y,100,.90);

 g.save();
 g.drawImage(F53.maskCv,cam,camY,vw,vh);
 if(hasStar){
  const sg=g.createRadialGradient(STAR37.x,STAR37.y,2,STAR37.x,STAR37.y,68);
  sg.addColorStop(0,`rgba(255,204,132,${(.26*F53.gloamAlpha).toFixed(3)})`);
  sg.addColorStop(1,'rgba(255,204,132,0)');
  g.fillStyle=sg;g.beginPath();g.arc(STAR37.x,STAR37.y,68,0,7);g.fill();
 }
 if(hasCat){
  const cg=g.createRadialGradient(XIAOG_CAT52.x,XIAOG_CAT52.y,2,XIAOG_CAT52.x,XIAOG_CAT52.y,74);
  cg.addColorStop(0,`rgba(214,184,255,${(.30*F53.gloamAlpha).toFixed(3)})`);
  cg.addColorStop(1,'rgba(214,184,255,0)');
  g.fillStyle=cg;g.beginPath();g.arc(XIAOG_CAT52.x,XIAOG_CAT52.y,74,0,7);g.fill();
 }
 g.restore();
}

{
 const origDrawWorld53=forestDrawWorld;
 forestDrawWorld=function(){
  origDrawWorld53();
  const visible=(x,y,r=100)=>x>cam-r&&x<cam+W/scale+r&&y>camY-r&&y<camY+H/scale+r;
  f53DrawBudsAndShrine(visible);
  f53DrawInnerLampsAndFlies(visible);
 };
 const origMobsDraw53=mobs22Draw;
 mobs22Draw=function(view){
  origMobsDraw53(view);
  f53DrawInnerOverlay();
 };
}

// 6) 同步更新森林路线手记
{
 const origJournal53=forestRenderJournal;
 forestRenderJournal=function(){
  origJournal53();
  const txt=document.getElementById('forestJournalText');
  if(txt){
   txt.textContent+=` 主线试炼：古树萤火幽灯 ${f53LampCount()}/3${forestState.gloamCleared53?'（已破暗）':''} · 树冠断桥花苞 ${forestState.sporeTrial53?'✓':'待飞跃'}。`;
  }
 };
}
