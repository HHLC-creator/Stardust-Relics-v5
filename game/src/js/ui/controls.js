// v5.10.1 预览70：全动作支持「主键 + 副键」双槽位独立改绑（改 A 不丢 ←，改 D 不丢 →），兼容旧版单键存档迁移。
const stardustBase={...km};
const stardustDefaultSlots={
 left:['KeyA','ArrowLeft'],right:['KeyD','ArrowRight'],
 aimUp:['KeyW','ArrowUp'],aimDown:['KeyS','ArrowDown'],
 jump:['KeyK',null],dash:['KeyL',null],attack:['KeyJ',null],ranged:['KeyU',null],heal:['KeyH',null],
 art1:['KeyI',null],art2:[null,null]
};
const stardustKeyDefaults=Object.fromEntries(Object.entries(stardustDefaultSlots).map(([k,pair])=>[k,pair[0]]));
const stardustKeyNames={left:'向左',right:'向右',jump:'跳跃',dash:'冲刺',attack:'近战攻击',ranged:'免费星弹',art1:'星技槽 I',art2:'星技槽 II',heal:'星露瓶',aimUp:'向上瞄准',aimDown:'向下瞄准'};
const stardustSlots={},stardustCustom={},stardustHeld=new Set();
const stardustReserved={
 KeyB:'星针锻造',KeyE:'镜影步',KeyF:'凝息',KeyG:'星引',
 KeyM:'地图',KeyQ:'行囊',KeyR:'互动',Tab:'地图',Escape:'暂停',Backspace:'返回',Enter:'确认',F1:'教程',F9:'制作人测试'
};
function stardustBindable(code){
 return typeof code==='string'&&/^(Key[A-Z]|Digit[0-9]|Arrow(Left|Right|Up|Down)|Space|Shift(Left|Right))$/.test(code)&&!stardustReserved[code];
}
let stardustCapture=null; // {action, slot: 0 | 1} | null
function stardustReadable(code){if(!code)return '';return ({Space:'空格',ShiftLeft:'左 Shift',ShiftRight:'右 Shift',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'}[code]||code.replace(/^Key/,'').replace(/^Digit/,'数字'));}
function stardustUpPrefix75(){return stardustSlots.aimUp[0]==='KeyW'&&stardustSlots.aimUp[1]==='ArrowUp'?'↑':stardustReadable(stardustSlots.aimUp[0])}
window.stardustKeyLabel72=action=>{
 if(action==='art2'&&!stardustSlots.art2?.[0])return stardustUpPrefix75()+'+'+stardustReadable(stardustSlots.art1?.[0]||'KeyI');
 return stardustReadable(stardustSlots[action]?.[0]||'');
};
function artKey72(index){return window.stardustKeyLabel72('art'+(index+1))}
function crestCombo72(){
 return stardustUpPrefix75()+'+'+window.stardustKeyLabel72('ranged');
}
function crestHint72(){return window.stardustKeyLabel72('ranged')+' 免费星弹｜'+crestCombo72()+' 强化星纹｜星技槽 II 默认 '+stardustKeyLabel72('art2')}
function stardustResetSlotTable(){
 for(const [action,pair] of Object.entries(stardustDefaultSlots))stardustSlots[action]=[pair[0],pair[1]];
}
function stardustMap(){
 const map={};
 for(const [code,act] of Object.entries(stardustBase)){
  if(!stardustDefaultSlots[act])map[code]=act;
 }
 for(const [action,pair] of Object.entries(stardustSlots)){
  if(pair[0])map[pair[0]]=action;
  if(pair[1]&&pair[1]!==pair[0])map[pair[1]]=action;
 }
 return map;
}
function stardustApply(){
 for(const k of Object.keys(km))delete km[k];
 Object.assign(km,stardustMap());
 for(const k of Object.keys(stardustCustom))delete stardustCustom[k];
 for(const [action,pair] of Object.entries(stardustSlots)){
  if(pair[0]&&pair[0]!==stardustKeyDefaults[action])stardustCustom[action]=pair[0];
 }
 keys={};just={};stardustHeld.clear();attackBufferTime=0;
 stardustSyncKeyLabels449();
}
function stardustSyncKeyLabels449(){
 for(const b of document.querySelectorAll('#controls .right-pad [data-key]')){
  const action=b.dataset.key==='shoot'?'ranged':b.dataset.key;
  const code=stardustSlots[action]?.[0]||stardustKeyDefaults[action];
  const label=stardustReadable(code);
  b.querySelector('.glyph').textContent=({ShiftLeft:'⇧左',ShiftRight:'⇧右'}[code]||(code.startsWith('Digit')?code.slice(5):label));
  b.title=stardustKeyNames[action]+'：'+label;
  if(b.dataset.key==='shoot'&&!matchMedia('(pointer: coarse)').matches)b.querySelector('.key-label').textContent='星弹';
 }
 document.getElementById('crestKeys72').textContent=crestCombo72();
 document.dispatchEvent(new Event('stardust-key-labels'));
}
function stardustSaveSlots(){
 const out={};
 for(const [action,pair] of Object.entries(stardustSlots)){
  const def=stardustDefaultSlots[action];
  if(pair[0]!==def[0]||pair[1]!==def[1])out[action]=[pair[0],pair[1]];
 }
 if(Object.keys(out).length)localStorage.setItem('stardust443_keymap',JSON.stringify(out));
 else localStorage.removeItem('stardust443_keymap');
}
function stardustLoad(){
 stardustResetSlotTable();
 let saved;
 try{saved=JSON.parse(localStorage.getItem('stardust443_keymap'))}catch{}
 if(saved&&typeof saved==='object'){
  // 优先解析双槽数组，同时无缝兼容旧版单键字符串存档（只替换主键，保留默认副键若不冲突）
  const used=new Set();
  const next={};
  for(const action of Object.keys(stardustDefaultSlots)){
   const raw=saved[action]??(action==='ranged'?saved.shoot:undefined);
   const def=stardustDefaultSlots[action];
   if(Array.isArray(raw)){
    const p0=raw[0]===null&&def[0]===null?null:(stardustBindable(raw[0])?raw[0]:def[0]);
    const p1=raw[1]===null?null:(stardustBindable(raw[1])?raw[1]:def[1]);
    next[action]=[p0,p1===p0?null:p1];
   }else if(typeof raw==='string'&&stardustBindable(raw)){
    next[action]=[raw,def[1]===raw?null:def[1]];
   }else{
    next[action]=[def[0],def[1]];
   }
  }
  for(const action of Object.keys(stardustDefaultSlots)){
   const [p0,p1]=next[action];
   const def=stardustDefaultSlots[action];
   let ok0=null;
   if(p0){
    ok0=!used.has(p0)?p0:(def[0]&&!used.has(def[0])?def[0]:
     [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'].map(c=>/\d/.test(c)?'Digit'+c:'Key'+c)
      .find(code=>stardustBindable(code)&&!used.has(code)&&!Object.values(next).some(pair=>pair.includes(code)))||null);
   }else if(def[0]){
    ok0=!used.has(def[0])?def[0]:null;
   }
   if(ok0)used.add(ok0);
   const ok1=p1&&p1!==ok0&&!used.has(p1)?p1:null;
   if(ok1)used.add(ok1);
   stardustSlots[action]=[ok0,ok1];
  }
 }
 stardustApply();
}
const stardustFixedKeyTable=[
 ['凝息回血','F'],['互动 / 休息','R'],['镜影步（第五章）','E'],
 ['星纹行囊','Q'],['星针锻造','B'],['羊皮地图','M'],['召唤星引','G'],['暂停 / 返回','Esc']
];
function stardustFeedback(msg){
 const el=document.getElementById('stardustKeyMsg')||document.getElementById('stardustKeyInner')?.querySelector('p');
 if(el)el.textContent=msg;
}
function stardustRenderKeys(){
 const list=document.getElementById('stardustKeyList');
 if(list){
  for(const [action,label] of Object.entries(stardustKeyNames)){
   let row=list.querySelector('[data-bind-row="'+action+'"]');
   if(!row){
    row=document.createElement('div');row.className='sr69-key-row';row.dataset.bindRow=action;
    row.innerHTML='<span class="sr69-key-name"><i class="sr69-ptr" aria-hidden="true">✦</i>'+label+'</span>'
     +'<span class="sr69-key-slots">'
      +'<button type="button" class="stardust-key-slot" data-bind="'+action+'" data-slot="0"></button>'
      +'<button type="button" class="stardust-key-slot is-sec" data-bind="'+action+'" data-slot="1"></button>'
     +'</span>';
    row.querySelectorAll('button').forEach(btn=>{
     btn.onclick=()=>{
      stardustCapture={action,slot:Number(btn.dataset.slot)};
      stardustRenderKeys();btn.focus();
      const canClear=btn.dataset.slot==='1'||action==='art2';
      stardustFeedback('正在设置「'+label+'」的'+(btn.dataset.slot==='0'?'主键':'副键')+'：请按新键（Esc 取消'+(canClear?(action==='art2'&&btn.dataset.slot==='0'?'，Backspace/Delete 恢复默认 '+stardustUpPrefix75()+'+'+stardustReadable(stardustSlots.art1[0]):'，Backspace/Delete 清空副键'):'')+'）。');
      window.UIManager.sync();
     };
    });
    list.appendChild(row);
   }
   const pair=stardustSlots[action]||stardustDefaultSlots[action];
   const [b0,b1]=row.querySelectorAll('button');
   const cap0=stardustCapture&&stardustCapture.action===action&&stardustCapture.slot===0;
   const cap1=stardustCapture&&stardustCapture.action===action&&stardustCapture.slot===1;
   row.classList.toggle('is-capturing',!!(cap0||cap1));
   b0.classList.toggle('is-capturing',!!cap0);
   b1.classList.toggle('is-capturing',!!cap1);
   b0.classList.toggle('is-empty',!pair[0]);
   b1.classList.toggle('is-empty',!pair[1]);
   const p0Label=pair[0]?stardustReadable(pair[0]):(action==='art2'?window.stardustKeyLabel72('art2'):'未设置');
   b0.innerHTML=cap0?'<kbd class="is-wait">请按新键…</kbd>':'<kbd>'+p0Label+'</kbd>';
   b1.innerHTML=cap1?'<kbd class="is-wait">请按副键…</kbd>':(pair[1]?'<kbd>'+stardustReadable(pair[1])+'</kbd>':'<kbd class="is-add">＋ 副键</kbd>');
   b0.setAttribute('aria-label',label+' 主键：'+(pair[0]?stardustReadable(pair[0]):(action==='art2'?'默认 '+p0Label+'（可改绑独立键）':'未设置')));
   b1.setAttribute('aria-label',label+' 副键：'+(pair[1]?stardustReadable(pair[1]):'点击添加副键'));
  }
 }
 const fixed=document.getElementById('stardustKeyFixed');
 if(fixed&&!fixed.childElementCount){
  fixed.innerHTML=stardustFixedKeyTable.map(([name,cap])=>'<div class="sr69-key-static"><span class="sr69-key-name">'+name+'</span><span class="sr69-key-caps"><kbd class="is-fixed">'+cap+'</kbd></span></div>').join('');
 }
}
function stardustOpenKeys(){
 document.getElementById('stardustKeyPanel').hidden=false;window.stardustKeyOpen=true;
 window.stardustSyncSettings?.();resetButtons();stardustRenderKeys();
 stardustFeedback(crestHint72()+'。按 K 或点击改键，退格键清空副键。');
}
function stardustCancelCapture(){stardustCapture=null;stardustRenderKeys();stardustFeedback('已取消改键。')}
function stardustRecordKey(e){
 if(e.repeat)return true;
 if(e.code==='Escape'){stardustCancelCapture();return true}
 const {action,slot}=stardustCapture;
 stardustCapture=null;
 const label=stardustKeyNames[action];
 // 副键槽支持按 Backspace / Delete 清空副键；星技槽 II 主键按 Backspace / Delete 恢复默认 ↑+I
 if((slot===1||(slot===0&&action==='art2'))&&(e.code==='Backspace'||e.code==='Delete')){
  stardustSlots[action][slot]=null;stardustApply();
  const note=action==='art2'&&slot===0?'已将「'+label+'」恢复为默认组合键 '+window.stardustKeyLabel72('art2')+'。':'已清空「'+label+'」的副键，主键保留不变。';
  try{stardustSaveSlots();stardustFeedback(note)}catch{stardustFeedback(note)}
  stardustRenderKeys();return true;
 }
 const conflict=km[e.code];
 if(stardustReserved[e.code])stardustFeedback(stardustReadable(e.code)+' 已保留给「'+stardustReserved[e.code]+'」，请换一个键。');
 else if(!stardustBindable(e.code)||e.ctrlKey||e.altKey||e.metaKey||(e.shiftKey&&!e.code.startsWith('Shift')))stardustFeedback('此键或组合键不可用，请选字母、数字、方向、空格或 Shift。');
 else if(conflict&&conflict!==action)stardustFeedback('冲突：'+stardustReadable(e.code)+' 已用于「'+stardustKeyNames[conflict]+'」。请先将该操作改到空闲键。');
 else{
  const pair=stardustSlots[action];
  const other=slot===0?1:0;
  if(pair[other]===e.code){
   // 如果把主键设成与副键相同，直接互换避免丢键
   pair[other]=pair[slot];
  }
  pair[slot]=e.code;
  stardustApply();
  try{stardustSaveSlots();stardustFeedback('已更新「'+label+'」的'+(slot===0?'主键':'副键')+'为 '+stardustReadable(e.code)+'，另一键槽完整保留。')}
  catch{stardustFeedback('本次已生效，但浏览器不允许保存。')}
 }
 stardustRenderKeys();return true;
}
window.UIManager.register('stardustKeyPanel',{
 priority:50,initial:()=>document.querySelector('#stardustKeyList button'),
 back:()=>document.dispatchEvent(new Event('stardust-close-keys'))
});
window.UIManager.register('stardustKeyCapture',{
 priority:100,root:()=>document.getElementById('stardustKeyPanel'),
 visible:()=>!!(window.stardustKeyOpen&&stardustCapture),
 initial:()=>stardustCapture&&document.querySelector('#stardustKeyList [data-bind="'+stardustCapture.action+'"][data-slot="'+stardustCapture.slot+'"]'),
 back:stardustCancelCapture,onKey:stardustRecordKey
});
stardustLoad();
document.addEventListener('stardust-open-keys',stardustOpenKeys);
document.addEventListener('stardust-close-keys',()=>{stardustCapture=null;window.stardustKeyOpen=false;document.getElementById('stardustKeyPanel').hidden=true;window.stardustSyncSettings?.();resetButtons()});
document.addEventListener('stardust-reset-keys',()=>{stardustResetSlotTable();stardustCapture=null;stardustApply();try{localStorage.removeItem('stardust443_keymap');stardustFeedback('已恢复默认主/副双键位，游戏进度保留。')}catch{stardustFeedback('本次已恢复默认，但浏览器不允许保存。')}stardustRenderKeys()});

window.UIManager.game(e=>{
 if(!playing||portraitPaused||window.stardustSettingsPaused||moonJournalOpen||forestJournalOpen||tutorialOpen455)return;
 const action=km[e.code];if(!action)return;
 if(e.repeat)return true;
 stardustHeld.add(e.code);
 if(!keys[action]){
  // 取按下瞬间的上键状态，不能在下一物理帧倒推按键先后。
  if(action==='ranged'&&keys.aimUp&&!keys.aimDown)just.crest72=true;
  if(action==='art1'){
   if(!stardustSlots.art2[0]&&keys.aimUp&&!keys.aimDown&&typeof G30!=='undefined'&&G30.artSlots[1])castArt72(1);
   else castArt72(0);
  }else if(action==='art2')castArt72(1);
  else just[action]=true;
  if(action==='attack')attackBufferTime=Math.max(attackBufferTime,.15);
 }
 keys[action]=true;return true;
});
addEventListener('keyup',e=>{
 if(!stardustHeld.delete(e.code))return;
 const action=km[e.code];
 keys[action]=Object.entries(km).some(([code,a])=>a===action&&stardustHeld.has(code));
});
for(const b of document.querySelectorAll('[data-key]')){let a=b.dataset.key;if(['attack','shoot','left','right','aimUp','aimDown'].includes(a))continue;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(!touch[a])just[a]=true;touch[a]=true;b.classList.add('on')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{touch[a]=false;b.classList.remove('on')})}// v4.3.6: continuous four-way thumb wheel, including the gaps between arrows.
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
  if(!playing||muted||(level===1&&spearRitual62))return;
  const target=activeBgm451();
  if(musicCurrent451===target&&!target.paused)return;
  if(fade458||musicCurrent451!==target)stopBgm();
  musicCurrent451=target;
  setBgmLevel69(target,bgmGain69(target));
  playBgm18(target);
}

function updatePortraitGuard(){
  const portrait=matchMedia('(orientation: portrait)').matches;
  // Spell out the gameplay condition rather than depending on overlay opacity.
  const show=playing&&portrait&&menu.classList.contains('hide');
  if(show!==portraitPaused){
    portraitPaused=show;
    resetButtons();
    if(show)stopBgm();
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


