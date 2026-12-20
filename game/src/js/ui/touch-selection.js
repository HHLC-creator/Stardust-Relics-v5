
// v4.3.6: suppress native text-selection gestures during gameplay only.
document.addEventListener('selectstart',e=>{if(!document.getElementById('frontEnd').classList.contains('hide'))return;if(!e.target?.closest?.('input,textarea'))e.preventDefault()});
document.addEventListener('contextmenu',e=>{if(document.getElementById('frontEnd').classList.contains('hide')&&!e.target?.closest?.('input,textarea'))e.preventDefault()});
// All layout edits are drafts until Save. Position fractions adapt to viewport size.
function stardustInitTouch(){
 const root=document.getElementById('controls'),menu=document.getElementById('frontEnd');
 const trigger=document.getElementById('visibilityBtn'),panel=document.getElementById('visibilityPanel');
 const nodes=[root.querySelector('.left-pad'),...root.querySelectorAll('.right-pad .btn')];
 const names=['方向操作区','近战','冲刺','跳跃','射击'];
 const storage='stardust4312_touch_layout';let saved=null,draft=null,editing=false,selected=0,drag=null,wasHidden=false;
 let bases=[],lastRects=[],modeBefore='cross';
 const stage=document.createElement('div');stage.id='touchStage449';stage.hidden=true;document.body.appendChild(stage);
 const modeLabel=document.createElement('label');modeLabel.textContent='方向操作 ';
 const modeSelect=document.createElement('select');modeSelect.id='directionMode449';modeSelect.dataset.directionChoice='';modeSelect.innerHTML='<option value="cross">十字按键</option><option value="stick">摇杆轮盘</option>';modeLabel.appendChild(modeSelect);panel.insertBefore(modeLabel,panel.querySelector('label'));modeSelect.value=window.stardustDirectionMode449;modeSelect.onchange=()=>window.stardustSetDirectionMode449(modeSelect.value,true);
 const insetProbe=document.createElement('div');insetProbe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(insetProbe);
 const clone=v=>JSON.parse(JSON.stringify(v));
 try{const v=JSON.parse(localStorage.getItem(storage)||'null');if(v?.version===1&&v.items?.length===5&&v.items.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.s)&&p.s>=.65&&p.s<=1.5&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1))saved=v}catch{}
 const toolbar=document.createElement('section');toolbar.id='touchWorkshop';toolbar.hidden=true;toolbar.setAttribute('role','dialog');toolbar.setAttribute('aria-label','触控布局编辑器');
 toolbar.innerHTML='<div><b>触控布局 · 游戏已暂停</b> <select id="touchSelect" aria-label="选择按键"></select> <label>大小 <input id="touchScale" aria-label="按键大小" type="range" min="65" max="150" value="100"><output id="touchPercent">100%</output></label></div><div><button id="touchDefault">恢复默认</button><button id="touchSave">保存布局</button><button id="touchCancel">取消</button><span id="touchMessage" role="status">拖动方向区或任意动作键；避免重叠后保存。</span></div>';
 document.body.appendChild(toolbar);
 const editorMode=modeSelect.cloneNode(true);editorMode.id='touchDirection449';toolbar.firstElementChild.appendChild(editorMode);editorMode.onchange=()=>window.stardustSetDirectionMode449(editorMode.value);
 editorMode.setAttribute('aria-label','方向操作方式');
 const pick=document.getElementById('touchSelect'),slider=document.getElementById('touchScale'),message=document.getElementById('touchMessage');
 names.forEach((name,i)=>pick.add(new Option(name,String(i))));
 const open=document.createElement('button');open.type='button';open.id='touchWorkshopOpen';open.textContent='触控布局 · 拖动与大小';document.getElementById('menuSettings').appendChild(open);
 // Gather gameplay settings into a wrapping toolbar instead of fixed overlapping rows.
 const gamebar=document.createElement('nav');gamebar.id='gameSettingsBar';gamebar.setAttribute('aria-label','游戏设置');document.body.appendChild(gamebar);
 for(const id of ['returnChapters','visibilityBtn','padSize','combatLayout','stardustKeysOpen','muteBtn','trackBtn'])gamebar.appendChild(document.getElementById(id));
 const menuKeys=document.createElement('button');menuKeys.id='menuKeysOpen';menuKeys.type='button';menuKeys.textContent='电脑键位';open.after(menuKeys);menuKeys.onclick=()=>document.dispatchEvent(new Event('stardust-open-keys'));
 window.stardustSyncSettings=()=>{
  window.stardustSettingsPaused=!!(editing||window.stardustKeyOpen||window.stardustOptionsOpen||!panel.classList.contains('hide'));
  document.dispatchEvent(new Event('stardust-settings-state'));
 };
 function clearInput(){window.dispatchEvent(new Event('blur'));document.dispatchEvent(new Event('stardust-settings-state'))}
 function clean(){root.style.setProperty('--left-dx','0px');root.style.setProperty('--left-dy','0px');root.style.setProperty('--right-dx','0px');root.style.setProperty('--right-dy','0px');nodes.forEach(n=>{for(const p of ['position','left','top','right','bottom','width','height','transform','margin'])n.style.removeProperty(p)});}
 function measure(){document.body.classList.add('layout-measuring');clean();bases=nodes.map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,x:r.left+r.width/2,y:r.top+r.height/2}});document.body.classList.remove('layout-measuring')}
 function defaults(){measure();return {version:1,items:bases.map(r=>({x:r.x/innerWidth,y:r.y/innerHeight,s:1}))}}
 function topEdge(){return editing?toolbar.getBoundingClientRect().bottom+8:Math.max(72,gamebar.getBoundingClientRect().bottom+8)}
 function render(model){
  if(!model)return;lastRects=[];
  const inset=typeof getComputedStyle==='function'?getComputedStyle(insetProbe):{};
  const left=8+(parseFloat(inset.paddingLeft)||0),right=8+(parseFloat(inset.paddingRight)||0),bottom=8+(parseFloat(inset.paddingBottom)||0);
  model.items.forEach((p,i)=>{
   const n=nodes[i],base=bases[i];
   // The wheel keeps its internal CSS proportions when scaled as one unit.
   const fit=Math.min(1,(innerHeight-topEdge()-bottom)/(base.h*p.s),(innerWidth-left-right)/(base.w*p.s));
   const s=p.s*Math.max(.25,fit),w=base.w*s,h=base.h*s;
   const x=Math.max(left,Math.min(innerWidth-w-right,p.x*innerWidth-w/2));
   const y=Math.max(topEdge(),Math.min(innerHeight-h-bottom,p.y*innerHeight-h/2));
   n.style.setProperty('position','fixed','important');n.style.setProperty('left',x+'px','important');n.style.setProperty('top',y+'px','important');n.style.setProperty('right','auto','important');n.style.setProperty('bottom','auto','important');
   n.style.setProperty('width',base.w+'px','important');n.style.setProperty('height',base.h+'px','important');
   n.style.setProperty('transform','scale('+s+')','important');n.style.transformOrigin='top left';n.style.setProperty('margin','0','important');
   lastRects.push({x,y,w,h});
  });
  if(!editing){let collision=false;for(let i=0;i<lastRects.length;i++)for(let j=i+1;j<lastRects.length;j++){const a=lastRects[i],b=lastRects[j];if(a.x<b.x+b.w+4&&a.x+a.w+4>b.x&&a.y<b.y+b.h+4&&a.y+a.h+4>b.y)collision=true}
   if(collision){clean();trigger.title='当前屏幕暂用默认布局；已保存布局保留，请在横屏下编辑。'}else trigger.title='编辑触控位置与大小';
  }
 }
 function choose(i){selected=i;pick.value=String(i);slider.value=Math.round(draft.items[i].s*100);document.getElementById('touchPercent').textContent=slider.value+'%';nodes.forEach((n,j)=>n.classList.toggle('layout-selected',i===j))}
 function start(){if(editing||window.stardustKeyOpen)return;modeBefore=window.stardustDirectionMode449;editorMode.value=modeBefore;stage.hidden=false;wasHidden=!menu.classList.contains('hide');stage.style.background=wasHidden?'linear-gradient(#10274199,#0b263eaa),url("'+window.stardustPreviewSky449+'") center/cover':'linear-gradient(#10274122,#0b263e22)';window.stardustLayoutEditing449=true;document.body.classList.add('layout-editing');editing=true;toolbar.hidden=false;panel.classList.add('hide');root.classList.remove('pad-edit');measure();draft=saved?clone(saved):defaults();render(draft);choose(0);message.textContent='拖动方向区或任意动作键；避免重叠后保存。';window.stardustSyncSettings();clearInput();document.getElementById('touchCancel').focus()}
 function finish(save){
  if(save){
   const overlaps=[];for(let i=0;i<lastRects.length;i++)for(let j=i+1;j<lastRects.length;j++){
    const a=lastRects[i],b=lastRects[j];if(a.x<b.x+b.w+4&&a.x+a.w+4>b.x&&a.y<b.y+b.h+4&&a.y+a.h+4>b.y)overlaps.push(names[i]+' / '+names[j]);
   }
   if(overlaps.length){message.textContent='请分开这些触控区：'+overlaps.join('、');return}
   const candidate=clone(draft);candidate.items.forEach((p,i)=>{const r=lastRects[i];p.x=(r.x+r.w/2)/innerWidth;p.y=(r.y+r.h/2)/innerHeight});
   try{localStorage.setItem(storage,JSON.stringify(candidate));saved=candidate}catch{message.textContent='浏览器不允许保存；可继续调整，或取消返回。';return}
  }
  if(save)window.stardustSetDirectionMode449(window.stardustDirectionMode449,true);else window.stardustSetDirectionMode449(modeBefore);
  window.stardustLayoutEditing449=false;stage.hidden=true;editing=false;drag=null;toolbar.hidden=true;document.body.classList.remove('layout-editing');nodes.forEach(n=>n.classList.remove('layout-selected'));clean();measure();if(saved)render(saved);window.stardustSyncSettings();clearInput();(wasHidden?open:trigger).focus();
 }
 open.onclick=start;document.getElementById('editPad').onclick=start;
 document.getElementById('touchSave').onclick=()=>finish(true);document.getElementById('touchCancel').onclick=()=>finish(false);
 document.getElementById('touchDefault').onclick=()=>{draft=defaults();render(draft);choose(0);message.textContent='已恢复默认预览，点击保存后生效。'};
 pick.onchange=()=>choose(Number(pick.value));
 slider.oninput=()=>{draft.items[selected].s=Number(slider.value)/100;document.getElementById('touchPercent').textContent=slider.value+'%';render(draft)};
 // Capture before old button handlers: no attacks, jumps, mode switches or slides during editing.
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','click'])root.addEventListener(type,e=>{
  if(!editing){if(window.stardustSettingsPaused){e.preventDefault();e.stopImmediatePropagation()}return}
  e.preventDefault();e.stopImmediatePropagation();
  const i=nodes.findIndex(n=>n===e.target||n.contains(e.target));
  if(type==='pointerdown'&&i>=0&&!drag){choose(i);const r=lastRects[i];drag={id:e.pointerId,i,dx:e.clientX-r.x-r.w/2,dy:e.clientY-r.y-r.h/2,previous:clone(draft.items[i])};root.setPointerCapture(e.pointerId)}
  else if(type==='pointermove'&&drag?.id===e.pointerId){const p=draft.items[drag.i];p.x=(e.clientX-drag.dx)/innerWidth;p.y=(e.clientY-drag.dy)/innerHeight;render(draft)}
  else if(['pointerup','pointercancel','lostpointercapture'].includes(type)&&drag?.id===e.pointerId){if(type==='pointercancel'){draft.items[drag.i]=drag.previous;render(draft)}drag=null;}
 },true);
 window.addEventListener('keydown',e=>{if(!editing)return;if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish(false)}else if(!e.target.closest('#touchWorkshop')){e.preventDefault();e.stopImmediatePropagation()}},true);
 // Existing alpha/camera preferences keep their storage key, while legacy pixel offsets retire.
 let cfg={alpha:.24,safe:true};try{Object.assign(cfg,JSON.parse(localStorage.getItem('stardust-v434-visibility')||'{}'))}catch{}
 const alpha=document.getElementById('alphaRange'),safe=document.getElementById('safeCamera');
 function appearance(){cfg.alpha=Math.max(.08,Math.min(.8,Number(cfg.alpha)||.24));root.style.setProperty('--pad-alpha',cfg.alpha);alpha.value=cfg.alpha;document.getElementById('alphaText').textContent=Math.round(cfg.alpha*100)+'%';safe.checked=cfg.safe!==false;window.stardustSafeCamera=safe.checked;try{localStorage.setItem('stardust-v434-visibility',JSON.stringify({...cfg,left:[0,0],right:[0,0]}))}catch{}}
 alpha.oninput=()=>{cfg.alpha=Number(alpha.value);appearance()};safe.onchange=()=>{cfg.safe=safe.checked;appearance()};appearance();
 trigger.textContent='✥ 触控设置';trigger.onclick=()=>{panel.classList.toggle('hide');panel.style.setProperty('top',Math.max(70,gamebar.getBoundingClientRect().bottom+8)+'px','important');window.stardustSyncSettings()};
 document.getElementById('closeVisibility').onclick=()=>{panel.classList.add('hide');window.stardustSyncSettings();trigger.focus()};
 document.getElementById('resetPad').onclick=()=>{cfg={alpha:.24,safe:true};appearance();start();draft=defaults();render(draft);choose(0)};
 panel.querySelector('strong').textContent='触控设置 · v4.6.0 开发预览20';panel.lastElementChild.textContent='布局编辑时游戏暂停。调整后需保存；取消保留原布局。';document.getElementById('editPad').textContent='编辑位置与大小';
 new MutationObserver(()=>{trigger.classList.toggle('hide',document.getElementById('padSize').classList.contains('hide'));if(!menu.classList.contains('hide')){panel.classList.add('hide');if(!editing)window.stardustSyncSettings()}if(saved&&!editing){measure();render(saved)}}).observe(document.getElementById('padSize'),{attributes:true,attributeFilter:['class']});
 document.getElementById('padSize').addEventListener('click',()=>{if(saved){measure();render(saved)}});
 function reflow(){if(editing){drag=null;measure();render(draft)}else if(saved){measure();render(saved)}}
 window.addEventListener('resize',reflow);window.visualViewport?.addEventListener('resize',reflow);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput()});
 // Prevent page scrolling from turning into game input while a settings panel is open.
 window.addEventListener('keydown',e=>{if(window.stardustOptionsOpen&&e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();window.stardustCloseOptions448?.()}},true);
window.addEventListener('keydown',e=>{if(!window.stardustSettingsPaused)return;if(e.target.closest('#stardustKeyPanel,#touchWorkshop,#visibilityPanel,#gameOptionsOverlay448'))return;e.preventDefault();e.stopImmediatePropagation()},true);
 measure();if(saved)render(saved);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',stardustInitTouch,{once:true});
else stardustInitTouch();

