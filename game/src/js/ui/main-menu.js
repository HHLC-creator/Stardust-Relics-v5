/* 封面、选章大厅与四个旅途档案共用同一个出发入口。 */
{
const CH21=[
 {no:'第一章',name:'月影遗迹',line:'跟随星灯，在月光下的古城里拾起第一枚星屑。'},
 {no:'第二章',name:'幽蓝深林',line:'穿过树根与树干，唤醒水脉，敲响林光钟。'},
 {no:'第三章',name:'烬星熔城',line:'机庭苏醒：点亮炉城星灯，接通水闸与货运轨道。内容仍在施工。',tag:'预览',tone:'preview'},
 {no:'第四章',name:'风下长街',line:'走出山腹，第一次看见天光。读风、借风，修好通往对岸的索道。',tag:'新章',tone:'preview'},
 {no:'第五章',name:'镜海回廊',line:'乘风落入天空之镜。识倒影真路、潜入水下倒悬深殿、挥剑转棱镜，迎战「潮汐观测者」。',tag:'新章',tone:'preview'},
 {no:'第六章',name:'霜星穹顶',line:'早期试玩关卡，终点守着「霜晶守门人」。不记录进度。',tag:'试玩',tone:'trial'},
 {no:'第七章',name:'黎明天阶',line:'早期试玩关卡，终点守着「破晓司辰」。不记录进度。',tag:'试玩',tone:'trial'}
];
const MOON_AREA21=['月之门扉','断桥之庭','潮声回廊','坠星石阶','古树眠庭','月轮之门'],MOON_AREA_X21=[0,950,1900,2800,3650,4500];
const RECENT21='stardust_menu_recent';
const $=id=>document.getElementById(id);
const ROMAN_SLOTS21=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ'];
const el={art:$('heroArt'),badge:$('heroBadge'),kicker:$('heroKicker'),title:$('heroTitle'),detail:$('heroDetail'),saves:$('saveList'),label:$('startLabel'),sub:$('startSub'),
 restart:$('restartChapter'),result:$('menuResult'),resultTitle:$('menuResultTitle'),resultText:$('menuResultText'),toast:$('menuToast'),gate:$('rotateGate'),gateTarget:$('rotateGateTarget'),
 gateMsg:$('rotateGateMsg'),veil:$('launchVeil'),veilText:$('launchVeilText'),coach:$('coach'),dust:$('menuDust'),
 slotPill:$('menuSlotPill'),slotCards:$('slotCards'),slotIoStatus:$('slotIoStatus'),slotBackupBox:$('slotBackupBox'),
 cover:$('menu'),lobby:$('lobby'),archive:$('saveSelectScreen'),mascot:$('mascotWrap'),
 farewell:$('farewellScreen'),curtain:$('slotCurtain')};
const launchChain21=startBtn.onclick;startBtn.onclick=null;
const portraitMq21=matchMedia('(orientation: portrait)');
let backupSlot21=1,frontBusy21=false,activeSheet21=null,silentFocus21=false;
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
 const mr=mirrorLoad55();
 if(mr)out[4]={place:M55_LAMPS.find(l=>l.id===mr.lamp).name,stars:mr.stars.length,lamps:mr.lamps.length,stamp:recent.at[4]||null};
 else if(mr===undefined)out[4]={place:'原档读取失败',readOnly:true};
 return out;
}
function saveSentence21(ch,s){
 if(s.readOnly)return '镜海存档读取失败。原档已保留，建议从备份恢复。临时游玩不会写入第五章进度。';
 if(ch===2)return '停在「'+s.place+'」，点亮 '+s.lamps+' 盏星灯，收集 '+s.stars+' 枚星屑。';
 return '停在「'+s.place+'」'+(s.stars==null?'（旧版星灯记录）':s.stars?'，收集了 '+s.stars+' 枚星屑':'')+(ch===1&&s.minutes?'，探索了 '+s.minutes+' 分钟':'')+'。';
}
function pickDefault21(){
 const keys=Object.keys(saves21).map(Number);if(!keys.length)return 0;
 const recent=readRecent21();if(saves21[recent.last])return recent.last;
 return keys.sort((a,b)=>(saves21[b].stamp||0)-(saves21[a].stamp||0))[0];
}
function refresh21(){saves21=readSaves21()}

function renderActiveSlot21(){
 const slot=srSaveSlots.getActiveSlot();
 try {
  const current=srSaveSlots.list()[slot-1];
  el.slotPill.textContent='当前档案：档案 '+ROMAN_SLOTS21[slot]+' · ✦ '+current.dust;
 } catch {
  el.slotPill.textContent='当前档案：档案 '+ROMAN_SLOTS21[slot];
 }
}

const slotIcons21={
 backup:'<path d="M4 6h12l2 4v7H2v-7Zm-2 4h5l1 2h4l1-2h5M6 3h8"/>',
 trash:'<path d="M3 5h14m-10 0V3h6v2M5 5l1 12h8l1-12m-7 3v6m4-6v6"/>'
};
function renderSlots21(){
 el.slotCards.replaceChildren();
 let slots;
 try { slots=srSaveSlots.list(); }
 catch(error){showToast21(error.message,'warn');return;}
 for(const slot of slots){
  const {slot:id,active,empty,currentChapter,currentPlace,maxHp,lampCapacity,dust,lampsTotal,lastPlayedAt}=slot;
  const scene=empty?'Empty':'Scene'+currentChapter;
  const card=document.createElement('article');
  card.className='sr-archive-slot';
  Object.assign(card.dataset,{slot:id,active:String(active),empty:String(empty),scene:empty?'empty':currentChapter});
  const details=empty?'<span class="sr-archive-new">新游戏</span>':
   '<span class="sr-archive-top"><span class="sr-hearts" aria-label="生命上限 '+maxHp+' 颗心">'+
   '♥'.repeat(Math.min(3,maxHp))+(maxHp>3?' × '+maxHp:'')+
   '</span><span class="sr-lamp">◈ 星灯 '+lampCapacity+' 格</span></span>'+
   '<span class="sr-archive-data"><strong>✦ '+dust+'</strong><span>已点亮 '+lampsTotal+' 盏星灯</span>'+
   '<span>'+(lastPlayedAt?'上次游玩 '+ago21(lastPlayedAt):'旅途中')+'</span></span>';
  card.innerHTML='<button type="button" class="sr-archive-card" data-ui-sound="start" data-slot-play="'+id+'"'+(active?' aria-current="true"':'')+'>'+
   '<svg class="sr-archive-art" viewBox="0 0 240 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
   '<rect width="240" height="340" fill="url(#srArchiveStars)"/><use href="#srArchive'+scene+'"/></svg>'+
   '<svg class="sr-archive-frame" viewBox="0 0 240 340" preserveAspectRatio="none" aria-hidden="true"><use href="#srArchiveFrame"/></svg>'+
   details+'<span class="sr-archive-foot"><b>'+id+'.</b><span></span></span></button>'+
   '<div class="sr-archive-actions">'+
   '<button type="button" data-slot-backup="'+id+'"><svg viewBox="0 0 20 20" aria-hidden="true">'+slotIcons21.backup+'</svg>备份</button>'+
   '<button type="button" data-slot-ask-wipe="'+id+'"'+(empty?' disabled':'')+'><svg viewBox="0 0 20 20" aria-hidden="true">'+slotIcons21.trash+'</svg>清空</button></div>'+
   '<div class="sr-archive-confirm" hidden><span>确认清空？</span><button type="button" data-slot-wipe="'+id+'">确定</button><button type="button" data-slot-cancel data-ui-sound="back">取消</button></div>';
  const title=empty?'新游戏':CH21[currentChapter-1].name;
  card.querySelector('.sr-archive-foot span').textContent=empty?'':title;
  const hasPlace=!empty&&currentPlace!==title;
  card.querySelector('.sr-archive-card').setAttribute('aria-label','档案 '+ROMAN_SLOTS21[id]+'，'+title+(hasPlace?' · '+currentPlace:'')+(active?'，当前使用':''));
  if(hasPlace){
   const place=document.createElement('span');
   place.textContent=currentPlace;
   card.querySelector('.sr-archive-data strong').after(place);
  }
  el.slotCards.appendChild(card);
 }
}

function render21(){
 const ch=selectedLevel,meta=CH21[ch],save=saves21[ch];
 const img=chapterBtns[ch]?.querySelector('img');if(img&&el.art.src!==img.src)el.art.src=img.src;
 el.badge.textContent=save?'有存档':meta.tag||'新的旅程';el.badge.dataset.tone=save?'':meta.tone||'';
 el.kicker.textContent=meta.no+(save&&save.stamp?' · 上次游玩 '+ago21(save.stamp):'');
 el.title.textContent=meta.name;
 el.detail.textContent=save?saveSentence21(ch,save):meta.line;
 el.label.textContent=save?.readOnly?'临时游玩':save?'继续旅程':resultNext21===ch&&resultLabel21?resultLabel21:ch>=4?'开始试玩':'开始旅程';
 el.sub.textContent=(save?.readOnly?'本章只读 · ':save?'从「'+save.place+'」继续 · ':'')+meta.no+' '+meta.name;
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

const screens21=[el.cover,el.lobby,el.archive,el.farewell];
const afterMotion21=(...nodes)=>Promise.all(nodes.flatMap(node=>node.getAnimations().map(animation=>animation.finished.catch(()=>{}))));
function focusFront21(element){
 if(!element?.isConnected)return;
 silentFocus21=true;
 try{element.focus({preventScroll:true})}finally{silentFocus21=false}
}
function setScreen21(screen,underTransition){
 menu.dataset.screen=screen.id;
 for(const page of screens21)page.hidden=page!==screen&&page!==underTransition;
 if(screen===el.cover||screen===el.lobby){
  $(screen===el.cover?'titleMascot':'lobbyMascot').appendChild(el.mascot);
  $(screen===el.cover?'titleTools':'lobbyTools').appendChild($('menuFsSlot'));
  menuDust21.start();
 } else menuDust21.stop();
}
function prepareLobby21(){
 refresh21();render21();renderActiveSlot21();
}
function prepareArchives21(){
 renderSlots21();
 el.archive.scrollTop=0;
 return el.slotCards.querySelector('[data-active="true"] [data-slot-play]')||$('saveSelectBack');
}
async function withFrontTransition21(work){
 if(frontBusy21||launching21)return;
 frontBusy21=true;menu.inert=true;
 let focus;
 try{focus=await work()}
 finally{frontBusy21=false;menu.inert=false;focusFront21(focus)}
}
async function changeScreen21(next){
 const previous=$(menu.dataset.screen);
 if(previous===next)return;
 const coverArchive=previous===el.cover&&next===el.archive||previous===el.archive&&next===el.cover;
 const out=coverArchive?'is-swapping-out':'is-leaving',enter=coverArchive?'is-swapping-in':'is-entering';
 setScreen21(next,previous);
 previous.classList.add(out);
 next.classList.add(enter);
 const cards=next===el.archive?[...el.slotCards.children]:[];
 try{
  await Promise.all([
   afterMotion21(next,...cards),
   afterMotion21(previous).then(()=>{previous.hidden=true})
  ]);
 }finally{
  previous.classList.remove(out);
  next.classList.remove(enter);
 }
}
function showLobby21(){
 closeSheets21({sound:false,restore:false});
 prepareLobby21();setScreen21(el.lobby);focusFront21(startBtn);
}
function goToArchives21(){
 return withFrontTransition21(async()=>{
  const focus=prepareArchives21();
  await changeScreen21(el.archive);
  return focus;
 });
}
function goToCover21(focus){
 return withFrontTransition21(async()=>{await changeScreen21(el.cover);return focus});
}
$('menuStart').onclick=goToArchives21;
$('replay96').onclick=()=>go21({chapter:0,morning:true});
$('lobbyBack').onclick=goToArchives21;
$('lobbyCover').onclick=()=>goToCover21($('menuStart'));
$('saveSelectBack').onclick=()=>goToCover21($('menuStart'));
$('wakeMenu').onclick=()=>goToCover21($('menuExit'));

async function enterSlot21(slot,button){
 if(M55?.depthWalk90?.route93)mirrorResetDepth90();
 await withFrontTransition21(async()=>{
  try{
   if(slot===srSaveSlots.getActiveSlot()){
    await afterMotion21(button);
    srSaveSlots.switchSlot(slot);
    prepareLobby21();
    await changeScreen21(el.lobby);
    return startBtn;
   }
   el.curtain.hidden=false;
   el.curtain.classList.add('is-entering');
   await afterMotion21(el.curtain,button);
   srSaveSlots.switchSlot(slot,{intent:{action:'lobby'}});
  }catch(error){
   if(!el.curtain.hidden){
    el.curtain.classList.replace('is-entering','is-leaving');
    await afterMotion21(el.curtain);
    el.curtain.hidden=true;
    el.curtain.classList.remove('is-leaving');
   }
   showToast21(error.message,'warn');
   return button;
  }
 });
}

function home21(from,saved){
 if(from===4&&M55){
  mirrorResetDepth90();sanctumAudio93.pause();
  mirrorActionEl55.classList.add('hide');mirrorNoticeEl55.style.opacity='0';
 }
 clearResult21();if(saved!==null)writeRecent21(from);
 try{srSaveSlots.syncActive()}catch{}
 showLobby21();
 const meta=CH21[from],s=saves21[from];
 if(s?.readOnly)showToast21('镜海原档已保留，本次临时进度未写入。','warn');
 else if(saved===false)showToast21('这次没能写入存档。请先别关闭页面，稍后再试一次返回菜单。','warn');
 else if(saved===true&&s)showToast21('已保存 · '+meta.no+' '+meta.name+'，下次从「'+s.place+'」继续');
 else if(saved==='auto'&&s)showToast21(meta.no+'进度随时自动保存，下次从「'+s.place+'」继续');
}
function result21(title,html,next,label){el.resultTitle.textContent=title;el.resultText.innerHTML=html;el.result.hidden=false;selectedLevel=next;resultNext21=next;resultLabel21=label||'';showLobby21()}

/* ---- 出发 ---- */
function primary21(){if(menu.dataset.boot!=='ready'||launching21)return;const ch=selectedLevel;go21({chapter:ch,resume:!!saves21[ch]})}
function go21(intent){closeSheets21({sound:false,restore:false});if(portraitMq21.matches)openGate21(intent);else launch21(intent)}
const wait21=ms=>new Promise(r=>setTimeout(r,ms));
function artReady21(ch){
 // CH5_ART 整表解码，包含外庭、窗景与共用海洋。
 const pool=ch===0?[art_sky,...['m_mid','m_near','f_sky','f_mid','f_near','m_grass','f_grass'].map(k=>SC23[k])]:ch===1?[SR_ART.forest_cave,...['farwall','trunkA','trunkB','trunkC','leaves0','plat_bark','plat_moss','bark_v'].map(k=>SC22[k])]:ch===2?['wall_brick','wall_panel','wall_tile','wall_rock','grate','railing','gear_big','furnace','tank'].map(k=>SC22[k]):ch===3?['w_sky','w_town','w_cliff','w_cloud_far','w_cloud_mid','w_cloud_near'].map(k=>SC23W[k]):ch===4&&typeof CH5_ART!=='undefined'?Object.values(CH5_ART):[];
 if(ch===1)return Promise.all([ch2Decoded60,...pool.filter(Boolean).map(im=>im.decode().catch(()=>{}))]);
 const imgs=pool.filter(i=>i&&!(i.complete&&i.naturalWidth));
 if(!imgs.length)return null;
 return Promise.race([Promise.all(imgs.map(i=>i.decode().catch(()=>{}))),wait21(4000)]);
}
async function launch21(intent,opt={}){
 if(launching21||morning96.active)return;
 if(intent.morning||(!opt.direct&&intent.chapter===0&&!intent.resume&&!intent.confirmedRestart&&!morning96.done&&
    !Object.keys(saves21).length&&srSaveSlots.list().find(s=>s.active)?.empty)){
  menuDust21.stop();morning96.start();return;
 }
 launching21=true;
 const hasVeil=!opt.direct;
 try{
  const ch=intent.chapter,meta=CH21[ch],save=intent.resume?saves21[ch]:null;
  document.body.dataset.uiTheme=ch===3?'day':'night';
  selectedLevel=ch;moonSaveToResume=ch===0&&intent.resume;forestResume=ch===1&&intent.resume;forgeResume460=ch===2&&intent.resume;windResume23=ch===3&&intent.resume;
  clearResult21();
  if(hasVeil){
   el.veilText.innerHTML='';el.veilText.append(meta.no+' · '+meta.name);const small=document.createElement('small');small.textContent=save?.readOnly?'临时游玩 · 原档已保留':save?'从「'+save.place+'」继续':'新的旅程';el.veilText.appendChild(small);
   menu.inert=true;
   el.veil.classList.add('on');await afterMotion21(el.veil);
  }
  // 远景只在图层确实没解码完时等待；否则绘制会跳过它，开局几帧没有背景。
  // 观风台滑翔结束时同步切关，避免等待贴图期间再次触发东跃。
  const art=ch===4&&opt.direct?null:artReady21(ch);
  if(art){el.veilText.querySelector('small')?.replaceChildren(['正在展开月影遗迹的远景画面…','正在展开幽蓝深林的远景画面…','正在点亮烬星熔城的厂房…','正在吹开风下长街的云…','正在铺开镜海回廊的天空之镜…'][ch]||'正在准备画面…');await art}
  if(ch===4&&intent.confirmedRestart&&!devTools?.practice){
   try{localStorage.removeItem(MIRROR_SAVE55)}
   catch{showToast21('无法重开镜海，已保留原存档。请检查浏览器存储权限。','warn');return}
  }
  launchChain21.call(startBtn);
  writeRecent21(ch);
  menuDust21.stop();
  coach21.start();
  if(intent.skipped96)guideNote96(readable455('attack')+' 挥剑 · '+readable455('ranged')+' 远射 · '+readable455('dash')+' 冲刺　F1 查看操作',4800);
 }finally{
  if(hasVeil){
   el.veil.classList.add('out');await afterMotion21(el.veil);
   el.veil.classList.remove('on','out');menu.inert=false;
   if(!playing)focusFront21(startBtn);
  }
  launching21=false;
 }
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
UIManager.register('rotateGate',{priority:70,back:()=>$('rotateGateCancel').click()});

/* ---- 重新开始：先说清影响 ---- */
function confirm21(ch){
 const meta=CH21[ch],s=saves21[ch];
 $('confirmTitle').textContent='从头开始「'+meta.no+' · '+meta.name+'」？';
 $('confirmText').textContent='这一章已有存档：'+saveSentence21(ch,s).replace(/。$/,'')+(s.stamp?'（'+ago21(s.stamp)+'）':'')+'。';
 const items=[ch===4?'确认出发后会立即清除镜海原档。建议先导出备份。':ch===0?'从头开始后马上会自动存档，这份进度随即被覆盖。':'从头开始后，第一次自动存档就会覆盖这份进度。'];
 if(ch===1)items.push('覆盖前会自动备份旧档，最多保留最近 3 份。');
 if(ch===0)items.push('第一章的旅途装备随进度一起重来；这一局也先不带第二章的装备，继续第二章存档时会按它的进度恢复。');
 if(ch===1)items.push('第二章的旅途装备随进度一起重来。');
 items.push('其他章节的存档不受影响。');
 $('confirmList').replaceChildren(...items.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
 openSheet21('confirmRestart',el.restart,$('confirmCancel'));
}
$('confirmKeep').onclick=()=>go21({chapter:selectedLevel,resume:true});
$('confirmRestartGo').onclick=()=>go21({chapter:selectedLevel,resume:false,confirmedRestart:true});
$('confirmCancel').onclick=()=>closeSheets21();

/* ---- 次级面板 ---- */
const uiSounds21={confirm:playUiConfirm,start:playUiStart,back:playUiBack,farewell:playUiFarewell};
function openSheet21(id,from,focus){
 if(frontBusy21||launching21)return;
 if(activeSheet21)closeSheets21({sound:false,restore:false});
 sheetReturn21=from||document.activeElement;
 const sheet=$(id);
 screens21.forEach(screen=>screen.inert=true);
 activeSheet21=sheet;
 sheet.classList.remove('is-leaving');
 sheet.inert=false;
 sheet.hidden=false;
 sheet.classList.add('is-entering');
 if(id==='sheetControls')guide21();
 focusFront21(focus||sheet.querySelector('[data-close]')||sheet.querySelector('button'));
}
async function closeSheets21({sound=true,restore=true}={}){
 const open=activeSheet21;
 if(!open)return;
 if(sound)playUiBack();
 const returnTo=sheetReturn21;
 activeSheet21=null;
 sheetReturn21=null;
 open.inert=true;
 open.style.setProperty('--sr-sheet-alpha',getComputedStyle(open).opacity);
 open.style.setProperty('--sr-sheet-card-transform',getComputedStyle(open.firstElementChild).transform);
 open.classList.remove('is-entering');
 open.classList.add('is-leaving');
 await afterMotion21(open);
 if(activeSheet21===open)return;
 open.hidden=true;
 open.classList.remove('is-leaving');
 if(!activeSheet21){
  screens21.forEach(screen=>screen.inert=false);
  if(restore)focusFront21(returnTo);
 }
}
$('exitYes').onclick=()=>withFrontTransition21(async()=>{
 const message=$('farewellMessage'),fallback=$('farewellFallback');
 fallback.hidden=true;message.hidden=false;
 el.farewell.classList.remove('is-closing');
 setScreen21(el.farewell,el.cover);
 el.cover.classList.add('is-leaving');
 el.farewell.classList.add('is-closing');
 await Promise.all([
  closeSheets21({sound:false,restore:false}),afterMotion21(message),
  afterMotion21(el.cover).then(()=>{el.cover.hidden=true;el.cover.classList.remove('is-leaving')})
 ]);
 window.close();
 await new Promise(requestAnimationFrame);
 if(window.closed)return;
 message.hidden=true;fallback.hidden=false;
 return $('wakeMenu');
});
function uiButton21(target){return target.closest('button:not(:disabled)')}
menu.addEventListener('pointerover',e=>{
 const button=uiButton21(e.target);
 if(button&&e.pointerType!=='touch'&&!button.contains(e.relatedTarget))playUiHover();
});
menu.addEventListener('focusin',e=>{
 if(!silentFocus21&&uiButton21(e.target)?.matches(':focus-visible'))playUiHover();
});
menu.addEventListener('click',e=>{
 if(menu.inert){e.stopImmediatePropagation();return}
 const button=uiButton21(e.target);
 if(!button)return;
 if(!button.matches('[data-close],#confirmCancel'))uiSounds21[button.dataset.uiSound||'confirm']();
 button.classList.add('is-pulsed');
},true);
function clearUiPulse21(e){
 if(e.animationName==='srButtonPulse'||e.animationName==='srSlotPulse')e.target.classList.remove('is-pulsed');
}
menu.addEventListener('animationend',clearUiPulse21);
menu.addEventListener('animationcancel',clearUiPulse21);
menu.addEventListener('click',e=>{
 const t=e.target;
 const opener=t.closest('[data-sheet]');
 if(opener){openSheet21(opener.dataset.sheet,opener);return}
 if(t.closest('[data-close]')||t.classList.contains('sr-sheet')){closeSheets21();return}
 const ch=t.closest('[data-chapter]');
 if(ch){clearResult21();select21(Number(ch.dataset.chapter));closeSheets21({sound:false,restore:false}).then(()=>focusFront21(startBtn));return}
 const sv=t.closest('[data-save]');if(sv)select21(Number(sv.dataset.save));
});
el.slotCards.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const card=button.closest('[data-slot]');
 const slot=Number(card.dataset.slot);
 const active=slot===srSaveSlots.getActiveSlot();
 try {
  if(button.hasAttribute('data-slot-play')){
   enterSlot21(slot,button);
  } else if(button.hasAttribute('data-slot-backup')){
   backupSlot21=slot;
   $('slotBackupTitle').textContent='档案 '+ROMAN_SLOTS21[slot]+' · 备份';
   el.slotBackupBox.value='';el.slotIoStatus.textContent='';
   openSheet21('sheetSlotBackup',button);
  } else if(button.hasAttribute('data-slot-wipe')){
   srSaveSlots.clearSlot(slot,{intent:{action:'wipe',wiped:slot}});
   if(!active){
    renderSlots21();
    el.slotCards.querySelector('[data-slot-play="'+slot+'"]').focus({preventScroll:true});
    showToast21('已清空档案 '+ROMAN_SLOTS21[slot]);
   }
  } else {
   const ask=button.hasAttribute('data-slot-ask-wipe');
   if(ask){
    const other=wipeRoot21();
    if(other)other.querySelector('[data-slot-cancel]').click();
   }
   card.querySelector('.sr-archive-confirm').hidden=!ask;
   card.querySelector('.sr-archive-actions').hidden=ask;
   card.querySelector(ask?'[data-slot-cancel]':'[data-slot-ask-wipe]').focus({preventScroll:true});
  }
 } catch(error){showToast21(error.message,'warn');}
});
$('slotExport').onclick=()=>{
 try {
  const text=srSaveSlots.exportSlot(backupSlot21);
  el.slotBackupBox.value=text;
  const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='stardust-slot-'+backupSlot21+'.json';
  link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  el.slotIoStatus.textContent='已导出档案 '+ROMAN_SLOTS21[backupSlot21];
 } catch(error){el.slotIoStatus.textContent=error.message;}
};
const importDialog21=$('slotImportConfirm');
$('slotImport').onclick=()=>{
 if(!el.slotBackupBox.value.trim()){el.slotIoStatus.textContent='请先粘贴存档 JSON。';el.slotBackupBox.focus();return}
 $('slotImportQuestion').textContent='将备份导入档案 '+ROMAN_SLOTS21[backupSlot21]+'（槽位 '+backupSlot21+'）？该槽位的原进度会被覆盖。';
 importDialog21.showModal();
 $('slotImportCancel').focus();
};
$('slotImportCancel').onclick=()=>importDialog21.close();
$('slotImportApply').onclick=()=>{
 importDialog21.close();
 try {
  const active=backupSlot21===srSaveSlots.getActiveSlot();
  srSaveSlots.importSlot(backupSlot21,el.slotBackupBox.value,{intent:{action:'openSaves',imported:backupSlot21}});
  if(!active){
   closeSheets21({sound:false,restore:false}).then(()=>focusFront21(el.slotCards.querySelector('[data-slot-backup="'+backupSlot21+'"]')));
   renderSlots21();
   showToast21('已导入档案 '+ROMAN_SLOTS21[backupSlot21]);
  }
 } catch(error){el.slotIoStatus.textContent='导入失败：'+error.message;}
};
const wipeRoot21=()=>el.slotCards.querySelector('.sr-archive-confirm:not([hidden])');
UIManager.register('wipeConfirm21',{
 priority:80,root:wipeRoot21,
 initial:()=>wipeRoot21().querySelector('[data-slot-cancel]'),
 back:()=>wipeRoot21().querySelector('[data-slot-cancel]').click()
});
UIManager.register('slotImportConfirm',{
 priority:80,initial:()=>$('slotImportCancel'),back:()=>importDialog21.close()
});
for(const sheet of menu.querySelectorAll('.sr-sheet')){
 UIManager.register(sheet.id,{
  priority:sheet.getAttribute('role')==='alertdialog'||sheet.id==='exitConfirm'?70:30,
  back:()=>closeSheets21()
 });
}
UIManager.register('frontEnd',{
 priority:1,visible:()=>!menu.classList.contains('hide'),
 back(){
  if(!el.archive.hidden)$('saveSelectBack').click();
  else if(!el.lobby.hidden)$('lobbyBack').click();
  else if(!el.farewell.hidden)$('wakeMenu').click();
 },
 onKey(e){
  if(frontBusy21||launching21||menu.inert||menu.querySelector('.sr-sheet.is-leaving'))return true;
  if(e.code==='F9'){devTools.hotkey(e);return true}
  const dir=UIManager.directions[e.code];
  if(!dir||!e.code.startsWith('Arrow')||!el.saves.contains(document.activeElement))return false;
  const list=[...el.saves.children],i=list.indexOf(document.activeElement);
  const next=list[(i+(['up','left'].includes(dir)?-1:1)+list.length)%list.length];
  next.click();el.saves.querySelector('[data-save="'+next.dataset.save+'"]')?.focus();return true;
 }
});
startBtn.addEventListener('click',primary21);
el.restart.addEventListener('click',()=>confirm21(selectedLevel));
const keysFor21=window.stardustKeyLabel72;
function combatPage96(show){
 $('allGuide96').hidden=show;$('combatGuide96').hidden=!show;
 $('combatTab96').setAttribute('aria-expanded',String(show));
 $('combatTab96').textContent=show?'← 全部操作':'战斗与冲刺 →';
}
$('combatTab96').onclick=()=>combatPage96($('combatGuide96').hidden);
function guide21(){
 combatPage96(false);
 for(const dt of document.querySelectorAll('#guideKeys [data-act],#combatGuide96 [data-act]')){const a=dt.dataset.act;dt.textContent=a==='move'?keysFor21('left')+' / '+keysFor21('right'):keysFor21(a)||dt.textContent}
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
   el.coach.style.opacity=!player.on||Math.abs(player.vx)>10?'.32':'1';
   if(Math.abs(player.x-x0)>70)mark('move');
   if(done.move&&!player.on&&player.vy<-120)mark('jump');
   // 第一处互动在路的前方；会移动和跳跃后，给 40 秒找它，之后安静收起。
   if(done.move&&done.jump&&!done.interact&&performance.now()-since>40000){guideStore455('stardust_tutorial455',true);hide();return}
  }
  raf=requestAnimationFrame(tick);
 }
 document.addEventListener('click',e=>{if(active&&e.target.closest('#moonInteract,#forestAction,#forgeAction460'))mark('interact')},true);
 UIManager.game(e=>{if(active&&e.code==='KeyR'&&prompt())mark('interact')},5);
 $('coachSkip').onclick=()=>{guideStore455('stardust_tutorial455',true);hide()};
 return {start(){hide();if(touch97()||tutorialRead455||level===0&&morning96.done)return;clearTimeout(doneTimer);done={};x0=player.x;since=performance.now();el.coach.classList.remove('sr-coach-done');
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
addEventListener('resize',()=>{if(!menu.classList.contains('hide')&&el.archive.hidden)menuDust21.size()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)menuDust21.stop();else if(!menu.classList.contains('hide')&&el.archive.hidden)menuDust21.start()});
function menuArt21(){
 const layers=[['sr-sky',art_sky],['sr-far',art_far],['sr-mid',art_mid],['sr-vines',art_vines]];
 const art=Promise.all(layers.map(([,i])=>i.decode().catch(()=>{}))).then(()=>{for(const [cls,i] of layers)menu.querySelector('.'+cls).style.backgroundImage='url("'+i.src+'")';menu.dataset.art='on'});
 if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const ls=[['.sr-far',5],['.sr-mid',10],['.sr-vines',18]].map(([s,k])=>[menu.querySelector(s),k]);
  menu.addEventListener('pointermove',e=>{const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;for(const [n,k] of ls)n.style.transform='translate3d('+(-dx*k)+'px,'+(-dy*k*.4)+'px,0)'});
 }
 return art;
}

/* 只读探针：给验收脚本读当前状态，不改任何东西。 */
window.stardustProbe21=()=>({level,playing,portraitPaused,tutorialOpen455,won,selectedLevel,x:player?Math.round(player.x):null,y:player?Math.round(player.y):null,cam:Math.round(cam),score,menu:!menu.classList.contains('hide'),forgeMap:forgeMap460,bgm:musicCurrent451?{paused:musicCurrent451.paused,src:bgms.indexOf(musicCurrent451)}:null});

menu21={returnMorning(){menu.classList.remove('hide');showLobby21();syncTitleBgm43()},launch:launch21,home:home21,result:result21,render:render21,writeRecent:writeRecent21,
 init(){
  const ready=()=>{
   menu.dataset.boot='ready';
   for(const button of el.cover.querySelectorAll('.sr-title-nav button'))button.disabled=false;
   refresh21();selectedLevel=pickDefault21();
   const art=menuArt21();
   const intent=srSaveSlots.consumeIntent();
   if(intent?.action==='lobby'){
    withFrontTransition21(async()=>{
     el.curtain.hidden=false;
     prepareLobby21();setScreen21(el.lobby);
     await art;
     el.curtain.classList.add('is-leaving');
     await afterMotion21(el.curtain);
     el.curtain.hidden=true;
     el.curtain.classList.remove('is-leaving');
     return startBtn;
    });
    delete menu.dataset.arrival;
    return;
   }
   delete menu.dataset.arrival;
   if(intent?.action==='wipe'||intent?.action==='openSaves'){
    const focus=prepareArchives21();setScreen21(el.archive);focusFront21(focus);
    if(intent.wiped)showToast21('已清空档案 '+ROMAN_SLOTS21[intent.wiped]);
    if(intent.imported)showToast21('已导入档案 '+ROMAN_SLOTS21[intent.imported]);
    return;
   }
   if(intent?.action==='launch'){
    showLobby21();
    go21({chapter:Math.max(0,Math.min(CH21.length-1,Number(intent.chapter)||0)),resume:!!intent.resume});
    return;
   }
   setScreen21(el.cover);
   if(matchMedia('(pointer:fine)').matches)focusFront21($('menuStart'));
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
 }};
}

