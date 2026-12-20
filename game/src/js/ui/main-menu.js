/* ===== v4.6.0 预览20 · 菜单候选版：主菜单、进入、续玩、新手提示 =====
   入口只有一条：主按钮 / 存档芯片 / 章节面板只负责改「要去哪」，真正起局统一走 launch21。
   退出只有一条：returnToChapters（按钮、竖屏卡、Esc/退格共用），见上方定义。 */
{
const CH21=[
 {no:'第一章',name:'月影遗迹',line:'跟随星灯，在月光下的古城里拾起第一枚星屑。'},
 {no:'第二章',name:'幽蓝深林',line:'穿过树根与树干，唤醒水脉，敲响林光钟。'},
 {no:'第三章',name:'烬星熔城',line:'机庭苏醒：点亮炉城星灯，接通水闸与货运轨道。内容仍在施工。',tag:'预览',tone:'preview'},
 {no:'第四章',name:'风下长街',line:'走出山腹，第一次看见天光。读风、借风，修好通往对岸的索道。',tag:'新章',tone:'preview'},
 {no:'第五章',name:'镜海回廊',line:'早期试玩关卡，终点守着「潮汐观测者」。不记录进度。',tag:'试玩',tone:'trial'},
 {no:'第六章',name:'霜星穹顶',line:'早期试玩关卡，终点守着「霜晶守门人」。不记录进度。',tag:'试玩',tone:'trial'},
 {no:'第七章',name:'黎明天阶',line:'早期试玩关卡，终点守着「破晓司辰」。不记录进度。',tag:'试玩',tone:'trial'}
];
const MOON_AREA21=['月之门扉','断桥之庭','潮声回廊','坠星石阶','古树眠庭','月轮之门'],MOON_AREA_X21=[0,950,1900,2800,3650,4500];
const RECENT21='stardust_menu_recent';
const $=id=>document.getElementById(id);
const el={art:$('heroArt'),badge:$('heroBadge'),kicker:$('heroKicker'),title:$('heroTitle'),detail:$('heroDetail'),saves:$('saveList'),label:$('startLabel'),sub:$('startSub'),
 restart:$('restartChapter'),result:$('menuResult'),resultTitle:$('menuResultTitle'),resultText:$('menuResultText'),toast:$('menuToast'),gate:$('rotateGate'),gateTarget:$('rotateGateTarget'),
 gateMsg:$('rotateGateMsg'),veil:$('launchVeil'),veilText:$('launchVeilText'),coach:$('coach'),dust:$('menuDust')};
const launchChain21=startBtn.onclick;startBtn.onclick=null;
const portraitMq21=matchMedia('(orientation: portrait)');
let saves21={},resultNext21=null,resultLabel21='',launching21=false,gateIntent21=null,sheetReturn21=null,toastTimer21=0;

function readRecent21(){try{const v=JSON.parse(localStorage.getItem(RECENT21));return v&&typeof v==='object'&&v.at&&typeof v.at==='object'?v:{last:null,at:{}}}catch{return {last:null,at:{}}}}
function writeRecent21(ch){const r=readRecent21();r.last=ch;r.at[ch]=Date.now();try{localStorage.setItem(RECENT21,JSON.stringify(r))}catch{}}
function ago21(ms){if(!ms)return '';const d=(Date.now()-ms)/1000;if(d<90)return '刚刚';if(d<3600)return Math.round(d/60)+' 分钟前';if(d<86400)return Math.round(d/3600)+' 小时前';if(d<172800)return '昨天';if(d<2592000)return Math.floor(d/86400)+' 天前';const t=new Date(ms);return (t.getMonth()+1)+' 月 '+t.getDate()+' 日'}

/* 每次显示菜单时读一遍真实存档：显隐「继续」只看这里。 */
function readSaves21(){
 const out={},recent=readRecent21();
 const moon=moonLoad();
 if(moon){const area=MOON_AREA_X21.reduce((a,x,i)=>moon.x>=x?i:a,0);out[0]={place:MOON_AREA21[area],stars:Array.isArray(moon.collected)?moon.collected.length:null,stamp:Number(moon.stamp)||recent.at[0]||null}}
 const forest=forestLoad();
 if(forest){let stamp=null;try{stamp=JSON.parse(localStorage.getItem(FOREST_SAVE)).stamp}catch{}out[1]={place:FOREST_CP_NAMES[forest.progress.checkpoint]||'幽林入口',stars:forest.collected.length,minutes:Math.floor(forest.elapsed/60),stamp:Number(stamp)||recent.at[1]||null}}
 const forge=forgeLoad460();
 if(forge)out[2]={place:forgeRooms460[forge.checkpoint]?.name||'灰烬城门',stars:forge.stars.length,lamps:forge.lamps.length,stamp:recent.at[2]||null};
 const wind=windLoad23();
 if(wind)out[3]={place:(WIND_LAMPS23.find(l=>l.id===wind.lamp)||WIND_LAMPS23[0]).name,stars:wind.stars.length,stamp:Number(wind.stamp)||recent.at[3]||null};
 return out;
}
function saveSentence21(ch,s){
 if(ch===2)return '停在「'+s.place+'」，点亮 '+s.lamps+' 盏星灯，收集 '+s.stars+' 枚星屑。';
 return '停在「'+s.place+'」'+(s.stars==null?'（旧版星灯记录）':s.stars?'，收集了 '+s.stars+' 枚星屑':'')+(ch===1&&s.minutes?'，探索了 '+s.minutes+' 分钟':'')+'。';
}
function pickDefault21(){
 const keys=Object.keys(saves21).map(Number);if(!keys.length)return 0;
 const recent=readRecent21();if(saves21[recent.last])return recent.last;
 return keys.sort((a,b)=>(saves21[b].stamp||0)-(saves21[a].stamp||0))[0];
}
function refresh21(){saves21=readSaves21()}

function render21(){
 const ch=selectedLevel,meta=CH21[ch],save=saves21[ch];
 const img=chapterBtns[ch]?.querySelector('img');if(img&&el.art.src!==img.src)el.art.src=img.src;
 el.badge.textContent=save?'有存档':meta.tag||'新的旅程';el.badge.dataset.tone=save?'':meta.tone||'';
 el.kicker.textContent=meta.no+(save&&save.stamp?' · 上次游玩 '+ago21(save.stamp):'');
 el.title.textContent=meta.name;
 el.detail.textContent=save?saveSentence21(ch,save):meta.line;
 el.label.textContent=save?'继续旅程':resultNext21===ch&&resultLabel21?resultLabel21:ch>=3?'开始试玩':'开始旅程';
 el.sub.textContent=(save?'从「'+save.place+'」继续 · ':'')+meta.no+' '+meta.name;
 startBtn.setAttribute('aria-label',el.label.textContent+'：'+el.sub.textContent);
 el.restart.hidden=!save;
 const list=Object.keys(saves21).map(Number).sort((a,b)=>a-b);
 el.saves.hidden=list.length<2;el.saves.replaceChildren();
 if(list.length>=2)for(const c of list){const b=document.createElement('button');b.type='button';b.className='sr-save';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(c===ch));b.dataset.save=c;
  b.innerHTML='<span></span><small></small>';b.firstChild.textContent=CH21[c].no+' '+CH21[c].name;b.lastChild.textContent=saves21[c].place+(saves21[c].stamp?' · '+ago21(saves21[c].stamp):'');el.saves.appendChild(b)}
 chapterBtns.forEach(b=>{const c=Number(b.dataset.chapter);b.setAttribute('aria-current',String(c===ch));const tags=b.querySelector('.sr-ch-tags');tags.querySelector('.is-save')?.remove();if(saves21[c]){const t=document.createElement('span');t.className='sr-tag is-save';t.textContent='有存档';tags.prepend(t)}});
}
function select21(ch){selectedLevel=ch;render21()}

function showToast21(text,tone=''){el.toast.textContent=text;el.toast.dataset.tone=tone;el.toast.classList.add('shown');clearTimeout(toastTimer21);toastTimer21=setTimeout(()=>el.toast.classList.remove('shown'),3600)}
function clearResult21(){el.result.hidden=true;resultNext21=null;resultLabel21=''}

/* 菜单回到前台：退出、结算、首次就绪共用。 */
function show21(focus=true){refresh21();render21();menuDust21.start();if(focus)requestAnimationFrame(()=>startBtn.focus({preventScroll:true}))}
function home21(from,saved){
 clearResult21();if(saved!==null)writeRecent21(from);show21();
 const meta=CH21[from],s=saves21[from];
 if(saved===false)showToast21('这次没能写入存档。请先别关闭页面，稍后再试一次返回菜单。','warn');
 else if(saved===true&&s)showToast21('已保存 · '+meta.no+' '+meta.name+'，下次从「'+s.place+'」继续');
 else if(saved==='auto'&&s)showToast21(meta.no+'进度随时自动保存，下次从「'+s.place+'」继续');
}
function result21(title,html,next,label){el.resultTitle.textContent=title;el.resultText.innerHTML=html;el.result.hidden=false;selectedLevel=next;resultNext21=next;resultLabel21=label||'';show21()}

/* ---- 出发 ---- */
function primary21(){if(menu.dataset.boot!=='ready'||launching21)return;const ch=selectedLevel;go21({chapter:ch,resume:!!saves21[ch]})}
function go21(intent){closeSheets21(true);if(portraitMq21.matches)openGate21(intent);else launch21(intent)}
const wait21=ms=>new Promise(r=>setTimeout(r,ms));
function artReady21(ch){
 const pool=ch===0?[art_sky,...['m_mid','m_near','f_sky','f_mid','f_near','m_grass','f_grass'].map(k=>SC23[k])]:ch===1?[SR_ART.forest_cave,...['farwall','trunkA','trunkB','trunkC','leaves0','plat_bark','plat_moss','bark_v'].map(k=>SC22[k])]:ch===2?['wall_brick','wall_panel','wall_tile','wall_rock','grate','railing','gear_big','furnace','tank'].map(k=>SC22[k]):ch===3?['w_sky','w_town','w_cliff','w_cloud_far','w_cloud_mid','w_cloud_near'].map(k=>SC23W[k]):[];
 const imgs=pool.filter(i=>i&&!(i.complete&&i.naturalWidth));
 if(!imgs.length)return null;
 return Promise.race([Promise.all(imgs.map(i=>i.decode().catch(()=>{}))),wait21(4000)]);
}
async function launch21(intent,opt={}){
 if(launching21)return;launching21=true;
 try{
  const ch=intent.chapter,meta=CH21[ch],save=intent.resume?saves21[ch]:null;
  selectedLevel=ch;moonSaveToResume=ch===0&&intent.resume;forestResume=ch===1&&intent.resume;forgeResume460=ch===2&&intent.resume;windResume23=ch===3&&intent.resume;
  clearResult21();
  if(!opt.direct){
   el.veilText.innerHTML='';el.veilText.append(meta.no+' · '+meta.name);const small=document.createElement('small');small.textContent=save?'从「'+save.place+'」继续':'新的旅程';el.veilText.appendChild(small);
   el.veil.classList.remove('out');el.veil.classList.add('on');await wait21(230);
  }
  // 远景只在图层确实没解码完时等待；否则绘制会跳过它，开局几帧没有背景。
  const art=artReady21(ch);
  if(art){el.veilText.querySelector('small')?.replaceChildren(['正在展开月影遗迹的远景画面…','正在展开幽蓝深林的远景画面…','正在点亮烬星熔城的厂房…','正在吹开风下长街的云…'][ch]||'正在准备画面…');await art}
  writeRecent21(ch);
  launchChain21.call(startBtn);
  menuDust21.stop();
  if(!opt.direct){el.veil.classList.add('out');setTimeout(()=>el.veil.classList.remove('on','out'),520)}
  coach21.start();
 }finally{launching21=false}
}

/* ---- 竖屏：先说清下一步，横过来后接着走刚才的动作 ---- */
function openGate21(intent){
 gateIntent21=intent;const meta=CH21[intent.chapter],s=intent.resume?saves21[intent.chapter]:null;
 el.gateTarget.textContent=(intent.resume?'继续 ':'开始 ')+meta.no+' · '+meta.name+(s?'，从「'+s.place+'」':'');
 el.gateMsg.textContent='';el.gate.hidden=false;$('rotateGateFs').focus({preventScroll:true});
}
function closeGate21(){el.gate.hidden=true;gateIntent21=null}
function gateCheck21(){if(gateIntent21&&!portraitMq21.matches){const i=gateIntent21;closeGate21();launch21(i)}}
addEventListener('resize',gateCheck21);
$('rotateGateCancel').onclick=()=>{closeGate21();startBtn.focus({preventScroll:true})};
$('rotateGateFs').onclick=async()=>{
 el.gateMsg.textContent='正在请求全屏…';
 const ok=await window.stardustFullscreen.enter();
 if(ok)try{await screen.orientation.lock('landscape')}catch{}
 if(!gateIntent21)return;
 if(!portraitMq21.matches){gateCheck21();return}
 el.gateMsg.textContent=ok?'已全屏。请把手机横过来；画面没转的话，先关闭竖屏锁定。':'这个浏览器没有开放全屏，直接把手机横过来也能继续。';
};
el.gate.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();$('rotateGateCancel').click()}});

/* ---- 重新开始：先说清影响 ---- */
function confirm21(ch){
 const meta=CH21[ch],s=saves21[ch];
 $('confirmTitle').textContent='从头开始「'+meta.no+' · '+meta.name+'」？';
 $('confirmText').textContent='这一章已有存档：'+saveSentence21(ch,s).replace(/。$/,'')+(s.stamp?'（'+ago21(s.stamp)+'）':'')+'。';
 const items=[ch===0?'从头开始后马上会自动存档，这份进度随即被覆盖。':'从头开始后，第一次自动存档就会覆盖这份进度。'];
 if(ch===1)items.push('覆盖前会自动备份旧档，最多保留最近 3 份。');
 if(ch===0)items.push('第一章的旅途装备随进度一起重来；这一局也先不带第二章的装备，继续第二章存档时会按它的进度恢复。');
 if(ch===1)items.push('第二章的旅途装备随进度一起重来。');
 items.push('其他章节的存档不受影响。');
 $('confirmList').replaceChildren(...items.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
 openSheet21('confirmRestart',el.restart);$('confirmKeep').focus();
}
$('confirmKeep').onclick=()=>go21({chapter:selectedLevel,resume:true});
$('confirmRestartGo').onclick=()=>go21({chapter:selectedLevel,resume:false});
$('confirmCancel').onclick=()=>closeSheets21();

/* ---- 次级面板 ---- */
const sheets21=[...menu.querySelectorAll('.sr-sheet')];
function openSheet21(id,from){closeSheets21(true);sheetReturn21=from||document.activeElement;const s=$(id);s.hidden=false;if(id==='sheetGuide')guide21();s.querySelector('[data-close],button')?.focus({preventScroll:true})}
function closeSheets21(silent){const open=sheets21.some(s=>!s.hidden);sheets21.forEach(s=>s.hidden=true);if(open&&!silent&&sheetReturn21?.isConnected)sheetReturn21.focus({preventScroll:true});if(!silent)sheetReturn21=null}
menu.addEventListener('click',e=>{
 const t=e.target;
 const opener=t.closest('[data-sheet]');if(opener){openSheet21(opener.dataset.sheet,opener);return}
 if(t.closest('[data-close]')||t.classList.contains('sr-sheet')){closeSheets21();return}
 const ch=t.closest('[data-chapter]');if(ch){clearResult21();select21(Number(ch.dataset.chapter));closeSheets21(true);startBtn.focus({preventScroll:true});return}
 const sv=t.closest('[data-save]');if(sv){select21(Number(sv.dataset.save));return}
});
menu.addEventListener('keydown',e=>{
 const open=sheets21.find(s=>!s.hidden);
 if(!open)return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSheets21();return}
 if(e.key==='Tab'){const f=[...open.querySelectorAll('button,input,select,[tabindex]:not([tabindex="-1"])')].filter(n=>n.getClientRects().length);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});
el.saves.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;const bs=[...el.saves.children],i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const n=bs[(i+(e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1)+bs.length)%bs.length];n.click();el.saves.querySelector('[data-save="'+n.dataset.save+'"]')?.focus()});
startBtn.addEventListener('click',primary21);
el.restart.addEventListener('click',()=>confirm21(selectedLevel));
function keysFor21(action){const all=Object.keys(km).filter(k=>km[k]===action);const k=all.find(c=>c.startsWith('Key'))||all[0];return k?stardustReadable(k):''}
function guide21(){
 for(const dt of document.querySelectorAll('#guideKeys [data-act]')){const a=dt.dataset.act;dt.textContent=a==='move'?keysFor21('left')+' / '+keysFor21('right'):keysFor21(a)||dt.textContent}
 for(const s of document.querySelectorAll('#guideKeys [data-act-inline]'))s.textContent=keysFor21(s.dataset.actInline)||s.textContent;
 $('coachAgain').checked=!tutorialRead455;
}
$('coachAgain').onchange=e=>guideStore455('stardust_tutorial455',!e.target.checked);

/* ---- 新手提示：移动 → 跳跃 → 互动，不暂停、可跳过 ---- */
const coach21=(()=>{
 const steps={move:el.coach.querySelector('[data-step="move"]'),jump:el.coach.querySelector('[data-step="jump"]'),interact:el.coach.querySelector('[data-step="interact"]')};
 const order=['move','jump','interact'];let done={},active=false,x0=0,raf=0,since=0,doneTimer=0;
 const prompt=()=>!$('moonInteract')?.classList.contains('hide')||!forestAction.classList.contains('hide')||$('forgeAction460')?.hidden===false;
 function label(){
  const touchUi=matchMedia('(pointer:coarse)').matches;
  steps.move.innerHTML=touchUi?'<kbd>◀ ▶</kbd> 移动':'<kbd></kbd> 移动';if(!touchUi)steps.move.querySelector('kbd').textContent=keysFor21('left')+' '+keysFor21('right');
  steps.jump.innerHTML=touchUi?'<kbd>跳跃</kbd> 跳一下':'<kbd></kbd> 跳跃';if(!touchUi)steps.jump.querySelector('kbd').textContent=keysFor21('jump');
  steps.interact.innerHTML=touchUi?'靠近发光处，点<kbd>互动</kbd>按钮':'<span class="sr-long">靠近发光处，</span>按 <kbd>R</kbd> 互动';
 }
 function paint(){const cur=order.find(k=>!done[k]);for(const k of order)steps[k].dataset.state=done[k]?'done':k===cur?'now':'wait'}
 function mark(k){if(!active||done[k])return;done[k]=true;since=performance.now();paint();if(order.every(o=>done[o]))finish()}
 function finish(){
  guideStore455('stardust_tutorial455',true);active=false;cancelAnimationFrame(raf);
  const msg=document.createElement('span');msg.className='sr-step';msg.dataset.state='now';msg.textContent='都会了。更多操作随时点「怎么玩」或按 F1 查看';
  el.coach.classList.add('sr-coach-done');el.coach.querySelector('.sr-coach-steps').replaceChildren(msg);$('coachSkip').hidden=true;doneTimer=setTimeout(hide,3200);
 }
 function hide(){active=false;cancelAnimationFrame(raf);clearTimeout(doneTimer);el.coach.hidden=true}
 function tick(){
  if(!active)return;
  if(!playing){hide();return}
  if(!portraitPaused&&!tutorialOpen455&&!window.stardustSettingsPaused){
   if(Math.abs(player.x-x0)>70)mark('move');
   if(done.move&&!player.on&&player.vy<-120)mark('jump');
   // 第一处互动在路的前方；会移动和跳跃后，给 40 秒找它，之后安静收起。
   if(done.move&&done.jump&&!done.interact&&performance.now()-since>40000){guideStore455('stardust_tutorial455',true);hide();return}
  }
  raf=requestAnimationFrame(tick);
 }
 document.addEventListener('click',e=>{if(active&&e.target.closest('#moonInteract,#forestAction,#forgeAction460'))mark('interact')},true);
 addEventListener('keydown',e=>{if(active&&(e.code==='KeyR'||km[e.code]==='interact')&&prompt())mark('interact')},true);
 $('coachSkip').onclick=()=>{guideStore455('stardust_tutorial455',true);hide()};
 return {start(){if(tutorialRead455)return;clearTimeout(doneTimer);done={};x0=player.x;since=performance.now();el.coach.classList.remove('sr-coach-done');
   el.coach.querySelector('.sr-coach-steps').replaceChildren(steps.move,steps.jump,steps.interact);$('coachSkip').hidden=false;label();paint();el.coach.hidden=false;active=true;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)},hide};
})();

/* ---- 背景：遗迹分层画 + 星屑 ---- */
const menuDust21=(()=>{
 const cv=el.dust,ctx=cv.getContext('2d'),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;let parts=[],raf=0,w=0,h=0,last=0;
 function size(){const dpr=Math.min(devicePixelRatio||1,1.5);w=cv.clientWidth;h=cv.clientHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.round(Math.min(90,Math.max(36,w*h/16000)));parts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*1.7,v:6+Math.random()*16,s:Math.random()*6.28,gold:Math.random()<.42}))}
 function draw(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;ctx.clearRect(0,0,w,h);
  for(const p of parts){if(motion){p.y+=p.v*dt;p.x+=Math.sin(t/1700+p.s)*6*dt;if(p.y>h+4){p.y=-4;p.x=Math.random()*w}}
   const a=.35+.45*Math.sin(t/900+p.s*3)**2;ctx.globalAlpha=a;ctx.fillStyle=p.gold?'#f6dc9a':'#bfe9ff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
   if(p.r>1.6){ctx.globalAlpha=a*.35;ctx.fillRect(p.x-p.r*3,p.y-.4,p.r*6,.8);ctx.fillRect(p.x-.4,p.y-p.r*3,.8,p.r*6)}}
  ctx.globalAlpha=1;if(motion)raf=requestAnimationFrame(draw)}
 return {start(){cancelAnimationFrame(raf);size();last=performance.now();raf=requestAnimationFrame(draw)},stop(){cancelAnimationFrame(raf)},size};
})();
addEventListener('resize',()=>{if(!menu.classList.contains('hide'))menuDust21.size()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)menuDust21.stop();else if(!menu.classList.contains('hide'))menuDust21.start()});
function menuArt21(){
 const layers=[['sr-sky',art_sky],['sr-far',art_far],['sr-mid',art_mid],['sr-vines',art_vines]];
 Promise.all(layers.map(([,i])=>i.decode().catch(()=>{}))).then(()=>{for(const [cls,i] of layers)menu.querySelector('.'+cls).style.backgroundImage='url("'+i.src+'")';menu.dataset.art='on'});
 if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const ls=[['.sr-far',5],['.sr-mid',10],['.sr-vines',18]].map(([s,k])=>[menu.querySelector(s),k]);
  menu.addEventListener('pointermove',e=>{const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;for(const [n,k] of ls)n.style.transform='translate3d('+(-dx*k)+'px,'+(-dy*k*.4)+'px,0)'});
 }
}

/* 只读探针：给验收脚本读当前状态，不改任何东西。 */
window.stardustProbe21=()=>({level,playing,portraitPaused,tutorialOpen455,won,selectedLevel,x:player?Math.round(player.x):null,y:player?Math.round(player.y):null,cam:Math.round(cam),score,menu:!menu.classList.contains('hide'),forgeMap:forgeMap460,bgm:musicCurrent451?{paused:musicCurrent451.paused,src:bgms.indexOf(musicCurrent451)}:null});

menu21={launch:launch21,home:home21,result:result21,render:render21,
 init(){
  const ready=()=>{menu.dataset.boot='ready';selectedLevel=pickDefault21();show21(matchMedia('(pointer:fine)').matches);menuArt21();
   if(menu.dataset.queued){delete menu.dataset.queued;primary21()}};
  refresh21();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
 }};
}

