// ================= v5.20.0 预览89《银渊圣殿》 · 亚特兰蒂斯失落大圣殿 × 海下失重动作 × 三段长廊填实 =================

// 1) 14 颗「银月镜泡猛击弹射」（潜镜深殿 & 逆流月渊三层倒悬水城！）
const M89_BUBBLES_DEF=[
 [3840,980],[4180,900],[4640,860],[4640,720], // 通往 1 号破镜天窗 (x=4640) 的垂直镜泡链！
 [4320,1180],[5260,1190],[5840,980],[6140,920],
 [7080,1040],[7400,980],[7600,860],[7600,720], // 通往 2 号破镜天窗 (x=7600) 的垂直镜泡链！
 [8260,1020],[8620,920]
];

// 2) 2 处「物理破镜跃出水面 & 高空俯冲砸穿镜面」薄银裂镜天窗！
const M89_SKYLIGHTS=[
 {id:'sky1',x:4640,underY:668,surfY:420,highX:4640,highY:175,name:'潮汐裂镜天窗'},
 {id:'sky2',x:7600,underY:668,surfY:420,highX:7600,highY:155,name:'碎碑裂镜天窗'}
];

// 3) 水晶气泡结界圣所 (x=4800, y=1320, 半径 310px 干爽透明气泡！)
const M89_BUBBLE_SANCTUM={x:4800,y:1230,r:305};

// 4) 水晶管风琴 5 根琉璃巨柱 + 五音回声琴阶（C5-D5-E5-G5-A5，与第五章 BGM 完美同调！）
const M89_ORGAN_PILLARS=[
 {x:7280,y:1160,freq:523.25,note:'宫'},
 {x:7440,y:1120,freq:587.33,note:'商'},
 {x:7600,y:1080,freq:659.25,note:'角'},
 {x:7760,y:1120,freq:783.99,note:'徵'},
 {x:7920,y:1160,freq:880.00,note:'羽'}
];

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
 const midCleared=mirrorFlag55('midBoss89')||mirrorFlag55('mirrorEcho');
 M55.inBubble89=false;
 M55.a89={
  bubbles:M89_BUBBLES_DEF.map(([x,y],i)=>({x,y,r:23,cool:0,ph:i*1.3})),
  breakFx:0, // 物理破镜跃出/俯冲入海慢镜头水花演出计时
  breakDir:'up',
  breakX:0,
  astroAlign:mirrorFlag55('astrolabe89')?3:0, // 浑天仪已对齐环数 0..3
  tideLevel:mirrorFlag55('sundialEbb89')?0:1, // 1=暗银重潮覆盖, 0=退潮显殿！
  organLit:M89_ORGAN_PILLARS.map(()=>mirrorFlag55('organGate89')),
  pianoCD:[0,0,0,0,0],
  skyLit:M89_SKY_MIRRORS.map(()=>mirrorFlag55('moonBridge89')),
  skyTrial:{active:false,wave:0,done:mirrorFlag55('skyTrial89'),mobs:[]},
  causewayLit:[false,false,false],
  // 海底守护中 Boss「银穹摆钟灵」
  midBoss:{
   x:8780,y:980,hp:midCleared?0:18,maxHp:18,alive:!midCleared,engaged:false,
   clock:1.3,step:0,flash:0,sway:0,ring:null
  }
 };
}

function mirrorExtraSites89(){
 if(!M55||!M55.a89)return [];
 const a=M55.a89,sites=[];
 // 1) 浅滩中段潮汐涨落隐匣 (x=1480, y=432)
 if(!mirrorFlag55('shoreCache89')&&M55.tide<.35){
  sites.push({x:1480,y:432,kind:'shoreCache89',flag88:'shoreCache89',name:'开启潮汐隐匣'});
 }
 // 2) 水晶气泡圣所：失落星象浑天仪 (x=4800, y=1320)
 if(!mirrorFlag55('astrolabe89')){
  sites.push({x:4800,y:1320,kind:'astrolabe89',repeatable88:true,name:'转动失落星象浑天仪（'+a.astroAlign+'/3）'});
 }else{
  sites.push({x:4800,y:1320,kind:'astrolabeView89',repeatable88:true,name:'仰望苏醒的沉没古塔星束'});
 }
 // 3) 水晶气泡圣所石凳静憩 (x=4620, y=1320)
 sites.push({x:4620,y:1320,kind:'bubbleBench89',repeatable88:true,name:'在气泡圣所石凳暂歇回血'});
 // 4) 星潮日晷水底银钟 (x=5800, y=1180)
 if(!mirrorFlag55('sundialEbb89')){
  sites.push({x:5800,y:1180,kind:'sundial89',flag88:'sundialEbb89',name:'敲响星潮日晷 · 退潮显殿'});
 }
 // 5) 退潮后的秘殿星匣 (x=5920, y=1345)
 if(mirrorFlag55('sundialEbb89')&&!mirrorFlag55('sundialCache89')){
  sites.push({x:5920,y:1345,kind:'sundialCache89',flag88:'sundialCache89',name:'开启退潮秘殿星匣'});
 }
 // 6) 亚特兰蒂斯月门壁画秘赏 (x=7600, y=1320)
 if(mirrorFlag55('organGate89')){
  sites.push({x:7600,y:1320,kind:'atlantisMural89',repeatable88:true,name:'端详亚特兰蒂斯沉没壁画'});
 }
 // 7) 物理破镜高台秘匣 #1 & #2
 if(!mirrorFlag55('skyCache1_89'))sites.push({x:4640,y:175,kind:'skyCache1_89',flag88:'skyCache1_89',name:'开启天窗星光匣'});
 if(!mirrorFlag55('skyCache2_89'))sites.push({x:7600,y:155,kind:'skyCache2_89',flag88:'skyCache2_89',name:'开启东湾星光匣'});
 // 8) 玫瑰花窗天桥东段试炼钟柱 (x=9960, y=-540 -> 9690,-600)
 if(!mirrorFlag55('skyTrial89')&&!a.skyTrial.active){
  sites.push({x:9690,y:-600,kind:'skyTrial89',repeatable88:true,name:'敲响花窗试炼钟 · 开启双波空战'});
 }
 // 9) 中 Boss 银穹摆钟灵重战音叉（通关后可随时再战一场优雅低重力空战！）
 if(!a.midBoss.alive&&!a.midBoss.engaged){
  sites.push({x:8520,y:1095,kind:'midBossRematch89',repeatable88:true,name:'轻叩银穹音叉 · 重战银穹摆钟灵'});
 }
 return sites;
}

function mirrorInteractAtlantis89(t){
 if(!M55||!M55.a89)return false;
 const a=M55.a89;
 if(t.kind==='shoreCache89'){
  mirrorSet55('shoreCache89');g30ChangeDust(35);
  burst(1480,415,'#ffeaa8',24);if(typeof sfx==='function')sfx('harp_awaken');
  mirrorSay55('✦ 潮汐隐匣开启 · 浅滩微潮退去之时赠予你 +35 ✦ 星屑',4);
  return true;
 }
 if(t.kind==='bubbleBench89'){
  player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
  if(typeof refillFlask452==='function')refillFlask452();
  burst(4620,1296,'#ccf8ff',18);if(typeof sfx==='function')sfx('lamp');
  mirrorSay55('✦ 水晶气泡隔绝寒潮，水声清透如铃 · 生命与星露瓶已满',3.6);
  return true;
 }
 if(t.kind==='astrolabe89'){
  a.astroAlign=Math.min(3,a.astroAlign+1);
  burst(4800,1250,'#ffeaa8',20);if(typeof sfx==='function')sfx('prism_turn');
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
  burst(5800,1135,'#ccf8ff',30);if(typeof sfx==='function')sfx('harp_awaken');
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
 if(t.kind==='atlantisMural89'){
  openDialogue18({
   speaker:'亚特兰蒂斯月门 · 沉没壁画',skin:'parchment',
   pages:[
    '壁画以碎银与青金石嵌成：在天空之镜凝结之前，古人曾筑起倒悬于海面之下的五管水晶圣殿。',
    '「当表海与深渊同唱一首五音之歌，失落之城便不再沉没——它只会在每个抬头看星的旅人倒影里重逢。」'
   ]
  });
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
  const mb=a.midBoss;
  mb.alive=true;mb.hp=mb.maxHp;mb.engaged=true;mb.clock=1.1;mb.x=8780;mb.y=980;mb.ring=null;
  if(typeof sfx==='function')sfx('boss_roar');
  mirrorSay55('✦ 银穹摆钟灵应声苏醒 · 失重空战再启！',3.2);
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

// 点亮水晶管风琴巨柱（潜冲/挥剑/折光星纹都可点亮！）
function mirrorLightOrgan89(i){
 const a=M55.a89,pil=M89_ORGAN_PILLARS[i];
 if(a.organLit[i])return;
 a.organLit[i]=true;
 burst(pil.x,pil.y,'#ccf8ff',20);burst(pil.x,pil.y,'#ffeaa8',10);
 hitRings.push({x:pil.x,y:pil.y,life:.36,max:.36,r:34,color:'#ccf8ff'});
 if(typeof tone==='function'){tone(pil.freq,.48,'sine',.07);tone(pil.freq*2,.34,'triangle',.03);}
 if(a.organLit.every(Boolean)&&!mirrorFlag55('organGate89')){
  mirrorSet55('organGate89');g30ChangeDust(60);
  if(typeof refillFlask452==='function')refillFlask452();
  if(typeof sfx==='function')sfx('harp_awaken');
  // 演奏五音空灵和声！
  M89_ORGAN_PILLARS.forEach((p,idx)=>setTimeout(()=>{if(typeof tone==='function')tone(p.freq,.55,'sine',.055)},idx*110));
  mirrorSay55('✦ 水晶管风琴五音合鸣！亚特兰蒂斯月门缓缓旋开 · +60 ✦ 星屑！',5.2);
 }
}

// 近战联动：银月镜泡猛击、管风琴巨柱、天桥三面转镜、银穹摆钟灵中 Boss！
function mirrorMeleeAtlantis89(ox,oy,angle,reach){
 if(!M55||!M55.a89)return;
 const a=M55.a89,p=player,hit=(x,y,r)=>attackArcHits(ox,oy,angle,x,y,r,reach);
 for(const b of a.bubbles){
  if(b.cool<=0&&hit(b.x,b.y,b.r+18)){mirrorSlingshotBubble89(b);break;}
 }
 M89_ORGAN_PILLARS.forEach((pil,i)=>{
  if(!a.organLit[i]&&hit(pil.x,pil.y,36))mirrorLightOrgan89(i);
 });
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

function mirrorHitMidBoss89(dmg){
 const mb=M55.a89.midBoss;if(!mb.alive)return;
 mb.hp=Math.max(0,+(mb.hp-dmg).toFixed(3));mb.flash=.18;
 burst(mb.x,mb.y,'#ccf8ff',16);if(typeof sfx==='function')sfx('impact_boss');
 shake=Math.max(shake,4);combatHitstop=Math.max(combatHitstop,.04);
 if(mb.hp<=0){
  mb.alive=false;mb.engaged=false;mb.ring=null;
  const first=!mirrorFlag55('midBoss89');
  mirrorSet55('midBoss89');
  if(first)g30ChangeDust(40);
  burst(mb.x,mb.y,'#ffeaa8',38);if(typeof sfx==='function')sfx('harp_awaken');
  mirrorSay55(first?'✦ 银穹摆钟灵化作清音归寂 · 前往镜影圣坛捧起《镜影回溯》！(+40 ✦)':'✦ 银穹摆钟灵再次归寂 · 优雅绝伦的低重力空战！',4.8);
 }
}

// 每帧驱动亚特兰蒂斯大圣殿、镜泡、破镜天窗、回声琴阶、长堤三灯与银穹摆钟灵！
function mirrorTickAtlantis89(dt){
 if(!M55||!M55.a89)return;
 const a=M55.a89,p=player,px=p.x+p.w/2,py=p.y+p.h/2,feetY=p.y+p.h;

 // A. 判断是否置身干爽的「水下水晶气泡结界圣所」（穿膜切换干爽重力与清脆音效！）
 const wasIn=M55.inBubble89;
 M55.inBubble89=M55.realm==='under'&&Math.hypot(px-M89_BUBBLE_SANCTUM.x,py-M89_BUBBLE_SANCTUM.y)<M89_BUBBLE_SANCTUM.r;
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

 // C. 14 颗「银月镜泡猛击弹射」（冲刺穿透或近身按跳自动猛击弹射！）
 for(const b of a.bubbles){
  if(b.cool>0){b.cool=Math.max(0,b.cool-dt);continue;}
  if(Math.hypot(px-b.x,py-b.y)<b.r+24&&(p.dash>0||tap('jump'))){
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
 for(let i=0;i<M89_ORGAN_PILLARS.length;i++){
  const pil=M89_ORGAN_PILLARS[i];
  a.pianoCD[i]=Math.max(0,a.pianoCD[i]-dt);
  // 踩过银石回声琴阶自然叮咚奏响五音钢琴/竖琴泛音！
  if(p.on&&Math.abs(feetY-1320)<8&&Math.abs(px-pil.x)<56&&a.pianoCD[i]<=0){
   a.pianoCD[i]=.65;
   if(typeof tone==='function'){tone(pil.freq,.45,'sine',.05);tone(pil.freq*2,.25,'triangle',.022);}
   burst(pil.x,1318,'#ccf8ff',8);
  }
  if(!a.organLit[i]){
   if(p.dash>0&&Math.hypot(px-pil.x,py-pil.y)<46)mirrorLightOrgan89(i);
   for(const s of shots){
    if(s.life>0&&Math.hypot(s.x-pil.x,s.y-pil.y)<36){
     if(s.empowered62==='prism'&&typeof prismBounce88==='function')prismBounce88(s,pil);
     mirrorLightOrgan89(i);break;
    }
   }
  }
 }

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

 // H. 海底守护中 Boss「银穹摆钟灵」低重力空战 AI！
 const mb=a.midBoss;
 if(mb.alive){
  mb.flash=Math.max(0,mb.flash-dt);
  mb.sway+=dt*2.1;
  if(!mb.engaged){
   if(M55.realm==='under'&&px>8420&&px<9180&&py>800){
    mb.engaged=true;if(typeof sfx==='function')sfx('boss_roar');
    mirrorSay55('✦ 海底守护者「银穹摆钟灵」现身 · 借低重力八方向潜冲迎战！',3.6);
   }
  }else{
   // 玩家主动撤离过远则优雅暂停复位
   if(Math.abs(px-8780)>620||M55.realm!=='under'){mb.engaged=false;mb.hp=mb.maxHp;mb.ring=null;return;}
   const tx=8780+Math.sin(mb.sway*.75)*185,ty=945+Math.cos(mb.sway*1.2)*68;
   mb.x+=(tx-mb.x)*Math.min(1,dt*2.4);mb.y+=(ty-mb.y)*Math.min(1,dt*2.4);
   if(mb.ring){
    mb.ring.r+=dt*260;mb.ring.life-=dt;
    const dist=Math.hypot(px-mb.ring.x,py-mb.ring.y);
    if(p.dash<=0&&Math.abs(dist-mb.ring.r)<16)hurt();
    if(mb.ring.life<=0)mb.ring=null;
   }
   if((mb.clock-=dt)<=0){
    const mv=mb.step++%3;
    if(mv===0){
     // 招式 1：对称银月音叉光球（6 枚慢速华尔兹星弹）
     for(let i=0;i<6;i++){
      const ang=i*Math.PI/3+mb.sway;
      enemyShots.push({x:mb.x,y:mb.y,vx:Math.cos(ang)*165,vy:Math.sin(ang)*165,life:3.2,r:8,col:'#ccf8ff',jelly55:true});
     }
     if(typeof tone==='function')tone(659,.22,'sine',.055);
     mb.clock=2.2;
    }else if(mv===1){
     // 招式 2：低重力铃波扩散环（可用八方向潜冲无敌穿过！）
     mb.ring={x:mb.x,y:mb.y,r:24,life:1.35};
     if(typeof sfx==='function')sfx('prism_turn');
     mb.clock=2.4;
    }else{
     // 招式 3：钟摆瞄准三连银弧
     const aim=Math.atan2(py-mb.y,px-mb.x);
     for(const d of [-.24,0,.24]){
      enemyShots.push({x:mb.x,y:mb.y,vx:Math.cos(aim+d)*225,vy:Math.sin(aim+d)*225,life:3.0,r:8.5,col:'#ffeaa8',jelly55:true});
     }
     mb.clock=2.0;
    }
   }
   // 远射与星技命中中 Boss
   for(const s of shots){
    if(s.life>0&&!(s.hitSet88&&s.hitSet88.has(mb))&&Math.hypot(s.x-mb.x,s.y-mb.y)<44+(s.r||0)){
     if(s.empowered62==='prism'&&typeof prismBounce88==='function')prismBounce88(s,mb);
     else s.life=0;
     mirrorHitMidBoss89(growthShot30(s));
     if(!mb.alive)break;
    }
   }
   if(mb.alive&&p.dash<=0&&Math.hypot(px-mb.x,py-mb.y)<38)hurt();
  }
 }
}

// 极远景沉没星环巨构剪影 + 三座亚特兰蒂斯古塔导航光束（0 前景杂乱，史诗神圣感！）
function mirrorDrawAtlantisBg89(view,h,under){
 if(!M55||!M55.a89)return;
 const a=M55.a89,t=M55.t;
 g.save();
 // 1) 极远处缓慢旋转的沉没巨型星环（固定视差跟随深渊中心，宏伟静谧！）
 const cx=cam+view*.52-Math.sin(cam*.00025)*140,cy=980;
 g.globalAlpha=.16*under;
 g.strokeStyle='#9be6ff';g.lineWidth=3.5;
 g.beginPath();g.arc(cx,cy,260,0,Math.PI*2);g.stroke();
 g.lineWidth=1.6;g.setLineDash([14,10]);
 g.save();g.translate(cx,cy);g.rotate(t*.06);
 g.beginPath();g.arc(0,0,215,0,Math.PI*2);g.stroke();
 for(let i=0;i<8;i++){
  const ang=i*Math.PI/4;
  g.beginPath();g.moveTo(Math.cos(ang)*195,Math.sin(ang)*195);g.lineTo(Math.cos(ang)*272,Math.sin(ang)*272);g.stroke();
 }
 g.restore();g.setLineDash([]);

 // 2) 失落浑天仪对齐后：远景三座沉没古塔齐刷刷亮起导航光束！
 if(a.astroAlign>=3){
  g.globalCompositeOperation='lighter';
  for(const tx of [3880,5200,7220]){
   if(tx<cam-220||tx>cam+view+220)continue;
   const bg=g.createLinearGradient(tx,640,tx,1360);
   bg.addColorStop(0,'rgba(218,252,255,.32)');bg.addColorStop(.6,'rgba(130,224,255,.16)');bg.addColorStop(1,'rgba(255,236,178,.28)');
   g.globalAlpha=(.65+.2*Math.sin(t*2+tx))*under;
   g.fillStyle=bg;g.fillRect(tx-28,640,56,720);
   g.strokeStyle='rgba(255,244,200,.45)';g.lineWidth=1.5;
   g.beginPath();g.moveTo(tx,640);g.lineTo(tx,1360);g.stroke();
  }
 }
 g.restore();
}

// 世界前景绘制：气泡圣所、浑天仪、退潮日晷、管风琴月门、镜泡、裂镜天窗、天桥转镜、黑镜三灯与中 Boss 银穹摆钟灵！
function mirrorDrawAtlantis89(view,h){
 if(!M55||!M55.a89)return;
 const a=M55.a89,t=M55.t;
 g.save();

 // 1) 浅滩潮汐隐匣 (x=1480, y=432)
 if(!mirrorFlag55('shoreCache89')&&1480>cam-80&&1480<cam+view+80&&camY<520){
  const vis=Math.max(0,Math.min(1,(.5-M55.tide)/.5));
  if(vis>.08){
   g.save();g.globalAlpha=vis;g.translate(1480,432);
   g.fillStyle='#3d688c';g.fillRect(-16,-18,32,18);
   g.strokeStyle='#ffe8a2';g.lineWidth=1.6;g.strokeRect(-16,-18,32,18);
   mirrorGem55(0,-9,5,'#fff2be');
   g.restore();
  }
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
   if(!mirrorFlag55(flag)){
    g.save();g.translate(sk.highX,sk.highY);
    g.fillStyle='#3a648a';g.fillRect(-16,-20,32,20);
    g.strokeStyle='#ffeaa4';g.lineWidth=1.6;g.strokeRect(-16,-20,32,20);
    mirrorGem55(0,-10,5.5,'#fff3c0');g.restore();
   }
  }
 }

 // 3) 14 颗发光「银月镜泡猛击弹射」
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

 // 4) 奇观①：水下「水晶气泡结界圣所」+ 失落浑天仪 + 暖银石凳 (x=4800, y=1230)
 const bs=M89_BUBBLE_SANCTUM;
 if(bs.x+bs.r>cam&&bs.x-bs.r<cam+view&&bs.y+bs.r>camY&&bs.y-bs.r<camY+h){
  g.save();
  // 巨大半透明水晶结界泡泡膜
  const domeG=g.createRadialGradient(bs.x-70,bs.y-90,30,bs.x,bs.y,bs.r);
  domeG.addColorStop(0,'rgba(235,252,255,.12)');domeG.addColorStop(.78,'rgba(116,204,242,.08)');domeG.addColorStop(1,'rgba(204,246,255,.34)');
  g.fillStyle=domeG;g.beginPath();g.arc(bs.x,bs.y,bs.r,Math.PI,Math.PI*2);g.lineTo(bs.x+bs.r,1320);g.lineTo(bs.x-bs.r,1320);g.closePath();g.fill();
  g.strokeStyle='rgba(218,250,255,.78)';g.lineWidth=2.4;
  g.beginPath();g.arc(bs.x,bs.y,bs.r,Math.PI,Math.PI*2);g.stroke();
  // 气泡左上角虹彩高光弧
  g.strokeStyle='rgba(255,244,200,.52)';g.lineWidth=3.2;
  g.beginPath();g.arc(bs.x,bs.y,bs.r-10,Math.PI*1.12,Math.PI*1.36);g.stroke();
  // 暖银石凳 (4620, 1320)
  g.fillStyle='#96bed8';g.fillRect(4588,1300,64,7);g.fillRect(4596,1307,8,13);g.fillRect(4636,1307,8,13);
  g.fillStyle='#ffeaa8';g.fillRect(4590,1298,60,2);
  // 失落星象浑天仪 (4800, 1246)
  g.save();g.translate(4800,1252);
  g.fillStyle='#365e84';g.fillRect(-26,56,52,12);g.fillRect(-14,34,28,22);
  const lit=a.astroAlign>=3;
  for(let k=0;k<3;k++){
   const active=k<a.astroAlign;
   g.save();g.rotate(k*Math.PI/3+(active?t*(k===1?-.45:.38):0));
   mirrorOval55(0,0,46-k*6,19+k*4,active?'#ffe69c':'#86b4d0',active?2.2:1.4);
   g.restore();
  }
  mirrorGem55(0,0,lit?13:9,lit?'#fff6cc':'#9ceeff');
  g.restore();
  g.restore();
 }

 // 5) 奇观②：星潮日晷银钟 (x=5800, y=1180) + 下层暗银重潮遮幕 / 退潮秘殿星匣
 if(6120>cam&&5420<cam+view&&camY+h>1020){
  g.save();
  // 日晷与水底银钟立架
  g.translate(5800,1180);
  g.strokeStyle='#d6ecfa';g.lineWidth=2.6;
  g.beginPath();g.moveTo(-22,0);g.lineTo(-16,-68);g.lineTo(16,-68);g.lineTo(22,0);g.stroke();
  const ebbed=mirrorFlag55('sundialEbb89');
  g.fillStyle=ebbed?'#ffeaa8':'#a8dcf2';
  g.beginPath();g.arc(0,-42,14,Math.PI,0);g.lineTo(18,-22);g.lineTo(-18,-22);g.closePath();g.fill();
  g.restore();
  // 未退潮时下层覆盖一层暗银重潮幕，敲钟后缓缓退散露出雕花星阶与秘匣！
  if(a.tideLevel>.03){
   g.save();g.globalAlpha=a.tideLevel*.86;
   const tg=g.createLinearGradient(0,1240,0,1410);
   tg.addColorStop(0,'rgba(16,34,62,.32)');tg.addColorStop(.3,'rgba(8,20,42,.92)');tg.addColorStop(1,'rgba(4,12,28,.96)');
   g.fillStyle=tg;g.fillRect(5440,1245+(1-a.tideLevel)*130,660,165);
   g.restore();
  }else if(!mirrorFlag55('sundialCache89')){
   g.save();g.translate(5920,1345);
   g.fillStyle='#3b668c';g.fillRect(-18,-22,36,22);
   g.strokeStyle='#ffeaa4';g.lineWidth=1.8;g.strokeRect(-18,-22,36,22);
   mirrorGem55(0,-11,6,'#fff3be');g.restore();
  }
 }

 // 6) 奇观③：5 根半透琉璃水晶管风琴巨柱 + 水底五音回声琴阶 + 亚特兰蒂斯月门！
 if(8160>cam&&7120<cam+view&&camY+h>920){
  g.save();
  M89_ORGAN_PILLARS.forEach((pil,i)=>{
   const on=a.organLit[i],glow=a.pianoCD[i]>0?1:0;
   // 琉璃管风琴巨柱直插水面！
   const pg=g.createLinearGradient(pil.x-16,660,pil.x+16,1320);
   pg.addColorStop(0,on?'rgba(235,254,255,.55)':'rgba(128,194,228,.16)');
   pg.addColorStop(.5,on?'rgba(148,236,255,.45)':'rgba(78,134,176,.22)');
   pg.addColorStop(1,on?'rgba(255,238,180,.55)':'rgba(56,96,138,.28)');
   g.fillStyle=pg;g.fillRect(pil.x-14,670,28,650);
   g.strokeStyle=on?'#fff2be':'rgba(176,224,248,.42)';g.lineWidth=on?2:1.2;
   g.strokeRect(pil.x-14,670,28,650);
   mirrorGem55(pil.x,pil.y,on?13:8,on?'#fff4c2':'#9be4ff');
   // 地面五音银石回声琴阶
   g.fillStyle=glow||on?'#dffaff':'#6c98b8';g.fillRect(pil.x-42,1316,84,5);
   if(glow){g.save();g.globalCompositeOperation='lighter';g.drawImage(MC55.pearl,pil.x-36,1276,72,56);g.restore();}
  });
  // 中央亚特兰蒂斯月门 (x=7600, y=1320)
  const open=mirrorFlag55('organGate89');
  g.save();g.translate(7600,1248);
  g.strokeStyle=open?'#ffeaa8':'#7aa8c8';g.lineWidth=3.2;
  g.beginPath();g.arc(0,0,58,0,Math.PI*2);g.stroke();
  if(open){
   g.globalCompositeOperation='lighter';g.globalAlpha=.42+.15*Math.sin(t*2.4);
   g.drawImage(MC55.aurora,-68,-68,136,136);
   g.globalAlpha=.85;mirrorOval55(0,0,46,46,'rgba(210,248,255,.22)');
   mirrorGem55(0,0,12,'#fff3be');
  }
  g.restore();
  g.restore();
 }

 // 7) 玫瑰花窗天桥：3 面小折光转镜 + 试炼钟柱
 if(10100>cam&&7400<cam+view&&camY<-240){
  M89_SKY_MIRRORS.forEach((sm,i)=>{
   const on=a.skyLit[i];
   g.save();g.translate(sm.x,sm.y);
   mirrorOval55(0,0,22,22,on?'#fff1c2':'#98d6f0',2.2);
   mirrorGem55(0,0,11,on?'#ffeaa4':'#b8f4ff');
   g.restore();
  });
  if(!mirrorFlag55('skyTrial89')){
   g.save();g.translate(9690,-600);
   g.fillStyle='#5c7c9e';g.fillRect(-4,-58,8,58);
   mirrorGem55(0,-66,11,a.skyTrial.active?'#ffeaa6':'#ccf8ff');
   g.restore();
  }
 }

 // 8) 黑镜长堤「三盏沉月引潮灯」 (12200, 12800, 13360)
 if(13500>cam&&12050<cam+view&&camY<520){
  M89_CAUSEWAY_LAMPS.forEach((cl,i)=>{
   const on=a.causewayLit[i];
   g.save();g.translate(cl.x,cl.y);
   g.fillStyle=on?'#e2f7ff':'#4b6482';g.fillRect(-3,-72,6,72);
   g.strokeStyle=on?'#ffeaa8':'#6e8aa8';g.lineWidth=1.8;
   g.beginPath();g.arc(0,-84,12,0,Math.PI*2);g.stroke();
   if(on){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.68+.22*Math.sin(t*2.8+i);
    g.drawImage(MC55.pearl,-48,-132,96,96);g.restore();
    mirrorGem55(0,-84,7,'#fff4c2');
   }
   g.restore();
  });
 }

 // 9) 奇观④：海底守护中 Boss「银穹摆钟灵」与月银无框血条！
 const mb=a.midBoss;
 if(mb.alive&&mb.x>cam-220&&mb.x<cam+view+220&&camY+h>700){
  g.save();
  if(mb.ring){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,mb.ring.life/1.35);
   g.strokeStyle='#b8f6ff';g.lineWidth=4;
   g.beginPath();g.arc(mb.ring.x,mb.ring.y,mb.ring.r,0,Math.PI*2);g.stroke();g.restore();
  }
  g.translate(mb.x,mb.y);
  if(mb.flash>0){g.save();g.globalCompositeOperation='lighter';g.drawImage(MC55.gold,-64,-64,128,128);g.restore();}
  // 双环水晶星翼 + 银穹钟摆体
  g.save();g.rotate(Math.sin(mb.sway)*.36);
  mirrorLine55(0,-48,0,46,'#ffeaa8',2.4);
  mirrorGem55(0,48,14,'#ccf8ff');
  g.restore();
  for(const d of [-1,1]){
   g.save();g.scale(d,1);g.rotate(Math.sin(mb.sway*1.6)*.18);
   const wg=g.createLinearGradient(12,-28,58,10);
   wg.addColorStop(0,'rgba(232,252,255,.88)');wg.addColorStop(1,'rgba(116,204,242,.22)');
   g.fillStyle=wg;g.beginPath();g.moveTo(12,-14);g.quadraticCurveTo(46,-36,64,-8);g.quadraticCurveTo(38,14,12,8);g.closePath();g.fill();
   g.strokeStyle='#ffeaa8';g.lineWidth=1.4;g.stroke();
   g.restore();
  }
  mirrorOval55(0,-8,26,26,'rgba(28,58,92,.85)');mirrorOval55(0,-8,26,26,'#ffe69c',2.4);
  mirrorGem55(0,-8,13,'#e8feff');
  g.restore();

  // 中 Boss 顶部无框月银星轨血条
  if(mb.engaged){
   g.save();g.translate(cam+view/2,Math.round(camY)+34);
   const w=Math.min(view*.42,360),r=mb.hp/mb.maxHp;
   g.textAlign='center';g.font='600 14px "Songti SC","Noto Serif CJK SC",serif';
   g.shadowColor='rgba(4,12,28,.85)';g.shadowBlur=6;g.fillStyle='#effaff';
   g.fillText('银穹摆钟灵 · 银渊守护',0,-7);g.shadowBlur=0;
   g.fillStyle='rgba(14,30,54,.68)';g.fillRect(-w/2,4,w,6);
   const gr=g.createLinearGradient(-w/2,0,w/2,0);gr.addColorStop(0,'#9cf4ff');gr.addColorStop(1,'#ffe6a2');
   g.fillStyle=gr;g.fillRect(-w/2,4,w*r,6);
   for(const d of [-1,1])mirrorGem55(d*(w/2+4),7,5,'#fff1c2');
   g.restore();
  }
 }

 g.restore();
}
