// The checkpoint and the awakening threshold share the same room and camera.
const forgeWardenTrigger20 = forgeWardenRoom17.x + 795;
const forgeWakeEase20 = value => {
 const t = Math.max(0, Math.min(1, value));
 return t * t * (3 - 2 * t);
};

function forgeWardenCanWake20() {
 return level === 2 && mobile05CanAct() && !forgeWarden17 && !forgeRun09 &&
  !forge460.wardenDown17 && forgeBossReady14();
}

function forgeWardenPose20(fight) {
 if (fight.move !== 'hammer' || fight.stage !== 'warn') return {x:fight.x, y:fight.floor};
 const windup = Math.sin(Math.min(1, fight.clock / fight.duration) * Math.PI / 2);
 return {
  x:fight.origin + (fight.landing - fight.origin) * windup,
  y:fight.floor - 83 * windup,
 };
}

function forgeWardenArenaTick20(fight) {
 if (fight.stage !== 'wake') return;
 const rise = forgeWakeEase20(fight.clock / .94);
 const height = 680 * rise;
 for (const wall of fight.walls) {
  wall.y = fight.floor - height;
  wall.h = height;
  wall.gone = height < 1;
 }
 fight.roof.gone = rise < 1;
 const deck = 1 - forgeWakeEase20((fight.clock-.09)/.46);
 for (const {tile,width} of fight.retracted20) {
  tile.w=Math.max(1, width*deck);
  tile.gone=deck<=.05;
 }
 if (!fight.fullyRaised20 && rise === 1) {
  fight.fullyRaised20 = true;
  forgeSound06('latch', .10);
  shake = Math.max(shake, 4);
 }
 if (!fight.coreLit20 && fight.clock >= 1.14) {
  fight.coreLit20 = true;
  forgeSound06('steam', .09);
  burst(fight.x, fight.floor - 104, '#ffc984', 25);
 }
}

function drawWardenWake20(fight) {
 const light = forgeWakeEase20((fight.clock - .46) / 1.36);
 forgeGlowArt04(fight.x, fight.floor - 104, 190, '#ee984766', light);
 if (fight.clock >= .55) return;
 for (const {tile} of fight.retracted20) {
  const x = tile.x + tile.w - 12;
  forgeDiscArt12(x, tile.y + 9, 4, '#ffb779');
  forgeGlowArt04(x, tile.y + 9, 20, '#ffaa6655', 1 - fight.clock);
 }
}

function forgeWardenContact20(fight) {
 if (['wake','open','shift'].includes(fight.stage) || player.inv > 0 ||
     fight.move === 'arc' || (fight.move === 'sweep' && fight.stage === 'strike')) return;
 const {x, y} = forgeWardenPose20(fight);
 const body = {x:x-60, y:y-157, w:120, h:101};
 const head = {x:x-30, y:y-207, w:60, h:50};
 const legs = {x:x-63, y:y-56, w:126, h:55};
 if (![body, head, legs].some(part => overlap(player, part))) return;
 hurt();
 if (forgeWarden17 !== fight) return;
 const from = Math.sign(player.x + player.w/2 - x) || -fight.face;
 Object.assign(player, {dash:0, vx:from*320, vy:-270, on:false});
}

const sentryRelays20 = [
 {...forgePoint460(23, 465), name:'西哨'},
 {...forgePoint460(23, 1725), name:'东哨'},
];
const sentryCount20 = () => Number(!!(forge460.sentryRelays20 & 1)) + Number(!!(forge460.sentryRelays20 & 2));

function sentryStatus20(index) {
 if (forge460.sentryRelays20 & (1 << index)) return '已接通';
 if (!forge460.power) return '等待中央炉供能';
 return enemies.some(e=>e.emberGuard&&e.sentryIndex20===index&&e.alive) ? '等待本侧哨兵停机' : '可以接通';
}

const forgeInitBefore20 = forgeInit460;
forgeInit460 = function () {
 forgeInitBefore20();
 forge460.sentryRelays20 ??= forge460.guard ? 3 : 0;
 enemies.filter(e=>e.emberGuard).sort((a,b)=>a.x-b.x).forEach((e,index)=>{
  e.sentryIndex20=index;
  if (forge460.sentryRelays20 & (1 << index)) e.alive=false;
 });
};

const forgeAfterBefore20 = forgeAfter460;
forgeAfter460 = function () {
 forgeAfterBefore20();
 const center = player.x + player.w/2;
 const fight = forgeWarden17;
 if (fight) {
  if (fight.stage==='wake' && (center < forgeWardenLeft17 || center >= forgeWardenRight17 ||
     player.y+player.h <= fight.floor-680)) {
   forgeWardenReset17();
   forgeSay460('警戒区已清空 · 阿格尼斯重新休眠');
  } else forgeWardenContact20(fight);
 } else if (forgeWardenCanWake20() && center >= forgeWardenTrigger20 && center < forgeWardenRight17 &&
     player.y + player.h >= forgeWardenFloor17-440 && player.y + player.h <= forgeWardenFloor17+5) {
  forgeWardenStartFight17();
 }
 if (!forgeRun09 && !forgeWarden17) {
  const index = sentryRelays20.findIndex(relay=>forgeNear460(relay.x,relay.y,73));
  if (index >= 0) {
   const status = sentryStatus20(index);
   const action = status === '可以接通' ? '接通联锁台' : status;
   forgeTarget460 = {kind:'sentryRelay20', index, label:sentryRelays20[index].name+' · '+action};
  }
 }
 forgeUi460();
};

const forgeInteractBefore20 = forgeInteract460;
forgeInteract460 = function () {
 if (forgeTarget460?.kind !== 'sentryRelay20') return forgeInteractBefore20();
 if (level!==2 || !mobile05CanAct() || forgeMap460) return;
 const index = forgeTarget460.index;
 const relay = sentryRelays20[index];
 if (!forgeNear460(relay.x,relay.y,73)) return;
 const status = sentryStatus20(index);
 if (status !== '可以接通') {
  forgeSay460(relay.name+' · '+status);
  return;
 }
 forge460.sentryRelays20 |= 1 << index;
 forge460.guard = forge460.sentryRelays20 === 3;
 forgeSync460();
 forgeSound06('latch', .08);
 burst(relay.x, relay.y-50, '#a8ecd0', 13);
 forgeSave460();
 const both = forgeBossReady14() ? '炉心机庭已放行' : '炉心机庭还需西线联锁回执';
 forgeSay460(forge460.guard ? '双哨联锁 2/2 · '+both : relay.name+'已接通 · 双哨联锁 1/2', 5);
};

const forgeGoalBefore20 = forgeGoal460;
forgeGoal460 = function () {
 if (forge460.power && forge460.westInterlock14 && !forge460.guard)
  return '双哨联锁 '+sentryCount20()+'/2 · 击败两侧的哨兵，再分别接通两座联锁台。';
 return forgeGoalBefore20();
};

function drawSentryRelays20(visible) {
 for (const [index, relay] of sentryRelays20.entries()) {
  const {x,y,name} = relay;
  if (!visible(x-78,y-115,156,120)) continue;
  const state = sentryStatus20(index);
  const color = state === '已接通' ? '#abecd2' : state === '可以接通' ? '#ffcb82' : '#b57d6b';
  forgePlate460(x-24,y-63,48,63,'#203946',7);
  forgePlate460(x-15,y-53,30,27,'#101f2a',4);
  forgeLine460([[x-4,y-12],[x-4,y-28],[x+9,y-(state==='已接通'?17:33)]],color,4);
  forgeDiscArt12(x,y-41,5,color);
  if (state==='可以接通') forgeGlowArt04(x,y-41,39,'#ffc57255');
  forgeNameplate12(x,y-86,name+'联锁台','',color);
 }
 for(const e of enemies) {
  if(!e.emberGuard||!e.alive||!visible(e.x-14,e.y-51,28,55))continue;
  poly([[e.x,e.y-49],[e.x+6,e.y-42],[e.x,e.y-35],[e.x-6,e.y-42]],'#ffc783');
 }
}

const forgeDrawDoorBefore20 = forgeDrawDoor460;
forgeDrawDoor460 = function (door, progress) {
 if (!(door.routeSeal09 && door.id==='east' && forgeRun09?.kind==='combat')) {
  return forgeDrawDoorBefore20(door,progress);
 }
 // The projected seal occupies the existing collider without hiding background machinery.
 const {x,y,w,h} = door;
 const cx = x+w/2;
 forgePlate460(x,y,w,h,'#ffad6416',3);
 forgeLine460([[cx,y+12],[cx,y+h-12]],'#ffc390bc',3);
 for(let yy=y+30;yy<y+h-24;yy+=54) {
  forgeLine460([[x+4,yy],[x+w-4,yy+8]],'#ffcb8c99',2);
 }
 for(const yy of [y+4,y+h-13]) {
  forgePlate460(x-8,yy,w+16,12,'#304753',5);
  forgeDiscArt12(cx,yy+5,4,'#ffbf7c');
 }
};

const forgeFeedbackBefore20 = forgeDrawCombatFeedback05;
forgeDrawCombatFeedback05 = function (visible) {
 forgeFeedbackBefore20(visible);
 if (level!==2) return;
 drawSentryRelays20(visible);
 const x = forgeWardenTrigger20, y = forgeWardenFloor17;
 if (!forgeWarden17 && !forge460.wardenDown17 && forgeBossReady14() && visible(x-30,y-52,60,55)) {
  forgePlate460(x-29,y-3,58,5,'#daa466',2);
  for (const dx of [-20,-4,12]) forgeLine460([[x+dx,y-9],[x+dx+8,y-3]],'#ffe2a2',3);
 }
 for (const e of enemies) if (e.elite10 && e.alive && e.ai09?.state==='windup') {
  const a=e.ai09, foot=e.y+29;
  if (a.eliteMove20==='charge') {
   const end=Math.max(9210,Math.min(10578,e.x+(Math.sign(a.lockX-e.x)||1)*235));
   forgeLine460([[e.x,foot-5],[end,foot-5]],'#ffbc68d4',4);
   poly([[end,foot-10],[end,foot-2],[end-Math.sign(end-e.x)*9,foot-6]],'#ffe1a2');
  } else {
   for (const offset of eliteJets20(e)) forgePlate460(e.x+offset-42,foot-6,84,6,'#edaf6c88',3);
  }
 }
};

function eliteJets20(e) {
 const dir = Math.sign(e.ai09.lockX-e.x)||1;
 const pattern = e.ai09.eliteMove20==='double' ? [90,-90,190,-190] : [85,177,269];
 return pattern.map(x=>x*dir).filter(dx=>e.x+dx>=9222&&e.x+dx<=10548);
}

const forgeEliteResolveBefore20 = forgeEliteResolve10;
forgeEliteResolve10 = function (e,p) {
 if (!e.main09 || forgeRun09?.kind!=='combat') return forgeEliteResolveBefore20(e,p);
 const a=e.ai09, dir=Math.sign(a.lockX-e.x)||1;
 if (a.eliteMove20==='charge') {
  Object.assign(a,{state:'rush',dir,timer:.57,cool:1.35,follow10:e.hp<=e.maxHp10/2?.67:0});
 } else {
  eliteJets20(e).forEach((dx,index)=>{
   forgeEliteBursts10.push({owner:e,x:e.x+dx,y:e.y+29,wait:.12+index*.22,life:.25,hit:false});
  });
  Object.assign(a,{state:'recover',timer:1.06,cool:1.75});
 }
 forgeSound06('latch',.08);
 shake=Math.max(shake,3);
};

const forgeEnemyStepBefore20 = forgeEnemyStep09;
forgeEnemyStep09 = function (e,p,dt) {
 const state=e.ai09?.state;
 forgeEnemyStepBefore20(e,p,dt);
 if (!e.elite10 || state==='windup' || e.ai09?.state!=='windup') return;
 const a=e.ai09;
 const hot=e.hp<=e.maxHp10/2;
 a.eliteMove20=hot ? ['double','charge','jets'][a.serial%3] : ['jets','charge'][a.serial%2];
 a.timer = hot ? .76 : .92;
 forgeSound06('steam', .045);
};

function openKeeper20() {
 openDialogue18('守炉人 · 阿岑', [
  '炉城停了很久，铜管和回水管却还通向它们原来照料的地方。先去转转吧。要是走到同一扇门两次，回来问我，我给你指一段路。',
 ]);
 if (dialogue18.hidden) return;
 skipDialogue18.hidden=false;
 skipDialogue18.textContent='向阿岑问路';
 nextDialogue18.textContent='我先自己看看';
}

const closeDialogueBefore20 = closeDialogue18;
closeDialogue18 = function () {
 skipDialogue18.textContent='结束';
 closeDialogueBefore20();
};
skipDialogue18.onclick = () => {
 if (skipDialogue18.textContent!=='向阿岑问路') return closeDialogue18();
 dialoguePages18=[keeperHint18(forge460)];
 dialogueIndex18=0;
 showDialoguePage18();
 skipDialogue18.textContent='结束';
 nextDialogue18.focus();
};

// A single stack for gameplay text keeps the interaction button clear of toasts.
const prompts20 = document.createElement('div');
prompts20.id='prompts20';
const forgeAreaText20 = document.createElement('div');
forgeAreaText20.id='forgeAreaText20';
const forgeNoticeText20 = document.getElementById('forgeNotice460');
const forgeActionText20 = document.getElementById('forgeAction460');
prompts20.append(forgeAreaText20, forestGuide, moonToast, forestNotice, forgeNoticeText20,
 moonInteract, forestAction, forgeActionText20);
document.body.appendChild(prompts20);

const style20 = document.createElement('style');
style20.textContent = `
 html body #prompts20 {position:fixed;z-index:23;left:50%;top:calc(clamp(85px,12dvh,112px) + env(safe-area-inset-top));
  transform:translateX(-50%);width:min(538px,72vw);display:grid;justify-items:center;gap:6px;pointer-events:none}
 html body #prompts20 > :is(#forgeAreaText20,#forestGuide447,#moonToast,#forestNotice,#forgeNotice460,#moonInteract,#forestAction,#forgeAction460) {
  position:static!important;inset:auto!important;transform:none!important;
  max-width:100%!important;height:auto!important;align-self:center;order:0!important;box-sizing:border-box}
 html body #prompts20 > button {pointer-events:auto;text-align:center;width:max-content;white-space:normal;touch-action:manipulation;
  padding:7px 13px!important;font-size:13px!important}
 html body #prompts20 #forgeAction460 {color:#fff0d4;background:#233945f5;border:1px solid #bc9e70;border-radius:9px;font:650 13px/1.4 system-ui}
 html body #prompts20 #forgeAreaText20 {color:#f4d8b2;background:#14232eed;border:1px solid #ac8d615d;
  border-radius:8px;font:600 13px/1.4 system-ui;padding:6px 13px;text-align:center}
 html body #prompts20 #forestNotice:not(.shown),html body #prompts20 #moonToast:not(.shown),
 html body #prompts20 > [hidden], html body #prompts20 #forgeNotice460:empty {display:none!important}
 html body #prompts20 :is(#moonToast,#forestNotice,#forgeNotice460) {padding:7px 13px!important;font:600 14px/1.5 system-ui!important;
  text-align:center;overflow-wrap:anywhere}
 html body #prompts20 #moonToast {margin:0}
 html body #prompts20 #forestGuide447 {min-height:0}
 html body.mobile-ui05 #mobileNotice05,html body #moonChapterTag {display:none!important}
 html body:has(#forgeStage09:not([hidden])) #prompts20 {top:calc(clamp(95px,14dvh,128px) + env(safe-area-inset-top))}
 html body.warden-active17 #prompts20,html body:has(#dialogue18:not([hidden]),#forgeRetryPanel09:not([hidden])) #prompts20 {display:none}
 html body #forgeHud460,html body #explorerDock455 {
  top:calc(34px + env(safe-area-inset-top))!important;bottom:auto!important}
 html body #forgeStage09 {top:calc(85px + env(safe-area-inset-top))}
 html body #mobileHeal05:not([hidden]) {top:calc(36px + env(safe-area-inset-top));bottom:auto}
 html body.mobile-ui05 #prompts20 {top:calc(77px + env(safe-area-inset-top))}
 html body.mobile-ui05 #forgeStage09 {top:calc(77px + env(safe-area-inset-top))}
 html body #forgeRetryPanel09:not([hidden]) {align-items:start;padding-top:clamp(50px,14dvh,130px)}
 @media(max-height:500px){
  html body #prompts20 {top:calc(76px + env(safe-area-inset-top));gap:3px;width:min(540px,75vw)}
  html body:has(#forgeStage09:not([hidden])) #prompts20 {top:calc(109px + env(safe-area-inset-top))}
  html body #prompts20 > button,html body #prompts20 :is(#moonToast,#forestNotice,#forgeNotice460,#forgeAreaText20) {
   padding:4px 9px!important;font-size:11px!important}
 }
 html body.mobile-ui05 #prompts20 #forestNotice.shown,
 html body.mobile-ui05 #prompts20 #moonToast.shown,
 html body.mobile-ui05 #prompts20 #forgeNotice460:not(:empty) {display:block!important}
 `;
document.head.appendChild(style20);

const forgeUiBefore20 = forgeUi460;
forgeUi460 = function () {
 forgeUiBefore20();
 const active = level===2 && mobile05CanAct() && !forgeRun09 && !forgeWarden17;
 const room = active ? forgeRoomAt460(player.x+player.w/2,player.y+player.h-2) : null;
 const pressure = room?.id===28 && forgeTrial460.stage==='pressure10';
 const sentries = room?.id===23 && !forge460.guard;
 forgeAreaText20.hidden = !(room && (pressure || sentries || time<forgeAreaUntil460));
 if (pressure) forgeAreaText20.textContent='热井稳压 '+forgeTrial460.locked.filter(Boolean).length+'/3 · 绿区时固定对应阀门';
 else if (sentries) forgeAreaText20.textContent='双哨联锁 '+sentryCount20()+'/2 · 击败标记哨兵，操作两端联锁台';
 else if (room) forgeAreaText20.textContent=room.name;
 forgeNoticeText20.hidden = !active;
 forgeActionText20.hidden ||= level!==2 || !mobile05CanAct() || !forgeTarget460;
};

const forestTickBefore20 = forestTick;
forestTick = function (dt) {
 forestTickBefore20(dt);
 if (!player.climb45 || !mobile05CanAct()) return;
 forestAction.classList.remove('hide');
 forestAction.textContent=player.mantle451 ? '翻上枝台…' :
  mobile05IsPhone() ? '上下攀爬 · 跳跃松手' : readable455('aimUp')+' / '+readable455('aimDown')+' 攀爬 · '+readable455('jump')+' 松手';
 forestAction.disabled=true;
};
const syncBefore20 = mobile05Sync;
mobile05Sync = function () {
 syncBefore20();
 forestAction.disabled=level===1&&!!player.climb45;
};

forgeAreaText20.hidden=true;
forgeNoticeText20.hidden=true;
forgeActionText20.hidden=true;


