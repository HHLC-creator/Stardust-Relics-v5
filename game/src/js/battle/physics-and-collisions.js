// Thick ground and walls block hostile fire. One-way slabs and phase stones stay permeable.
function enemyShotSolid(w){
 return !w.gone&&!w.specialShortcut08&&!w.slab22&&!w.ladder22&&w.phase22===undefined&&w.h>26;
}
function enemyShotWall(x0,y0,x1,y1){
 let first=null;
 const left=Math.min(x0,x1),right=Math.max(x0,x1),top=Math.min(y0,y1),bottom=Math.max(y0,y1);
 for(const w of platforms){
  if(!enemyShotSolid(w)||right<w.x||left>w.x+w.w||bottom<w.y||top>w.y+w.h)continue;
  const hit=forgeSegmentHit05(x0,y0,x1,y1,w,0);
  if(hit!==null&&(first===null||hit<first))first=hit;
 }
 return first;
}
function enemyCanShoot(x,y,p,maxX,maxY){
 const px=p.x+p.w/2,py=p.y+p.h/2;
 return Math.abs(px-x)<maxX&&Math.abs(py-y)<maxY&&enemyShotWall(x,y,px,py)===null;
}
function stopEnemyShot(b,ox,oy){
 if(b.bossDrop)return false;
 const hit=enemyShotWall(ox,oy,b.x,b.y);
 if(hit===null)return false;
 b.x=ox+(b.x-ox)*hit;
 b.y=oy+(b.y-oy)*hit;
 b.life=0;
 burst(b.x,b.y,'#c7d9ff',4);
 return true;
}
// 手机专键和键盘组合键只提交一次强化请求，普通连射永远不推断强化意图。
function fireCrest72(){
 if(combatReady72())just.crest72=true;
}
function shoot72(p){
 const request=tap('crest72');
 if(!(request||tap('ranged')||input('ranged'))||p.shootCD>0||!combatReady72())return;
 let kind=request?equippedCrest72():null;
 if(kind&&g30En<1){
  kind=null;
  g30Hud.querySelector('.g30en').animate([{filter:'brightness(4)',transform:'scale(1.12)'},{filter:'brightness(1)',transform:'scale(1)'}],320);
 }
 let angle=p.face>0?0:Math.PI;
 if(!kind){
  if(input('aimDown'))angle=Math.PI/2;
  else if(input('aimUp'))angle=-Math.PI/2;
 }
 p.shootCD=.43;
 fireOrb459(p,angle,kind);
 if(!kind)burst(p.x+14+Math.cos(angle)*25,p.y+18+Math.sin(angle)*25,'#9dfaff',7);
 sfx('ranged');
}
function update(dt){
 const mirror=level===4&&typeof M55!=='undefined'&&M55;
 if(mirror?.depthWalk90){
  adaptiveMusicTick451(dt);
  time+=dt;
  player.inv=Math.max(0,player.inv-dt);
  just={};return;
 }
 collectionTick459(dt);rewardTick452();if(tap('heal'))useFlask452();adaptiveMusicTick451(dt);if(combatHitstop>0){combatHitstop=Math.max(0,combatHitstop-dt);if(settings69.get().hitstop)dt*=.12}time+=dt;
 // The Chapter 5 tick runs after update clears the frame's tap input.
 if(mirror)mirror.bubbleJump89=tap('jump');
if(level===0&&moonDeath){moonDeathTime+=dt;
 for(const a of particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=160*dt;a.life-=dt}particles=particles.filter(a=>a.life>0);for(const r of hitRings){r.life-=dt;r.r+=155*dt}hitRings=hitRings.filter(r=>r.life>0);
 if(moonDeathTime>=1.05){moonDeath=0;moonRespawn()}
 just={};return;}
if(level===0){
 if(moonToastUntil&&time>moonToastUntil){moonToast.classList.remove('shown');moonToastUntil=0}
 const moonAreaNames=['月之门扉 · 旅途启程','断桥之庭 · 学会腾跃','潮声回廊 · 跟随水光','坠星石阶 · 寻找高处的路','古树眠庭 · 暂歇星灯','月轮之门 · 守望者在前'];
 const moonAreaStarts=[0,950,1900,2800,3650,4500];let area=0;for(let ai=1;ai<moonAreaStarts.length;ai++)if(player.x>=moonAreaStarts[ai])area=ai;
 if(area!==moonAreaIndex&&player.y+player.h>200&&player.y+player.h<800){moonAreaIndex=area;if(time>2.4)moonSay('✧ '+moonAreaNames[area],2.6)}
 moonLampTouch24();
 moonHealCheck();
 moonExploreUpdate();
}
const p=player;p.dashCooldown21=Math.max(0,(p.dashCooldown21||0)-dt*(typeof G30!=='undefined'&&G30.skills?.includes('bell_stride')?1.45:1));p.dashSurge21=Math.max(0,(p.dashSurge21||0)-dt);let dir=Number(input('right'))-Number(input('left'));if(dir)p.face=dir;p.inv=Math.max(0,p.inv-dt);p.attack=Math.max(0,p.attack-dt);p.attackCD=Math.max(0,p.attackCD-dt);attackBufferTime=Math.max(0,attackBufferTime-dt);p.attackWindow=Math.max(0,p.attackWindow-dt);p.hitstop=Math.max(0,p.hitstop-dt);p.shootCD=Math.max(0,p.shootCD-dt);jumpBuffer=Math.max(0,jumpBuffer-dt);coyote=Math.max(0,coyote-dt);if(p.on)coyote=.115;if(tap('jump'))jumpBuffer=comboEnabled?.175:.135;p.landPulse=Math.max(0,p.landPulse-dt);p.jumpPulse=Math.max(0,p.jumpPulse-dt);
if(level===0&&tombRitual73()){
 p.vx=p.vy=p.dash=attackBufferTime=jumpBuffer=0;
 just={};return;
}
if(level===2&&typeof forgeRitualActive74==='function'&&forgeRitualActive74()){
 p.vx=p.vy=p.dash=attackBufferTime=jumpBuffer=0;
 just={};return;
}
if(level===1&&spearRitualActive62()){
 p.vx=0;p.vy=0;p.dash=0;
 if(level===1)ea59Tick(dt);
 for(const a of particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=160*dt;a.life-=dt}
 particles=particles.filter(a=>a.life>0);
 for(const r of hitRings){r.life-=dt;r.r+=155*dt}
 hitRings=hitRings.filter(r=>r.life>0);
 shake=Math.max(0,shake-dt*30);
 const visible=W/scale,targetCam=Math.max(0,Math.min(WORLD-visible,p.x-visible*.5));
 cam+=(targetCam-cam)*(1-Math.exp(-5*dt));
 const targetY=Math.max(-3450,Math.min(rootCameraLimit454(),p.y+22-H/scale*.48));
 camY+=(targetY-camY)*(1-Math.exp(-5*dt));
 just={};return;
}
shoot72(p);
if((tap('attack')||touchAttackQueued||attackBufferTime>0)&&p.attackCD<=0&&(!comboEnabled||p.dash<=.075)){
 const queuedTouchAim=touchAttackQueued||attackBufferTouch;
 if(comboEnabled&&touch.attack)attackGestureCommitted=true;
 if(comboEnabled&&p.dash>0)p.dash=0; // cancel only the ending frames of dash into an attack
 attackBufferTime=0;attackBufferTouch=false;
 p.attackIndex=0;p.swing30=(p.swing30|0)+1;
 p.attackWindow=.62;p.attack=.26;p.attackCD=.2;
 p.attackId++;p.attackAngle=queuedTouchAim?attackAngle:aimFromInput();touchAttackQueued=false;
 const ox=p.x+14,oy=p.y+19,reach=p.charged30?100:72;
 const ax=Math.cos(p.attackAngle),ay=Math.sin(p.attackAngle);rootStrike454(ox,oy,p.attackAngle,reach);
 if(Math.abs(ax)>.38)p.face=ax>0?1:-1;
 burst(ox+ax*reach*.7,oy+ay*reach*.7,'#9ef8ff',10+p.attackIndex*4);srEdge21(p,ox,oy,ax,ay);
 if(p.charged30)sfx('power_slash');
 else sfx('slash',{combo:(p.swing30%3)===0});
 for(const e of enemies){
  if(!e.alive||(level===2&&e.arrival12>0))continue;
  if(attackArcHits(ox,oy,p.attackAngle,e.x,e.fly09?e.y+3:e.y+(e.elite10?6:13),e.fly09?28:e.elite10?29:19,reach)){
   if(e.tomb73)tombParry73(e);
   if(e.elite60&&(e.mode==='rush'||e.mode==='leap'))eliteParry60(e,p.face);
   if(e.type==='spearShade62'&&(e.mode==='thrust'||e.mode==='arcLeap')&&typeof spearShadeParry62==='function')spearShadeParry62(e,p.face);
   e.hp-=growthDeal30(e.x,e.y-6,e);e.flash=.23;e.vel+=Math.sign(ax||p.face)*105;e.turn=.15;
   const armored48=e.type==='knight'||e.type==='charger'||e.type==='turret';
   burst(e.x,e.y,'#b9a6ff',18);hitRings.push({x:e.x,y:e.y+13,life:.22,max:.22,r:10,color:'#b8f7ff'});shake=Math.max(shake,4.5);p.hitstop=.05;combatHitstop=Math.max(combatHitstop,.045);sfx(armored48?'impact_armor':'impact');srStep21(p,ay);
   if(e.hp<=0){e.alive=false;burst(e.x,e.y,'#b9a6ff',20);sfx('enemy_die')}
  }
 }
 for(const b of enemyShots){
  if(b.life>0&&attackArcHits(ox,oy,p.attackAngle,b.x,b.y,b.r,reach)){
   if(b.echo95)g30EnGain(1);b.life=0;slashParries++;burst(b.x,b.y,'#c3fbff',18);hitRings.push({x:b.x,y:b.y,life:.2,max:.2,r:8,color:'#c3fbff'});shake=Math.max(shake,3.5);combatHitstop=Math.max(combatHitstop,.035);sfx('parry');
   if(boss&&boss.alive&&(level!==1||forestBattle)&&Math.abs(boss.x-p.x)<320){
    if(level===1){forestBossDamage448(.25,'parry')}else if(level===0){moonBossDamage451(.25,'parry')}else{    boss.hp=Math.max(0,boss.hp-.25);boss.flash=.15;
    if(boss.hp<=0){boss.alive=false;burst(boss.x,boss.y+45,'#ffe6af',50)}}

   }
  }
 }
 mobs22Melee(ox,oy,p.attackAngle,reach);windMelee24(ox,oy,p.attackAngle,reach);if(level===4&&typeof mirrorMelee55==='function')mirrorMelee55(ox,oy,p.attackAngle,reach);pogoStart24(p);
 if(level===2)forgeWardenMelee17(ox,oy,p.attackAngle,reach);
 if(boss&&boss.alive&&(level!==1||forestBattle)&&attackArcHits(ox,oy,p.attackAngle,boss.x,boss.y+45,37,reach)){
  if(level===1){forestBossDamage448(growthHit30(),'melee')}else if(level===0){moonBossDamage451(growthHit30(),'melee')}else{  boss.hp-=growthDeal30(boss.x,boss.y+20);boss.flash=.24;shake=Math.max(shake,6.5);burst(boss.x,boss.y+25,'#ffe6af',22);hitRings.push({x:boss.x,y:boss.y+45,life:.28,max:.28,r:18,color:'#ffe6af'});combatTexts.push({x:boss.x,y:boss.y-8,life:.55,text:'✦ -1',strong:true});p.hitstop=.065;combatHitstop=Math.max(combatHitstop,.065);sfx('impact_boss');
  if(boss.hp<=0){boss.alive=false;burst(boss.x,boss.y+45,'#ffe6af',70);sfx('boss_roar')}}

 }
}
if(level===1&&tap('jump')&&input('aimDown')&&ea59AtOpening(p))ea59Drop(p);
if(p.on||p.vy>=0||p.dash>0||jumpBuffer>0)p.arc61=false;
const underAqua89=mirror&&mirror.realm==='under'&&!mirror.inBubble89&&!mirror.innerSanctum90&&mirror.roomId93!=='sanctuary';
const climbing45=level===1&&forestClimbUpdate45(dt);if(!climbing45){if(tap('dash')&&p.dashReady&&!p.dashCooldown21){p.dash=.24;const quick=srHas21('dashstep');p.dashCooldown21=(quick?.18:.24)*(srHas21('gale')?.85:1);p.dashSurge21=quick?.90:0;p.dashId=(p.dashId||0)+1;p.dashReady=false;p.vy=0;if(underAqua89){let dx=Number(input('right'))-Number(input('left')),dy=Number(input('aimDown'))-Number(input('aimUp'));if(!dx&&!dy)dx=p.face||1;const mag=Math.hypot(dx,dy)||1;p.dashVx89=dx/mag*690;p.dashVy89=dy/mag*690;hitRings.push({x:p.x+14,y:p.y+22,life:.32,max:.32,r:28,color:'#ccf8ff'});burst(p.x+14,p.y+22,'#d8fcff',18);}else{p.dashVx89=p.dashVy89=null;}if(comboEnabled)p.attack=Math.min(p.attack,.06);burst(p.x+14,p.y+24,'#b0edff',15);sfx('dash')}if(jumpBuffer>0&&(coyote>0||p.jumps<2)){let first=coyote>0||p.jumps===0;p.vy=underAqua89?(first?-435:-405):(mirror?.roomId93==='sanctuary'?(first?-765:-720):first?-610:-565);p.jumps=first?1:2;p.on=false;p.jumpPulse=.16;coyote=0;jumpBuffer=0;burst(p.x+12,p.y+45,underAqua89?'#ccf8ff':'#a7efff',7);sfx(first?'jump':'double_jump')}}// 平台运动与承载玩家
 for(const b of platforms){if(b.moving){let old=b.x;b.x=b.baseX+Math.sin(time*1.2+b.phase)*b.range;
 if(p.on&&Math.abs(p.y+p.h-b.y)<9&&p.x+p.w>b.x-6&&p.x<b.x+b.w+6)p.x+=b.x-old;}
 if(b.crumble){if(b.timer>0){b.timer-=dt;if(b.timer<=0){b.gone=2.65;b.timer=0;burst(b.x+b.w/2,b.y,'#b8fff9',22)}}else if(b.gone>0)b.gone=Math.max(0,b.gone-dt);}}
 const room93=mirror&&M93_ROOMS[mirror.roomId93];
 const leftBound=room93?.left??0,rightBound=room93?.right??WORLD;
 let oldX=p.x,oldY=p.y;const dashActive=p.dash>0;if(!climbing45){if(dashActive){p.dash=Math.max(0,p.dash-dt);if(p.dashVx89!=null){p.vx=p.dashVx89;p.vy=p.dashVy89;if(rand()<.82)burst(p.x+14,p.y+22,'#d4fcff',2)}else{p.vx=p.face*770;p.vy=0;if(rand()<.7)burst(p.x,p.y+20,forgeStarflame17?'#ffb773':'#8feaff',2)}}else{p.dashVx89=p.dashVy89=null;p.vx+=(dir*(srDashSurge21()?316.25:275)*(srHas21('gale')?1.14:1)-p.vx)*Math.min(1,dt*(dir?18:23));let gravity=p.vy<0?(input('jump')||p.arc61?1500:2650):2350;if(underAqua89){gravity*=.42;p.vy=Math.min(380,p.vy+gravity*dt)}else{p.vy=Math.min(1050,p.vy+gravity*dt)}}
 p.x+=p.vx*dt;
 if(level===1)ea61CrossLip(p,oldX);
 if(mirror?.roomId93==='courtyard'&&p.on&&p.vy>=0&&p.x>3900&&p.x<6220){
  // 双向贴阶，取脚掌覆盖的最高踏面。
  let step=null;
  for(const b of platforms){
   if(b.x>=3340&&p.x+p.w>b.x&&p.x<b.x+b.w&&Math.abs(b.y-p.y-p.h)<=26&&(!step||b.y<step.y))step=b;
  }
  if(step){oldY=p.y=step.y-p.h;p.vy=Math.max(1,p.vy)}
 }
 p.x=Math.max(leftBound,Math.min(rightBound-p.w,p.x));for(const b of platforms)if(!b.specialShortcut08&&!b.gone&&overlap(p,b)){if(oldX+p.w<=b.x)p.x=b.x-p.w;else if(oldX>=b.x+b.w)p.x=b.x+b.w}p.y+=p.vy*dt;const wasOn=p.on,preLandVy=p.vy;p.on=false;for(const b of platforms){if(!b.gone&&overlap(p,b)){if(oldY+p.h<=b.y+7&&p.vy>=0){p.y=b.y-p.h;p.vy=0;p.on=true;p.jumps=0;p.dashReady=true;if(b.crumble&&!b.timer)b.timer=.85}else if(!b.specialShortcut08&&!(level===1&&ea59Nest&&b.ea61==='midRest'&&p.x+p.w>6920&&p.x<7085)&&oldY>=b.y+b.h-7&&p.vy<0){p.y=b.y+b.h;p.vy=0}}}if(!wasOn&&p.on){p.landPulse=.14;if(preLandVy>140)sfx('land')}}
 for(const pad of bouncePads){pad.pulse=Math.max(0,pad.pulse-dt);
  if(p.vy>=0&&oldY+p.h<=pad.y+19&&p.y+p.h>=pad.y&&p.x+p.w>pad.x&&p.x<pad.x+pad.w){
   p.y=pad.y-p.h;p.vy=-(pad.power21||805);p.on=false;p.jumps=1;p.dashReady=true;pad.pulse=.34;
   burst(pad.x+pad.w*.5,pad.y,'#afffe1',17);sfx('bounce');
  }
 }
 if(!dashActive)for(const zone of windZones){
  if(zone.jumpLift54&&(!input('jump')||(zone.id==='ea59_nest'&&!ea59Nest)))continue;
  if(p.x+p.w>zone.x&&p.x<zone.x+zone.w&&p.y+p.h>zone.y&&p.y<zone.y+zone.h){
   p.vy=Math.max(-480,p.vy-1950*dt);
   if(rand()<.13)burst(p.x+14,p.y+28,'#b7f5ff',1);
  }
 }
 if(p.y>(level===2||level===3||level===4?Infinity:level===1&&forestState.rootDoor454&&p.x>700&&p.x<4100?1900:level===0?1700:780)){if(level===1){forestRespawn(true)}else if(level===0){if(devTools?.invincible)moonRespawn(true);else{player.hp=1;player.inv=0;hurt('env')}}else{hurt('env');p.x=checkpoint||65;p.y=GROUND-140;p.vy=0;p.vx=0;cam=Math.max(0,Math.min(Math.max(0,WORLD-W/scale),p.x-W/scale*.4));camVelocity=0}}for(const s of spikes){if(!dashActive&&overlap(p,{x:s.x+5,y:s.y+8,w:s.w-10,h:14}))hurt('env')}for(const saw of saws){saw.x=saw.baseX+Math.sin(time*saw.speed+saw.phase)*saw.range;
 if(Math.hypot(p.x+14-saw.x,p.y+23-saw.y)<saw.r+17)hurt('env');}
 for(const laser of lasers){let phase=(time+laser.phase)%laser.cycle;laser.firing=phase>2.2&&phase<3.0;laser.warning=phase>1.52&&phase<=2.2;
 if(laser.firing&&Math.abs(p.x+13-laser.x)<18&&p.y+p.h>laser.y&&p.y<laser.y+laser.h)hurt('env');}
 for(const m of meteorites){if(m.stage===0){m.wait-=dt;
 if(m.wait<=0&&Math.abs(p.x-m.baseX)<360){m.x=m.baseX+(p.x>m.baseX?60:-35);m.y=160;m.vy=0;m.stage=1;}}
 else if(m.stage===1){m.vy+=800*dt;m.y+=m.vy*dt;if(Math.hypot(p.x+14-m.x,p.y+24-m.y)<m.r+16)hurt();
 if(m.y>=GROUND-m.r){m.y=GROUND-m.r;m.stage=2;m.wait=1.3;burst(m.x,m.y,'#e5ccff',20);}}
 else {m.wait-=dt;if(m.wait<=0){m.stage=0;m.wait=1.6+rand()*1.8;}}}
 const moonLampShelter=level===0&&moonLamps.some(l=>l.on&&Math.abs(p.x+p.w/2-l.x)<95&&Math.abs(p.y+p.h-l.y)<95);
 for(const e of enemies){if(!e.alive||e.tomb73||Math.abs(e.x-p.x)>1150)continue;
 if(e.recoil73&&stepRecoil73(e,dt))continue;
 if(level===2&&forgeArrivalHold12(e,dt))continue;
// Swept hitbox prevents missing fast enemies between animation frames.
const dashTouches = dashActive
 && Math.min(oldX,p.x)-10 < e.x+18 && Math.max(oldX+p.w,p.x+p.w)+10 > e.x-16
 && Math.min(oldY,p.y)-9 < e.y+29 && Math.max(oldY+p.h,p.y+p.h)+9 > e.y-(e.elite10?14:0);
if(dashTouches && e.dashHit!==p.dashId){
 e.dashHit=p.dashId;
 const armored=e.elite60||e.type==='knight'||e.type==='charger'||e.type==='turret'||e.hp>=4;
 e.hp-=armored?2:e.hp; e.flash=.3;
 e.vel+=p.face*170; e.turn=.18;
 burst(e.x,e.y+12,e.hp<=0?'#b9fbff':'#ffe1ad',24);
 combatTexts.push({x:e.x,y:e.y-15,life:.72,text:e.hp<=0?'✦ 星闪击破':'✦ 冲撞命中',strong:e.hp<=0});
 shake=Math.max(shake,4.5);hitRings.push({x:e.x,y:e.y+12,life:.22,max:.22,r:11,color:'#b9fbff'});combatHitstop=Math.max(combatHitstop,.04);sfx(armored?'impact_armor':'impact');
 if(e.hp<=0){e.alive=false;burst(e.x,e.y,'#aaf5ff',19);sfx('enemy_die');continue}
}
if(level===1&&e.type==='spearShade62'&&typeof spearShadeStep62==='function'){
 spearShadeStep62(e,p,dt);
 if(!dashActive&&overlap(p,{x:e.x-18,y:e.y-6,w:36,h:36})){
  if(p.vy>120&&oldY+p.h<e.y+4){p.vy=-320;p.jumps=1}
  else if(e.mode==='thrust'||e.mode==='arcLeap')hurt();
 }
 continue;
}
if(level===1&&e.type==='beetle59'&&!e.elite60){
 beetleStep61(e,p,dt);
 if(!dashActive&&e.mode==='rush'&&overlap(p,{x:e.x-21,y:e.y+3,w:42,h:27}))hurt();
 continue;
}
if(e.elite60){
 eliteStep60(e,p,dt);
 if(!dashActive&&overlap(p,{x:e.x-22,y:e.y-7,w:44,h:37})){
  if(p.vy>120&&oldY+p.h<e.y+5){p.vy=-325;p.jumps=1}
  else if(e.mode==='rush'||e.mode==='leap')hurt();
 }
 continue;
}
if(level===2){forgeEnemyStep09(e,p,dt)}else{e.flash=Math.max(0,e.flash-dt);e.turn=Math.max(0,e.turn-dt);if(level===1&&e.type==='bat'){forestBatUpdate448(e,p,dt)}else{let edge=e.v>0?e.r-e.x:e.x-e.l;if(edge<48&&e.turn<=0){e.v*=-1;e.turn=.28}let desired=e.v*(edge<65?.35:1);e.vel+=(desired-e.vel)*Math.min(1,dt*4.5);e.x+=e.vel*dt;e.x=Math.max(e.l,Math.min(e.r,e.x));
if(e.type==='bat'){
 if(e.dive===undefined){e.dive=0;e.cool=1.6}
 if(e.dive>0){e.dive-=dt;e.y+=(Math.max(-200,Math.min(210,p.y+8-e.y)))*dt*2.4;
  e.x+=Math.sign(p.x-e.x)*70*dt;
 }else{
  e.y=e.baseY+Math.sin(time*3+e.x*.02)*22;
  if(Math.abs(p.x-e.x)<210&&e.cool<=0){e.dive=.58;e.cool=3.2}
 }
 e.cool=Math.max(0,e.cool-dt);
}
}
if(e.type==='crawler'){
 if(e.hopCycle===undefined)e.hopCycle=rand()*2;
 e.hopCycle+=dt;
 // Ground crawler leaps a short arc instead of merely patrolling.
 const jump=Math.abs(p.x-e.x)<280?Math.max(0,Math.sin(e.hopCycle*2.6))**7:0;
 e.y=(e.baseY||GROUND-30)-jump*48;
}
if(e.type==='knight'){
 if(e.warn===undefined)e.warn=0;
 if(e.warn>0){e.warn-=dt;if(e.warn<=0){e.vel=Math.sign(p.x-e.x)*215;e.turn=.35;}}
 else if(Math.abs(p.x-e.x)<150&&e.cool<=0){e.warn=.5;e.cool=3.4;}
 e.cool=Math.max(0,(e.cool||0)-dt);
}
if(e.type==='wisp'){e.y=e.baseY+Math.sin(time*2.5+e.x*.01)*45;
 if(Math.abs(p.x-e.x)<180)e.x+=Math.sign(p.x-e.x)*dt*38;
 e.cool-=dt;if(e.cool<=0&&enemyCanShoot(e.x,e.y+10,p,400,250)){for(let k=-1;k<=1;k++){
  const angle=Math.atan2(p.y+p.h/2-e.y-10,p.x+p.w/2-e.x)+k*.28;
  enemyShots.push({x:e.x,y:e.y+10,vx:Math.cos(angle)*175,vy:Math.sin(angle)*175,life:2.8,r:5,col:'#9ff7ea'});
 }e.cool=3.1}}
if(e.type==='charger'){
 e.cool-=dt;const priorWarn=e.warn||0;e.warn=Math.max(0,priorWarn-dt);
 if(priorWarn>0&&e.warn===0){e.vel=Math.sign(p.x-e.x)*370;e.v=Math.sign(p.x-e.x)*135;burst(e.x,e.y,'#ffd5a2',9)}
 else if(e.warn===0&&e.cool<=0&&Math.abs(p.x-e.x)<290){e.warn=.48;e.cool=2.7}
}
 if(e.type==='turret'){e.x=e.l+115;e.v=0;e.vel=0;e.cool-=dt;if(!moonLampShelter&&e.cool<=0&&enemyCanShoot(e.x,e.y+8,p,480,240)){let dir=p.x<e.x?-1:1;
 for(let j=-1;j<=1;j++)enemyShots.push({x:e.x,y:e.y+8,vx:dir*(180+Math.abs(j)*15),vy:j*65-42,life:2.8,r:6});e.cool=level===1?1.845:2.25;}}
if(e.type==='knight'&&Math.abs(p.x-e.x)<210)e.v=Math.sign(p.x-e.x)*66;
 if(e.type==='archer'){e.cool-=dt;if(!moonLampShelter&&e.cool<=0&&enemyCanShoot(e.x,e.y+9,p,480,260)){let dx=p.x+p.w/2-e.x,dy=p.y+p.h/2-(e.y+9),mag=Math.hypot(dx,dy)||1;enemyShots.push({x:e.x,y:e.y+9,vx:dx/mag*245,vy:dy/mag*245,life:3,r:6});e.cool=(2.0+rand()*.7)*(level===1?.82:1);tone(230,.08,'triangle',.018)}}}if((level===2&&e.fly09?forgeRotorOverlap11(e,p):overlap(p,level===2?forgeEnemyBox10(e):{x:e.x-16,y:e.y,w:34,h:29}))&&!dashActive){if(level===2&&e.fly09){forgeRotorContact11(e,p)}else if(p.vy>120&&oldY+p.h<e.y+(e.elite10?-6:8)){if(level===2&&e.heavy09){e.hp--;e.flash=.19;e.alive=e.hp>0;if(e.ai09&&!e.elite10){e.ai09.state='recover';e.ai09.timer=.6;}}else e.alive=false;p.vy=-285;burst(e.x,e.y,'#9df6ff',17)}else hurt()}}function prismBounce88(shot,hitObj,wallAxis=''){
 if(shot.empowered62!=='prism'||!(shot.bounces88>0)){shot.life=0;return false}
 shot.bounces88--;
 if(hitObj&&shot.hitSet88)shot.hitSet88.add(hitObj);
 if(shot.trail88)shot.trail88.push({x:shot.x,y:shot.y});
 burst(shot.x,shot.y,'#ccf8ff',12);burst(shot.x,shot.y,'#ffe9a8',6);
 hitRings.push({x:shot.x,y:shot.y,life:.22,max:.22,r:16,color:'#ccf8ff'});
 tone(987+shot.bounces88*180,.09,'sine',.045);
 // 优雅轻吸附 460px 内下一个未命中目标（敌人 / 首领 / 第五章棱镜机关）
 let best=null,bestD=460;
 const consider=(obj,tx,ty)=>{
  if(!obj||(shot.hitSet88&&shot.hitSet88.has(obj)))return;
  const d=Math.hypot(tx-shot.x,ty-shot.y);
  if(d>24&&d<bestD){bestD=d;best={x:tx,y:ty};}
 };
 for(const e of enemies)if(e.alive&&!(level===2&&e.arrival12>0))consider(e,e.x,e.y+(e.elite10?6:13));
 if(typeof mobs22!=='undefined')for(const m of mobs22)if(m.alive){const b=mobs22Box(m);consider(m,b.x+b.w/2,b.y+b.h/2);}
 if(level===3&&wind23){
  for(const m of windMobs24)if(m.alive){const b=windMobBox24(m);consider(m,b.x+b.w/2,b.y+b.h/2);}
  if(wind23.kite&&wind23.kite.st!=='down'){const b=windKiteBox24(wind23.kite);consider(wind23.kite,b.x+b.w/2,b.y+b.h/2);}
 }
 if(level===4&&typeof M55!=='undefined'&&M55){
  for(const e of M55.enemies)if(e.alive&&!e.submerged)consider(e,e.x,e.y);
  if(M55.boss?.alive&&M55.boss.engaged)consider(M55.boss,M55.boss.x,M55.boss.y);
  for(const pr of M55.prisms)consider(pr,pr.x,pr.y);
 }
 if(boss?.alive&&(level!==1||forestBattle))consider(boss,boss.x,boss.y+45);
 if(level===2&&forgeWarden17)consider(forgeWarden17,forgeWarden17.x,forgeWarden17.floor-80);
 const spd=Math.hypot(shot.vx,shot.vy)||680;
 if(best){
  const ang=Math.atan2(best.y-shot.y,best.x-shot.x);
  shot.vx=Math.cos(ang)*spd;shot.vy=Math.sin(ang)*spd;
 }else if(wallAxis==='y'){
  shot.vy=-shot.vy;
 }else if(wallAxis==='x'){
  shot.vx=-shot.vx;
 }else{
  const ang=Math.atan2(shot.vy,shot.vx)+Math.PI*.72;
  shot.vx=Math.cos(ang)*spd;shot.vy=Math.sin(ang)*spd;
 }
 shot.x+=Math.sign(shot.vx||1)*6;shot.y+=Math.sign(shot.vy||0)*4;
 shot.life=Math.max(shot.life,.72);
 return true;
}
for(const shot of shots){const wallOldX05=shot.x,wallOldY05=shot.y;shot.x+=shot.vx*dt;shot.y+=(shot.vy||0)*dt;shot.life-=dt;if(shot.empowered62==='ember'&&Math.random()<dt*42)burst(shot.x,shot.y,'#ffae58',1);if(shot.empowered62==='prism'&&Math.random()<dt*36)burst(shot.x,shot.y,'#ccf8ff',1);if(shot.empowered62==='prism'&&shot.bounces88>0){const wh=enemyShotWall(wallOldX05,wallOldY05,shot.x,shot.y);if(wh!==null){shot.x=wallOldX05+(shot.x-wallOldX05)*wh;shot.y=wallOldY05+(shot.y-wallOldY05)*wh;prismBounce88(shot,null,Math.abs(shot.vx)>=Math.abs(shot.vy)?'x':'y');continue}}if(level===2&&forgePlayerWallHit05(shot,wallOldX05,wallOldY05)){if(shot.empowered62==='ember')detonateEmber74(shot.x,shot.y,null);shot.life=0;continue;}if(level===1&&!forestState.rootClog454&&Math.abs(shot.x-2467)<44&&shot.y>1460&&shot.y<1550){if(shot.empowered62==='ember')detonateEmber74(shot.x,shot.y,null);rootBreak454();shot.life=0;}
for(const e of enemies){if(e.alive&&!(level===2&&e.arrival12>0)&&!(shot.hitSet88&&shot.hitSet88.has(e))&&Math.abs(shot.x-e.x)<(e.elite10?34:25)&&Math.abs(shot.y-(e.y+(e.elite10?6:13)))<(e.elite10?35:31)){e.hp-=growthShot30(shot);e.flash=.19;if(shot.empowered62==='prism'){prismBounce88(shot,e)}else{shot.life=0;if(shot.empowered62==='ember')detonateEmber74(e.x,e.y+12,e);else{burst(e.x,e.y,'#a6faff',13);tone(370,.12,'triangle',.04);}}if(e.hp<=0){e.alive=false;burst(e.x,e.y,'#b4dfff',26)}break}}
if(shot.life>0&&boss&&boss.alive&&(level!==1||forestBattle)&&!(shot.hitSet88&&shot.hitSet88.has(boss))&&Math.abs(shot.x-boss.x)<55&&Math.abs(shot.y-(boss.y+45))<65){if(level===1){orbBossDamage459(shot);if(shot.empowered62==='ember')detonateEmber74(shot.x,shot.y,boss);if(shot.empowered62==='prism')prismBounce88(shot,boss);else shot.life=0}else if(level===0){orbBossDamage459(shot);if(shot.empowered62==='ember')detonateEmber74(shot.x,shot.y,boss);if(shot.empowered62==='prism')prismBounce88(shot,boss);else shot.life=0}else{boss.hp-=growthShot30(shot);boss.flash=.18;if(shot.empowered62==='ember')detonateEmber74(shot.x,shot.y,boss);if(shot.empowered62==='prism')prismBounce88(shot,boss);else shot.life=0;burst(boss.x,boss.y+45,'#ffebbd',14);if(boss.hp<=0){boss.alive=false;burst(boss.x,boss.y+45,'#ffedc0',90)}}}
if(shot.life>0&&level===2){const had=shot.life;forgeWardenShot17(shot,wallOldX05,wallOldY05);if(had>0&&shot.life<=0&&shot.empowered62==='ember')detonateEmber74(shot.x,shot.y,forgeWarden17);}
}shots=shots.filter(o=>o.life>0&&o.x>=leftBound&&o.x<rightBound);
 for(const b of enemyShots){
  if(b.life<=0)continue;
  if(b.chime95)b.vy+=100*dt;
  const ox=b.x,oy=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  if(stopEnemyShot(b,ox,oy))continue;
  if(typeof aegisBlockShot74==='function'&&aegisBlockShot74(b))continue;
  if(level===0&&moonLamps.some(l=>l.on&&Math.abs(b.x-l.x)<105&&Math.abs(b.y-(l.y-45))<90)){b.life=0;burst(b.x,b.y,'#bdefff',5);continue}
  if(Math.abs(p.x+13-b.x)<20&&Math.abs(p.y+22-b.y)<29){if(b.aegisTest74){b.life=0;burst(b.x,b.y,'#ffe69c',10);continue}hurt();b.life=0;burst(b.x,b.y,'#ffa4cc',8)}
 }enemyShots=enemyShots.filter(b=>b.life>0);
if(level===1){forestBossUpdate(dt)}else if(level===0){moonBossUpdate451(dt)}else if(boss&&boss.alive){
 boss.flash=Math.max(0,boss.flash-dt);
 boss.phase=boss.hp<=boss.maxHp*.5?2:1;
 if(boss.patternIndex===undefined){boss.patternIndex=0;boss.windup=0;boss.baseX=boss.x;boss.strike=0}
 const visibleForBattle=Math.abs(p.x-boss.x)<690;
 // Different movement silhouettes: forest giant hops, the night crown glides,
 // the ocean watcher rocks with the tide, the frost giant floats slowly.
 if(level===1&&boss.strike>0){boss.strike=Math.max(0,boss.strike-dt);
  boss.y=GROUND-95-85*Math.sin(Math.PI*(1-boss.strike/.75));}
 else if(level===3)boss.y=GROUND-95-17-15*Math.sin(time*1.8);
 else if(level===4)boss.y=GROUND-95-18*Math.sin(time*1.4);
 else if(level===5)boss.y=GROUND-95-32-13*Math.sin(time*1.7);
 else boss.y=GROUND-95+Math.sin(time*1.7)*8;
 if(level===3)boss.x=boss.baseX+Math.sin(time*.85)*82;
 if(visibleForBattle){
  if(boss.windup>0){boss.windup-=dt;
   if(boss.windup<=0){boss.windup=0;fireBossPattern(boss,p)}}
  else{
   boss.cool-=dt;
   if(boss.cool<=0){boss.windup=boss.phase===2?.42:.58;
    boss.cool=boss.phase===2?1.8:2.45;
   }
  }
 }else{boss.cool=Math.max(boss.cool,1.1);boss.windup=0}
 if(overlap(p,{x:boss.x-37,y:boss.y,w:74,h:92})){
  if(dashActive){if(boss.dashHit!==p.dashId){boss.dashHit=p.dashId;
   boss.hp=Math.max(0,boss.hp-1);boss.flash=.25;
   burst(boss.x,boss.y+30,'#b8f6ff',22);hitRings.push({x:boss.x,y:boss.y+40,life:.26,max:.26,r:16,color:'#b8f6ff'});combatHitstop=Math.max(combatHitstop,.055);
   combatTexts.push({x:boss.x,y:boss.y-20,life:.7,text:'✦ 冲撞 -1',strong:true});
   if(boss.hp<=0){boss.alive=false;burst(boss.x,boss.y+40,'#ffe5b2',55)}
  }}else hurt();
 }
}
for(const mark of bossMarks){
 mark.life-=dt;
 if(mark.life<=0){
  enemyShots.push({x:mark.x,y:205,vx:mark.vx||0,vy:mark.speed||480,
   life:1.2,r:12,col:mark.col||'#bfe9ff',kind:'icicle',bossDrop:!mark.vx});
 }
}
bossMarks=bossMarks.filter(m=>m.life>0);
if(level===1)forestTick(dt);const hasBellMag80=typeof G30!=='undefined'&&G30.skills?.includes('bell_magnet');const pullR82=Math.max(hasBellMag80?195:0,srPickRadius21(level===1&&forestState.rootLantern454?145:level<2&&supplyState452(journey452())?.tiers>=1?68:36));const touchR82=36;const px82=p.x+14,py82=p.y+20;for(const s of collect){if(s.got)continue;const sx=s.mx??s.x,sy=s.my??s.y,dx=px82-sx,dy=py82-sy,dist=Math.hypot(dx,dy);if(!s.mLock86&&dist<pullR82&&pullR82>touchR82+8){s.mLock86=true;s.mAge86=0;if(s.mx==null){s.mx=s.x;s.my=s.y;s.mvx=(Math.random()-.5)*55;s.mvy=-68;s.mTrail=[];}}if(s.mLock86&&dist>touchR82){s.mAge86=(s.mAge86||0)+dt;const spd=360+Math.min(740,s.mAge86*1050)+(pullR82>0?Math.max(0,(pullR82-dist)/pullR82)*260:0);const tx=(dx/(dist||1))*spd,ty=(dy/(dist||1))*spd;s.mvx+=(tx-s.mvx)*Math.min(1,dt*12);s.mvy+=(ty-s.mvy)*Math.min(1,dt*12);s.mx+=s.mvx*dt;s.my+=s.mvy*dt;s.mTrail.unshift([s.mx,s.my]);if(s.mTrail.length>7)s.mTrail.pop();}const fx=s.mx??s.x,fy=s.my??s.y;if(Math.hypot(px82-fx,py82-fy)<touchR82){s.got=true;s.mLock86=false;s.mx=null;s.my=null;s.mTrail=null;score++;rewardTick452();srLampPickup21(s);if(level===0)moonSaveExploration();if(level===1)forestWrite();if(level===3)windWrite23();if(level===4&&typeof mirrorWrite55==='function')mirrorWrite55();burst(fx,fy,'#ffe9a4',16);stats.textContent=`✦ ${score} / ${total}　·　${levelName[level]}`;sfx('collect')}}if(level!==0&&level!==1&&level!==2&&level!==3&&level!==4&&p.x>WORLD*.51&&checkpoint===0){checkpoint=level>=4?Math.round(WORLD*.55):2620;status.textContent='✧ 已点亮星光检查点';burst(p.x+20,GROUND-65,'#9ceaff',20);sfx('lamp')}if(level!==1&&level!==2&&level!==3&&level!==4&&p.x>WORLD-(level>=4?165:level===3?140:level>=2?100:170)&&!won){if(boss&&boss.alive){status.textContent='击败章节守卫，才能开启终点！';p.x=Math.min(p.x,WORLD-(level>=4?178:level===3?180:level>=2?110:185));p.vx=0}else{won=true;playing=false;stopBgm();menu.classList.remove('hide');if(level===0){moonChapterTag.style.opacity='0';moonJournalButton.classList.add('hide');moonInteract.classList.add('hide');}menu21.result(level===6?'黎明照亮星庭':levelName[level]+' · 完成',`收集星屑 ${score} / ${total} · 斩碎弹幕 ${slashParries} · 用时 ${Math.floor(time)} 秒`,level===6?0:level+1,level===6?'重新开始冒险':'进入下一章');document.querySelector('#returnChapters').classList.add('hide');}}for(const a of particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=160*dt;a.life-=dt}particles=particles.filter(a=>a.life>0);for(const r of hitRings){r.life-=dt;r.r+=155*dt}hitRings=hitRings.filter(r=>r.life>0);for(const t of combatTexts){t.y-=20*dt;t.life-=dt}combatTexts=combatTexts.filter(t=>t.life>0);shake=Math.max(0,shake-dt*30);{
 if(level===0||level===3)stepShaftView(p,dt);
 else if(level!==4){
  const targetY=level===1?Math.max(-3450,Math.min(rootCameraLimit454(),p.y+22-H/scale*.48)):0;
  camY+=(targetY-camY)*(1-Math.exp(-5*dt));
 }
 if(!(level===4&&typeof mirrorSample93==='function'&&mirrorSample93())){
  const visible=W/scale, maxCam=Math.max(0,WORLD-visible);
  // Look ahead using continuous velocity, not the abruptly reversed facing flag.
  const lead=Math.max(-visible*.085,Math.min(visible*.085,p.vx*.18));
  const minCam=level===1?Math.min(0,65-visible*.50):level===0?Math.min(0,65-visible*.50):-0;  const target=Math.max(minCam,Math.min(maxCam,p.x-visible*(window.stardustSafeCamera===false?.4:.50)+lead));
  const omega=10.2;
  camVelocity+=((target-cam)*omega*omega-2*omega*camVelocity)*dt;
  cam+=camVelocity*dt;
  if(cam<minCam){cam=minCam;camVelocity=Math.max(0,camVelocity)}
  if(cam>maxCam){cam=maxCam;camVelocity=Math.min(0,camVelocity)}
 }
}just={}}
function bossBullet(b,ang,speed,col,size=7){
 enemyShots.push({x:b.x,y:b.y+42,vx:Math.cos(ang)*speed,vy:Math.sin(ang)*speed,
  life:3.8,r:size,col:col||'#f4dcff'});
}
function fireBossPattern(b,p){
 const dx=p.x-b.x,dy=p.y+20-(b.y+42),aim=Math.atan2(dy,dx);
 const n=b.patternIndex++,stage=b.phase===2;
 const center=b.x;
 // Each chapter intentionally has a different main attack, not a shared fan.
 if(level===0){ // Moon: sweeping crescent fan, alternating with a low gliding shot.
  if(n%2===0){for(let i=-2;i<=2;i++)bossBullet(b,aim+i*.24,stage?225:190,'#9ddcff',7)}
  else{for(let i=0;i<(stage?4:3);i++)enemyShots.push({x:center,y:GROUND-28-i*42,
   vx:(p.x<center?-1:1)*(170+i*16),vy:-5,life:3,r:10,col:'#b7dcff'});}
 }else if(level===1){ // Forest: ground shockwave and a towering hop.
  b.strike=.75;
  for(const dir of [-1,1])for(let i=0;i<(stage?3:2);i++){
   enemyShots.push({x:center+dir*22,y:GROUND-18-i*30,vx:dir*(165+i*27),vy:-12,
     life:3.1,r:10,col:'#9dffbe',kind:'pulse'});
  }
 }else if(level===2){ // Star core: radial lattice that rotates between volleys.
  const count=stage?11:8;
  for(let j=0;j<count;j++)bossBullet(b,n*.31+j*Math.PI*2/count,stage?190:162,'#d9afff',6);
  if(stage)bossBullet(b,aim,255,'#fff0ad',9);
 }else if(level===3){ // Midnight crown: alternating spiral and tracking pairs.
  if(n%2===0){for(let j=0;j<9;j++)bossBullet(b,n*.65+j*Math.PI*2/9,stage?218:185,'#ce9aff',7)}
  else for(let j=-1;j<=1;j++)bossBullet(b,aim+j*(stage?.38:.21),250,'#f6b1f5',8);
 }else if(level===4){ // Tide: layered water waves with changing heights.
  const side=p.x<center?-1:1;
  for(let j=0;j<(stage?4:3);j++){
   enemyShots.push({x:center,y:GROUND-23-j*57,vx:side*(stage?230:190),
    vy:Math.sin(j*2+n)*35,life:3.4,r:12,col:'#76faed',kind:'wave'});
  }
 }else if(level===5){ // Frost: clearly telegraphed falling icicles.
  for(let j=0;j<(stage?5:3);j++){
   const offset=(j-Math.floor((stage?5:3)/2))*67;
   bossMarks.push({x:Math.max(120,Math.min(WORLD-150,p.x+offset)),
     life:.65+j*.10,speed:stage?550:465,col:'#c7ecff'});
  }
  bossBullet(b,aim,165,'#ecf8ff',8);
 }else{ // Dawn: radiant wheel followed by accurate solar sparks.
  const count=stage?12:9;
  for(let j=0;j<count;j++)bossBullet(b,n*.18+j*Math.PI*2/count,stage?205:168,'#ffd1a0',7);
  for(let j=-1;j<=1;j++)bossBullet(b,aim+j*.17,stage?265:218,'#fff1ba',6);
 }
 tone(level===5?490:level===1?185:280,.2,'triangle',.04);
}

