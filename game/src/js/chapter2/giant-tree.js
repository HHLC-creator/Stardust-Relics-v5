function harpReward60(){
 if(srLamp21.harp60)return '星灯已共鸣';
 srLamp21.harp60=true;
 if(srLamp21.capacity<SR_MAX_CAPACITY21){
  srLamp21.capacity++;srLampSave21();return '全章永久星灯槽位 +1';
 }
 g30ChangeDust(90);
 return '星灯槽位已满，折算 +90 ✦星屑';
}
// ===== v5.6.0 开发预览54《巨树与孢林》· 模块 1：巨树之腹与西腹根琴回音厅 =====
// 彻底扩建古树内部为双壁宏伟巨树空间：
// 1) 东侧主升通道（heart -> inner1..6 -> hollow -> valve）：深邃 0.90 树腹暗幕 + 聚拢萤火 + 3 盏古树幽灯花。
// 2) 西侧水脉暗室（x: 940..1550, y: -1585..-950）：从巨树心室向左上方延伸的立体支路，含琥珀星屑匣与单向回环古藤捷径（从引流轮或解开根琴后垂落）。
// 3) 巨树西腹 · 根琴回音厅（x: 165..1120, y: -2340..-1885）：4 根可挥剑拨奏的 E-Dorian 古树根弦，真实阻尼波动与竖琴共鸣，按古碑旋律（1→3→4→2）拨响解锁巨树核心祝福与星灯扩容。

const GT54_INNER_BOUNDS={x0:910,x1:2745,y0:-1860,y1:-770};
const GT54_WEST_BOUNDS={x0:120,x1:1220,y0:-2420,y1:-1860};

const GT54_LAMPS=[
 {idx:0,bit:1,x:2070,y:-1040,name:'下腹初灯'},
 {idx:1,bit:2,x:2555,y:-1280,name:'中庭幽灯'},
 {idx:2,bit:4,x:2050,y:-1520,name:'高枝引灯'}
];

// 巨树西腹 4 根可拨奏 E-Dorian 根琴弦（对应第二章 BGM《青苔微光》核心动机：E4 - A4 - B4 - F#4）
const GT54_HARP_STRINGS=[
 {idx:1,x:460,yTop:-2335,yBot:-2010,freq:329.63,name:'E',col:'#88f7e6'},
 {idx:2,x:570,yTop:-2350,yBot:-2010,freq:369.99,name:'F#',col:'#98f5b8'},
 {idx:3,x:680,yTop:-2350,yBot:-2010,freq:440.00,name:'A',col:'#ffe89e'},
 {idx:4,x:790,yTop:-2335,yBot:-2010,freq:493.88,name:'B',col:'#9ee4ff'}
];
const GT54_HARP_CODE=[1,3,4,2];
const GT54_STELE={x:325,y:-2010};
const GT54_CACHE={x:1455,y:-1255};
const GT54_LATCH={x:1225,y:-1760};
const GT54_CRYSTAL={x:625,y:-2225};

const GT54={
 flies:[],
 guideFlies:[],
 drops:[],
 ripples:[],
 strings:[],
 notes:[],
 rings:[],
 inputSeq:[],
 demoStep:-1,
 demoTimer:0,
 lastAttackId:-1,
 gloamAlpha:0,
 westAlpha:0,
 maskCv:null,
 maskCtx:null,
 harpGlow:0,
 awakenWave:0
};

function gt54LampCount(){
 const b=forestState?.gloamLamps53||0;
 return (b&1?1:0)+(b&2?1:0)+(b&4?1:0);
}

function gt54InInner(x,y){
 const B=GT54_INNER_BOUNDS;
 return x>=B.x0&&x<=B.x1&&y>=B.y0&&y<=B.y1;
}
function gt54InWest(x,y){
 const B=GT54_WEST_BOUNDS;
 return x>=B.x0&&x<=B.x1&&y>=B.y0&&y<=B.y1;
}

// 灵动竖琴拨弦声学合成（温润木腔起音 + 微失谐双声部空灵泛音 + 绵长余韵）
function gt54PluckSound(freq,bright=1){
 if(!music||muted||music.state!=='running')return;
 const ctx=music,now=ctx.currentTime;
 const lpf=ctx.createBiquadFilter();
 lpf.type='lowpass';
 lpf.frequency.setValueAtTime(Math.min(4400,freq*6.5*bright),now);
 lpf.frequency.exponentialRampToValueAtTime(Math.max(480,freq*2.1),now+1.65);
 lpf.Q.value=.85;
 lpf.connect(ctx.master);
 for(const [ratio,gain,dur,type] of [[1,.13,2.1,'triangle'],[1.0028,.075,1.9,'sine'],[2,.062,1.25,'sine'],[3,.026,.62,'sine'],[1.5,.018,1.1,'sine'],[.5,.048,1.7,'sine']]){
  const o=ctx.createOscillator(),g0=ctx.createGain();
  o.type=type;
  o.frequency.setValueAtTime(freq*ratio,now);
  g0.gain.setValueAtTime(.0001,now);
  g0.gain.exponentialRampToValueAtTime(gain,now+.006);
  g0.gain.exponentialRampToValueAtTime(gain*.36,now+dur*.34);
  g0.gain.exponentialRampToValueAtTime(.0001,now+dur);
  o.connect(g0);g0.connect(lpf);
  o.start(now);o.stop(now+dur+.04);
 }
}

function gt54PluckString(s,dir=1,fromDemo=false,hitY=null){
 s.amp=fromDemo?14:22;
 s.amp2=fromDemo?6:11;
 s.ph=0;
 s.glow=1.15;
 s.dir=dir||1;
 s.hitY=hitY??((s.yTop+s.yBot)*.56);
 gt54PluckSound(s.freq,fromDemo?1.0:1.25);
 // 拨弦声波涟漪与飘浮荧光音符粒子（灵动感拉满！）
 GT54.rings.push({x:s.x,y:s.hitY,r:8,life:.85,max:.85,col:s.col});
 for(let i=0;i<(fromDemo?5:9);i++){
  GT54.notes.push({
   x:s.x+(Math.random()-.5)*14,
   y:s.hitY+(Math.random()-.5)*36,
   vx:(Math.random()-.5)*54+(dir||1)*18,
   vy:-32-Math.random()*58,
   life:.95+Math.random()*.75,
   max:1.7,
   r:2.2+Math.random()*2.4,
   col:i%3===0?'#fff8cc':s.col
  });
 }
 burst(s.x,s.hitY,s.col,fromDemo?8:15);
 if(fromDemo)return;
 if(forestState.westHarp54){
  GT54.harpGlow=Math.max(GT54.harpGlow,.9);
  return;
 }
 GT54.inputSeq.push(s.idx);
 if(GT54.inputSeq.length>GT54_HARP_CODE.length)GT54.inputSeq.shift();
 // 检查是否精准命中古碑旋律（无数字剧透，纯靠听觉与微光记忆！）
 const matched=GT54.inputSeq.length===GT54_HARP_CODE.length&&GT54_HARP_CODE.every((v,i)=>GT54.inputSeq[i]===v);
 if(matched){
  forestState.westHarp54=true;
  forestState.westShortcut54=true;
  GT54.harpGlow=7.5;
  GT54.awakenWave=9.0;
  gt54SyncShortcutVine();
  const reward=harpReward60();
  if(player){player.hp=growthMaxHp30();hpEl.textContent=growthHpText30()}
  // 奏响 11.4 秒绵长震撼的管弦竖琴共鸣乐章（harp_awaken.mp3）！
  if(typeof sfx==='function')sfx('harp_awaken');
  for(const st of GT54.strings){st.amp=26;st.amp2=13;st.glow=2.4;GT54.rings.push({x:st.x,y:(st.yTop+st.yBot)*.55,r:10,life:1.8,max:1.8,col:'#fff5be'})}
  for(let i=0;i<56;i++){
   GT54.notes.push({
    x:320+Math.random()*620,
    y:-2015-Math.random()*280,
    vx:(Math.random()-.5)*46,
    vy:-22-Math.random()*64,
    life:2.6+Math.random()*3.4,
    max:6.0,
    r:2.5+Math.random()*3.2,
    col:i%2?'#fff6be':'#9ef8ea'
   });
  }
  burst(GT54_CRYSTAL.x,GT54_CRYSTAL.y-24,'#fff4be',48);
  burst(GT54_CRYSTAL.x,GT54_CRYSTAL.y-24,'#9ef8ea',38);
  if(typeof shake!=='undefined')shake=Math.max(shake,6.5);
  forestWrite();
  forestToast('根琴共鸣 · '+reward+' · 生命已回满',6);
  forestGuideUpdate447();
 }else{
  // 不再剧透数字或进度，保持纯听觉+微光氛围；若弹错前缀自动保留可能的新起点
  let prefixOk=true;
  for(let i=0;i<GT54.inputSeq.length;i++){
   if(GT54.inputSeq[i]!==GT54_HARP_CODE[i]){prefixOk=false;break}
  }
  if(!prefixOk){
   GT54.inputSeq=(s.idx===GT54_HARP_CODE[0])?[s.idx]:[];
  }
 }
}

function gt54SyncShortcutVine(){
 const exists=FOREST_VINES45.some(v=>v.id==='west-shortcut-vine');
 if(!exists){
  FOREST_VINES45.push({
   id:'west-shortcut-vine',
   x:1130,top:-1775,bottom:-950,
   name:'西腹回环古藤',
   exit:{x:1225,y:-1760},
   westShortcut54:true
  });
 }
}

// 挂入 forestVineActive451：西腹回环古藤仅在解锁后可见可爬
{
 const origVineAct54=forestVineActive451;
 forestVineActive451=function(v){
  if(v&&v.westShortcut54)return Boolean(forestState?.westShortcut54);
  return origVineAct54(v);
 };
}

function gt54Init(){
 GT54.strings=GT54_HARP_STRINGS.map(s=>({...s,amp:0,amp2:0,ph:0,glow:0,dir:1,hitY:(s.yTop+s.yBot)*.56}));
 GT54.notes=[];
 GT54.rings=[];
 GT54.inputSeq=[];
 GT54.demoStep=-1;
 GT54.demoTimer=0;
 GT54.lastAttackId=-1;
 GT54.gloamAlpha=0;
 GT54.westAlpha=0;
 GT54.harpGlow=0;
 GT54.awakenWave=0;
 GT54.guideFlies=[];
 GT54.ripples=[];
 // 巨树内部水滴（在东侧中空树腹与西侧水脉暗室间周期滴落）
 GT54.drops=[
  {x:1350,y:-1720,top:-1720,bot:-1255,vy:0,wait:.6},
  {x:1940,y:-1580,top:-1580,bot:-1040,vy:0,wait:1.9},
  {x:2490,y:-1780,top:-1780,bot:-1280,vy:0,wait:1.2},
  {x:625,y:-2340,top:-2340,bot:-2010,vy:0,wait:2.5},
  {x:1010,y:-1700,top:-1700,bot:-1100,vy:0,wait:3.1}
 ];
 const anchors=[
  // 东侧主升通道
  [1840,-960],[1970,-1020],[2070,-1085],[2180,-1150],[2295,-1210],
  [2445,-1310],[2560,-1325],[2340,-1380],[2210,-1440],[2065,-1560],
  [1920,-1610],[1810,-1680],[1620,-1760],[2250,-1675],[2120,-1740],
  // 西侧水脉暗室与根琴回音厅
  [1260,-990],[1020,-1140],[1310,-1300],[1460,-1310],[1025,-1460],[1285,-1620],
  [1180,-1920],[960,-2050],[620,-2090],[360,-2060],[630,-2265]
 ];
 GT54.flies=anchors.map(([hx,hy],i)=>({
  hx,hy,x:hx,y:hy,vx:0,vy:0,ph:i*1.43,r:2.1+(i%3)*.6,warm:i%3===0
 }));
}

function gt54SpawnGuideFlies(fromX,fromY,toX,toY){
 for(let i=0;i<7;i++){
  GT54.guideFlies.push({
   x:fromX+(Math.random()-.5)*22,
   y:fromY-26+(Math.random()-.5)*18,
   tx:toX+(Math.random()-.5)*26,
   ty:toY-36+(Math.random()-.5)*20,
   t:0,dur:1.35+i*.14,warm:i%2===0
  });
 }
}

// 1) 挂入 forestInit：加入巨树西腹平台与西侧水脉暗室平台（严格避开 leaf-1..4 与 leaf-reward！）
{
 const origInitGT54=forestInit;
 forestInit=function(){
  origInitGT54();
  const addP=(id,x,y,w,h,twig=false)=>{
   if(!platforms.some(b=>b.id===id))platforms.push({id,x,y,w,h,forest:true,specialShortcut08:twig,twig22:twig});
  };
  // 西侧水脉暗室（x: 940..1550，中段 x=1085..1185 留出 100px 绝对贯通垂直藤井给 west-shortcut-vine！）
  addP('gt54_shaft1',1185,-950,165,24,true);
  addP('gt54_shaft2',940,-1100,145,24,true);
  addP('gt54_sapRoom',1185,-1255,365,32,false);
  addP('gt54_shaft4',945,-1425,140,24,true);
  addP('gt54_shaft5',1190,-1585,185,24,true);

  // 巨树西腹 · 根琴回音厅（阶梯差 95px -> 80px -> 75px，单跳即可轻松登顶，且高出 leaf-reward(y=-1850) 零冲突！）
  addP('gt54_westStep1',1130,-1855,155,24,true);
  addP('gt54_westStep2',1045,-1935,155,24,true);
  addP('gt54_harpFloor',240,-2010,840,32,false);
  addP('gt54_harpLeft',165,-2140,150,24,true);
  addP('gt54_harpBridge',925,-2125,160,24,true);
  addP('gt54_harpUpper',420,-2225,460,24,true);

  // 附加西腹探索星屑（带独立 saveKey，不破坏原有 49 枚主线星屑计数兼容）
  const bonusStars=[
   ['gt54_s1',1010,-1150],
   ['gt54_s2',1365,-1310],
   ['gt54_s3',240,-2195],
   ['gt54_s4',625,-2280]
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

  if(typeof forestState.gloamLamps53!=='number')forestState.gloamLamps53=forestState.gloamCleared53?7:0;
  if(forestState.gloamLamps53===7||forestState.windLift)forestState.gloamCleared53=true;
  gt54SyncShortcutVine();
  gt54Init();
 };
}

// 2) 挂入 forestTick 与 forestInteract
{
 const origTickGT54=forestTick;
 forestTick=function(dt){
  origTickGT54(dt);
  if(level!==1||!player)return;
  const p=player,cx=p.x+p.w/2,feet=p.y+p.h;

  if(forestState.windLift&&!forestState.gloamCleared53)forestState.gloamCleared53=true;
  if(GT54.harpGlow>0)GT54.harpGlow=Math.max(0,GT54.harpGlow-dt);
  if(GT54.awakenWave>0)GT54.awakenWave=Math.max(0,GT54.awakenWave-dt);

  // 古碑演示旋律自动播音（舒缓有韵律，每次间隔 0.54s，纯听觉与微光提示！）
  if(GT54.demoStep>=0){
   GT54.demoTimer-=dt;
   if(GT54.demoTimer<=0){
    const idx=GT54_HARP_CODE[GT54.demoStep];
    const st=GT54.strings.find(s=>s.idx===idx);
    if(st)gt54PluckString(st,1,true,(st.yTop+st.yBot)*.56);
    GT54.demoStep++;
    if(GT54.demoStep>=GT54_HARP_CODE.length)GT54.demoStep=-1;
    else GT54.demoTimer=.54;
   }
  }

  // 检测剑击拨奏根琴弦（记录真实击弦高度 oy，激起灵动多谐波振动！）
  if(p.attack>0&&p.attackId!==GT54.lastAttackId&&gt54InWest(cx,feet)){
   const ox=p.x+p.w/2,oy=p.y+19,reach=p.charged30?108:82;
   const ax=Math.cos(p.attackAngle),ay=Math.sin(p.attackAngle);
   const minX=Math.min(ox-18,ox+ax*reach)-14,maxX=Math.max(ox+18,ox+ax*reach)+14;
   const focusX=ox+ax*26;
   let best=null,bestD=Infinity;
   for(const s of GT54.strings){
    if(oy+40>=s.yTop&&oy-40<=s.yBot&&s.x>=minX&&s.x<=maxX){
     const d=Math.abs(s.x-focusX);
     if(d<bestD){bestD=d;best=s}
    }
   }
   if(best){
    GT54.lastAttackId=p.attackId;
    const clampedY=Math.max(best.yTop+28,Math.min(best.yBot-28,oy));
    gt54PluckString(best,Math.sign(ax||p.face),false,clampedY);
   }
  }

  // 根弦多谐波物理阻尼振动（1次+2次谐波交织，绵长灵动）
  for(const s of GT54.strings){
   if(s.amp>.08||s.amp2>.08){
    s.ph+=dt*46;
    s.amp*=Math.pow(.18,dt);
    s.amp2=(s.amp2||0)*Math.pow(.10,dt);
   }else{s.amp=0;s.amp2=0}
   if(s.glow>0)s.glow=Math.max(0,s.glow-dt*.95);
  }
  for(let i=GT54.rings.length-1;i>=0;i--){
   const rg=GT54.rings[i];rg.life-=dt;rg.r+=105*dt;
   if(rg.life<=0)GT54.rings.splice(i,1);
  }
  for(let i=GT54.notes.length-1;i>=0;i--){
   const nt=GT54.notes[i];nt.life-=dt;
   if(nt.life<=0){GT54.notes.splice(i,1);continue}
   nt.x+=nt.vx*dt+Math.sin(time*5+i)*14*dt;nt.y+=nt.vy*dt;nt.vx*=.96;nt.vy*=.98;
  }

  // 树腔水滴与涟漪
  for(const d of GT54.drops){
   if(d.wait>0){d.wait-=dt;continue}
   d.vy=Math.min(540,d.vy+880*dt);
   d.y+=d.vy*dt;
   if(d.y>=d.bot){
    GT54.ripples.push({x:d.x,y:d.bot,r:2,life:.65});
    d.y=d.top;d.vy=0;d.wait=2.1+Math.random()*2.6;
   }
  }
  for(let i=GT54.ripples.length-1;i>=0;i--){
   const rp=GT54.ripples[i];
   rp.life-=dt;rp.r+=42*dt;
   if(rp.life<=0)GT54.ripples.splice(i,1);
  }

  // 引路萤火更新
  for(let i=GT54.guideFlies.length-1;i>=0;i--){
   const gf=GT54.guideFlies[i];
   gf.t+=dt;
   if(gf.t>=gf.dur){GT54.guideFlies.splice(i,1);continue}
   const k=gf.t/gf.dur,e=1-Math.pow(1-k,3);
   gf.cx=gf.x+(gf.tx-gf.x)*e;
   gf.cy=gf.y+(gf.ty-gf.y)*e-Math.sin(k*Math.PI)*48;
  }

  // 暗幕浓度平滑过渡（东侧深邃 0.90 暗幕；西腹根琴厅柔和 0.54 静谧微暗）
  const inInner=gt54InInner(cx,feet);
  const inWest=gt54InWest(cx,feet);
  const lit=gt54LampCount();
  const targetInner=(inInner&&!forestState.gloamCleared53)?Math.max(.74,.90-lit*.06):0;
  const targetWest=(inWest&&!forestState.westHarp54)?.54:0;
  const targetAlpha=Math.max(targetInner,targetWest);
  const step=dt/.34;
  if(GT54.gloamAlpha<targetAlpha)GT54.gloamAlpha=Math.min(targetAlpha,GT54.gloamAlpha+step);
  else if(GT54.gloamAlpha>targetAlpha)GT54.gloamAlpha=Math.max(targetAlpha,GT54.gloamAlpha-step);

  // 游曳萤火跟随
  for(const f of GT54.flies){
   f.ph+=dt*2.1;
   const dist=Math.hypot(cx-f.x,p.y+p.h*.4-f.y);
   let tx=f.hx+Math.sin(f.ph)*24,ty=f.hy+Math.cos(f.ph*1.3)*14;
   if((inInner||inWest)&&dist<210){
    const ang=f.ph*1.5;
    tx=cx+Math.cos(ang)*(34+(f.ph%3)*12);
    ty=p.y+p.h*.25+Math.sin(ang)*(22+(f.ph%2)*10);
   }
   f.vx+=((tx-f.x)*3.5-f.vx*2.8)*dt;
   f.vy+=((ty-f.y)*3.5-f.vy*2.8)*dt;
   f.x+=f.vx*dt;f.y+=f.vy*dt;
  }

  // 互动点检测：古树幽灯花、根琴古碑、西侧琥珀星屑匣、西腹捷径藤闩
  if(!forestTarget&&!forestBattle&&p.on){
   if(Math.abs(cx-GT54_STELE.x)<52&&Math.abs(feet-GT54_STELE.y)<28){
    forestTarget={kind:'gt54-stele',label:forestState.westHarp54?'重温古树根琴回响':'轻触根琴古碑 · 聆听古树低鸣'};
   }else if(Math.abs(cx-GT54_CACHE.x)<52&&Math.abs(feet-GT54_CACHE.y)<28){
    forestTarget={kind:'gt54-cache',label:forestState.westCache54?'西侧琥珀灵匣 · 已收存':'开启西侧琥珀灵匣 · 获 +25 ✦星屑'};
   }else if(!forestState.westShortcut54&&Math.abs(cx-GT54_LATCH.x)<48&&Math.abs(feet-GT54_LATCH.y)<28){
    forestTarget={kind:'gt54-latch',label:'松开西侧古藤闩 · 垂落直通心室的回环捷径'};
   }else{
    for(const l of GT54_LAMPS){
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

 const origInteractGT54=forestInteract;
 forestInteract=function(){
  if(level===1&&playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused&&!forestBattle){
   forestTick(0);
   const t=forestTarget;
   if(t?.kind==='gt54-stele'){
    GT54.demoStep=0;GT54.demoTimer=.08;
    GT54.inputSeq=[];
    forestToast(forestState.westHarp54?'古碑轻震，古树旋律在耳畔回响 · 你随时可挥剑自由拨弦':'古碑轻震，四根根弦依次漾起微光——仔细聆听并记住顺序，挥剑（J）奏响古调！（忘掉可再触古碑重听）',5.8);
    return;
   }
   if(t?.kind==='gt54-cache'){
    if(!forestState.westCache54){
     forestState.westCache54=true;
     if(typeof g30ChangeDust==='function')g30ChangeDust(25);
     if(typeof sfx==='function')sfx('lamp');
     burst(GT54_CACHE.x,GT54_CACHE.y-24,'#ffe89a',30);
     forestWrite();
     forestToast('开启琥珀灵匣！获得 +25 ✦星屑 · 继续向左上可通往引流轮层',5);
    }else{
     forestToast('西侧琥珀灵匣已空，温润树脂仍在发光',3);
    }
    return;
   }
   if(t?.kind==='gt54-latch'){
    forestState.westShortcut54=true;
    gt54SyncShortcutVine();
    if(typeof sfx==='function')sfx('lamp');
    burst(1130,-1760,'#a8ffd8',28);
    forestWrite();
    forestToast('西腹回环古藤已垂落！现在可从巨树心室直抵引流轮与根琴回音厅！',5.2);
    forestGuideUpdate447();
    return;
   }
   if(t?.kind==='inner-lamp53'){
    const l=t.lamp;
    const prev=forestState.gloamLamps53||0;
    if(!(prev&l.bit)){
     forestState.gloamLamps53=prev|l.bit;
     const lit=gt54LampCount();
     if(typeof sfx==='function')sfx('lamp');
     burst(l.x,l.y-34,'#d8ffe8',28);
     const nextLamp=GT54_LAMPS.find(o=>!((forestState.gloamLamps53||0)&o.bit));
     if(nextLamp)gt54SpawnGuideFlies(l.x,l.y,nextLamp.x,nextLamp.y);
     else gt54SpawnGuideFlies(l.x,l.y,1550,-1760);
     if(lit>=3&&!forestState.gloamCleared53){
      forestState.gloamCleared53=true;
      if(typeof g30ChangeDust==='function')g30ChangeDust(30);
      forestToast('古树三盏幽灯全亮！树腹暗雾散尽，获 +30 ✦星屑，右侧「倒悬月庭」岔路也清晰可见！',6);
     }else if(l.idx===2){
      forestToast(`${l.name}已点亮（${lit}/3）· 右侧微光隐约照出了通往「倒悬月庭」的暗枝！`,4.8);
     }else{
      forestToast(`${l.name}已点亮（${lit}/3）· 惊起的萤火正飞往上一层指引方向！`,4.2);
     }
     forestWrite();
    }else{
     forestToast(forestState.gloamCleared53?'巨树之腹微光长明 · 向左可探根琴回音厅，向东回中庭开启藤蔓墙':`${l.name}已常明 · 循着萤火寻找其余幽灯（${gt54LampCount()}/3）`,3.6);
    }
    forestGuideUpdate447();
    return;
   }
  }
  return origInteractGT54();
 };
 forestAction.onclick=forestInteract;
}

// 3) 巨树宏伟双壁建筑与根琴绘制
function gt54DrawArchitecture(){
 if(typeof sc22Limb!=='function')return;
 const vw=W/scale,vh=H/scale;
 const vis=(x,y,rw=500,rh=600)=>x+rw>cam&&x-rw<cam+vw&&y+rh>camY&&y-rh<camY+vh;

 // 巨树西翼穹顶与外侧古木弧壁（仅在根琴回音厅与西侧水脉暗室附近渲染，绝不遮挡叶海）
 if(vis(620,-2120,760,480)){
  g.save();
  // 深邃巨树内腔穹顶渐变底色
  const dome=g.createRadialGradient(620,-2100,40,620,-2100,560);
  dome.addColorStop(0,forestState.westHarp54?'rgba(42,118,122,.28)':'rgba(12,42,54,.36)');
  dome.addColorStop(.75,'rgba(6,22,30,.58)');
  dome.addColorStop(1,'rgba(4,14,20,0)');
  g.fillStyle=dome;g.beginPath();g.ellipse(620,-2130,540,260,0,0,7);g.fill();
  g.restore();

  // 宏伟穹顶主拱树干
  sc22Limb(()=>{g.moveTo(155,-1950);g.bezierCurveTo(130,-2200,320,-2375,630,-2380);g.bezierCurveTo(960,-2380,1150,-2220,1260,-1960)},42,-1);
  // 左侧内壁斜柱
  sc22Limb(()=>{g.moveTo(185,-1985);g.bezierCurveTo(150,-2120,175,-2260,245,-2340)},28,1);
  // 灵脉发光树纹（水脉通或根琴共鸣后闪耀青金色）
  const lit=forestState.westHarp54||forestState.windLift;
  g.save();
  g.strokeStyle=forestState.westHarp54?'rgba(164,255,232,.52)':lit?'rgba(112,226,214,.30)':'rgba(84,158,162,.16)';
  g.lineWidth=forestState.westHarp54?3:2;
  g.beginPath();g.moveTo(215,-2005);g.bezierCurveTo(290,-2260,520,-2350,625,-2355);g.bezierCurveTo(790,-2355,1010,-2240,1115,-1990);g.stroke();
  g.restore();
 }

 // 西侧水脉暗室支撑古枝（下端顺接入树冠走廊、上端接入根琴穹顶，绝不半空断柱）
 if(vis(1280,-1300,620,760)){
  sc22Limb(()=>{g.moveTo(1180,-560);g.bezierCurveTo(960,-760,895,-1140,930,-1480);g.bezierCurveTo(945,-1700,910,-1920,1035,-2060)},32,1);
  for(const id of ['gt54_shaft1','gt54_sapRoom','gt54_shaft5']){
   const b=platforms.find(x=>x.id===id);if(!b)continue;
   sc22Limb(()=>{g.moveTo(1665,b.y+82);g.quadraticCurveTo((1665+b.x+b.w)*.5,b.y+24,b.x+b.w-18,b.y+12)},15,-1);
  }
  for(const id of ['gt54_shaft2','gt54_shaft4']){
   const b=platforms.find(x=>x.id===id);if(!b)continue;
   sc22Limb(()=>{g.moveTo(920,b.y+72);g.quadraticCurveTo(960,b.y+20,b.x+24,b.y+12)},14,1);
  }
 }
}

function gt54DrawWorld(visible){
 g.save();
 // 1. 根琴回音厅 4 根可拨奏发光古树根弦（灵动多段正弦波振动 + 声波涟漪 + 零数字剧透！）
 if(visible(625,-2160,520)){
  const solved=Boolean(forestState.westHarp54);
  // v5.9.2 预览65：清透冷青玉木拱形灵琴架（大块面柔渐变，零紫渣、零褐噪点，与4根发光琴弦浑然天成！）
  g.save();g.translate(625,-2010);g.lineCap=g.lineJoin='round';
  const hpPulse=.5+.5*Math.sin(time*2.2);
  g.save();g.globalCompositeOperation='lighter';
  const hg=g.createRadialGradient(0,-145,16,0,-145,solved?185:135+hpPulse*16);
  hg.addColorStop(0,solved?'rgba(255,244,186,.24)':'rgba(148,248,230,.18)');
  hg.addColorStop(.6,'rgba(72,196,184,.06)');hg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=hg;g.beginPath();g.arc(0,-145,195,0,7);g.fill();
  g.restore();
  // 优雅清透的拱形琴台底座（承托 4 根琴弦 x=470..780 -> 相对 -155..+155）
  const baseG=g.createLinearGradient(0,-20,0,4);
  baseG.addColorStop(0,'#46a496');baseG.addColorStop(1,'#10373f');
  g.fillStyle=baseG;
  g.beginPath();g.roundRect(-182,-12,364,14,7);g.fill();
  g.strokeStyle='rgba(186,255,240,.46)';g.lineWidth=1.4;g.stroke();
  // 左右双弯冷青玉木拱柱 + 顶冠星莲琴额
  const frameG=g.createLinearGradient(0,-315,0,0);
  frameG.addColorStop(0,'#a2f5e2');frameG.addColorStop(.45,'#2e7f7a');frameG.addColorStop(1,'#113940');
  g.strokeStyle=frameG;g.lineWidth=12;
  g.beginPath();
  g.moveTo(-176,-4);g.bezierCurveTo(-194,-116,-168,-268,0,-308);
  g.bezierCurveTo(168,-268,194,-116,176,-4);
  g.stroke();
  g.strokeStyle='rgba(222,255,246,.56)';g.lineWidth=2;
  g.beginPath();
  g.moveTo(-171,-8);g.bezierCurveTo(-188,-116,-162,-262,0,-301);
  g.bezierCurveTo(162,-262,188,-116,171,-8);
  g.stroke();
  // 琴冠中央盛开青金星莲与暖金音符微辉
  for(let i=0;i<5;i++){
   const a=-Math.PI/2+(i-2)*.46;
   g.save();g.translate(0,-308);g.rotate(a);
   g.fillStyle=solved?'rgba(255,242,182,.88)':'rgba(176,255,238,.82)';
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-8,-18,0,-30);g.quadraticCurveTo(8,-18,0,0);g.closePath();g.fill();
   g.restore();
  }
  forestStar448(0,-310,solved?9:6.5+hpPulse*1.2,'#fff3bd');
  g.restore();
  // 震撼共鸣全厅光浪（解开后持续 9 秒的流光星潮）
  if(GT54.awakenWave>0){
   const k=1-GT54.awakenWave/9.0;
   const waveR=90+k*760;
   const a=Math.sin(Math.min(1,k*3)*Math.PI*.5)*(1-k)*.62;
   g.save();
   g.strokeStyle=`rgba(255,244,184,${a.toFixed(3)})`;g.lineWidth=6*(1-k)+1.5;
   g.beginPath();g.arc(625,-2175,waveR,0,7);g.stroke();
   g.strokeStyle=`rgba(148,255,234,${(a*.8).toFixed(3)})`;g.lineWidth=3*(1-k)+1;
   g.beginPath();g.arc(625,-2175,waveR*.72,0,7);g.stroke();
   const rg=g.createRadialGradient(625,-2175,20,625,-2175,540);
   rg.addColorStop(0,`rgba(255,246,196,${(a*.42).toFixed(3)})`);
   rg.addColorStop(.5,`rgba(130,248,230,${(a*.24).toFixed(3)})`);
   rg.addColorStop(1,'rgba(40,140,150,0)');
   g.fillStyle=rg;g.beginPath();g.arc(625,-2175,540,0,7);g.fill();
   g.restore();
  }

  for(const s of GT54.strings){
   // 上下树皮琴枕
   g.fillStyle='#1d4847';
   g.beginPath();g.ellipse(s.x,s.yTop+4,11,6,0,0,7);g.ellipse(s.x,s.yBot-2,11,6,0,0,7);g.fill();
   const drawWavePath=()=>{
    g.beginPath();
    const segs=18;
    for(let i=0;i<=segs;i++){
     const u=i/segs,yy=s.yTop+(s.yBot-s.yTop)*u;
     const w1=Math.sin(u*Math.PI)*s.amp*Math.sin(s.ph);
     const w2=Math.sin(u*Math.PI*2)*(s.amp2||0)*Math.sin(s.ph*2.03);
     const idle=Math.sin(time*1.8+s.idx*1.5+u*3)*1.1;
     const xx=s.x+(w1+w2)*s.dir+idle;
     if(i===0)g.moveTo(xx,yy);else g.lineTo(xx,yy);
    }
   };
   // 弦光晕
   g.save();
   g.strokeStyle=s.col;
   g.globalAlpha=.24+Math.min(.75,s.glow*.55)+(solved?.24:0);
   g.lineWidth=7+Math.min(10,s.glow*6);
   drawWavePath();g.stroke();
   // 弦芯
   g.globalAlpha=.85+Math.min(.15,s.glow*.15);
   g.strokeStyle=s.glow>.2?'#ffffff':s.col;
   g.lineWidth=2.1+Math.min(2,s.glow*1.2);
   drawWavePath();g.stroke();
   // 弦脚柔和星光珠（无数字剧透）
   g.fillStyle=s.glow>.2?'#fff9d6':s.col;
   g.beginPath();g.arc(s.x,s.yBot-12,3.2+Math.min(3,s.glow*2),0,7);g.fill();
   g.restore();
  }

  // 拨弦扩张声波涟漪与飘浮音符光点
  for(const rg of GT54.rings){
   const a=Math.max(0,rg.life/rg.max);
   g.save();g.globalAlpha=a*.78;g.strokeStyle=rg.col;g.lineWidth=2.2*a+.6;
   g.beginPath();g.ellipse(rg.x,rg.y,rg.r,rg.r*.52,0,0,7);g.stroke();g.restore();
  }
  for(const nt of GT54.notes){
   const a=Math.max(0,Math.min(1,nt.life/nt.max*1.4));
   g.save();g.globalAlpha=a;g.fillStyle=nt.col;
   g.beginPath();g.arc(nt.x,nt.y,nt.r,0,7);g.fill();g.restore();
  }

  // 古碑（左端 x=325：仅刻神秘星叶符纹，绝不剧透 1342！）
  const sx=GT54_STELE.x,sy=GT54_STELE.y;
  forestGroundArt61(CH2_ART.stele,sx,sy,54);
  if(player&&Math.hypot(player.x-sx,player.y+player.h-sy)<150){
   g.fillStyle='#d8fff2';g.font='11px system-ui';g.textAlign='center';
   forestLabel60(solved?'根琴古碑 · R 重温古调':'根琴古碑 · R 聆听古调',sx,sy-96,sx,sy);
  }

  // 上层穹顶树心结晶
  const cx=GT54_CRYSTAL.x,cy=GT54_CRYSTAL.y;
  const pulse=.5+.5*Math.sin(time*2.6)+GT54.harpGlow*.4;
  const rad=solved?76+pulse*18:36+pulse*6;
  const cg=g.createRadialGradient(cx,cy-34,3,cx,cy-34,rad);
  cg.addColorStop(0,solved?'rgba(255,244,184,.72)':'rgba(130,225,220,.30)');
  cg.addColorStop(1,'rgba(40,120,140,0)');
  g.fillStyle=cg;g.beginPath();g.arc(cx,cy-34,rad,0,7);g.fill();
  g.fillStyle=solved?'#fff4ba':'#7ccfd4';
  g.beginPath();g.moveTo(cx,cy-58);g.lineTo(cx+13,cy-34);g.lineTo(cx,cy-12);g.lineTo(cx-13,cy-34);g.closePath();g.fill();
 }

 // 2. 西侧琥珀星屑匣（x=1455, y=-1255）
 if(visible(GT54_CACHE.x,GT54_CACHE.y,120)){
  const x=GT54_CACHE.x,y=GT54_CACHE.y,opened=Boolean(forestState.westCache54);
  const gr=g.createRadialGradient(x,y-20,2,x,y-20,opened?28:54);
  gr.addColorStop(0,opened?'rgba(160,220,200,.24)':'rgba(255,222,130,.62)');
  gr.addColorStop(1,'rgba(40,100,100,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,y-20,opened?28:54,0,7);g.fill();
  forestChest60(x,y,opened);
  if(player&&Math.hypot(player.x-x,player.y+player.h-y)<135){
   g.fillStyle='#ffeec2';g.font='11px system-ui';g.textAlign='center';
   forestLabel60(opened?'琥珀灵匣 · 已开启':'琥珀灵匣 · R 开启',x,y-72,x,y);
  }
 }

 // 3. 西腹回环藤闩（位于 valve 左侧 x=1225, y=-1760）
 if(!forestState.westShortcut54&&visible(GT54_LATCH.x,GT54_LATCH.y,110)){
  const x=GT54_LATCH.x,y=GT54_LATCH.y;
  g.strokeStyle='#4e8a72';g.lineWidth=4;
  g.beginPath();g.arc(x,y-18,12,0,Math.PI*2);g.stroke();
  g.fillStyle='#c4ffe6';g.beginPath();g.arc(x,y-18,4.5,0,7);g.fill();
  if(player&&Math.hypot(player.x-x,player.y+player.h-y)<130){
   g.fillStyle='#c8ffe8';g.font='11px system-ui';g.textAlign='center';
   forestLabel60('西侧古藤闩 · R 垂落捷径',x,y-40);
  }
 }

 // 4. 古树内部 3 盏幽灯花
 for(const l of GT54_LAMPS){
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
   forestLabel60(on?l.name+' · 已点亮':l.name+' · R 点亮',l.x,l.y-68);
  }
 }

 // 5. 树腔水滴与地面涟漪
 for(const d of GT54.drops){
  if(d.wait>0||!visible(d.x,d.y,30))continue;
  g.fillStyle='rgba(170,250,242,.82)';
  g.beginPath();g.ellipse(d.x,d.y,2.2,6,0,0,7);g.fill();
 }
 for(const rp of GT54.ripples){
  if(!visible(rp.x,rp.y,40))continue;
  g.strokeStyle=`rgba(170,250,242,${Math.max(0,rp.life).toFixed(2)})`;
  g.lineWidth=1.4;
  g.beginPath();g.ellipse(rp.x,rp.y-2,rp.r,rp.r*.28,0,0,7);g.stroke();
 }

 // 6. 游曳萤火与引路萤火
 for(const f of GT54.flies){
  if(!visible(f.x,f.y,45))continue;
  const glow=g.createRadialGradient(f.x,f.y,0,f.x,f.y,15);
  glow.addColorStop(0,f.warm?'#fff6b8dd':'#a8fff0dd');
  glow.addColorStop(1,'rgba(168,255,240,0)');
  g.fillStyle=glow;g.beginPath();g.arc(f.x,f.y,15,0,7);g.fill();
  g.fillStyle=f.warm?'#fff4aa':'#c4fff4';
  g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill();
 }
 for(const gf of GT54.guideFlies){
  const gx=gf.cx??gf.x,gy=gf.cy??gf.y;
  const glow=g.createRadialGradient(gx,gy,0,gx,gy,22);
  glow.addColorStop(0,gf.warm?'#fff9c2ff':'#b8fff5ff');
  glow.addColorStop(1,'rgba(184,255,245,0)');
  g.fillStyle=glow;g.beginPath();g.arc(gx,gy,22,0,7);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(gx,gy,2.8,0,7);g.fill();
 }
 g.restore();
}

// 前景级树腹暗幕（画在角色与敌人之后，确保暗幕真实笼罩树腹，同时主角+伙伴+幽灯+根弦清晰破暗）
function gt54DrawDarkOverlay(view,h){
 if(level!==1||GT54.gloamAlpha<=.005||!player)return;
 if(!GT54.maskCv){
  GT54.maskCv=document.createElement('canvas');
  GT54.maskCv.width=512;GT54.maskCv.height=320;
  GT54.maskCtx=GT54.maskCv.getContext('2d');
 }
 const mw=GT54.maskCv.width,mh=GT54.maskCv.height;
 const sx=mw/view,sy=mh/h,mc=GT54.maskCtx;
 const toMx=wx=>(wx-cam)*sx,toMy=wy=>(wy-camY)*sy;
 const punch=(wx,wy,rad,strength=1)=>{
  const mx=toMx(wx),my=toMy(wy),mr=rad*(sx+sy)*.5;
  if(mx+mr<0||mx-mr>mw||my+mr<0||my-mr>mh)return;
  const gr=mc.createRadialGradient(mx,my,mr*.08,mx,my,mr);
  gr.addColorStop(0,`rgba(0,0,0,${strength})`);
  gr.addColorStop(.54,`rgba(0,0,0,${strength*.62})`);
  gr.addColorStop(1,'rgba(0,0,0,0)');
  mc.fillStyle=gr;mc.beginPath();mc.arc(mx,my,mr,0,7);mc.fill();
 };

 mc.globalCompositeOperation='source-over';
 mc.clearRect(0,0,mw,mh);
 mc.fillStyle=`rgba(2,7,16,${GT54.gloamAlpha.toFixed(3)})`;
 mc.fillRect(0,0,mw,mh);

 mc.globalCompositeOperation='destination-out';
 const px=player.x+player.w/2,py=player.y+player.h*.45;
 let nearFlies=0;
 for(const f of GT54.flies){
  if(Math.hypot(px-f.x,py-f.y)<170)nearFlies++;
  punch(f.x,f.y,38,.74);
 }
 for(const gf of GT54.guideFlies)punch(gf.cx??gf.x,gf.cy??gf.y,58,.92);
 punch(px,py,128+Math.min(76,nearFlies*12),1);
 for(const l of GT54_LAMPS){
  const on=Boolean((forestState.gloamLamps53||0)&l.bit);
  punch(l.x,l.y-46,on?265:56,on?.98:.56);
 }
 // 根琴弦、古碑、琥珀匣与星门微光
 for(const s of GT54.strings)punch(s.x,(s.yTop+s.yBot)*.55,75+s.glow*55,.78);
 punch(GT54_STELE.x,GT54_STELE.y-35,95,.82);
 punch(GT54_CACHE.x,GT54_CACHE.y-20,90,.75);
 punch(1640,-860,130,.75);
 punch(2472,-1340,125,.74);

 const pet52=window.selectedPet52||(typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog'?'cat':'paper');
 const hasStar=typeof STAR37!=='undefined'&&STAR37.init&&(pet52==='paper'||pet52==='both');
 const hasCat=typeof XIAOG_CAT52!=='undefined'&&XIAOG_CAT52.init&&(pet52==='cat'||pet52==='both');
 if(hasStar)punch(STAR37.x,STAR37.y,96,.88);
 if(hasCat)punch(XIAOG_CAT52.x,XIAOG_CAT52.y,102,.90);

 g.save();
 g.drawImage(GT54.maskCv,0,0,view,h);
 g.restore();
}

{
 const origArchGT54=forestDrawArchitecture447;
 forestDrawArchitecture447=function(){
  origArchGT54();
  gt54DrawArchitecture();
 };
 const origDrawWorldGT54=forestDrawWorld;
 forestDrawWorld=function(){
  origDrawWorldGT54();
  const visible=(x,y,r=100)=>x>cam-r&&x<cam+W/scale+r&&y>camY-r&&y<camY+H/scale+r;
  gt54DrawWorld(visible);
 };
 const origFrontGT54=sc22ForestFront;
 sc22ForestFront=function(view,h){
  origFrontGT54(view,h);
  gt54DrawDarkOverlay(view,h);
 };
}
