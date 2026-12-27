// 镜海生灵 · 坐标取身体中心。剑侍的锚点在平台上方 28px。
function mirrorSpawnEnemies55(){
 const groups={
  prismJelly:[[2020,315],[2710,170],[6030,98],[2840,908],[7430,1075],[8100,-833]],
  mirrorDuellist:[[4920,392],[5480,392],[4540,1312],[8235,1327],[3540,-788],[10740,392],[11560,392]],
  kaleidoPrism:[[4410,168],[5080,1090],[5360,-760],[9540,-890]],
  tideNautilus:[[8030,132],[8360,1190]],
  // 预览89 新增 2 种柔渐变矢量镜海新怪：① 折光水母灵 (5) ② 潜镜回影卫 (4) -> 全章 28 只！
  refractJelly:[[3540,980],[4940,1300],[6820,1120],[7830,1245],[8620,-780]],
  echoSentinel:[[5190,1492],[5760,1272],[7320,1362],[11120,392]]
 };
 M55.enemies=[];
 for(const [type,points] of Object.entries(groups))for(const [x,y] of points){
  const guard=type==='mirrorDuellist'||type==='echoSentinel';
  // 自动查找剑侍/回影卫脚下平台边界，确保巡逻、逼近与突刺绝不掉下悬崖！
  let minX=x-95,maxX=x+95;
  if(guard){
   const plat=platforms.find(b=>!b.gone&&x>=b.x&&x<=b.x+b.w&&Math.abs((y+28)-b.y)<22);
   if(plat){minX=plat.x+28;maxX=plat.x+plat.w-28}
  }
  const startSub=type==='mirrorDuellist';
  M55.enemies.push({type,x,y:startSub?y+50:y,baseX:x,baseY:y,minX,maxX,hp:type==='echoSentinel'?5:guard?4:3,alive:true,
   submerged:startSub,shield:guard,facing:-1,rise:startSub?0:1,turn:0,flash:0,cool:1+x%7*.13,beam:null,
   state:'patrol',lungeT:0,recoverT:0,afterImg:[]});
 }
}
function mirrorBreakShield55(e){
 e.shield=false;e.cool=1.2;
 burst(e.x,e.y,'#bafaff',18);sfx('glass_shatter');
}
function mirrorDamage55(e,side,shot,crescent=0){
 if(shot){
  if(shot.empowered62==='prism'&&typeof prismBounce88==='function'){
   if(shot.hitSet88?.has(e))return;
   prismBounce88(shot,e);
  }else shot.life=0;
 }
 const guard=e.type==='knight95'&&side===e.facing&&!crescent&&!shot?.empowered62&&!shot?.damage459&&!e.stagger95;
 if(guard){burst(e.x+side*18,e.y,'#ffdf99',8);sfx('impact_armor')}
 else if(e.type==='knight95'){e.stagger95=.8;e.wind95=0}
 if(e.shield&&side===e.facing){
  burst(e.x+side*20,e.y,'#ffdf99',8);sfx('impact_armor');return;
 }
 if(e.shield&&!crescent)mirrorBreakShield55(e);
 e.hp-=guard ? .5 : crescent||(shot?growthShot30(shot):growthDeal30(e.x,e.y-18,e));
 e.flash=.17;burst(e.x,e.y,'#baffff',10);if(!guard)sfx('impact');
 // 新怪「折光水母灵」受击折射慢速银月光环（可被挥剑弹反或三章《返星护幕》完美反震！）
 if(e.type==='refractJelly'&&e.hp>0){
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2+M55.t*.7;
   enemyShots.push({x:e.x,y:e.y,vx:Math.cos(a)*102,vy:Math.sin(a)*102,life:3.1,r:7,col:'#ccf8ff',jelly55:true});
  }
  hitRings.push({x:e.x,y:e.y,life:.32,max:.32,r:34,color:'#b8f4ff'});
 }
 if(e.hp<=0){e.alive=false;e.beam=null;burst(e.x,e.y,'#fff2b0',18);sfx('enemy_die')}
}
function mirrorHitEnemies55(ox,oy,angle,reach){
 for(const e of M55.enemies){
  if(!e.alive||e.submerged||e.last===player.attackId||!attackArcHits(ox,oy,angle,e.x,e.y,23,reach))continue;
  e.last=player.attackId;mirrorDamage55(e,e.new95&&Math.sin(angle)>.58?0:Math.sign(ox-e.x));
  if(e.type==='prismJelly'&&Math.sin(angle)>.58){
   Object.assign(player,{on:false,vy:-560,dash:0,jumps:1,dashReady:true,inv:Math.max(player.inv,.14)});
  }
 }
}
function mirrorLaser55(x,y,u,v,px,py,length){
 // 第二段从折点穿过锁定目标。锁定后全程沿同一光路。
 const k=length/(Math.hypot(px-u,py-v)||1);
 return [{x,y,x2:u,y2:v},{x:u,y:v,x2:u+(px-u)*k,y2:v+(py-v)*k}];
}
function mirrorLaserTick55(segments){

 for(const e of M55.enemies)if(e.alive&&e.shield&&!e.submerged&&segments.some(l=>mirrorLineDist55(l,e.x,e.y)<28))mirrorBreakShield55(e);
 if(player.dash<=0&&segments.some(l=>mirrorLineDist55(l,player.x+player.w/2,player.y+player.h/2)<21))hurt();
}
function mirrorLaserDraw55(lines,live){
 for(const l of lines){
  if(live)mirrorBeam55(l,'#86efff',11);
  else mirrorLine55(l.x,l.y,l.x2,l.y2,'#e1fbff',1.6);
  mirrorGem55(l.x,l.y,live?18:13,'#adeaff');
 }
}
function mirrorTickEnemies55(dt){
 const p=player,x=p.x+p.w/2,y=p.y+p.h/2;
 for(const s of enemyShots)if(s.bubble55)s.vy+=280*dt;
 for(const e of M55.enemies){
  if(!e.alive||e.recoil73&&stepRecoil73(e,dt))continue;
  const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy),t=M55.t+e.baseX;
  e.flash=Math.max(0,e.flash-dt);
  if(e.new95)mirrorMove95(e,dt,dx,dy,d,t);
  else if(e.type==='mirrorDuellist'||e.type==='echoSentinel'){
   if(e.submerged){
    if(d>=380)continue;
    e.submerged=false;e.facing=Math.sign(dx)||1;mirrorSpawnRipple55(e.x,e.baseY+28);
   }
   e.rise=Math.min(1,e.rise+dt*2.4);e.y=e.baseY+50*(1-e.rise)**2;
   // 残影衰减
   for(let i=e.afterImg.length-1;i>=0;i--){if((e.afterImg[i].a-=dt*4)<=0)e.afterImg.splice(i,1)}
   if(p.dash>0&&e.shield&&Math.abs(dx)<42&&Math.abs(dy)<44)mirrorBreakShield55(e);
   if(e.rise<1)continue;
   e.recoverT=Math.max(0,e.recoverT-dt);
   if(e.state==='lunge'){
    // 高速镜刃突刺（带银色残影，冲出后短停留破绽给玩家反击！）
    e.lungeT-=dt;
    e.afterImg.push({x:e.x,y:e.y,f:e.facing,a:.55});
    e.x=Math.max(e.minX,Math.min(e.maxX,e.x+e.facing*360*dt));
    if(dx*e.facing>0&&Math.abs(dy)<40&&Math.abs(dx)<64&&p.dash<=0)hurt();
    if(e.lungeT<=0){e.state='patrol';e.recoverT=.65;e.cool=1.45;burst(e.x+e.facing*36,e.y,'#dffaff',10)}
   }else if(e.state==='windup'){
    // 蓄力举剑（不转身，玩家可趁机绕背破盾！）
    e.cool-=dt;
    if(e.cool<=0){e.state='lunge';e.lungeT=.26;sfx('slash');burst(e.x+e.facing*26,e.y,'#ffe9a6',8)}
   }else{
    // 平时在平台上优雅巡逻；发现玩家后主动迈步逼近并发动镜刃突刺！
    if(e.recoverT<=0){
     if(d<360&&Math.abs(dy)<140){
      if(dx*e.facing<0){if((e.turn+=dt)>.42){e.facing*=-1;e.turn=0}}else e.turn=0;
      const stride=Math.abs(dx)>86?105:0;
      e.x=Math.max(e.minX,Math.min(e.maxX,e.x+e.facing*stride*dt));
      e.cool-=dt;
      if(Math.abs(dx)<155&&e.cool<=0){e.state='windup';e.cool=.44}
     }else{
      e.x+=e.facing*58*dt;
      if(e.x<=e.minX){e.x=e.minX;e.facing=1}
      if(e.x>=e.maxX){e.x=e.maxX;e.facing=-1}
     }
    }
   }
  }else if(e.beam){
   e.beam.life-=dt;
   if(e.beam.life<=0)e.beam=null;
   else if(e.beam.life<=.22)mirrorLaserTick55(e.beam.lines);
  }else{
   e.y=e.baseY+Math.sin(t*1.6)*15;e.x=e.baseX+Math.sin(t*.8)*28;
   if(e.cool<=.6||d<470&&Math.abs(dy)<325&&enemyShotWall(e.x,e.y,x,y)===null)e.cool-=dt;
   if(e.cool<=.6&&!e.aim)e.aim={dx,dy,angle:t*.3};
   if(e.cool<=0){
    if(e.type==='kaleidoPrism'){
     e.beam={life:1.12,lines:mirrorLaser55(e.x,e.y,e.x+Math.sign(dx)*112,e.y-90,x,y,650)};
    }else if(e.type==='prismJelly'||e.type==='refractJelly'){
     const n=e.type==='refractJelly'?6:8,spd=e.type==='refractJelly'?96:114;
     for(let i=0;i<n;i++){
      const a=i*(Math.PI*2/n)+e.aim.angle;
      enemyShots.push({x:e.x,y:e.y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,life:3.0,r:6.5,col:e.type==='refractJelly'?'#b8f4ff':spectrum55[i%7],jelly55:true});
     }
    }else for(const k of [.92,1.26]){
     enemyShots.push({x:e.x,y:e.y,vx:e.aim.dx/k,vy:e.aim.dy/k-140*k,bubble55:true,life:2.4,r:10,col:'#ffedbd'});
    }
    e.aim=null;e.cool=3.2;
   }
  }
  for(const s of shots){
   if(e.alive&&s.life>0&&Math.hypot(s.x-e.x,s.y-e.y)<24+(s.r||0))mirrorDamage55(e,Math.sign(-s.vx)||Math.sign(x-e.x),s);
  }
  if(e.alive&&d<32&&p.dash<=0)hurt();
 }
}
function mirrorDrawEnemies55(view,h){
 g.save();
 for(const e of M55.enemies){
  if(!e.alive)continue;
  if(e.beam)mirrorLaserDraw55(e.beam.lines,e.beam.life<=.22);
  if(e.x<cam-120||e.x>cam+view+120||e.y<camY-100||e.y>camY+h+100)continue;
  const t=M55.t*3+e.baseX;
  g.save();g.translate(e.x,e.y);
  if(e.new95){mirrorCreature95(e,t);g.restore();continue}
  // 禁用滤镜（Chromium Canvas2D filter 会触发整帧软件回退导致掉帧！改用受击纯白高光）
  const hitW=e.flash>0;
  g.drawImage(MC55.pearl,-34,-34,68,68);
  if(e.aim){
   const a=e.aim;
   mirrorOval55(0,0,27+e.cool*24,27+e.cool*24,'#ffe4a2',2);
   if(e.type==='prismJelly')for(let i=0;i<8;i++){
    const r=a.angle+i*Math.PI/4;
    mirrorGem55(Math.cos(r)*35,Math.sin(r)*35,6,spectrum55[i%7]);
   }
   if(e.type==='tideNautilus')for(const k of [.92,1.26])for(let j=1;j<=8;j++){
    const u=j/8;
    mirrorOval55(a.dx*u,a.dy*u-140*k*k*u*(1-u),2,2,'#fff2b8');
   }
  }
  if(e.type==='prismJelly'){
   for(let i=-2;i<=2;i++){
    const u=i*7;
    g.beginPath();g.moveTo(u,0);g.bezierCurveTo(u+13,12,u-10,19,u+7*Math.sin(t+i),29+5*Math.cos(t+i));
    g.strokeStyle=i%2?'#ffcfef':'#8ffaff';g.lineWidth=2;g.stroke();
   }
   const grad=g.createLinearGradient(-22,-19,21,4);
   grad.addColorStop(0,'#ffcdedad');grad.addColorStop(.55,'#ebffffeb');grad.addColorStop(1,'#88cefdaa');
   g.fillStyle=grad;g.beginPath();g.ellipse(0,3,24,21+2*Math.sin(t),0,Math.PI,2*Math.PI);g.fill();
   mirrorOval55(0,3,24,6,'#ceffff',2);mirrorGem55(0,2,9,'#d7a9fa');
  }else if(e.type==='refractJelly'){
   // 新怪① 折光水母灵：柔和银靛渐变伞盖 + 晶莹星丝触手 + 菱晶折射核
   for(let i=-2;i<=2;i++){
    const u=i*7.5;
    g.beginPath();g.moveTo(u,2);g.bezierCurveTo(u+10,14,u-10,24,u+8*Math.sin(t+i),34+5*Math.cos(t+i));
    g.strokeStyle=i%2?'#ccf8ff':'#ffe7a8';g.lineWidth=1.8;g.stroke();
   }
   const rg=g.createRadialGradient(-4,-10,2,0,0,26);
   rg.addColorStop(0,hitW?'#ffffff':'#f0feff');rg.addColorStop(.55,'rgba(130,214,248,.82)');rg.addColorStop(1,'rgba(72,118,188,.55)');
   g.fillStyle=rg;g.beginPath();g.ellipse(0,4,25,22+2*Math.sin(t),0,Math.PI,2*Math.PI);g.fill();
   mirrorOval55(0,4,25,6.5,'#e2fbff',1.8);
   mirrorGem55(0,-5,8.5,'#fff2be');
  }else if(e.type==='echoSentinel'){
   // 预览90 精雕重绘 · 潜镜回影卫：修长沉水月银圣殿骑士（飘逸星蓝披风 + 汉白玉尖冠面甲 + 银月刺枪 + 华丽菱形香槟金玻璃塔盾！）
   for(const a of e.afterImg||[]){
    g.save();g.translate(a.x-e.x,a.y-e.y);g.scale(a.f,1);g.globalAlpha=a.a*.45;
    poly([[-18,28],[-12,-24],[12,-24],[16,28]],'#a4f4ff');g.restore();
   }
   const walkBob=(e.state==='patrol'&&e.recoverT<=0)?Math.sin(t*2.4)*2.2:0;
   const capeSway=Math.sin(t*2.8)*4.5;
   g.translate(0,walkBob);g.scale(e.facing,1);
   // 背后飘逸星靛披风
   const cpG=g.createLinearGradient(-22,-18,-4,28);
   cpG.addColorStop(0,'#4f79a8');cpG.addColorStop(1,'#1e365a');
   g.fillStyle=cpG;
   g.beginPath();g.moveTo(-6,-18);g.quadraticCurveTo(-24-capeSway,4,-20-capeSway,26);g.lineTo(-4,22);g.closePath();g.fill();
   // 骑士胸铠与白玉裙甲
   const armG=g.createLinearGradient(-12,-20,14,28);
   armG.addColorStop(0,hitW?'#ffffff':'#f0f9ff');armG.addColorStop(.52,'#9bc2e2');armG.addColorStop(1,'#426894');
   g.fillStyle=armG;
   g.beginPath();g.moveTo(-11,-16);g.lineTo(10,-16);g.lineTo(13,26);g.lineTo(0,22);g.lineTo(-12,26);g.closePath();g.fill();
   g.strokeStyle='#f6dc9b';g.lineWidth=1.3;g.stroke();
   // 汉白玉哥特尖冠头盔 + 发光冰蓝十字面甲缝
   g.fillStyle=hitW?'#ffffff':'#eef8ff';
   g.beginPath();g.moveTo(-9,-18);g.quadraticCurveTo(-11,-34,0,-40);g.quadraticCurveTo(12,-34,11,-18);g.quadraticCurveTo(0,-14,-9,-18);g.closePath();g.fill();
   g.strokeStyle='#f6dc9b';g.lineWidth=1.3;g.stroke();
   mirrorLine55(-2,-27,9,-27,'#7ef4ff',2.4);mirrorLine55(4,-33,4,-21,'#7ef4ff',1.8);
   // 银月刺枪（蓄力举枪 / 突刺出击！）
   const windup=e.state==='windup',lunge=e.state==='lunge';
   mirrorLine55(-6,4,lunge?76:windup?4:36,lunge?-2:windup?-34:-22,lunge||windup?'#ffe496':'#eefaff',lunge?4.2:2.8);
   mirrorGem55(lunge?78:windup?4:38,lunge?-2:windup?-36:-23,5.5,'#fff7d2');
   // 正面华丽雕花菱形香槟金玻璃塔盾（绝非白肥皂块！）
   if(e.shield){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.44;
    g.drawImage(MC55.pearl,0,-34,48,74);g.restore();
    const shG=g.createLinearGradient(14,-30,32,30);
    shG.addColorStop(0,'rgba(240,253,255,.78)');shG.addColorStop(.5,'rgba(126,216,252,.52)');shG.addColorStop(1,'rgba(72,138,204,.64)');
    g.fillStyle=shG;
    g.beginPath();g.moveTo(22,-32);g.lineTo(32,-8);g.lineTo(29,22);g.lineTo(22,32);g.lineTo(15,22);g.lineTo(13,-8);g.closePath();g.fill();
    g.strokeStyle='#f6dc9b';g.lineWidth=2.2;g.stroke();
    mirrorLine55(22,-24,22,24,'rgba(255,255,255,.75)',1.2);
    mirrorGem55(22,0,8.5,'#fff8d6');
   }
  }else if(e.type==='mirrorDuellist'){
   // 突刺银色残影
   for(const a of e.afterImg||[]){
    g.save();g.translate(a.x-e.x,a.y-e.y);g.scale(a.f,1);g.globalAlpha=a.a*.45;
    poly([[-22,28],[-13,-8],[10,-13],[19,27],[0,19]],'#9cefff');
    g.restore();
   }
   const walkBob=(e.state==='patrol'&&e.recoverT<=0&&!e.submerged)?Math.sin(t*2.4)*2.5:0;
   g.translate(0,walkBob);
   g.scale(e.facing,1);
   if(e.submerged){
    g.globalAlpha=.44+.15*Math.sin(t);g.translate(0,-22);g.scale(1,-.45);g.translate(0,-28);
   }
   poly([[-22,28],[-13,-8],[10,-13],[19,27],[0,19]],hitW?'#ffffff':'#294568');
   poly([[-15,-24],[15,-30],[10,-6],[1,-1],[-11,-9]],hitW?'#ffffff':'#e5f6ff');
   mirrorLine55(0,-15,12,-18,'#285275',3);
   const windup=e.state==='windup',lunge=e.state==='lunge';
   mirrorLine55(-8,13,lunge?88:windup?12:36,lunge?2:windup?-42:-28,lunge||windup?'#ffd985':'#edffff',lunge?5:4);
   if(e.shield){
    mirrorOval55(21,1,10,28,'#9be8ffc9');mirrorOval55(21,1,10,28,'#ffe5aa',2);
    mirrorGem55(21,0,10,'#fffede');
   }
  }else if(e.type==='kaleidoPrism'){
   g.rotate(t*.24);
   for(let i=0;i<6;i++){mirrorGem55(0,-18,11,spectrum55[i]);g.rotate(Math.PI/3)}
   mirrorGem55(0,0,14,'#fff3ba');
  }else{
   mirrorOval55(0,0,23,20,'#e7e5fa');
   g.beginPath();
   for(let i=0;i<100;i++)g.lineTo(Math.cos(i*.14)*i*.2,Math.sin(i*.14)*i*.18);
   g.strokeStyle='#ad855a';g.lineWidth=2;g.stroke();
   mirrorOval55(0,0,6,6,'#fffbbd');mirrorGem55(0,22,9,'#ffdc92');
  }
  g.restore();
 }
 for(const s of enemyShots)if(s.bubble55||s.jelly55){
  mirrorOval55(s.x,s.y,s.r+2,s.r+2,s.col,1.5);
  if(s.bubble55)mirrorGem55(s.x,s.y,6,'#fff9b9');
 }
 g.restore();
}

function mirrorGroup95(court){
 const rows=court?[
  ['jelly95',4260,1090],['jelly95',4630,1110],['jelly95',5020,1085],['jelly95',5390,1120],
  ['wisp95',4470,982],['wisp95',5190,990],['wisp95',5600,1060]
 ]:[
  ['knight95',21880,1489],['knight95',22180,1148],['knight95',22960,1489],
  ['seraph95',22360,1020],['seraph95',23140,1160],['seraph95',25640,1100]
 ];
 return rows.map(([type,x,y],i)=>({type,x,y,baseX:x,baseY:y,alive:true,new95:true,
  hp:type==='knight95'?6:3,flash:0,last:-1,facing:-1,cool:1.1+i*.27,stagger95:0,wind95:0}));
}
function mirrorMove95(e,dt,dx,dy,d,t){
 const knight=e.type==='knight95',jelly=e.type==='jelly95',bell=e.type==='seraph95';
 if(!knight){
  e.x=e.baseX+Math.sin(t*.85)*22;e.y=e.baseY+Math.sin(t*1.55)*(jelly?19:25);
 }
 e.stagger95=Math.max(0,e.stagger95-dt);
 if(e.stagger95)return;
 if(e.wind95>0){
  e.wind95=Math.max(0,e.wind95-dt);
  if(e.wind95)return;
  e.cool=knight?1.45:jelly?3.8:2.8;
  if(knight){
   e.slice95=.21;sfx('slash');
   if(dx*e.facing>=0&&Math.abs(dx)<106&&Math.abs(dy)<48&&player.dash<=0)hurt();
   return;
  }
  const n=jelly?8:bell?3:1;
  for(let i=0;i<n;i++){
   const a=jelly?i*Math.PI/4:Math.atan2(dy,dx)+(i-(n-1)/2)*.28,s=jelly?82:142;
   enemyShots.push({x:e.x,y:e.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(bell?65:0),
    r:7,life:3.5,col:bell?'#ffdc83':'#71ceff',echo95:true,chime95:bell});
  }
  if(bell)tone(1046,.17,'sine',.025);
  return;
 }
 e.slice95=Math.max(0,(e.slice95||0)-dt);
 if(d>450)return;
 e.facing=Math.sign(dx)||1;e.cool-=dt;
 if(knight&&Math.abs(dy)<65&&Math.abs(dx)>64)e.x=e.baseX+Math.max(-95,Math.min(95,e.x-e.baseX+e.facing*54*dt));
 if(e.cool<=0&&(!knight||d<102))e.wind95=.45;
}
