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
let mendCast41 = null;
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
  !['left','right','jump','dash','attack','ranged','shoot'].some(input);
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
 const frac = Math.min(1, cast.elapsed / mendDuration41);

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

 if (cast.elapsed < mendDuration41) {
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
addEventListener('keydown', e => {
 if (e.code === 'KeyF' && !km.KeyF && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey &&
     !e.target.closest?.('input,textarea,select,[contenteditable="true"]')) startMend41();
});

function g30ChargeTick(dt){
 const p=player;
 // 蓄力斩结束后清掉标记；并在出刀第一帧给一点前冲
 if(p.charged30){
  if(p.attackId===C30.fireId+1&&!C30.lunged){C30.lunged=true;p.vx=p.face*420;shake=Math.max(shake,4)}
  if(C30.lunged&&p.attack<=0){p.charged30=false;C30.fireId=-1}}
 const held=input('attack')&&!window.starRangedMode&&!tutorialOpen455;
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
{const gt=growthTick30;growthTick30=function(dt){gt(dt);if(playing&&player){g30ChargeTick(dt);tickMend41(dt);tickSpear60(dt)}}}
{const gw=growthWorld30;growthWorld30=function(){gw();g30ChargeDraw();drawMend58();drawSpear60()}}


// 星矛按前锋扫过的范围判定。一次施放对每个实体只结算一次。
const spearButton60=document.createElement('button');
spearButton60.type='button';spearButton60.id='spear60';
spearButton60.textContent='✦ 星矛 I';spearButton60.title='穿刺星矛 · 2 格星能';
spearButton60.hidden=true;mendButton41.after(spearButton60);
let spear60=null;
function castSpear60(){
 if(window.stardustKeyOpen||!G30.skills.includes('spear')||!mobile05CanAct()||srPaused21||srFreeze22||mendCast41||spear60||!player)return;
 if(g30En<2){srToast21('穿刺星矛需要 2 格星能');return}
 g30EnSpend(2);
 const p=player;
 spear60={owner:p,ch:level,x:p.x+p.w/2,y:p.y+19,dir:p.face||1,t:0,length:0,hit:new Set(),damage:2.2*growthNeedleK30()};
 shake=Math.max(3,shake);
 tone(988,.095,'triangle',.04);tone(1480,.17,'sine',.035);
 burst(spear60.x,spear60.y,'#99ffcf',12);
}
spearButton60.onclick=castSpear60;
addEventListener('keydown',e=>{
 if(e.code==='KeyI'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&
    !e.target.closest?.('input,textarea,select,[contenteditable="true"]'))castSpear60();
});
function tickSpear60(dt){
 const known=G30.skills.includes('spear');
 if(spearButton60.hidden!==!known)spearButton60.hidden=!known;
 const s=spear60;
 if(!s)return;
 if(player!==s.owner||level!==s.ch||(s.t+=dt)>=.45-1e-8){spear60=null;return}
 if(s.length>=340)return;
 const start=s.length;
 s.length=Math.min(340,s.t*3200);
 const d=s.damage;
 function hits(e,x,y,w=20,h=20){
  const dist=(x-s.x)*s.dir;
  if(dist+w<start||dist-w>s.length||Math.abs(y-s.y)>h+10||s.hit.has(e))return false;
  s.hit.add(e);burst(x,y,'#ffde88',9);return true;
 }
 function boxHit(e,b){return hits(e,b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2)}
 for(const e of enemies){
  if(!e.alive||e.arrival12>0||!hits(e,e.x,e.y+13))continue;
  e.hp-=d;e.flash=.21;e.vel=s.dir*205;e.turn=.2;
  if(e.elite60)eliteParry60(e,s.dir);
  if(e.hp<=0){e.alive=false;sfx('enemy_die')}
 }
 for(const m of mobs22)if(m.alive&&boxHit(m,mobs22Box(m))){
  if(m.t==='shell'){m.st='tired';m.stT=1}
  mobs22Hurt24(m,d);
 }
 if(boss?.alive&&hits(boss,boss.x,boss.y+45,46,52)){
  if(level===0)moonBossDamage451(d,'spear');
  else if(level===1)forestBossDamage448(d,'spear');
  else{boss.hp=Math.max(0,boss.hp-d);boss.flash=.2;if(!boss.hp)boss.alive=false}
 }
 if(level===2&&forgeWarden17&&hits(forgeWarden17,forgeWarden17.x,forgeWarden17.floor-80,54,78))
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
  if(b?.alive&&b.engaged&&hits(b,b.x,b.y-45,48,50))mirrorTideHit55(b,d);
 }
 burst(s.x+s.dir*s.length,s.y,'#fce49a',3);
}
function drawSpear60(){
 const s=spear60;
 if(!s||s.t>.3||s.owner!==player)return;
 const n=s.length;
 g.save();g.translate(s.x,s.y);g.scale(s.dir,1);
 g.globalAlpha=Math.min(1,(.3-s.t)/.18);
 const beam=g.createLinearGradient(0,0,340,0);
 beam.addColorStop(0,'#57ffc400');beam.addColorStop(.75,'#76ffd6');beam.addColorStop(1,'#ffdd83');
 for(const [width,color] of [[24,'#3bffab26'],[12,'#7efdd977'],[6,beam],[2,'#fff9cc']]){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(0,0);g.lineTo(n,0);g.stroke();
 }
 poly([[n,0],[n-32,-11],[n-50,0],[n-32,11]],'#ffe288');
 poly([[n,0],[n-32,-6],[n-46,0],[n-32,6]],'#e4ffef');
 g.restore();
}
