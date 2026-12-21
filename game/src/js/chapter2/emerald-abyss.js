// 翠径流风。坐标均为台面，返回藤与树冠悬藤之间保留通向桥尾的落口。
const EA59_PLATFORMS=[
 ['entry',4720,-1280,220],['camp',5400,-1040,300],
 ['midRest',6720,-1130,320],['nestRoom',6620,-620,570],
 ['restL',6810,-1480,110],['restR',7230,-1645,120],
 ['overlook',6380,-1800,540],
 ['skyEast',6130,-1810,185],['skyWest',5340,-1760,240],['latchPlat',5030,-1700,220]
];
const EA59_BRIDGE=[['returnEast',4685,-1700,345]];
m37RegisterAbyss(EA59_PLATFORMS,EA59_BRIDGE);
const EA59_WINDS=[['nest',6935,-1160,90,-605]];
const EA59_SAFE={
 entry:[4810,-1280],camp:[5550,-1040],mid:[7000,-1130],nest:[6780,-620],
 sky:[6200,-1810],top:[6660,-1800]
};
// 每组的花苞按运动顺序点亮对岸藤结。区间之外不限制二段跳、冲刺或横向速度。
const EA61_RUNS=[
 {from:'entry',to:'camp',dir:1,top:-1640,buds:[[5060,-1110],[5300,-995]]},
 {from:'camp',to:'midRest',dir:1,top:-1530,buds:[[5900,-1020],[6135,-1090],[6370,-1020],[6605,-1090]]},
 {from:'mid',to:'overlook',dir:-1,top:-2170,buds:[[7150,-1260],[7000,-1420],[7125,-1580],[6975,-1740]]},
 {from:'sky',to:'skyWest',dir:-1,top:-2170,buds:[[5930,-1750],[5690,-1710]]}
];
const EA59_BUDS=[],EA59_THORNS=[];
const EA61_LIPS=EA61_RUNS.map(({to,dir,top})=>{
 const [,x,y,w]=EA59_PLATFORMS.find(a=>a[0]===to);
 return {x:dir>0?x-12:x+w,y:top,w:12,h:y-top,dir};
});
for(const [run,{from,buds}] of EA61_RUNS.entries()){
 const beds=[
  [[4940,240],[5180,220]],[[5700,318],[6018,235],[6253,235],[6488,232]],
  [[7100,250],[6968,64],[7093,64],[6943,64]],[[5810,320],[5580,230]]
 ][run];
 buds.forEach(([x,y],step)=>{
  const [left,w]=beds[step],tip=y+(run===2?68:74);
  const th={id:'ea59_th'+EA59_BUDS.length,ea59:true,kind:'pit',run,step,
   x:left,y:tip,w,h:28,respawn:EA59_SAFE[from]};
  EA59_THORNS.push(th);SF54_THORNS.push(th);
  const b={id:'ea59_b'+EA59_BUDS.length,x,y,stemY:tip+20,rx:26,ry:24,lean:step%2?8:-8,run,step};
  EA59_BUDS.push(b);SF54_BUDS_DEF.push(b);
 });
}
for(const [x,y] of [[5430,-1040],[5670,-1040],[6750,-1130],[6650,-620],[5070,-1700]])
 ECO54_LANTERN_DEFS.push({x,y,len:32,warm:true});
const EA59_STARS=[[4815,-1340],[5180,-1230],[6020,-1220],[6485,-1220],
 [6880,-690],[7100,-675],[7070,-1510],[7050,-1830],[5820,-1920]];
function ea59AddStars(){
 // 在 forestLoad 之前注册，由原版按存档槽恢复；新开局不会偷读旧槽。
 EA59_STARS.forEach(([x,y],i)=>collect.push({x,y,got:false,saveKey452:'ea59_s'+(i+1)}));
}
function ea59Platform([id,x,y,w]){
 const bridge=id==='returnEast';
 platforms.push({id:'ea59_'+id,ea61:id,x,y,w,h:bridge?18:48,forest:true,specialShortcut08:bridge});
}
function ea59Wind([id,x,y,w,end]){
 windZones.push({id:'ea59_'+id,x,y,w,h:end-y,spore21:true,jumpLift54:true});
}
function ea59Bridge(){
 if(forestState.abyssLoop59&&!platforms.some(p=>p.id==='ea59_returnEast'))EA59_BRIDGE.forEach(ea59Platform);
}
const EA59_OBJECTS=[
 ['cache',6745,-620,'古林星矛圣座','abyssNest59'],
 ['memory',6865,-620,'古林残响碑'],
 ['latch',5140,-1700,'翠棘锁扣','abyssLoop59']
];
let ea59LastSwing=-1,ea59Nest=false,ea59LeafStart=-10;
let nestTrial62=null,spearRitual62=null,nestWeb62={alive:false,shatterT:0};
function nestTrialActive62(){return !!(nestTrial62&&nestTrial62.phase!=='done')}
function spearRitualActive62(){return !!spearRitual62}
function cancelNestTrial62(){
 const wasActive=nestTrialActive62();
 nestTrial62=null;spearRitual62=null;
 enemies=enemies.filter(e=>!e.nestTrial62);
 if(wasActive&&typeof stopBgm==='function'){stopBgm();musicCurrent451=null;if(playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused)startBgm()}
}
function spawnNestWave62(wave){
 if(wave===1){
  enemies.push(
   {id:'nest62_moth1',type:'bat',nestTrial62:true,x:6825,y:-735,baseY:-735,l:6655,r:6900,hp:3,alive:true,v:48,vel:0,turn:0,flash:0,cool:1.2},
   {id:'nest62_beetle',type:'beetle59',nestTrial62:true,x:6870,y:-650,baseY:-650,l:6645,r:6900,hp:4,alive:true,v:-1,vel:0,turn:0,flash:0,mode:'patrol',timer:0},
   {id:'nest62_archer',type:'archer',nestTrial62:true,x:6675,y:-650,baseY:-650,l:6645,r:6760,hp:3,alive:true,v:36,vel:0,turn:0,flash:0,cool:1.45}
  );
  burst(6825,-735,'#9dffcf',16);burst(6870,-650,'#ffe496',16);burst(6675,-650,'#9dffcf',16);
 }else{
  enemies.push(
   {id:'nest62_shade',type:'spearShade62',nestTrial62:true,x:6865,y:-650,baseY:-650,l:6645,r:6900,hp:8,maxHp:8,alive:true,v:-1,vel:0,turn:0,flash:0,mode:'stalk',timer:.65,nextArc:false},
   {id:'nest62_moth2',type:'bat',nestTrial62:true,x:6715,y:-742,baseY:-742,l:6655,r:6900,hp:3,alive:true,v:48,vel:0,turn:0,flash:0,cool:1.3}
  );
  burst(6865,-665,'#fff2b2',26);burst(6715,-742,'#a4ffde',16);
  sfx('lamp');
 }
}
function startNestTrial62(){
 if(nestTrial62||spearRitual62||forestState.abyssNest59)return;
 nestTrial62={phase:'wave1',delay:0};
 ea59Nest=true;
 sfx('vine_open');shake=Math.max(shake,5);
 forestToast('✦ 古林遗矛试炼开启 · 击败守林残影以承继古兵',4.5);
 spawnNestWave62(1);
 if(typeof stopBgm==='function'){stopBgm();musicCurrent451=null;startBgm()}
}
function startSpearRitual62(){
 nestTrial62=null;
 if(typeof stopBgm==='function'){stopBgm();musicCurrent451=null}
 spearRitual62={t:0,dur:3.85,baseY:player.y,bloomed:false};
 player.vx=0;player.vy=0;player.dash=0;
 sfx('spear_ritual');
 burst(6745,-650,'#a6ffe0',28);
}
function nestWebHit62(sx,sy,dir,len){
 if(!nestWeb62.alive)return;
 const wx=6915;
 const dist=(wx-sx)*dir;
 if(dist>=-24&&dist<=len+24&&sy>=-790&&sy<=-600){
  nestWeb62.alive=false;nestWeb62.shatterT=.95;
  sfx('vine_open');shake=Math.max(shake,8.5);
  for(let y=-750;y<=-630;y+=24){burst(wx,y,'#ffe999',10);burst(wx,y,'#8cffcf',10)}
  forestToast('✦ 试锋枯藤网应声而裂 · 乘右侧归风升空！',4.5);
 }
}
{
 const init=forestInit;
 forestInit=function(){
  init();
  if(forestState.abyssNest59)learnSpear60();
  if(forestState.westHarp54&&!srLamp21.harp60)forestToast('根琴共鸣 · '+harpReward60(),5);
  if(forestState.abyssElite60)unlockGale60();
  ea59LastSwing=-1;ea59Nest=false;ea59LeafStart=-10;
  nestTrial62=null;spearRitual62=null;nestWeb62={alive:false,shatterT:0};
  EA59_PLATFORMS.forEach(ea59Platform);
  EA59_WINDS.forEach(ea59Wind);
  ea59Bridge();
  ea61Progress.fill(0);
  // 从旧星灯/星门继续时，不在已经走过的出口重新竖起藤结。
  if(forestState.checkpoint==='abyss'||forestState.abyssNest59)ea61Progress[0]=2;
  if(forestState.abyssNest59)ea61Progress[1]=4;
  if(forestState.abyssLoop59||forestState.abyssElite60)for(let i=0;i<3;i++)ea61Progress[i]=EA61_RUNS[i].buds.length;
  if(forestState.abyssLoop59)ea61Progress[3]=2;
  enemies.push({id:'ea59_mid',type:'beetle59',x:6950,y:-1160,baseY:-1160,l:6745,r:7015,
   hp:4,alive:true,v:-1,vel:0,turn:0,flash:0,mode:'patrol',timer:0});
  total=collect.length;score=collect.filter(a=>a.got).length;
 };
}
function ea59WakeGate(){
 const s=forestState;
 if(!s.abyssElite60)return;
 s.abyssGate59=true;
 if(!s.gates22.includes('abyss'))s.gates22.push('abyss');
 burst(6630,-1860,'#d4ffa8',24);sfx('lamp');forestWrite();
 forestToast('林风疾行已解锁 · 深翠望台星门已唤醒',4);
}
function ea59Use(obj){
 const [id,x,y,name,key]=obj;
 if(id==='memory'){
  forestToast('「守林人把最后一柄古兵埋在树心。后来，连路也忘了它。唯有新芽，年年朝那扇石门生长。」',8);
  return;
 }
 if(forestState[key])return;
 if(id==='cache'){
  startNestTrial62();
  return;
 }
 forestState[key]=true;
 if(id==='latch'){
  ea59Bridge();ea59LeafStart=time;sfx('bounce');tone(523,.32,'sine',.035);
  for(const dx of [-96,-44,0,44])burst(x+dx,y-34,'#78ce87',10);
  forestToast('翠冠归藤舒展开了！沿藤桥西行，落回孢林桥尾。',5);
 }
 sf54SpawnSpores(x,y-42,32,true);burst(x,y-42,'#9bf7a8',20);
 forestWrite();forestGuideUpdate447();
}
const ea61Progress=[0,0,0,0];
function ea61Open(run){return ea61Progress[run]===EA61_RUNS[run].buds.length}
function ea61Strike(b,p){
 const i=b.run;
 if(b.step===ea61Progress[i]){
  ea61Progress[i]++;
  if(ea61Open(i)){
   const lip=EA61_LIPS[i];
   sf54SpawnSpores(lip.x,lip.y+lip.h-40,12,true);
  }
 }
 // 约一秒一拍，松开跳跃仍能走完整弧。手动二跳和冲刺可随时接管。
 p.vy=-(b.step===EA61_RUNS[i].buds.length-1?690:i===2?875:770);
 p.arc61=true;
}
// 只拦本段正向穿越，不阻挡上层回程、秘室、原主路或撤回。藤面在末次命中当帧消散。
function ea61CrossLip(p,oldX){
 for(const [i,a] of EA61_LIPS.entries()){
  if(ea61Open(i)||p.y+p.h<=a.y||p.y>=a.y+a.h)continue;
  if(a.dir>0&&oldX+p.w<=a.x&&p.x+p.w>a.x){p.x=a.x-p.w;p.vx=0}
  if(a.dir<0&&oldX>=a.x+a.w&&p.x<a.x+a.w){p.x=a.x+a.w;p.vx=0}
 }
}
function ea61VisibleBuds(p){
 const x=p.x+p.w/2,y=p.y+p.h;
 // 前方两拍和身边一拍同时开花，宽屏也不叠出另一层的整串花序。
 const near=SF54.buds.filter(b=>b.run!==undefined&&Math.abs(x-b.x)<820&&Math.abs(y-b.y)<550);
 const rank=b=>Math.hypot(x-b.x,(y-b.y)*1.25)+(b.step<ea61Progress[b.run]&&!ea61Open(b.run)?230:0);
 near.sort((a,b)=>rank(a)-rank(b));
 return near.slice(0,3);
}
function ea59Reset(p,[x,y]){
 p.x=x;p.y=y-p.h;p.vx=p.vy=p.dash=p.dashCooldown21=p.jumps=0;
 p.on=p.dashReady=true;p.mantle451=false;p.climb45=null;
 SF54.chain=SF54.chainT=0;ea59Nest=y===-620;p.arc61=false;
 jumpBuffer=coyote=POGO24.t=0;
 for(const [i,run] of EA61_RUNS.entries())if(EA59_SAFE[run.from][1]===y&&!ea61Open(i))ea61Progress[i]=0;
 if(nestTrialActive62())cancelNestTrial62();
}
function ea59AtOpening(p){
 const x=p.x+p.w/2;
 return p.on&&x>=6830&&x<=6930&&Math.abs(p.y+p.h+1130)<6;
}
function ea59Drop(p){
 // 中部下探口通过台面后收速。
 p.x=6880-p.w/2;p.y+=12;p.on=false;p.vy=70;p.vx=0;
 p.dash=jumpBuffer=coyote=0;ea59Nest=true;
}
function ea59Tick(dt=0){
 const p=player,x=p.x+p.w/2,y=p.y+p.h,s=forestState;
 if(nestWeb62.shatterT>0)nestWeb62.shatterT=Math.max(0,nestWeb62.shatterT-dt);
 if(spearRitual62){
  spearRitual62.t+=dt;
  const rt=spearRitual62.t,dur=spearRitual62.dur;
  const lift=rt<1.8?Math.sin(Math.min(1,rt/1.8)*Math.PI*.5)*52:Math.cos(Math.min(1,(rt-1.8)/(dur-1.8))*Math.PI*.5)*52;
  p.x+=(6745-p.w/2-p.x)*Math.min(1,dt*4.5);
  p.y=spearRitual62.baseY-lift;p.vx=0;p.vy=0;p.on=false;
  if(!spearRitual62.bloomed&&rt>=1.8){
   spearRitual62.bloomed=true;
   s.abyssNest59=true;learnSpear60();
   p.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
   if(typeof g30EnGain==='function')g30EnGain(8);
   nestWeb62={alive:true,shatterT:0};
   shake=Math.max(shake,7);
   burst(6745,-665,'#fff4be',42);burst(6745,-665,'#9affdf',32);
   sf54SpawnSpores(6745,-665,36,true);
   forestWrite();forestGuideUpdate447();
  }
  if(rt>=dur){
   p.y=spearRitual62.baseY;p.on=true;spearRitual62=null;
   if(typeof startBgm==='function'){musicCurrent451=null;startBgm()}
   forestToast('✦ 穿刺星矛已铭入星环 · 面向右侧按 I 斩开试锋藤网！',5.5);
  }
  return;
 }
 if(nestTrialActive62()){
  if(p.hp<=0||!ea59Nest){cancelNestTrial62();return}
  // 封门边界：锁在隐巢主室 6624..6912 内专注迎战
  if(p.x<6624){p.x=6624;p.vx=Math.max(0,p.vx)}
  if(p.x+p.w>6912){p.x=6912-p.w;p.vx=Math.min(0,p.vx)}
  const alive=enemies.filter(e=>e.nestTrial62&&e.alive);
  if(alive.length===0){
   if(nestTrial62.phase==='wave1'){
    nestTrial62.delay+=dt;
    if(nestTrial62.delay>=.75){
     nestTrial62.phase='wave2';nestTrial62.delay=0;
     forestToast('✦ 古林遗矛残影现身 · 迎接最终试锋！',4);
     spawnNestWave62(2);
    }
   }else if(nestTrial62.phase==='wave2'){
    nestTrial62.delay+=dt;
    if(nestTrial62.delay>=.55){
     enemies=enemies.filter(e=>!e.nestTrial62);
     startSpearRitual62();
    }
   }
  }
  return;
 }
 if(nestWeb62.alive){
  // 试锋枯藤网挡在归风柱前；若星能不足2格则古矛圣座自动回能防软锁！
  if(ea59Nest&&x>6620&&x<6920&&typeof g30En==='number'&&g30En<2&&typeof g30EnGain==='function')g30EnGain(2-g30En);
  if(p.x+p.w>6910&&p.y+p.h>-780&&p.y<-610){p.x=6910-p.w;p.vx=Math.min(0,p.vx)}
 }
 if(x<4660||y<-2210||forestBattle||!s.vineWallOpened54){ea59Nest=false;return}
 if(p.on&&x>=6620&&x<7190&&y===-620)ea59Nest=true;
 // 跳失时不从竖井侧缝意外落入隐藏房。
 if(!ea59Nest&&!p.on&&x>=6620&&x<7190&&y>-850&&y<-620){
  ea59Reset(p,x<6720?EA59_SAFE.camp:EA59_SAFE.mid);return;
 }
 if(x>=7200||x<6610||y<-1160||(p.on&&y<=-1130))ea59Nest=false;
 if(y>-510&&y<0&&x>=4680){
  ea59Reset(p,ea59Nest?EA59_SAFE.nest:x<5400?EA59_SAFE.entry:x<6720?EA59_SAFE.camp:EA59_SAFE.mid);
  return;
 }
 if(p.attack>0&&ea59LastSwing!==p.attackId){
  ea59LastSwing=p.attackId;
  const [,lx,ly]=EA59_OBJECTS[2];
  if(!s.abyssLoop59&&attackArcHits(x,p.y+19,p.attackAngle,lx,ly-30,18,72))ea59Use(EA59_OBJECTS[2]);
 }
 if(!p.on)return;
 if(y===-1040&&x>=5400&&x<=5700&&s.checkpoint!=='abyss'){
  s.checkpoint='abyss';forestWrite();sfx('lamp');forestToast('荆渊初灯 · 已记录重生点',3);
 }
 let label,obj;
 if(ea59AtOpening(p))label='循萤火下探';
 else{
  obj=EA59_OBJECTS.find(([,ox,oy])=>Math.abs(ox-x)<60&&Math.abs(oy-y)<8);
  if(!obj||s[obj[4]])return;
  label=obj[3];
 }
 forestTarget={kind:'ea59',label,obj};
 forestAction.textContent=label+(obj?' · R':' · 下＋跳跃 或 R');
 forestAction.classList.toggle('hide',!playing||portraitPaused||forestJournalOpen||!!window.stardustSettingsPaused);
}
{
 const tick=forestTick,interact=forestInteract;
 forestTick=function(dt){
  tick(dt);
  if(level===1&&player){overlook60();ea59Tick(dt)}
 };
 forestInteract=function(){
  if(level===1&&playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused&&!forestBattle&&player.x>4600){
   forestTick(0);
   if(forestTarget?.kind==='ea59'){
    if(forestTarget.obj)ea59Use(forestTarget.obj);
    else{
     ea59Drop(player);
    }
    forestTarget=null;forestAction.classList.add('hide');return;
   }
  }
  return interact();
 };
 forestAction.onclick=forestInteract;
}

// 甲壳的高光随步态偏移，脚底始终对齐承载面。
function beetleStep61(e,p,dt){
 e.flash=Math.max(0,e.flash-dt);
 const dx=p.x+p.w*.5-e.x,dy=p.y+p.h-e.y-30;
 const clamp=x=>Math.max(e.l,Math.min(e.r,x));
 if(e.mode==='patrol'){
  if(Math.abs(dx)<=340&&Math.abs(dy)<52&&p.x+p.w>e.l-25&&p.x<e.r+25){
   e.mode='tell';e.timer=.45;e.v=Math.sign(dx)||e.v;e.vel=0;
   burst(e.x,e.y+29,'#d6bc84',6);
  }else{
   e.x=clamp(e.x+e.v*58*dt);
   if(e.x===e.l||e.x===e.r)e.v=e.x===e.l?1:-1;
  }
  return;
 }
 const t=Math.min(dt,e.timer);
 e.timer-=dt;
 if(e.mode==='rush')e.x=clamp(e.x+e.v*760*t);
 if(e.mode==='tired'){e.x=clamp(e.x+e.vel*t);e.vel*=Math.exp(-10*t)}
 if(e.timer>1e-8)return;
 if(e.mode==='tell'){
  e.mode='rush';e.timer=.36;e.vel=0;burst(e.x-16*e.v,e.y+26,'#ffe7a8',9);
 }else if(e.mode==='rush'){
  e.mode='tired';e.timer=.75;e.vel=0;burst(e.x,e.y+28,'#a7d9ad',7);
 }else{e.mode='patrol';e.v=e.x>(e.l+e.r)/2?-1:1}
}
function ea59Beetle(e){
 g.save();g.translate(e.x,e.y+30);
 if(e.elite60)drawElite60(e);g.scale(e.v>0?1:-1,1);
 const charging=!e.elite60&&e.mode==='tell',spent=e.mode==='tired';
 if(charging){
  const k=1-e.timer/.45;
  ea59Glow(-3,-16,37,'rgba(255,204,83,'+(.25+k*.55)+')');
  for(let j=0;j<7;j++){
   const t=(k*2+j*.37)%1;
   g.fillStyle='rgba(245,207,140,'+(1-t)*.68+')';
   g.beginPath();g.arc(-10-t*28,-2-t*(j+5),1+t*3,0,7);g.fill();
  }
  g.scale(1+.12*k,1-.34*k);
 }else if(spent){
  g.rotate(-.09);g.scale(1,.79+.06*Math.sin(time*16));
  g.fillStyle='#ffec98';g.font='15px serif';g.fillText('✦',-8+Math.sin(time*9)*11,-40);
 }
 const stride=spent||charging?0:Math.sin(time*12+e.x*.035);
 g.lineWidth=2.5;g.strokeStyle='#102c36';
 for(let i=-1;i<=1;i++){
  g.beginPath();g.moveTo(i*11,-10);g.lineTo(i*14+stride*(i?2:-2),-1);g.stroke();
 }
 g.fillStyle=e.flash?'#fff':'#164743';
 g.beginPath();g.ellipse(-2,-14,19,13,0,0,7);g.fill();g.stroke();
 g.fillStyle=e.flash?'#fff':charging&&Math.sin(time*34)>-.35?'#ffdc75':spent?'#93c9a2':'#5aaf88';
 g.beginPath();g.ellipse(-4,-19,15,8,-.19,0,7);g.fill();
 g.strokeStyle='#d1e99b';g.lineWidth=1.7;
 g.beginPath();g.moveTo(-17,-15);g.quadraticCurveTo(-8,-18,2,-26);g.stroke();
 g.fillStyle='#092735';g.beginPath();g.ellipse(13,-11,9,8,0,0,7);g.fill();
 g.fillStyle='#ffe397';g.fillRect(14,-15,3,5);
 g.beginPath();g.moveTo(16,-18);g.quadraticCurveTo(15,-23,23,-24);g.stroke();
 g.restore();
}
// 远景只在纵谷与视口相交时绘制。苔雾用透明径向渐变，垂灯随枝梢摆动。
function ea59Visible(x,y,w,h=w){
 return x+w>cam&&x-w<cam+W/scale&&y+h>camY&&y-h<camY+H/scale;
}
function ea59Glow(x,y,r,color){
 const fog=g.createRadialGradient(x,y,0,x,y,r);
 fog.addColorStop(0,color);fog.addColorStop(1,'rgba(26,91,70,0)');
 g.fillStyle=fog;g.fillRect(x-r,y-r,r*2,r*2);
}
function ea59Arch(x,y,w,h){
 sc22Limb(()=>{
  g.moveTo(x-w,y+12);g.bezierCurveTo(x-w*.92,y-h*1.24,x+w*.54,y-h*1.38,x+w,y+8);
 },w>160?22:12);
 for(let i=-2;i<=2;i++){
  const dx=x+i*w*.29,top=y-h*(.96-.08*i*i),end=top+22+8*(i%2);
  const sx=dx+Math.sin(time*1.7+i)*3;
  g.strokeStyle='#659575';g.lineWidth=1.6;g.beginPath();g.moveTo(dx,top);g.lineTo(sx,end);g.stroke();
  ea59Glow(sx,end,32,'rgba(255,214,93,.37)');
  g.fillStyle='#ffe5a0';g.beginPath();g.ellipse(sx,end,3,6,.12,0,7);g.fill();
 }
}
// 画出足够厚的基岩，承重树根延伸到两侧，碰撞台面仍复用森林草皮。
function ea61Base(b){
 const {x,y,w}=b;
 if(b.ea61==='returnEast'){
  sc22Limb(()=>{g.moveTo(x+4,y+8);g.quadraticCurveTo(x+w*.5,y+19,x+w-4,y+8)},13);
  return;
 }
 const depth=w<150?77:96;
 g.save();g.translate(x,y);
 const stone=g.createLinearGradient(0,28,0,depth);
 stone.addColorStop(0,'#205551');stone.addColorStop(.6,'#12383c');stone.addColorStop(1,'#071d26');
 g.beginPath();g.moveTo(1,23);
 for(const [u,v] of [[.06,.54],[.19,.62],[.24,.78],[.38,.84],[.46,1],[.63,.85],[.67,.73],[.84,.68],[.96,.47],[1,.26]])g.lineTo(w*u,depth*v);
 g.fillStyle=stone;g.fill();
 for(const d of [-1,1]){
  const a=w*(d<0?.1:.9);
  sc22Limb(()=>{g.moveTo(a,27);g.quadraticCurveTo(w*.5,depth*.96,w*.5+d*w*.53,depth*.91)},w<150?13:19,d);
  sc22Img('leaves1',a,43,.23,.5,.38);
 }
 g.restore();
}
function ea61Rays(x,y,w,h,angle,water){
 g.save();g.translate(x,y);g.rotate(angle);
 const beam=g.createLinearGradient(-w,0,w,0);
 beam.addColorStop(0,'#fff4b100');beam.addColorStop(.45,water?'#bfffe831':'#fff2ac1c');
 beam.addColorStop(.6,'#fff4cb25');beam.addColorStop(1,'#ceffef00');
 g.fillStyle=beam;
 for(let j=0;j<44;j++){
  g.globalAlpha=Math.min(1,j/9,(43-j)/9);
  g.fillRect(-w,h*j/44,w*2,h/44+1);
 }
 if(water){
  g.strokeStyle='#defff1';g.lineWidth=1.6;
  for(let i=0;i<38;i++){
   const t=(time*(.26+i%5*.024)+i*.38197)%1,u=Math.sin(i*33)*w*.67;
   g.globalAlpha=.24*Math.sin(t*Math.PI);
   g.beginPath();g.moveTo(u,h*t);g.lineTo(u-1,h*t+24+(i%7)*13);g.stroke();
  }
 }
 g.restore();
}
function ea59Background(){
 if(!ea59Visible(6020,-1230,1550,1000))return;
 g.save();
 for(const x of [6000,6380,6690])ea61Rays(x,-1780,86,920,.31,false);
 ea61Rays(7080,-1960,135,900,0,true);
 for(const [x,d] of [[6810,-1],[7350,1]]){
  sc22Limb(()=>{g.moveTo(x+d*47,-1070);g.bezierCurveTo(x+d*104,-1350,x+d*18,-1620,x+d*55,-1880)},95,d);
  sc22Limb(()=>{g.moveTo(x+d*34,-1230);g.quadraticCurveTo(x+d*66,-1510,x+d*25,-1660)},28,d);
  for(const y of [-1690,-1480,-1280])sc22Img('leaves1',x+d*33,y,.42,.5,.4);
 }
 for(const t of EA59_THORNS){
  const {x,y,w}=t;
  if(!ea59Visible(x+w/2,y,w/2+60,90))continue;
  if(t.run===2&&t.step>0){
   const wall=t.step%2?6810:7350;
   sc22Limb(()=>{g.moveTo(wall,y+56);g.quadraticCurveTo((wall+x+w/2)*.5,y+42,x+w/2,y+26)},13);
  }
  sc22Limb(()=>{g.moveTo(x+3,y+24);g.quadraticCurveTo(x+w*.5,y+39,x+w-3,y+24)},19);
 }
 for(const args of [[5550,-1040,126,143],[6650,-1800,249,184],[6890,-620,228,124]]){
  if(ea59Visible(args[0],args[1],args[2]+45,230))ea59Arch(...args);
 }
 if(ea59Visible(6880,-950,150,230)){
  for(let i=0;i<8;i++){
   const x=6836+13*i,end=-1014+(i*47)%120,sway=7*Math.sin(time+i);
   g.strokeStyle='#78bc8caa';g.lineWidth=2;
   g.beginPath();g.moveTo(x,-1110);g.quadraticCurveTo(x-12,-1000,x+sway,end);g.stroke();
   ea59Glow(x+sway,end,19,'#ffe79091');
   g.fillStyle='#ffe998';g.beginPath();g.arc(x+sway,end,2,0,7);g.fill();
  }
 }
 g.restore();
}
function ea61Knots(){
 for(const [i,{x,y,w,h}] of EA61_LIPS.entries()){
  if(ea61Open(i)||!ea59Visible(x,y+h*.5,60,h*.5+30))continue;
  g.save();g.translate(x+w/2,y+h);g.lineCap='round';
  for(const d of [-1,1]){
   const tint=g.createLinearGradient(0,0,0,-h);
   tint.addColorStop(0,d<0?'#419478':'#79c59b');tint.addColorStop(.85,'#80ce9991');tint.addColorStop(1,'#b4ffce00');
   g.strokeStyle=tint;g.lineWidth=3.4;g.beginPath();
   for(let j=0;j<=h;j+=4)g.lineTo(d*6*Math.sin(j*.078),-j);
   g.stroke();
  }
  EA61_RUNS[i].buds.forEach((_,j)=>{
   const lit=j<ea61Progress[i],v=-40-j*40;
   ea59Glow(0,v,20,lit?'#fff188bf':'#76e3af66');
   g.fillStyle=lit?'#ffed97':'#163b36';g.strokeStyle='#beebba';g.lineWidth=1.4;
   g.beginPath();g.ellipse(0,v,5,8,.55,0,7);g.fill();g.stroke();
  });
  g.restore();
 }
}
function ea59Details(){
 if(!ea59Visible(5720,-1230,1650,920))return;
 g.save();
 ea61Knots();
 const age=time-ea59LeafStart;
 if(age>=0&&age<1.7&&ea59Visible(5140,-1710,270,180)){
  for(let i=0;i<26;i++){
   const u=age/1.7,angle=i*2.4+age*4;
   const lx=5140+Math.sin(i*13)*55-(65+i*5)*u+16*Math.sin(angle);
   const ly=-1730-Math.sin(u*Math.PI)*(35+i%6*10)+u*u*128;
   g.globalAlpha=1-u;g.fillStyle=i%3?'#82cc86':'#e9db85';
   g.beginPath();g.ellipse(lx,ly,6,2.5,angle,0,7);g.fill();
  }
  g.globalAlpha=1;
 }
 if(forestState.abyssLoop59){
  for(const [,x,y,w] of EA59_BRIDGE){
   if(!ea59Visible(x+w/2,y,w/2+24,50))continue;
   g.strokeStyle='#96edba';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.stroke();
   g.fillStyle='#65bb91';
   for(let i=10;i<w;i+=24){g.beginPath();g.ellipse(x+i,y+5,9,3,.55*Math.sin(i),0,7);g.fill()}
  }
 }
 for(const [id,x,y,name,key] of EA59_OBJECTS){
  if(!ea59Visible(x,y,135))continue;
  const done=!!forestState[key];
  g.save();g.translate(x,y);
  ea59Glow(0,-28,62,done?'rgba(89,221,161,.19)':'rgba(247,216,116,.29)');
  g.strokeStyle=done?'#70be9e':'#e6d590';g.lineWidth=2;g.fillStyle='#193f3b';
  if(id==='cache'){
   drawSpearAltar62(0,0,done);
  }else if(id==='latch'){
   for(const d of [-1,1]){
    g.beginPath();g.moveTo(d*36,0);g.quadraticCurveTo(d*2,-5,d*(done?38:2),-33);g.stroke();
   }
   if(!done){g.beginPath();g.arc(0,-30,13,0,7);g.fill();g.stroke()}
  }else{
   forestGroundArt61(CH2_ART.stele,0,0,54);
  }
  if(id==='latch'&&!done){
   g.save();g.translate(0,id==='cache'?-20:-30);g.rotate(Math.PI/4);
   g.fillStyle=done?'#7ec3a6':'#fff0ad';g.fillRect(-4,-4,8,8);g.restore();
  }
  g.textAlign='center';g.font='bold 12px system-ui';g.lineWidth=3;g.strokeStyle='#0a2229';g.fillStyle='#fff4c0';
  const label=done?(id==='latch'?'翠冠归藤 · 已通':id==='cache'?'古林星矛圣座 · 已承继':name+' ✓'):(id==='cache'&&nestTrialActive62()?'试炼进行中':name);
  const dy=id==='memory'?-96:id==='cache'?-108:-73;
  if(!(spearRitual62&&id==='cache'))forestLabel60(label,0,dy,x,y,y+dy);
  g.restore();
 }
 drawNestBarriers62();
 g.restore();
}
{
 const bg=forestDrawArchitecture447,world=forestDrawWorld;
 forestDrawArchitecture447=function(){bg();ea59Background()};
 forestDrawWorld=function(){world();ea59Details()};
}

function learnSpear60(){
 if(!G30.skills.includes('spear')){G30.skills.push('spear');g30Save()}
}
function unlockGale60(){
 if(!srOwn21('gale')){srLamp21.owned.push('gale');srLampSave21()}
}
function overlook60(){
 const s=forestState;
 if(s.abyssElite60)return;
 const e=enemies.find(m=>m.elite60);
 const x=player.x+player.w/2,y=player.y+player.h;
 if(e&&!e.alive){
  s.abyssElite60=true;unlockGale60();ea59WakeGate();
  enemies.splice(enemies.indexOf(e),1);
 }else if(e){
  if(x<6310||x>6990||y>-1730||y<-2200)enemies.splice(enemies.indexOf(e),1);
 }else if(s.vineWallOpened54&&player.on&&Math.abs(y+1800)<6&&x>=6380&&x<=6920){
  enemies.push({id:'warden60',type:'beetle59',elite60:true,alive:true,hp:9,
   x:x<6650?6830:6470,y:-1830,v:1,vel:0,turn:0,flash:0,mode:'rest',timer:.55,leap:false});
 }
}
function eliteStep60(e,p,dt){
 e.timer-=dt;e.flash=Math.max(0,e.flash-dt);
 const clamp=x=>Math.max(6410,Math.min(6890,x));
 if(e.mode==='rest'){
  e.v=p.x+14<e.x?-1:1;
  e.x=clamp(e.x+e.vel*dt);e.vel*=Math.exp(-9*dt);
  if(e.timer<=0){e.mode='tell';e.timer=.49;e.target=clamp(p.x+14);e.from=e.x}
 }else if(e.mode==='tell'){
  if(e.timer<=0){e.mode=e.leap?'leap':'rush';e.timer=e.leap?.66:.48;e.leap=!e.leap}
 }else{
  if(e.mode==='leap'){
   const t=Math.min(1,1-e.timer/.66);
   e.x=e.from+(e.target-e.from)*t;e.y=-1830-495*t*(1-t);
  }else e.x=clamp(e.x+e.v*655*dt);
  if(e.timer<=0){e.y=-1830;e.mode='rest';e.timer=.62;e.vel=0;burst(e.x,e.y+26,'#c2ef96',9)}
 }
}
function eliteParry60(e,dir){
 e.mode='rest';e.timer=1;e.vel=dir*210;e.y=-1830;
 burst(e.x,e.y,'#ffdf86',16);sfx('parry');
}
function drawElite60(e){
 g.save();
 if(e.mode==='tell'){
  g.strokeStyle='#ffcb72';g.lineWidth=2;g.beginPath();
  if(e.leap)g.ellipse(e.target-e.x,0,35,6,0,0,7);
  else{g.moveTo(0,-12);g.lineTo(e.v*96,-12);g.lineTo(e.v*84,-21)}
  g.stroke();
 }
 if((e.y-67-camY)*scale>forestHudBottom60){
  g.fillStyle='#0b252a';g.fillRect(-75,-60,150,6);
  g.fillStyle='#f0ce79';g.fillRect(-74,-59,148*e.hp/9,4);
  g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#fff2c4';
  g.fillText('深翠守林甲虫（精英）',0,-67);
 }
 g.restore();g.scale(1.38,1.38);
}

// ===== v5.8.3 预览62：古林星矛圣座 · 封门试炼 · 古林遗矛残影 · 3.85s传承仪式 · 试锋藤网 =====
function drawSpearAltar62(ox,oy,done){
 g.save();g.translate(ox,oy);
 const pulse=.5+.5*Math.sin(time*2.6);
 // 1) 柔和垂直星辉光柱（远观就能一眼认出绝非普通木箱！）
 g.save();g.globalCompositeOperation='lighter';
 const beam=g.createLinearGradient(0,-140,0,0);
 beam.addColorStop(0,'rgba(130,255,214,0)');
 beam.addColorStop(.55,done?'rgba(128,255,214,.09)':'rgba(148,255,218,'+(.14+pulse*.08)+')');
 beam.addColorStop(1,done?'rgba(255,235,160,.16)':'rgba(255,236,162,'+(.28+pulse*.12)+')');
 g.fillStyle=beam;g.fillRect(-34,-140,68,140);
 g.restore();

 // 2) 零浮空嵌入式古树苔石底座（y=+2 稳稳扎入地草）
 g.fillStyle='rgba(5,18,22,.46)';g.beginPath();g.ellipse(0,2,42,7,0,0,7);g.fill();
 g.fillStyle='#133538';g.strokeStyle='#7cc89c';g.lineWidth=1.8;
 g.beginPath();g.moveTo(-34,2);g.quadraticCurveTo(-30,-16,-16,-19);g.lineTo(16,-19);g.quadraticCurveTo(30,-16,34,2);g.closePath();g.fill();g.stroke();
 // 缠绕底座的翡翠根须与金色铭纹
 g.strokeStyle='#4c9c7d';g.lineWidth=2.6;
 g.beginPath();g.moveTo(-36,2);g.quadraticCurveTo(-18,-10,0,-14);g.quadraticCurveTo(18,-10,36,2);g.stroke();
 g.fillStyle=done?'#8ef2c5':'#ffe89a';
 for(const dx of [-14,0,14]){g.beginPath();g.arc(dx,-9,2.2,0,7);g.fill()}

 // 3) 圣座核心：斜插于古树根心的发光星矛虚影（试炼中剧烈共鸣，承继后化作温和铭光）
 if(!done){
  g.save();g.translate(0,-16);
  const floatY=Math.sin(time*2.2)*3.5;
  // 缓转古林星环符文
  g.strokeStyle='rgba(255,236,160,'+(.32+pulse*.24)+')';g.lineWidth=1.4;
  g.beginPath();g.ellipse(0,-38+floatY,24,7,Math.sin(time*.8)*.15,0,7);g.stroke();
  // 古林星矛斜插（右下指向左上苍穹）
  g.save();g.translate(0,-34+floatY);g.rotate(-.24);
  g.save();g.globalCompositeOperation='lighter';
  ea59Glow(0,-24,38,'rgba(170,255,226,'+(.28+pulse*.18)+')');
  g.restore();
  g.strokeStyle='#d6fff0';g.lineWidth=3.4;g.lineCap='round';
  g.beginPath();g.moveTo(0,28);g.lineTo(0,-36);g.stroke();
  g.fillStyle='#fff4be';
  g.beginPath();g.moveTo(0,-58);g.lineTo(9,-30);g.lineTo(0,-22);g.lineTo(-9,-30);g.closePath();g.fill();
  g.fillStyle='#ffffff';
  g.beginPath();g.moveTo(0,-54);g.lineTo(4.5,-32);g.lineTo(0,-26);g.lineTo(-4.5,-32);g.closePath();g.fill();
  // 矛柄翡翠丝带微飘
  g.strokeStyle='#8effcf';g.lineWidth=1.8;
  g.beginPath();g.moveTo(0,-22);g.quadraticCurveTo(14+Math.sin(time*5)*5,-12,18+Math.sin(time*4)*7,4);g.stroke();
  g.restore();
  g.restore();
 }else{
  // 承继后留下一枚柔和悬停的纪念星纹
  ea59Glow(0,-42,30,'rgba(130,255,214,.22)');
  g.strokeStyle='rgba(170,255,226,.72)';g.lineWidth=1.6;
  g.beginPath();g.moveTo(0,-54);g.lineTo(6,-42);g.lineTo(0,-30);g.lineTo(-6,-42);g.closePath();g.stroke();
 }
 g.restore();
}

function drawNestBarriers62(){
 // 1) 试炼封门翡翠根栅（试炼进行中封住归风口 x=6916 与左边界 x=6622）
 if(nestTrialActive62()){
  for(const bx of [6622,6916]){
   g.save();g.translate(bx,-620);
   ea59Glow(0,-75,46,'rgba(130,255,208,.26)');
   g.strokeStyle='#6be0a8';g.lineWidth=4;g.lineCap='round';
   for(const d of [-4,4]){
    g.beginPath();
    for(let j=0;j<=160;j+=10)g.lineTo(d+Math.sin(j*.09+time*4)*3,-j);
    g.stroke();
   }
   g.fillStyle='#ffe896';
   for(let j=24;j<=140;j+=34){g.beginPath();g.arc(0,-j,3.2,0,7);g.fill()}
   g.restore();
  }
 }
 // 2) 承继后挡在归风柱前的「试锋枯藤星网」（x=6915，用第一发穿刺星矛一炮斩碎！）
 if(nestWeb62.alive){
  g.save();g.translate(6915,-620);
  const pulse=.5+.5*Math.sin(time*4.5);
  ea59Glow(0,-72,58,'rgba(255,232,140,'+(.22+pulse*.18)+')');
  g.lineCap='round';
  for(let i=-1;i<=1;i++){
   g.strokeStyle=i===0?'#ffeaa0':'#7be8b8';g.lineWidth=i===0?3.4:2.4;
   g.beginPath();g.moveTo(i*7,0);g.quadraticCurveTo(i*14+Math.sin(time*3+i)*4,-75,i*6,-155);g.stroke();
  }
  // 斜向交织藤丝网
  g.strokeStyle='rgba(230,255,220,.78)';g.lineWidth=1.6;
  for(let j=18;j<=138;j+=24){
   g.beginPath();g.moveTo(-16,-j);g.lineTo(16,-j-18);g.moveTo(16,-j);g.lineTo(-16,-j-18);g.stroke();
  }
  g.font='bold 12px system-ui';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#092026';g.fillStyle='#fff3b8';
  forestLabel60('试锋枯藤网 · 按 I 释放穿刺星矛斩开',-18,-168,6897,-620,-788);
  g.restore();
 }
}

// 萤苔隐巢专属迷你精英：「古林遗矛残影」AI（巡步→蓄势星矛突刺→跃空斜斩→破绽窗口）
function spearShadeStep62(e,p,dt){
 e.timer-=dt;e.flash=Math.max(0,e.flash-dt);
 const clamp=x=>Math.max(e.l,Math.min(e.r,x));
 const dx=p.x+14-e.x;
 if(e.mode==='stalk'){
  e.v=dx<0?-1:1;
  const dist=Math.abs(dx);
  if(dist>155)e.x=clamp(e.x+e.v*118*dt);
  else if(dist<85)e.x=clamp(e.x-e.v*72*dt);
  if(e.timer<=0){
   e.mode=e.nextArc?'arcTell':'thrustTell';
   e.timer=e.nextArc?.42:.52;
   e.from=e.x;e.target=clamp(p.x+14);
   burst(e.x,e.y+10,'#a6ffe0',8);
  }
 }else if(e.mode==='thrustTell'){
  e.v=dx<0?-1:1;
  if(e.timer<=0){
   e.mode='thrust';e.timer=.26;e.nextArc=true;
   sfx('dash');burst(e.x-e.v*14,e.y+14,'#fff2b2',12);
  }
 }else if(e.mode==='thrust'){
  e.x=clamp(e.x+e.v*690*dt);
  if(Math.random()<.55)burst(e.x-e.v*16,e.y+14,'#9affdf',2);
  if(e.timer<=0){e.mode='recover';e.timer=.72;burst(e.x,e.y+26,'#c6ffdd',7)}
 }else if(e.mode==='arcTell'){
  if(e.timer<=0){e.mode='arcLeap';e.timer=.58;e.nextArc=false;e.from=e.x;e.target=clamp(p.x+14);sfx('jump')}
 }else if(e.mode==='arcLeap'){
  const t=Math.min(1,1-e.timer/.58);
  e.x=e.from+(e.target-e.from)*t;
  e.y=e.baseY-Math.sin(t*Math.PI)*115;
  if(e.timer<=0){
   e.y=e.baseY;e.mode='recover';e.timer=.78;
   burst(e.x,e.y+26,'#ffe898',14);
   for(const vx of [-145,145])enemyShots.push({x:e.x,y:e.y+12,vx,vy:-45,life:1.3,r:5,col:'#a6ffe0'});
  }
 }else{
  e.x=clamp(e.x+e.vel*dt);e.vel*=Math.exp(-8*dt);
  if(e.timer<=0){e.mode='stalk';e.timer=.55;e.vel=0}
 }
}
function spearShadeParry62(e,dir){
 e.mode='recover';e.timer=.95;e.vel=dir*210;e.y=e.baseY;
 burst(e.x,e.y,'#ffeb9c',18);sfx('parry');
}
function drawSpearShade62(e){
 g.save();g.translate(e.x,e.y+29);
 // 头顶简洁迷你血条
 g.fillStyle='#082026';g.fillRect(-44,-60,88,5);
 g.fillStyle='#98ffd2';g.fillRect(-43,-59,86*Math.max(0,e.hp/(e.maxHp||8)),3);
 g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='#eafff4';
 g.fillText('古林遗矛残影',0,-66);

 // 蓄势星矛突刺预警激光线（让玩家一眼看懂并期待学会这招！）
 if(e.mode==='thrustTell'){
  const k=1-e.timer/.52;
  g.save();g.globalCompositeOperation='lighter';
  g.strokeStyle='rgba(255,244,185,'+(.35+k*.6)+')';g.lineWidth=2+k*2;
  g.beginPath();g.moveTo(0,-16);g.lineTo(e.v*195,-16);g.stroke();
  ea59Glow(-e.v*10,-16,28,'rgba(148,255,220,'+(.3+k*.45)+')');
  g.restore();
 }
 g.fillStyle='rgba(5,18,22,.36)';g.beginPath();g.ellipse(0,1,18,4,0,0,7);g.fill();
 g.scale(e.v>0?1:-1,1);
 const bob=e.mode==='recover'?Math.sin(time*14)*1.4:Math.sin(time*6)*2.2;
 g.translate(0,bob);
 // 翡翠残斗篷绘本小剑灵剪影（可爱又带一丝古林剑客英气）
 ea59Glow(0,-18,36,'rgba(130,255,214,.25)');
 g.fillStyle=e.flash>0?'#fff':'#10343a';
 g.beginPath();g.moveTo(-16,-2);g.quadraticCurveTo(-17,-26,0,-34);g.quadraticCurveTo(17,-26,15,-2);g.lineTo(6,-5);g.lineTo(0,-1);g.lineTo(-7,-5);g.closePath();g.fill();
 g.fillStyle=e.flash>0?'#fff':'#2b7b6c';
 g.beginPath();g.moveTo(-14,-3);g.quadraticCurveTo(-15,-24,0,-31);g.quadraticCurveTo(15,-24,13,-3);g.closePath();g.fill();
 // 围巾与帽檐金边
 g.strokeStyle='#ffe79e';g.lineWidth=1.8;g.beginPath();g.moveTo(-10,-15);g.quadraticCurveTo(0,-11,10,-15);g.stroke();
 // 灵动小脸与发光翡翠双眸
 g.fillStyle='#f8fff5';g.beginPath();g.ellipse(2,-21,9,7.5,0,0,7);g.fill();
 g.fillStyle='#132b36';g.beginPath();g.ellipse(5,-21,2.6,3.4,0,0,7);g.ellipse(-1.5,-21,2.2,3.1,0,0,7);g.fill();
 g.fillStyle='#9effde';g.beginPath();g.arc(4.6,-22,1.2,0,7);g.arc(-1.9,-22,1.1,0,7);g.fill();
 // 手持翡翠银辉古矛（突刺时伸展成耀眼光刃！）
 const lunge=e.mode==='thrust'?26:e.mode==='thrustTell'?-12:0;
 g.strokeStyle='#e8fff6';g.lineWidth=2.6;g.lineCap='round';
 g.beginPath();g.moveTo(-18+lunge,-14);g.lineTo(24+lunge,-14);g.stroke();
 g.fillStyle='#fff4be';
 g.beginPath();g.moveTo(40+lunge,-14);g.lineTo(22+lunge,-20);g.lineTo(26+lunge,-14);g.lineTo(22+lunge,-8);g.closePath();g.fill();
 if(e.mode==='thrust'){
  g.save();g.globalCompositeOperation='lighter';
  g.fillStyle='rgba(155,255,224,.45)';
  g.beginPath();g.moveTo(-26,-14);g.lineTo(54,-14);g.lineTo(18,-26);g.closePath();g.fill();
  g.beginPath();g.moveTo(-26,-14);g.lineTo(54,-14);g.lineTo(18,-2);g.closePath();g.fill();
  g.restore();
 }
 g.restore();
}

// 3.85 秒全屏沉浸式古矛传承仪式画面层（与 spear_ritual.mp3 1.80s 管弦高潮精准咬合！）
function drawSpearRitualOverlay62(){
 if(!spearRitual62||level!==1)return;
 const rt=spearRitual62.t,dur=spearRitual62.dur;
 const fadeIn=Math.min(1,rt/.45),fadeOut=rt>dur-.65?Math.max(0,(dur-rt)/.65):1;
 const alpha=fadeIn*fadeOut;
 g.save();
 // 1) 幽邃古林氛围暗幕
 g.fillStyle='rgba(4,16,22,'+(.52*alpha)+')';
 g.fillRect(0,0,W,H);
 // 主角当前屏幕坐标
 const sx=(player.x+player.w/2-cam)*scale,sy=(player.y+player.h*.5-camY)*scale;
 // 2) 0~1.8s 漫天翠银星丝螺旋汇聚主角；1.8s 后绽放全屏翡翠暖金星环冲击波
 g.save();g.globalCompositeOperation='lighter';
 if(rt<1.85){
  const k=rt/1.85;
  for(let i=0;i<6;i++){
   const ang=time*3.2+i*1.047,rad=(1-k*.75)*175+18;
   const px=sx+Math.cos(ang)*rad,py=sy+Math.sin(ang)*rad*.62;
   const gr=g.createRadialGradient(px,py,1,px,py,22);
   gr.addColorStop(0,'rgba(255,250,210,'+(.75*alpha)+')');
   gr.addColorStop(.5,'rgba(130,255,214,'+(.38*alpha)+')');
   gr.addColorStop(1,'rgba(0,0,0,0)');
   g.fillStyle=gr;g.beginPath();g.arc(px,py,22,0,7);g.fill();
  }
  const core=g.createRadialGradient(sx,sy,4,sx,sy,42+k*95);
  core.addColorStop(0,'rgba(255,252,230,'+(.35+.55*k)+')');
  core.addColorStop(.5,'rgba(138,255,218,'+(.15+.3*k)+')');
  core.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=core;g.beginPath();g.arc(sx,sy,42+k*95,0,7);g.fill();
 }else{
  const bk=Math.min(1,(rt-1.8)/1.4);
  const flash=Math.max(0,1-(rt-1.8)/.55);
  if(flash>0){
   g.fillStyle='rgba(240,255,244,'+(.55*flash)+')';
   g.fillRect(0,0,W,H);
  }
  // 双层扩散星辉冲击环
  g.strokeStyle='rgba(255,244,185,'+(.82*(1-bk))+')';g.lineWidth=4*(1-bk*.6);
  g.beginPath();g.arc(sx,sy,24+bk*420,0,7);g.stroke();
  g.strokeStyle='rgba(145,255,222,'+(.72*(1-bk))+')';g.lineWidth=2.5*(1-bk*.5);
  g.beginPath();g.arc(sx,sy,12+bk*290,0,7);g.stroke();
 }
 g.restore();
 // 3) 1.8s 高潮之后浮现象牙金衬线碑文（去 AI 味、零弹窗框！）
 if(rt>=1.78){
  const ta=Math.min(1,(rt-1.78)/.42)*fadeOut;
  g.save();g.globalAlpha=ta;g.textAlign='center';
  g.strokeStyle='rgba(244,224,162,.65)';g.lineWidth=1.2;
  g.beginPath();g.moveTo(W/2-185,H*.17);g.lineTo(W/2-76,H*.17);g.moveTo(W/2+76,H*.17);g.lineTo(W/2+185,H*.17);g.stroke();
  g.fillStyle='#fff2c4';g.font='600 13px Georgia,"Noto Serif SC",serif';
  g.fillText('✦   古 树 遗 珍   ✦',W/2,H*.17+4);
  g.font='600 32px Georgia,"Noto Serif SC",serif';
  g.fillStyle='#ffffff';
  g.fillText('古林遗矛 · 承继',W/2,H*.24);
  g.font='14px system-ui,"PingFang SC",sans-serif';
  g.fillStyle='#c8ffe9';
  g.fillText('穿刺星矛已铭入星环  ·  按 I 释放贯屏星辉（耗 2 格星能）',W/2,H*.295);
  g.restore();
 }
 g.restore();
}
{
 const prevOv62=typeof srOverlay21==='function'?srOverlay21:null;
 if(prevOv62)srOverlay21=function(){prevOv62();drawSpearRitualOverlay62()};
}
