// 镜海回廊 · 星盘以出射方向计角，向右为 0，顺时针每格 45°。
const rose55={x:4680,y:-820}, spectrum55=['#ff9ec0','#ffc777','#fff5aa','#9dffd3','#81f4ff','#a5baff','#dcb0ff'];
function mirrorBounce55(x,y,dir=1){
 return {x,y,nx:dir*Math.SQRT1_2,ny:-Math.SQRT1_2,angle:dir*Math.PI/4,cool:0,glow:0};
}
function mirrorSetupMechanics55(){
 const gold='#ffda83',silver='#b8efff',done=mirrorFlag55('rainbowSolved');
 // 预览55 用户指定五镜三斩，接收点 (4680,-820)，两侧水平入射。
 M55.emitters=[{x:3120,y:-960,dir:1,color:gold},{x:6240,y:-960,dir:-1,color:silver}];
 // 两条斜边均为 (-140,+140)。铜坠在台面上方 32px，站立横斩即可拨动。
 M55.prisms=[
  ['金一',3920,-960,-860,3,1],['金二',3780,-820,-760,0,1],
  ['银一',6060,-960,-840,3,1],['银二',5920,-820,-700,4,0],['银三',5660,-820,-700,4,0]
 ].map(([id,x,y,floor,goal,offset],i)=>({id,x,y,handle:floor-32,angleIdx:(goal-(done?0:offset)+8)%8,glow:0,color:i<2?gold:silver}));
 M55.bouncePrisms=[[7360,288],[7620,218],[7870,258],[7280,-680],[7720,-698],[8250,-750],[8750,-690],[9380,-752],[9860,-668]].map(([x,y])=>mirrorBounce55(x,y));
 if(mirrorFlag55('twinSolved'))Object.assign(M55.twin,{leftSeal:true,rightBell:true,sealGlow:1,bellGlow:1});
 mirrorTrace55();
}
function mirrorTrace55(){
 const m=M55;
 m.rays.length=0;
 let arrivals=0;
 for(const source of m.emitters){
  let from=source,dx=source.dir,dy=0;
  for(let bounce=0;bounce<=6;bounce++){
   let distance=Math.min(2200,dx?(dx>0?6800-from.x:2600-from.x)/dx:Infinity,
    dy?(dy>0?-180-from.y:-1200-from.y)/dy:Infinity),hit=null;
   function test(obj,r){
    const x=obj.x-from.x,y=obj.y-from.y,d=x*dx+y*dy;
    if(d>.01&&d<distance&&Math.abs(x*dy-y*dx)<=r){distance=d;hit=obj}
   }
   test(rose55,46);
   for(const a of m.prisms)if(a!==from)test(a,34);
   for(const e of m.enemies)if(e.alive&&e.shield&&!e.submerged)test(e,32);
   m.rays.push({x:from.x,y:from.y,x2:from.x+dx*distance,y2:from.y+dy*distance,color:source.color});
   if(!hit)break;
   if(hit===rose55){arrivals++;break}
   if(hit.shield){mirrorBreakShield55(hit);break}
   from=hit;
   dx=Math.cos(hit.angleIdx*Math.PI/4);dy=Math.sin(hit.angleIdx*Math.PI/4);
  }
 }
 if(arrivals===2&&!mirrorFlag55('rainbowSolved')){
  mirrorSet55('rainbowSolved');mirrorSyncWorldFlags55();g30ChangeDust(35);
  mirrorSet55('shard2');g30Gain('m5_2');
  if(typeof g30CheckShards==='function')g30CheckShards();
  for(const c of spectrum55)burst(rose55.x,rose55.y,c,9);
  sfx('harp_awaken');mirrorSay55('✦ 金银交汇，虹光在心上开花 · 心之碎片 · +35 ✦');
 }
}
function mirrorScatter55(x,y,w,n,h=0){
 for(let i=0;i<n;i++){
  const life=.55+Math.random()*.65;
  M55.shards.push({x:x+Math.random()*w,y:y+Math.random()*h,vx:Math.random()*250-125,vy:-70-Math.random()*220,
   rot:Math.random()*6,r:3+Math.random()*6,gold:i%2,life,max:life});
 }
}
function mirrorParticles55(dt){
 const m=M55;
 for(const r of m.ripples)r.r+=(r.maxR-r.r)*dt*2;
 for(const a of m.drops)a.vy+=430*dt;
 for(const a of m.shards){a.vy+=540*dt;a.rot+=dt*(a.gold?5:-4)}
 for(const a of m.butterflies)a.vx=Math.sin(a.ph+m.t*2)*65;
 for(const list of [m.ripples,m.drops,m.shards,m.butterflies]){
  for(let i=list.length-1;i>=0;i--){
   const a=list[i];
   if((a.life-=dt)<=0)list.splice(i,1);
   else if(a.vx!==undefined){a.x+=a.vx*dt;a.y+=a.vy*dt}
  }
 }
}
function mirrorFoot55(dt,x,y){
 const p=player,m=M55;
 m.footRippleT-=dt;
 for(const b of platforms){
  const across=p.x+p.w>b.x&&p.x<b.x+b.w,standing=p.on&&across&&Math.abs(y-b.y)<3;
  if(standing&&b.shallow&&Math.abs(y-MIRROR_Y55)<18&&(!m.wasOn||Math.abs(p.vx)>40&&m.footRippleT<=0)){
   mirrorSpawnRipple55(x,y,m.wasOn?.52:1.25);m.footRippleT=.24;
  }
  if(b.reflectTruth55&&!b.revealed&&Math.hypot(Math.max(b.x-p.x-p.w,p.x-b.x-b.w,0),Math.max(b.y-y,p.y-b.y-b.h,0))<=48){
   b.revealed=true;
   const cx=b.x+b.w/2;
   mirrorSpawnRipple55(cx,b.y);burst(cx,b.y,'#ccfbff',16);sfx('prism_turn');
   if(!mirrorFlag55('firstReflection')){mirrorSet55('firstReflection');mirrorSay55('水中先有了路，脚下才生出星光。')}
  }
  if(!b.kintsugi55)continue;
  if(b.gone>0){
   b.gone=Math.max(0,b.gone-dt);
   if(!b.gone)burst(b.x+b.w/2,b.y,'#fff2bd',16);
  }else if(b.timer>0){
   b.timer=Math.max(0,b.timer-dt);
   if(!b.timer){b.gone=2.8;sfx('glass_shatter');mirrorScatter55(b.x,b.y,b.w,14)}
  }else if(standing)b.timer=.85;
 }
 m.wasOn=p.on;
}
function mirrorTwin55(dt,x,y){
 const a=M55.twin;
 a.active=player.x>=8440&&player.x<=10090&&player.y<520&&player.y>-240;
 a.tx=20200-x;a.ty=player.y;
 if(mirrorFlag55('twinSolved'))return;
 if(!a.leftSeal){
  const on=a.active&&player.on&&Math.abs(a.tx-10600)<72&&Math.abs(y-265)<9;
  a.sealGlow=Math.max(0,Math.min(1,a.sealGlow+dt*(on?2.5:-2)));
  if(a.sealGlow===1){a.leftSeal=true;sfx('prism_turn');mirrorSay55('足下的印记亮了。让另一侧的钟也响起来吧。')}
 }
 if(a.leftSeal&&a.rightBell){
  mirrorSet55('twinSolved');mirrorSyncWorldFlags55();mirrorScatter55(10084,-60,32,55,480);
  sfx('glass_shatter');mirrorSay55('✦ 双影合鸣 · 通天晶镜化作星辉门扉！',4);
 }
}
function mirrorMelee55(ox,oy,angle,reach){
 if(!mirrorReady55())return;
 if(mirrorSample93()){
  mirrorHitEnemies55(ox,oy,angle,reach);
  for(const a of mirrorSites95())if(a.strike&&attackArcHits(ox,oy,angle,a.x,a.y-(a.kind==='bell95'?35:0),28,reach))mirrorUse95(a);
  if(M55.roomId93==='courtyard')return;
 }
 if(M55.roomId93==='sanctuary')return mirrorMeleeAtlantis89(ox,oy,angle,reach);
 const p=player,hit=(x,y,r)=>attackArcHits(ox,oy,angle,x,y,r,reach);
 for(const a of M55.prisms){
  if(mirrorFlag55('rainbowSolved')||a.last===p.attackId||!(hit(a.x,a.y,30)||hit(a.x,a.handle,18)))continue;
  a.last=p.attackId;a.angleIdx=(a.angleIdx+1)%8;a.glow=1;sfx('prism_turn');mirrorTrace55();
 }
 for(const a of M55.bouncePrisms){
  if(a.cool>0||a.last===p.attackId||p.on&&Math.sin(angle)<.6||!hit(a.x,a.y,27))continue;
  a.last=p.attackId;a.cool=.24;a.glow=1;
  p.on=false;p.dash=0;p.vx+=a.nx*420;p.vy=Math.min(-560,a.ny*680);p.jumps=1;p.dashReady=true;
  burst(a.x,a.y,'#bffffa',16);sfx('prism_turn');break;
 }
 const t=M55.twin;
 if(!t.rightBell&&(hit(9190,155,32)||Math.hypot(ox-9190,oy-155)<30)){
  t.rightBell=true;t.bellGlow=1;sfx('prism_turn');burst(11010,145,'#fff0ad',22);
  mirrorTwin55(0,p.x+p.w/2,p.y+p.h);
 }
 mirrorHitEnemies55(ox,oy,angle,reach);mirrorBossMelee55(ox,oy,angle,reach);
 if(typeof mirrorMeleeAtlantis89==='function')mirrorMeleeAtlantis89(ox,oy,angle,reach);
}
function mirrorReady55(){
 return level===4&&M55&&playing&&!tutorialOpen455&&!window.stardustSettingsPaused&&!portraitPaused&&!M55.diveAnim&&!M55.depthWalk90;
}
{
 const combatBefore90=combatReady72,chargeBefore90=g30ChargeTick,mendBefore90=mendStill41;
 const walking=()=>level===4&&M55?.depthWalk90;
 combatReady72=()=>!walking()&&combatBefore90();
 mendStill41=()=>!walking()&&mendBefore90();
 g30ChargeTick=dt=>{if(!walking())chargeBefore90(dt)};
}
function mirrorEchoTrigger55(){
 if(!mirrorReady55()||!mirrorFlag55('mirrorEcho')||M55.echoCD>0)return;
 const m=M55,p=player,a=m.echo;
 if(!a){
  m.echo={x:p.x,y:p.y,face:p.face,life:4,max:4};sfx('prism_turn');return;
 }
 const x=a.x+p.w/2,y=a.y+p.h/2;
 m.trail={x:p.x+p.w/2,y:p.y+p.h/2,x2:x,y2:y,life:.32};
 for(const e of m.enemies)if(e.alive&&e.shield&&mirrorLineDist55(m.trail,e.x,e.y)<95)mirrorBreakShield55(e);
 Object.assign(p,{x:a.x,y:a.y,face:a.face,vx:0,vy:0,on:false,dash:0,dashReady:true,inv:Math.max(p.inv,.28)});
 enemyShots=enemyShots.filter(s=>{
  if(Math.hypot(s.x-x,s.y-y)>95)return true;
  burst(s.x,s.y,'#ccffff',7);return false;
 });
 m.echo=null;m.echoCD=1.6;burst(x,y,'#e7faff',22);sfx('prism_turn');
}
const mirrorSites55=[
 ...M55_LAMPS.map(l=>({...l,kind:'lamp'})),...M55_WELLS.map(w=>({...w,kind:'well'})),
 {x:25760,y:1520,kind:'underObelisk',name:'唤醒倒影镇海碑'},
 {x:25200,y:1520,kind:'mirrorEcho',name:'领悟星技 · 镜影回溯'},
 {x:2180,y:940,kind:'shard1',name:'拾取心之碎片'}
];
const mirrorCourtSites93=mirrorSites55.filter(s=>s.x<3980&&s.y>550);
function mirrorTarget55(){
 const m=M55,p=player;
 let best=88,target=null;
 if(!m.diveAnim&&!m.depthWalk90&&!m.boss.engaged&&!m.a89.midBoss.engaged&&!(typeof mirrorUiOpen88!=='undefined'&&mirrorUiOpen88)){
  target=mirrorDoor93();
  const allSites=target?[]:m.roomId93==='courtyard'?[...mirrorCourtSites93,...mirrorSites95()]:
   m.innerSanctum90?mirrorExtraSites89():m.roomId93==='sanctuary'?
   [...mirrorSites95(),...mirrorSites55,...mirrorExtraSites89(),...M89_ORGAN_PILLARS.map((k,i)=>({...k,i,kind:'key94',repeatable88:true,name:'奏响琉璃管风琴 · '+k.note}))].filter(a=>a.x>=20000):
   [...mirrorSites55,...mirrorExtraSites88(),...mirrorExtraSites89()].filter(a=>a.y<=550);
  for(const a of allSites){
   const d=Math.hypot(p.x+p.w/2-a.x,p.y+p.h-a.y);
   const done=a.repeatable88?false:mirrorFlag55(a.flag88||a.kind);
   if(d<best&&!done){target=a;best=d}
  }
 }
 m.target=target;
 mirrorActionEl55.classList.toggle('hide',!target);
 if(target){
  const label=target.kind==='lamp'?(m.s.lamps.includes(target.id)?(m.s.lamps.length>1?'休息 / 行旅传送':'星灯静憩'):'点亮星灯')+' · ':'';
  const body=label+target.name;
  if(mirrorActionEl55.dataset.body88!==body){
   mirrorActionEl55.dataset.body88=body;
   mirrorActionEl55.innerHTML='<span style="display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 5px;border:1px solid #86a9c2;background:#f7fbff;color:#1e364f;font:700 11px/1 system-ui;box-shadow:inset 0 -1px 0 rgba(120,156,184,.35)">R</span><span>'+body+'</span>';
  }
 }
}
function mirrorPanel55(id,title,items){
 const dialog=document.createElement('dialog');dialog.id=id;
 dialog.style.cssText='color:#ecfbff;background:#112440f5;border:1px solid #a9e7f2;border-radius:20px;text-align:center;padding:24px;max-width:min(80vw,400px);max-height:75vh;white-space:pre-line';
 dialog.textContent=title+'\n';
 for(const [name,action] of items){
  const btn=document.createElement('button');btn.type='button';btn.textContent=name;
  btn.style.cssText='margin:10px 5px 0;padding:9px 14px;border-radius:12px;background:#254560;border:1px solid #82cede;color:white;cursor:pointer';
  btn.onclick=()=>{dialog.close();dialog.remove();playing=true;action()};
  dialog.appendChild(btn);
 }
 dialog.oncancel=e=>{e.preventDefault();dialog.close();dialog.remove();playing=true};
 resetButtons();document.body.appendChild(dialog);playing=false;dialog.showModal();
}
function mirrorRest55(l,warp){
 const m=M55;
 if(!m.s.lamps.includes(l.id))m.s.lamps.push(l.id);
 m.s.lamp=l.id;player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
 if(warp){m.echo=null;mirrorPlace55(l.x,l.y);player.inv=1;enemyShots=[]}
 mirrorSpawnRipple55(l.x,l.y);sfx('lamp');
 mirrorSay55(mirrorWrite55()?'✦ '+l.name+' · 星灯已亮，生命已恢复':'存档写入失败 · 本次休息仍然有效');
 mirrorTarget55();
}
function mirrorInteract55(){
 if(!mirrorReady55())return;
 mirrorTarget55();
 const m=M55,a=m.target;
 if(!a)return;
 if(a.site95)return mirrorUse95(a);
 if(a.kind==='key94')return mirrorPlayKey94(a.i);
 if(a.mode&&a.from)return mirrorStartRoomTransition93(a.mode);
 if(a.kind==='lamp'){
  if(m.s.lamps.includes(a.id)&&m.s.lamps.length>1){
   const options=M55_LAMPS.filter(l=>l.id!==a.id&&m.s.lamps.includes(l.id)).map(l=>[l.name,()=>mirrorRest55(l,true)]);
   mirrorPanel55('mirrorWarp55','✦ '+a.name+' · 星灯传送',[...options,['在此休息',()=>mirrorRest55(a,false)]]);
  }else mirrorRest55(a,false);
 }else if(a.kind==='well'){
  m.diveAnim=1;m.diveTarget=a;m.diveMidDone=false;m.diveDir=a.dir||'down';m.echo=null;player.inv=Math.max(player.inv,1.4);
  mirrorSpawnRipple55(a.x,a.y,2.2);sfx('mirror_dive');
 }else if(typeof mirrorInteractExtra88==='function'&&mirrorInteractExtra88(a)){
  // 由镜海圣所模块处理守望者、碑刻与机关交互
 }else if(typeof mirrorInteractAtlantis89==='function'&&mirrorInteractAtlantis89(a)){
  // 由亚特兰蒂斯大圣殿模块处理浑天仪、星潮日晷、管风琴月门与钟灵重战
 }else{
  if(a.kind==='shard1'){
   g30Gain('m5_1');mirrorSay55('逆流银瀑 · 获得心之碎片');
  }else if(a.kind==='mirrorEcho'){
   g30ChangeDust(35);
   if(typeof g30LearnArt==='function')g30LearnArt('mirror_echo');
   const slotIdx=typeof G30!=='undefined'?G30.artSlots.indexOf('mirror_echo'):-1;
   const keyHint=slotIdx>=0&&typeof artKey72==='function'?artKey72(slotIdx):'I / ↑+I';
   if(typeof openDialogue18==='function'){
    openDialogue18({
     speaker:'中央圣坛 · 镜影圣坛',skin:'parchment',
     pages:[
      '沉水镜轮缓缓合拢，一道银蓝月影从你的足下轻盈升起，以一线星丝牵在掌心。',
      '✦ 已习得全章通用主动星技【镜影回溯】（'+keyHint+'）！\n第一按（0 星能）落下带实体重量的「月影分身」（↓+键无损重放）；第二按（1 星能）瞬间回溯，沿连线划出破盾清弹的「银月镜裂斩波」！',
      '试试用它解开圣坛东侧的「双莲压重门」吧——留影压住左莲板，真身踏上右莲板即可启门！'
     ]
    });
   }else mirrorSay55('✦ 已习得主动星技【镜影回溯】（'+keyHint+'）· 0能留影，1能镜裂回溯！',5);
  }else{
   g30ChangeDust(30);
   if(typeof openDialogue18==='function'){
    openDialogue18({
     speaker:'东翼星穹钟庭 · 镇海古碑',skin:'parchment',
     pages:[
      '潮音自深殿回荡至表海——沉水千年的白玉断桥泛起柔和微光，重新浮出镜面。',
      '✦ 表海潮汐拱廊的「白玉长桥」已凝结通行，获赠 +30 ✦ 星屑。'
     ]
    });
   }else mirrorSay55('白玉长桥浮出海面 · +30 ✦',4);
  }
  mirrorSet55(a.kind);mirrorSyncWorldFlags55();burst(a.x,a.y-36,'#fff1b7',22);sfx('harp_awaken');
 }
 mirrorTarget55();
}
for(const id of ['mirrorWarp55','mirrorEnd55']){
 UIManager.register(id,{
  priority:75,back:()=>document.getElementById(id).dispatchEvent(new Event('cancel',{cancelable:true}))
 });
}
UIManager.game(e=>{
 if(e.repeat||!mirrorReady55()||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.code==='KeyR'){mirrorInteract55();return true}
});
mirrorActionEl55.onclick=mirrorInteract55;

function mirrorTick55(dt){
 if(level!==4||!M55||!playing||portraitPaused||tutorialOpen455||window.stardustSettingsPaused)return;
 const m=M55,p=player,view=W/scale,h=H/scale;
 m.t+=dt;m.tide=Math.sin(m.t*.48);
 m.echoCD=Math.max(0,m.echoCD-dt);m.zoneBanner.t=Math.max(0,m.zoneBanner.t-dt);
 if(m.respawnFade92>0)m.respawnFade92=Math.max(0,m.respawnFade92-dt*2.2);
 if(m.sanctumGlow92>0)m.sanctumGlow92=Math.max(0,m.sanctumGlow92-dt*1.1);
 // 顶部宣纸提示条互斥避让 Boss 血条与开局章节大标题，杜绝一切叠字！
 const bossHudActive92=!!(m.a89?.midBoss?.engaged||m.boss?.engaged);
 const g30b92=document.getElementById('g30banner');
 const bannerActive92=!!(g30b92&&parseFloat(getComputedStyle(g30b92).opacity||'0')>.06);
 mirrorNoticeEl55.style.top=bannerActive92?'162px':(bossHudActive92?'114px':'84px');
 if(m.noticeUntil&&time>=m.noticeUntil){m.noticeUntil=0;mirrorNoticeEl55.style.opacity='0'}
 if(m.echo&&(m.echo.life-=dt)<=0)m.echo=null;
 if(m.trail&&(m.trail.life-=dt)<=0)m.trail=null;
 for(const a of m.prisms)a.glow=Math.max(0,a.glow-dt*2);
 for(const a of m.bouncePrisms){a.cool=Math.max(0,a.cool-dt);a.glow=Math.max(0,a.glow-dt*2)}
 mirrorParticles55(dt);
 if(m.depthWalk90?.route93)return mirrorTickRoute93(dt);
 if(m.depthWalk90){
  mirrorTickAtlantis89(dt);
  if(mirrorSample93())mirrorCamera93(false,dt);
  mirrorTarget55();
  return;
 }
 if(m.diveAnim>0){
  // 1.35 秒诗意入水/浮水缓冲过渡：先渐入水幕与上升气泡流，中段在柔和湛蓝水幕后平滑切换海域，再徐徐揭开海底圣殿！
  m.diveAnim=Math.max(0,m.diveAnim-dt/1.35);
  p.vx=0;p.vy=0;
  if(!m.diveMidDone&&m.diveAnim<=.500001){
   const a=m.diveTarget;
   m.diveMidDone=true;mirrorPlace55(a.toX,a.toY);mirrorSpawnRipple55(a.toX,a.toY,2.2);
  }
  if(!m.diveAnim)m.diveTarget=null;
 }
 const x=p.x+p.w/2,y=p.y+p.h;
 // 自动记录最近安全落脚点（排除金缮易碎台与隐形未显台），失足落水时就近返岸而非打回千里之外！
 if(p.on&&!m.diveAnim){
  const safePlat=platforms.find(b=>!b.gone&&!b.kintsugi55&&!b.bossShard55&&x>=b.x+16&&x<=b.x+b.w-16&&Math.abs(y-b.y)<6);
  if(safePlat){m.safeX=Math.max(safePlat.x+24,Math.min(safePlat.x+safePlat.w-24,x));m.safeY=safePlat.y}
 }
 // 表海与海底严格分界：在表海失足落水于 y>545 即刻激起水花并就近返岸（绝不再一头穿模掉进海底背景画里！）
 const fellSurface=!m.boss.engaged&&m.realm!=='under'&&p.y>545;
 const fellUnder=!m.innerSanctum90&&!m.boss.engaged&&m.realm==='under'&&p.y>1760;
 if(p.hp<=0){
  mirrorRespawn55();mirrorTarget55();return;
 }
 if(fellSurface||fellUnder){
  mirrorSpawnRipple55(x,fellSurface?MIRROR_Y55:1660,1.8);sfx('mirror_dive');
  if(!devTools?.invincible&&p.inv<=0){
   p.hp--;hpEl.textContent=growthHpText30();sfx('hurt');
  }
  if(p.hp<=0){mirrorRespawn55();mirrorTarget55();return}
  const rx=typeof m.safeX==='number'?m.safeX:(M55_LAMPS.find(l=>l.id===m.s.lamp)||M55_LAMPS[0]).x;
  const ry=typeof m.safeY==='number'?m.safeY:(M55_LAMPS.find(l=>l.id===m.s.lamp)||M55_LAMPS[0]).y;
  mirrorPlace55(rx,ry,m.roomId93);p.inv=Math.max(p.inv,1.25);mirrorSpawnRipple55(rx,ry,1.3);
  mirrorSay55('✦ 镜波轻托，回到最近的安全踏石',2.0);
  mirrorTarget55();return;
 }
 if(mirrorSample93()){
  const zone=mirrorZoneAt55(x,y);
  if(zone.id!==m.zoneId){
   m.zoneId=zone.id;m.zoneBanner={name:zone.name,sub:zone.sub,t:3.2};
  }
  if(m.roomId93==='sanctuary')mirrorTickHall94(dt,p,x,y);
  if(m.roomId93==='courtyard')mirrorFoot55(dt,x,y);
  if(!m.a89.midBoss.engaged)mirrorTickEnemies55(dt);
  mirrorCamera93(false,dt);mirrorTarget55();return;
 }
 if(!m.innerSanctum90&&!p.on&&p.vy>110&&input('jump')&&p.dash<=0){
  p.vy+=(155-p.vy)*Math.min(1,dt*11);
  if(Math.random()<dt*14)for(const d of [-1,1])burst(x+d*19,y-25,'#c1fcff',1);
 }
 if(!m.innerSanctum90)mirrorTickSanctum88(dt);
 mirrorTickAtlantis89(dt);
 const cx=p.x+p.w/2,feetY=p.y+p.h;
 const zone=mirrorZoneAt55(cx,p.y+p.h/2);
 if(zone.id!==m.zoneId){
  m.zoneId=zone.id;m.zoneBanner={name:zone.name,sub:zone.sub,t:4.2};
  if(!m.s.visited.includes(zone.id)){m.s.visited.push(zone.id);mirrorWrite55()}
 }
 if(m.innerSanctum90){
  cam+=(mirrorInnerCamX90(cx,view)-cam)*(1-Math.exp(-8*dt));
  cam=mirrorInnerCamX90(cam+view*.5,view);
  camY+=(mirrorInnerCamY90(h)-camY)*(1-Math.exp(-5.2*dt));
  mirrorTarget55();
  return;
 }
 mirrorFoot55(dt,cx,feetY);mirrorTwin55(dt,cx,feetY);mirrorTrace55();
 mirrorTickEnemies55(dt);mirrorBossTick55(dt);
 if(p.hp<=0){mirrorRespawn55();return}
 mirrorTarget55();
 // 窄屏只在安全边距内锁定中央；全海拔采用「落脚锚点 + 垂直死区 + 平滑过渡 + 限速跟随」镜头，
 // 彻底根治上层/中层/主海面跳跃时的镜头瞬移与上下乱抖！
 const lock=Math.max(cx-view*.32,Math.min(cx+view*.32,14920));
 const tx=m.boss.engaged?lock-view*.5:cx-view*.46;
 if(typeof m.groundY!=='number')m.groundY=feetY;
 if(p.on){
  // 踏稳台面时柔和收敛锚点到当前落脚高度（消除切台瞬跳）
  m.groundY+=(feetY-m.groundY)*(1-Math.exp(-7.5*dt));
 }else{
  // 空中跳跃死区：向上跳 185px / 向下落 135px 内镜头纹丝不动；只有真正大幅爬升或下坠才平滑跟随边缘
  if(feetY<m.groundY-185)m.groundY=feetY+185;
  else if(feetY>m.groundY+135)m.groundY=feetY-135;
 }
 const ty=mirrorCamTargetY55(m.groundY,h);
 cam+=(Math.max(0,Math.min(Math.max(0,WORLD-view),tx))-cam)*(1-Math.exp(-8*dt));
 const nextCamY=camY+(ty-camY)*(1-Math.exp(-5.2*dt));
 const maxStep=520*dt;
 camY+=Math.max(-maxStep,Math.min(maxStep,nextCamY-camY));
}
function mirrorLineDist55(l,x,y){
 const dx=l.x2-l.x,dy=l.y2-l.y;
 const t=Math.max(0,Math.min(1,((x-l.x)*dx+(y-l.y)*dy)/(dx*dx+dy*dy||1)));
 return Math.hypot(x-l.x-t*dx,y-l.y-t*dy);
}
function mirrorLine55(x,y,u,v,c,w=1){
 g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
}
function mirrorOval55(x,y,w,h,c,stroke=0,rot=0){
 g.beginPath();g.ellipse(x,y,w,h,rot,0,Math.PI*2);
 if(stroke){g.strokeStyle=c;g.lineWidth=stroke;g.stroke()}else{g.fillStyle=c;g.fill()}
}
function mirrorGem55(x,y,r,c){
 g.save();g.translate(x,y);
 poly([[0,-r],[r*.69,0],[0,r],[-r*.69,0]],c);
 poly([[0,-r],[0,r],[-r*.69,0]],'#ffffff85');
 poly([[-r*.69,0],[r*.69,0],[0,r]],'#253c8155');
 mirrorLine55(-r*.69,0,0,-r,'#fffde6',1.6);g.restore();
}
function mirrorBeam55(l,c,w){
 mirrorLine55(l.x,l.y,l.x2,l.y2,c+'38',w*3);
 mirrorLine55(l.x,l.y,l.x2,l.y2,c,w);
 mirrorLine55(l.x,l.y,l.x2,l.y2,'#fffdf4',w*.36);
}
function mirrorAstrolabe55(a){
 const {x,y,color:c}=a;
 mirrorLine55(x,y,x,a.handle,'#edc77e',2);mirrorGem55(x,a.handle,10,c);
 g.save();g.translate(x,y);g.rotate(a.angleIdx*Math.PI/4-a.glow*.45);
 mirrorOval55(0,0,29,29,'#282f50');mirrorOval55(0,0,29,29,'#f7cc78',3);
 for(let i=0;i<16;i++){mirrorLine55(24,0,i%4?29:34,0,'#ffedb4',1.6);g.rotate(Math.PI/8)}
 poly([[-19,0],[-10,-9],[14,-9],[24,0],[14,9],[-10,9]],c);
 poly([[-19,0],[14,-9],[24,0]],'#fff9');poly([[11,-6],[21,0],[11,6]],'#304364');
 g.restore();
}
function mirrorDrawMechanics55(view,h){
 const m=M55,t=m.twin;
 g.save();
 if(cam<6800&&cam+view>2400&&camY<-180){
  for(const l of m.rays){
   mirrorBeam55(l,l.color,4);
   for(let i=0;i<4;i++){
    const u=(m.t*.8+i*.25)%1;
    mirrorGem55(l.x+(l.x2-l.x)*u,l.y+(l.y2-l.y)*u,4,'#fffde4');
   }
   g.drawImage(MC55.pearl,l.x2-24,l.y2-24,48,48);
  }
  for(const a of m.emitters)mirrorGem55(a.x,a.y,24,a.color);
  for(const a of m.prisms)mirrorAstrolabe55(a);
  g.save();g.translate(rose55.x,rose55.y);g.rotate(m.t*.18);
  const done=mirrorFlag55('rainbowSolved');
  g.drawImage(MC55.rose,-66,-66,132,132);
  for(const c of spectrum55){mirrorGem55(0,-32,done?24:13,done?c:'#ffbdd4');g.rotate(2*Math.PI/7)}
  mirrorGem55(0,0,23,'#fff1cf');g.restore();
 }
 for(const a of m.bouncePrisms){
  if(a.x<cam-60||a.x>cam+view+60||a.y<camY-60||a.y>camY+h+60)continue;
  g.save();g.translate(a.x,a.y);
  g.drawImage(MC55.pearl,-42,-42,84,84);
  g.save();g.rotate(a.angle);mirrorGem55(0,0,25+a.glow*9,'#64e1ff');g.restore();
  const v=-34+Math.sin(m.t*4)*4;
  for(const d of [-1,1])mirrorLine55(0,v,d*9,v-8,'#fff3b5',3);
  g.restore();
 }
 // 碎片沿弧线倒流，落定时恢复碰撞。
 for(const b of platforms)if(b.kintsugi55&&b.gone>0&&b.gone<.8){
  const u=b.gone/.8;
  for(let i=0;i<12;i++)mirrorGem55(b.x+b.w*(i+.5)/12+Math.sin(i*4)*70*u,b.y+8+u*(100+40*Math.cos(i)),8*(1-u),'#ffe29a');
 }
 if(!mirrorFlag55('shard1'))g30DrawShard(2180,899+Math.sin(m.t*2)*4,time);
 if(cam<11800&&cam+view>8440&&camY+h>-80){
  if(!mirrorFlag55('twinSolved')){
   for(let i=0;i<4;i++){
    const x=10084+i*8;
    g.fillStyle=i%2?'#83f4ffc0':'#c1dcff99';g.fillRect(x,-60,8,480);
    mirrorLine55(x,-60,x,420,'#ffeeb9',1);
   }
   for(let i=0;i<6;i++)mirrorGem55(10100,i*76-10,24,'#acdeff');
  }
  for(const d of [-1,1]){
   const sx=10100+d*500,bx=10100+d*910,c=t.rightBell?'#ffe393':'#a4faff';
   mirrorOval55(sx,263,57,9,'#b5eeff',2);
   mirrorOval55(sx,263,50*t.sealGlow,7,'#ffe896');
   mirrorLine55(bx,96,bx,125,c,2);
   poly([[bx,118],[bx+13,130],[bx+16,148],[bx+23,156],[bx-23,156],[bx-16,148],[bx-13,130]],c);
   mirrorGem55(bx,160,8,'#fff0b5');
  }
  if(t.active){
   // 双面镜厅星光倒影分身（无 g.filter，靠极光光环 + 晶蓝叠光呈现清晰唯美的星影质感）
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.52+.18*Math.sin(m.t*4);
   g.drawImage(MC55.aurora,t.tx-48,t.ty-28,96,96);g.restore();
   g.save();g.translate(20200,0);g.scale(-1,1);
   g.globalAlpha=.76;g.globalCompositeOperation='lighter';
   hero28Draw(player);hero28Slash(player);g.restore();
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.45;
   mirrorOval55(t.tx,t.ty+18,22,30,'#9cf6ff',1.8);g.restore();
  }
 }
 if(m.trail){
  const l=m.trail;g.globalAlpha=l.life/.32;
  spectrum55.forEach((c,i)=>mirrorLine55(l.x,l.y+i*3,l.x2,l.y2+i*3,c,2));
 }
 g.restore();
}

const prisms95=[[21890,1255],[22205,1120]],shrine95=[22520,1175];
const hallSites95=[
 {kind:'listen95',x:23330,y:1520,name:'聆听星律晶柱 · 四音示范'},
 ...prisms95.map(([x,y],i)=>({kind:'turn95',i,x,y,strike:true,name:'旋转星辉棱镜'})),
 {kind:'chest95',x:22520,y:1179,name:'开启镜廊秘藏晶匣'}
].map(a=>({...a,site95:true,repeatable88:true}));
const bellSite95={kind:'bell95',site95:true,strike:true,x:5040,y:945,name:'鸣响潮汐回音钟'};
function mirrorSites95(){
 if(M55.roomId93==='courtyard')return mirrorFlag55('oceanBell95')?[]:[bellSite95];
 return hallSites95.filter(a=>a.kind==='listen95'||(a.strike?!mirrorFlag55('galleryPrism95'):
  mirrorFlag55('galleryPrism95')&&!mirrorFlag55('galleryChest95')));
}
function mirrorUse95(a){
 if(a.kind==='listen95'){
  const hall=M55.a89;
  if(!mirrorFlag55('organSolved89')){hall.progress95=0;hall.organLit.fill(false)}
  hall.pianoCD.fill(0);hall.demo95={index:0,wait:0};return;
 }
 if(a.kind==='turn95'){
  const r=M55.angles95;
  r[a.i]=(r[a.i]+1)%4;sfx('prism_turn');burst(a.x,a.y,'#ffedac',12);
  if(r[0]===1&&r[1]===2){
   mirrorSet55('galleryPrism95');mirrorBridge95();
   burst(22520,1175,'#ffefb8',40);mirrorSay55('星光入龛 · 沿晶桥前往东侧秘藏');
  }
  return;
 }
 if(a.kind==='bell95'){
  mirrorSet55('oceanBell95');mirrorBridge95();G30.breadShield80=1;g30Save();
  organSound95(4);mirrorSay55('潮汐回响 · 星桥凝结，生命回满并获得金心');
 }else{
  mirrorSet55('galleryChest95');g30ChangeDust(50);g30EnGain(g30EnMax);sfx('collect');
  mirrorSay55('镜廊秘藏 · +50 ✦ · 生命与星能回满');
 }
 player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
 burst(a.x,a.y-32,'#fff0b2',36);
 for(const r of [12,40,68])hitRings.push({x:a.x,y:a.y-32,r,life:.85,max:.85,color:'#8beaff'});
}
