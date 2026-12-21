// ================= 开发环境只读遥测与分帧接口（仅在 URL 含 ?qa=1 时激活，正式发行零开销、零暴露） =================
(()=>{
 if(typeof location==='undefined'||!/[?&]qa=1\b/.test(location.search))return;
 const qa={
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
    level:typeof level!=='undefined'?level:-1,
    selectedLevel:typeof selectedLevel!=='undefined'?selectedLevel:-1,
    playing:typeof playing!=='undefined'?!!playing:false,
    zone:curLevel===1?(typeof forestCurrentArea==='function'?forestCurrentArea():''):(m?m.zoneId:''),
    realm:curLevel===1?'forest':(m?m.realm||((p&&p.y+p.h>550)?'under':'surface'):''),
    forest:curLevel===1&&fs?{
     checkpoint:fs.checkpoint,
     artReady:Object.keys(art).length>=14&&Object.values(art).every(a=>a.ok&&a.w&&a.h),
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
