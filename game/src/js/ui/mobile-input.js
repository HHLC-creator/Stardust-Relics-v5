// v4.6.0 preview05: native touch actions, compact phone HUD and high-density canvas.
// Keep the original nodes/data-key identities so saved layouts and the editor still work.
const mobile05Pointers=new Map();
let mobile05MoreOpen=false,mobile05Mounted=false,mobile05Quality=settings69.get().mobileQuality;
settings69.subscribe((next,prev)=>{
 if(next.mobileQuality===prev.mobileQuality)return;
 mobile05Quality=next.mobileQuality;
 resize();
 if(playing&&player)draw();
 mobile05Sync();
});
function mobile05IsPhone(){return matchMedia('(pointer: coarse)').matches||(navigator.maxTouchPoints>0&&innerWidth<=1100)}
function mobile05CanAct(){return playing&&!portraitPaused&&!window.stardustSettingsPaused&&!moonJournalOpen&&!forestJournalOpen&&!tutorialOpen455&&!window.stardustLayoutEditing449&&!bagOpen459&&!moonDeath&&!won}
function mobile05Clear(){
 mobile05Pointers.clear();touch.attack=false;touch.ranged=false;touchAttackQueued=false;attackBufferTouch=false;attackBufferTime=0;resetAimVisual();
 for(const b of document.querySelectorAll('#controls .btn-attack,#controls .btn-shoot'))b.classList.remove('on');
}
// Free shots and melee can be held independently, including during a skill tap.
function mobile05Pointer(e){
 const b=e.target.closest?.('#controls .btn-attack,#controls .btn-shoot')||mobile05Pointers.get(e.pointerId)?.node;
 if(!b||window.stardustLayoutEditing449)return;
 const action=b.classList.contains('btn-shoot')?'ranged':'attack';
 if(e.type==='pointerdown'){
  e.preventDefault();e.stopImmediatePropagation();if(!mobile05CanAct())return;
  mobile05Pointers.set(e.pointerId,{action,node:b});b.setPointerCapture(e.pointerId);b.classList.add('on');
  touch[action]=true;just[action]=true;
  if(action==='attack'){attackBufferTime=Math.max(attackBufferTime,.16);attackBufferTouch=false;attackAngle=aimFromInput();}
 }else if(mobile05Pointers.has(e.pointerId)){
  e.preventDefault();e.stopImmediatePropagation();mobile05Pointers.delete(e.pointerId);
  touch[action]=[...mobile05Pointers.values()].some(p=>p.action===action);if(!touch[action])b.classList.remove('on');
  if(action==='attack'&&!touch.attack){attackBufferTime=0;attackBufferTouch=false;touchAttackQueued=false;resetAimVisual();}
 }
}
for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,mobile05Pointer,{capture:true,passive:false});
addEventListener('blur',mobile05Clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)mobile05Clear()});
const mobile05ResetBefore=resetButtons;
resetButtons=function(){mobile05Clear();mobile05ResetBefore()};

const mobile05ResizeBefore=resize;
removeEventListener('resize',mobile05ResizeBefore);
resize=function(){
 if(!mobile05IsPhone()){mobile05ResizeBefore();return;}
 W=innerWidth;H=innerHeight;const limit=mobile05Quality==='battery'?1.5:2.5,budget=mobile05Quality==='battery'?3300000:6500000;
 const dpr=Math.min(devicePixelRatio||1,limit,Math.sqrt(budget/Math.max(1,W*H)));
 c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 // v5.27.2 手机专属视野比例：按 555p 基准放大约 30%，告别小人米粒感，0 影响 PC 桌面端。
 scale=Math.max(.38,Math.min(W/920,H/555));
};
addEventListener('resize',()=>{resize();mobile05Sync()});addEventListener('orientationchange',()=>resetButtons());

// 按固定顺序追加，供工坊在首次测量时一并取到。点按不写入连射或方向状态。
function touchButton72(id,mark,label,act){
 const b=document.createElement('button');
 b.type='button';b.id=id;b.className='touch-special72';b.hidden=true;
 b.innerHTML='<span>'+mark+'</span><span>'+label+'</span>';
 b.onpointerdown=e=>{e.preventDefault();act()};
 document.querySelector('#controls .right-pad').appendChild(b);
 return b;
}
const touchCrest72=touchButton72('touchCrest72','✧','星纹',()=>fireCrest72());
const touchArts72=['Ⅰ','Ⅱ'].map((mark,i)=>touchButton72('touchArt'+(i+1)+'72',mark,'星技',()=>castArt72(i)));
function syncTouchSkills72(live){
 const hideCrest=!live||!equippedCrest72();
 if(touchCrest72.hidden!==hideCrest)touchCrest72.hidden=hideCrest;
 touchCrest72.classList.toggle('is-ready',live&&g30En>=1);
 touchArts72.forEach((b,i)=>{
  const id=G30.artSlots[i],art=STAR_ARTS_REG[id];
  const hide=!live||!art;
  if(b.hidden!==hide)b.hidden=hide;
  const name=art?art.shortName:'星技';
  if(b.lastChild.textContent!==name)b.lastChild.textContent=name;
  b.classList.toggle('is-ready',!!art&&g30En>=art.cost&&artCooldown72(id)<=0);
 });
}

function mobile05CloseMore(){
 if(!mobile05MoreOpen)return;mobile05MoreOpen=false;document.body.classList.remove('mobile-more05');const p=document.getElementById('mobileMore05');if(p)p.hidden=true;
 window.stardustSyncSettings?.();resetButtons();if(playing&&!portraitPaused&&!tutorialOpen455)resumeMusicAtPosition();
}
function mobile05Map(){mobile05CloseMore();resetButtons();map37Open()}
function mobile05OpenMore(){
 if(!mobile05CanAct())return;mobile05MoreOpen=true;document.body.classList.add('mobile-more05');document.getElementById('mobileMore05').hidden=false;
 resetButtons();window.stardustSyncSettings?.();stopBgm();document.getElementById('mobileMoreClose05').focus();mobile05Sync();
}
function mobile05Sync(){
 if(!mobile05Mounted)return;const phone=mobile05IsPhone();document.body.classList.toggle('mobile-ui05',phone);
 const live=phone&&playing&&!portraitPaused&&!moonDeath&&!won&&!moonJournalOpen&&!forestJournalOpen&&!tutorialOpen455&&!window.stardustSettingsPaused;
 syncTouchSkills72(live);
 document.getElementById('mobileQuick05').hidden=!live;
 if(!live)document.getElementById('mobileNotice05').hidden=true;
 if(!phone||!playing||portraitPaused||moonJournalOpen||forestJournalOpen||tutorialOpen455){if(mobile05MoreOpen)mobile05CloseMore();}
 const heal=document.getElementById('mobileHeal05');heal.hidden=!live||level>3;
 if(phone&&playing){
  const area=level===4&&M55?.roomId93==='sanctuary'?M94_WINGS[mirrorWing94(player.x)]:level===2&&typeof forgeRoomAt460==='function'?forgeRoomAt460(player.x+14,player.y+player.h).name:['月影遗迹','幽蓝深林','烬星熔城','风下长街','镜海回廊'][level]||'星屑遗迹'; 
  const stats=document.getElementById('mobileStats05'),caption='✦ '+score+'/'+total+' · '+area;
  if(stats.textContent!==caption)stats.textContent=caption;
  const notice=level===2&&typeof forgeNotice460!=='undefined'?(time<forgeUntil460?forgeNotice460:''):level===1?(forestNotice.classList.contains('shown')?forestNotice.textContent:''):(level===0&&moonToast.classList.contains('shown')?moonToast.textContent:'');
  // 一处播报，交互按钮单独留在下方。短时事件优先于区域名。
  const banner=document.getElementById('mobileNotice05');
  const toast=document.querySelector('#srToast21.on');
  const mirrorNote=level===4&&mirrorNoticeEl55.style.opacity==='1'?mirrorNoticeEl55.textContent:'';
  const region=document.querySelector('#area37.on b');
  const wing=level===4&&M55?.zoneBanner?.t>0?M55.zoneBanner.name:'';
  const reward=document.querySelector('#g30banner.on b');
  const summary=toast?.textContent||reward?.textContent||mirrorNote||notice||wing||region?.textContent||'';
  if(banner.textContent!==summary)banner.textContent=summary;
  banner.hidden=!live||srPaused21||mobile05MoreOpen||!summary;
  if(!heal.hidden)flaskButton452(heal,supplyState452(journey452()));
  document.getElementById('mobileQuality05').textContent='画质：'+(mobile05Quality==='clear'?'清晰':'省电');
  for(const id of ['forestAction','forgeAction460']){const b=document.getElementById(id);if(b&&/·\s*R\s*$/.test(b.textContent))b.textContent=b.textContent.replace(/\s*[·•]\s*R\s*$/,' · '+actionLabel97('interact'));}
  document.getElementById('mobileDirection05').textContent='方向：'+(window.stardustDirectionMode449==='stick'?'摇杆轮盘':'十字按键');
 }
}
function mobile05Mount(){
 if(mobile05Mounted)return;mobile05Mounted=true;
 const icons={attack:'<path d="M6 23L22 7M16 7h6v6M5 19l5 5M4 25l4-4"/>',shoot:'<path d="M6 5q19 11 0 22M7 6v20M4 16h24M22 11l6 5-6 5"/>',jump:'<path d="M8 25V15l8-8 8 8v10M16 7v17"/>',dash:'<path d="M5 10h11M3 16h12M6 22h10M17 8l10 8-10 8M26 16H13"/>'};
 for(const b of document.querySelectorAll('#controls .right-pad .btn')){const a=b.dataset.key,label={attack:'挥剑',shoot:'远射',jump:'跳跃',dash:'冲刺'}[a];b.setAttribute('aria-label',label);b.querySelector('.key-label').textContent=label;
  const icon=document.createElement('span');icon.className='mobile-icon05';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+icons[a]+'</svg>';b.appendChild(icon);
 }
 const quick=document.createElement('nav');quick.id='mobileQuick05';quick.hidden=true;quick.setAttribute('aria-label','手机快捷工具');quick.innerHTML='<span id="mobileStats05"></span><button id="mobileMap05" aria-label="打开区域地图">地图</button><button id="mobileMoreOpen05" aria-label="打开行囊和其他工具">工具</button>';document.body.appendChild(quick);
 document.getElementById('side37').prepend(document.getElementById('mobileStats05'));
 const notice=document.createElement('div');notice.id='mobileNotice05';notice.hidden=true;notice.setAttribute('role','status');document.body.appendChild(notice);
 const heal=document.createElement('button');heal.id='mobileHeal05';heal.hidden=true;heal.type='button';heal.onclick=useFlask452;document.body.appendChild(heal);
 const more=document.createElement('section');more.id='mobileMore05';more.hidden=true;more.setAttribute('role','dialog');more.setAttribute('aria-modal','true');more.setAttribute('aria-label','手机探索工具');more.innerHTML='<article><header><b>探索工具</b><button id="mobileMoreClose05" aria-label="返回游戏">返回 ×</button></header><div class="mobile-tools05"><button id="mobileBag05">行囊与装备</button><button id="mobileHelp05">操作说明</button><button id="mobileLayout05">调整触控布局</button><button id="mobileDirection05">方向操作</button><button id="mobileQuality05">画质</button><button id="mobileSettings05">游戏设置</button></div><small>按住远射连发免费星弹。点按星纹消耗 1 格星能，星技 I / II 随装备显示。</small></article>';document.body.appendChild(more);
 document.getElementById('mobileMap05').onclick=mobile05Map;document.getElementById('mobileMoreOpen05').onclick=mobile05OpenMore;document.getElementById('mobileMoreClose05').onclick=mobile05CloseMore;
 document.getElementById('mobileBag05').onclick=()=>{mobile05CloseMore();openBag459()};
 document.getElementById('mobileHelp05').onclick=()=>{mobile05CloseMore();openLesson455()};
 document.getElementById('mobileLayout05').onclick=()=>{mobile05CloseMore();window.stardustTouchBridge69.openWorkshop()};
 document.getElementById('mobileSettings05').onclick=()=>{mobile05CloseMore();document.getElementById('gameOptions448').click()};
 document.getElementById('mobileDirection05').onclick=()=>{window.stardustSetDirectionMode449(window.stardustDirectionMode449==='stick'?'cross':'stick',true);mobile05Sync()};
 document.getElementById('mobileQuality05').onclick=()=>settings69.set({mobileQuality:mobile05Quality==='clear'?'battery':'clear'});
 more.onclick=e=>{if(e.target===more)mobile05CloseMore()};
 const beforeSync=window.stardustSyncSettings;window.stardustSyncSettings=function(){beforeSync?.();if(mobile05MoreOpen){window.stardustSettingsPaused=true;document.dispatchEvent(new Event('stardust-settings-state'));}};
 const beforeHud=supplyHud452;supplyHud452=function(){beforeHud();mobile05Sync()};
 const beforeUpdate=update;update=function(dt){const result=beforeUpdate(dt);mobile05Sync();return result;};
 const style=document.createElement('style');style.id='mobile-style05';style.textContent=`
 .mobile-icon05{display:none}#mobileQuick05[hidden],#mobileHeal05[hidden],#mobileMore05[hidden],#mobileNotice05[hidden]{display:none!important}
 #mobileQuick05,#mobileHeal05,#mobileMore05,#mobileNotice05{display:none}
 body.mobile-ui05 #mobileQuick05{display:block;position:fixed;inset:0;z-index:24;pointer-events:none}
 body.mobile-ui05 #mobileQuick05 button,body.mobile-ui05 #mobileHeal05{pointer-events:auto;border:1px solid #90c7c476;border-radius:9px;background:#12303cce;color:#def4ec;font:600 11px system-ui;touch-action:manipulation}
 #mobileStats05{position:absolute;left:42%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);max-width:38vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#e3efea;font:600 11px system-ui;text-shadow:0 1px 3px #000}
 #mobileMap05,#mobileMoreOpen05{position:absolute;top:max(6px,env(safe-area-inset-top));width:39px;height:31px;padding:0}
 #mobileMap05{right:calc(102px + env(safe-area-inset-right))}#mobileMoreOpen05{right:calc(56px + env(safe-area-inset-right))}
 body.mobile-ui05 #gameOptions448{display:none!important;right:max(8px,env(safe-area-inset-right))!important;top:max(6px,env(safe-area-inset-top))!important;min-width:47px!important;width:47px!important;height:31px!important;min-height:31px!important;padding:0!important;font:600 11px system-ui!important;border-radius:9px!important}
 body.mobile-ui05 #gameFullscreen{right:max(8px,env(safe-area-inset-right))!important;top:max(6px,env(safe-area-inset-top))!important;width:32px!important;min-width:32px!important;height:31px!important;min-height:31px!important;font-size:20px!important;border-radius:9px!important}
 body.mobile-ui05 .hud{left:max(10px,env(safe-area-inset-left))!important;top:max(7px,env(safe-area-inset-top))!important;right:195px!important;font-size:19px!important}
 body.mobile-ui05 .hud #stats{display:none!important}
 body.mobile-ui05 #explorerDock455,body.mobile-ui05 #forgeHud460 nav{display:none!important}
 body.mobile-ui05 #forestGuide447{display:none!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls{--mobile-button-factor:1;--u:calc(clamp(50px,14vh,64px)*var(--mobile-button-factor))!important;opacity:1!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls.pad-extra{--mobile-button-factor:1.16}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls.pad-compact{--mobile-button-factor:.88}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .left-pad{left:max(8px,env(safe-area-inset-left))!important;bottom:max(10px,env(safe-area-inset-bottom))!important;width:calc(var(--u)*2.48)!important;height:calc(var(--u)*2.48)!important;box-shadow:none!important;border-color:#a0d7d51c!important;background:transparent!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .left-pad .btn{background:rgba(16,43,57,var(--pad-alpha,.24))!important;border-width:1px!important;box-shadow:none!important;backdrop-filter:none!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .left-pad .glyph{font-size:21px!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad{position:fixed!important;right:max(10px,env(safe-area-inset-right))!important;bottom:max(10px,env(safe-area-inset-bottom))!important;width:calc(205px*var(--mobile-button-factor))!important;height:calc(174px*var(--mobile-button-factor))!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .btn{position:absolute!important;right:auto!important;top:auto!important;left:auto;bottom:auto;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;border:1px solid #abd7d288!important;background:rgba(16,43,57,var(--pad-alpha,.24))!important;box-shadow:none!important;backdrop-filter:none!important;line-height:1!important;border-radius:50%!important;gap:1px!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .btn.on{background:#79bab85c!important;border-color:#d4f1e9!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .btn-attack{left:0!important;bottom:calc(3px*var(--mobile-button-factor))!important;width:calc(59px*var(--mobile-button-factor))!important;height:calc(59px*var(--mobile-button-factor))!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .btn-jump{left:calc(65px*var(--mobile-button-factor))!important;bottom:calc(20px*var(--mobile-button-factor))!important;width:calc(68px*var(--mobile-button-factor))!important;height:calc(68px*var(--mobile-button-factor))!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .btn-shoot{left:calc(145px*var(--mobile-button-factor))!important;bottom:calc(7px*var(--mobile-button-factor))!important;width:calc(54px*var(--mobile-button-factor))!important;height:calc(54px*var(--mobile-button-factor))!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .btn-dash{left:calc(144px*var(--mobile-button-factor))!important;bottom:calc(124px*var(--mobile-button-factor))!important;width:calc(50px*var(--mobile-button-factor))!important;height:calc(50px*var(--mobile-button-factor))!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .glyph{display:none!important}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .mobile-icon05{display:block;order:0;width:24px;height:24px;pointer-events:none}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) .mobile-icon05 svg{display:block;width:100%;height:100%}
 body:is(.mobile-ui05,.layout-editing,.layout-measuring) #controls#controls.controls .right-pad .key-label{order:1;font:600 10px/1.1 system-ui!important;margin:0!important;color:#dceee7}
 body.mobile-ui05 #joystick449 .stick-label{font-size:9px}body.mobile-ui05 #joystick449 .stick-ring{border-width:1px;box-shadow:none}
 body.mobile-ui05 #mobileHeal05{display:block;position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:24;min-width:65px;height:31px;padding:0 9px;font-size:12px;white-space:nowrap}
 body.mobile-ui05 #forestAction,body.mobile-ui05 #moonInteract{bottom:calc(48px + env(safe-area-inset-bottom))!important;max-width:min(38vw,calc(100vw - 440px))!important;max-height:50px!important;padding:6px 10px!important;font:600 11px/1.4 system-ui!important;border-radius:9px!important;overflow:hidden!important}
 body.mobile-ui05 #forgeHud460{bottom:calc(48px + env(safe-area-inset-bottom))!important;gap:0!important;max-width:min(38vw,calc(100vw - 440px))!important}
 body.mobile-ui05 #forgeAction460{max-width:min(38vw,calc(100vw - 440px))!important;padding:6px 10px!important;font:600 11px/1.4 system-ui!important;border-radius:9px!important}
 body.mobile-ui05 #forgeNotice460,body.mobile-ui05 #forestNotice,body.mobile-ui05 #moonToast{position:fixed!important;left:50%!important;top:calc(44px + env(safe-area-inset-top))!important;bottom:auto!important;transform:translateX(-50%)!important;max-width:56vw!important;width:max-content!important;max-height:46px!important;overflow:hidden!important;padding:6px 10px!important;font:11px/1.4 system-ui!important;border-radius:8px!important;text-align:center!important;pointer-events:none}
 body.mobile-ui05 #forgeNotice460,body.mobile-ui05 #forestNotice,body.mobile-ui05 #moonToast{display:none!important}
 body.mobile-ui05 #mobileNotice05{display:block;position:fixed;left:50%;top:calc(45px + env(safe-area-inset-top));z-index:23;transform:translateX(-50%);width:max-content;max-width:56vw;max-height:48px;overflow:hidden;border:1px solid #82aba955;background:#102e39dc;border-radius:8px;color:#e0eede;padding:6px 10px;font:11px/1.45 system-ui;pointer-events:none;text-align:center}
 body.mobile-ui05 #mobileNotice05:empty{display:none}
 body.mobile-ui05 #forgeHud460:has(#forgeNotice460:not(:empty))::before{content:attr(data-mobile-notice);display:none}
 body.mobile-ui05 #moonChapterTag{display:none!important}
 body.mobile-ui05 #mobileMore05{position:fixed;inset:0;z-index:125;display:grid;place-items:center;background:#081923c7;padding:max(12px,env(safe-area-inset-top))}
 #mobileMore05 article{width:min(360px,92vw);max-height:90dvh;overflow:auto;background:#152f3b;border:1px solid #85b4b166;border-radius:14px;padding:14px;color:#e4efde;font:13px/1.5 system-ui;touch-action:pan-y}
 #mobileMore05 header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}#mobileMore05 header>b{font-size:17px}
 #mobileMore05 button{border:1px solid #91b8ad77;border-radius:8px;background:#24434d;color:#e3f0e7;font:600 12px system-ui;padding:10px;min-height:38px;touch-action:manipulation}
 .mobile-tools05{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}#mobileMore05 small{color:#abc7bd}
 body.mobile-ui05.mobile-more05 #controls,body.mobile-ui05.mobile-more05 #mobileQuick05,body.mobile-ui05.mobile-more05 #mobileHeal05{display:none!important}
 body.mobile-ui05 #game{image-rendering:auto}
 @media(max-width:700px){#mobileStats05{left:38%;max-width:30vw;font-size:10px}}
 @media(orientation:portrait){body.mobile-ui05 #mobileQuick05,body.mobile-ui05 #mobileHeal05{display:none!important}}
 `;document.head.appendChild(style);
 window.dispatchEvent(new Event('resize'));mobile05Sync();
}
if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',()=>setTimeout(mobile05Mount,0),{once:true});else mobile05Mount();
// Browsers may suppress a compatibility click immediately after an editor drag.
// Activate deliberate toolbar taps on release, with native-click deduplication.
let mobileEditorTap07=null,mobileEditorLast07=null;
window.addEventListener('pointerdown',e=>{const b=e.target.closest?.('#touchWorkshop button');if(e.pointerType==='touch'&&b)mobileEditorTap07={b,id:e.pointerId,x:e.clientX,y:e.clientY};},true);
window.addEventListener('pointerup',e=>{const t=mobileEditorTap07;if(!t||t.id!==e.pointerId)return;mobileEditorTap07=null;if(e.target===t.b&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<12){e.preventDefault();mobileEditorLast07={b:t.b,at:performance.now()};t.b.click();}},true);
window.addEventListener('pointercancel',()=>mobileEditorTap07=null,true);
window.addEventListener('click',e=>{if(e.isTrusted&&(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)&&mobileEditorLast07?.b===e.target&&performance.now()-mobileEditorLast07.at<450){e.preventDefault();e.stopImmediatePropagation();}},true);

