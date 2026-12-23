function setup(){spear60=null;forestCleanup();g30Dust=[];g30Takes=[];g30Nums.length=0;srSessionReset21();camY=0;cam=level===0?65-W/scale*.50:0;camVelocity=0;bouncePads=[];windZones=[];bossMarks=[];attackPointer=null;attackDragging=false;touchAttackQueued=false;combatTexts=[];hitRings=[];combatHitstop=0;seed=9317+level*100;shots=[];enemyShots=[];boss=null;WORLD=level>=4?[6350,7100,7750][level-4]:level===3?8000:level>=2?5400:4700;score=0;checkpoint=0;time=0;won=false;particles=[];stars=[];for(let i=0;i<180;i++)stars.push({x:rand()*WORLD,y:rand()*460,r:rand()*1.8+.5,p:rand()*6.28});jumpBuffer=0;coyote=0;slashParries=0;attackBufferTime=0;attackBufferTouch=false;touchAttackQueued=false;player={x:65,y:GROUND-45,w:27,h:45,vx:0,vy:0,face:1,on:false,jumps:0,hp:growthMaxHp30(),inv:0,dash:0,dashId:0,dashReady:true,attack:0,attackCD:0,attackIndex:0,attackWindow:0,hitstop:0,shootCD:0,attackId:0,landPulse:0,jumpPulse:0};platforms=[{x:0,y:GROUND,w:880,h:100},{x:970,y:GROUND,w:680,h:100},{x:1750,y:GROUND,w:750,h:100},{x:2590,y:GROUND,w:780,h:100},{x:3460,y:GROUND,w:1240,h:100},{x:300,y:520,w:140,h:18},{x:550,y:450,w:145,h:18},{x:1050,y:500,w:140,h:18},{x:1280,y:420,w:145,h:18},{x:1510,y:510,w:120,h:18},{x:1900,y:490,w:180,h:18},{x:2190,y:410,w:130,h:18},{x:2660,y:520,w:140,h:18},{x:2900,y:435,w:150,h:18},{x:3150,y:500,w:150,h:18},{x:3650,y:490,w:150,h:18},{x:3960,y:415,w:155,h:18}];spikes=[{x:780,y:GROUND-22,w:90},{x:1450,y:GROUND-22,w:90},{x:2380,y:GROUND-22,w:100},{x:3260,y:GROUND-22,w:100},{x:3820,y:GROUND-22,w:110}];enemies=[{x:620,y:GROUND-30,l:560,r:740,v:60,alive:true,vel:0,turn:0,hp:2,flash:0},{x:1150,y:GROUND-30,l:1020,r:1430,v:70,alive:true,vel:0,turn:0,hp:2,flash:0},{x:2010,y:GROUND-30,l:1840,r:2330,v:75,alive:true,vel:0,turn:0,hp:2,flash:0},{x:2830,y:GROUND-30,l:2670,r:3160,v:85,alive:true,vel:0,turn:0,hp:2,flash:0},{x:3650,y:GROUND-30,l:3500,r:3900,v:95,alive:true,vel:0,turn:0,hp:2,flash:0},{x:4250,y:GROUND-30,l:4050,r:4520,v:105,alive:true,vel:0,turn:0,hp:2,flash:0}];collect=[];[170,370,600,1080,1320,1550,1880,2220,2680,2940,3190,3560,3680,4000,4300].forEach((x,i)=>collect.push({x,y:i%3===1?380:i%3===2?455:GROUND-85,got:false}));if(level===1){
  platforms.push({x:4520,y:GROUND,w:200,h:100},{x:700,y:365,w:155,h:18},{x:2420,y:355,w:180,h:18},{x:3500,y:390,w:160,h:18});
  enemies.forEach((e,i)=>{e.hp=3;e.v*=1.15;e.type=i%2===0?'archer':'slime';e.cool=1+i*.25});
  enemies.push({x:810,y:310,l:700,r:1000,v:90,vel:0,turn:0,hp:2,flash:0,alive:true,type:'bat',cool:0,baseY:310});
  enemies.push({x:2480,y:300,l:2300,r:2640,v:110,vel:0,turn:0,hp:2,flash:0,alive:true,type:'bat',cool:0,baseY:300});
  enemies.push({x:3770,y:320,l:3600,r:4010,v:105,vel:0,turn:0,hp:2,flash:0,alive:true,type:'bat',cool:0,baseY:320});
  collect.push({x:810,y:290,got:false},{x:2480,y:270,got:false});
 }else if(level>=2){
  platforms.push({x:4700,y:GROUND,w:700,h:100},{x:4780,y:460,w:160,h:18},{x:5000,y:390,w:180,h:18});
  enemies.forEach((e,i)=>{e.hp=3;e.v*=1.25;e.type=i%2?'archer':'slime';e.cool=.6+i*.3});
  for(let i=0;i<5;i++)enemies.push({x:870+i*860,y:320,l:760+i*860,r:1010+i*860,v:100,vel:0,turn:0,hp:2,flash:0,alive:true,type:'bat',cool:0,baseY:320});
  boss={x:level===3?7620:5120,y:GROUND-95,w:84,h:95,hp:level===3?22:16,maxHp:level===3?22:16,flash:0,cool:1.6,phase:0,alive:true};if(level===3){
   platforms.push({x:5400,y:GROUND,w:600,h:100},{x:6100,y:GROUND,w:640,h:100},{x:6850,y:GROUND,w:1150,h:100},
    {x:5480,y:480,w:160,h:18},{x:5750,y:395,w:145,h:18},{x:6190,y:470,w:150,h:18},
    {x:6470,y:390,w:150,h:18},{x:7000,y:470,w:180,h:18},{x:7300,y:405,w:180,h:18});
   spikes.push({x:5800,y:GROUND-22,w:120},{x:6630,y:GROUND-22,w:95},{x:7170,y:GROUND-22,w:100});
   for(let i=0;i<5;i++){let x=5570+i*445;enemies.push({x,y:GROUND-30,l:x-110,r:x+150,v:105+i*9,alive:true,vel:0,turn:0,hp:4,flash:0,type:i%2?'archer':'slime',cool:1.1});}
   for(let i=0;i<3;i++){let x=5790+i*640;enemies.push({x,y:320,l:x-110,r:x+130,v:125,vel:0,turn:0,hp:3,flash:0,alive:true,type:'bat',cool:0,baseY:320});}
   enemies.forEach(e=>{e.hp+=1;e.v*=1.1});
   [4870,5080,5530,5780,6230,6510,7030,7350,7640].forEach((x,i)=>collect.push({x,y:i%2?360:GROUND-100,got:false}));
  }
  collect.push({x:4920,y:420,got:false},{x:5150,y:345,got:false});
 }
 // 巡逻怪以外的五种新敌人：疾行者、守卫、法术浮灵、箭塔与冲撞兽
 const routes=level===3?[380,930,1530,2090,2830,3380,4230,4910,5560,6270,6950,7380]:level===2?[380,930,1530,2090,2830,3380,4230,4840]:[380,930,1530,2090,2830,3380,4230];
 routes.forEach((x,i)=>{
   const type=['crawler','knight','wisp','turret','charger'][ (i+level)%5];
   const flying=type==='wisp', y=flying?GROUND-190:GROUND-33;
   enemies.push({x,y,l:x-115,r:x+118,v:type==='crawler'?147:type==='knight'?48:type==='wisp'?77:type==='turret'?0:90,
    vel:0,turn:0,hp:type==='knight'?5:type==='turret'?4:type==='charger'?4:2,flash:0,alive:true,type,baseY:y,cool:1+i*.13,charge:0});
 });
 // 新机关：移动台、碎裂台、旋转刃、周期能量柱、坠落陨石
 saws=[];lasers=[];meteorites=[];
 const hazardCount=level===3?7:5;
 for(let i=0;i<hazardCount;i++){
  let x=620+i*(level===3?980:850);
  if(x<WORLD-380){
   saws.push({x,y:GROUND-40-(i%2)*82,baseX:x,range:42+i%3*23,speed:1.7+i%3*.4,phase:i*1.9,r:17+i%2*3});
   if(i%2===0)lasers.push({x:x+285,y:GROUND-250,h:252,phase:i*.75,cycle:3.9});
   else meteorites.push({x:x+350,y:150,baseX:x+350,vy:0,stage:0,wait:0.5+i*.34,r:19});
  }
 }
 for(let i=0;i<(level===3?6:4);i++){
  let x=850+i*(level===3?1050:930);
  if(x<WORLD-260){platforms.push({x,y:410-(i%2)*65,w:148,h:17,moving:true,baseX:x,range:80,phase:i*.9});}
 }
 for(let i=0;i<(level===3?6:4);i++){
  let x=1100+i*(level===3?1010:840);
  if(x<WORLD-280)platforms.push({x,y:GROUND-100-(i%2)*52,w:105,h:16,crumble:true,timer:0,gone:0});
 }

 // 章节扩展：独立的地形与配敌，而不是对原地图简单加长。
 if(level<4){
  // 原四章减去约三分之一的巡逻杂兵，为跳跃与探索留出节奏。
  enemies=enemies.filter((e,i)=>i%3!==2);
  if(!boss){boss={x:WORLD-340,y:GROUND-95,w:84,h:95,hp:level===0?10:13,
    maxHp:level===0?10:13,flash:0,cool:1.5,phase:0,alive:true};}
 }else{
  const region=level-4;
  platforms=[];spikes=[];enemies=[];collect=[];saws=[];lasers=[];meteorites=[];
  const segments=region===0?[[0,980],[1090,1960],[2080,3020],[3160,4010],[4130,5100],[5230,WORLD]]:
    region===1?[[0,960],[1080,1740],[1880,2650],[2790,3600],[3730,4620],[4770,5720],[5880,WORLD]]:
    [[0,940],[1060,1790],[1910,2710],[2850,3640],[3780,4620],[4760,5590],[5740,6640],[6770,WORLD]];
  for(const [left,right] of segments){platforms.push({x:left,y:GROUND,w:right-left,h:105});}
  // 上下两条可通行路线：地面稳健、空中有收集品和额外挑战。
  for(let i=0;i<Math.floor((WORLD-950)/370);i++){
   const x=300+i*370+(i%3===1?65:0),high=i%4===1||i%4===2;
   const y=high?388+(i%2)*37:485-(i%3)*18;
   platforms.push({x,y,w:155+(i%3)*18,h:18});
   if(i%3===0)platforms.push({x:x+140,y:330+(i%2)*26,w:90,h:16});
   if(i%4===2)collect.push({x:x+63,y:y-49,got:false});
   if(i%3===0)collect.push({x:x+173,y:282+(i%2)*26,got:false});
  }
  // 过沟时有接应平台，保证基础二段跳均可通过。
  for(let i=0;i<segments.length-1;i++){
   const gapStart=segments[i][1];
   platforms.push({x:gapStart+14,y:GROUND-108-(i%2)*22,w:105,h:17});
  }
  // 低密度但功能明确的敌人，避免满屏围攻。
  const baseTypes=region===0?['crawler','archer','wisp','charger','slime']:
    region===1?['crawler','knight','bat','wisp','archer']:
    ['knight','wisp','charger','bat','archer'];
  for(let x=520,i=0;x<WORLD-920;x+=500+(i%3)*42,i++){
   const type=baseTypes[i%baseTypes.length],fly=type==='wisp'||type==='bat';
   const y=fly?320+(i%2)*44:GROUND-33;
   enemies.push({x,y,l:x-82,r:x+104,v:fly?65:55+i%3*13,vel:0,turn:0,
     hp:type==='knight'?5:type==='charger'?4:2,flash:0,alive:true,type,baseY:y,cool:1.0+(i%3)*.38});
  }
  for(let i=0;i<segments.length;i++){
   const left=segments[i][0],right=segments[i][1];
   const x=left+Math.min(260,(right-left)*.4);
   collect.push({x,y:GROUND-92,got:false});
   if(i>0&&i<segments.length-1&&i%2===0)spikes.push({x:right-170,y:GROUND-22,w:90});
  }
  // 手工节奏：每 1300-1500 像素只放一个主要环境机关。
  for(let i=0;i<4;i++){
   const x=870+i*1330;
   if(x<WORLD-950)saws.push({x,y:GROUND-68-(i%2)*65,baseX:x,range:32+i%2*22,speed:1.25+i*.19,phase:i*1.9,r:17});
  }
  for(let i=0;i<2;i++){
   const x=1670+i*2300;
   if(x<WORLD-1050)lasers.push({x,y:GROUND-245,h:247,phase:i*.65,cycle:4.8});
  }
  if(region===2)meteorites.push({x:4490,y:160,baseX:4490,vy:0,stage:0,wait:2,r:19});
  for(let i=0;i<5;i++){
   const x=790+i*1020;
   if(x<WORLD-940)platforms.push({x,y:410-(i%2)*85,w:156,h:18,moving:true,baseX:x,range:61+(i%2)*20,phase:i*.8});
  }
  for(let i=0;i<3;i++){
   const x=1410+i*1410;
   if(x<WORLD-880)platforms.push({x,y:390-(i%2)*35,w:115,h:17,crumble:true,timer:0,gone:0});
  }
  // 安全的终点竞技场：打 Boss 靠看招式，而不是躲一大群杂兵。
  boss={x:WORLD-335,y:GROUND-95,w:84,h:95,hp:[16,20,24][region],
    maxHp:[16,20,24][region],flash:0,cool:1.5,phase:0,alive:true};
  collect.push({x:WORLD-610,y:GROUND-95,got:false},{x:WORLD-485,y:GROUND-95,got:false});
 }
 // The lighthearted segments break up long stretches of identical running.
 if(level===1 || level===4 || level===5 || level===6){
   const xs=level===1?[1300,3090]:level===4?[1480,3330]:level===5?[1280,3200,5190]:[1620,4210,5990];
   bouncePads=xs.filter(x=>x<WORLD-780).map(x=>({x,y:GROUND-9,w:61,pulse:0}));
   for(const x of xs.filter(x=>x<WORLD-780)){
     platforms.push({x:x+104,y:340,w:136,h:17});
     collect.push({x:x+166,y:304,got:false});
   }
 }
 if(level===2 || level===5 || level===6){
   const xs=level===2?[1940,3710]:level===5?[2170,4090]:[2420,4930];
   windZones=xs.filter(x=>x<WORLD-700).map(x=>({x,y:255,w:108,h:GROUND-255}));
   for(const x of xs.filter(x=>x<WORLD-700)){
     platforms.push({x:x+130,y:310,w:132,h:18});
     collect.push({x:x+185,y:272,got:false});
   }
 }
 if(level===0)moonInitMap();if(level===1)forestInit();if(level===3)windInit23();
 total=collect.length;stats.textContent=`✦ ${score} / ${total}　·　${levelName[level]}`;hpEl.textContent=growthHpText30();status.textContent=levelName[level]+' · 攻击随移动朝向 · 左侧上／下＋攻击'}window.starRangedMode=false;function input(k){return !!(keys[k]||touch[k])}function tap(k){return !!just[k]}function burst(x,y,color,n=12){if(particles.length>235)return;for(let i=0;i<n;i++){let a=rand()*Math.PI*2,v=rand()*170+35;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand()*.55+.25,color,r:rand()*3+1})}}function hurt(){if(player.inv>0||moonDeath>0||srVigil21())return;if(level===1){player.climb45=null;player.climbLock45=.4}player.hp--;player.inv=1.3;shake=12;burst(player.x+14,player.y+20,'#ff8aa7',20);if(player.hp<=0){sfx('death');if(level===1){forestRespawn(false);return}if(level===3){windRespawn23();return}if(level===4&&typeof mirrorRespawn55==='function'){mirrorRespawn55();return}if(level===0){moonDeath=1;moonDeathTime=0;player.inv=5;shake=7;burst(player.x+14,player.y+20,'#b3eaff',45);hpEl.textContent=growthHpText30(0);return}player.hp=growthMaxHp30();player.x=checkpoint||65;player.y=GROUND-80;player.vx=0;player.vy=0;cam=Math.max(0,Math.min(Math.max(0,WORLD-W/scale),player.x-W/scale*.4));camVelocity=0;status.textContent='星光将你带回了检查点'}else{sfx('hurt')}hpEl.textContent=growthHpText30()}function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
