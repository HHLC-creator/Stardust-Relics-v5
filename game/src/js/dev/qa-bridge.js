// ================= 开发环境只读遥测与分帧接口（仅在 URL 含 ?qa=1 时激活，正式发行零开销、零暴露） =================
(()=>{
 if(typeof location==='undefined'||!/[?&]qa=1\b/.test(location.search))return;
 const qa={
  morning96:()=>morning96.probe(),morningAudio96:()=>morning96.audio(),
  chapter96:()=>({hp:player.hp,total,score,en:g30En,level,playing}),
  dialogue96:()=>openDialogue18('晨光碑文',['星庭初醒','一路顺风'],{skin:'parchment'}),
  version:'stardust-qa-v1',
  recording:false,
  frames:[],
  maxFrames:900,
  lastTs:performance.now(),
  lastCamY:null,
  snapshot(){
   const p=typeof player!=='undefined'&&player?player:null;
   const m=typeof M55!=='undefined'&&M55?M55:null;
   const fs=typeof forestState!=='undefined'&&forestState?forestState:null;
   const curLevel=typeof level!=='undefined'?level:-1;
   const art=curLevel===1?Object.fromEntries(Object.entries(CH2_ART).map(([k,im])=>[k,{ok:!!im.decoded60,w:im.naturalWidth,h:im.naturalHeight}])):typeof CH5_ART!=='undefined'?Object.fromEntries(
    Object.entries(CH5_ART).map(([k,im])=>[k,{ok:!!(im&&im.complete&&im.naturalWidth>0),w:im?.naturalWidth||0,h:im?.naturalHeight||0}])
   ):null;
   const b=m&&m.boss?{alive:!!m.boss.alive,engaged:!!m.boss.engaged,phase:m.boss.phase,hp:m.boss.hp,maxHp:m.boss.maxHp}:null;
   const roster=curLevel===1?enemies.map(({id,type,x,y,hp,alive,mode,timer})=>({id,type,x,y,hp,alive,mode,timer})):m&&Array.isArray(m.enemies)?m.enemies.map(e=>({
    type:e.type,x:Math.round(e.x),y:Math.round(e.y),hp:e.hp,alive:!!e.alive,
    submerged:!!e.submerged,state:e.state||'',shield:!!e.shield
   })):[];
   return {
    title:document.title,
    roomId:m?.roomId93,transition:m?.depthWalk90?.mode||null,transitionTime:m?.depthWalk90?.t||0,
    level:typeof level!=='undefined'?level:-1,
    selectedLevel:typeof selectedLevel!=='undefined'?selectedLevel:-1,
    playing:typeof playing!=='undefined'?!!playing:false,
    zone:curLevel===1?(typeof forestCurrentArea==='function'?forestCurrentArea():''):(m?m.zoneId:''),
    realm:curLevel===1?'forest':(m?m.realm||((p&&p.y+p.h>550)?'under':'surface'):''),
    forest:curLevel===1&&fs?{
     checkpoint:fs.checkpoint,
     artReady:Object.keys(art).length>=6&&Object.values(art).every(a=>a.ok&&a.w&&a.h),
     chain:[...ea61Progress],
     vineWallOpened54:!!fs.vineWallOpened54,
     abyssElite60:!!fs.abyssElite60,
     abyssNest59:!!fs.abyssNest59,
     abyssLoop59:!!fs.abyssLoop59,
     abyssGate59:!!fs.abyssGate59,
     nestTrial:typeof nestTrialActive62==='function'?nestTrialActive62():false,
     nestPhase:typeof nestTrial62!=='undefined'&&nestTrial62?nestTrial62.phase:'',
     ritualActive:typeof spearRitualActive62==='function'?spearRitualActive62():false,
     nestWebAlive:typeof nestWeb62!=='undefined'?!!nestWeb62.alive:false,
     root:{
      door:!!fs.rootDoor454,
      note:!!fs.rootNote454,
      cache66:!!fs.rootCache66,
      clog:!!fs.rootClog454,
      loop:!!fs.rootLoop454,
      bloom:!!fs.rootBloom454,
      lantern:!!fs.rootLantern454,
      dust66:!!fs.rootDust66,
      flaskMax:typeof supplyMax452==='function'?supplyMax452():2,
      springpulseOwned:typeof srOwn21==='function'?srOwn21('springpulse'):false
     },
     gates22:[...(fs.gates22||[])]
    }:null,
    score:typeof score!=='undefined'?score:0,
    total:typeof total!=='undefined'?total:0,
    player:p?{
     x:+p.x.toFixed(1),y:+p.y.toFixed(1),w:p.w,h:p.h,feetY:+(p.y+p.h).toFixed(1),
     vx:+p.vx.toFixed(1),vy:+p.vy.toFixed(1),on:!!p.on,face:p.face,
     hp:p.hp,jumps:p.jumps,dashReady:!!p.dashReady,inv:+(p.inv||0).toFixed(2)
    }:null,
    camera:{
     x:typeof cam!=='undefined'?+cam.toFixed(1):0,
     y:typeof camY!=='undefined'?+camY.toFixed(1):0,
     groundY:m&&typeof m.groundY==='number'?+m.groundY.toFixed(1):null
    },
    diveAnim:m?+m.diveAnim.toFixed(3):0,
    flags:m&&m.s?{...m.s.flags}:{},
    lamps:m&&m.s?[...m.s.lamps]:[],
    boss:b,
    aliveEnemies:roster.filter(e=>e.alive).length,
    enemies:roster,
    art
   };
  },
  getFlag(k){
   return typeof mirrorFlag55==='function'?!!mirrorFlag55(k):false;
  },
  devWarp(x,y){
   // 仅在开发者专项测试模式 (--mode dev) 下调用；正常玩家模式严禁调用
   if(typeof level!=='undefined'&&level===1&&typeof forestPlace==='function'){
    if(typeof forestState!=='undefined'&&forestState){
     forestState.sigil=true;forestState.heartLit=true;forestState.windLift=true;forestState.vineWallOpened54=true;
     if(typeof forestApplySeal==='function')forestApplySeal();
    }
    forestPlace({x,y});
    return true;
   }
   if(typeof mirrorPlace55==='function'){
    if(typeof M55!=='undefined'&&M55)M55.realm=y>550?'under':'surface';
    mirrorPlace55(x,y);
    return true;
   }
   return false;
  },
  devPrepMend(){
   // 仅 ?qa=1 开发者专项测试用：设残血与 4 格星能，用于按真实 F 键验收「凝息星华」特效与回血
   if(typeof player!=='undefined'&&player){
    player.hp=1;
    if(typeof srHp21==='function')srHp21();
    if(typeof g30En!=='undefined'&&typeof g30EnGain==='function')g30EnGain(6);
    return {hp:player.hp,en:typeof g30En!=='undefined'?g30En:0};
   }
   return null;
  },
  devClearNestWave62(){
   if(typeof enemies==='undefined')return 0;
   let n=0;
   for(const e of enemies)if(e.nestTrial62&&e.alive){e.hp=0;e.alive=false;n++}
   return n;
  },
  devTestFreeBean62(){
   if(typeof g30En!=='undefined'&&typeof g30EnSpend==='function'&&g30En>0)g30EnSpend(g30En);
   const before=typeof shots!=='undefined'?shots.length:0;
   return {en:typeof g30En!=='undefined'?g30En:-1,shotsBefore:before};
  },
  devShotCount62(){
   return typeof shots!=='undefined'?shots.length:0;
  },
  devRootP66(step){
   if(typeof level==='undefined'||level!==1||typeof forestState==='undefined')return null;
   if(step==='place_flask'){forestPlace({x:920,y:300});return {ok:true,flaskOk:!!CH2_ART.flask?.decoded60}}
   if(step==='place_entrance'){forestState.rootDoor454=false;forestRootSync454();forestPlace({x:790,y:610});return {ok:true}}
   if(step==='test_gate_open'){
    forestState.sigil=true;forestState.windLift=true;forestState.gates22=['root'];forestState.rootDoor454=false;
    forestRootSync454();forestPlace({x:1190,y:300});
    const gate=FOREST_GATES22.find(g=>g.id==='root');
    srGateUse22(gate);
    const opts=M37?.travel?.opts||[];
    const gIdx=opts.findIndex(o=>o.id==='garden');
    if(gIdx>=0){M37.sel=gIdx;m37Chrome()}
    return {
     mapOpen:!!M37?.open,
     hasGardenOpt:gIdx>=0,
     gardenOpt:gIdx>=0?opts[gIdx]:null
    };
   }
   if(step==='test_gate_go'){
    if(M37?.travel)m37Go();
    return {going:!!M37?.going};
   }
   if(step==='test_gate_after'){
    return {
     mapOpen:!!M37?.open,
     rootDoor454:!!forestState.rootDoor454,
     px:Math.round(player.x),py:Math.round(player.y+player.h),
     hasVestibule:platforms.some(p=>p.id==='root-vestibule')
    };
   }
   if(step==='rain_chest'){
    const beforeDust=G30.stardust;
    forestState.rootDoor454=true;forestRootSync454();
    forestPlace({x:1385,y:1290});forestTick(0.016);
    const goalBefore=forestObjective447().title;
    const labelBefore=forestTarget?.label||'';
    forestInteract();forestTick(0.016);
    return {beforeDust,afterDust:G30.stardust,rootCache66:!!forestState.rootCache66,goalBefore,labelBefore};
   }
   if(step==='water_clog'){
    forestState.seed=true;forestState.windLift=true;forestState.rootClog454=false;forestRootSync454();
    forestPlace({x:2360,y:1550});forestTick(0.016);
    return {goal:forestObjective447().title,clogAlive:platforms.some(p=>p.id==='root-clog')};
   }
   if(step==='break_and_ready'){
    rootBreak454();
    const beforeDust=G30.stardust,beforeMax=supplyMax452();
    forestPlace({x:3440,y:1550});forestTick(0.016);
    return {beforeDust,beforeMax,clogCleared:!!forestState.rootClog454,goalAtTree:forestObjective447().title,targetLabel:forestTarget?.label||''};
   }
   if(step==='bloom_tree'){
    forestInteract();
    rootBloomTime454=3.2;forestRootTick454(0.016);forestTick(0.016);supplyHud452();
    return {
     rootBloom454:!!forestState.rootBloom454,
     rootLantern454:!!forestState.rootLantern454,
     flaskMax:supplyMax452(),
     bottles:supplyState452(forestState).bottles,
     hudFlaskText:document.getElementById('nectar452')?.textContent||'',
     springpulseOwned:srOwn21('springpulse'),
     springpulseEquipped:srHas21('springpulse'),
     mendDur:typeof mendDuration66==='function'?mendDuration66():-1,
     afterDust:G30.stardust,
     toast:document.getElementById('forestNotice')?.textContent||''
    };
   }
   return null;
  },
  async devVerify75(step){
   if(step==='shaft_setup'){
    await menu21.launch({chapter:2,resume:false},{direct:true});
    forge460.driveClear09=true;forge460.chain=true;forge460.regulator12=true;forge460.coolClear09=false;
    forgePlace460(9400,2170);
    const started=forgeStart09('escape');
    forgePlace460(9530,420);
    forgeAfter460();
    return {level,playing,started,phase:forgeRun09?.phase13,targetKind:forgeTarget460?.kind||null,leverBefore:forgeRun09?.leverAt19};
   }
   if(step==='shaft_after'){
    return {leverAfter:forgeRun09?.leverAt19,stage:document.getElementById('forgeStage09')?.textContent||'',targetKind:forgeTarget460?.kind||null};
   }
   if(step==='mobs_showcase'){
    await menu21.launch({chapter:0,resume:false},{direct:true});
    player.x=3440;player.y=MOON_UP22-player.h;player.vx=0;player.vy=0;
    enemies=enemies.filter(e=>!e.qa75);
    const add=(type,x,y)=>enemies.push({x,y,l:x-60,r:x+60,v:30,vel:0,turn:0,hp:5,flash:0,alive:true,type,baseY:y,cool:2.5,warn:type==='charger'?.3:0,qa75:true});
    add('charger',3570,MOON_UP22-29);
    add('knight',3670,MOON_UP22-29);
    add('wisp',3620,MOON_UP22-115);
    add('turret',3780,MOON_UP22-29);
    add('bat',3770,MOON_UP22-115);
    cam=3300;camY=-440;
    return {level,playing,count:enemies.filter(e=>e.qa75).length};
   }
   if(step==='gate_rescue'){
    if(level!==0)await menu21.launch({chapter:0,resume:false},{direct:true});
    moonProgress.seals22=['a'];moonProgress.gate22=false;moonGateOpen22=0;
    if(!platforms.some(b=>b.gate22))platforms.push({...MOON_GATE22,gate22:true});
    const gate=platforms.find(b=>b.gate22);
    // Test 1: warp player east of closed gate -> verify auto-rescue back to west lamp!
    player.x=4950;player.y=GROUND-player.h;player.vx=0;player.vy=0;
    moonTick22(0.016);
    const rescuedX=Math.round(player.x);
    const toast=document.getElementById('moonToast')?.textContent||'';
    // Position nicely to showcase stone gate + sky moon-seal curtain
    player.x=4620;player.y=GROUND-player.h;cam=4320;camY=-60;
    return {level,gateY:gate?.y,gateH:gate?.h,rescuedX,toast};
   }
   if(step==='aegis_rework'){
    const meta={cost:STAR_ARTS_REG.aegis.cost,cd:STAR_ARTS_REG.aegis.cooldown};
    g30LearnArt('aegis');g30SetArtSlot(0,'aegis');
    g30En=3;g30EnRender();artTimers72.clear();
    player.x=1800;player.y=GROUND-player.h;player.vx=0;player.vy=0;player.inv=0;player.hp=3;
    const dummy={x:1875,y:GROUND-29,l:1750,r:1950,v:0,vel:0,turn:0,hp:8,flash:0,alive:true,type:'slime',baseY:GROUND-29,cool:5,qa75:true};
    enemies.push(dummy);
    const used=useArt72('aegis');
    const enAfterCast=g30En;
    // Test environmental hazard is NOT blocked by aegis
    const hpBeforeEnv=player.hp;
    hurt('env');
    const hpAfterEnv=player.hp;
    player.inv=0;
    // Now fire enemy shot right into shield to trigger counter-shockwave!
    const shot={x:player.x+player.w/2+26,y:player.y+21,vx:-200,vy:0,life:2,r:7,col:'#ffe496'};
    enemyShots.push(shot);
    const blocked=aegisBlockShot74(shot);
    const enAfterCounter=g30En;
    const dummyHpAfter=+dummy.hp.toFixed(2);
    const hasBlast=emberBlasts74.some(b=>b.aegisBlast);
    // Test enemy melee contact is ALSO blocked by aegis on a second cast!
    aegis74=null;artTimers72.clear();player.inv=0;g30En=3;
    useArt72('aegis');
    const hpBeforeMelee=player.hp;
    hurt(); // combat hit!
    const hpAfterMelee=player.hp;
    const enAfterMelee=g30En;
    if(emberBlasts74.length)emberBlasts74[emberBlasts74.length-1].t=.09;
    cam=1420;camY=0;
    return {meta,used,enAfterCast,hpBeforeEnv,hpAfterEnv,blocked,enAfterCounter,dummyHpAfter,hasBlast,hpBeforeMelee,hpAfterMelee,enAfterMelee};
   }
   if(step==='art2_key_prep'){
    g30LearnArt('crescent');g30LearnArt('aegis');
    g30SetArtSlot(0,'crescent');g30SetArtSlot(1,'aegis');
    g30En=6;g30EnRender();artTimers72.clear();aegis74=null;crescent73=null;
    return {label0:artKey72(0),label1:artKey72(1),slots:[...G30.artSlots]};
   }
   if(step==='art2_key_state'){
    return {aegisActive:!!aegis74,crescentActive:!!crescent73,en:g30En,label1:artKey72(1)};
   }
   if(step==='art2_rebind_O'){
    stardustSlots.art2[0]='KeyO';stardustApply();
    aegis74=null;artTimers72.clear();g30En=6;
    return {label1AfterRebind:artKey72(1)};
   }
   return null;
  },
  async devVerify76(step){
   if(step==='mobs_and_core'){
    await menu21.launch({chapter:2,resume:false},{direct:true});
    forge460.power=true;forge460.chain=true;forge460.wheel=true;forge460.driveClear09=true;forge460.coolClear09=true;
    const r=forgeRooms460[2],f=r.f;
    forgePlace460(r.x+420,f);
    enemies=enemies.filter(e=>!e.qa76);
    const add=(type,dx,extra={})=>{
     const e=forgeNewEnemy09(2,dx,type,6,extra.fly09?f-140:f-29);
     Object.assign(e,{qa76:true,arrival12:0},extra);
     if(extra.warn)e.ai09.state='windup';
     enemies.push(e);return e;
    };
    add('crawler',540);
    add('knight',650,{warn:true});
    add('archer',770,{warn:true});
    add('heavy',910);
    add('overseer',1060,{warn:true});
    add('drone',830,{fly09:true});
    cam=r.x+160;forgeCamera460=f-610;
    return {level,room:2,mobs:enemies.filter(e=>e.qa76).length};
   }
   if(step==='keeper_rest'){
    const r=forgeRooms460[1],f=r.f;
    forgePlace460(r.x+520,f);
    cam=r.x+140;forgeCamera460=f-610;
    return {room:1,keeperRoom:r.name};
   }
   if(step==='agnes_boss'){
    forge460.sentryRelays20=3;forge460.guard=true;forge460.westRecords14=true;forge460.westInterlock14=true;forge460.wardenDown17=false;
    const r=forgeRooms460[30],f=r.f;
    forgePlace460(r.x+640,f);
    if(!forgeWarden17&&typeof forgeWardenStartFight17==='function')forgeWardenStartFight17();
    if(forgeWarden17){forgeWarden17.stage='open';forgeWarden17.phase=2;forgeWarden17.hp=forgeWarden17.maxHp*.52;forgeWarden17.clock=.2;}
    cam=r.x+240;forgeCamera460=f-610;
    return {room:30,bossActive:!!forgeWarden17,stage:forgeWarden17?.stage||''};
   }
   if(step==='ember_vista'){
    forge460.wardenDown17=true;forgeWarden17=null;
    const r=forgeRooms460[31],f=r.f;
    forgePlace460(r.x+820,f);
    cam=r.x+420;forgeCamera460=f-620;
    return {room:31,skyBaked:!!forgeSkyCanvas76};
   }
   return null;
  },
  async devVerify77(step){
   const simPogo=(px,py)=>{
    player.x=px;player.y=py;player.on=false;player.vy=120;player.attackAngle=Math.PI/2;player.attackId++;
    pogoStart24(player);
    if(!POGO24.done)pogoTick24(0.016);
    return {bounced:player.vy===-585,vy:player.vy,done:POGO24.done};
   };
   if(step==='pogo_ch3'){
    forge460.power=true;forge460.chain=true;forge460.wheel=true;forge460.driveClear09=true;forge460.coolClear09=true;
    forge460.sentryRelays20=3;forge460.guard=true;forge460.westRecords14=true;forge460.westInterlock14=true;forge460.wardenDown17=false;
    const r=forgeRooms460[30],f=r.f;
    // 1) Test Ch3 fly09 rotor drone pogo
    const drone=forgeNewEnemy09(30,520,'drone',4,f-130);drone.fly09=true;drone.arrival12=0;enemies.push(drone);
    const droneHp0=drone.hp;
    const rDrone=simPogo(drone.x-14,drone.y-58);
    const droneHp1=drone.hp;
    // 2) Test Ch3 Boss Agnes pogo in armored wake stage (clang + bounce, 0 damage)
    forgePlace460(r.x+640,f);
    if(!forgeWarden17)forgeWardenStartFight17();
    forgeWarden17.stage='wake';
    const agnesHp0=forgeWarden17.hp;
    const rWake=simPogo(forgeWarden17.x-14,f-235);
    const agnesHp1=forgeWarden17.hp;
    // 3) Test Ch3 Boss Agnes pogo in open stage (damage + bounce!)
    forgeWarden17.stage='open';
    const rOpen=simPogo(forgeWarden17.x-14,f-235);
    const agnesHp2=+forgeWarden17.hp.toFixed(2);
    return {drone:{...rDrone,hp0:droneHp0,hp1:droneHp1},agnesWake:{...rWake,hp0:agnesHp0,hp1:agnesHp1},agnesOpen:{...rOpen,hp1:agnesHp1,hp2:agnesHp2}};
   }
   if(step==='pogo_ch1_ch5'){
    // Ch1 Moon Watcher continuous pogoTick24 test
    await menu21.launch({chapter:0,resume:false},{direct:true});
    boss.alive=true;boss.hp=10;boss.maxHp=10;boss.engaged451=true;boss.state451='fight';
    const b1Hp0=boss.hp;
    const rCh1=simPogo(boss.x-14,boss.y-50);
    const b1Hp1=+boss.hp.toFixed(2);
    // Ch5 Mirror enemy + Tide Watcher Boss pogo test
    await menu21.launch({chapter:4,resume:false},{direct:true});
    const mEnemy=M55.enemies.find(e=>e.alive&&!e.submerged)||M55.enemies[0];
    if(mEnemy){mEnemy.alive=true;mEnemy.submerged=false;mEnemy.hp=5;mEnemy.shield=false;}
    const meHp0=mEnemy?mEnemy.hp:-1;
    const rCh5E=mEnemy?simPogo(mEnemy.x-14,mEnemy.y-66):null;
    const meHp1=mEnemy?+mEnemy.hp.toFixed(2):-1;
    const mb=M55.boss;mb.alive=true;mb.engaged=true;mb.hp=20;mb.maxHp=20;
    const mbHp0=mb.hp;
    const rCh5B=simPogo(mb.x-14,mb.y-135);
    const mbHp1=+mb.hp.toFixed(2);
    return {ch1Boss:{...rCh1,hp0:b1Hp0,hp1:b1Hp1},ch5Enemy:{...rCh5E,hp0:meHp0,hp1:meHp1},ch5Boss:{...rCh5B,hp0:mbHp0,hp1:mbHp1}};
   }
   return null;
  },
  async devVerify78(step){
   const stepFrames=(n)=>{for(let i=0;i<n;i++)update(1/60);};
   if(step==='gates_and_shot0'){
    await menu21.launch({chapter:2,resume:false},{direct:true});
    forgePlace460(1260,610);
    stepFrames(25);
    const feet0=Math.round(player.y+player.h);
    const edge0=forgeEdges460.find(e=>e.vertical&&e.a===0&&e.b===8);
    const pass0Before=forgePassageOpen05(edge0);
    forgePlace460(4960,1390);
    stepFrames(25);
    const feet10=Math.round(player.y+player.h);
    const edge10=forgeEdges460.find(e=>e.vertical&&e.a===10&&e.b===18);
    const pass10Before=forgePassageOpen05(edge10);
    forge460.checkpoint=16;
    const oldSaveSafe=forgeAct2HatchOpen78();
    forge460.checkpoint=0;
    forge460.chain=true;forge460.wheel=true;forge460.power=true;forgeSync460();
    stepFrames(90);
    const pass0After=forgePassageOpen05(edge0);
    const pass10After=forgePassageOpen05(edge10);
    const g0=forgeDoors460.find(d=>d.id==='act2-gate-0')?.progress;
    const g10=forgeDoors460.find(d=>d.id==='act2-gate-10')?.progress;
    await menu21.launch({chapter:2,resume:false},{direct:true});
    forgePlace460(1100,610);
    cam=760;forgeCamera460=610-H/scale*.76;
    return {feet0,pass0Before,feet10,pass10Before,oldSaveSafe,pass0After,pass10After,g0,g10};
   }
   if(step==='lava_zero_flash'){
    await menu21.launch({chapter:2,resume:false},{direct:true});
    window.devTools.setToggle('invincible',false);
    const r3=forgeRooms460[3],r11=forgeRooms460[11];
    const lava3=forgeLava460.find(a=>a.room===3);
    const lava11=forgeLava460.find(a=>a.room===11);
    forgePlace460(r3.x+720,r3.f);
    player.hp=5;stepFrames(8);
    const safe3Before={...forgeSafe460};
    player.x=r3.x+1000;player.y=r3.f-18;player.vy=180;player.on=false;
    const rooms3=new Set(),plans3=new Set();
    let maxCamJump3=0,prevCam3=cam;
    for(let i=0;i<25;i++){
     update(1/60);
     rooms3.add(forgeRoomAt460(player.x+player.w/2,player.y+player.h*.52).id);
     plans3.add(forgeRoomViewPlan04().q.id);
     maxCamJump3=Math.max(maxCamJump3,Math.abs(cam-prevCam3));
     prevCam3=cam;
    }
    const hpAfter3=player.hp,pxAfter3=Math.round(player.x);
    forgePlace460(r11.x+720,r11.f);
    player.hp=5;stepFrames(8);
    player.x=r11.x+1050;player.y=r11.f-18;player.vy=180;player.on=false;
    const rooms11=new Set(),plans11=new Set();
    for(let i=0;i<25;i++){
     update(1/60);
     rooms11.add(forgeRoomAt460(player.x+player.w/2,player.y+player.h*.52).id);
     plans11.add(forgeRoomViewPlan04().q.id);
    }
    const hpAfter11=player.hp,pxAfter11=Math.round(player.x);
    window.devTools.setToggle('invincible',true);
    return {
     lava3Y:lava3?.y-r3.f,lava11Y:lava11?.y-r11.f,
     safe3BeforeX:Math.round(safe3Before.x-r3.x),
     rooms3:[...rooms3],plans3:[...plans3],hpAfter3,rescued3Dx:pxAfter3-r3.x,maxCamJump3:+maxCamJump3.toFixed(1),
     rooms11:[...rooms11],plans11:[...plans11],hpAfter11,rescued11Dx:pxAfter11-r11.x
    };
   }
   if(step==='shot_room2_board'){
    forge460.chain=true;forge460.wheel=false;forge460.power=false;forge460.westInterlock14=false;forge460.guard=false;
    const r=forgeRooms460[2];forgePlace460(r.x+710,r.f);
    cam=r.x+320;forgeCamera460=r.f-H/scale*.76;
    return {room:2};
   }
   if(step==='shot_room10_cue'){
    forge460.chain=true;forge460.regulator12=false;forge460.power=false;
    const r=forgeRooms460[10];forgePlace460(r.x+260,r.f);
    cam=r.x;forgeCamera460=r.f-H/scale*.76;
    return {room:10};
   }
   if(step==='shot_room9_bench'){
    forge460.chain=true;forge460.regulator12=false;forge460.power=false;
    const r=forgeRooms460[9];forgePlace460(forgeRegulatorPoint12.x+110,r.f);
    cam=r.x+200;forgeCamera460=r.f-H/scale*.76;
    return {room:9};
   }
   return null;
  },
  async devVerify79(step){
   const stepFrames=(n)=>{for(let i=0;i<n;i++)update(1/60);};
   if(step==='spawn_no_teleport'){
    await menu21.launch({chapter:2,resume:false},{direct:true});
    // 1) Room 5 (传动总室) combat room: stand directly ON TOP of warning box!
    forgePlace460(9600,610);
    forgeStart09('combat');
    stepFrames(120); // pass pending=1.8s so arrivals12 populate
    const w0=forgeRun09?.arrivals12?.[0];
    if(!w0)return {error:'no arrival queued'};
    const lockX=w0.x,lockY=w0.y,lockType=w0.type;
    // Deliberately park player right on top of the yellow warning box!
    player.x=lockX-14;player.y=w0.f-player.h;player.vx=0;player.vy=0;player.on=true;
    const beforeCount=enemies.filter(e=>e.main09).length;
    // Advance until warning materializes (~0.8s = 52 frames)
    stepFrames(55);
    const spawned=enemies.filter(e=>e.main09).find(e=>Math.abs(e.x-lockX)<2&&Math.abs(e.y-lockY)<2);
    const spawnedAll=enemies.filter(e=>e.main09).map(e=>({x:Math.round(e.x),y:Math.round(e.y),arrival12:+((e.arrival12||0).toFixed(2))}));
    const spawnDrift=spawned?{dx:+(spawned.x-lockX).toFixed(2),dy:+(spawned.y-lockY).toFixed(2)}:null;
    // Keep player parked right next to the spawned enemy through the entire arrival12 hold (~0.55s = 36 frames)
    if(spawned){
     player.x=spawned.x-14;player.y=w0.f-player.h;
     stepFrames(38);
    }
    const postHoldDrift=spawned?{dx:+(spawned.x-lockX).toFixed(2),dy:+(spawned.y-lockY).toFixed(2),arrival12:spawned.arrival12}:null;
    // 2) Room 22 (重锤车间) Siege wave: verify standing right on top of siege enemy NEVER teleports it to Room 5!
    forgeRun09=null;
    forge460.power=true;forge460.chain=true;forge460.wheel=true;forge460.driveClear09=true;forge460.coolClear09=true;
    const r22=forgeRooms460[22];forgePlace460(r22.x+480,r22.f);
    forgeStartSiege74();
    stepFrames(55); // pass pending=0.8s so siege wave 1 spawns
    const s0=enemies.find(e=>e.siege74&&e.alive);
    const sLockX=s0?.x,sLockRoom=s0?.room;
    if(s0){player.x=s0.x-14;player.y=r22.f-player.h;stepFrames(50);}
    const siegeDrift=s0?{roomBefore:sLockRoom,roomAfter:s0.room,xBefore:Math.round(sLockX),xAfter:Math.round(s0.x),teleportedToRoom5:s0.x<10800}:null;
    return {lockX,lockY,lockType,beforeCount,spawnDrift,postHoldDrift,spawnedAll,siegeDrift};
   }
   return null;
  },
  devVerify80(step){
   if(level!==3||!wind23)return {err:'not in ch4'};
   if(step==='eco'){
    player.x=1520;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=1040;camY=-40;
    return {
     legacyMobs:enemies.length,
     townWindMobs:windMobs24.filter(m=>m.x<3800).length,
     gustInTown:windGustOn24(),
     pylonAt5090:platforms.some(b=>b.kind==='pylon'&&b.x>5000&&b.x<5200),
     houseAt4600:WIND_HOUSES23.some(h=>h.x>=4550&&h.x<=4750),
     totalWindMobs:windMobs24.length
    };
   }
   if(step==='square'){
    player.x=3100;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=2540;camY=-50;
    return {ok:true,row:wind23.row};
   }
   if(step==='dummy'){
    player.x=3210;player.y=610-player.h;g30En=0;
    const hit=windDummyHit80(3225,580,0,72);
    return {hit,sway:WIND_DUMMY80.sway,v:WIND_DUMMY80.v,en:g30En};
   }
   if(step==='openShop'){
    g30ChangeDust(1500);openBellShop80(true);
    return {dust:G30.stardust,open:bellShopOpen80};
   }
   if(step==='buyShop'){
    const btns=[...document.querySelectorAll('#bs80List button')];
    const countBefore=btns.length;
    for(let i=0;i<countBefore;i++){
     const b=document.querySelector('#bs80List button:not(:disabled)');
     if(b)b.click();
    }
    const res={countBefore,skills:[...G30.skills],hasShopShard:G30.shards.includes('w_shop'),dustLeft:G30.stardust};
    openBellShop80(false);
    return res;
   }
   if(step==='bread'){
    player.hp=1;g30ChangeDust(200);
    const bakery=WIND_HOUSES23.find(h=>h.room===0);
    wind23.inRoom=0;wind23.roomFrom=windDoorOf31(bakery);
    const R=windRoomAt31();
    player.x=R.x0+564;player.y=WIND_FY31-player.h;
    const hasBreadTarget=windTargets23().some(t=>t.k==='buyBread80');
    windInteract23();
    const hpAfterBuy=player.hp,maxHp=growthMaxHp30(),shieldAfterBuy=G30.breadShield80,hpTextWithShield=growthHpText30();
    player.inv=0;hurt('enemy');
    const hpAfterHit=player.hp,shieldAfterHit=G30.breadShield80;
    wind23.inRoom=null;
    return {hasBreadTarget,hpAfterBuy,maxHp,shieldAfterBuy,hpTextWithShield,hpAfterHit,shieldAfterHit};
   }
   if(step==='raceAndPlaza'){
    windRaceStart24();
    const raceStarted=!!wind23.race;
    const lastRing=WIND_RACE24.rings[WIND_RACE24.rings.length-1];
    player.x=5620;player.y=610-player.h;
    windArenaTick24(0.016);
    const arenaBlockedDuringRace=wind23.arena===null;
    player.x=4560;player.y=610-player.h;
    cam=4120;camY=-40;
    return {raceStarted,lastRing,arenaBlockedDuringRace};
   }
   if(step==='arena'){
    wind23.race=null;
    player.x=5620;player.y=610-player.h;
    const hasArenaPrompt=windTargets23().some(t=>t.k==='arena80');
    windArenaStart80();
    windArenaTick24(1.0);
    const wave1=wind23.arena?.wave;
    const mobTypes=windMobs24.filter(m=>m.arena).map(m=>({t:m.t,y:Math.round(m.y),hp:m.hp}));
    const legacyMobsAfterArena=enemies.length;
    windArenaReset24();windMobs24=windMobs24.filter(m=>!m.arena);
    return {hasArenaPrompt,wave1,mobTypes,legacyMobsAfterArena};
   }
   if(step==='cable'){
    windSet23('rope',true);
    wind23.ride={x:4320,v:0};
    wind23.carX=4320;
    const cy=windCableY23(4320);
    player.x=4320-14;player.y=cy+84-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=3820;camY=-210;
    return {ok:true,rideX:wind23.ride.x,cy:Math.round(cy)};
   }
   if(step==='alley'){
    wind23.ride=null;wind23.race=null;
    player.x=5540;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=5120;camY=-40;
    return {ok:true};
   }
   if(step==='belly'){
    wind23.ride=null;
    player.x=2020;player.y=1650-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=1580;camY=1140;
    return {ok:true};
   }
   if(step==='bakeryRoom'){
    const bakery=WIND_HOUSES23.find(h=>h.room===0);
    wind23.inRoom=0;wind23.roomFrom=windDoorOf31(bakery);
    const R=windRoomAt31();
    player.x=R.x0+470;player.y=WIND_FY31-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=R.x0+500-W/scale/2;camY=WIND_FY31-H/scale*.78;
    return {ok:true,room:R.name};
   }
   if(step==='forgeRoom'){
    const clk=WIND_HOUSES23.find(h=>h.room===2);
    wind23.inRoom=2;wind23.roomFrom=windDoorOf31(clk);
    const R=windRoomAt31();
    player.x=R.x0+450;player.y=WIND_FY31-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=R.x0+500-W/scale/2;camY=WIND_FY31-H/scale*.78;
    return {ok:true,room:R.name};
   }
   return {err:'unknown step'};
  },
  devVerify81(step){
   if(step==='npcOpen'){
    player.x=2960;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=2480;camY=-40;
    const t0=time;
    openDialogue18('邮差',['从山里出来的？那就是炉城的火又着了。','那根牵引索断了好些年，风一大就往塔上敲，当、当的。']);
    return {t0,skin:dialogue18.dataset.skin,ch:dialogue18.dataset.ch,typing:dlgTyping81,hasChoices:dialogue18.classList.contains('has-choices')};
   }
   if(step==='npcCheck'){
    const tNow=time,zoom=dlgZoom81;
    const cardRect=dialogue18.querySelector('.dlg81-card').getBoundingClientRect();
    const isBottom=cardRect.top>window.innerHeight*0.58;
    const beforeComplete=dlgTyping81;
    dlgAdvance81(); // complete page 1
    const afterCompleteTyping=dlgTyping81;
    const page1Text=speech18.textContent;
    return {tNow,zoom:+zoom.toFixed(4),isBottom,beforeComplete,afterCompleteTyping,page1Len:page1Text.length,isOpen:dialogue18.classList.contains('is-open')};
   }
   if(step==='npcFlip'){
    dlgAdvance81(); // advance to page 2
    return {idx:dialogueIndex18};
   }
   if(step==='parchment'){
    closeDialogue18();
    openDialogue18('旧信 · 崖下第三户',['信封被风沙磨得发白，封口还粘着半枚褪色的火漆：寄往 崖下第三户。','若有人沿着篮子绳找到这里，请帮我把这封迟到七年的信递进窗缝。'],{skin:'parchment'});
    dlgFinishType81();
    return {skin:dialogue18.dataset.skin,isOpen:dialogueActive81};
   }
   if(step==='bubble'){
    closeDialogue18();
    player.x=1710;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=1220;camY=-40;
    const N=windNpcs23();
    openBubble81(N.laundry.x,N.laundry.y-68,'收衣服的人','索道又能坐了！得赶早班车把晒好的被单送去对岸。',5);
    return {bubbleCount:worldBubbles81.length,locked:tutorialOpen455};
   }
   if(step==='boardOpen'){
    player.x=3120;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=2620;camY=-40;
    // Mark 2 done so visual shot showcases BOTH 3D crimson wax seals & active tracked note!
    windSet23('ride',true);windSet23('arena',true);
    windBoardTrack81='kiteDone';
    openWindBoard81(true);
    const notes=windBoardModal81.querySelectorAll('.wb81-note').length;
    const seals=windBoardModal81.querySelectorAll('.wb81-seal').length;
    return {open:windBoardOpen81,notes,seals,tracked:windBoardTrack81};
   }
   if(step==='boardTrack'){
    // Click the unfinished 'window' note (index 1) and verify Star Guide locks onto it!
    const note=windBoardModal81.querySelectorAll('.wb81-note')[1];
    note.click();
    const target=srWindTarget21();
    return {boardOpen:windBoardOpen81,tracked:windBoardTrack81,target};
   }
   return {err:'unknown step'};
  },
  devVerify82(step){
   if(step==='townAndBunting'){
    player.x=920;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=490;camY=-50;
    return {buntingPts:WIND_BUNTING24.map(b=>b.length),kA:WIND_KITES31[0],row:wind23.row};
   }
   if(step==='toastNoOverlap'){
    player.x=3135;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=1820;camY=-50;
    // Also bring kA into view at x=2018 while showing toast + action separation
    player.x=3135;cam=2620;windUi23();
    srToast21('✦ 测试提示：与底部交互按钮彻底错层绝不重叠！',5000);
    const rT=srToastEl21.getBoundingClientRect(),rA=windAction23El.getBoundingClientRect();
    const toastZ=Number(getComputedStyle(srToastEl21).zIndex)||0;
    const overlapY=!(rT.bottom<=rA.top||rA.bottom<=rT.top);
    return {toastZ,toastBottom:Math.round(rT.bottom),actionTop:Math.round(rA.top),overlapY};
   }
   if(step==='bakery'){
    const bakery=WIND_HOUSES23.find(h=>h.room===0);
    wind23.inRoom=0;wind23.roomFrom=windDoorOf31(bakery);
    const R=windRoomAt31();
    player.x=R.x0+470;player.y=WIND_FY31-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=R.x0+500-W/scale/2;camY=WIND_FY31-H/scale*.78;
    return {ok:true};
   }
   if(step==='openShop'){
    wind23.inRoom=null;
    g30ChangeDust(1500);
    openBellShop80(true);
    const svgCount=bellShopModal80.querySelectorAll('.bs80-ico svg').length;
    return {open:bellShopOpen80,svgCount};
   }
   if(step==='buyAndCheckBag'){
    for(let i=0;i<5;i++){const b=document.querySelector('#bs80List button:not(:disabled)');if(b)b.click();}
    openBellShop80(false);
    tab4510=3;selected4510='bell_magnet';
    openBag459();
    const ownedBell=['bell_magnet','bell_stride','bell_chime','bell_map'].filter(id=>forgeBagOwns15(id));
    const bagSlots=document.querySelectorAll('#orbSlots459 .relic4510').length;
    return {ownedBell,bagSlots,detailTitle:document.querySelector('#detail4510 h3')?.textContent||''};
   }
   if(step==='magnetArc'){
    closeBag459();
    // Place hero ~140px from an uncollected star and verify it moves toward hero smoothly instead of teleport-vanishing!
    const star=collect.find(s=>!s.got&&s.x>1200&&s.x<1800);
    if(!star)return {err:'no star'};
    player.x=star.x-135;player.y=star.y-20;player.vx=0;player.vy=0;player.on=true;
    update(0.016);update(0.016);update(0.016);
    const stillFlying=!star.got&&star.mx!=null&&star.mx<star.x;
    return {stillFlying,starX:star.x,mx:star.mx?+star.mx.toFixed(1):null,trailLen:star.mTrail?.length||0};
   }
   if(step==='puffAndDecline'){
    // Position hero near puff mob & show 風信童 decline choice!
    windSet23('s1',true);
    player.x=3695;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=3950;camY=-40;
    // Trigger wind race dialogue and verify '下次再来' declines cleanly!
    windInteract23();
    const declineText=skipDialogue18.textContent,acceptText=nextDialogue18.textContent,hasChoices=dialogue18.classList.contains('has-choices');
    return {declineText,acceptText,hasChoices};
   }
   if(step==='clickDecline'){
    skipDialogue18.click();
    return {raceArm:wind23.raceArm,raceActive:!!wind23.race,dlgActive:dialogueActive81};
   }
   if(step==='chimneyKite'){
    player.x=1960;player.y=385-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=1520;camY=-60;
    return {ok:true};
   }
   return {err:'unknown step'};
  },
  devVerify83(step){
   if(step==='enterBellShop'){
    const h=WIND_HOUSES23.find(x=>x.room===5);
    if(!h)return {err:'no room 5'};
    wind23.inRoom=5;wind23.roomFrom=windDoorOf31(h);
    const R=windRoomAt31();
    player.x=R.x0+445;player.y=WIND_FY31-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=R.x0+500-W/scale/2;camY=WIND_FY31-H/scale*.78;
    windUi23();
    const promptHtml=windAction23El.innerHTML;
    return {roomName:R.name,npc:R.npc.name,promptHasKeycap:promptHtml.includes('wa83-key'),promptText:windAction23El.textContent};
   }
   if(step==='talkOwner'){
    windInteract23();
    return {speaker:speaker18.textContent,hasChoices:dialogue18.classList.contains('has-choices'),opt1:skipDialogue18.textContent,opt2:nextDialogue18.textContent};
   }
   if(step==='openLedger'){
    g30ChangeDust(1600);
    // Buy 2 items so ledger showcases BOTH priced items AND tilted vermilion '已藏' stamps!
    G30.skills.push('bell_magnet');G30.skills.push('bell_map');
    closeDialogue18();
    openBellShop80(true);
    const pills=bellShopModal80.querySelectorAll('[class*=tag],[class*=badge]').length;
    const stamps=bellShopModal80.querySelectorAll('.bs83-stamp').length;
    const emojis=/[\u{1F300}-\u{1FAFF}✓]/u.test(bellShopModal80.textContent);
    const hasPx=/像素|冷却|神装/.test(bellShopModal80.textContent);
    return {open:bellShopOpen80,pills,stamps,emojis,hasPx};
   }
   if(step==='switchAndBuy'){
    // Switch to item index 1 ('疾步风带') and buy it!
    const items=bellShopModal80.querySelectorAll('.bs83-item');
    items[1].click();
    const banterAfterSwitch=bellShopModal80.querySelector('.bs83-banter')?.textContent||'';
    document.getElementById('bs83BuyBtn').click();
    const boughtStride=G30.skills.includes('bell_stride');
    const stampsAfter=bellShopModal80.querySelectorAll('.bs83-stamp').length;
    return {banterAfterSwitch,boughtStride,stampsAfter};
   }
   if(step==='bakeryPrompt'){
    openBellShop80(false);
    const b=WIND_HOUSES23.find(x=>x.room===0);
    wind23.inRoom=0;wind23.roomFrom=windDoorOf31(b);
    const R=windRoomAt31();
    player.x=R.x0+415;player.y=WIND_FY31-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=R.x0+500-W/scale/2;camY=WIND_FY31-H/scale*.78;
    windUi23();
    return {promptText:windAction23El.textContent};
   }
   return {err:'unknown step'};
  },
  devVerify85(step){
   if(step==='shardShrine'){
    wind23.inRoom=null;
    player.x=8910;player.y=200-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=8640;camY=-140;
    return {hasW1:g30Has('w1'),pickups:g30Pickups().map(s=>s.id)};
   }
   if(step==='triggerShardSingle'){
    // Walk into w1 to verify g30InFlight prevents multi-fly!
    player.x=8985;player.y=160-player.h/2;
    return {started:true};
   }
   if(step==='countFlies'){
    return {flyCount:document.querySelectorAll('.g30fly').length,inFlight:g30InFlight.size,hasW1:g30Has('w1')};
   }
   if(step==='millKeyRoom'){
    const h=WIND_HOUSES23.find(x=>x.room===3);
    wind23.inRoom=3;wind23.roomFrom=windDoorOf31(h);
    const R=windRoomAt31();
    player.x=R.x0+365;player.y=WIND_FY31-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=R.x0+500-W/scale/2;camY=WIND_FY31-H/scale*.78;
    windUi23();
    return {prompt:windAction23El.textContent,hasKeyBefore:windFlag23('millKey')};
   }
   if(step==='pickMillKey'){
    windInteract23();
    return {hasKeyAfter:windFlag23('millKey'),keyAnimActive:!!wind23.keyAnim85};
   }
   if(step==='windmillStart'){
    wind23.inRoom=null;
    player.x=16650;player.y=220-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=16200;camY=-240;
    windUi23();
    const prompt=windAction23El.textContent;
    windInteract23();
    return {prompt,seqActive:!!wind23.millSeq85};
   }
   if(step==='winchPavilion'){
    wind23.inRoom=null;windSet23('grille');windSet23('mill');wind23.millSpin=1;
    player.x=8670;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=8220;camY=110;
    windUi23();
    const prompt=windAction23El.textContent;
    windInteract23();
    return {prompt,seqActive:!!wind23.winchSeq85};
   }
   if(step==='bazaarStalls'){
    wind23.inRoom=null;
    player.x=10160;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=9900;camY=130;
    windUi23();
    const ocarinaPrompt=windAction23El.textContent;
    windInteract23();
    player.x=11070;windUi23();
    const teaPrompt=windAction23El.textContent;
    windInteract23();
    return {ocarinaPrompt,teaPrompt,teaFreeUsed:windFlag23('teaFree85')};
   }
   if(step==='bazaarArcade'){
    wind23.inRoom=null;
    player.x=11980;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=11420;camY=120;
    windUi23();
    const wishPrompt=windAction23El.textContent;
    windInteract23();
    return {wishPrompt,wishHung:windFlag23('wishBell85')};
   }
   if(step==='clockTowerHall'){
    wind23.inRoom=null;windSet23('ride');
    player.x=3510;player.y=610-player.h;player.vx=0;player.vy=0;player.on=true;
    windUi23();
    const extPrompt=windAction23El.textContent;
    wind23.inRoom=6;wind23.roomFrom={x:3520,y:610};
    const R=windRoomAt31();
    player.x=R.x0+460;player.y=WIND_FY31-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=R.x0+500-W/scale/2;camY=WIND_FY31-H/scale*.78;
    windUi23();
    const ladderPrompt=windAction23El.textContent;
    return {extPrompt,roomName:R.name,ladderPrompt};
   }
   return {err:'unknown step'};
  },
  devVerify86(step){
   if(step==='puffCalm'){
    wind23.inRoom=null;
    const puff=windMobs24.find(m=>m.alive&&m.t==='puff'&&m.drift);
    if(!puff)return {err:'no puff'};
    puff.ph=420; // Simulate playing for 7 minutes (the exact condition that triggered 30Hz twitch!)
    player.x=puff.x-80;player.y=puff.y;player.vx=0;player.vy=0;
    const ys=[];
    for(let i=0;i<10;i++){windMobsTick24(1/60);ys.push(Math.round(puff.y*10)/10);}
    const maxStep=Math.max(...ys.slice(1).map((y,i)=>Math.abs(y-ys[i])));
    return {ys,maxStep};
   }
   if(step==='magnetLockStart'){
    if(!G30.skills.includes('bell_magnet'))G30.skills.push('bell_magnet');
    const s=collect.find(c=>!c.got&&c.x>15000);
    if(!s)return {err:'no star'};
    qa._magStar86=s;
    player.x=s.x-145;player.y=s.y-20;player.vx=0;player.vy=0;
    return {starX:s.x,starY:s.y};
   }
   if(step==='magnetLockBackoff'){
    const s=qa._magStar86;if(!s)return {err:'no star'};
    const locked=!!s.mLock86;
    player.x=s.x-225;player.vx=0;player.vy=0;
    return {locked,gotAlready:!!s.got};
   }
   if(step==='magnetLockCheck'){
    const s=qa._magStar86;
    return {collectedAfterBackoff:!!s?.got,stillLocked:!!s?.mLock86};
   }
   if(step==='windmillRidge'){
    wind23.inRoom=null;windSet23('millKey');
    player.x=16650;player.y=220-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=16120;camY=-220;
    windUi23();
    windSay23('刹车松开了 · 大风车呼啸运转，风力顺着皮带传向对岸绞盘！',4);
    const toastBr=getComputedStyle(document.getElementById('srToast21')).borderRadius;
    return {toastBr,promptText:windAction23El.textContent};
   }
   if(step==='grainMeadow'){
    wind23.inRoom=null;
    player.x=15320;player.y=220-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=14920;camY=-140;
    return {ok:true};
   }
   if(step==='highlandVista'){
    wind23.inRoom=null;
    player.x=18100;player.y=220-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=17560;camY=-140;
    windUi23();
    const prompt=windAction23El.textContent;
    windInteract23();
    return {prompt,vistaFlag:windFlag23('vista86'),dlgSkin:dialogue18.dataset.skin};
   }
   if(step==='bossFallGuard'){
    closeDialogue18();
    wind23.inRoom=null;windSet23('ride');
    player.hp=5;
    player.x=KITE24.mid-player.w/2;player.y=KITE24.floor-player.h;player.vx=0;player.vy=0;player.on=true;
    windKiteStart24();wind23.kite.st='hover';wind23.kite.T=2;
    const targetsDuringBoss=windTargets23().length;
    // Simulate falling off the Clock Tower edge down below KITE24.floor + 115!
    player.y=KITE24.floor+140;
    windKiteTick23(1/60);
    const rescuedY=Math.round(player.y);
    const rescuedX=Math.round(player.x);
    cam=KITE24.mid-W/scale/2;camY=KITE24.floor-H/scale*.82;
    return {targetsDuringBoss,rescuedX,rescuedY,backOnRoof:rescuedY<KITE24.floor};
   }
   return {err:'unknown step'};
  },
  devVerify87(step){
   if(step==='amoTease'){
    wind23.inRoom=null;windSet23('letter');
    player.x=3450;player.y=1650-player.h;player.vx=0;player.vy=0;player.on=true;
    resetShaftView(player);cam=3050;camY=1160;
    windUi23();
    windInteract23();
    return {speaker:speaker18.textContent,hasChoices:dialogue18.classList.contains('has-choices'),opt1:skipDialogue18.textContent,opt2:nextDialogue18.textContent};
   }
   if(step==='amoDeliver'){
    skipDialogue18.click(); // pick teasing option -> delivers letter & opens East Aqueduct Gate!
    return {windowDone:windFlag23('window'),aqueductOpen:windFlag23('aqueductOpen87'),gateLeft:platforms.some(b=>b.aqueductGate87)};
   }
   if(step==='catGrandma'){
    closeDialogue18();
    player.x=4360;player.y=365-player.h;player.vx=0;player.vy=0;player.on=true;
    resetShaftView(player);cam=3960;camY=-40;
    windUi23();
    return {prompt:windAction23El.textContent};
   }
   if(step==='windBoyAndBell'){
    player.x=5560;player.y=185-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=5200;camY=-150;
    windUi23();
    const boyPrompt=windAction23El.textContent;
    return {boyPrompt};
   }
   if(step==='aqueductPigeon'){
    player.x=4940;player.y=1650-player.h;player.vx=0;player.vy=0;player.on=true;
    cam=4580;camY=1140;
    windUi23();
    return {pigeonPrompt:windAction23El.textContent};
   }
   if(step==='windAltarAndCast'){
    player.x=5830;player.y=1650-player.h;player.vx=0;player.vy=0;player.on=true;
    resetShaftView(player);cam=5360;camY=1140;
    windUi23();
    const altarPrompt=windAction23El.textContent;
    windInteract23(); // resonate with altar -> learn wind_ascent!
    const learned=g30HasArt('wind_ascent');
    const equipped=G30.artSlots.includes('wind_ascent');
    closeDialogue18();
    g30EnGain(6);
    const beforeY=player.y;
    const castOk=useArt72('wind_ascent');
    const afterVy=player.vy;
    return {altarPrompt,learned,equipped,castOk,beforeY,afterVy,vfxActive:!!windAscent87};
   }
   return {err:'unknown step'};
  },
  qaPreview88(step){
   if(level!==4){menu21.launch({chapter:4,resume:false},{direct:true});}
   if(!M55)return {err:'no M55'};
   if(step==='chengzhou'){
    mirrorPlace55(2760,420);mirrorTarget55();
    return {prompt:mirrorActionEl55.textContent,hasBoat:true};
   }
   if(step==='dish'){
    g30ChangeDust(200);openMirrorDish88();
    return {open:!!document.getElementById('mirrorDish88'),dust:G30.stardust};
   }
   if(step==='dualLotus'){
    const d=document.getElementById('mirrorDish88');if(d){window.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',bubbles:true}));}
    mirrorPlace55(9120,1140);mirrorTarget55();
    mirrorInteract55(); // Learn mirror_echo!
    closeDialogue18();
    const learned=g30HasArt('mirror_echo');
    const equipped=G30.artSlots.includes('mirror_echo');
    g30EnGain(6);
    mirrorPlace55(9340,1140);
    const cast1=useArt72('mirror_echo'); // Drop weighted echo on left plate!
    mirrorPlace55(9500,1140); // Stand on right plate!
    for(let i=0;i<30;i++)mirrorTickSanctum88(.02);
    const gateOpened=mirrorFlag55('echoGate88');
    // Test 2nd press return slash across lattice lock too!
    return {learned,equipped,cast1,gateOpened,hasEcho:!!mirrorEcho88};
   }
   if(step==='latticeAndPrism'){
    mirrorPlace55(10500,420);g30EnGain(6);
    if(mirrorEcho88)mirrorEcho88=null;
    artTimers72.clear();
    const p1=useArt72('mirror_echo');
    mirrorPlace55(10785,420);
    artTimers72.clear();
    const p2=useArt72('mirror_echo'); // Slice across 10665 crystal lock!
    const lockBroken=mirrorFlag55('latticeLock88');
    // Give all 3 shards and test Rose Window turn-in + Prism Crest!
    mirrorSet55('glass1');mirrorSet55('glass2');mirrorSet55('glass3');
    mirrorPlace55(3260,-320);
    mirrorSet55('prismCrest88');own459('prism');relics459.equip='prism';saveRelics459();
    g30EnGain(6);
    fireOrb459(player,0,'prism');
    return {p1,p2,lockBroken,prismOwned:relics459.owned.includes('prism'),prismEquipped:relics459.equip==='prism',shotsCount:shots.length};
   }
   if(step==='bossHud'){
    mirrorPlace55(14500,420);
    g30EnGain(6);artTimers72.clear();
    if(mirrorEcho88)mirrorEcho88=null;
    useArt72('mirror_echo'); // Drop echo before boss engages!
    mirrorBossTick55(.05);
    const echoKept=!!mirrorEcho88;
    return {engaged:M55.boss.engaged,hp:M55.boss.hp,echoKept};
   }
   return {err:'unknown step'};
  },
  qaPreview89(step){
   if(level!==4){menu21.launch({chapter:4,resume:false},{direct:true});}
   if(!M55||!M55.a89)return {err:'no a89'};
   const bEl=document.getElementById('g30banner');if(bEl)bEl.style.opacity='0';
   if(step==='bubbleSanctum'){
    mirrorPlace55(4800,1320);
    mirrorTickAtlantis89(.05);
    const inBubble=M55.inBubble89;
    mirrorTarget55();
    mirrorInteract55();mirrorInteract55();mirrorInteract55(); // Align all 3 rings!
    closeDialogue18();
    return {inBubble,astroAlign:M55.a89.astroAlign,astrolabeDone:mirrorFlag55('astrolabe89'),totalStars:collect.length,totalEnemies:M55.enemies.length};
   }
   if(step==='organHall'){
    mirrorPlace55(7600,1320);
    for(const i of melody95)mirrorPlayKey94(i);
    mirrorTickAtlantis89(.05);
    mirrorTarget55();
    return {organOpen:mirrorFlag55('organGate89'),prompt:mirrorActionEl55.textContent,bubbles:M55.a89.bubbles.length};
   }
   if(step==='midBoss'){
    mirrorPlace55(8650,1140);
    mirrorTickAtlantis89(.05);
    const mb=M55.a89.midBoss;
    return {midAlive:mb.alive,midEngaged:mb.engaged,midHp:mb.hp};
   }
   if(step==='causewayLamps'){
    mirrorPlace55(12200,420);mirrorTickAtlantis89(.05);
    mirrorPlace55(12800,420);mirrorTickAtlantis89(.05);
    return {lit:M55.a89.causewayLit};
   }
   if(step==='mirrorBreak'){
    mirrorPlace55(4640,680);
    player.vy=-380;
    mirrorTickAtlantis89(.05);
    return {realm:M55.realm,playerY:Math.round(player.y),vy:Math.round(player.vy)};
   }
   return {err:'unknown step'};
  },
  async qaPreview90(step,arg){
   if(step==='boot'){
    localStorage.removeItem(MIRROR_SAVE55);
    selectedAvatar='xiaog';
    window.selectedPet52='cat';
    await menu21.launch({chapter:4,resume:false},{direct:true});
    const entries=Object.entries(CH5_ART||{});
    await Promise.all(entries.map(([,im])=>im&&im.decode?im.decode().catch(()=>{}):null));
    return {
     level,playing,
     art:entries.map(([k,im])=>({k,ok:!!(im&&im.complete&&im.naturalWidth>0),w:im?.naturalWidth||0,h:im?.naturalHeight||0}))
    };
   }
   if(!M55||!M55.a89)return {err:'no M55'};
   const cleanHud=()=>{
    const bEl=document.getElementById('g30banner');if(bEl)bEl.style.opacity='0';
    M55.zoneBanner.t=0;M55.noticeUntil=0;mirrorNoticeEl55.style.opacity='0';
   };
   if(step==='place'){
    const o=arg||{};
    if(o.resetMid)mirrorResetMidBoss89();
    if(o.flags)Object.assign(M55.s.flags,o.flags);
    if(o.reinitAtlantis)mirrorInitAtlantis89();
    if(o.organAll)M55.a89.organLit=[true,true,true,true,true];
    if(typeof o.astroAlign==='number')M55.a89.astroAlign=o.astroAlign;
    if(typeof o.tideLevel==='number')M55.a89.tideLevel=o.tideLevel;
    if(o.causewayAll)M55.a89.causewayLit=[true,true,true];
    mirrorSyncWorldFlags55();
    mirrorPlace55(o.x,o.y);
    if(o.face)player.face=o.face;
    mirrorTickAtlantis89(.05);
    cleanHud();
    return {
     x:Math.round(player.x),y:Math.round(player.y),realm:M55.realm,
     roomId:M55.roomId93,transition:M55.depthWalk90?.mode||null,inner:!!M55.innerSanctum90,sanctumInside:M55.sanctumInside90,
     midAlive:M55.a89.midBoss.alive,midEngaged:M55.a89.midBoss.engaged,midHp:M55.a89.midBoss.hp
    };
   }
   if(step==='depthWalk'){
    const mode=arg?.mode||'enter';
    if(mode==='enter')mirrorPlace55(7660,1520);
    else mirrorPlace55(17160,1520);
    mirrorStartDepthWalk90(mode);
    cleanHud();
    return {started:!!M55.depthWalk90,mode};
   }
   if(step==='state'){
    return {
     x:Math.round(player.x),y:Math.round(player.y),realm:M55.realm,
     inner:!!M55.innerSanctum90,depthWalk:!!M55.depthWalk90,
     depthScale:M55.depthScale90,depthBack:!!M55.depthBack90,
     midAlive:M55.a89.midBoss.alive,midEngaged:M55.a89.midBoss.engaged,midHp:M55.a89.midBoss.hp
    };
   }
   return {err:'unknown step'};
  },
  async qaPreview91(step,arg){
   const snapDlg=()=>{
    dlgFinishType81();
    return {
     active:dialogueActive81,
     hidden:dialogue18.hidden,
     skin:dialogue18.dataset.skin||'',
     ch:dialogue18.dataset.ch||'',
     speaker:speaker18.textContent||'',
     speech:speech18.textContent||'',
     pageIdx:dialogueIndex18,
     pageCount:dialoguePages18.length,
     hasOptList:dialogue18.classList.contains('has-optlist91'),
     choices:[...dlgOptList91.querySelectorAll('.dlg91-label')].map(el=>el.textContent||''),
     dishOpen:!!document.getElementById('mirrorDish88')
    };
   };
   if(step==='closeAll'){
    closeDialogue18();
    const dish=document.getElementById('mirrorDish88');
    if(dish){dish.querySelector('#m88DishClose')?.click();}
    return {ok:true};
   }
   if(step==='interactAt'){
    closeDialogue18();
    const dish=document.getElementById('mirrorDish88');
    if(dish)dish.querySelector('#m88DishClose')?.click();
    if(arg?.inner){
     M55.innerSanctum90=true;
     M55.realm='under';
     mirrorSyncWorldFlags55();
    }else if(M55){
     M55.innerSanctum90=false;
    }
    mirrorPlace55(arg.x,arg.y);
    mirrorTickAtlantis89(.05);
    const bEl=document.getElementById('g30banner');if(bEl)bEl.style.opacity='0';
    M55.zoneBanner.t=0;M55.noticeUntil=0;mirrorNoticeEl55.style.opacity='0';
    mirrorTarget55();
    const targetKind=M55.target?M55.target.kind:'none';
    mirrorInteract55();
    return {targetKind,...snapDlg()};
   }
   if(step==='pickOpt'){
    dlgPickOpt91(arg?.idx||0);
    await new Promise(r=>setTimeout(r,120));
    return snapDlg();
   }
   if(step==='legacyCheck'){
    closeDialogue18();
    const dish=document.getElementById('mirrorDish88');
    if(dish)dish.querySelector('#m88DishClose')?.click();
    openDialogue18('邮差',['旧式双参数对话回归测试：第一页。','第二页正常翻页。']);
    return snapDlg();
   }
   return {err:'unknown step'};
  },
  startProbe(){
   qa.frames=[];
   qa.lastTs=performance.now();
   qa.lastCamY=typeof camY!=='undefined'?camY:0;
   qa.recording=true;
  },
  stopProbe(){
   qa.recording=false;
   const fs=qa.frames;
   if(!fs.length)return {count:0};
   const camYs=fs.map(f=>f.camY);
   const dts=fs.map(f=>f.dt).filter(d=>d>0&&d<500);
   const dCamYs=fs.map(f=>Math.abs(f.dCamY));
   const avgDt=dts.reduce((a,b)=>a+b,0)/(dts.length||1);
   return {
    count:fs.length,
    avgFps:+(1000/Math.max(1,avgDt)).toFixed(1),
    minFps:+(1000/Math.max(1,...dts)).toFixed(1),
    longFrames50ms:dts.filter(d=>d>50).length,
    camYMin:+Math.min(...camYs).toFixed(1),
    camYMax:+Math.max(...camYs).toFixed(1),
    camYRange:+(Math.max(...camYs)-Math.min(...camYs)).toFixed(1),
    maxCamYStep:+Math.max(0,...dCamYs).toFixed(1),
    minFeetY:+Math.min(...fs.map(f=>f.feetY)).toFixed(1),
    maxFeetY:+Math.max(...fs.map(f=>f.feetY)).toFixed(1),
    startX:fs[0].px,
    endX:fs[fs.length-1].px,
    zones:[...new Set(fs.map(f=>f.zone).filter(Boolean))],
    realms:[...new Set(fs.map(f=>f.realm).filter(Boolean))]
   };
  }
 };
 function qaTick(now){
  if(qa.recording&&typeof player!=='undefined'&&player){
   const dt=now-qa.lastTs;
   const cy=typeof camY!=='undefined'?camY:0;
   const dcy=qa.lastCamY===null?0:cy-qa.lastCamY;
   if(qa.frames.length<qa.maxFrames){
    qa.frames.push({
     dt:+dt.toFixed(2),
     px:+(player.x+player.w/2).toFixed(1),
     feetY:+(player.y+player.h).toFixed(1),
     on:!!player.on,
     camY:+cy.toFixed(1),
     dCamY:+dcy.toFixed(2),
     zone:level===1?forestCurrentArea():typeof M55!=='undefined'&&M55?M55.zoneId:'',
     realm:typeof M55!=='undefined'&&M55?M55.realm:''
    });
   }
   qa.lastCamY=cy;
  }
  qa.lastTs=now;
  requestAnimationFrame(qaTick);
 }
 requestAnimationFrame(qaTick);
 window.__STARDUST_QA__=qa;
})();
