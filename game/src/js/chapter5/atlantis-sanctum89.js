// ================= v5.20.0 预览89《银渊圣殿》 · 亚特兰蒂斯失落大圣殿 × 海下失重动作 × 三段长廊填实 =================

// 1) 银月镜泡：串起潜镜深殿、管风琴大厅与钟灵战场。
const M89_BUBBLES_DEF=[
 [3840,1040],[4160,1080],[4640,1160],[4640,940],[4640,760],[4960,1240],[5320,1260],
 [5840,1120],[6180,1080],[6940,1160],[7220,1180],[7480,1060],[7660,920],[7660,760],
 [7840,1060],[8140,1180],[8760,1095],[9160,1095]
];

// 2) 2 处「物理破镜跃出水面 & 高空俯冲砸穿镜面」薄银裂镜天窗！
const M89_SKYLIGHTS=[
 {id:'sky1',x:4640,underY:668,surfY:420,highX:4640,highY:175,name:'潮汐裂镜天窗'},
 {id:'sky2',x:7660,underY:668,surfY:420,highX:7660,highY:155,name:'碎碑裂镜天窗'}
];

// 3) 水晶气泡结界圣所。
const M89_BUBBLE_SANCTUM={x:4860,y:1495,r:315};
const M89_BUBBLE_BENCH={x:4640,y:1520};
const M89_ASTROLABE={x:4860,y:1520};
const M89_SUNDIAL={x:5840,y:1300};
const M89_SUNDIAL_CHEST={x:5920,y:1520};

// 4) 水晶管风琴 5 根琉璃巨柱 + 五音回声琴阶（C5-D5-E5-G5-A5，与第五章 BGM 完美同调！）
const M89_ORGAN_PILLARS=[

 {x:23470,y:1520,freq:523.25,note:'1 Do'},
 {x:23605,y:1520,freq:587.33,note:'2 Re'},
 {x:23740,y:1520,freq:659.25,note:'3 Mi'},
 {x:23875,y:1520,freq:698.46,note:'4 Fa'},
 {x:24010,y:1520,freq:783.99,note:'5 Sol'}
];

const M90_SANCTUM_BOUNDS={x0:4440,x1:10120,yTop:720,yBot:1680,portalLeft:4460,portalRight:10100};
const M90_STAIR_ANCHOR={x:24760,y:1520,topY:1198,innerX:17160,innerY:1520};

// 5) 玫瑰花窗天桥中段：3 面可转小折光镜（合束显形「月光桥」！）
const M89_SKY_MIRRORS=[
 {x:7520,y:-645},
 {x:7760,y:-695},
 {x:8010,y:-735}
];

// 6) 黑镜长堤「三盏沉月引潮灯」（步步点亮 + 倒影独白，零杂兵的神圣终战前奏！）
const M89_CAUSEWAY_LAMPS=[
 {id:'cl1',x:12200,y:420,line:'第一盏沉月灯亮起——远方的幽蓝林风，仍在发梢轻响。'},
 {id:'cl2',x:12800,y:420,line:'第二盏沉月灯亮起——熔城的炉火与风街的铜钟，都在镜中重逢。'},
 {id:'cl3',x:13360,y:420,line:'第三盏沉月灯亮起——前方便是观潮镜台，去与倒影一同聆听潮音吧。'}
];

function mirrorInitAtlantis89(){
 if(!M55)return;
 if(mirrorFlag55('organGate89')||mirrorFlag55('organSolved89'))
  M55.s.flags.organSolved89=M55.s.flags.organGate89=true;
 const midCleared=mirrorFlag55('midBoss89');
 M55.inBubble89=false;
 M55.a89={
  bubbles:M89_BUBBLES_DEF.map(([x,y],i)=>({x,y,r:23,cool:0,ph:i*1.3})),
  breakFx:0, // 物理破镜跃出/俯冲入海慢镜头水花演出计时
  breakDir:'up',
  breakX:0,
  astroAlign:mirrorFlag55('astrolabe89')?3:0, // 浑天仪已对齐环数 0..3
  tideLevel:mirrorFlag55('sundialEbb89')?0:1, // 1=暗银重潮覆盖, 0=退潮显殿！
  organLit:M89_ORGAN_PILLARS.map(()=>mirrorFlag55('organSolved89')),
  progress95:0,pianoCD:[0,0,0,0,0],
  skyLit:M89_SKY_MIRRORS.map(()=>mirrorFlag55('moonBridge89')),
  skyTrial:{active:false,wave:0,done:mirrorFlag55('skyTrial89'),mobs:[]},
  causewayLit:[false,false,false],
  // 海底守护中 Boss「银穹摆钟灵」
  midBoss:mirrorNewMidBoss89(midCleared)
 };
}

function mirrorSanctumWeight90(x,y){
 if(mirrorSample93())return Number(M55.roomId93==='sanctuary');
 const b=M90_SANCTUM_BOUNDS;
 return Number(M55.innerSanctum90||
  (M55.realm==='under'&&x>=b.portalLeft-10&&x<=b.portalRight+10&&y>b.yTop-80));
}

function mirrorInBubble89(x,y){
 const b=M89_BUBBLE_SANCTUM;
 return !mirrorSample93()&&M55.realm==='under'&&!M55.innerSanctum90&&Math.hypot(x-b.x,y-b.y)<b.r;
}

function mirrorResetDepth90(){
 if(M55.depthWalk90?.route93){
  if(M55.depthWalk90.t<2.4)sanctumAudio93.pause();
  resetButtons();jumpBuffer=coyote=attackBufferTime=0;
 }
 Object.assign(M55,{depthWalk90:null,depthFade90:0,depthScale90:1,depthBack90:false});
}

function mirrorClearEcho90(){
 M55.echo=M55.trail=null;
 mirrorEcho88=mirrorSlash88=null;
}

function mirrorLockWalk93(){
 const p=player;
 if(devTools?.fly)devTools.setToggle('fly',false);
 mirrorClearEcho90();
 resetButtons();jumpBuffer=coyote=attackBufferTime=0;
 endMend41();
 C30.snd?.stop();
 Object.assign(C30,{snd:null,hold:0,charge:0,full:false,fireId:-1,lunged:false});
 Object.assign(p,{vx:0,vy:0,on:true,dash:0,attack:0,charged30:false,arc61:false,inv:Math.max(p.inv,1.6)});
}

function mirrorStartDepthWalk90(mode){
 const m=M55,p=player,stair=M90_STAIR_ANCHOR,enter=mode==='enter';
 if(!mirrorReady55()||m.innerSanctum90===enter)return;
 mirrorLockWalk93();
 m.depthWalk90={mode,t:0,dur:enter?1.35:1.18,startX:p.x+p.w/2,startY:stair.y,swapped:false,stepSoundIdx:0};
 m.depthBack90=enter;
 sfx('prism_turn');
}

function mirrorEaseDepth90(u){
 const k=Math.max(0,Math.min(1,u));
 return k*k*(3-2*k);
}

function mirrorTickDepthWalk90(dt){
 const m=M55,p=player,w=m.depthWalk90,s=M90_STAIR_ANCHOR,enter=w.mode==='enter';
 const u=Math.min(1,(w.t+=dt)/w.dur);
 p.vx=p.vy=0;
 if(!w.swapped&&u>=(enter?.85:.18)){
  w.swapped=true;
  m.innerSanctum90=enter;
  m.depthBack90=false;
  m.depthScale90=enter?1:.56;
  if(enter){
   mirrorLand55(s.innerX,s.innerY);
   mirrorSet55('innerSanctumVisited90');
   mirrorSay55('✦ 穿过沉穹主神镜 · 抵达「沉穹镜心内殿」');
  }else{
   mirrorLand55(s.x,s.y);
   p.y=s.topY-p.h;
   mirrorCamera93(true);
  }
 }
 m.depthFade90=enter
  ?mirrorEaseDepth90((u-.78)/.10)*(1-mirrorEaseDepth90((u-.88)/.12))
  :mirrorEaseDepth90(u/.18)*(1-mirrorEaseDepth90((u-.18)/.16));
 if(enter?!w.swapped:w.swapped){
  const k=mirrorEaseDepth90(enter?u/.78:(u-.24)/.76);
  const feet=enter?w.startY+(s.topY-w.startY)*k:s.topY+(s.y-s.topY)*k;
  const bob=Math.abs(Math.sin(k*Math.PI*7))*3.5;
  const x=enter?w.startX+(s.x-w.startX)*k:s.x;
  p.x=x-p.w/2;
  p.y=feet-p.h-bob;
  m.depthScale90=enter?1-.44*k:.56+.44*k;
  const step=Math.min(7,Math.floor(k*7));
  if(step>w.stepSoundIdx){
   w.stepSoundIdx=step;
   tone(523+step*37,.13,'sine',.035);
   mirrorSpawnRipple55(x,feet,.32);
  }
 }
 if(u>=1-1e-8){
  if(!enter)p.y=s.y-p.h;
  mirrorResetDepth90();
  resetButtons();
 }
}

function mirrorExtraSites89(){
 if(!M55||!M55.a89)return [];
 const a=M55.a89,s=M90_STAIR_ANCHOR;
 if(M55.innerSanctum90){
  const sites=[
   {x:s.innerX,y:s.innerY,kind:'mirrorStairExit90',repeatable88:true,name:'沿白玉阶梯返回镜心大殿'},
   {x:17600,y:s.innerY,kind:'mirrorSelfReflect90',repeatable88:true,name:'凝望亚特兰蒂斯壁画巨镜 · 照见自我'}
  ];
  if(!mirrorFlag55('innerSanctumChest90')){
   sites.push({x:17980,y:s.innerY,kind:'innerSanctumChest90',flag88:'innerSanctumChest90',name:'开启沉穹秘藏圣匣'});
  }
  return sites;
 }
 const sites=[{x:s.x,y:s.y,kind:'mirrorStairEnter90',repeatable88:true,name:mirrorFlag55('organSolved89')
  ?'沿纵深白玉阶梯步入主神镜 · 沉穹镜心内殿'
  :'仰望沉穹主神镜（需先奏响星律 '+a.progress95+'/4）'}];
 // 1) 浅滩中段潮汐涨落隐匣 (x=1480, y=432)
 if(!mirrorFlag55('shoreCache89')&&M55.tide<.35){
  sites.push({x:1480,y:432,kind:'shoreCache89',flag88:'shoreCache89',name:'开启潮汐隐匣'});
 }
 // 2) 水晶气泡圣所：失落星象浑天仪
 if(!mirrorFlag55('astrolabe89')){
  sites.push({...M89_ASTROLABE,kind:'astrolabe89',repeatable88:true,name:'转动失落星象浑天仪（'+a.astroAlign+'/3）'});
 }else{
  sites.push({...M89_ASTROLABE,kind:'astrolabeView89',repeatable88:true,name:'仰望苏醒的沉没古塔星束'});
 }
 // 3) 水晶气泡圣所石凳静憩
 sites.push({...M89_BUBBLE_BENCH,kind:'bubbleBench89',repeatable88:true,name:'在气泡圣所石凳暂歇回血'});
 // 4) 星潮日晷水底银钟
 if(!mirrorFlag55('sundialEbb89')){
  sites.push({...M89_SUNDIAL,kind:'sundial89',flag88:'sundialEbb89',name:'敲响星潮日晷 · 退潮显殿'});
 }
 // 5) 退潮后的秘殿星匣
 if(mirrorFlag55('sundialEbb89')&&!mirrorFlag55('sundialCache89')){
  sites.push({...M89_SUNDIAL_CHEST,kind:'sundialCache89',flag88:'sundialCache89',name:'开启退潮秘殿星匣'});
 }
 // 7) 物理破镜高台秘匣 #1 & #2
 if(!mirrorFlag55('skyCache1_89'))sites.push({x:4640,y:175,kind:'skyCache1_89',flag88:'skyCache1_89',name:'开启天窗星光匣'});
 if(!mirrorFlag55('skyCache2_89'))sites.push({x:M89_SKYLIGHTS[1].highX,y:155,kind:'skyCache2_89',flag88:'skyCache2_89',name:'开启东湾星光匣'});
 // 8) 玫瑰花窗天桥东段试炼钟柱 (x=9960, y=-540 -> 9690,-600)
 if(!mirrorFlag55('skyTrial89')&&!a.skyTrial.active){
  sites.push({x:9690,y:-600,kind:'skyTrial89',repeatable88:true,name:'敲响花窗试炼钟 · 开启双波空战'});
 }
 // 9) 中 Boss 银穹摆钟灵重战音叉（通关后可随时再战一场优雅低重力空战！）
 if(mirrorFlag55('midBoss89')&&!a.midBoss.alive){
  sites.push({...M89_MID_FORK,kind:'midBossRematch89',repeatable88:true,name:'轻叩银穹音叉 · 重战银穹摆钟灵'});
 }
 return sites;
}

function mirrorInteractAtlantis89(t){
 if(!M55||!M55.a89)return false;
 const a=M55.a89;
 if(t.kind==='mirrorStairEnter90'){
  if(mirrorFlag55('organSolved89'))mirrorStartDepthWalk90('enter');
  else{
   const litN=a.progress95;
   mirrorSay55('✦ 星律未齐（'+litN+'/4），请向西回到琉璃琴室，聆听晶柱示范',3.4);
  }
  return true;
 }
 if(t.kind==='mirrorStairExit90'){
  mirrorStartDepthWalk90('exit');
  return true;
 }
 if(t.kind==='mirrorSelfReflect90'){
  openDialogue18({
   speaker:'沉穹镜心 · 镜中之我',skin:'parchment',
   pages:[
    '壁画上的古城以碎银与青金石嵌成。潮水漫过五管水晶圣殿，画中人仍在窗边仰望星空。',
    '银蓝的潮光缓缓退下，万千窗影中，镜面留住了你眼里的一点星光。',
    '「海底封存千年，原来整座银殿只为照见每一个不曾熄灭星光的旅人。」'
   ]
  });
  return true;
 }
 if(t.kind==='innerSanctumChest90'){
  if(mirrorFlag55('innerSanctumChest90'))return true;
  mirrorSet55('innerSanctumChest90');
  g30ChangeDust(80);
  player.hp=growthMaxHp30();
  refillFlask452();
  G30.breadShield80=1;g30Save();
  hpEl.textContent=growthHpText30();
  sfx('harp_awaken');burst(t.x,t.y-24,'#ffe9a6',26);
  mirrorSay55('✦ 开启沉穹秘藏圣匣 · 获赠 +80 ✦ 星屑 · 生命与星露瓶回满 · 银月护盾环身！');
  return true;
 }
 if(t.kind==='shoreCache89'){
  mirrorSet55('shoreCache89');g30ChangeDust(35);
  burst(1480,415,'#ffeaa8',24);if(typeof sfx==='function')sfx('harp_awaken');
  mirrorSay55('✦ 潮汐隐匣开启 · 浅滩微潮退去之时赠予你 +35 ✦ 星屑',4);
  return true;
 }
 if(t.kind==='bubbleBench89'){
  player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
  if(typeof refillFlask452==='function')refillFlask452();
  burst(t.x,t.y-24,'#ccf8ff',18);if(typeof sfx==='function')sfx('lamp');
  mirrorSay55('✦ 水晶气泡隔绝寒潮，水声清透如铃 · 生命与星露瓶已满',3.6);
  return true;
 }
 if(t.kind==='astrolabe89'){
  a.astroAlign=Math.min(3,a.astroAlign+1);
  burst(t.x,t.y-70,'#ffeaa8',20);if(typeof sfx==='function')sfx('prism_turn');
  if(typeof tone==='function')tone(440+a.astroAlign*110,.26,'sine',.06);
  if(a.astroAlign>=3){
   mirrorSet55('astrolabe89');g30ChangeDust(40);
   if(typeof sfx==='function')sfx('harp_awaken');
   if(typeof openDialogue18==='function'){
    openDialogue18({
     speaker:'亚特兰蒂斯 · 失落星象浑天仪',skin:'parchment',
     pages:[
      '三环星象严丝合缝咬合——深蓝水雾尽头，三座沉没千年的亚特兰蒂斯星塔依次亮起银白导航光柱！',
      '✦ 沉没古塔已苏醒，获赠 +40 ✦ 星屑。抬头看银渊顶面，薄银裂镜天窗正指引破镜跃出之路！'
     ]
    });
   }else mirrorSay55('✦ 三座沉没古塔导航光束齐亮！+40 ✦ 星屑',4.6);
  }else{
   mirrorSay55('✦ 浑天仪星环转位（'+a.astroAlign+' / 3）· 远海传来低沉星鸣',2.6);
  }
  return true;
 }
 if(t.kind==='astrolabeView89'){
  openDialogue18({
   speaker:'失落星象浑天仪',skin:'parchment',
   pages:['三道沉没古塔的银蓝光柱正笔直刺破深渊水雾，将整座倒悬水城照得通明如梦。']
  });
  return true;
 }
 if(t.kind==='sundial89'){
  mirrorSet55('sundialEbb89');mirrorSyncWorldFlags55();
  burst(t.x,t.y-45,'#ccf8ff',30);if(typeof sfx==='function')sfx('harp_awaken');
  shake=Math.max(shake,5.5);
  mirrorSay55('✦ 星潮日晷回响！下层暗银重潮缓缓退去，沉没雕花星阶与秘室拱门浮现！',4.8);
  return true;
 }
 if(t.kind==='sundialCache89'||t.kind==='skyCache1_89'||t.kind==='skyCache2_89'){
  mirrorSet55(t.kind);g30ChangeDust(45);
  burst(t.x,t.y-22,'#ffeaa6',24);if(typeof sfx==='function')sfx('harp_awaken');
  mirrorSay55('✦ 秘匣轻启 · 获赠 +45 ✦ 星屑！',3.6);
  return true;
 }
 if(t.kind==='skyTrial89'){
  a.skyTrial.active=true;a.skyTrial.wave=1;a.skyTrial.mobs=[];
  mirrorSpawnSkyWave89(1);
  if(typeof sfx==='function')sfx('lamp');
  mirrorSay55('✦ 玫瑰花窗试炼开启（第 1 / 2 波）· 展现空中滑翔与折光身法吧！',3.6);
  return true;
 }
 if(t.kind==='midBossRematch89'){
  if(player.x<M89_MID_ARENA.left+M89_MID_ARENA.wallW)mirrorPlace55(M89_MID_FORK.x,M89_MID_FORK.y);
  a.midBoss=mirrorNewMidBoss89(false);
  mirrorStartMidBoss89(a.midBoss,'✦ 银穹摆钟灵应声苏醒 · 钟庭再战！');
  return true;
 }
 return false;
}

function mirrorSpawnSkyWave89(w){
 const pts=w===1?[[9580,-740,'refractJelly'],[9940,-660,'prismJelly']]:[[9520,-750,'kaleidoPrism'],[9880,-710,'refractJelly'],[10160,-620,'prismJelly']];
 for(const [x,y,type] of pts){
  const mob={type,x,y,baseX:x,baseY:y,minX:x-90,maxX:x+90,hp:3,alive:true,submerged:false,shield:false,facing:-1,rise:1,turn:0,flash:0,cool:1.2,beam:null,state:'patrol',lungeT:0,recoverT:0,afterImg:[],skyWave89:true};
  M55.enemies.push(mob);M55.a89.skyTrial.mobs.push(mob);
  burst(x,y,'#ccf8ff',16);
 }
}

// 触发银月镜泡猛击弹射！（挥剑、冲刺或近身跳都能丝滑触发！）
function mirrorSlingshotBubble89(b){
 const p=player;
 b.cool=2.35;
 let dx=Number(input('right'))-Number(input('left'));
 let dy=Number(input('aimDown'))-Number(input('aimUp'));
 if(!dx&&!dy){dx=(p.face||1)*.45;dy=-1;}
 const mag=Math.hypot(dx,dy)||1;
 p.vx=(dx/mag)*560;
 p.vy=(dy/mag)*650;
 p.on=false;p.dash=0;p.dashReady=true;p.jumps=1;p.inv=Math.max(p.inv,.18);
 burst(b.x,b.y,'#e6feff',22);burst(b.x,b.y,'#ffeaa8',10);
 hitRings.push({x:b.x,y:b.y,life:.34,max:.34,r:38,color:'#ccf8ff'});
 if(typeof sfx==='function')sfx('prism_turn');
 if(typeof tone==='function'){tone(880,.12,'sine',.055);tone(1318,.18,'triangle',.04);}
}

// 物理破镜跃出水面 / 高空俯冲入海！
function mirrorTriggerBreak89(sk,dir){
 const a=M55.a89,p=player;
 a.breakFx=1.0;a.breakDir=dir;a.breakX=sk.x;
 combatHitstop=Math.max(combatHitstop,.065);
 shake=Math.max(shake,6.5);
 if(dir==='up'){
  // 哗啦破镜冲天跃出水面，稳稳高抛落上隐藏高台！
  mirrorPlace55(sk.x,sk.surfY-24);
  p.on=false;p.vy=-720;p.vx=0;p.jumps=1;p.dashReady=true;p.inv=Math.max(p.inv,.8);
  mirrorSpawnRipple55(sk.x,sk.surfY,2.8,'#e8feff');
  mirrorScatter55(sk.x-55,sk.surfY-10,110,28,24);
  if(typeof sfx==='function')sfx('glass_shatter');
  mirrorSay55('✦ 破镜跃出水面！乘银浪直登「'+sk.name+'」上方秘台！',3.6);
 }else{
  // 高空俯冲砸穿镜面直入亚特兰蒂斯！
  mirrorPlace55(sk.x,sk.underY+84);
  p.on=false;p.vy=260;p.dashReady=true;p.inv=Math.max(p.inv,.8);
  mirrorSpawnRipple55(sk.x,sk.underY+30,2.5,'#ccf8ff');
  if(typeof sfx==='function')sfx('mirror_dive');
  mirrorSay55('✦ 俯冲砸穿水镜 · 潜入亚特兰蒂斯失落银渊！',3.2);
 }
}

const organSources95=[
 'assets/audio/organ_n1.mp3','assets/audio/organ_n2.mp3','assets/audio/organ_n3.mp3',
 'assets/audio/organ_n4.mp3','assets/audio/organ_n5.mp3','assets/audio/organ_chord_win.mp3'
];
const organVoices95=organSources95.map(()=>[]),melody95=[0,2,4,3];
function organSound95(i){
 const pool=organVoices95[i];
 let voice=pool.find(v=>v.paused||v.ended);
 if(!voice){
  voice=pool.length<4?new Audio(organSources95[i]):pool.shift();
  pool.push(voice);
 }
 voice.volume=sfxOutput69(settings69.get())*(i===5?.58:.52);voice.currentTime=0;
 voice.play().catch(err=>{if(err.name!=='AbortError')console.warn('琴音播放失败',err.name)});
}
settings69.subscribe(p=>organVoices95.forEach((pool,i)=>pool.forEach(v=>v.volume=sfxOutput69(p)*(i===5?.58:.52))));
function mirrorPlayKey94(i,demo=false){
 const a=M55.a89,k=M89_ORGAN_PILLARS[i];
 organSound95(i);a.pianoCD[i]=.78;
 burst(k.x,k.y-15,'#fff1a5',12);
 if(demo||mirrorFlag55('organSolved89')||a.demo95)return;
 const ok=melody95[a.progress95]===i;
 a.progress95=ok?a.progress95+1:0;
 a.organLit.fill(false);
 for(let j=0;j<a.progress95;j++)a.organLit[melody95[j]]=true;
 if(a.progress95<4){
  mirrorSay55((ok?'':'再试一次 · ')+'星律共鸣 '+a.progress95+'/4 · 西侧晶柱可重听',2);
  return;
 }
 a.organLit.fill(true);a.pianoCD.fill(.78);organSound95(5);
 M55.s.flags.organGate89=true;mirrorSet55('organSolved89');g30ChangeDust(60);
 refillFlask452();
 mirrorSay55('✦ 星律合鸣 · 中央圣坛主神镜已苏醒 · +60 ✦',5);
}
function mirrorTickHall94(dt,p,x,y){
 const a=M55.a89,d=a.demo95;
 for(let i=0;i<5;i++)a.pianoCD[i]=Math.max(0,a.pianoCD[i]-dt);
 if(d&&(d.wait-=dt)<=0){
  const i=melody95[d.index++];
  mirrorPlayKey94(i,true);d.wait=.87;
  mirrorSay55('聆听星律 · '+M89_ORGAN_PILLARS[i].note+'   '+d.index+'/4',.85);
  if(d.index===4)a.demo95=null;
 }
 const key=p.on&&Math.abs(y-1520)<8?M89_ORGAN_PILLARS.findIndex(k=>Math.abs(x-k.x)<48):-1;
 if(key>=0&&key!==a.foot94&&!d)mirrorPlayKey94(key);
 a.foot94=key;
 mirrorTickMidBoss89(dt,p);
}

// 近战联动：银月镜泡猛击、管风琴巨柱、天桥三面转镜、银穹摆钟灵中 Boss！
function mirrorMeleeAtlantis89(ox,oy,angle,reach){
 if(!M55||!M55.a89)return;
 const a=M55.a89,p=player,hit=(x,y,r)=>attackArcHits(ox,oy,angle,x,y,r,reach);
 for(const b of a.bubbles){
  if(b.cool<=0&&hit(b.x,b.y,b.r+18)){mirrorSlingshotBubble89(b);break;}
 }
 const key=M89_ORGAN_PILLARS.findIndex(k=>hit(k.x,k.y-18,29));
 if(key>=0)mirrorPlayKey94(key);
 if(!mirrorFlag55('moonBridge89')){
  M89_SKY_MIRRORS.forEach((sm,i)=>{
   if(!a.skyLit[i]&&hit(sm.x,sm.y,34)){
    a.skyLit[i]=true;burst(sm.x,sm.y,'#ffeaa8',18);if(typeof sfx==='function')sfx('prism_turn');
    if(a.skyLit.every(Boolean)){
     mirrorSet55('moonBridge89');mirrorSyncWorldFlags55();
     if(typeof sfx==='function')sfx('harp_awaken');
     mirrorSay55('✦ 三面转镜折光合束 · 玫瑰花窗「月光桥」凝结显形！',4.2);
    }else mirrorSay55('✦ 折光天桥镜点亮（'+a.skyLit.filter(Boolean).length+'/3）',2.4);
   }
  });
 }
 // 高空俯冲下劈砸穿表海薄银裂镜漩涡！
 if(M55.realm==='surface'&&Math.sin(angle)>.6){
  for(const sk of M89_SKYLIGHTS){
   if(Math.abs(p.x+p.w/2-sk.x)<56&&Math.abs(p.y+p.h-sk.surfY)<42){
    mirrorTriggerBreak89(sk,'down');break;
   }
  }
 }
 // 打击中 Boss「银穹摆钟灵」
 const mb=a.midBoss;
 if(mb.alive&&mb.engaged&&mb.last!==p.attackId&&hit(mb.x,mb.y,44)){
  mb.last=p.attackId;mirrorHitMidBoss89(growthDeal30(mb.x,mb.y-36));
 }
}

const M89_MID_FORK={x:26080,y:1520};
const M89_MID_WINDUP=[.62,.78,.58];
const M89_MID_RECOVERY=[1.65,1.85,1.5];
const M89_MID_FANS=[[-.24,0,.24],[-.48,-.30,-.12,.20,.40]];
const M89_MID_RING_LIFE=1.8;

function mirrorNewMidBoss89(cleared){
 const maxHp=24;
 return {
  x:M89_MID_ARENA.x,y:M89_MID_ARENA.y-160,hp:cleared?0:maxHp,maxHp,
  alive:!cleared,engaged:false,phase:1,clock:1.05,step:0,flash:0,sway:0,
  windup:null,rings:[]
 };
}

function mirrorLockMidBoss89(mb,engaged){
 mb.engaged=engaged;
 if(M55.roomId93==='sanctuary'){
  M55.enemies=engaged?[]:M55.sanctuaryEnemies95;
  if(engaged)for(const b of enemyShots)if(b.echo95)b.life=0;
 }
 for(const wall of platforms)if(wall.midBossWall89)wall.gone=!engaged;
}

function mirrorClearMidBossAttacks89(mb){
 mb.windup=null;
 mb.rings.length=0;
 for(const s of enemyShots)if(s.midBoss89)s.life=0;
}

function mirrorResetMidBoss89(){
 const a=M55.a89,mb=a.midBoss;
 mirrorLockMidBoss89(mb,false);
 mirrorClearMidBossAttacks89(mb);
 a.midBoss=mirrorNewMidBoss89(mirrorFlag55('midBoss89'));
}

function mirrorStartMidBoss89(mb,line){
 mirrorLockMidBoss89(mb,true);
 sfx('boss_roar');
 mirrorSay55(line,3.6);
}

function mirrorHitMidBoss89(dmg){
 const mb=M55.a89.midBoss;
 if(!mb.alive||!mb.engaged)return;
 mb.hp=Math.max(0,+(mb.hp-dmg).toFixed(3));mb.flash=.18;
 burst(mb.x,mb.y,'#ccf8ff',16);sfx('impact_boss');
 shake=Math.max(shake,4);combatHitstop=Math.max(combatHitstop,.04);
 if(mb.hp<=0){
  mb.alive=false;
  mirrorLockMidBoss89(mb,false);
  mirrorClearMidBossAttacks89(mb);
  const first=!mirrorFlag55('midBoss89');
  mirrorSet55('midBoss89');
  if(first)g30ChangeDust(40);
  burst(mb.x,mb.y,'#ffeaa8',38);sfx('harp_awaken');
  const next=mirrorFlag55('mirrorEcho')?'镜影回溯的银辉依旧与你同在':'前往镜影圣坛捧起《镜影回溯》';
  mirrorSay55(first?'✦ 银穹摆钟灵化作清音归寂 · '+next+'！(+40 ✦)':'✦ 银穹摆钟灵再次归寂 · 优雅绝伦的低重力空战！',4.8);
 }else if(mb.phase===1&&mb.hp<=12){
  mb.phase=2;mb.step=0;mb.clock=1.05;mb.flash=.3;
  mirrorClearMidBossAttacks89(mb);
  shake=Math.max(shake,8);combatHitstop=Math.max(combatHitstop,.11);
  burst(mb.x,mb.y,'#ffeaa8',42);
  sfx('boss_roar');
  mirrorSay55('✦ 银穹摆钟灵 · 第二幕：双摆潮鸣！',3.4);
 }
}

function mirrorFireMidBossShot89(mb,angle,speed,turn,crescent89=false){
 enemyShots.push({
  x:mb.x,y:mb.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:3.2,
  r:crescent89?7:8,col:crescent89?'#fff0bd':'#ccf8ff',angle,speed,turn,crescent89,midBoss89:true
 });
}

function mirrorTickMidBoss89(dt,p){
 const mb=M55.a89.midBoss,arena=M89_MID_ARENA;
 if(!mb.alive)return;
 const px=p.x+p.w/2,py=p.y+p.h/2,under=M55.realm==='under';
 if(!mb.engaged){
  // 整个碰撞箱通过锁墙后再关门。
  if(under&&Math.abs(px-arena.x)<220&&p.x>=arena.left+arena.wallW&&p.x+p.w<=arena.right&&py>920&&p.y+p.h<=arena.y+8){
   mirrorStartMidBoss89(mb,'✦ 海底守护者「银穹摆钟灵」现身 · 二段跳登台，冲刺穿过钟波！');
  }
  return;
 }
 if(!under||px<arena.left||px>arena.right+arena.wallW||py>arena.y+60){
  mirrorResetMidBoss89();
  return;
 }

 const second=mb.phase===2;
 mb.flash=Math.max(0,mb.flash-dt);
 mb.sway+=dt*(second?1.58:1.18);
 const tx=arena.x+Math.sin(mb.sway)*185;
 const ty=arena.y-154+(second?Math.sin(mb.sway*2):Math.cos(mb.sway*1.6))*68;
 mb.x+=(tx-mb.x)*Math.min(1,dt*3.5);
 mb.y+=(ty-mb.y)*Math.min(1,dt*3.5);

 for(const s of enemyShots)if(s.midBoss89&&s.turn&&s.life>0){
  s.angle+=s.turn*dt;
  s.vx=Math.cos(s.angle)*s.speed;
  s.vy=Math.sin(s.angle)*s.speed;
 }
 for(const ring of mb.rings){
  let elapsed=dt;
  if(ring.delay>0){
   ring.delay-=dt;
   if(ring.delay>0)continue;
   elapsed=-ring.delay;
   sfx('prism_turn');
  }
  ring.r+=elapsed*270;ring.life-=elapsed;
  if(ring.life>0&&p.dash<=0&&Math.abs(Math.hypot(px-ring.x,py-ring.y)-ring.r)<16){
   hurt();
   if(!mb.engaged)return; // hurt() can respawn and reset the encounter synchronously.
  }
 }
 mb.rings=mb.rings.filter(ring=>ring.life>0);

 mb.clock-=dt;
 if(mb.clock<=0){
  if(!mb.windup){
   const move=mb.step;
   mb.windup={move,aim:Math.atan2(py-mb.y,px-mb.x),spin:mb.sway};
   mb.clock=M89_MID_WINDUP[move];
  }else{
   const {move,aim,spin}=mb.windup;
   if(move===0){
    const count=second?8:6;
    for(let i=0;i<count;i++){
     const turn=second?(i%2?-1.08:1.08):.78;
     mirrorFireMidBossShot89(mb,spin+i*Math.PI*2/count,second?182:148,turn);
    }
    tone(659,.22,'sine',.055);
   }else if(move===1){
    const ring={x:mb.x,y:mb.y,r:24,life:M89_MID_RING_LIFE,delay:0};
    mb.rings.push(ring);
    if(second)mb.rings.push({...ring,delay:.45});
    sfx('prism_turn');
   }else{
    for(const offset of M89_MID_FANS[second?1:0]){
     mirrorFireMidBossShot89(mb,aim+offset,second?245:225,0,true);
    }
    tone(784,.18,'triangle',.04);
   }
   mb.windup=null;
   mb.step=(move+1)%3;
   mb.clock=M89_MID_RECOVERY[move]-(second?.15:0);
  }
 }

 for(const s of shots){
  if(s.life<=0||s.hitSet88?.has(mb)||Math.hypot(s.x-mb.x,s.y-mb.y)>=44+(s.r||0))continue;
  if(s.empowered62==='prism')prismBounce88(s,mb);
  else s.life=0;
  mirrorHitMidBoss89(growthShot30(s));
  if(!mb.alive)return;
 }
 if(p.dash<=0&&Math.hypot(px-mb.x,py-mb.y)<38)hurt();
}

// 每帧驱动亚特兰蒂斯大圣殿、镜泡、破镜天窗、回声琴阶、长堤三灯与银穹摆钟灵！
function mirrorTickAtlantis89(dt){
 if(!M55||!M55.a89)return;
 const a=M55.a89,p=player,px=p.x+p.w/2,py=p.y+p.h/2,feetY=p.y+p.h;
 const inSancNow=mirrorSanctumWeight90(px,py);
 M55.sanctumInside90+=(inSancNow-M55.sanctumInside90)*Math.min(1,dt*4.2);
 if(M55.sanctumChimeCD92>0)M55.sanctumChimeCD92=Math.max(0,M55.sanctumChimeCD92-dt);
 // 跨过西正门厚石门洞进入圣殿瞬间：奏响低沉空灵的大教堂石钟五度和弦 + 柔和圣光涌入仪式感！
 if(inSancNow&&!M55.wasInSanctum92&&M55.realm==='under'&&!M55.innerSanctum90&&px>4450&&px<4700&&M55.sanctumChimeCD92<=0){
  M55.sanctumChimeCD92=4.5;
  M55.sanctumGlow92=1;
  if(typeof tone==='function'){
   tone(146.83,.95,'sine',.055); // D3 低沉圣殿共鸣底音
   tone(220.00,.82,'triangle',.032); // A3 五度石钟泛音
   tone(293.66,.68,'sine',.024); // D4 清透余韵
  }
 }
 M55.wasInSanctum92=!!inSancNow;
 if(M55.depthWalk90){mirrorTickDepthWalk90(dt);return}
 if(M55.innerSanctum90)return;

 // A. 判断是否置身干爽的「水下水晶气泡结界圣所」（穿膜切换干爽重力与清脆音效！）
 const wasIn=M55.inBubble89;
 M55.inBubble89=mirrorInBubble89(px,py);
 if(M55.inBubble89!==wasIn){
  hitRings.push({x:px,y:py,life:.32,max:.32,r:28,color:'#dffaff'});
  if(typeof tone==='function')tone(M55.inBubble89?784:523,.16,'sine',.05);
  if(M55.inBubble89&&!mirrorFlag55('visitedBubble89')){
   mirrorSet55('visitedBubble89');
   mirrorSay55('✦ 穿过水晶气泡结界膜 · 水声变得清透，眼前是失落的亚特兰蒂斯浑天仪圣所',4.2);
  }
 }

 // B. 暗银重潮平稳退潮动画
 const targetTide=mirrorFlag55('sundialEbb89')?0:1;
 a.tideLevel+=(targetTide-a.tideLevel)*Math.min(1,dt*1.8);
 if(a.breakFx>0)a.breakFx=Math.max(0,a.breakFx-dt*1.4);

 // C. 银月镜泡猛击弹射（冲刺穿透或近身按跳触发）。
 const bubbleJump=M55.bubbleJump89;
 M55.bubbleJump89=false;
 for(const b of a.bubbles){
  if(b.cool>0){b.cool=Math.max(0,b.cool-dt);continue;}
  if(Math.hypot(px-b.x,py-b.y)<b.r+24&&(p.dash>0||bubbleJump)){
   mirrorSlingshotBubble89(b);
  }
 }

 // D. 物理破镜跃出水面检测（海底向上冲刺/上升撞穿薄银裂镜天窗！）
 if(M55.realm==='under'&&a.breakFx<=0&&p.y<698&&p.vy<-120){
  for(const sk of M89_SKYLIGHTS){
   if(Math.abs(px-sk.x)<76){mirrorTriggerBreak89(sk,'up');break;}
  }
 }

 // E. 水晶管风琴巨柱（潜冲穿越 / 折光星纹远射命中皆可点亮！）+ 水底五音回声琴阶！
 // F. 玫瑰花窗天桥试炼双波检测
 if(a.skyTrial.active){
  a.skyTrial.mobs=a.skyTrial.mobs.filter(m=>m.alive);
  if(!a.skyTrial.mobs.length){
   if(a.skyTrial.wave===1){
    a.skyTrial.wave=2;mirrorSpawnSkyWave89(2);
    mirrorSay55('✦ 花窗试炼（第 2 / 2 波）· 虹光护卫降临！',3);
   }else{
    a.skyTrial.active=false;a.skyTrial.done=true;
    mirrorSet55('skyTrial89');g30ChangeDust(55);
    if(typeof sfx==='function')sfx('harp_awaken');
    mirrorSay55('✦ 玫瑰花窗试炼达成！高廊虹光绽放 · 获赠 +55 ✦ 星屑！',4.4);
   }
  }
 }

 // G. 黑镜长堤「三盏沉月引潮灯」步步点亮 + 倒影独白仪式感前奏！
 if(M55.realm==='surface'&&px>11800&&px<13800){
  M89_CAUSEWAY_LAMPS.forEach((cl,i)=>{
   if(!a.causewayLit[i]&&Math.abs(px-cl.x)<95){
    a.causewayLit[i]=true;
    mirrorSpawnRipple55(cl.x,cl.y,1.6,'#b8f4ff');
    burst(cl.x,cl.y-55,'#ffeaa8',20);
    if(typeof sfx==='function')sfx('lamp');
    if(typeof openBubble81==='function')openBubble81(cl.x,cl.y-92,'沉月引潮灯',cl.line,4.6);
    else mirrorSay55('✦ '+cl.line,4.2);
   }
  });
 }

 mirrorTickMidBoss89(dt,p);
}

// 精致雕花鎏金白玉圣匣（彻底取代旧版 32px 简陋方盒！）
function mirrorDrawReliquary90(x,y,opened=false,big=false){
 const s=big?1.22:1;
 g.save();g.translate(x,y);g.scale(s,s);
 if(!opened){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.46+.18*Math.sin(M55.t*3+x*.02);
  g.drawImage(MC55.gold,-34,-44,68,68);g.restore();
 }
 g.fillStyle=opened?'#3d5a78':'#88b2d4';
 g.fillRect(-20,-16,40,16);
 g.fillStyle=opened?'#537496':'#dceeff';
 g.beginPath();g.moveTo(-22,-15);g.quadraticCurveTo(0,-30,22,-15);g.closePath();g.fill();
 g.strokeStyle=opened?'#8ab0cc':'#f6dc9b';g.lineWidth=1.8;
 g.strokeRect(-20,-16,40,16);
 g.beginPath();g.moveTo(-22,-15);g.quadraticCurveTo(0,-30,22,-15);g.stroke();
 g.fillStyle=opened?'#7ea4c2':'#f6dc9b';
 g.fillRect(-20,-17,5,17);g.fillRect(15,-17,5,17);
 mirrorGem55(0,-13,opened?4:6.5,opened?'#9cc6df':'#fff6cc');
 g.restore();
}

// 概念图同款金色八芒星芒十字 + 细金星环（悬于主神镜与内殿壁画巨镜正上方！）
function mirrorDrawStarCross90(x,y,sc=1,t=0){
 const pulse=.88+.16*Math.sin(t*2.6);
 g.save();g.translate(x,y);g.scale(sc,sc);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.58*pulse;
 g.drawImage(MC55.gold,-52,-52,104,104);g.restore();
 g.strokeStyle='rgba(255,240,188,.68)';g.lineWidth=1.2;
 g.beginPath();g.arc(0,0,22,0,Math.PI*2);g.stroke();
 g.fillStyle='#fff9de';
 g.beginPath();
 g.moveTo(0,-42*pulse);g.quadraticCurveTo(3.2,-4.5,32*pulse,0);
 g.quadraticCurveTo(3.2,4.5,0,46*pulse);g.quadraticCurveTo(-3.2,4.5,-32*pulse,0);
 g.quadraticCurveTo(-3.2,-4.5,0,-42*pulse);g.closePath();g.fill();
 g.fillStyle='#ffe49e';
 g.beginPath();
 g.moveTo(0,-15);g.lineTo(13,0);g.lineTo(0,15);g.lineTo(-13,0);g.closePath();g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.arc(0,0,4.2,0,Math.PI*2);g.fill();
 g.restore();
}

// 极远景沉没星环巨构剪影 + 三座亚特兰蒂斯古塔导航光束
function mirrorDrawAtlantisBg89(view,h,under){
 if(!M55||!M55.a89||M55.innerSanctum90)return;
 const a=M55.a89,t=M55.t;
 g.save();
 const cx=cam+view*.52-Math.sin(cam*.00025)*140,cy=1060;
 g.globalAlpha=.14*under*(1-(M55.sanctumInside90||0)*.55);
 g.strokeStyle='#b4ecff';g.lineWidth=3.2;
 g.beginPath();g.arc(cx,cy,260,0,Math.PI*2);g.stroke();
 g.lineWidth=1.5;g.setLineDash([14,10]);
 g.save();g.translate(cx,cy);g.rotate(t*.06);
 g.beginPath();g.arc(0,0,215,0,Math.PI*2);g.stroke();
 for(let i=0;i<8;i++){
  const ang=i*Math.PI/4;
  g.beginPath();g.moveTo(Math.cos(ang)*195,Math.sin(ang)*195);g.lineTo(Math.cos(ang)*272,Math.sin(ang)*272);g.stroke();
 }
 g.restore();g.setLineDash([]);

 if(a.astroAlign>=3){
  g.globalCompositeOperation='lighter';
  for(const tx of [3880,5200,7220]){
   if(tx<cam-220||tx>cam+view+220)continue;
   const bg=g.createLinearGradient(tx,640,tx,1560);
   bg.addColorStop(0,'rgba(218,252,255,.28)');bg.addColorStop(.6,'rgba(130,224,255,.14)');bg.addColorStop(1,'rgba(255,236,178,.24)');
   g.globalAlpha=(.58+.18*Math.sin(t*2+tx))*under;
   g.fillStyle=bg;g.fillRect(tx-26,640,52,920);
   g.strokeStyle='rgba(255,244,200,.42)';g.lineWidth=1.4;
   g.beginPath();g.moveTo(tx,640);g.lineTo(tx,1560);g.stroke();
  }
 }
 g.restore();
}

// 独立秘境：沉穹镜心内殿 (x = 17000..18200, y = 1520) —— 亚特兰蒂斯壁画巨镜 × 镜中之我 × 沉穹秘藏圣匣！
function mirrorDrawInnerSanctum90(view,h){
 const t=M55.t,floorY=M90_STAIR_ANCHOR.y;
 g.save();
 // 1) 西侧归途白玉镜阶门 (x=17160, y=1520)
 g.save();g.translate(17160,floorY);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.42+.14*Math.sin(t*2.4);
 g.drawImage(MC55.pearl,-56,-132,112,132);g.restore();
 const dg=g.createLinearGradient(0,-118,0,0);
 dg.addColorStop(0,'rgba(216,248,255,.48)');dg.addColorStop(1,'rgba(116,192,240,.18)');
 g.fillStyle=dg;
 g.beginPath();g.moveTo(-34,0);g.lineTo(-34,-74);g.quadraticCurveTo(0,-124,34,-74);g.lineTo(34,0);g.closePath();g.fill();
 g.strokeStyle='#eef9ff';g.lineWidth=3.2;g.stroke();
 g.strokeStyle='#f6dc9b';g.lineWidth=1.4;
 g.beginPath();g.moveTo(-27,0);g.lineTo(-27,-70);g.quadraticCurveTo(0,-112,27,-70);g.lineTo(27,0);g.stroke();
 g.strokeStyle='rgba(255,242,196,.55)';g.lineWidth=1.3;
 for(let i=0;i<5;i++){const w=24-i*3,y=-6-i*11;g.beginPath();g.moveTo(-w,y);g.lineTo(w,y);g.stroke();}
 g.restore();

 // 2) 中央宏伟地标：亚特兰蒂斯沉没壁画巨镜 (CH5_ART.gate @ x=17600, y=1520)
 g.save();
 const gx=17600,gy=floorY;
 g.fillStyle='#bdd6ec';g.fillRect(gx-210,gy-10,420,10);
 g.fillStyle='#e6f4ff';g.fillRect(gx-182,gy-20,364,10);
 g.fillStyle='#f6dc9b';g.fillRect(gx-182,gy-21,364,1.8);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.46+.16*Math.sin(t*2.1);
 g.drawImage(MC55.aurora,gx-195,gy-330,390,340);g.restore();
 if(ch5Ok('gate')){
  const gw=368,gh=gw*(CH5_ART.gate.naturalHeight/CH5_ART.gate.naturalWidth);
  g.drawImage(CH5_ART.gate,gx-gw/2,gy-18-gh,gw,gh);
  const cy=gy-18-gh*.49;
  g.save();g.beginPath();g.arc(gx,cy,76,0,Math.PI*2);g.clip();
  g.globalAlpha=.36+.08*Math.sin(t*2);
  g.drawImage(MC55.pearl,gx-88,cy-88,176,176);
  g.globalAlpha=1;g.translate(0,Math.sin(t*1.8)*2);
  mirrorDrawLiveReflect92(gx,cy,76,76,0,.94,440,1.22);
  g.restore();
  mirrorDrawStarCross90(gx,gy-18-gh-34,1.08,t);
 }
 mirrorDrawCrystalCluster90(gx-210,gy,1.08);
 mirrorDrawCrystalCluster90(gx+210,gy,1.08);
 g.restore();

 // 3) 东侧沉穹秘藏圣匣 (x=17980, y=1520)
 mirrorDrawReliquary90(17980,floorY,mirrorFlag55('innerSanctumChest90'),true);
 g.restore();
}

// 160px+ 史诗绘本重绘 · 海底守护中 Boss「银穹摆钟灵」（对标第五章潮汐观测者神性雕工！）
function mirrorDrawMidBoss90(mb,view){
 const t=M55.t,second=mb.phase===2;
 const gold=second?'#ffe28a':'#f6dc9b',cyan=second?'#d2f8ff':'#9beeff';
 g.save();
 g.translate(mb.x,mb.y);

 if(mb.windup){
  const {move,aim,spin}=mb.windup;
  const progress=1-mb.clock/M89_MID_WINDUP[move];
  g.save();g.globalAlpha=.42+.55*progress;
  if(move===0){
   const count=second?8:6;
   for(let i=0;i<count;i++){
    const a=spin+i*Math.PI*2/count;
    mirrorGem55(Math.cos(a)*86,Math.sin(a)*86,6.5,'#ccf8ff');
   }
  }else if(move===1){
   const r=92-54*progress;
   mirrorOval55(0,0,r,r,'#b8f6ff',2.4);
   if(second)mirrorOval55(0,0,r+20,r+20,'#ffe69e',1.8);
  }else{
   for(const d of M89_MID_FANS[second?1:0]){
    const a=aim+d;
    mirrorLine55(Math.cos(a)*46,Math.sin(a)*46,Math.cos(a)*152,Math.sin(a)*152,'#ffeaa8',2.2);
   }
  }
  g.restore();
 }

 g.save();g.globalCompositeOperation='lighter';
 g.globalAlpha=second?.54:.36;
 g.drawImage(second?MC55.gold:MC55.aurora,-96,-96,192,192);
 if(mb.flash>0){
  g.globalAlpha=Math.min(.88,mb.flash*5);
  g.drawImage(MC55.pearl,-92,-92,184,184);
 }
 g.restore();

 // 1) 双层反向旋转 12 宫刻度香槟金星盘时钟外环（直径 156px）
 for(let k=0;k<2;k++){
  g.save();g.rotate(t*(k===0?.24:-.34)+(second?t*.18:0));
  const rx=k===0?78:60,ry=k===0?78:60;
  g.strokeStyle=k===0?gold:'rgba(202,244,255,.78)';g.lineWidth=k===0?2.4:1.6;
  g.beginPath();g.arc(0,-6,rx,0,Math.PI*2);g.stroke();
  const ticks=k===0?12:8;
  for(let i=0;i<ticks;i++){
   const a=i*Math.PI*2/ticks;
   const x1=Math.cos(a)*(rx-6),y1=-6+Math.sin(a)*(ry-6);
   const x2=Math.cos(a)*(rx+(i%3===0?9:4)),y2=-6+Math.sin(a)*(ry+(i%3===0?9:4));
   mirrorLine55(x1,y1,x2,y2,gold,i%3===0?2.2:1.2);
   if(k===0&&i%3===0)mirrorGem55(Math.cos(a)*(rx+10),-6+Math.sin(a)*(ry+10),4.5,gold);
  }
  g.restore();
 }

 // 2) 扫摆长柄琉璃星刃钟摆 + 弧形残影尾迹
 const pendAng=Math.sin(mb.sway)*(second?.46:.34);
 g.save();
 g.globalAlpha=.26;
 g.strokeStyle=second?'#ffe598':'#a8f4ff';g.lineWidth=14;g.lineCap='round';
 g.beginPath();g.arc(0,-10,92,Math.PI*.5-Math.abs(pendAng)-.12,Math.PI*.5+Math.abs(pendAng)+.12);g.stroke();
 g.restore();
 g.save();g.translate(0,-10);g.rotate(pendAng);
 mirrorLine55(0,8,0,86,gold,3.2);
 mirrorLine55(0,12,0,82,'#ffffff',1.1);
 const bg=g.createLinearGradient(-16,66,16,104);
 bg.addColorStop(0,'#f6fdff');bg.addColorStop(.5,cyan);bg.addColorStop(1,'#4b85bd');
 g.fillStyle=bg;
 g.beginPath();g.moveTo(0,62);g.lineTo(18,84);g.lineTo(0,108);g.lineTo(-18,84);g.closePath();g.fill();
 g.strokeStyle=gold;g.lineWidth=1.8;g.stroke();
 mirrorGem55(0,84,8,'#fff8d6');
 g.restore();

 // 3) 三层对称展开的通透水晶极光天使羽翼（总翼展 ~220px！）
 for(const d of [-1,1]){
  g.save();g.scale(d,1);
  const flap=Math.sin(mb.sway*1.65)*.14;
  const tiers=[
   {rot:-.24+flap,len:106,w:24,y:-24,a:.90},
   {rot:.06+flap*.8,len:92,w:20,y:-8,a:.76},
   {rot:.34+flap*.6,len:72,w:16,y:8,a:.62}
  ];
  for(const tr of tiers){
   g.save();g.translate(16,tr.y);g.rotate(tr.rot);
   const wg=g.createLinearGradient(0,0,tr.len,0);
   wg.addColorStop(0,'rgba(244,252,255,'+tr.a+')');
   wg.addColorStop(.55,second?'rgba(255,232,164,.62)':'rgba(146,226,255,.58)');
   wg.addColorStop(1,'rgba(90,156,224,.10)');
   g.fillStyle=wg;
   g.beginPath();g.moveTo(0,0);
   g.quadraticCurveTo(tr.len*.45,-tr.w,tr.len,-4);
   g.quadraticCurveTo(tr.len*.52,tr.w*.75,0,10);g.closePath();g.fill();
   g.strokeStyle=gold;g.lineWidth=1.3;g.stroke();
   mirrorLine55(6,2,tr.len*.72,-2,'rgba(255,255,255,.65)',1);
   g.restore();
  }
  g.restore();
 }

 // 4) 飘逸下垂月纱圣衣飘带
 const veil=g.createLinearGradient(0,-10,0,76);
 veil.addColorStop(0,'rgba(242,252,255,.88)');veil.addColorStop(.55,'rgba(128,214,250,.48)');veil.addColorStop(1,'rgba(110,152,232,0)');
 for(let i=-2;i<=2;i++){
  const sw=Math.sin(t*2.4+i)*9;
  g.fillStyle=veil;
  g.beginPath();g.moveTo(i*7,-8);
  g.quadraticCurveTo(i*14+sw,28,i*11+sw*1.2,66-Math.abs(i)*7);
  g.quadraticCurveTo(i*6+sw*.5,30,i*4,-8);g.closePath();g.fill();
 }

 // 5) 汉白玉雕花新月冠神性面具 + 胸口脉动菱晶核
 g.fillStyle=gold;
 g.beginPath();g.arc(0,-54,18,Math.PI*.16,Math.PI*.84,true);
 g.arc(0,-59,14,Math.PI*.84,Math.PI*.16,false);g.closePath();g.fill();
 mirrorGem55(0,-64,8,'#fff8d6');
 const mg=g.createLinearGradient(-24,-54,24,-10);
 mg.addColorStop(0,mb.flash>0?'#ffffff':'#f8fdff');mg.addColorStop(.65,'#cde6f8');mg.addColorStop(1,'#84aed4');
 g.fillStyle=mg;
 g.beginPath();g.moveTo(-24,-46);g.quadraticCurveTo(0,-58,24,-46);
 g.bezierCurveTo(22,-26,14,-14,0,-8);g.bezierCurveTo(-14,-14,-22,-26,-24,-46);g.closePath();g.fill();
 g.strokeStyle=gold;g.lineWidth=2;g.stroke();
 for(const d of [-1,1]){
  g.strokeStyle=second?'#ffae48':'#3980c2';g.lineWidth=2.6;g.lineCap='round';
  g.beginPath();g.moveTo(d*6,-32);g.quadraticCurveTo(d*12,-28,d*18,-35);g.stroke();
  g.strokeStyle='#e8feff';g.lineWidth=1.1;g.stroke();
 }
 const cr=15+Math.sin(t*3.8)*2;
 g.save();g.globalCompositeOperation='lighter';g.drawImage(MC55.pearl,-42,-36,84,84);g.restore();
 mirrorOval55(0,6,cr,cr,cyan);mirrorOval55(0,6,cr,cr,gold,2.6);
 mirrorGem55(0,6,cr*.72,'#ffffff');
 g.restore();
}

// 世界前景绘制：内殿、气泡圣庭、浑天仪、退潮日晷三层柔浪、手绘管风琴与2.5D纵深白玉阶梯×主神镜、镜泡、天桥转镜、黑镜长堤灯柱、160px+中Boss！
function mirrorDrawAtlantis89(view,h){
 if(!M55||!M55.a89)return;
 const a=M55.a89,t=M55.t;
 if(M55.innerSanctum90){
  mirrorDrawInnerSanctum90(view,h);
  return;
 }
 g.save();

 // 1) 浅滩潮汐隐匣 (x=1480, y=432)
 if(!mirrorFlag55('shoreCache89')&&1480>cam-80&&1480<cam+view+80&&camY<520){
  const vis=Math.max(0,Math.min(1,(.5-M55.tide)/.5));
  if(vis>.08){g.save();g.globalAlpha=vis;mirrorDrawReliquary90(1480,432,false,false);g.restore();}
 }

 // 2) 物理破镜天窗（海底顶部薄银裂镜 + 表海微光漩涡 + 破镜高台秘匣）
 for(const sk of M89_SKYLIGHTS){
  if(sk.x<cam-140||sk.x>cam+view+140)continue;
  if(camY+h>580){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.68+.24*Math.sin(t*3.2);
   g.strokeStyle='#e8feff';g.lineWidth=2.6;
   g.beginPath();g.ellipse(sk.x,sk.underY,62,10,0,0,Math.PI*2);g.stroke();
   g.strokeStyle='#ffeaa8';g.lineWidth=1.4;
   g.beginPath();g.moveTo(sk.x-36,sk.underY);g.lineTo(sk.x,sk.underY-18);g.lineTo(sk.x+36,sk.underY);g.stroke();
   g.restore();
  }
  if(camY<520){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.45+.2*Math.sin(t*2.8);
   g.strokeStyle='#b8f6ff';g.lineWidth=2;
   g.beginPath();g.ellipse(sk.x,sk.surfY+2,44,8,0,0,Math.PI*2);g.stroke();
   g.restore();
   const flag=sk.id==='sky1'?'skyCache1_89':'skyCache2_89';
   if(!mirrorFlag55(flag))mirrorDrawReliquary90(sk.highX,sk.highY,false,false);
  }
 }

 // 3) 银月镜泡猛击弹射
 for(const b of a.bubbles){
  if(b.x<cam-60||b.x>cam+view+60||b.y<camY-60||b.y>camY+h+60)continue;
  const yy=b.y+Math.sin(t*2.4+b.ph)*6;
  g.save();
  if(b.cool>0){
   g.globalAlpha=.24;g.strokeStyle='#9be6ff';g.lineWidth=1.2;g.setLineDash([4,4]);
   g.beginPath();g.arc(b.x,yy,b.r*.7,0,Math.PI*2);g.stroke();g.setLineDash([]);
  }else{
   g.globalCompositeOperation='lighter';
   g.globalAlpha=.52;g.drawImage(MC55.pearl,b.x-38,yy-38,76,76);
   g.globalAlpha=.92;
   const bg=g.createRadialGradient(b.x-7,yy-7,2,b.x,yy,b.r);
   bg.addColorStop(0,'rgba(255,255,255,.88)');bg.addColorStop(.55,'rgba(148,232,255,.32)');bg.addColorStop(1,'rgba(255,234,178,.58)');
   g.fillStyle=bg;g.beginPath();g.arc(b.x,yy,b.r,0,Math.PI*2);g.fill();
   g.strokeStyle='#e4fbff';g.lineWidth=2;g.stroke();
   mirrorGem55(b.x,yy,6,'#fff3be');
  }
  g.restore();
 }

 // 4) 奇观①：水晶气泡结界圣庭、雕花白玉石凳灯柱、精雕三环失落浑天仪！
 const bs=M89_BUBBLE_SANCTUM;
 if(bs.x+bs.r>cam&&bs.x-bs.r<cam+view&&bs.y+bs.r>camY&&bs.y-bs.r<camY+h){
  g.save();
  const domeG=g.createRadialGradient(bs.x-80,bs.y-110,24,bs.x,bs.y,bs.r);
  domeG.addColorStop(0,'rgba(240,253,255,.14)');domeG.addColorStop(.72,'rgba(128,212,248,.07)');domeG.addColorStop(.93,'rgba(206,246,255,.26)');domeG.addColorStop(1,'rgba(255,244,204,.38)');
  g.fillStyle=domeG;g.beginPath();g.arc(bs.x,bs.y,bs.r,Math.PI,Math.PI*2);g.lineTo(bs.x+bs.r,M89_ASTROLABE.y);g.lineTo(bs.x-bs.r,M89_ASTROLABE.y);g.closePath();g.fill();
  g.strokeStyle='rgba(226,252,255,.84)';g.lineWidth=2.6;
  g.beginPath();g.arc(bs.x,bs.y,bs.r,Math.PI,Math.PI*2);g.stroke();
  g.strokeStyle='rgba(255,240,188,.58)';g.lineWidth=3.4;
  g.beginPath();g.arc(bs.x,bs.y,bs.r-10,Math.PI*1.12,Math.PI*1.38);g.stroke();
  g.strokeStyle='rgba(176,242,255,.46)';g.lineWidth=2;
  g.beginPath();g.arc(bs.x,bs.y,bs.r-10,Math.PI*1.64,Math.PI*1.84);g.stroke();
  for(let k=0;k<8;k++){
   const ang=Math.PI+((k/8+t*.03)%1)*Math.PI;
   const bx=bs.x+Math.cos(ang)*(bs.r-5),by=bs.y+Math.sin(ang)*(bs.r-5);
   g.strokeStyle='rgba(235,254,255,.7)';g.lineWidth=1.1;
   g.beginPath();g.arc(bx,by,2.8+(k%3),0,Math.PI*2);g.stroke();
  }
  // 雕花汉白玉石凳 + 旁立香槟金水晶柱灯
  const bench=M89_BUBBLE_BENCH;
  g.save();g.translate(bench.x,bench.y);
  g.fillStyle='#c4ddef';g.fillRect(-38,-22,76,8);
  g.fillStyle='#eef8ff';g.fillRect(-40,-24,80,3.5);
  g.fillStyle='#f6dc9b';g.fillRect(-36,-20,72,1.5);
  for(const lx of [-28,22]){
   g.fillStyle='#96bddb';g.fillRect(lx,-14,10,14);
   g.fillStyle='#e2f2ff';g.fillRect(lx-2,-2,14,2);
  }
  g.strokeStyle='#dceeff';g.lineWidth=2.6;
  g.beginPath();g.arc(-34,-28,8,Math.PI*.5,Math.PI*1.7);g.stroke();
  g.beginPath();g.arc(34,-28,8,Math.PI*1.3,Math.PI*.5);g.stroke();
  g.fillStyle='#d4e9f8';g.fillRect(-56,-56,6,56);g.fillRect(-62,-5,18,5);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.66+.18*Math.sin(t*2.6);
  g.drawImage(MC55.gold,-86,-102,66,66);g.restore();
  g.fillStyle='#fff6d2';g.beginPath();g.moveTo(-53,-74);g.lineTo(-46,-62);g.lineTo(-53,-54);g.lineTo(-60,-62);g.closePath();g.fill();
  g.strokeStyle='#f6dc9b';g.lineWidth=1.5;g.stroke();
  g.restore();

  // 精雕失落星象浑天仪
  g.save();g.translate(M89_ASTROLABE.x,M89_ASTROLABE.y-78);
  const lit=a.astroAlign>=3;
  g.fillStyle='#6c98c2';g.fillRect(-44,64,88,14);
  g.fillStyle='#b8d6ee';g.fillRect(-34,50,68,14);
  g.fillStyle='#e8f6ff';g.fillRect(-20,34,40,16);
  g.fillStyle='#f6dc9b';g.fillRect(-34,50,68,2);g.fillRect(-20,34,40,1.8);
  if(lit){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.2*Math.sin(t*2.8);
   g.drawImage(MC55.gold,-72,-72,144,144);g.restore();
  }
  for(let k=0;k<3;k++){
   const active=k<a.astroAlign;
   g.save();g.rotate(k*Math.PI/3+(active?t*(k===1?-.45:.38):0));
   const rw=54-k*7,rh=23+k*5;
   mirrorOval55(0,0,rw,rh,active?'#f9e29c':'#8dbcd8',active?2.6:1.6);
   for(let j=0;j<8;j++){
    const a2=j*Math.PI/4;
    mirrorGem55(Math.cos(a2)*rw,Math.sin(a2)*rh,active?3.2:2,active?'#fff7d2':'#a8d4ee');
   }
   g.restore();
  }
  mirrorGem55(0,0,lit?15:10,lit?'#fff8d6':'#9ceeff');
  g.restore();
  g.restore();
 }

 // 5) 奇观②：星潮日晷双柱哥特小钟亭 + 三层流动半透暗银潮波 + 退潮鎏金圣匣！
 if(6160>cam&&5440<cam+view&&camY+h>1140){
  g.save();
  g.save();g.translate(M89_SUNDIAL.x,M89_SUNDIAL.y);
  const ebbed=mirrorFlag55('sundialEbb89');
  g.fillStyle='#9fc4e2';g.fillRect(-44,-9,88,9);g.fillStyle='#eef8ff';g.fillRect(-44,-11,88,2.5);
  for(const cx of [-30,30]){
   g.fillStyle='#dceeff';g.fillRect(cx-5,-96,10,87);
   g.fillStyle='#7ba6cc';g.fillRect(cx+1,-96,4,87);
   g.fillStyle='#f6dc9b';g.fillRect(cx-7,-98,14,4);g.fillRect(cx-7,-12,14,4);
  }
  g.fillStyle='#e8f5ff';
  g.beginPath();g.moveTo(-42,-96);g.quadraticCurveTo(0,-132,42,-96);g.lineTo(32,-92);g.quadraticCurveTo(0,-116,-32,-92);g.closePath();g.fill();
  g.strokeStyle='#f6dc9b';g.lineWidth=1.8;g.stroke();
  mirrorOval55(0,-124,13,13,ebbed?'#ffe8a2':'#b4e6ff',2);
  mirrorLine55(0,-124,9,-132,'#ffe8a2',1.8);
  const bellSway=ebbed?Math.sin(t*2.4)*.08:Math.sin(t*1.2)*.03;
  g.save();g.translate(0,-94);g.rotate(bellSway);
  mirrorLine55(0,0,0,22,'#f6dc9b',2.2);
  const bellG=g.createLinearGradient(-18,22,18,56);
  bellG.addColorStop(0,ebbed?'#fff7d4':'#e6f8ff');bellG.addColorStop(.6,ebbed?'#f2cb78':'#88c4e4');bellG.addColorStop(1,ebbed?'#b88838':'#426f9c');
  g.fillStyle=bellG;
  g.beginPath();g.arc(0,32,14,Math.PI,0);g.quadraticCurveTo(18,46,22,56);g.lineTo(-22,56);g.quadraticCurveTo(-18,46,-14,32);g.closePath();g.fill();
  g.strokeStyle='#f6dc9b';g.lineWidth=1.6;g.stroke();
  mirrorGem55(0,58,5.5,'#fff4c4');
  g.restore();
  g.restore();

  if(a.tideLevel>.02){
   const baseDrop=(1-a.tideLevel)*168;
   g.save();
   const layers=[
    {yOff:1372+baseDrop,amp:9,freq:.016,spd:1.6,c0:'rgba(62,126,184,.36)',c1:'rgba(16,42,84,.72)',rim:'rgba(196,242,255,.68)'},
    {yOff:1402+baseDrop,amp:7,freq:.022,spd:-2.1,c0:'rgba(34,76,132,.58)',c1:'rgba(10,28,62,.86)',rim:'rgba(162,226,255,.55)'},
    {yOff:1436+baseDrop,amp:5,freq:.028,spd:2.6,c0:'rgba(18,46,92,.78)',c1:'rgba(6,18,42,.94)',rim:'rgba(246,220,155,.42)'}
   ];
   for(const ly of layers){
    g.globalAlpha=a.tideLevel;
    const wg=g.createLinearGradient(0,ly.yOff-12,0,1595);
    wg.addColorStop(0,ly.c0);wg.addColorStop(1,ly.c1);
    g.fillStyle=wg;
    g.beginPath();g.moveTo(5456,1598);
    for(let x=5456;x<=6144;x+=24){
     const wy=ly.yOff+Math.sin(x*ly.freq+t*ly.spd)*ly.amp;
     g.lineTo(x,wy);
    }
    g.lineTo(6144,1598);g.closePath();g.fill();
    g.strokeStyle=ly.rim;g.lineWidth=2;
    g.beginPath();
    for(let x=5456;x<=6144;x+=24){
     const wy=ly.yOff+Math.sin(x*ly.freq+t*ly.spd)*ly.amp;
     if(x===5456)g.moveTo(x,wy);else g.lineTo(x,wy);
    }
    g.stroke();
   }
   g.globalCompositeOperation='lighter';g.globalAlpha=a.tideLevel*.7;
   for(let i=0;i<14;i++){
    const sx=5490+((i*49+t*26)%620),sy=1374+baseDrop+Math.sin(sx*.016+t*1.6)*9-4;
    mirrorGem55(sx,sy,2.8,i%3===0?'#ffeaa8':'#c8f6ff');
   }
   g.restore();
  }else if(!mirrorFlag55('sundialCache89')){
   mirrorDrawReliquary90(M89_SUNDIAL_CHEST.x,M89_SUNDIAL_CHEST.y,false,true);
  }
  g.restore();
 }

 // 6) 奇观③：通高大教堂五音琉璃管风琴墙 (445~505px) × 宏伟巨构沉穹主神镜 (310×423px + 实时镜中之我！) × 468px 2.5D纵深白玉大阶梯！
 if(8480>cam&&6960<cam+view&&camY+h>620){
  const floor=M90_STAIR_ANCHOR.y,sx=M90_STAIR_ANCHOR.x;
  g.save();
  // 中央主神龛通天哥特白玉拱框（将主神镜、阶梯与管风琴统合为一整座具有绝对统治力的宏伟圣坛建筑！）
  g.save();
  const nicheW=366,nicheH=640,nicheTop=floor-nicheH;
  const ng=g.createLinearGradient(sx,nicheTop,sx,floor);
  ng.addColorStop(0,'rgba(176,232,255,.16)');ng.addColorStop(.52,'rgba(128,204,248,.12)');ng.addColorStop(1,'rgba(32,76,136,.24)');
  g.fillStyle=ng;
  g.beginPath();g.moveTo(sx-nicheW/2,floor);g.lineTo(sx-nicheW/2,nicheTop+160);
  g.quadraticCurveTo(sx,nicheTop-28,sx+nicheW/2,nicheTop+160);
  g.lineTo(sx+nicheW/2,floor);g.closePath();g.fill();
  g.strokeStyle='rgba(232,248,255,.68)';g.lineWidth=4;g.stroke();
  g.strokeStyle='rgba(246,220,155,.58)';g.lineWidth=1.8;
  g.beginPath();g.moveTo(sx-nicheW/2+10,floor);g.lineTo(sx-nicheW/2+10,nicheTop+165);
  g.quadraticCurveTo(sx,nicheTop-14,sx+nicheW/2-10,nicheTop+165);
  g.lineTo(sx+nicheW/2-10,floor);g.stroke();
  g.restore();

  // 通高大教堂五音琉璃管风琴巨柱（贴合圣坛双侧直冲高穹，与建筑柱廊融为一体！）
  M89_ORGAN_PILLARS.forEach((pil,i)=>{
   const on=a.organLit[i],glow=a.pianoCD[i]>0?1:0;
   if(i===2){
    // 中央高悬「角」音管星穹共鸣冠（高雅悬于巨构主神镜与星芒十字之上 y=812，绝不遮挡主镜！）
    g.save();g.translate(pil.x,812);
    if(on){
     g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.56+.18*Math.sin(t*3);
     g.drawImage(MC55.gold,-58,-58,116,116);g.restore();
    }
    for(const [ox,oh] of [[-18,40],[0,58],[18,40]]){
     const pg=g.createLinearGradient(ox,-oh/2,ox,oh/2);
     pg.addColorStop(0,on?'#fff9de':'#d2f4ff');pg.addColorStop(.5,on?'#8ae8ff':'#68a8d8');pg.addColorStop(1,'#3a6c9e');
     g.fillStyle=pg;g.fillRect(ox-5,-oh/2,10,oh);
     g.strokeStyle=on?'#ffe7a2':'#b4e0f8';g.lineWidth=1.4;g.strokeRect(ox-5,-oh/2,10,oh);
    }
    mirrorGem55(0,0,on?12:8.5,on?'#fff6cc':'#9eeeff');
    g.restore();
   }else{
    const hOrg=(i===1||i===3)?505:445;
    if(ch5Ok('organ')){
     const oi=CH5_ART.organ,wOrg=hOrg*(oi.naturalWidth/oi.naturalHeight);
     g.save();
     g.globalAlpha=on?1:.88;
     g.drawImage(oi,pil.x-wOrg/2,floor-hOrg,wOrg,hOrg);
     if(on){
      g.globalCompositeOperation='lighter';
      g.globalAlpha=.46+.16*Math.sin(t*2.8+i);
      g.drawImage(MC55.pearl,pil.x-72,pil.y-72,144,144);
      g.globalAlpha=.34;
      g.drawImage(MC55.gold,pil.x-62,floor-hOrg*.78,124,124);
     }
     g.restore();
    }
    mirrorGem55(pil.x,pil.y,on?13:9,on?'#fff4c2':'#9be4ff');
   }
   g.fillStyle=glow||on?'#e8fcff':'#7ea8cc';g.fillRect(pil.x-46,floor-4,92,4.5);
   g.fillStyle=glow||on?'#f6dc9b':'rgba(218,244,255,.45)';g.fillRect(pil.x-44,floor-5.5,88,1.5);
   if(glow){g.save();g.globalCompositeOperation='lighter';g.drawImage(MC55.pearl,pil.x-46,floor-52,92,64);g.restore();}
  });

  // 中央高潮巨构圣物：278×379px 沉穹主神镜（占720p视口高 ~53% 且 100% 完整入框带星芒十字！）+ 实时「镜中之我」角色镜像 + 468px 2.5D 白玉大阶梯！
  const open=mirrorFlag55('organSolved89');
  if(ch5Ok('mirror')){
   const mi=CH5_ART.mirror;
   const mw=278,mh=mw*(mi.naturalHeight/mi.naturalWidth);
   const myTop=M90_STAIR_ANCHOR.topY-mh+86;
   if(open){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.56+.18*Math.sin(t*2.2);
    g.drawImage(MC55.aurora,sx-195,myTop-24,390,mh+40);g.restore();
   }
   // 主镜左右底座对称大冰蓝晶簇（呼应模拟图主镜两侧环绕晶簇！）
   mirrorDrawCrystalCluster90(sx-116,M90_STAIR_ANCHOR.topY+24,1.46);
   mirrorDrawCrystalCluster90(sx+116,M90_STAIR_ANCHOR.topY+24,1.46);
   g.drawImage(mi,sx-mw/2,myTop,mw,mh);
   // 主神镜椭圆镜面内的实时「镜中之我」大尺度角色倒影（空灵克制，照见自己却绝不喧宾夺主！）
   if(typeof mirrorDrawLiveReflect92==='function'){
    mirrorDrawLiveReflect92(sx,myTop+mh*.45,mw*.25,mh*.28,0,open?.42:.36,420,1.14);
   }
   if(open){
    g.save();
    g.beginPath();g.ellipse(sx,myTop+mh*.45,mw*.24,mh*.26,0,0,Math.PI*2);g.clip();
    g.globalCompositeOperation='lighter';
    g.globalAlpha=.34+.14*Math.sin(t*2.8);
    g.drawImage(MC55.pearl,sx-86,myTop+mh*.45-86,172,172);
    for(let k=0;k<8;k++){
     const px=sx+Math.sin(t*1.6+k*1.7)*40,py=myTop+mh*.72-((t*30+k*26)%160);
     mirrorGem55(px,py,3.4,k%2?'#fff6cc':'#ccf8ff');
    }
    g.restore();
   }
   mirrorDrawStarCross90(sx,myTop-22,open?1.24:1.02,t);
  }
  if(ch5Ok('stair')){
   const si=CH5_ART.stair;
   const sw=468,sh=sw*(si.naturalHeight/si.naturalWidth);
   const syTop=floor-sh+12;
   g.drawImage(si,sx-sw/2,syTop,sw,sh);
   g.save();g.globalCompositeOperation='lighter';
   const lPulse=.54+.16*Math.sin(t*2.6);
   g.globalAlpha=lPulse;
   g.drawImage(MC55.gold,sx-sw*.44-34,syTop+sh*.52-34,68,68);
   g.drawImage(MC55.gold,sx+sw*.44-34,syTop+sh*.52-34,68,68);
   g.drawImage(MC55.gold,sx-sw*.21-32,syTop+sh*.14-32,64,64);
   g.drawImage(MC55.gold,sx+sw*.21-32,syTop+sh*.14-32,64,64);
   // 阶梯脚下轻盈月银交互引导光纹（无论开启前后，都让玩家直观感受到这是一组可踏上的仪典阶梯！）
   g.globalAlpha=(open?.46:.22)+.12*Math.sin(t*3.2);
   for(let step=0;step<5;step++){
    const fy=floor-20-step*44,fw=106-step*11;
    g.fillStyle=open?'#fff4cc':'#d4f4ff';g.fillRect(sx-fw/2,fy,fw,2.4);
   }
   g.restore();
  }
  g.restore();
 }

 // 7) 玫瑰花窗天桥：3 面 64px 雕花八角星折光转镜 + 试炼钟柱
 if(10100>cam&&7400<cam+view&&camY<-240){
  g.save();
  for(let i=0;i<M89_SKY_MIRRORS.length-1;i++){
   if(a.skyLit[i]&&a.skyLit[i+1]){
    mirrorBeam55({x:M89_SKY_MIRRORS[i].x,y:M89_SKY_MIRRORS[i].y,x2:M89_SKY_MIRRORS[i+1].x,y2:M89_SKY_MIRRORS[i+1].y},'#ffe8a6',4);
   }
  }
  M89_SKY_MIRRORS.forEach((sm,i)=>{
   const on=a.skyLit[i];
   g.save();g.translate(sm.x,sm.y);
   if(on){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.56+.18*Math.sin(t*3+i);
    g.drawImage(MC55.gold,-48,-48,96,96);g.restore();
   }
   g.save();g.rotate(on?t*.4:0);
   g.fillStyle=on?'rgba(232,252,255,.82)':'rgba(154,210,242,.48)';
   g.beginPath();
   for(let k=0;k<8;k++){const ang=k*Math.PI/4+Math.PI/8;const px=Math.cos(ang)*28,py=Math.sin(ang)*28;if(k===0)g.moveTo(px,py);else g.lineTo(px,py);}
   g.closePath();g.fill();
   g.strokeStyle=on?'#ffeaa4':'#d4f0ff';g.lineWidth=2.6;g.stroke();
   g.restore();
   mirrorOval55(0,0,34,34,on?'#f6dc9b':'rgba(182,226,252,.55)',1.5);
   mirrorGem55(0,0,12,on?'#fff6cc':'#ccf8ff');
   g.restore();
  });
  if(!mirrorFlag55('skyTrial89')){
   g.save();g.translate(9690,-600);
   g.fillStyle='#bfd8ee';g.fillRect(-5,-66,10,66);g.fillRect(-16,-6,32,6);
   g.strokeStyle='#f6dc9b';g.lineWidth=1.8;g.strokeRect(-14,-82,28,22);
   mirrorGem55(0,-72,11,a.skyTrial.active?'#ffeaa6':'#ccf8ff');
   g.restore();
  }
  g.restore();
 }

 // 8) 黑镜长堤「三盏 118px 雕花白玉沉月引潮灯柱」（带黑镜水面金色光柱倒影！）
 if(13520>cam&&12020<cam+view&&camY<520){
  M89_CAUSEWAY_LAMPS.forEach((cl,i)=>{
   const on=a.causewayLit[i];
   g.save();g.translate(cl.x,cl.y);
   g.fillStyle=on?'#a4c4df':'#3f5672';g.fillRect(-18,-8,36,8);
   g.fillStyle=on?'#dceeff':'#516c8c';g.fillRect(-12,-16,24,8);
   g.fillStyle=on?'#eef8ff':'#5a7596';g.fillRect(-5,-106,10,90);
   g.fillStyle=on?'#f6dc9b':'#6f8aa8';g.fillRect(-9,-108,18,4);
   g.strokeStyle=on?'#ffeaa8':'#7895b4';g.lineWidth=2.4;
   g.beginPath();g.arc(0,-118,16,Math.PI*.15,Math.PI*.85);g.stroke();
   g.beginPath();g.moveTo(0,-138);g.lineTo(13,-121);g.lineTo(0,-104);g.lineTo(-13,-121);g.closePath();g.stroke();
   if(on){
    g.save();g.globalCompositeOperation='lighter';
    g.globalAlpha=.72+.22*Math.sin(t*2.8+i);
    g.drawImage(MC55.gold,-64,-184,128,128);
    const rg=g.createLinearGradient(0,2,0,150);
    rg.addColorStop(0,'rgba(255,234,174,.52)');rg.addColorStop(.5,'rgba(176,238,255,.22)');rg.addColorStop(1,'rgba(12,24,48,0)');
    g.fillStyle=rg;g.fillRect(-14,2,28,148);
    g.restore();
    mirrorGem55(0,-121,9,'#fff6cc');
   }else{
    mirrorGem55(0,-121,6,'#7ca6c4');
   }
   g.restore();
  });
 }

 g.restore();
}
function mirrorDrawBell94(view,h){
 const a=M55.a89;
 g.save();
 // 9) 奇观④：160px+ 海底守护中 Boss「银穹摆钟灵」与月银无框血条！
 const mb=a.midBoss;
 for(const ring of mb.rings){
  if(ring.delay>0)continue;
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(.9,ring.life*2);
  g.strokeStyle='#b8f6ff';g.lineWidth=5;
  g.beginPath();g.arc(ring.x,ring.y,ring.r,0,Math.PI*2);g.stroke();g.restore();
 }
 for(const s of enemyShots)if(s.midBoss89&&s.crescent89&&s.life>0&&s.x>cam-24&&s.x<cam+view+24){
  g.save();g.translate(s.x,s.y);g.rotate(s.angle);
  g.fillStyle=s.col;
  g.beginPath();g.moveTo(-7,-13);g.quadraticCurveTo(27,0,-7,13);
  g.quadraticCurveTo(8,0,-7,-13);g.fill();g.restore();
 }
 if(mirrorFlag55('midBoss89')&&!mb.alive&&M89_MID_FORK.x>cam-24&&M89_MID_FORK.x<cam+view+24){
  g.save();g.translate(M89_MID_FORK.x,M89_MID_FORK.y);
  mirrorLine55(-14,-1,14,-1,'#b8d8ee',3.5);
  mirrorLine55(0,-2,0,-22,'#eefaff',3.2);
  g.strokeStyle='#ffeaa8';g.lineWidth=3.2;g.beginPath();
  g.moveTo(-8,-42);g.lineTo(-8,-28);g.quadraticCurveTo(-8,-20,0,-20);
  g.quadraticCurveTo(8,-20,8,-28);g.lineTo(8,-42);g.stroke();
  g.restore();
 }
 if(mb.alive&&mb.x>cam-260&&mb.x<cam+view+260&&camY+h>700){
  mirrorDrawMidBoss90(mb,view);
 }
 if(mb.engaged){
  g.save();g.translate(cam+view/2,Math.round(camY)+74);
  const w=Math.min(view*.42,360),r=mb.hp/mb.maxHp;
  g.textAlign='center';g.font='600 14px "Songti SC","Noto Serif CJK SC",serif';
  g.shadowColor='rgba(4,12,28,.85)';g.shadowBlur=6;g.fillStyle='#effaff';
  g.fillText(mb.phase===2?'银穹摆钟灵 · 第二幕：双摆潮鸣':'银穹摆钟灵 · 银渊守护',0,-7);g.shadowBlur=0;
  g.fillStyle='rgba(14,30,54,.68)';g.fillRect(-w/2,4,w,6);
  const gr=g.createLinearGradient(-w/2,0,w/2,0);gr.addColorStop(0,'#9cf4ff');gr.addColorStop(1,'#ffe6a2');
  g.fillStyle=gr;g.fillRect(-w/2,4,w*r,6);
  for(const d of [-1,1])mirrorGem55(d*(w/2+4),7,5.5,'#fff1c2');
  g.restore();
 }

 g.restore();
}

// 共用背影步行锁与取消路径，缩放仅存在于当前演出帧。
const M93_ROUTES=[
 ['enter_sanctuary','courtyard','door','sanctuary','door','进入沉穹银殿'],
 ['return_court','sanctuary','door','courtyard','door','返回圣殿外庭'],
].map(([mode,from,key,to,dest,name])=>({
 mode,from,to,name,light:from==='courtyard'?150:230,
 x:M93_ROOMS[from][key],y:M93_ROOMS[from].floorY,dest:M93_ROOMS[to][dest]
}));
function canEnterSanctum93(){return {ok:true}}
const sanctumAudio93=new Audio('assets/audio/sanctum_enter.mp3');
settings69.subscribe(prefs=>{sanctumAudio93.volume=sfxOutput69(prefs)*.65});
function mirrorDoor93(){
 return M93_ROUTES.find(d=>d.from===M55.roomId93&&Math.abs(player.x+player.w/2-d.x)<96&&Math.abs(player.y+player.h-d.y)<48);
}
function mirrorStartRoomTransition93(mode){
 if(!mirrorReady55())return;
 const d=mirrorDoor93();
 if(!d||d.mode!==mode)return;
 if(mode==='enter_sanctuary'){
  const gate=canEnterSanctum93();
  if(!gate.ok){mirrorSay55(gate.message||'星门尚未开启');return}
 }
 mirrorLockWalk93();
 M55.depthWalk90={mode,route93:d,t:0,lastMs:performance.now(),startX:player.x,startY:player.y,swapped:false};
 M55.depthBack90=true;
 M55.zoneBanner.t=M55.noticeUntil=0;
 mirrorNoticeEl55.style.opacity='0';mirrorTarget55();
}
function mirrorTickRoute93(dt){
 const m=M55,w=m.depthWalk90,d=w.route93,p=player;
 if(p.hp<=0){mirrorRespawn55();return}
 // 物理步长封顶 33ms；单帧上限 80ms 防止偶发卡顿或截图直接跳过星光绽放演出。
 const now=performance.now(),elapsed=(now-w.lastMs)/1000;
 w.lastMs=now;
 w.cover93=false;
 const t=w.t+=Math.min(.08,Math.max(dt,elapsed));
 if(!w.swapped){
  const u=mirrorEaseDepth90(t/.45);
  p.x=w.startX+(d.x-p.w/2-w.startX)*u;
  p.y=w.startY+(d.y-p.h-w.startY)*u;
  if(t>=.35&&!w.sound){
   w.sound=true;
   if(w.mode==='enter_sanctuary'){
    sanctumAudio93.currentTime=0;
    sanctumAudio93.volume=sfxOutput69(settings69.get())*.65;
    sanctumAudio93.play().catch(()=>{});
   }else sfx('prism_turn');
  }
  if(t>=1.55){
   w.swapped=w.cover93=true;m.depthBack90=false;
   mirrorLand55(d.dest,M93_ROOMS[d.to].floorY,d.to);
   p.face=d.to==='courtyard'?-1:1;
  }
 }
 if(t>=2.4&&!w.cover93){mirrorResetDepth90();mirrorTarget55()}
}
