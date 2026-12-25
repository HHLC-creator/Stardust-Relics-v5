// The two-room pressure shaft has a vertical freight lift and two exits from
// its upper landing. The cabin is the same physical platform in both modes.
const forgeLiftLower13=1900,forgeLiftUpper13=1490;
const forgeRunLift132=1640,forgeEscapeLimit132=53,forgeSteamGrace132=4.5;
const forgeDispatch132={x:10624,y:1690},forgeRelease132={x:9210,y:750};
const forgeFinalDoor132={x:7410,y:1390};
const forgeShuttleHome132=10345,forgeShuttleDock132=9895,forgeShuttleY132=1690;
const forgeGallery132=[
 {x:10680,y:785,w:96,room:13},
 {x:10400,y:785,w:200,room:13},
 {x:10150,y:715,w:228,room:13,fold132:true},
 {x:9850,y:812,w:200,room:13},
 {x:9510,y:818,w:235,room:13},
 {x:9070,y:750,w:300,room:13},
 {x:8530,y:1250,w:220,room:12},
 {x:8010,y:1240,w:240,room:12},
 {x:7640,y:1290,w:200,room:12}
];
const forgeInspectionLanding13={x:10280,y:915,w:200,room:13};
const forgeExitLanding13={x:10630,y:915,w:146,room:13};
const forgePressureDecks13=[
 {x:9510,y:2040,w:244,room:21},
 {x:9740,y:1900,w:346,room:21},
 {x:10190,y:1810,w:240,room:21,extension132:true},
 {x:10480,y:1690,w:258,room:21,extension132:true},
 {x:9680,y:1390,w:285,room:13,route:'steps'},
 {x:9710,y:1255,w:230,room:13,release13:true},
 {x:9900,y:1165,w:175,room:13},
 {x:10550,y:1390,w:230,h:42,room:13,route:'rail'},
 {x:10445,y:1230,w:286,room:13},
 {x:10160,y:1060,w:616,room:13},
 forgeInspectionLanding13,
 forgeExitLanding13,
 {x:10080,y:775,w:210,room:13},
 {x:10320,y:640,w:210,room:13},
 {x:9000,y:1390,w:340,h:42,room:13},
 {x:9220,y:1220,w:395,room:13}
];
const forgePressureVents13=[
 {x:10332,y:1810,reach:111,offset:0,since:'dispatch'},
 {x:10591,y:1390,reach:105,offset:0,since:'lift'},
 {x:10554,y:1060,reach:164,offset:.9,since:'lift'},
 {x:9942,y:812,reach:107,offset:.75,since:'gallery'},
 {x:9595,y:818,reach:112,offset:2,since:'gallery'},
 {x:8730,y:1390,reach:117,offset:.25,since:'drain'},
 {x:8380,y:1390,reach:121,offset:1.1,since:'drain'},
 {x:7970,y:1390,reach:123,offset:2.05,since:'drain'},
 {x:7610,y:1390,reach:107,offset:2.55,since:'drain'}
];
const forgeSafetyGrille13={x:10654,y:825,w:22,h:90};
function forgePressureLanding13(b){
 return player.on&&Math.abs(player.y+player.h-b.y)<4&&player.x+player.w>b.x&&player.x<b.x+b.w;
}
function forgeGrilleFromRight13(){
 return player.x+player.w*.5>=forgeSafetyGrille13.x+forgeSafetyGrille13.w;
}
function forgeGrilleHint13(run){
 if(run.grilleOpen13)return '进入绿灯出口';
 const key=mobile05IsPhone()?'冲刺':stardustReadable(stardustCustom.dash||stardustKeyDefaults.dash)+' 冲刺';
 return (forgeGrilleFromRight13()?'← ':'→ ')+key+'撞栅栏';
}
const forgeSealsBefore13=forgeSeals09;
forgeSeals09=function(){
 const seals=forgeSealsBefore13();
 const a=forgeRun09;
 if(a?.kind==='escape'){
  if(!a.grilleOpen13)seals.push({...forgeSafetyGrille13,id:'pressure-grille13',gate:'safety09',routeSeal09:true});
  if(a.phase13==='drain'){
   const west=seals.find(b=>b.id==='west610');
   if(west)west.h=570;
  }
 }
 return seals;
};
const forgeViewBefore132=forgeGroupView05;
forgeGroupView05=function(id){
 return forgeRun09?.phase13==='drain'&&[12,13,21].includes(id)?[12,13,21]:forgeViewBefore132(id);
};
const forgeDrawDoorBefore13=forgeDrawDoor460;
forgeDrawDoor460=function(b,progress){
 if(b.id!=='pressure-grille13')return forgeDrawDoorBefore13(b,progress);
 forgePlate460(b.x,b.y,b.w,b.h,'#273c46',2);
 for(let y=b.y+9;y<b.y+b.h-5;y+=15)forgeLine460([[b.x+3,y+4],[b.x+b.w-3,y]],'#dba272',3);
 forgeLine460([[b.x+3,b.y],[b.x+3,b.y+b.h]],'#a37551',3);
};
const forgeGeometryBefore13=forgeGeometry460;
forgeGeometry460=function(){
 forgeGeometryBefore13();
 forgeSolids460=forgeSolids460.filter(b=>!([13,21].includes(b.room)&&(b.route09||b.room===13&&b.kind==='deck')));
 const gallery=forgeGallery132.map(b=>({...b,extension132:true}));
 for(const b of [...forgePressureDecks13,...gallery])forgeSolids460.push({h:22,kind:'grating',specialShortcut08:!b.h,gone:!!b.extension132,...b});
 forgeSolids460.push({x:forgeShuttleHome132,y:forgeShuttleY132,w:135,h:22,kind:'grating',room:21,shuttle132:true,extension132:true,gone:true,specialShortcut08:true});
 forgeSolids460.push({x:10088,y:forgeLiftLower13,w:174,h:23,kind:'grating',room:21,lift13:true,specialShortcut08:true});
 forgeVents460=forgeVents460.filter(a=>a.room!==13&&a.room!==21);
 const finds=[[9575,2040],[9660,2040],[9890,1900],[9770,1390],[9830,1255],[10010,1165],
  [10690,1390],[10620,1230],[10340,1060],[10565,1060],[9330,1220],[9460,1220]];
 let n=0;
 for(const s of forgeStars460)if(s[0]>=9000&&s[0]<10800&&s[1]>650&&s[1]<2200){
  const [x,y]=finds[n++%finds.length];s[0]=x;s[1]=y-34;
 }
};

const forgeLoadBefore13=forgeLoad460;
forgeLoad460=function(){
 const s=forgeLoadBefore13();
 if(!s)return s;
 let saved;
 try{saved=JSON.parse(localStorage.getItem(FORGE460_KEY));}catch{}
 const shortBest=saved?.pressureBest13;
 if(s.coolClear09&&Number.isFinite(shortBest)&&shortBest>0&&shortBest<=50)s.pressureBest13=shortBest;
 const longBest=saved?.pressureBest132;
 if(s.coolClear09&&Number.isFinite(longBest)&&longBest>0&&longBest<=forgeEscapeLimit132)s.pressureBest132=longBest;
 return s;
};
const forgeStartBefore13=forgeStart09;
forgeStart09=function(kind){
 if(kind!=='escape')return forgeStartBefore13(kind);
 if(forgeRun09||forge460.coolClear09||!forgeCanStartEscape12()||!forgeNear460(9400,2170,160))return false;
 if(!forgeStartBefore13(kind))return false;
 Object.assign(forgeRun09,{phase13:'dispatch',route13:null,clock:0,lava:2260});
 for(const b of platforms){
  if(b.release13||b.fold132){b.gone=false;b.releaseAt13=undefined;}
  if(b.extension132)b.gone=false;
  if(b.shuttle132)b.x=forgeShuttleHome132;
 }
 const lift=platforms.find(b=>b.lift13);
 Object.assign(lift,{y:forgeRunLift132,motion:null,dock:0,occupied:false});
 forgeFullLife11();
 forgeSafe460={x:9420,f:2170};
 forgePressureAlarm15();
 forgeSay460('隔离闸落锁 · 沿东侧踏板到调度台',3);
 forgeUi460();
 return true;
};

function forgeLiftStep13(dt,run){
 const lift=platforms.find(b=>b.lift13);
 if(!lift)return;
 const lower=run?forgeRunLift132:forgeLiftLower13;
 const riding=player.on&&Math.abs(player.y+player.h-lift.y)<4&&player.x+player.w>lift.x&&player.x<lift.x+lift.w;
 if(lift.motion){
  const m=lift.motion;
  m.elapsed=Math.min(2.4,m.elapsed+dt);
  const p=m.elapsed/2.4,oldY=lift.y;
  lift.y=m.from+(m.to-m.from)*(p*p*(3-2*p));
  if(riding)player.y+=lift.y-oldY;
  if(p===1){
   lift.motion=null;
   lift.dock=0;
   lift.occupied=riding;
   if(run?.phase13==='board'&&lift.y===forgeLiftUpper13){
    run.phase13='cross';
    run.liftAt13=run.clock;
    forgeSound06('latch',.055);
   }
  }
  return;
 }
 if(riding&&!lift.occupied){
  lift.dock+=dt;
  if(lift.dock>=.45&&(!run||run.clock>=3)){
   lift.motion={from:lift.y,to:lift.y===lower?forgeLiftUpper13:lower,elapsed:0};
   if(run?.phase13==='haul'&&lift.y===lower)run.phase13='board';
   lift.occupied=true;
   forgeSound06('latch',.055);
  }
 }else if(!riding){
  lift.dock=0;
  lift.occupied=false;
  // Recall an empty cabin if the player missed the upper landing.
  if(lift.y===forgeLiftUpper13&&player.x>9000&&player.x<10800&&player.y+player.h>lower-30){
   lift.motion={from:lift.y,to:lower,elapsed:0};
  }
 }
}

function forgeShuttleStep132(dt,run){
 const b=platforms.find(p=>p.shuttle132);
 if(!b)return;
 const aboard=forgePressureLanding13(b);
 if(aboard&&!run.shuttleAt132)run.shuttleAt132=run.clock;
 if(!run.shuttleAt132)return;
 const t=Math.min(1,(run.clock-run.shuttleAt132)/3.6);
 const next=forgeShuttleHome132+(forgeShuttleDock132-forgeShuttleHome132)*(t*t*(3-2*t));
 const dx=next-b.x;
 b.x=next;
 if(aboard)player.x+=dx;
 if(t===1&&!run.shuttleDocked15){
  run.shuttleDocked15=true;
  forgeSound06('latch',.05);
 }
 // After a missed transfer, return the empty shuttle to its marked dock.
 if(t===1&&!aboard&&player.x>=10480&&player.y+player.h>1640){
  run.shuttleAt132=null;
  run.shuttleDocked15=false;
  b.x=forgeShuttleHome132;
 }
}

const forgeTickBefore13=forgeTick09;
forgeTick09=function(dt){
 const run=forgeRun09?.kind==='escape'?forgeRun09:null;
 if(!run){
  for(const b of platforms){
   if(b.releaseAt13!==undefined){b.gone=false;b.releaseAt13=undefined;}
   if(b.extension132)b.gone=true;
  }
  forgeLiftStep13(dt,null);return forgeTickBefore13(dt);
 }
 if(run.failed)return;
 run.clock+=dt;
 if(run.phase13==='haul'||(run.shuttleAt132&&!run.shuttleDocked15))forgeShuttleStep132(dt,run);
 if(run.phase13==='haul'||run.phase13==='board'||run.liftAt13)forgeLiftStep13(dt,run);
 if(run.clock<=3)return;
 const feet=player.y+player.h;
 const draining=run.phase13==='drain';
 const speed=run.phase13==='dispatch'?31:run.phase13==='haul'||run.phase13==='board'?49:run.phase13==='gallery'?38:54;
 // Opening the sluice drains the shaft, but sends a pressure wave through
 // the connected pump room. The west door is at that room's far end.
 run.lava=draining?Math.min(2230,run.lava+dt*470):run.lava-dt*speed;
 if(run.clock>=forgeEscapeLimit132)return forgeFail09('时间用尽 · 可在手轮旁重试');
 if(player.x>=9000&&feet>=run.lava-4)return forgeFail09('熔渣淹过了脚下 · 继续向上撤离');
 if(draining&&forgeSteamStep22(run,dt))
  return forgeFail09('蒸汽追上来了 · 别停，沿泵房一路往左冲');
 if(run.phase13==='cross'&&player.on){
  const landing=forgePressureDecks13.find(b=>b.route&&Math.abs(feet-b.y)<3&&player.x+player.w*.5>b.x&&player.x+player.w*.5<b.x+b.w);
  if(landing){run.route13=landing.route;run.phase13='climb';}
 }
 for(const b of platforms){
  if(!b.release13&&!(b.fold132&&run.phase13==='gallery'))continue;
  if(b.releaseAt13===undefined&&forgePressureLanding13(b)){
   b.releaseAt13=run.clock+(b.fold132?.9:1.35);
   forgeSound06('latch',.055);
  }
  if(b.releaseAt13!==undefined&&run.clock>=b.releaseAt13)b.gone=true;
 }
 for(const v of forgePressureVents13){
  if(forgePressureJet13(run,v)==='fire'&&overlap(player,{x:v.x-21,y:v.y-v.reach,w:42,h:v.reach}))hurt('env');
 }
 // A player can jump to the exit landing from below and approach the
 // grate from its far side. Either landing is valid after riding the lift.
 if(run.liftAt13&&['cross','climb'].includes(run.phase13)&&(forgePressureLanding13(forgeInspectionLanding13)||forgePressureLanding13(forgeExitLanding13)))run.phase13='exit';
 const grille=forgeSafetyGrille13;
 const fromRight=forgeGrilleFromRight13();
 const towardGrille=fromRight?player.face<0:player.face>0;
 if(run.phase13==='exit'&&!run.grilleOpen13&&player.dash>0&&towardGrille&&overlap(player,{...grille,x:grille.x-20,w:grille.w+40})){
  run.grilleOpen13=true;
  // The narrow exit landing is safe. Stop the reverse dash at impact so
  // it does not carry the player back over the gap into the overflow.
  if(fromRight){player.dash=0;player.vx=0;}
  forgeApplyDoors460();
  burst(grille.x,grille.y+44,'#efb57c',22);
  forgeSound06('latch',.10);
 }
 if(run.phase13==='exit'&&run.grilleOpen13&&forgePressureLanding13(forgeExitLanding13)&&player.x>=10705){
  run.phase13='gallery';
  run.galleryAt132=run.clock;
  forgeSound06('steam',.08);
 }
 if(draining&&forgeNear460(forgeFinalDoor132.x,forgeFinalDoor132.y,65)){
  const seconds=run.clock-3;
  const improved=!forge460.pressureBest132||seconds<forge460.pressureBest132;
  if(improved)forge460.pressureBest132=seconds;
  forgeFinish09();
  forgeSay460('泄压完成 · '+seconds.toFixed(2)+' 秒'+(improved?' · 最快纪录':''),6);
 }
};
function forgePressureJet13(run,vent){
 const start=vent.since==='drain'?run?.drainAt132:vent.since==='gallery'?run?.galleryAt132:vent.since==='lift'?run?.liftAt13:run&&3;
 if(!start||run.clock<start)return 'idle';
 const t=(run.clock-start+vent.offset)%4;
 if(t>=.6&&t<1.2)return 'warn';
 return t>=1.2&&t<1.78?'fire':'idle';
}
function forgePressureFront132(run){
 return 9170-Math.max(0,run.clock-run.drainAt132-forgeSteamGrace132)*163;
}

forgeLabels460.pressureDispatch132='给货台与货梯通电';
forgeLabels460.pressureRelease132='拉开排压阀';
const forgeAfterBefore13=forgeAfter460;
forgeAfter460=function(){
 forgeAfterBefore13();
 const run=forgeRun09;
 if(run?.kind==='escape'&&!run.failed){
  if(run.phase13==='dispatch'&&forgeNear460(forgeDispatch132.x,forgeDispatch132.y,62))forgeTarget460={kind:'pressureDispatch132'};
  if(run.phase13==='gallery'&&forgeNear460(forgeRelease132.x,forgeRelease132.y,62))forgeTarget460={kind:'pressureRelease132'};
  forgeUi460();
 }
};
const forgeInteractBefore13=forgeInteract460;
forgeInteract460=function(){
 if(forgeRun09?.kind==='escape'&&!forgeRun09.failed&&!tutorialOpen455&&!window.stardustSettingsPaused&&!portraitPaused&&playing){
  const run=forgeRun09;
  if(run.phase13==='dispatch'&&forgeTarget460?.kind==='pressureDispatch132'){
   run.phase13='haul';
   forgeTarget460=null;
   forgeSound06('latch',.075);
   forgeUi460();
   return;
  }
  if(run.phase13==='gallery'&&forgeTarget460?.kind==='pressureRelease132'){
   run.phase13='drain';
   run.drainAt132=run.clock;
   forgeTarget460=null;
   forgeApplyDoors460();
   forgeSound06('steam',.09);
   forgeUi460();
   return;
  }
 }
 forgeInteractBefore13();
};

const forgeUiBefore13=forgeUi460;
forgeUi460=function(){
 forgeUiBefore13();
 const a=forgeRun09;
 if(a?.kind!=='escape'||forgeStage09.hidden)return;
 if(a.clock<3){forgeStage09.textContent='隔离闸落锁 '+Math.ceil(3-a.clock)+' · 往右上行';return;}
 const galleryPrompt=player.x>=10678&&player.y+player.h>795?'跳上头顶踏板，再向左':'沿上层向左拉排压阀';
 const drainPrompt=player.x<9000?'← 跑到泵房西门':'从左侧下落 · 穿过泵房';
 const prompt=a.phase13==='dispatch'?'右上给货梯通电':a.phase13==='haul'?(a.shuttleDocked15?'右侧换乘竖井货梯':'搭横移货台，或跳上竖井货梯'):a.phase13==='board'?'货梯上升 · 准备离开':a.phase13==='cross'?'左侧踏板 / 右侧断轨':a.phase13==='climb'?'上到栅栏这一层':a.phase13==='gallery'?galleryPrompt:a.phase13==='drain'?drainPrompt:forgeGrilleHint13(a);
 forgeStage09.textContent=Math.max(0,Math.ceil(forgeEscapeLimit132-a.clock))+' 秒 · '+prompt;
};

const forgeDrawFeedbackBefore13=forgeDrawCombatFeedback05;
forgeDrawCombatFeedback05=function(visible){
 forgeDrawFeedbackBefore13(visible);
 if(forgeRun09?.phase13==='shaft19')return;
 const lift=platforms.find(b=>b.lift13);
 if(lift&&visible(lift.x-36,forgeLiftUpper13-110,246,570)){
  const {x,y,w}=lift;
  const moving=!!lift.motion;
  forgeLine460([[x+22,1404],[x+22,y-58]],'#57676a',4);
  forgeLine460([[x+w-22,1404],[x+w-22,y-58]],'#57676a',4);
  forgeLine460([[x+9,y-5],[x+9,y-58],[x+w-9,y-58],[x+w-9,y-5]],'#977d59',6);
  for(let xx=x+12;xx<x+w-12;xx+=21)forgeLine460([[xx,y+5],[xx+10,y+16]],'#e0b668',4);
  if(!moving&&y===forgeLiftLower13)forgeNameplate12(x+w/2,y-80,'检修货梯','站稳即可启动');
 }
 const run=forgeRun09?.kind==='escape'?forgeRun09:null;
 if(run?.phase13==='drain'){
  forgeSteamDraw22(run);
  if(visible(7410,1265,100,135)){
   forgeLine460([[7383,1389],[7383,1300],[7457,1300],[7457,1389]],'#b1d9b0',6);
   forgeNameplate12(7420,1278,'泵房安全出口','','#b9e4cb');
  }
 }
 const shuttle=platforms.find(b=>b.shuttle132);
 if(shuttle&&!shuttle.gone&&visible(9875,1648,614,73)){
  forgeLine460([[9885,shuttle.y+24],[10483,shuttle.y+24]],'#324a55',8);
  for(const dx of [17,116])forgeDiscArt12(shuttle.x+dx,shuttle.y+22,8,'#314651','#a1916d',2);
  if(run?.phase13==='haul'&&!run.shuttleAt132)forgeNameplate12(shuttle.x+67,shuttle.y-56,'横移货台','绕过喷口的换乘路线');
 }
 if(run)for(const [point,name,active] of [[forgeDispatch132,'货梯调度台',run.phase13==='dispatch'],[forgeRelease132,'排压阀',run.phase13==='gallery']]){
  if(!visible(point.x-55,point.y-95,110,95))continue;
  forgePlate460(point.x-20,point.y-57,40,57,'#2e4952',5);
  forgeLine460([[point.x,point.y-33],[point.x+13,point.y-55]],'#beaa7a',6);
  forgeDiscArt12(point.x+13,point.y-55,5,active?'#ffe1a0':'#81918a');
  if(active)forgeNameplate12(point.x,point.y-78,name,'');
 }
 for(const v of forgePressureVents13)if((run||v.since==='lift')&&visible(v.x-55,v.y-v.reach,110,v.reach)){
  const state=forgePressureJet13(run,v);
  forgePlate460(v.x-30,v.y-9,60,9,'#86938b',2);
  for(let dx=-19;dx<=19;dx+=9)forgeLine460([[v.x+dx,v.y-8],[v.x+dx,v.y-4]],'#243b42',2);
  forgeDiscArt12(v.x+39,v.y-16,6,state==='warn'?'#ffc170':state==='fire'?'#ff875b':'#52766d');
  if(state==='warn')forgeLine460([[v.x,v.y-12],[v.x,v.y-28]],'#ffcc83',6);
  if(state==='fire'){
   g.save();g.globalAlpha=.68;
   forgeLine460([[v.x,v.y-13],[v.x-4,v.y-v.reach*.5],[v.x+3,v.y-v.reach+17]],'#d9efe1',34);
   g.restore();
  }
 }
 if(visible(10630,785,144,130)){
  const ready=run?.grilleOpen13||(!run&&forge460.coolClear09);
  forgeLine460([[10705,910],[10705,831],[10767,831],[10767,910]],ready?'#b4e6b9':'#617a78',5);
  if(run||forge460.coolClear09)forgeNameplate12(10712,794,'检修出口',run?.phase13==='exit'?forgeGrilleHint13(run):'','#bfdfc6');
 }
 if(run?.phase13==='cross'){
  if(visible(9680,1310,286,90))forgeNameplate12(9815,1355,'踏板路线','留意松动踏板','#badccf');
  if(visible(10550,1310,250,90))forgeNameplate12(10675,1355,'断轨路线','空中冲刺 · 留意喷汽','#ffe0a4');
 }
 for(const grate of platforms)if(run&&(grate.release13||grate.fold132)&&!grate.gone&&visible(grate.x,grate.y-25,grate.w,60)){
  const warm=grate.releaseAt13!==undefined;
  for(const dx of [18,grate.w-18]){
   forgeDiscArt12(grate.x+dx,grate.y+11,5,warm&&Math.floor(run.clock*13)%2?'#ff8a54':'#b99466');
  }
  if(warm)forgeNameplate12(grate.x+grate.w/2,grate.y-23,'踏板松脱','');
 }
};

// Physical sources distinguish machinery, hazards and foreground interactions.
const forgeGeometryRead12=forgeGeometry460;
forgeGeometry460=function(){forgeGeometryRead12();
 for(const a of forgeLava460){const q=forgeRooms460[a.room];a.y=q.f+24;a.h=190;}
};
function forgeNameplate12(x,y,title,subtitle,color='#f1c78a'){
 g.save();g.font='600 12px system-ui';g.textAlign='center';
 const w=Math.max(110,g.measureText(title).width+24);forgePlate460(x-w/2,y-16,w,23,'#101f28e6',5);g.fillStyle=color;g.fillText(title,x,y);
 if(subtitle){g.font='11px system-ui';g.fillStyle='#c7cfbf';g.fillText(subtitle,x,y+22);}g.restore();
}
function forgeDrawLava12(a){
 g.save();
 // 暖雾上浮光晕
 const glow=g.createRadialGradient(a.x+a.w*.5,a.y+12,10,a.x+a.w*.5,a.y+12,Math.max(120,a.w*.75));
 glow.addColorStop(0,'rgba(255,172,72,.38)');glow.addColorStop(.55,'rgba(235,108,44,.14)');glow.addColorStop(1,'rgba(235,100,40,0)');
 g.fillStyle=glow;g.fillRect(a.x-80,a.y-95,a.w+160,210);
 // 深层熔浆池体（平滑金属质感梯度）
 const z=g.createLinearGradient(0,a.y,0,a.y+a.h);
 z.addColorStop(0,'#fff0a6');z.addColorStop(.08,'#ffba4a');z.addColorStop(.28,'#e56c32');z.addColorStop(.68,'#91342a');z.addColorStop(1,'#47191a');
 g.fillStyle=z;
 g.beginPath();g.moveTo(a.x,a.y+a.h);g.lineTo(a.x,a.y);
 const segs=Math.max(6,Math.round(a.w/38));
 for(let i=0;i<=segs;i++){
  const px=a.x+i*(a.w/segs),py=a.y+Math.sin(time*2.6+i*1.35)*2.6+Math.cos(time*1.7+i*.8)*1.2;
  if(i===0)g.lineTo(px,py);else{
   const mx=a.x+(i-.5)*(a.w/segs),my=a.y+Math.sin(time*2.6+(i-.5)*1.35)*2.6;
   g.quadraticCurveTo(mx,my-2,px,py);
  }
 }
 g.lineTo(a.x+a.w,a.y+a.h);g.closePath();g.fill();
 // 高亮液面熔纹 + 缓升气泡
 g.strokeStyle='rgba(255,244,186,.82)';g.lineWidth=2.6;g.beginPath();
 for(let i=0;i<=segs;i++){
  const px=a.x+i*(a.w/segs),py=a.y+1.5+Math.sin(time*2.6+i*1.35)*2.4;
  i?g.lineTo(px,py):g.moveTo(px,py);
 }
 g.stroke();
 for(let i=0;i<5;i++){
  const p=(time*.36+i*.21)%1,bx=a.x+24+((i*67)%Math.max(26,a.w-48)),by=a.y+14+p*52;
  g.globalAlpha=(1-p)*.72;g.fillStyle='#ffe28a';
  g.beginPath();g.ellipse(bx,by,5+Math.sin(p*Math.PI)*4,2.2,0,0,Math.PI*2);g.fill();
 }
 g.globalAlpha=1;
 // 两侧厚重铆钉铸铁槽沿护坎（替代旧版细线与方小块）
 for(const side of [-1,1]){
  const ex=side<0?a.x-10:a.x+a.w-12;
  const rim=g.createLinearGradient(ex,a.y-24,ex+22,a.y+28);
  rim.addColorStop(0,'#5c6d73');rim.addColorStop(.5,'#2e3f48');rim.addColorStop(1,'#18242c');
  forgePlate460(ex,a.y-24,22,52,rim,3);
  forgePlate460(ex+2,a.y-23,18,3,'#c8a66e',1);
  g.fillStyle='#b8a47c';g.beginPath();g.arc(ex+11,a.y-12,2.1,0,Math.PI*2);g.arc(ex+11,a.y+12,2.1,0,Math.PI*2);g.fill();
 }
 g.restore();
}
function forgeDrawVent12(a){
 const s=forgeHazardPhase460(a);g.save();
 // 贴地影 + 弯头蒸汽管
 g.fillStyle='rgba(8,14,20,.42)';g.beginPath();g.ellipse(a.x,a.y+2,36,4.5,0,0,Math.PI*2);g.fill();
 forgeLine460([[a.x+34,a.y+24],[a.x+34,a.y-30],[a.x+14,a.y-30],[a.x+14,a.y-12]],'#182b34',14);
 forgeLine460([[a.x+34,a.y+20],[a.x+34,a.y-30],[a.x+14,a.y-30]],'#5f777c',5);
 forgeLine460([[a.x+32,a.y+18],[a.x+32,a.y-31],[a.x+14,a.y-31]],'#9bb0ac',1.4);
 // 铸铁阶梯喷口底座
 const body=g.createLinearGradient(a.x-30,a.y-16,a.x+30,a.y);
 body.addColorStop(0,'#5d737a');body.addColorStop(.45,'#314650');body.addColorStop(1,'#192a33');
 forgePlate460(a.x-30,a.y-14,60,14,body,4);
 forgePlate460(a.x-26,a.y-13,52,3,'#c8b58d',1);
 for(let i=-2;i<=2;i++)forgePlate460(a.x+i*9-2,a.y-10,4,7,'#0d1e26',1);
 for(const dx of [-24,24]){g.fillStyle='#cbb68a';g.beginPath();g.arc(a.x+dx,a.y-6,1.9,0,Math.PI*2);g.fill();}
 // 圆形黄铜压力表（带红区弧）
 g.fillStyle='#12232c';g.beginPath();g.arc(a.x+34,a.y-40,13,0,Math.PI*2);g.fill();
 g.strokeStyle='#a48e66';g.lineWidth=2.6;g.stroke();
 g.fillStyle='#243840';g.beginPath();g.arc(a.x+34,a.y-40,9.5,0,Math.PI*2);g.fill();
 g.strokeStyle='#e08952';g.lineWidth=2.2;g.beginPath();g.arc(a.x+34,a.y-40,7.5,-0.5,0.65);g.stroke();
 const ang=-2.4+(s.warn?(s.t-2.3)/.9:s.hit?1:.15)*3;
 forgeLine460([[a.x+34,a.y-40],[a.x+34+Math.cos(ang)*7.5,a.y-40+Math.sin(ang)*7.5]],s.warn||s.hit?'#ffc470':'#a3cfc4',2);
 g.fillStyle='#d8c294';g.beginPath();g.arc(a.x+34,a.y-40,2,0,Math.PI*2);g.fill();
 if(s.warn){
  const k=(s.t-2.3)/.9;forgeLine460([[a.x-22,a.y-2],[a.x+22,a.y-2]],'#ffbe68',4);
  for(let i=0;i<3;i++){g.globalAlpha=.32+k*.28;g.fillStyle='#efe3ca';g.beginPath();g.arc(a.x-12+i*12,a.y-20-k*16,4+k*4,0,Math.PI*2);g.fill();}
 }
 if(s.hit){
  g.globalAlpha=1;const z=g.createLinearGradient(0,a.y-155,0,a.y);z.addColorStop(0,'#f4e9cd0a');z.addColorStop(.2,'#efebd277');z.addColorStop(1,'#fff3dedd');
  forgePlate460(a.x-22,a.y-155,44,151,z,12);
  for(let i=0;i<7;i++){const k=(time*3+i/7)%1;g.globalAlpha=(1-k)*.6;g.fillStyle='#fcf1d8';g.beginPath();g.ellipse(a.x+Math.sin(i*2+time*8)*8,a.y-18-k*132,12+10*k,7+9*k,0,0,7);g.fill();}
 }
 g.restore();
}
const forgeDoorRead12=forgeDrawDoor460;
forgeDrawDoor460=function(b,progress){
 if(!b.inspection12)return forgeDoorRead12(b,progress);
 const {x,y,w,h}=b,hh=h*(1-progress),open=b.powerHatch78?(typeof forgeAct2HatchOpen78==='function'?forgeAct2HatchOpen78():!!forge460.power):!!forge460.inspection12;
 g.save();
 // 井口两侧重型铸铁锁座
 for(const edge of [x-16,x+w]){
  const hs=g.createLinearGradient(edge,y-10,edge+16,y+44);
  hs.addColorStop(0,'#546b73');hs.addColorStop(.5,'#2c3f49');hs.addColorStop(1,'#182730');
  forgePlate460(edge,y-8,16,50,hs,3);
  forgeLine460([[edge+2,y-6],[edge+14,y-6]],'#c9b385',2);
  g.fillStyle='#b8a47c';g.beginPath();g.arc(edge+8,y+8,2,0,Math.PI*2);g.arc(edge+8,y+30,2,0,Math.PI*2);g.fill();
 }
 if(hh>2){
  const lid=g.createLinearGradient(0,y,0,y+hh);
  lid.addColorStop(0,'#63797f');lid.addColorStop(.22,'#3c525c');lid.addColorStop(1,'#1d2e38');
  forgePlate460(x,y,w,hh,lid,2);
  forgeLine460([[x+1,y+1.5],[x+w-1,y+1.5]],'#e8cf9b',2.5);
  if(hh>12){
   // 铆钉肋条 + 居中铜徽锁扣
   for(let xx=x+24;xx<x+w-20;xx+=38){
    forgeLine460([[xx,y+5],[xx,y+Math.min(hh-4,26)]],'#20333d',3);
    forgeLine460([[xx+2,y+5],[xx+2,y+Math.min(hh-4,26)]],'#78909444',1.2);
   }
   const cx=x+w*.5;
   forgePlate460(cx-34,y+6,68,Math.min(hh-10,20),'#1a2b34',4);
   g.strokeStyle=open?'#9fe3c4':'#cfa56a';g.lineWidth=1.5;g.beginPath();g.roundRect(cx-34,y+6,68,Math.min(hh-10,20),4);g.stroke();
   g.fillStyle=open?'#9fe3c4':'#f0be74';g.beginPath();g.arc(cx,y+Math.min(hh*.5,16),3.6,0,Math.PI*2);g.fill();
  }
 }
 // 井口左侧圆形状态灯
 g.fillStyle='#16262f';g.beginPath();g.arc(x-8,y-20,6.5,0,Math.PI*2);g.fill();
 g.strokeStyle='#8e8065';g.lineWidth=1.6;g.stroke();
 g.fillStyle=open?'#9fe3c4':'#e6a862';g.beginPath();g.arc(x-8,y-20,3.5,0,Math.PI*2);g.fill();
 g.restore();
};
function forgeDrawControl12(kind,id,dx){
 const point=kind==='chain'?forgeDrivePoint12:forgePoint460(id,dx),{x,y}=point;
 if(x+260<cam||x-260>cam+W/scale||y<forgeCamera460-60||y-230>forgeCamera460+H/scale)return;
 if(kind==='travel'){forgeDrawBoarding12(x,y);return;}
 g.save();g.translate(x,y);
 const active=kind==='chain'?forge460.chain:kind==='wheel'?forge460.wheel:forge460.power;
 // 贴地接触影 + 重型铸铁坡面底座
 g.fillStyle='rgba(7,13,20,.46)';g.beginPath();g.ellipse(0,2,68,5.5,0,0,Math.PI*2);g.fill();
 const base=g.createLinearGradient(-64,-12,64,0);
 base.addColorStop(0,'#4f666f');base.addColorStop(.5,'#2a3e48');base.addColorStop(1,'#172730');
 forgePlate460(-64,-12,128,12,base,3);forgeLine460([[-62,-11],[62,-11]],'#dec594',2.4);
 if(kind==='chain'){
  // 传动总轴 · 离合机座（拉丝钢主轴 + 铜齿离合箱 + 压力表 + 压杆）
  forgeLine460([[-84,-52],[84,-52]],'#182b34',22);
  forgeLine460([[-82,-52],[82,-52]],'#4b626b',14);
  forgeLine460([[-80,-56],[80,-56]],'#9eb4b0',2);
  for(const xx of [-70,70]){
   const pil=g.createLinearGradient(xx-10,-72,xx+10,0);pil.addColorStop(0,'#5d747c');pil.addColorStop(1,'#1e323c');
   forgePlate460(xx-10,-72,20,62,pil,4);forgePlate460(xx-9,-71,18,3,'#cbb992',1);
  }
  const box=g.createLinearGradient(-40,-88,40,-12);box.addColorStop(0,'#455d66');box.addColorStop(.55,'#253a44');box.addColorStop(1,'#16262f');
  forgePlate460(-40,-88,80,76,box,8);g.strokeStyle='#88968a66';g.lineWidth=1.8;g.beginPath();g.roundRect(-39,-87,78,74,7);g.stroke();
  forgeGear460(0,-50,29,active);
  // 右侧拉杆底座与黄铜球头压杆
  forgePlate460(38,-46,24,35,'#354d57',4);
  forgeLine460([[50,-36],[50+(active?16:-14),-68]],'#d8b678',5);
  g.fillStyle=active?'#a9f0c2':forge460.driveClear09?'#ffd17f':'#a0684c';
  g.beginPath();g.arc(50+(active?16:-14),-72,6.2,0,Math.PI*2);g.fill();
  g.strokeStyle='#243640';g.lineWidth=1.6;g.stroke();
  forgeNameplate12(0,-118,'传动总轴 · 离合控制',active?'已咬合':forge460.driveClear09?'R 压下手柄':'清理占据机械后操作');
 }else if(kind==='wheel'){
  // 冷却总阀 · 泄压手轮 + 右侧可视化「调压芯圆形插槽」
  const reg=!!forge460.regulator12;
  forgeLine460([[-52,-12],[-52,-78],[0,-78],[0,-48]],'#1d353d',22);
  forgeLine460([[-52,-12],[-52,-78],[0,-78],[0,-48]],'#4f7d7f',14);
  forgeLine460([[-55,-14],[-55,-80],[-2,-80]],'#9ac8be',2.2);
  const vBox=g.createLinearGradient(-28,-84,28,-12);vBox.addColorStop(0,'#44676e');vBox.addColorStop(1,'#1c343d');
  forgePlate460(-28,-84,56,72,vBox,7);
  forgeGear460(0,-52,34,active);
  // 调压芯插槽底座（未领调压芯时明显空槽闪烁，领完后实心黄铜芯嵌入亮青绿灯）
  forgePlate460(32,-68,36,56,'#243a42',6);
  g.strokeStyle='#7a9694';g.lineWidth=1.6;g.beginPath();g.roundRect(33,-67,34,54,5);g.stroke();
  g.fillStyle='#0e1f26';g.beginPath();g.arc(50,-44,12,0,Math.PI*2);g.fill();
  if(!reg){
   const pulse=.45+.45*Math.sin(time*4.2);
   g.strokeStyle=`rgba(245,190,104,${pulse.toFixed(2)})`;g.lineWidth=2.4;g.setLineDash([4,3]);
   g.beginPath();g.arc(50,-44,11.5,0,Math.PI*2);g.stroke();g.setLineDash([]);
   g.fillStyle='#e8b66c';g.font='600 9.5px system-ui';g.textAlign='center';g.fillText('缺芯',50,-22);
  }else{
   const core=g.createRadialGradient(47,-47,2,50,-44,11);core.addColorStop(0,'#fff0b8');core.addColorStop(.55,'#d9ad68');core.addColorStop(1,'#7d5a34');
   g.fillStyle=core;g.beginPath();g.arc(50,-44,9.5,0,Math.PI*2);g.fill();
   g.fillStyle='#9ff0d6';g.beginPath();g.arc(50,-22,3.4,0,Math.PI*2);g.fill();
  }
  forgeNameplate12(0,-118,'冷却总阀 · 泄压手轮',forgeRun09?.kind==='escape'?'隔离闸已落锁':active?'冷却稳定':reg?'调压芯已就位 · R 泄压':'缺少调压芯 · 西侧工匠街寻备件','#b8dcd1');
 }else{
  // 中央炉 · 点火控制台（双压力表 + 三路信号灯 + 重型黄铜点火闸杆）
  const desk=g.createLinearGradient(-54,-82,54,-12);desk.addColorStop(0,'#4a6069');desk.addColorStop(.5,'#283d47');desk.addColorStop(1,'#162630');
  forgePlate460(-54,-80,108,68,desk,8);
  g.strokeStyle='#96846888';g.lineWidth=1.8;g.beginPath();g.roundRect(-53,-79,106,66,7);g.stroke();
  forgePlate460(-44,-70,88,32,'#10212b',5);
  const cols=[forge460.chain?'#f5c676':'#5b4c42',forge460.wheel?'#8ce8d2':'#5b4c42',active?'#ffe8a6':'#5b4c42'];
  for(let i=0;i<3;i++){
   const lx=-28+i*28,ly=-54;
   g.fillStyle='#1b2d36';g.beginPath();g.arc(lx,ly,8,0,Math.PI*2);g.fill();
   g.fillStyle=cols[i];g.beginPath();g.arc(lx,ly,5,0,Math.PI*2);g.fill();
  }
  forgeLine460([[22,-22],[active?40:10,-48]],'#e4c287',5.2);
  g.fillStyle=active?'#fff0b8':'#d9b372';g.beginPath();g.arc(active?40:10,-50,5.8,0,Math.PI*2);g.fill();
  forgeNameplate12(0,-108,'中央炉 · 点火控制',active?'炉火稳定运行中':(forge460.chain&&forge460.wheel?'两路就绪 · R 点火':'需接通传动与冷却'));
 }
 g.restore();
}
const forgeFeedbackRead12=forgeDrawCombatFeedback05;
forgeDrawCombatFeedback05=function(visible){forgeFeedbackRead12(visible);
 const a=forgeRegulatorPoint12;if(visible(a.x-120,a.y-210,240,230)){
  const got=!!forge460.regulator12;
  g.save();g.translate(a.x,a.y);
  // 贴地影 + 工坊鹅颈暖灯（灯臂置右避让左侧猫道）
  g.fillStyle='rgba(7,13,20,.46)';g.beginPath();g.ellipse(0,2,64,5,0,0,Math.PI*2);g.fill();
  forgeLine460([[44,-66],[44,-132],[12,-142],[0,-134]],'#5c6c6e',4.5);
  g.fillStyle='#4a3d31';g.beginPath();g.moveTo(-14,-126);g.lineTo(14,-126);g.lineTo(6,-137);g.lineTo(-6,-137);g.closePath();g.fill();
  if(!got){
   const lg=g.createRadialGradient(0,-84,6,0,-84,78);
   lg.addColorStop(0,'rgba(255,224,148,.46)');lg.addColorStop(.55,'rgba(240,180,96,.16)');lg.addColorStop(1,'rgba(240,170,80,0)');
   g.fillStyle=lg;g.beginPath();g.arc(0,-84,78,0,Math.PI*2);g.fill();
  }
  // 铸铁腿 + 实木黄铜工作台面
  const leg=g.createLinearGradient(-54,-72,54,0);leg.addColorStop(0,'#4b616a');leg.addColorStop(1,'#1b2d36');
  forgePlate460(-52,-68,14,68,leg,3);forgePlate460(38,-68,14,68,leg,3);
  forgePlate460(-40,-34,80,10,'#243842',2);
  const top=g.createLinearGradient(0,-82,0,-64);top.addColorStop(0,'#8c6b4a');top.addColorStop(1,'#4d3826');
  forgePlate460(-60,-80,120,16,top,4);forgeLine460([[-58,-79],[58,-79]],'#dcb984',2);
  // 凹槽托座 + 精密黄铜调压芯本体
  forgePlate460(-28,-86,56,8,'#2c414a',3);
  if(!got){
   const bob=Math.sin(time*2.6)*1.8;
   const cg=g.createRadialGradient(-4,-104+bob,2,0,-100+bob,18);
   cg.addColorStop(0,'#fff3c2');cg.addColorStop(.52,'#e2b368');cg.addColorStop(1,'#7d5a34');
   forgeLine460([[-24,-100+bob],[24,-100+bob]],'#8fbab2',7);
   g.fillStyle=cg;g.beginPath();g.arc(0,-100+bob,16,0,Math.PI*2);g.fill();
   g.strokeStyle='#35271d';g.lineWidth=2.4;g.stroke();
   g.fillStyle='#162c35';g.beginPath();g.arc(0,-100+bob,8,0,Math.PI*2);g.fill();
   g.fillStyle='#9ff0d6';g.beginPath();g.arc(0,-100+bob,3.4,0,Math.PI*2);g.fill();
  }else{
   forgePlate460(-18,-92,36,6,'#182c34',2);
   g.strokeStyle='#9be0ba';g.lineWidth=2.6;g.beginPath();g.moveTo(-8,-102);g.lineTo(-2,-96);g.lineTo(10,-110);g.stroke();
  }
  forgeNameplate12(22,-196,'工匠街 · 调压器工位',got?'调压芯已领取':'R 领取精密调压芯','#beded0');g.restore();
 }
};
// The decorative city's crane carries a curved hook, not a bright fake ledge.
forgeCrane07=function(x,y,t,run){g.save();g.translate(x,y);
 forgeLine460([[0,120],[0,0],[310,0]],'#344c58',9);forgeLine460([[0,35],[65,0]],'#52646a',4);
 const k=run?Math.sin(t*.23)*100:0;forgePlate460(145+k,-8,50,17,'#3a5059',4);const len=50+(run?Math.sin(t*.5)*18:0);
 forgeLine460([[170+k,8],[170+k,len]],'#77817b',2);g.strokeStyle='#86948a';g.lineWidth=4;g.beginPath();g.arc(170+k,len+10,11,-Math.PI/2,Math.PI*.85);g.stroke();g.restore();
};
let forgeRide12=null,forgeRideTimer12=0;
const forgeRidePanel12=document.createElement('section');forgeRidePanel12.id='forgeRide12';forgeRidePanel12.hidden=true;forgeRidePanel12.setAttribute('role','dialog');forgeRidePanel12.setAttribute('aria-modal','true');forgeRidePanel12.innerHTML='<article><small>烬星熔城 · 城际货运</small><h2 id="forgeRideTitle12"></h2><div class="ride-window12"><i></i><i></i><i></i><i></i><div class="ride-door12"></div></div><p id="forgeRideText12" role="status"></p><progress max="1" value="0"></progress><button id="forgeRideEnd12">抵达 · Enter / K</button></article>';document.body.appendChild(forgeRidePanel12);
const forgeRideStyle12=document.createElement('style');forgeRideStyle12.textContent='#forgeRide12[hidden]{display:none!important}#forgeRide12{position:fixed;inset:0;z-index:190;background:#091820ed;display:grid;place-items:center;color:#e9e6cd;font:14px/1.5 system-ui}#forgeRide12 article{width:min(570px,87vw);padding:22px;background:#182e38;border:1px solid #b9a87b;border-radius:16px;box-sizing:border-box}#forgeRide12 small{letter-spacing:.14em;color:#b8b894}#forgeRide12 h2{margin:8px 0 14px;font-size:22px}#forgeRide12 p{min-height:1.5em}#forgeRide12 button{background:#36535b;color:#f4e5bf;border:1px solid #c0ad7a;border-radius:6px;padding:10px 17px;font:600 13px system-ui}#forgeRide12 button:focus-visible{outline:3px solid #ffe2a3}#forgeRide12 progress{width:100%;height:5px;accent-color:#dcc489;margin:0 0 14px}.ride-window12{position:relative;overflow:hidden;height:130px;background:linear-gradient(#152732,#3a4b4b);border:7px solid #536566;border-bottom-width:14px;border-radius:17px}.ride-window12 i{position:absolute;left:0;top:0;height:100%;width:22px;background:#182d36;animation:rideMove12 .9s linear infinite}.ride-window12 i:nth-child(2){animation-delay:-.2s}.ride-window12 i:nth-child(3){animation-delay:-.5s}.ride-window12 i:nth-child(4){animation-delay:-.7s}.ride-door12{position:absolute;inset:0;background:linear-gradient(90deg,#2c444ee8 0 49%,#a6a084 49% 51%,#2c444ee8 51%);transition:opacity .5s;opacity:1}#forgeRide12[data-phase="run"] .ride-door12{opacity:0}#forgeRide12[data-phase="arrive"] .ride-window12 i{animation-play-state:paused}@keyframes rideMove12{from{transform:translateX(610px)}to{transform:translateX(-30px)}}@media(max-height:480px){#forgeRide12 article{padding:13px}.ride-window12{height:80px}#forgeRide12 h2{font-size:18px;margin:3px 0 8px}}@media(prefers-reduced-motion:reduce){.ride-window12 i{animation:none;left:18%}.ride-window12 i:nth-child(2){left:43%}.ride-window12 i:nth-child(3){left:68%}.ride-window12 i:nth-child(4){left:90%}}';document.head.appendChild(forgeRideStyle12);
function forgeDrawBoarding12(x,y){
 g.save();g.translate(x,y);forgeLine460([[-192,2],[192,2]],'#53686d',6);
 const z=g.createLinearGradient(-135,-128,135,0);z.addColorStop(0,'#688087');z.addColorStop(.5,'#3b5a65');z.addColorStop(1,'#213c49');forgePlate460(-150,-126,300,106,z,20);
 forgePlate460(-134,-112,87,42,'#102b37',7);forgePlate460(56,-112,75,42,'#102b37',7);
 forgeLine460([[-128,-108],[-57,-108]],'#8eaaa8',2);forgeLine460([[61,-108],[126,-108]],'#8eaaa8',2);
 forgePlate460(-37,-117,73,97,'#1b343f',4);forgeLine460([[0,-115],[0,-22]],'#a6bcb2',2);
 forgePlate460(-24,-77,48,13,'#87c5af',3);g.fillStyle='#f0f2d0';g.font='bold 11px system-ui';g.textAlign='center';g.fillText('R 乘车',0,-67);
 for(const xx of [-103,103]){g.fillStyle='#142b34';g.beginPath();g.arc(xx,-20,19,0,7);g.fill();g.strokeStyle='#9cb0a3';g.lineWidth=3;g.stroke();}
 forgePlate460(-43,-13,86,12,'#678078',3);forgeLine460([[-43,-12],[43,-12]],'#ead49f',3);
 forgeNameplate12(0,-154,'空轨列车 · 登车口',forge460.power?'R 选择已点亮的星灯':'等待中央炉供电');g.restore();
}
function forgeStartRide12(id){
 if(forgeRide12||forgeRun09||!forge460.power||!forge460.lamps.includes(id))return;
 forgeShowMap460(false);forgeRide12={id,elapsed:0,last:performance.now()};tutorialOpen455=true;resetButtons();forgeRidePanel12.hidden=false;forgeRidePanel12.dataset.phase='board';
 document.getElementById('forgeRideTitle12').textContent='前往 '+forgeRooms460[id].name;document.getElementById('forgeRideText12').textContent='登车完毕 · 车门关闭';document.getElementById('forgeRideEnd12').disabled=true;
 forgeRidePanel12.querySelector('progress').value=0;forgeRideTimer12=setInterval(forgeRideTick12,80);forgeUi460();
}
function forgeRideTick12(){
 const a=forgeRide12;if(!a)return;const now=performance.now(),dt=Math.max(0,Math.min(.15,(now-a.last)/1000));a.last=now;if(document.hidden)return;a.elapsed+=dt;
 forgeRidePanel12.querySelector('progress').value=Math.min(1,a.elapsed/3.2);forgeRidePanel12.dataset.phase=a.elapsed<.7?'board':a.elapsed<2.6?'run':'arrive';
 document.getElementById('forgeRideText12').textContent=a.elapsed<.7?'登车完毕 · 车门关闭':a.elapsed<2.6?'经过高架与检修线 · 列车运行中':'列车进站 · 即将抵达';
 if(a.elapsed>=2.7)document.getElementById('forgeRideEnd12').disabled=false;
 if(a.elapsed>=3.2)forgeEndRide12();
}
function forgeEndRide12(){const a=forgeRide12;if(!a)return;if(a.elapsed<2.7)return;clearInterval(forgeRideTimer12);forgeRideTimer12=0;forgeRide12=null;forgeRidePanel12.hidden=true;tutorialOpen455=false;
 const p=forgePoint460(a.id);forgePlace460(p.x,p.y);forge460.checkpoint=a.id;forgeSave460();forgeSay460('列车抵达 · '+forgeRooms460[a.id].name+'，星灯就在身旁',5);resetButtons();forgeUi460();mobile05Sync();resumeMusicAtPosition();}
document.getElementById('forgeRideEnd12').onclick=forgeEndRide12;
const forgeCloseRide12=closeLesson455;closeLesson455=function(){if(forgeRide12){forgeEndRide12();return;}forgeCloseRide12();};
const forgeMapRide12=forgeShowMap460;forgeShowMap460=function(open,travel=false){if(forgeRide12)return;forgeMapRide12(open,travel);if(!open||!travel||!forgeTravel460)return;
 for(const b of document.querySelectorAll('#forgeTravel460 button')){const id=forgeRooms460.find(q=>b.textContent==='搭车：'+q.name)?.id;if(id!==undefined){b.onclick=()=>forgeStartRide12(id);b.textContent='乘车 → '+forgeRooms460[id].name;}}
};

// The clutch is a gameplay event. The sequence runs on the game clock so
// pausing the world also pauses the belt, pistons and their sound cues.
let forgeDriveWake13=null;
const forgeDriveCues13=[
 [0.55,'rumble',.11,350,-320,'离合器咬合 · 主轴起转'],
 [1.65,'latch',.095,660,-192,'主轴带动传动皮带'],
 [2.75,'steam',.105,1280,-265,'压力到达 · 连杆与分轴开始运转'],
 [4.05,'rumble',.095,1190,-465,'传动稳定 · 沿亮起的管线前往冷却回路']
];
addEventListener('forge-drive-engaged12',()=>{forgeDriveWake13={at:time,next:0};});
const forgeInitBeforePresentation13=forgeInit460;
forgeInit460=function(){forgeDriveWake13=null;forgeInitBeforePresentation13();};
const forgeBeforePresentation13=forgeBefore460;
forgeBefore460=function(dt){
 forgeBeforePresentation13(dt);
 if(!forgeDriveWake13)return;
 const wake=forgeDriveWake13,cue=forgeDriveCues13[wake.next];
 if(!cue||time-wake.at<cue[0])return;
 wake.next++;
 if(forgeRoomAt460(player.x+14,player.y+player.h).id!==5)return;
 const [,sound,volume,x,y,message]=cue;
 forgeSound06(sound,volume);
 burst(forgeRooms460[5].x+x,forgeRooms460[5].f+y,'#ecc083',sound==='steam'?16:9);
 forgeSay460(wake.next===forgeDriveCues13.length&&!forge460.regulator12?'传动稳定 · 向西去工匠街取调压器':message,wake.next===forgeDriveCues13.length?6:2.8);
};

function forgeDriveMotion13(t,delay){
 if(!forge460.chain)return {angle:0,light:0};
 if(!forgeDriveWake13)return {angle:t,light:1};
 const age=Math.max(0,t-forgeDriveWake13.at-delay),ramp=1.15;
 return {angle:age<ramp?age*age/(2*ramp):age-ramp/2,light:Math.min(1,age/ramp)};
}
function forgeDriveGear13(x,y,r,angle,on){
 const rim=g.createLinearGradient(x-r,y-r,x+r,y+r);
 rim.addColorStop(0,on?'#ba9866':'#768078');
 rim.addColorStop(.45,on?'#816447':'#4a605e');
 rim.addColorStop(1,'#2b4147');
 forgeDiscArt12(x,y,r+8,'#10242d','#344e55',3);
 g.save();g.translate(x,y);g.rotate(angle);
 const teeth=Math.max(12,Math.round(r/5.8));
 for(let i=0;i<teeth;i++){
  g.rotate(Math.PI*2/teeth);
  forgePlate460(r-7,-4,13,8,i%4===0&&on?'#c6a474':'#62726b',2);
 }
 forgeDiscArt12(0,0,r-3,'#172e38',rim,9);
 const spokes=r>100?8:5;
 for(let i=0;i<spokes;i++){
  g.rotate(Math.PI*2/spokes);
  forgeLine460([[r*.19,-4],[r*.53,-8],[r-12,-5]],on?'#8d795c':'#536865',7);
  forgeDiscArt12(r-15,-4,2.5,'#bbac8b');
 }
 forgeDiscArt12(0,0,r*.22,rim,'#223b43',4);
 forgePlate460(-7,-7,14,14,'#152d38',2);
 g.restore();
}
function forgeTransmissionHall13(t){
 const main=forgeDriveMotion13(t,.52),belt=forgeDriveMotion13(t,1.56);
 const piston=forgeDriveMotion13(t,2.7),lamps=forgeDriveMotion13(t,3.68);
 // Restore preview 11's silhouette: a giant wheel to the left, three
 // belt pulleys below it and three arched transmission bays to the right.
 forgeCastArt12(84,-619,610,599,'#839289');
 forgePlate460(109,-595,555,557,'#152c36',22);
 forgeGlowArt04(346,-321,393,'#e7a45655',.16+lamps.light*.7);
 forgePipeArt12([[1050,-52],[1050,-88],[724,-88],[724,-190],[660,-190]],'#7d705b',14,main.light>.24);
 forgeDriveGear13(346,-327,171,main.angle*.66,main.light>.14);
 forgeDriveGear13(570,-492,101,-main.angle*1.12,main.light>.14);
 forgeGaugeArt12(154,-513,28,.1+main.light*.6);
 // Belt wraps the outer rollers. The smaller centre roller supports its
 // lower span. The low assembly is framed on the wall, behind real decks.
 g.save();g.lineCap='round';g.lineJoin='round';
 forgeLine460([[171,-190],[642,-190]],'#344b51',20);
 const beltPath=new Path2D();
 beltPath.moveTo(188,-253);beltPath.lineTo(584,-253);
 beltPath.arc(584,-190,63,-Math.PI/2,Math.PI/2);
 beltPath.lineTo(188,-127);beltPath.arc(188,-190,63,Math.PI/2,Math.PI*1.5);
 g.strokeStyle='#152732';g.lineWidth=15;g.stroke(beltPath);
 g.strokeStyle=belt.light>.1?'#8d7352':'#53645e';g.lineWidth=9;g.stroke(beltPath);
 g.setLineDash([4,13]);g.lineDashOffset=-belt.angle*70;
 g.strokeStyle=belt.light>.1?'#d3ad72':'#758078';g.lineWidth=3;g.stroke(beltPath);
 g.restore();
 forgeDriveGear13(188,-190,56,belt.angle*1.15,belt.light>.14);
 forgeDriveGear13(301,-164,30,-belt.angle*2.1,belt.light>.14);
 forgeDriveGear13(584,-190,56,belt.angle*1.15,belt.light>.14);
 const crank=belt.angle*1.15;
 const pinX=188+Math.cos(crank)*24,pinY=-190+Math.sin(crank)*24;
 forgeLine460([[143,-89],[pinX,pinY]],'#71817b',11);
 forgeDiscArt12(143,-89,14,'#355159','#8b9079',3);
 forgeDiscArt12(pinX,pinY,9,'#a18b61','#334952',3);
 forgePipeArt12([[659,-565],[1030,-565],[1030,-632],[1655,-632],[1655,-565]],'#697d77',13,piston.light>.25);
 for(let i=0;i<3;i++){
  const x=945+i*300,top=[-488,-590,-510][i],y=top+221,r=[68,88,74][i];
  forgeArchArt04(x-112,top,225,-top-47,'#162e39','#456367');
  const feedY=i===0?-565:-632;
  forgeGlowArt04(x,y,166,'#db995947',.12+lamps.light*.7);
  forgePipeArt12([[x,feedY],[x,top+112]],'#526e6d',10,piston.light>.24);
  forgeDiscArt12(x,feedY,9,'#425c5c','#7c8a7d',2);
  const angle=piston.angle*(i%2?-1:1)*1.24+i*1.6;
  forgeDriveGear13(x,y,r,angle,piston.light>.15);
  const jointX=x+Math.cos(angle)*r*.46,jointY=y+Math.sin(angle)*r*.46;
  const slideY=y+130+Math.sin(angle)*26*piston.light;
  forgeLine460([[x,slideY],[jointX,jointY]],'#827e6d',10);
  forgeDiscArt12(jointX,jointY,7,'#bfa079','#31464e',2);
  forgeCastArt12(x-25,y+92,50,125,'#879489',true);
  forgePlate460(x-10,slideY,20,19,'#8b9a8c',4);
  forgeDiscArt12(x-31,top+99,5,lamps.light>.25?'#edc88d':'#5d6d67');
 }
 for(const x of [146,637,1091,1391,1689])forgeWallLampArt12(x,-474,true,lamps.light>.25);
}

function forgeWorkshopArm13(t,powered){
 const stroke=powered?(.5-.5*Math.cos(t*1.7)):0;
 const elbowX=438+stroke*41,elbowY=-397-stroke*27;
 const gripX=329+stroke*23,gripY=-350-stroke*60;
 const links=[[600,-316],[elbowX,elbowY],[gripX,gripY]];
 forgeLine460(links,'#142a35',24);forgeLine460(links,'#587477',15);
 forgeDiscArt12(600,-316,26,'#29444c','#7d8979',5);
 forgeDiscArt12(elbowX,elbowY,13,'#3a565c','#869085',3);
 forgeLine460([[gripX-13,gripY+16],[gripX-8,gripY+2],[gripX+8,gripY+2],[gripX+13,gripY+16]],'#809286',6);
 forgeDiscArt12(603,-316,5,powered?'#c6e5a8':'#b18a59');
}

function forgeRailWagon13(x,w,cab,powered){
 const body=g.createLinearGradient(0,-168,0,-28);
 body.addColorStop(0,'#43636a');body.addColorStop(.25,'#345661');
 body.addColorStop(.73,'#284857');body.addColorStop(1,'#102a36');
 forgePlate460(x+21,-146,w-36,123,body,16);
 forgePlate460(x+33,-170,w-73,25,'#273d45',12);
 forgeLine460([[x+33,-57],[x+w-21,-57]],'#a28a60',4);
 forgeLine460([[x+43,-53],[x+w-32,-53]],'#698181',2);
 for(const xx of [x+68,x+w-68]){
  forgeDiscArt12(xx,-24,22,'#172b34','#80918b',4);
  forgeDiscArt12(xx,-24,8,'#b09a71');
 }
 if(!cab){
  for(const xx of [x+72,x+154,x+237]){
   forgePlate460(xx-27,-126,54,39,'#132b35',5);
   forgeLine460([[xx-21,-118],[xx+20,-118]],powered?'#b3b88a':'#657976',3);
  }
  return;
 }
 forgePlate460(x+69,-128,84,58,'#172f39',7);
 forgeLine460([[x+81,-119],[x+143,-119]],powered?'#a9d7ce':'#6c8986',3);
 forgePlate460(-47,-143,94,116,'#182d37',5);
 forgeLine460([[-42,-27],[-42,-138],[42,-138],[42,-27]],powered?'#ecc685':'#908778',5);
 forgeLine460([[0,-137],[0,-32]],'#8c9080',2);
 forgePlate460(-31,-114,62,37,'#3b5d62',5);
 forgePlate460(-27,-51,54,8,'#b29e77',3);
 forgePlate460(x+w-71,-93,52,60,'#354f55',12);
 forgeDiscArt12(x+w-29,-75,11,powered?'#fff0b8':'#8d9078');
 if(powered)forgeGlowArt04(x+w-29,-75,104,'#ffc77b3c');
}
forgeDrawBoarding12=function(x,y){
 g.save();g.translate(x,y);
 const powered=forge460.power;
 // Rail and boarding markings belong to the platform. The wagon stays
 // visually grounded, with the playable floor visible in front of it.
 for(let xx=-405;xx<=240;xx+=29)forgeLine460([[xx-4,-5],[xx+6,1]],'#677475',4);
 forgeLine460([[-421,-5],[249,-5]],'#657778',3);
 forgeLine460([[-67,-35],[64,-35]],'#53676a',13);
 forgeRailWagon13(-419,306,false,powered);
 forgeRailWagon13(-104,350,true,powered);
 for(let xx=-53;xx<53;xx+=15)forgeLine460([[xx,-12],[xx+8,-6]],'#dfb67c',3);
 forgePlate460(-84,-212,168,43,'#122932',6);
 forgeDiscArt12(-67,-190,5,powered?'#b4e8b9':'#d4a16b');
 g.fillStyle='#f1dcad';g.font='600 13px system-ui';g.textAlign='center';g.fillText('货运登车口',8,-193);
 g.fillStyle='#bbc8b1';g.font='10px system-ui';g.fillText(powered?'可前往已点亮的星灯':'等待中央炉供电',8,-179);
 g.restore();
};
const forgeControlBefore13=forgeDrawControl12;
forgeDrawControl12=function(kind,id,dx){
 if(kind!=='travel')return forgeControlBefore13(kind,id,dx);
 const {x,y}=forgePoint460(id,dx);
 if(x+280>=cam&&x-430<=cam+W/scale&&y>=forgeCamera460-30&&y-240<=forgeCamera460+H/scale)forgeDrawBoarding12(x,y);
};

// A train window follows the actual boarding, travel and arrival states.
const forgeRailView13=document.createElement('canvas');
forgeRailView13.width=800;
forgeRailView13.height=220;
forgeRailView13.setAttribute('aria-hidden','true');
forgeRailView13.style.cssText='position:absolute;inset:0;width:100%;height:100%;';
forgeRidePanel12.querySelector('.ride-window12').replaceChildren(forgeRailView13);
function forgeDrawRailView13(elapsed){
 const c=forgeRailView13.getContext('2d'),w=800,h=220;
 const travel=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.max(0,Math.min(1,(elapsed-.4)/2.65));
 const dist=(.5-.5*Math.cos(Math.PI*travel))*1720;
 const sky=c.createLinearGradient(0,0,0,h);
 sky.addColorStop(0,'#172934');sky.addColorStop(.63,'#684c3b');sky.addColorStop(1,'#c28b5a');
 c.fillStyle=sky;c.fillRect(0,0,w,h);
 const flare=c.createRadialGradient(540,157,5,540,157,295);
 flare.addColorStop(0,'#edaa659e');flare.addColorStop(1,'#df995700');
 c.fillStyle=flare;c.fillRect(0,0,w,h);
 for(let layer=0;layer<2;layer++){
  const offset=dist*(layer?.52:.22),size=layer?112:72;
  for(let i=Math.floor(offset/size);i<Math.ceil((offset+w)/size);i++){
   const x=i*size-offset,y=43+(i*71+layer*49)%91;
   c.fillStyle=layer?'#203943':'#3b4547';
   c.fillRect(x,y,size-10,h-y);
   c.fillRect(x+12,y-14,14,14);
   for(let j=0;j<3;j++)if((i+j)%3!==1){
    c.fillStyle=layer?'#bc9057':'#8d724f';c.fillRect(x+16+j*17,y+14,5,11);
   }
  }
 }
 for(let x=150-dist%370;x<w;x+=370){
  c.fillStyle='#162b36';c.fillRect(x-10,0,18,h);c.fillRect(x+8,55,56,8);
 }
 c.fillStyle='#102632';c.fillRect(0,h-21,w,21);
 c.fillStyle='#566965';c.fillRect(0,h-24,w,3);
}
const forgeStartRideBefore13=forgeStartRide12;
forgeStartRide12=function(id){forgeStartRideBefore13(id);if(forgeRide12)forgeDrawRailView13(0);};
const forgeRideTickBefore13=forgeRideTick12;
forgeRideTick12=function(){forgeRideTickBefore13();if(forgeRide12)forgeDrawRailView13(forgeRide12.elapsed);};

const forgeMapBeforePresentation13=forgeShowMap460;
forgeShowMap460=function(open,travel=false){
 forgeMapBeforePresentation13(open,travel);
 if(!open||!forgeMap460)return;
 if(forge460.pressureBest132)document.getElementById('forgeStates460').textContent+='　泄压最快 '+forge460.pressureBest132.toFixed(2)+' 秒';
 forgeMapSvg06.querySelector('[data-rail13]')?.remove();
 if(forgeSeen460.has(14)){
  forgeMapSvg06.insertAdjacentHTML('beforeend','<g data-rail13="station" role="img" aria-label="货运中转站登车口"><rect x="864" y="199" width="76" height="17" rx="4" fill="#263b41" stroke="#c9b484"/><text x="902" y="211" text-anchor="middle" font-size="10" fill="#f0dba4">货运登车口</text></g>');
 }
};

// Third chapter score and western safety circuit.
