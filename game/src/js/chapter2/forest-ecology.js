// ===== v5.6.0 开发预览54《巨树与孢林》· 模块 4：森林生态、怪物重整与星引手记联动 =====
// 1) 彻底修复原版浮空孢子花（sr21-spore-crown2）与乱放蝙蝠（crown-bat），让所有第二章敌人都扎实扎根地形并配合关卡节奏。
// 2) 新增可交互「摇曳孢灯花」物理摆锤植物：经过或挥剑掠过时摆动、撒落发光孢粉并轻响微音，赋予古树与孢林呼吸感。
// 3) 完整联动区域识别、星引目标（明确引导转动引流轮后回中庭手动按 R 拨开藤蔓墙）与森林路线手记。

const ECO54_LANTERN_DEFS=[
 // 巨树之腹与根琴厅
 {x:1350,y:-1255,len:34,warm:true},
 {x:1600,y:-1760,len:36,warm:false},
 {x:405,y:-2010,len:32,warm:true},
 {x:855,y:-2010,len:32,warm:false},
 // 立体孢子林（中/下/上三层）
 {x:2935,y:-1400,len:32,warm:false},
 {x:3275,y:-1520,len:34,warm:true},
 {x:3785,y:-1520,len:34,warm:true},
 {x:4420,y:-1520,len:34,warm:false},
 {x:3140,y:-1240,len:32,warm:false},
 {x:4185,y:-1240,len:34,warm:true},
 {x:3465,y:-1760,len:32,warm:true}
];

const ECO54={
 lanterns:[],
 lastAttackId:-1
};

// 1) 挂入 forestInit：精准重排第二章受影响敌人并生成新生态实体（绝无悬空！）
{
 const origInitECO54=forestInit;
 forestInit=function(){
  origInitECO54();

  // 修复浮空孢子花与挡路蝙蝠（注意 turret 逻辑每帧强制 e.x = e.l + 115，必须同步设 e.l！）
  for(const e of enemies){
   if(e.id==='sr21-spore-crown2'){
    // 牢牢扎根于下层 sf54_lowCreek2 (3695..4045, y=-1180) 右段
    e.l=3840;e.r=4070;e.x=3955;e.y=-1210;e.baseY=-1210;
   }
   if(e.id==='crown-bat'){
    // 移至上层穹冠密枝高空，不再堵住中层安全休整台 sporeHub
    e.l=3440;e.r=3710;e.x=3570;e.y=-1875;e.baseY=-1875;
   }
   if(e.id==='crown-left'){
    // 移至下层 sf54_lowCreek1 (3280..3610, y=-1180) 左半安全巡逻段（hurdle_low1 在 3425）
    e.l=3305;e.r=3400;e.x=3350;e.y=-1210;e.baseY=-1210;
   }
   if(e.id==='crown-right'){
    // 移至下层 sf54_lowCreek1 右半段（hurdle_low1 之后）
    e.l=3485;e.r=3585;e.x=3530;e.y=-1210;e.baseY=-1210;
   }
  }

  // 新增扎实生态敌人：西侧水脉暗室守卫 + 上层东冠喷孢幽花（其发光孢球可弹反也可下劈弹跳！）
  const addMob=(id,x,y,l,r,type,hp,extra={})=>{
   if(!enemies.some(e=>e.id===id)){
    enemies.push({id,x,y,l,r,type,hp,alive:true,baseY:y,v:type==='bat'?48:36,vel:0,turn:0,flash:0,cool:1.6,...extra});
   }
  };
  addMob('gt54-sap-crawler',1285,-1285,1215,1370,'crawler',2);
  addMob('sf54-canopy-bloom',4095,-1815,3980,4210,'turret',3,{spore21:true});

  ECO54.lanterns=ECO54_LANTERN_DEFS.map((d,i)=>({...d,ang:0,vel:0,glow:0,ph:i*1.3}));
  ECO54.lastAttackId=-1;
 };
}

// 2) 摇曳孢灯花物理摆动与剑击互动
{
 const origTickECO54=forestTick;
 forestTick=function(dt){
  origTickECO54(dt);
  if(level!==1||!player)return;
  const p=player,cx=p.x+p.w/2,cy=p.y+p.h*.5;
  const struck=p.attack>0&&p.attackId!==ECO54.lastAttackId;

  for(const l of ECO54.lanterns){
   // 阻尼单摆 + 微风轻摇
   const breeze=Math.sin(time*1.5+l.ph)*.06;
   l.vel+=((-l.ang+breeze)*26-l.vel*3.2)*dt;
   l.ang=Math.max(-.9,Math.min(.9,l.ang+l.vel*dt));
   if(l.glow>0)l.glow=Math.max(0,l.glow-dt*1.8);

   const tipX=l.x+Math.sin(l.ang)*l.len;
   const tipY=l.y-Math.cos(l.ang)*l.len;
   const dist=Math.hypot(cx-tipX,cy-tipY);

   // 经过轻拂
   if(dist<32&&Math.abs(p.vx)>40){
    l.vel+=Math.sign(p.vx)*dt*14;
    l.glow=Math.max(l.glow,.5);
   }
   // 挥剑轻挑：撒落孢粉与轻柔微音
   if(struck&&dist<74){
    ECO54.lastAttackId=p.attackId;
    l.vel+=(p.face||1)*6.5;
    l.glow=1;
    burst(tipX,tipY,l.warm?'#fff3b0':'#a8fff0',12);
    if(typeof tone==='function')tone(l.warm?880:659.25,.16,'sine',.032);
   }
  }
 };
}

function eco54DrawLanterns(visible){
 g.save();
 for(const l of ECO54.lanterns){
  if(!visible(l.x,l.y,90))continue;
  const tipX=l.x+Math.sin(l.ang)*l.len;
  const tipY=l.y-Math.cos(l.ang)*l.len;
  const midX=l.x+Math.sin(l.ang*.55)*l.len*.5;
  const midY=l.y-Math.cos(l.ang*.55)*l.len*.5;
  // 柔软青茎（向上生长或轻弯）
  g.strokeStyle='#2c6e60';g.lineWidth=3;g.lineCap='round';
  g.beginPath();g.moveTo(l.x,l.y+2);g.quadraticCurveTo(midX,midY,tipX,tipY);g.stroke();
  // 发光钟形花灯
  const pulse=.55+.45*Math.sin(time*2.6+l.ph)+l.glow*.45;
  const r=18+l.glow*14;
  const gr=g.createRadialGradient(tipX,tipY,1,tipX,tipY,r);
  gr.addColorStop(0,l.warm?`rgba(255,244,178,${(.55*pulse).toFixed(2)})`:`rgba(162,255,238,${(.55*pulse).toFixed(2)})`);
  gr.addColorStop(1,'rgba(60,180,180,0)');
  g.fillStyle=gr;g.beginPath();g.arc(tipX,tipY,r,0,7);g.fill();
  g.fillStyle=l.warm?'#fff4ba':'#c2fff4';
  g.beginPath();g.arc(tipX,tipY,4.2+l.glow*1.5,0,7);g.fill();
 }
 g.restore();
}

{
 const origDrawECO54=forestDrawWorld;
 forestDrawWorld=function(){
  origDrawECO54();
  const visible=(x,y,r=100)=>x>cam-r&&x<cam+W/scale+r&&y>camY-r&&y<camY+H/scale+r;
  eco54DrawLanterns(visible);
 };
}

// 3) 区域名称识别升级
{
 const origArea54=forestCurrentArea;
 forestCurrentArea=function(){
  if(rootRoom454())return 'rootmaze';
  if(player){
   const x=player.x+player.w/2,y=player.y+player.h;
   if(x>=5760&&x<6480&&y>=-820&&y<=-510)return 'mossnest';
   if(x>=4680&&x<=7300&&y>=-2010&&y<=-510)return 'emeraldabyss';
   if(x>=120&&x<=1210&&y>=-2420&&y<=-1865)return 'westtree';
   if(x>=2770&&x<=4590&&y>=-1955&&y<=-1700)return 'sporehigh';
   if(x>=2770&&x<=4590&&y>=-1360&&y<=-1080)return 'sporelow';
   if(x>=2770&&x<=4590&&y>-1700&&y<-1360)return 'sporeforest';
  }
  return origArea54();
 };
}

// 4) 主线星引精准同步：覆盖巨树之腹、西腹根琴、手动藤蔓封印墙与三层孢子林
{
 const origObj54=forestObjective447;
 forestObjective447=function(){
  if(player){
   const s=forestState,cx=player.x+player.w/2,feet=player.y+player.h;
   const area=forestCurrentArea();
   if(area==='mossnest'||area==='emeraldabyss')return ea59Goal(area,cx,feet);
   // 在西腹根琴厅中（不剧透旋律数字！）
   if(typeof gt54InWest==='function'&&gt54InWest(cx,feet)&&!s.westHarp54){
    return {
     step:'★',
     title:'巨树西腹 · 根琴回音厅',
     detail:'按 R 轻触左侧古碑聆听古树低鸣，记住四根发光根弦的顺序并用剑（J）依次拨响。',
     target:[325,-2010],
     route:[]
    };
   }
   // 在巨树之腹暗幕中
   if(typeof gt54InInner==='function'&&gt54InInner(cx,feet)&&!s.gloamCleared53&&!s.windLift){
    const lit=typeof gt54LampCount==='function'?gt54LampCount():0;
    const nextLamp=typeof GT54_LAMPS!=='undefined'?GT54_LAMPS.find(l=>!((s.gloamLamps53||0)&l.bit)):null;
    return {
     step:'★',
     title:`巨树之腹 · 萤火破暗（${lit}/3）`,
     detail:'随萤火向右上攀登点亮三盏幽灯花，或直上转动古树引流轮（左侧藏有西腹暗室与根琴厅）。',
     target:nextLamp?[nextLamp.x,nextLamp.y]:[1550,-1760],
     route:[]
    };
   }
   // 关键仪式引导：已开引流轮、尚未亲手拨开藤蔓封印墙！
   if(s.windLift&&!s.vineWallOpened54&&!s.crownBell){
    return {
     step:4,
     title:'回到树干中庭 · 亲手拨开藤蔓封印墙',
     detail:'水脉已松动！用星门回到树干中庭，走到东侧藤蔓墙前按 R 拨开封印，揭开后方立体孢子林。',
     target:[2690,-1280],
     route:[]
    };
   }
   // 已经进入立体孢子林（中/下/上层），尚未敲响树冠钟
   if(s.vineWallOpened54&&!s.crownBell&&cx>=2760&&cx<=4620&&feet>=-1950&&feet<=-1080){
    if(feet>-1360&&!s.lowSpring54){
     return {
      step:4,
      title:'立体孢子林 · 幽苔溪谷（下层支路）',
      detail:'越过矮荆棘抵达东端，按 R 唤醒「古林孢泉」开启直冲桥尾的上升气流。',
      target:[4270,-1240],
      route:[]
     };
    }
    if(feet<=-1700){
     return {
      step:4,
      title:'立体孢子林 · 穹冠密枝（上层捷径）',
      detail:'向西收集穹冠露珠碑，或从 x=3742 抓住「穹冠捷藤」直登树冠钟台！',
      target:s.canopyShrine54?[3742,-1760]:[3010,-1835],
      route:[]
     };
    }
    if(!s.sporeTrial53){
     return {
      step:4,
      title:'立体孢子林 · 穿越花苞断桥或探索上下层',
      detail:'中层下劈花苞连跳直抵桥尾孢冠碑；也可从树心台上下分岔探索幽苔溪谷与穹冠密枝！',
      target:[4480,-1520],
      route:[]
     };
    }
   }
  }
  return origObj54();
 };
}

// 5) 森林路线手记同步更新
{
 const origJournal54=forestRenderJournal;
 forestRenderJournal=function(){
  origJournal54();
  const txt=document.getElementById('forestJournalText');
  if(txt){
   const s=forestState;
   txt.textContent+=' 深翠荆渊 · '+[['星门',srGateAwake22('abyss')],['深翠古碑',s.abyssShrine59],['萤苔隐巢秘匣',s.abyssNest59],['翠冠归藤',s.abyssLoop59]].map(([name,on])=>name+(on?'✓':'○')).join(' / ')+' · 星屑 '+collect.filter(a=>a.got&&a.saveKey452?.startsWith('ea59_s')).length+'/9。';
   const lit=typeof gt54LampCount==='function'?gt54LampCount():0;
   txt.textContent+=` 巨树与孢林探索：树腹幽灯 ${lit}/3 · 西腹根琴 ${forestState.westHarp54?'✓':'待共鸣'} · 藤蔓封印墙 ${forestState.vineWallOpened54?'已揭幕':'待拨开'} · 孢林三层（中碑 ${forestState.sporeTrial53?'✓':'○'} / 下泉 ${forestState.lowSpring54?'✓':'○'} / 上露 ${forestState.canopyShrine54?'✓':'○'}）。`;
  }
 };
}
