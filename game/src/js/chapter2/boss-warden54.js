// 巨树与孢林 · 苔光巨灵。每次蓄力锁定一套招式数据，跨血线也不改变已预告的落点。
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
 const objective=forestObjective447,respawn=forestRespawn;
 forestObjective447=function(){
  if(!forestBattle||!boss?.alive)return objective();
  const b=boss;
  const title=b.state==='intro'?'苔光巨灵 · 林之守望':b.state==='recover'?'核心外露 · 现在反击':
   b.state==='rest'?'苔光巨灵 · 伺机出招':
   b.move==='vineWhip'&&b.cast?.twin?'双重藤鞭 · 低扫后高扫':labels[b.move]||'根甲重组 · 第'+b.phase+'阶段';
  return {step:6,title,detail:'攻击根甲可累积失衡，弹反孢子能直接破甲。金色核心外露时伤害最高。',target:[b.x,F],route:[]};
 };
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
  if(!forestBattle||!b?.alive||b.state==='intro'||(b.damageCooldown>0&&kind!=='parry'))return false;
  const core=b.state==='recover',damage=core?amount:Math.max(.35,+(amount*.4).toFixed(2));
  if(core&&kind==='melee')growthBossImpact41();
  b.hp=Math.max(0,+(b.hp-damage).toFixed(4));b.phase=phase(b);
  b.flash=core?.18:.09;b.damageCooldown=core?.23:.14;
  combatHitstop=Math.max(combatHitstop,core?.045:.025);
  shake=Math.max(shake,core?3:1.5);sfx(core?'impact_boss':'impact_armor');
  const color=core?'#ffe29a':tint(b);
  burst(b.x,F-44,color,core?17:7);
  hitRings.push({x:b.x,y:F-44,life:.2,max:.2,r:core?21:12,color});
  if(!core)b.stagger=(b.stagger||0)+Math.max(1,amount);
  const broken=!core&&(kind==='parry'||b.stagger>=4);
  combatTexts.push({x:b.x,y:b.y-12,life:.55,text:(core?'核心':broken?'破甲':'根甲')+' −'+damage,strong:core||broken});
  if(b.hp<=0){
   b.alive=false;clearCast(b);enemyShots=[];shots=[];bossMarks=[];
   // forestTick uses the forest notice for the reward immediately after the kill.
   burst(b.x,F-48,'#e4ffc4',65);srToast21('根甲散作林光 · 苔光巨灵安息了',5000);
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
    b.state='rest';b.clock=b.phase===3?.28:.51;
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
 function drawSporeBud54(x,y,pulse){
  const sway=Math.sin(time*2.1+x)*11;
  g.strokeStyle='#1d564f';g.lineWidth=3.6;
  g.beginPath();g.moveTo(x+sway,F-345);g.bezierCurveTo(x-24,F-265,x+22+sway,y-48,x,y-14);g.stroke();
  g.strokeStyle='#63c9b4';g.lineWidth=1.4;g.stroke();
  const gr=g.createRadialGradient(x,y,3,x,y,38+pulse*8);
  gr.addColorStop(0,'rgba(170,255,242,.60)');gr.addColorStop(.55,'rgba(72,212,226,.20)');gr.addColorStop(1,'rgba(30,120,160,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,y,38+pulse*8,0,7);g.fill();
  const cg=g.createRadialGradient(x-4,y-5,2,x,y,22);
  cg.addColorStop(0,'#fff9d6');cg.addColorStop(.5,'#86f6e4');cg.addColorStop(1,'#1e7288');
  g.fillStyle=cg;g.strokeStyle='#e8fffacc';g.lineWidth=1.5;
  g.beginPath();
  g.moveTo(x,y-18);g.bezierCurveTo(x+22,y-12,x+20,y+15,x,y+16);g.bezierCurveTo(x-20,y+15,x-22,y-12,x,y-18);
  g.closePath();g.fill();g.stroke();
  g.fillStyle='#ffffff';g.beginPath();g.arc(x,y-6,2.8,0,7);g.fill();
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
   g.fillStyle='#4a3678';g.strokeStyle='#d4bcff';g.lineWidth=1;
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
   g.fillStyle='#392b64';g.strokeStyle='#cbb2ff';g.lineWidth=1;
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
    oval(x,F-3,30+7*pulse,7,'rgba(164,132,240,.35)');
    g.beginPath();g.moveTo(x-28,F-2);g.lineTo(x-7,F-5);g.lineTo(x+6,F-2);g.lineTo(x+26,F-6);
    stroke('#d8c6ff',2.2);
    for(const d of [-1,1]){g.fillStyle='rgba(168,255,232,.65)';g.fillRect(x+d*14,F-14-pulse*12,2,12+pulse*12)}
   }
  }
  if(b.move==='vineWhip'){
   if(tell)drawWhip(whip(b,1,false),c.dir,true);
   if(c.twin&&c.t<.48)drawWhip(whip(b,1,true),c.dir,true);
   drawWhip(c.vine,c.dir,false);
  }else if(b.move==='canopyBind'){
   for(const bud of c.buds)drawSporeBud54(bud.x,bud.y,pulse+(bud.pulse||0));
   for(const bt of c.bolts||[]){
    const bg=g.createRadialGradient(bt.x,bt.y,1,bt.x,bt.y,18);
    bg.addColorStop(0,'#fffce0');bg.addColorStop(.5,'rgba(162,255,232,.75)');bg.addColorStop(1,'rgba(80,220,210,0)');
    g.fillStyle=bg;g.beginPath();g.arc(bt.x,bt.y,18,0,7);g.fill();
    oval(bt.x,bt.y,5,5,'#ffffff');
   }
   if(tell){
    const gw=g.createLinearGradient(0,F-98,0,F);
    gw.addColorStop(0,'rgba(155,248,225,0)');gw.addColorStop(1,'rgba(148,118,230,.34)');
    g.fillStyle=gw;g.fillRect(L,F-98,R-L,98);
    g.fillStyle='#d8fff2';g.fillRect(L,F-3,R-L,3);
    g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#e8fff8';
    g.fillText('荆海漫地！跳起 ↓+J 连弹空中花苞滞空并反击破甲！',(L+R)*.5,F-196);
   }else if(c.seaH>4){
    const h=c.seaH;
    const sg=g.createLinearGradient(0,F-h,0,F);
    sg.addColorStop(0,'rgba(164,132,240,.22)');sg.addColorStop(.45,'rgba(36,88,84,.72)');sg.addColorStop(1,'rgba(16,44,48,.94)');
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

 // 主体造型：优雅悬浮的「幽林鹿冠星灵」——白玉瓷面具、流萤鹿角花冠、飘逸青苔长披风与莲瓣开合星核！
 forestDrawBoss448=function(b){
  const ph=b.phase||1,color=tint(b),open=b.open54||0;
  const wind=(b.state==='tell'&&b.cast?.tell)?1-b.clock/b.cast.tell:0;
  const floatY=Math.sin(time*2.4)*4.5,sway=Math.sin(time*1.8)*4;
  const bloomSize=5.5+ph*1.4+(b.move==='sporeVolley'?(b.state==='tell'?wind:1)*4.5:0);
  g.save();g.shadowBlur=0;g.lineCap=g.lineJoin='round';

  // 1) 地面柔光林影与飘浮灵光环
  oval(0,45,48,6.5,'rgba(12,42,48,.52)');
  const halo=g.createRadialGradient(0,-10+floatY,6,0,-10+floatY,78+open*22);
  halo.addColorStop(0,open>.15?'rgba(255,244,186,.38)':ph===3?'rgba(255,222,150,.24)':'rgba(155,248,236,.22)');
  halo.addColorStop(1,'rgba(24,96,104,0)');
  g.fillStyle=halo;g.beginPath();g.arc(0,-10+floatY,78+open*22,0,7);g.fill();

  g.translate(0,floatY);

  // 2) 优雅流苏叶披风（修长飘逸的林灵轮廓，绝不笨重狰狞！）
  const cloakG=g.createLinearGradient(0,-34,0,42);
  cloakG.addColorStop(0,b.flash?'#e8fff8':'#1f5452');
  cloakG.addColorStop(.55,b.flash?'#c8f7ec':'#173e42');
  cloakG.addColorStop(1,'rgba(14,40,46,.15)');
  g.fillStyle=cloakG;
  g.beginPath();
  g.moveTo(-24,-24);g.quadraticCurveTo(-38,8,-30+sway*.7,39);
  g.quadraticCurveTo(-14,30,-4+sway*.4,42);g.quadraticCurveTo(8,30,18+sway*.5,40);
  g.quadraticCurveTo(34,26,30+sway*.6,38);g.quadraticCurveTo(38,8,24,-24);
  g.closePath();g.fill();
  g.strokeStyle='rgba(158,245,228,.45)';g.lineWidth=1.6;g.stroke();

  // 双侧轻盈飘带藤袖（出招时随势轻扬）
  for(const side of [-1,1]){
   const lift=(b.move==='vineWhip'&&side===b.cast?.dir)?-wind*.85:-open*.25;
   g.save();g.translate(side*23,-16);g.rotate(side*(.22+lift)+Math.sin(time*2.6+side)*.08);
   g.fillStyle=b.flash?'#e0fff6':'#2b6e64';
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(side*24,-6,side*30,22);g.quadraticCurveTo(side*12,18,0,10);g.closePath();g.fill();
   g.strokeStyle='rgba(176,255,236,.55)';g.lineWidth=1.4;g.stroke();
   // 飘带垂落柔光叶丝
   g.strokeStyle='rgba(136,238,210,.55)';g.lineWidth=2;
   g.beginPath();g.moveTo(side*22,12);g.quadraticCurveTo(side*26+sway*.5,28,side*20+sway,40);g.stroke();
   g.restore();
  }

  // 3) 纤细温润的白玉鹿角枝冠 + 盛开星花
  for(const side of [-1,1]){
   g.save();g.scale(side,1);
   g.beginPath();
   g.moveTo(10,-44);g.bezierCurveTo(24,-62,20,-84,32,-98);
   g.moveTo(21,-68);g.quadraticCurveTo(42,-70,50,-84);
   g.moveTo(25,-80);g.quadraticCurveTo(37,-90,41,-102);
   stroke('#16383a',7.5);stroke('#d8efe4',4.2);stroke('#ffffff',1.2);
   // 鹿角间小巧碧叶
   oval(26,-62,8,3.5,'#57b896',-.45);oval(38,-74,7.5,3.2,'#82dfc0',-.3);
   lotusBloom(32,-98,bloomSize*.85,color);
   lotusBloom(50,-84,bloomSize*.72,color);
   g.restore();
  }

  // 4) 温柔空灵的白玉瓷面具与流萤双眸（圣洁林神气质，完全不吓人！）
  const headG=g.createRadialGradient(-4,-38,2,0,-34,24);
  headG.addColorStop(0,'#f6fffc');headG.addColorStop(.75,'#cfeae4');headG.addColorStop(1,'#8bc0ba');
  g.fillStyle=headG;g.strokeStyle='rgba(184,255,244,.75)';g.lineWidth=1.6;
  g.beginPath();
  g.moveTo(0,-54);g.bezierCurveTo(21,-52,22,-26,0,-16);g.bezierCurveTo(-22,-26,-21,-52,0,-54);
  g.closePath();g.fill();g.stroke();
  // 额间淡金四芒星印
  forestStar448(0,-44,5.5,ph===3?'#ffd87a':'#7be8d6');
  // 温柔微弯发光眼眸（非狰狞斜眼！）
  const eyeCol=ph===3?'#e89c38':'#2c7e8c';
  g.fillStyle=eyeCol;
  oval(-8,-32,3.4,4.4,eyeCol,-.12);oval(8,-32,3.4,4.4,eyeCol,.12);
  oval(-7.2,-33.5,1.2,1.5,'#ffffff');oval(8.8,-33.5,1.2,1.5,'#ffffff');

  // 5) 胸前金色星核与 4 片可如莲花般绽放的护盾叶瓣（recover 时柔美展开！）
  const coreR=10+open*9+Math.sin(time*5)*1.4;
  if(open>.05){
   const cg=g.createRadialGradient(0,4,1,0,4,34*open);
   cg.addColorStop(0,'rgba(255,246,192,.92)');cg.addColorStop(1,'rgba(255,220,130,0)');
   g.fillStyle=cg;g.beginPath();g.arc(0,4,34*open,0,7);g.fill();
  }
  forestStar448(0,4,open>.1?coreR:6+(b.stagger||0)*1.3,open>.1?'#ffe99e':color);
  if(open>.15)forestStar448(0,4,coreR*.52,'#ffffff');

  // 4 片优雅莲瓣护甲（平时合拢护核，破甲/recover 时向外优雅盛开）
  for(let i=0;i<4;i++){
   const ang=i*Math.PI/2+Math.PI/4+open*.35+Math.sin(time*1.8)*.04;
   const dist=11+open*18;
   g.save();g.translate(Math.cos(ang)*dist,4+Math.sin(ang)*dist*.82);g.rotate(ang);
   g.fillStyle=open>.3?'#78dec4':'#316e66';
   g.strokeStyle=open>.3?'#fff2b2':'#9ff5e2';g.lineWidth=1.4;
   g.beginPath();g.moveTo(-7,0);g.quadraticCurveTo(0,-7,9,0);g.quadraticCurveTo(0,7,-7,0);g.closePath();
   g.fill();g.stroke();
   g.restore();
  }

  // 6) 环绕鹿冠飞舞的 3 只林间微光萤火
  for(let i=0;i<3;i++){
   const a=time*1.3+i*2.1;
   oval(Math.cos(a)*46,-40+Math.sin(a*1.4)*18,2.6,2.6,i===0?'#fff5b8':'#a8fff0');
  }
  g.restore();
 };
}
