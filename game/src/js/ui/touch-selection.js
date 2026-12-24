// v5.10.0 预览69：全屏星夜实景触控布局工坊（彻底移除浏览器原生蓝下拉与系统滑条，改悬浮玻璃胶囊+分段切换+星光滑杆）
document.addEventListener('selectstart',e=>{if(!document.getElementById('frontEnd').classList.contains('hide'))return;if(!e.target?.closest?.('input,textarea'))e.preventDefault()});
document.addEventListener('contextmenu',e=>{if(document.getElementById('frontEnd').classList.contains('hide')&&!e.target?.closest?.('input,textarea'))e.preventDefault()});

function stardustInitTouch(){
 const root=document.getElementById('controls'),menu=document.getElementById('frontEnd');
 const trigger=document.getElementById('visibilityBtn'),panel=document.getElementById('visibilityPanel');
 const nodes=[root.querySelector('.left-pad'),...root.querySelectorAll('.right-pad > button')];
 const names=['方向区','近战','冲刺','跳跃','射击','星纹','星技 I','星技 II'];
 const storage='stardust4312_touch_layout';let saved=null,draft=null,editing=false,selected=0,drag=null;
 let bases=[],lastRects=[],panelBefore=null,layoutBefore=null;

 const stage=document.createElement('div');stage.id='touchStage449';stage.hidden=true;
 stage.innerHTML='<div class="sr69-touch-guides" aria-hidden="true"><span></span></div>';
 document.body.appendChild(stage);

 const insetProbe=document.createElement('div');
 insetProbe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
 document.body.appendChild(insetProbe);
 const clone=v=>JSON.parse(JSON.stringify(v));
 try{
  const v=JSON.parse(localStorage.getItem(storage)||'null');
  if(Array.isArray(v?.items)&&((v.version===1&&v.items.length===5)||(v.version===2&&v.items.length===nodes.length))&&
     v.items.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.s)&&p.s>=.65&&p.s<=1.5&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1))saved=v;
 }catch{}

 // 居中悬浮星夜磨砂玻璃胶囊工具条（零浏览器原生下拉/系统蓝条）
 const toolbar=document.createElement('section');toolbar.id='touchWorkshop';toolbar.hidden=true;
 toolbar.setAttribute('role','dialog');toolbar.setAttribute('aria-label','触控布局工坊');
 toolbar.innerHTML=
  '<div class="sr69-touch-capsule">'
   +'<div class="sr69-touch-row sr69-touch-top">'
    +'<span class="sr69-touch-title">✦ 触控布局工坊</span>'
    +'<div class="sr69-touch-targets" id="touchTargets69" role="radiogroup" aria-label="选择要调整的虚拟按键">'
     +names.map((name,i)=>'<button type="button" data-touch-idx="'+i+'" aria-pressed="'+(i===0?'true':'false')+'">'+name+'</button>').join('')
    +'</div>'
    +'<div class="sr69-seg sr69-touch-dir" id="touchDirSeg69" role="group" aria-label="方向操作方式">'
     +'<button type="button" data-touch-dir="cross">十字按键</button>'
     +'<button type="button" data-touch-dir="stick">摇杆轮盘</button>'
    +'</div>'
   +'</div>'
   +'<div class="sr69-touch-row sr69-touch-bottom">'
    +'<label class="sr69-touch-scale-lbl"><span>缩放</span><input id="touchScale" class="sr69-range" aria-label="按键大小" type="range" min="65" max="150" step="1" value="100"><output id="touchPercent" class="sr69-range-val">100%</output></label>'
    +'<span id="touchMessage" role="status">点选或拖动下方任意按键；避免重叠后保存。</span>'
    +'<div class="sr69-touch-btns">'
     +'<button id="touchDefault" type="button" class="sr69-ghost-btn">恢复默认</button>'
     +'<button id="touchCancel" type="button" class="sr69-ghost-btn">取消</button>'
     +'<button id="touchSave" type="button" class="sr69-primary-btn">保存布局</button>'
    +'</div>'
   +'</div>'
  +'</div>';
 document.body.appendChild(toolbar);

 const targetBtns=[...toolbar.querySelectorAll('[data-touch-idx]')];
 const dirBtns=[...toolbar.querySelectorAll('[data-touch-dir]')];
 const slider=document.getElementById('touchScale'),percentOut=document.getElementById('touchPercent'),message=document.getElementById('touchMessage');
 const paintSlider=v=>{
  const pct=((Number(v)-65)/(150-65))*100;
  slider.style.setProperty('--val',pct.toFixed(1)+'%');
  percentOut.textContent=Math.round(Number(v))+'%';
 };
 const syncDirBtns=()=>{
  const mode=window.stardustDirectionMode449==='stick'?'stick':'cross';
  for(const b of dirBtns){
   const on=b.dataset.touchDir===mode;
   b.classList.toggle('is-active',on);
   b.setAttribute('aria-pressed',String(on));
  }
 };
 for(const b of dirBtns)b.onclick=()=>{window.stardustSetDirectionMode449(b.dataset.touchDir);syncDirBtns()};

 // 将旧设置节点收归到统一设置容器的隐藏托管层中，再挂载统一大画幅分页设置中心
 const gamebar=document.createElement('nav');gamebar.id='gameSettingsBar';gamebar.setAttribute('aria-label','游戏设置');document.body.appendChild(gamebar);
 for(const id of ['returnChapters','visibilityBtn','padSize','combatLayout','stardustKeysOpen']){
  const el=document.getElementById(id);if(el)gamebar.appendChild(el);
 }
 mountDeviceSettings69(gamebar);
 mountDeviceSettings69(document.getElementById('menuSettings'));

 window.stardustSyncSettings=()=>{
  window.stardustSettingsPaused=!!(editing||window.stardustKeyOpen||window.stardustOptionsOpen||!panel.classList.contains('hide'));
  document.dispatchEvent(new Event('stardust-settings-state'));
 };
 function clearInput(){window.dispatchEvent(new Event('blur'));document.dispatchEvent(new Event('stardust-settings-state'))}
 function clean(){
  root.style.setProperty('--left-dx','0px');root.style.setProperty('--left-dy','0px');
  root.style.setProperty('--right-dx','0px');root.style.setProperty('--right-dy','0px');
  nodes.forEach(n=>{for(const p of ['position','left','top','right','bottom','width','height','transform','transform-origin','margin'])n.style.removeProperty(p)});
 }
 function measure(){
  document.body.classList.add('layout-measuring');clean();
  bases=nodes.map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,x:r.left+r.width/2,y:r.top+r.height/2}});
  document.body.classList.remove('layout-measuring');
 }
 function defaults(){measure();return {version:2,items:bases.map(r=>({x:r.x/innerWidth,y:r.y/innerHeight,s:1}))}}
 function topEdge(){return editing?Math.max(96,toolbar.querySelector('.sr69-touch-capsule').getBoundingClientRect().bottom+12):72}
 function overlap(a,b){return a.x<b.x+b.w+4&&a.x+a.w+4>b.x&&a.y<b.y+b.h+4&&a.y+a.h+4>b.y}
 function render(model){
  if(!model)return;lastRects=[];
  const inset=typeof getComputedStyle==='function'?getComputedStyle(insetProbe):{};
  const left=10+(parseFloat(inset.paddingLeft)||0),right=10+(parseFloat(inset.paddingRight)||0),bottom=10+(parseFloat(inset.paddingBottom)||0);
  const top=topEdge();
  nodes.forEach((n,i)=>{
   const base=bases[i];
   // 旧版五键布局保留原位。只为新增的按键寻找空位，主动保存时才升级存储。
   let p=model.items[i];
   if(!p){
    const {w,h}=base,r={x:base.x-w/2,y:base.y-h/2,w,h};
    if(lastRects.some(b=>overlap(r,b))){
     search:for(let x=innerWidth-right-w;x>=left;x-=w+6)for(let y=innerHeight-bottom-h;y>=top;y-=h+6){
      if(!lastRects.some(b=>overlap({x,y,w,h},b))){r.x=x;r.y=y;break search}
     }
    }
    p={x:(r.x+w/2)/innerWidth,y:(r.y+h/2)/innerHeight,s:1};
    if(editing)model.items[i]=p;
   }
   const fit=Math.min(1,(innerHeight-top-bottom)/(base.h*p.s),(innerWidth-left-right)/(base.w*p.s));
   const s=p.s*Math.max(.25,fit),w=base.w*s,h=base.h*s;
   const x=Math.max(left,Math.min(innerWidth-w-right,p.x*innerWidth-w/2));
   const y=Math.max(top,Math.min(innerHeight-h-bottom,p.y*innerHeight-h/2));
   n.style.setProperty('position','fixed','important');n.style.setProperty('left',x+'px','important');n.style.setProperty('top',y+'px','important');
   n.style.setProperty('right','auto','important');n.style.setProperty('bottom','auto','important');
   n.style.setProperty('width',base.w+'px','important');n.style.setProperty('height',base.h+'px','important');
   n.style.setProperty('transform','scale('+s+')','important');n.style.transformOrigin='top left';n.style.setProperty('margin','0','important');
   lastRects.push({x,y,w,h});
  });
  if(!editing){
   let collision=false;
   for(let i=0;i<lastRects.length;i++)for(let j=i+1;j<lastRects.length;j++){
    const a=lastRects[i],b=lastRects[j];
    if(overlap(a,b))collision=true;
   }
   if(collision){clean();trigger.title='当前屏幕暂用默认布局；已保存布局保留，请在横屏下编辑。'}
   else trigger.title='编辑触控位置与大小';
  }
 }
 function choose(i){
  selected=i;
  for(const b of targetBtns){
   const on=Number(b.dataset.touchIdx)===i;
   b.classList.toggle('is-active',on);
   b.setAttribute('aria-pressed',String(on));
  }
  const pct=Math.round(draft.items[i].s*100);
  slider.value=String(pct);paintSlider(pct);
  nodes.forEach((n,j)=>n.classList.toggle('layout-selected',i===j));
 }
 for(const b of targetBtns)b.onclick=()=>choose(Number(b.dataset.touchIdx));

 function start(){
  if(editing||window.stardustKeyOpen)return;
  layoutBefore=snapshot();syncDirBtns();stage.hidden=false;
  stage.style.background=!menu.classList.contains('hide')
   ?'linear-gradient(rgba(8,16,32,.72),rgba(5,11,24,.82)),url("'+window.stardustPreviewSky449+'") center/cover'
   :'radial-gradient(ellipse at 50% 45%, rgba(10,20,38,.36), rgba(4,9,18,.68))';
  window.stardustLayoutEditing449=true;document.body.classList.add('layout-editing');
  editing=true;toolbar.hidden=false;root.classList.remove('pad-edit');
  if(saved){measure();draft=clone(saved)}else draft=defaults();
  render(draft);choose(0);
  message.textContent='拖动方向区或任意按键；避免重叠后保存。';
  window.stardustSyncSettings();clearInput();
 }
 function finish(save){
  if(save){
   const overlaps=[];
   for(let i=0;i<lastRects.length;i++)for(let j=i+1;j<lastRects.length;j++){
    const a=lastRects[i],b=lastRects[j];
    if(overlap(a,b))overlaps.push(names[i]+' / '+names[j]);
   }
   if(overlaps.length){message.textContent='请分开这些触控区：'+overlaps.join('、');return}
   const candidate=clone(draft);
   candidate.version=2;
   candidate.items.forEach((p,i)=>{const r=lastRects[i];p.x=(r.x+r.w/2)/innerWidth;p.y=(r.y+r.h/2)/innerHeight});
   try{localStorage.setItem(storage,JSON.stringify(candidate));saved=candidate}
   catch{message.textContent='浏览器不允许保存；可继续调整，或取消返回。';return}
  }
  if(save)commitPreferences();else restore(layoutBefore);
  window.stardustLayoutEditing449=false;stage.hidden=true;editing=false;drag=null;draft=null;layoutBefore=null;
  toolbar.hidden=true;document.body.classList.remove('layout-editing');nodes.forEach(n=>n.classList.remove('layout-selected'));
  measure();if(saved)render(saved);window.stardustSyncSettings();clearInput();
  document.dispatchEvent(new Event('stardust-touch-sync69'));
 }
 document.getElementById('editPad').onclick=start;
 document.getElementById('touchSave').onclick=()=>finish(true);
 document.getElementById('touchCancel').onclick=()=>finish(false);
 document.getElementById('touchDefault').onclick=()=>{draft=defaults();render(draft);choose(0);message.textContent='已恢复默认预览，点击保存后生效。'};
 slider.oninput=()=>{draft.items[selected].s=Number(slider.value)/100;paintSlider(slider.value);render(draft)};

 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','click'])root.addEventListener(type,e=>{
  if(!editing){if(window.stardustSettingsPaused){e.preventDefault();e.stopImmediatePropagation()}return}
  e.preventDefault();e.stopImmediatePropagation();
  const i=nodes.findIndex(n=>n===e.target||n.contains(e.target));
  if(type==='pointerdown'&&i>=0&&!drag){choose(i);const r=lastRects[i];drag={id:e.pointerId,i,dx:e.clientX-r.x-r.w/2,dy:e.clientY-r.y-r.h/2,previous:clone(draft.items[i])};root.setPointerCapture(e.pointerId)}
  else if(type==='pointermove'&&drag?.id===e.pointerId){const p=draft.items[drag.i];p.x=(e.clientX-drag.dx)/innerWidth;p.y=(e.clientY-drag.dy)/innerHeight;render(draft)}
  else if(['pointerup','pointercancel','lostpointercapture'].includes(type)&&drag?.id===e.pointerId){if(type==='pointercancel'){draft.items[drag.i]=drag.previous;render(draft)}drag=null;}
 },true);

 window.UIManager.register('touchWorkshop',{
  priority:55,visible:()=>editing,back:()=>finish(false),
  initial:()=>document.getElementById('touchSave')
 });

 // 透明度与智能镜头避让偏好（兼容原存储键，同步桥接至统一设置中心「触控」页签）
 let cfg={alpha:.24,safe:true};
 try{Object.assign(cfg,JSON.parse(localStorage.getItem('stardust-v434-visibility')||'{}'))}catch{}
 const alpha=document.getElementById('alphaRange'),safe=document.getElementById('safeCamera');
 function appearance(){
  cfg.alpha=Math.max(.08,Math.min(.8,Number(cfg.alpha)||.24));
  root.style.setProperty('--pad-alpha',cfg.alpha);
  if(alpha)alpha.value=cfg.alpha;
  const at=document.getElementById('alphaText');if(at)at.textContent=Math.round(cfg.alpha*100)+'%';
  if(safe)safe.checked=cfg.safe!==false;
  window.stardustSafeCamera=cfg.safe!==false;
 }
 function snapshot(){return {cfg:{...cfg},mode:window.stardustDirectionMode449}}
 function restore(state){if(!state)return;cfg=state.cfg;appearance();window.stardustSetDirectionMode449(state.mode)}
 function commitPreferences(){
  window.stardustSetDirectionMode449(window.stardustDirectionMode449,true);
  try{localStorage.setItem('stardust-v434-visibility',JSON.stringify({...cfg,left:[0,0],right:[0,0]}))}catch{}
  if(panelBefore)panelBefore=snapshot();
 }
 if(alpha)alpha.oninput=()=>{cfg.alpha=Number(alpha.value);appearance()};
 if(safe)safe.onchange=()=>{cfg.safe=safe.checked;appearance()};
 appearance();

 window.stardustTouchBridge69={
  get:()=>({alpha:cfg.alpha,safe:cfg.safe!==false,mode:window.stardustDirectionMode449}),
  setAlpha:v=>{cfg.alpha=Math.max(.08,Math.min(.8,Number(v)||.24));appearance();commitPreferences()},
  toggleSafe:()=>{cfg.safe=!(cfg.safe!==false);appearance();commitPreferences()},
  openWorkshop:()=>start(),
  resetAll:()=>{
   start();cfg={alpha:.24,safe:true};appearance();window.stardustSetDirectionMode449('cross');syncDirBtns();
   document.getElementById('touchDefault').click();
   message.textContent='已预览默认布局、方向、透明度和镜头设置。取消可还原。';
  }
 };

 function closePanel(save){
  if(save)commitPreferences();else restore(panelBefore);
  panelBefore=null;panel.classList.add('hide');window.stardustSyncSettings();
  document.dispatchEvent(new Event('stardust-touch-sync69'));
 }
 trigger.onclick=()=>{panelBefore=snapshot();panel.classList.remove('hide');window.stardustSyncSettings();clearInput()};
 document.getElementById('closeVisibility').onclick=()=>closePanel(true);
 document.getElementById('cancelVisibility').onclick=()=>closePanel(false);
 document.getElementById('resetPad').onclick=()=>window.stardustTouchBridge69.resetAll();
 window.UIManager.register('visibilityPanel',{
  priority:50,visible:()=>!panel.classList.contains('hide'),back:()=>closePanel(false),
  initial:()=>document.getElementById('editPad')
 });

 new MutationObserver(()=>{
  trigger.classList.toggle('hide',document.getElementById('padSize').classList.contains('hide'));
  if(!menu.classList.contains('hide')){panel.classList.add('hide');if(!editing)window.stardustSyncSettings()}
  if(saved&&!editing){measure();render(saved)}
 }).observe(document.getElementById('padSize'),{attributes:true,attributeFilter:['class']});
 document.getElementById('padSize').addEventListener('click',()=>{if(saved){measure();render(saved)}});
 function reflow(){if(editing){drag=null;measure();render(draft)}else if(saved){measure();render(saved)}}
 window.addEventListener('resize',reflow);window.visualViewport?.addEventListener('resize',reflow);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput()});
 measure();if(saved)render(saved);
 document.dispatchEvent(new Event('stardust-touch-sync69'));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',stardustInitTouch,{once:true});
else stardustInitTouch();
