let forestBossHint60,forestDrawBossHud64;
// 巨树与孢林 · 古林荆冠鹿神。每次蓄力锁定一套招式数据，跨血线也不改变已预告的落点。
{
 const F=FOREST_FLOOR,L=FOREST_ARENA.left+24,R=FOREST_ARENA.right;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const tint=b=>['','#9ff8ea','#c8ff9a','#ffd88a'][b.phase||1]||'#9ff8ea';
 const phase=b=>b.hp>b.maxHp*.66?1:b.hp>b.maxHp*.33?2:3;
 const moves=['vineWhip','rootErupt','canopyBind','sporeVolley','charge'];
 const labels={
  vineWhip:'丛林藤鞭 · 跳起或下劈',rootErupt:'破土棘藤阵 · 躲进间隙',
  canopyBind:'苍穹荆海 · ↓+J 连弹空中花苞滞空破甲',sporeVolley:'花冠散孢 · J 弹反',
  charge:'根臂突进 · 跳过箭头'
 };
 const respawn=forestRespawn;
 function bossHint(b){
  const title=b.state==='intro'?'古林荆冠鹿神 · 林之守望':b.state==='recover'?'星核绽放 · 趁势反击':
   b.state==='rest'?'古林荆冠鹿神 · 伺机出招':
   b.move==='vineWhip'&&b.cast?.twin?'双重藤鞭 · 低扫后高扫':labels[b.move]||'荆冠重聚 · 第'+b.phase+'阶段';
  return title;
 }
 forestBossHint60=bossHint;
 function clearCast(b){
  b.cast=null;b.move=null;b.stagger=0;
 }
 forestRespawn=function(fall){
  if(boss){clearCast(boss);boss.phase=1;boss.flash=0;boss.open54=0;boss.lastVolley459=null}
  POGO24.t=POGO24.fx=0;
  return respawn(fall);
 };
 function expose(b){
  clearCast(b);b.state='recover';b.clock=b.phase===3?.84:1.12;b.damageCooldown=0;
  burst(b.x,F-44,'#ffe29a',16);
 }
 forestBossDamage448=function(amount,kind){
  const b=boss;
  if(!forestBattle||!b?.alive||b.state==='intro'||(b.damageCooldown>0&&kind!=='parry'&&kind!=='spear'))return false;
  const core=b.state==='recover',damage=core||kind==='spear'?amount:Math.max(.35,+(amount*.4).toFixed(2));
  if(core&&kind==='melee')growthBossImpact41();
  b.hp=Math.max(0,+(b.hp-damage).toFixed(4));b.phase=phase(b);
  b.flash=core?.18:.09;b.damageCooldown=core?.23:.14;
  combatHitstop=Math.max(combatHitstop,core?.045:.025);
  shake=Math.max(shake,core?3:1.5);sfx(core?'impact_boss':'impact_armor');
  const color=core?'#ffe29a':tint(b);
  burst(b.x,F-44,color,core?17:7);
  hitRings.push({x:b.x,y:F-44,life:.2,max:.2,r:core?21:12,color});
  if(!core)b.stagger=(b.stagger||0)+Math.max(1,amount);
  const broken=!core&&(kind==='parry'||kind==='spear'||b.stagger>=4);
  combatTexts.push({x:b.x,y:b.y-12,life:.55,text:(core?'核心':broken?'破甲':'根甲')+' −'+damage,strong:core||broken});
  if(b.hp<=0){
   b.alive=false;clearCast(b);enemyShots=[];shots=[];bossMarks=[];
   // forestTick uses the forest notice for the reward immediately after the kill.
   burst(b.x,F-48,'#e4ffc4',65);srToast21('荆冠散作林光 · 古林荆冠鹿神安息了',5000);
  }else if(broken)expose(b);
  return true;
 };

 function prepare(b){
  const n=b.phase,fast=n===3,target=player.x+player.w/2;
  const move=b.move=moves[b.patternIndex++%(n===1?4:5)];
  const c=b.cast={dir:target<b.x?-1:1,n,twin:n>1,roots:[],buds:[],vine:[],t:0};
  b.state='tell';
  b.clock=move==='vineWhip'?(fast?.5:.62):move==='rootErupt'?(fast?.56:.68):move==='canopyBind'?1.12:fast?.56:.78;
  c.tell=b.clock;
  if(move==='rootErupt'){
   const count=n+2,step=190;
   const start=clamp(target-Math.floor(count/2)*step,L+36,R-36-(count-1)*step);
   for(let i=0;i<count;i++)c.roots.push(start+i*step);
  }else if(move==='canopyBind'){
   // 全场高荆海将涌起 2.4s，在空中悬垂 3 朵跨场荧光花苞——必须靠 ↓+J 连弹滞空，且每弹一朵都会射出追踪星孢弹轰碎首领护甲！
   const span=520,start=clamp(b.x-span/2,L+90,R-90-span);
   for(let i=0;i<3;i++)c.buds.push({x:start+i*(span/2),y:F-150,cool:0,pulse:0});
   c.bolts=[];c.seaH=0;
  }else if(move==='charge'){
   c.end=clamp(target+c.dir*85,L+55,R-55);c.start=b.x;
   c.travel=Math.max(.18,Math.abs(c.end-b.x)/1250);
  }else if(move==='sporeVolley'){
   c.target=target;c.height=player.y+player.h/2;
  }
 }
 function volley(b,c){
  const dx=c.target-b.x,flight=clamp(Math.abs(dx)/265,.55,2.6);
  c.release=flight+.18;
  for(let i=0;i<c.n+2;i++){
   const spread=i-(c.n+1)/2;
   enemyShots.push({x:b.x,y:F-122,vx:dx/flight+spread*18,
    vy:(c.height-F+122)/flight-55*flight+spread*64,life:4,r:9,
    col:i%2?'#a8ffe0':'#ffe29a',kind:'wardenSpore54'});
  }
 }
 // Shared centerline for the preview, thorns, downward strikes and contact damage.
 function whip(b,reach,high){
  const points=[];
  for(let i=0;i<=26;i++){
   const u=i/26;
   points.push({x:b.x+b.cast.dir*(42+298*u*reach),
    y:F-(high?101:34)-Math.sin(u*Math.PI*2+reach*3)*9-(1-reach)*32*u});
  }
  return points;
 }
 const startPogo=pogoStart24,tickPogo=pogoTick24;
 pogoStart24=function(p){
  // Physics consumes parried shots just before this hook, but only reports hits within 320px.
  if(level===1&&forestBattle&&boss?.alive&&Math.abs(boss.x-p.x)>=320){
   for(const s of enemyShots)if(s.kind==='wardenSpore54'&&s.life===0&&
    attackArcHits(p.x+14,p.y+19,p.attackAngle,s.x,s.y,s.r,p.charged30?100:72))forestBossDamage448(.25,'parry');
  }
  startPogo(p); // Starts the window and calls pogoTick24(0).
 };
 function bounce(c){
  if(!c||POGO24.done||POGO24.t<=0||player.on)return;
  const box=pogoBox24(player);
  for(const list of [c.buds,c.vine]){
   const isBud=list===c.buds,r=isBud?22:9;
   for(const item of list){
    if(isBud&&item.cool>0)continue;
    const {x,y}=item;
    if(player.y+player.h<=y+12&&overlap(box,{x:x-r,y:y-r,w:2*r,h:2*r})){
     if(!isBud)c.bounced=true;
     pogoBounce24(player,x,y);
     if(isBud){
      player.vy=-615;
      item.cool=.38;item.pulse=1;
      burst(x,y,'#fff4b8',16);
      // 下劈空中花苞 → 激射一颗追踪星孢光弹反击苔光巨灵，直接累积破甲与额外伤害！
      if(c.bolts)c.bolts.push({x,y,vx:(boss.x-x)*.6,vy:-160,life:2.2});
     }
     return;
    }
   }
  }
 }
 pogoTick24=function(dt){
  if(level===1&&forestBattle)bounce(boss?.cast);
  tickPogo(dt);
 };
 function hazard(x,y,w,h){
  if(player.dash<=0&&overlap(player,{x:x-w/2,y:y-h,w,h}))hurt();
 }
 function erupt(c,t,height){
  c.height=height*clamp(Math.min(t/.12,(.62-t)/.18),0,1);
  if(t>=.12&&t<=.44)for(const x of c.roots)hazard(x,F,34,height);
 }
 function active(b,dt){
  const c=b.cast,t=c.t+=dt;
  switch(b.move){
   case 'vineWhip':{
    const high=t>=.48;
    if(t>=(c.twin?.84:.4))return expose(b);
    const u=high?(t-.48)/.36:t/.4;
    if(high&&t-dt<.48)c.bounced=false;
    c.vine=u>=1?[]:whip(b,Math.sin(Math.PI*u)**.55,high);
    bounce(c);
    if(c.vine.length){
     const tip=c.vine[c.vine.length-1];
     if(Math.floor(t*25)!==Math.floor((t-dt)*25))burst(tip.x,tip.y,tint(b),2);
     if(!c.bounced&&player.dash<=0&&c.vine.some(({x,y})=>overlap(player,{x:x-7,y:y-8,w:14,h:16})))hurt();
    }
    break;
   }
   case 'rootErupt':
    erupt(c,t,175);if(t>=.62)expose(b);break;
   case 'canopyBind':{
    // 2.4 秒全场涌起的高耸荆棘根海（高度 102px，单靠地面跳跃无法躲避，必须踩踏空中 3 朵花苞滞空并反击破甲！）
    const dur=c.n===3?2.55:2.30;
    const rise=clamp(Math.min(t/.22,(dur-t)/.28),0,1);
    c.seaH=102*rise;
    for(const bud of c.buds){
     if(bud.cool>0)bud.cool=Math.max(0,bud.cool-dt);
     if(bud.pulse>0)bud.pulse=Math.max(0,bud.pulse-dt*2.6);
    }
    if(t>=.18&&t<=dur-.22){
     if(player.dash<=0&&player.y+player.h>F-94&&player.x+player.w>L+12&&player.x<R-12)hurt();
    }
    if(t>=dur)expose(b);
    break;
   }
   case 'sporeVolley':
    if(t>=c.release)expose(b);break;
   case 'charge':
    b.x=c.start+(c.end-c.start)*Math.min(1,t/c.travel);
    if(t<c.travel){
     if(Math.floor(t*40)!==Math.floor((t-dt)*40))burst(b.x-c.dir*38,F-35,tint(b),4);
    }else{
     if(!c.roots.length){c.roots.push(b.x-c.dir*65);burst(b.x,F,'#ffe29a',12)}
     erupt(c,t-c.travel-.26,98);
     if(t>=c.travel+.88)expose(b);
    }
  }
 }
 forestBossUpdate=function(dt){
  const b=boss;if(!forestBattle||!b?.alive)return;
  b.y=F-95;b.phase=phase(b);b.clock-=dt;
  b.open54=clamp((b.open54||0)+(b.state==='recover'?1:-1)*dt*8,0,1);
  for(const key of ['flash','damageCooldown'])b[key]=Math.max(0,(b[key]||0)-dt);
  for(const s of enemyShots)if(s.kind==='wardenSpore54')s.vy+=110*dt;
  // 更新花苞激射出的追踪星孢反击光弹
  if(b.cast?.bolts?.length){
   for(let i=b.cast.bolts.length-1;i>=0;i--){
    const bt=b.cast.bolts[i];bt.life-=dt;
    const dx=b.x-bt.x,dy=(F-52)-bt.y,d=Math.hypot(dx,dy)||1;
    bt.vx+=(dx/d*980-bt.vx)*Math.min(1,dt*5.5);
    bt.vy+=(dy/d*980-bt.vy)*Math.min(1,dt*5.5);
    bt.x+=bt.vx*dt;bt.y+=bt.vy*dt;
    if(d<36){
     b.cast.bolts.splice(i,1);
     b.stagger=(b.stagger||0)+1.6;
     forestBossDamage448(1.25,'parry');
     burst(b.x,F-52,'#fff4b8',20);
     continue;
    }
    if(bt.life<=0)b.cast.bolts.splice(i,1);
   }
  }
  if(b.state==='active')active(b,dt);
  else if(b.state==='rest'){
   const dx=player.x+player.w/2-b.x;
   b.x=clamp(b.x+Math.sign(dx)*clamp(Math.abs(dx)-155,0,260*dt),L+55,R-55);
   if(b.clock<=0)prepare(b);
  }else if(b.clock<=0){
   if(b.state==='tell'){
    b.state='active';const c=b.cast;
    for(const x of c.roots)burst(x,F,tint(b),14);
    if(b.move==='sporeVolley')volley(b,c);
    tone(b.move==='sporeVolley'?660:146,.13,'triangle',.035);
   }else{
    b.state='rest';b.clock=(b.phase===3?.28:.51)*(b.phase>1?.88:1);
    if(b.phase!==b.announcedPhase){b.announcedPhase=b.phase;sfx('boss_roar');burst(b.x,F-95,tint(b),24)}
   }
  }
  if(forestBattle&&b.state!=='intro'&&b.state!=='recover')hazard(b.x,F,66,92);
 };

 // ===== 小G 精绘美术：幽林鹿冠星灵 · 苔光巨灵（柔和仙气、精致手绘质感，与第二章青苔幽蓝画风 100% 统一） =====
 function oval(x,y,w,h,color,angle=0){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,angle,0,Math.PI*2);g.fill();
 }
 function stroke(color,width){
  g.strokeStyle=color;g.lineWidth=width;g.stroke();
 }
 function ring(x,y,r,color){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);stroke(color,1.8);
 }
 function lotusBloom(x,y,size,color){
  g.save();g.translate(x,y);g.rotate(Math.sin(time*1.6+x)*.16);
  const gr=g.createRadialGradient(0,0,1,0,0,size*2.4);
  gr.addColorStop(0,'rgba(210,255,244,.55)');gr.addColorStop(1,'rgba(80,210,200,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,0,size*2.4,0,7);g.fill();
  for(let i=0;i<5;i++){
   g.rotate(Math.PI*2/5);
   g.fillStyle=i%2?'#e2fff8':color;
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-size*.36,-size*.65,0,-size*1.15);g.quadraticCurveTo(size*.36,-size*.65,0,0);g.fill();
  }
  oval(0,0,size*.34,size*.34,'#fff8cc');
  g.restore();
 }
 // 与中层孢子林同款晶莹水滴状发光花苞（柔和青金微光，视觉语言完全统一！）
 function drawSporeBud54(x,y,pulse,hit){
  const sway=Math.sin(time*2.1+x)*11;
  g.strokeStyle='#1d564f';g.lineWidth=3.6;
  g.beginPath();g.moveTo(x+sway,F-345);g.bezierCurveTo(x-24,F-265,x+22+sway,y-48,x,y-14);g.stroke();
  g.strokeStyle='#63c9b4';g.lineWidth=1.4;g.stroke();
  const gr=g.createRadialGradient(x,y,3,x,y,38+pulse*8);
  gr.addColorStop(0,'rgba(170,255,242,.60)');gr.addColorStop(.55,'rgba(72,212,226,.20)');gr.addColorStop(1,'rgba(30,120,160,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,y,38+pulse*8,0,7);g.fill();
  const sq=Math.sin(hit*7.85)*hit*.32,r=25;
  if(CH2_ART.bud.decoded60)g.drawImage(CH2_ART.bud,x-22*(1+sq),y-r*(1-sq),44*(1+sq),2*r*(1-sq));
  // 轻柔向下下劈提示小三角
  g.fillStyle='rgba(220,255,246,.82)';
  poly([[x-6,y-31],[x+6,y-31],[x,y-24]],'#dcfff6');
 }
 // 优雅发光藤蔓丝鞭（深青碧藤芯 + 莹绿叶芽 + 淡紫晶刺，柔和又清晰！）
 function drawWhip(points,dir,preview){
  if(!points.length)return;
  g.beginPath();g.moveTo(points[0].x,points[0].y);
  for(const p of points)g.lineTo(p.x,p.y);
  if(preview){
   stroke('rgba(148,248,226,.22)',10);
   g.setLineDash([8,8]);stroke('rgba(204,255,238,.78)',2.5);g.setLineDash([]);
   return;
  }
  stroke('#143c3c',11);stroke('#3ea894',6);stroke('#c6fff0',1.8);
  for(let i=3;i<points.length;i+=3){
   const {x,y}=points[i],side=i%6?1:-1;
   oval(x,y-side*6,7.5,3.2,'#7cf0cf',-dir*side*.5);
   g.fillStyle='#153e31';g.strokeStyle='#8ef0b2';g.lineWidth=1;
   g.beginPath();g.moveTo(x-3,y);g.lineTo(x+dir*3,y+side*10);g.lineTo(x+3,y);g.closePath();g.fill();g.stroke();
  }
  const tip=points[points.length-1];
  oval(tip.x,tip.y,5.5,5.5,'#eafff8');
 }
 // 优雅幽蓝青苔棘藤柱（与第二章孢子林画风完全融合，绝无刺眼橙齿！）
 function spire(x,h,color){
  g.save();g.translate(x,F);g.scale(1,h/175);
  const gr=g.createLinearGradient(0,0,0,-175);
  gr.addColorStop(0,'#14383b');gr.addColorStop(.55,'#25625d');gr.addColorStop(1,'#88ecd6');
  g.beginPath();g.moveTo(-16,0);g.bezierCurveTo(6,-66,-22,-108,5,-175);
  g.bezierCurveTo(1,-108,22,-74,14,0);g.closePath();
  g.fillStyle=gr;g.fill();stroke('#a6f7e4',1.8);
  g.beginPath();g.moveTo(-6,0);g.bezierCurveTo(16,-64,-14,-112,4,-166);stroke(color,2.4);
  for(let i=1;i<=4;i++){
   const y=-i*32,d=i%2?1:-1;
   oval(-d*10,y,10,4,'#60cfa8',d*.65);
   g.fillStyle='#153e31';g.strokeStyle='#d4ffa8';g.lineWidth=1;
   g.beginPath();g.moveTo(d*5,y+7);g.lineTo(d*15,y-3);g.lineTo(d*5,y-9);g.closePath();g.fill();g.stroke();
  }
  g.restore();
 }
 forestDrawBossTelegraph448=function(){
  if(!forestBattle||!boss?.alive)return;
  const b=boss,c=b.cast,color=tint(b),tell=b.state==='tell',pulse=Math.sin(time*12)**2;
  if(!c)return;
  g.save();g.lineJoin=g.lineCap='round';
  for(const x of c.roots){
   if(c.height>0)spire(x,c.height,color);
   else{
    oval(x,F-3,30+7*pulse,7,'rgba(58,186,128,.30)');
    g.beginPath();g.moveTo(x-28,F-2);g.lineTo(x-7,F-5);g.lineTo(x+6,F-2);g.lineTo(x+26,F-6);
    stroke('#d4ffa8',2.2);
    for(const d of [-1,1]){g.fillStyle='rgba(168,255,232,.65)';g.fillRect(x+d*14,F-14-pulse*12,2,12+pulse*12)}
   }
  }
  if(b.move==='vineWhip'){
   if(tell)drawWhip(whip(b,1,false),c.dir,true);
   if(c.twin&&c.t<.48)drawWhip(whip(b,1,true),c.dir,true);
   drawWhip(c.vine,c.dir,false);
  }else if(b.move==='canopyBind'){
   for(const bud of c.buds)drawSporeBud54(bud.x,bud.y,pulse+bud.pulse,bud.pulse);
   for(const bt of c.bolts||[]){
    const bg=g.createRadialGradient(bt.x,bt.y,1,bt.x,bt.y,18);
    bg.addColorStop(0,'#fffce0');bg.addColorStop(.5,'rgba(162,255,232,.75)');bg.addColorStop(1,'rgba(80,220,210,0)');
    g.fillStyle=bg;g.beginPath();g.arc(bt.x,bt.y,18,0,7);g.fill();
    oval(bt.x,bt.y,5,5,'#ffffff');
   }
   if(tell){
    const gw=g.createLinearGradient(0,F-98,0,F);
    gw.addColorStop(0,'rgba(155,248,225,0)');gw.addColorStop(1,'rgba(58,186,128,.30)');
    g.fillStyle=gw;g.fillRect(L,F-98,R-L,98);
    g.fillStyle='#d8fff2';g.fillRect(L,F-3,R-L,3);
    g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#e8fff8';
   }else if(c.seaH>4){
    const h=c.seaH;
    const sg=g.createLinearGradient(0,F-h,0,F);
    sg.addColorStop(0,'rgba(58,186,128,.30)');sg.addColorStop(.45,'rgba(36,88,84,.72)');sg.addColorStop(1,'rgba(16,44,48,.94)');
    g.fillStyle=sg;g.fillRect(L,F-h*.86,R-L,h*.86);
    for(let x=L+26;x<R-20;x+=54){
     const wave=Math.sin(time*8+x*.04)*11;
     spire(x,Math.max(24,h+wave),color);
    }
   }
  }else if(tell&&b.move==='charge'){
   const cg=g.createLinearGradient(0,F-80,0,F);
   cg.addColorStop(0,'rgba(164,255,230,0)');cg.addColorStop(1,'rgba(164,255,230,.20)');
   g.fillStyle=cg;g.fillRect(Math.min(b.x,c.end)-30,F-80,Math.abs(c.end-b.x)+60,80);
   g.beginPath();g.moveTo(b.x,F-20);g.lineTo(c.end,F-20);stroke('#bfffe8',2.4);
   poly([[c.end,F-20],[c.end-c.dir*20,F-30],[c.end-c.dir*20,F-10]],'#eafff6');
  }else if(tell&&b.move==='sporeVolley'){
   ring(b.x,F-124,38+pulse*5,color);
   for(let i=0;i<c.n+2;i++){
    const a=i*Math.PI*2/(c.n+2)+time*1.3;
    oval(b.x+Math.cos(a)*46,F-124+Math.sin(a)*46,4.8,4.8,'#fff4c2');
   }
  }
  if(!tell&&(b.move==='vineWhip'||b.move==='charge'||b.move==='rootErupt')){
   const tip=c.vine[c.vine.length-1];
   const x=tip?tip.x:b.x,y=tip?tip.y:F-32;
   for(let i=0;i<8;i++){
    const u=(c.t*1.8+i*.12)%1;
    const origin=c.roots.length?c.roots[i%c.roots.length]:x;
    oval(origin-c.dir*u*75,y-52*Math.sin(u*3.14)+i*2,6*(1-u),2.6,color,i+u*5);
   }
  }
  g.restore();
 };

 // ===== v5.9.1 预览64：精绘 2D 侧视手绘水彩「古林荆冠鹿神」+ 电影级鎏金星辰 Boss 血条 =====
 let stagTrailHp64=null;
 forestDrawBossHud64=function(view,h){
  if(!forestBattle||!boss?.alive)return;
  const b=boss,ratio=Math.max(0,Math.min(1,b.hp/Math.max(1,b.maxHp)));
  if(stagTrailHp64===null||stagTrailHp64<ratio)stagTrailHp64=ratio;
  else stagTrailHp64+=(ratio-stagTrailHp64)*.07;
  const w=Math.min(view*.54,520),cx=view*.5,topY=42;
  g.save();g.shadowBlur=0;g.lineCap=g.lineJoin='round';
  // 柔和深夜林雾衬带（无硬框，两端自然渐隐）
  const bg=g.createLinearGradient(cx-w*.62,0,cx+w*.62,0);
  bg.addColorStop(0,'rgba(7,16,24,0)');bg.addColorStop(.16,'rgba(7,18,26,.76)');
  bg.addColorStop(.5,'rgba(9,24,30,.86)');bg.addColorStop(.84,'rgba(7,18,26,.76)');bg.addColorStop(1,'rgba(7,16,24,0)');
  g.fillStyle=bg;g.fillRect(cx-w*.62,topY-26,w*1.24,62);
  // 细金顶底丝线
  const lineG=g.createLinearGradient(cx-w*.55,0,cx+w*.55,0);
  lineG.addColorStop(0,'rgba(242,211,139,0)');lineG.addColorStop(.22,'rgba(242,211,139,.45)');
  lineG.addColorStop(.5,'rgba(255,241,196,.78)');lineG.addColorStop(.78,'rgba(242,211,139,.45)');lineG.addColorStop(1,'rgba(242,211,139,0)');
  g.fillStyle=lineG;g.fillRect(cx-w*.55,topY-25,w*1.1,1);g.fillRect(cx-w*.55,topY+35,w*1.1,1);
  // 衬线大字标题 + 阶段三枚星菱
  g.textAlign='center';
  g.font='600 17px "Songti SC","STSong","Noto Serif CJK SC",Georgia,serif';
  g.fillStyle='#f9eed0';
  g.fillText('古  林  荆  冠  鹿  神',cx,topY-6);
  // 左侧英文诗意副刻 / 右侧三阶段星菱
  const ph=b.phase||1;
  for(let i=0;i<3;i++){
   const px=cx+w*.5-32+i*13,py=topY-12,lit=i<ph;
   g.fillStyle=lit?'#ffe59c':'rgba(180,210,198,.28)';
   g.beginPath();g.moveTo(px,py-4.2);g.lineTo(px+4,py);g.lineTo(px,py+4.2);g.lineTo(px-4,py);g.closePath();g.fill();
  }
  // 血条底座与细金外框
  const bx=cx-w/2,by=topY+4,bh=7;
  g.fillStyle='rgba(14,32,40,.92)';g.fillRect(bx-1,by-1,w+2,bh+2);
  g.strokeStyle='rgba(235,204,136,.52)';g.lineWidth=1;g.strokeRect(bx-1.5,by-1.5,w+3,bh+3);
  // 柔和象牙白残血衰减条
  if(stagTrailHp64>ratio+.002){
   g.fillStyle='rgba(255,246,214,.62)';
   g.fillRect(bx,by,w*stagTrailHp64,bh);
  }
  // 翠碧→暖金流光主血条
  const fillG=g.createLinearGradient(bx,0,bx+w,0);
  if(b.state==='recover'){fillG.addColorStop(0,'#ffe89a');fillG.addColorStop(1,'#fff7d4')}
  else if(ph===3){fillG.addColorStop(0,'#7ce8b8');fillG.addColorStop(.55,'#e9cf7c');fillG.addColorStop(1,'#ffbe7a')}
  else{fillG.addColorStop(0,'#54c9a8');fillG.addColorStop(.65,'#9df0c6');fillG.addColorStop(1,'#f4dc98')}
  g.fillStyle=fillG;g.fillRect(bx,by,w*ratio,bh);
  // 顶部细高光
  g.fillStyle='rgba(255,255,255,.32)';g.fillRect(bx,by,w*ratio,2);
  // 阶段刻度线（33% / 66%）
  g.fillStyle='rgba(8,20,28,.85)';
  for(const t of [.333,.666])g.fillRect(bx+w*t-1,by-1,2,bh+2);
  // 两端鎏金星菱端饰
  for(const sx of [bx-4,bx+w+4]){
   g.fillStyle='#ffe8a8';
   g.beginPath();g.moveTo(sx,by+bh/2-5.5);g.lineTo(sx+5.5,by+bh/2);g.lineTo(sx,by+bh/2+5.5);g.lineTo(sx-5.5,by+bh/2);g.closePath();g.fill();
  }
  // 招式/破甲提示副标
  g.font='500 11.5px system-ui,"PingFang SC","Microsoft YaHei",sans-serif';
  g.fillStyle=b.state==='recover'?'#ffe89c':'rgba(214,238,228,.88)';
  g.fillText(bossHint(b),cx,topY+27);
  g.restore();
 };

 forestDrawBoss448=function(b){
  const ph=b.phase||1,color=tint(b),open=b.open54||0;
  const wind=(b.state==='tell'&&b.cast?.tell)?1-b.clock/b.cast.tell:0;
  // 智能侧视朝向：原画朝右 (+1)；根据攻击方向或玩家位置平滑面向目标
  const wantFace=(b.state==='active'||b.state==='tell')&&b.cast?.dir?b.cast.dir:(player.x+player.w/2<b.x?-1:1);
  if(!b.face64)b.face64=-1;
  if(b.state==='rest'||b.state==='intro'||b.state==='tell')b.face64=wantFace;
  const face=b.face64;
  const moving=b.state==='rest'&&Math.abs(player.x+player.w/2-b.x)>165;
  const stride=moving?Math.abs(Math.sin(time*8.5))*4.2:0;
  const breath=Math.sin(time*2.3)*.016;
  const tilt=b.move==='charge'&&b.state==='active'?.075:b.state==='tell'?-wind*.045:open>0?.03*open:0;
  const footY=48; // b.y+47 === FOREST_FLOOR - 48 → y=+48 精准接地零浮空！

  g.save();g.shadowBlur=0;g.lineCap=g.lineJoin='round';

  // 1) 柔和森林接地影与灵光阵（稳托四蹄）
  oval(0,footY,74,9.5,'rgba(7,26,30,.58)');
  const halo=g.createRadialGradient(0,-34,12,0,-34,116+open*28+wind*16);
  halo.addColorStop(0,open>.15?'rgba(255,244,186,.34)':ph===3?'rgba(255,222,150,.22)':'rgba(148,248,224,.20)');
  halo.addColorStop(.55,'rgba(64,188,166,.08)');
  halo.addColorStop(1,'rgba(24,96,104,0)');
  g.fillStyle=halo;g.beginPath();g.arc(0,-34,132+open*24,0,7);g.fill();

  const im=CH2_ART.stag_boss;
  if(im&&im.decoded60){
   const drawH=218,drawW=drawH*(im.naturalWidth/im.naturalHeight);
   // 突进残影（魄力速度感）
   if(b.move==='charge'&&b.state==='active'&&b.cast&&b.cast.t<b.cast.travel){
    for(const [k,al] of [[1,.24],[2,.12]]){
     g.save();g.globalAlpha=al;g.translate(-face*k*28,footY);g.scale(face,1);
     g.drawImage(im,-drawW*.5,-drawH,drawW,drawH);g.restore();
    }
   }
   // 主体：精准脚底对齐 + 轻盈呼吸/步伐/蓄力俯仰
   g.save();
   g.translate(0,footY-stride);
   g.scale(face*(1+breath+open*.025),1-breath-wind*.035);
   g.rotate(tilt);
   g.drawImage(im,-drawW*.5,-drawH,drawW,drawH);
   // 受击柔和金白高亮闪光（零 ctx.filter，绝不卡顿）
   if(b.flash>0){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(.62,b.flash*3.2);
    g.drawImage(im,-drawW*.5,-drawH,drawW,drawH);g.restore();
   }
   // 胸口鎏金星核动态特效（定位至手绘胸前星核处：x ≈ +0.23*drawW, y ≈ -0.42*drawH）
   const coreX=drawW*.21,coreY=-drawH*.41;
   const coreGlow=open>.06||wind>.15||ph===3;
   if(coreGlow){
    const strength=Math.max(open,wind*.72,ph===3?.32:0);
    g.save();g.globalCompositeOperation='lighter';
    const cg=g.createRadialGradient(coreX,coreY,2,coreX,coreY,26+strength*36);
    cg.addColorStop(0,'rgba(255,250,212,'+(.35+strength*.58)+')');
    cg.addColorStop(.5,'rgba(176,255,222,'+(.18+strength*.24)+')');
    cg.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=cg;g.beginPath();g.arc(coreX,coreY,64,0,7);g.fill();
    if(open>.15){
     forestStar448(coreX,coreY,10+open*13,'#fff4c2');
     forestStar448(coreX,coreY,6+open*6,'#ffffff');
     // 破甲时四瓣飞旋星莲光瓣提示“核心外露”
     for(let i=0;i<4;i++){
      const ang=time*2.4+i*Math.PI/2,dist=14+open*18;
      oval(coreX+Math.cos(ang)*dist,coreY+Math.sin(ang)*dist*.85,6.5,2.6,'rgba(255,244,190,'+(.45+open*.45)+')',ang);
     }
    }
    g.restore();
   }
   // 鹿角星莲蓄力/阶段呼吸微辉
   if(wind>.08||ph>=2){
    g.save();g.globalCompositeOperation='lighter';
    const antA=Math.min(.68,wind*.55+(ph-1)*.16);
    const ag=g.createRadialGradient(drawW*.12,-drawH*.78,4,drawW*.12,-drawH*.78,56);
    ag.addColorStop(0,'rgba(218,255,236,'+antA+')');ag.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=ag;g.beginPath();g.arc(drawW*.12,-drawH*.78,56,0,7);g.fill();
    g.restore();
   }
   g.restore();
  }else{
   // 兜底极简剪影（仅贴图未就绪瞬间）
   oval(0,0,46,56,'#235b56');
  }

  // 环绕鹿冠飞舞的 4 只温润林间萤火
  for(let i=0;i<4;i++){
   const a=time*1.25+i*1.57;
   const fx=Math.cos(a)*76,fy=-72+Math.sin(a*1.4)*26;
   oval(fx,fy,2.8,2.8,i%2?'#a8fff0':'#fff4b8');
  }
  g.restore();
 };
}
