// Every bat position change is integrated over dt, including its return home.
function forestBatUpdate448(e,p,dt){
 if(!e.flight){e.flight='patrol';e.flightClock=0;e.cool=1.7;e.homeX=(e.l+e.r)/2;e.homeY=e.baseY;e.flyVX=0;e.flyVY=0;}
 e.cool=Math.max(0,e.cool-dt/.82);e.flightClock-=dt;
 const approach=(x,y,speed)=>{const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy);if(d>.001){const step=Math.min(d,speed*dt);e.flyVX=dx/d*speed;e.x+=dx/d*step;e.y+=dy/d*step}return d};
 if(e.flight==='patrol'){
  approach(e.homeX+Math.sin(time*1.1+e.homeX*.01)*Math.min(55,(e.r-e.l)/2),e.homeY+Math.sin(time*2+e.homeX)*19,90);
  if(e.cool<=0&&Math.abs(p.x-e.x)<230&&Math.abs(p.y+20-e.y)<210){e.flight='tell';e.flightClock=.5;e.aimX=Math.max(e.homeX-280,Math.min(e.homeX+280,p.x+14));e.aimY=Math.max(e.homeY-260,Math.min(e.homeY+260,p.y+20));}
 }else if(e.flight==='tell'){
  if(e.flightClock<=0){e.flight='dive';e.flightClock=.7;const dx=e.aimX-e.x,dy=e.aimY-e.y,mag=Math.hypot(dx,dy)||1;e.flyVX=dx/mag*310;e.flyVY=dy/mag*310;}
 }else if(e.flight==='dive'){
  e.x+=e.flyVX*dt;e.y+=e.flyVY*dt;if(e.flightClock<=0||Math.hypot(e.x-e.aimX,e.y-e.aimY)<16){e.flight='return';e.cool=2.4;}
 }else if(e.flight==='return'){
  if(approach(e.homeX,e.homeY,155)<8){e.flight='patrol';e.cool=2.4;}
 }
}
function forestBossDamage448(amount,kind){
 const b=boss;if(!b?.alive||!forestBattle)return false;
 if(b.state!=='recover'){
  if(!(b.blockNotice>0)){b.blockNotice=1.8;combatTexts.push({x:b.x,y:b.y-25,life:.8,text:'根甲护体 · 等待核心',strong:false});sfx('impact_armor');}
  return false;
 }
 if(b.damageCooldown>0)return false;
 if(kind==='melee')growthBossImpact41();
 b.damageCooldown=.23;combatHitstop=Math.max(combatHitstop,.045);sfx('impact_boss');b.hp=Math.max(0,b.hp-amount);b.flash=.2;
 burst(b.x,b.y+38,'#ffe2a1',14);hitRings.push({x:b.x,y:b.y+38,life:.22,max:.22,r:21,color:'#ffe2a1'});
 combatTexts.push({x:b.x,y:b.y-10,life:.5,text:'核心 −'+amount,strong:true});shake=Math.max(shake,3);tone(440,.09,'triangle',.025);
 if(b.hp<=0){b.alive=false;enemyShots=[];b.followupClock=0;burst(b.x,b.y+38,'#e4ffc4',65);forestToast('荆冠散作林光 · 古林荆冠鹿神安息了',5);}
 return true;
}
function forestBossUpdate(dt){
 const b=boss;if(!b?.alive||!forestBattle)return;
 b.flash=Math.max(0,b.flash-dt);b.damageCooldown=Math.max(0,(b.damageCooldown||0)-dt);b.blockNotice=Math.max(0,(b.blockNotice||0)-dt);b.impact=Math.max(0,(b.impact||0)-dt);
 b.phase=b.hp>b.maxHp*2/3?1:b.hp>b.maxHp/3?2:3;b.announcedPhase=b.announcedPhase||1;b.clock-=dt;
 const floor=FOREST_FLOOR,L=FOREST_ARENA.left,R=FOREST_ARENA.right;
 const rootWave=()=>{for(const dir of [-1,1])enemyShots.push({x:b.x+dir*48,y:floor-17,vx:dir*(b.phase===3?390:330),vy:0,life:3.8,r:10,col:'#efc58c',kind:'root'})};
 if(b.followupClock>0){b.followupClock=Math.max(0,b.followupClock-dt);if(b.followupClock===0)rootWave();}
 if(overlap(player,{x:b.x-34,y:b.y,w:68,h:95})&&player.dash<=0&&b.state!=='intro')hurt();
 b.y=floor-95;
 const rest=()=>{b.state='rest';b.clock=b.phase===3?.24:.36;b.moveTarget=Math.max(L+180,Math.min(R-180,player.x+(player.x<b.x?140:-140)))};
 const expose=()=>{b.state='recover';b.clock=b.phase===3?.72:.95;b.damageCooldown=0;forestToast('根甲张开 · 核心外露，现在反击',1.8)};
 if(b.state==='intro'){
  if(b.clock<=0)rest();return;
 }
 if(b.state==='roar'){
  if(b.clock<=0)rest();return;
 }
 if(b.state==='rest'){
  const dx=(b.moveTarget??FOREST_ARENA.boss)-b.x;b.x+=Math.sign(dx)*Math.min(Math.abs(dx),200*dt);
  if(b.clock<=0){
   const moves=b.phase===1?['slam','sweep','spores']:['slam','spores','charge','sweep'];b.move=moves[b.patternIndex++%moves.length];
   b.state='tell';b.firstSlam19=b.phase===1&&b.patternIndex===1&&b.move==='slam';
   b.clock=b.firstSlam19?.96:b.move==='charge'?.75:b.phase===3?.48:.66;
   if(b.firstSlam19)sfx('boss_roar');
   b.aimX=Math.max(L+80,Math.min(R-80,player.x+14));b.chargeStart=b.x;
   b.gapX=Math.max(L+180,Math.min(R-180,player.x+14));
   forestToast({slam:'重踏蓄力 · 离开红色落点',sweep:b.phase>1?'根潮蓄力 · 准备两次跳跃':'树根蓄力 · 跳过贴地根潮',spores:'孢光将落 · 进入标出的安全空隙',charge:'根臂收紧 · 避开冲锋路径，或冲刺穿过'}[b.move],2);
  }
 }else if(b.state==='tell'&&b.clock<=0){
  b.state='active';
  if(b.move==='slam'){b.clock=.45;b.impact=.4;if(Math.abs(player.x+14-b.aimX)<96&&player.y+player.h>floor-120)hurt();burst(b.aimX,floor-8,'#dbc3a0',25);shake=Math.max(shake,5);tone(85,.2,'triangle',.055);}
  if(b.move==='sweep'){b.clock=b.phase>1?.72:.42;rootWave();if(b.phase>1)b.followupClock=.42;}
  if(b.move==='spores'){b.clock=.98;for(let x=L+65;x<R-25;x+=105)if(Math.abs(x-b.gapX)>108)enemyShots.push({x,y:floor-320,vx:0,vy:b.phase===3?410:350,life:2.4,r:9,col:'#ffdbad',kind:'spore'});}
  if(b.move==='charge'){b.clock=1.1;b.chargeVX=Math.sign(b.aimX-b.x||1)*(b.phase===3?700:610);}
 }else if(b.state==='active'){
  if(b.move==='charge'){
   const next=b.x+b.chargeVX*dt;b.x=Math.max(L+80,Math.min(R-80,next));
   if(Math.abs(b.x-b.aimX)<24||(b.chargeVX>0&&b.x>=b.aimX)||(b.chargeVX<0&&b.x<=b.aimX))b.clock=0;
  }
  if(b.clock<=0)expose();
 }else if(b.state==='recover'&&b.clock<=0){
  if(b.phase>b.announcedPhase){b.state='roar';b.clock=1.15;b.announcedPhase=b.phase;enemyShots=[];b.followupClock=0;forestToast('林光涌入根甲 · 第'+b.phase+'阶段，留意新的招式',2);sfx('boss_roar');shake=Math.max(shake,3);}
  else rest();
 }
}

function moonBossDamage451(amount,kind){
 const b=boss;if(!b?.alive||!b.engaged451)return false;
 if(b.state451==='intro')return false;
 if(kind==='ranged')amount*=.6;if(b.state451==='recover'&&kind==='melee')amount*=1.5;
 if(b.damage451>0&&kind!=='spear'&&kind!=='crescent')return false;if(kind==='melee')growthBossImpact41();b.damage451=.24;b.hp=Math.max(0,b.hp-amount);b.flash=.16;combatHitstop=Math.max(combatHitstop,.045);shake=Math.max(shake,4.2);sfx('impact_boss');burst(b.x,b.y+35,'#d8f4ff',16);hitRings.push({x:b.x,y:b.y+40,r:24,life:.22,max:.22,color:'#e4f7ff'});
 if(b.hp<=0){b.alive=false;enemyShots=[];platforms=platforms.filter(p=>!p.moonArena451);moonSay('月甲散去 · 接住落下的月轮星纹',5);b.engaged451=false}return true;
}
function moonBossUpdate451(dt){
 const b=boss;if(!b?.alive)return;b.y=GROUND-105;b.flash=Math.max(0,b.flash-dt);b.damage451=Math.max(0,(b.damage451||0)-dt);
 if(!b.engaged451){
  // The crypt and the upper gallery share the arena's x coordinates.
  const feet=player.y+player.h;
  if(!moonProgress.gate22||player.x<MOON_GATE22.x+MOON_GATE22.w||feet<MOON_GATE22.y||feet>GROUND+3)return;
  b.engaged451=true;b.chased73=false;b.state451='intro';b.clock451=.8;b.pattern451=0;b.follow457=false;b.announced457=1;moonSay('月痕守望者 · 躲开蓄势，收招近战增伤；矮台可躲贴地月波',4)}
 b.phase=b.hp>b.maxHp*.5?1:2;if(b.phase===2&&b.announced457!==2){b.announced457=2;moonSay('月轮加速 · 留意突进后的银弧，跳起躲开二段追击',4)}b.clock451-=dt;
 if(overlap(player,{x:b.x-40,y:b.y,w:80,h:105})&&player.dash<=0&&b.state451!=='intro')hurt();
 player.x=Math.max(4600,Math.min(6120-player.w,player.x));
 const rest=()=>{b.follow457=false;b.state451='rest';b.clock451=b.phase===2?.55:.75};
 const tell=(move,follow=false)=>{b.move451=move;b.follow457=follow;b.state451='tell';b.clock451=move==='fall'?(b.phase===2?.95:1.15):follow?.7:b.phase===2?.85:1.05;b.aim451=Math.max(4690,Math.min(6020,player.x+14));b.aimY457=player.y+22;b.dir451=Math.sign(b.aim451-b.x)||-1};
 if(b.state451==='intro'){if(b.clock451<=0)rest();return}
 if(b.state451==='rest'){
  const target=player.x+(player.x<b.x?155:-155),dx=target-b.x;b.x=Math.max(4710,Math.min(5960,b.x+Math.sign(dx)*Math.min(Math.abs(dx),(b.phase===2?170:135)*dt)));
  if(b.clock451<=0)tell(['lunge','fan','cleave','fall'][b.pattern451++%4]);
 }else if(b.state451==='tell'&&b.clock451<=0){
  if(b.move451==='chase'){
   // 锁定落点，不在出刀时重新瞄准。躲过这一击就能抓收招。
   const x=b.aim451;
   if(player.x+player.w>x-96&&player.x<x+96&&player.y+player.h>GROUND-70&&player.dash<=0)hurt();
   burst(x,GROUND-32,'#e8f4ff',18);sfx('slash');shake=Math.max(shake,4);
  }
  b.state451='active';b.clock451=b.move451==='lunge'?.55:b.move451==='fall'?.72:.4;
  if(b.move451==='fan'){const aim=Math.atan2(b.aimY457-(b.y+42),b.aim451-b.x),count=b.phase===2&&!b.follow457?2:1;for(let i=-count;i<=count;i++)bossBullet(b,aim+i*.22,b.phase===2?285:245,'#d6f3ff',7)}
  if(b.move451==='cleave'){if(Math.abs(player.x+14-b.aim451)<90&&player.y+player.h>GROUND-100)hurt();for(const d of [-1,1])enemyShots.push({x:b.aim451,y:GROUND-17,vx:d*(b.phase===2?290:245),vy:0,life:2.4,r:9,col:'#e8d5ff',kind:'moonwave'});shake=Math.max(shake,5)}
  if(b.move451==='fall')for(const dx of [-42,0,42])enemyShots.push({x:b.aim451+dx,y:b.aimY457-200,vx:0,vy:310,life:1.2,r:8,col:'#b9ddff',kind:'moonfall457'});
 }else if(b.state451==='active'){
  if(b.move451==='lunge'){b.x=Math.max(4690,Math.min(6020,b.x+b.dir451*(b.phase===2?500:430)*dt));if((b.dir451>0&&b.x>=b.aim451+75)||(b.dir451<0&&b.x<=b.aim451-75))b.clock451=0}
  if(b.clock451<=0){if(b.phase===2&&b.move451==='lunge'){
    if(!b.chased73){
     b.chased73=true;tell('chase',true);b.clock451=.52;
     moonChime73('warn');
    }else tell('fan',true);
    return;
   }b.state451='recover';b.clock451=b.phase===2?1.1:1.35;b.damage451=0}
 }else if(b.state451==='recover'&&b.clock451<=0)rest();
}
function moonBossDraw451(){
 const b=boss;if(!b?.alive||!b.engaged451)return;g.save();g.font='12px system-ui';g.textAlign='center';
 if(b.state451==='tell'){
  if(b.move451==='chase')moonChaseArc73(b.aim451,1-b.clock451/.52);
  else if(b.move451==='fall'){g.fillStyle='#a4d9ff33';g.fillRect(b.aim451-62,b.aimY457-220,124,260);g.strokeStyle='#d1efff';g.lineWidth=2;g.beginPath();g.ellipse(b.aim451,b.aimY457+23,62,7,0,0,7);g.stroke()}
  else{g.fillStyle='#ee9fbd44';g.fillRect(b.move451==='lunge'?Math.min(b.x,b.aim451):b.aim451-90,GROUND-8,b.move451==='lunge'?Math.abs(b.aim451-b.x)+75:180,8)}
  g.strokeStyle=b.move451==='chase'?'#e8f4ff':'#f4b4d3';g.lineWidth=3;g.beginPath();g.arc(b.x,b.y+38,48,-Math.PI*.8,-Math.PI*.2);g.stroke();
 }
 if(b.state451==='active'&&b.move451==='chase')moonChaseArc73(b.aim451,1+(1-b.clock451/.4));
 if(b.state451==='recover'){g.strokeStyle='#ebf5bb';g.lineWidth=3;g.beginPath();g.arc(b.x,b.y+45,26,0,7);g.stroke()}
 const label=b.state451==='recover'?'收招 · 近战增伤':b.state451==='tell'?({chase:'月痕二段追击 · 跳起',lunge:'突进蓄势 · 让开身位',fan:b.follow457?'追射蓄势 · 还没结束':'月扇蓄势 · 准备闪避',cleave:'贴地月波 · 跳起',fall:'月辉将落 · 离开光柱'}[b.move451]):'月痕守望者 · '+(b.phase===2?'月轮加速':'试炼');
 g.fillStyle='#e3f1ff';g.fillText(label,b.x,b.y-20);g.restore();
}
function moonChaseArc73(x,t){
 g.save();g.translate(x,GROUND-3);
 const k=Math.min(1,t);
 g.globalAlpha=t<=1?.6+.4*k:2-t;
 const wash=g.createLinearGradient(0,-74,0,0);
 wash.addColorStop(0,'#4a6fa500');wash.addColorStop(1,'#b6e3ff88');
 g.fillStyle=wash;g.beginPath();g.ellipse(0,0,96,70,0,Math.PI,2*Math.PI);g.fill();
 g.strokeStyle='#ffe5a8';g.lineWidth=1.5;g.stroke();
 g.scale(.72+.28*k,.72+.28*k);
 const edge=g.createLinearGradient(-96,0,96,0);
 edge.addColorStop(0,'#aacaef44');edge.addColorStop(.45,'#ffffff');edge.addColorStop(1,'#e8f4ff99');
 g.fillStyle=edge;g.beginPath();g.moveTo(-96,0);g.bezierCurveTo(-92,-94,90,-94,96,0);
 g.bezierCurveTo(72,-82+32*k,-74,-80+25*k,-96,0);g.fill();
 for(const side of [-1,1]){
  const a=k*Math.PI*.5;g.fillStyle='#fff3cd';g.beginPath();
  g.arc(side*96*Math.cos(a),-70*Math.sin(a),3,0,Math.PI*2);g.fill();
 }
 g.restore();
}
