const forgeExploration14 = ['assets/audio/forge-layer-0.mp3','assets/audio/forge-layer-1.mp3','assets/audio/forge-layer-2.mp3','assets/audio/forge-layer-3.mp3','assets/audio/forge-layer-4.mp3'].map(src => new Audio(src));
const forgeCombatMusic14 = new Audio('assets/audio/forge-combat.mp3');
const forgeEscapeMusic14 = new Audio('assets/audio/forge-escape.mp3');
const forgeMusicGain14 = new Map([
 [forgeCombatMusic14, .34], [forgeEscapeMusic14, .53],
 ...forgeExploration14.map(audio => [audio, .3])
]);
for (const audio of forgeMusicGain14.keys()) {
 audio.loop = true;
 audio.preload = 'none';
 audio.setAttribute('playsinline', '');
 bgms.push(audio);
}
let forgeScoreEnabled14 = guideRead455('stardust_forge_score14', true);
let forgeExplorationTime14 = 0;
function forgeMusicStage14() {
 if (forge460.power) return forge460.guard ? 4 : 3;
 if (forge460.wheel) return 2;
 return forge460.chain ? 1 : 0;
}
const forgeActiveBgmBefore14 = activeBgm451;
activeBgm451 = function () {
 if (level !== 2 || !forgeScoreEnabled14) return forgeActiveBgmBefore14();
 if (forgeRun09?.kind === 'combat') return forgeCombatMusic14;
 if (forgeRun09?.kind === 'escape') return forgeEscapeMusic14;
 return forgeExploration14[forgeMusicStage14()];
};
function forgeAlignMusic14(old, target) {
 const oldExploration = forgeExploration14.includes(old);
 const nextExploration = forgeExploration14.includes(target);
 if (oldExploration) forgeExplorationTime14 = old.currentTime;
 if (nextExploration) {
  const duration = target.duration;
  if (Number.isFinite(duration) && duration > 0) target.currentTime = forgeExplorationTime14 % duration;
 }
 else if (forgeMusicGain14.has(target)) target.currentTime = 0;
 return oldExploration && nextExploration;
}
const forgeSettingsMusic14 = document.createElement('button');
forgeSettingsMusic14.type = 'button';
function forgeScoreLabel14() {
 forgeSettingsMusic14.textContent = forgeScoreEnabled14 ? '♪ 熔城配乐 · 开' : '♪ 熔城配乐 · 旧曲';
 forgeSettingsMusic14.setAttribute('aria-pressed', String(forgeScoreEnabled14));
}
forgeScoreLabel14();
forgeSettingsMusic14.onclick = () => {
 forgeScoreEnabled14 = !forgeScoreEnabled14;
 guideStore455('stardust_forge_score14', forgeScoreEnabled14);
 forgeScoreLabel14();
 if (level === 2 && playing && !window.stardustSettingsPaused && !tutorialOpen455 && !portraitPaused) startBgm();
};
const mountForgeMusic14 = () => document.getElementById('gameSettingsBar')?.appendChild(forgeSettingsMusic14);
if (document.readyState === 'loading') {
 document.addEventListener('DOMContentLoaded', () => setTimeout(mountForgeMusic14, 0), {once: true});
} else {
 setTimeout(mountForgeMusic14, 0);
}
const forgeFailBefore14 = forgeFail09;
forgeFail09 = function (reason) {
 forgeFailBefore14(reason);
 if (forgeRun09?.failed) stopBgm();
};
const forgeRetryBefore14 = forgeRetry09;
forgeRetry09 = function (leave = false) {
 if (!forgeRun09) return;
 forgeRetryBefore14(leave);
 resumeMusicAtPosition();
};

const forgeRecords14 = forgePoint460(26, 730);
const forgeRelay14 = forgePoint460(24, 905);
const forgeReadiness14 = forgePoint460(30, 540);
const forgeLogbookId14 = 25;
forgeBossSite10.requires.push('westInterlock14');
function forgeBossReady14() {
 return forgeBossSite10.requires.every(key => forge460[key] === true) && forge460.commission09;
}
const forgeLoadBefore14 = forgeLoad460;
forgeLoad460 = function () {
 const save = forgeLoadBefore14();
 if (!save) return save;
 try {
  const raw = JSON.parse(localStorage.getItem(FORGE460_KEY));
  save.westRecords14 = raw?.westRecords14 === true;
  save.westInterlock14 = save.westRecords14 && raw?.westInterlock14 === true;
 } catch {}
 return save;
};
const forgeInitBefore14 = forgeInit460;
forgeInit460 = function () {
 forgeExplorationTime14 = 0;
 forgeInitBefore14();
 // A preview save can have its last lamp on the far side of the new interlock.
 if (forge460.checkpoint === 31 && !forgeBossReady14()) {
  forge460.checkpoint = 30;
  forge460.lamps = [...new Set([...forge460.lamps, 30])];
  forgeSpawn460();
  forgeSay460('余烬眺台的旧存档已转到炉心回廊星灯 · 查看区域图上的西线联锁', 8);
  forgeSave460();
 }
};
const forgeCommissionBefore14 = forgeCommission09;
forgeCommission09 = function () {
 forgeCommissionBefore14();
 forge460.terrace09 = forgeBossReady14();
};
const forgeGeometryBefore14 = forgeGeometry460;
forgeGeometry460 = function () {
 forgeGeometryBefore14();
 const q = forgeRooms460[25];
 const perch = forgeSolids460.find(b => b.room === 25 && b.kind === 'stair' && Math.abs(q.f - b.y - 250) < 1);
 forgeRelics460.push({
  id: forgeLogbookId14,
  x: perch ? perch.x + perch.w / 2 : q.x + 1040,
  y: (perch?.y ?? q.f) - 32,
  name: '换班行车簿',
  detail: '运煤员把等车时捡到的星屑都记在了交班页上。区域图会标出已探索房间剩余的星屑。',
 });
};

const forgeAfterBefore14 = forgeAfter460;
forgeAfter460 = function () {
 forgeAfterBefore14();
 if (forgeRun09) return;
 const controls = [
  [forgeRecords14, 'westRecords14', forge460.westRecords14 ? '查阅已取的复机记录' : '取出复机记录'],
  [forgeRelay14, 'westRelay14', forge460.westInterlock14 ? '查看联锁回执' : '校验西线联锁'],
  [forgeReadiness14, 'bossSite10', '查看炉心机庭门禁'],
 ];
 for (const [point, kind, label] of controls) {
  if (!forgeNear460(point.x, point.y, 75)) continue;
  forgeTarget460 = {kind, label};
  forgeUi460();
  break;
 }
};
const forgeInteractBefore14 = forgeInteract460;
forgeInteract460 = function () {
 const kind = forgeTarget460?.kind;
 if (!['westRecords14', 'westRelay14', 'bossSite10'].includes(kind)) return forgeInteractBefore14();
 if (level !== 2 || !playing || forgeRun09 || tutorialOpen455 || window.stardustSettingsPaused || portraitPaused || bagOpen459) return;
 if (kind === 'westRecords14') {
  if (!forge460.westRecords14) {
   forge460.westRecords14 = true;
   forgeSound06('latch', .04);
   forgeSave460();
  }
  forgeSay460('复机记录已取出 · 向西穿过旧运煤道，到记忆库核对联锁。', 7);
 } else if (kind === 'westRelay14') {
  if (!forge460.westRecords14) {
   forgeSay460('缺少复机记录 · 向东穿过旧运煤道，去地下档案。', 7);
   return;
  }
  if (!forge460.westInterlock14) {
   forge460.westInterlock14 = true;
   forgeSync460();
   forgeSound06('latch', .065);
   burst(forgeRelay14.x, forgeRelay14.y - 55, '#a9ddc1', 14);
   forgeSave460();
  }
  forgeSay460('西线联锁校验完成 · 炉心机庭已收到安全回执。', 7);
 } else {
  forgeSay460(forgeBossReady14() ? '炉心机庭已获通行许可 · 可在炉心回廊唤醒阿格尼斯。' : forgeGoal460(), 8);
 }
};
const forgeGoalBefore14 = forgeGoal460;
forgeGoal460 = function () {
 if (forgeRun09 || !forge460.commission09) return forgeGoalBefore14();
 if (!forge460.westRecords14) return '炉心机庭待授权 · 到西南侧地下档案取复机记录，再到记忆库校验。';
 if (!forge460.westInterlock14) return '复机记录已取出 · 向西穿过旧运煤道，到记忆库校验联锁。';
 if (!forge460.guard) return '西线联锁已确认 · 到东侧双哨关停下两台守卫。';
 return '炉心机庭已获通行许可 · 可从炉心回廊前往余烬眺台。';
};

const forgeLandmarkBefore14 = forgeLandmark460;
forgeLandmark460 = function (room) {
 if (!window.forgeMachineOnly24) forgeLandmarkBefore14(room);
 const machines = {
  24: [forgeRelay14, '西线联锁台', forge460.westInterlock14, '核对复机记录'],
  26: [forgeRecords14, '复机记录柜', forge460.westRecords14, '取出复机记录'],
  30: [forgeReadiness14, '炉心机庭门禁', forgeBossReady14(), '检查通行条件'],
 };
 const machine = machines[room.id];
 if (!machine) return;
 const [point, label, done, action] = machine;
 g.save();
 g.translate(point.x, room.f);
 forgePlate460(-40, -13, 80, 13, '#283f47', 4);
 forgePlate460(-27, -87, 54, 76, '#1a303c', 7);
 forgePlate460(-19, -78, 38, 38, '#0d222b', 5);
 g.strokeStyle = done ? '#b2e6bc' : '#eab87c';
 g.lineWidth = 3;
 g.beginPath();
 if (done) {
  g.moveTo(-9, -59); g.lineTo(-2, -52); g.lineTo(11, -68);
 } else {
  g.rect(-9, -68, 18, 19);
  g.moveTo(-5, -62); g.lineTo(5, -62);
  g.moveTo(-5, -56); g.lineTo(5, -56);
 }
 g.stroke();
 if (Math.abs(player.x + 14 - point.x) < 280) {
  forgeNameplate12(0, -112, label, done ? '已确认' : action, '#ebd8a8');
 }
 g.restore();
};

const forgeMapBefore14 = forgeShowMap460;
forgeShowMap460 = function (open, travel = false) {
 forgeMapBefore14(open, travel);
 if (!open || !forgeMap460) return;
 const marks = [
  [24, '联锁校验', forge460.westInterlock14],
  [26, '复机记录', forge460.westRecords14],
  [30, forge460.wardenDown17?'守卫已停机':'阿格尼斯', forge460.wardenDown17],
 ];
 for (const [id, label, done] of marks) {
  if (!forgeSeen460.has(id) && !forge460.commission09) continue;
  const x = 15 + (id % 8) * 138;
  const y = 25 + Math.floor(id / 8) * 121;
  const room = forgeRooms460[id];
  const outline = forgeSeen460.has(id) ? '' :
   `<rect x="${x}" y="${y + 15}" width="122" height="80" fill="#101a22" stroke="#9c8970" stroke-dasharray="5 6"/><text x="${x + 61}" y="${y + 40}" text-anchor="middle" font-size="13" fill="#e5ca9c">${room.name}</text>`;
  forgeMapSvg06.insertAdjacentHTML('beforeend',
   `<g role="img" aria-label="${label}${done ? '已确认' : '待办'}">${outline}<rect x="${x + 13}" y="${y + 49}" width="97" height="19" rx="4" fill="#203640"/><text x="${x + 61}" y="${y + 62}" text-anchor="middle" font-size="11" fill="${done ? '#b9e2c1' : '#f3cc92'}">${label} ${done ? '✓' : '◇'}</text></g>`);
 }
 if (forge460.relics.includes(forgeLogbookId14)) {
  const remaining = new Map();
  for (const star of collect) {
   if (star.got) continue;
   const id = forgeRoomAt460(star.x, star.y).id;
   remaining.set(id, (remaining.get(id) || 0) + 1);
  }
  for (const id of forgeSeen460) {
   const n = remaining.get(id);
   if (!n) continue;
   const x = ([9, 11, 25].includes(id) ? 112 : 130) + id % 8 * 138;
   const y = 25 + Math.floor(id / 8) * 121 + 28;
   forgeMapSvg06.insertAdjacentHTML('beforeend',
    `<text x="${x}" y="${y}" text-anchor="end" fill="#ffe1a4" font-size="11">✦${n}</text>`);
  }
 }
 if (travel && !forge460.wardenDown17) {
  for (const button of document.querySelectorAll('#forgeTravel460 button')) {
   if (button.textContent.includes('余烬眺台')) button.remove();
  }
 }
 document.getElementById('forgeStates460').textContent += forge460.westInterlock14 ? '　✓ 西线联锁' : '　○ 西线联锁';
 document.getElementById('forgeGoal460').textContent = forgeGoal460();
};

// Pressure shutters, door guidance, and item types in the journey bag.
function forgePressureAlarm15() {
 forgeSound06('latch', .12);
 if (!music || muted || music.state !== 'running' || document.hidden) return;
 const start = music.currentTime;
 for (const [delay, frequency] of [[0, 540], [.25, 402], [.62, 540], [.87, 402]]) {
  const tone = music.createOscillator();
  const gain = music.createGain();
  const at = start + delay;
  tone.type = 'triangle';
  tone.frequency.value = frequency;
  gain.gain.setValueAtTime(.0001, at);
  gain.gain.linearRampToValueAtTime(.16, at + .024);
  gain.gain.exponentialRampToValueAtTime(.0001, at + .19);
  tone.connect(gain);
  gain.connect(music.master);
  tone.onended = () => { tone.disconnect(); gain.disconnect(); };
  tone.start(at);
  tone.stop(at + .20);
 }
}

const forgeSealsBefore15 = forgeSeals09;
forgeSeals09 = function () {
 const seals = forgeSealsBefore15();
 if (forgeRun09?.kind !== 'escape') return seals;
 for (const seal of seals) {
  if (seal.id.startsWith('west')) {
   // Thicken outwards, away from the existing running lane and landings.
   seal.x -= 18;
   seal.w += 18;
  } else if (seal.id.startsWith('east')) {
   seal.w += 18;
  } else if (seal.id === 'upper') {
   seal.h += 12;
  }
 }
 return seals;
};

const forgeDrawDoorBefore15 = forgeDrawDoor460;
forgeDrawDoor460 = function (door, progress) {
 const pressure = forgeRun09?.kind === 'escape' && door.routeSeal09 && door.id !== 'pressure-grille13';
 if (!pressure) return forgeDrawDoorBefore15(door, progress);
 const {x, y, w, h} = door;
 g.save();
 g.translate(x, y);
 if (w > h) {
  g.translate(w, 0);
  g.rotate(Math.PI / 2);
 }
 const width = Math.min(w, h);
 const length = Math.max(w, h);
 const body = g.createLinearGradient(0, 0, width, 0);
 body.addColorStop(0, '#72818b');
 body.addColorStop(.23, '#384b56');
 body.addColorStop(.84, '#25333b');
 body.addColorStop(1, '#161f29');
 forgePlate460(0, 0, width, length, body, 2);
 const bright = Math.floor(time * 4) % 2 === 0;
 forgePlate460(width - 6, 2, 3, length - 4, bright ? '#fb9968' : '#a34b40', 1);
 for (let yy = 12; yy + 14 < length; yy += 36) {
  forgeLine460([[5, yy], [width - 11, yy + 13]], '#c78c52', 5);
  forgeDiscArt12(5, yy + 17, 1.8, '#b6bbb7');
 }
 g.restore();
};

function forgeGateNear15(door, distance) {
 return Math.abs(player.x + player.w / 2 - door.x - door.w / 2) < distance &&
  Math.abs(player.y + player.h - door.y - door.h) < 42;
}

function forgePressureExitClosed15(room) {
 if (forgeRun09?.kind !== 'escape') return false;
 const edge = room.x + FW460;
 const height = room.f - 85;
 return platforms.some(p => p.routeSeal09 && p.h > p.w &&
  edge >= p.x && edge <= p.x + p.w && height >= p.y && height < p.y + p.h);
}

const forgeFeedbackBefore15 = forgeDrawCombatFeedback05;
forgeDrawCombatFeedback05 = function (visible) {
 forgeFeedbackBefore15(visible);
 for (const door of forgeDoors460) {
  if (door.progress >= .99 || !forgeGateNear15(door, 220)) continue;
  const cx = door.x + door.w / 2;
  if (door.id === 'relic') {
   const key = stardustReadable(stardustCustom.attack || stardustKeyDefaults.attack);
   forgeNameplate12(cx, door.y - 47, '锈蚀隔栅', mobile05IsPhone() ? '用近战打碎' : key + ' · 近战打碎', '#ecc487');
  } else if (door.id === 'edge27') {
   if (player.x + player.w / 2 < forgeRooms460[28].x)
    forgeNameplate12(cx - 115, door.y - 47, '地热井检修门', '从退火工坊下到地热井，由内侧开启', '#e0c599');
  }
 }
 const run = forgeRun09;
 if (run?.kind !== 'escape' || run.phase13==='shaft19') return;
 const lift = platforms.find(p => p.lift13);
 if (lift && !lift.motion && lift.y === forgeRunLift132 && visible(lift.x - 40, lift.y - 138, lift.w + 80, 140)) {
  forgeNameplate12(lift.x + lift.w / 2, lift.y - 93, '竖井货梯',
   run.phase13 === 'dispatch' ? '等东侧调度台通电' : '通电 · 站稳上升', '#bde5d4');
 }
 const near = forgeSeals09().find(door => door.h > door.w && door.id !== 'pressure-grille13' &&
  Math.abs(player.x + 14 - door.x - door.w / 2) < 140 && player.y < door.y + door.h && player.y + player.h > door.y);
 if (near) {
  const center = near.x + near.w / 2;
  const labelX = center + (near.id.startsWith('west') ? 105 : -105);
  forgeNameplate12(labelX, player.y - 56, '隔离闸已落锁',
   run.phase13 === 'drain' ? '走泵房西侧安全出口' : '沿井内路线撤离', '#ffd0a1');
 }
};

const forgeAfterBefore15 = forgeAfter460;
forgeAfter460 = function () {
 forgeAfterBefore15();
 if (forgeRun09 || forgeTarget460) return;
 if (forgeNear460(9400, 2170, 82) && forge460.coolClear09) {
  forgeTarget460 = {kind: 'pressureDone15', label: '总阀 · 查看冷却状态'};
 } else {
  const door = forgeDoors460.find(d => d.id === 'edge27' && d.progress < .99 && forgeGateNear15(d, 110));
  if (door && player.on) {
   forgeTarget460 = player.x + player.w / 2 >= forgeRooms460[28].x
    ? {kind: 'archive', id: 28}
    : {kind: 'archiveDoor15', label: '查看地热井检修门'};
  }
 }
 if (forgeTarget460) forgeUi460();
};

const forgeInteractBefore15 = forgeInteract460;
forgeInteract460 = function () {
 const kind = forgeTarget460?.kind;
 if (level !== 2 || !playing || forgeRun09 || tutorialOpen455 || window.stardustSettingsPaused || portraitPaused || bagOpen459 ||
     !['archiveDoor15', 'pressureDone15'].includes(kind)) return forgeInteractBefore15();
 if (kind === 'pressureDone15') {
  forgeSay460('泄压已完成 · 冷却回路保持运转。' +
   (forge460.pressureBest132 ? '撤离纪录 ' + forge460.pressureBest132.toFixed(2) + ' 秒。' : ''), 6);
 } else {
  forgeSay460('从退火工坊的竖井下到地热井。到地热井左端的西门，直接互动拉下锁扣。', 8);
 }
 forgeUi460();
};

const forgeCatalog15 = {
 'forge-flask': [9, '守炉人的保温壶', '工匠街', '保温壶里还留着一点夜班的甜酒。', '收下时补一瓶蜜酿，星灯休息时至少补到一瓶。', '#edc383', 'lamp'],
 'forge-roster': [24, '无名工匠名册', '记忆库 · 锈蚀隔栅后', '修理工、厨师和看轨人的名字抄在同一册里。', '在地图的手记栏标出已读铭文与未读地点。', '#c9c5e4', 'book'],
 'forge-log': [25, '换班行车簿', '旧运煤道', '运煤员在交班页上记下了等车时捡到的星屑。', '区域图显示已探索房间里还没拾取的星屑数。', '#f4d49a', 'book'],
 'forge-lens': [27, '星核透镜', '星核观测室', '镜片曾对着远山，记录地下热流改变的时刻。', '地图提示已探索房间邻接的未探通道。', '#b9d9f0', 'lens'],
 'forge-sleeve': [28, '耐热瓶套', '地热井 · 稳压试验', '热井工人给蜜酿瓶编了一层可隔热的套子。', '饮用生命蜜酿后至少获得 0.6 秒受伤保护，仍回一颗心。', '#dca883', 'lamp'],
 'forge-regulator': ['regulator12', '压力调节器', '工匠街 · 调压器工位', '工作台上还刻着最后一位调压员的记号。', '让冷却总阀可以安全开启，使用后保留。', '#abd8cb', 'lens'],
 'forge-record': ['westRecords14', '复机记录', '地下档案 · 复机记录柜', '档案写着主炉停机前最后一次操作的顺序。', '带到记忆库的西线联锁台核对。', '#efe0bb', 'book'],
 'forge-receipt': ['westInterlock14', '西线联锁回执', '记忆库 · 西线联锁台', '联锁台确认了复机记录，并将回执送到炉心。', '与两路供能、中央炉和双哨停机共同解锁机庭。', '#aee2b6', 'book'],
};
for (const [id, [source, name, place, story, effect, color, shape]] of Object.entries(forgeCatalog15)) {
 const kind = shape === 'book' ? '文档' : id === 'forge-regulator' ? '探索工具' : '收藏品';
 lore4510[id] = {name, source: place, story, effect, color, shape,
  kind,
  trade: typeof source === 'number' ? '自动生效 · 无需装备' : '已取得的凭证随本轮旅程保存'};
}

const bagInscriptions15 = Object.entries(forgeNotes460).map(([id, [name, story]]) => {
 const entry = 'forge-note-' + id;
 lore4510[entry] = {name, story, kind: '文档', source: forgeRooms460[id].name,
  effect: '', trade: '', shape: 'book', color: '#c4cbb5'};
 return entry;
});
lore4510['moon-inscription'] = {
 name: '月纹碑文', kind: '文档', source: '月纹小庭', color: '#dfd5b5', shape: 'book',
 story: '「旧桥熄灭之后，我们仍为归来的人，留了一盏灯。」', effect: '', trade: '',
};
lore4510['gardener-note'] = {
 name: '园丁手记', kind: '文档', source: '封存雨室', color: '#acd6b8', shape: 'book',
 story: '林种留在萤火隐庭。引流轮转动后，清开潜流枯枝，把林种种在枯树庭。', effect: '', trade: '',
};
for (const id of ['moonfragment', 'seed', 'fragment']) lore4510[id].kind = '收藏品';
for (const id of ['leaf', 'lantern']) lore4510[id].kind = '探索工具';
groups4510.splice(1, 2,
 ['收藏品', ['moonfragment', 'seed', 'fragment', 'forge-flask', 'forge-lens', 'forge-sleeve']],
 ['文档', ['moon-inscription', 'gardener-note', 'forge-roster', 'forge-log', 'forge-record', 'forge-receipt', ...bagInscriptions15]],
 ['探索工具', ['leaf', 'lantern', 'forge-regulator']],
);

let bagForgeProgress15 = null;
let bagForestProgress15 = null;
function forgeBagOwns15(id) {
 if (id === 'moon-inscription') return relics459.owned.includes('moonfragment');
 if (id === 'gardener-note') return bagForestProgress15?.rootNote454 === true;
 if (id.startsWith('forge-note-')) return bagForgeProgress15?.notes.includes(Number(id.slice(11))) === true;
 const source = forgeCatalog15[id]?.[0];
 if (source === undefined) return relics459.owned.includes(id);
 if (typeof source === 'number') return bagForgeProgress15?.relics.includes(source) === true;
 return bagForgeProgress15?.[source] === true;
}
style459.textContent += `
 #bag459 #bagTabs4510 {flex-wrap:wrap}
 #bag459 #bagTabs4510 button[aria-selected="true"] {
  color:#f7e7c3;background:#344b45;border-color:#d2b978;
 }
 #bag459[data-bag-category="2"] #orbSlots459 {gap:8px;margin-top:14px}
 #bag459[data-bag-category="2"] .relic4510 {height:76px}
 #bag459[data-bag-category="2"] .relic4510 svg {height:48px;width:48px}
 #bag459 #detail4510 p:empty {display:none}
`;
const forgeRenderBagBefore15 = renderBag459;
renderBag459 = function () {
 const lampTab21 = tab4510 === groups4510.length;
 bag459.toggleAttribute('data-lamp21', lampTab21);
 if (lampTab21) tab4510 = 0;
 bagForgeProgress15 = level === 2 ? forge460 : forgeLoad460();
 bagForestProgress15 = level === 1 ? forestState : forestLoad();
 bag459.dataset.bagCategory = String(tab4510);
 forgeRenderBagBefore15();
 const [category, ids] = groups4510[tab4510];
 document.getElementById('trayTitle4510').textContent =
  category + ' · 已收录 ' + ids.filter(forgeBagOwns15).length;
 if (lampTab21) tab4510 = groups4510.length;
 srLampTab21(lampTab21);
};
stepBag4511 = function (code) {
 if (srBagEdge22(code)) return;
 const ids = visibleBagIds18();
 if (!ids.length) return;
 const grid = document.getElementById('orbSlots459');
 const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
 const step = {KeyA:-1, ArrowLeft:-1, KeyD:1, ArrowRight:1,
  KeyW:-columns, ArrowUp:-columns, KeyS:columns, ArrowDown:columns}[code] || 0;
 selected4510 = ids[(ids.indexOf(selected4510) + step + ids.length * 2) % ids.length];
 renderBag459();
 grid.querySelector('[aria-selected="true"]')?.scrollIntoView({block:'nearest', inline:'nearest'});
};

const forgeLatchOffset16 = 61;

function forgeDrawArchiveLatch16(room, visible) {
 const x = room.x + forgeLatchOffset16, y = room.f;
 if (!visible(x - 29, y - 117, 130, 117)) return;
 const open = forge460.archive;
 const lamp = open ? '#a9e3c4' : '#ffbf68';
 forgeLine460([[room.x, y - 77], [x - 17, y - 77], [x - 17, y - 56]], '#56656a', 6);
 forgePlate460(x - 24, y - 12, 48, 12, '#556570', 3);
 forgePlate460(x - 18, y - 70, 36, 62, '#304a57', 4);
 forgeGlowArt04(x, y - 62, 33, open ? '#95e0bb3c' : '#ffbd645e');
 forgeDiscArt12(x, y - 62, 4, lamp);
 forgeDiscArt12(x, y - 31, 9, '#142933');
 forgeLine460([[x, y - 31], [x + 12, y - (open ? 16 : 48)]], '#c5b493', 5);
 forgeDiscArt12(x + 12, y - (open ? 16 : 48), 5, lamp);
 const door = forgeDoors460.find(d => d.id === 'edge27');
 if (door && forgeGateNear15(door, 235) && player.x + player.w / 2 >= room.x) {
  forgeNameplate12(x + 48, y - 106, '检修门锁扣', open ? '已打开 · 通往星核观测室' :
   mobile05IsPhone() ? '点屏幕下方的互动按钮' : 'R · 拉下锁扣', lamp);
 }
}

const forgeViewBefore16 = forgeRoomViewPlan04;
forgeRoomViewPlan04 = function () {
 const view = forgeViewBefore16();
 for (const lava of forgeLava460) {
  const floor = forgeRooms460[lava.room].f, center = lava.x + lava.w / 2;
  // Extend only the spillway cut-out. Keep the rest of the wall mask intact.
  const alpha = view.layers.reduce((value, layer) =>
   center > layer.x && center < layer.x + layer.w && floor >= layer.y && floor <= layer.y + layer.h
    ? Math.max(value, layer.alpha) : value, 0);
  if (alpha <= .01) continue;
  const recess = {x: lava.x - 24, y: floor - 14, w: lava.w + 48, h: 123};
  view.layers.push({...recess, alpha});
  view.rects.push(recess);
 }
 return view;
};

const forgeTempo16 = new Map([
 ...forgeExploration14.map(track => [track, 60 / 92]),
 [forgeCombatMusic14, 60 / 138],
]);
let forgeMusicCue16 = null;

function forgeAtMusicCue16(old, target) {
 const beat = forgeTempo16.get(old);
 if (!beat || !forgeMusicGain14.has(target) || old.paused) {
  forgeMusicCue16 = null;
  return true;
 }
 const position = old.currentTime;
 if (forgeMusicCue16?.old !== old || forgeMusicCue16.target !== target) {
  forgeMusicCue16 = {old, target, start: position, at: Math.ceil(position / beat) * beat};
 }
 // The final beat can end at the loop seam, including codec rounding.
 if (position < forgeMusicCue16.start - .1 || position + .018 >= forgeMusicCue16.at) {
  forgeMusicCue16 = null;
  return true;
 }
 return false;
}

function forgeFadeLength16(target, aligned) {
 if (aligned) return 60 / 92;
 if (target === forgeCombatMusic14 || target === forgeWardenMusic17) return .62;
 if (target === forgeEscapeMusic14) return .85;
 if (forgeMusicGain14.has(target)) return 1.22;
 return 1.8;
}

