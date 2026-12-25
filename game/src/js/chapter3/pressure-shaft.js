const pressureShaft19={
 left:9190,right:10590,top:-120,floor:2170,warning:2.4,limit:44,
  rooms:[5,13,21],switch:{x:9530,y:420},
 grille:{x:9870,y:115,w:30,h:166},exit:{x:10360,y:281}
};
const shaftDecks19=[
 [9220,2070,250],[9490,1970,205],[9730,1870,170,'crumble'],[9950,1770,220],
 [10210,1660,244],[10325,1540,235],[10170,1430,388],
 [9980,1310,240],[9670,1220,263],[9400,1137,274,'crumble'],
 [9700,1125,257],[10020,1130,235],[10285,1120,270],
 [10405,997,154],[10180,895,210],[9920,837,262],[9520,775,372],[9230,700,285],
 [9270,565,244],[9390,420,291],[9600,281,270]
];
const shaftBaffles19=[
 {x:9220,y:1515,w:965,h:34},{x:9220,y:1010,w:1140,h:32},
 {x:9525,y:640,w:1035,h:32}
];
const shaftTurrets19=[
 {x:10075,y:1860,phase:0},{x:10385,y:1270,phase:.9},{x:10140,y:580,phase:1.3}
];
const shaftJets19=[{x:10255,y:1645,phase:0},{x:10080,y:1124,phase:1.1},{x:9345,y:552,phase:.7}];
const shaftReducedMotion19=matchMedia('(prefers-reduced-motion: reduce)');

function shaftTiles19(){
 const {left,right,top,floor,grille}=pressureShaft19;
 const room=y=>y<=610?5:y<=1390?13:21;
 const deck=(x,y,w,h,extra)=>({x,y,w,h,room:room(y),...extra});
 const steel=(x,y,w,h,extra)=>deck(x,y,w,h,{emberWall:true,...extra});
 return [
  steel(left,top,30,floor-top+170,{shaftWall19:true}),
  steel(right-30,top,30,floor-top+170,{shaftWall19:true}),
  steel(left,top,right-left,34,{shaftWall19:true}),
  steel(left,floor,505,68,{shaftWall19:true}),
  steel(left,floor+135,right-left,35,{shaftWall19:true}),
  ...shaftBaffles19.map(b=>steel(b.x,b.y,b.w,b.h,{shaftWall19:true,shaftBaffle19:true})),
  ...shaftDecks19.map(([x,y,w,kind])=>deck(x,y,w,21,{
   specialShortcut08:true, shaftDeck19:true, crumble:kind==='crumble'
  })),
  steel(grille.x,grille.y+grille.h,right-30-grille.x,64,{shaftWall19:true}),
  steel(grille.x,grille.y-33,right-30-grille.x,33,{shaftWall19:true}),
  steel(grille.x,grille.y,grille.w,grille.h,{shaftGrille19:true}),
  deck(10368,1300,146,21,{specialShortcut08:true,shaftDeck19:true,shaftLift19:true})
 ];
}

function shaftReplace19(run){
 const {left,right,top,floor}=pressureShaft19;
 const inside=b=>b.x<right&&b.x+b.w>left&&b.y<floor+68&&b.y+b.h>top;
 run.restore19={
  platforms:platforms.filter(b=>!b.emberShortcut&&!b.routeSeal09),
  belts:forgeBelts460,lava:forgeLava460,presses:forgePresses460,vents:forgeVents460,
  enemies:enemies.filter(e=>pressureShaft19.rooms.includes(e.room)&&e.alive),
  stars:collect.filter(s=>!s.got&&inside({x:s.x,y:s.y,w:1,h:1}))
    .map(s=>({star:s,x:s.x,y:s.y}))
 };
 // Preserve the portions of existing geometry that adjoin the temporary shaft.
 platforms=run.restore19.platforms.flatMap(b=>{
  if(!inside(b))return [b];
  const pieces=[];
  if(b.x<left)pieces.push({...b,w:left-b.x});
  if(b.x+b.w>right)pieces.push({...b,x:right,w:b.x+b.w-right});
  return pieces;
 }).concat(shaftTiles19());
 forgeBelts460=forgeBelts460.filter(b=>!inside({...b,h:12}));
 forgeLava460=forgeLava460.filter(b=>!inside(b));
 forgePresses460=forgePresses460.filter(b=>!pressureShaft19.rooms.includes(b.room));
 forgeVents460=forgeVents460.filter(b=>!pressureShaft19.rooms.includes(b.room));
 enemies=enemies.filter(e=>!pressureShaft19.rooms.includes(e.room));
 const landingChoices=shaftDecks19.filter(([,y])=>y>400);
 const available=new Set(landingChoices);
 for(const {star,x,y} of run.restore19.stars){
  if(!available.size)for(const deck of landingChoices)available.add(deck);
  const [deck]=[...available].sort((a,b)=>Math.hypot(a[0]+a[2]/2-x,a[1]-35-y)-
   Math.hypot(b[0]+b[2]/2-x,b[1]-35-y));
  available.delete(deck);
  star.x=deck[0]+deck[2]/2;star.y=deck[1]-34;
 }
}

function shaftRestore19(run){
 const old=run?.restore19;
 if(!old)return;
 platforms=old.platforms;
 forgeBelts460=old.belts;forgeLava460=old.lava;forgePresses460=old.presses;forgeVents460=old.vents;
 enemies=enemies.filter(e=>!e.shaftDrone19).concat(old.enemies);
 for(const {star,x,y} of old.stars){star.x=x;star.y=y;}
 forgeApplyDoors460();
}

const forgeStartBefore19=forgeStart09;
forgeStart09=function(kind){
 if(kind!=='escape')return forgeStartBefore19(kind);
 if(forgeRun09||forge460.coolClear09||!forgeCanStartEscape12()||!forgeNear460(9400,2170,160))return false;
 const priorEnemies=enemies.filter(e=>[13,21].includes(e.room)&&e.alive&&!e.main09);
 if(!forgeStartBase12(kind)&&!forgeRun09)return false;
 const run=forgeRun09;
 Object.assign(run,{
  phase13:'shaft19',clock:0,lava:2255,leverAt19:null,grilleOpen13:false,
  turrets19:shaftTurrets19.map(t=>({...t,next:0,fireAt:null,angle:0}))
 });
 shaftReplace19(run);
 run.restore19.enemies.push(...priorEnemies);
 for(const [room,x,y] of [[21,10490,1510],[13,9930,798]]){
  const e=forgeNewEnemy09(room,x-9000,'drone',2,y);
  e.l=x-80;e.r=x+80;e.ai09.cool=1.4;e.shaftDrone19=true;
  enemies.push(e);
 }
 forgePlace460(9420,pressureShaft19.floor);
 forgeFullLife11();
 forgePressureAlarm15();
 forgeUi460();
 return true;
};

const forgeSealsBefore19=forgeSeals09;
forgeSeals09=function(){
 return forgeRun09?.phase13==='shaft19'?[]:forgeSealsBefore19();
};
const forgeGroupsBefore19=forgeGroupView05;
forgeGroupView05=function(id){
 return forgeRun09?.phase13==='shaft19'&&pressureShaft19.rooms.includes(id)?
  pressureShaft19.rooms:forgeGroupsBefore19(id);
};

const forgeRetryBefore19=forgeRetry09;
forgeRetry09=function(leave=false){
 const run=forgeRun09;
 if(run?.phase13==='shaft19')shaftRestore19(run);
 forgeRetryBefore19(leave);
 if(run?.phase13==='shaft19'&&leave){
  forgePlace460(9420,pressureShaft19.floor);forgeSave460();
 }
};

function steamColumn19(run){
 const {left,right,warning}=pressureShaft19;
 const width=146, span=right-left-width-60, elapsed=run.clock-warning-.65;
 const travel=(Math.max(0,elapsed)*210)%(span*2);
 return {x:left+30+Math.min(travel,span*2-travel),
  y:run.lava-780-Math.min(280,Math.max(0,elapsed)*23),w:width,h:780};
}

function shaftJetPhase19(run,jet){
 const t=(run.clock-pressureShaft19.warning+jet.phase)%3.8;
 return t<.85?'warning':t<1.42?'fire':'off';
}

function shaftTurretsStep19(run){
 const px=player.x+player.w/2,py=player.y+player.h*.5;
 for(const t of run.turrets19){
  if(t.y>run.lava-20)continue;
  if(t.fireAt!==null){
   if(run.clock<t.fireAt)continue;
   if(enemyCanShoot(t.x,t.y,player,460,240))enemyShots.push({x:t.x+Math.cos(t.angle)*27,y:t.y+Math.sin(t.angle)*27,
    vx:Math.cos(t.angle)*305,vy:Math.sin(t.angle)*305,life:2.6,r:7,col:'#ffc57f'});
   t.fireAt=null;t.next=run.clock+2.2+t.phase*.6;
  }else if(run.clock>=t.next&&enemyCanShoot(t.x,t.y,player,460,240)){
   t.angle=Math.atan2(py-t.y,px-t.x);t.fireAt=run.clock+.49;
  }
 }
}

const forgeTickBefore19=forgeTick09;
forgeTick09=function(dt){
 const run=forgeRun09;
 if(run?.phase13!=='shaft19')return forgeTickBefore19(dt);
 if(run.failed)return;
 const shaft=pressureShaft19, feet=player.y+player.h, center=player.x+player.w/2;
 run.clock+=dt;
 const lift=platforms.find(b=>b.shaftLift19);
 if(lift){
  const old=lift.y;
  lift.y=1300-118*(.5-.5*Math.cos(run.clock*1.6));
  if(player.on&&Math.abs(feet-old)<3&&center>lift.x&&center<lift.x+lift.w){
   player.y+=lift.y-old;
  }
 }
 if(run.clock<shaft.warning)return;
 if(!run.surgeSound19){
  run.surgeSound19=true;
  forgeSound06('steam',.11);
 }
 run.lava-=dt*(run.clock<14?57:run.clock<28?64:70);
 if(run.clock-shaft.warning>=shaft.limit)return forgeFail09('泄压超时 · 回总阀重新尝试');
 if(feet>=run.lava-3)return forgeFail09('熔渣追上来了 · 沿黄灯与格栅继续向上');
 const steam=steamColumn19(run);
 const insideVestibule=run.grilleOpen13&&center>=shaft.grille.x&&feet<=shaft.exit.y+3;
 const inSteam=!insideVestibule&&player.dash<=0&&
  overlap(player,{x:steam.x+23,y:steam.y+45,w:steam.w-46,h:steam.h-55});
 run.exposure19=inSteam?(run.exposure19||0)+dt:0;
 if(run.exposure19>.24)hurt('env');
 if(run.failed)return;
 for(const jet of shaftJets19){
  if(jet.y<run.lava&&shaftJetPhase19(run,jet)==='fire'&&
   overlap(player,{x:jet.x-17,y:jet.y-132,w:34,h:132}))hurt('env');
 }
 if(run.failed)return;
 shaftTurretsStep19(run);
 const door=shaft.grille;
 if(run.leverAt19!==null&&!run.grilleOpen13&&player.dash>0&&player.face>0&&center<door.x&&
  overlap(player,{x:door.x-13,y:door.y,w:door.w+13,h:door.h})){
  run.grilleOpen13=true;
  platforms=platforms.filter(b=>!b.shaftGrille19);
  burst(door.x+12,door.y+92,'#ffc397',24);forgeSound06('latch',.1);
 }
 if(run.grilleOpen13&&player.on&&Math.abs(feet-shaft.exit.y)<4&&center>=shaft.exit.x){
  const seconds=run.clock-shaft.warning;
  if(!forge460.pressureBest132||seconds<forge460.pressureBest132)forge460.pressureBest132=seconds;
  shaftRestore19(run);
  forgePlace460(9420,shaft.floor);
  forgeFinish09();
  forgeSay460('检修梯送你回到总阀 · 冷却已接通，西门返回中央炉厅',7);
 }
};

const forgeAfterBefore19=forgeAfter460;
forgeAfter460=function(){
 forgeAfterBefore19();
 const run=forgeRun09,lever=pressureShaft19.switch;
 if(run?.phase13!=='shaft19'||run.failed||run.leverAt19!==null)return;
 if(forgeNear460(lever.x,lever.y,96)){
  forgeTarget460={kind:'shaftLever19',label:'拉下检修连杆'};
  forgeUi460();
 }
};

const forgeInteractBefore19=forgeInteract460;
forgeInteract460=function(){
 const run=forgeRun09;
 if(run?.phase13!=='shaft19'||forgeTarget460?.kind!=='shaftLever19')return forgeInteractBefore19();
 if(run.failed||run.leverAt19!==null||!mobile05CanAct())return;
 run.leverAt19=run.clock;
 forgeTarget460=null;
 forgeSound06('latch',.12);
 burst(pressureShaft19.switch.x,pressureShaft19.switch.y-40,'#b4f3cd',16);
 forgeUi460();
};
forgeLabels460.shaftLever19='拉下检修连杆';

const forgeUiBefore19=forgeUi460;
forgeUi460=function(){
 forgeUiBefore19();
 const run=forgeRun09,shaft=pressureShaft19;
 if(run?.phase13!=='shaft19'||forgeStage09.hidden)return;
 if(run.clock<shaft.warning){
  forgeStage09.textContent='隔离闸关闭 · '+Math.ceil(shaft.warning-run.clock)+' · 往右上方爬';
  return;
 }
 const y=player.y+player.h;
 const goal=run.grilleOpen13?'进入检修梯':run.leverAt19!==null?
  '从薄栅左侧向右冲刺':y<640?'上方检修台 · 拉下连杆':y<1010?'沿检修桥向左上':
  y<=1137?'沿管道下方向右绕行':y<1515?'向左上找下层踏板':'越过管道，向右上爬';
 forgeStage09.textContent=Math.max(0,Math.ceil(shaft.limit+shaft.warning-run.clock))+' 秒 · '+goal;
};

const forgeDrawPlatformBefore19=forgeDrawPlatform10;
forgeDrawPlatform10=function(b,pal){
 if(!b.specialShortcut08)return forgeDrawPlatformBefore19(b,pal);
 const {x,y,w,h}=b, tint=b.crumble?'#dda777':'#8fdbd0';
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 forgePlate460(x,y,w,h,'#142d36',2);
 for(let xx=x+4;xx<x+w;xx+=19){
  forgeLine460([[xx,y+h-2],[xx+13,y+3]],b.crumble?'#8d6658':'#4b918f',4);
 }
 forgeLine460([[x+1,y+2],[x+w-1,y+2]],tint,3);
 forgeLine460([[x,y+h-2],[x+w,y+h-2]],'#284b55',3);
 g.restore();
};

const forgeGeometryBefore19=forgeGeometry460;
forgeGeometry460=function(){
 forgeGeometryBefore19();
 // Above the safe entrance floor, the low grate can be tried immediately.
 // The shorter steel step to its right has a clear side approach.
 forgeSolids460.push(
  {x:450,y:520,w:145,h:18,room:0,kind:'grating',specialShortcut08:true},
  {x:640,y:470,w:105,h:30,room:0,kind:'catwalk'}
 );
};

function drawShaftRoom19(q){
 if(forgeRun09?.phase13!=='shaft19'||!pressureShaft19.rooms.includes(q.id))return false;
 const {left,right}=pressureShaft19;
 g.save();g.beginPath();g.rect(left,q.f-FH460,right-left,FH460);g.clip();
 const hue=q.id===21?'#1d3039':q.id===13?'#152d35':'#243039';
 g.fillStyle=hue;g.fillRect(left,q.f-FH460,right-left,FH460);
 const edge=q.id===13?10495:9272;
 for(let j=0;j<2;j++){
  const x=edge+j*34;
  forgeLine460([[x,q.f-FH460],[x,q.f+2]],'#14232d',24);
  forgeLine460([[x-6,q.f-FH460],[x-6,q.f+2]],'#45615f',3);
  for(let y=q.f-700;y<q.f;y+=210)forgePlate460(x-15,y,30,11,'#526364',3);
 }
 for(const [x,y] of [[9440,q.f-620],[10360,q.f-410],[9730,q.f-120]]){
  const glow=g.createRadialGradient(x,y,0,x,y,115);
  glow.addColorStop(0,'#e3b8782d');glow.addColorStop(1,'#e3b87800');
  g.fillStyle=glow;g.fillRect(x-115,y-115,230,230);
  forgePlate460(x-13,y,26,8,'#aa875c',4);
 }
 g.restore();
 return true;
}

function shaftSection19(feet){
 return feet>1390?'熔渣底舱':feet>610?'泄压管廊':'顶部检修台';
}

const forgeDrawBefore19=forgeDraw460;
forgeDraw460=function(){
 const run=forgeRun09, saved=forgeCamera460;
 if(run?.phase13==='shaft19'&&run.leverAt19!==null&&!shaftReducedMotion19.matches){
  const elapsed=run.clock-run.leverAt19;
  if(elapsed<1.15){
   const focus=pressureShaft19.grille.y+76-H/scale*.32;
   forgeCamera460+=(focus-saved)*Math.sin(Math.PI*elapsed/1.15)*.68;
  }
 }
 if(run?.phase13==='shaft19'&&!shaftReducedMotion19.matches){
  const burst=Math.max(0,1-Math.abs(run.clock-pressureShaft19.warning)*2.6);
  forgeCamera460+=Math.sin(run.clock*46)*burst*5;
 }
 try{forgeDrawBefore19();}finally{forgeCamera460=saved;}
};

function drawSteamColumn19(run,visible){
 const {x,y,w,h}=steamColumn19(run);
 if(!visible(x-12,y,w+24,h))return;
 const {left,right,top,floor,grille,exit}=pressureShaft19;
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 g.beginPath();g.rect(left,top,right-left,floor+170-top);
 g.rect(grille.x,grille.y,right-30-grille.x,exit.y-grille.y);
 g.clip('evenodd');
 const fog=g.createLinearGradient(x,0,x+w,0);
 fog.addColorStop(0,'#e2f3eb00');fog.addColorStop(.16,'#bfded877');
 fog.addColorStop(.53,'#d3e9e9aa');fog.addColorStop(.87,'#c7e5e388');fog.addColorStop(1,'#e2f3eb00');
 const topFade=g.createLinearGradient(0,y,0,y+h);
 topFade.addColorStop(0,'#bfded800');topFade.addColorStop(.11,'#bfded856');topFade.addColorStop(1,'#effafa72');
 g.fillStyle=fog;g.fillRect(x,y,w,h);g.fillStyle=topFade;g.fillRect(x+18,y,w-36,h);
 g.lineCap='round';
 for(let i=0;i<16;i++){
  const f=(run.clock*(.74+i%4*.16)+i*.382)%1;
  const yy=y+h*(1-f),xx=x+24+i%5*24+Math.sin(run.clock*4+i)*11;
  g.globalAlpha=Math.sin(Math.PI*f)*.62;
  g.strokeStyle=i%2?'#f4fcff':'#bce1e2';g.lineWidth=3+i%4;
  g.beginPath();g.moveTo(xx,yy);g.bezierCurveTo(xx-33,yy-24,xx+31,yy-45,xx-4,yy-83);g.stroke();
 }
 g.globalAlpha=1;
 for(let i=0;i<18;i++){
  const f=(run.clock*(.37+i%4*.09)+i*.263)%1;
  const yy=y+h*(1-f), xx=x+13+i%6*23+Math.sin(f*10+i)*10, radius=12+f*27;
  const puff=g.createRadialGradient(xx,yy,2,xx,yy,radius);
  puff.addColorStop(0,'#eff8f54d');puff.addColorStop(1,'#d1e7e700');
  g.fillStyle=puff;g.fillRect(xx-radius,yy-radius,radius*2,radius*2);
 }
 g.restore();
}

function drawPressure19(visible){
 const run=forgeRun09,shaft=pressureShaft19;
 if(run?.phase13!=='shaft19')return;
 const {left,right,switch:lever,grille,exit}=shaft;
 const lift=platforms.find(b=>b.shaftLift19);
 if(lift&&visible(lift.x,1170,lift.w,175)){
  for(const x of [lift.x+8,lift.x+lift.w-8]){
   forgeLine460([[x,1173],[x,1330]],'#415c63',5);
   forgePlate460(x-5,lift.y+4,10,18,'#7b9e96',4);
  }
 }
 for(const b of platforms){
  if(b.gone||!b.shaftWall19||!visible(b.x,b.y,b.w,b.h))continue;
  forgePlate460(b.x,b.y,b.w,b.h,'#243944',2);
  if(b.w>b.h){
   forgeLine460([[b.x,b.y+2],[b.x+b.w,b.y+2]],'#a99878',4);
   const from=Math.max(b.x+19,b.x+19+Math.floor((cam-b.x)/38)*38);
   for(let x=from;x<b.x+b.w&&x<cam+W/scale+60;x+=38)forgeLine460([[x,b.y+13],[x+9,b.y+21]],'#675941',4);
   if(b.shaftBaffle19)forgeLine460([[b.x,b.y+b.h-4],[b.x+b.w,b.y+b.h-4]],'#132832',4);
  }else{
   forgeLine460([[b.x+4,b.y],[b.x+4,b.y+b.h]],'#6b817f',3);
   const first=b.y+Math.max(0,Math.floor((forgeCamera460-b.y)/46))*46+11;
   for(let y=first;y<b.y+b.h&&visible(b.x,y,b.w,46);y+=46){
    forgeLine460([[b.x+8,y],[b.x+b.w-4,y]],'#162b38',3);forgeDiscArt12(b.x+20,y+8,2,'#859791');
   }
  }
 }
 if(run.clock>=shaft.warning){
  const poolBottom=shaft.floor+135;
  const poolLeft=run.lava>=shaft.floor?left+505:left+30;
  if(visible(poolLeft,run.lava,right-poolLeft,poolBottom-run.lava)){
   const heat=g.createLinearGradient(0,run.lava,0,run.lava+135);
   heat.addColorStop(0,'#fff1b7');heat.addColorStop(.14,'#ec984b');heat.addColorStop(1,'#86413a');
   g.fillStyle=heat;g.beginPath();g.moveTo(poolLeft,run.lava);
   for(let x=poolLeft;x<right-30;x+=24)g.lineTo(x,run.lava+4*Math.sin(x*.035-run.clock*8));
   g.lineTo(right-30,run.lava);g.lineTo(right-30,poolBottom);g.lineTo(left+505,poolBottom);
   if(poolLeft<left+505){g.lineTo(left+505,shaft.floor);g.lineTo(poolLeft,shaft.floor);}
   g.closePath();g.fill();
  }
  drawSteamColumn19(run,visible);
 }
 for(const t of run.turrets19){
  if(!visible(t.x-42,t.y-35,84,70)||t.y>run.lava)continue;
  g.save();g.translate(t.x,t.y);
  forgePlate460(-21,-22,42,44,'#384b4f',11);
  g.rotate(t.angle);forgePlate460(-8,-9,33,18,'#ba8353',6);
  forgeDiscArt12(17,0,4,t.fireAt===null?'#eb9560':'#fff2b6');
  if(t.fireAt!==null){
   g.setLineDash([6,8]);forgeLine460([[26,0],[168,0]],'#ffcb8e9c',2);
  }
  g.restore();
 }
 for(const jet of shaftJets19){
  if(!visible(jet.x-30,jet.y-140,60,150)||jet.y>run.lava)continue;
  forgePlate460(jet.x-22,jet.y-7,44,10,'#638485',3);
  if(run.clock<shaft.warning)continue;
  const phase=shaftJetPhase19(run,jet);
  if(phase==='fire'){
   const cloud=g.createLinearGradient(0,jet.y-132,0,jet.y);
   cloud.addColorStop(0,'#e6f4ea26');cloud.addColorStop(.28,'#deeeeaa0');cloud.addColorStop(1,'#d8efeaae');
   forgePlate460(jet.x-17,jet.y-132,34,132,cloud,12);
   forgeSteam07(jet.x,jet.y,time*2.2,.92);
  }
  else if(phase==='warning')forgeDiscArt12(jet.x,jet.y-9,6,'#f6b477');
 }
 if(visible(lever.x-90,lever.y-150,470,150)){
  const armed=run.leverAt19!==null, wire=armed?'#a8ecd0':'#ad8052';
  forgeLine460([[lever.x,lever.y-53],[lever.x,252],[grille.x+14,252],[grille.x+14,grille.y-7]],'#102531',9);
  forgeLine460([[lever.x,lever.y-53],[lever.x,252],[grille.x+14,252],[grille.x+14,grille.y-7]],wire,3);
  forgePlate460(lever.x-22,lever.y-53,44,53,'#35535a',6);
  forgeLine460([[lever.x,lever.y-19],[lever.x+(armed?20:-20),lever.y-50]],wire,6);
  forgeNameplate12(lever.x,lever.y-77,'检修连杆',armed?'薄栅已卸压':'按 R 解除薄栅液压锁',wire);
 }
 if(visible(grille.x-100,grille.y-90,650,260)){
  if(!run.grilleOpen13)forgeDrawDoor460({...grille,id:'pressure-grille13'},0);
  forgeNameplate12(grille.x+20,grille.y-22,'老化薄栅',run.leverAt19===null?'检修连杆控制':'从左侧冲刺','#f2cb92');
  forgeLine460([[exit.x-33,exit.y],[exit.x-33,exit.y-123],[exit.x+39,exit.y-123],[exit.x+39,exit.y]],'#9ad5bb',6);
  for(let y=exit.y-115;y<exit.y;y+=15)forgeLine460([[exit.x-28,y],[exit.x+34,y]],'#4e8381',3);
  forgeDiscArt12(exit.x+3,exit.y-139,6,'#b6f1cc');
 }
}

