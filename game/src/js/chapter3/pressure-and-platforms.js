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

// v5.14.1 预览77《铁韵归真》：保留第三章原生沉静机械剪影与雕塑感，去卡通双大眼 AI 模板味，精雕拉丝精钢/旧黄铜渐变与单光瞳炉灯（零滤镜、贴地影）
function forgeDrawEnemy10(e){
 const a=e.ai09||{},dir=a.memory?Math.sign((a.tx||e.x+1)-e.x)||1:Math.sign(e.vel||e.v)||1,foot=e.y+29,t=time+e.x*.007,flash=e.flash>0;
 const warn=a.state==='windup',leg=Math.sin(t*11)*Math.min(1,Math.abs(e.vel||0)/90)*4.8;
 g.save();g.translate(e.x,foot);
 // 克制贴地接触影
 const shW=e.elite10?30:e.heavy09?24:e.type==='crawler'?22:17;
 g.fillStyle='rgba(7,13,20,.44)';g.beginPath();g.ellipse(0,1,shW,4.2,0,0,Math.PI*2);g.fill();
 if(warn){
  const wg=g.createRadialGradient(dir*10,-22,3,dir*10,-22,e.elite10?48:34);
  wg.addColorStop(0,'rgba(255,212,128,.38)');wg.addColorStop(1,'rgba(255,150,70,0)');
  g.fillStyle=wg;g.beginPath();g.arc(dir*10,-22,e.elite10?48:34,0,Math.PI*2);g.fill();
 }
 g.scale(dir,1);g.lineJoin='round';g.lineCap='round';
 const steelGrad=(x0,y0,x1,y1)=>{
  if(flash)return '#fff5df';
  const gr=g.createLinearGradient(x0,y0,x1,y1);
  gr.addColorStop(0,'#bdd0cc');gr.addColorStop(.45,'#78949a');gr.addColorStop(1,'#354d59');
  return gr;
 };
 const brassGrad=(x0,y0,x1,y1)=>{
  if(flash)return '#fff5df';
  const gr=g.createLinearGradient(x0,y0,x1,y1);
  gr.addColorStop(0,'#e2b882');gr.addColorStop(.52,'#a8794f');gr.addColorStop(1,'#5c4334');
  return gr;
 };
 const lens=(cx,cy,rx,ry,col='#f5d996')=>{
  g.fillStyle=col;g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);g.fill();
  g.fillStyle='rgba(255,255,244,.75)';g.beginPath();g.ellipse(cx-rx*.25,cy-ry*.25,rx*.35,ry*.35,0,0,Math.PI*2);g.fill();
 };
 if(e.type==='archer'){
  // 蒸汽铳兵：还原经典三脚稳重机身 + 侧置青铜压力罐 + 仪表盘 + 单光瞳目镜与精致铜铳
  g.strokeStyle='#1d323e';g.lineWidth=4.2;
  g.beginPath();g.moveTo(-12,-9);g.lineTo(-20,-1);g.moveTo(8,-9);g.lineTo(17,-1);g.stroke();
  g.fillStyle='#a67b52';g.beginPath();g.roundRect(-23,-3,8,3.5,1.5);g.roundRect(13,-3,8,3.5,1.5);g.fill();
  // 后背青铜汽缸
  g.fillStyle='#243b45';g.beginPath();g.roundRect(-24,-34,12,26,5);g.fill();
  g.fillStyle=flash?'#fff':'#537a7f';g.beginPath();g.roundRect(-22.5,-32.5,9,23,4);g.fill();
  g.strokeStyle='#cf9f68';g.lineWidth=2.2;g.beginPath();g.moveTo(-18,-31);g.lineTo(-18,-11);g.stroke();
  // 沉稳弧顶精钢主舱
  g.fillStyle='#192c37';g.beginPath();g.roundRect(-17,-39,32,34,12);g.fill();
  g.fillStyle=steelGrad(-15,-38,14,-6);g.beginPath();g.roundRect(-15.5,-37.5,29,31,11);g.fill();
  g.strokeStyle='rgba(222,238,234,.35)';g.lineWidth=1.2;g.beginPath();g.moveTo(-10,-35);g.lineTo(8,-35);g.stroke();
  // 左侧经典压力表
  g.fillStyle='#1b2f3a';g.beginPath();g.arc(-3,-24,7.5,0,Math.PI*2);g.fill();
  g.fillStyle='#cfe3d0';g.beginPath();g.arc(-3,-24,5,0,Math.PI*2);g.fill();
  g.strokeStyle='#394d4f';g.lineWidth=1.4;g.beginPath();g.moveTo(-3,-24);g.lineTo(0,-27.5);g.stroke();
  // 内嵌深色光学目镜 + 单枚暖琥珀光瞳
  g.fillStyle='#14232d';g.beginPath();g.roundRect(4,-31,12,10,3);g.fill();
  lens(10.5,-26,3.1,2.2,warn?'#fff0a6':'#f0d08a');
  // 关节黄铜蒸汽铳
  g.save();
  const ang=warn?Math.atan2((a.lockY||0)-e.y-10,Math.abs((a.lockX||0)-e.x)):0;
  g.translate(10,-16);g.rotate(Math.max(-1.08,Math.min(1.08,ang)));
  g.fillStyle='#1b2c36';g.beginPath();g.roundRect(-1,-5.5,29,11,3.5);g.fill();
  g.fillStyle=brassGrad(0,-4,26,4);g.beginPath();g.roundRect(1,-4,25,8,2.5);g.fill();
  g.fillStyle='#243844';g.beginPath();g.roundRect(21,-6.5,7,13,2.5);g.fill();
  if(warn){g.fillStyle='#ffe8a0';g.beginPath();g.arc(29,0,3.2,0,Math.PI*2);g.fill();}
  g.restore();
 }else if(e.heavy09){
  // 重装炉兵 / 铸钳督工（精英）：复刻经典六边形厚重炉甲雕塑感，升级精钢旧铜渐层 + 沉稳水平视缝 + 炉心暖格
  const s=e.elite10?1.32:1;g.scale(s,s);
  g.strokeStyle='#182934';g.lineWidth=7.5;
  g.beginPath();g.moveTo(-12,-9);g.lineTo(-15+leg*.45,-1);g.moveTo(12,-9);g.lineTo(15-leg*.45,-1);g.stroke();
  g.fillStyle=brassGrad(-22,-4,22,0);
  g.beginPath();g.roundRect(-22,-4,16,4.5,2);g.roundRect(6,-4,16,4.5,2);g.fill();
  // 六棱倒角精钢躯壳
  const hull=[[-22,-33],[-14,-46],[14,-46],[22,-33],[18,-9],[-18,-9]];
  poly(hull,'#14242e');
  poly(hull.map(([x,y])=>[x*.91,y+1.2]),e.elite10?brassGrad(-20,-45,20,-9):steelGrad(-20,-45,20,-9));
  // 沉静深邃护目窄窗 + 琥珀单光缝（绝非卡通圆眼）
  g.fillStyle='#12212b';g.beginPath();g.roundRect(-13,-39,26,15,4.5);g.fill();
  g.fillStyle=warn?'#fff0a8':e.elite10?'#ffca78':'#e8d49c';
  g.beginPath();g.roundRect(-5,-33.5,14,3.8,1.8);g.fill();
  // 胸口黄铜炉阀
  g.fillStyle=brassGrad(-7,-22,7,-8);g.beginPath();g.arc(0,-15,7,0,Math.PI*2);g.fill();
  g.fillStyle=warn?'#ffb868':'#1d2d36';g.beginPath();g.arc(0,-15,3.2,0,Math.PI*2);g.fill();
  // 厚重铸铁双钳拳（高举蓄力显露铜热）
  const raise=warn?-13:0;
  for(const side of [-1,1]){
   g.strokeStyle='#182730';g.lineWidth=7.5;g.beginPath();g.moveTo(side*19,-30);g.lineTo(side*31,-20+raise);g.stroke();
   g.strokeStyle=brassGrad(side*18,-32,side*32,-18);g.lineWidth=4.8;g.beginPath();g.moveTo(side*19,-30);g.lineTo(side*31,-20+raise);g.stroke();
   const fx=side<0?-41:24,fy=-33+raise;
   g.fillStyle='#1c262d';g.beginPath();g.roundRect(fx-1,fy-1,21,24,5);g.fill();
   g.fillStyle=flash?'#fff':g.createLinearGradient(fx,fy,fx+19,fy+22);
   if(!flash){const fg=g.fillStyle;fg.addColorStop(0,warn?'#dfa568':'#9c846b');fg.addColorStop(1,'#493d37');}
   g.beginPath();g.roundRect(fx,fy,19,22,4.5);g.fill();
   g.strokeStyle='rgba(235,212,175,.35)';g.lineWidth=1.2;g.beginPath();g.moveTo(fx+3,fy+4);g.lineTo(fx+16,fy+4);g.stroke();
  }
  if(e.elite10){
   // 精英青铜角徽（稳重工业勋章感）
   g.strokeStyle='#dfb574';g.lineWidth=2.6;
   g.beginPath();g.moveTo(-11,-47);g.lineTo(0,-55);g.lineTo(11,-47);g.stroke();
  }
 }else if(e.type==='knight'){
  // 枪卫机兵：经典圆顶精钢盔 + 旧铜胸甲 + 窄视缝微光 + 利落长枪
  g.strokeStyle='#192a36';g.lineWidth=4.6;
  g.beginPath();g.moveTo(-8,-11);g.lineTo(-11+leg,-1);g.moveTo(7,-11);g.lineTo(11-leg,-1);g.stroke();
  g.fillStyle='#192832';g.beginPath();g.roundRect(-16,-31,30,23,6);g.fill();
  g.fillStyle=brassGrad(-15,-30,13,-9);g.beginPath();g.roundRect(-14.5,-29.5,27,20,5);g.fill();
  // 圆拱精钢战盔
  g.fillStyle='#162733';g.beginPath();g.arc(-1,-33,16,Math.PI,Math.PI*2);g.lineTo(15,-24);g.lineTo(-17,-24);g.closePath();g.fill();
  g.fillStyle=steelGrad(-15,-48,14,-24);g.beginPath();g.arc(-1,-33,14.4,Math.PI,Math.PI*2);g.lineTo(13.4,-25.2);g.lineTo(-15.4,-25.2);g.closePath();g.fill();
  // 沉稳窄护目槽 + 单光点
  g.fillStyle='#12212b';g.beginPath();g.roundRect(-5,-33,19,7.5,2.5);g.fill();
  lens(7,-29.2,3.4,1.9,warn?'#fff0a8':'#eed394');
  // 精钢短戟枪
  const tx=warn?-4:0;
  g.strokeStyle='#a8bdb8';g.lineWidth=3.6;g.beginPath();g.moveTo(10+tx,-19);g.lineTo(34+tx,-23);g.stroke();
  poly([[33+tx,-27.5],[45+tx,-23],[33+tx,-18.5]],warn?'#fff0b5':'#dfbe8c');
 }else{
  // 巡检甲虫（crawler）：还原经典六足半圆钢甲 + 铜背脊 + 深色前灯窗单光瞳 + 机械前钳
  for(const [x,k] of [[-14,1],[-3,-1],[10,1]]){
   g.strokeStyle='#637d7f';g.lineWidth=2.8;
   g.beginPath();g.moveTo(x,-10);g.lineTo(x-6,-5);g.lineTo(x-7+leg*k,-1);g.stroke();
  }
  g.fillStyle='#162833';g.beginPath();g.ellipse(0,-14.5,23.5,15.5,0,Math.PI,Math.PI*2);g.lineTo(23,-7.5);g.lineTo(-23,-7.5);g.closePath();g.fill();
  g.fillStyle=steelGrad(-20,-29,20,-8);g.beginPath();g.ellipse(0,-14.5,21.8,14,0,Math.PI,Math.PI*2);g.lineTo(21.2,-8.8);g.lineTo(-21.2,-8.8);g.closePath();g.fill();
  g.strokeStyle=brassGrad(-14,-24,12,-24);g.lineWidth=2.8;g.beginPath();g.moveTo(-14,-23.5);g.lineTo(11,-23.5);g.stroke();
  g.fillStyle='#13232e';g.beginPath();g.roundRect(6,-18.5,14.5,8.8,3.5);g.fill();
  lens(14,-14.1,2.9,2.0,'#f2d594');
  g.strokeStyle='#c49562';g.lineWidth=2.6;g.beginPath();g.moveTo(20,-11);g.lineTo(27,-5);g.lineTo(22,-3);g.stroke();
 }
 g.restore();
 if(e.elite10){
  g.save();g.textAlign='center';g.font='600 12px "Songti SC",Georgia,serif';g.fillStyle='#f0d4a4';
  g.fillText('铸钳督工 · 精英',e.x,e.y-60);
  forgePlate460(e.x-36,e.y-52,72,5,'#12232d',2.5);
  forgePlate460(e.x-35,e.y-51,70*Math.max(0,e.hp)/(e.maxHp10||7),3,'#dfa866',1.5);
  g.restore();
 }else if(e.emberGuard){
  g.save();g.fillStyle='#e2cda6';g.font='11px system-ui';g.textAlign='center';g.fillText('炉门哨兵',e.x,e.y-31);g.restore();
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
 const cx=e.x,cy=e.y+3,flash=e.flash>0;
 g.save();g.translate(cx,cy);g.lineCap='round';
 // 还原经典 360° 旋翼机蜂：精钢旋叶 + 黄铜护环 + 单目镜扫描核（克制沉静工业美感）
 g.save();g.rotate(time*13);
 for(let i=0;i<4;i++){
  g.rotate(Math.PI/2);
  g.strokeStyle='#b89a6a';g.lineWidth=3.5;g.beginPath();g.moveTo(5,0);g.lineTo(30,0);g.stroke();
  poly([[13,-4.5],[32,-3.5],[28,3],[13,3.8]],'#e2d2ab');
 }
 g.restore();
 g.strokeStyle='#698288';g.lineWidth=2.6;g.beginPath();g.arc(0,0,29.5,0,Math.PI*2);g.stroke();
 for(const a of [-Math.PI/2,Math.PI/6,Math.PI*5/6]){
  poly([[Math.cos(a)*34,Math.sin(a)*34],[Math.cos(a+.12)*26.5,Math.sin(a+.12)*26.5],[Math.cos(a-.12)*26.5,Math.sin(a-.12)*26.5]],'#dcb780');
 }
 const core=g.createRadialGradient(-3,-4,2,0,0,14);
 core.addColorStop(0,flash?'#fff':'#9cb6b9');core.addColorStop(.6,flash?'#fff':'#516d78');core.addColorStop(1,flash?'#fff':'#213540');
 g.fillStyle='#15242e';g.beginPath();g.arc(0,0,14.5,0,Math.PI*2);g.fill();
 g.fillStyle=core;g.beginPath();g.arc(0,0,13,0,Math.PI*2);g.fill();
 g.fillStyle='#12242e';g.beginPath();g.roundRect(-8.5,-4.5,17,9,3.5);g.fill();
 g.fillStyle='#f0c988';g.beginPath();g.roundRect(-4.5,-2.2,9,4.4,1.8);g.fill();
 g.restore();
};

