// v4.3.12: rebuild from immutable aliases and validate the entire effective map.
const stardustBase={...km};
const stardustKeyDefaults={left:'KeyA',right:'KeyD',jump:'KeyK',dash:'KeyL',attack:'KeyJ',ranged:'KeyU',heal:'KeyH',aimUp:'KeyW',aimDown:'KeyS'};
const stardustKeyNames={left:'向左',right:'向右',jump:'跳跃',dash:'冲刺',attack:'近战攻击',ranged:'远程攻击',heal:'星露瓶',aimUp:'向上瞄准',aimDown:'向下瞄准'};
const stardustCustom={},stardustHeld=new Set();
const stardustReserved=new Set(['Escape','Backspace','KeyM','KeyR','KeyI','KeyG','Tab','Enter']);
let stardustCapture=null;
function stardustReadable(code){return ({Space:'空格',ShiftLeft:'左 Shift',ShiftRight:'右 Shift',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'}[code]||code.replace(/^Key/,'').replace(/^Digit/,'数字'));}
function stardustMap(custom){const map={...stardustBase};for(const action of Object.keys(custom))for(const k of Object.keys(map))if(map[k]===action)delete map[k];for(const [action,code] of Object.entries(custom))map[code]=action;return map}
function stardustApply(){for(const k of Object.keys(km))delete km[k];Object.assign(km,stardustMap(stardustCustom));keys={};just={};stardustHeld.clear();attackBufferTime=0;stardustSyncKeyLabels449();}
function stardustSyncKeyLabels449(){
 for(const b of document.querySelectorAll('#controls .right-pad [data-key]')){const action=b.dataset.key==='shoot'?'ranged':b.dataset.key,code=stardustCustom[action]||stardustKeyDefaults[action];const label=stardustReadable(code);b.querySelector('.glyph').textContent=({ShiftLeft:'⇧左',ShiftRight:'⇧右'}[code]||(code.startsWith('Digit')?code.slice(5):label));b.title=stardustKeyNames[action]+'：'+label;if(b.dataset.key==='shoot'&&!matchMedia('(pointer: coarse)').matches)b.querySelector('.key-label').textContent='远程';}
 document.dispatchEvent(new Event('stardust-key-labels'));
}
function stardustLoad(){try{const saved=JSON.parse(localStorage.getItem('stardust443_keymap')||'{}');for(const [savedAction,code] of Object.entries(saved||{})){const action=savedAction==='shoot'?'ranged':savedAction;
 if(!(action in stardustKeyDefaults)||! /^(Key[A-Z]|Digit[0-9]|Arrow(Left|Right|Up|Down)|Space|Shift(Left|Right)|Control(Left|Right)|Alt(Left|Right))$/.test(code)||stardustReserved.has(code))continue;
 const candidate={...stardustCustom,[action]:code};const map=stardustMap(candidate);
 if(Object.keys(stardustKeyDefaults).every(a=>Object.values(map).includes(a)))Object.assign(stardustCustom,candidate);
 }}catch(e){}stardustApply()}
function stardustFeedback(msg){document.getElementById('stardustKeyInner').querySelector('p').textContent=msg}
function stardustRenderKeys(){const list=document.getElementById('stardustKeyList');if(!list)return;list.replaceChildren();for(const [action,label] of Object.entries(stardustKeyNames)){const b=document.createElement('button');b.type='button';b.className='stardust-key';b.textContent=label+'：'+(stardustCapture===action?'请按新键…（Esc 取消）':Object.entries(km).filter(([,a])=>a===action).map(([k])=>stardustReadable(k)).join(' / '));b.onclick=()=>{stardustCapture=action;stardustRenderKeys()};list.appendChild(b)}}
function stardustOpenKeys(){document.getElementById('stardustKeyPanel').hidden=false;window.stardustKeyOpen=true;window.stardustSyncSettings?.();resetButtons();stardustRenderKeys();document.getElementById('stardustKeysClose').focus()}
window.addEventListener('keydown',e=>{
 if(!window.stardustKeyOpen)return;
 if(e.code==='Escape'&&!stardustCapture){e.preventDefault();e.stopImmediatePropagation();document.dispatchEvent(new Event('stardust-close-keys'));return}
 if(!stardustCapture)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.repeat)return;
 const action=stardustCapture;stardustCapture=null;
 if(e.code==='Escape'){stardustRenderKeys();return}
 const conflict=km[e.code];
 if(stardustReserved.has(e.code)||e.ctrlKey||e.altKey||e.metaKey||! /^(Key[A-Z]|Digit[0-9]|Arrow(Left|Right|Up|Down)|Space|Shift(Left|Right))$/.test(e.code))stardustFeedback('此键或组合键不可用，请选字母、数字、方向、空格或 Shift。');
 else if(conflict&&conflict!==action)stardustFeedback('冲突：'+stardustReadable(e.code)+' 已用于「'+stardustKeyNames[conflict]+'」。请先将该操作改到空闲键。');
 else{stardustCustom[action]=e.code;stardustApply();try{localStorage.setItem('stardust443_keymap',JSON.stringify(stardustCustom));stardustFeedback('已保存到当前浏览器。')}catch{stardustFeedback('本次已生效，但浏览器不允许保存。')} }
 stardustRenderKeys();
},true);
stardustLoad();
document.addEventListener('stardust-open-keys',stardustOpenKeys);
document.addEventListener('stardust-close-keys',()=>{stardustCapture=null;window.stardustKeyOpen=false;document.getElementById('stardustKeyPanel').hidden=true;window.stardustSyncSettings?.();resetButtons();document.getElementById('stardustKeysOpen').focus()});
document.addEventListener('stardust-reset-keys',()=>{for(const k of Object.keys(stardustCustom))delete stardustCustom[k];stardustCapture=null;stardustApply();try{localStorage.removeItem('stardust443_keymap');stardustFeedback('已恢复默认，游戏进度保留。')}catch{stardustFeedback('本次已恢复默认，但浏览器不允许保存。')}stardustRenderKeys()});

addEventListener('keydown',e=>{if(stardustCapture||window.stardustSettingsPaused||!playing||portraitPaused||moonJournalOpen||forestJournalOpen||tutorialOpen455||e.target.closest?.('input,textarea,select'))return;let a=km[e.code];if(!a)return;e.preventDefault();stardustHeld.add(e.code);if(!keys[a]){just[a]=true;if(a==='attack')attackBufferTime=Math.max(attackBufferTime,.15)}keys[a]=true});addEventListener('keyup',e=>{stardustHeld.delete(e.code);let a=km[e.code];if(a){e.preventDefault();keys[a]=Object.entries(km).some(([code,action])=>action===a&&stardustHeld.has(code))}});for(const b of document.querySelectorAll('[data-key]')){let a=b.dataset.key;if(['attack','left','right','aimUp','aimDown'].includes(a))continue;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(!touch[a])just[a]=true;touch[a]=true;b.classList.add('on')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{touch[a]=false;b.classList.remove('on')})}// v4.3.6: continuous four-way thumb wheel, including the gaps between arrows.
// Direction controls share the existing action names and support an independent
// attack/jump finger. The original cross remains the default for old saves.
const leftDirectionKeys=['left','right','aimUp','aimDown'];
const directionPointers=new Map();
const directionButtons=Array.from(document.querySelectorAll('#controls .left-pad [data-key]'));
const leftWheel=document.querySelector('#controls .left-pad');
const stick449=document.createElement('span');stick449.id='joystick449';
stick449.innerHTML='<span class="stick-ring"><span class="stick-knob"></span></span><span class="stick-label">移动 / 瞄准</span>';
stick449.setAttribute('aria-hidden','true');leftWheel.appendChild(stick449);
let stickPointer449=null;
window.stardustDirectionMode449='cross';
try{if(localStorage.getItem('stardust449_direction_mode')==='stick')window.stardustDirectionMode449='stick'}catch{}
function resetStick449(){stickPointer449=null;stick449.style.setProperty('--stick-x','0px');stick449.style.setProperty('--stick-y','0px')}
function setDirectionMode449(mode,persist=false){
 mode=mode==='stick'?'stick':'cross';window.stardustDirectionMode449=mode;
 document.getElementById('controls').dataset.direction=mode;directionPointers.clear();resetStick449();syncDirections();
 for(const select of document.querySelectorAll('[data-direction-choice]'))select.value=mode;
 if(persist)try{localStorage.setItem('stardust449_direction_mode',mode)}catch{}
}
function syncDirections(){
 for(const b of directionButtons){const held=[...directionPointers.values()].some(v=>Array.isArray(v)?v.includes(b.dataset.key):v===b.dataset.key);touch[b.dataset.key]=held;b.classList.toggle('on',held);}
}
function wheelDirection(x,y,previous){
 const r=leftWheel.getBoundingClientRect(),dx=x-r.left-r.width/2,dy=y-r.top-r.height/2;
 if(Math.hypot(dx,dy)<Math.min(r.width,r.height)*.105)return null;
 const ax=Math.abs(dx),ay=Math.abs(dy),bias=.12;
 if(previous==='left'||previous==='right'){if(ay<=ax*(1+bias))return dx<0?'left':'right'}
 else if(previous==='aimUp'||previous==='aimDown'){if(ax<=ay*(1+bias))return dy<0?'aimUp':'aimDown'}
 return ax>=ay?(dx<0?'left':'right'):(dy<0?'aimUp':'aimDown');
}
function stickDirection449(e){
 const r=leftWheel.getBoundingClientRect(),radius=Math.min(r.width,r.height)*.32;
 const dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,d=Math.hypot(dx,dy),ratio=Math.min(1,radius/Math.max(1,d));
 stick449.style.setProperty('--stick-x',dx*ratio+'px');stick449.style.setProperty('--stick-y',dy*ratio+'px');
 if(d<radius*.23)return [];
 const result=[];
 if(Math.abs(dx)/d>.42)result.push(dx<0?'left':'right');
 if(Math.abs(dy)/d>.42)result.push(dy<0?'aimUp':'aimDown');
 return result;
}
leftWheel.addEventListener('pointerdown',e=>{
 if(document.getElementById('controls').classList.contains('pad-edit')||window.stardustSettingsPaused||!playing||portraitPaused)return;
 e.preventDefault();e.stopPropagation();
 if(window.stardustDirectionMode449==='stick'&&stickPointer449!==null)return;
 leftWheel.setPointerCapture(e.pointerId);
 if(window.stardustDirectionMode449==='stick'){stickPointer449=e.pointerId;directionPointers.set(e.pointerId,stickDirection449(e))}
 else directionPointers.set(e.pointerId,wheelDirection(e.clientX,e.clientY,null));
 syncDirections();
},true);
leftWheel.addEventListener('pointermove',e=>{
 if(!directionPointers.has(e.pointerId))return;e.preventDefault();
 directionPointers.set(e.pointerId,window.stardustDirectionMode449==='stick'?stickDirection449(e):wheelDirection(e.clientX,e.clientY,directionPointers.get(e.pointerId)));syncDirections();
});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])leftWheel.addEventListener(ev,e=>{
 if(directionPointers.delete(e.pointerId)){if(stickPointer449===e.pointerId)resetStick449();syncDirections()}
});
setDirectionMode449(window.stardustDirectionMode449);
window.stardustSetDirectionMode449=setDirectionMode449;

// Combo input: sliding the same thumb across adjacent actions is a single gesture.
for(const b of comboBtns){
 if(b===attackBtn)continue;
 b.addEventListener('pointerdown',e=>{if(comboEnabled)comboPointerLast.set(e.pointerId,b.dataset.key)});
 b.addEventListener('pointermove',e=>{if(comboEnabled)comboTravel(e,b.dataset.key)});
 for(const ev of ['pointerup','pointercancel','lostpointercapture']){
  b.addEventListener(ev,e=>comboPointerLast.delete(e.pointerId))
 }
}
window.addEventListener('blur',()=>{stardustHeld.clear();just={};jumpBuffer=0;directionPointers.clear();resetStick449();comboPointerLast.clear();attackBufferTime=0;attackBufferTouch=false;touchAttackQueued=false;keys={};touch={};
 for(const b of document.querySelectorAll('#controls .btn'))b.classList.remove('on');resetAimVisual();});
// 切换三档尺寸以适配不同手机和手型。
const padSizeBtn=document.getElementById('padSize');
const controlsEl=document.getElementById('controls');
const combatLayoutBtn=document.getElementById('combatLayout');
function setCombatLayout(isCombo){
 comboEnabled=!!isCombo;
 controlsEl.classList.toggle('combo-pad',comboEnabled);
 combatLayoutBtn.textContent=comboEnabled?'◈ 移动定向':'◈ 传统操作';
 combatLayoutBtn.setAttribute('aria-pressed',String(comboEnabled));
 combatLayoutBtn.title=comboEnabled?'移动决定普通攻击朝向；左侧按住上／下，再点攻击':'传统操作布局；攻击按角色当前朝向释放';
 touchAttackQueued=false;attackBufferTime=0;attackBufferTouch=false;attackGestureCommitted=false;attackAimChosen=false;comboPointerLast.clear();
 try{localStorage.setItem('stardust-combat-layout',comboEnabled?'combo':'classic')}catch(e){}
}
let preferredLayout='combo';
try{preferredLayout=localStorage.getItem('stardust-combat-layout')||'combo'}catch(e){}
setCombatLayout(preferredLayout!=='classic');
combatLayoutBtn.addEventListener('click',()=>{
 setCombatLayout(!comboEnabled);
 status.textContent=comboEnabled?'已切换：移动定向 · 左侧上／下＋攻击':'已切换：传统操作 · 攻击按当前朝向';
});
// This button follows existing pad settings visibility, including chapter menu and portrait guard.
const combatVisibilityObserver=new MutationObserver(()=>{
 combatLayoutBtn.classList.toggle('hide',padSizeBtn.classList.contains('hide'));
});
combatVisibilityObserver.observe(padSizeBtn,{attributes:true,attributeFilter:['class']});
combatLayoutBtn.classList.toggle('hide',padSizeBtn.classList.contains('hide'));
const padPresets=[{label:'大',css:''},{label:'特大',css:'pad-extra'},{label:'标准',css:'pad-compact'}];
let padPresetIndex=0;
function renderPadPreset(){controlsEl.classList.remove('pad-extra','pad-compact');
  if(padPresets[padPresetIndex].css)controlsEl.classList.add(padPresets[padPresetIndex].css);
  padSizeBtn.textContent='◉ 按键：'+padPresets[padPresetIndex].label;
}
padSizeBtn.addEventListener('click',()=>{padPresetIndex=(padPresetIndex+1)%padPresets.length;renderPadPreset()});
renderPadPreset();
// Main-menu costume & companion choices, safe fallback if browser storage is disabled.
const avatarButtons=[...document.querySelectorAll('[data-avatar]')];
const petButtons=[...document.querySelectorAll('[data-pet]')];
const avatarNote=document.querySelector('#avatarNote');
const petNote=document.querySelector('#petNote');
const mascotLine=document.querySelector('#mascotLine');
const mascotHello=document.querySelector('#mascotHello');
const greetings=[
 '欢迎回来，制作人老弟！今天也去看看月光下的遗迹吧～ ❄️',
 '嘿嘿！背景我认真画了好久，别忘记看瀑布哦。🌙',
 '小雪负责写代码，老弟负责把游戏玩得开开心心！🤓👊',
 '不喜欢新造型也没关系，经典小白永远可以选！✨',
 '今天的星屑也在等你收集呢，路上要小心呀～ 🥰'
];
let greetingIndex=0;
let petManual52=false;
window.selectedPet52='paper';
try{
 const stored=localStorage.getItem('stardust_avatar_v421');
 if(stored==='snow'||stored==='classic'||stored==='jian'||stored==='xiaog')selectedAvatar=stored;
 const storedPet=localStorage.getItem('stardust_pet_v52');
 if(storedPet==='paper'||storedPet==='cat'||storedPet==='both'||storedPet==='none'){window.selectedPet52=storedPet;petManual52=true}
 else window.selectedPet52=selectedAvatar==='xiaog'?'cat':'paper';
}catch(e){window.selectedPet52=selectedAvatar==='xiaog'?'cat':'paper'}
function syncPet52(){
 const cur=window.selectedPet52||'paper';
 petButtons.forEach(b=>{let active=b.dataset.pet===cur;b.classList.toggle('chosen',active);b.setAttribute('aria-pressed',String(active))});
 if(petNote)petNote.textContent=cur==='cat'?'当前随行：小星猫团子（治愈眯眯眼伴随前行）':cur==='paper'?'当前随行：星笺纸灯（进新区域会帮你描图）':cur==='both'?'当前随行：星笺纸灯 + 小星猫双伙伴同行':'当前随行：独自前行（画面更清净）';
}
function choosePet52(which,manual=true){
 if(which!=='paper'&&which!=='cat'&&which!=='both'&&which!=='none')return;
 window.selectedPet52=which;
 if(manual){petManual52=true;try{localStorage.setItem('stardust_pet_v52',which)}catch(e){}}
 syncPet52();
}
function syncAvatar(){
 avatarButtons.forEach(b=>{let active=b.dataset.avatar===selectedAvatar;b.classList.toggle('chosen',active);b.setAttribute('aria-pressed',String(active))});
 avatarNote.textContent=selectedAvatar==='xiaog'?'已选择「小G」。银紫双马尾、猫耳猫尾与蓝金异色瞳；只是外观更换，攻击、跳跃和碰撞判定不变。':selectedAvatar==='jian'?'已选择「星笺」。背着地图的小制图师，只是外观更换，攻击、跳跃和碰撞判定不变。':selectedAvatar==='snow'?'已选择「汐雪」。只是外观更换，攻击、跳跃和碰撞判定不变。':'已选择「经典小白」。熟悉的角色和手感完整保留。';
 document.getElementById('avatarQuick').textContent=selectedAvatar==='xiaog'?'小G':selectedAvatar==='jian'?'星笺':selectedAvatar==='snow'?'汐雪':'经典小白';
}
function chooseAvatar(which){
 if(which!=='classic'&&which!=='snow'&&which!=='jian'&&which!=='xiaog')return;
 selectedAvatar=which;
 try{localStorage.setItem('stardust_avatar_v421',which)}catch(e){}
 if(!petManual52)choosePet52(which==='xiaog'?'cat':'paper',false);
 syncAvatar();
 mascotLine.textContent=which==='xiaog'?'呀，是小G来啦！猫尾巴都在跟着月光节拍晃呢，下面还能自由挑选随行伙伴哦～ ✦':which==='jian'?'星笺来啦！她会把我们走过的路都画进地图里～':which==='snow'?'嘿嘿，我也能陪你一起冒险啦！不过原来的小白也要好好珍惜哦～':'经典小白继续出发！小雪就在开始页面给你加油呀～';
}
avatarButtons.forEach(b=>b.addEventListener('click',()=>chooseAvatar(b.dataset.avatar)));
petButtons.forEach(b=>b.addEventListener('click',()=>choosePet52(b.dataset.pet,true)));
mascotHello.addEventListener('click',()=>{greetingIndex=(greetingIndex+1)%greetings.length;mascotLine.textContent=greetings[greetingIndex]});
syncAvatar();
syncPet52();
const chapterBtns=[...document.querySelectorAll('[data-chapter]')];
const startBtn=document.querySelector('#start');
const backBtn=document.getElementById('returnChapters');
const portraitGuard=document.getElementById('portraitGuard');
const resumeWide=document.getElementById('resumeWide');
const leaveWide=document.getElementById('leaveWide');
let portraitPaused=false;
let portraitRetryTimer=0;

function resetButtons(){
  stardustHeld.clear();attackBufferTime=0;attackBufferTouch=false;comboPointerLast.clear();jumpBuffer=0;
  directionPointers.clear();resetStick449();
  keys={};touch={};just={};touchAttackQueued=false;resetAimVisual();
  document.querySelectorAll('#controls .btn.on').forEach(b=>b.classList.remove('on'));
}

async function leaveFullscreen(){
  // Browsers may require or refuse different fullscreen/orientation APIs.
  // Each step is independent: exiting must still work even if unlock throws.
  try{ if(screen.orientation&&typeof screen.orientation.unlock==='function')screen.orientation.unlock(); }catch(e){}
  try{ if(document.fullscreenElement&&document.exitFullscreen)await document.exitFullscreen(); }catch(e){}
  try{ if(document.webkitFullscreenElement&&document.webkitExitFullscreen)document.webkitExitFullscreen(); }catch(e){}
}

function resumeMusicAtPosition(){
  try{
    const target=activeBgm451();
    const a=level===2&&forgeMusicGain14.has(target)?musicCurrent451||target:target;
    if(a&&!muted&&playing)playBgm18(a);
  }catch(e){}
}

function updatePortraitGuard(){
  const portrait=matchMedia('(orientation: portrait)').matches;
  // Spell out the gameplay condition rather than depending on overlay opacity.
  const show=playing&&portrait&&menu.classList.contains('hide');
  if(show!==portraitPaused){
    portraitPaused=show;
    resetButtons();
    if(show){for(const a of bgms)a.pause();fade458=null;}
    else if(playing&&!forestJournalOpen)resumeMusicAtPosition();
  }
  portraitGuard.classList.toggle('hide',!show);
  document.body.classList.toggle('portrait-paused',show);
}

async function requestWidePlay(){
 const requested=await window.stardustFullscreen.enter();
 if(matchMedia('(orientation: portrait)').matches){try{if(screen.orientation?.lock)await screen.orientation.lock('landscape')}catch(e){}}
 clearTimeout(portraitRetryTimer);portraitRetryTimer=setTimeout(()=>{resize();updatePortraitGuard()},280);
 resize();updatePortraitGuard();return requested;
}


