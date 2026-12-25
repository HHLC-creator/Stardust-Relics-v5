// ===== 预览22：第一章重做 ·「月影遗迹 · 三层迷城」 =====
// 原来是一条向东的直线。现在是一个长方形迷宫：
//   上层「月城高廊」(脚下 y=-150)：西侧月塔爬上去 → 月相回廊（月印·盈）→ 高廊星灯 → 守望试炼（月印·望）→ 东端跳下回到地面
//   中层「旧城主路」(y=610)：保留原来的主路、引水台、断桥、月纹碑和守望者，但平台按三档高度重新摆
//   下层「沉月地宫」(y=1350)：主路上的几个断口可以落下去；地宫里有坠石长廊与残月圣座（月印·朔），三处薄板梯可以爬回主路
// 守望者前面加了「月轮之门」：集齐三枚月印才会打开。所有薄板都是单向的（顶面亮点＝能从下方跳上来；按住 S 再按 K 可以落下去），
// 厚石块都是实心的。星灯、月印台周围不放怪（tools/moonsafe.py 校验）。
const MOON_UP22=-150,MOON_LOW22=1350;
const MOON_LAMPS22=[{x:700,y:MOON_LOW22,spawn:720,name:'地宫西泉'},{x:2700,y:MOON_UP22,spawn:2720,name:'高廊星灯'},{x:4760,y:MOON_LOW22,spawn:4780,name:'地宫灯室'}];
const MOON_SAFE_X22=[65,1730,3510,4665,...MOON_LAMPS22.map(l=>l.spawn)];
function moonSafeY22(x){const l=MOON_LAMPS22.find(l=>l.spawn===x);return l?l.y:GROUND}
const MOON_SEALS22={a:{x:1975,y:MOON_UP22,name:'月印·盈',where:'月相回廊'},b:{x:4260,y:MOON_LOW22-30,name:'月印·朔',where:'残月圣座'},c:{x:3800,y:MOON_UP22,name:'月印·望',where:'守望试炼'}};
const MOON_GATE22={x:4800,y:-760,w:46,h:1370};
let moonPhaseT22=0,moonArena22={state:'idle',wave:0,wait:0},moonStones22=[],moonStoneCD22=0,moonRow22='mid',moonGateOpen22=0,moonOnSlab22=null,moonHint22={};
try{moonHint22=JSON.parse(localStorage.getItem('stardust_moon22hint')||'{}')}catch(e){}
function moonHintOnce22(k,text,d=4.5){if(moonHint22[k])return;moonHint22[k]=1;try{localStorage.setItem('stardust_moon22hint',JSON.stringify(moonHint22))}catch(e){};moonSay(text,d)}
function moonSeals22(){return (moonProgress.seals22||[]).length}
function moonHasSeal22(k){return (moonProgress.seals22||[]).includes(k)}

// 三灯各自保留一位，灯光和判定共享世界坐标。旧档已收盈印则视为全亮。
const PHASE_LAMPS73=[
 {x:1020,y:-258,name:'新弦',bit:1},
 {x:1280,y:-298,name:'上弦',bit:2},
 {x:1540,y:-258,name:'盈凸',bit:4}
];
let lampRays73=[],sealHalo73=null;
function resetSealFx73(){lampRays73=[];sealHalo73=null}
function phaseMask73(){return moonHasSeal22('a')?7:moonProgress.lamps73|0}
function lampCount73(mask){return (mask&1)+((mask>>1)&1)+((mask>>2)&1)}
function lightPhase73(cx,feet){
 const p=player;
 for(const lamp of PHASE_LAMPS73){
  if(phaseMask73()&lamp.bit)continue;
  const near=Math.abs(cx-lamp.x)<p.w/2+21&&p.y<lamp.y+23&&feet>lamp.y-23;
  if(!near&&!(p.attack>0&&attackArcHits(cx,p.y+19,p.attackAngle,lamp.x,lamp.y,21,p.charged30?100:72)))continue;
  moonProgress.lamps73=phaseMask73()|lamp.bit;
  const n=lampCount73(moonProgress.lamps73);
  lampRays73.push({lamp,t:0});
  moonChime73('lamp',n);burst(lamp.x,lamp.y,'#ffe5a8',15);
  moonSay('☾ '+lamp.name+' · 悬灯 '+n+' / 3'+(n===3?' · 月印·盈已解封，前往东侧祭坛':''),3);
  if(!moonSaveExploration())moonSay('悬灯已点亮 · 本次未能保存，请检查浏览器存储空间',4);
 }
}
function awardSeal73(k){
 if(moonHasSeal22(k))return false;
 const s=MOON_SEALS22[k];
 moonProgress.seals22=[...(moonProgress.seals22||[]),k];
 sealHalo73={x:s.x,y:s.y-62,t:0};
 burst(s.x,s.y-62,'#e8f4ff',32);shake=Math.max(shake,3);
 if(k==='a'){
  platforms=platforms.filter(b=>!b.pillar22);
  burst(2080,MOON_UP22-130,'#ffe5a8',24);
 }
 moonChime73('seal',moonSeals22());
 moonSay('☾ 获得'+s.name+' · 月印 '+moonSeals22()+' / 3'+(moonSeals22()===3?' · 回到月轮之门':''),4);
 if(!moonSaveExploration())moonSay('已获得'+s.name+' · 本次未能保存，请检查浏览器存储空间',4);
 return true;
}
function sealNear73(range){
 if(level!==0||moonDeath||Math.abs(player.y+player.h-MOON_UP22)>84)return;
 const cx=player.x+player.w/2;
 if(!moonHasSeal22('a')&&Math.abs(cx-MOON_SEALS22.a.x)<range)return 'a';
 if(!moonHasSeal22('c')&&moonArena22.state==='done'&&moonArena22.rise>=.65&&Math.abs(cx-MOON_SEALS22.c.x)<range)return 'c';
}
function sealPrompt73(){
 const k=sealNear73(82);
 if(!k)return '';
 return k==='a'&&phaseMask73()!==7?'查看月相封印':'收取'+MOON_SEALS22[k].name;
}
function sealInteract73(){
 const k=sealNear73(82);
 if(!k)return false;
 if(k==='a'&&phaseMask73()!==7)moonSay('☾ 点亮回廊中的三盏月相悬灯即可解封',4);
 else awardSeal73(k);
 return true;
}

// ---------- 地图 ----------
function moon22Build(resume){
 tombReset73();resetSealFx73();
 // 林缘古道：守望者之后向东延长 1200，通往幽蓝深林（画面在这里渐变成概念图2的松林古城）
 WORLD=7400;const tail=platforms.find(b=>b.x===4490&&b.y===GROUND);if(tail)tail.w=7400-4490;
 platforms.push({x:6420,y:505,w:170,h:20,specialShortcut08:true,slab22:true},{x:6700,y:440,w:160,h:20,specialShortcut08:true,slab22:true},{x:6980,y:505,w:150,h:20,specialShortcut08:true,slab22:true});
 // 旧的零碎台阶按「低 505 / 中 440 / 高 375」三档重新摆；断桥机关所在的 3240/360 原样保留
 const old=new Set(['235,515','475,447','735,495','950,516','1160,512','1430,418','2320,405','2580,475','2775,512','3030,444','3470,498','3675,519','3930,439','4170,488','4350,519','4810,490','5590,500']);
 platforms=platforms.filter(b=>!(b.h===22&&old.has(b.x+','+b.y)));
 const slab=(x,y,w,extra={})=>platforms.push({x,y,w,h:20,specialShortcut08:true,slab22:true,...extra});
 const block=(x,y,w,h,extra={})=>platforms.push({x,y,w,h,moon22:true,...extra});
 for(const [x,y,w] of [[740,505,150],[1160,505,140],[1430,440,160],[2320,440,160],[2580,505,150],[3030,440,160],[3470,505,160],[3930,440,170],[4130,505,150],[4810,505,220],[5590,505,230]])slab(x,y,w);
 // 西侧月塔：每级 108，单跳就够
 [[280,502],[400,394],[280,286],[400,178],[280,70],[420,-38]].forEach(([x,y])=>slab(x,y,140,{tower22:true}));
 // 上层高廊（厚石，实心）
 block(560,MOON_UP22,340,44,{rampart22:true});
 block(1900,MOON_UP22,200,44,{rampart22:true,pedestal22:true});
 block(2100,MOON_UP22,320,44,{rampart22:true});block(2560,MOON_UP22,740,44,{rampart22:true});
 block(3300,MOON_UP22,1000,44,{rampart22:true,arenaFloor22:true});block(4300,MOON_UP22,220,44,{rampart22:true});
 if(!moonHasSeal22('a'))block(2060,MOON_UP22-270,40,270,{pillar22:true});
 // 月纹碑小庭（2045/242）往上的薄板，穿过高廊的缺口
 [[2440,140],[2440,35],[2440,-70]].forEach(([x,y])=>slab(x,y,110));
 // 月相回廊：两组交替出现的月相石
 for(const [x,y,set] of [[960,-170,0],[1220,-210,1],[1480,-170,0],[1740,-210,1]])platforms.push({x,y,w:120,h:20,specialShortcut08:true,phase22:set,gone:set===1});
 // 下层地宫
 block(200,MOON_LOW22,4900,120,{crypt22:true});block(160,735,40,735,{cryptWall22:true});block(5100,735,40,735,{cryptWall22:true});
 const ladder=(cx,top)=>{[[1245,170],[1140,150],[1035,150],[930,130]].forEach(([y,w],i)=>slab(cx-w/2+(i%2?28:-28),y,w,{ladder22:true}));slab(cx-48,825,96,{ladder22:true});slab(cx-45,top,90,{ladder22:true,ladderTop22:true})};
 ladder(1045,715);ladder(2870,715);ladder(4450,715);
 // 坠石长廊尽头的月印台与地宫灯室
 block(4200,MOON_LOW22-30,120,30,{dais22:true});
 // 月轮之门
 if(!(moonProgress.bossDefeated4511||moonProgress.gate22))platforms.push({...MOON_GATE22,gate22:true});
 // 星灯
 for(const l of MOON_LAMPS22)if(!moonLamps.some(m=>m.spawn===l.spawn))moonLamps.push({x:l.x,y:l.y,spawn:l.spawn,on:false,name22:l.name});
 // 星屑：上层 7、地宫 7
 const add=[[6500,460],[6780,395],[7050,460],[620,-200],[1090,-250],[1610,-300],[2300,-210],[2900,-210],[3150,-260],[4420,-210],
  [450,1290],[900,1290],[1700,1290],[2450,1250],[3300,1290],[3900,1290],[4600,1290]];
 let got=new Set();if(resume){const s=moonLoad();if(s&&Array.isArray(s.collected))got=new Set(s.collected)}
 for(const [x,y] of add){if(collect.some(c=>c.x===x&&c.y===y))continue;collect.push({x,y,got:got.has(x+':'+y),moon22:true})}
 score=collect.filter(s=>s.got).length;
 // 怪：上层高廊、地宫（月印台、星灯、门口都留出安全区）
 // 星灯、月轮之门周围清出安全区（tools/moonsafe.py）：主路三处旧怪/锯稍微挪开
 for(const e of enemies){if(e.type==='crawler'&&e.x===1580)Object.assign(e,{x:1400,l:1345,r:1480});if(e.type==='charger'&&e.x===3200)Object.assign(e,{l:3110,r:3270})}
 enemies=enemies.filter(e=>!(e.type==='wisp'&&e.x===4840));
 for(const s of saws)if(s.baseX===3390){s.baseX=3290;s.x=3290}
 const mob=(x,type,hp,l,r,y)=>({x,y,l,r,v:type==='wisp'?61:type==='charger'?85:56,vel:0,turn:0,hp,flash:0,alive:true,type,baseY:y,cool:1.2+(x%4)*.24,moon22:true});
 enemies.push(mob(2950,'archer',2,2900,3020,MOON_UP22-33),mob(2380,'wisp',2,2300,2420,MOON_UP22-250),
  mob(1500,'slime',2,1360,1620,MOON_LOW22-33),mob(2250,'crawler',2,2130,2380,MOON_LOW22-33),mob(3420,'slime',2,3300,3520,MOON_LOW22-33));
 moonPhaseT22=0;moonArena22={state:moonHasSeal22('c')?'done':'idle',wave:0,wait:0};moonStones22=[];moonStoneCD22=0;moonRow22='mid';moonGateOpen22=0;
 if(resume){const sv=moonLoad();if(sv){for(const l of moonLamps)if(l.spawn===sv.x)l.on=true;const y=moonSafeY22(sv.x);if(y!==GROUND){player.x=sv.x;player.y=y-player.h;player.vy=0}}}
 resetShaftView(player);
}
const moonInitMapBase22=moonInitMap;
moonInitMap=function(){const resume=moonSaveToResume;moonInitMapBase22();moon22Build(resume);};

// ---------- 每帧 ----------
function moonTick22(dt){
 if(level!==0)return;
 if(moonDeath){
  if(tombActive73())tombReset73();
  if(moonArena22.state==='fight')moonArenaReset22();
  moonStones22.length=0;
  return;
 }
 const p=player,feet=p.y+p.h,cx=p.x+p.w/2;
 // 1) 月相石：A 组 0~2.0s 实，B 组 1.6~3.2s 和 0~0.4s 实
 moonPhaseT22=(moonPhaseT22+dt)%3.2;const t=moonPhaseT22;
 for(const b of platforms)if(b.phase22!==undefined){const solid=b.phase22===0?t<2.0:(t>=1.6||t<.4);if(b.gone&&solid){b.gone=false;b.pop22=.25}else if(!b.gone&&!solid)b.gone=true;b.pop22=Math.max(0,(b.pop22||0)-dt)}
 // 2) 落下薄板：站在薄板上按住 S 起跳 → 改成往下落
 if(moonOnSlab22&&p.vy<-300&&input('aimDown')){p.y=moonOnSlab22.y-p.h+9;p.vy=160;p.on=false;p.jumps=1}
 moonOnSlab22=p.on?platforms.find(b=>b.specialShortcut08&&!b.gone&&Math.abs(feet-b.y)<3&&p.x+p.w>b.x&&p.x<b.x+b.w)||null:null;
 if(moonOnSlab22?.ladderTop22)moonHintOnce22('drop','✧ 发光薄板可以从下面跳上来；按住 S 再按 K，就能从薄板上落下去',4.8);
 else if(moonOnSlab22?.slab22)moonHintOnce22('slab','✧ 顶面一排亮点的薄石板，能从下方直接跳上来',3.6);
 // 3) 换层提示
 const row=feet<200?'up':lowerView?'low':'mid';
 if(row!==moonRow22){moonRow22=row;if(time>2.5)moonSay(row==='up'?'☾ 月城高廊 · 月光在这里最亮':row==='low'?'☾ 沉月地宫 · 三处薄板梯可以爬回主路':'☾ 旧城主路',2.6)}
 // 4) 盈、望可触碰或互动，朔只由地宫传承授印。
 if(lampRays73.length)lampRays73=lampRays73.filter(r=>(r.t+=dt)<1.5);
 if(sealHalo73&&(sealHalo73.t+=dt)>.85)sealHalo73=null;
 if(feet<0&&cx>870&&cx<1900&&phaseMask73()!==7){
  moonHintOnce22('lamps73','☾ 月相回廊 · 跳起触碰或挥剑，点亮三盏悬灯',4);
  lightPhase73(cx,feet);
 }
 if(phaseMask73()!==7&&Math.abs(cx-1975)<115&&Math.abs(feet-MOON_UP22)<90)
  moonHintOnce22('seal73','☾ 点亮回廊中的三盏月相悬灯即可解封',4);
 const k=sealNear73(34);
 if(k&&(k!=='a'||phaseMask73()===7))awardSeal73(k);
 // 5) 圣座前保留安全地带，双门升起后同步清掉预警和落岩。
 tombTick73(dt);
 if(tombActive73())moonStones22.length=0;
 else if(feet>800&&!moonHasSeal22('b')&&cx>2960&&cx<3600){moonStoneCD22-=dt;
  if(moonStoneCD22<=0){moonStoneCD22=.42+rand()*.2;const ahead=p.vx>=0?1:-1;const x=Math.max(2980,Math.min(3600,cx+ahead*(40+rand()*300)-60+rand()*120));moonStones22.push({x,y:745,warn:.85,vy:0,hit:false})}}
 for(const s of moonStones22){if(s.warn>0){s.warn-=dt;continue}s.vy+=2600*dt;s.y+=s.vy*dt;
  if(!s.hit&&Math.abs(cx-s.x)<24&&s.y>p.y-10&&s.y-30<feet){s.hit=true;hurt()}
  if(s.y>=MOON_LOW22){s.done=true;burst(s.x,MOON_LOW22-6,'#9fb7d8',8)}}
 moonStones22=moonStones22.filter(s=>!s.done);
 // 6) 守望试炼
 moonArenaTick22(dt,cx,feet);
 // 7) 月轮之门（含高空结界防翻越与旧坏档自动解救）
 const gate=platforms.find(b=>b.gate22);
 if(gate){
  if(!moonGateOpen22&&moonSeals22()<3&&p.x+p.w>gate.x+gate.w-4&&feet<800){
   p.x=4665;p.y=GROUND-p.h;p.vx=0;p.vy=0;p.dash=0;p.on=true;
   if(boss&&boss.engaged451){boss.engaged451=false;boss.hp=boss.maxHp;boss.x=5620}
   if(checkpoint>4750){checkpoint=4665;moonSaveExploration()}
   burst(p.x+14,p.y+22,'#d8eeff',24);
   moonSay('☾ 月轮之门尚未开启 · 需集齐三枚月印方可进入（已将你带回门前星灯）',5);
  }
  const near=Math.abs(cx-gate.x)<220&&Math.abs(feet-GROUND)<90;
  if(near&&moonSeals22()===3&&!moonGateOpen22){moonGateOpen22=.001;moonSay('☾ 三枚月印归位 · 月轮之门开启',3.5);tone(392,.6,'triangle',.05);setTimeout(()=>tone(587,.7,'sine',.04),300)}
  else if(near&&moonSeals22()<3)moonHintOnce22('gate'+moonSeals22(),'☾ 月轮之门 · 需要三枚月印（已有 '+moonSeals22()+' / 3）· 按 G 让星引带路',4.2);
  if(moonGateOpen22>0){moonGateOpen22+=dt;gate.y=MOON_GATE22.y-Math.min(1,moonGateOpen22/1.6)*520;if(moonGateOpen22>=1.6){platforms=platforms.filter(b=>!b.gate22);moonProgress.gate22=true;moonSaveExploration();burst(gate.x+23,GROUND-60,'#e8dcff',40)}}}
}
// 每波预告与生成共用落点。第二波的甲虫沿用常规怪物的冲撞、疲惫状态。
const WATCH_WAVES73=[
 [['slime',3500,3400,3700],['wisp',3780,3650,3900],['slime',4050,3900,4200]],
 [['archer',3480,3420,3560],['spinner',3700],['shell',4020,3800,4180]],
 [['charger',3450,3390,3740],['wisp',3810,3730,3980],['mirror',4180]]
];
function moonArenaTick22(dt,cx,feet){
 const A=moonArena22;
 if(A.state==='done'){
  if(!moonHasSeal22('c'))A.rise=Math.min(1,A.rise+dt);
  return;
 }
 if(A.state==='idle'){
  if(cx<=3360||cx>=4250||Math.abs(feet-MOON_UP22)>=120)return;
  A.state='fight';A.wait=1.25;
  platforms.push({x:3260,y:MOON_UP22-410,w:40,h:410,arena22:true},{x:4300,y:MOON_UP22-410,w:40,h:410,arena22:true});
  moonSay('☾ 守望试炼 · 留意月光落下的位置',2);shake=Math.max(shake,4);
  return;
 }
 if(enemies.some(e=>e.arena22&&e.alive)||mobs22.some(m=>m.arena22&&m.alive))return;
 A.wait-=dt;if(A.wait>0)return;
 if(A.wave===3){
  A.state='done';A.rise=0;
  platforms=platforms.filter(b=>!b.arena22);mobOrbs22=mobOrbs22.filter(o=>!o.owner.arena22);
  moonSay('☾ 试炼通过 · 到阵心收取月印·望',3.5);burst(3800,MOON_UP22-16,'#e8f4ff',28);
  return;
 }
 for(const [type,x,l,r] of WATCH_WAVES73[A.wave]){
  const y=MOON_UP22-(type==='wisp'?240:33);
  if(type==='shell')mobs22Add22({t:type,x,y:MOON_UP22,l,r,st:'walk',stT:0,cd:.8,arena22:true});
  else if(type==='spinner')mobs22Add22({t:type,x,y:MOON_UP22-400,arena22:true});
  else if(type==='mirror')mobs22Add22({t:type,x,y:MOON_UP22,range:900,arena22:true});
  else enemies.push({x,y,l,r,v:type==='wisp'?61:type==='charger'?85:56,vel:0,turn:0,hp:type==='charger'?3:2,flash:0,alive:true,type,baseY:y,cool:1.4,arena22:true});
  burst(x,MOON_UP22-14,'#e8f4ff',10);
 }
 A.wave++;A.wait=1.25;
 moonSay('☾ 守望试炼 · 第 '+A.wave+' / 3 波',1.6);
}
function moonArenaReset22(){platforms=platforms.filter(b=>!b.arena22);for(const e of enemies)if(e.arena22)e.alive=false;for(const m of mobs22)if(m.arena22)m.alive=false;mobOrbs22=mobOrbs22.filter(o=>!o.owner.arena22);moonArena22={state:'idle',wave:0,wait:0}}
function mobs22Add22(def){const m={...def,i:mobs22.length,alive:true,hp:def.t==='mirror'?3:2,flash:0,dir:1,charge:0,ph:0,len:18,state:'idle',cool:1.2,maxLen:0,eye:0,clang:0};
 if(m.t==='spinner'){let floor=m.y+600;for(const b of platforms)if(!b.gone&&b.x<m.x&&b.x+b.w>m.x&&b.y>m.y+40&&b.y<floor)floor=b.y;m.maxLen=Math.max(80,floor-m.y-52)}
 mobs22.push(m);return m}

// ---------- 星引 ----------
function moonGuide22(){
 const x=player.x+player.w/2,feet=player.y+player.h;
 const active=tombGuide73();
 if(active)return active;
 if(moonArena22.state==='fight'){
  const foe=enemies.find(e=>e.arena22&&e.alive)||mobs22.find(m=>m.arena22&&m.alive);
  return {x:foe?.x??3800,y:foe?.y??-230,text:'守望试炼 · '+(foe?'击退第 '+moonArena22.wave+' 波守敌':'留意阵中月光')};
 }
 const a=!moonHasSeal22('a'),b=!moonHasSeal22('b'),c=!moonHasSeal22('c');
 const gate=platforms.some(p=>p.gate22);
 const lantern=moonLamps.filter(l=>!l.on&&Math.abs(l.y-feet)<90&&l.x>x-75&&l.x<x+650).sort((u,v)=>u.x-v.x)[0];
 if(lantern&&!(feet>800&&tombNeeds73()&&x>3550)&&!(feet<200&&a&&x<2060))
  return {x:lantern.x,y:lantern.y-90,text:'附近有一盏没点亮的星灯'};
 if(feet>800){
  if(tombNeeds73())return {x:4260,y:1260,text:b?'月印·朔 · 到地宫东侧按 R 唤醒残月圣座':'已持朔印 · 可重访圣座，领悟弦月回斩'};
  const ladder=[1045,2870,4450].reduce((u,v)=>Math.abs(x-u)<Math.abs(x-v)?u:v);
  return {x:ladder,y:1210,text:'沿薄板梯向上，回到旧城主路'};
 }
 if(gate&&feet<200){
  if(a&&x<2060){
   const lamp=PHASE_LAMPS73.find(l=>!(phaseMask73()&l.bit));
   if(lamp)return {x:lamp.x,y:lamp.y,text:'月印·盈 · 跳起触碰或挥剑点亮「'+lamp.name+'」悬灯 '+lampCount73(phaseMask73())+'/3'};
   return {x:1975,y:-212,text:'三灯齐明 · 到回廊祭坛收取月印·盈'};
  }
  if(c)return {x:3800,y:-212,text:moonArena22.state==='done'?'到阵心收取月印·望':'月印·望 · 去高廊东侧接受三波守望试炼'};
  return {x:2495,y:-70,text:'从高廊星灯西侧缺口下落，回到主路'};
 }
 if(gate&&(a||b||c)){
  if(b&&(x>2800||(!a&&!c)))return {x:3640,y:730,text:'月印·朔 · 从坠星石阶东侧断口落入地宫'};
  if(a)return {x:350,y:485,text:'月印·盈 · 从西侧月塔登上月相回廊'};
  return {x:2495,y:100,text:'月印·望 · 从月纹碑小庭向上攀至高廊，再往东走'};
 }
 if(gate)return {x:MOON_GATE22.x-60,y:GROUND-90,text:'三枚月印都在 · 回到月轮之门'};
 return {x:boss?.alive?boss.x:WORLD-170,y:GROUND-80,text:boss?.alive?'月轮之门已开 · 守望者在东侧尽头':'走到东侧尽头，离开月影遗迹'};
}

// ---------- 绘制 ----------
let moonSkyStars22=null;
function moonEnv22(view,h){
 // 往上看时远景整体下沉，露出星空；往下进地宫时由世界层的地宫墙接管
 if(camY<0){const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#040a1f');gr.addColorStop(1,'#0a1838');g.fillStyle=gr;g.fillRect(0,0,view,h);
  if(!moonSkyStars22){moonSkyStars22=[];let s=777;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<140;i++)moonSkyStars22.push([r()*2400,r()*900,r()*1.6+.4,r()*6])}
  g.save();for(const [x,y,rr,ph] of moonSkyStars22){const sx=((x-cam*.03)%2400+2400)%2400,sy=y-(-camY)*.15;if(sx>view||sy>h)continue;g.globalAlpha=.35+.45*Math.sin(time*1.3+ph)**2;g.fillStyle='#dbe9ff';g.fillRect(sx,sy,rr,rr)}g.restore()}
 g.save();g.translate(0,-camY*.55);moonDrawEnvironment(view,h);g.restore();
 if(camY<0){const k=Math.min(1,-camY/600);g.save();g.globalAlpha=.25*k;g.fillStyle='#04102a';g.fillRect(0,0,view,h);g.restore()}
}
function moonBackdrop22(view,h){
 const x0=cam-60,x1=cam+view+60,yTop=camY-40,yBot=camY+h+40;
 // 上层高廊下面的月石轻柱：细柱加石砖节纹、月光亮边、藤蔓与渐隐融合，避免黑柱横切月亮与视野
 if(yTop<GROUND){g.save();
  for(const [a,b] of [[560,900],[1900,2420],[2560,4520]]){for(let x=a+40;x<b;x+=300){if(x<x0-80||x>x1+80)continue;
   const colH=GROUND-MOON_UP22-40;
   const gr=g.createLinearGradient(x-15,0,x+15,0);gr.addColorStop(0,'rgba(17,34,64,.55)');gr.addColorStop(.42,'rgba(44,76,120,.64)');gr.addColorStop(.82,'rgba(26,48,84,.58)');gr.addColorStop(1,'rgba(12,24,48,.52)');
   g.fillStyle=gr;g.fillRect(x-13,MOON_UP22+40,26,colH);
   g.fillStyle='rgba(155,232,255,.22)';g.fillRect(x-13,MOON_UP22+40,2,colH);
   g.fillStyle='rgba(130,175,220,.14)';for(let yy=MOON_UP22+86;yy<GROUND-24;yy+=54)g.fillRect(x-13,yy,26,1.5);
   g.strokeStyle='rgba(58,136,134,.42)';g.lineWidth=1.5;g.beginPath();g.moveTo(x+7,MOON_UP22+95);g.quadraticCurveTo(x+14,MOON_UP22+175,x+6,GROUND-46);g.stroke();
   g.fillStyle='rgba(46,84,132,.72)';g.fillRect(x-19,MOON_UP22+40,38,9);g.fillRect(x-20,GROUND-12,40,12);}
   g.strokeStyle='rgba(36,68,116,.58)';g.lineWidth=10;for(let x=a+40;x+300<b;x+=300){if(x>x1||x+300<x0)continue;g.beginPath();g.arc(x+150,MOON_UP22+190,150,Math.PI,0);g.stroke()}}
  // 月相回廊的断拱：两头剩下风化残桩
  g.fillStyle='rgba(32,58,100,.68)';for(const x of [900,1880]){g.beginPath();g.moveTo(x-16,MOON_UP22+44);g.lineTo(x+16,MOON_UP22+44);g.lineTo(x+(x<1000?-3:3),MOON_UP22+160);g.closePath();g.fill()}
  g.restore()}
 // 地宫
 if(yBot>735){g.save();
  g.fillStyle='#050913';g.fillRect(x0,735,x1-x0,1700);
  const L=Math.max(x0,200),R=Math.min(x1,5100);
  if(R>L){const gr=g.createLinearGradient(0,735,0,MOON_LOW22);gr.addColorStop(0,'#0a1328');gr.addColorStop(.6,'#122248');gr.addColorStop(1,'#1b2d58');g.fillStyle=gr;g.fillRect(L,735,R-L,MOON_LOW22-735);
   // 石砖缝
   g.strokeStyle='rgba(120,150,210,.08)';g.lineWidth=1;g.beginPath();
   for(let y=760;y<MOON_LOW22;y+=46){const off=(y/46|0)%2?40:0;g.moveTo(L,y);g.lineTo(R,y);for(let x=Math.floor((L-off)/80)*80+off;x<R;x+=80){g.moveTo(x,y);g.lineTo(x,y+46)}}g.stroke();
   // 拱廊柱
   for(let x=Math.floor(L/360)*360+180;x<R;x+=360){g.fillStyle='#0c1630';g.fillRect(x-22,760,44,MOON_LOW22-760);g.strokeStyle='#1c3160';g.lineWidth=10;g.beginPath();g.arc(x+180,900,158,Math.PI,0);g.stroke();
    // 月光水晶
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.2*Math.sin(time*1.4+x);g.drawImage(sc22GlowCyan,x-30,MOON_LOW22-120,60,60);g.restore();
    g.fillStyle='#9fe8ff';g.beginPath();g.moveTo(x,MOON_LOW22-104);g.lineTo(x+6,MOON_LOW22-88);g.lineTo(x,MOON_LOW22-70);g.lineTo(x-6,MOON_LOW22-88);g.closePath();g.fill()}
   // 地面上的沉月水
   g.save();g.globalCompositeOperation='lighter';const wg=g.createLinearGradient(0,MOON_LOW22-40,0,MOON_LOW22);wg.addColorStop(0,'rgba(80,160,255,0)');wg.addColorStop(1,'rgba(110,190,255,.22)');g.fillStyle=wg;g.fillRect(L,MOON_LOW22-40,R-L,40);g.restore();
   // 断口透下来的光
   for(const [a,b] of [[990,1100],[1850,1950],[2820,2920],[3590,3690],[4410,4490]]){if(b<L||a>R)continue;const lg=g.createLinearGradient(0,735,0,MOON_LOW22);lg.addColorStop(0,'rgba(170,215,255,.22)');lg.addColorStop(1,'rgba(170,215,255,0)');g.fillStyle=lg;g.beginPath();g.moveTo(a,735);g.lineTo(b,735);g.lineTo(b+60,MOON_LOW22);g.lineTo(a-60,MOON_LOW22);g.closePath();g.fill()}
   // 坠石长廊顶上的裂缝
   if(!moonHasSeal22('b')){g.strokeStyle='rgba(200,180,140,.25)';g.lineWidth=2;g.beginPath();for(let x=Math.max(L,2980);x<Math.min(R,3600);x+=70){g.moveTo(x,737);g.lineTo(x+12,760);g.lineTo(x+4,780)}g.stroke()}
  }
  g.restore()}
}
// 第一章平台语言：薄板＝淡色月石 + 顶面亮点（单向）；厚块＝原来的月城石砌（实心）；月相石＝新月形，熄灭时只剩虚线轮廓
function moonDrawSlab22(b){
 const x0=b.x,x1=b.x+b.w,y=b.y,seed=Math.abs(Math.round(b.x*.37+b.y));
 g.save();
 const gr=g.createLinearGradient(0,y,0,y+14);gr.addColorStop(0,'#bcd4f2');gr.addColorStop(.35,'#7f9cc7');gr.addColorStop(1,'#3c5684');
 g.fillStyle=gr;g.beginPath();g.moveTo(x0+3,y);g.lineTo(x1-3,y);g.lineTo(x1,y+5);g.lineTo(x1-8,y+13);g.lineTo(x0+8,y+13);g.lineTo(x0,y+5);g.closePath();g.fill();
 g.strokeStyle='rgba(20,34,70,.6)';g.lineWidth=1;g.beginPath();for(let x=x0+30+seed%20;x<x1-20;x+=48){g.moveTo(x,y+3);g.lineTo(x-4,y+13)}g.stroke();
 // 两端挂链
 g.strokeStyle='rgba(150,180,220,.55)';g.lineWidth=1.4;for(const x of [x0+10,x1-10]){g.beginPath();for(let k=0;k<4;k++){g.moveTo(x,y+13+k*7);g.lineTo(x,y+17+k*7)}g.stroke()}
 // 顶面亮点
 const pulse=.65+.35*Math.sin(time*2.2+seed);g.globalCompositeOperation='lighter';
 for(let x=x0+12,i=0;x<x1-8;x+=18,i++){g.globalAlpha=.6*pulse;g.drawImage(sc22GlowCyan,x-11,y-13,22,22);g.globalAlpha=1;g.fillStyle='#e6fbff';g.beginPath();g.arc(x,y-1,1.7,0,7);g.fill()}
 g.restore();
}
function moonDrawPhase22(b){
 const t=moonPhaseT22,solid=!b.gone,x0=b.x,y=b.y,w=b.w;
 // 距离下次变实/变虚还有多久，用来画进度
 const until=b.phase22===0?(solid?2.0-t:3.2-t):(solid?(t>=1.6?3.6-t:.4-t):1.6-t);
 g.save();
 if(solid){const warn=until<.5?(Math.sin(time*40)>0?.55:1):1;g.globalAlpha=warn;
  g.globalCompositeOperation='lighter';g.globalAlpha=.6*warn;g.drawImage(sc22GlowCyan,x0-20,y-40,w+40,70);g.globalCompositeOperation='source-over';g.globalAlpha=warn;
  const gr=g.createLinearGradient(0,y,0,y+16);gr.addColorStop(0,'#f2f6ff');gr.addColorStop(1,'#8fb4e8');g.fillStyle=gr;
  g.beginPath();g.moveTo(x0,y);g.lineTo(x0+w,y);g.quadraticCurveTo(x0+w/2,y+30,x0,y);g.closePath();g.fill();
  g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.moveTo(x0+4,y+.5);g.lineTo(x0+w-4,y+.5);g.stroke()}
 else{g.setLineDash([5,6]);g.strokeStyle='rgba(180,210,255,.45)';g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y);g.lineTo(x0+w,y);g.quadraticCurveTo(x0+w/2,y+30,x0,y);g.closePath();g.stroke();g.setLineDash([]);
  const k=Math.max(0,Math.min(1,1-until/1.6));g.fillStyle='rgba(200,225,255,.35)';g.fillRect(x0+6,y-6,(w-12)*k,3)}
 g.restore();
}
function moonDrawGate22(b){
 const x=b.x,w=b.w,stoneH=500,stoneY=b.y+b.h-stoneH;
 const sealFade=moonGateOpen22>0?Math.max(0,1-moonGateOpen22/.75):1;
 g.save();
 // 上方高空月印结界幕（防从高廊翻越，清晰可见、门开即散）
 if(sealFade>.02){
  const topY=b.y,veilH=Math.max(0,stoneY-topY);
  g.save();g.globalAlpha=sealFade;
  const vg=g.createLinearGradient(x,0,x+w,0);
  vg.addColorStop(0,'rgba(116,166,245,.08)');vg.addColorStop(.5,'rgba(182,220,255,.32)');vg.addColorStop(1,'rgba(116,166,245,.08)');
  g.fillStyle=vg;g.fillRect(x+4,topY,w-8,veilH);
  g.strokeStyle='rgba(216,238,255,.65)';g.lineWidth=1.5;
  g.beginPath();g.moveTo(x+6,topY);g.lineTo(x+6,stoneY);g.moveTo(x+w-6,topY);g.lineTo(x+w-6,stoneY);g.stroke();
  g.globalCompositeOperation='lighter';
  for(let yy=stoneY-40;yy>topY+20;yy-=74){
   const pulse=.42+.32*Math.sin(time*2.6+yy*.02);
   g.globalAlpha=sealFade*pulse;
   g.strokeStyle='#dceeff';g.lineWidth=1.2;
   g.beginPath();g.arc(x+w/2,yy,9,0,7);g.stroke();
   g.fillStyle='#ffe5a8';g.beginPath();g.arc(x+w/2,yy,2.2,0,7);g.fill();
  }
  g.restore();
 }
 // 主体月石门柱（保持原 500px 巍峨石门与三枚月印嵌槽）
 const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'#1a2a4e');gr.addColorStop(.5,'#3a5288');gr.addColorStop(1,'#16244a');g.fillStyle=gr;g.fillRect(x,stoneY,w,stoneH);
 g.strokeStyle='#8fb0e8';g.lineWidth=2;g.strokeRect(x+3,stoneY+3,w-6,stoneH-6);
 for(let i=0;i<3;i++){const cy=stoneY+90+i*120,on=i<moonSeals22();g.fillStyle=on?'#efe6ff':'#2a3658';g.beginPath();g.arc(x+w/2,cy,12,0,7);g.fill();
  g.fillStyle=on?'#1a2a4e':'#16244a';g.beginPath();g.arc(x+w/2+5,cy-3,10,0,7);g.fill();
  if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(sc22GlowPink,x+w/2-30,cy-30,60,60);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
 g.restore();
}
const moonDrawStoneBase22=moonDrawStone;
moonDrawStone=function(b){
 if(b.tombGate73||b.phase22!==undefined)return; // 月相石统一在 moonWorld22 画（包括熄灭的虚线）
 if(b.gate22)return moonDrawGate22(b);
 if(b.slab22||(b.specialShortcut08&&b.h<=26))return moonDrawSlab22(b);
 if(b.crypt22||b.cryptWall22){const vx0=Math.max(b.x,cam-20),vx1=Math.min(b.x+b.w,cam+W/scale+20);if(vx1<=vx0)return;g.save();
  const gr=g.createLinearGradient(0,b.y,0,b.y+Math.min(b.h,140));gr.addColorStop(0,b.crypt22?'#3a5288':'#1a2a4e');gr.addColorStop(.2,'#22355f');gr.addColorStop(1,'#0b1430');g.fillStyle=gr;g.fillRect(vx0,b.y,vx1-vx0,b.h);
  g.strokeStyle='rgba(150,180,230,.16)';g.lineWidth=1;g.beginPath();
  if(b.crypt22){for(let y=b.y+22;y<b.y+b.h;y+=26){const off=((y-b.y)/26|0)%2?32:0;g.moveTo(vx0,y);g.lineTo(vx1,y);for(let x=Math.floor((vx0-off)/64)*64+off;x<vx1;x+=64){g.moveTo(x,y-26);g.lineTo(x,y)}}
   g.stroke();g.strokeStyle='rgba(190,220,255,.55)';g.lineWidth=2;g.beginPath();g.moveTo(vx0,b.y+1);g.lineTo(vx1,b.y+1);g.stroke()}
  else{for(let y=b.y+30;y<b.y+b.h;y+=30){g.moveTo(b.x,y);g.lineTo(b.x+b.w,y)}g.stroke()}
  g.restore();return}
 if(b.arena22){g.save();g.fillStyle='#2b1e4a';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#c8a8ff';g.lineWidth=2;g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4);g.globalAlpha=.5+.3*Math.sin(time*6);for(let y=b.y+20;y<b.y+b.h;y+=40){g.fillStyle='#e2d0ff';g.fillRect(b.x+b.w/2-2,y,4,16)}g.restore();return}
 moonDrawStoneBase22(b);if(typeof moonDecor23==='function')moonDecor23(b);
};
// 星灯「月晷灯」：石座托着一弯新月，未点亮时是冷石色；点亮后月牙发光、一束月光垂下、光点绕行
const moonDrawLampsBase22=moonDrawLamps;
moonDrawLamps=function(){
 for(const l of moonLamps){if(l.x<cam-90||l.x>cam+W/scale+90||l.y<camY-200||l.y>camY+H/scale+220)continue;
  const pulse=.85+.15*Math.sin(time*3+l.x);g.save();g.translate(l.x,l.y);
  if(l.on){g.save();g.globalCompositeOperation='lighter';const beam=g.createLinearGradient(0,-420,0,-60);beam.addColorStop(0,'rgba(190,225,255,0)');beam.addColorStop(1,'rgba(190,225,255,.22)');g.fillStyle=beam;g.beginPath();g.moveTo(-10,-420);g.lineTo(10,-420);g.lineTo(26,-70);g.lineTo(-26,-70);g.closePath();g.fill();
   g.globalAlpha=.8*pulse;g.drawImage(sc22GlowCyan,-60,-140,120,120);g.restore()}
  // 石座
  g.fillStyle='#2a3a62';g.beginPath();g.moveTo(-24,0);g.lineTo(-16,-14);g.lineTo(16,-14);g.lineTo(24,0);g.closePath();g.fill();
  g.fillStyle='#3e5488';g.fillRect(-7,-62,14,50);g.fillStyle='#5a74ac';g.fillRect(-12,-66,24,6);
  // 托月的两只石手
  g.strokeStyle='#4c66a0';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-6,-64);g.quadraticCurveTo(-24,-74,-20,-96);g.moveTo(6,-64);g.quadraticCurveTo(24,-74,20,-96);g.stroke();
  // 新月
  g.fillStyle=l.on?'#f2fbff':'#7e93b8';g.beginPath();g.arc(0,-88,17,0,7);g.fill();
  g.fillStyle=l.on?'#284a86':'#2a3a62';g.beginPath();g.arc(7,-92,14,0,7);g.fill();
  if(l.on){g.fillStyle='#e3fbff';for(let i=0;i<5;i++){const a=time*.9+i*1.257;g.beginPath();g.arc(Math.sin(a)*32,-88+Math.cos(a)*18,1.8,0,7);g.fill()}}
  else{g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#c8dcff';g.globalAlpha=.8;g.fillText('星 灯',0,-120)}
  g.restore()}
 // 星露瓶：沿用原补给标记
 const lamps=moonLamps;moonLamps=[];try{moonDrawLampsBase22()}finally{moonLamps=lamps}
 moonWorld22();
};
// 银月实面由右半圆和明暗交界的半椭圆围成，形状也能区分三种月相。
function phaseDisc73(r,phase,on){
 const sheen=g.createLinearGradient(-r,-r,r,r);
 sheen.addColorStop(0,on?'#fffdf5':'#afcbe9');sheen.addColorStop(1,on?'#a4d6ff':'#4a6fa5');
 g.fillStyle='#182948';g.beginPath();g.arc(0,0,r,0,7);g.fill();
 g.fillStyle=sheen;g.beginPath();g.arc(0,0,r,-Math.PI/2,Math.PI/2);
 if(phase)g.ellipse(0,0,r*Math.abs(phase),r,0,Math.PI/2,-Math.PI/2,phase>0);
 g.closePath();g.fill();
}
function sealCircle73(x,y,r,color,ry=r){
 g.strokeStyle=color;g.beginPath();g.ellipse(x,y,r,ry,0,0,Math.PI*2);g.stroke();
}
function drawPhaseLamp73(l,i,on){
 const pulse=.5+.5*Math.sin(time*2.1+i);
 g.save();g.translate(l.x,l.y+Math.sin(time*1.7+i)*3);
 g.lineWidth=1.4;g.lineCap='round';
 g.globalAlpha=on?.8+.2*pulse:.17+.12*pulse;
 g.drawImage(sc22GlowCyan,-63,-63,126,126);g.globalAlpha=1;
 const rim=on?'#ffe5a8':'#8ca8d0';
 const silk=g.createLinearGradient(0,-168,0,-23);
 silk.addColorStop(0,'#4a6fa500');silk.addColorStop(1,rim);
 g.strokeStyle=silk;g.beginPath();g.moveTo(0,-168);g.lineTo(0,-22);g.stroke();
 g.fillStyle=rim;
 for(const dy of [-34,34]){
  g.beginPath();g.moveTo(0,dy-7);g.lineTo(3,dy);g.lineTo(0,dy+7);g.lineTo(-3,dy);g.fill();
 }
 g.fillStyle='#182948';g.beginPath();g.arc(0,0,21,0,7);g.fill();
 for(const d of [-1,1]){
  g.fillStyle=rim;g.beginPath();g.moveTo(0,-29);g.quadraticCurveTo(43*d,-3,0,29);
  g.quadraticCurveTo(52*d,-3,0,-29);g.fill();
 }
 phaseDisc73(15,[.61,0,-.57][i],on);
 sealCircle73(0,0,18,rim);
 g.fillStyle=on?'#ffe5a8':'#e8f4ff';g.textAlign='center';g.font='600 13px "Songti SC",serif';
 g.fillText(l.name,0,-48);g.restore();
}
function drawLampRay73({lamp,t}){
 const end=Math.min(1,t/.92),q=Math.max(0,(t-.92)/.58);
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 let x,y;
 for(let j=0;j<16;j++){
  const u=Math.max(0,end-(15-j)*.018),v=Math.sin(Math.PI*u);
  const px=lamp.x+(1975-lamp.x)*u,py=lamp.y+(-212-lamp.y)*u-132*v+v*Math.sin(12*u)*14;
  if(j){
   g.globalAlpha=(1-q)*j/16;g.lineWidth=j*.16;g.strokeStyle='#d5ecff';
   g.beginPath();g.moveTo(x,y);g.lineTo(px,py);g.stroke();
  }
  x=px;y=py;
 }
 g.drawImage(sc22GlowCyan,x-24,y-24,48,48);
 if(q)sealCircle73(x,y,18+62*q,'#ffe5a8');
 g.restore();
}
function drawWatchBeam73(x,y,power){
 g.save();g.translate(x,y);g.globalAlpha=power;
 const beam=g.createLinearGradient(0,-365,0,0);
 beam.addColorStop(0,'#90c9ff00');beam.addColorStop(.82,'#b8dbff36');beam.addColorStop(1,'#e8f4ffae');
 g.fillStyle=beam;g.beginPath();g.moveTo(-7,-365);g.lineTo(7,-365);g.lineTo(28,0);g.lineTo(-28,0);g.fill();
 g.lineWidth=1.4;
 sealCircle73(0,0,52,'#e8f4ff',11);sealCircle73(0,0,41,'#ffe5a8',8);
 g.scale(1,.22);g.rotate(time*1.3);g.strokeStyle='#e8f4ff';
 for(let j=0;j<6;j++){
  g.rotate(Math.PI/3);g.beginPath();g.moveTo(36,-12);g.lineTo(56,0);g.lineTo(36,12);g.stroke();
 }
 g.restore();
}
function drawSeal73(k,open,rise){
 const {x,y,name}=MOON_SEALS22[k],bob=4*Math.sin(time*2+x);
 g.save();g.translate(x,y);
 g.fillStyle='#091835aa';g.beginPath();g.ellipse(0,0,36,5,0,0,7);g.fill();
 if(open)drawWatchBeam73(0,0,(.62+.14*Math.sin(time*3))*rise);
 g.translate(0,(-62+bob)*rise);g.globalAlpha=rise;
 if(open)g.drawImage(sc22GlowCyan,-69,-69,138,138);
 phaseDisc73(17,k==='a'?-.5:-1,open);
 g.lineWidth=1.5;sealCircle73(0,0,22,open?'#ffe5a8':'#80a5d2');
 if(!open){
  const mask=phaseMask73();
  for(let i=0;i<3;i++){
   const angle=(i%2?1:-1)*time*.55+i*2.1,r=28+i*6;
   g.strokeStyle=mask&(1<<i)?'#ffe5a8':'#9cbee2';
   g.beginPath();g.arc(0,0,r,angle,angle+5.6);g.stroke();
   g.fillStyle=g.strokeStyle;g.beginPath();g.arc(r*Math.cos(angle),r*Math.sin(angle),2.5,0,7);g.fill();
  }
 }
 g.fillStyle='#e8f4ff';g.font='600 14px "Songti SC",serif';g.textAlign='center';
 g.fillText(open?name:name+' · '+lampCount73(phaseMask73())+'/3',0,open?-38:-53);
 g.restore();
}
function drawSeals73(left,right){
 const mask=phaseMask73();
 PHASE_LAMPS73.forEach((l,i)=>{if(l.x>left&&l.x<right)drawPhaseLamp73(l,i,mask&l.bit)});
 for(const ray of lampRays73)drawLampRay73(ray);
 if(!moonHasSeal22('a')&&1975>left&&1975<right)drawSeal73('a',mask===7,1);
 const a=moonArena22;
 if(a.state==='fight'&&a.wave<3&&a.wait<1.25){
  const power=Math.sin((1-a.wait/1.25)*Math.PI*.7);
  for(const [,x] of WATCH_WAVES73[a.wave])drawWatchBeam73(x,MOON_UP22,power);
 }
 if(a.state==='done'&&!moonHasSeal22('c')&&3800>left&&3800<right)drawSeal73('c',true,a.rise);
}
function moonWorld22(){
 if(level!==0)return;
 {const x=WORLD-230;if(x>cam-100&&x<cam+W/scale+100){g.save();g.fillStyle='#3a2a1e';g.fillRect(x-4,GROUND-120,8,120);g.fillStyle='#5a4230';g.beginPath();g.moveTo(x-50,GROUND-112);g.lineTo(x+56,GROUND-112);g.lineTo(x+70,GROUND-96);g.lineTo(x+56,GROUND-80);g.lineTo(x-50,GROUND-80);g.closePath();g.fill();
  g.font='bold 14px system-ui';g.textAlign='center';g.fillStyle='#e8f6e0';g.fillText('幽蓝深林 →',x+8,GROUND-90);g.restore()}}
 for(const b of platforms)if(b.phase22!==undefined&&b.x<cam+W/scale+40&&b.x+b.w>cam-40)moonDrawPhase22(b);
 if(camY<0)drawSeals73(cam-100,cam+W/scale+100);
 if(sealHalo73){
  const {x,y,t}=sealHalo73,k=t/.85;
  g.save();g.globalAlpha=1-k;g.lineWidth=2;
  sealCircle73(x,y,20+110*k,'#e8f4ff');sealCircle73(x,y,16+84*k,'#ffe5a8');
  g.drawImage(sc22GlowCyan,x-70,y-70,140,140);g.restore();
 }
 // 坠石：顶隙松动碎石预警 + 垂直尘柱 + 地面落点脉冲圈，再砸下整块落岩
 for(const s of moonStones22){if(s.x<cam-60||s.x>cam+W/scale+60)continue;g.save();
  if(s.warn>0){const k=1-s.warn/.85,topY=Math.max(740,MOON_LOW22-440),span=MOON_LOW22-6-topY;
   const shaft=g.createLinearGradient(0,topY,0,MOON_LOW22);shaft.addColorStop(0,'rgba(220,185,140,'+(.18*k)+')');shaft.addColorStop(1,'rgba(220,185,140,'+(.04+.12*k)+')');
   g.fillStyle=shaft;g.fillRect(s.x-14,topY,28,span);
   g.fillStyle='rgba(10,14,30,'+(.32+.45*k)+')';g.beginPath();g.ellipse(s.x,MOON_LOW22-2,16+18*k,4+3.5*k,0,0,7);g.fill();
   g.strokeStyle='rgba(245,195,140,'+(.45+.45*Math.sin(time*18))+')';g.lineWidth=1.5;g.beginPath();g.ellipse(s.x,MOON_LOW22-2,18+16*k,4.5+3.5*k,0,0,7);g.stroke();
   g.fillStyle='rgba(225,205,170,.85)';for(let i=0;i<7;i++){const yy=topY+((time*340+i*(span/7))%span),dx=Math.sin(i*2.3+s.x)*11;g.fillRect(s.x+dx-1,yy,2.5,5+i%3*2)}
   if(k>.5){const jx=Math.sin(time*48)*2.5,ry=topY+14*(k-.5)/.5;g.fillStyle='#52607c';g.beginPath();g.moveTo(s.x+jx-13,ry-10);g.lineTo(s.x+jx+12,ry-12);g.lineTo(s.x+jx+15,ry+4);g.lineTo(s.x+jx-10,ry+6);g.closePath();g.fill();g.strokeStyle='#9db0d4';g.lineWidth=1.2;g.stroke()}}
  else{g.fillStyle='rgba(10,14,30,.52)';g.beginPath();g.ellipse(s.x,MOON_LOW22-2,20,5,0,0,7);g.fill();
   g.fillStyle='rgba(210,195,170,.45)';g.fillRect(s.x-8,s.y-48,2,10);g.fillRect(s.x+6,s.y-54,2.5,12);
   g.fillStyle='#3c4760';g.beginPath();g.moveTo(s.x-18,s.y-30);g.lineTo(s.x+14,s.y-34);g.lineTo(s.x+20,s.y-6);g.lineTo(s.x-4,s.y);g.lineTo(s.x-20,s.y-10);g.closePath();g.fill();
   g.fillStyle='#5b6a8a';g.beginPath();g.moveTo(s.x-18,s.y-30);g.lineTo(s.x+14,s.y-34);g.lineTo(s.x+2,s.y-16);g.lineTo(s.x-14,s.y-14);g.closePath();g.fill();
   g.strokeStyle='#a8b7d6';g.lineWidth=1.5;g.beginPath();g.moveTo(s.x-18,s.y-30);g.lineTo(s.x+14,s.y-34);g.lineTo(s.x+20,s.y-6);g.lineTo(s.x-4,s.y);g.lineTo(s.x-20,s.y-10);g.closePath();g.stroke()}
  g.restore()}
}

// 保留高廊与主路构图，在地宫入口上方提前逐步放开下摇范围。
function moonCamTarget22(p){
 const feet=p.y+p.h,t=p.y+22-H/scale*.48;
 const upperMin=-720+475*shaftEase(150,290,feet);
 const surface=Math.max(upperMin,Math.min(0,t));
 const crypt=Math.max(0,Math.min(1010,t));
 return surface+(crypt-surface)*shaftEase(GROUND,980,feet);
}
