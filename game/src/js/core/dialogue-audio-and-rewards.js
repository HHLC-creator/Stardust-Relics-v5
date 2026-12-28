// Local dialogue (v5.16.1 预览81《星笺寄风》：柔雾呼吸三皮肤对话系统 + 不锁移动头顶气泡 + 柔和语气微音), chapter guidance and guardian rewards.
const dlgVignette81 = document.createElement('div');
dlgVignette81.id = 'dlgVignette81';
dlgVignette81.setAttribute('aria-hidden', 'true');
document.body.append(dlgVignette81);

const dialogue18 = document.createElement('section');
dialogue18.id = 'dialogue18';
dialogue18.hidden = true;
dialogue18.setAttribute('role','dialog');
dialogue18.setAttribute('aria-modal','true');
dialogue18.setAttribute('aria-labelledby','speaker18');
dialogue18.setAttribute('aria-describedby','speech18');
dialogue18.innerHTML =
 '<article class="dlg81-card">' +
  '<i class="dlg81-corner c-tl" aria-hidden="true">✦</i><i class="dlg81-corner c-tr" aria-hidden="true">✦</i>' +
  '<i class="dlg81-corner c-bl" aria-hidden="true">✦</i><i class="dlg81-corner c-br" aria-hidden="true">✦</i>' +
  '<div class="dlg81-nameplate"><span class="dlg81-seal" aria-hidden="true">✦</span><h2 id="speaker18"></h2></div>' +
  '<p id="speech18" aria-live="polite"></p>' +
  '<div class="dlg91-optlist" id="dlgOptList91" role="menu" hidden></div>' +
  '<footer class="dlg81-foot">' +
   '<div class="dlg81-dots" id="dlgDots81" aria-hidden="true"></div>' +
   '<div class="dlg81-choices">' +
    '<button type="button" id="skipDialogue18" class="dlg81-btn">结束</button>' +
    '<button type="button" id="nextDialogue18" class="dlg81-btn">继续</button>' +
   '</div>' +
   '<div class="dlg81-cues"><span class="advance96">R / 点击 继续</span><span class="pick96">← → 选择 · R 确认</span>' +
    '<span class="dlg81-esc" id="dlgEscHint81" role="button" tabindex="-1">Esc 跳过</span>' +
    '<span class="dlg81-star" id="dlgStarCue81" aria-hidden="true">✦</span>' +
   '</div>' +
  '</footer>' +
 '</article>';
document.body.append(dialogue18);
const speaker18 = document.getElementById('speaker18');
const speech18 = document.getElementById('speech18');
const dlgOptList91 = document.getElementById('dlgOptList91');
const nextDialogue18 = document.getElementById('nextDialogue18');
const skipDialogue18 = document.getElementById('skipDialogue18');
const dlgDots81 = document.getElementById('dlgDots81');
const dlgStarCue81 = document.getElementById('dlgStarCue81');
const dlgEscHint81 = document.getElementById('dlgEscHint81');
let dialoguePages18 = [], dialogueIndex18 = 0, dialogueFocus18 = null;
let dialogueActive81 = false, dlgCloseTimer81 = 0, dlgTypeTimer81 = 0, dlgFlipTimer81 = 0;
let dlgTyping81 = false, dlgFullText81 = '', dlgCharPos81 = 0, dlgSpeaker81 = '', dlgSkin81 = 'npc';
let dlgOptChoices91 = null, dlgOptIdx91 = 0;

// 不锁移动的头顶浮动气泡队列（单句闲聊 / 路过招呼）
const worldBubbles81 = [];
function openBubble81(x, y, speaker, text, dur = 3.8) {
 const clean = Array.isArray(text) ? text.join(' ') : String(text || '');
 if (!clean) return;
 for (let i = worldBubbles81.length - 1; i >= 0; i--) {
  if (worldBubbles81[i].speaker === speaker) worldBubbles81.splice(i, 1);
 }
 worldBubbles81.push({ x, y, speaker: speaker || '', text: clean, t: 0, dur: Math.max(2.6, dur) });
 dlgVoiceTick81(speaker, 'npc', true);
}
function tickWorldBubbles81(dt) {
 for (let i = worldBubbles81.length - 1; i >= 0; i--) {
  worldBubbles81[i].t += dt;
  if (worldBubbles81[i].t >= worldBubbles81[i].dur) worldBubbles81.splice(i, 1);
 }
}
function drawWorldBubbles81(view, h) {
 if (!worldBubbles81.length) return;
 g.save();
 for (const b of worldBubbles81) {
  const fadeIn = Math.min(1, b.t / 0.22);
  const fadeOut = Math.min(1, Math.max(0, (b.dur - b.t) / 0.28));
  const a = fadeIn * fadeOut;
  if (a <= 0.01) continue;
  const easeUp = 1 - Math.pow(1 - fadeIn, 3);
  g.font = '500 13px "Noto Serif CJK SC","PingFang SC",system-ui,sans-serif';
  // 自动分 1~2 行，保持小巧不挡画面
  const lines = [];
  let cur = '';
  for (const ch of b.text) {
   if (g.measureText(cur + ch).width > 228 && cur.length) { lines.push(cur); cur = ch; }
   else cur += ch;
  }
  if (cur) lines.push(cur);
  const bw = Math.min(256, Math.max(108, ...lines.map(l => g.measureText(l).width + 26)));
  const bh = 16 + lines.length * 19 + (b.speaker ? 14 : 0);
  const bx = Math.max(cam + 16, Math.min(cam + view - bw - 16, b.x - bw / 2));
  const by = b.y - bh - 16 - easeUp * 7;
  const tailX = Math.max(bx + 14, Math.min(bx + bw - 14, b.x));
  g.save();
  g.globalAlpha = a;
  g.fillStyle = 'rgba(13,22,42,.86)';
  g.beginPath();
  if (g.roundRect) g.roundRect(bx, by, bw, bh, 11);
  else g.rect(bx, by, bw, bh);
  g.fill();
  g.strokeStyle = 'rgba(232,202,140,.58)';
  g.lineWidth = 1.2;
  g.stroke();
  // 气泡小尖角
  g.beginPath(); g.moveTo(tailX - 6, by + bh - 1); g.lineTo(tailX, by + bh + 7); g.lineTo(tailX + 6, by + bh - 1); g.closePath();
  g.fillStyle = 'rgba(13,22,42,.88)'; g.fill();
  g.strokeStyle = 'rgba(232,202,140,.52)'; g.beginPath(); g.moveTo(tailX - 6, by + bh); g.lineTo(tailX, by + bh + 7); g.lineTo(tailX + 6, by + bh); g.stroke();
  let ty = by + 18;
  if (b.speaker) {
   g.font = '600 11px system-ui,"PingFang SC",sans-serif';
   g.fillStyle = '#f2d394';
   g.textAlign = 'left';
   g.fillText('✦ ' + b.speaker, bx + 12, ty - 2);
   ty += 16;
  }
  g.font = '500 13px "Noto Serif CJK SC","PingFang SC",system-ui,sans-serif';
  g.fillStyle = '#f5eedc';
  g.textAlign = 'left';
  for (const ln of lines) { g.fillText(ln, bx + 13, ty); ty += 19; }
  g.restore();
 }
 g.restore();
}

// 极轻柔角色语气微音（不同说话人与碑文书信区分声线，绝不刺耳）
function dlgVoiceTick81(speaker, skin, once = false) {
 try {
  if (typeof muted !== 'undefined' && muted) return;
  if (typeof music === 'undefined' || !music || music.state !== 'running') return;
  const s = String(speaker || '');
  let base = 420, wave = 'sine', vol = 0.012, dur = 0.055;
  if (skin === 'parchment') { base = 760; wave = 'sine'; vol = 0.01; dur = 0.09; }
  else if (/童|小G|团子|猫|燕|风筝/.test(s)) { base = 560; wave = 'triangle'; vol = 0.012; dur = 0.05; }
  else if (/守炉|阿岑|钟表|邮差|钟塔|磨坊|匠|长老|守望/.test(s)) { base = 265; wave = 'sine'; vol = 0.015; dur = 0.065; }
  const jitter = (Math.random() - 0.5) * 38;
  const t = music.currentTime;
  const o = music.createOscillator(), gn = music.createGain();
  o.type = wave;
  o.frequency.setValueAtTime(base + jitter, t);
  o.frequency.exponentialRampToValueAtTime((base + jitter) * (once ? 1.06 : 0.96), t + dur);
  gn.gain.setValueAtTime(0.0001, t);
  gn.gain.linearRampToValueAtTime(vol, t + 0.008);
  gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(gn); gn.connect(music.destination);
  o.start(t); o.stop(t + dur + 0.015);
 } catch {}
}

function dlgInferSkin81(speaker, opts) {
 if (opts && opts.skin) return opts.skin;
 const s = String(speaker || '');
 if (/碑|手记|札|旧信|来信|书信|信件|信笺|笺|残页|日记|铭|石刻|记录|篮子|紧闭|公告|指南|残碑|石板/.test(s)) return 'parchment';
 return 'npc';
}

function dlgSyncChoices81() {
 const customSkip = skipDialogue18.textContent && skipDialogue18.textContent !== '结束' && !skipDialogue18.hidden;
 const customNext = nextDialogue18.textContent && nextDialogue18.textContent !== '继续 ›' && nextDialogue18.textContent !== '返回游戏' && nextDialogue18.textContent !== '继续';
 dialogue18.classList.toggle('has-choices', !!(customSkip || customNext));
}

function dlgStopType81() {
 if (dlgTypeTimer81) { clearTimeout(dlgTypeTimer81); dlgTypeTimer81 = 0; }
 if (dlgFlipTimer81) { clearTimeout(dlgFlipTimer81); dlgFlipTimer81 = 0; }
}

function dlgFinishType81() {
 dlgStopType81();
 dlgTyping81 = false;
 dlgCharPos81 = dlgFullText81.length;
 speech18.textContent = dlgFullText81;
 dialogue18.classList.add('is-ready');
 dialogue18.classList.remove('is-typing');
}

function dlgRenderDots81() {
 if (dialoguePages18.length <= 1) { dlgDots81.innerHTML = ''; return; }
 let h = '';
 for (let i = 0; i < dialoguePages18.length; i++) {
  h += '<i class="' + (i === dialogueIndex18 ? 'on' : i < dialogueIndex18 ? 'past' : '') + '"></i>';
 }
 dlgDots81.innerHTML = h;
}

function dlgSetOptIdx91(idx, moveFocus = false) {
 if (!dlgOptChoices91 || !dlgOptChoices91.length) return;
 const n = dlgOptChoices91.length;
 dlgOptIdx91 = ((idx % n) + n) % n;
 const btns = dlgOptList91.querySelectorAll('.dlg91-opt');
 btns.forEach((btn, i) => {
  const on = i === dlgOptIdx91;
  btn.classList.toggle('is-active', on);
  btn.setAttribute('aria-selected', on ? 'true' : 'false');
  if (on && moveFocus) btn.focus({ preventScroll: true });
 });
}

function dlgPickOpt91(idx) {
 if (!dialogueActive81 || !dlgOptChoices91 || !dlgOptChoices91[idx]) return;
 const choice = dlgOptChoices91[idx];
 if (typeof g30Voice === 'function') g30Voice(659.3, 0, .11, .009, [1, 2], [1, .16]);
 closeDialogue18();
 if (typeof choice.onChoose === 'function') choice.onChoose();
}

function dlgSyncOptList91(show) {
 if (!show || !dlgOptChoices91 || !dlgOptChoices91.length) {
  dlgOptList91.hidden = true;
  dlgOptList91.innerHTML = '';
  dialogue18.classList.remove('has-optlist91');
  dlgEscHint81.textContent = 'Esc 跳过';
  return;
 }
 dlgOptList91.innerHTML = '';
 dlgOptChoices91.forEach((choice, i) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'dlg91-opt' + (i === dlgOptIdx91 ? ' is-active' : '');
  btn.setAttribute('role', 'menuitem');
  btn.setAttribute('aria-selected', i === dlgOptIdx91 ? 'true' : 'false');
  btn.style.animationDelay = (i * 36) + 'ms';
  const mark = document.createElement('span');
  mark.className = 'dlg91-mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = '✦';
  const label = document.createElement('span');
  label.className = 'dlg91-label';
  label.textContent = String(choice.label ?? '');
  btn.append(mark, label);
  btn.onmouseenter = () => dlgSetOptIdx91(i, false);
  btn.onfocus = () => dlgSetOptIdx91(i, false);
  btn.onclick = e => { e.stopPropagation(); dlgPickOpt91(i); };
  dlgOptList91.appendChild(btn);
 });
 dlgOptList91.hidden = false;
 dialogue18.classList.add('has-optlist91');
 dlgEscHint81.textContent = 'W/S 选择 · R/Enter 确认 · Esc 关闭';
}

function showDialoguePage18(isFlip = false) {
 dlgStopType81();
 dlgFullText81 = String(dialoguePages18[dialogueIndex18] || '');
 dlgCharPos81 = 0;
 dlgTyping81 = true;
 const more = dialogueIndex18 + 1 < dialoguePages18.length;
 const showOpts = !more && !!(dlgOptChoices91 && dlgOptChoices91.length);
 nextDialogue18.textContent = more ? '继续 ›' : '返回游戏';
 skipDialogue18.hidden = !more;
 dlgRenderDots81();
 dlgSyncOptList91(showOpts);
 dialogue18.classList.remove('is-ready');
 dialogue18.classList.add('is-typing');
 speech18.innerHTML = '';
 const startTyping = () => {
  const step = () => {
   if (!dialogueActive81 || !dlgTyping81) return;
   if (dlgCharPos81 >= dlgFullText81.length) {
    dlgTyping81 = false;
    dialogue18.classList.add('is-ready');
    dialogue18.classList.remove('is-typing');
    return;
   }
   const ch = dlgFullText81[dlgCharPos81++];
   if (ch === '\n') {
    speech18.appendChild(document.createElement('br'));
    dlgTypeTimer81 = setTimeout(step, 95);
    return;
   }
   const sp = document.createElement('span');
   sp.className = 'dlg81-ch';
   sp.textContent = ch;
   speech18.appendChild(sp);
   const isPunct = /[，、；：。！？…—,.!?;:\s]/.test(ch);
   if (!isPunct && dlgCharPos81 % 3 === 1) dlgVoiceTick81(dlgSpeaker81, dlgSkin81);
   let delay = 25;
   if (/[。！？…—.!?]/.test(ch)) delay = 205;
   else if (/[，、；：,;:]/.test(ch)) delay = 115;
   dlgTypeTimer81 = setTimeout(step, delay);
  };
  step();
 };
 if (isFlip) {
  speech18.classList.add('dlg81-flip');
  dlgFlipTimer81 = setTimeout(() => {
   speech18.classList.remove('dlg81-flip');
   startTyping();
  }, 100);
 } else {
  startTyping();
 }
 setTimeout(dlgSyncChoices81, 0);
}

function openDialogue18(speaker, pages, opts = null) {
 if (!mobile05CanAct()) return;
 if (speaker && typeof speaker === 'object' && !Array.isArray(speaker)) {
  opts = speaker;
  pages = speaker.pages ?? speaker.lines ?? speaker.text ?? '';
  speaker = speaker.speaker ?? speaker.title ?? speaker.name ?? '';
 }
 const cleanSpeaker = String(speaker ?? '');
 const rawList = Array.isArray(pages) ? pages : (pages == null ? [] : [pages]);
 const list = rawList.length ? rawList.map(p => String(p ?? '')) : [''];
 const skin = dlgInferSkin81(cleanSpeaker, opts);
 if (skin === 'bubble') {
  const bx = opts?.x ?? (typeof player !== 'undefined' && player ? player.x + player.w / 2 : 0);
  const by = opts?.y ?? (typeof player !== 'undefined' && player ? player.y - 12 : 0);
  openBubble81(bx, by, cleanSpeaker, list.join(' '), opts?.dur || 3.8);
  return;
 }
 if (dlgCloseTimer81) { clearTimeout(dlgCloseTimer81); dlgCloseTimer81 = 0; }
 dialogueFocus18 = document.activeElement;
 dialoguePages18 = list;
 dialogueIndex18 = 0;
 dlgSpeaker81 = cleanSpeaker;
 dlgSkin81 = skin;
 dlgOptChoices91 = Array.isArray(opts?.choices) && opts.choices.length
  ? opts.choices.filter(c => c && typeof c === 'object')
  : null;
 dlgOptIdx91 = 0;
 speaker18.textContent = cleanSpeaker;
 dialogue18.dataset.skin = skin;
 dialogue18.dataset.ch = String(typeof level === 'number' ? level : 0);
 dialogue18.classList.remove('is-leaving', 'has-choices', 'has-optlist91');
 skipDialogue18.textContent = '结束';
 dialogueActive81 = true;
 resetButtons();
 tutorialOpen455 = true;
 dialogue18.hidden = false;
 dlgVignette81.classList.add('is-open');
 showDialoguePage18(false);
 requestAnimationFrame(() => {
  if (!dialogueActive81) return;
  dialogue18.classList.add('is-open');
  dlgSyncChoices81();
 });
 const firstOpt = !dlgOptList91.hidden ? dlgOptList91.querySelector('.dlg91-opt') : null;
 (firstOpt || nextDialogue18).focus({ preventScroll: true });
}

let dlgChoiceCleanup84 = null;
function closeDialogue18() {
 if (!dialogueActive81 && dialogue18.hidden) return;
 dlgStopType81();
 dialogueActive81 = false;
 dlgTyping81 = false;
 dlgOptChoices91 = null;
 dlgOptIdx91 = 0;
 dlgOptList91.hidden = true;
 dlgOptList91.innerHTML = '';
 dlgEscHint81.textContent = 'Esc 跳过';
 if (typeof dlgChoiceCleanup84 === 'function') {
  const fn = dlgChoiceCleanup84;
  dlgChoiceCleanup84 = null;
  fn();
 }
 dialogue18.classList.remove('is-open', 'is-typing', 'is-ready', 'has-optlist91');
 dialogue18.classList.add('is-leaving');
 dlgVignette81.classList.remove('is-open');
 tutorialOpen455 = false;
 resetButtons();
 if (dialogueFocus18?.isConnected) dialogueFocus18.focus();
 resumeMusicAtPosition();
 if (dlgCloseTimer81) clearTimeout(dlgCloseTimer81);
 dlgCloseTimer81 = setTimeout(() => {
  dlgCloseTimer81 = 0;
  if (!dialogueActive81) {
   dialogue18.hidden = true;
   dialogue18.classList.remove('is-leaving', 'has-choices', 'has-optlist91');
  }
 }, 210);
}

function dlgAdvance81() {
 if (!dialogueActive81) return;
 if (dlgTyping81) { dlgFinishType81(); return; }
 if (dialogue18.classList.contains('has-optlist91')) return;
 if (dialogueIndex18 + 1 >= dialoguePages18.length) closeDialogue18();
 else { dialogueIndex18++; showDialoguePage18(true); }
}

skipDialogue18.onclick = closeDialogue18;
nextDialogue18.onclick = dlgAdvance81;
dlgEscHint81.onclick = e => { e.stopPropagation(); closeDialogue18(); };
dialogue18.querySelector('.dlg81-card').addEventListener('click', e => {
 if (e.target.closest('button') || e.target.closest('#dlgEscHint81')) return;
 if (dialogue18.classList.contains('has-optlist91')) {
  if (dlgTyping81) dlgFinishType81();
  return;
 }
 dlgAdvance81();
});
UIManager.register('dialogue18',{
 priority:70,visible:()=>dialogueActive81,initial:()=>(!dlgOptList91.hidden&&dlgOptList91.querySelector('.dlg91-opt'))||nextDialogue18,back:()=>closeDialogue18(),
 onKey(e){
  if(!dialogueActive81)return false;
  if(e.code==='Escape'){if(!e.repeat)closeDialogue18();return true;}
  const hasOpt=dialogue18.classList.contains('has-optlist91')&&dlgOptChoices91&&dlgOptChoices91.length>0;
  if(hasOpt){
   if(e.code==='ArrowUp'||e.code==='KeyW'||e.code==='ArrowLeft'||e.code==='KeyA'){
    if(!e.repeat){
     dlgSetOptIdx91(dlgOptIdx91-1,true);
     if(typeof g30Voice==='function')g30Voice(523.3,0,.09,.008,[1,2],[1,.14]);
    }
    return true;
   }
   if(e.code==='ArrowDown'||e.code==='KeyS'||e.code==='ArrowRight'||e.code==='KeyD'){
    if(!e.repeat){
     dlgSetOptIdx91(dlgOptIdx91+1,true);
     if(typeof g30Voice==='function')g30Voice(659.3,0,.09,.008,[1,2],[1,.14]);
    }
    return true;
   }
   const isPick=e.code==='KeyR'||e.code==='KeyK'||e.code==='Space'||e.code==='Enter'||km[e.code]==='interact'||km[e.code]==='jump';
   if(isPick){
    if(!e.repeat){
     if(dlgTyping81)dlgFinishType81();
     else dlgPickOpt91(dlgOptIdx91);
    }
    return true;
   }
   return false;
  }
  const hasCh=dialogue18.classList.contains('has-choices');
  if(hasCh&&!skipDialogue18.hidden&&(e.code==='ArrowLeft'||e.code==='ArrowRight'||e.code==='KeyA'||e.code==='KeyD')){
   if(!e.repeat){
    const wantSkip=(e.code==='ArrowLeft'||e.code==='KeyA')?true:(e.code==='ArrowRight'||e.code==='KeyD'?false:document.activeElement!==skipDialogue18);
    const targetBtn=wantSkip?skipDialogue18:nextDialogue18;
    if(document.activeElement!==targetBtn){
     targetBtn.focus({preventScroll:true});
     if(typeof g30Voice==='function')g30Voice(wantSkip?523.3:659.3,0,.1,.008,[1,2],[1,.15]);
    }
   }
   return true;
  }
  const isAdv = e.code==='KeyR'||e.code==='KeyK'||e.code==='Space'||e.code==='Enter'||km[e.code]==='interact'||km[e.code]==='jump';
  if(!isAdv)return false;
  if(!e.repeat){
   if(dlgTyping81) dlgFinishType81();
   else if(hasCh) (document.activeElement===skipDialogue18&&!skipDialogue18.hidden?skipDialogue18:nextDialogue18).click();
   else dlgAdvance81();
  }
  return true;
 }
});

function keeperHint18(s) {
 if (!s.driveClear09) return '从休息所往右到中央炉厅。跟着铜管走上层，穿过配电回廊和飞轮机房，就到传动总室。先夺回主轴。';
 if (!s.chain) return '传动总室已经安全了。回总室地面，拉下亮灯的离合控制杆，动力才会接通。';
 if (!s.regulator12) return '中央炉厅往下是塔底检修站，再向西去工匠街。拿上工作台里的压力调节器。';
 if (!s.coolClear09) return '从塔底沿蓝绿管往东走，穿过冷凝长廊和调压机组，到下层冷却总阀。用调节器启动泄压。';
 if (!s.power) return '传动与冷却都已接通。沿检修门回到中央炉厅，启动主炉。';
 if (!s.westRecords14) return '去西南侧的地下档案，从复机记录柜取出记录。那份记录是开启炉心机庭的凭证。';
 if (!s.westInterlock14) return '带着复机记录往西穿过旧运煤道，到记忆库，在西线联锁台上校验。';
 if (!s.guard) return '到东侧双哨关。击败两端标有菱形的哨兵，再操作它们附近的联锁台。两盏灯都亮，双哨才算放行。';
 if (!s.wardenDown17) return '炉心机庭已经放行。先在炉心回廊的星灯休息，跨过地面警戒线即可唤醒阿格尼斯。低位电弧可跳过，也可站上升降台；星核敞开时可以凝息。';
 if (!s.wardenReward18) return '阿格尼斯停机后掉下了一枚星核。回炉心机庭，走到发光的星核旁就能捡起来。';
 return '去东面的余烬眺台吧。尽头的旧隔热栅，可以用你拾到的星焰冲刺撞开。';
}

const interactBeforeDialogue18 = forgeInteract460;
forgeInteract460 = function () {
 if (level !== 2 || !mobile05CanAct()) return interactBeforeDialogue18();
 const target = forgeTarget460;
 if (target?.kind === 'keeper') {
  openKeeper20();
  return;
 }
 interactBeforeDialogue18();
 if (target?.kind === 'note' && forgeNotes460[target.id]) {
  const [title, page] = forgeNotes460[target.id];
  forgeUntil460 = time;
  openDialogue18(title, [page]);
 }
};

const rootInteractBeforeDialogue18 = forestRootInteract454;
forestRootInteract454 = function (target) {
 rootInteractBeforeDialogue18(target);
 if (target.node === 'note') {
  forestToastUntil = time;
  openDialogue18('园丁手记', [
   '我把最后一枚林种留在了萤火隐庭。若你找到它，请带到枯树庭。',
   '转动上层的引流轮，清开潜流里的枯枝。让水先到树根，林种才会醒。',
  ]);
 }
};

// Two optional one-way ledges and a working sluice inscription off the early ground route.
function moonAqueductSetup18() {
 for (const platform of platforms) {
  if (platform.moonUpper || (platform.x >= 235 && platform.x <= 1430 && platform.h === 22)) platform.specialShortcut08 = true;
 }
 platforms.push({x:840,y:408,w:185,h:19,specialShortcut08:true},
                {x:1100,y:333,w:220,h:20,specialShortcut08:true});
 if (moonProgress.bossDefeated4511) boss.alive = false;
}

function moonReadAqueduct18() {
 if(!moonProgress.aqueduct18){moonProgress.aqueduct18=true;moonSaveExploration()}
 openDialogue18('旧引水台', ['「把月光引到桥下，归来的人便能在水里认出回家的方向。」']);
}

function drawAqueduct18() {
 if (cam > 1300 || cam + W / scale < 840) return;
 g.save();
 g.strokeStyle = '#4c7194';
 g.lineWidth = 7;
 g.beginPath();
 g.moveTo(1140,331); g.lineTo(1140,294);
 g.quadraticCurveTo(1215,238,1290,294); g.lineTo(1290,331);
 g.stroke();
 g.fillStyle = '#436782';
 g.fillRect(1198,303,34,30);
 g.strokeStyle = moonProgress.aqueduct18 ? '#93a9c6' : '#d4e8f4';
 g.lineWidth = 2;
 g.beginPath();
 g.moveTo(1205,310); g.lineTo(1225,310); g.moveTo(1205,317); g.lineTo(1219,317);
 g.stroke();
 g.restore();
}

// A nearby damp seam gives an independent visual cue with the sound muted.
function drawForestEntrance18() {
 const center = player.x + player.w / 2, feet = player.y + player.h;
 if (feet < 15 || feet > 650 || center > 1480) return;
 g.save();
 if (!forestState.heartLit) {
  const floorRoute = feet > 385 ? [[290,510],[520,405],[747,300]] :
    forestState.sigil ? [[1010,300],[1430,180]] : [[744,300],[502,190],[325,90]];
  for (let i = 0; i < floorRoute.length; i++) {
   const [x,y] = floorRoute[i];
   const alpha = Math.max(0,1-Math.abs(center-x)/540);
   const light = g.createRadialGradient(x,y-8,4,x,y-8,65);
   light.addColorStop(0,'#ccffc687'); light.addColorStop(1,'#83dab900');
   g.globalAlpha = alpha*.78;
   g.fillStyle = light; g.fillRect(x-65,y-63,130,70);
   for (let j = 0; j < 5; j++) {
    const t = (time*.32+j/5+i*.13)%1;
    const next = floorRoute[i+1];
    const dx = next ? Math.sign(next[0]-x) : forestState.sigil ? 1 : -1;
    g.globalAlpha = alpha * Math.sin(Math.PI*t) * .85;
    g.fillStyle = '#f0ffbd';
    g.beginPath(); g.arc(x+dx*(t*74-35),y-12-t*24+5*Math.sin(j),1.5+t*1.6,0,Math.PI*2); g.fill();
   }
  }
 }
 if (!forestState.rootDoor454 && Math.abs(center-930)<460 && feet>500) {
  for (let i=0; i<4; i++) {
   const t = (time*.72+i/4)%1;
   g.globalAlpha = (1-t) * Math.max(0,1-Math.abs(center-930)/460);
   g.lineWidth = 1.4;
   g.strokeStyle = '#a3eadc';
   g.beginPath();g.ellipse(910+i*14,605,4+t*16,1.2+t*3.2,0,0,Math.PI*2);g.stroke();
  }
 }
 g.restore();
}

let waterVoice18;
function makeWaterVoice18(ctx) {
 const length = Math.round(ctx.sampleRate * 4), buffer = ctx.createBuffer(1,length,ctx.sampleRate);
 const samples = buffer.getChannelData(0);
 let seed = 192873, brown = 0, bright = 0;
 const noise = () => { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/2147483648-1; };
 for (let i=0; i<length; i++) {
  const t = i/ctx.sampleRate, white = noise();
  brown += .05*(white-brown);
  bright += .23*(white-bright);
  samples[i] = (bright-brown)*.60*(.72+.16*Math.sin(t*Math.PI)+.12*Math.cos(t*2.5*Math.PI));
 }
 for (let drop=0; drop<58; drop++) {
  const start = Math.floor((noise()+1)*length*.5), freq = 570+(noise()+1)*590;
  const duration = .024 + (noise()+1)*.020, amplitude=.046+(noise()+1)*.028;
  for (let i=0; i<duration*ctx.sampleRate; i++) {
   const t = i/ctx.sampleRate, phase = 2*Math.PI*(freq*t-3100*t*t);
   samples[(start+i)%length] += amplitude * Math.sin(phase) * Math.exp(-t*76)*Math.min(1,t*420);
  }
 }
 const source=ctx.createBufferSource(), gain=ctx.createGain(), low=ctx.createBiquadFilter();
 const pan=ctx.createStereoPanner?.();
 source.buffer=buffer;source.loop=true;
 low.type='lowpass';low.frequency.value=2300;low.Q.value=.15;
 gain.gain.value=0;
 source.connect(low);low.connect(gain);
 if (pan) {gain.connect(pan);pan.connect(ctx.sfxBus);}
 else gain.connect(ctx.sfxBus);
 source.start();
 return {source,buffer,gain,low,pan,volume:0};
}

function updateWater18() {
 if (!music || music.state!=='running') return;
 const active = level===1 && playing && !document.hidden && !muted && !tutorialOpen455 &&
   !forestJournalOpen && !portraitPaused && !window.stardustSettingsPaused;
 const {dx, weight, volume} = active ? forestWaterMix19() : {dx:0, weight:0, volume:0};
 if (!waterVoice18 && volume>0) waterVoice18=makeWaterVoice18(music);
 if (!waterVoice18) return;
 const voice=waterVoice18;
 if (Math.abs(voice.volume-volume)>.001 || volume===0&&voice.volume!==0 || Math.abs((voice.waterDx19??1000)-dx)>8) {
  voice.volume=volume;voice.waterDx19=dx;
  voice.gain.gain.setTargetAtTime(volume,music.currentTime,.11);
  voice.low.frequency.setTargetAtTime(800+weight*2000,music.currentTime,.13);
  voice.pan?.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,dx/330)),music.currentTime,.13);
 }
 if (level!==1 || !playing) {
  voice.source.stop(music.currentTime+.35);
  voice.source.onended=()=>{voice.source.disconnect();voice.low.disconnect();voice.gain.disconnect();voice.pan?.disconnect();};
  waterVoice18=undefined;
 }
}

let bgmBlocked18 = null;
const audioRetry18 = document.createElement('button');
audioRetry18.id='audioRetry18';
audioRetry18.type='button';
audioRetry18.hidden=true;
audioRetry18.textContent='开启背景音乐';
document.body.append(audioRetry18);
function playBgm18(audio) {
 audio.play().then(() => {
  if (bgmBlocked18 === audio || musicCurrent451 === audio) bgmBlocked18 = null;
 }).catch(error => {
  if (error.name === 'NotAllowedError' && playing && !muted && musicCurrent451 === audio) bgmBlocked18 = audio;
 });
}
function retryBgm18(event) {
 if (!event.isTrusted || !bgmBlocked18 || !mobile05CanAct() || muted) return;
 music?.resume().catch(()=>{});
 playBgm18(musicCurrent451 || activeBgm451());
}
audioRetry18.addEventListener('click',retryBgm18);
document.addEventListener('pointerup',retryBgm18,true);

const hudBeforeWayfinding18=supplyHud452;
supplyHud452=function () {
 hudBeforeWayfinding18();
 updateWater18();
 audioRetry18.hidden=!(bgmBlocked18 && mobile05CanAct() && !muted);
};

function drawDashTrail18(p) {
 if (p.dash<=0) return;
 const x=p.x+p.w/2,y=p.y+20,far=x-p.face*103,near=x+p.face*9;
 g.save();
 const trail=g.createLinearGradient(far,y,near,y);
 trail.addColorStop(0,forgeStarflame17?'#f4a45c00':'#8ddaff00');
 trail.addColorStop(1,forgeStarflame17?'#ffba73c9':'#91e7ffae');
 poly([[far,y],[x-p.face*30,y-13],[near,y-9],[near,y+9],[x-p.face*35,y+13]],trail);
 g.strokeStyle=forgeStarflame17?'#fff0b9':'#e5fbff';g.lineWidth=2.5;
 g.beginPath();g.moveTo(x-p.face*58,y);g.lineTo(near,y);g.stroke();
 g.restore();
}

const guardianDrops18 = [
 {id:'fan',floor:GROUND,color:'#cce4ff',field:'bossReward18'},
 {id:'double',floor:FOREST_FLOOR,color:'#d6efae',field:'bossReward18'},
 {id:'warden-shift',floor:forgeWardenFloor17,color:'#ffd691',field:'wardenReward18'},
];
let dropReveal18 = 0, pendingDrop18 = null, dropJourney18 = null;

function rewardX18(chapter,x) {
 // The forest continue button reads its save before the last module initializes.
 const [fallback,left,right]=chapter===0?[5200,4730,5920]:chapter===1?[FOREST_ARENA.boss,6430,7330]:
   [forgeWardenStart17,forgeWardenLeft17+90,forgeWardenRight17-90];
 return Number.isFinite(x) ? Math.round(Math.max(left,Math.min(right,x))) : fallback;
}

function guardianDrop18() {
 const drop=guardianDrops18[level];
 if (!drop) return null;
 const progress=level===0 ? moonProgress : level===1 ? forestState : forge460;
 const defeated=level===0 ? progress.bossDefeated4511 : level===1 ? progress.cleared : progress.wardenDown17;
 return defeated && !progress[drop.field] ? drop : null;
}

const updateBeforeDrops18=update;
update=function (dt) {
 updateBeforeDrops18(dt);
 if (!playing) return;
 if (dropJourney18!==player) {
  dropJourney18=player; pendingDrop18=null;
 }
 const drop=guardianDrop18();
 if (drop!==pendingDrop18) {
  pendingDrop18=drop;dropReveal18=0;
  if (drop) burst(activeRewardX18(),drop.floor-69,drop.color,22);
 }
 if (!drop) return;
 const x=activeRewardX18();
 dropReveal18=Math.min(1,dropReveal18+dt*2.2);
 if (dropReveal18<.85 || player.hp<=0 ||
     Math.abs(player.x+player.w/2-x)>36 || Math.abs(player.y+player.h-drop.floor)>31) return;
 const reward=lore4510[drop.id].name;
 burst(x,drop.floor-28,drop.color,26);
 tone(622,.32,'sine',.075);tone(933,.43,'triangle',.052);
 if (level===0) {
  moonProgress.bossReward18=true;
  moonSaveExploration();
  moonSay('拾取 '+reward+' · 在行囊装备',5);
 } else if (level===1) {
  forestState.bossReward18=true;
  forestWrite();
  forestToast('拾取 '+reward+' · 在行囊装备',5);
 } else {
  forge460.wardenReward18=true;
  forgeStarflame17=true;
  forgeSave460();
  forgeSay460('拾取星焰冲刺 · 向东可撞开老化的隔热栅',7);
 }
 collectionTick459();
};

function activeRewardX18() {
 const progress=level===0?moonProgress:level===1?forestState:forge460;
 return rewardX18(level,progress.rewardX18);
}

function drawChapterReward18() {
 const drop=guardianDrop18();
 if (!drop) return;
 const x=activeRewardX18();
 if (x<cam-70 || x>cam+W/scale+70) return;
 const progress=drop===pendingDrop18 ? dropReveal18 : 1;
 const {floor,color}=drop;
 const y=floor-31-55*(1-progress)*(1-progress)+Math.sin(time*3)*3;
 g.save();
 g.shadowColor=color;g.shadowBlur=18;
 g.fillStyle=color+'25';g.fillRect(x-2,y-43,4,69);
 poly([[x,y-15],[x+12,y],[x,y+15],[x-12,y]],color);
 g.shadowBlur=0;
 poly([[x,y-9],[x+6,y],[x,y+9],[x-6,y]],'#fff6df');
 g.strokeStyle=color+'99';g.lineWidth=1.5;
 g.beginPath();g.ellipse(x,floor-3,24+Math.sin(time*3)*3,5,0,0,Math.PI*2);g.stroke();
 g.font='bold 13px system-ui';g.textAlign='center';g.fillStyle=color;
 
 g.restore();
}

function visibleBagIds18() {
 return groups4510[tab4510][1].filter(forgeBagOwns15);
}

const mapOverviewButton18=document.createElement('button');
mapOverviewButton18.type='button';
mapOverviewButton18.textContent='总览';
forgeMapTools06.prepend(mapOverviewButton18);
const forgeMapLocation18=document.createElement('p');
forgeMapLocation18.id='forgeMapLocation18';
forgeMapTools06.after(forgeMapLocation18);
function forgeOverview18(enabled) {
 forgeMapPanel460.toggleAttribute('data-overview18',enabled);
 mapOverviewButton18.setAttribute('aria-pressed',String(enabled));
 if (enabled) forgeMapScroll06.scrollTo(0,0);
}
mapOverviewButton18.onclick=()=>forgeOverview18(true);
const mapSizeBefore18=forgeMapSize06, mapLocateBefore18=forgeMapLocate06;
forgeMapSize06=function (zoom) {
 const overview=forgeMapPanel460.hasAttribute('data-overview18');
 if (overview && zoom<=1) return;
 if (!overview && zoom<1 && mobile05IsPhone()) {forgeOverview18(true);return;}
 forgeOverview18(false);
 mapSizeBefore18(zoom);
 if (overview) mapLocateBefore18();
};
forgeMapLocate06=function () {
 forgeOverview18(false);
 mapLocateBefore18();
};
const mapBeforeOverview18=forgeShowMap460;
forgeShowMap460=function (open,travel=false) {
 if (open && !forgeMap460) forgeOverview18(false);
 mapBeforeOverview18(open,travel);
 if (!open || !forgeMap460) return;
 if (mobile05IsPhone()) {
  const room=forgeRoomAt460(player.x+player.w/2,player.y+player.h);
  forgeMapLocation18.textContent='当前位置 · '+room.name;
  // Outline only discovered neighbors, avoiding a screen full of leaked rooms.
  let cells='';
  const neighbors=new Set();
  for (const edge of forgeEdges460) {
   if (forgeSeen460.has(edge.a)&&!forgeSeen460.has(edge.b)) neighbors.add(edge.b);
   if (forgeSeen460.has(edge.b)&&!forgeSeen460.has(edge.a)) neighbors.add(edge.a);
  }
  for (const id of neighbors) {
   const q=forgeRooms460[id],x=15+q.c*138,y=40+q.r*121;
   cells+='<rect x="'+x+'" y="'+y+'" width="122" height="80" rx="6" fill="#111e27" stroke="#6a8790" stroke-width="1.5" stroke-dasharray="5 6"/>';
  }
  if (!forge460.relics.includes(27)) forgeMapSvg06.insertAdjacentHTML('afterbegin',cells);
  mapSizeBefore18(1);
  forgeOverview18(true);
 }
};
const forestMapBefore18=forestOpenJournal;
forestOpenJournal=function () {
 if (mobile05IsPhone()) mapView455=rootInside454()?'roots':'surface';
 forestMapBefore18();
};
forestJournalButton.onclick=forestOpenJournal;
forestGuide.onclick=forestOpenJournal;

for (const name of ['selectstart','contextmenu']) {
 document.addEventListener(name,event=>{
  if (event.target.closest?.('#controls') && (mobile05IsPhone() || event.pointerType==='touch')) event.preventDefault();
 },true);
}

const readingStyle18=document.createElement('style');
readingStyle18.textContent=`
 #dialogue18[hidden], #audioRetry18[hidden] {display:none!important}
 #dlgVignette81 {position:fixed;inset:0;z-index:245;pointer-events:none;opacity:0;
  background:radial-gradient(ellipse 76% 64% at 50% 42%,transparent 42%,rgba(4,9,18,.52) 100%);
  transition:opacity 260ms cubic-bezier(.22,1,.36,1)}
 #dlgVignette81.is-open {opacity:1}
 #dialogue18 {position:fixed;inset:0;z-index:250;box-sizing:border-box;display:flex;justify-content:center;align-items:flex-end;
  padding:0 20px max(22px,calc(4.4dvh + env(safe-area-inset-bottom))) 20px;background:transparent;pointer-events:none}
 #dialogue18.is-open {pointer-events:auto}
 #dialogue18.is-leaving {pointer-events:none}
 #dialogue18 .dlg81-card {position:relative;width:min(720px,90vw);padding:26px 34px 18px;box-sizing:border-box;
  border-radius:14px;cursor:pointer;user-select:none;
  opacity:0;transform:translateY(16px) scale(.988);
  transition:opacity 260ms cubic-bezier(.22,1,.36,1),transform 260ms cubic-bezier(.22,1,.36,1);
  font-family:"Noto Serif CJK SC","Songti SC","STSong",Georgia,serif}
 #dialogue18.is-open .dlg81-card {opacity:1;transform:translateY(0) scale(1)}
 #dialogue18.is-leaving .dlg81-card {opacity:0;transform:translateY(12px) scale(.99);
  transition:opacity 200ms cubic-bezier(.4,0,1,1),transform 200ms cubic-bezier(.4,0,1,1)}
 /* 皮肤一：NPC 半透夜靛星轨柔纱笺（带独立浮雕名牌与章节微光） */
 #dialogue18[data-skin="npc"] {--dlg-accent:#ffe09c;--dlg-glow:rgba(255,222,148,.16)}
 #dialogue18[data-skin="npc"][data-ch="0"] {--dlg-accent:#cfe4ff;--dlg-glow:rgba(168,210,255,.18)}
 #dialogue18[data-skin="npc"][data-ch="1"] {--dlg-accent:#9cf0cc;--dlg-glow:rgba(128,232,190,.18)}
 #dialogue18[data-skin="npc"][data-ch="2"] {--dlg-accent:#ffca86;--dlg-glow:rgba(255,180,104,.2)}
 #dialogue18[data-skin="npc"][data-ch="3"] {--dlg-accent:#ffe39a;--dlg-glow:rgba(255,222,142,.2)}
 #dialogue18[data-skin="npc"][data-ch="4"] {--dlg-accent:#9ee8ff;--dlg-glow:rgba(130,224,255,.2)}
 #dialogue18[data-skin="npc"] .dlg81-card {
  color:#f4eedc;
  background:radial-gradient(ellipse 80% 95% at 50% 0%,var(--dlg-glow),transparent 62%),linear-gradient(164deg,rgba(13,22,42,.87),rgba(8,14,28,.93));
  backdrop-filter:blur(10px);
  border:1px solid rgba(232,202,140,.46);
  box-shadow:0 18px 50px rgba(2,7,18,.62),inset 0 0 0 1px rgba(255,240,200,.08),inset 0 1px 0 rgba(255,234,184,.22)}
 #dialogue18[data-skin="npc"] .dlg81-card::before {content:'';position:absolute;inset:6px;border-radius:9px;
  border:1px solid rgba(232,202,140,.14);pointer-events:none}
 #dialogue18 .dlg81-corner {position:absolute;font-style:normal;font-size:9px;line-height:1;color:var(--dlg-accent,#f0d494);opacity:.58;pointer-events:none}
 #dialogue18 .c-tl{top:8px;left:10px}#dialogue18 .c-tr{top:8px;right:10px}#dialogue18 .c-bl{bottom:8px;left:10px}#dialogue18 .c-br{bottom:8px;right:10px}
 #dialogue18 .dlg81-nameplate {position:absolute;top:-16px;left:26px;display:inline-flex;align-items:center;gap:7px;
  padding:4px 16px 5px 12px;border-radius:999px;
  background:linear-gradient(155deg,#1d2d4a,#101a30);border:1px solid rgba(236,206,144,.62);
  box-shadow:0 6px 18px rgba(3,8,18,.52),inset 0 1px 0 rgba(255,244,212,.2)}
 #dialogue18 .dlg81-seal {font-size:11px;color:var(--dlg-accent,#ffe39a)}
 #dialogue18 h2 {margin:0;font-size:clamp(14px,1.55vw,17px);font-weight:600;letter-spacing:1.4px;color:var(--dlg-accent,#ffe6aa)}
 /* 皮肤二：古羊皮纸书信风（碑文 / 手记 / 旧信） */
 #dialogue18[data-skin="parchment"] .dlg81-card {
  color:#312214;
  background:radial-gradient(ellipse 90% 80% at 50% 0%,rgba(255,251,240,.72),transparent 65%),linear-gradient(166deg,#f6ecd6,#e9d8b5 72%,#ddc69a);
  border:1.5px solid #967547;
  box-shadow:0 18px 50px rgba(8,6,4,.58),inset 0 0 26px rgba(132,94,44,.18)}
 #dialogue18[data-skin="parchment"] .dlg81-card::before {content:'';position:absolute;inset:7px;border-radius:8px;
  border:1px solid rgba(138,104,58,.36);pointer-events:none}
 #dialogue18[data-skin="parchment"] .dlg81-corner {color:#8a6434;opacity:.62}
 #dialogue18[data-skin="parchment"] .dlg81-nameplate {
  background:linear-gradient(160deg,#fbf4e2,#ead8b4);border:1px solid #9e7a48;
  box-shadow:0 4px 14px rgba(32,20,8,.28)}
 #dialogue18[data-skin="parchment"] .dlg81-seal {color:#a8362a}
 #dialogue18[data-skin="parchment"] h2 {color:#52341b}
 #dialogue18[data-skin="parchment"] .dlg81-esc {color:rgba(76,52,28,.9)}
 #dialogue18[data-skin="parchment"] .dlg81-star {color:#a8362a;text-shadow:0 0 10px rgba(168,54,42,.36)}
 #dialogue18[data-skin="parchment"] .dlg81-dots i {background:rgba(104,74,40,.28)}
 #dialogue18[data-skin="parchment"] .dlg81-dots i.on {background:#9c382c}
 /* 正文：柔雾逐字浮现 + 100ms 翻页淡入（保留显式换行） */
 #dialogue18 p {font-size:clamp(16px,1.9vw,20px);line-height:1.8;letter-spacing:.35px;margin:2px 0 0;min-height:2.9em;
  white-space:pre-line;overflow-wrap:anywhere;transition:opacity 100ms ease}
 #dialogue18 p.dlg81-flip {opacity:0}
 #dialogue18 .dlg81-ch {display:inline;opacity:0;animation:dlgChMist81 170ms cubic-bezier(.22,1,.36,1) forwards}
 @keyframes dlgChMist81 {from{opacity:0;transform:translateY(2px)}to{opacity:1;transform:translateY(0)}}
 /* 多选项书笺列（v5.21.1 预览91《镜语澄明》：夜靛星轨 / 古羊皮双皮肤书笺项，零胶囊） */
 #dialogue18 .dlg91-optlist {display:flex;flex-direction:column;gap:7px;margin:14px 0 2px}
 #dialogue18 .dlg91-optlist[hidden] {display:none!important}
 #dialogue18.has-optlist91 .dlg81-choices,
 #dialogue18.has-optlist91 .dlg81-star {display:none!important}
 #dialogue18 .dlg91-opt {display:flex;align-items:center;gap:10px;width:100%;padding:9px 14px;border-radius:6px;
  text-align:left;cursor:pointer;touch-action:manipulation;
  font:500 clamp(14px,1.55vw,16px)/1.45 "Noto Serif CJK SC","Songti SC","STSong",Georgia,serif;letter-spacing:.45px;
  color:rgba(244,238,220,.88);background:rgba(16,28,52,.56);
  border:1px solid rgba(232,202,140,.24);border-left:2.5px solid rgba(232,202,140,.36);
  transition:background 150ms ease,border-color 150ms ease,color 150ms ease,transform 150ms cubic-bezier(.22,1,.36,1),box-shadow 150ms ease;
  opacity:0;animation:dlgOptIn91 190ms cubic-bezier(.22,1,.36,1) forwards}
 @keyframes dlgOptIn91 {from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
 #dialogue18 .dlg91-opt:hover,#dialogue18 .dlg91-opt:focus,#dialogue18 .dlg91-opt.is-active {
  color:#fffaf0;background:linear-gradient(90deg,var(--dlg-glow,rgba(158,232,255,.2)),rgba(28,46,78,.78) 58%,rgba(16,28,52,.58));
  border-color:rgba(236,208,150,.64);border-left-color:var(--dlg-accent,#ffe09c);
  box-shadow:0 4px 16px rgba(2,7,18,.34),inset 0 1px 0 rgba(255,244,212,.14);
  transform:translateX(3px);outline:none}
 #dialogue18 .dlg91-mark {flex:0 0 auto;font-size:11px;line-height:1;color:var(--dlg-accent,#ffe39a);opacity:.38;transition:opacity 150ms ease,transform 150ms ease}
 #dialogue18 .dlg91-opt:hover .dlg91-mark,#dialogue18 .dlg91-opt:focus .dlg91-mark,#dialogue18 .dlg91-opt.is-active .dlg91-mark {
  opacity:1;transform:scale(1.16);text-shadow:0 0 10px var(--dlg-glow,rgba(255,224,144,.55))}
 #dialogue18 .dlg91-label {flex:1 1 auto;min-width:0}
 #dialogue18[data-skin="parchment"] .dlg91-opt {
  color:#3c2816;background:rgba(138,104,58,.08);
  border-color:rgba(138,104,58,.32);border-left-color:rgba(156,56,44,.38)}
 #dialogue18[data-skin="parchment"] .dlg91-opt:hover,#dialogue18[data-skin="parchment"] .dlg91-opt:focus,#dialogue18[data-skin="parchment"] .dlg91-opt.is-active {
  color:#231308;background:linear-gradient(90deg,rgba(168,54,42,.12),rgba(255,250,236,.76));
  border-color:rgba(156,56,44,.64);border-left-color:#a8362a;
  box-shadow:0 4px 12px rgba(48,28,12,.16)}
 #dialogue18[data-skin="parchment"] .dlg91-mark {color:#a8362a}
 /* 底部呼吸指示区：去灰框按钮，改为鎏金星芒 ✦ + 极淡 Esc 跳过 */
 #dialogue18 .dlg81-foot {display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px;min-height:22px}
 #dialogue18 .dlg81-dots {display:flex;align-items:center;gap:6px}
 #dialogue18 .dlg81-dots i {display:block;width:5px;height:5px;border-radius:999px;background:rgba(232,202,140,.26);transition:all 200ms ease}
 #dialogue18 .dlg81-dots i.past {background:rgba(232,202,140,.52)}
 #dialogue18 .dlg81-dots i.on {width:16px;background:var(--dlg-accent,#ffe39a)}
 #dialogue18 .dlg81-choices {display:none;align-items:center;gap:10px;margin-left:auto}
 #dialogue18.has-choices .dlg81-choices {display:flex}
 #dialogue18.has-choices .dlg81-star {display:none}
 #dialogue18 .dlg81-btn {background:rgba(28,44,68,.72);border:1px solid rgba(232,202,140,.42);border-radius:999px;color:#e8dcbf;
  font:500 13px system-ui,"PingFang SC",sans-serif;padding:5px 15px;cursor:pointer;touch-action:manipulation;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease}
 #dialogue18 .dlg81-btn:hover,#dialogue18 .dlg81-btn:focus {background:rgba(52,76,112,.92);border-color:#ffe49c;color:#fff7e2;box-shadow:0 0 0 2px rgba(255,232,174,.55);outline:none}
 #dialogue18 .dlg81-btn[hidden] {display:none!important}
 #dialogue18 .pick96,#dialogue18.has-choices .advance96,#dialogue18.has-optlist91 .advance96,#dialogue18.has-optlist91 .pick96{display:none}
 #dialogue18.has-choices:not(.has-optlist91) .pick96{display:inline}
 #dialogue18 .dlg81-foot {flex-wrap:wrap}
 #dialogue18 .dlg81-cues {font:600 13px system-ui;color:#ffebba;display:flex;align-items:center;gap:10px;margin-left:auto}
 #dialogue18.has-choices .dlg81-cues {margin-left:6px}
 #dialogue18 .dlg81-esc {font:500 11.5px system-ui,"PingFang SC",sans-serif;letter-spacing:.6px;color:rgba(232,216,184,.9);
  cursor:pointer;transition:color 160ms ease}
 #dialogue18 .dlg81-esc:hover {color:rgba(255,236,192,.85)}
 #dialogue18 .dlg81-star {font-size:15px;line-height:1;color:var(--dlg-accent,#ffe39a);opacity:.38;
  text-shadow:0 0 12px rgba(255,224,144,.55);transition:opacity 180ms ease}
 #dialogue18.is-ready .dlg81-star {opacity:1;animation:dlgStarBreath81 1.6s ease-in-out infinite}
 @keyframes dlgStarBreath81 {0%,100%{transform:translateY(0) scale(1);opacity:.72}50%{transform:translateY(-2.5px) scale(1.16);opacity:1}}
 #audioRetry18 {background:#253745;border:1px solid #ad9870;border-radius:7px;color:#fff0ce;
  font:600 13px system-ui;min-height:34px;padding:4px 12px;cursor:pointer;touch-action:manipulation}
 #dialogue18 button:focus-visible,#audioRetry18:focus-visible {outline:2px solid #ffe8ae;outline-offset:2px}
 #audioRetry18 {position:fixed;z-index:31;top:max(87px,calc(54px + env(safe-area-inset-top)));right:max(12px,env(safe-area-inset-right))}
 #forgeMap460[data-overview18] #forgeMapSvg460 {width:100%!important;height:100%;max-width:100%!important}
 #forgeMap460[data-overview18] #forgeMapScroll06 {overflow:hidden}
 #forgeMapTools06 button[aria-pressed=true] {background:#68543e;color:#fff2d1}
 #forgeMapLocation18 {display:none}
 body.mobile-ui05 #controls,body.mobile-ui05 #controls * {-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}
 body.mobile-ui05 #mobileNotice05 {font-size:clamp(12px,2dvh,15px);max-width:63vw}
 #bag459 .emptyShelf18 {padding:9px;color:#b8c9bf}
 @media (orientation:landscape) and (max-height:520px) {
  body.mobile-ui05 #dialogue18 {padding-bottom:max(12px,calc(2.5dvh + env(safe-area-inset-bottom)))}
  body.mobile-ui05 #dialogue18 .dlg81-card {width:min(680px,92vw);padding:18px 22px 12px}
  body.mobile-ui05 #dialogue18 p {font-size:15px;line-height:1.58;min-height:2.8em}
  body.mobile-ui05 #dialogue18 .dlg91-optlist {gap:5px;margin-top:9px;max-height:36dvh;overflow-y:auto}
  body.mobile-ui05 #dialogue18 .dlg91-opt {padding:6px 11px;font-size:13.5px}
  body.mobile-ui05 #forgeMap460 {padding:6px}
  body.mobile-ui05 #forgeMap460 article {width:min(97vw,940px);height:calc(100dvh - 12px);max-height:none;overflow:hidden;
   display:flex;flex-direction:column;padding:8px 11px;font-size:11px;gap:3px}
  body.mobile-ui05 #forgeMap460 h2 {font-size:16px}
  body.mobile-ui05 #forgeMap460 button {font-size:11px;padding:3px 8px;min-height:28px}
  body.mobile-ui05 #forgeMap460 header button {font-size:0}
  body.mobile-ui05 #forgeMap460 header button::after {content:'返回';font-size:12px}
  body.mobile-ui05 #forgeGoal460 {margin:0;line-height:1.35}
  body.mobile-ui05 #forgeMapLocation18 {display:block;color:#ffe8aa;font-size:11px;margin:0}
  body.mobile-ui05 #forgeMapTools06 {margin:1px 0;gap:5px}
  body.mobile-ui05 #forgeMapTools06 span {display:none}
  body.mobile-ui05 #forgeMapScroll06 {flex:1 1 0;min-height:0;max-height:none}
  body.mobile-ui05 #forgeMap460 #forgeMapScroll06+p {margin:0;font-size:10px}
  body.mobile-ui05 #forgeMap460 #forgeStates460 {display:none}
  body.mobile-ui05 #forgeMap460 details {max-height:30dvh;overflow:auto}
  body.mobile-ui05 #forgeMap460 #forgeTravel460:not(:empty) {max-height:27dvh;overflow:auto}
  body.mobile-ui05 #forestJournal {padding:5px!important}
  body.mobile-ui05 #forestJournal article {box-sizing:border-box;width:97vw;max-height:calc(100dvh - 10px);padding:8px 11px}
  body.mobile-ui05 #forestJournal h2 {font-size:16px;margin:0 0 3px}
  body.mobile-ui05 #forestJournalClose {padding:4px 8px;margin:0;font-size:11px}
  body.mobile-ui05 #exploration455 {display:grid;grid-template-columns:minmax(0,1fr) minmax(150px,28%);
   grid-template-rows:repeat(5,auto) 1fr;align-items:start;gap:3px 10px}
  body.mobile-ui05 #map455 {grid-area:1/1/7/2;min-height:0}
  body.mobile-ui05 #map455 svg {height:calc(100dvh - 48px);max-height:none}
  body.mobile-ui05 #mapTabs455 {margin:0;gap:3px}
  body.mobile-ui05 #exploration455 button {padding:3px 6px;font-size:11px;min-height:27px}
  body.mobile-ui05 #exploration455 p {font-size:11px;line-height:1.35;margin:0}
  body.mobile-ui05 #clues455 {display:none}
  body.mobile-ui05 #exploration455 details {grid-column:2;margin:0;padding:3px 0;max-height:20dvh;overflow:auto;font-size:11px}
  body.mobile-ui05 #moonJournal {padding:8px 14px}
  body.mobile-ui05 .moon-journal-card {margin:0 auto;padding:12px;max-height:calc(100dvh - 16px);box-sizing:border-box;overflow:auto}
  body.mobile-ui05 #moonJournalTitle {font-size:18px;margin:0}
  body.mobile-ui05 #moonRouteSketch svg {height:min(34dvh,135px);width:100%}
  body.mobile-ui05 .moon-journal-card > small,body.mobile-ui05 .journal-footnote {display:none}
  body.mobile-ui05 .moon-journal-card p {font-size:11px;line-height:1.4;margin:4px 0}
  body.mobile-ui05 #bag459 {padding:8px 13px;overflow:hidden}
  body.mobile-ui05 #bag459 article {height:calc(100dvh - 16px);min-height:0;padding:8px 12px;display:flex;flex-direction:column}
  body.mobile-ui05 .folio4510 header {padding-bottom:3px}
  body.mobile-ui05 .folio4510 header small,body.mobile-ui05 .folio4510 footer {display:none}
  body.mobile-ui05 .folio4510 h2 {font-size:16px;margin:0}
  body.mobile-ui05 .folio4510 nav {margin:4px 0;gap:4px}
  body.mobile-ui05 #bag459 button {font-size:11px;padding:3px 7px;margin:0;min-height:28px}
  body.mobile-ui05 .folioBody4510 {flex:1;min-height:0;grid-template-columns:minmax(70px,13%) minmax(0,1fr) minmax(140px,33%);gap:8px}
  body.mobile-ui05 .folioBody4510>aside {grid-column:auto;display:block;padding:3px;font-size:11px}
  body.mobile-ui05 .folioBody4510>aside small {font-size:10px}
  body.mobile-ui05 .equipped4510 {width:42px;height:42px;margin:12px auto}
  body.mobile-ui05 .equipped4510 svg {width:36px}
  body.mobile-ui05 .tray4510,body.mobile-ui05 #detail4510 {min-height:0;overflow:auto}
  body.mobile-ui05 #bag459 #orbSlots459 {grid-template-columns:repeat(auto-fit,minmax(60px,1fr));gap:4px;margin:0}
  body.mobile-ui05 #bag459 .relic4510,body.mobile-ui05 #bag459[data-bag-category="2"] .relic4510 {width:100%;height:55px}
  body.mobile-ui05 #bag459 .relic4510 svg,body.mobile-ui05 #bag459[data-bag-category="2"] .relic4510 svg {width:26px;height:26px}
  body.mobile-ui05 #detail4510 {padding-left:6px;font-size:11px}
  body.mobile-ui05 #detail4510>svg {height:32px;width:32px;margin:2px auto}
  body.mobile-ui05 #detail4510 h3 {font-size:14px;margin:3px 0}
  body.mobile-ui05 #detail4510 p,body.mobile-ui05 #detail4510 .trade4510 {font-size:11px;line-height:1.45;margin:4px 0}
  body.mobile-ui05 #detail4510 .effect4510 {padding-top:3px}
  body.mobile-ui05 #gameOptionsOverlay448 article {padding:8px 11px}
  body.mobile-ui05 #gameOptionsOverlay448 article > p {margin:4px 0}
  body.mobile-ui05 #gameOptionsOverlay448 #gameSettingsBar {grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px!important;margin:5px 0!important}
  body.mobile-ui05 #gameOptionsOverlay448 #gameSettingsBar>button {min-height:31px!important;padding:3px 5px!important}
  body.mobile-ui05 #gameOptionsOverlay448 .options-help {display:none}
  body.mobile-ui05 #stardustKeyInner {width:min(680px,91vw);padding:8px 12px;max-height:calc(100dvh - 12px)}
  body.mobile-ui05 #stardustKeyList {grid-template-columns:repeat(3,minmax(0,1fr));gap:3px}
 }
`;
document.head.append(readingStyle18);

const forestFall19 = {x:1225, top:900, bottom:1520};

function forestWaterMix19() {
 const x=player.x+player.w/2, y=player.y+player.h;
 // 仅在入口东侧林瀑（x=930, y=324..615）及正下方连通地底瀑布（x=930..1225, y=615..1520）附近响起专属水声，其他森林区域完全安静不扰耳
 const dySurf=Math.max(324-y,0,y-620);
 const wSurf=Math.max(0,1-Math.hypot(930-x,dySurf*1.45)/560);
 const volSurf=.46*wSurf*wSurf;
 let best={dx:930-x,weight:wSurf,volume:volSurf};
 if (forestState.rootDoor454 && y>605) {
  const dyShaft=Math.max(610-y,0,y-910);
  const wShaft=Math.max(0,1-Math.hypot(930-x,dyShaft*1.35)/560);
  const {x:source,top,bottom}=forestFall19;
  const dyLow=Math.max(top-y,0,y-bottom);
  const wLow=Math.max(0,1-Math.hypot(source-x,dyLow*1.4)/600);
  if (wShaft>best.weight) best={dx:930-x,weight:wShaft,volume:.54*wShaft*wShaft};
  if (wLow>best.weight) best={dx:source-x,weight:wLow,volume:.58*wLow*wLow};
 }
 return best;
}

// v5.9.4 预览67：地表森林入口林瀑（从根系枢纽 hub 底部苔岩树洞自然涌出 → 砸在碎石盘根封井处渗入地底；击碎后一泻入地下落根门廊并顺苔槽汇入雨室瀑布！）
function drawSurfaceForestWaterfall67() {
 const sx=930, topY=330, open=!!forestState.rootDoor454;
 const botY=open?900:594;
 if (sx+240<cam||sx-240>cam+W/scale||botY+80<camY||topY-70>camY+H/scale) return;
 g.save();

 // 1) 真实物理源头：嵌在根系枢纽（hub y=300..332）底部的古树盘根苔岩泉穴（绝不凭空悬空出水！）
 const mouthG=g.createLinearGradient(sx,topY-18,sx,topY+24);
 mouthG.addColorStop(0,'#0e2428');mouthG.addColorStop(.55,'#1d4444');mouthG.addColorStop(1,'#346b62');
 g.fillStyle=mouthG;
 g.beginPath();
 g.moveTo(sx-74,topY-10);
 g.bezierCurveTo(sx-66,topY+16,sx-38,topY+22,sx-22,topY+12);
 g.quadraticCurveTo(sx,topY+20,sx+22,topY+12);
 g.bezierCurveTo(sx+38,topY+22,sx+66,topY+16,sx+74,topY-10);
 g.closePath();g.fill();
 // 泉穴暗洞深度与涌水石唇
 g.fillStyle='#07191d';
 g.beginPath();g.ellipse(sx,topY+6,30,10,0,0,7);g.fill();
 g.fillStyle='#63bfb6';
 g.beginPath();g.moveTo(sx-26,topY+5);g.quadraticCurveTo(sx,topY+18,sx+26,topY+5);
 g.quadraticCurveTo(sx,topY+11,sx-26,topY+5);g.fill();
 // 泉口垂挂苔藓与古树小蕨
 for (const [ox,oy,rx,ry] of [[-52,topY+2,16,7],[-34,topY+8,13,6],[34,topY+8,13,6],[52,topY+2,16,7]]) {
  g.fillStyle='#2f6957';g.beginPath();g.ellipse(sx+ox,oy,rx,ry,ox<0?.22:-.22,0,7);g.fill();
  g.fillStyle='#56a183';g.beginPath();g.ellipse(sx+ox,oy-2,rx*.65,ry*.55,ox<0?.22:-.22,0,7);g.fill();
 }
 g.strokeStyle='#397864';g.lineWidth=1.8;
 for (const fx of [-46,-30,30,48]) {
  g.beginPath();g.moveTo(sx+fx,topY+6);
  g.quadraticCurveTo(sx+fx+Math.sin(time*1.6+fx)*4,topY+24,sx+fx+(fx<0?-5:5),topY+36);g.stroke();
 }

 // 2) 柔和清透的林瀑水幕与光雾柱
 const hSpan=botY-topY;
 const aura=g.createLinearGradient(sx-68,0,sx+68,0);
 aura.addColorStop(0,'rgba(126,232,220,0)');
 aura.addColorStop(.5,'rgba(126,232,220,.24)');
 aura.addColorStop(1,'rgba(126,232,220,0)');
 g.fillStyle=aura;g.fillRect(sx-68,topY+6,136,hSpan);

 // 宽幅半透明瀑布本体
 const bodyG=g.createLinearGradient(sx-24,0,sx+24,0);
 bodyG.addColorStop(0,'rgba(84,186,184,.16)');
 bodyG.addColorStop(.32,'rgba(148,238,224,.46)');
 bodyG.addColorStop(.5,'rgba(218,255,248,.62)');
 bodyG.addColorStop(.68,'rgba(148,238,224,.46)');
 bodyG.addColorStop(1,'rgba(84,186,184,.16)');
 g.fillStyle=bodyG;
 g.beginPath();
 g.moveTo(sx-22,topY+8);
 g.bezierCurveTo(sx-28,topY+hSpan*.35,sx-19,topY+hSpan*.72,sx-25,botY);
 g.lineTo(sx+25,botY);
 g.bezierCurveTo(sx+19,topY+hSpan*.72,sx+28,topY+hSpan*.35,sx+22,topY+8);
 g.closePath();g.fill();

 // 灵动下落水丝
 g.lineCap='round';
 for (let i=0;i<10;i++) {
  const lane=sx-20+i*4.4;
  const speed=210+i*14;
  const span=Math.max(120,hSpan);
  const phase=(time*speed+i*67)%span;
  g.strokeStyle=i%3===0?'rgba(232,255,250,.72)':'rgba(130,230,222,.56)';
  g.lineWidth=i%3===0?1.6:2.6;
  for (const off of [0,-span*.5,span*.5]) {
   const y0=topY+10+phase+off;
   if (y0<topY+8||y0>botY-14) continue;
   const y1=Math.min(botY,y0+46+(i%3)*14);
   g.beginPath();g.moveTo(lane+Math.sin(y0*.04+i)*2,y0);
   g.quadraticCurveTo(lane-3,y0+(y1-y0)*.5,lane+2,y1);g.stroke();
  }
 }

 // 3) 底部水花与地下连续流路
 if (open) {
  // 瀑布直落落根门廊（y=900）溅起清透水池，并沿苔石浅溪流向东侧雨室瀑布（x=1225）
  const poolG=g.createRadialGradient(sx,botY+2,4,sx,botY+2,76);
  poolG.addColorStop(0,'rgba(208,255,244,.52)');poolG.addColorStop(1,'rgba(70,180,175,0)');
  g.fillStyle=poolG;g.beginPath();g.ellipse(sx,botY+2,76,20,0,0,7);g.fill();
  for (let i=0;i<3;i++) {
   const f=(time*.9+i*.33)%1;
   g.strokeStyle=`rgba(206,255,244,${((1-f)*.55).toFixed(3)})`;g.lineWidth=1.8;
   g.beginPath();g.ellipse(sx,botY+1,14+f*52,2.5+f*6,0,0,7);g.stroke();
  }
  // 门廊地面苔石浅溪（x=930 → 1225），无缝衔接下方雨室瀑布源头！
  const rivG=g.createLinearGradient(sx,0,1235,0);
  rivG.addColorStop(0,'rgba(176,250,238,.62)');rivG.addColorStop(.5,'rgba(118,224,214,.48)');rivG.addColorStop(1,'rgba(176,250,238,.65)');
  g.strokeStyle=rivG;g.lineWidth=5;
  g.beginPath();g.moveTo(sx+12,botY-1);g.quadraticCurveTo(1080,botY+2,1225,botY-1);g.stroke();
  for (let i=0;i<7;i++) {
   const rx=sx+24+((time*95+i*42)%275);
   g.strokeStyle='rgba(232,255,250,.68)';g.lineWidth=1.6;
   g.beginPath();g.moveTo(rx,botY-2);g.lineTo(rx+14,botY-2);g.stroke();
  }
 } else {
  // 未开启前：水花在碎石苔岩上四溅，细流渗入暗缝
  const mist=g.createRadialGradient(sx,botY,6,sx,botY,72);
  mist.addColorStop(0,'rgba(216,255,248,.58)');mist.addColorStop(.55,'rgba(112,226,216,.24)');mist.addColorStop(1,'rgba(60,160,165,0)');
  g.fillStyle=mist;g.beginPath();g.ellipse(sx,botY-4,72,28,0,0,7);g.fill();
  for (let i=0;i<10;i++) {
   const f=(time*1.9+i*.17)%1;
   const dir=i%2?1:-1;
   g.fillStyle=`rgba(218,255,248,${((1-f)*.8).toFixed(3)})`;
   g.beginPath();g.arc(sx+dir*(8+f*46),botY-Math.sin(Math.PI*f)*(18+(i%4)*7),1.7,0,7);g.fill();
  }
 }
 g.restore();
}

function drawForestWater19() {
 const {x,top,bottom}=forestFall19;
 if (x+240<cam||x-170>cam+W/scale) return;
 g.save();
 const glow=g.createLinearGradient(x-70,0,x+70,0);
 glow.addColorStop(0,'#7ad5cf00');glow.addColorStop(.48,'#7ad5cf37');glow.addColorStop(1,'#7ad5cf00');
 g.fillStyle=glow;g.fillRect(x-70,top,140,bottom-top);
 // 苔岩溢水石唇（紧贴落根门廊 y=900 边缘自然倾泻）
 g.fillStyle='#1f4b48';
 g.beginPath();g.moveTo(x-52,top-6);g.lineTo(x+44,top-6);g.lineTo(x+28,top+10);
 g.quadraticCurveTo(x+4,top+20,x-32,top+8);g.closePath();g.fill();
 g.fillStyle='#68beb4';
 g.beginPath();g.moveTo(x-28,top);g.quadraticCurveTo(x-20,top+14,x+28,top+4);g.lineTo(x+18,top+11);
 g.quadraticCurveTo(x-16,top+19,x-28,top);g.fill();
 g.lineCap='round';
 for(let i=0;i<12;i++){
  const lane=x-30+i*5.2, phase=(time*(190+i*12)+i*83)%(bottom-top);
  g.strokeStyle=i%3===0?'#b8efdb79':'#63c7c877';
  g.lineWidth=i%3===0?1.7:3.3;
  for(const start of [phase,phase-280,phase+280,phase+560]){
   const y=top+start;
   if(y<top||y>bottom-12)continue;
   g.beginPath();g.moveTo(lane+Math.sin(y*.03+i)*3,y);
   g.quadraticCurveTo(lane-7,y+34,lane+3,Math.min(bottom,y+65+i*2));g.stroke();
  }
 }
 for(let i=0;i<3;i++){
  const lane=x-16+i*14;
  g.strokeStyle=i===1?'#a0e5d459':'#62bdbd3e';g.lineWidth=3+i;
  g.beginPath();g.moveTo(lane,top+10);
  g.bezierCurveTo(lane-16,top+220,lane+14,bottom-200,lane+Math.sin(time*2+i)*4,bottom);
  g.stroke();
 }
 g.fillStyle='#347a776b';g.beginPath();g.ellipse(x+40,bottom+16,119,19,0,0,7);g.fill();
 for(let i=0;i<4;i++){
  const f=(time*.82+i*.25)%1;
  g.strokeStyle='#b7ebd8';g.globalAlpha=(1-f)*.52;g.lineWidth=2;
  g.beginPath();g.ellipse(x+f*55,bottom+9,18+f*89,3+f*8,0,0,7);g.stroke();
 }
 g.globalAlpha=.62;g.fillStyle='#b6f0df';
 for(let i=0;i<13;i++){
  const f=(time*1.75+i*.29)%1;
  g.beginPath();g.arc(x+(i%2?1:-1)*(5+i*f*5),bottom-Math.sin(Math.PI*f)*(12+i*1.6),1.3,0,7);g.fill();
 }
 g.restore();
}

const forestDeckBefore19=forestDrawPlatform;
forestDrawPlatform=function(b){
 if(b.id==='root-clog'){
  if(typeof drawRootClog67==='function')drawRootClog67(Boolean(forestState?.windLift&&!forestState?.rootClog454));
  return;
 }
 const sluice=b.seal==='windLift';
 const rootGate=b.id==='root-gate';
 const outer=b.id==='root-left-wall'||b.id==='root-right-wall';
 if(!sluice&&!rootGate&&!outer){
  forestDeckBefore19(b);
  if(b.root454&&b.specialShortcut08){
   g.save();g.strokeStyle='#8bb99a';g.lineWidth=2;
   for(let x=b.x+24;x<b.x+b.w-12;x+=34){
    g.beginPath();g.moveTo(x-5,b.y+14);g.lineTo(x,b.y+9);g.lineTo(x+5,b.y+14);g.stroke();
   }
   g.restore();
  }
  return;
 }
 const {x,y,w,h}=b;
 g.save();
 g.fillStyle=sluice?'#302c4c':rootGate?'#384331':'#173c38';
 g.fillRect(x,y,w,h);
 g.strokeStyle=sluice?'#cbb9e8':rootGate?'#b2c186':'#5a8e76';
 g.lineWidth=2;
 g.strokeRect(x+2,y+1,w-4,h-2);
 for(let yy=y+12;yy<y+h-12;yy+=outer?58:38){
  g.beginPath();g.moveTo(x+3,yy+13);g.lineTo(x+w*.5,yy);
  g.lineTo(x+w-3,yy+13);g.stroke();
  if(!outer){g.fillStyle=sluice?'#cab9e9':'#c9bd8b';g.beginPath();g.arc(x+w*.5,yy+9,2.4,0,7);g.fill();}
 }
 if(!outer&&Math.abs(player.x+player.w/2-x)<180){
  const labelY=Math.min(y+h-20,Math.max(y+25,player.y-28));
  const labelX=x+(player.x<x?-86:w+86);
  const text=sluice?'封印 · 先转动引流轮':'根扉 · 从另一侧开闩';
  g.font='600 12px system-ui';g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#10232eea';g.beginPath();g.roundRect(labelX-76,labelY-12,152,24,6);g.fill();
  g.fillStyle=sluice?'#eee1ff':'#e4e9c8';g.fillText(text,labelX,labelY);
 }
 g.restore();
};

function drawFirstSlam19(b,floor){
 const progress=1-Math.max(0,b.clock)/.96;
 g.strokeStyle='#ffd9a0';g.lineWidth=3;
 g.beginPath();g.ellipse(b.aimX,floor-5,96,18,0,-Math.PI/2,-Math.PI/2+Math.PI*2*progress);g.stroke();
 for(const dx of [-60,0,60]){
  const y=floor-120+64*progress;
  g.beginPath();g.moveTo(b.aimX+dx-7,y);g.lineTo(b.aimX+dx,y+8);g.lineTo(b.aimX+dx+7,y);g.stroke();
 }
}

function drawShotTrail19(shot,color,length) {
 const {x,y,vx,vy}=shot;
 const speed=Math.hypot(vx,vy);
 if(!speed)return;
 const tx=x-vx/speed*length, ty=y-vy/speed*length;
 const fade=g.createLinearGradient(tx,ty,x,y);
 fade.addColorStop(0,'#0000');fade.addColorStop(1,color);
 g.save();g.strokeStyle=fade;g.lineWidth=Math.max(2,(shot.r||6)*.53);g.lineCap='round';
 g.beginPath();g.moveTo(tx,ty);g.lineTo(x,y);g.stroke();g.restore();
}

