// Preview12: separate reclaiming a workshop from deliberately engaging its drive.
// The tool is an actual removable regulator on the western maintenance bench.
const forgeDrivePoint12={x:10050,y:610};
const forgeRegulatorPoint12={x:2350,y:1390,room:9};
const forgeRegulatorGate12={id:'drive-inspection12',x:10260,y:610,w:290,h:42,gate:'inspection12',inspection12:true};
// 预览78：双闸收束开局 —— 中央炉通电前封闭 [0→8] 与 [10→18] 两道下层检修竖井，防止开局误坠下层；旧档已在下层时自动放行绝不困人。
const forgeAct2Gates78=[
 {id:'act2-gate-0',x:1160,y:610,w:290,h:42,gate:'act2Open78',inspection12:true,powerHatch78:true},
 {id:'act2-gate-10',x:4860,y:1390,w:290,h:42,gate:'act2Open78',inspection12:true,powerHatch78:true},
];
function forgeAct2HatchOpen78(){
 if(forge460.power)return true;
 if(typeof player==='object'&&player&&player.y+player.h>1420)return true;
 if([8,16,17,18,19,20,24,25,26,27,28,29,30,31].includes(forge460.checkpoint))return true;
 return false;
}
for(const id of [9])if(!forgeLampIds460.includes(id))forgeLampIds460.push(id);
forgeNotes460[9]=['交接台上的调节器','冷却总阀缺少调压芯。工匠把最后一只校准好的调节器留在街口工作台：先取下它，再沿塔底检修站、冷凝长廊前往泵房。工具不会消耗。'];
const forgeFreshBase12=forgeFresh460;
forgeFresh460=()=>({...forgeFreshBase12(),route12:1,regulator12:false,inspection12:false});
const forgeLoadBase12=forgeLoad460;
forgeLoad460=function(){
 const s=forgeLoadBase12();if(!s)return null;let raw=null;
 try{raw=JSON.parse(localStorage.getItem(FORGE460_KEY));}catch{}
 // Completed earlier cooling runs remain complete; a fresh start gains nothing.
 const legacy=raw?.route12!==1;
 s.route12=1;s.regulator12=raw?.regulator12===true||legacy&&!!(s.coolClear09||s.wheel||s.power||raw?.run09==='escape');
 s.inspection12=!!(s.chain&&s.regulator12);return s;
};
forgeCommission09=function(){
 forge460.inspection12=!!(forge460.chain&&forge460.regulator12);
 forge460.act2Open78=forgeAct2HatchOpen78();
 forge460.commission09=!!(forge460.power&&forge460.chain&&forge460.wheel&&forge460.driveClear09&&forge460.coolClear09);
 forge460.terrace09=!!(forge460.guard&&forge460.commission09);
};
const forgeSyncBase12=forgeSync460;
forgeSync460=function(){
 const prevMap=new Map(forgeDoors460.map(d=>[d.id,d]));
 forgeCommission09();forgeSyncBase12();
 const open=forge460.inspection12,previous=prevMap.get(forgeRegulatorGate12.id);
 forgeDoors460.push({...forgeRegulatorGate12,progress:previous?previous.progress:open?1:0,target:open?1:0});
 const act2Open=forgeAct2HatchOpen78();
 for(const g78 of forgeAct2Gates78){
  const prev78=prevMap.get(g78.id);
  forgeDoors460.push({...g78,progress:prev78?prev78.progress:act2Open?1:0,target:act2Open?1:0});
 }
 forgeApplyDoors460();
};
const forgePassageBase12=forgePassageOpen05;
forgePassageOpen05=function(e){
 if(e.vertical&&e.a===5&&e.b===13&&!forge460.inspection12)return false;
 if(e.vertical&&((e.a===0&&e.b===8)||(e.a===10&&e.b===18))&&!forgeAct2HatchOpen78())return false;
 return forgePassageBase12(e);
};
function forgeCanStartEscape12(){return !!(forge460.driveClear09&&forge460.chain&&forge460.regulator12);}
function forgeStageHint12(){
 return !forge460.driveClear09?'先夺回上层传动总室。':!forge460.chain?'传动尚未咬合：到传动总室地面的控制台按 R。':'总阀缺少调压芯：工匠街工作台上有调节器；取下后沿冷凝长廊返回。';
}
const forgeStartBase12=forgeStart09;
forgeStart09=function(kind){
 if(kind==='escape'&&!forgeCanStartEscape12()){forgeSay460(forgeStageHint12(),7);return false;}
 const before=forgeRun09;forgeStartBase12(kind);
 if(!before&&forgeRun09?.kind==='combat')forgeRun09.arrivals12=[];
 return !!forgeRun09;
};
const forgeFinishBase12=forgeFinish09;
forgeFinish09=function(){
 const a=forgeRun09;if(a?.kind!=='combat')return forgeFinishBase12();
 forge460.driveClear09=true;forgeRun09=null;forgeRetryPanel09.hidden=true;
 enemies=enemies.filter(e=>!e.main09);enemyShots=[];shots=[];
 forgeEliteBursts10=[];for(const b of platforms)if(b.route09)b.gone=false;
 forgeSync460();forgeSave460();forgeSound06('latch',.055);
 forgeSay460(forge460.chain?'传动总室已经安全 · 可在西侧星灯休息。':'总室已夺回 · 地面控制台亮起，按 R 亲手合上传动。',7);
};

// Use the actual catwalks so airborne arrivals stay clear of solid geometry.
function forgeSpawnPortals12(type,preferred){
 const high=type==='archer'||type==='drone';
 const alternatives=high?platforms.filter(b=>b.room===5&&b.kind==='catwalk').flatMap(b=>[.33,.68].map(t=>({
  x:b.x+b.w*t,f:b.y-(type==='drone'?90:0)
 }))):(type==='overseer'?[9380,9530,9820]:[9370,9530,9740,10190,10355]).map(x=>({x,f:610}));
 const points=[preferred,...alternatives],unique=[];
 for(const p of points){
  if(p.x<9355||p.x>10400||unique.some(o=>o.x===p.x&&o.f===p.f))continue;
  const deck=p.f+(type==='drone'?90:0);
  if(platforms.some(b=>!b.gone&&(!high||b.room===5&&b.kind==='catwalk')&&
    p.x>b.x+18&&p.x<b.x+b.w-18&&Math.abs(b.y-deck)<3))unique.push({...p,y:p.f-29});
 }
 return unique;
}
function forgeChooseSpawn12(type,preferred,ignore){
 const px=player.x+player.w/2,py=player.y+player.h/2;
 const occupied=enemies.filter(e=>e!==ignore&&e.main09&&e.alive)
  .concat(forgeRun09.arrivals12.filter(w=>w!==ignore));
 const points=forgeSpawnPortals12(type,preferred).map(p=>({...p,distance:Math.hypot(px-p.x,py-p.y-14)}));
 const clear=points.filter(p=>p.distance>=155&&!occupied.some(e=>Math.hypot(p.x-e.x,p.y-e.y)<70));
 const visible=p=>p.x>=cam+24&&p.x<=cam+W/scale-24&&p.y>=forgeCamera460+12&&p.y<forgeCamera460+H/scale-12;
 const inView=clear.filter(visible),choices=inView.length?inView:clear;
 return choices.find(p=>p.x===preferred.x&&p.f===preferred.f)||choices.sort((a,b)=>a.distance-b.distance)[0];
}
function forgeQueueArrival12(a,i,wave){
 const [dx,type,hp,f]=wave[i],preferred={x:9000+dx,f};
 const point=forgeChooseSpawn12(type,preferred);if(!point)return false;
 a.arrivals12.push({i,type,hp,preferred,...point,wait:.8,maxWait:.8});return true;
}
function forgeArrivalHold12(e,dt){
 if(!(e.arrival12>0))return false;
 e.arrival12=Math.max(0,e.arrival12-Math.max(0,dt));
 if(e.ai09){e.ai09.state='recover';e.ai09.timer=.42;e.ai09.cool=Math.max(e.ai09.cool,1.1);e.ai09.memory=0;}
 // 预览79：绝不在入场罩结束时把已刷出的怪瞬移去别处（也避免把重锤车间围攻怪误传去 5 号房）；
 // 若玩家贴脸蹲守，仅给玩家短暂防蹭无敌，怪物牢牢锚定在原预警位置迎战。
 if(e.arrival12===0&&Math.hypot(player.x+player.w/2-e.x,player.y+player.h/2-e.y-14)<72){
  player.inv=Math.max(player.inv,.42);
 }
 return true;
}
const forgeTickBase12=forgeTick09;
forgeTick09=function(dt){
 const a=forgeRun09;if(a?.kind!=='combat')return forgeTickBase12(dt);if(a.failed)return;
 dt=Math.max(0,Math.min(.1,dt));a.clock+=dt;
 const wave=forgeFightWaves09[a.wave];if(!wave)return;
 a.arrivals12??=[];
 if(a.pending>0){a.pending=Math.max(0,a.pending-dt);return;}
 for(const warning of [...a.arrivals12]){
  warning.wait=Math.max(0,warning.wait-dt);if(warning.wait>0)continue;
  // 预览79：预警框一旦落点即彻底锁定坐标，绝不在实体化那一帧重新选点换位！
  const e=forgeNewEnemy09(5,warning.x-9000,warning.type,warning.hp,warning.y);
  e.main09=true;e.arrival12=.55;e.ai09.cool=1.1;e.home09={left:9344,right:10410};e.spawn10={x:e.x,y:e.y};
  enemies.push(e);a.spawned.push(warning.i);a.arrivals12=a.arrivals12.filter(w=>w!==warning);
  burst(e.x,e.y+12,'#ffd894',8);
 }
 let occupied=enemies.filter(e=>e.main09&&e.alive).length+a.arrivals12.length;
 for(let i=0;i<wave.length&&occupied<3;i++)if(!a.spawned.includes(i)&&!a.arrivals12.some(w=>w.i===i)){
  if(forgeQueueArrival12(a,i,wave))occupied++;
 }
 if(a.spawned.length===wave.length&&!a.arrivals12.length&&!enemies.some(e=>e.main09&&e.alive)){
  a.wave++;a.spawned=[];a.pending=1.8;
  if(a.wave===forgeFightWaves09.length){forgeFinish09();return;}
  forgeSound06('latch',.045);
 }
};

const forgeInitBase12=forgeInit460;
forgeInit460=function(){
 forgeInitBase12();
 // A quiet workshop is a deliberate recovery interval, with an existing
// useful flask collectible and a new floor-level tool. No combat auto-start.
 enemies=enemies.filter(e=>e.room!==9);
 forgeVents460=forgeVents460.filter(v=>v.room!==9);
 forgeCommission09();forgeSync460();
};
forgeLabels460.drive12='传动总轴 · 合上离合器';
forgeLabels460.driveInfo12='传动总轴 · 已接通';
forgeLabels460.regulator12='工作台 · 取下压力调节器';
forgeLabels460.regulatorInfo12='工作台 · 检查调节器';
forgeLabels460.stageHint12='总阀 · 检查安全联锁';
const forgeAfterBase12=forgeAfter460;
forgeAfter460=function(){
 forgeAfterBase12();if(forgeRun09)return;
 // The inherited high, floating device candidate is deliberately replaced.
 if(forgeTarget460?.kind==='chain')forgeTarget460=null;
 if(forge460.driveClear09&&forgeNear460(forgeDrivePoint12.x,forgeDrivePoint12.y,82))forgeTarget460={kind:forge460.chain?'driveInfo12':'drive12',id:5};
 if(forgeNear460(forgeRegulatorPoint12.x,forgeRegulatorPoint12.y,82))forgeTarget460={kind:forge460.regulator12?'regulatorInfo12':'regulator12',id:9};
 if(forgeTarget460?.kind==='surge09'&&!forgeCanStartEscape12())forgeTarget460={kind:'stageHint12',id:21};
 forgeUi460();
};
const forgeInteractBase12=forgeInteract460;
forgeInteract460=function(){
 if(level!==2||!playing||tutorialOpen455||window.stardustSettingsPaused||portraitPaused||bagOpen459||forgeRun09)return;
 const kind=forgeTarget460?.kind;
 if(kind==='drive12'){
  if(!forge460.driveClear09||forge460.chain)return;
  forge460.chain=true;forgeSync460();forgeSave460();forgeSound06('latch',.075);
  burst(forgeDrivePoint12.x,forgeDrivePoint12.y-55,'#f1d7a1',22);
  forgeSay460(forge460.regulator12?'离合器已咬合 · 携带调节器沿下层回路前往冷却总阀。':'离合器已咬合 · 工匠街的调节器能修复总阀，向西返回塔底再进入工作街。',8);
  window.dispatchEvent(new CustomEvent('forge-drive-engaged12',{detail:{chapter:2,source:'player',point:{...forgeDrivePoint12}}}));
  forgeUi460();return;
 }
 if(kind==='regulator12'){
  forge460.regulator12=true;if(!forge460.notes.includes(9))forge460.notes.push(9);
  forgeSync460();forgeSave460();forgeSound06('latch',.055);
  forgeSay460('取下压力调节器 · 工匠的校准刻度仍在。工具已保留；沿塔底 → 冷凝长廊 → 总阀。星灯可休息。',8);
  forgeUi460();return;
 }
 if(kind==='regulatorInfo12'){forgeSay460('压力调节器已随身携带，不会消耗。它让总阀能够在受控压力下安全开启。',6);return;}
 if(kind==='driveInfo12'){forgeSay460(forge460.regulator12?'传动稳定。冷却总阀在下层，开启前可以在检修站休息。':'传动稳定；还缺总阀的调压芯。工匠街工作台留有一只可取用的调节器。',7);return;}
 if(kind==='stageHint12'){forgeSay460(forgeStageHint12(),7);return;}
 forgeInteractBase12();
};
document.getElementById('forgeAction460').onclick=()=>forgeInteract460();
const forgeGoalBase12=forgeGoal460;
forgeGoal460=function(){
 if(forgeRun09)return forgeGoalBase12();
 if(!forge460.driveClear09)return '接通传动 · 进入上层传动总室，夺回主轴。工匠街的工具可提前取用。';
 if(!forge460.chain)return '总室已安全 · 在地面亮起的控制台按 R，合上传动。';
 if(!forge460.regulator12)return '修复冷却 · 西侧工匠街取调节器；再沿塔底的蓝绿管线前往总阀。';
 if(!forge460.coolClear09)return '修复冷却 · 调节器已备妥，在下层总阀按 R 开始泄压。';
 return forgeGoalBase12();
};
const forgeMapBase12=forgeShowMap460;
forgeShowMap460=function(open,travel=false){
 forgeMapBase12(open,travel);if(!open||!forgeMap460)return;
 const done=forge460.regulator12,x=153,y=146;
 forgeMapSvg06.insertAdjacentHTML('beforeend',`<g data-route12="regulator" role="img" aria-label="工匠街：压力调节器${done?'已取得':''}"><rect x="${x+6}" y="${y+46}" width="110" height="27" rx="6" fill="#25383f" stroke="${done?'#91bfb0':'#e0b570'}"/><path d="M${x+16} ${y+58}h12m-6-6v12m-6-3h12" stroke="${done?'#91bfb0':'#efca88'}" stroke-width="2"/><text x="${x+70}" y="${y+64}" text-anchor="middle" font-size="10" fill="#f2dfba">调节器 ${done?'✓':'· 工作台'}</text></g>`);
 document.getElementById('forgeStates460').textContent+='　'+(done?'✓':'○')+' 调节器　'+(forge460.chain?'✓':'○')+' 手动传动';
 const notes=document.getElementById('forgeNotes460');if(notes)notes.innerHTML=notes.innerHTML.replace(/工厂铭文 (\d+)\/8/g,'工厂铭文 $1/'+Object.keys(forgeNotes460).length);
 document.getElementById('forgeGoal460').textContent=forgeGoal460();
};

// Root renderer supplies the cabinet/control housing; the actor feedback stays
// here so the warning always agrees with the actual chosen arrival location.
function forgeDrawArrivals12(visible){
 const a=forgeRun09;if(a?.kind!=='combat')return;
 for(const w of a.arrivals12||[])if(visible(w.x-50,w.y-40,100,100)){
  const prog=1-Math.max(0,w.wait)/(w.maxWait||.8),pad=24+Math.max(0,1-prog)*10;
  g.save();
  const rg=g.createRadialGradient(w.x,w.y+12,4,w.x,w.y+12,42);
  rg.addColorStop(0,`rgba(255,222,148,${(.18+prog*.24).toFixed(2)})`);rg.addColorStop(1,'rgba(255,190,100,0)');
  g.fillStyle=rg;g.beginPath();g.arc(w.x,w.y+12,42,0,Math.PI*2);g.fill();
  g.globalAlpha=.55+prog*.4;
  forgeLine460([[w.x-pad,w.f],[w.x+pad,w.f]],'#ffd894',3.5);
  forgeLine460([[w.x-pad,w.y-12],[w.x-pad,w.f-5],[w.x+pad,w.f-5],[w.x+pad,w.y-12]],'#e8c48a',2);
  g.fillStyle='#ffe6b0';g.beginPath();g.arc(w.x,w.y+12,3+prog*3,0,Math.PI*2);g.fill();
  g.restore();
 }
}
const forgeDrawEnemyBase12=forgeDrawEnemy10;
forgeDrawEnemy10=function(e){
 if(!(e.arrival12>0))return forgeDrawEnemyBase12(e);
 g.save();g.globalAlpha=.38;forgeDrawEnemyBase12(e);g.globalAlpha=.85;
 forgeLine460([[e.x-33,e.y-15],[e.x-33,e.y+36],[e.x+33,e.y+36],[e.x+33,e.y-15]],'#f0d39d',2);
 forgeLine460([[e.x-18,e.y-17],[e.x+18,e.y-17]],'#f8e8c0',3);g.restore();
};

