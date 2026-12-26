/* ---------------- 星能 + 蓄力斩 ----------------
   命中敌人 +1 格（最多 6 格，以后可以用「星能扩容」加格子）；蓄力斩不消耗星能。
   以后的「星技」「星愈」都从这里花——和丝之歌的丝线是同一种循环：打出去 → 攒起来 → 用掉。 */
let g30En=0,g30EnMax=6;
const C30={hold:0,charge:0,full:false,snd:null,motes:[],flash:0,fireId:-1,impactPlayed:false};
const C30_DELAY=.2,C30_FULL=.75,C30_COST=0;
function g30EnRender(pop){const el=g30Hud.querySelector('.g30en');if(!el)return;if(el.children.length!==g30EnMax)el.innerHTML='<i></i>'.repeat(g30EnMax);
 [...el.children].forEach((x,i)=>{x.classList.toggle('on',i<g30En);if(pop&&i===g30En-1){x.classList.add('pop');setTimeout(()=>x.classList.remove('pop'),160)}});el.classList.toggle('ready',g30En>=4)}
function g30EnGain(n){const b=g30En;g30En=Math.min(g30EnMax,g30En+n);if(g30En>b){g30EnRender(true);if(g30En===g30EnMax)g30Voice(1975.5,0,.5,.008,[1,2],[1,.2])}}
function g30EnSpend(n){g30En=Math.max(0,g30En-n);g30EnRender()}
g30EnRender();
const C30S={
 start(){
  const out=g30Out();if(!out)return null;
  const c=music,t=c.currentTime,env=c.createGain();
  env.connect(out);
  const voices=[['triangle',98,147,.59],['sine',147,220,.31],['sine',440,587,.085]].map(([wave,lo,hi,weight])=>{
   const o=c.createOscillator(),g=c.createGain();
   o.type=wave;o.frequency.setValueAtTime(lo,t);o.frequency.exponentialRampToValueAtTime(hi,t+C30_FULL);
   g.gain.value=weight;o.connect(g);g.connect(env);o.start(t);o.stop(t+C30_FULL+.65);
   return o;
  });
  sfxEnsureNoise48(c);
  const air=c.createBufferSource(),band=c.createBiquadFilter(),wind=c.createGain();
  air.buffer=sfxState48.white;air.loop=true;band.type='bandpass';band.Q.value=.86;
  band.frequency.setValueAtTime(380,t);band.frequency.exponentialRampToValueAtTime(3400,t+C30_FULL);
  wind.gain.value=1.65;air.connect(band);band.connect(wind);wind.connect(env);
  air.start(t);air.stop(t+C30_FULL+.65);voices.push(air);
  const a=env.gain;
  a.setValueAtTime(0,t);a.linearRampToValueAtTime(.034,t+.14);
  a.exponentialRampToValueAtTime(.105,t+C30_FULL);
  a.exponentialRampToValueAtTime(.0001,t+C30_FULL+.5);
  return {stop(){
   const n=c.currentTime;
   a.cancelAndHoldAtTime(n);a.linearRampToValueAtTime(0,n+.035);
   voices.forEach(o=>o.stop(n+.04));
  }};
 },
 full(){
  g30Voice(1860,0,.25,.045,[1,1.56,2.34],[1,.58,.35],.003);
  g30Noise(0,.12,.055,4800,.85);
 }
};
const mendCost41 = 4, mendDuration41 = .9;
const mendDuration66 = () => (typeof srHas21 === 'function' && srHas21('springpulse')) ? mendDuration41 * .75 : mendDuration41;
let mendCast41 = null, srSpringPulseT66 = 0;
const mendFx58 = { motes: [], hearts: [], rings: [], burst: 0, burstX: 0, burstY: 0, snd: null };
const mendButton41 = document.createElement('button');
mendButton41.type = 'button';
mendButton41.id = 'mend41';
mendButton41.textContent = '凝息';
mendButton41.title = '站定凝息 · 4 格星能恢复 2 心';
g30Hud.querySelector('.g30q').after(mendButton41);

// 专属凝息星华真乐器立体音效：优先播放 FluidSynth 竖琴/钢片琴/长笛/大提琴实录采样（支持中途 65ms 无咔哒柔滑淡出）
const MEND_SND58 = {
 start() {
  const out = g30Out(); if (!out) return null;
  const c = music, t = c.currentTime;
  const buf = typeof sfxBuffers50 !== 'undefined' ? sfxBuffers50.get('mend_charge') : null;
  if (buf && !muted) {
   const src = c.createBufferSource(), env = c.createGain();
   src.buffer = buf;
   env.gain.setValueAtTime(.0001, t);
   env.gain.exponentialRampToValueAtTime(.92, t + .04);
   src.connect(env); env.connect(out);
   src.start(t);
   return {
    stop() {
     const n = c.currentTime;
     try { env.gain.cancelAndHoldAtTime(n); } catch { env.gain.cancelScheduledValues(n); }
     env.gain.linearRampToValueAtTime(.0001, n + .065);
     try { src.stop(n + .075); } catch {}
    }
   };
  }
  const env = c.createGain();
  env.connect(out);
  const voices = [
   ['sine', 293.7, 440.0, .42],
   ['triangle', 440.0, 587.3, .24]
  ].map(([wave, lo, hi, wt]) => {
   const o = c.createOscillator(), gn = c.createGain();
   o.type = wave; o.frequency.setValueAtTime(lo, t); o.frequency.exponentialRampToValueAtTime(hi, t + mendDuration41);
   gn.gain.value = wt; o.connect(gn); gn.connect(env);
   o.start(t); o.stop(t + mendDuration41 + .2);
   return o;
  });
  const a = env.gain;
  a.setValueAtTime(.0001, t); a.exponentialRampToValueAtTime(.055, t + mendDuration41);
  return {
   stop() {
    const n = c.currentTime;
    try { a.cancelAndHoldAtTime(n); } catch { a.cancelScheduledValues(n); }
    a.linearRampToValueAtTime(.0001, n + .06);
    voices.forEach(o => { try { o.stop(n + .07); } catch {} });
   }
  };
 },
 bloom() {
  if (typeof sfxBuffers50 !== 'undefined' && sfxBuffers50.get('mend_bloom')) {
   sfx('mend_bloom'); return;
  }
  [587.3, 740.0, 880.0, 1174.7].forEach((f, i) => {
   g30Voice(f, i * .038, 1.35, .032, [1, 2, 3.01], [1, .28, .08], .006);
  });
 },
 cancel() {
  if (typeof sfxBuffers50 !== 'undefined' && sfxBuffers50.get('mend_cancel')) {
   sfx('mend_cancel'); return;
  }
  g30Noise(0, .14, .014, 900, .7, 'lowpass');
 }
};

function mendLabel41() {
 mendButton41.textContent = mobile05IsPhone() || km.KeyF ? '✧ 凝息' : '✧ 凝息 F';
}
mendLabel41();
document.addEventListener('stardust-key-labels', mendLabel41);

function mendStill41() {
 return player.on && !player.dash && player.attack <= 0 && !player.climb45 &&
  !['left','right','jump','dash','attack','ranged'].some(input);
}
function startMend41() {
 if (!mobile05CanAct() || srPaused21 || srFreeze22 || mendCast41) return;
 if (player.hp >= growthMaxHp30()) { srToast21('生命已满'); return; }
 if (g30En < mendCost41) { srToast21('凝息需要 4 格星能 · 普通近战命中积攒'); return; }
 if (!mendStill41()) { srToast21('落地站稳后凝息'); return; }
 mendCast41 = { hp: player.hp, inv: player.inv, elapsed: 0, midPulse: false };
 mendFx58.snd?.stop();
 mendFx58.snd = MEND_SND58.start();
 mendButton41.classList.add('mend-casting');
 mendButton41.classList.remove('mend-ready');
 mendButton41.textContent = '✦ 凝息中';
 const cx = player.x + player.w / 2, cy = player.y + player.h * .52;
 mendFx58.rings.push({ x: cx, y: cy, r: 44, toR: 16, life: .28, max: .28, col: '#9efbe0', w: 2 });
}
function endMend41(cancelled = false) {
 mendFx58.snd?.stop();
 mendFx58.snd = null;
 if (cancelled && mendCast41 && player) {
  const cx = player.x + player.w / 2, cy = player.y + player.h * .5;
  MEND_SND58.cancel();
  mendFx58.rings.push({ x: cx, y: cy, r: 24, toR: 54, life: .26, max: .26, col: '#8fd7e8', w: 1.5 });
  for (let i = 0; i < 10; i++) {
   const a = (i / 10) * Math.PI * 2 + Math.random() * .3;
   mendFx58.motes.push({
    x: cx + Math.cos(a) * 14, y: cy + Math.sin(a) * 14,
    vx: Math.cos(a) * (75 + Math.random() * 45), vy: Math.sin(a) * (65 + Math.random() * 40) - 18,
    r: 2.2, life: .35, max: .35, col: '#b8f0ff', out: true
   });
  }
 }
 mendCast41 = null;
 mendButton41.classList.remove('mend-casting');
 mendLabel41();
 mendButton41.style.removeProperty('--mend-progress');
}
function tickMend41(dt) {
 // 春脉回春（枯树庭古树赠礼）：每 9 秒轻缓回复 1 格星能（上限 4 格），全章节生效
 if (playing && player && player.hp > 0 && !srPaused21 && !srFreeze22 && typeof srHas21 === 'function' && srHas21('springpulse')) {
  if (g30En < 4) {
   srSpringPulseT66 += dt;
   if (srSpringPulseT66 >= 9) {
    srSpringPulseT66 = 0;
    g30EnGain(1);
    burst(player.x + 14, player.y + 18, '#b8ffd9', 8);
   }
  } else {
   srSpringPulseT66 = 0;
  }
 } else {
  srSpringPulseT66 = 0;
 }
 // 实时更新左上胶囊的「可凝息提醒光晕」（残血且星能>=4时轻柔呼吸提醒）
 if (player && !mendCast41) {
  const canMend = g30En >= mendCost41 && player.hp < growthMaxHp30();
  mendButton41.classList.toggle('mend-ready', canMend);
 }
 // 更新星华粒子、飘升星心与光环衰减（即便凝息结束也能丝滑播完余韵！）
 mendFx58.burst = Math.max(0, mendFx58.burst - dt);
 for (let i = mendFx58.rings.length - 1; i >= 0; i--) {
  const r = mendFx58.rings[i];
  if ((r.life -= dt) <= 0) mendFx58.rings.splice(i, 1);
 }
 for (let i = mendFx58.hearts.length - 1; i >= 0; i--) {
  const h = mendFx58.hearts[i];
  if ((h.life -= dt) <= 0) { mendFx58.hearts.splice(i, 1); continue; }
  h.y += h.vy * dt;
  h.x += Math.sin(time * 5 + h.ph) * 18 * dt;
 }
 const px = player ? player.x + player.w / 2 : 0, py = player ? player.y + player.h * .52 : 0;
 for (let i = mendFx58.motes.length - 1; i >= 0; i--) {
  const m = mendFx58.motes[i];
  if ((m.life -= dt) <= 0) { mendFx58.motes.splice(i, 1); continue; }
  if (m.out) {
   m.x += m.vx * dt; m.y += m.vy * dt; m.vx *= .94; m.vy *= .94;
  } else {
   // 螺旋向主角胸口聚拢的翡翠星瓣光粒！
   m.ang += m.spin * dt;
   m.rad = Math.max(4, m.rad - m.pull * dt);
   m.x = px + Math.cos(m.ang) * m.rad;
   m.y = py + Math.sin(m.ang) * m.rad * .85;
  }
 }

 const cast = mendCast41;
 if (!cast) return;
 if (!mobile05CanAct() || !mendStill41() || player.hp !== cast.hp ||
     player.inv > cast.inv || g30En < mendCost41) { endMend41(true); return; }
 cast.inv = player.inv;
 cast.elapsed += dt;
 const curMendDur = mendDuration66();
 const frac = Math.min(1, cast.elapsed / curMendDur);

 // 凝息聚气期间持续向心吸入翡翠与金白星华光粒
 if (Math.random() < dt * (34 + frac * 30)) {
  const ang = Math.random() * Math.PI * 2;
  mendFx58.motes.push({
   ang, rad: 48 + Math.random() * 28,
   spin: (Math.random() < .5 ? 1 : -1) * (2.6 + frac * 2.4),
   pull: 72 + frac * 68,
   x: px + Math.cos(ang) * 56, y: py + Math.sin(ang) * 48,
   r: 1.6 + Math.random() * 1.9, life: .48, max: .48,
   col: Math.random() < .32 ? '#fff4c2' : '#96fce0', out: false
  });
 }
 // 50% 节奏脉动提示（无需看左上角即可凭节奏盲操！）
 if (!cast.midPulse && frac >= .5) {
  cast.midPulse = true;
  mendFx58.rings.push({ x: px, y: py, r: 46, toR: 12, life: .24, max: .24, col: '#d8fff0', w: 2.2 });
  g30Voice(587.3, 0, .18, .016, [1, 2], [1, .25], .005);
 }

 if (cast.elapsed < curMendDur) {
  mendButton41.style.setProperty('--mend-progress', Math.round(100 * frac) + '%');
  return;
 }

 // 满愈绽放高潮！回 2 心 + 柔和顿帧 + 双星心飘升 + 翡翠光波 + 顶部心条共鸣！
 const beforeHp = player.hp;
 g30EnSpend(mendCost41);
 player.hp = Math.min(growthMaxHp30(), player.hp + 2);
 const gained = Math.max(1, player.hp - beforeHp);
 srHp21();
 if (typeof hpEl !== 'undefined' && hpEl) {
  hpEl.classList.remove('g30grow');
  void hpEl.offsetWidth;
  hpEl.classList.add('g30grow');
 }
 combatHitstop = Math.max(combatHitstop, .03);
 mendFx58.burst = .46;
 mendFx58.burstX = px; mendFx58.burstY = py;
 mendFx58.rings.push(
  { x: px, y: py, r: 14, toR: 92, life: .44, max: .44, col: '#b8ffe8', w: 3.4 },
  { x: px, y: py, r: 8,  toR: 64, life: .34, max: .34, col: '#fff5c8', w: 2.0 }
 );
 for (let i = 0; i < gained; i++) {
  mendFx58.hearts.push({
   x: px + (i === 0 ? -16 : 16), y: py - 14 - i * 8,
   vy: -44 - i * 8, ph: i * 2.1, life: 1.05, max: 1.05
  });
 }
 for (let i = 0; i < 18; i++) {
  const a = (i / 18) * Math.PI * 2 + Math.random() * .2;
  const spd = 65 + Math.random() * 115;
  mendFx58.motes.push({
   x: px, y: py, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 26,
   r: 2 + Math.random() * 2.2, life: .52, max: .52,
   col: i % 3 === 0 ? '#fff4c4' : '#9affdf', out: true
  });
 }
 if (typeof combatTexts !== 'undefined') {
  combatTexts.push({ x: px, y: player.y - 16, text: `+${gained} ♥`, life: 1.05, strong: true });
 }
 burst(px, py, '#a5f8de', 18);
 MEND_SND58.bloom();
 endMend41(false);
}

// 角色本体「凝息 · 星华聚愈」全视觉渲染（脚底星纹阵 + 环身聚光进度环 + 向心星瓣 + 满愈双星心！）
function drawMendHeart58(x, y, s) {
 g.beginPath();
 g.moveTo(x, y + s * .35);
 g.bezierCurveTo(x - s * 1.15, y - s * .35, x - s * .62, y - s * 1.25, x, y - s * .42);
 g.bezierCurveTo(x + s * .62, y - s * 1.25, x + s * 1.15, y - s * .35, x, y + s * .35);
 g.closePath();
 g.fill();
}
function drawMend58() {
 const p = player;
 if (!p) return;
 const hasCast = !!mendCast41;
 if (!hasCast && mendFx58.burst <= 0 && !mendFx58.motes.length && !mendFx58.rings.length && !mendFx58.hearts.length) return;
 const cx = p.x + p.w / 2, cy = p.y + p.h * .52, footY = p.y + p.h;
 g.save();

 if (hasCast) {
  const frac = Math.min(1, mendCast41.elapsed / mendDuration41);
  const pulse = .5 + .5 * Math.sin(time * 12);

  // 1) 脚底展开的翡翠月辉星纹法阵（扁椭圆透视 + 4 枚慢旋星菱）
  g.save();
  g.globalCompositeOperation = 'lighter';
  const sealR = 24 + frac * 18;
  g.strokeStyle = `rgba(148,252,222,${(.26 + frac * .54).toFixed(3)})`;
  g.lineWidth = 1.6;
  g.beginPath(); g.ellipse(cx, footY - 1, sealR, sealR * .28, 0, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = `rgba(255,244,196,${(.18 + frac * .42).toFixed(3)})`;
  g.lineWidth = 1.1;
  g.beginPath(); g.ellipse(cx, footY - 1, sealR * .68, sealR * .19, 0, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 4; i++) {
   const a = time * 2.2 + i * Math.PI * .5;
   const rx = cx + Math.cos(a) * sealR, ry = footY - 1 + Math.sin(a) * sealR * .28;
   g.fillStyle = i % 2 ? '#fff4c6' : '#a8ffe6';
   g.beginPath(); g.arc(rx, ry, 2.2 + frac * 1.1, 0, Math.PI * 2); g.fill();
  }
  // 向上升腾的轻柔光柱薄纱
  const beam = g.createLinearGradient(cx, footY, cx, p.y - 36);
  beam.addColorStop(0, `rgba(130,250,216,${(.22 + frac * .26).toFixed(3)})`);
  beam.addColorStop(.65, `rgba(182,255,236,${(.08 + frac * .14).toFixed(3)})`);
  beam.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = beam;
  g.fillRect(cx - 20 - frac * 6, p.y - 36, 40 + frac * 12, p.h + 36);

  // 2) 主角身周柔光核心晕
  const auraR = 26 + frac * 22 + pulse * 3;
  const aura = g.createRadialGradient(cx, cy, 3, cx, cy, auraR);
  aura.addColorStop(0, `rgba(235,255,248,${(.18 + frac * .34).toFixed(3)})`);
  aura.addColorStop(.55, `rgba(126,246,210,${(.10 + frac * .22).toFixed(3)})`);
  aura.addColorStop(1, 'rgba(126,246,210,0)');
  g.fillStyle = aura;
  g.beginPath(); g.arc(cx, cy, auraR, 0, Math.PI * 2); g.fill();

  // 3) 环身「星华进度弧」（直接围着角色顺时针盈满，眼睛根本不用离开角色！）
  const ringR = 37;
  // 淡雅环形底轨
  g.strokeStyle = 'rgba(176,242,232,.20)';
  g.lineWidth = 2.4;
  g.beginPath(); g.arc(cx, cy, ringR, 0, Math.PI * 2); g.stroke();
  // 流光盈满弧
  const startA = -Math.PI / 2, endA = startA + Math.PI * 2 * frac;
  g.strokeStyle = frac > .78 ? '#fff6cc' : '#96fce0';
  g.lineWidth = 3.2;
  g.lineCap = 'round';
  g.beginPath(); g.arc(cx, cy, ringR, startA, endA); g.stroke();
  // 弧端璀璨星芒引点
  const tipX = cx + Math.cos(endA) * ringR, tipY = cy + Math.sin(endA) * ringR;
  g.fillStyle = '#ffffff';
  g.beginPath(); g.arc(tipX, tipY, 3.8 + pulse * 1.2, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,248,210,.88)'; g.lineWidth = 1.3;
  g.beginPath();
  g.moveTo(tipX - 7, tipY); g.lineTo(tipX + 7, tipY);
  g.moveTo(tipX, tipY - 7); g.lineTo(tipX, tipY + 7);
  g.stroke();
  g.restore();
 }

 // 4) 满愈绽放柔和光晕（burst）
 if (mendFx58.burst > 0) {
  const k = mendFx58.burst / .46;
  const r = 24 + (1 - k) * 78;
  g.save();
  g.globalCompositeOperation = 'lighter';
  const br = g.createRadialGradient(mendFx58.burstX, mendFx58.burstY, 2, mendFx58.burstX, mendFx58.burstY, r);
  br.addColorStop(0, `rgba(255,255,244,${(k * .72).toFixed(3)})`);
  br.addColorStop(.45, `rgba(142,255,220,${(k * .46).toFixed(3)})`);
  br.addColorStop(1, 'rgba(142,255,220,0)');
  g.fillStyle = br;
  g.beginPath(); g.arc(mendFx58.burstX, mendFx58.burstY, r, 0, Math.PI * 2); g.fill();
  g.restore();
 }

 // 5) 收束/绽放光环
 g.save();
 g.globalCompositeOperation = 'lighter';
 for (const r of mendFx58.rings) {
  const u = 1 - r.life / r.max;
  const rad = r.r + (r.toR - r.r) * (1 - (1 - u) * (1 - u));
  g.globalAlpha = Math.max(0, (1 - u) * .88);
  g.strokeStyle = r.col;
  g.lineWidth = Math.max(.8, r.w * (1 - u * .55));
  g.beginPath(); g.arc(r.x, r.y, rad, 0, Math.PI * 2); g.stroke();
 }

 // 6) 向心聚拢 / 绽放星瓣光粒
 for (const m of mendFx58.motes) {
  const a = Math.max(0, Math.min(1, m.life / m.max));
  g.globalAlpha = a * .92;
  g.fillStyle = m.col;
  g.beginPath();
  g.moveTo(m.x, m.y - m.r); g.lineTo(m.x + m.r * .72, m.y);
  g.lineTo(m.x, m.y + m.r); g.lineTo(m.x - m.r * .72, m.y);
  g.closePath(); g.fill();
 }
 g.restore();

 // 7) 满愈后从肩侧轻盈飘升的晶莹星光小爱心！
 for (const h of mendFx58.hearts) {
  const u = 1 - h.life / h.max;
  const a = u < .2 ? u / .2 : Math.max(0, 1 - (u - .2) / .8);
  const sc = 8 + Math.sin(Math.min(1, u * 3) * Math.PI * .5) * 3.5;
  g.save();
  g.globalAlpha = a * .95;
  g.fillStyle = '#ff9eb8';
  drawMendHeart58(h.x, h.y, sc);
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = a * .55;
  g.fillStyle = '#fff3f8';
  drawMendHeart58(h.x, h.y - 1, sc * .55);
  g.restore();
 }
 g.restore();
}

mendButton41.onclick = startMend41;
UIManager.game(e=>{
 if (e.code === 'KeyF' && !km.KeyF && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey &&
     !e.target.closest?.('input,textarea,select,[contenteditable="true"]')){startMend41();return true}
});

function g30ChargeTick(dt){
 const p=player;
 // 蓄力斩结束后清掉标记；并在出刀第一帧给一点前冲
 if(p.charged30){
  if(p.attackId===C30.fireId+1&&!C30.lunged){C30.lunged=true;p.vx=p.face*420;shake=Math.max(shake,4)}
  if(C30.lunged&&p.attack<=0){p.charged30=false;C30.fireId=-1}}
 const held=input('attack')&&!tutorialOpen455;
 const can=held&&p.attack<=0&&p.dash<=0&&!p.climb45&&g30En>=C30_COST&&!p.charged30;
 if(held)C30.hold+=dt;
 if(can&&C30.hold>C30_DELAY){
  if(C30.charge===0)C30.snd=C30S.start();
  C30.charge+=dt;
  if(C30.charge>=C30_FULL&&!C30.full){C30.full=true;C30.flash=.25;C30S.full();hitRings.push({x:p.x+p.w/2,y:p.y+p.h*.45,life:.35,max:.35,r:30,color:'#e8fbff'})}
  if(Math.random()<dt*40){const a=Math.random()*Math.PI*2,r=34+Math.random()*16;C30.motes.push({a,r,life:.45})}
 }else if(!held){
  if(C30.full){ // 松手出刀
   p.charged30=true;C30.lunged=false;C30.fireId=p.attackId;p.attackCD=0;attackBufferTime=.08;g30EnSpend(C30_COST);C30.impactPlayed=false;combatHitstop=Math.max(combatHitstop,.04);
   burst(p.x+p.w/2+p.face*24,p.y+p.h*.45,'#fff4d6',14)}
  C30.snd?.stop();C30.snd=null;C30.hold=0;C30.charge=0;C30.full=false;
 }else if(C30.charge>0&&!can){C30.snd?.stop();C30.snd=null;C30.charge=0;C30.full=false}
 C30.flash=Math.max(0,C30.flash-dt);
 for(const m of C30.motes){m.life-=dt;m.r=Math.max(6,m.r-dt*70)}C30.motes=C30.motes.filter(m=>m.life>0);
}
function g30ChargeDraw(){
 const p=player;if(!p||C30.charge<=0&&C30.flash<=0&&!C30.motes.length)return;
 const cx=p.x+p.w/2,cy=p.y+p.h*.45,k=Math.min(1,C30.charge/C30_FULL),star=hero28Tint(),col=star?'255,214,160':'200,246,255';
 g.save();
 if(C30.charge>0){const r=18+22*k,gr=g.createRadialGradient(cx,cy,2,cx,cy,r+16);gr.addColorStop(0,'rgba('+col+','+(.12+.25*k)+')');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.fillRect(cx-r-16,cy-r-16,(r+16)*2,(r+16)*2);
  g.strokeStyle='rgba('+col+','+(.25+.5*k)+')';g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,30,-Math.PI/2,-Math.PI/2+Math.PI*2*k);g.stroke();
  if(C30.full){const pu=.5+.5*Math.sin(time*14);g.strokeStyle='rgba(255,255,255,'+(.35+.4*pu)+')';g.lineWidth=2;g.beginPath();g.arc(cx,cy,30+pu*2,0,7);g.stroke()}}
 for(const m of C30.motes){const x=cx+Math.cos(m.a)*m.r,y=cy+Math.sin(m.a)*m.r;g.globalAlpha=Math.min(1,m.life*3);g.fillStyle='rgb('+col+')';g.beginPath();g.arc(x,y,1.5,0,7);g.fill()}
 if(C30.flash>0){g.globalAlpha=C30.flash*2.4;g.fillStyle='#ffffff';g.beginPath();g.arc(cx,cy,10+(.25-C30.flash)*90,0,7);g.globalAlpha=C30.flash*1.2;g.fill()}
 g.restore();
}
{const gt=growthTick30;growthTick30=function(dt){gt(dt);if(playing&&player){g30ChargeTick(dt);tickMend41(dt);tickSpear60(dt);tickAegis74(dt);tickArts72(dt)}}}
{const gw=growthWorld30;growthWorld30=function(){gw();g30ChargeDraw();drawMend58();drawSpear60();drawCrescent73();drawAegis74();drawWindAscent87();drawMirrorEcho88();drawEmberBlasts74()}}


// 冷却随技能走，换槽或卸下再装备都不会重置。
let spear60=null,aegis74=null,aegisEmpower74=0,emberBlasts74=[],mirrorEcho88=null,mirrorSlash88=null;
const AEGIS_DUR74=.60,AEGIS_BLAST_R75=165;
const artTimers72=new Map();
function resetArts72(){spear60=crescent73=aegis74=windAscent87=mirrorEcho88=mirrorSlash88=null;aegisEmpower74=0;emberBlasts74=[];artTimers72.clear()}
function artCooldown72(id){return artTimers72.get(id)||0}
function combatReady72(){
 return mobile05CanAct()&&player?.hp>0&&!UIManager.top()&&!srPaused21&&!srFreeze22&&
  (typeof dialogueActive81!=='undefined'?!dialogueActive81:dialogue18.hidden)&&!mobile05MoreOpen&&!spearRitualActive62()&&!tombRitual73()&&
  !(typeof forgeRitualActive74==='function'&&forgeRitualActive74())&&
  !(level===2&&(forgeRide12||forgeRun09?.failed||forgeWarden17?.stage==='wake'))&&
  !(level===4&&(M55.diveAnim>0||M55.boss.finale>0))&&
  !(level===3&&(ch4To5Glide55||wind23.ride||wind23.zip||wind23.kite?.st==='intro'))&&
  !(level===0&&boss?.engaged451&&boss.state451==='intro')&&
  !(level===1&&forestBattle&&boss?.state==='intro');
}
function castArt72(index){
 if(tombTrialCast73())return true;
 if(typeof forgeAegisTrialCast74==='function'&&forgeAegisTrialCast74())return true;
 return useArt72(G30.artSlots[index]);
}
function useArt72(id){
 if(!g30HasArt(id)||!combatReady72()||mendCast41||artCooldown72(id)>0)return false;
 if(id==='mirror_echo')return castMirrorEcho88();
 const art=STAR_ARTS_REG[id];
 if(g30En<art.cost){srToast21(art.name+'需要 '+art.cost+' 格星能',1100);return false}
 if(art.cast()===false)return false;
 g30EnSpend(art.cost);
 artTimers72.set(id,art.cooldown);
 return true;
}
const artButtons72=[0,1].map(i=>{
 const btn=document.createElement('button');
 btn.type='button';btn.className='art-hud72';btn.hidden=true;
 btn.innerHTML='<kbd></kbd><span></span><small></small>';
 btn.onclick=()=>castArt72(i);
 return btn;
});
mendButton41.after(...artButtons72);
function tickArts72(dt){
 if(crescent73&&(crescent73.t+=dt)>=.44)crescent73=null;
 if(windAscent87&&(windAscent87.t+=dt)>=.52)windAscent87=null;
 if(mirrorEcho88){
  if(mirrorEcho88.ch!==level||(mirrorEcho88.life-=dt)<=0)mirrorEcho88=null;
 }
 if(mirrorSlash88&&(mirrorSlash88.t+=dt)>=.38)mirrorSlash88=null;
 if(typeof M55!=='undefined'&&M55)M55.echo=mirrorEcho88&&mirrorEcho88.ch===4?mirrorEcho88:null;
 for(const [id,left] of artTimers72){
  if(left<=dt+1e-8)artTimers72.delete(id);
  else artTimers72.set(id,left-dt);
 }
 for(let i=0;i<2;i++){
  const btn=artButtons72[i],id=G30.artSlots[i],art=STAR_ARTS_REG[id];
  if(btn.hidden!==!art)btn.hidden=!art;
  if(!art)continue;
  const key=artKey72(i),cd=artCooldown72(id);
  if(btn.dataset.art!==id||btn.firstChild.textContent!==key){
   btn.dataset.art=id;btn.firstChild.textContent=key;
   btn.children[1].textContent=(i?'Ⅱ ':'Ⅰ ')+art.name;
   btn.title='星技槽 '+(i?'II':'I')+' · '+art.name+(id==='mirror_echo'?' · 留影0能/回溯1能':' · '+art.cost+' 格星能');
  }
  let status='';
  if(id==='mirror_echo'){
   if(mirrorEcho88&&mirrorEcho88.ch===level)status=g30En<1?'缺能':'影 '+mirrorEcho88.life.toFixed(1)+'s';
   else status=cd?Math.ceil(cd*10)/10+'s':'留影';
  }else{
   status=cd?Math.ceil(cd*10)/10+'s':g30En<art.cost?'缺能':'';
  }
  if(btn.lastChild.textContent!==status)btn.lastChild.textContent=status;
  btn.classList.toggle('mend-ready',id==='mirror_echo'?(mirrorEcho88?g30En>=1:!cd):!status);
 }
}
// 弦月只在按下时结算一次。刃光以施放点为圆心，位移与换槽不会扩大判定。
const CRESCENT_RADIUS73=128;
let crescent73=null;
function stepRecoil73(e,dt){
 const r=e.recoil73,u=Math.min(1,(r.t+=dt)/.26);
 e.flash=Math.max(0,e.flash-dt);
 e.x=r.x+r.dx*(1-(1-u)**3)*(r.spring?1-u*u:1);
 e.y=r.y-4*u*(1-u)*r.lift;
 if(u===1)e.recoil73=null;
 return true;
}
function castCrescent73(){
 const p=player,x=p.x+p.w/2,y=p.y+p.h/2,d=growthTestDamage30(2.2*growthNeedleK30());
 const before=combatHitstop;
 let hit=false;
 crescent73={x,y,dir:p.face,t:0};
 moonChime73('slash');
 if(level===0)tombSlash73(x,y);
 // 圆与受击盒最近点，不用外接方框把四个角上的敌人也扫到。
 function near(cx,cy,w,h){
  const dx=Math.max(0,Math.abs(cx-x)-w),dy=Math.max(0,Math.abs(cy-y)-h);
  return dx*dx+dy*dy<=CRESCENT_RADIUS73**2;
 }
 function inBox(b){return near(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2)}
 function impact(e,cy,spring=false){
  hit=true;
  burst(e.x,cy,'#e8f4ff',8);
  if(!e.alive||e.tombElite73)return;
  const dir=Math.sign(e.x-x)||p.face;
  const heavy=e.elite60||e.elite10||e.type==='spearShade62';
  const reach=heavy?42:118;
  const edge=dir>0?(e.r??e.maxX??WORLD):(e.l??e.minX??0);
  const dx=dir*Math.max(0,Math.min((edge-e.x)*dir,reach));
  e.recoil73={x:e.x,y:e.y,dx,lift:heavy?12:32,t:0,spring};
 }
 for(const e of enemies){
  if(!e.alive||e.arrival12>0||!near(e.x,e.y+13,16,15))continue;
  e.hp-=d;e.flash=.19;e.vel=0;
  if(e.hp<=0){e.alive=false;sfx('enemy_die')}
  impact(e,e.y+13,e.type==='turret');
 }
 for(const m of mobs22){
  if(!m.alive)continue;
  const b=mobs22Box(m);
  if(!inBox(b))continue;
  mobs22Hurt24(m,d);
  impact(m,b.y+b.h/2,m.t!=='shell');
 }
 // 首领保持预告中的招式和落点，只让本体短距离受力；交给各章处理阶段与胜利。
 function repel(b,hp,left,right){
  if(b.hp>=hp)return;
  hit=true;
  const dir=Math.sign(b.x-x)||p.face;
  b.x+=dir*Math.max(0,Math.min(26,dir>0?right-b.x:b.x-left));
 }
 if(boss?.alive&&near(boss.x,boss.y+45,48,54)){
  const hp=boss.hp;
  if(level===0){moonBossDamage451(d,'crescent');repel(boss,hp,4690,6020)}
  else if(level===1){forestBossDamage448(d,'crescent');repel(boss,hp,FOREST_ARENA.left+79,FOREST_ARENA.right-55)}
  else{
   boss.hp=Math.max(0,hp-d);boss.flash=.2;
   if(!boss.hp)boss.alive=false;
   repel(boss,hp,0,WORLD);
  }
 }
 if(level===2&&forgeWarden17){
  const b=forgeWarden17,hp=b.hp;
  if(near(b.x,b.floor-80,56,80)){
   forgeWardenDamage17(d,'crescent');
   repel(b,hp,forgeWardenLeft17+56,forgeWardenRight17-56);
  }
 }
 if(level===3){
  for(const m of windMobs24)if(m.alive&&inBox(windMobBox24(m))){
   windMobHurt24(m,d);impact(m,m.y,m.t==='chime');
  }
  const k=wind23.kite;
  if(k&&inBox(windKiteBox24(k))){
   const hp=k.hp;windKiteHurt24(d,false,true);repel(k,hp,KITE24.x0,KITE24.x1);
  }
 }
 if(level===4){
  for(const e of M55.enemies)if(e.alive&&!e.submerged&&near(e.x,e.y,18,22)){
   mirrorDamage55(e,0,null,d);
   impact(e,e.y,e.type!=='mirrorDuellist');
  }
  const b=M55.boss;
  if(b.engaged&&b.alive&&near(b.x,b.y,48,48)){
   const hp=b.hp;mirrorTideHit55(b,d,false,true);repel(b,hp,13930,15910);
  }
 }
 if(hit){combatHitstop=Math.max(before,.042);shake=Math.max(shake,4)}
}
function drawCrescent73(){
 const s=crescent73;
 if(!s)return;
 const u=Math.min(1,s.t/.28),fade=1-Math.max(0,(s.t-.19)/.25);
 const radius=CRESCENT_RADIUS73*(1-.57*(1-u)**4),turn=u*(2-u)*Math.PI*2.25;
 g.save();g.translate(s.x,s.y);g.scale(s.dir,1);
 // 空心的冷月光晕让中心角色和近身弹幕保持清晰。
 const halo=g.createRadialGradient(0,0,radius*.38,0,0,radius*1.13);
 halo.addColorStop(0,'#18294800');halo.addColorStop(.58,'#4a6fa548');
 halo.addColorStop(.8,'#dceeff8c');halo.addColorStop(1,'#e8f4ff00');
 g.globalAlpha=fade;g.fillStyle=halo;
 g.beginPath();g.arc(0,0,radius*1.13,0,7);g.fill();
 g.save();g.rotate(turn-1.4);g.scale(radius/128,radius/128);
 const silver=g.createLinearGradient(0,-122,0,114);
 silver.addColorStop(0,'#4a6fa500');silver.addColorStop(.42,'#92c9ff9c');
 silver.addColorStop(.76,'#e8f4ff');silver.addColorStop(1,'#ffe5a8');
 // 两弧相切形成收尖刃面，三道不同相位的渐隐残月。
 for(let i=3;i>=0;i--){
  g.save();g.rotate(-i*.98);g.scale(1-i*.042,1-i*.042);
  g.globalAlpha=fade/(1+i*.92);
  g.fillStyle=silver;g.beginPath();g.moveTo(-56,-115);
  g.bezierCurveTo(94,-183,210,35,51,118);
  g.bezierCurveTo(148,21,93,-139,-56,-115);g.fill();
  g.lineWidth=i?.9:2;g.strokeStyle='#e8f4ff';g.beginPath();g.arc(0,0,128,-2.03,1.16);g.stroke();
  g.restore();
 }
 g.globalAlpha=fade;g.strokeStyle='#ffe5a8';g.lineWidth=1.15;
 for(let i=0;i<3;i++){
  const a=i*2.094;
  g.beginPath();g.arc(0,0,104+i*5,a,a+1.58);g.stroke();
 }
 // 斜柄自针尖引向近侧镰刃，金色套箍与水滴形月石。
 g.beginPath();g.moveTo(12,4);g.lineTo(107,-43);g.lineTo(110,-36);g.closePath();
 g.fillStyle='#ffe5a8';g.fill();
 g.translate(107,-40);g.rotate(.42);g.fillStyle='#4a6fa5';
 g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(12,1,0,12);g.quadraticCurveTo(-12,1,0,-12);g.fill();g.stroke();
 g.restore();
 for(let i=0;i<32;i++){
  const a=i*2.4+u*.52,r=radius*(.56+(i%9)*.06)+s.t*(i%5)*21;
  const dx=Math.cos(a)*r,dy=Math.sin(a)*r+38*s.t*s.t;
  const h=(1.7+i%4)*(.65+.35*Math.sin(i+s.t*21));
  g.globalAlpha=fade;g.fillStyle=i%3?'#e8f4ff':'#ffe5a8';
  g.beginPath();g.moveTo(dx,dy-h);g.quadraticCurveTo(dx,dy,dx+h*.6,dy);
  g.quadraticCurveTo(dx,dy,dx,dy+h);g.quadraticCurveTo(dx,dy,dx-h*.6,dy);
  g.quadraticCurveTo(dx,dy,dx,dy-h);g.fill();
 }
 g.restore();
}
function castAegis74(){
 const p=player;
 if(!p)return false;
 aegis74={owner:p,ch:level,dir:p.face||1,t:0,blocked:false,flash:0};
 burst(p.x+p.w/2,p.y+20,'#ffe49e',16);
 hitRings.push({x:p.x+p.w/2,y:p.y+20,life:.22,max:.22,r:24,color:'#ffd88a'});
 tone(392,.14,'triangle',.06);tone(587.3,.22,'sine',.055);
}
// ===== 预览87：第四章专属升空主动星技《御风扶摇》（1 星能，三层青金风旋扶摇升空 + 刷新冲刺 + 破空斩伤 + 清弹！） =====
let windAscent87=null;
function castWindAscent87(){
 const p=player;if(!p)return false;
 const x=p.x+p.w/2,y=p.y+p.h/2,R=105,d=growthTestDamage30(1.45*growthNeedleK30());
 p.on=false;p.vy=-660;p.dashReady=true;p.jumps=Math.max(1,p.jumps||0);
 windAscent87={x,y,t:0};
 burst(x,y+12,'#8ef5e4',22);burst(x,y-8,'#ffe8a6',12);
 hitRings.push({x,y,life:.34,max:.34,r:34,color:'#8ef5e4'});
 if(typeof g30Voice==='function'){
  g30Noise(0,.34,.025,1400,.6,'bandpass');
  [523.3,659.3,784,1046.5].forEach((f,k)=>g30Voice(f,k*.04,.32,.015,[1,2],[1,.22]));
 }else{tone(523,.15,'sine',.05);tone(784,.22,'triangle',.04);}
 // 震碎周围弹幕
 let parried=0;
 for(const s of enemyShots){
  if(s.life<=0)continue;
  if(Math.hypot(s.x-x,s.y-y)<=115){s.life=0;parried++;slashParries++;burst(s.x,s.y,'#b6fff2',6);}
 }
 // 破空风环斩击周身 105px 内各章敌人与首领
 const near=(cx,cy,w,h)=>{const dx=Math.max(0,Math.abs(cx-x)-w),dy=Math.max(0,Math.abs(cy-y)-h);return dx*dx+dy*dy<=R*R;};
 const inBox=b=>near(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2);
 let hit=false;
 for(const e of enemies){
  if(!e.alive||e.arrival12>0||!near(e.x,e.y+13,16,15))continue;
  e.hp-=d;e.flash=.18;hit=true;burst(e.x,e.y+10,'#9af7e8',8);if(e.hp<=0){e.alive=false;sfx('enemy_die');}
 }
 if(typeof mobs22!=='undefined')for(const m of mobs22){if(!m.alive)continue;const b=mobs22Box(m);if(inBox(b)){mobs22Hurt24(m,d);hit=true;}}
 if(level===3&&wind23){
  for(const m of windMobs24){if(!m.alive)continue;if(inBox(windMobBox24(m))){windMobHurt24(m,d);hit=true;}}
  if(wind23.kite&&wind23.kite.st!=='down'&&inBox(windKiteBox24(wind23.kite))){windKiteHurt24(d,false,true);hit=true;}
 }
 if(level===4&&typeof M55!=='undefined'){
  for(const e of M55.enemies)if(e.alive&&!e.submerged&&near(e.x,e.y,18,22)){mirrorDamage55(e,0,null,d);hit=true;}
  const b=M55.boss;if(b.engaged&&b.alive&&near(b.x,b.y,48,48)){mirrorTideHit55(b,d,false,true);hit=true;}
 }
 if(hit||parried){combatHitstop=Math.max(combatHitstop,.035);shake=Math.max(shake,3.5);}
 return true;
}
function drawWindAscent87(){
 const s=windAscent87;if(!s||!player)return;
 const u=Math.min(1,s.t/.52),fade=1-u*u;
 const px=player.x+player.w/2,py=player.y+player.h/2;
 g.save();
 // 三层托翼上升的青金风旋星环
 for(let i=0;i<3;i++){
  const ry=py+26-i*24-u*18,rx=38+i*14+u*28;
  g.globalAlpha=fade*(.82-i*.18);
  g.strokeStyle=i===1?'#ffe9a6':'#8ef5e4';g.lineWidth=3.2-i*.6;
  g.beginPath();g.ellipse(px,ry,rx,10+i*2,0,0,Math.PI*2);g.stroke();
 }
 // 脚下绽开的螺旋气流柱与升空羽辉
 const col=g.createLinearGradient(0,s.y+20,0,py-30);
 col.addColorStop(0,'rgba(142,245,228,0)');col.addColorStop(.5,'rgba(142,245,228,.28)');col.addColorStop(1,'rgba(255,240,186,.45)');
 g.globalAlpha=fade;g.fillStyle=col;
 g.beginPath();g.moveTo(s.x-36,s.y+22);g.quadraticCurveTo(px-18,(s.y+py)/2,px-14,py-26);g.lineTo(px+14,py-26);g.quadraticCurveTo(px+18,(s.y+py)/2,s.x+36,s.y+22);g.closePath();g.fill();
 for(let k=0;k<8;k++){
  const a=u*9+k*.785,rr=24+k*7,fx=px+Math.cos(a)*rr,fy=py+20-u*54-(k%3)*16;
  g.fillStyle=k%2?'#ffe9a6':'#d6fff6';g.beginPath();g.ellipse(fx,fy,5,2,a,0,7);g.fill();
 }
 g.restore();
}
// ===== 预览88：第五章进化全章通用主动星技《镜影回溯》（0能留影7s + ↓无损重放 + 1能回溯银月镜裂斩波！） =====
function segDist88(x1,y1,x2,y2,px,py){
 const vx=x2-x1,vy=y2-y1,l2=vx*vx+vy*vy;
 if(l2<1)return Math.hypot(px-x1,py-y1);
 const t=Math.max(0,Math.min(1,((px-x1)*vx+(py-y1)*vy)/l2));
 return Math.hypot(px-(x1+vx*t),py-(y1+vy*t));
}
function castMirrorEcho88(){
 const p=player;if(!p)return false;
 const e=mirrorEcho88&&mirrorEcho88.ch===level?mirrorEcho88:null;
 // 已有月影时按 ↓+星技键：无损收影重置，不消耗星能！
 if(e&&input('aimDown')){
  burst(e.x+p.w/2,e.y+p.h/2,'#b8f4ff',14);
  mirrorEcho88=null;
  if(typeof M55!=='undefined'&&M55)M55.echo=null;
  artTimers72.set('mirror_echo',.15);
  tone(520,.10,'sine',.04);
  return true;
 }
 // 第一段：0 星能在脚下/空中落下带有实体重量的「月影分身」
 if(!e){
  mirrorEcho88={x:p.x,y:p.y,w:p.w,h:p.h,face:p.face||1,life:7,max:7,ch:level,grounded:!!p.on};
  if(typeof M55!=='undefined'&&M55)M55.echo=mirrorEcho88;
  artTimers72.set('mirror_echo',.16);
  const cx=p.x+p.w/2,cy=p.y+p.h/2;
  burst(cx,cy,'#ccf8ff',16);hitRings.push({x:cx,y:cy,life:.26,max:.26,r:24,color:'#b8f4ff'});
  if(typeof sfx==='function')sfx('prism_turn');
  else tone(660,.14,'sine',.045);
  return true;
 }
 // 第二段：耗 1 格星能，瞬间回溯换位并沿「本体⇄分身」连线划出银月镜裂斩波！
 if(g30En<1){srToast21('镜影回溯斩需要 1 格星能（↓+星技键可无损重放分身）',1300);return false;}
 g30EnSpend(1);
 artTimers72.set('mirror_echo',STAR_ARTS_REG.mirror_echo.cooldown);
 const x1=p.x+p.w/2,y1=p.y+p.h/2,x2=e.x+p.w/2,y2=e.y+p.h/2;
 const dmg=growthTestDamage30(2.35*growthNeedleK30());
 mirrorSlash88={x1,y1,x2,y2,t:0,ch:level};
 mirrorEcho88=null;
 if(typeof M55!=='undefined'&&M55){M55.echo=null;M55.trail={x:x1,y:y1,x2,y2,life:.34};}
 Object.assign(p,{x:e.x,y:e.y,face:e.face,vx:0,vy:0,on:false,dash:0,dashReady:true,jumps:1,inv:Math.max(p.inv,.28)});
 burst(x1,y1,'#b8f4ff',18);burst(x2,y2,'#fff3c4',24);
 hitRings.push({x:x1,y:y1,life:.26,max:.26,r:24,color:'#b8f4ff'},{x:x2,y:y2,life:.30,max:.30,r:34,color:'#fff2be'});
 if(typeof sfx==='function')sfx('glass_shatter');
 tone(784,.18,'triangle',.06);tone(1174,.24,'sine',.05);
 let hitAny=false;
 const onLine=(cx,cy,rad=48)=>segDist88(x1,y1,x2,y2,cx,cy)<=rad||Math.hypot(cx-x2,cy-y2)<=88;
 // 清空连线与落点周边的敌弹
 for(const s of enemyShots){
  if(s.life>0&&onLine(s.x,s.y,44)){s.life=0;slashParries++;burst(s.x,s.y,'#d4fcff',7);}
 }
 // 跨全 1~5 章敌人斩伤 + 必破镜盾
 for(const en of enemies){
  if(!en.alive||en.arrival12>0||!onLine(en.x,en.y+13,44))continue;
  en.hp-=dmg;en.flash=.24;hitAny=true;burst(en.x,en.y+10,'#d4fcff',12);
  if(en.hp<=0){en.alive=false;sfx('enemy_die');}
 }
 if(typeof mobs22!=='undefined')for(const m of mobs22){
  if(!m.alive)continue;const b=mobs22Box(m);
  if(onLine(b.x+b.w/2,b.y+b.h/2,48)){if(m.t==='shell'){m.st='tired';m.stT=1.2;}mobs22Hurt24(m,dmg);hitAny=true;}
 }
 if(boss?.alive&&(level!==1||forestBattle)&&onLine(boss.x,boss.y+45,66)){
  if(level===0)moonBossDamage451(dmg,'mirror');
  else if(level===1)forestBossDamage448(dmg,'mirror');
  else{boss.hp=Math.max(0,boss.hp-dmg);boss.flash=.22;if(!boss.hp)boss.alive=false;}
  hitAny=true;
 }
 if(level===2&&forgeWarden17&&onLine(forgeWarden17.x,forgeWarden17.floor-80,72)){
  forgeWardenDamage17(dmg,'mirror');hitAny=true;
 }
 if(level===3&&wind23){
  for(const m of windMobs24){if(!m.alive)continue;const b=windMobBox24(m);if(onLine(b.x+b.w/2,b.y+b.h/2,48)){windMobHurt24(m,dmg);hitAny=true;}}
  if(wind23.kite&&wind23.kite.st!=='down'){const b=windKiteBox24(wind23.kite);if(onLine(b.x+b.w/2,b.y+b.h/2,62)){windKiteHurt24(dmg,false,true);hitAny=true;}}
 }
 if(level===4&&typeof M55!=='undefined'&&M55){
  for(const en of M55.enemies){
   if(!en.alive||en.submerged||!onLine(en.x,en.y,54))continue;
   if(en.shield)mirrorBreakShield55(en);
   mirrorDamage55(en,0,null,dmg);hitAny=true;
  }
  const b=M55.boss;
  if(b?.alive&&b.engaged&&onLine(b.x,b.y,74)){
   // 表里双影高光联动：穿影斩中观测者额外触发破潮裂镜爆发！
   const bonus=b.phase>=2?1.32:1.15;
   mirrorTideHit55(b,dmg*bonus,false,true);
   combatTexts.push({x:b.x,y:b.y-76,text:'✦ 镜裂破潮!',life:1.05,strong:true});
   hitAny=true;
  }
  if(typeof mirrorEchoSlashCheck88==='function')mirrorEchoSlashCheck88(x1,y1,x2,y2);
 }
 if(hitAny){combatHitstop=Math.max(combatHitstop,.048);shake=Math.max(shake,6);}
 return true;
}
function drawMirrorEcho88(){
 const p=player;if(!p)return;
 // 1) 绘制存在中的「月影分身」+ 与本体的银丝牵引
 if(mirrorEcho88&&mirrorEcho88.ch===level){
  const e=mirrorEcho88,cx=e.x+p.w/2,cy=e.y+p.h/2,px=p.x+p.w/2,py=p.y+p.h/2;
  const frac=Math.max(0,e.life/e.max),pulse=.68+.32*Math.sin(time*5.5);
  g.save();
  // 本体 <-> 分身 细银丝微光连线（提示二段斩波路径！）
  g.globalCompositeOperation='lighter';
  const lg=g.createLinearGradient(px,py,cx,cy);
  lg.addColorStop(0,'rgba(184,244,255,.18)');lg.addColorStop(.5,'rgba(255,244,198,.42)');lg.addColorStop(1,'rgba(184,244,255,.58)');
  g.strokeStyle=lg;g.lineWidth=1.6;g.setLineDash([7,6]);
  g.beginPath();g.moveTo(px,py);g.lineTo(cx,cy);g.stroke();g.setLineDash([]);
  // 分身柔和月晕与脚下实体压重银环
  const rg=g.createRadialGradient(cx,cy,2,cx,cy,38);
  rg.addColorStop(0,'rgba(232,253,255,.46)');rg.addColorStop(.55,'rgba(130,224,255,.22)');rg.addColorStop(1,'rgba(120,210,255,0)');
  g.fillStyle=rg;g.beginPath();g.arc(cx,cy,38,0,Math.PI*2);g.fill();
  g.strokeStyle='rgba(255,240,186,'+(.55+.35*pulse)+')';g.lineWidth=2;
  g.beginPath();g.ellipse(cx,e.y+p.h-2,18,5,0,0,Math.PI*2);g.stroke();
  // 分身剩余时长银月弧
  g.strokeStyle='#b8f4ff';g.lineWidth=2.4;
  g.beginPath();g.arc(cx,cy,26,-Math.PI/2,-Math.PI/2+Math.PI*2*frac);g.stroke();
  // 银蓝半透明月影剪影本体
  g.globalCompositeOperation='source-over';
  g.globalAlpha=.72*pulse;
  g.fillStyle='#ccf7ff';
  g.beginPath();g.ellipse(cx,cy-10,9,10,0,0,Math.PI*2);g.fill();
  g.beginPath();g.moveTo(cx-10,cy-1);g.quadraticCurveTo(cx,cy-4,cx+10,cy-1);g.lineTo(cx+13,e.y+p.h-3);g.lineTo(cx-13,e.y+p.h-3);g.closePath();g.fill();
  g.strokeStyle='#fff4c8';g.lineWidth=1.4;g.stroke();
  g.restore();
 }
 // 2) 绘制二段回溯的「银月镜裂斩波」
 if(mirrorSlash88&&mirrorSlash88.ch===level){
  const s=mirrorSlash88,u=Math.min(1,s.t/.38),fade=1-u*u;
  const ang=Math.atan2(s.y2-s.y1,s.x2-s.x1),len=Math.hypot(s.x2-s.x1,s.y2-s.y1);
  g.save();g.globalCompositeOperation='lighter';
  g.translate(s.x1,s.y1);g.rotate(ang);
  g.globalAlpha=fade*.45;g.fillStyle='#8eeeff';
  g.beginPath();g.moveTo(-16,0);g.quadraticCurveTo(len*.5,-26*(1-u*.4),len+18,0);g.quadraticCurveTo(len*.5,26*(1-u*.4),-16,0);g.closePath();g.fill();
  g.globalAlpha=fade*.92;g.fillStyle='#ffffff';
  g.beginPath();g.moveTo(-8,0);g.quadraticCurveTo(len*.5,-8*(1-u*.5),len+10,0);g.quadraticCurveTo(len*.5,8*(1-u*.5),-8,0);g.closePath();g.fill();
  g.globalAlpha=fade*.85;g.strokeStyle='#ffeaa8';g.lineWidth=2.2;
  g.beginPath();g.moveTo(0,0);g.lineTo(len,0);g.stroke();
  g.restore();
 }
}
function aegisCounterBlast74(hitX,hitY,isTest=false){
 const a=aegis74,p=player;
 if(!a||!p||a.blocked)return;
 a.blocked=true;
 a.flash=.26;
 a.t=Math.min(a.t,AEGIS_DUR74-.22); // 成功反震后保留清爽金盾收尾
 const cx=p.x+p.w/2,cy=p.y+21,R=AEGIS_BLAST_R75;
 const dmg=growthTestDamage30(2.4*growthNeedleK30());
 // 立刻返还 +2 格星能（耗 1 返 2 = 净赚 +1 格）+ 0.55s 防连段护盾余韵
 g30EnGain(2);
 p.inv=Math.max(p.inv,.55);
 combatHitstop=Math.max(combatHitstop,.055);
 shake=Math.max(shake,6.5);
 emberBlasts74.push({x:cx,y:cy,r:R,t:0,dur:.34,aegisBlast:true});
 hitRings.push({x:cx,y:cy,life:.28,max:.28,r:28,color:'#fff4c4'});
 burst(hitX??cx,hitY??cy,'#fff4c2',22);burst(cx,cy,'#ffbe66',18);
 if(typeof sfx==='function')sfx('parry');
 tone(523.25,.18,'triangle',.075);tone(783.99,.28,'sine',.065);tone(1046.5,.34,'sine',.045);
 combatTexts.push({x:cx,y:p.y-20,life:.95,text:'✦ 熔盾反震 · +2 星能',strong:true});
 // 震碎半径内全部普通敌弹与章内法球/风波
 for(const eb of enemyShots){
  if(eb.life>0&&eb.kind!=='reversal'&&!eb.unblockable74&&Math.hypot(eb.x-cx,eb.y-cy)<=R+14){
   eb.life=0;burst(eb.x,eb.y,'#fff3be',8);
  }
 }
 if(typeof mobOrbs22!=='undefined'&&Array.isArray(mobOrbs22)){
  for(const o of mobOrbs22){
   if(o.life>0&&Math.hypot(o.x-cx,o.y-cy)<=R+14){o.life=0;burst(o.x,o.y,'#fff3be',6)}
  }
 }
 if(typeof windWaves24!=='undefined'&&Array.isArray(windWaves24)){
  for(const w of windWaves24){
   if(w.life>0&&Math.hypot(w.x-cx,w.y-cy)<=R+18){w.life=0;burst(w.x,w.y,'#fff3be',6)}
  }
 }
 // 跨全章节（1~5章）165px 范围熔金反震伤害与外推击退
 const near=(tx,ty,w=18,h=20)=>{
  const dx=Math.max(0,Math.abs(tx-cx)-w),dy=Math.max(0,Math.abs(ty-cy)-h);
  return dx*dx+dy*dy<=R*R;
 };
 for(const e of enemies){
  if(!e.alive||e.arrival12>0||!near(e.x,e.y+13,18,18))continue;
  e.hp-=dmg;e.flash=.26;
  const pushDir=Math.sign(e.x-cx)||p.face||1;
  e.vel=pushDir*260;e.turn=.24;
  burst(e.x,e.y+10,'#ffd98a',12);
  if(e.hp<=0){e.alive=false;sfx('enemy_die')}
 }
 for(const m of mobs22){
  if(!m.alive)continue;
  const b=mobs22Box(m);
  if(near(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2)){
   if(m.t==='shell'){m.st='tired';m.stT=1.2}
   mobs22Hurt24(m,dmg);burst(b.x+b.w/2,b.y+b.h/2,'#ffd98a',12);
  }
 }
 if(boss?.alive&&(level!==1||forestBattle)&&near(boss.x,boss.y+45,48,54)){
  if(level===0)moonBossDamage451(dmg,'aegis');
  else if(level===1)forestBossDamage448(dmg,'aegis');
  else{boss.hp=Math.max(0,boss.hp-dmg);boss.flash=.24;if(!boss.hp)boss.alive=false}
 }
 if(level===2&&forgeWarden17&&near(forgeWarden17.x,forgeWarden17.floor-80,56,80))
  forgeWardenDamage17(dmg,'aegis');
 if(level===3){
  for(const m of windMobs24)if(m.alive){const b=windMobBox24(m);if(near(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2))windMobHurt24(m,dmg)}
  const k=wind23.kite;
  if(k){const b=windKiteBox24(k);if(near(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2))windKiteHurt24(dmg,false,true)}
 }
 if(level===4&&M55){
  for(const e of M55.enemies)if(e.alive&&!e.submerged&&near(e.x,e.y,20,24)){
   if(e.shield)mirrorBreakShield55(e);
   mirrorDamage55(e,0,null,dmg);
  }
  const b=M55.boss;
  if(b?.alive&&b.engaged&&near(b.x,b.y-45,50,52))mirrorTideHit55(b,dmg,false,true);
 }
 if(isTest&&typeof forgeAegisTestHit74==='function')forgeAegisTestHit74();
}
function aegisBlockHurt74(){
 const a=aegis74,p=player;
 if(!a||!p||a.owner!==p||a.ch!==level||p.inv>0||moonDeath>0)return false;
 if(!a.blocked)aegisCounterBlast74(p.x+p.w/2,p.y+21,false);
 else p.inv=Math.max(p.inv,.35);
 return true;
}
{
 const hurtBeforeAegis75=hurt;
 hurt=function(kind){
  if(kind!=='env'&&aegisBlockHurt74())return;
  return hurtBeforeAegis75(kind);
 };
}
function tickAegis74(dt){
 if(aegisEmpower74>0)aegisEmpower74=Math.max(0,aegisEmpower74-dt);
 emberBlasts74=emberBlasts74.filter(b=>(b.t+=dt)<b.dur);
 const a=aegis74;
 if(!a)return;
 if(a.owner!==player||a.ch!==level||(a.t+=dt)>=AEGIS_DUR74){aegis74=null;return}
 a.flash=Math.max(0,a.flash-dt);
}
function aegisBlockShot74(b){
 const a=aegis74,p=player;
 if(!a||!p||a.owner!==p||a.ch!==level||b.life<=0)return false;
 // 拦截普通敌弹（不抢第五章青刃反击，不拦截不可格挡激光）
 if(b.kind==='reversal'||b.unblockable74)return false;
 const cx=p.x+p.w/2,cy=p.y+21;
 if(Math.hypot(b.x-cx,b.y-cy)>62+(b.r||6))return false;
 b.life=0;
 if(!a.blocked){
  aegisCounterBlast74(b.x,b.y,!!b.aegisTest74);
 }else{
  a.flash=.16;burst(b.x,b.y,'#fff1b8',12);
  if(b.aegisTest74&&typeof forgeAegisTestHit74==='function')forgeAegisTestHit74();
 }
 return true;
}
function drawAegis74(){
 const p=player;
 if(!p)return;
 const a=aegis74;
 if(!a||a.owner!==p||a.ch!==level)return;
 const u=Math.min(1,a.t/.08),fade=a.t>AEGIS_DUR74-.14?Math.max(0,(AEGIS_DUR74-a.t)/.14):1;
 const cx=p.x+p.w/2,cy=p.y+21,R=(42+u*15)*(a.flash>0?1.12:1);
 g.save();g.translate(cx,cy);
 const glow=g.createRadialGradient(0,0,R*.18,0,0,R*1.3);
 glow.addColorStop(0,'rgba(255,250,224,'+((.26+a.flash*.9)*fade)+')');
 glow.addColorStop(.6,'rgba(255,204,108,'+((.34+a.flash*.75)*fade)+')');
 glow.addColorStop(1,'rgba(255,168,72,0)');
 g.fillStyle=glow;g.beginPath();g.arc(0,0,R*1.3,0,7);g.fill();
 const hexPath=rad=>{
  g.beginPath();
  for(let i=0;i<6;i++){
   const ang=i*Math.PI/3-Math.PI/6;
   const x=Math.cos(ang)*rad,y=Math.sin(ang)*rad;
   if(i===0)g.moveTo(x,y);else g.lineTo(x,y);
  }
  g.closePath();
 };
 // 清透绘本熔金六边护幕（零滤镜，360°周身护卫）
 g.globalAlpha=fade;
 const fillGrad=g.createLinearGradient(0,-R,0,R);
 fillGrad.addColorStop(0,'rgba(255,246,204,.38)');
 fillGrad.addColorStop(.5,'rgba(255,200,108,.18)');
 fillGrad.addColorStop(1,'rgba(214,132,58,.3)');
 hexPath(R);g.fillStyle=fillGrad;g.fill();
 g.strokeStyle=a.flash>0?'#ffffff':'#ffe8a6';g.lineWidth=a.flash>0?3.6:2.4;g.stroke();
 hexPath(R*.72);g.strokeStyle='rgba(255,234,170,.6)';g.lineWidth=1.2;g.stroke();
 // 旋转细金星环与六角顶点星粒
 g.strokeStyle='rgba(255,226,144,.82)';g.lineWidth=1.5;
 g.beginPath();g.arc(0,0,R*1.08,a.t*6.5,a.t*6.5+Math.PI*.78);g.stroke();
 g.beginPath();g.arc(0,0,R*1.08,a.t*6.5+Math.PI,a.t*6.5+Math.PI*1.78);g.stroke();
 for(let i=0;i<6;i++){
  const ang=i*Math.PI/3-Math.PI/6;
  g.fillStyle='#fff6d4';g.beginPath();g.arc(Math.cos(ang)*R,Math.sin(ang)*R,2.5,0,7);g.fill();
 }
 g.restore();
}
function drawEmberBlasts74(){
 if(!emberBlasts74.length)return;
 for(const b of emberBlasts74){
  const u=Math.min(1,b.t/b.dur),fade=1-u;
  const r=22+(b.r-22)*(1-(1-u)**3);
  g.save();g.globalCompositeOperation='lighter';
  const rg=g.createRadialGradient(b.x,b.y,4,b.x,b.y,r);
  if(b.aegisBlast){
   rg.addColorStop(0,'rgba(255,253,234,'+(.72*fade)+')');
   rg.addColorStop(.45,'rgba(255,216,118,'+(.42*fade)+')');
   rg.addColorStop(.82,'rgba(246,158,64,'+(.18*fade)+')');
   rg.addColorStop(1,'rgba(190,90,30,0)');
  }else{
   rg.addColorStop(0,'rgba(255,248,214,'+(.68*fade)+')');
   rg.addColorStop(.45,'rgba(255,164,74,'+(.42*fade)+')');
   rg.addColorStop(.82,'rgba(224,84,42,'+(.18*fade)+')');
   rg.addColorStop(1,'rgba(160,40,20,0)');
  }
  g.fillStyle=rg;g.beginPath();g.arc(b.x,b.y,r,0,7);g.fill();
  g.strokeStyle=b.aegisBlast?'rgba(255,244,186,'+(.92*fade)+')':'rgba(255,224,148,'+(.85*fade)+')';
  g.lineWidth=(b.aegisBlast?3.4:2.6)*(1-u*.6);
  g.beginPath();g.arc(b.x,b.y,r*.94,0,7);g.stroke();
  if(b.aegisBlast){
   g.strokeStyle='rgba(255,255,255,'+(.75*fade)+')';g.lineWidth=1.8*(1-u*.5);
   g.beginPath();
   for(let i=0;i<6;i++){
    const ang=i*Math.PI/3-Math.PI/6+u*.35;
    const x=b.x+Math.cos(ang)*r*.78,y=b.y+Math.sin(ang)*r*.78;
    if(i===0)g.moveTo(x,y);else g.lineTo(x,y);
   }
   g.closePath();g.stroke();
  }
  g.restore();
 }
}
function castSpear60(){
 const p=player,dir=p.face||1;
 const motes=[];
 for(let i=0;i<30;i++){
  motes.push({
   u:Math.random(),off:(Math.random()*2-1)*32,r:1.4+Math.random()*2.8,
   vx:(Math.random()*2-1)*24,vy:-12-Math.random()*26,
   star:i%3===0,gold:i%4===0,ph:Math.random()*6.28
  });
 }
 const wisps=[];
 for(let i=0;i<8;i++){
  wisps.push({u:.08+i*.11,off:(i%2?1:-1)*(10+Math.random()*22),len:18+Math.random()*24,ang:(Math.random()*2-1)*.38});
 }
 spear60={owner:p,ch:level,x:p.x+p.w/2,y:p.y+19,dir,t:0,fired:false,length:0,hit:new Set(),
  damage:3.2*growthNeedleK30(),motes,wisps,seed:Math.random()*100};
 // 精确在 t=0 启动 4 层离线真音效（前 0.18s 为蓄丝吸气，0.18s 整零误差爆发重低音+破空！）
 if(typeof sfx==='function')sfx('spear_cast');
 // 蓄势吸星微粒
 for(let i=0;i<8;i++){
  const a=i*.785;
  burst(p.x+p.w/2+Math.cos(a)*28,p.y+19+Math.sin(a)*20,'#c9ffea',2);
 }
}
function tickSpear60(dt){
 const s=spear60;
 if(!s)return;
 const p=player;
 const totalDur=STAR_ARTS_REG.spear.cooldown;
 if(p!==s.owner||level!==s.ch||(s.t+=dt)>=totalDur-1e-8){spear60=null;return}
 // 阶段 1：0~0.18s 滞空定格压势，锚点紧随主角手心
 if(s.t<SPEAR_WINDUP62){
  if(!p.on)p.vy*=Math.pow(.04,dt*10);
  p.vx*=Math.pow(.12,dt*10);
  s.x=p.x+p.w/2+s.dir*8;s.y=p.y+19;
  return;
 }
 // 爆发首帧：强后坐力 + 震屏 + 星能条闪烁
 if(!s.fired){
  s.fired=true;
  s.x=p.x+p.w/2+s.dir*10;s.y=p.y+19;
  p.vx=-s.dir*168;
  if(!p.on)p.vy=Math.min(p.vy,-45);
  shake=Math.max(shake,7.5);
  burst(s.x,s.y,'#fff3be',18);
  hitRings.push({x:s.x,y:s.y,life:.24,max:.24,r:16,color:'#eafff4'});
 }
 const bt=s.t-SPEAR_WINDUP62;
 if(bt>SPEAR_ACTIVE62)return;
 const start=s.length;
 s.length=Math.min(SPEAR_MAX62,bt*11500);
 const d=s.damage;
 let hitAny=false;
 function hits(e,x,y,w=22,h=24){
  const dist=(x-s.x)*s.dir;
  if(dist+w<start-24||dist-w>s.length||Math.abs(y-s.y)>h+16||s.hit.has(e))return false;
  s.hit.add(e);hitAny=true;
  burst(x,y,'#ffea9e',16);burst(x,y,'#b5ffea',10);
  hitRings.push({x,y,life:.24,max:.24,r:18,color:'#fff4c4'});
  return true;
 }
 function boxHit(e,b){return hits(e,b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2)}
 // 劈碎路径上全部敌方弹幕！
 for(const eb of enemyShots){
  if(eb.life>0&&hits(eb,eb.x,eb.y,eb.r+10,eb.r+10)){
   eb.life=0;burst(eb.x,eb.y,'#fff6c8',10);
  }
 }
 // 萤苔隐巢试锋枯藤网检测
 if(level===1&&typeof nestWebHit62==='function')nestWebHit62(s.x,s.y,s.dir,s.length);
 for(const e of enemies){
  if(!e.alive||e.arrival12>0||!hits(e,e.x,e.y+13))continue;
  e.hp-=d;e.flash=.26;e.vel=s.dir*245;e.turn=.24;
  if(e.elite60)eliteParry60(e,s.dir);
  if(e.type==='spearShade62'&&typeof spearShadeParry62==='function')spearShadeParry62(e,s.dir);
  if(e.hp<=0){e.alive=false;sfx('enemy_die')}
 }
 for(const m of mobs22)if(m.alive&&boxHit(m,mobs22Box(m))){
  if(m.t==='shell'){m.st='tired';m.stT=1.2}
  mobs22Hurt24(m,d);
 }
 if(boss?.alive&&hits(boss,boss.x,boss.y+45,48,54)){
  if(level===0)moonBossDamage451(d,'spear');
  else if(level===1)forestBossDamage448(d,'spear');
  else{boss.hp=Math.max(0,boss.hp-d);boss.flash=.24;if(!boss.hp)boss.alive=false}
 }
 if(level===2&&forgeWarden17&&hits(forgeWarden17,forgeWarden17.x,forgeWarden17.floor-80,56,80))
  forgeWardenDamage17(d,'spear');
 if(level===3){
  for(const m of windMobs24)if(m.alive&&boxHit(m,windMobBox24(m)))windMobHurt24(m,d);
  const k=wind23.kite;
  if(k&&boxHit(k,windKiteBox24(k)))windKiteHurt24(d,false,true);
 }
 if(level===4&&M55){
  for(const e of M55.enemies)if(e.alive&&!e.submerged&&hits(e,e.x,e.y)){
   if(e.shield)mirrorBreakShield55(e);
   mirrorDamage55(e,-s.dir,{damage459:d});
  }
  const b=M55.boss;
  if(b?.alive&&b.engaged&&hits(b,b.x,b.y-45,50,52))mirrorTideHit55(b,d);
 }
 if(hitAny){
  combatHitstop=Math.max(combatHitstop,.052);
  shake=Math.max(shake,8.5);
  if(typeof sfx==='function')sfx('impact_boss');
 }
}
function drawSpear60(){
 const s=spear60;
 if(!s||s.owner!==player)return;
 g.save();
 // 阶段 1：0~0.18s 压势聚星环（翠金双星弧向掌心收缩）
 if(s.t<SPEAR_WINDUP62){
  const k=s.t/SPEAR_WINDUP62,inv=1-k;
  g.translate(s.x,s.y);g.scale(s.dir,1);
  g.globalCompositeOperation='lighter';
  const rg=g.createRadialGradient(-8,0,1,-8,0,36+18*inv);
  rg.addColorStop(0,'rgba(255,250,220,'+(.35+.55*k)+')');
  rg.addColorStop(.5,'rgba(128,255,212,'+(.22+.3*k)+')');
  rg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=rg;g.beginPath();g.arc(-8,0,36+18*inv,0,7);g.fill();
  g.strokeStyle='rgba(235,255,244,'+(.45+.5*k)+')';g.lineWidth=2.2;
  for(const sign of [-1,1]){
   g.beginPath();g.arc(-8,0,10+34*inv,sign*.35+k*1.8,sign*.35+k*1.8+1.9);g.stroke();
  }
  // 后拉星矛虚影预览
  g.strokeStyle='rgba(255,243,190,'+(.4+.5*k)+')';g.lineWidth=3;
  g.beginPath();g.moveTo(-34-14*k,0);g.lineTo(18-10*k,0);g.stroke();
  g.restore();return;
 }
 const bt=s.t-SPEAR_WINDUP62,n=s.length;
 g.translate(s.x,s.y);g.scale(s.dir,1);
 // 阶段 2：爆发 5 层《星屑遗迹》专属星辉翠金复合特效
 if(bt<=SPEAR_ACTIVE62){
  const u=bt/SPEAR_ACTIVE62,fade=u<.35?1:Math.max(0,1-(u-.35)/.65);
  // 第 1 层：半屏星辉环境打光（借明暗极致反差照亮深邃古林！）
  g.save();g.globalCompositeOperation='lighter';
  const amb=g.createRadialGradient(n*.46,0,12,n*.46,0,Math.max(260,n*.82));
  amb.addColorStop(0,'rgba(255,252,235,'+(.44*fade)+')');
  amb.addColorStop(.38,'rgba(148,255,224,'+(.22*fade)+')');
  amb.addColorStop(.75,'rgba(110,196,255,'+(.08*fade)+')');
  amb.addColorStop(1,'rgba(0,0,0,0)');
  g.save();g.scale(1,.36);
  g.fillStyle=amb;g.beginPath();g.arc(n*.46,0,Math.max(260,n*.82),0,7);g.fill();
  g.restore();

  // 第 2 层：倾斜压缩音爆星环（发射口爆发瞬间张开）
  const rGrow=Math.min(1,bt/.14);
  g.globalAlpha=.88*(1-rGrow*.85);
  g.strokeStyle='#fff7d6';g.lineWidth=3.2*(1-rGrow*.6);
  g.beginPath();g.ellipse(16+rGrow*22,0,12+rGrow*46,28+rGrow*76,0,0,7);g.stroke();
  g.strokeStyle='#9affdf';g.lineWidth=1.8;
  g.beginPath();g.ellipse(6+rGrow*14,0,8+rGrow*28,20+rGrow*54,0,0,7);g.stroke();

  // 第 3 层：宽幅翠蓝金不规则锯齿星辉撕裂浪（每 33ms 重扰动模拟手绘逐帧张力）
  const tickStep=Math.floor(bt/.033);
  const waveFade=bt<.04?bt/.04:fade;
  const drawRibbon=(maxW,col,alpha,seedOff)=>{
   const segs=22;
   g.globalAlpha=alpha*waveFade;g.fillStyle=col;
   g.beginPath();g.moveTo(-14,0);
   for(let i=1;i<=segs;i++){
    const f=i/segs,env=Math.sin(Math.pow(f,.75)*Math.PI);
    const j=Math.sin(i*13.7+tickStep*4.3+s.seed+seedOff)*.5+.5;
    g.lineTo(n*f,-maxW*env*(.42+j*.72));
   }
   g.lineTo(n+14,0);
   for(let i=segs;i>=1;i--){
    const f=i/segs,env=Math.sin(Math.pow(f,.75)*Math.PI);
    const j=Math.sin(i*17.3+tickStep*5.1+s.seed+seedOff+2.1)*.5+.5;
    g.lineTo(n*f,maxW*env*(.42+j*.72));
   }
   g.closePath();g.fill();
  };
  drawRibbon(44,'#6ee6ff',.38,0);
  drawRibbon(31,'#96ffd8',.55,3.1);
  drawRibbon(16,'#fff4c4',.82,6.4);

  // 第 4 层：非均匀纯白尖锥硬核 + 尾端扭结星辉双丝圈
  const coreH=(u<.28?18:18*(1-(u-.28)/.72*.78));
  g.globalAlpha=Math.min(1,fade*1.15);
  g.fillStyle='#ffffff';
  g.beginPath();
  g.moveTo(-18,0);g.quadraticCurveTo(20,-coreH,n*.35,-coreH*.86);
  g.lineTo(n+16,0);
  g.lineTo(n*.35,coreH*.86);g.quadraticCurveTo(20,coreH,-18,0);
  g.closePath();g.fill();
  // 尾端手绘扭结星丝圈 + 双股缠绕星丝
  g.strokeStyle='rgba(255,248,210,'+(.85*fade)+')';g.lineWidth=2.2;
  g.beginPath();g.ellipse(-10,-3,26,9,-.18+Math.sin(tickStep)*.08,0,7);g.stroke();
  g.strokeStyle='rgba(170,255,232,'+(.75*fade)+')';g.lineWidth=1.7;
  g.beginPath();
  for(let i=0;i<=24;i++){
   const f=i/24,yy=Math.sin(f*15-bt*38)*(14*(1-f*.55));
   if(i===0)g.moveTo(0,yy);else g.lineTo(n*f,yy);
  }
  g.stroke();
  g.restore();
 }
 // 第 5 层：余韵星屑碎点 + 四角星芒(✦) + 断丝微粒沿全弹道缓缓消散
 const aft=Math.max(0,bt-SPEAR_ACTIVE62*.55);
 const aProg=Math.min(1,aft/(SPEAR_AFTER62+SPEAR_ACTIVE62*.45));
 const aFade=Math.max(0,1-aProg);
 if(aFade>.01){
  g.save();g.globalCompositeOperation='lighter';
  // 收束极细残影银丝
  if(bt>SPEAR_ACTIVE62&&bt<SPEAR_ACTIVE62+.13){
   g.globalAlpha=(1-(bt-SPEAR_ACTIVE62)/.13)*.75;
   g.strokeStyle='#e8fff8';g.lineWidth=1.8;
   g.beginPath();g.moveTo(0,0);g.lineTo(n,0);g.stroke();
  }
  // 漂浮星点与四角星芒 ✦
  for(const m of s.motes){
   const mx=m.u*n+m.vx*aft,my=m.off+m.vy*aft;
   const tw=.65+.35*Math.sin(time*14+m.ph);
   g.globalAlpha=aFade*tw;
   g.fillStyle=m.gold?'#ffea96':'#f2fffb';
   if(m.star){
    const r=m.r*1.9;
    g.beginPath();g.moveTo(mx,my-r);g.lineTo(mx+r*.32,my-r*.32);g.lineTo(mx+r,my);g.lineTo(mx+r*.32,my+r*.32);
    g.lineTo(mx,my+r);g.lineTo(mx-r*.32,my+r*.32);g.lineTo(mx-r,my);g.lineTo(mx-r*.32,my-r*.32);g.closePath();g.fill();
   }else{
    g.beginPath();g.arc(mx,my,m.r,0,7);g.fill();
   }
  }
  // 极短斜向断丝
  g.strokeStyle='#c9ffee';g.lineWidth=1.3;
  for(const w of s.wisps){
   const wx=w.u*n,wy=w.off-aft*18;
   g.globalAlpha=aFade*.58;
   g.beginPath();g.moveTo(wx,wy);g.lineTo(wx+Math.cos(w.ang)*w.len,wy+Math.sin(w.ang)*w.len);g.stroke();
  }
  g.restore();
 }
 g.restore();
}
