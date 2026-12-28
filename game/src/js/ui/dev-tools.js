// Producer tools share the game's live state and chapter save paths.
var devTools=(()=>{
 const state={invincible:false,oneHit:false,fly:false,coords:false};
 const unlockKey='stardust_dev_unlocks46';
 const unlocks={all:false,feather:false};
 try{
  const saved=JSON.parse(localStorage.getItem(unlockKey));
  unlocks.all=saved?.all===true;
  unlocks.feather=saved?.feather===true;
 }catch{}
 const loaders=[moonLoad,forestLoad,forgeLoad460,windLoad23,mirrorLoad55];
 let practice=null;
 const duringPractice=(fn,result)=>function(...args){return practice?result:fn.apply(this,args)};
 moonWrite=duringPractice(moonWrite,true);
 forestWrite=duringPractice(forestWrite,true);
 forgeSave460=duringPractice(forgeSave460,true);
 windWrite23=duringPractice(windWrite23,true);
 g30Save=duringPractice(g30Save);
 syncJourney4511=duringPractice(syncJourney4511);
 m37Mark=duringPractice(m37Mark);
 m37Seed=duringPractice(m37Seed);
 m37Save=duringPractice(m37Save,true);
 rv33Save=duringPractice(rv33Save);
 const writers=[moonSaveExploration,forestWrite,forgeSave460,windWrite23,mirrorWrite55];
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const active=()=>playing&&!won;
 const saveChapter=()=>writers[level]?.();
 const textInput=e=>e?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])');
 function beginPractice(){
  if(practice)return;
  // Keep chapter state out of later menu reads, including the cached wind feather.
  const before=structuredClone({chapter:level,progress:[moonProgress,forestState,forge460,wind23?.s,M55?.s][level],
   growth:G30,energy:g30En,journey:journeyBag4511,relics:relics459,unlocks,
   revisit:RV33,explored:explored455,moonHints:moonHint22,mobs:mobs22Seen,twig:srTwigHinted22,feather:rv33Feath});
  practice=before;
  srSaveSlots.setPractice(true);
 }
 function discardPractice(){
  if(practice){
   G30=g30BridgeArts72(practice.growth);srLamp21=G30.lamp;g30En=practice.energy;g30EnRender();
   if(practice.chapter===0)moonProgress=practice.progress;
   if(practice.chapter===1)forestState=practice.progress;
   if(practice.chapter===2)forge460=practice.progress;
   if(practice.chapter===3)wind23.s=practice.progress;
   if(practice.chapter===4)M55.s=practice.progress;
   journeyBag4511=practice.journey;relics459=practice.relics;
   Object.assign(unlocks,practice.unlocks);
   for(const key of Object.keys(RV33))delete RV33[key];
   Object.assign(RV33,practice.revisit);
   explored455=practice.explored;lastMapCamera455='';
   moonHint22=practice.moonHints;mobs22Seen=practice.mobs;srTwigHinted22=practice.twig;
   m37SeededFor=-1;rv33Glide=0;rv33Feath=practice.feather;
   practice=null;srSaveSlots.setPractice(false);
  }
  if(typeof windAction23El!=='undefined'&&windAction23El)windAction23El.classList.add('hide');
  if(typeof wind23!=='undefined'&&wind23){wind23.inRoom=null;wind23.zip=null;wind23.ride=null;wind23.race=null;wind23.kite=null}
 }
 const beforeReturn=returnToChapters;
 returnToChapters=function(){
  try{return beforeReturn()}finally{if(practice)discardPractice()}
 };
 const beforeResult=menu21.result;
 menu21.result=function(...args){
  if(practice)discardPractice();
  return beforeResult.apply(this,args);
 };
 const held=new Set();
 const directions=['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];

 function addTestRelics(){
  if(!unlocks.all)return;
  for(const [chapter,items] of [['moon',['fan','moonfragment']],['forest',['double','seed','fragment','leaf','lantern']],['forge',['ember']],['mirror',['prism']]]){
   if(!Array.isArray(journeyBag4511[chapter]))journeyBag4511[chapter]=[];
   for(const item of items)if(!journeyBag4511[chapter].includes(item))journeyBag4511[chapter].push(item);
  }
 }
 function applyGifts(){
  if(level===0){
   const seals=Object.keys(MOON_SEALS22);
   if(moonProgress.fragment&&seals.every(moonHasSeal22))return;
   moonProgress.fragment=true;
   moonProgress.seals22=seals;
   if(moonArena22.state==='fight')moonArenaReset22();
   moonArena22.state='done';
   platforms=platforms.filter(w=>!w.pillar22);
  }else if(level===1){
   const gifts=['seed','fragment','leafRelic451','rootLantern454'];
   if(gifts.every(k=>forestState[k]))return;
   for(const key of gifts)forestState[key]=true;
  }else if(level===2){
   const gifts=forgeRelics460.map(r=>r.id).filter(id=>!forge460.relics.includes(id));
   forgeStarflame17=true;
   if(!gifts.length&&forge460.wardenReward18)return;
   forge460.relics.push(...gifts);
   forge460.wardenReward18=true;
  }
  if(level<3)return saveChapter();
 }
 function setFeather(on){
  const saved=level===3&&active()?wind23.s:windLoad23()||windFresh23();
  saved.flags.feather=Boolean(on);
  if(level===3&&active()){
   if(!windWrite23())throw Error('风羽存档写入失败。');
  }else{
   localStorage.setItem(WIND_SAVE23,JSON.stringify(saved));
   if(level===3&&wind23)wind23.s.flags.feather=saved.flags.feather;
  }
  unlocks.feather=rv33Feath=Boolean(on);
  if(!on)rv33Glide=0;
  localStorage.setItem(unlockKey,JSON.stringify(unlocks));
  return unlocks.feather;
 }
 function unlockLampSkills(){
  srLamp21.owned=SR_ENGRAVES21.map(e=>e.id);
  srLamp21.capacity=Math.max(srLamp21.capacity,SR_MAX_CAPACITY21);
  srLampSave21();
 }
 function unlockAll(){
  unlocks.all=true;
  setFeather(true);
  addTestRelics();
  syncJourney4511();
  if(typeof STAR_ARTS_REG!=='undefined'&&typeof g30LearnArt==='function'){
   for(const id of Object.keys(STAR_ARTS_REG))g30LearnArt(id);
  }
  unlockLampSkills();
  return active()?applyGifts():undefined;
 }
 function equip(kind){
  if(!['none','fan','double','ember','prism'].includes(kind))return false;
  if(kind!=='none'&&!relics459.owned.includes(kind))unlockAll();
  relics459.equip=kind;
  saveRelics459();
  return true;
 }
 // Keep test grants through normal launches, including chapter-to-chapter transitions.
 const beforeSetup=setup;
 let sentries=[];
 setup=function(){
  discardPractice();
  ember23=null;ch4To5Glide55=null;
  const selected=relics459.equip;
  beforeSetup();
  if(level===2)sentries=structuredClone(enemies.filter(e=>e.emberGuard));
  if(unlocks.all){addTestRelics();relics459.equip=selected;syncJourney4511();unlockLampSkills();applyGifts()}
  if(unlocks.feather){
   if(level===3&&!windFlag23('feather'))windSet23('feather');
   rv33Feath=true;
  }
 };
 if(unlocks.all){addTestRelics();syncJourney4511()}

 async function launch(ch){
  if(!Number.isInteger(ch)||ch<1||ch>7)return false;
  if(srPaused21)srPause21(false);
  if(active()&&level===ch-1)return true;
  if(active())returnToChapters();
  await menu21.launch({chapter:ch-1,resume:!!loaders[ch-1]?.()},{direct:true});
  return active()&&level===ch-1;
 }
 const groups=['星灯 / 检查点','首领','怪物房 · 试炼 · 特色房间'];
 const point=(id,name,x,y,prepare)=>({id,name,x,y,prepare});
 const at=(id,name,{x,y},prepare)=>point(id,name,x,y,prepare);
 const roomPoint=(id,name,tile,prepare)=>point(id,name,tile.x+tile.w*.25,tile.y,prepare);

 function moonGate(){
  moonGateOpen22=0;moonProgress.gate22=false;
  platforms=platforms.filter(p=>!p.gate22);
  platforms.push({...MOON_GATE22,gate22:true});
 }
 function moonSeal(key){
  moonProgress.seals22=(moonProgress.seals22||[]).filter(k=>k!==key);
  if(key==='b'){
   tombReset73();
   G30.skills=G30.skills.filter(id=>id!=='crescent');
   G30.artSlots=G30.artSlots.map(id=>id==='crescent'?null:id);
  }
  if(key==='a')moonProgress.lamps73=0;
  if(key==='a'&&!platforms.some(p=>p.pillar22))platforms.push({x:2060,y:MOON_UP22-270,w:40,h:270,moon22:true,pillar22:true});
  if(key==='c')moonArenaReset22();
 }
 function moonBoss(){
  moonProgress.bossDefeated4511=false;moonProgress.bossReward18=false;
  moonRespawn();
  Object.assign(boss,{alive:true,phase:1,flash:0,clock451:0,pattern451:0,follow457:false,announced457:1});
 }

 function moonTargets(){
  const {a,c}=MOON_SEALS22;
  const crypt=platforms.find(p=>p.crypt22),hall=platforms.find(p=>p.arenaFloor22);
  const court=platforms.find(p=>p.moonUpper&&p.w>300);
  // The aqueduct's upper landing is installed by moonAqueductSetup18.
  const aqueduct=platforms.find(p=>p.y===333&&p.specialShortcut08);
  return [
   [point('entry','旅途起点',MOON_SAFE_X22[0],moonSafeY22(MOON_SAFE_X22[0])),
    ...moonLamps.map(l=>at('lamp'+l.spawn,l.name22||'星灯 '+l.spawn,l))],
   [point('boss','月痕守望者 · 首领场',4920,GROUND,()=>{
    moonProgress.gate22=true;platforms=platforms.filter(p=>!p.gate22);moonBoss();
   })],
   [point('gate','月轮之门',MOON_GATE22.x-MOON_GATE22.w-24,GROUND,moonGate),
    point('moonTrial','月下怪物房 · '+c.where+'（含回音镜）',hall.x+hall.w*.3,c.y,()=>moonSeal('c')),
    point('moonPhases',a.where+' · '+a.name,810,MOON_UP22,()=>moonSeal('a')),
    point('moonStones','沉月地宫 · 坠石长廊',2970,MOON_LOW22,()=>moonSeal('b')),
    point('moonTomb','沉月兵冢 · 残月圣座',4220,MOON_LOW22-30,()=>moonSeal('b')),
    roomPoint('moonCrypt','沉月地宫',crypt),roomPoint('moonCourt','月纹碑小庭',court),
    roomPoint('moonAqueduct','引水台',aqueduct),
    point('moonWood','林缘古道 · 萤火灯笼',FF_START23+22,GROUND,()=>{boss.alive=false;moonProgress.ff23=false;ffInit23()})]
  ];
 }

 const forestSurface=id=>{const [,x,y,w]=forestSurfaces.find(tile=>tile[0]===id);return {x,y,w}};
 function forestGuardians(){
  forestState.echo=false;
  enemies=enemies.filter(e=>e.trial!=='bough');
  for(const t of FOREST_TRIALS)enemies.push({...t,trial:'bough',alive:true,baseY:t.y,v:44,vel:0,turn:0,flash:0,cool:1.23});
 }
 function forestNest(){
  forestState.abyssNest59=false;
  // 在练习档重新演示传承，满槽时保留现有配装。
  G30.skills=G30.skills.filter(id=>id!=='spear');
  G30.artSlots=G30.artSlots.map(id=>id==='spear'?null:id);
 }
 function forestOverlook(){
  forestState.abyssElite60=false;forestState.abyssGate59=false;
  forestState.gates22=forestState.gates22.filter(id=>id!=='abyss');
 }
 function forestBoss(){
  forestState.cleared=false;forestState.bossReward18=false;
  boss.alive=true;forestRespawn(false);
 }
 function forestHarp(){
  forestState.westHarp54=false;gt54Init();
 }
 function forestGloam(){
  forestState.gloamLamps53=0;forestState.gloamCleared53=false;
 }
 function forestGrove(){
  Object.assign(forestState,{rootBloom454:false,rootDust66:false,rootClog454:true,seed:true,windLift:true});
  rootBloomTime454=0;
 }
 function forestTargets(){
  const abyssPrep=()=>{
   forestState.vineWallOpened54=true;
  };
  const rootEntries=['root-vestibule','root-cross-west','root-cistern-west','root-rain','root-cistern-east'];
  const rootPrep=()=>{forestState.rootDoor454=true;forestRootSync454()};
  const rootRooms=ROOT_ROOMS454.slice(0,5).map(({id,name},i)=>{
   const [,x,y,w]=ROOT_STONE454.find(tile=>tile[0]===rootEntries[i]);
   return point('forest-'+id,name,id==='grove'?x+w*.75:x+w*.25,y,()=>{
    if(id==='grove')forestGrove();
    rootPrep();
   });
  });
  const mirror=MOBS22_DATA[1].find(m=>m.t==='mirror');
  const altar=forestSurface('secret');
  const exit=forestSurface('court');
  return [
   forestCheckpoints.map(l=>at(l.id,FOREST_CP_NAMES[l.id],l,l.id==='burrow'?rootPrep:l.id.startsWith('abyss')?abyssPrep:undefined)),
   [point('boss','古林荆冠鹿神 · 封印庭院',FOREST_ARENA.left+120,FOREST_FLOOR,()=>{
    Object.assign(forestState,{sigil:true,heartLit:true,windLift:true,vineWallOpened54:true,crownBell:true,echo:true});
    forestBoss();
   })],
   [roomPoint('forest-sigil','荧光沼泽 · 根印',forestSurface('sigil')),
    roomPoint('forest-valve','古树内部 · 引流轮',forestSurface('valve')),
    point('forest-gloam53','巨树之腹 · 萤火树腹主线',1840,-920,forestGloam),
    point('forest-west-sap54','巨树西侧 · 水脉暗室',1260,-1255),
    point('forest-west-harp54','巨树西腹 · 根琴回音厅',380,-2010,forestHarp),
    point('forest-vine-gate54','藤蔓封印墙 · 手动揭幕仪式',2640,-1280,()=>{
     forestState.sigil=true;forestState.heartLit=true;forestState.windLift=true;forestState.vineWallOpened54=false;
    }),
    point('ea59-entry','深翠荆渊 · 斜降入谷',...EA59_SAFE.entry,abyssPrep),
    point('ea59-mid','深翠荆渊 · 古藤观景石台',...EA59_SAFE.mid,abyssPrep),
    point('ea59-nest','深翠荆渊 · 萤苔隐巢怪物房 · R 启动',EA59_OBJECTS[0][1]-player.w/2,EA59_SAFE.nest[1],()=>{abyssPrep();forestNest()}),
    point('ea59-top','深翠荆渊 · 深翠望台 · 荆棘角甲卫 / 星门',...EA59_SAFE.top,()=>{abyssPrep();forestOverlook()}),
    point('forest-spore-mid54','立体孢子林 · 中层孢林主径',3080,-1520,()=>{
     forestState.sigil=true;forestState.heartLit=true;forestState.windLift=true;forestState.vineWallOpened54=true;forestApplySeal();
    }),
    point('forest-spore-low54','立体孢子林 · 下层幽苔溪谷',2980,-1240,()=>{
     forestState.sigil=true;forestState.heartLit=true;forestState.windLift=true;forestState.vineWallOpened54=true;forestApplySeal();
    }),
    point('forest-spore-high54','立体孢子林 · 上层穹冠密枝',3520,-1760,()=>{
     forestState.sigil=true;forestState.heartLit=true;forestState.windLift=true;forestState.vineWallOpened54=true;forestApplySeal();
    }),
    roomPoint('forest-trial','风枝守望 · 双守卫',forestSurface('bough'),()=>{
     Object.assign(forestState,{sigil:true,heartLit:true,windLift:true,vineWallOpened54:true,crownBell:true});
     forestGuardians();
    }),
    point('forest-mirror','回声横廊 · 回音镜',mirror.x+player.w*3,mirror.y),
    roomPoint('forest-garden',FOREST_AREA_NAMES.garden,forestSurface('moonGarden')),
    roomPoint('forest-secret',FOREST_AREA_NAMES.secret,altar),
    point('forest-vines',FOREST_AREA_NAMES.leaftrail,altar.x+altar.w*.65,altar.y,()=>{
     forestState.leafTrail451=true;forestSecretSync451();
     return roomPoint('forest-vines',FOREST_AREA_NAMES.leaftrail,platforms.find(p=>p.id==='leaf-reward'));
    }),
    ...rootRooms,
    point('forest-return',ROOT_ROOMS454[5].name,ROOT_VINES454.at(-1).exit.x,ROOT_VINES454.at(-1).exit.y,()=>{
     Object.assign(forestState,{rootDoor454:true,rootBloom454:true});rootBloomTime454=3.2;forestRootSync454();
    }),
    point('forest-ember','烬林山道 · 火种接力',exit.x+exit.w-player.w*2,exit.y,()=>{
     forestState.vista=false;forestState.cleared=true;boss.alive=false;
     emberStart23();if(!dialogue18.hidden)closeDialogue18();
    })]
  ];
 }

 function forgeSentries(){
  forge460.guard=false;forge460.sentryRelays20=0;
  enemies=enemies.filter(e=>!e.emberGuard);
  for(const e of structuredClone(sentries))enemies.push({...e,alive:true,hp:6});
 }
 function forgeBoss(){
  Object.assign(forge460,{wardenDown17:false,wardenReward18:false,wardenCache17:false});
 }
 function forgeTargets(){
  const room=(id)=>at('forge-room'+id,forgeRooms460[id].name,forgePoint460(id));
  const drive=forgePoint460(5,forgeDrivePoint12.x-forgeRooms460[5].x-player.w*4);
  const driveFight=elite=>()=>{
   Object.assign(forge460,{driveClear09:false,chain:false});
   forgeStart09('combat');
   if(elite){
    const wave=forgeFightWaves09.findIndex(w=>w.some(e=>e[1]==='overseer'));
    forgeRun09.wave=wave;
    forgeRun09.spawned=forgeFightWaves09[wave].flatMap((e,i)=>e[1]==='overseer'?[]:[i]);
   }
  };
  return [
   forgeLampIds460.map(id=>at('lamp'+id,forgeRooms460[id].name,forgePoint460(id))),
   [point('boss','阿格尼斯 · 炉心机庭',forgeWardenTrigger20+60,forgeWardenFloor17,()=>{
    Object.assign(forge460,{driveClear09:true,coolClear09:true,chain:true,wheel:true,power:true,guard:true,
     sentryRelays20:3,westRecords14:true,westInterlock14:true});
    forgeBoss();
   })],
   [at('forge-combat','传动总室 · 封锁战',drive,driveFight(false)),
    at('forge-elite','传动总室 · 铸钳督工',drive,driveFight(true)),
    at('forge-ember','传动总室 · 余烬星匣（熔核星纹）',FORGE_EMBER_ALTAR74,()=>{
     forge460.driveClear09=true;forge460.emberCrest74=false;
    }),
    point('forge-shaft','冷却总阀 · 泄压逃生井',9420,pressureShaft19.floor,()=>{
     Object.assign(forge460,{driveClear09:true,chain:true,regulator12:true,coolClear09:false,wheel:false});
    }),
    at('forge-regulator','工匠街 · 调节器工作台（返星护幕）',forgeRegulatorPoint12,()=>{forge460.regulator12=false}),
    at('forge-siege','重锤车间 · 熔炉围攻战（可选高难）',FORGE_SIEGE_BELL74,()=>{
     if(typeof forgeCancelSiege74==='function')forgeCancelSiege74(false);
    }),
    at('forge-pressure','地热井 · 稳压试验',forgePoint460(28,420),()=>{
     forge460.power=true;forge460.trial=false;forgeStartTrial460();
    }),
    ...sentryRelays20.map((r,i)=>at('forge-sentry'+i,'双哨关 · '+r.name,r,()=>{
     forge460.power=true;forgeSentries();
    })),
    ...forgeRooms460.filter(r=>!forgeLampIds460.includes(r.id)&&![5,23].includes(r.id)).map(r=>room(r.id)),
    at('forge-cache','余烬眺台 · 守卫档案室',forgePoint460(31),()=>{forge460.wardenDown17=true})]
  ];
 }

 function windTargets(){
  const belly=platforms.find(p=>p.kind==='belly');
  const head=platforms.find(p=>p.bridgehead);
  return [
   WIND_LAMPS23.map(l=>at(l.id,l.name,l)),
   [point('boss','负铃风鸢 · 钟楼',KITE24.x0+70,KITE24.floor,()=>{
    wind23.s.flags.ride=true;wind23.s.flags.boss=false;windTowerStairs23();
   })],
   [point('wind-arena','纸鸢之巷',WIND_ARENA24.x0+(WIND_ARENA24.x1-WIND_ARENA24.x0)/2,GROUND,()=>{
    wind23.s.flags.arena=false;
   }),
    point('wind-race','追风邮路',WIND_RACE24.x+90,GROUND,()=>{wind23.s.flags.s1=true;windRaceStart24()}),
    roomPoint('wind-belly','崖腹 · 旧索道人家',belly),roomPoint('wind-bridge','云海断桥',head),
    ...Object.entries(WIND_STATION24).map(([id,p])=>at('wind-station-'+id,id==='town'?'镇口索道站':'对岸索道站',p)),
    at('wind-brake','观风台 · 大风车', {x:WIND_MILL31.x,y:WIND_MILL31.base}),
    point('wind-to-mirror','观风台尽头 · 驭风入镜（接第五章）',19020,220),
    point('wind-zip','观风台 · 回程滑索',windZipPos31(0)[0],WIND_MILL31.base,()=>{wind23.s.flags.mill=true}),
    ...WIND_HOUSES23.filter(h=>h.room!=null).map(h=>({...at('wind-house'+h.room,WIND_ROOMS31[h.room].name,windDoorOf31(h)),interior:h.room}))]
  ];
 }

 function mirrorTargets(){
  const prep=(...keys)=>()=>{
   for(const key of keys)M55.s.flags[key]=false;
   mirrorSyncWorldFlags55();
  };
  return [
   M55_LAMPS.map(l=>point('m5-lamp-'+l.id,'星灯 · '+l.name,l.x,l.y)),
   [point('boss','观潮镜台 · 潮汐观测者',14280,420,()=>{
     M55.s.cleared=false;M55.dawnBlend=0;M55.butterflies=[];
   })],
   [
    point('m5-reflect','浅滩初镜 · 水中藏真阶梯',1230,420),
    point('m5-wellA','潮汐拱廊 · 月井镜池 A',3640,420),
    point('m5-ocean94','外海起点 · 月井 A',3680,1160),
    point('m5-court93','圣殿外庭 · 星纹门',6960,1260),
    point('m5-hall93','观海前厅',20190,1520),
    point('m5-gallery94','镜之回廊',21656,1520),
    point('m5-organ-hall','琉璃琴室',23460,1520),
    point('m5-altar94','中央圣坛',24760,1520),
    point('m5-belfry94','东翼星穹钟庭',25560,1520),
    point('m5-obelisk','东翼 · 镇海古碑',25760,1520,prep('underObelisk')),
    point('m5-shard1','潜镜深殿 · 逆流银瀑心之碎片',2260,940,prep('shard1')),
    point('m5-inner-sanctum','沉穹镜心内殿（2.5D主镜）',17180,1520,()=>{
     M55.s.flags.organSolved89=M55.s.flags.organGate89=true;M55.a89.organLit.fill(true);
     mirrorSyncWorldFlags55();
    }),
    point('m5-mid-boss','银穹摆钟灵中Boss',26080,1520),
    point('m5-echo','中央圣坛 · 镜影回溯',25200,1520,prep('mirrorEcho')),
    point('m5-dome','琉璃钟顶 · 棱镜折光圣穹',3920,-860,()=>{prep('rainbowSolved','shard2')();mirrorSetupMechanics55()}),
    point('m5-sky','玫瑰花窗天桥 · 旋镜滑翔高廊',7020,-640),
    point('m5-twin','双面镜厅 · 通天晶镜',9580,265,()=>{
     M55.s.flags.mirrorEcho=true;prep('twinSolved')();M55.twin={leftSeal:false,rightBell:false,bellGlow:0,sealGlow:0};
    }),
    point('m5-causeway','黑镜长堤 · 极夜极光',12350,420)
   ]
  ];
 }

 function targets(){
  if(!active())return [];
  const byGroup=level<4?[moonTargets,forestTargets,forgeTargets,windTargets][level]():level===4&&typeof M55_LAMPS!=='undefined'?mirrorTargets():[
   [point('entry','起点',65,GROUND),point('checkpoint','星光检查点',[3240,2930,3830][level-4],GROUND)],
   [point('boss',['潮汐观测者','霜晶守门人','破晓司辰'][level-4],(boss.baseX??boss.x)-140,GROUND,()=>{
    Object.assign(boss,{x:boss.baseX??boss.x,y:GROUND-95,alive:true,hp:boss.maxHp,phase:1,flash:0,patternIndex:0,windup:0,cool:1.5,strike:0,dashHit:null});
    enemyShots=[];bossMarks=[];
   })],[]
  ];
  const eye=rv33Eye();
  if(eye)byGroup[2].push(point('wind-eye','风眼 · 旧匣子',eye.px+8,eye.py,rv33Setup));
  return byGroup.flatMap((items,group)=>items.map(p=>({...p,group})));
 }
 function syncCamera(free=false){
  const p=player,feet=p.y+p.h,view=W/scale;
  cam=clamp(p.x+p.w/2-view*.5,level<2?Math.min(0,65-view*.5):0,Math.max(0,WORLD-view));
  camVelocity=0;
  if(level===0){moonRow22=feet<200?'up':feet>800?'low':'mid';moonOnSlab22=null}
  const center=p.y+p.h/2-H/scale*.5;
  if(level===2)forgeCamera460=free?center:feet-H/scale*.70;
  if(level===0||level===3)resetShaftView(p,free?center:undefined);
  else if(level===4){
   if(mirrorSample93())mirrorCamera93(true);
   else if(M55.innerSanctum90){
    cam=mirrorInnerCamX90(p.x+p.w/2,view);
    camY=mirrorInnerCamY90(H/scale);
   }else camY=clamp(center,-1380,1380);
  }
  else camY=free?center:level===1?clamp(center,-3450,rootCameraLimit454()):0;
 }
 // First entry per chapter is the safe starting point for a full replay.
 const events=[
  ['moonTrial','moonPhases','moonStones','moonTomb','moonWood','boss'],
  ['forest-vine-gate54','ea59-nest','ea59-top','forest-trial','forest-ember','forest-gloam53','forest-west-harp54','forest-grove','boss'],
  ['forge-combat','forge-elite','forge-shaft','forge-pressure','forge-sentry0','forge-sentry1','boss'],
  ['wind-arena','wind-race','boss'],
  ['boss','m5-dome','m5-echo','m5-twin','m5-obelisk']
 ];
 function nearestEvent(){
  if(!active()||!events[level])return;
  if(level===0&&tombActive73())return 'moonTomb';
  if(level===2&&forgeRun09?.kind==='combat'&&forgeFightWaves09[forgeRun09.wave]?.some(e=>e[1]==='overseer'))return 'forge-elite';
  if(level===2&&forgeRun09?.kind==='escape')return 'forge-shaft';
  if(level===3&&wind23.race)return 'wind-race';
  const distance=p=>Math.hypot(p.x-player.x,p.y-player.y-player.h);
  return targets().filter(p=>events[level].includes(p.id)).sort((a,b)=>distance(a)-distance(b))[0]?.id;
 }
 function clearEncounter(){
  if(!dialogue18.hidden)closeDialogue18();
  shots=[];enemyShots=[];bossMarks=[];mobOrbs22=[];combatHitstop=0;
  resetArts72();attackBufferTime=jumpBuffer=coyote=0;
  if(level===0){
   moonDeath=moonDeathTime=0;tombReset73();resetSealFx73();
   if(moonArena22.state==='fight')moonArenaReset22();
   enemies=enemies.filter(e=>!e.arena22);mobs22=mobs22.filter(m=>!m.arena22);
   if(ff23?.state==='run')ffInit23();
   moonStones22=[];moonStoneCD22=0;
   if(boss){boss.engaged451=false;boss.state451='intro'}
   platforms=platforms.filter(b=>!b.moonArena451);
  }
  if(level===1){
   if(forestBattle)forestRespawn(false);
   cancelNestTrial62();ea59Nest=false;player.arc61=false;
   nestWeb62.alive=false;nestWeb62.shatterT=0;
   enemies=enemies.filter(e=>!e.elite60);
   if(ember23){ember23=null;platforms=platforms.filter(p=>!p.ember23);WORLD=7800}
   Object.assign(VG54,{anim:0,rootAnim:0,leaves:[],peekApplied:0});
   forestTarget=null;forestPortalCooldown=0;
  }
  if(level===2){
   forgeWardenReset17();forgeWardenVictory17=0;
   forgeResetTrial460();forgeEliteBursts10=[];forgeTarget460=null;
   if(forgeRun09){
    if(forgeRun09.failed)tutorialOpen455=false;
    // The escape shaft replaces the city geometry. Restore it before dropping the run.
    shaftRestore19(forgeRun09);
    forgeRun09=null;forgeRetryPanel09.hidden=true;enemies=enemies.filter(e=>!e.main09);
   }
   if(forgeRide12){
    clearInterval(forgeRideTimer12);forgeRideTimer12=0;forgeRide12=null;
    forgeRidePanel12.hidden=true;tutorialOpen455=false;
   }
  }
  if(level===3){
   windKiteReset23();windArenaReset24();
   windWaves24=[];ch4To5Glide55=null;
   windMobs24=windMobs24.filter(m=>!m.arena);enemies=enemies.filter(e=>!e.arena24);
   Object.assign(wind23,{race:null,inRoom:null,zip:null,ride:null,raceArm:0,endPending:0});
  }
  if(level===4){M55.boss.finale=0;M55.echoCD=0}
 }
 function resetChapter(){
  if(level===0){
   moonBoss();moonGate();moonSeal('a');moonSeal('b');
   moonProgress.ff23=false;ffInit23();
  }else if(level===1){
   forestGuardians();forestNest();forestOverlook();forestBoss();forestHarp();forestGloam();
   forestGrove();forestState.vista=false;forestRootSync454();
  }else if(level===2){
   forgeSentries();forgeBoss();
   Object.assign(forge460,{coolClear09:false,wheel:false,trial:false,regulator12:false});
  }else if(level===3){
   Object.assign(wind23.s.flags,{ride:true,boss:false,s1:true});
   wind23.s.raceBest=null;windTowerStairs23();
  }
 }
 function replayAll(){
  return active()&&!!events[level]&&teleport(events[level][0],true);
 }
 function replayHere(){return teleport(nearestEvent())}
 function teleport(target,all=false){
  if(target==='forge-sentry')target='forge-sentry0';
  let to=typeof target==='string'?targets().find(p=>p.id===target):target;
  if(!active()||!to)return false;
  beginPractice();
  if(srPaused21)srPause21(false);
  const replay=events[level]?.includes(to.id)||to.id==='boss';
  if(replay&&state.fly)setToggle('fly',false);
  clearEncounter();
  if(all)resetChapter();
  if(to.prepare){const next=to.prepare();if(next&&next.prepare===undefined&&Number.isFinite(next.x))to={...next,interior:to.interior}}
  if(level===1)forestApplySeal();
  if(level===2)forgeSync460();
  if(level===4)mirrorBossReset55();
  if(!Number.isFinite(to.x)||!Number.isFinite(to.y))return false;
  Object.assign(player,{x:level===4?to.x-player.w/2:clamp(to.x,0,WORLD-player.w),y:to.y-player.h,vx:0,vy:0,on:false,
   climb45:null,mantle451:false,dash:0,dashCooldown21:0,dashSurge21:0,jumps:0,dashReady:true,
   attack:0,attackCD:0,shootCD:0,attackWindow:0});
  if(replay){setHp(growthMaxHp30());player.inv=1;player.on=true;player.face=1}
  if(to.id==='forge-shaft'&&!forgeStart09('escape'))return false;
  if(level===4)mirrorPlace55(to.x,to.y);
  resetButtons();
  syncCamera(state.fly);
  if(level===3&&to.interior!=null)windEnterRoom31(to.interior,{x:to.x,y:to.y});
  return true;
 }
 function changeNeedle(delta){
  G30.needle=clamp(G30.needle+delta,1,5);
  g30Save();g30QRender();
  return G30.needle;
 }
 function changeHearts(delta){
  const old=growthMaxHp30(),next=Math.max(3,old+delta);
  G30.devHeartOffset=(G30.devHeartOffset||0)+next-old;
  g30Save();
  if(active())setHp(clamp(player.hp+next-old,1,next));
  return growthMaxHp30();
 }
 function setHp(amount){
  if(!active()||moonDeath&&level===0)return false;
  player.hp=clamp(amount,1,growthMaxHp30());
  srHp21();
  return player.hp;
 }
 function changeEnergy(delta){
  if(!active())return false;
  if(delta>=0)g30EnGain(delta);else g30EnSpend(-delta);
  return g30En;
 }
 function collectStars(count){
  if(!active())return false;
  let added=0;
  for(const star of collect){
   if(added>=count)break;
   if(star.got)continue;
   star.got=true;added++;score++;srLampPickup21(star);
  }
  rewardTick452();
  stats.textContent='✦ '+score+' / '+total+'　·　'+levelName[level];
  return saveChapter()===false?false:added;
 }
 function refillFlasks(){
  const pack=active()&&journey452();
  if(!pack)return false;
  supplyState452(pack).bottles=2;
  return saveChapter()!==false;
 }
 function setToggle(name,value){
  if(!Object.hasOwn(state,name))return false;
  state[name]=Boolean(value);
  if(name==='fly'){
   held.clear();resetButtons();
   if(active()){
    const p=player;
    p.vx=p.vy=p.dash=0;p.on=false;p.climb45=null;p.mantle451=false;
    if(!state.fly){
     const floor=platforms.filter(w=>enemyShotSolid(w)&&overlap(p,w)).reduce((y,w)=>Math.min(y,w.y),Infinity);
     if(Number.isFinite(floor))p.y=floor-p.h;
    }
    syncCamera(state.fly);
   }
  }
  return state[name];
 }
 function flightStep(dt){
  if(level===4&&M55.depthWalk90){mirrorTick55(dt);return}
  const p=player;
  const dx=Number(held.has('KeyD')||held.has('ArrowRight'))-Number(held.has('KeyA')||held.has('ArrowLeft'));
  const dy=Number(held.has('KeyS')||held.has('ArrowDown'))-Number(held.has('KeyW')||held.has('ArrowUp'));
  const step=dt*950/(Math.hypot(dx,dy)||1);
  if(level===4&&M93_ROOMS[M55.roomId93]?.right){
   const room=M93_ROOMS[M55.roomId93];
   p.x=clamp(p.x+dx*step,room.left,room.right-p.w);
   p.y=Math.min(room.floorY-p.h,p.y+dy*step);
  }else{
   p.x=clamp(p.x+dx*step,0,WORLD-p.w);
   p.y+=dy*step;
  }
  p.vx=p.vy=0;p.on=false;
  if(dx)p.face=dx;
  just={};
  syncCamera(true);
 }

 function exportSaves(){
  return srSaveSlots.exportSlot(srSaveSlots.getActiveSlot());
 }
 function importSaves(text){return srSaveSlots.importSlot(srSaveSlots.getActiveSlot(),text)}
 function clearSaves(){return srSaveSlots.clearSlot(srSaveSlots.getActiveSlot())}

 const panel=document.createElement('aside'),badge=document.createElement('output'),style=document.createElement('style');
 panel.id='devTools46';panel.hidden=true;panel.setAttribute('aria-labelledby','devToolsTitle46');
 badge.id='devCoords46';badge.hidden=true;
 style.textContent=
  '#devTools46,#devCoords46{position:fixed;z-index:1000;color:#f3e6c8;background:#102629f5;border:1px solid #cbb47c80;border-radius:12px;font:14px/1.45 system-ui,sans-serif}'+
  '#devTools46[hidden],#devCoords46[hidden],#devTools46 [hidden]{display:none!important}'+
  '#devTools46{top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));width:min(620px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:auto;padding:12px;box-sizing:border-box;box-shadow:0 12px 36px #0008}'+
  '#devTools46 header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}'+
  '#devTools46 h2,#devTools46 h3{margin:0;font-size:1em}#devTools46 h2{font-size:1.2em}'+
  '#devTools46 .dev-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(245px,100%),1fr));gap:8px}'+
  '#devTools46 section{display:grid;align-content:start;gap:6px;padding:8px;background:#152e31;border:1px solid #9483654d;border-radius:8px}'+
  '#devTools46 .dev-row{display:flex;flex-wrap:wrap;gap:5px;align-items:center}#devTools46 select,#devTools46 textarea{width:100%;box-sizing:border-box}'+
  '#devTools46 :is(button,select,textarea){padding:5px 8px;color:inherit;background:#102124;border:1px solid #a6905f80;border-radius:6px;font:inherit}'+
  '#devTools46 button:enabled{cursor:pointer}#devTools46 button:hover:enabled,#devTools46 button[aria-pressed="true"]{background:#645735;color:#fff7e0}'+
  '#devTools46 button:disabled{opacity:.42}#devTools46 :focus-visible{outline:2px solid #e3cf9a;outline-offset:1px}'+
  '#devTools46 .dev-saves{grid-column:1/-1}#devTools46 textarea{resize:vertical;min-height:3.4em}'+
  '#devTools46 [role="status"]{color:#d2dfcd}#devCoords46{left:10px;bottom:max(10px,env(safe-area-inset-bottom));padding:5px 8px;font-family:monospace;pointer-events:none}';
 const button=(id,label,game=false)=>'<button type="button" data-dev="'+id+'"'+(game?' data-game':'')+'>'+label+'</button>';
 panel.innerHTML='<header><h2 id="devToolsTitle46">制作人测试</h2>'+button('close','关闭 · F9')+'</header><div class="dev-grid">'+
  '<section><h3>章节与传送</h3><div class="dev-row">'+button('morning','序章 · 星庭初醒')+levelName.map((_,i)=>button('ch'+(i+1),'第 '+(i+1)+' 章')).join('')+'</div>'+
  '<select aria-label="星灯、检查点、首领与特色房间" data-target></select>'+button('teleport','传送到所选地点',true)+'</section>'+
  '<section><h3>事件与怪物房重打</h3><small>传送和重打会进入练习模式，离开本章后恢复正式进度。</small>'+
  button('replayHere','重打本区怪物房',true)+button('replayAll','重打当前章全部怪物房与首领',true)+button('perf','性能自检')+'</section>'+
  '<section><h3>星纹与探索</h3><div class="dev-row">'+button('unlock','解锁全部星纹、刻印与馈赠')+button('fan','月轮星纹')+button('double','苔光星纹')+
  button('none','卸下星纹')+button('feather','风羽滑翔')+'</div></section>'+
  '<section><h3>星针、生命与星能</h3><output data-growth></output><div class="dev-row">'+button('needleUp','星针 +1')+button('needleDown','星针 −1')+
  button('hpFull','生命回满',true)+button('hpUp','当前 +1 心',true)+button('hpDown','当前 −1 心',true)+button('heartUp','上限 +1 心')+button('heartDown','上限 −1 心')+
  button('energyFull','星能回满',true)+button('energyUp','星能 +2',true)+button('energyDown','星能 −2',true)+'</div></section>'+
  '<section><h3>资源与测试开关</h3><output data-resources></output><div class="dev-row">'+button('dustUp','✦ 星屑 +100')+button('dustDown','✦ 星屑 −100')+
  button('starsAll','地图星屑全收集',true)+button('starsAdd','地图星屑 +5',true)+button('flasks','星露瓶补满',true)+'</div><div class="dev-row">'+
  button('invincible','无敌锁血')+button('oneHit','高伤秒杀')+button('fly','穿墙飞行 · WASD / ↑↓←→')+button('coords','实时坐标')+'</div></section>'+
  '<section class="dev-saves"><h3>存档管理</h3><textarea rows="3" spellcheck="false" aria-label="存档 JSON" placeholder="导出的 JSON 会显示在这里，也可以粘贴备份。"></textarea>'+
  '<div class="dev-row">'+button('export','导出并复制')+button('import','导入存档')+button('askClear','清空存档')+'</div>'+
  '<div class="dev-row" data-clear hidden><span></span>'+button('cancelClear','取消')+button('clear','确认清空')+'</div><output role="status"></output></section></div>';
 document.head.append(style);document.body.append(panel,badge);
 const $dev=selector=>panel.querySelector(selector);
 const actionButton=id=>$dev('[data-dev="'+id+'"]');
 const select=$dev('[data-target]'),saveText=$dev('textarea'),notice=$dev('[role="status"]'),clearRow=$dev('[data-clear]');
 let displayedLevel=-2;
 function readout(){
  const p=player,feet=p.y+p.h;
  const floor=level===0?({up:'月城高廊',mid:'旧城主路',low:'沉月地宫'})[moonRow22]:
   level===1?(rootRoom454()?.name||(feet>730?'根下层':feet<0?'树冠层':'林地层')):
   level===2?'第 '+(forgeRoomAt460(p.x+p.w/2,feet-2).r+1)+' 层':
   level===3?(windRoomAt31()?.name||(feet>1000?'崖腹':feet<420?'高层':'街面')):'地面 / 空中';
  const mode=[state.invincible&&'无敌',state.oneHit&&'高伤',state.fly&&'穿墙',practice&&'练习',srPaused21&&'暂停',p.on?'着地':'空中'].filter(Boolean).join(' · ');
  return 'ch '+(level+1)+' / x '+Math.round(p.x)+' / y '+Math.round(p.y)+' · '+floor+' · '+mode;
 }
 function refresh(){
  const inGame=active();
  badge.hidden=!state.coords||!inGame;
  if(!badge.hidden)badge.textContent=readout();
  if(panel.hidden)return;
  const ch=inGame?level:-1;
  if(ch!==displayedLevel){
   displayedLevel=ch;
   const list=targets();
   select.replaceChildren(...groups.map((label,i)=>{
    const group=document.createElement('optgroup');group.label=label;
    group.append(...list.filter(p=>p.group===i).map(p=>new Option(p.name+' · '+Math.round(p.x)+', '+Math.round(p.y),p.id)));
    return group;
   }).filter(group=>group.children.length));
  }
  select.disabled=!inGame;
  panel.querySelectorAll('[data-game]').forEach(el=>el.disabled=!inGame);
  for(const id of ['replayHere','replayAll'])actionButton(id).disabled=!inGame||!events[level];
  for(const id of ['import','askClear'])actionButton(id).disabled=!!practice;
  actionButton('flasks').disabled=!inGame||!journey452();
  for(const name of Object.keys(state))actionButton(name).setAttribute('aria-pressed',String(state[name]));
  for(const kind of ['fan','double','none'])actionButton(kind).setAttribute('aria-pressed',String(relics459.equip===kind));
  actionButton('feather').setAttribute('aria-pressed',String(rv33Feather()));
  $dev('[data-growth]').textContent='星针 '+G30.needle+' / 5 · 生命 '+(inGame?player.hp+'/':'')+growthMaxHp30()+(inGame?' · 星能 '+g30En+'/'+g30EnMax:'');
  $dev('[data-resources]').textContent='✦ 星屑 '+G30.stardust+(inGame?' · 地图 '+score+'/'+total:'')+(inGame&&journey452()?' · 星露瓶 '+supplyState452(journey452()).bottles+'/2':'');
 }
 function show(open){
  panel.hidden=!open;clearRow.hidden=true;
  if(open){held.clear();resetButtons();if(M37.open)map37Close(true);displayedLevel=-2;refresh()}
  else if(panel.contains(document.activeElement))document.activeElement.blur();
 }
 function hotkey(e){
  if(stardustCapture||e.ctrlKey||e.altKey||e.metaKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat)show(panel.hidden);
 }
 function confirmSave(id){
  const slot=srSaveSlots.getActiveSlot(),overwrite=id==='import';
  clearRow.dataset.operation=id;
  clearRow.querySelector('span').textContent=(overwrite?'导入备份并覆盖':'清空')+'存档位 '+slot+' 的全部进度？';
  actionButton('clear').textContent=overwrite?'确认覆盖':'确认清空';
  clearRow.hidden=false;actionButton('cancelClear').focus();
 }
 function practiceAction(ok){
  if(ok){show(false);srToast21('练习模式 · 本次进度不会写入存档',3000)}
  return ok;
 }
 const actions={
  close:()=>show(false),
  morning(){show(false);if(srPaused21)srPause21(false);if(playing)returnToChapters();return menu21.launch({chapter:0,morning:true})},
  teleport:()=>practiceAction(teleport(select.value)),
  replayHere:()=>practiceAction(replayHere()),
  replayAll:()=>practiceAction(replayAll()),
  perf(){show(false);if(srPaused21)srPause21(false);return perf24SelfTest()},
  unlock:()=>unlockAll(),
  fan:()=>equip('fan'),double:()=>equip('double'),none:()=>equip('none'),feather:()=>setFeather(!rv33Feather()),
  needleUp:()=>changeNeedle(1),needleDown:()=>changeNeedle(-1),hpFull:()=>setHp(growthMaxHp30()),
  hpUp:()=>setHp(player.hp+1),hpDown:()=>setHp(player.hp-1),heartUp:()=>changeHearts(1),heartDown:()=>changeHearts(-1),
  energyFull:()=>changeEnergy(g30EnMax),energyUp:()=>changeEnergy(2),energyDown:()=>changeEnergy(-2),
  dustUp:()=>g30ChangeDust(100),dustDown:()=>g30ChangeDust(-100),starsAll:()=>collectStars(Infinity),starsAdd:()=>collectStars(5),flasks:refillFlasks,
  askClear:()=>confirmSave('askClear'),
  cancelClear:()=>{clearRow.hidden=true;actionButton(clearRow.dataset.operation).focus()},
  async export(){
   saveText.value=exportSaves();
   try{await navigator.clipboard.writeText(saveText.value);notice.textContent='备份已复制。'}
   catch{saveText.focus();saveText.select();notice.textContent=document.execCommand('copy')?'备份已复制。':'已选中备份，请按 Ctrl+C 复制。'}
  },
  import:()=>confirmSave('import'),
  clear(){
   if(clearRow.hidden||practice)return false;
   actions.cancelClear();
   return clearRow.dataset.operation==='import'?importSaves(saveText.value):clearSaves();
  }
 };
 panel.addEventListener('click',async e=>{
  const el=e.target.closest('button[data-dev]');if(!el)return;
  if(!clearRow.hidden&&!clearRow.contains(el))return;
  const id=el.dataset.dev;notice.textContent='';
  try{
   if(/^ch[1-7]$/.test(id)){el.disabled=true;try{await launch(Number(id.slice(2)))}finally{el.disabled=false}}
   else if(Object.hasOwn(state,id))setToggle(id,!state[id]);
   else if(await actions[id]()===false&&id!=='feather')notice.textContent='操作未完成，请检查当前章节和浏览器存档权限。';
  }catch(error){notice.textContent='操作未完成 · '+error.message}
  refresh();
 });
 UIManager.game(e=>{
  if(textInput(e.target)||stardustCapture||e.ctrlKey||e.altKey||e.metaKey)return;
  if(state.fly&&active()&&!srPaused21&&directions.includes(e.code)){
   e.preventDefault();e.stopImmediatePropagation();held.add(e.code);
  }
 },90);
 window.addEventListener('keyup',e=>held.delete(e.code),true);
 window.addEventListener('blur',()=>held.clear());
 document.addEventListener('focusin',e=>{if(textInput(e.target)){held.clear();if(panel.contains(e.target))resetButtons()}});
 const normalHurt=hurt;
 hurt=function(kind){if(!state.invincible)return normalHurt(kind)};
 setInterval(refresh,120);
 return {get invincible(){return state.invincible},get oneHit(){return state.oneHit},get fly(){return state.fly},get testUnlocks(){return unlocks.all},
  get practice(){return !!practice},
  show,hotkey,launch,targets,teleport,replayHere,replayAll,changeNeedle,unlockAll,equip,setFeather,setToggle,
  changeHearts,setHp,changeEnergy,changeDust:g30ChangeDust,collectStars,refillFlasks,exportSaves,importSaves,clearSaves,flightStep,addTestRelics};
})();
window.devTools=devTools;
