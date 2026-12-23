// Device preferences stay outside the four progress slots. Only migrate active controls.
const settings69 = window.stardustSettings = (() => {
 const key = 'stardust_settings_v1';
 const defaults = Object.freeze({
  masterVolume: 1, bgmVolume: .85, sfxVolume: .9, muted: false,
  quality: 0, qualityAuto: true, mobileQuality: 'clear',
  vibration: true, hitstop: true
 });
 const subscribers = new Set();
 function merge(base, patch) {
  const next = {...base};
  for (const field of Object.keys(defaults)) {
   const value = patch?.[field];
   if (typeof defaults[field] === 'boolean') {
    if (typeof value === 'boolean') next[field] = value;
   } else if (field === 'quality') {
    if ([0,1,2].includes(value)) next[field] = value;
   } else if (field === 'mobileQuality') {
    if (value === 'clear' || value === 'battery') next[field] = value;
   } else if (Number.isFinite(value)) next[field] = Math.min(1, Math.max(0, value));
  }
  return Object.freeze(next);
 }
 let hasSavedQuality = false;
 function read() {
  try {
   const saved = JSON.parse(localStorage.getItem(key));
   if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    hasSavedQuality = [0,1,2].includes(saved.quality);
    return merge(defaults, saved);
   }
  } catch {}
  try {
   const quality = localStorage.getItem('stardust_perf24');
   hasSavedQuality = ['0','1','2'].includes(quality);
   return merge(defaults, {
    muted: localStorage.getItem('stardust_muted') === '1',
    quality: Number(quality),
    mobileQuality: localStorage.getItem('stardust_mobile_quality05')
   });
  } catch { return defaults; }
 }
 let state = read();
 function persist() {
  // Private browsing may disallow writes. The current session remains usable.
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
 }
 persist();
 function set(patch) {
  const previous = state;
  const next = merge(state, patch);
  if (Object.keys(next).every(field => previous[field] === next[field])) return state;
  state = next;
  persist();
  for (const notify of subscribers) notify(next, previous);
  return next;
 }
 function subscribe(notify) {
  subscribers.add(notify);
  return () => subscribers.delete(notify);
 }
 return Object.freeze({defaults, hasSavedQuality, get: () => state, set, subscribe});
})();
