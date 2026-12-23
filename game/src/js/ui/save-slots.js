// Existing chapter code uses the live keys. Only this module moves them between slots.
const srSaveSlots = (() => {
 const MAX_SLOTS = 4, META = 'sr_slots_meta_v1', INTENT = document.getElementById('frontEnd').dataset.slotIntent;
 const slotKey = slot => 'sr_slot_data_' + slot + '_v1';
 const progressKeys = new Set([
  'stardust_moon_journey_v43', 'stardust_moon_checkpoint_v42', 'stardust_moon22hint',
  'stardust_forest_journey_v44', 'stardust_forest_backup', 'stardust_twig22',
  'stardust_factory_layout04', 'stardust_mobs22', 'stardust_wind_v470', 'stardust_mirror_v55',
  'stardust_growth30', 'stardust_lamp21', 'stardust_orb_migration4510', 'stardust_journey_bag4511',
  'stardust_revisit33', 'stardust_explored455', 'stardust_menu_recent', 'stardust_dev_unlocks46'
 ]);
 const preferences = new Set([
  'stardust4312_touch_layout', 'stardust449_direction_mode', 'stardust-combat-layout',
  'stardust-v434-visibility', 'stardust_avatar_v421', 'stardust_mobile_quality05',
  'stardust_settings_v1',
  // Accept obsolete preference names in flat backups only. importSlot discards them.
  'stardust_muted', 'stardust_music43', 'stardust_moonDuel43', 'stardust_forest_music458',
  'stardust_forge_score14', 'stardust_milestoneSound456', 'stardust_tutorial455', 'stardust_guide21'
 ]);
 const isProgressKey = key => progressKeys.has(key) || /^(stardust_relics|stardust_map37)/.test(key);
 const isPreference = key => preferences.has(key) || /^(stardust443_keymap|stardust_perf24)/.test(key);
 const validSlot = slot => Number.isInteger(slot) && slot >= 1 && slot <= MAX_SLOTS;
 const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
 const isStamp = value => Number.isFinite(value) && value > 0;
 const parse = raw => { try { return JSON.parse(raw); } catch { return null; } };
 const blank = () => ({v: 1, updatedAt: null, data: {}});
 let activeSlot = 1, ready = false, replacing = false, practice = false, lastWrite = null, lastError = null;
 let channel;

 function report(error) {
  lastError = error.message;
  window.dispatchEvent(new CustomEvent('sr-save-slots-error', {detail: error}));
 }
 function requireSlot(slot) {
  if (!validSlot(slot)) throw Error('存档位必须是 1 到 4 的整数。');
 }
 function assertCurrent() {
  if (!ready) throw Error(lastError || '无法读取存档位。');
  if (replacing || parse(window.localStorage.getItem(META))?.activeSlot !== activeSlot) {
   throw Error('存档位已变更，等待页面重新载入。');
  }
 }
 function liveData() {
  const store = window.localStorage;
  const keys = Object.keys(store).filter(isProgressKey).sort();
  return Object.fromEntries(keys.map(key => [key, store.getItem(key)]).filter(([, value]) => value !== null));
 }
 function validSnapshot(snapshot) {
  return snapshot?.v === 1 && (snapshot.updatedAt === null || isStamp(snapshot.updatedAt)) &&
   isObject(snapshot.data) && Object.entries(snapshot.data).every(([key, value]) => isProgressKey(key) && typeof value === 'string');
 }
 function readSnapshot(slot) {
  const raw = window.localStorage.getItem(slotKey(slot));
  if (raw === null) return blank();
  const snapshot = parse(raw);
  if (!validSnapshot(snapshot)) throw Error('存档位 ' + slot + ' 的备份格式无效。');
  return snapshot;
 }
 function applyChanges(changes) {
  const applied = [];
  try {
   for (const [store, key, value] of changes) {
    const old = store.getItem(key);
    if (old === value) continue;
    if (value === null) store.removeItem(key);
    else store.setItem(key, value);
    applied.push([store, key, old]);
   }
  } catch (error) {
   try {
    for (const [store, key, old] of applied.reverse()) {
     if (old === null) store.removeItem(key);
     else store.setItem(key, old);
    }
   } catch (rollbackError) {
    throw Error('存档写入失败，且浏览器未能完整回滚。', {cause: rollbackError});
   }
   throw Error('浏览器未能写入存档，操作已撤回。请检查存储权限和空间。', {cause: error});
  }
 }
 function saveLive() {
  assertCurrent();
  const store = window.localStorage, key = slotKey(activeSlot), data = liveData();
  const previous = parse(store.getItem(key));
  const keys = Object.keys(data);
  if (!keys.length) {
   store.removeItem(key);
   return blank();
  }
  if (validSnapshot(previous) && keys.length === Object.keys(previous.data).length &&
      keys.every(key => previous.data[key] === data[key])) return previous;
  const snapshot = {v: 1, updatedAt: lastWrite || Date.now(), data};
  applyChanges([[store, key, JSON.stringify(snapshot)]]);
  return snapshot;
 }
 function syncActive() {
  // Flush the map's buffered discoveries before copying the live keys.
  assertCurrent();
  if (!practice && !m37Save()) throw Error('地图探索记录写入失败，请检查浏览器存储空间。');
  return saveLive();
 }

 function summarize(slot, {data, updatedAt}) {
  const at = key => parse(data[key]);
  const g = at('stardust_growth30');
  const moon = parse(data.stardust_moon_journey_v43 || data.stardust_moon_checkpoint_v42);
  const forest = at('stardust_forest_journey_v44');
  const forge = at('stardust_factory_layout04');
  const wind = at('stardust_wind_v470');
  const mirror = at('stardust_mirror_v55');
  const windLamp = WIND_LAMPS23.find(lamp => lamp.id === wind?.lamp);
  const mirrorLamp = typeof M55_LAMPS !== 'undefined' ? M55_LAMPS.find(lamp => lamp.id === mirror?.lamp) : null;
  const hasMoon = (moon?.version === 42 || moon?.version === 43) && MOON_SAFE_X22.includes(moon.x);
  const hasForest = forest?.version === FOREST_SAVE_VERSION && isObject(forest.progress);
  const hasForge = forge?.region === 'factory04' && forge.schema === 4;
  const hasWind = wind?.v === 1 && !!windLamp;
  const hasMirror = mirror?.v === 55 && !!mirrorLamp;
  const furthestChapter = hasMirror ? 5 : hasWind ? 4 : hasForge ? 3 : hasForest ? 2 : hasMoon ? 1 : 0;
  const forestCp = forestCheckpoints.find(cp => cp.id === forest?.progress?.checkpoint);
  const forgeCp = forgeLampIds460.includes(forge?.checkpoint) ? forge.checkpoint : 0;
  const moonPlace = hasMoon && (MOON_LAMPS22.find(lamp => lamp.spawn === moon.x)?.name ||
   ({65: '月之门扉', 1730: '断桥之庭', 3510: '坠星石阶', 4665: '月轮之门'})[moon.x]);
  const recent = at('stardust_menu_recent');
  const last = Number.isInteger(recent?.last) ? recent.last + 1 : 0;
  const hasChapter = [false, hasMoon, hasForest, hasForge, hasWind, hasMirror];
  // The most recent visit also covers trials without a resumable checkpoint.
  const currentChapter = last >= 1 && last <= levelName.length ? last : furthestChapter || 1;
  const places = ['', moonPlace, FOREST_CP_NAMES[forestCp?.id || 'entry'], forgeRooms460[forgeCp]?.name, windLamp?.name, mirrorLamp?.name];
  const currentPlace = (hasChapter[currentChapter] && places[currentChapter]) || levelName[currentChapter - 1].split('：')[1];
  const lampCapacity = Number.isInteger(g?.lamp?.capacity) ? Math.max(3, Math.min(SR_MAX_CAPACITY21, g.lamp.capacity)) : 3;
  const shards = Array.isArray(g?.shards) ? g.shards.filter(id => typeof id === 'string').length : 0;
  const cores = Array.isArray(g?.cores) ? g.cores.filter(id => id >= 0 && id < 5).length : 0;
  const lampsTotal = (hasMoon ? MOON_SAFE_X22.filter(x => x !== 65 && x <= moon.x).length : 0) +
   (hasForest ? forestCheckpoints.filter(cp => cp.id === (forestCp?.id || 'entry') ||
    (Array.isArray(forest.progress.visited) && forest.progress.visited.includes(cp.id))).length : 0) +
   (hasForge ? forgeLampIds460.filter(id => id === 0 || (Array.isArray(forge.lamps) && forge.lamps.includes(id))).length : 0) +
   (hasWind ? WIND_LAMPS23.filter(lamp => lamp === windLamp || wind.flags?.['lamp_' + lamp.id]).length : 0) +
   (hasMirror && Array.isArray(mirror.lamps) ? mirror.lamps.length : 0);
  const stamps = [updatedAt, moon?.stamp, forest?.stamp, forge?.stamp, wind?.stamp, mirror?.stamp]
   .concat(Object.values(recent?.at || {}));
  const lastPlayedAt = [recent?.at?.[currentChapter - 1], [null, moon, forest, forge, wind, mirror][currentChapter]?.stamp, updatedAt].find(isStamp);
  return {
   slot, active: slot === activeSlot, empty: !Object.keys(data).length,
   updatedAt: stamps.reduce((latest, stamp) => isStamp(stamp) && stamp > latest ? stamp : latest, null),
   needle: Math.max(1, Math.min(5, g?.needle | 0)), maxHp: Math.max(3, 3 + Math.floor(shards / 4) + (Number.isInteger(g?.devHeartOffset) ? g.devHeartOffset : 0)),
   dust: Math.max(0, Math.floor(g?.stardust ?? g?.ore) || 0), shards, cores, lampsTotal, lampCapacity,
   furthestChapter, chapterLabel: CH30[furthestChapter - 1] || '', place: places[furthestChapter],
   currentChapter, currentPlace, lastPlayedAt
  };
 }
 function list() {
  assertCurrent();
  return Array.from({length: MAX_SLOTS}, (_, i) => {
   const slot = i + 1;
   if (slot !== activeSlot) return summarize(slot, readSnapshot(slot));
   const stored = parse(window.localStorage.getItem(slotKey(slot)));
   return summarize(slot, {data: liveData(), updatedAt: lastWrite ?? stored?.updatedAt});
  });
 }

 function stopOutgoingPage() {
  replacing = true;
  playing = false;
  m37Dirty = false;
 }
 function replaceActive(slot, snapshot, {intent, replaceSnapshot = false} = {}) {
  const store = window.localStorage;
  const outgoing = Object.keys(liveData()).map(key => [store, key, null]);
  const incoming = Object.entries(snapshot.data).map(([key, value]) => [store, key, value]);
  const changes = [...outgoing, ...incoming];
  if (replaceSnapshot) changes.push([store, slotKey(slot), Object.keys(snapshot.data).length ? JSON.stringify(snapshot) : null]);
  if (slot !== activeSlot) changes.push([store, META, JSON.stringify({v: 1, activeSlot: slot})]);
  // Session storage is required only when an intent actually needs to survive reload.
  if (intent !== undefined) {
   const payload = JSON.stringify(intent);
   if (payload === undefined) throw Error('存档位启动意图必须是 JSON 数据。');
   changes.push([window.sessionStorage, INTENT, JSON.stringify({slot, intent: JSON.parse(payload)})]);
  }
  applyChanges(changes);
  if (intent === undefined) {
   try { window.sessionStorage.removeItem(INTENT); } catch {}
  }
  stopOutgoingPage();
  if (replaceSnapshot) channel?.postMessage(slot);
  activeSlot = slot;
  location.reload();
 }
 function switchSlot(slot, {intent} = {}) {
  requireSlot(slot);
  assertCurrent();
  const target = slot === activeSlot ? null : readSnapshot(slot);
  if (!practice && playing && level === 2 && !forgeSave460()) throw Error('第三章存档写入失败，未切换存档位。');
  const current = syncActive();
  if (slot === activeSlot && intent === undefined) return;
  replaceActive(slot, target || current, {intent});
 }
 function clearSlot(slot, {intent} = {}) {
  requireSlot(slot);
  assertCurrent();
  if (slot === activeSlot) return replaceActive(slot, blank(), {intent, replaceSnapshot: true});
  applyChanges([[window.localStorage, slotKey(slot), null]]);
  return list();
 }
 function exportSlot(slot) {
  requireSlot(slot);
  assertCurrent();
  return JSON.stringify(slot === activeSlot ? syncActive() : readSnapshot(slot), null, 2);
 }
 function importSlot(slot, text, {intent} = {}) {
  requireSlot(slot);
  assertCurrent();
  const input = parse(text);
  if (!isObject(input)) throw Error('请提供有效的存档 JSON。');
  let snapshot = input;
  if (!Object.hasOwn(input, 'v')) {
   // Previous F9 exports were flat and contained device preferences.
   const entries = Object.entries(input);
   if (!entries.every(([key, value]) => (isProgressKey(key) || isPreference(key)) && typeof value === 'string')) {
    throw Error('旧版备份中有无法识别的存档键或值。');
   }
   snapshot = {v: 1, updatedAt: Date.now(), data: Object.fromEntries(entries.filter(([key]) => isProgressKey(key)))};
   if (!Object.keys(snapshot.data).length) throw Error('旧版备份没有可导入的游戏进度。');
  }
  if (!validSnapshot(snapshot)) throw Error('存档格式不支持，或包含非进度键。');
  validateImportedProgress(snapshot.data);
  snapshot = {v: 1, updatedAt: snapshot.updatedAt, data: snapshot.data};
  const count = Object.keys(snapshot.data).length;
  if (slot === activeSlot) replaceActive(slot, snapshot, {intent, replaceSnapshot: true});
  else applyChanges([[window.localStorage, slotKey(slot), count ? JSON.stringify(snapshot) : null]]);
  return count;
 }
 function validateImportedProgress(data) {
  // Chapter loaders handle their own schema migrations. Check values used directly at boot.
  const objects = [
   'stardust_moon_journey_v43', 'stardust_moon_checkpoint_v42', 'stardust_forest_journey_v44',
   'stardust_factory_layout04', 'stardust_wind_v470',
   'stardust_growth30', 'stardust_lamp21', 'stardust_relics459', 'stardust_journey_bag4511',
   'stardust_revisit33', 'stardust_map37', 'stardust_menu_recent', 'stardust_dev_unlocks46',
   'stardust_moon22hint', 'stardust_mobs22'
  ];
  for (const key of objects) {
   if (Object.hasOwn(data, key) && !isObject(parse(data[key]))) throw Error('存档内容无效 · ' + key);
  }
  if (Object.hasOwn(data, 'stardust_explored455') && !Array.isArray(parse(data.stardust_explored455))) {
   throw Error('存档内容无效 · stardust_explored455');
  }
  const flasks = parse(data.stardust_forest_journey_v44)?.progress?.flasks452;
  if (flasks != null && !Array.isArray(flasks) && typeof flasks !== 'string') {
   throw Error('存档内容无效 · 第二章补给数据');
  }
  const lamp = parse(data.stardust_growth30)?.lamp;
  if (lamp && (!isObject(lamp) || !Array.isArray(lamp.owned) || !Array.isArray(lamp.equipped) ||
    !Array.isArray(lamp.best) || lamp.best.length < levelName.length ||
    !Array.isArray(lamp.found) || lamp.found.length < levelName.length || !lamp.found.every(Array.isArray))) {
   throw Error('存档内容无效 · 星灯成长数据');
  }
  const legacyLamp = parse(data.stardust_lamp21);
  if (legacyLamp?.owned != null && !Array.isArray(legacyLamp.owned) && typeof legacyLamp.owned !== 'string') {
   throw Error('存档内容无效 · 旧版星灯数据');
  }
 }
 function consumeIntent() {
  const store = window.sessionStorage;
  const entry = parse(store.getItem(INTENT));
  store.removeItem(INTENT);
  return entry?.slot === activeSlot ? entry.intent : undefined;
 }

 // Scope the guard to the main game bundle. Device preference writes bypass it.
 const storage = {
  getItem: key => window.localStorage.getItem(key),
  setItem(key, value) {
   if (isProgressKey(key)) {
    if (replacing || practice) return;
    if (ready) assertCurrent();
    window.localStorage.setItem(key, value);
    lastWrite = Date.now();
   } else window.localStorage.setItem(key, value);
  },
  removeItem(key) {
   if (isProgressKey(key)) {
    if (replacing || practice) return;
    if (ready) assertCurrent();
   }
   window.localStorage.removeItem(key);
  }
 };
 try {
  const store = window.localStorage, raw = store.getItem(META);
  if (raw === null) {
   const data = liveData(), changes = [];
   if (Object.keys(data).length) changes.push([store, slotKey(1), JSON.stringify({v: 1, updatedAt: Date.now(), data})]);
   changes.push([store, META, JSON.stringify({v: 1, activeSlot: 1})]);
   applyChanges(changes);
  } else {
   const meta = parse(raw);
   if (meta?.v !== 1 || !validSlot(meta.activeSlot)) throw Error('存档位信息无效，当前进度仍保存在浏览器中。');
   activeSlot = meta.activeSlot;
  }
  ready = true;
 } catch (error) {
  report(error);
 }
 function reloadOtherPage() {
  if (replacing) return;
  stopOutgoingPage();
  location.reload();
 }
 window.addEventListener('storage', event => {
  if (ready && event.key === META && parse(event.newValue)?.activeSlot !== activeSlot) reloadOtherPage();
 });
 if (typeof BroadcastChannel === 'function') {
  channel = new BroadcastChannel(META);
  channel.onmessage = event => { if (ready && event.data === activeSlot) reloadOtherPage(); };
 }
 function onUnload() {
  if (!ready || replacing) return;
  try {
   if (parse(window.localStorage.getItem(META))?.activeSlot === activeSlot) syncActive();
  } catch (error) { report(error); }
 }
 // Register after the chapter and map handlers, so their last writes enter the snapshot.
 document.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('beforeunload', onUnload);
  window.addEventListener('pagehide', onUnload);
 }, {once: true});
 return {
  MAX_SLOTS, getActiveSlot: () => activeSlot, get lastError() { return lastError; },
  syncActive, list, switchSlot, clearSlot, exportSlot, importSlot, consumeIntent,
  storage, setPractice: on => { practice = on; }
 };
})();
window.srSaveSlots = srSaveSlots;
const localStorage = srSaveSlots.storage;
