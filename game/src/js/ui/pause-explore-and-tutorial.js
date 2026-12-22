/* 唯一的退出路径：设置里的「返回主菜单」、竖屏暂停卡、Esc / 退格都调用它。
   以前三层包装改写了这个名字，而两个按钮在包装之前就绑定了旧函数，只走到最底层；
   Esc 走全链，第三章写档两次。现在各章的退场清理都写在这里，不再包装。
   顺序：存档一次 → 停止游戏循环 → 收起浮层和章节临时场景 → 显示菜单 → 释放全屏与方向锁。
   HUD（工厂状态条、预览20 提示条、探索栏）由每帧的 supplyHud452 按 playing 同步，这里不重复隐藏。 */
function returnToChapters(){
  if(!playing)return;
  const from=level;
  const saved=from===3?(windWrite23()?'auto':false):from===2?forgeSave460():from===1?forestWrite():from===0?'auto':null;
  playing=false;won=false;portraitPaused=false;
  window.stardustCloseOptions448?.();mobile05CloseMore();
  if(moonJournalOpen)moonSetJournal(false);
  if(forgeMap460)forgeShowMap460(false);
  dialogue18.hidden=true;bagOpen459=false;bag459.classList.add('hide');learn455.classList.add('hide');tutorialOpen455=false;
  if(forgeRide12){clearInterval(forgeRideTimer12);forgeRide12=null}
  forgeRidePanel12.hidden=true;forgeRetryPanel09.hidden=true;
  if(forgeWarden17)forgeWardenReset17();
  forestCleanup();moonJournalButton.classList.add('hide');moonInteract.classList.add('hide');
  document.body.classList.remove('moon-playing','portrait-paused');moonChapterTag.style.opacity='0';moonToast.classList.remove('shown');
  portraitGuard.classList.add('hide');backBtn.classList.add('hide');padSizeBtn.classList.add('hide');
  resetButtons();stopBgm();
  selectedLevel=from;menu.classList.remove('hide');menu21.home(from,saved);
  leaveFullscreen();
}
backBtn.addEventListener('click',()=>returnToChapters());
leaveWide.addEventListener('click',()=>returnToChapters());
resumeWide.addEventListener('click',()=>{requestWidePlay()});

// Browser back often exits Android fullscreen automatically; present a pause
// screen instead of rendering an unreachable horizontal level in portrait.
addEventListener('resize',()=>{updatePortraitGuard()});
addEventListener('orientationchange',()=>setTimeout(()=>{resize();updatePortraitGuard()},120));
document.addEventListener('fullscreenchange',()=>setTimeout(()=>{resize();updatePortraitGuard()},120));
document.addEventListener('webkitfullscreenchange',()=>setTimeout(()=>{resize();updatePortraitGuard()},120));
addEventListener('keydown',e=>{
  if(e.key==='Escape'||e.key==='Backspace'){
  if(performance.now()<(window.stardustFullscreenExitUntil4410||0))return;
  if(e.key==='Escape'&&(document.fullscreenElement||document.webkitFullscreenElement))return;
    if(playing&&!moonJournalOpen&&!forestJournalOpen&&!tutorialOpen455){e.preventDefault();srPause21(true)}
  }
});

startBtn.onclick=()=>{
  level=selectedLevel;trackIndex=level%7;
  initAudio();if(music&&music.state==='suspended')music.resume();
  moonSetJournal(false);moonJournalButton.classList.add('hide');moonInteract.classList.add('hide');
  setup();resize();menu.classList.add('hide');backBtn.classList.remove('hide');document.body.classList.toggle('moon-playing',level===0);if(level===0){moonSay('🌙 月影遗迹 · 跟随星灯探索',3.1);}else moonChapterTag.style.opacity='0';
  padSizeBtn.classList.remove('hide');
  playing=true;syncTitleBgm43();startBgm();last=performance.now();dispatchEvent(new Event('resize'));
  updatePortraitGuard();
  // v4.4.7: start in the current view; fullscreen is an explicit button choice.
};
document.addEventListener('stardust-settings-state',()=>{
 resetButtons();
 if(window.stardustSettingsPaused){for(const a of bgms)a.pause();fade458=null}
 else if(playing&&!portraitPaused&&!moonJournalOpen&&!forestJournalOpen&&!tutorialOpen455)resumeMusicAtPosition();
});
// UI-only exploration revision. Geometry, combat, chapter saves and music remain unchanged.
let tutorialOpen455=false, tutorialPage455=0, guideCues455=false;
const portalPalette455={'根系枢纽':'#8ff5e2','巨树心室':'#c7b5ff','树干回廊':'#efc987','萤火隐庭':'#e4eda4','树冠钟台':'#a9caff','引流轮':'#9fd3ac','树干中庭':'#f0b4ce','苔光庭院':'#b9d5ed','幽林入口':'#c5dcba'};
for(const gate of forestPortals){gate.destination455=gate.name.split(' · ')[0];gate.color=portalPalette455[gate.destination455]||'#b8dddd'}
const guideRead455=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}};
let tutorialRead455=guideRead455('stardust_tutorial455',false);
const guideStore455=(k,v)=>{if(k==='stardust_tutorial455')tutorialRead455=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let explored455=new Set(guideRead455('stardust_explored455',[]).filter(x=>typeof x==='string'&&/^-?\d+:-?\d+$/.test(x)).slice(0,1200));
const dock455=document.createElement('nav');dock455.id='explorerDock455';dock455.setAttribute('aria-label','探索工具');document.body.appendChild(dock455);
const help455=document.createElement('button');help455.id='learn455';help455.textContent='怎么玩';help455.type='button';
dock455.append(forestJournalButton,moonJournalButton,nectarButton452,help455);
const learn455=document.createElement('section');learn455.id='tutorial455';learn455.className='hide';learn455.setAttribute('role','dialog');learn455.setAttribute('aria-modal','true');learn455.setAttribute('aria-labelledby','learnTitle455');
learn455.innerHTML='<article><header><small>随时可以重看</small><button id="learnClose455">返回游戏 ×</button></header><div id="learnPicture455" aria-hidden="true"></div><h2 id="learnTitle455"></h2><p id="learnCopy455"></p><div id="learnTabs455"></div><footer><button id="learnPrev455">上一张</button><span id="learnCount455"></span><button id="learnNext455">下一张</button></footer></article>';
document.body.appendChild(learn455);
let tutorialFocus455=null,lastMapCamera455='';
function readable455(a){const key=Object.keys(km).find(k=>km[k]===a);return key?stardustReadable(key):a}
function lessonCards455(){return [
 ['先走，再看，靠近再互动','方向键 / A、D 移动；'+readable455('jump')+' 跳跃，空中再按一次可二段跳。先找苔光亮边的平台。','→　♟　↗','移动'],
 ['看见按钮，再按互动','靠近星灯、树洞或机关，底部才会出现互动按钮。按 R 或直接点它；没有按钮时，不用反复按。','♟　✧　[R]','互动'],
 ['星屑是奖励，不是门票','碰到金色菱形就能收集。8 枚：吸取附近星屑更方便；16 枚：获得星徽。两档各补一瓶星露瓶，最多存两瓶。不用全收集也能通关。','✦　8　→　16','星屑'],
 ['星灯存进度，星露瓶补星能','在星灯旁按 R：回血、记录位置。星能不足时按 '+readable455('heal')+' 或点星露瓶，恢复 4 格星能。站定后按 F 凝息，消耗 4 格星能恢复 2 颗心。','✧　♥　♧','生存'],
 ['亮叶藤可以爬，普通垂藤是背景','贴近亮叶藤，按住 '+readable455('aimUp')+' 抓住；上下攀爬，按跳跃松手，爬到顶会翻上枝台。'+readable455('attack')+' 近战；'+readable455('ranged')+' 远程。','↑　❧　↓','藤与战斗'],
 ['工具可以随时打开','点底部按钮查看地图、使用星露瓶或重看操作。靠近物件再互动，遇到锁门先看提示；详细线索在地图中按需查看。','地图　♧　怎么玩','工具'],
 ['迷路时，先看看自己在哪','点「地图」看附近走过的平台和自己的位置。暗处表示还没探索；故事与线索收在折叠栏。需要帮助时，可手动打开落脚提示。','▰　●你　▰','地图']
 ]}
function renderLesson455(){const cards=lessonCards455(),c=cards[tutorialPage455];document.getElementById('learnPicture455').textContent=c[2];document.getElementById('learnTitle455').textContent=c[0];document.getElementById('learnCopy455').textContent=c[1];document.getElementById('learnCount455').textContent=(tutorialPage455+1)+' / '+cards.length;document.getElementById('learnPrev455').disabled=tutorialPage455===0;document.getElementById('learnNext455').textContent=tutorialPage455===cards.length-1?'开始探索':'下一张';const tabs=document.getElementById('learnTabs455');tabs.replaceChildren();cards.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c[3];b.setAttribute('aria-pressed',String(i===tutorialPage455));b.onclick=()=>{tutorialPage455=i;renderLesson455()};tabs.appendChild(b)})}
function openLesson455(){if(!playing||portraitPaused||window.stardustSettingsPaused)return;tutorialFocus455=document.activeElement;if(forestJournalOpen)forestCloseJournal();if(moonJournalOpen)moonSetJournal(false);tutorialOpen455=true;resetButtons();for(const a of bgms)a.pause();fade458=null;learn455.classList.remove('hide');renderLesson455();document.getElementById('learnClose455').focus();explorerLayout455()}
function closeLesson455(){tutorialOpen455=false;learn455.classList.add('hide');resetButtons();guideStore455('stardust_tutorial455',true);if(playing&&!portraitPaused&&!window.stardustSettingsPaused)resumeMusicAtPosition();if(tutorialFocus455?.isConnected)tutorialFocus455.focus();explorerLayout455()}
help455.onclick=openLesson455;document.getElementById('learnClose455').onclick=closeLesson455;
addEventListener('keydown',e=>{if(tutorialOpen455&&dialogue18.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeLesson455()}},true);
document.getElementById('learnPrev455').onclick=()=>{tutorialPage455=Math.max(0,tutorialPage455-1);renderLesson455()};
document.getElementById('learnNext455').onclick=()=>{if(tutorialPage455===lessonCards455().length-1)closeLesson455();else{tutorialPage455++;renderLesson455()}};
learn455.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeLesson455()}if(e.key==='Tab'){const bs=[...learn455.querySelectorAll('button:not(:disabled)')],first=bs[0],last=bs.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
function explorerLayout455(){const visible=playing&&level<2&&!portraitPaused&&!moonDeath&&!won&&!window.stardustSettingsPaused&&!forestJournalOpen&&!moonJournalOpen&&!tutorialOpen455;dock455.hidden=!visible;document.body.classList.toggle('learning455',tutorialOpen455);forestJournalButton.textContent='地图 · M';moonJournalButton.textContent='地图 · M';help455.textContent=tutorialRead455?'怎么玩 · F1':'怎么玩 · 新 · F1';if(visible&&level===1){const cell=Math.floor(cam/400)+':'+Math.floor(camY/350)+':'+Math.round(W/scale)+':'+Math.round(H/scale);if(lastMapCamera455!==cell){lastMapCamera455=cell;for(let x=Math.floor(cam/400);x<=Math.floor((cam+W/scale)/400);x++)for(let y=Math.floor(camY/350);y<=Math.floor((camY+H/scale)/350);y++)explored455.add(x+':'+y);guideStore455('stardust_explored455',[...explored455].slice(-1200))}}}
const oldSupply455=supplyHud452;supplyHud452=function(){oldSupply455();explorerLayout455()};
const oldCue455=forestDrawRouteCue448;forestDrawRouteCue448=function(next){if(guideCues455)oldCue455(next)};
let mapView455='near';
function renderMap455(){
 const box=document.getElementById('map455');if(!box)return;const feet=player.y+player.h;
 const bounds=mapView455==='surface'?[0,-2900,7800,3650]:mapView455==='roots'?[700,580,3400,1200]:[Math.max(0,player.x-850),feet-500,1700,1000];
 const [x0,y0,w,h]=bounds,k=Math.min(740/w,360/h),px=x=>400-w*k/2+(x-x0)*k,py=y=>210-h*k/2+(y-y0)*k;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const known=(x,y)=>explored455.has(Math.floor(x/400)+':'+Math.floor(y/350));
 const fog=[...explored455].map(key=>{const [x,y]=key.split(':').map(Number);return '<rect x="'+px(x*400)+'" y="'+py(y*350)+'" width="'+400*k+'" height="'+350*k+'"/>'}).join('');
 let shapes='';for(const p of platforms){if(p.gone)continue;shapes+='<rect x="'+px(p.x)+'" y="'+py(p.y)+'" width="'+Math.max(2,p.w*k)+'" height="'+Math.max(3,p.h*k)+'" fill="'+(p.forestSeal||p.id==='root-gate'?'#e0a379':'#82bcb2')+'"/>'}
 for(const v of FOREST_VINES45)if(forestVineActive451(v))shapes+='<path d="M'+px(v.x)+' '+py(v.top)+'V'+py(v.bottom)+'" stroke="#b3d983" stroke-width="3"/>';
 let marks='';const labels=[];for(const cp of forestCheckpoints){if(!known(cp.x,cp.y))continue;const x=px(cp.x),y=py(cp.y);if(x<30||x>770||y<40||y>360)continue;marks+='<path d="M'+x+' '+(y-13)+'l7 7 -7 7 -7 -7Z" fill="#9be9e4"/>';if(!labels.some(n=>Math.abs(n[0]-x)<115&&Math.abs(n[1]-y)<38)){labels.push([x,y]);marks+='<text x="'+Math.max(90,Math.min(710,x))+'" y="'+(y-23)+'" text-anchor="middle" fill="#d5eae4" font-size="14">'+esc(FOREST_CP_NAMES[cp.id])+'</text>'}}
 const x=px(player.x+14),y=py(feet);if(x>=20&&x<=780&&y>=20&&y<=410){const labelX=Math.max(75,Math.min(725,x)),labelY=Math.min(375,y+26);marks+='<circle cx="'+x+'" cy="'+(y-8)+'" r="9" fill="#ffe39f" stroke="#fff9d9" stroke-width="3"/><rect x="'+(labelX-48)+'" y="'+(labelY-18)+'" width="96" height="25" rx="7" fill="#1c3034" stroke="#f0d9a0"/><text x="'+labelX+'" y="'+labelY+'" text-anchor="middle" fill="#ffe39f" font-size="16">你在这里</text>'}
 const cellsInView=[...explored455].some(k=>{const [x,y]=k.split(':').map(Number);return x*400<x0+w&&(x+1)*400>x0&&y*350<y0+h&&(y+1)*350>y0});
 if(!cellsInView)marks+='<text x="400" y="200" text-anchor="middle" fill="#bcd4cc" font-size="21">这里还没有探索记录</text><text x="400" y="238" text-anchor="middle" fill="#91b5af" font-size="16">点「附近」回到你的位置</text>';
 box.innerHTML='<svg viewBox="0 0 800 420" role="img" aria-label="按真实位置绘制的已探索平台地图"><defs><clipPath id="exploredClip455">'+fog+'</clipPath><clipPath id="mapFrame455"><rect x="20" y="20" width="760" height="380" rx="10"/></clipPath></defs><rect width="800" height="420" rx="14" fill="#071d26"/><g clip-path="url(#mapFrame455)"><g clip-path="url(#exploredClip455)">'+shapes+'</g>'+marks+'</g></svg>';
}
const oldRender455=forestRenderJournal;forestRenderJournal=function(){oldRender455();let ui=document.getElementById('exploration455');if(!ui){const article=forestJournal.querySelector('article');article.querySelector('h2').textContent='森林地图';article.querySelector('h2+p').hidden=true;ui=document.createElement('section');ui.id='exploration455';ui.innerHTML='<div id="mapTabs455"><button data-view="near">附近</button><button data-view="surface">地表</button><button data-view="roots">地下</button></div><div id="map455"></div><p class="legend455">● 你的位置　◆ 星灯　绿线：可攀藤　暗处：尚未探索</p><p id="where455"></p><div id="clues455"></div><button id="cue455">落脚提示：关闭</button> <button id="journalHelp455">怎么玩</button><details id="oldNotes455"><summary>故事、收藏与详细线索</summary></details>';document.getElementById('forestCurrentGoal').before(ui);const details=ui.querySelector('details');for(const id of ['forestCurrentGoal','forestJournalText','forestJournalKeys'])details.appendChild(document.getElementById(id));document.getElementById('forestRouteMap').hidden=true;ui.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{mapView455=b.dataset.view;renderMap455();ui.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mapView455)))});document.getElementById('cue455').onclick=()=>{guideCues455=!guideCues455;document.getElementById('cue455').textContent='落脚提示：'+(guideCues455?'开启':'关闭')};document.getElementById('journalHelp455').onclick=openLesson455}
 document.getElementById('where455').textContent='所在：'+(rootRoom454()?.name||FOREST_AREA_NAMES[forestCurrentArea()]||'森林')+' · 最近星灯：'+FOREST_CP_NAMES[forestState.checkpoint];
 const clue=document.getElementById('clues455');clue.replaceChildren();const p=forestState;const items=rootRoom454()?[['古树复苏 · 秘境支线',p.rootBloom454?'古树已经复苏！星露瓶已永久扩容至 3 瓶并获赠「春脉回春」刻印，右侧新生天藤通回地面。':'需要幽蓝林种、上层引水与清开潜流枯枝；复苏后可获永久星露扩容与专属星灯刻印。'],['准备情况',(p.seed?'✓':'○')+' 林种　'+(p.windLift?'✓':'○')+' 引水　'+(p.rootClog454?'✓':'○')+' 清堵　'+(p.rootCache66?'✓':'○')+' 雨室星匣']]:[['主路',forestObjective447().title],['地下古树 · 秘境',p.rootBloom454?'已复苏 ✓（星露瓶上限 3 · 刻印「春脉回春」已习得）':'入口东侧密林或任意星门「园丁支路」可探访 · 进度：'+(p.seed?'✓':'○')+'林种 '+(p.windLift?'✓':'○')+'引水 '+(p.rootClog454?'✓':'○')+'清堵']];for(const [a,b] of items){const row=document.createElement('p'),strong=document.createElement('strong');strong.textContent=a+'　';row.append(strong,document.createTextNode(b));clue.appendChild(row)}renderMap455();ui.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mapView455)));
};

// Milestone sound effects: generated locally; no additional media download or BGM replacement.
let milestoneSound456=guideRead455('stardust_milestoneSound456',true)!==false;
let lastMilestone456=-100;
const milestoneVoices456=new Set();
function stopMilestone456(){for(const n of milestoneVoices456){try{n.stop()}catch{}}milestoneVoices456.clear()}
function milestoneNote456(freq,offset,duration,gain,ratio=1){
 const at=music.currentTime+offset,o=music.createOscillator(),v=music.createGain();o.type='sine';o.frequency.setValueAtTime(freq*ratio,at);v.gain.setValueAtTime(.00001,at);v.gain.exponentialRampToValueAtTime(Math.max(.00002,gain),at+.006);v.gain.exponentialRampToValueAtTime(.00001,at+duration);o.connect(v);v.connect(music.master);milestoneVoices456.add(o);o.onended=()=>{milestoneVoices456.delete(o);o.disconnect();v.disconnect()};o.start(at);o.stop(at+duration+.04);
}
// v5.9.0 预览63：全套主线道具开启宏大真乐器音效 + 柔和漫射光浪与飘叶演出
const milestoneFx63=[];
function triggerMilestoneFx63(kind,wx,wy){
 const cfg={
  bell:{dur:5.6,col1:'rgba(255,244,186,',col2:'rgba(255,212,118,',waves:4,shake:7.5,petals:34},
  echo:{dur:3.5,col1:'rgba(182,248,255,',col2:'rgba(148,255,222,',waves:3,shake:4.8,petals:24},
  seed:{dur:3.6,col1:'rgba(165,255,204,',col2:'rgba(255,242,175,',waves:3,shake:4.2,petals:28},
  sigil:{dur:3.2,col1:'rgba(155,255,218,',col2:'rgba(255,238,162,',waves:2,shake:4.0,petals:22},
  flask:{dur:2.0,col1:'rgba(185,252,255,',col2:'rgba(255,246,192,',waves:2,shake:2.4,petals:16}
 }[kind]||{dur:2.8,col1:'rgba(255,242,185,',col2:'rgba(155,255,220,',waves:2,shake:3.5,petals:20};
 const ps=[];
 for(let i=0;i<cfg.petals;i++){
  const a=Math.random()*Math.PI*2,sp=45+Math.random()*165;
  ps.push({x:wx,y:wy-45,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-45,r:2+Math.random()*3.5,gold:i%2===0,ph:Math.random()*6.28});
 }
 milestoneFx63.push({kind,wx,wy:wy-52,t:0,dur:cfg.dur,cfg,ps});
 shake=Math.max(shake,cfg.shake);
}
function drawMilestoneFx63(){
 if(!milestoneFx63.length)return;
 g.save();g.globalCompositeOperation='lighter';
 for(let i=milestoneFx63.length-1;i>=0;i--){
  const f=milestoneFx63[i];f.t+=.016;
  if(f.t>=f.dur){milestoneFx63.splice(i,1);continue}
  const u=f.t/f.dur,env=Math.min(1,f.t/.22)*Math.pow(1-u,1.35);
  const sx=(f.wx-cam)*scale,sy=(f.wy-camY)*scale;
  // 柔和无硬边全屏光漫射（与水彩手绘古林完美融合）
  const rad=Math.max(W,H)*(.38+.52*Math.sin(Math.min(1,u*1.8)*Math.PI*.5));
  const rg=g.createRadialGradient(sx,sy,10,sx,sy,rad);
  rg.addColorStop(0,f.cfg.col1+(env*.42).toFixed(3)+')');
  rg.addColorStop(.45,f.cfg.col2+(env*.18).toFixed(3)+')');
  rg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=rg;g.fillRect(0,0,W,H);
  // 错峰扩散的柔和羽化声浪光带（非生硬几何细线）
  for(let w=0;w<f.cfg.waves;w++){
   const wt=f.t-w*.48;if(wt<=0||wt>2.2)continue;
   const wk=wt/2.2,wr=45+wk*Math.max(W,H)*.78,wa=Math.sin(wk*Math.PI)*(1-wk)*.34;
   const band=g.createRadialGradient(sx,sy,Math.max(1,wr-42),sx,sy,wr+26);
   band.addColorStop(0,'rgba(0,0,0,0)');
   band.addColorStop(.55,f.cfg.col1+wa.toFixed(3)+')');
   band.addColorStop(1,'rgba(0,0,0,0)');
   g.fillStyle=band;g.beginPath();g.arc(sx,sy,wr+26,0,7);g.fill();
  }
  // 飘舞暖金/翠绿发光林叶与星芒
  for(const p of f.ps){
   p.x+=p.vx*.016;p.y+=p.vy*.016;p.vx*=.985;p.vy=p.vy*.985+18*.016;
   const px=(p.x-cam)*scale,py=(p.y-camY)*scale;
   g.globalAlpha=env*(.65+.35*Math.sin(time*8+p.ph));
   g.fillStyle=p.gold?'#fff0a8':'#a2ffde';
   g.save();g.translate(px,py);g.rotate(time*2.6+p.ph);
   g.beginPath();g.ellipse(0,0,p.r*1.8,p.r*.75,0,0,7);g.fill();
   g.restore();
  }
  g.globalAlpha=1;
 }
 g.restore();
}
{const prevM63=typeof srOverlay21==='function'?srOverlay21:null;if(prevM63)srOverlay21=function(){prevM63();drawMilestoneFx63()}}
function playMilestone456(kind){
 if(!milestoneSound456||muted||!music||music.state!=='running'||tutorialOpen455||window.stardustSettingsPaused)return false;
 if(music.currentTime-lastMilestone456<.45)return false;lastMilestone456=music.currentTime;
 if(kind==='bell'){
  triggerMilestoneFx63('bell',4330,-2000);
  if(typeof sfx==='function'&&sfxBuffers50.has('crown_bell')){sfx('crown_bell');return true}
 }else if(kind==='echo'){
  triggerMilestoneFx63('echo',5230,-2240);
  if(typeof sfx==='function'&&sfxBuffers50.has('echo_stone')){sfx('echo_stone');return true}
 }else if(kind==='sigil'){
  triggerMilestoneFx63('sigil',560,-260);
  if(typeof sfx==='function'&&sfxBuffers50.has('seed_bloom')){sfx('seed_bloom');return true}
 }
 if(kind==='bell'){
  for(const [ratio,gain,duration] of [[1,.35,3.8],[2.76,.17,2.8],[5.4,.065,1.8],[8.93,.022,.8]])milestoneNote456(392,0,duration,gain,ratio);
  milestoneNote456(196,.025,2.8,.16);
 }else if(kind==='valve'){
  for(let i=0;i<6;i++){milestoneNote456(120+i*9,i*.11,.12,.12);milestoneNote456(900-i*55,.18+i*.13,.25,.035)}
  for(const [i,f] of [293.66,440,587.33].entries())milestoneNote456(f,.7+i*.13,.8,.09);
 }else if(kind==='echo'){
  for(const [i,f] of [196,392,587.33,783.99,1174.66].entries())for(let j=0;j<4;j++)milestoneNote456(f,i*.105+j*.43,1.9,(i===0?.13:.11)*Math.pow(.48,j));
 }else{
  for(const [i,f] of [293.66,369.99,440,587.33].entries())milestoneNote456(f,i*.12,1.2,i===3?.16:.12);
 }
 return true;
}
const soundButton456=document.createElement('button');soundButton456.id='milestoneSound456';soundButton456.type='button';
function soundLabel456(){soundButton456.textContent='♬ 机关音效'+(milestoneSound456?'开':'关');soundButton456.setAttribute('aria-pressed',String(milestoneSound456))}
soundLabel456();soundButton456.onclick=()=>{milestoneSound456=!milestoneSound456;guideStore455('stardust_milestoneSound456',milestoneSound456);if(!milestoneSound456)stopMilestone456();soundLabel456()};
const mountSound456=()=>document.getElementById('gameSettingsBar')?.appendChild(soundButton456);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mountSound456,0),{once:true});else setTimeout(mountSound456,0);
const originalMute456=muteBtn.onclick;muteBtn.onclick=()=>{originalMute456();if(muted)stopMilestone456()};
const interactBefore456=forestInteract;forestInteract=function(){
 const before={sigil:forestState.sigil,windLift:forestState.windLift,crownBell:forestState.crownBell,echo:forestState.echo},t=forestTarget;
 interactBefore456();
 if(!before.crownBell&&forestState.crownBell)playMilestone456('bell');
 else if(!before.windLift&&forestState.windLift)playMilestone456('valve');
 else if(!before.echo&&forestState.echo)playMilestone456('echo');
 else if(!before.sigil&&forestState.sigil)playMilestone456('sigil');
 else if(t?.kind==='bell'&&forestState.windLift&&forestState.crownBell&&playing&&!tutorialOpen455&&!window.stardustSettingsPaused)playMilestone456('bell');
};forestAction.onclick=forestInteract;
const oldDrawPlatform456=forestDrawPlatform;forestDrawPlatform=function(b){
 if(b.seal!=='court')return oldDrawPlatform456(b);
 g.save();g.fillStyle='#34423bd9';g.fillRect(b.x-4,b.y,34,b.h);g.strokeStyle='#9c9671';g.lineWidth=7;for(const dx of [0,26]){g.beginPath();g.moveTo(b.x+dx,b.y+b.h);g.bezierCurveTo(b.x+dx-14,b.y+b.h*.65,b.x+dx+13,b.y+b.h*.3,b.x+dx,b.y);g.stroke()}
 g.strokeStyle='#aba075';g.lineWidth=3;for(let y=b.y+20;y<b.y+b.h;y+=40){g.beginPath();g.moveTo(b.x,y);g.lineTo(b.x+26,y+24);g.moveTo(b.x+26,y);g.lineTo(b.x,y+24);g.stroke()}
 g.fillStyle='#ead9a5';g.fillRect(b.x+5,FOREST_FLOOR-100,16,18);g.strokeStyle='#ead9a5';g.lineWidth=3;g.beginPath();g.arc(b.x+13,FOREST_FLOOR-103,7,Math.PI,0);g.stroke();
 if(Math.abs(player.x-b.x)<230&&Math.abs(player.y+player.h-FOREST_FLOOR)<200){const missing=[];if(!forestState.sigil)missing.push('根印');if(!forestState.crownBell)missing.push('林光钟');if(!forestState.echo)missing.push('回声石');g.font='12px system-ui';g.textAlign='center';g.fillStyle='#fff0bc';g.fillText('庭院封印 · 尚缺'+missing.join(' / '),b.x-50,FOREST_FLOOR-130)}g.restore();
};
// Tutorials explain controls and tools; place-specific objectives remain in the journal.
const baseCards456=lessonCards455;lessonCards455=function(){return baseCards456().map((c,i)=>i===5?['看懂工具，再自由探索','地图上的金点是你，菱形是星灯；暗处表示尚未记录。遇到锁住的门，靠近看提示；可以先走别的路。线索放在地图里，不用背教程。','● 你　◆ 星灯　▰ 平台','工具']:c)};

const moonDuelMusic457=new Audio('assets/audio/moon-warden.mp3');moonDuelMusic457.loop=true;moonDuelMusic457.preload='none';moonDuelMusic457.setAttribute('playsinline','');bgms.push(moonDuelMusic457);
let moonDuelEnabled457=guideRead455('stardust_moonDuel43',false)===true;
const originalActive457=activeBgm451;activeBgm451=function(){return level===0&&boss?.alive&&boss.engaged451&&moonDuelEnabled457?moonDuelMusic457:originalActive457()};
const duelChoice457=document.createElement('button');duelChoice457.id='moonDuelChoice457';duelChoice457.type='button';
function duelLabel457(){duelChoice457.textContent=moonDuelEnabled457?'♪ 守望者：月轮之誓':'♪ 守望者：随第一章配乐';duelChoice457.setAttribute('aria-pressed',String(moonDuelEnabled457))}
duelLabel457();duelChoice457.onclick=()=>{moonDuelEnabled457=!moonDuelEnabled457;guideStore455('stardust_moonDuel43',moonDuelEnabled457);duelLabel457();stopBgm();musicCurrent451=null;if(playing&&!window.stardustSettingsPaused&&!tutorialOpen455&&!moonJournalOpen&&!portraitPaused)startBgm()};
const mountDuel457=()=>document.getElementById('gameSettingsBar')?.appendChild(duelChoice457);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mountDuel457,0),{once:true});else setTimeout(mountDuel457,0);

// Forest music uses original acoustic recordings (exploration, warden, root hymn).
let fade458=null,rootCueEnd458=0;
const forestExplore53=new Audio('assets/audio/forest-exploration.mp3'),forestBoss458=new Audio('assets/audio/forest-warden.mp3'),rootHymn458=new Audio('assets/audio/root-hymn.mp3'),nestTrialBgm62=new Audio('assets/audio/nest-trial.mp3');
forestExplore53.loop=true;forestBoss458.loop=true;nestTrialBgm62.loop=true;
for(const a of [forestExplore53,forestBoss458,rootHymn458,nestTrialBgm62]){a.preload='none';a.setAttribute('playsinline','');bgms.push(a)}
let forestMusic458=true;
try{forestMusic458=localStorage.getItem('stardust_forest_music458')!=='off'}catch{}
const priorMusic458=activeBgm451;
activeBgm451=function(){if(level===1&&forestMusic458){if(forestBattle&&boss?.alive)return forestBoss458;if(typeof nestTrialActive62==='function'&&nestTrialActive62())return nestTrialBgm62;if(time<rootCueEnd458)return rootHymn458;return forestExplore53}return priorMusic458()};
const priorRootInteract458=forestRootInteract454;
forestRootInteract454=function(...args){const before=forestState.rootBloom454;const result=priorRootInteract458(...args);if(!before&&forestState.rootBloom454){rootHymn458.currentTime=0;rootCueEnd458=time+13}return result};
function initForestMusic458(){const b=document.createElement('button');b.type='button';b.id='forestMusic458';const sync=()=>b.textContent=forestMusic458?'♪ 森林配乐 · 新曲':'♪ 森林配乐 · 原曲';b.onclick=()=>{forestMusic458=!forestMusic458;try{localStorage.setItem('stardust_forest_music458',forestMusic458?'on':'off')}catch{}sync();if(level===1&&playing&&!window.stardustSettingsPaused&&!tutorialOpen455&&!forestJournalOpen&&!portraitPaused){stopBgm();musicCurrent451=null;startBgm()}};sync();document.getElementById('gameSettingsBar').appendChild(b)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(initForestMusic458,0),{once:true});else setTimeout(initForestMusic458,0);
// Terrain edges form a readable rising path at the entrance, without floating route text.
const priorPlatform458=forestDrawPlatform;
forestDrawPlatform=function(b){priorPlatform458(b);if(['step1','step2','hub'].includes(b.id)&&!forestState.sigil){g.save();g.strokeStyle='#e0deb2';g.lineWidth=3;g.beginPath();g.moveTo(b.x+12,b.y+2);g.lineTo(b.x+b.w-12,b.y+2);g.stroke();g.restore()}};

