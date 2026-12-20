// V4.2: independent first-chapter systems. Other chapters stay on their older logic.
const MOON_SAVE='stardust_moon_journey_v43';
const MOON_LEGACY_SAVE='stardust_moon_checkpoint_v42';
let moonLamps=[],moonHeals=[],moonAmbient=[],moonDeath=0,moonDeathTime=0,moonToastUntil=0,moonIntroUntil=0,moonSaveToResume=false;
let moonLastSafeX=65,moonNote='',moonAreaIndex=-1;
const moonToast=document.getElementById('moonToast'),moonChapterTag=document.getElementById('moonChapterTag');
function moonLoad(){try{
 const raw=localStorage.getItem(MOON_SAVE),v=JSON.parse(raw||localStorage.getItem(MOON_LEGACY_SAVE)||'null');
 return v&&(v.version===42||v.version===43)&&[65,1730,3510,4665,720,2720,4780].includes(v.x)?v:null;
 }catch(e){return null}}
function moonWrite(x){try{
 localStorage.setItem(MOON_SAVE,JSON.stringify({version:43,x:[65,1730,3510,4665,720,2720,4780].includes(x)?x:65,
  progress:moonProgress,collected:collect.filter(s=>s.got).map(s=>s.saveKey452||(s.realX23??s.x)+':'+s.y),stamp:Date.now()}));return true;
 }catch(e){return false}}
function moonSay(text,duration=2.8){moonToast.textContent=text;moonToast.classList.add('shown');moonToastUntil=time+duration}
function moonRespawn(keepHp=false){const p=player,from=moonLastSafeX||65;if(boss){Object.assign(boss,{x:5200,hp:boss.maxHp,engaged451:false,state451:'intro',damage451:0,chain451:false});platforms=platforms.filter(b=>!b.moonArena451)}
 const seg=platforms.find(b=>!b.moving&&!b.crumble&&from+14>=b.x&&from+14<=b.x+b.w&&b.y>=GROUND-20);
 p.x=from;p.y=(moonSafeY22(from)!==GROUND?moonSafeY22(from):(seg?seg.y:GROUND))-p.h;p.vx=0;p.vy=0;if(!keepHp)p.hp=growthMaxHp30();p.inv=keepHp?0:1.25;p.on=true;p.jumps=0;p.dashReady=true;
 enemyShots=[];bossMarks=[];resetButtons();
 cam=Math.max(Math.min(0,65-W/scale*.50),Math.min(Math.max(0,WORLD-W/scale),p.x-W/scale*.50));camVelocity=0;camY=Math.max(-720,Math.min(1010,p.y+22-H/scale*.48));if(typeof moonArenaReset22==='function'&&moonArena22.state==='fight')moonArenaReset22();
 hpEl.textContent=growthHpText30();if(!keepHp)moonSay('✧ 星光重聚 · 生命已恢复',2.2);
 for(let i=0;i<38;i++)burst(p.x+15,p.y+20,'#bceeff',1);
}
function moonLampActivate(lamp){const relit24=lamp.on;lamp.on=true;lamp.arm24=false;moonLastSafeX=lamp.spawn;checkpoint=lamp.spawn;
 player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();const persisted=moonWrite(lamp.spawn);
 burst(lamp.x,lamp.y-51,'#bdefff',30);moonSay(relit24?(persisted?'✧ 星灯 · 已在这里重新存档 · 恢复生命':'✧ 星灯 · 检查点已更新 · 恢复生命'):(persisted?'✧ 星灯点亮 · 进度已保存 · 恢复生命':'✧ 星灯点亮 · 检查点已激活 · 恢复生命'),3);tone(640,.32,'sine',.065);tone(840,.43,'triangle',.035)}
function moonHealCheck(){for(const h of moonHeals){if(h.used)continue;
 if(Math.hypot(player.x+13-h.x,player.y+24-h.y)>=36)continue;
 const s=supplyState452(moonProgress);
 if(player.hp>=growthMaxHp30()&&s.bottles>=2){if(!h.seenFull){h.seenFull=true;moonSay('蜜酿已满 · 花蜜留在这里',2)}continue}
 if(player.hp<growthMaxHp30()){player.hp++;hpEl.textContent=growthHpText30();moonSay('月露花蜜 · 恢复一颗心',2)}else{s.bottles++;moonSay('月露花蜜入瓶 · 蜜酿 '+s.bottles+'/2',2)}
 h.used=true;const key=h.saveKey459||h.x+':'+h.y;moonProgress.nectarPicked453=[...new Set([...(moonProgress.nectarPicked453||[]),key])];moonSaveExploration();burst(h.x,h.y,'#baffdf',20);tone(880,.25,'sine',.06)
}}
function moonInitMap(){WORLD=6200;
 platforms=[{x:-750,y:GROUND,w:750,h:125,moonPrelude:true}];
 for(const [a,b] of [[0,990],[1100,1850],[1950,2820],[2920,3590],[3690,4410],[4490,6200]])platforms.push({x:a,y:GROUND,w:b-a,h:125});
 const stepping=[[235,515,165],[475,447,168],[735,495,155],[950,516,157],[1160,512,140],
  [1430,418,175],[2320,405,175],[2580,475,170],
  [2775,512,163],[3030,444,168],[3240,360,175],[3470,498,160],[3675,519,142],
  [3930,439,170],[4170,488,155],[4350,519,140],[4810,490,220],[5590,500,230]];
 for(const [x,y,w] of stepping)platforms.push({x,y,w,h:22,specialShortcut08:x===3470});
  // A safe moonlit approach to the first chapter; no change to star totals or checkpoints.
  platforms.push({x:-565,y:GROUND-96,w:145,h:20,moonPrelude:true});
  platforms.push({x:-345,y:GROUND-155,w:120,h:20,moonPrelude:true});
 // One moving bridge is introduced *across* a meaningful gap; no random crumble tiles.
 // v458: stable abutments frame the gap; redundant moving platform removed.
 spikes=[{x:1240,y:GROUND-22,w:94},{x:3000,y:GROUND-22,w:84},{x:3960,y:GROUND-22,w:85}];
 saws=[{x:2490,y:GROUND-66,baseX:2490,range:25,speed:1.35,phase:.7,r:18},
       {x:3390,y:GROUND-84,baseX:3390,range:24,speed:1.25,phase:1.8,r:18}];
 lasers=[{x:4250,y:GROUND-270,h:272,phase:.42,cycle:5.2}]; meteorites=[];
 const mob=(x,type,hp=2,l=x-105,r=x+105,y=GROUND-33)=>({x,y,l,r,v:type==='wisp'?61:type==='charger'?85:56,
  vel:0,turn:0,hp,flash:0,alive:true,type,baseY:y,cool:1.2+(x%4)*.24});
 enemies=[mob(700,'slime',2,610,810),mob(1580,'crawler',2,1460,1710),
   mob(2180,'archer',2,2080,2290),mob(2740,'wisp',2,2650,2800,305),
   mob(3200,'charger',3,3160,3290),mob(3780,'archer',2,3730,3830),
   mob(4840,'wisp',2,4780,4910,305)];
 collect=[];
 for(const [x,y] of [[175,GROUND-82],[330,468],[547,403],[810,450],[1200,465],[1490,370],
 [1690,415],[2075,445],[2370,357],[2630,430],[2820,467],[3080,394],[3330,312],
 [3520,453],[3900,395],[4100,442],[4310,467],[4620,GROUND-92],[4880,412],[5350,GROUND-93]])
  collect.push({x,y,got:false});
 boss={x:5200,y:GROUND-105,w:102,h:105,hp:28,maxHp:28,flash:0,cool:1.4,phase:0,alive:true};
 moonLamps=[{x:1690,y:GROUND,spawn:1730,on:false},{x:3480,y:GROUND,spawn:3510,on:false},
  {x:4640,y:GROUND,spawn:4665,on:false}];
 moonHeals=[{x:870,y:GROUND-82,used:false},{x:2410,y:GROUND-82,used:false},{x:4145,y:GROUND-82,used:false}];
 bouncePads=[];windZones=[];bossMarks=[];moonDeath=0;moonDeathTime=0;moonIntroUntil=3.1;moonAreaIndex=-1;
 moonAmbient=[];const savedSeed=seed;seed=84012;
 for(let i=0;i<145;i++)moonAmbient.push({x:rand()*WORLD,y:100+rand()*490,r:.8+rand()*2.6,p:rand()*Math.PI*2,s:.25+rand()*.85});
 seed=savedSeed;
 moonLastSafeX=65;
 moonAddExploration();
 if(moonSaveToResume){const save=moonLoad();moonSaveToResume=false;
  if(save){moonLastSafeX=save.x;checkpoint=save.x;
   player.x=save.x;player.y=GROUND-player.h;player.on=true;
   moonLamps.filter(l=>l.spawn<=save.x).forEach(l=>l.on=true);
   cam=Math.max(0,Math.min(WORLD-W/scale,save.x-W/scale*.36));
   moonSay('✧ 继续星灯记录 · '+Math.round(save.x/56)+'% 旅途',3.4);
  }}
 moonChapterTag.style.opacity='1';
}
// v4.3: a hand-authored upper loop. Old chapters keep their own map logic.
let moonProgress={visited:[],branch:false,sanctum:false,fragment:false,bridge:false};
const moonBridgeSwitch={x:3335,y:360};
let moonInteractTarget=null,moonJournalOpen=false;
const moonInteract=document.createElement('button');
moonInteract.id='moonInteract';moonInteract.type='button';moonInteract.className='hide';
moonInteract.setAttribute('aria-label','与附近的月影机关互动');
document.body.appendChild(moonInteract);
const moonJournalButton=document.createElement('button');
moonJournalButton.id='moonJournalButton';moonJournalButton.type='button';moonJournalButton.className='hide';
moonJournalButton.textContent='☾ 旅途手记 · M';moonJournalButton.setAttribute('aria-expanded','false');
document.body.appendChild(moonJournalButton);
const moonJournal=document.createElement('section');
moonJournal.id='moonJournal';moonJournal.className='hide';moonJournal.setAttribute('role','dialog');
moonJournal.setAttribute('aria-modal','true');moonJournal.setAttribute('aria-labelledby','moonJournalTitle');
moonJournal.innerHTML=`<button id="moonJournalClose" type="button" aria-label="关闭手记并返回游戏">✕ 返回游戏</button><div class="moon-journal-card"><small>月光下的脚印 · v4.3.3 探索试玩</small><h2 id="moonJournalTitle">月影遗迹 · 旅途手记</h2><p class="journal-intro">主路通向守望者；抬头看看，星光也会落在高处。</p><div id="moonRouteSketch"></div><div id="moonJournalNotes"></div><p class="journal-footnote">地图为路线示意，不按比例绘制。阅读时游戏暂停。<br>星灯、星屑、探索发现与机关状态会保存在当前浏览器。</p></div>`;
document.body.appendChild(moonJournal);
function moonFreshProgress(){return {visited:[],branch:false,sanctum:false,fragment:false,bridge:false,seals22:[],gate22:false}}
function moonInstallBridge(){if(platforms.some(b=>b.moonBridge))return;
 platforms.push({x:2800,y:360,w:440,h:22,moonBridge:true});
}
function moonAddExploration(){
 // Climb from the existing 1430/418 ledge; descend back onto the original route.
 const route=[[1630,332,135],[1835,262,150],[2045,242,350],[2460,290,135],[2650,360,150]];
 for(const [x,y,w] of route)platforms.push({x,y,w,h:22,moonUpper:true});
 for(const [x,y] of [[1695,283],[1905,211],[2290,191]])collect.push({x,y,got:false,moonSecret:true});
 moonProgress=moonFreshProgress();
 if(moonSaveToResume){const saved=moonLoad();
  if(saved&&saved.version===43){
   const p=saved.progress||{};
   moonProgress={visited:Array.isArray(p.visited)?[...new Set(p.visited.filter(n=>Number.isInteger(n)&&n>=0&&n<6))]:[],
    bossDefeated4511:p.bossDefeated4511===true, bossReward18:p.bossDefeated4511===true&&p.bossReward18!==false, rewardX18:rewardX18(0,p.rewardX18), aqueduct18:p.aqueduct18===true,seals22:Array.isArray(p.seals22)?p.seals22.filter(s=>['a','b','c'].includes(s)):[],gate22:p.gate22===true,ff23:p.ff23===true,branch:p.branch===true,sanctum:p.sanctum===true,fragment:p.fragment===true,bridge:p.bridge===true,nectarPicked453:Array.isArray(p.nectarPicked453)?p.nectarPicked453.filter(k=>['870:528','2410:528','4145:528'].includes(k)):[],supplies452:JSON.parse(JSON.stringify(supplyState452({supplies452:p.supplies452})))};
   const got=new Set(Array.isArray(saved.collected)?saved.collected:[]);
   for(const s of collect)s.got=got.has(s.saveKey452||s.x+':'+s.y);
   score=collect.filter(s=>s.got).length;
  }
 }
 for(const h of moonHeals){h.saveKey459=h.x+':'+h.y;h.y=GROUND-24;}
 for(const h of moonHeals)h.used=(moonProgress.nectarPicked453||[]).includes(h.saveKey459||h.x+':'+h.y);
 if(moonProgress.bridge)moonInstallBridge();
 moonAqueductSetup18();
 moonInteractTarget=null;moonSetJournal(false);
 moonJournalButton.classList.remove('hide');
}
function moonSaveExploration(){return moonWrite(moonLastSafeX||65)}
function moonExploreUpdate(){
 const p=player,feet=p.y+p.h,cx=p.x+p.w/2;
 let changed=false;
 if(Number.isInteger(moonAreaIndex)&&moonAreaIndex>=0&&moonAreaIndex<6&&!moonProgress.visited.includes(moonAreaIndex)){moonProgress.visited.push(moonAreaIndex);changed=true}
 if(!moonProgress.branch&&cx>1590&&cx<2810&&feet<400){moonProgress.branch=true;changed=true;moonSay('☾ 高处还有路 · 发现月影回廊',3.2)}
 if(!moonProgress.sanctum&&cx>2045&&cx<2395&&feet<260){moonProgress.sanctum=true;changed=true;moonSay('✧ 藤影后的小庭 · 有一块古老的月纹碑',3.4)}
 if(changed)moonSaveExploration();
 let target=null;
 if(Math.abs(cx-2190)<77&&Math.abs(feet-242)<28)target='sanctum';
 else if(p.on&&Math.abs(cx-1215)<58&&Math.abs(feet-333)<16)target='aqueduct18';
 else if(p.on&&Math.abs(cx-moonBridgeSwitch.x)<73&&Math.abs(feet-moonBridgeSwitch.y)<12)target='bridge';
 moonInteractTarget=target;
 const show=!!target&&!moonDeath&&!moonJournalOpen&&playing&&!portraitPaused;
 moonInteract.classList.toggle('hide',!show);
 if(show)moonInteract.textContent=target==='aqueduct18'?'查看引水台铭牌 · '+readable455('interact'):target==='sanctum'?(moonProgress.fragment?'✧ 在月纹碑休息 · R':'✧ 触碰月纹碑 · R'):(moonProgress.bridge?'✧ 查看已修复的断桥 · R':'✧ 唤醒断桥机关 · R');
}
function moonExploreInteract(){
 if(!playing||level!==0||moonDeath||portraitPaused||moonJournalOpen||!moonInteractTarget)return;
 moonExploreUpdate();
 const target=moonInteractTarget;if(!target)return;
 if(target==='aqueduct18'){moonReadAqueduct18();return;}
 if(target==='sanctum'){
  const first=!moonProgress.fragment;moonProgress.fragment=true;
  player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
  moonSay(first?'☾ 获得月纹残片 · 生命恢复 · 手记新增一页':'☾ 月纹碑的微光 · 生命已恢复',4);
  if(first)openDialogue18('月纹碑', ['「旧桥熄灭之后，我们仍为归来的人，留了一盏灯。」','你从石碑上取下月纹残片。碑文和残片已收进了行囊。']);
  burst(2190,208,'#d8c9ff',30);tone(740,.38,'sine',.05);tone(990,.48,'triangle',.025);
 }else if(target==='bridge'){
  if(!moonProgress.bridge){moonProgress.bridge=true;moonInstallBridge();burst(moonBridgeSwitch.x,moonBridgeSwitch.y-34,'#d6bbff',18);burst(3030,350,'#a8edff',38);
   moonSay('✧ 月光断桥已接通 · 现在可以沿高处返回星灯',4);tone(530,.45,'triangle',.05)}
  else moonSay('✧ 捷径已开启 · 高处回廊与坠星石阶相连',3);
 }
 if(!moonSaveExploration())moonSay('✧ 发现已记录在本次旅程 · 浏览器未允许保存',3.5);
 moonExploreUpdate();
}
function moonJournalRender(){
 const explored=moonProgress.visited.length;
 const upper=moonProgress.branch,bridge=moonProgress.bridge;
 document.getElementById('moonRouteSketch').innerHTML=`<svg viewBox="0 0 520 148" role="img" aria-label="月影遗迹路线示意：主线由左至右，上方回廊绕回主路"><path d="M30 108H490" fill="none" stroke="#6286ac" stroke-width="5"/><path d="M154 108L184 42H292L341 62" fill="none" stroke="${upper?'#c4c7ff':'#47546e'}" stroke-width="4" ${upper?'':'stroke-dasharray="5 7"'}/><path d="M341 62H388L404 108" fill="none" stroke="${bridge?'#b8f5df':'#6c637e'}" stroke-width="4" ${bridge?'':'stroke-dasharray="5 7"'}/><circle cx="241" cy="42" r="7" fill="${moonProgress.fragment?'#f6e4a9':'#6b6e92'}"/><g fill="#c4def3" font-size="12" text-anchor="middle"><text x="43" y="136">门扉</text><text x="155" y="136">第一星灯</text><text x="240" y="21">${moonProgress.sanctum?'月纹小庭':'未探明的高处'}</text><text x="363" y="46">${bridge?'月光桥 ✓':'待唤醒断桥'}</text><text x="410" y="136">古树星灯</text><text x="481" y="94">守望者</text></g><g fill="#d8efff"><circle cx="30" cy="108" r="5"/><circle cx="154" cy="108" r="5"/><circle cx="404" cy="108" r="5"/><circle cx="490" cy="108" r="5"/></g></svg>`;
 document.getElementById('moonJournalNotes').innerHTML=`<div><b>✦ 星屑</b><span>${score} / ${total} · 含 3 枚高处星屑</span></div><div><b>☾ 月纹残片</b><span>${moonProgress.fragment?'已找到 · 小庭可休息回血':moonProgress.sanctum?'已发现月纹碑，靠近后互动':'留意月光照亮的高处遗迹'}</span></div><div><b>⌁ 回环捷径</b><span>${bridge?'已修复 · 可沿高处回到第一星灯':'从坠星石阶登上高台，唤醒另一端机关'}</span></div><div><b>✧ 旅途足迹</b><span>已走过 ${explored} / 6 段主路区域</span></div>${moonProgress.fragment?'<blockquote class="moon-inscription">月纹碑文<br>「旧桥熄灭之后，我们仍为归来的人，留了一盏灯。」<br><small>你将一块微凉的残片收进了行囊。</small></blockquote>':''}`;
}
function moonSetJournal(open){
 moonJournalOpen=!!open;moonJournal.classList.toggle('hide',!moonJournalOpen);window.stardustJournalState4410?.();
 moonJournalButton.setAttribute('aria-expanded',String(moonJournalOpen));
 moonInteract.classList.add('hide');
 resetButtons();
 if(moonJournalOpen){moonJournalRender();document.getElementById('moonJournalNotes').insertAdjacentHTML('beforeend','<p>'+rewardDescription452()+'</p>');for(const a of bgms)a.pause();fade458=null;document.getElementById('moonJournalClose').focus()}
 else if(playing&&!portraitPaused)resumeMusicAtPosition();
}
moonInteract.addEventListener('click',moonExploreInteract);
moonJournalButton.addEventListener('click',()=>{if(level===0&&playing&&!portraitPaused&&!moonDeath)moonSetJournal(!moonJournalOpen)});
document.getElementById('moonJournalClose').addEventListener('click',()=>{moonSetJournal(false);moonJournalButton.focus()});
document.addEventListener('keydown',e=>{
 if(window.stardustSettingsPaused||!playing||level!==0||e.repeat)return;
 if(e.code==='KeyM'){e.preventDefault();if(!portraitPaused&&!moonDeath)moonSetJournal(!moonJournalOpen)}
 if(e.code==='KeyR'){e.preventDefault();moonExploreInteract()}
 if(e.code==='Escape'&&moonJournalOpen){e.preventDefault();e.stopImmediatePropagation();moonSetJournal(false)}
},true);
function moonDrawExploration(){
 // World-space decorations align to the actual walkable ledges.
 g.save();
 if(cam<2460&&cam+W/scale>1960){
  const x=2215,y=242;
  const glow=g.createRadialGradient(x,y-68,4,x,y-68,195);
  glow.addColorStop(0,'#ac9dff25');glow.addColorStop(1,'#9cb8ff00');g.fillStyle=glow;g.fillRect(x-195,y-260,390,300);
  g.strokeStyle='#6f82b86e';g.lineWidth=9;g.beginPath();g.arc(x,y-65,115,Math.PI,0);g.stroke();
  for(const side of [-1,1]){g.fillStyle='#263f67';g.fillRect(x+side*115-6,y-65,12,65);
   g.strokeStyle='#68a59c8c';g.lineWidth=2;g.beginPath();g.moveTo(x+side*111,y-106);g.bezierCurveTo(x+side*90,y-75,x+side*130,y-35,x+side*105,y-8);g.stroke()}
  // A veil of hanging ivy suggests a sheltered alcove without hiding collision geometry.
  for(let i=0;i<9;i++){const vx=x-95+i*24,length=22+(i*17)%39;
   g.strokeStyle='#629caa88';g.lineWidth=2;g.beginPath();g.moveTo(vx,y-165);g.quadraticCurveTo(vx+Math.sin(time*1.2+i)*6,y-145,vx-3,y-165+length);g.stroke();
   g.fillStyle='#8ac9c5aa';g.beginPath();g.ellipse(vx-3,y-165+length,5,2,.5,0,7);g.fill()}
  g.fillStyle='#405c82';g.fillRect(2177,204,26,38);g.fillStyle='#adc7ee';g.fillRect(2173,199,34,7);
  g.shadowColor='#c3c1ff';g.shadowBlur=moonProgress.fragment?25:12;g.strokeStyle=moonProgress.fragment?'#fff0b7':'#b3b6ff';g.lineWidth=3;
  g.beginPath();g.arc(2190,218,8,-1.25,1.4);g.stroke();g.shadowBlur=0;
  g.font='12px system-ui';g.textAlign='center';g.fillStyle='#cadcf3';g.fillText('月纹小庭',2215,263);
 }
 // Ruined bridge anchors remain visible before the player repairs the missing span.
 if(cam<3440&&cam+W/scale>2760){
  g.strokeStyle=moonProgress.bridge?'#c1f2e8aa':'#9b9ecb66';g.lineWidth=2;
  if(moonProgress.bridge){g.beginPath();g.moveTo(2800,345);g.quadraticCurveTo(3020,322,3240,345);g.stroke();
   for(let x=2810;x<3240;x+=40){g.fillStyle='#c5eafc88';g.fillRect(x,343,2,17)}}
  else{g.setLineDash([4,13]);g.beginPath();g.moveTo(2805,365);g.quadraticCurveTo(3015,417,3230,365);g.stroke();g.setLineDash([])}
  g.fillStyle='#3c557f';g.fillRect(moonBridgeSwitch.x-10,moonBridgeSwitch.y-34,20,34);g.fillStyle=moonProgress.bridge?'#c0ffe3':'#d6bbff';g.shadowColor=g.fillStyle;g.shadowBlur=15;
  g.beginPath();g.arc(moonBridgeSwitch.x,moonBridgeSwitch.y-38,9,0,Math.PI*2);g.fill();g.shadowBlur=0;
 }
 g.font='12px system-ui';g.textAlign='center';g.fillStyle='#d6e8ff';
 // A quiet visual hint at the climbing route, placed above the first stepping ledge.
 if(!moonProgress.branch){g.font='12px system-ui';g.textAlign='center';g.fillStyle='#d0cfff';g.fillText('☾ 星光落在高处',1518,390)}
 g.restore();
}

const art_sky=new Image();art_sky.src="assets/img/moon-sky.webp";
const art_far=new Image();art_far.src="assets/img/moon-far.png";
const art_mid=new Image();art_mid.src="assets/img/moon-mid.webp";
const art_vines=new Image();art_vines.src="assets/img/moon-vines.png";
window.stardustPreviewSky449=art_sky.src;
const weaponModeButton=document.querySelector('.btn-shoot');
