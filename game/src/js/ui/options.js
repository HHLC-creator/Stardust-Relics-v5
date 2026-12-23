// v5.10.0 预览69《星仪澄境》：主菜单与局内统一大画幅分页设置中心（声音 | 画面 | 键位 | 触控）
function mountDeviceSettings69(container){
 if(!container||container.dataset.sr69Mounted)return;
 container.dataset.sr69Mounted='1';
 const model=window.stardustSettings;
 const isInGame=container.id==='gameSettingsBar';

 // 保留旧隐藏 DOM 按钮（如 #returnChapters/#padSize/#combatLayout/#visibilityBtn/#stardustKeysOpen），
 // 防止历史观察器或兼容逻辑取到 null，但不直接暴露杂乱旧按钮堆叠。
 const legacyBin=document.createElement('div');
 legacyBin.className='sr69-legacy-bin';
 legacyBin.hidden=true;
 legacyBin.setAttribute('aria-hidden','true');
 while(container.firstChild)legacyBin.appendChild(container.firstChild);
 container.appendChild(legacyBin);

 const shell=document.createElement('div');
 shell.className='sr69-settings-shell';
 const tabs=[
  {id:'audio',label:'声音',desc:'独立调节总音量、背景音乐与游戏音效；按 A / D 或左右方向键可微调数值。'},
  {id:'video',label:'画面与反馈',desc:'调节画质档位、全屏显示、打击顿帧与触控震动反馈。'},
  {id:'keys',label:'键盘键位',desc:'查看全套星技与探索键位，进入宽画幅键位工坊自由改绑。'},
  {id:'touch',label:'触控布局',desc:'自定义手机与触屏端方向盘、按键尺寸、透明度与实景拖拽布局。'}
 ];
 shell.innerHTML=
  '<nav class="sr69-stabs" role="tablist" aria-label="设置分类">'
   +tabs.map((t,i)=>'<button type="button" role="tab" data-stab="'+t.id+'" aria-selected="'+(i===0?'true':'false')+'"><i class="sr69-ptr" aria-hidden="true">✦</i><span>'+t.label+'</span><i class="sr69-ptr" aria-hidden="true">✦</i></button>').join('')
  +'</nav>'
  +'<div class="sr69-spanels">'
   +tabs.map((t,i)=>'<div class="sr69-spanel" role="tabpanel" data-spanel="'+t.id+'"'+(i===0?'':' hidden')+'></div>').join('')
  +'</div>'
  +'<p class="sr69-sdesc" role="status" aria-live="polite">'+tabs[0].desc+'</p>';
 container.appendChild(shell);

 const descEl=shell.querySelector('.sr69-sdesc');
 const setDesc=text=>{if(text)descEl.textContent=text};
 const tabBtns=[...shell.querySelectorAll('[data-stab]')];
 const panels=Object.fromEntries([...shell.querySelectorAll('[data-spanel]')].map(el=>[el.dataset.spanel,el]));
 const renderers=[];
 let activeTab='audio';

 function selectTab(id,focusTab=false){
  activeTab=id;
  for(const b of tabBtns)b.setAttribute('aria-selected',String(b.dataset.stab===id));
  for(const [pid,el] of Object.entries(panels))el.hidden=pid!==id;
  const meta=tabs.find(t=>t.id===id);
  if(meta)setDesc(meta.desc);
  if(focusTab)tabBtns.find(b=>b.dataset.stab===id)?.focus();
  window.UIManager?.sync?.();
 }
 for(const b of tabBtns)b.onclick=()=>selectTab(b.dataset.stab,false);

 function makeRow(panel,title,desc,controlEl){
  const row=document.createElement('div');
  row.className='sr69-srow';
  const lbl=document.createElement('span');
  lbl.className='sr69-srow-label';
  lbl.innerHTML='<i class="sr69-ptr" aria-hidden="true">✦</i>'+title;
  row.append(lbl,controlEl);
  row.addEventListener('pointerenter',()=>setDesc(desc));
  row.addEventListener('focusin',()=>setDesc(desc));
  panel.appendChild(row);
  return row;
 }

 function makeSlider(panel,title,desc,{min=0,max=100,step=1,setting,onChange}){
  const wrap=document.createElement('div');
  wrap.className='sr69-slider-wrap';
  const input=document.createElement('input');
  input.type='range';input.className='sr69-range';
  input.min=String(min);input.max=String(max);input.step=String(step);
  if(setting)input.dataset.setting=setting;
  input.setAttribute('aria-label',title);
  const out=document.createElement('output');
  out.className='sr69-range-val';
  const paint=val=>{
   const pct=((Number(val)-min)/(max-min))*100;
   input.style.setProperty('--val',pct.toFixed(1)+'%');
   out.value=Math.round(Number(val))+'%';
  };
  input.oninput=()=>{paint(input.value);onChange(input.valueAsNumber)};
  wrap.append(input,out);
  makeRow(panel,title,desc,wrap);
  return {input,out,paint};
 }

 function makeToggleBtn(panel,title,desc,setting,onClick){
  const btn=document.createElement('button');
  btn.type='button';btn.className='sr69-choice-btn';
  if(setting)btn.dataset.setting=setting;
  btn.onclick=onClick;
  makeRow(panel,title,desc,btn);
  return btn;
 }

 // ---- 1. 声音页签 ----
 for(const [field,name,desc] of [
  ['masterVolume','总音量','控制游戏内所有配乐与音效的总体响度（按 A / D 调节）。'],
  ['bgmVolume','背景音乐','独立控制所有章节交响配乐与主菜单乐曲音量。'],
  ['sfxVolume','游戏音效','独立控制挥剑、受击、星灯共鸣、机关与界面反馈音效音量。']
 ]){
  const ctl=makeSlider(panels.audio,name,desc,{
   min:0,max:100,step:2,setting:field,
   onChange:v=>model.set({[field]:v/100})
  });
  renderers.push(prefs=>{
   const v=Math.round(prefs[field]*100);
   ctl.input.value=String(v);
   ctl.paint(v);
  });
 }
 const muteBtn=makeToggleBtn(panels.audio,'全部静音','一键关闭或恢复游戏全部声音输出。','muted',()=>model.set({muted:!model.get().muted}));
 renderers.push(prefs=>{
  muteBtn.textContent=prefs.muted?'已静音':'开启声音';
  muteBtn.classList.toggle('is-on',!prefs.muted);
  muteBtn.setAttribute('aria-pressed',String(prefs.muted));
 });

 // ---- 2. 画面与反馈页签 ----
 const qualBtn=makeToggleBtn(panels.video,'画面品质','高画质呈现完整星尘与光晕；省电模式可显著降低发热与耗电。','quality',()=>{
  const {quality:tier,qualityAuto:auto}=model.get();
  model.set({quality:auto?0:(tier+1)%3,qualityAuto:!auto&&tier===2});
 });
 if(isInGame)qualBtn.id='perf24Btn';
 renderers.push(prefs=>{
  const tier=window.stardustPerf24?.tiers?.[prefs.quality]?.label||'高';
  qualBtn.textContent=prefs.qualityAuto?'自动（'+tier+'）':tier;
  qualBtn.classList.add('is-on');
 });

 const fsBtn=makeToggleBtn(panels.video,'显示模式','切换沉浸式全屏游玩或窗口模式（全屏下按 Esc 会先退出全屏）。','fullscreen',()=>{
  const orig=document.getElementById('gameFullscreen');
  if(orig){orig.click();return}
  if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
  else document.documentElement.requestFullscreen?.().catch(()=>{});
 });
 const syncFs=()=>{
  const on=!!document.fullscreenElement;
  fsBtn.textContent=on?'全屏显示':'窗口模式';
  fsBtn.classList.toggle('is-on',on);
  fsBtn.setAttribute('aria-pressed',String(on));
 };
 document.addEventListener('fullscreenchange',syncFs);
 syncFs();

 const hitBtn=makeToggleBtn(panels.video,'打击顿帧','斩击命中与弹反时加入细微顿帧停顿，增强清脆打击手感。','hitstop',()=>model.set({hitstop:!model.get().hitstop}));
 renderers.push(prefs=>{
  hitBtn.textContent=prefs.hitstop?'开启':'关闭';
  hitBtn.classList.toggle('is-on',prefs.hitstop);
  hitBtn.setAttribute('aria-pressed',String(prefs.hitstop));
 });

 const vibBtn=makeToggleBtn(panels.video,'设备震动','在支持震动的手机设备上为弹反、受击与首领吼叫提供触觉反馈。','vibration',()=>model.set({vibration:!model.get().vibration}));
 renderers.push(prefs=>{
  vibBtn.textContent=prefs.vibration?'开启':'关闭';
  vibBtn.classList.toggle('is-on',prefs.vibration);
  vibBtn.setAttribute('aria-pressed',String(prefs.vibration));
 });

 // ---- 3. 键盘键位页签 ----
 const keySummary=document.createElement('div');
 keySummary.className='sr69-key-summary';
 panels.keys.appendChild(keySummary);
 function renderKeySummary(){
  const items=[
   ['移动','A / D'],['跳跃','K'],['近战','J'],['冲刺','L'],['远程','U'],
   ['星矛','I'],['凝息','F'],['星露瓶','H'],['手账','Q / B / M'],['星引','G']
  ];
  if(typeof km!=='undefined'&&typeof stardustReadable==='function'){
   const byAct=act=>Object.keys(km).filter(c=>km[c]===act).map(stardustReadable).slice(0,2).join(' / ');
   items[0][1]=byAct('left')+' · '+byAct('right');
   items[1][1]=byAct('jump');
   items[2][1]=byAct('attack');
   items[3][1]=byAct('dash');
   items[4][1]=byAct('ranged');
   items[7][1]=byAct('heal');
  }
  keySummary.innerHTML=items.map(([n,k])=>'<div class="sr69-ks-chip"><span>'+n+'</span><kbd>'+k+'</kbd></div>').join('');
 }
 renderKeySummary();
 document.addEventListener('stardust-key-labels',renderKeySummary);

 const keyActions=document.createElement('div');
 keyActions.className='sr69-action-row';
 const openKeysBtn=document.createElement('button');
 openKeysBtn.type='button';openKeysBtn.className='sr69-primary-btn';
 openKeysBtn.textContent='✦ 打开全屏键位工坊';
 openKeysBtn.onclick=()=>document.dispatchEvent(new Event('stardust-open-keys'));
 openKeysBtn.onfocus=openKeysBtn.onpointerenter=()=>setDesc('进入宽画幅双列星仪键位工坊，按 K 或点击任意项实时改绑。');
 const resetKeysBtn=document.createElement('button');
 resetKeysBtn.type='button';resetKeysBtn.className='sr69-ghost-btn';
 resetKeysBtn.textContent='恢复默认键位';
 resetKeysBtn.onclick=()=>{document.dispatchEvent(new Event('stardust-reset-keys'));renderKeySummary();setDesc('已恢复所有默认键盘键位，存档进度完整保留。')};
 resetKeysBtn.onfocus=resetKeysBtn.onpointerenter=()=>setDesc('将全部自定义键盘键位还原为出厂推荐方案。');
 keyActions.append(openKeysBtn,resetKeysBtn);
 panels.keys.appendChild(keyActions);

 // ---- 4. 触控布局页签 ----
 const dirSeg=document.createElement('div');
 dirSeg.className='sr69-seg';
 dirSeg.innerHTML='<button type="button" data-dir="cross">十字按键</button><button type="button" data-dir="stick">摇杆轮盘</button>';
 makeRow(panels.touch,'方向操作方式','选择左侧触控方向盘样式：精准四向十字键，或自由滑动摇杆轮盘。',dirSeg);
 const syncTouchUi=()=>{
  const mode=window.stardustDirectionMode449==='stick'?'stick':'cross';
  for(const b of dirSeg.querySelectorAll('button')){
   const on=b.dataset.dir===mode;
   b.classList.toggle('is-active',on);
   b.setAttribute('aria-pressed',String(on));
  }
  const combatOrig=document.getElementById('combatLayout');
  if(combatOrig){
   const on=combatOrig.getAttribute('aria-pressed')==='true';
   combatBtn.textContent=on?'移动定向':'传统操作';
   combatBtn.classList.toggle('is-on',on);
  }
  const padOrig=document.getElementById('padSize');
  if(padOrig)padBtn.textContent=padOrig.textContent.replace(/^[^：]*：/,'').trim()||'大';
  const bridge=window.stardustTouchBridge69;
  if(bridge){
   const snap=bridge.get();
   const alphaPct=Math.round((snap.alpha||.24)*100);
   alphaCtl.input.value=String(alphaPct);
   alphaCtl.paint(alphaPct);
   safeBtn.textContent=snap.safe?'开启':'关闭';
   safeBtn.classList.toggle('is-on',!!snap.safe);
  }
 };
 for(const b of dirSeg.querySelectorAll('button')){
  b.onclick=()=>{window.stardustSetDirectionMode449?.(b.dataset.dir,true);syncTouchUi()};
 }

 const combatBtn=makeToggleBtn(panels.touch,'攻击定向模式','移动定向：左侧按住上/下配合攻击实现上下劈；传统操作：按角色面向释放。',null,()=>{
  document.getElementById('combatLayout')?.click();syncTouchUi();
 });
 const padBtn=makeToggleBtn(panels.touch,'触控按键尺寸','循环切换三档虚拟按键整体大小（标准 / 大 / 特大）。',null,()=>{
  document.getElementById('padSize')?.click();syncTouchUi();
 });
 const alphaCtl=makeSlider(panels.touch,'按键背景透明度','调低透明度可让横屏画面更通透，调高更醒目易辨。',{
  min:8,max:80,step:2,
  onChange:v=>window.stardustTouchBridge69?.setAlpha(v/100)
 });
 const safeBtn=makeToggleBtn(panels.touch,'智能镜头避让','手机横屏时微调构图，避免虚拟触控键遮挡主角与脚下平台。',null,()=>{
  window.stardustTouchBridge69?.toggleSafe();syncTouchUi();
 });

 const touchActions=document.createElement('div');
 touchActions.className='sr69-action-row';
 const editTouchBtn=document.createElement('button');
 editTouchBtn.type='button';editTouchBtn.className='sr69-primary-btn';
 editTouchBtn.textContent='✦ 打开实景触控布局工坊';
 editTouchBtn.onclick=()=>window.stardustTouchBridge69?.openWorkshop();
 editTouchBtn.onfocus=editTouchBtn.onpointerenter=()=>setDesc('在游戏实景画布上自由拖拽方向区与每个虚拟按键的位置和大小。');
 const resetTouchBtn=document.createElement('button');
 resetTouchBtn.type='button';resetTouchBtn.className='sr69-ghost-btn';
 resetTouchBtn.textContent='恢复默认触控';
 resetTouchBtn.onclick=()=>{window.stardustTouchBridge69?.resetAll();syncTouchUi();setDesc('已打开默认触控预览，确认后点击保存即可生效。')};
 touchActions.append(editTouchBtn,resetTouchBtn);
 panels.touch.appendChild(touchActions);

 document.addEventListener('stardust-touch-sync69',syncTouchUi);
 setTimeout(syncTouchUi,0);

 // 统一大画幅分页键盘导航：顶栏 Tab ⇄ 页内控件无缝上下左右直达
 container._sr69HandleKey=e=>{
  const code=e.code,dir=window.UIManager?.directions?.[code],act=document.activeElement;
  if(code==='KeyQ'||code==='KeyE'){
   const idx=tabs.findIndex(t=>t.id===activeTab);
   selectTab(tabs[(idx+(code==='KeyQ'?-1:1)+tabs.length)%tabs.length].id,true);
   return true;
  }
  if(act?.closest?.('.sr69-stabs')){
   if(dir==='left'||dir==='right'){
    const idx=tabs.findIndex(t=>t.id===activeTab);
    selectTab(tabs[(idx+(dir==='left'?-1:1)+tabs.length)%tabs.length].id,true);
    return true;
   }
   if(dir==='down'||window.UIManager?.confirm?.(code)){
    panels[activeTab]?.querySelector('input,button')?.focus();
    return true;
   }
   return !!dir;
  }
  if(dir==='up'||dir==='down'){
   const list=[...(panels[activeTab]?.querySelectorAll('input:not([disabled]),button:not([disabled])')||[])];
   const idx=list.indexOf(act);
   if(dir==='up'&&(idx<=0)){
    tabBtns.find(b=>b.dataset.stab===activeTab)?.focus();
    return true;
   }
   if(idx>=0&&list.length){
    const next=list[idx+(dir==='up'?-1:1)];
    if(next){next.focus();return true}
   }
  }
  return false;
 };

 const sync=prefs=>renderers.forEach(draw=>draw(prefs));
 sync(model.get());
 model.subscribe(sync);
}

(()=>{
 function init(){
  const bar=document.getElementById('gameSettingsBar'),menu=document.getElementById('frontEnd');
  const gear=document.createElement('button');gear.id='gameOptions448';gear.type='button';gear.textContent='☰ 设置';gear.setAttribute('aria-haspopup','dialog');gear.setAttribute('aria-expanded','false');document.body.appendChild(gear);
  const overlay=document.createElement('section');overlay.id='gameOptionsOverlay448';overlay.hidden=true;overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','optionsTitle448');
  overlay.innerHTML=
   '<article class="sr69-settings-modal">'
    +'<header class="sr69-folio-head"><div><small>STARDUST · 星仪设置</small><h2 id="optionsTitle448">游戏设置</h2></div>'
    +'<button id="closeOptions448" class="sr69-folio-close" type="button">返回 <kbd>Esc</kbd></button></header>'
    +'<div id="optionsItems448"></div>'
    +'<footer class="sr69-folio-foot"><span><kbd>Q</kbd><kbd>E</kbd> 或顶栏切页</span><span><kbd>W</kbd><kbd>S</kbd> 选择</span><span><kbd>A</kbd><kbd>D</kbd> 调数值</span><span><kbd>K</kbd> 切换</span><span><kbd>Esc</kbd> 返回</span></footer>'
   +'</article>';
  document.body.appendChild(overlay);
  document.getElementById('optionsItems448').appendChild(bar);
  const close=()=>{
   window.stardustOptionsOpen=false;overlay.hidden=true;gear.setAttribute('aria-expanded','false');
   document.body.classList.remove('game-options-open');window.stardustSyncSettings?.();
  };
  window.stardustCloseOptions448=close;
  gear.onclick=()=>{
   if(!menu.classList.contains('hide'))return;
   window.stardustOptionsOpen=true;overlay.hidden=false;gear.setAttribute('aria-expanded','true');
   document.body.classList.add('game-options-open');window.stardustSyncSettings?.();
   document.dispatchEvent(new Event('stardust-touch-sync69'));
   (bar.querySelector('.sr69-spanel:not([hidden]) input, .sr69-spanel:not([hidden]) button')||bar.querySelector('[data-stab]'))?.focus();
  };
  document.getElementById('closeOptions448').onclick=close;
  overlay.addEventListener('click',e=>{if(e.target===overlay&&window.UIManager.top()?.root===overlay)close()});
  window.UIManager.register('gameOptionsOverlay448',{
   priority:35,
   initial:()=>bar.querySelector('.sr69-spanel:not([hidden]) input, .sr69-spanel:not([hidden]) button')||bar.querySelector('[data-stab]'),
   back:close,
   onKey:e=>bar._sr69HandleKey?.(e)
  });
  // 让主菜单 #sheetOptions 也同步享受同一套分页键盘路由
  const sheetOpts=document.getElementById('sheetOptions');
  const menuSettings=document.getElementById('menuSettings');
  if(sheetOpts&&menuSettings){
   setTimeout(()=>{
    window.UIManager.register('sheetOptions',{
     priority:25,
     initial:()=>menuSettings.querySelector('.sr69-spanel:not([hidden]) input, .sr69-spanel:not([hidden]) button')||menuSettings.querySelector('[data-stab]'),
     back:()=>sheetOpts.querySelector('[data-close]')?.click(),
     onKey:e=>menuSettings._sr69HandleKey?.(e)
    });
   },20);
  }
  const sync=()=>{
   const visible=menu.classList.contains('hide')&&!document.body.classList.contains('portrait-paused')&&!document.body.classList.contains('layout-editing');
   gear.hidden=!visible;
   if(!menu.classList.contains('hide')&&window.stardustOptionsOpen)close();
  };
  new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['class']});
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
