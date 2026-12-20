// Mandatory encounters stay in the 32-room factory world. No temporary world,
// menu teleport, isolated inventory, or optional08 result grants main progress.
let forgeRun09=null,forgeClock09=0;
const forgeFreshBase09=forgeFresh460;
forgeFresh460=()=>({...forgeFreshBase09(),route09:1,driveClear09:false,coolClear09:false,run09:null});
const forgeLoadBase09=forgeLoad460;
forgeLoad460=function(){const s=forgeLoadBase09();if(!s)return null;let a;try{a=JSON.parse(localStorage.getItem(FORGE460_KEY))}catch{}s.route09=1;s.driveClear09=a?.driveClear09===true;s.coolClear09=a?.coolClear09===true;s.run09=['combat','escape'].includes(a?.run09)?a.run09:null;return s;};
const forgeSaveBase09=forgeSave460;
forgeSave460=function(){if(level===2){forge460.run09=forgeRun09?.kind||null;forge460.route09=1;}return forgeSaveBase09();};
const forgeSpawnBase09=forgeSpawn460;
forgeSpawn460=function(){if(!(forge460.driveClear09&&forge460.coolClear09)&&[14,30,31].includes(forge460.checkpoint)){forge460.checkpoint=2;if(!forge460.lamps.includes(2))forge460.lamps.push(2);}forgeSpawnBase09();};

const forgeRacePlatforms09=Array.from({length:12},(_,i)=>({x:9000+(i%2?390:1020),y:2170-(i+1)*90,w:280,h:22,kind:'grating',room:i<8?21:13,route09:true,specialShortcut08:true,fragile09:[2,5,8].includes(i),index09:i}));
// The shaft's upper exit is a stable catwalk, not a vanishing last landing.
forgeRacePlatforms09[11].w=360;
const forgeGeometryBase09=forgeGeometry460;
forgeGeometry460=function(){forgeGeometryBase09();
 forgeSolids460=forgeSolids460.filter(b=>!([13,21].includes(b.room)&&['stair','catwalk'].includes(b.kind)));
 // Widen only the real floor aperture of 13 -> 21; keep the rest of the city.
 forgeSolids460=forgeSolids460.filter(b=>!(b.room===13&&b.kind==='deck'));
 for(const [x,w] of [[9000,340],[10550,230]])forgeSolids460.push({x,y:1390,w,h:42,kind:'deck',room:13});
 forgeSolids460.push(...forgeRacePlatforms09.map(b=>({...b})));
 for(const [x,y] of [[9740,965],[10020,840],[10300,715]])forgeSolids460.push({x,y,w:240,h:24,kind:'stair',room:13,specialShortcut08:true,route09:true});
 // Safe valve approach, visible refuge and returning maintenance steps.
 for(const [x,y,w] of [[9320,2170,420],[9210,1240,180],[9040,1390,300]])forgeSolids460.push({x,y,w,h:24,kind:'catwalk',room:y>1390?21:13,specialShortcut08:true,route09:true});
 // Re-seat existing collectible IDs onto the new physical landings.
 const choices=forgeSolids460.filter(b=>[13,21].includes(b.room)&&!b.emberWall&&b.w>150);
 let n=0;for(const a of forgeStars460)if(a[0]>=9000&&a[0]<10800&&a[1]>650&&a[1]<2200){const b=choices[n++%choices.length];a[0]=b.x+b.w*.5;a[1]=b.y-35;}
 // Fight cover alternates in height, leaving a broad ground lane for pursuit.
 forgeSolids460.push({x:9280,y:430,w:250,h:24,kind:'catwalk',room:5},{x:9760,y:320,w:250,h:24,kind:'catwalk',room:5});
};
function forgeCommission09(){forge460.commission09=!!(forge460.power&&forge460.driveClear09&&forge460.coolClear09);forge460.terrace09=!!(forge460.guard&&forge460.commission09);}
const forgeSyncBase09=forgeSync460;
forgeSync460=function(){forgeCommission09();forgeSyncBase09();for(const d of forgeDoors460){if(d.gate==='power')d.gate='commission09';if(d.gate==='guard')d.gate='terrace09';d.target=(d.gate==='break'?forge460.broken:forge460[d.gate])?1:0;if(!d.target)d.progress=0;}forgeApplyDoors460();};
function forgeSeals09(){
 const a=[];const seal=(id,x,y,w,h)=>a.push({id,x,y,w,h,gate:'safety09',routeSeal09:true});
 if(forgeRun09?.kind==='combat'){
  seal('west',9300,-170,24,780);seal('east',10430,-170,24,780);seal('hatch',10260,610,290,42);
 }
 if(forgeRun09?.kind==='escape'){
  for(const y of [610,1390]){seal('west'+y,9000,y,24,780);seal('east'+y,10776,y,24,780);}
  seal('upper',10260,610,290,42);
 }
 return a;
}
const forgeApplyBase09=forgeApplyDoors460;
forgeApplyDoors460=function(){forgeApplyBase09();platforms=platforms.filter(b=>!b.routeSeal09);for(const b of forgeSeals09())platforms.push({...b,emberWall:true,emberGate:true});};

function forgeNewEnemy09(room,dx,type='crawler',hp=3,y){const e=forgeEnemy07(room,dx,type,hp,y);e.ai09={state:'patrol',timer:0,cool:.7+(dx%7)*.09,memory:0,vy:0,on:false,serial:0};e.heavy09=type==='heavy';if(e.heavy09)e.type='knight';if(type==='drone'){e.type='bat';e.fly09=true;e.ai09.homeY=e.y;}e.home09={left:forgeRooms460[room].x+35,right:forgeRooms460[room].x+1760};return e;}
function forgeRay09(x,y,tx,ty){return !platforms.some(b=>!b.gone&&!b.specialShortcut08&&b.h>2&&forgeSegmentHit05(x,y,tx,ty,b,0)!==null);}
function forgeEnemyShot09(e,angle,speed=290){enemyShots.push({x:e.x,y:e.y+11,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:3.4,r:5,col:e.heavy09?'#ffc287':'#f1bb8d',route09:true});}
function forgeEnemyGround09(e,dt,vx){
 const a=e.ai09,oldX=e.x,oldY=e.y;e.vel=vx;e.x+=vx*dt;
 for(const b of platforms)if(!b.gone&&!b.specialShortcut08&&overlap({x:e.x-16,y:e.y,w:32,h:29},b)){if(oldX+16<=b.x+.1)e.x=b.x-16;else if(oldX-16>=b.x+b.w-.1)e.x=b.x+b.w+16;}
 e.x=Math.max(e.home09.left,Math.min(e.home09.right,e.x));a.vy=Math.min(800,a.vy+1300*dt);e.y+=a.vy*dt;a.on=false;
 for(const b of platforms)if(!b.gone&&e.x+14>b.x&&e.x-14<b.x+b.w){if(a.vy>=0&&oldY+29<=b.y+3&&e.y+29>=b.y){e.y=b.y-29;a.vy=0;a.on=true;e.baseY=e.y;}else if(!b.specialShortcut08&&a.vy<0&&oldY>=b.y+b.h&&e.y<b.y+b.h){e.y=b.y+b.h;a.vy=0;}}
 if(e.y>4000||forgeLava460.some(b=>b.room===e.room&&e.x+12>b.x&&e.x-12<b.x+b.w&&e.y+29>b.y&&e.y<b.y+b.h))e.alive=false;
}
function forgeEnemyStep09(e,p,dt){
 if(!e.ai09){e.ai09={state:'patrol',timer:0,cool:.8,memory:0,vy:0,on:true,serial:0};e.home09={left:forgeRooms460[e.room].x+35,right:forgeRooms460[e.room].x+1760};e.heavy09=!!e.emberHeavy07;e.emberHeavy07=false;}
 const a=e.ai09,dx=p.x+14-e.x,dy=p.y+22-e.y-14,dist=Math.hypot(dx,dy);
 const sees=forgeCanSee10(e,p);
 a.cool=Math.max(0,a.cool-dt);a.timer=Math.max(0,a.timer-dt);a.memory=Math.max(0,a.memory-dt);e.flash=Math.max(0,(e.flash||0)-dt);e.warn=0;
 if(sees){if(a.memory===0)a.alert=.55;a.memory=3.4;a.tx=p.x+14;a.ty=p.y+20;}a.alert=Math.max(0,(a.alert||0)-dt);
 // Nearby machines relay a short alert; walls still prevent a fresh shot.
 if(sees&&!a.relay){a.relay=.5;for(const o of enemies)if(o!==e&&o.alive&&o.ai09&&o.room===e.room&&Math.hypot(o.x-e.x,o.y-e.y)<170&&forgeRay09(e.x,e.y+10,o.x,o.y+10)){o.ai09.memory=Math.max(o.ai09.memory,1.2);o.ai09.tx=a.tx;o.ai09.ty=a.ty;}}a.relay=Math.max(0,(a.relay||0)-dt);
 if(!e.elite10&&e.flash>.04&&a.state==='windup'){a.state='recover';a.timer=.3;a.cool=Math.max(a.cool,.6);}
 if(a.state==='windup'&&a.timer===0){
  a.tx=a.lockX;a.ty=a.lockY;a.serial++;a.dir=Math.sign(a.tx-e.x)||1;
  if(e.fly09){a.state='dive';a.timer=.62;const ang=Math.atan2(a.ty-e.y,a.tx-e.x);a.vx=Math.cos(ang)*345;a.fvy=Math.sin(ang)*345;}
  else if(e.type==='archer'){
   if(sees){const angle=Math.atan2(a.ty-e.y-10,a.tx-e.x);for(const k of [-1,0,1])forgeEnemyShot09(e,angle+k*.17);a.burstAngle=angle;a.burst=.18;}
   a.state='recover';a.timer=.65;a.cool=1.75;
  }else if(e.elite10){forgeEliteResolve10(e,p);
  }else if(e.heavy09){
   if(Math.abs(dx)<132&&Math.abs(p.y+p.h-e.y-29)<40)hurt();
   for(const dir of [-1,1])enemyShots.push({x:e.x+dir*30,y:e.y+15,vx:dir*235,vy:0,life:1.45,r:7,col:'#ffce94',route09:true});
   shake=Math.max(shake,3);burst(e.x,e.y+27,'#ffcc8d',10);a.state='recover';a.timer=1.1;a.cool=1.4;
  }else{a.state=e.type==='crawler'?'leap':'rush';a.timer=e.type==='crawler'?.64:.42;if(e.type==='crawler')a.vy=-350;a.cool=1.45;}
 }
 if(a.burst>0){a.burst-=dt;if(a.burst<=0&&sees&&a.serial%2===0)forgeEnemyShot09(e,a.burstAngle,325);}
 if(e.fly09){
  if(a.state==='dive'){const xx=e.x+a.vx*dt,yy=e.y+a.fvy*dt;if(forgeRay09(e.x,e.y+12,xx,yy+12)){e.x=xx;e.y=yy;}else a.timer=0;if(!a.timer){a.state='recover';a.timer=.85;a.cool=1.3;}}
  else{const dir=Math.sign((a.memory?a.tx:e.l+80)-e.x),xx=e.x+dir*(a.state==='windup'?0:a.memory?115:24)*dt,ty=a.memory?a.ty-70:a.homeY,yy=e.y+Math.max(-140,Math.min(140,ty-e.y))*dt+Math.sin(time*4+e.room)*9*dt;if(forgeRay09(e.x,e.y+12,xx,yy+12)){e.x=xx;e.y=yy;}}
  e.x=Math.max(e.home09.left,Math.min(e.home09.right,e.x));e.y=Math.max(forgeRooms460[e.room].f-640,Math.min(forgeRooms460[e.room].f-65,e.y));
 }else{
  let vx=0,dir=Math.sign((a.memory?a.tx:e.v>0?e.r:e.l)-e.x);
  if(a.state==='rush'||a.state==='leap'){vx=a.dir*(a.state==='rush'?365:275);if(!a.timer){a.state='recover';a.timer=.65;}}
  else if(!['windup','recover'].includes(a.state)){
   if(!a.memory){if(Math.abs(e.x-(e.v>0?e.r:e.l))<15)e.v*=-1;vx=Math.sign(e.v)*42;}
   else vx=dir*(e.heavy09?100:e.type==='archer'?(Math.abs(dx)<220?-85:Math.abs(dx)>400?80:0):e.type==='crawler'?145:125);
   // Stop at a real gap; jump only when a landing exists on the other side.
   if(a.on&&vx){const foot=e.y+29,next=e.x+Math.sign(vx)*40,support=platforms.some(b=>!b.gone&&next>b.x&&next<b.x+b.w&&Math.abs(b.y-foot)<20);if(!support){const landing=platforms.find(b=>!b.gone&&!b.emberWall&&Math.abs(b.y-foot)<95&&(vx>0?b.x>e.x&&b.x-e.x<180:b.x+b.w<e.x&&e.x-b.x-b.w<180));if(a.memory&&landing){a.vy=-340;vx=dir*180;}else vx=0;}}
  }
  forgeEnemyGround09(e,dt,vx);
 }
 if(a.state==='recover'&&!a.timer)a.state='patrol';
 if(!['windup','recover','rush','leap','dive'].includes(a.state)&&sees&&a.cool===0){
  const ready=e.fly09?dist<470:e.type==='archer'?dist<680:(a.on&&Math.abs(dy)<95&&Math.abs(dx)<(e.heavy09?230:e.type==='crawler'?300:270));
  if(ready){a.state='windup';a.timer=e.heavy09?.85:e.type==='archer'||e.fly09?.55:.42;a.tx=p.x+14;a.ty=p.y+20;a.lockX=a.tx;a.lockY=a.ty;}
 }
 // A committed attack aims where the player WAS, making its tell actionable.
 if(a.state==='windup'){a.tx=a.lockX;a.ty=a.lockY;e.warn=a.timer;}
 if(forgeRun09?.kind==='escape'&&e.y+29>=forgeRun09.lava)e.alive=false;
}

const forgeFightWaves09=[
 [[400,'crawler',2,610],[1520,'crawler',2,610],[400,'archer',3,430],[1550,'drone',2,220]],
 [[450,'knight',3,610],[1520,'crawler',2,610],[880,'archer',3,320],[1540,'archer',3,130],[200,'drone',2,220]],
 [[350,'crawler',2,610],[1540,'knight',3,610],[800,'heavy',5,610],[400,'archer',3,430],[250,'drone',2,200],[1500,'drone',2,250]],
 [[450,'knight',3,610],[1450,'knight',3,610],[900,'heavy',5,610],[400,'archer',3,430],[1510,'archer',3,130],[240,'drone',2,200]]
];
function forgeStart09(kind){
 if(forgeRun09)return;
 forgeRun09={kind,clock:0,wave:0,pending:1.1,spawned:[],warnEnemies:[],failed:false,lava:2250,entryBottles:supplyState452(forge460).bottles,crumble:{}};
 enemies=enemies.filter(e=>!e.main09&&!(kind==='combat'?e.room===5:[13,21].includes(e.room)));
 enemyShots=[];shots=[];forgeSafe460={x:kind==='combat'?9420:9420,f:kind==='combat'?610:2170};
 for(const b of platforms)if(b.route09)b.gone=false;
 forgeApplyDoors460();forgeSave460();forgeSay460(kind==='combat'?'传动总室封锁 · 清理失控机械，取回主轴控制权':'总阀泄压！沿黄灯向上逃离，空中可冲刺',5);forgeSound06('latch',.07);
}
function forgeFail09(reason){
 if(!forgeRun09||forgeRun09.failed)return;forgeRun09.failed=true;forgeRun09.reason=reason;tutorialOpen455=true;resetButtons();forgeRetryPanel09.hidden=false;document.getElementById('forgeRetryReason09').textContent=reason;document.getElementById('forgeRetry09').focus();forgeSave460();
}
function forgeRetry09(leave=false){const old=forgeRun09;if(!old)return;tutorialOpen455=false;forgeRetryPanel09.hidden=true;forgeRun09=null;enemies=enemies.filter(e=>!e.main09);enemyShots=[];for(const b of platforms)if(b.route09)b.gone=false;player.hp=growthMaxHp30();supplyState452(forge460).bottles=old.entryBottles;forgePlace460(old.kind==='combat'?(leave?8840:9420):(leave?8840:9420),old.kind==='combat'?610:2170);if(!leave)forgeStart09(old.kind);else forgeSay460('已回到检修入口 · 再次进入可重新尝试');forgeSave460();forgeUi460();}
function forgeFinish09(){const a=forgeRun09;if(!a)return;
 if(a.kind==='combat'){forge460.driveClear09=true;forge460.chain=true;forgeSay460('主轴控制权已夺回 · 传动接通，检修井与回程门打开',6);}
 else{forge460.coolClear09=true;forge460.wheel=true;forgeSay460('泄压成功 · 冷却回路稳定，左侧检修门通回中央炉厅',6);}
 forgeRun09=null;forgeRetryPanel09.hidden=true;enemies=enemies.filter(e=>!e.main09);enemyShots=[];for(const b of platforms)if(b.route09)b.gone=false;forgeSync460();forgeSave460();forgeSound06('latch',.055);
}
function forgeTick09(dt){
 const a=forgeRun09;if(!a||a.failed)return;a.clock+=dt;
 if(a.kind==='combat'){
  const wave=forgeFightWaves09[a.wave];
  if(a.pending>0){a.pending=Math.max(0,a.pending-dt);return;}
  for(let i=0;i<wave.length;i++)if(!a.spawned.includes(i)){if(enemies.filter(e=>e.main09&&e.alive).length>=3)break;
   const [dx,type,hp,f]=wave[i],x=9000+dx;if(Math.hypot(player.x+14-x,player.y+22-(f-20))<145)continue;
   const e=forgeNewEnemy09(5,dx,type,hp,f-29);e.main09=true;enemies.push(e);a.spawned.push(i);
  }
  if(a.spawned.length===wave.length&&!enemies.some(e=>e.main09&&e.alive)){a.wave++;a.spawned=[];a.pending=1.8;if(a.wave===4){forgeFinish09();return;}forgeSound06('latch',.045);}

 }else{
  // The surge catches up when far below the player; never outruns a close chase.
  if(a.clock>3){const gap=a.lava-(player.y+player.h);a.lava-=dt*(gap>330?112:62);}
  if(a.clock>=30){forgeFail09('安全阀超时 · 换一条更直接的路线');return;}
  if(player.y+player.h>=a.lava-5){forgeFail09('熔渣追上来了 · 向上连续跳跃与冲刺');return;}
  for(const b of platforms)if(b.fragile09&&!b.gone){if(player.on&&Math.abs(player.y+player.h-b.y)<3&&player.x+player.w>b.x&&player.x<b.x+b.w&&!a.crumble[b.index09])a.crumble[b.index09]=.85;if(a.crumble[b.index09]>0){a.crumble[b.index09]-=dt;if(a.crumble[b.index09]<=0)b.gone=true;}}
  for(const [i,kind] of [[1,'drone'],[2,'archer'],[3,'drone'],[5,'archer'],[6,'drone'],[7,'archer'],[9,'drone'],[10,'drone']])if(!a.spawned.includes(i)&&player.y+player.h<forgeRacePlatforms09[i].y+350){
   const b=forgeRacePlatforms09[i];a.warnEnemies.push({i,kind,x:b.x+b.w*.72,y:b.y-(kind==='drone'?105:29),wait:.75});a.spawned.push(i);
  }
  for(const w of a.warnEnemies)if(w.wait>0){w.wait-=dt;if(w.wait<=0){const b=forgeRacePlatforms09[w.i],e=forgeNewEnemy09(b.room,w.x-9000,w.kind,2,w.y);e.main09=true;e.ai09.cool=.65;enemies.push(e);}}
  for(const [i,phase] of [[4,0],[9,1.8]]){const b=forgeRacePlatforms09[i],t=(a.clock+phase)%3.8;if(t>2.4&&t<2.85&&Math.abs(player.y+player.h-b.y)<50&&Math.abs(player.x+14-(b.x+b.w/2))<48)hurt();}
  const exit=forgeRacePlatforms09[11];if(player.on&&Math.abs(player.y+player.h-exit.y)<3&&player.x>exit.x&&player.x<exit.x+exit.w)forgeFinish09();
 }
}

const forgeInitBase09=forgeInit460;
forgeInit460=function(){forgeRun09=null;forgeRetryPanel09.hidden=true;forgeInitBase09();forgeClock09=0;
 enemies=enemies.filter(e=>!([5,13,21].includes(e.room)&&!([13,21].includes(e.room)&&forge460.coolClear09)));
 for(const e of enemies){e.heavy09=!!e.emberHeavy07;e.emberHeavy07=false;if(e.emberGuard)e.hp=6;}
 // Authored reinforcements, leaving the residences, archive and lamp rooms quiet.
 for(const [id,dx,type,hp,dy] of [[3,650,'knight',3,0],[4,920,'drone',2,180],[6,450,'drone',2,180],[7,850,'archer',3,0],[11,700,'drone',2,170],[17,700,'crawler',2,0],[18,750,'knight',3,0],[20,550,'archer',3,0],[22,1350,'drone',2,170],[23,790,'archer',3,0],[25,1000,'drone',2,160],[29,620,'heavy',4,0],[30,720,'drone',2,170],[30,1380,'archer',3,0]]){
  const q=forgeRooms460[id],e=forgeNewEnemy09(id,dx,type,hp,q.f-29-dy);if(!e.fly09){const b=forgeSolids460.filter(b=>b.room===id&&!b.emberWall&&e.x>b.x+20&&e.x<b.x+b.w-20&&b.y>=e.y+20).sort((a,b)=>a.y-b.y)[0];if(b)e.y=e.baseY=b.y-29;}enemies.push(e);
 }
 for(const e of enemies)if(!e.ai09){e.ai09={state:'patrol',timer:0,cool:1+(e.x%9)*.05,memory:0,vy:0,on:true,serial:0};e.home09={left:forgeRooms460[e.room].x+35,right:forgeRooms460[e.room].x+1760};}
 forgeCommission09();forgeSync460();
 const pending=forge460.run09;
 if(pending){forgePlace460(pending==='combat'?9420:9420,pending==='combat'?610:2170);forgeStart09(pending);}
 else if(forge460.power&&!forge460.commission09){forgeSay460('旧发现已保留 · 传动封锁与冷却泄压现在是供能必经过程',7);}
};
const forgeBeforeBase09=forgeBefore460;
forgeBefore460=function(dt){forgeCommission09();forgeBeforeBase09(dt);forgeClock09+=dt;forgeTick09(dt);};
const forgeAfterBase09=forgeAfter460;
forgeAfter460=function(){forgeAfterBase09();const q=forgeRoomAt460(player.x+14,player.y+player.h);
 if(!forgeRun09&&!forge460.driveClear09&&q.id===5&&player.x>9360&&player.x<10400&&player.y+player.h<=610&&player.y+player.h>0)forgeStart09('combat');
 if(forgeRun09)forgeTarget460=null;
 else if(q.id===21&&!forge460.coolClear09&&forgeNear460(9400,2170,100))forgeTarget460={kind:'surge09',id:21};
 if(forgeTarget460?.kind==='chain'&&!forge460.driveClear09)forgeTarget460=null;
 if(forgeTarget460?.kind==='wheel'&&!forge460.coolClear09)forgeTarget460={kind:'surge09',id:21};
 forgeUi460();
};
const forgeInteractBase09=forgeInteract460;
forgeInteract460=function(){if(forgeRun09)return;if(forgeTarget460?.kind==='surge09'){forgeStart09('escape');return;}if(forgeTarget460?.kind==='console'&&(!forge460.driveClear09||!forge460.coolClear09)){forgeSay460('主炉安全联锁：'+(!forge460.driveClear09?'传动总室仍被占据　':'')+(!forge460.coolClear09?'冷却井尚未泄压':'')+' · 地图上标有主线路线',6);return;}forgeInteractBase09();};
document.getElementById('forgeAction460').onclick=()=>forgeInteract460();
forgeLabels460.surge09='打开总阀 · 准备向上撤离';
const forgeHurtBase09=hurt;hurt=function(){if(level===2&&forgeRun09){if(forgeRun09.failed)return;if(player.inv<=0&&player.hp<=1){forgeFail09('机械击倒了你 · 留意黄灯前摇，利用高台与收招空隙');return;}}forgeHurtBase09();};
const forgeCloseBase09=closeLesson455;closeLesson455=function(){if(forgeRun09?.failed)forgeRetry09(true);else forgeCloseBase09();};
const forgeGoalBase09=forgeGoal460;forgeGoal460=function(){if(forgeRun09)return forgeRun09.kind==='combat'?'传动总室 · 封锁战 '+(forgeRun09.wave+1)+'/4':'冷却回路 · 沿检修井向上逃生';if(!forge460.driveClear09||!forge460.coolClear09)return '主线：'+(!forge460.driveClear09?'上层传动总室 → 夺回主轴　':'')+(!forge460.coolClear09?'下层总阀 → 泄压逃生':'')+'；两路完成再回中央炉厅。';return forgeGoalBase09();};

const forgeRetryPanel09=document.createElement('section');forgeRetryPanel09.id='forgeRetryPanel09';forgeRetryPanel09.hidden=true;forgeRetryPanel09.setAttribute('role','dialog');forgeRetryPanel09.innerHTML='<article><small>检修入口 · 就地重试</small><h2>再来一次</h2><p id="forgeRetryReason09"></p><button id="forgeRetry09">重试 · K / Enter</button><button id="forgeLeave09">退回入口 · Esc</button></article>';document.body.appendChild(forgeRetryPanel09);
document.getElementById('forgeRetry09').onclick=()=>forgeRetry09();document.getElementById('forgeLeave09').onclick=()=>forgeRetry09(true);
addEventListener('keydown',e=>{if(!forgeRun09?.failed)return;if(['KeyK','Enter','Escape','Tab','KeyW','KeyS','ArrowUp','ArrowDown'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(['Tab','KeyW','KeyS','ArrowUp','ArrowDown'].includes(e.code)){const bs=[...forgeRetryPanel09.querySelectorAll('button')];bs[document.activeElement===bs[0]?1:0].focus();}else forgeRetry09(e.code==='Escape'||document.activeElement?.id==='forgeLeave09');}},true);
const forgeStyle09=document.createElement('style');forgeStyle09.textContent='#forgeRetryPanel09[hidden],#forgeStage09[hidden]{display:none!important}#forgeRetryPanel09{position:fixed;inset:0;z-index:180;display:grid;place-items:center;background:#08121bcc;color:#f4dfbb;font:15px/1.6 system-ui}#forgeRetryPanel09 article{padding:24px;border:1px solid #b6966b;background:#172934;border-radius:14px;width:min(420px,85vw)}#forgeRetryPanel09 button{margin:8px 8px 0 0;padding:12px 18px;border:1px solid #ba9f72;background:#344853;color:#fff0ce;border-radius:8px;font:600 14px system-ui}#forgeRetryPanel09 button:focus-visible{outline:3px solid #ffe6a8}#forgeStage09{position:fixed;z-index:22;left:50%;top:max(56px,env(safe-area-inset-top));transform:translateX(-50%);background:#152530ec;border:1px solid #b79c6d;border-radius:9px;padding:7px 16px;color:#ffe0a7;font:600 14px system-ui;pointer-events:none;white-space:nowrap}@media(max-height:500px){#forgeStage09{top:39px;font-size:11px;padding:5px 10px}body:has(#forgeStage09:not([hidden])) #mobileNotice05{display:none!important}}';document.head.appendChild(forgeStyle09);
const forgeStage09=document.createElement('div');forgeStage09.id='forgeStage09';forgeStage09.hidden=true;forgeStage09.setAttribute('role','status');document.body.appendChild(forgeStage09);
const forgeUiBase09=forgeUi460;forgeUi460=function(){forgeUiBase09();const a=forgeRun09;forgeStage09.hidden=!(level===2&&playing&&a&&!tutorialOpen455&&!window.stardustSettingsPaused&&!portraitPaused);if(a&&!forgeStage09.hidden){forgeStage09.textContent=a.kind==='combat'?'传动封锁　'+(a.wave+1)+'/4 批 · '+enemies.filter(e=>e.main09&&e.alive).length+' 台'+(a.pending>0?' · 注意黄灯出场':''):'泄压逃生　'+Math.max(0,Math.ceil(30-a.clock))+' 秒 · ↑ 检修出口';document.getElementById('forgeNotice460').textContent='';}};
const forgeMapBase09=forgeShowMap460;forgeShowMap460=function(open,travel=false){forgeMapBase09(open,travel);if(!open||!forgeMap460)return;
 document.getElementById('forgeGoal460').textContent=forgeGoal460();
 forgeMapSvg06.insertAdjacentHTML('beforeend',`<g font-size="12" text-anchor="middle" fill="#ffe1a2"><path d="M705 90h122v18H705z" fill="#6e4433"/><text x="766" y="103">主线 · 封锁战 ${forge460.driveClear09?'✓':''}</text><path d="M705 332h122v18H705z" fill="#305a60"/><text x="766" y="345">主线 · 泄压井 ${forge460.coolClear09?'✓':''}</text><path d="M785 317V164" stroke="#efc37c" stroke-width="3" stroke-dasharray="4 4"/></g>`);
 if(!forge460.commission09)for(const e of forgeEdges460.filter(e=>e.gate==='power')){const q=forgeRooms460[e.a],x=15+q.c*138+130,y=25+q.r*121+42;forgeMapSvg06.insertAdjacentHTML('beforeend',`<path d="M${x} ${y-9}v18" stroke="#efb47d" stroke-width="5"/>`);}
 document.getElementById('forgeStates460').textContent+='　'+(forge460.driveClear09?'✓':'○')+' 封锁战　'+(forge460.coolClear09?'✓':'○')+' 泄压逃生';
 if(travel&&!forge460.commission09){for(const b of document.querySelectorAll('#forgeTravel460 button'))if(/货运中转站|炉心回廊|余烬眺台/.test(b.textContent))b.remove();}
};

const forgeFeedbackBase09=forgeDrawCombatFeedback05;
const forgeDrawDoorBase09=forgeDrawDoor460;forgeDrawDoor460=function(b,p){forgeDrawDoorBase09({...b,gate:b.gate==='commission09'?'power':b.gate==='terrace09'?'guard':b.gate},p);};
// The evacuation shaft needs clear landing silhouettes. Keep its machinery on
// the flanks instead of running decorative horizontal pipes over every ledge.
const forgeLandmarkBase09=forgeLandmark460;forgeLandmark460=function(q){
 if(![13,21].includes(q.id)){forgeLandmarkBase09(q);return;}
 g.save();g.translate(q.x,q.f);const active=forge460.wheel||forgeRun09?.kind==='escape';
 forgePlate460(120,-690,170,660,'#142e37',28);forgeLine460([[170,-650],[170,-70]],'#759a9666',12);forgeLine460([[250,-650],[250,-70]],'#52777955',7);
 forgePlate460(1450,-650,230,600,'#203e4766',45);forgeLine460([[1470,-620],[1470,-85],[1660,-85],[1660,-620]],'#6a8b8655',8);
 for(let i=0;i<5;i++){const y=-560+i*105;forgePlate460(1500,y,110,10,'#15313c',3);forgePlate460(1500,y,(active?1-Math.cos(time*2+i):.18)*52,10,active?'#cfb77b77':'#62868033',3);}
 forgeLine460([[290,-680],[1370,-680],[1370,-90]],'#7e9b8955',12);forgeLine460([[305,-675],[1363,-675]],'#d7c18b44',3);
 if(active)forgeSteam07(1580,-660,time+q.id,.5);g.restore();
};
forgeDrawCombatFeedback05=function(visible){forgeFeedbackBase09(visible);
 for(const b of forgeSeals09())if(visible(b.x,b.y,b.w,b.h))forgeDrawDoor460(b,0);
 for(const e of enemies)if(e.alive&&e.ai09&&visible(e.x-160,e.y-90,320,160)){
  const a=e.ai09;if(a.alert>0){g.fillStyle='#ffd29a';g.font='bold 18px system-ui';g.textAlign='center';g.fillText('!',e.x,e.y-28);}
  
  
  if(a.state==='windup'){
   const x=a.lockX,y=a.lockY;g.save();g.strokeStyle='#edbf76';g.lineWidth=2;g.setLineDash([7,6]);if(e.fly09||e.type==='archer')forgeLine460([[e.x,e.y+10],[x,y]],'#edbf7688',2);else forgeLine460([[e.x,e.y+29],[e.x+Math.sign(x-e.x)*(e.heavy09?130:190),e.y+29]],'#ffd29c',3);g.restore();
  }
 }
 const a=forgeRun09;
 if(a?.kind==='combat'){
  forgeDrawArrivals12(visible);
 }
 if(a?.kind==='escape'&&a.phase13!=='shaft19'){
  g.save();const y=a.lava,gr=g.createLinearGradient(0,y,0,y+170);gr.addColorStop(0,'#ffebaa');gr.addColorStop(.12,'#f0a354');gr.addColorStop(1,'#8c4238');forgePlate460(9024,y,1752,2300-y,gr,0);
  for(let i=0;i<30;i++){const x=9030+i*60,yy=y+Math.sin(time*5+i)*5;forgeLine460([[x,yy],[x+30,yy+3],[x+60,yy-1]],'#ffe1a0',3);}g.restore();

 }

};
// A broad shaft aperture must reveal both halves throughout the climb.
const forgeGroupBase09=forgeGroupView05;forgeGroupView05=id=>[13,21].includes(id)?[13,21]:forgeGroupBase09(id);

const forgeLandmarkRestore11=forgeLandmark460;
