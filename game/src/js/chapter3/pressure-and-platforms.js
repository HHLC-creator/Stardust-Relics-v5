// One canonical room/actor renderer replaces the stacked machine silhouettes.
// Logical IDs / collected-star order / save schema stay compatible with09.
let forgeCleanupReport10={},forgeEliteBursts10=[];
function forgeLavaRelevant10(a){const q=forgeRoomAt460(player.x+14,player.y+player.h*.5);return forgeGroupView05(q.id).includes(a.room)||!!(forgeSafe460&&forgeSafe460.f<=a.y&&forgeSafe460.f>=a.y-180&&Math.abs(player.x+14-a.x-a.w/2)<a.w/2+120);}
const forgeBossSite10={room:30,x:11110,y:2390,w:1390,h:560,floor:2950,formalBoss:false,requires:['driveClear09','coolClear09','power','guard'],afterRoom:31};
const forgeGeometryBase10=forgeGeometry460;
forgeGeometry460=function(){forgeGeometryBase10();
 const beltsBefore=forgeBelts460.map(b=>({...b}));
 // A conveyor needs a contiguous physical deck under its entire length.
 forgeBelts460=beltsBefore.flatMap(a=>forgeSolids460.filter(b=>b.kind==='deck'&&Math.abs(b.y-a.y)<1).map(b=>{const x=Math.max(a.x,b.x),right=Math.min(a.x+a.w,b.x+b.w);return {...a,x,w:right-x};}).filter(b=>b.w>=140));
 const old5=forgeSolids460.filter(b=>b.room===5&&b.kind==='catwalk');
 forgeSolids460=forgeSolids460.filter(b=>!(b.room===5&&b.kind==='catwalk'));
 const perches=[[9440,460,240],[9800,390,240],[10080,490,170]].map(([x,y,w])=>({x,y,w,h:24,kind:'catwalk',room:5,specialShortcut08:true}));forgeSolids460.push(...perches);
 // These high steps served an interaction which09 now completes automatically.
 const reseated=forgeStars460.filter(a=>a[0]>=9000&&a[0]<10800&&a[1]<550);
 for(let i=0;i<reseated.length;i++){const b=perches[i%perches.length],n=Math.ceil((reseated.length-i%perches.length)/perches.length);reseated[i][0]=b.x+b.w*(Math.floor(i/perches.length)+1)/(n+1);reseated[i][1]=b.y-35;}
 const stairs=forgeSolids460.filter(b=>b.room===30&&b.kind==='stair').sort((a,b)=>b.y-a.y);
 for(let i=0;i<stairs.length;i++){const b=stairs[i],oldX=b.x,oldY=b.y;b.x=10800+(i===5?1120:i%2?1500:1280);b.w=180;b.specialShortcut08=true;for(const a of forgeStars460)if(Math.abs(a[0]-oldX-100)<2&&Math.abs(a[1]-oldY+35)<2){a[0]=b.x+90;a[1]=b.y-35;}}
 const sleeve=forgeRelics460.find(a=>a.id===28);sleeve.x=7200+1580;sleeve.y=2950-35;sleeve.detail='热井稳压奖励：使用星露瓶后至少获得 0.6 秒受伤保护，携带上限仍为两瓶。';
 forgeCleanupReport10={beltsBefore,beltsAfter:forgeBelts460.map(b=>({...b})),obsoleteTransmissionPerches:old5.length,newTransmissionPerches:perches.length,bossSite:{...forgeBossSite10},maintenanceStairs:stairs.map(b=>({x:b.x,y:b.y,w:b.w}))};
};

function forgeCanSee10(e,p){
 const room=forgeRoomAt460(p.x+p.w/2,p.y+p.h-2).id;
 const escaping=e.main09&&forgeRun09?.kind==='escape'&&[13,21].includes(room)&&[13,21].includes(e.room);
 if(room!==e.room&&!escaping)return false;
 const dx=p.x+14-e.x,dy=p.y+22-e.y-14,range=e.main09&&forgeRun09?.kind==='combat'?620:e.fly09?365:e.type==='archer'?440:e.heavy09?335:350;
 if(Math.hypot(dx,dy)>range||Math.abs(dy)>(e.fly09?250:240))return false;
 return e.type==='archer'?enemyShotWall(e.x,e.y+11,p.x+p.w/2,p.y+p.h/2)===null:forgeRay09(e.x,e.y+10,p.x+14,p.y+20);
}
const forgeEnemyStepBase10=forgeEnemyStep09;
forgeEnemyStep09=function(e,p,dt){
 if(!e.spawn10)e.spawn10={x:e.x,y:e.y};
 if(e.main09&&forgeRun09?.kind==='combat'&&e.home09){e.home09.left=9228;e.home09.right=10555;}
 const room=forgeRoomAt460(p.x+p.w/2,p.y+p.h-2).id;
 const escaping=e.main09&&forgeRun09?.kind==='escape'&&[13,21].includes(room)&&[13,21].includes(e.room);
 if(e.ai09&&room!==e.room&&!escaping){Object.assign(e.ai09,{memory:0,state:'patrol',timer:0,burst:0,cool:Math.max(.8,e.ai09.cool),tx:e.spawn10.x,ty:e.spawn10.y});e.ai09.follow10=0;}
 const state=e.ai09?.state;forgeEnemyStepBase10(e,p,dt);
 if(e.elite10&&state==='rush'&&e.ai09.state==='recover'){e.ai09.timer=1.1;e.ai09.cool=1.8;}
 if(e.ai09?.follow10>0){e.ai09.follow10-=dt;if(e.ai09.follow10<=0&&room===e.room&&forgeRay09(e.x,e.y+10,p.x+14,p.y+20)){const angle=Math.atan2(p.y+20-e.y-10,p.x+14-e.x);for(const k of [-1,0,1])forgeEnemyShot09(e,angle+k*.2,255);}}
 // A falling mechanical cannot remain active in an unrelated lower room.
 if(!escaping&&forgeRoomAt460(e.x,e.y+28).id!==e.room&&Math.abs(e.y-p.y)>H/scale*.8){e.x=e.spawn10.x;e.y=e.baseY=e.spawn10.y;if(e.ai09){e.ai09.vy=0;e.ai09.memory=0;e.ai09.state='patrol';}}
};
const forgeEnemyNewBase10=forgeNewEnemy09;
forgeNewEnemy09=function(room,dx,type='crawler',hp=3,y){const e=forgeEnemyNewBase10(room,dx,type==='overseer'?'heavy':type,hp,y);if(type==='overseer'){e.elite10=true;e.heavy09=true;e.maxHp10=hp;}return e;};
function forgeEnemyBox10(e){return e.elite10?{x:e.x-25,y:e.y-14,w:50,h:43}:{x:e.x-16,y:e.y,w:34,h:29};}
function forgeEliteResolve10(e,p){
 const a=e.ai09,dir=Math.sign(a.lockX-e.x)||1;
 if(a.serial%2){
  if(Math.abs(p.x+14-e.x)<120&&Math.abs(p.y+p.h-e.y-29)<35)hurt();
  for(let i=1;i<=3;i++)forgeEliteBursts10.push({owner:e,x:e.x+dir*i*100,y:e.y+29,wait:.24*i,life:.24,hit:false});
  a.state='recover';a.timer=1.1;a.cool=1.9;
 }else{a.state='rush';a.dir=dir;a.timer=.4;a.cool=2;a.follow10=.55;}
 forgeSound06('latch',.045);
}
const forgeInitBase10=forgeInit460;
forgeInit460=function(){forgeEliteBursts10=[];forgeInitBase10();enemies=enemies.filter(e=>![28,30].includes(e.room));};
const forgeBeforeBase10=forgeBefore460;
forgeBefore460=function(dt){forgeBeforeBase10(dt);for(const b of forgeEliteBursts10){b.wait-=dt;if(b.wait>0)continue;b.life-=dt;if(!b.hit){b.hit=true;if(b.owner.alive&&forgeRoomAt460(player.x+14,player.y+player.h).id===5&&Math.abs(player.x+14-b.x)<42&&Math.abs(player.y+player.h-b.y)<35)hurt();}}forgeEliteBursts10=forgeEliteBursts10.filter(b=>b.owner.alive&&b.life>0);};
const forgeStartBase10=forgeStart09;
forgeStart09=function(kind){forgeEliteBursts10=[];forgeStartBase10(kind);};
const forgeFinishBase10=forgeFinish09;forgeFinish09=function(){forgeEliteBursts10=[];forgeFinishBase10();};

// Groundwater room28 is now an unsealed timing / pressure puzzle, not another
// wave fight -> rising-lava sequence. Keep the old completion flag / reward ID.
forgeLabels460.trial='热井稳压 · 启动试验';
function forgeStartTrial460(){
 if(forge460.trial)return;if(!forge460.power){forgeSay460('稳压台等待中央炉供能，先完成两路主线。');return;}
 forgeTrial460={stage:'pressure10',clock:0,lava:4000,locked:[false,false,false],values:[.12,.65,.32]};forgeSay460('热井稳压 · 看准绿色刻度，依次在三只阀前R固定指针。可随时离开。',7);
}
function forgeResetTrial460(){forgeTrial460={stage:'idle',clock:0,lava:4000};forgeEncounter07=null;}
function forgePressure10(i){return (Math.sin(forgeTrial460.clock*(.9+i*.23)+i*2.2)+1)/2;}
function forgeTrialTick460(dt){const a=forgeTrial460;if(a.stage!=='pressure10')return;a.clock+=dt;for(let i=0;i<3;i++)if(!a.locked[i])a.values[i]=forgePressure10(i);}
function forgePressureLock10(i){const a=forgeTrial460;if(a.stage!=='pressure10')return;if(a.locked[i]){a.locked[i]=false;forgeSay460('此阀松开了，等指针进入绿色刻度后再固定');return;}
 const v=a.values[i];if(v>=.36&&v<=.66){a.locked[i]=true;forgeSound06('latch',.035);forgeSay460('稳压阀已固定 · '+a.locked.filter(Boolean).length+'/3');}else{forgeSound06('steam',.025);forgeSay460('压力偏离绿区 · 本阀可重试，其他已固定阀保留');}
 if(a.locked.every(Boolean)){forge460.trial=true;forgeResetTrial460();forgeSave460();forgeSay460('热井压力稳定 · 右侧试验柜已开，拾取耐热瓶套',7);}
}
const forgeAfterBase10=forgeAfter460;
forgeAfter460=function(){forgeAfterBase10();if(forgeRun09)return;
 if(forgeTrial460.stage==='pressure10')for(const [i,dx] of [420,1000,1500].entries())if(forgeNear460(7200+dx,2950,75))forgeTarget460={kind:'pressure10',index:i,label:'稳压阀 '+(i+1)+' · '+(forgeTrial460.locked[i]?'松开':'绿区时固定')};
 if(forgeNear460(11340,2950,90))forgeTarget460={kind:'bossSite10',label:'查看炉心机庭规划'};forgeUi460();
};
const forgeInteractBase10=forgeInteract460;
forgeInteract460=function(){if(level!==2||!playing||tutorialOpen455||window.stardustSettingsPaused||portraitPaused||bagOpen459)return;if(forgeTarget460?.kind==='pressure10'){forgePressureLock10(forgeTarget460.index);return;}if(forgeTarget460?.kind==='bossSite10'){forgeSay460('炉心机庭：两路供能 → 双哨解除联锁 → 此处挑战炉心守卫 → 眺台。正式首领下一阶段制作，当前只开放整备场地。',10);return;}forgeInteractBase10();};
const forgeUiBase10=forgeUi460;forgeUi460=function(){forgeUiBase10();if(forgeTarget460?.label&&!forgeRun09){const b=document.getElementById('forgeAction460');b.hidden=false;b.textContent=forgeTarget460.label+(mobile05IsPhone()?'':' · R');}};
const mobileSyncBase10=mobile05Sync;mobile05Sync=function(){mobileSyncBase10();if(mobile05Mounted&&level===2&&forgeTrial460.stage==='pressure10'&&forgeRoomAt460(player.x+14,player.y+player.h).id===28)document.getElementById('mobileNotice05').textContent='热井稳压 · '+forgeTrial460.locked.filter(Boolean).length+'/3 · 绿区时固定指针';};
document.getElementById('forgeAction460').onclick=()=>forgeInteract460();

function forgeDrawPress10(a){
 const s=forge460.power?forgeHazardPhase460(a):{t:0,warn:false,hit:false};const d=s.hit?1:s.warn?(s.t-2.3)/.9:s.t>=3.95?Math.max(0,1-(s.t-3.95)/.6):0,head=a.y-310+d*230;
 // Rounded piston, forked crushing jaw, yellow chevrons. No walkable top trim.
 forgeLine460([[a.x-33,a.y-440],[a.x-33,a.y-200],[a.x+33,a.y-200],[a.x+33,a.y-440]],'#48616b66',6);
 forgePlate460(a.x-25,a.y-452,50,42,'#28414c',15);forgeLine460([[a.x,a.y-412],[a.x,head+7]],'#839b9e',12);
 const z=g.createLinearGradient(a.x-50,0,a.x+50,0);z.addColorStop(0,'#9c8160');z.addColorStop(1,'#554d42');forgePlate460(a.x-54,head,108,57,z,16);
 for(const dx of [-37,0,37])poly([[a.x+dx-12,head+48],[a.x+dx+12,head+48],[a.x+dx+9,head+80],[a.x+dx-8,head+80]],'#aa8b60');
 for(const dx of [-30,0,30])forgeLine460([[a.x+dx-8,head+20],[a.x+dx+8,head+36]],'#1d2d34',6);
 forgePlate460(a.x-7,head+8,14,8,s.warn||s.hit?'#ffc376':'#775d42',3);
 if(s.warn||s.hit){g.save();g.globalAlpha=s.hit?.5:.18;forgePlate460(a.x-52,a.y-80,104,80,'#e6a458',3);g.restore();forgeLine460([[a.x-52,a.y-2],[a.x+52,a.y-2]],'#efaa68',4);}
}

// v5.14.0 预览76《烬穹焕火》：第三章全部机械魔像绘本 Q 版柔渐变重塑（铜壳炉甲虫/黄铜星矛卫/蒸汽铳手/熔锻重装/铸钳督工，零滤镜、贴地影）
function forgeDrawEnemy10(e){
 const a=e.ai09||{},dir=a.memory?Math.sign((a.tx||e.x+1)-e.x)||1:Math.sign(e.vel||e.v)||1,foot=e.y+29,t=time+e.x*.007,flash=e.flash>0;
 const warn=a.state==='windup',leg=Math.sin(t*11)*Math.min(1,Math.abs(e.vel||0)/85)*4.5,bob=Math.abs(Math.sin(t*5.5))*1.4;
 g.save();g.translate(e.x,foot);
 // 统一柔和贴地接触影（零浮空）
 const shW=e.elite10?32:e.heavy09?26:e.type==='crawler'?22:18;
 g.fillStyle='rgba(7,14,22,.46)';g.beginPath();g.ellipse(0,1,shW,4.6,0,0,Math.PI*2);g.fill();
 // 蓄力前摇暖金警示光晕（径向渐变替代 shadowBlur，保持 60fps）
 if(warn){
  const wg=g.createRadialGradient(dir*8,-22,4,dir*8,-22,e.elite10?54:38);
  wg.addColorStop(0,'rgba(255,224,132,.52)');wg.addColorStop(.55,'rgba(255,158,76,.22)');wg.addColorStop(1,'rgba(255,140,60,0)');
  g.fillStyle=wg;g.beginPath();g.arc(dir*8,-22,e.elite10?54:38,0,Math.PI*2);g.fill();
 }
 g.scale(dir,1);g.lineJoin='round';g.lineCap='round';
 const cuteEyes=(x1,x2,ey,col='#ffe9a3',r=2.5)=>{
  g.fillStyle=col;
  g.beginPath();g.ellipse(x1,ey,r,r*1.25,0,0,Math.PI*2);g.ellipse(x2,ey,r*.92,r*1.18,0,0,Math.PI*2);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(x1-.5,ey-1,r*.38,0,Math.PI*2);g.arc(x2-.5,ey-1,r*.35,0,Math.PI*2);g.fill();
 };
 if(e.type==='archer'){
  // 炉芯蒸汽铳手：圆润茶壶锅炉帽 + 青瓷压力表 + 喇叭铜铳 + 顶冒小蒸气圈
  g.translate(0,-bob);
  // 顶部小烟囱与轻飘白汽
  g.fillStyle='#4f6770';g.beginPath();g.roundRect(-8,-44,7,9,2);g.fill();
  const puff=(t*1.6)%1;
  g.fillStyle='rgba(232,248,244,'+((1-puff)*.55)+')';
  g.beginPath();g.arc(-4.5-puff*4,-46-puff*12,2.5+puff*3.5,0,Math.PI*2);g.fill();
  // 三角铜足小靴
  g.fillStyle='#2a3f4a';
  g.beginPath();g.ellipse(-11,-2.5,5.5,3,0,0,Math.PI*2);g.ellipse(10,-2.5,5.5,3,0,0,Math.PI*2);g.fill();
  g.fillStyle='#c9935c';g.beginPath();g.ellipse(-11,-4,4,2,0,0,Math.PI*2);g.ellipse(10,-4,4,2,0,0,Math.PI*2);g.fill();
  // 圆润青瓷铜炉身（双层柔和渐变）
  const body=g.createLinearGradient(-16,-38,16,-4);
  body.addColorStop(0,flash?'#fff':'#c6e0dc');body.addColorStop(.52,flash?'#fff':'#6e999b');body.addColorStop(1,flash?'#fff':'#32535e');
  g.fillStyle='#192d38';g.beginPath();g.ellipse(0,-20,17.5,18,0,0,Math.PI*2);g.fill();
  g.fillStyle=body;g.beginPath();g.ellipse(0,-20,15.8,16.2,0,0,Math.PI*2);g.fill();
  // 铜帽檐与后背青绿储气罐
  const cap=g.createLinearGradient(-18,-39,18,-28);
  cap.addColorStop(0,flash?'#fff':'#f3cb8f');cap.addColorStop(1,flash?'#fff':'#a66b41');
  g.fillStyle=cap;g.beginPath();g.ellipse(0,-33,17,6.5,0,0,Math.PI*2);g.fill();
  g.fillStyle='#457a7e';g.beginPath();g.roundRect(-22,-29,8,18,4);g.fill();
  g.strokeStyle='#f2cb8e';g.lineWidth=1.6;g.beginPath();g.moveTo(-18,-27);g.lineTo(-18,-13);g.stroke();
  // 奶油面罩与大亮眼
  g.fillStyle='#1a2c38';g.beginPath();g.roundRect(-2,-29,17,11,5);g.fill();
  cuteEyes(4,-1+11,-23.5,warn?'#fff6b8':'#9df5e8',2.4);
  // 肚皮小星火压力表
  g.fillStyle='#243b46';g.beginPath();g.arc(-4,-13,5.5,0,Math.PI*2);g.fill();
  g.fillStyle='#fff4d6';g.beginPath();g.arc(-4,-13,3.8,0,Math.PI*2);g.fill();
  g.strokeStyle='#c96242';g.lineWidth=1.4;g.beginPath();g.moveTo(-4,-13);g.lineTo(-1.5,-15.5);g.stroke();
  // 雕花喇叭黄铜星铳
  g.save();
  const ang=warn?Math.atan2((a.lockY||0)-e.y-10,Math.abs((a.lockX||0)-e.x)):0;
  g.translate(9,-15);g.rotate(Math.max(-1.05,Math.min(1.05,ang)));
  const gun=g.createLinearGradient(0,-6,26,6);
  gun.addColorStop(0,flash?'#fff':'#e7b97a');gun.addColorStop(1,flash?'#fff':'#98633d');
  g.fillStyle='#24313a';g.beginPath();g.roundRect(-2,-6,24,12,4);g.fill();
  g.fillStyle=gun;g.beginPath();g.roundRect(0,-4.5,22,9,3);g.fill();
  g.fillStyle=warn?'#fff0a8':'#d9a362';g.beginPath();g.moveTo(20,-7);g.lineTo(27,-9);g.lineTo(27,9);g.lineTo(20,7);g.closePath();g.fill();
  if(warn){g.fillStyle='#fff6c8';g.beginPath();g.arc(28,0,4.5,0,Math.PI*2);g.fill();}
  g.restore();
 }else if(e.heavy09){
  // 熔锻重装兵 / 铸钳督工（精英）：圆厚蒸汽车头胸炉 + 发光炉心窗 + 巨型圆铜锻拳
  const s=e.elite10?1.32:1;g.scale(s,s);g.translate(0,-bob*.8);
  // 厚实圆铜靴
  g.fillStyle='#24323c';g.beginPath();g.ellipse(-11+leg*.45,-3,7.5,4,0,0,Math.PI*2);g.ellipse(11-leg*.45,-3,7.5,4,0,0,Math.PI*2);g.fill();
  g.fillStyle='#d49e64';g.beginPath();g.ellipse(-11+leg*.45,-4.5,5.5,2.5,0,0,Math.PI*2);g.ellipse(11-leg*.45,-4.5,5.5,2.5,0,0,Math.PI*2);g.fill();
  // 圆拱炉身躯（冷青精钢 + 暖金边光）
  const torso=g.createLinearGradient(-22,-46,22,-6);
  torso.addColorStop(0,flash?'#fff':e.elite10?'#e6c38d':'#bad0cf');
  torso.addColorStop(.48,flash?'#fff':e.elite10?'#967154':'#62838c');
  torso.addColorStop(1,flash?'#fff':e.elite10?'#483634':'#283e4a');
  g.fillStyle='#16252f';
  g.beginPath();g.moveTo(-21,-7);g.bezierCurveTo(-24,-34,-14,-48,0,-48);g.bezierCurveTo(14,-48,24,-34,21,-7);g.quadraticCurveTo(0,-2,-21,-7);g.fill();
  g.fillStyle=torso;
  g.beginPath();g.moveTo(-19,-8.5);g.bezierCurveTo(-22,-32,-12,-46,0,-46);g.bezierCurveTo(12,-46,22,-32,19,-8.5);g.quadraticCurveTo(0,-4,-19,-8.5);g.fill();
  // 铜肩护弧
  g.strokeStyle=e.elite10?'#ffe29c':'#dfae76';g.lineWidth=2.6;
  g.beginPath();g.arc(0,-26,18,-2.5,-.64);g.stroke();
  // 胸口暖光熔炉窗（随时间轻缓脉动）
  const pulse=.7+.3*Math.sin(t*4.5);
  const coreG=g.createRadialGradient(0,-17,1,0,-17,13);
  coreG.addColorStop(0,'rgba(255,244,196,'+(.85*pulse)+')');coreG.addColorStop(.55,'rgba(255,152,66,'+(.55*pulse)+')');coreG.addColorStop(1,'rgba(255,120,40,0)');
  g.fillStyle=coreG;g.beginPath();g.arc(0,-17,13,0,Math.PI*2);g.fill();
  g.fillStyle='#2a1d1c';g.beginPath();g.arc(0,-17,6.8,0,Math.PI*2);g.fill();
  g.fillStyle=warn?'#fff6b8':'#ffb45c';g.beginPath();g.arc(0,-17,4.5,0,Math.PI*2);g.fill();
  g.strokeStyle='#dfae76';g.lineWidth=1.8;g.beginPath();g.arc(0,-17,7.2,0,Math.PI*2);g.stroke();
  // 圆润面罩与亮金双眼
  g.fillStyle='#172733';g.beginPath();g.roundRect(-12,-39,24,13,6);g.fill();
  cuteEyes(-4,5,-32.5,e.elite10?'#ffe599':'#fff0b8',2.7);
  // 双臂与圆润厚重锻铁拳（举拳蓄力泛炽热金光）
  const raise=warn?-15:Math.sin(t*3.5)*1.5;
  for(const side of [-1,1]){
   const gx=side*27,gy=-17+raise;
   g.strokeStyle='#c9935c';g.lineWidth=5;g.beginPath();g.moveTo(side*17,-29);g.quadraticCurveTo(side*26,-25+raise*.5,gx,gy-4);g.stroke();
   const fist=g.createLinearGradient(gx-9,gy-9,gx+9,gy+9);
   fist.addColorStop(0,warn?'#ffe096':'#d8a56e');fist.addColorStop(1,warn?'#c9673a':'#694a3c');
   g.fillStyle='#241c1d';g.beginPath();g.roundRect(gx-10,gy-10,20,21,8);g.fill();
   g.fillStyle=fist;g.beginPath();g.roundRect(gx-8.5,gy-8.5,17,18,7);g.fill();
   g.strokeStyle=warn?'#fff4c2':'rgba(255,224,168,.55)';g.lineWidth=1.4;
   g.beginPath();g.moveTo(gx-4,gy-2);g.lineTo(gx+4,gy-2);g.stroke();
  }
  if(e.elite10){
   // 精英金色月弧冠徽
   g.strokeStyle='#ffe29c';g.lineWidth=2.6;
   g.beginPath();g.moveTo(-11,-48);g.quadraticCurveTo(0,-58,11,-48);g.stroke();
   g.fillStyle='#fff4be';g.beginPath();g.arc(0,-54,3,0,Math.PI*2);g.fill();
  }
 }else if(e.type==='knight'){
  // 黄铜星矛卫：圆钟铜盔 + 蓝瓷小斗篷 + 发光星尖短戟
  g.translate(0,-bob);
  g.fillStyle='#1d2f3d';g.beginPath();g.ellipse(-6+leg*.7,-2.2,4.4,2.6,0,0,Math.PI*2);g.ellipse(7-leg*.7,-2.2,4.4,2.6,0,0,Math.PI*2);g.fill();
  // 圆润暖铜斗篷身
  const cape=g.createLinearGradient(-14,-34,14,-4);
  cape.addColorStop(0,flash?'#fff':'#eab980');cape.addColorStop(.55,flash?'#fff':'#b2774c');cape.addColorStop(1,flash?'#fff':'#5b3b30');
  g.fillStyle='#1b2730';g.beginPath();g.moveTo(-15,-4);g.quadraticCurveTo(-16,-24,0,-30);g.quadraticCurveTo(16,-24,15,-4);g.closePath();g.fill();
  g.fillStyle=cape;g.beginPath();g.moveTo(-13.5,-5);g.quadraticCurveTo(-14.5,-22,0,-28);g.quadraticCurveTo(14.5,-22,13.5,-5);g.closePath();g.fill();
  // 钟形青银圆头盔 + 顶饰小金羽
  const helm=g.createLinearGradient(-14,-44,14,-22);
  helm.addColorStop(0,flash?'#fff':'#d8ecea');helm.addColorStop(.58,flash?'#fff':'#7ba2ab');helm.addColorStop(1,flash?'#fff':'#395765');
  g.fillStyle='#192a36';g.beginPath();g.arc(0,-31,14.5,Math.PI,Math.PI*2);g.lineTo(14.5,-24);g.lineTo(-14.5,-24);g.closePath();g.fill();
  g.fillStyle=helm;g.beginPath();g.arc(0,-31,13,Math.PI,Math.PI*2);g.lineTo(13,-25);g.lineTo(-13,-25);g.closePath();g.fill();
  g.fillStyle='#ffe29c';g.beginPath();g.moveTo(-2,-44);g.quadraticCurveTo(-10,-52,-13,-46);g.quadraticCurveTo(-6,-44,-1,-42);g.fill();
  // 深蓝眼窗与发光暖金双眼
  g.fillStyle='#142330';g.beginPath();g.roundRect(-4,-33,16,8.5,4);g.fill();
  cuteEyes(2,9,-28.8,warn?'#fff5b8':'#ffd98a',2.2);
  // 优雅黄铜星枪
  const thrust=warn?-5:0;
  g.strokeStyle='#d6aa72';g.lineWidth=3.2;g.beginPath();g.moveTo(4+thrust,-16);g.lineTo(34+thrust,-21);g.stroke();
  g.fillStyle=warn?'#fff4ba':'#f2d399';g.strokeStyle='#5a3d2d';g.lineWidth=1.2;
  g.beginPath();g.moveTo(31+thrust,-26);g.lineTo(44+thrust,-21.5);g.lineTo(31+thrust,-16.5);g.lineTo(34+thrust,-21.5);g.closePath();g.fill();g.stroke();
 }else{
  // 铜壳炉甲虫（crawler）：圆润弧顶铜瓷壳 + 暖金背缝 + 萌态发光眼 + 小铜爪
  const inch=Math.sin(t*10)*.07;g.scale(1+inch,1-inch*.7);
  for(const [x,k] of [[-12,1],[0,-1],[11,1]]){
   g.fillStyle='#2a3f4a';g.beginPath();g.ellipse(x+leg*.45*k,-2,3.6,2.2,0,0,Math.PI*2);g.fill();
  }
  const shell=g.createLinearGradient(-18,-29,18,-4);
  shell.addColorStop(0,flash?'#fff':'#cde4df');shell.addColorStop(.45,flash?'#fff':'#75a2a3');shell.addColorStop(1,flash?'#fff':'#33545e');
  g.fillStyle='#192c36';g.beginPath();g.ellipse(0,-14,22,14.5,0,Math.PI,Math.PI*2);g.lineTo(22,-7);g.quadraticCurveTo(0,-3,-22,-7);g.closePath();g.fill();
  g.fillStyle=shell;g.beginPath();g.ellipse(0,-14,20.2,13,0,Math.PI,Math.PI*2);g.lineTo(20.2,-8);g.quadraticCurveTo(0,-5,-20.2,-8);g.closePath();g.fill();
  // 暖铜脊线与背壳星铆钉
  g.strokeStyle='#e8b97a';g.lineWidth=2.2;g.beginPath();g.arc(-2,-14,14,-2.6,-.7);g.stroke();
  g.fillStyle='#ffe29c';g.beginPath();g.arc(-9,-21,2,0,Math.PI*2);g.arc(-1,-23.5,2,0,Math.PI*2);g.fill();
  // 前脸暖金灯窗与大眼 + 弯翘小触角
  g.fillStyle='#172733';g.beginPath();g.roundRect(5,-18.5,14.5,9.5,4.5);g.fill();
  cuteEyes(10.5,16,-13.8,'#ffe399',2.2);
  g.strokeStyle='#e0aa6d';g.lineWidth=1.8;g.beginPath();g.moveTo(16,-19);g.quadraticCurveTo(22,-27,26,-23);g.stroke();
  g.fillStyle='#fff0b5';g.beginPath();g.arc(26,-23,2.2,0,Math.PI*2);g.fill();
 }
 g.restore();
 if(e.elite10){
  g.save();g.textAlign='center';g.font='600 12px "Songti SC",Georgia,serif';g.fillStyle='#ffe5a8';
  g.fillText('✦ 铸钳督工 · 精英 ✦',e.x,e.y-64);
  forgePlate460(e.x-38,e.y-54,76,6,'#11212b',3);
  forgePlate460(e.x-37,e.y-53,74*Math.max(0,e.hp)/(e.maxHp10||7),4,'#f3be72',2);
  g.strokeStyle='rgba(255,224,158,.55)';g.lineWidth=1;g.strokeRect(e.x-38,e.y-54,76,6);
  g.restore();
 }else if(e.emberGuard){
  g.save();g.fillStyle='#ffe2a8';g.font='600 11px system-ui';g.textAlign='center';g.fillText('✦ 炉门哨兵',e.x,e.y-33);g.restore();
 }
}

// Backgrounds have rounded volumes, no bright platform-like top surfaces.
forgeLandmark460=function(q){
 const s=forgeOperation07(q),p=forgePalette460[q.district],t=time;g.save();g.translate(q.x,q.f);
 g.save();g.globalAlpha=.35;
 for(const x of [70,1690])forgeLine460([[x,-40],[x,-665]],'#58757b',14);
 forgePipeArt04([[140,-630],[680,-630],[680,-535]],'#4e6c72',9);
 for(const x of [900,1230])forgeArchArt04(x,-590,235,470,'#142c37','#43636c');
 if(['drive','core'].includes(q.district)){
  for(const [x,y,r,k] of [[420,-360,110,1],[600,-350,67,-1],[820,-480,64,1]])forgeWheel06(x,y,r,s.shaft*k);
  forgeLine460([[420,-470],[600,-417]],'#7d8b76',3);
 }else if(['water','coolant'].includes(q.district)){
  for(const x of [300,510,1430]){forgePlate460(x,-550,95,320,'#37606a',42);forgeLine460([[x+18,-510],[x+18,-270]],'#719d9b',5);for(let i=0;i<3;i++)forgePlate460(x+36,-470+i*65,22,10,s.cool?'#b7d6ac':'#52797d',4);}
  forgeFlow06([[330,-580],[1550,-580],[1550,-330]],'#8db6aa',s.cool,42);
 }else if(q.district==='forge'||q.district==='heart'){
  for(const x of [350,650,980]){forgeArchArt04(x,-510,230,440,'#2e3438','#7a6d59');forgeArchArt04(x+38,-440,154,330,s.powered?'#b6733e55':'#5b4c3e44');}
  if(s.powered)for(let i=0;i<8;i++){const age=(t*.23+i/8)%1;g.fillStyle='#e7af6c';g.fillRect(570+i*58,-110-age*200,2,3);}
 }else if(q.district==='rail'){
  forgeCrane07(280,-650,t+q.id,s.powered);forgeSteam07(1450,-530,t,.3);
 }else if(q.district==='living'||q.district==='archive'){
  for(let i=0;i<4;i++){const x=340+i*240;forgeArchArt04(x,-490,155,380,'#25414a','#6c877e');if(q.district==='archive')for(let j=0;j<4;j++)for(let k=0;k<5;k++)forgePlate460(x+17+k*24,-405+j*65,12,40,'#8c9484',3);}
 }else{for(const x of [400,770,1190])forgeArchArt04(x,-560,240,490,'#233842','#4d666b');forgeSteam07(450,-500,t,.25);}
 g.restore();
 // Industrial activity remains in a framed distant view, above the jump lane.
 if([0,6,14,20,30].includes(q.id)){g.save();g.globalAlpha=.4;forgePanorama07(q,s);g.restore();}
 if(q.id===11){forgeWheel06(1100,-60,27,s.relieved?Math.PI/2:0);g.fillStyle='#aec3b3';g.font='12px system-ui';g.fillText('旁路泄压阀',1050,-110);}
 if(q.id===30){forgeArchArt04(660,-630,470,565,'#152d38','#7e958766');forgeGear460(895,-350,100,false);forgeGlowArt04(895,-350,220,'#ecad6c16');forgePlate460(450,-145,400,46,'#152c36',9);g.fillStyle='#d8c398';g.font='15px system-ui';g.textAlign='center';g.fillText('炉心机庭',650,-117);}
 g.restore();
};
function forgeTrialDraw460(visible){const q=forgeRooms460[28],a=forgeTrial460;
 if(visible(q.x+550,q.f-150,150,160)){forgePlate460(q.x+555,q.f-90,130,90,'#31515a',13);forgeWheel06(q.x+620,q.f-45,25,0);g.fillStyle='#d5d3af';g.font='13px system-ui';g.textAlign='center';g.fillText(forge460.trial?'热井稳压 ✓':'热井稳压 · 可选解谜',q.x+620,q.f-117);}
 for(const [i,dx] of [420,1000,1500].entries()){const x=q.x+dx,y=q.f-95;if(!visible(x-65,y-50,130,160))continue;const locked=forge460.trial||a.stage==='pressure10'&&a.locked[i],value=forge460.trial ? .5 : a.stage==='pressure10'?a.values[i]:.08;
  forgeLine460([[x,q.f],[x,y+30]],'#54797b',10);forgePlate460(x-35,y-35,70,70,'#31545c',30);g.strokeStyle='#a4c9a1';g.lineWidth=8;g.beginPath();g.arc(x,y,27,Math.PI*(.75+.36*1.5),Math.PI*(.75+.66*1.5));g.stroke();const ang=Math.PI*(.75+value*1.5);forgeLine460([[x,y],[x+Math.cos(ang)*25,y+Math.sin(ang)*25]],locked?'#cdf1b6':'#e6c28b',3);forgeWheel06(x,q.f-28,20,locked?Math.PI/2:0);if(locked){g.fillStyle='#bdddb2';g.font='14px system-ui';g.fillText('✓',x+28,y-25);}
 }
 forgeDrawArchiveLatch16(q,visible);
 if(forge460.trial&&!forge460.relics.includes(28)&&visible(q.x+1540,q.f-80,90,90)){forgePlate460(q.x+1540,q.f-20,85,20,'#657669',5);forgeGlowArt04(q.x+1580,q.f-45,70,'#f3d59122');}
}
function forgeTrialHud460(view,h){if(forgeTrial460.stage!=='pressure10'||forgeRoomAt460(player.x+14,player.y+player.h).id!==28)return;forgePlate460(view-300,78,280,48,'#172b34ee',9);g.fillStyle='#d8e7c5';g.font='13px system-ui';g.textAlign='left';g.fillText('热井稳压 · 已固定 '+forgeTrial460.locked.filter(Boolean).length+'/3',view-285,99);g.font='11px system-ui';g.fillText('指针在绿区时，站到对应阀前按R',view-285,118);}
const forgeFeedbackBase10=forgeDrawCombatFeedback05;
forgeDrawCombatFeedback05=function(visible){forgeFeedbackBase10(visible);if(level!==2)return;for(const b of forgeEliteBursts10)if(visible(b.x-45,b.y-60,90,65)){g.save();g.globalAlpha=b.wait>0?.25:.8;forgePlate460(b.x-42,b.y-(b.wait>0?6:45),84,b.wait>0?6:45,'#edb575',4);g.restore();}
};
const forgeMapBase10=forgeShowMap460;forgeShowMap460=function(open,travel=false){forgeMapBase10(open,travel);if(!open||!forgeMap460)return;
 document.getElementById('forgeNotes460').insertAdjacentHTML('afterbegin','<p><b>工厂整备</b>：地热井现为三阀稳压解谜，奖励耐热瓶套；炉心回廊的唤醒台可检查通行条件。</p>');
 if(forgeSeen460.has(28))forgeMapSvg06.insertAdjacentHTML('beforeend','<text x="628" y="450" font-size="11" fill="#b8ddbc" text-anchor="middle">稳压解谜</text>');
 
};

// Restore09's authored rooms. A complete building is not replaceable by a wheel.
let forgeBackdrop11=false;
const forgePlateBase11=forgePlate460;
forgePlate460=function(x,y,w,h,col,r=2){if(!forgeBackdrop11||w<=110||h>26)return forgePlateBase11(x,y,w,h,col,r);g.save();g.globalAlpha*=.62;forgePlateBase11(x,y,w,h,col,r);g.restore();};
forgeLandmark460=function(q){forgeBackdrop11=true;try{
 // Restore full pressure / valve equipment as well, but omit new low crossbars
 // across the escape's central landing lane.
 if(q.landmark==='hammer'){forgeRoomSkinArt04(q);forgePanorama07(q,forgeOperation07(q));}
 else if([13,21].includes(q.id))forgeLandmarkBase07(q);else forgeLandmarkRestore11(q);
 }finally{forgeBackdrop11=false;}
 if(q.id===30){g.save();g.translate(q.x,q.f);forgePlate460(450,-145,400,46,'#152c36e6',9);g.fillStyle='#d8c398';g.font='14px system-ui';g.textAlign='center';g.fillText('炉心机庭',650,-117);g.restore();}
};

// Fifteen enemies across four phases, at most three living at once. Keep a
// distinctive elite without the previous six-enemy crossfire and floor presses.
forgeFightWaves09.splice(0,forgeFightWaves09.length,
 [[480,'crawler',2,610],[1300,'knight',3,610],[560,'archer',2,460]],
 [[500,'knight',3,610],[1300,'crawler',2,610],[950,'archer',2,390],[1190,'drone',2,400]],
 [[500,'crawler',2,610],[1250,'heavy',4,610],[560,'archer',2,460],[900,'knight',3,610]],
 [[500,'knight',3,610],[950,'archer',2,390],[1190,'drone',2,400],[680,'overseer',18,610]]);
const forgeSealsBase11=forgeSeals09;
forgeSeals09=function(){const a=forgeSealsBase11();if(forgeRun09?.kind==='combat')for(const b of a){if(b.id==='west')b.x=9180;if(b.id==='east')b.x=10590;}return a;};
const forgeEnemyStepBase11=forgeEnemyStep09;
forgeEnemyStep09=function(e,p,dt){
 forgeEnemyStepBase11(e,p,dt);
 if(e.main09&&forgeRun09?.kind==='combat'){
  e.home09.left=9228;e.home09.right=10555;
  if(e.ai09.state==='windup'&&!e.windup11){e.ai09.timer+=.18;e.windup11=true;}
  if(e.ai09.state!=='windup')e.windup11=false;
  if(e.ai09.state==='recover'){e.ai09.cool=Math.max(e.ai09.cool,1.9);}
 }
};
const forgeShotBase11=forgeEnemyShot09;
forgeEnemyShot09=function(e,angle,speed=290){forgeShotBase11(e,angle,e.main09&&forgeRun09?.kind==='combat'?speed*.84:speed);};
const forgeEliteBase11=forgeEliteResolve10;
forgeEliteResolve10=function(e,p){forgeEliteBase11(e,p);if(e.main09&&forgeRun09?.kind==='combat'){
 forgeEliteBursts10=forgeEliteBursts10.filter(b=>b.owner!==e||b.wait<.7);
 if(e.ai09.state==='recover')e.ai09.timer=1.35;
}};

// Entrance lamp is a real checkpoint in the existing flywheel room.
forgeLampIds460.push(4);
function forgeFullLife11(){player.hp=growthMaxHp30();player.inv=Math.max(player.inv,2);hpEl.textContent=growthHpText30();}
function forgeRestCheckpoint11(){forge460.checkpoint=4;if(!forge460.lamps.includes(4))forge460.lamps.push(4);}
const forgeSpawnBase11=forgeSpawn460;
forgeSpawn460=function(){forgeSpawnBase11();if(forge460.checkpoint===4){const a=forgePoint460(4);forgePlace460(a.x,a.y);}forgeFullLife11();};
const forgeStartBase11=forgeStart09;
forgeStart09=function(kind){if(forgeRun09)return;if(kind==='combat'){forgeRestCheckpoint11();forgeFullLife11();}forgeStartBase11(kind);if(kind==='combat')forgeRun09.pending=1.8;};
const forgeRetryBase11=forgeRetry09;
forgeRetry09=function(leave=false){const kind=forgeRun09?.kind;forgeRetryBase11(leave);if(!kind)return;forgeFullLife11();if(kind==='combat'&&leave){const a=forgePoint460(4);forgePlace460(a.x,a.y);forgeFullLife11();forgeSave460();}forgeUi460();mobile05Sync();};

// Piston-crown platforms use exactly the same pose as their metal shell.
function forgePressPose11(a){const s=forge460.power?forgeHazardPhase460(a):{t:0,warn:false,hit:false};const d=s.hit?1:s.warn?(s.t-2.3)/.9:s.t>=3.95?Math.max(0,1-(s.t-3.95)/.6):0;return {s,head:a.y-310+d*230,top:a.y-320+d*230};}
function forgePressSync11(carry=false){
 for(const a of forgePresses460){const pose=forgePressPose11(a);let b=platforms.find(b=>b.pressRide11===a.room);if(!b){b={x:a.x-68,y:pose.top,w:136,h:12,kind:'press-crown',room:a.room,pressRide11:a.room,specialShortcut08:true};platforms.push(b);}else{
   const old=b.y,dy=pose.top-old,riding=carry&&player.on&&Math.abs(player.y+player.h-old)<4&&player.x+player.w>b.x+2&&player.x<b.x+b.w-2&&!input('jump')&&!tap('jump');
   if(riding){let target=player.y+dy;for(const p of platforms)if(p!==b&&!p.gone&&player.x+player.w>p.x&&player.x<p.x+p.w&&dy>0&&player.y+player.h<=p.y+1&&target+player.h>=p.y){target=Math.min(target,p.y-player.h);}player.y=target;}
   b.x=a.x-68;b.y=pose.top;
  }
 }
}
const forgeGeometryBase11=forgeGeometry460;
forgeGeometry460=function(){forgeGeometryBase11();for(const a of forgePresses460)if([6,22,29].includes(a.room))a.x=forgeRooms460[a.room].x+({6:1100,22:560,29:1100}[a.room]);};
const forgeInitBase11=forgeInit460;
forgeInit460=function(){forgeInitBase11();enemies=enemies.filter(e=>!(e.room===4&&e.x>8500));forgePressSync11();};
const forgeBeforeBase11=forgeBefore460;
forgeBefore460=function(dt){forgePressSync11(true);forgeBeforeBase11(dt);};
const forgeAfterBase11=forgeAfter460;
forgeAfter460=function(){forgeAfterBase11();forgePressSync11(true);};
const forgePressDrawBase11=forgeDrawPress10;
forgeDrawPress10=function(a){forgePressDrawBase11(a);const {head,top,s}=forgePressPose11(a);
 // Wide silver crown carries the player; copper jaw below is hazardous.
 const z=g.createLinearGradient(0,head,0,head+61);z.addColorStop(0,'#809398');z.addColorStop(.4,'#4a646d');z.addColorStop(1,'#29414d');forgePlate460(a.x-58,head-2,116,58,z,12);
 forgePlate460(a.x-68,top,136,12,'#405c67',3);forgeLine460([[a.x-67,top+1],[a.x+67,top+1]],'#f0dfb2',4);
 for(const x of [-44,44]){g.fillStyle='#c4cec1';g.beginPath();g.arc(a.x+x,head+12,3,0,7);g.fill();}
 for(const x of [-32,0,32])forgeLine460([[a.x+x-7,head+29],[a.x+x+7,head+43]],'#d2a56f',5);
 forgePlate460(a.x-8,head+7,16,8,s.warn||s.hit?'#ffc376':'#4b6065',3);
};

// Exposed rotor blades always reject stomps; regular shots/melee still work.
function forgeRotorOverlap11(e,p){const cx=e.x,cy=e.y+3,x=Math.max(p.x,Math.min(cx,p.x+p.w)),y=Math.max(p.y,Math.min(cy,p.y+p.h));return (x-cx)**2+(y-cy)**2<30**2;}
function forgeRotorContact11(e,p){const vulnerable=p.inv<=0;hurt();if(vulnerable&&!forgeRun09?.failed){p.vy=Math.min(p.vy,-175);p.vx=(Math.sign(p.x+p.w/2-e.x)||-p.face||-1)*125;}}
const forgeEnemyDrawBase11=forgeDrawEnemy10;
forgeDrawEnemy10=function(e){if(!e.fly09)return forgeEnemyDrawBase11(e);
 const cx=e.x,cy=e.y+3,flash=e.flash>0,t=time+e.x*.01,bob=Math.sin(t*5)*2.2;
 g.save();g.translate(cx,cy+bob);g.lineCap='round';
 // 柔和琥珀浮空光晕（保持 30px 旋翼禁踩警示清晰可辨）
 const hg=g.createRadialGradient(0,0,8,0,0,40);
 hg.addColorStop(0,'rgba(255,226,148,.34)');hg.addColorStop(.68,'rgba(240,174,92,.14)');hg.addColorStop(1,'rgba(240,160,80,0)');
 g.fillStyle=hg;g.beginPath();g.arc(0,0,40,0,Math.PI*2);g.fill();
 // 旋转精细黄铜星翼叶片（保留 30px 护环可读性）
 g.save();g.rotate(time*11);
 for(let i=0;i<4;i++){
  g.rotate(Math.PI/2);
  g.fillStyle='rgba(255,232,172,.35)';g.beginPath();g.ellipse(18,-2,13,4.2,-.15,0,Math.PI*2);g.fill();
  g.fillStyle='#e5c185';g.strokeStyle='#634734';g.lineWidth=1;
  g.beginPath();g.moveTo(7,0);g.quadraticCurveTo(20,-6,32,-1);g.quadraticCurveTo(21,5,7,1);g.closePath();g.fill();g.stroke();
 }
 g.restore();
 // 细金旋翼外护圈与三枚星芒刃尖（清晰提示不可踩踏）
 g.strokeStyle='rgba(255,214,136,.72)';g.lineWidth=2;g.beginPath();g.arc(0,0,29.5,0,Math.PI*2);g.stroke();
 for(const ang of [-Math.PI/2,Math.PI/6,Math.PI*5/6]){
  const a=ang+Math.sin(t*2)*.06;
  g.fillStyle='#ffe6a3';
  g.beginPath();g.moveTo(Math.cos(a)*35,Math.sin(a)*35);g.lineTo(Math.cos(a+.12)*27,Math.sin(a+.12)*27);g.lineTo(Math.cos(a-.12)*27,Math.sin(a-.12)*27);g.closePath();g.fill();
 }
 // 圆萌青铜星灯团子机身
 const body=g.createRadialGradient(-4,-5,2,0,0,15);
 body.addColorStop(0,flash?'#fff':'#e7f6f2');body.addColorStop(.55,flash?'#fff':'#7ba5ab');body.addColorStop(1,flash?'#fff':'#2b4956');
 g.fillStyle='#182934';g.beginPath();g.arc(0,0,15.5,0,Math.PI*2);g.fill();
 g.fillStyle=body;g.beginPath();g.arc(0,0,14,0,Math.PI*2);g.fill();
 g.strokeStyle='#eab878';g.lineWidth=1.8;g.beginPath();g.arc(0,0,14,-.3,Math.PI+.3);g.stroke();
 // 萌态暖金灯窗双眼 + 颊红
 g.fillStyle='#152430';g.beginPath();g.roundRect(-9.5,-5.5,19,10,5);g.fill();
 g.fillStyle='#ffe89c';g.beginPath();g.ellipse(-3.8,-.5,2.4,3.1,0,0,Math.PI*2);g.ellipse(3.8,-.5,2.4,3.1,0,0,Math.PI*2);g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.arc(-4.3,-1.6,.9,0,Math.PI*2);g.arc(3.3,-1.6,.9,0,Math.PI*2);g.fill();
 g.restore();
};

