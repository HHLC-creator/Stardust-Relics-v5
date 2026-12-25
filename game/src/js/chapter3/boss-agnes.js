// Agnes uses the factory's existing movement, attack inputs and damage feedback.
const forgeWardenRoom17 = forgeRooms460[30];
const forgeWardenFloor17 = forgeWardenRoom17.f;
const forgeWardenLeft17 = forgeWardenRoom17.x + 438;
const forgeWardenRight17 = forgeWardenRoom17.x + 1655;
const forgeWardenStart17 = forgeWardenRoom17.x + 1030;
const forgeWardenName17 = '熔心守卫 · 阿格尼斯';
const forgeWardenHealth17 = 70;
const forgeWardenMoves17 = {
 hammer: {label: '重锤将落 · 跳过冲击波', warn: .98, strike: .64, open: 1.95},
 sweep: {label: '横扫蓄力 · 跳过扫臂', warn: 1.05, strike: .59, open: 2.05},
 vent: {label: '火柱预警 · 离开亮起的排气口', warn: 1.06, strike: .47, open: 1.80},
 heat: {label: '炉床升温 · 登上升降台', warn: 1.17, strike: 1.28, open: 1.95},
 arc: {label: '电弧蓄能 · 跳过低电弧，或站上升降台', warn: 1.42, strike: .18, open: 2.35},
 core: {label: '星核过载 · 避开第一束，准备横移', warn: .74, strike: 1.03, open: 1.95},
};
const forgeWardenPatterns17 = [
 ['hammer', 'sweep', 'vent', 'hammer', 'sweep'],
 ['heat', 'hammer', 'arc', 'sweep', 'vent'],
 ['core', 'sweep', 'heat', 'hammer', 'arc', 'vent'],
];
let forgeWarden17 = null;
let forgeWardenVictory17 = 0;
let forgeWardenRestX17 = forgeWardenStart17;
let forgeStarflame17 = false;
const forgeWardenCache17 = {x: 14180, y: 2910};
const forgeFlameGrille17 = {x: 14134, y: 2180, w: 26, h: 770, emberWall: true, room: 31, flameGrille17: true};
const forgeWardenReduceMotion17 = matchMedia('(prefers-reduced-motion: reduce)');
const forgeWardenStyle17 = document.createElement('style');
forgeWardenStyle17.textContent = 'body.warden-active17 #mobileNotice05{display:none!important}';
document.head.appendChild(forgeWardenStyle17);

function forgeWardenReset17() {
 for (const {tile,width} of forgeWarden17?.retracted20||[]) Object.assign(tile,{gone:false,w:width});
 forgeWarden17 = null;
 document.body.classList.remove('warden-active17');
 platforms = platforms.filter(platform => !platform.wardenArena17);
 enemyShots = enemyShots.filter(shot => !shot.warden17);
}

const forgeWardenLoad17 = forgeLoad460;
forgeLoad460 = function () {
 const save = forgeWardenLoad17();
 if (!save) return save;
 try {
  const raw = JSON.parse(localStorage.getItem(FORGE460_KEY));
  save.wardenDown17 = raw.wardenDown17 === true;
  save.wardenCache17 = save.wardenDown17 && raw.wardenCache17 === true;
  save.wardenReward18 = save.wardenDown17 && raw.wardenReward18 !== false;
  save.rewardX18 = rewardX18(2,raw.rewardX18);
 } catch {}
 return save;
};

const forgeWardenInit17 = forgeInit460;
forgeInit460 = function () {
 forgeWardenReset17();
 forgeWardenVictory17 = 0;
 forgeWardenRestX17 = forgeWardenStart17;
 forgeWardenInit17();
 enemies = enemies.filter(enemy => enemy.room !== forgeWardenRoom17.id);
 if (forge460.checkpoint === 31 && !forge460.wardenDown17) {
  forge460.checkpoint = 30;
  if (!forge460.lamps.includes(30)) forge460.lamps.push(30);
  forgeSpawn460();
  forgeSave460();
 }
};

const forgeWardenSetup17 = setup;
setup = function () {
 forgeWardenSetup17();
 forgeStarflame17 = (level === 2 ? forge460 : forgeLoad460())?.wardenReward18 === true;
};

const forgeWardenGeometry17 = forgeGeometry460;
forgeGeometry460 = function () {
 forgeWardenGeometry17();
 forgeVents460 = forgeVents460.filter(vent => vent.room !== forgeWardenRoom17.id);
 forgeSolids460.push(forgeFlameGrille17);
};

const forgeWardenCommission17 = forgeCommission09;
forgeCommission09 = function () {
 forgeWardenCommission17();
 forge460.terrace09 = forgeBossReady14() && forge460.wardenDown17 === true;
};

const forgeWardenGoal17 = forgeGoal460;
forgeGoal460 = function () {
 if (!forgeBossReady14() || forgeRun09) return forgeWardenGoal17();
 return forge460.wardenDown17 ? (forge460.wardenReward18?'炉心守卫已停机 · 向东前往余烬眺台。':'阿格尼斯已停机 · 回炉心机庭拾取星核。') :
  '炉心机庭已放行 · 休整后越过警戒线，守卫会苏醒。';
};

function forgeWardenStartFight17() {
 if (!forgeWardenCanWake20()) return;
 const floor = forgeWardenFloor17;
 const lifts = [11505, 12303].map(x => ({
  x, y: floor, w: 142, h: 21, kind: 'warden-lift', room: 30, specialShortcut08: true, wardenArena17: true, gone:true,
 }));
 const walls = [forgeWardenLeft17 - 22, forgeWardenRight17].map(x => ({
  x, y: floor, w: 22, h: 0, gone: true, room: 30, emberWall: true, wardenArena17: true,
 }));
 const roof = {x: forgeWardenLeft17 - 22, y: floor - 704, w: forgeWardenRight17 - forgeWardenLeft17 + 44,
  h: 24, gone: true, room: 30, emberWall: true, wardenArena17: true};
 const retracted20=platforms.filter(b=>b.room===30&&!b.gone&&['stair','catwalk'].includes(b.kind)&&b.x>=forgeWardenTrigger20)
  .map(tile=>({tile,width:tile.w}));
 platforms.push(...lifts, ...walls, roof);
 forge460.checkpoint = 30;
 if (!forge460.lamps.includes(30)) forge460.lamps.push(30);
 forgeWarden17 = {
  hp: forgeWardenHealth17, maxHp: forgeWardenHealth17, phase: 1, step: 0,
  x: forgeWardenStart17, floor, face: -1, stage: 'wake',
  clock: 0, duration: 2.12, move: '', lifts, walls, roof, retracted20, effects: [], flash: 0, metal: 0, targets: [],
 };
 document.body.classList.add('warden-active17');
 forgeTarget460 = null;
 forgeUntil460=time;
 forgeSound06('latch', .1);
 tone(76, .65, 'triangle', .11);
 forgeSave460();
}

const forgeWardenInteract17 = forgeInteract460;
forgeInteract460 = function () {
 if (level === 2 && forgeTarget460?.kind === 'bossSite10' && !forgeWarden17 &&
     playing && !forgeRun09 && !tutorialOpen455 && !window.stardustSettingsPaused && !portraitPaused && !bagOpen459) {
  if (forgeBossReady14() && !forge460.wardenDown17) {
   forgeSay460('机庭已放行 · 休整后越过警戒线，守卫会苏醒');
   return;
  }
  forgeSay460(forgeGoal460(), 7);
  forgeUi460();
  return;
 }
 return forgeWardenInteract17();
};

const forgeWardenAfter17 = forgeAfter460;
forgeAfter460 = function () {
 forgeWardenAfter17();
 const grille = platforms.find(p => p.flameGrille17);
 if (grille && !grille.gone && (forge460.wardenCache17 || forgeStarflame17 &&
    player.dash > 0 && player.x + player.w >= grille.x - 1 && player.x <= grille.x + grille.w + 1)) {
  grille.gone = true;
  if (!forge460.wardenCache17) {
   burst(grille.x, player.y + 18, '#ffd08b', 24);
   forgeSound06('latch', .12);
  }
 }
 if (forge460.wardenDown17 && !forge460.wardenCache17 &&
     Math.hypot(player.x + player.w / 2 - forgeWardenCache17.x, player.y + 20 - forgeWardenCache17.y) < 43) {
  forge460.wardenCache17 = true;
  forgeSay460('收录《守卫的最后值班记录》 · 可在行囊的文档页阅读', 7);
  forgeSound06('latch', .065);
  forgeSave460();
 }
 if (forgeWarden17) forgeTarget460 = null;
 else if (forgeTarget460?.kind === 'bossSite10') forgeTarget460.label = forge460.wardenDown17 ?
  '查看已停机的炉心' : '查看炉心机庭门禁';
 forgeUi460();
};

const forgeWardenHurt17 = hurt;
hurt = function () {
 const defeat = level === 2 && forgeWarden17 && player.hp === 1 && player.inv <= 0;
 if (defeat) {
  forgeWardenReset17();
  forge460.checkpoint = 30;
 }
 forgeWardenHurt17();
 if (defeat) {
  forgeSay460('回到炉心星灯 · 满血复起，可再唤醒守卫', 5);
  forgeSave460();
 }
};

function forgeWardenSet17(fight, stage, duration) {
 fight.stage = stage;
 fight.clock = 0;
 fight.duration = duration;
}

function forgeWardenPrepare17(fight) {
 const pattern = forgeWardenPatterns17[fight.phase - 1];
 fight.move = pattern[fight.step++ % pattern.length];
 fight.face = player.x + player.w / 2 < fight.x ? -1 : 1;
 const position = player.x + player.w / 2;
 const target = Math.max(forgeWardenLeft17 + 91, Math.min(forgeWardenRight17 - 91, position));
 fight.origin = fight.x;
 fight.landing = Math.max(forgeWardenLeft17 + 132, Math.min(forgeWardenRight17 - 132, target));
 fight.targets = fight.move === 'vent'
  ? [target, target + (target < (forgeWardenLeft17 + forgeWardenRight17) / 2 ? 1 : -1) * 215]
  : [target];
 const move = forgeWardenMoves17[fight.move];
 forgeWardenSet17(fight, 'warn', move.warn - (fight.phase - 1) * .045);
 forgeSound06(fight.move === 'heat' || fight.move === 'vent' ? 'steam' : 'latch', .065);
 tone(fight.move === 'core' ? 223 : 117, .27, 'triangle', .085);
}

function forgeWardenEffect17(fight, kind, x, speed, radius, duration) {
 fight.effects.push({kind, x, speed, radius, age: 0, duration});
}

function forgeWardenFire17(fight, targetX, targetY, angles) {
 const y = fight.floor - 111;
 const a = Math.atan2(targetY - y, targetX - fight.x);
 for (const off of angles) {
  const angle = a + off;
  enemyShots.push({x: fight.x, y, vx: Math.cos(angle) * 405, vy: Math.sin(angle) * 405,
   life: 1.35, r: 9, warden17: true});
 }
}

function forgeWardenStrike17(fight) {
 const move = forgeWardenMoves17[fight.move];
 forgeWardenSet17(fight, 'strike', move.strike);
 if (fight.move === 'hammer') {
  fight.x = fight.landing;
  for (const direction of [-1, 1]) forgeWardenEffect17(fight, 'wave', fight.x, direction * 430, 28, 1.18);
  forgeWardenEffect17(fight, 'impact', fight.x, 0, 91, .32);
  burst(fight.x, fight.floor - 4, '#ffb069', 27);
 } else if (fight.move === 'vent') {
  for (const x of fight.targets) forgeWardenEffect17(fight, 'jet', x, 0, 40, .43);
 } else if (fight.move === 'heat') {
  forgeWardenEffect17(fight, 'heat', fight.x, 0, 0, move.strike);
 } else if (fight.move === 'core') {
  forgeWardenEffect17(fight, 'beam', fight.targets[0], 0, 55, .44);
  fight.secondBeam = false;
  fight.secondTarget = null;
 }
 shake = Math.max(shake, fight.move === 'hammer' ? 7 : 3.6);
 forgeSound06(fight.move === 'vent' || fight.move === 'heat' ? 'steam' : 'impact', .13);
}

function forgeWardenTick17(dt) {
 const fight = forgeWarden17;
 if (!fight) {
  forgeWardenVictory17 = Math.max(0, forgeWardenVictory17 - dt);
  return;
 }
 const feet = player.y + player.h, center = player.x + player.w / 2;
 const floor = fight.floor;
 fight.clock += dt;
 forgeWardenArenaTick20(fight);
 fight.flash = Math.max(0, fight.flash - dt);
 fight.metal = Math.max(0, fight.metal - dt);
 if (fight.stage !== 'shift' && fight.phase < 3 && fight.hp <= fight.maxHp * (fight.phase === 1 ? .67 : .33)) {
  if (fight.stage === 'open' || fight.stage === 'idle') {
   fight.phase++;
   fight.step = 0;
   fight.move = '';
   fight.effects.length = 0;
   enemyShots = enemyShots.filter(shot => !shot.warden17);
   forgeWardenSet17(fight, 'shift', 1.42);
   forgeSound06('steam', .12);
   burst(fight.x, floor - 108, '#ffc477', 30);
  }
 }
 for (const lift of fight.lifts) {
  const previous = lift.y;
  if (fight.phase >= 2) {lift.gone=false;lift.y = Math.max(floor - 112, lift.y - 116 * dt);}
  if (player.on && Math.abs(feet - previous) < 3 && center > lift.x && center < lift.x + lift.w) {
   player.y += lift.y - previous;
  }
 }
 if (fight.stage === 'strike' && fight.move === 'sweep') {
  fight.x = Math.max(forgeWardenLeft17 + 90, Math.min(forgeWardenRight17 - 90, fight.x + fight.face * 395 * dt));
  const blade = fight.x + fight.face * 91;
  if (Math.abs(center - blade) < 83 && feet > floor - 56 && player.y < floor) hurt();
 }
 if (fight.stage === 'strike' && fight.move === 'arc' && feet > floor-32 &&
     center >= forgeWardenLeft17 && center <= forgeWardenRight17) hurt();
 if (forgeWarden17 !== fight) return;
 if (fight.stage === 'strike' && fight.move === 'core') {
  if (fight.clock >= .25 && fight.secondTarget === null) {
   fight.secondTarget = Math.max(forgeWardenLeft17 + 64, Math.min(forgeWardenRight17 - 64, center));
   forgeWardenFire17(fight, center, player.y + 19, [-.26, 0, .26]);
   tone(310, .25, 'triangle', .065);
  }
  if (fight.clock >= .69 && !fight.secondBeam) {
   fight.secondBeam = true;
   forgeWardenEffect17(fight, 'beam', fight.secondTarget, 0, 51, .32);
  }
 }
 if (forgeWarden17 !== fight) return;
 for (const effect of fight.effects) {
  effect.age += dt;
  effect.x += effect.speed * dt;
  if (effect.age >= effect.duration || effect.x < forgeWardenLeft17 || effect.x > forgeWardenRight17) continue;
  const near = Math.abs(center - effect.x) < effect.radius + player.w * .4;
  if (effect.kind === 'heat' ? center >= forgeWardenLeft17 && center <= forgeWardenRight17 && feet > floor - 24
   : near && feet > floor - ({wave:34, impact:67, jet:204, beam:395}[effect.kind])) hurt();
  if (forgeWarden17 !== fight) return;
 }
 fight.effects = fight.effects.filter(e => e.age < e.duration && e.x >= forgeWardenLeft17 && e.x <= forgeWardenRight17);
 if (fight.clock < fight.duration) return;
 if (fight.stage === 'warn') forgeWardenStrike17(fight);
 else if (fight.stage === 'strike') {
  if (fight.phase >= 2 && fight.move === 'hammer' && !fight.comboSweep74) {
   fight.comboSweep74 = true;
   fight.move = 'sweep';
   fight.face = player.x + player.w / 2 < fight.x ? -1 : 1;
   forgeWardenSet17(fight, 'warn', .62);
   forgeSound06('latch', .08);
   tone(155, .22, 'triangle', .09);
  } else {
   fight.comboSweep74 = false;
   forgeWardenSet17(fight, 'open', forgeWardenMoves17[fight.move].open);
   forgeSound06('steam', .065);
  }
 } else if (fight.stage === 'open') forgeWardenSet17(fight, 'idle', .30);
 else forgeWardenPrepare17(fight);
}

const forgeWardenBefore17 = forgeBefore460;
forgeBefore460 = function (dt) {
 forgeWardenBefore17(dt);
 forgeWardenTick17(dt);
};

function forgeWardenDefeat17(fight) {
 forgeWardenRestX17 = fight.x;
 forgeWardenReset17();
 forge460.wardenDown17 = true;
 forge460.wardenReward18 = false;
 forge460.rewardX18 = rewardX18(2,fight.x);
 forgeWardenVictory17 = 2.45;
 forgeSync460();
 forgeSave460();
 forgeSay460('阿格尼斯已停机 · 走近拾取掉落的星核', 7);
 burst(fight.x, fight.floor - 105, '#ffce7c', 76);
 burst(fight.x, fight.floor - 105, '#fff1b8', 35);
 hitRings.push({x: fight.x, y: fight.floor - 105, life: 1.15, max: 1.15, r: 33, color: '#ffdca0'});
 shake = 8;
 forgeSound06('impact', .12);
 tone(146.83, .95, 'triangle', .085);
 tone(220, .85, 'sine', .09);
 tone(293.66, .75, 'sine', .065);
}

function forgeWardenDamage17(strike, mode) {
 const fight = forgeWarden17;
 if (!fight || fight.stage === 'wake' || fight.stage === 'shift') return;
 const open = fight.stage === 'open';
 if (mode === 'melee') growthBossImpact41();
 const damage = mode === 'spear' || mode === 'crescent' ? strike : strike * (open ? mode === 'melee' ? 1.65 : 1.05 : mode === 'melee' ? .52 : .26);
 fight.hp = Math.max(0, fight.hp - damage);
 fight.flash = .14;
 if (open && fight.metal <= 0) {
  fight.metal = .13;
  const y = fight.floor - 97;
  hitRings.push({x: fight.x, y, life: .32, max: .32, r: 18, color: '#fff4be'});
  burst(fight.x, y, '#ffd78a', mode === 'melee' ? 16 : 7);
  if (mode === 'melee') combatHitstop = Math.max(combatHitstop, .045);
  shake = Math.max(shake, mode === 'melee' ? 4.3 : 1.8);
  sfx('impact');
 } else if (!open && fight.metal <= 0) {
  fight.metal = .16;
  burst(fight.x, fight.floor - 42, '#db995d', 5);
 }
 if (fight.hp <= 0) forgeWardenDefeat17(fight);
}

function forgeWardenMelee17(ox, oy, angle, reach) {
 const fight = forgeWarden17;
 if (!fight || ox < forgeWardenLeft17 || ox >= forgeWardenRight17 || oy < fight.floor - 380) return;
 if (attackArcHits(ox, oy, angle, fight.x, fight.floor - 112, 62, reach) ||
     attackArcHits(ox, oy, angle, fight.x, fight.floor - 38, 49, reach)) forgeWardenDamage17(growthHit30(), 'melee');
}

function forgeWardenShot17(shot, oldX, oldY) {
 const fight = forgeWarden17;
 if (!fight || shot.life <= 0) return;
 if (forgeSegmentHit05(oldX, oldY, shot.x, shot.y,
   {x: fight.x - 54, y: fight.floor - 159, w: 108, h: 157}, shot.r || 5) === null) return;
 shot.life = 0;
 forgeWardenDamage17(growthShot30(shot), 'shot');
}

const forgeWardenMusic17 = new Audio('assets/audio/agnes.mp3');
forgeWardenMusic17.loop = true;
forgeWardenMusic17.preload = 'none';
forgeWardenMusic17.setAttribute('playsinline', '');
forgeMusicGain14.set(forgeWardenMusic17, .86);
forgeTempo16.set(forgeWardenMusic17, 60 / 126);
bgms.push(forgeWardenMusic17);

