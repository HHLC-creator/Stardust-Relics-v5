// 观潮镜台 · 坐标原点为胸前月核，倒影由 mirrorWorld55 的水面变换复用。
const tideActs55=['','第一幕 平镜观潮','第二幕 表里双影','第三幕 碎镜星海'];
function mirrorArena55(walls,broken){
 for(const a of platforms){
  if(a.bossWall55)a.gone=!walls;
  if(a.bossFloor55)a.gone=broken;
  if(a.bossShard55){
   if(a.restY===undefined)a.restY=a.y;
   a.gone=!broken;a.y=a.restY+(broken?40:0);
  }
 }
}
function mirrorCore55(){
 if(!devTools?.practice&&!G30.cores.includes(4)){G30.cores.push(4);g30Save()}
}
function mirrorBossInit55(){
 if(M55.s.cleared)mirrorCore55();
 const alive=!M55.s.cleared;
 M55.boss={x:14920,y:284,hp:alive?34:0,maxHp:34,alive,engaged:false,phase:1,
  clone:null,clock:1.25,step:0,move:null,flash:0,stagger:0,lances:[],age:0,wallGlow:0,finale:0};
 mirrorArena55(false,false);
}
function mirrorBossReset55(){
 M55.bouncePrisms=M55.bouncePrisms.filter(a=>!a.arena);
 M55.echo=M55.trail=M55.diveTarget=null;M55.diveAnim=0;
 if(!M55.boss.finale)mirrorBossInit55();
}
function mirrorComplete55(){
 mirrorWrite55();
 mirrorPanel55('mirrorEnd55','✦ 第五章 · 镜海回廊\n潮声渐远，天光照彻了海的两面。\n星屑 '+score+' / '+collect.length+'　星灯 '+M55.s.lamps.length+' / 8\n',[
  ['返回菜单',()=>{mirrorActionEl55.classList.add('hide');mirrorNoticeEl55.style.opacity='0';returnToChapters()}],
  ['继续探索',()=>mirrorSay55('镜海已迎来清晨，仍有星光在等你。')]
 ]);
}
function mirrorEndMove55(b,delay){
 M55.bouncePrisms=M55.bouncePrisms.filter(a=>!a.arena);
 b.move=null;b.clock=delay;b.lines=null;b.walls=null;
}
function mirrorTideWin55(b){
 mirrorEndMove55(b,0);mirrorArena55(false,false);
 b.alive=b.engaged=false;b.clone=null;b.finale=3.5;b.lances=[];
 enemyShots=[];shots=[];M55.s.cleared=true;mirrorCore55();mirrorWrite55();
 if(player.y+player.h>420)mirrorPlace55(14920,420);
 for(let i=0;i<48;i++){
  M55.butterflies.push({x:b.x+Math.random()*760-380,y:270+Math.random()*145,ph:i*2.4,
   vy:-35-Math.random()*65,r:3+Math.random()*5,gold:i%2,life:5+Math.random()*3});
 }
 sfx('harp_awaken');mirrorSay55('✦ 潮汐归于平静，晨光穿过镜海 · 第五枚星核归位',3.5);
}
function mirrorPhase55(b){
 const phase=b.hp>22?1:b.hp>11?2:3;
 if(b.phase===phase)return;
 b.phase=phase;b.step=0;mirrorEndMove55(b,1);
 enemyShots=enemyShots.filter(s=>!s.tide55);
 if(phase===2){
  b.clone={x:29840-b.x,y:486,rise:0};
  mirrorSay55('表里双影 · 挥剑弹反青色月刃，击破真身！');
 }else{
  b.clone=null;b.rise=0;mirrorArena55(true,true);
  mirrorScatter55(13840,415,2140,90);sfx('glass_shatter');shake=9;
  mirrorSay55('碎镜星海 · ↓ + J 借浮棱跃过镜墙，追击月核！');
 }
}
function mirrorTideHit55(b,amount,counter=false,exact=false){
 const damage=counter?1.8:amount*(!exact&&b.stagger>0?1.35:1);
 b.hp=Math.max(0,+(b.hp-damage).toFixed(4));b.flash=.16;
 burst(b.x,b.y,'#ffe4a2',15);sfx('impact_boss');shake=Math.max(shake,4);combatHitstop=Math.max(combatHitstop,.045);
 if(!b.hp){mirrorTideWin55(b);return}
 mirrorPhase55(b);
 if(counter){
  mirrorEndMove55(b,.65);b.stagger=1.6;
  combatTexts.push({x:b.x,y:b.y-70,text:'破影反击! −1.8',life:1,strong:true});
 }
}
function mirrorBossMelee55(ox,oy,angle,reach){
 const b=M55.boss;
 if(!b.engaged||!b.alive)return;
 // 先于核心通用弹反消费反转刃，避免重复计数。
 for(const s of enemyShots){
  if(!s.reversal||s.life<=0||!attackArcHits(ox,oy,angle,s.x,s.y,s.r,reach))continue;
  s.life=0;slashParries++;sfx('parry');burst(s.x,s.y,'#b9ffff',16);
  b.lances.push({x:s.x,y:s.y});
 }
 enemyShots=enemyShots.filter(s=>s.life>0);
 if(b.last!==player.attackId&&attackArcHits(ox,oy,angle,b.x,b.y,49,reach)){
  b.last=player.attackId;mirrorTideHit55(b,growthDeal30(b.x,b.y-45));
 }
}
function mirrorTideCast55(b){
 const moves=b.phase===1?['tideWaves','prismLaser','mirrorFan']:b.phase===2?['mirrorFan','tideWaves','prismLaser']:['starConjunction','mirrorFan','prismLaser'];
 b.move=moves[b.step++%moves.length];b.elapsed=0;
 const x=player.x+player.w/2,y=player.y+player.h/2;
 b.aim={x,y};
 if(b.move==='prismLaser'){
  const dir=x<b.x?-1:1;
  b.lines=mirrorLaser55(b.x,b.y-65,b.x+dir*245,90,x,y,1850);
 }else if(b.move==='starConjunction'){
  b.walls=[13840,15980];
  for(const d of [-1,0,1]){
   const a=mirrorBounce55(14920+d*215,-58,d>0?-1:1);
   a.arena=true;a.endY=d?243:174;M55.bouncePrisms.push(a);
  }
  mirrorSay55('星潮合镜 · 下劈浮棱，越过光墙',2);
 }
}
function mirrorTideVolley55(b,o){
 const reverse=o===b.clone,dir=b.aim.x<o.x?-1:1;
 const color=reverse?'#7ef6ff':'#ffe4a5';
 if(b.move==='tideWaves'){
  for(const y of [392,246])enemyShots.push({x:o.x,y,vx:dir*325,vy:0,r:17,col:color,life:6.6,tide55:'wave'});
 }else{
  const angle=Math.atan2(b.aim.y-o.y,b.aim.x-o.x);
  for(let i=-2;i<=2;i++){
   const a=angle+i*.215;
   enemyShots.push({x:o.x,y:o.y,vx:Math.cos(a)*295,vy:Math.sin(a)*295,life:5.4,r:11,col:color,tide55:'blade',reversal:reverse});
  }
 }
}
function mirrorTideMove55(b,dt){
 const t=b.elapsed+=dt;
 if(b.move==='starConjunction'){
  const u=Math.min(1,Math.max(0,(t-1.2)/3.8));
  b.walls=[13840+1080*u,15980-1060*u];
  for(const a of M55.bouncePrisms)if(a.arena)a.y=-58+(a.endY+58)*Math.min(1,t/.95);
  b.x+=(14920-b.x)*dt*4;b.y+=(108-b.y)*dt*4;
  if(player.y+player.h>261&&player.dash<=0&&b.walls.some(x=>Math.abs(player.x+player.w/2-x)<34))hurt();
  if(t>=5){mirrorEndMove55(b,1);b.stagger=1.65}
 }else if(b.move==='prismLaser'){
  if(t>=1.33)mirrorEndMove55(b,1.2);
  else if(t>=.95)mirrorLaserTick55(b.lines);
 }else if(t>=.72){
  mirrorTideVolley55(b,b);
  if(b.clone)mirrorTideVolley55(b,b.clone);
  mirrorEndMove55(b,b.phase===1?1.65:1.42);
 }
}
function mirrorBossTick55(dt){
 const m=M55,b=m.boss,p=player;
 if(!b.alive){
  m.dawnBlend=Math.min(1,m.dawnBlend+dt/3.5);
  if(b.finale>0){
   b.finale=Math.max(0,b.finale-dt);
   if(b.finale<1e-8){b.finale=0;m.dawnBlend=1;mirrorComplete55()}
  }
  return;
 }
 if(!b.engaged){
  if(p.x<=14200||m.s.cleared)return;
  b.engaged=true;mirrorArena55(true,false);sfx('boss_roar');
  mirrorSay55('✦ 潮汐观测者 · 「潮起潮落之间，唯与倒影同心者可渡镜海。」',3.6);
 }
 b.age+=dt;b.wallGlow=Math.min(1,b.wallGlow+dt*1.8);b.flash=Math.max(0,b.flash-dt);
 p.x=Math.max(13878,Math.min(15968-p.w,p.x));
 mirrorPhase55(b);
 if(b.phase===3){
  b.rise=Math.min(1,b.rise+dt*2);
  for(const a of platforms)if(a.bossShard55){
   const riding=p.on&&p.x+p.w>a.x&&p.x<a.x+a.w&&Math.abs(p.y+p.h-a.y)<3;
   a.y=a.restY+40*(1-b.rise)**2;
   if(riding)p.y=a.y-p.h;
  }
  if(p.y>540){
   const center=platforms.find(a=>a.bossShard55&&a.x<=14960&&a.x+a.w>=14960);
   // 第三幕单独结算落水，避免通用 hurt() 触发旧章节检查点。
   if(!devTools?.invincible&&p.inv<=0){
    p.hp--;hpEl.textContent=growthHpText30();sfx('hurt');
    if(p.hp<=0){mirrorRespawn55();return}
   }
   const safeY=center?center.y:418;
   mirrorPlace55(14960,safeY);p.inv=Math.max(1.25,p.inv);
   mirrorSpawnRipple55(14960,safeY,1.3);
  }
 }else if(p.y+p.h>445){
  // 第一/二幕观潮镜台整面实体化：兜底防止任何受击/边界穿底落入水下卡死
  const safeX=Math.max(14080,Math.min(15720,p.x+p.w/2));
  mirrorPlace55(safeX,420);
  mirrorSpawnRipple55(safeX,420,1.1);
 }
 for(const s of shots){
  if(s.life>0&&!(s.hitSet88&&s.hitSet88.has(b))&&Math.hypot(s.x-b.x,s.y-b.y)<49+(s.r||0)){
   if(s.empowered62==='prism'&&typeof prismBounce88==='function')prismBounce88(s,b);
   else s.life=0;
   mirrorTideHit55(b,growthShot30(s));if(!b.alive)return;
  }
 }
 for(let i=b.lances.length-1;i>=0;i--){
  const a=b.lances[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  if(d<=35+dt*1060){
   b.lances.splice(i,1);mirrorTideHit55(b,1.8,true);if(!b.alive)return;
  }else{a.x+=dx/d*dt*1060;a.y+=dy/d*dt*1060}
 }
 if(b.stagger>0){
  b.stagger=Math.max(0,b.stagger-dt);b.y+=(294-b.y)*dt*4;
 }else if(b.move)mirrorTideMove55(b,dt);
 else{
  const tx=Math.max(14140,Math.min(15700,p.x+Math.cos(b.age*.67)*285));
  b.x+=(tx-b.x)*Math.min(1,dt*1.55);b.y+=(278+Math.sin(b.age*2)*42-b.y)*dt*3;
  if((b.clock-=dt)<=0)mirrorTideCast55(b);
 }
 if(b.clone){
  const c=b.clone;c.rise=Math.min(1,c.rise+dt);
  c.x=29840-b.x;c.y=486+(b.y-486)*c.rise;
 }
}
function mirrorDrawBossBody55(b,isReflection){
 const cyan='#7ef6ff',gold=isReflection?cyan:'#ffdf93',t=M55.t;
 g.save();g.translate(b.x,b.y);
 if(isReflection){g.globalAlpha*=.66;g.globalCompositeOperation='lighter'}
 if(b===M55.boss.clone)g.scale(1,-1);
 if(b.flash>0){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(.75,b.flash*4);
  g.drawImage(MC55.gold,-72,-72,144,144);g.restore();
 }
 // 星仪的刻度沿椭圆参数旋转，避免整体随长轴一起平移。
 for(let k=0;k<3;k++){
  g.save();g.rotate(k*Math.PI/3+t*(k===1?-.21:.16));
  const w=76+k*7,h=32+k*6;
  mirrorOval55(0,0,w,h,gold,1.45);
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12+t*(k===1?-.37:.28),x=w*Math.cos(a),y=h*Math.sin(a);
   mirrorLine55(x,y,x*1.06,y*1.09,gold,1);
   if(i%8===0)mirrorGem55(x,y,4,gold);
  }
  g.restore();
 }
 const veil=g.createLinearGradient(0,-22,0,112);
 veil.addColorStop(0,isReflection?'#7ef6ffbf':'#f0faffeb');veil.addColorStop(.48,'#81e2f580');veil.addColorStop(1,'#9badff00');
 for(let i=-3;i<=3;i++){
  const u=i*17+Math.sin(t*2+i)*16,v=115-Math.abs(i)*9;
  g.beginPath();g.moveTo(i*5,-21);
  g.bezierCurveTo(i*22,5,u-31,57,u,v);
  g.bezierCurveTo(u+21,66,i*6,44,i*3,-10);
  g.fillStyle=veil;g.fill();
  mirrorGem55(u*.74,53+12*Math.sin(i*17+t*1.6),2.8,gold);
 }
 g.beginPath();g.moveTo(-24,-55);g.quadraticCurveTo(0,-68,24,-55);
 g.bezierCurveTo(21,-36,15,-24,0,-17);g.quadraticCurveTo(-21,-24,-24,-55);
 g.fillStyle=isReflection?cyan:'#fff9ed';g.fill();g.lineWidth=1.5;g.strokeStyle=gold;g.stroke();
 for(const d of [-1,1]){
  g.beginPath();g.moveTo(d*5,-38);g.quadraticCurveTo(d*12,-33,d*19,-41);
  g.strokeStyle='#335072';g.lineWidth=2;g.stroke();
  mirrorGem55(d*24,-36,9,gold);
 }
 mirrorGem55(0,-55,10,gold);
 const r=b.stagger>0?25:17+Math.sin(t*3)*2;
 g.drawImage(MC55.pearl,-50,-50,100,100);
 mirrorOval55(0,0,r,r,cyan);mirrorOval55(0,0,r,r,gold,3);
 mirrorOval55(-4,-3,r*.68,r*.77,'#faffff');mirrorOval55(2,-6,r*.6,r*.65,'#64cfeb');
 g.restore();
}
function mirrorDrawBoss55(view,h){
 const b=M55.boss;
 if(!b.alive||cam+view<13780)return;
 g.save();
 if(b.clone)mirrorDrawBossBody55(b.clone,true);
 mirrorDrawBossBody55(b,false);
 if(!b.engaged){g.restore();return}
 for(const x of [13853,15993]){
  g.save();g.globalAlpha=b.wallGlow;
  mirrorBeam55({x,y:420,x2:x,y2:420-700*b.wallGlow},'#84e2ff',5);g.restore();
 }
 if(b.lines)mirrorLaserDraw55(b.lines,b.elapsed>=.95);
 if(b.walls)for(const x of b.walls){
  for(let i=-2;i<=2;i++){
   const u=x+i*9,v=261+Math.abs(i)*14;
   poly([[u-6,485],[u-6,v+20],[u,v],[u+6,v+20],[u+6,485]],i%2?'#75c3ead9':'#c2fcfff2');
   mirrorLine55(u,v,u,462,'#fff8dc',1.5);
  }
 }
 if(b.move==='mirrorFan'||b.move==='tideWaves')for(const a of [b,b.clone]){
  if(!a)continue;
  const dir=b.aim.x<a.x?-1:1;
  g.save();g.globalAlpha=.3+.55*b.elapsed;
  if(b.move==='mirrorFan'){
   const aim=Math.atan2(b.aim.y-a.y,b.aim.x-a.x);
   for(let i=-2;i<=2;i++)mirrorLine55(a.x,a.y,a.x+Math.cos(aim+i*.215)*114,a.y+Math.sin(aim+i*.215)*114,'#ceffff',1.6);
  }else for(const y of [246,392])mirrorLine55(a.x,y,a.x+dir*245,y,'#adffff',3);
  g.restore();
 }
 for(const s of enemyShots)if(s.tide55){
  g.save();g.translate(s.x,s.y);g.rotate(Math.atan2(s.vy,s.vx));
  if(s.reversal)g.drawImage(MC55.pearl,-36,-36,72,72);
  const r=s.tide55==='wave'?32:18;
  g.fillStyle=s.col;g.beginPath();g.moveTo(-10,-r);g.quadraticCurveTo(31,0,-10,r);
  g.quadraticCurveTo(8,0,-10,-r);g.fill();g.restore();
 }
 for(const a of b.lances){
  const angle=Math.atan2(b.y-a.y,b.x-a.x);
  mirrorBeam55({x:a.x,y:a.y,x2:a.x-58*Math.cos(angle),y2:a.y-58*Math.sin(angle)},'#8fffff',5);
  mirrorGem55(a.x,a.y,10,'#fff7bd');
 }
 // 顶部月银鎏金无框星轨电影级 Boss 血条（去暗蓝底块，纯星轨雕饰与流光渐层！）
 g.translate(cam+view/2,Math.round(camY)+34);
 const width=Math.min(view*.54,488);
 const ratio=Math.max(0,Math.min(1,b.hp/b.maxHp));
 // 极轻的星雾衬影（绝不画死板深蓝长方盒）
 const glow=g.createRadialGradient(0,4,12,0,4,width*.58);
 glow.addColorStop(0,'rgba(8,22,46,.52)');glow.addColorStop(.72,'rgba(8,22,46,.22)');glow.addColorStop(1,'rgba(8,22,46,0)');
 g.fillStyle=glow;g.fillRect(-width*.6,-24,width*1.2,48);
 // 衬线雅致 Boss 名牌 + 幕次
 g.textAlign='center';
 g.font='600 15px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif';
 g.shadowColor='rgba(5,14,32,.85)';g.shadowBlur=8;
 g.fillStyle='#f4fbff';
 g.fillText('潮汐观测者',0,-7);
 g.font='500 11px "Songti SC","STSong","Noto Serif CJK SC",sans-serif';
 g.fillStyle='#e8d8a6';
 g.fillText('— '+tideActs55[b.phase]+' —',0,23);
 g.shadowBlur=0;
 // 细金银星轨血槽底轨
 g.fillStyle='rgba(16,32,58,.68)';
 g.fillRect(-width/2,4,width,7);
 g.strokeStyle='rgba(202,238,255,.55)';g.lineWidth=1;
 g.strokeRect(-width/2-.5,3.5,width+1,8);
 // 月银→鎏金流动血条 + 顶部高光丝
 const bar=g.createLinearGradient(-width/2,0,width/2,0);
 bar.addColorStop(0,'#8ef0ff');bar.addColorStop(.52,'#dff9ff');bar.addColorStop(1,'#f6d98c');
 g.fillStyle=bar;g.fillRect(-width/2,4,width*ratio,7);
 g.fillStyle='rgba(255,255,255,.62)';g.fillRect(-width/2,4,width*ratio,2);
 // 三幕转折细刻纹与两端月星纹饰
 for(const n of [11,22])mirrorLine55(width*(n/34-.5),2,width*(n/34-.5),13,'rgba(255,244,200,.72)',1.4);
 for(const d of [-1,1]){
  mirrorLine55(d*(width/2+10),7.5,d*(width/2+34),7.5,'rgba(218,244,255,.45)',1);
  mirrorGem55(d*(width/2+4),7.5,6.5,'#fff1c2');
 }
 g.restore();
}
