// ===== v5.13.0 预览74《熔星试炼》：熔核星纹获取演出 / 返星护幕工匠传承与无害试锋 / 重锤车间可选熔炉围攻战 =====
const FORGE_EMBER_ALTAR74={x:10440,y:610,room:5};
const FORGE_SIEGE_BELL74={x:11060,y:2170,room:22};
const FORGE_SIEGE_BOUNDS74={left:10840,right:12560,floor:2170};

let forgeRitual74=null;   // {kind:'ember'|'aegis', t, dur, done}
let forgeAegisTest74=null; // {shotsLeft, timer, blocked, hintT}
let forgeSiege74=null;    // {wave, pending, spawned, active, done}

function forgeRitualActive74(){return !!forgeRitual74}
function forgeAegisTrialCast74(){
 if(level!==2||!forgeAegisTest74||g30SkillEquipped('aegis'))return false;
 if(typeof g30En==='number'&&g30En<1&&typeof g30EnGain==='function')g30EnGain(1-g30En);
 castAegis74();
 return true;
}
function forgeAegisTestHit74(){
 if(!forgeAegisTest74)return;
 forgeAegisTest74.blocked++;
 if(forgeAegisTest74.blocked>=1){
  forgeSay460('✦ 熔盾反震成功！耗 1 格星能挡下敌弹或攻击，即刻反震周身并回 +2 格星能！',6.5);
  forgeAegisTest74=null;
 }
}
function forgeStartRitual74(kind){
 if(forgeRitual74)return;
 forgeRitual74={kind,t:0,dur:kind==='ember'?2.6:3.2,done:false};
 if(player){player.vx=0;player.vy=0;player.dash=0}
 tone(261.63,.45,'triangle',.06);
 setTimeout(()=>tone(392,.55,'sine',.055),220);
 setTimeout(()=>tone(523.25,.85,'sine',.06),540);
 burst(player.x+player.w/2,player.y+18,kind==='ember'?'#ffba6b':'#ffe69c',26);
}
function forgeStartAegisTest74(){
 forgeAegisTest74={shotsLeft:2,timer:.55,blocked:0,hintT:8};
 if(typeof g30En==='number'&&g30En<4&&typeof g30EnGain==='function')g30EnGain(4-g30En);
 const slot=G30.artSlots.indexOf('aegis');
 const keyHint=slot>=0?'按 '+artKey72(slot)+' 展开返星护幕':'按 R 或星技键借盾试锋';
 forgeSay460('✦ 试锋测试管已启动 · '+keyHint+'，挡开飘来的金色测试弹（命中不扣血）！',7.5);
}
function forgeStartSiege74(){
 if(forgeSiege74||forgeRun09||forgeRitual74)return;
 forgeSiege74={wave:1,pending:.8,spawned:false};
 enemies=enemies.filter(e=>!e.siege74&&e.room!==22);
 enemyShots=[];
 forgeSay460('⚔ 熔炉围攻战（可选高难）开启 · 第 1 / 2 波，注意重甲与后排射手配合！',5);
 forgeSound06('latch',.08);
 shake=Math.max(shake,6);
}
function forgeCancelSiege74(resetPlayer=false){
 if(!forgeSiege74)return;
 forgeSiege74=null;
 enemies=enemies.filter(e=>!e.siege74);
 enemyShots=[];
 if(resetPlayer&&player){
  forge460.checkpoint=22;
  forgeSpawn460();
  forgeSay460('已回到重锤车间星灯 · 随时可再敲战钟挑战熔炉围攻',5);
 }
}
function forgeSpawnSiegeWave74(wave){
 const room=forgeRooms460[22],f=room.f;
 const list=wave===1
  ?[[480,'heavy',6,f],[1320,'knight',4,f],[1520,'archer',3,f-140],[980,'drone',3,f-220]]
  :[[420,'heavy',6,f],[1420,'heavy',5,f],[320,'archer',3,f-140],[1540,'archer',3,f-140],[860,'drone',3,f-230]];
 for(const [dx,type,hp,yFloor] of list){
  const e=forgeNewEnemy09(22,dx,type,hp,yFloor-29);
  e.siege74=true;e.arrival12=.7;e.home09={left:FORGE_SIEGE_BOUNDS74.left+20,right:FORGE_SIEGE_BOUNDS74.right-20};
  enemies.push(e);
  burst(room.x+dx,yFloor-20,'#ffbe6b',14);
 }
 forgeSound06('steam',.08);
}

// 1) 存档兼容：读写 emberCrest74 与 hammerSiege74，同步修复已通关传动总室/已取调节器老档
{
 const prevLoad=forgeLoad460;
 forgeLoad460=function(){
  const s=prevLoad();
  if(!s)return s;
  try{
   const raw=JSON.parse(localStorage.getItem(FORGE460_KEY)||'null');
   s.emberCrest74=raw?.emberCrest74===true;
   s.hammerSiege74=raw?.hammerSiege74===true;
  }catch{}
  return s;
 };
 const prevInit=forgeInit460;
 forgeInit460=function(){
  forgeRitual74=null;forgeAegisTest74=null;forgeSiege74=null;
  prevInit();
  if(forge460.emberCrest74){
   if(!journeyBag4511.forge.includes('ember'))journeyBag4511.forge.push('ember');
   syncJourney4511();
  }
 };
}

// 2) 传动总室通关后提示余烬星匣升起
{
 const prevFinish=forgeFinish09;
 forgeFinish09=function(){
  const kind=forgeRun09?.kind;
  prevFinish();
  if(kind==='combat'&&!forge460.emberCrest74){
   burst(FORGE_EMBER_ALTAR74.x,FORGE_EMBER_ALTAR74.y-42,'#ffba6b',34);
   forgeSay460('主轴复转！东侧余烬炉槽升起了「熔核星纹」星匣 · 走近按 R 收录',7.5);
  }
 };
}

// 3) 围攻战败安全复位（不扣进度、满血回 22 号房星灯）
{
 const prevHurt=hurt;
 hurt=function(kind){
  if(level===2&&forgeSiege74&&player.inv<=0&&player.hp<=1){
   forgeCancelSiege74(true);
   return;
  }
  prevHurt(kind);
 };
}

// 4) 每帧更新：仪式推进、无害试锋管、熔炉围攻波次与边界
{
 const prevBefore=forgeBefore460;
 forgeBefore460=function(dt){
  prevBefore(dt);
  if(level!==2||!player)return;
  if(forgeRitual74){
   const r=forgeRitual74;
   r.t+=dt;
   if(!r.done&&r.t>=r.dur*.54){
    r.done=true;
    shake=Math.max(shake,6.5);
    if(r.kind==='ember'){
     forge460.emberCrest74=true;
     if(!journeyBag4511.forge.includes('ember'))journeyBag4511.forge.push('ember');
     if(relics459.equip==='none')relics459.equip='ember';
     syncJourney4511();
     forgeSave460();
     burst(FORGE_EMBER_ALTAR74.x,FORGE_EMBER_ALTAR74.y-42,'#ffca7a',40);
    }else{
     g30LearnArt('aegis');
     if(typeof g30EnGain==='function')g30EnGain(6);
     forgeSave460();
     burst(forgeRegulatorPoint12.x,forgeRegulatorPoint12.y-42,'#ffe9a8',44);
    }
    sfx('lamp');
   }
   if(r.t>=r.dur){
    const kind=r.kind;
    forgeRitual74=null;
    if(kind==='ember'){
     forgeSay460('✦ 已收录「熔核星纹」· 按 '+crestCombo72()+' 发射炽热爆破弹（行囊 Q 可随时切换）',7);
    }else{
     forgeStartAegisTest74();
    }
   }
   return;
  }
  if(forgeAegisTest74){
   const t=forgeAegisTest74;
   t.hintT-=dt;
   if(Math.abs(player.x-forgeRegulatorPoint12.x)>680||t.hintT<=0){
    forgeAegisTest74=null;
   }else{
    t.timer-=dt;
    if(t.timer<=0&&t.shotsLeft>0){
     t.shotsLeft--;
     t.timer=2.1;
     const sx=forgeRegulatorPoint12.x+240,sy=forgeRegulatorPoint12.y-36;
     const dir=player.x+player.w/2<sx?-1:1;
     enemyShots.push({x:sx,y:sy,vx:dir*175,vy:0,life:3.2,r:9,col:'#ffe496',aegisTest74:true});
     burst(sx,sy,'#ffe9a8',10);
     tone(520,.12,'sine',.04);
    }
   }
  }
  if(forgeSiege74){
   const s=forgeSiege74;
   if(player.x<FORGE_SIEGE_BOUNDS74.left){player.x=FORGE_SIEGE_BOUNDS74.left;player.vx=Math.max(0,player.vx)}
   if(player.x+player.w>FORGE_SIEGE_BOUNDS74.right){player.x=FORGE_SIEGE_BOUNDS74.right-player.w;player.vx=Math.min(0,player.vx)}
   if(player.y+player.h<FORGE_SIEGE_BOUNDS74.floor-700||player.y>FORGE_SIEGE_BOUNDS74.floor+80){
    forgeCancelSiege74(false);return;
   }
   if(!s.spawned){
    s.pending-=dt;
    if(s.pending<=0){s.spawned=true;forgeSpawnSiegeWave74(s.wave)}
   }else if(!enemies.some(e=>e.siege74&&e.alive)){
    if(s.wave===1){
     s.wave=2;s.spawned=false;s.pending=1.35;
     forgeSay460('⚔ 第 1 波清场！准备迎接第 2 / 2 波重装合围！',4);
     forgeSound06('latch',.06);
    }else{
     forgeSiege74=null;
     const first=!forge460.hammerSiege74;
     forge460.hammerSiege74=true;
     if(first)g30ChangeDust(150);
     forgeSave460();
     burst(player.x+player.w/2,player.y+10,'#ffdf96',45);
     sfx('lamp');
     forgeSay460(first?'✦ 熔炉围攻战首通！获赠 +150 ✦星屑（随时可再敲战钟重战）':'✦ 熔炉围攻战再次制胜！手感火热！',6.5);
    }
   }
  }
 };
}

// 5) 交互提示与触发：余烬星匣 / 工匠街返星护幕 / 借盾试锋 / 重锤车间围攻战钟
forgeLabels460.emberAltar74='余烬星匣 · 收录「熔核星纹」';
forgeLabels460.aegisLearn74='工作台铭印 · 承继「返星护幕」';
forgeLabels460.aegisTrial74='借盾试锋 · 展开返星护幕';
forgeLabels460.hammerSiege74='重锤试炼钟 · 开启「熔炉围攻战」（可选高难）';
{
 const prevAfter=forgeAfter460;
 forgeAfter460=function(){
  prevAfter();
  if(level!==2||forgeRun09||forgeRitual74||forgeSiege74)return;
  if(forge460.driveClear09&&!forge460.emberCrest74&&forgeNear460(FORGE_EMBER_ALTAR74.x,FORGE_EMBER_ALTAR74.y,88)){
   forgeTarget460={kind:'emberAltar74',id:5};forgeUi460();return;
  }
  if(forgeAegisTest74&&!g30SkillEquipped('aegis')&&forgeNear460(forgeRegulatorPoint12.x,forgeRegulatorPoint12.y,260)){
   forgeTarget460={kind:'aegisTrial74',id:9};forgeUi460();return;
  }
  if(forge460.regulator12&&!g30HasArt('aegis')&&forgeNear460(forgeRegulatorPoint12.x,forgeRegulatorPoint12.y,92)){
   forgeTarget460={kind:'aegisLearn74',id:9};forgeUi460();return;
  }
  if(forgeNear460(FORGE_SIEGE_BELL74.x,FORGE_SIEGE_BELL74.y,86)){
   forgeTarget460={kind:'hammerSiege74',id:22};forgeUi460();return;
  }
 };
 const prevInteract=forgeInteract460;
 forgeInteract460=function(){
  if(level!==2||!playing||tutorialOpen455||window.stardustSettingsPaused||portraitPaused||bagOpen459||forgeRitual74)return;
  if(forgeRun09){prevInteract();return}
  const kind=forgeTarget460?.kind;
  if(kind==='emberAltar74'){forgeStartRitual74('ember');return}
  if(kind==='aegisLearn74'){forgeStartRitual74('aegis');return}
  if(kind==='aegisTrial74'){forgeAegisTrialCast74();return}
  if(kind==='hammerSiege74'){forgeStartSiege74();return}
  const takingReg=kind==='regulator12'&&!forge460.regulator12;
  prevInteract();
  if(takingReg&&forge460.regulator12&&!g30HasArt('aegis')){
   forgeStartRitual74('aegis');
  }
 };
 document.getElementById('forgeAction460').onclick=()=>forgeInteract460();
}

// 6) 绘本场景物件绘制（零浮空、零 ctx.filter）+ 全屏仪式覆盖层
function forgeDrawMoltenProps74(visible){
 // A. 传动总室 · 余烬星匣（熔核星纹）
 if(forge460.driveClear09&&visible(FORGE_EMBER_ALTAR74.x-70,FORGE_EMBER_ALTAR74.y-130,140,140)){
  const {x,y}=FORGE_EMBER_ALTAR74,got=forge460.emberCrest74;
  g.save();g.translate(x,y);
  // 贴地接触影与锻铁阶座
  g.fillStyle='rgba(8,14,20,.45)';g.beginPath();g.ellipse(0,1,42,7,0,0,7);g.fill();
  forgePlate460(-36,-12,72,12,'#36404a',3);
  forgePlate460(-24,-34,48,24,'#4d3b34',4);
  g.strokeStyle=got?'#7e8f8c':'#ffbe6b';g.lineWidth=1.6;g.strokeRect(-22,-32,44,20);
  if(!got){
   const bob=Math.sin(time*3.2)*5;
   const rg=g.createRadialGradient(0,-66+bob,4,0,-66+bob,48);
   rg.addColorStop(0,'rgba(255,244,196,.72)');rg.addColorStop(.5,'rgba(255,158,72,.34)');rg.addColorStop(1,'rgba(255,120,40,0)');
   g.fillStyle=rg;g.beginPath();g.arc(0,-66+bob,48,0,7);g.fill();
   g.fillStyle='#ffbd73';g.strokeStyle='#fff4cc';g.lineWidth=2;
   g.beginPath();g.moveTo(0,-84+bob);g.lineTo(14,-66+bob);g.lineTo(0,-48+bob);g.lineTo(-14,-66+bob);g.closePath();g.fill();g.stroke();
   g.fillStyle='#fff6d4';g.beginPath();g.arc(0,-66+bob,5,0,7);g.fill();
  }
  forgeNameplate12(0,-108,'余烬星匣 · 熔核星纹',got?'已收录':'R 收录熔核星纹','#ffcf8a');
  g.restore();
 }
 // B. 工匠街 · 调压器工位六棱星盾铭印
 if(visible(forgeRegulatorPoint12.x-90,forgeRegulatorPoint12.y-150,180,160)){
  const {x,y}=forgeRegulatorPoint12,has=g30HasArt('aegis');
  if(!has){
   g.save();g.translate(x+44,y-58+Math.sin(time*2.6)*3);
   const gg=g.createRadialGradient(0,0,2,0,0,28);
   gg.addColorStop(0,'rgba(255,242,190,.55)');gg.addColorStop(1,'rgba(255,190,90,0)');
   g.fillStyle=gg;g.beginPath();g.arc(0,0,28,0,7);g.fill();
   g.strokeStyle='#ffe29c';g.lineWidth=1.8;g.beginPath();
   for(let i=0;i<6;i++){const a=i*Math.PI/3-Math.PI/6;if(i===0)g.moveTo(Math.cos(a)*13,Math.sin(a)*13);else g.lineTo(Math.cos(a)*13,Math.sin(a)*13)}
   g.closePath();g.stroke();
   g.restore();
  }
 }
 // C. 重锤车间 · 可选高难「熔炉围攻战」铜钟台
 if(visible(FORGE_SIEGE_BELL74.x-90,FORGE_SIEGE_BELL74.y-160,180,170)){
  const {x,y}=FORGE_SIEGE_BELL74,won=forge460.hammerSiege74;
  g.save();g.translate(x,y);
  g.fillStyle='rgba(8,14,20,.45)';g.beginPath();g.ellipse(0,1,46,7,0,0,7);g.fill();
  forgePlate460(-40,-12,80,12,'#343f48',3);
  forgeLine460([[-28,-12],[-22,-98],[22,-98],[28,-12]],'#756b5d',6);
  const sway=forgeSiege74?Math.sin(time*14)*.16:Math.sin(time*1.8)*.03;
  g.save();g.translate(0,-94);g.rotate(sway);
  const bellG=g.createLinearGradient(-18,0,18,44);
  bellG.addColorStop(0,'#f2cd87');bellG.addColorStop(.55,'#b87c45');bellG.addColorStop(1,'#6d4628');
  g.fillStyle=bellG;g.strokeStyle='#ffe6ac';g.lineWidth=1.6;
  g.beginPath();g.moveTo(-10,4);g.quadraticCurveTo(-18,24,-22,42);g.lineTo(22,42);g.quadraticCurveTo(18,24,10,4);g.closePath();g.fill();g.stroke();
  g.fillStyle='#ffe8aa';g.beginPath();g.arc(0,44,4.5,0,7);g.fill();
  g.restore();
  const bg=g.createRadialGradient(0,-68,4,0,-68,44);
  bg.addColorStop(0,won?'rgba(155,240,198,.28)':'rgba(255,186,98,.38)');bg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=bg;g.beginPath();g.arc(0,-68,44,0,7);g.fill();
  forgeNameplate12(0,-126,'熔炉围攻战 · 可选高难',forgeSiege74?'战斗进行中 · 第 '+forgeSiege74.wave+'/2 波':won?'已首通 · R 再次挑战':'R 敲钟开战（首通 +150✦）',won?'#b8f2d4':'#ffd28c');
  g.restore();
 }
 // D. 围攻封门铁栅
 if(forgeSiege74){
  for(const gx of [FORGE_SIEGE_BOUNDS74.left-14,FORGE_SIEGE_BOUNDS74.right+4]){
   if(!visible(gx-20,FORGE_SIEGE_BOUNDS74.floor-260,40,260))continue;
   forgePlate460(gx,FORGE_SIEGE_BOUNDS74.floor-240,14,240,'#2e2628',2);
   for(let yy=FORGE_SIEGE_BOUNDS74.floor-225;yy<FORGE_SIEGE_BOUNDS74.floor-10;yy+=28){
    forgePlate460(gx+2,yy,10,5,'#f0b36a',0);
   }
  }
 }
}
function forgeDrawRitualOverlay74(){
 if(!forgeRitual74||level!==2)return;
 const r=forgeRitual74,u=Math.min(1,r.t/r.dur);
 const fadeIn=Math.min(1,r.t/.35),fadeOut=r.t>r.dur-.55?Math.max(0,(r.dur-r.t)/.55):1;
 const alpha=fadeIn*fadeOut,isEmber=r.kind==='ember';
 const sx=(player.x+player.w/2-cam)*scale,sy=(player.y+player.h*.5-forgeCamera460)*scale;
 g.save();
 g.fillStyle='rgba(12,14,22,'+(.46*alpha)+')';g.fillRect(0,0,W,H);
 g.save();g.globalCompositeOperation='lighter';
 const rad=90+u*(isEmber?340:420);
 const rg=g.createRadialGradient(sx,sy,10,sx,sy,rad);
 rg.addColorStop(0,'rgba(255,250,224,'+(.52*alpha)+')');
 rg.addColorStop(.45,isEmber?'rgba(255,164,78,'+(.32*alpha)+')':'rgba(255,216,132,'+(.32*alpha)+')');
 rg.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=rg;g.fillRect(0,0,W,H);
 // 六棱星盾或熔核菱芒柔光轮廓
 g.translate(sx,sy);g.globalAlpha=alpha*.85;
 g.strokeStyle=isEmber?'#ffca7a':'#ffe7a4';g.lineWidth=2.2;
 const sides=isEmber?4:6,rr=44+Math.sin(u*Math.PI)*36;
 g.beginPath();
 for(let i=0;i<sides;i++){
  const a=i*Math.PI*2/sides-Math.PI/2+u*.8;
  if(i===0)g.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);else g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);
 }
 g.closePath();g.stroke();
 g.restore();
 if(u>=.35){
  const ta=Math.min(1,(u-.35)/.22)*fadeOut;
  g.save();g.globalAlpha=ta;g.textAlign='center';
  g.strokeStyle='rgba(244,214,152,.65)';g.lineWidth=1.2;
  g.beginPath();g.moveTo(W/2-180,H*.19);g.lineTo(W/2-74,H*.19);g.moveTo(W/2+74,H*.19);g.lineTo(W/2+180,H*.19);g.stroke();
  g.fillStyle='#ffe7ad';g.font='600 13px Georgia,"Noto Serif SC",serif';
  g.fillText(isEmber?'✦   烬 炉 余 芯   ✦':'✦   工 匠 遗 盾   ✦',W/2,H*.19+4);
  g.font='600 32px Georgia,"Noto Serif SC",serif';g.fillStyle='#ffffff';
  g.fillText(isEmber?'熔核星纹 · 收录':'返星护幕 · 承继',W/2,H*.265);
  g.font='14px system-ui,"PingFang SC",sans-serif';g.fillStyle='#ffdfad';
  g.fillText(isEmber?'强化远射星纹 · 按 '+crestCombo72()+' 发射炽热爆破炮弹（耗 1 格星能）':'主动星技 · 耗 1 格星能展开 0.60 秒护幕，格挡即爆发反震并返还 2 格星能',W/2,H*.32);
  g.restore();
 }
 g.restore();
}
{
 const prevDraw=forgeDrawCombatFeedback05;
 forgeDrawCombatFeedback05=function(visible){
  forgeDrawMoltenProps74(visible);
  prevDraw(visible);
 };
 const prevOv=typeof srOverlay21==='function'?srOverlay21:null;
 if(prevOv)srOverlay21=function(){prevOv();forgeDrawRitualOverlay74()};
}
