// Local dialogue, chapter guidance and guardian rewards.
const dialogue18 = document.createElement('section');
dialogue18.id = 'dialogue18';
dialogue18.hidden = true;
dialogue18.setAttribute('role','dialog');
dialogue18.setAttribute('aria-modal','true');
dialogue18.setAttribute('aria-labelledby','speaker18');
dialogue18.setAttribute('aria-describedby','speech18');
dialogue18.innerHTML = '<article><h2 id="speaker18"></h2><p id="speech18" aria-live="polite"></p><footer><button type="button" id="skipDialogue18">结束</button><button type="button" id="nextDialogue18">继续</button></footer></article>';
document.body.append(dialogue18);
const speaker18 = document.getElementById('speaker18');
const speech18 = document.getElementById('speech18');
const nextDialogue18 = document.getElementById('nextDialogue18');
const skipDialogue18 = document.getElementById('skipDialogue18');
let dialoguePages18 = [], dialogueIndex18 = 0, dialogueFocus18 = null;

function showDialoguePage18() {
 speech18.textContent = dialoguePages18[dialogueIndex18];
 const more=dialogueIndex18 + 1 < dialoguePages18.length;
 nextDialogue18.textContent = more ? '继续 ›' : '返回游戏';
 skipDialogue18.hidden=!more;
}

function openDialogue18(speaker, pages) {
 if (!mobile05CanAct()) return;
 dialogueFocus18 = document.activeElement;
 dialoguePages18 = pages;
 dialogueIndex18 = 0;
 speaker18.textContent = speaker;
 showDialoguePage18();
 resetButtons();
 tutorialOpen455 = true;
 dialogue18.hidden = false;
 nextDialogue18.focus();
}

function closeDialogue18() {
 dialogue18.hidden = true;
 tutorialOpen455 = false;
 resetButtons();
 if (dialogueFocus18?.isConnected) dialogueFocus18.focus();
 resumeMusicAtPosition();
}

skipDialogue18.onclick = closeDialogue18;
nextDialogue18.onclick = () => {
 if (dialogueIndex18 + 1 >= dialoguePages18.length) closeDialogue18();
 else { dialogueIndex18++; showDialoguePage18(); }
};
UIManager.register('dialogue18',{
 priority:70,initial:()=>nextDialogue18,back:()=>closeDialogue18(),
 onKey(e){
  if(e.code!=='KeyR'&&km[e.code]!=='interact')return false;
  if(!e.repeat)(document.activeElement===skipDialogue18?skipDialogue18:nextDialogue18).click();
  return true;
 }
});

function keeperHint18(s) {
 if (!s.driveClear09) return '从休息所往右到中央炉厅。跟着铜管走上层，穿过配电回廊和飞轮机房，就到传动总室。先夺回主轴。';
 if (!s.chain) return '传动总室已经安全了。回总室地面，拉下亮灯的离合控制杆，动力才会接通。';
 if (!s.regulator12) return '中央炉厅往下是塔底检修站，再向西去工匠街。拿上工作台里的压力调节器。';
 if (!s.coolClear09) return '从塔底沿蓝绿管往东走，穿过冷凝长廊和调压机组，到下层冷却总阀。用调节器启动泄压。';
 if (!s.power) return '传动与冷却都已接通。沿检修门回到中央炉厅，启动主炉。';
 if (!s.westRecords14) return '去西南侧的地下档案，从复机记录柜取出记录。那份记录是开启炉心机庭的凭证。';
 if (!s.westInterlock14) return '带着复机记录往西穿过旧运煤道，到记忆库，在西线联锁台上校验。';
 if (!s.guard) return '到东侧双哨关。击败两端标有菱形的哨兵，再操作它们附近的联锁台。两盏灯都亮，双哨才算放行。';
 if (!s.wardenDown17) return '炉心机庭已经放行。先在炉心回廊的星灯休息，跨过地面警戒线即可唤醒阿格尼斯。低位电弧可跳过，也可站上升降台；星核敞开时可以凝息。';
 if (!s.wardenReward18) return '阿格尼斯停机后掉下了一枚星核。回炉心机庭，走到发光的星核旁就能捡起来。';
 return '去东面的余烬眺台吧。尽头的旧隔热栅，可以用你拾到的星焰冲刺撞开。';
}

const interactBeforeDialogue18 = forgeInteract460;
forgeInteract460 = function () {
 if (level !== 2 || !mobile05CanAct()) return interactBeforeDialogue18();
 const target = forgeTarget460;
 if (target?.kind === 'keeper') {
  openKeeper20();
  return;
 }
 interactBeforeDialogue18();
 if (target?.kind === 'note' && forgeNotes460[target.id]) {
  const [title, page] = forgeNotes460[target.id];
  forgeUntil460 = time;
  openDialogue18(title, [page]);
 }
};

const rootInteractBeforeDialogue18 = forestRootInteract454;
forestRootInteract454 = function (target) {
 rootInteractBeforeDialogue18(target);
 if (target.node === 'note') {
  forestToastUntil = time;
  openDialogue18('园丁手记', [
   '我把最后一枚林种留在了萤火隐庭。若你找到它，请带到枯树庭。',
   '转动上层的引流轮，清开潜流里的枯枝。让水先到树根，林种才会醒。',
  ]);
 }
};

// Two optional one-way ledges and a working sluice inscription off the early ground route.
function moonAqueductSetup18() {
 for (const platform of platforms) {
  if (platform.moonUpper || (platform.x >= 235 && platform.x <= 1430 && platform.h === 22)) platform.specialShortcut08 = true;
 }
 platforms.push({x:840,y:408,w:185,h:19,specialShortcut08:true},
                {x:1100,y:333,w:220,h:20,specialShortcut08:true});
 if (moonProgress.bossDefeated4511) boss.alive = false;
}

function moonReadAqueduct18() {
 if(!moonProgress.aqueduct18){moonProgress.aqueduct18=true;moonSaveExploration()}
 openDialogue18('旧引水台', ['「把月光引到桥下，归来的人便能在水里认出回家的方向。」']);
}

function drawAqueduct18() {
 if (cam > 1300 || cam + W / scale < 840) return;
 g.save();
 g.strokeStyle = '#4c7194';
 g.lineWidth = 7;
 g.beginPath();
 g.moveTo(1140,331); g.lineTo(1140,294);
 g.quadraticCurveTo(1215,238,1290,294); g.lineTo(1290,331);
 g.stroke();
 g.fillStyle = '#436782';
 g.fillRect(1198,303,34,30);
 g.strokeStyle = moonProgress.aqueduct18 ? '#93a9c6' : '#d4e8f4';
 g.lineWidth = 2;
 g.beginPath();
 g.moveTo(1205,310); g.lineTo(1225,310); g.moveTo(1205,317); g.lineTo(1219,317);
 g.stroke();
 g.restore();
}

// A nearby damp seam gives an independent visual cue with the sound muted.
function drawForestEntrance18() {
 const center = player.x + player.w / 2, feet = player.y + player.h;
 if (feet < 15 || feet > 650 || center > 1480) return;
 g.save();
 if (!forestState.heartLit) {
  const floorRoute = feet > 385 ? [[290,510],[520,405],[747,300]] :
    forestState.sigil ? [[1010,300],[1430,180]] : [[744,300],[502,190],[325,90]];
  for (let i = 0; i < floorRoute.length; i++) {
   const [x,y] = floorRoute[i];
   const alpha = Math.max(0,1-Math.abs(center-x)/540);
   const light = g.createRadialGradient(x,y-8,4,x,y-8,65);
   light.addColorStop(0,'#ccffc687'); light.addColorStop(1,'#83dab900');
   g.globalAlpha = alpha*.78;
   g.fillStyle = light; g.fillRect(x-65,y-63,130,70);
   for (let j = 0; j < 5; j++) {
    const t = (time*.32+j/5+i*.13)%1;
    const next = floorRoute[i+1];
    const dx = next ? Math.sign(next[0]-x) : forestState.sigil ? 1 : -1;
    g.globalAlpha = alpha * Math.sin(Math.PI*t) * .85;
    g.fillStyle = '#f0ffbd';
    g.beginPath(); g.arc(x+dx*(t*74-35),y-12-t*24+5*Math.sin(j),1.5+t*1.6,0,Math.PI*2); g.fill();
   }
  }
 }
 if (!forestState.rootDoor454 && Math.abs(center-930)<460 && feet>500) {
  for (let i=0; i<4; i++) {
   const t = (time*.72+i/4)%1;
   g.globalAlpha = (1-t) * Math.max(0,1-Math.abs(center-930)/460);
   g.lineWidth = 1.4;
   g.strokeStyle = '#a3eadc';
   g.beginPath();g.ellipse(910+i*14,605,4+t*16,1.2+t*3.2,0,0,Math.PI*2);g.stroke();
  }
 }
 g.restore();
}

let waterVoice18;
function makeWaterVoice18(ctx) {
 const length = Math.round(ctx.sampleRate * 4), buffer = ctx.createBuffer(1,length,ctx.sampleRate);
 const samples = buffer.getChannelData(0);
 let seed = 192873, brown = 0, bright = 0;
 const noise = () => { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/2147483648-1; };
 for (let i=0; i<length; i++) {
  const t = i/ctx.sampleRate, white = noise();
  brown += .05*(white-brown);
  bright += .23*(white-bright);
  samples[i] = (bright-brown)*.60*(.72+.16*Math.sin(t*Math.PI)+.12*Math.cos(t*2.5*Math.PI));
 }
 for (let drop=0; drop<58; drop++) {
  const start = Math.floor((noise()+1)*length*.5), freq = 570+(noise()+1)*590;
  const duration = .024 + (noise()+1)*.020, amplitude=.046+(noise()+1)*.028;
  for (let i=0; i<duration*ctx.sampleRate; i++) {
   const t = i/ctx.sampleRate, phase = 2*Math.PI*(freq*t-3100*t*t);
   samples[(start+i)%length] += amplitude * Math.sin(phase) * Math.exp(-t*76)*Math.min(1,t*420);
  }
 }
 const source=ctx.createBufferSource(), gain=ctx.createGain(), low=ctx.createBiquadFilter();
 const pan=ctx.createStereoPanner?.();
 source.buffer=buffer;source.loop=true;
 low.type='lowpass';low.frequency.value=2300;low.Q.value=.15;
 gain.gain.value=0;
 source.connect(low);low.connect(gain);
 if (pan) {gain.connect(pan);pan.connect(ctx.sfxBus);}
 else gain.connect(ctx.sfxBus);
 source.start();
 return {source,buffer,gain,low,pan,volume:0};
}

function updateWater18() {
 if (!music || music.state!=='running') return;
 const active = level===1 && playing && !document.hidden && !muted && !tutorialOpen455 &&
   !forestJournalOpen && !portraitPaused && !window.stardustSettingsPaused;
 const {dx, weight, volume} = active ? forestWaterMix19() : {dx:0, weight:0, volume:0};
 if (!waterVoice18 && volume>0) waterVoice18=makeWaterVoice18(music);
 if (!waterVoice18) return;
 const voice=waterVoice18;
 if (Math.abs(voice.volume-volume)>.001 || volume===0&&voice.volume!==0 || Math.abs((voice.waterDx19??1000)-dx)>8) {
  voice.volume=volume;voice.waterDx19=dx;
  voice.gain.gain.setTargetAtTime(volume,music.currentTime,.11);
  voice.low.frequency.setTargetAtTime(800+weight*2000,music.currentTime,.13);
  voice.pan?.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,dx/330)),music.currentTime,.13);
 }
 if (level!==1 || !playing) {
  voice.source.stop(music.currentTime+.35);
  voice.source.onended=()=>{voice.source.disconnect();voice.low.disconnect();voice.gain.disconnect();voice.pan?.disconnect();};
  waterVoice18=undefined;
 }
}

let bgmBlocked18 = null;
const audioRetry18 = document.createElement('button');
audioRetry18.id='audioRetry18';
audioRetry18.type='button';
audioRetry18.hidden=true;
audioRetry18.textContent='开启背景音乐';
document.body.append(audioRetry18);
function playBgm18(audio) {
 audio.play().then(() => {
  if (bgmBlocked18 === audio || musicCurrent451 === audio) bgmBlocked18 = null;
 }).catch(error => {
  if (error.name === 'NotAllowedError' && playing && !muted && musicCurrent451 === audio) bgmBlocked18 = audio;
 });
}
function retryBgm18(event) {
 if (!event.isTrusted || !bgmBlocked18 || !mobile05CanAct() || muted) return;
 music?.resume().catch(()=>{});
 playBgm18(musicCurrent451 || activeBgm451());
}
audioRetry18.addEventListener('click',retryBgm18);
document.addEventListener('pointerup',retryBgm18,true);

const hudBeforeWayfinding18=supplyHud452;
supplyHud452=function () {
 hudBeforeWayfinding18();
 updateWater18();
 audioRetry18.hidden=!(bgmBlocked18 && mobile05CanAct() && !muted);
};

function drawDashTrail18(p) {
 if (p.dash<=0) return;
 const x=p.x+p.w/2,y=p.y+20,far=x-p.face*103,near=x+p.face*9;
 g.save();
 const trail=g.createLinearGradient(far,y,near,y);
 trail.addColorStop(0,forgeStarflame17?'#f4a45c00':'#8ddaff00');
 trail.addColorStop(1,forgeStarflame17?'#ffba73c9':'#91e7ffae');
 poly([[far,y],[x-p.face*30,y-13],[near,y-9],[near,y+9],[x-p.face*35,y+13]],trail);
 g.strokeStyle=forgeStarflame17?'#fff0b9':'#e5fbff';g.lineWidth=2.5;
 g.beginPath();g.moveTo(x-p.face*58,y);g.lineTo(near,y);g.stroke();
 g.restore();
}

const guardianDrops18 = [
 {id:'fan',floor:GROUND,color:'#cce4ff',field:'bossReward18'},
 {id:'double',floor:FOREST_FLOOR,color:'#d6efae',field:'bossReward18'},
 {id:'warden-shift',floor:forgeWardenFloor17,color:'#ffd691',field:'wardenReward18'},
];
let dropReveal18 = 0, pendingDrop18 = null, dropJourney18 = null;

function rewardX18(chapter,x) {
 // The forest continue button reads its save before the last module initializes.
 const [fallback,left,right]=chapter===0?[5200,4730,5920]:chapter===1?[FOREST_ARENA.boss,6430,7330]:
   [forgeWardenStart17,forgeWardenLeft17+90,forgeWardenRight17-90];
 return Number.isFinite(x) ? Math.round(Math.max(left,Math.min(right,x))) : fallback;
}

function guardianDrop18() {
 const drop=guardianDrops18[level];
 if (!drop) return null;
 const progress=level===0 ? moonProgress : level===1 ? forestState : forge460;
 const defeated=level===0 ? progress.bossDefeated4511 : level===1 ? progress.cleared : progress.wardenDown17;
 return defeated && !progress[drop.field] ? drop : null;
}

const updateBeforeDrops18=update;
update=function (dt) {
 updateBeforeDrops18(dt);
 if (!playing) return;
 if (dropJourney18!==player) {
  dropJourney18=player; pendingDrop18=null;
 }
 const drop=guardianDrop18();
 if (drop!==pendingDrop18) {
  pendingDrop18=drop;dropReveal18=0;
  if (drop) burst(activeRewardX18(),drop.floor-69,drop.color,22);
 }
 if (!drop) return;
 const x=activeRewardX18();
 dropReveal18=Math.min(1,dropReveal18+dt*2.2);
 if (dropReveal18<.85 || player.hp<=0 ||
     Math.abs(player.x+player.w/2-x)>36 || Math.abs(player.y+player.h-drop.floor)>31) return;
 const reward=lore4510[drop.id].name;
 burst(x,drop.floor-28,drop.color,26);
 tone(622,.32,'sine',.075);tone(933,.43,'triangle',.052);
 if (level===0) {
  moonProgress.bossReward18=true;
  moonSaveExploration();
  moonSay('拾取 '+reward+' · 在行囊装备',5);
 } else if (level===1) {
  forestState.bossReward18=true;
  forestWrite();
  forestToast('拾取 '+reward+' · 在行囊装备',5);
 } else {
  forge460.wardenReward18=true;
  forgeStarflame17=true;
  forgeSave460();
  forgeSay460('拾取星焰冲刺 · 向东可撞开老化的隔热栅',7);
 }
 collectionTick459();
};

function activeRewardX18() {
 const progress=level===0?moonProgress:level===1?forestState:forge460;
 return rewardX18(level,progress.rewardX18);
}

function drawChapterReward18() {
 const drop=guardianDrop18();
 if (!drop) return;
 const x=activeRewardX18();
 if (x<cam-70 || x>cam+W/scale+70) return;
 const progress=drop===pendingDrop18 ? dropReveal18 : 1;
 const {floor,color}=drop;
 const y=floor-31-55*(1-progress)*(1-progress)+Math.sin(time*3)*3;
 g.save();
 g.shadowColor=color;g.shadowBlur=18;
 g.fillStyle=color+'25';g.fillRect(x-2,y-43,4,69);
 poly([[x,y-15],[x+12,y],[x,y+15],[x-12,y]],color);
 g.shadowBlur=0;
 poly([[x,y-9],[x+6,y],[x,y+9],[x-6,y]],'#fff6df');
 g.strokeStyle=color+'99';g.lineWidth=1.5;
 g.beginPath();g.ellipse(x,floor-3,24+Math.sin(time*3)*3,5,0,0,Math.PI*2);g.stroke();
 g.font='bold 13px system-ui';g.textAlign='center';g.fillStyle=color;
 
 g.restore();
}

function visibleBagIds18() {
 return groups4510[tab4510][1].filter(forgeBagOwns15);
}

const mapOverviewButton18=document.createElement('button');
mapOverviewButton18.type='button';
mapOverviewButton18.textContent='总览';
forgeMapTools06.prepend(mapOverviewButton18);
const forgeMapLocation18=document.createElement('p');
forgeMapLocation18.id='forgeMapLocation18';
forgeMapTools06.after(forgeMapLocation18);
function forgeOverview18(enabled) {
 forgeMapPanel460.toggleAttribute('data-overview18',enabled);
 mapOverviewButton18.setAttribute('aria-pressed',String(enabled));
 if (enabled) forgeMapScroll06.scrollTo(0,0);
}
mapOverviewButton18.onclick=()=>forgeOverview18(true);
const mapSizeBefore18=forgeMapSize06, mapLocateBefore18=forgeMapLocate06;
forgeMapSize06=function (zoom) {
 const overview=forgeMapPanel460.hasAttribute('data-overview18');
 if (overview && zoom<=1) return;
 if (!overview && zoom<1 && mobile05IsPhone()) {forgeOverview18(true);return;}
 forgeOverview18(false);
 mapSizeBefore18(zoom);
 if (overview) mapLocateBefore18();
};
forgeMapLocate06=function () {
 forgeOverview18(false);
 mapLocateBefore18();
};
const mapBeforeOverview18=forgeShowMap460;
forgeShowMap460=function (open,travel=false) {
 if (open && !forgeMap460) forgeOverview18(false);
 mapBeforeOverview18(open,travel);
 if (!open || !forgeMap460) return;
 if (mobile05IsPhone()) {
  const room=forgeRoomAt460(player.x+player.w/2,player.y+player.h);
  forgeMapLocation18.textContent='当前位置 · '+room.name;
  // Outline only discovered neighbors, avoiding a screen full of leaked rooms.
  let cells='';
  const neighbors=new Set();
  for (const edge of forgeEdges460) {
   if (forgeSeen460.has(edge.a)&&!forgeSeen460.has(edge.b)) neighbors.add(edge.b);
   if (forgeSeen460.has(edge.b)&&!forgeSeen460.has(edge.a)) neighbors.add(edge.a);
  }
  for (const id of neighbors) {
   const q=forgeRooms460[id],x=15+q.c*138,y=40+q.r*121;
   cells+='<rect x="'+x+'" y="'+y+'" width="122" height="80" rx="6" fill="#111e27" stroke="#6a8790" stroke-width="1.5" stroke-dasharray="5 6"/>';
  }
  if (!forge460.relics.includes(27)) forgeMapSvg06.insertAdjacentHTML('afterbegin',cells);
  mapSizeBefore18(1);
  forgeOverview18(true);
 }
};
const forestMapBefore18=forestOpenJournal;
forestOpenJournal=function () {
 if (mobile05IsPhone()) mapView455=rootInside454()?'roots':'surface';
 forestMapBefore18();
};
forestJournalButton.onclick=forestOpenJournal;
forestGuide.onclick=forestOpenJournal;

for (const name of ['selectstart','contextmenu']) {
 document.addEventListener(name,event=>{
  if (event.target.closest?.('#controls') && (mobile05IsPhone() || event.pointerType==='touch')) event.preventDefault();
 },true);
}

const readingStyle18=document.createElement('style');
readingStyle18.textContent=`
 #dialogue18[hidden], #dialogue18 button[hidden], #audioRetry18[hidden] {display:none!important}
 #dialogue18 {position:fixed;inset:0;z-index:250;box-sizing:border-box;display:grid;justify-items:center;align-items:start;
  padding:max(65px,15dvh) 16px 12px;background:linear-gradient(#02090ce8,#040c1170 53%,#050c1040);color:#eee8d7}
 #dialogue18 article {width:min(650px,85vw);padding:clamp(13px,3dvh,26px) clamp(18px,4vw,39px);box-sizing:border-box;
  border-block:1px solid #c6b5908c;border-radius:4px;background:radial-gradient(ellipse at 48% 0,#20323c,#101a25 72%);
  box-shadow:0 13px 48px #02090d9c;font-family:"Noto Serif CJK SC","Songti SC","SimSun",Georgia,serif}
 #dialogue18 h2 {margin:0 0 8px;font-size:clamp(17px,2.3vw,24px);font-weight:600;color:#f3dbab}
 #dialogue18 p {font-size:clamp(16px,2.05vw,22px);line-height:1.68;margin:0;min-height:3.5em;overflow-wrap:anywhere}
 #dialogue18 footer {display:flex;justify-content:flex-end;gap:8px;margin-top:9px}
 #dialogue18 button,#audioRetry18 {background:#253745;border:1px solid #ad9870;border-radius:7px;color:#fff0ce;
  font:600 13px system-ui;min-height:34px;padding:4px 12px;cursor:pointer;touch-action:manipulation}
 #dialogue18 button:focus-visible,#audioRetry18:focus-visible {outline:2px solid #ffe8ae;outline-offset:2px}
 #audioRetry18 {position:fixed;z-index:31;top:max(87px,calc(54px + env(safe-area-inset-top)));right:max(12px,env(safe-area-inset-right))}
 #forgeMap460[data-overview18] #forgeMapSvg460 {width:100%!important;height:100%;max-width:100%!important}
 #forgeMap460[data-overview18] #forgeMapScroll06 {overflow:hidden}
 #forgeMapTools06 button[aria-pressed=true] {background:#68543e;color:#fff2d1}
 #forgeMapLocation18 {display:none}
 body.mobile-ui05 #controls,body.mobile-ui05 #controls * {-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}
 body.mobile-ui05 #mobileNotice05 {font-size:clamp(12px,2dvh,15px);max-width:63vw}
 #bag459 .emptyShelf18 {padding:9px;color:#b8c9bf}
 @media (orientation:landscape) and (max-height:520px) {
  body.mobile-ui05 #dialogue18 {padding-top:max(42px,calc(14dvh + env(safe-area-inset-top)))}
  body.mobile-ui05 #forgeMap460 {padding:6px}
  body.mobile-ui05 #forgeMap460 article {width:min(97vw,940px);height:calc(100dvh - 12px);max-height:none;overflow:hidden;
   display:flex;flex-direction:column;padding:8px 11px;font-size:11px;gap:3px}
  body.mobile-ui05 #forgeMap460 h2 {font-size:16px}
  body.mobile-ui05 #forgeMap460 button {font-size:11px;padding:3px 8px;min-height:28px}
  body.mobile-ui05 #forgeMap460 header button {font-size:0}
  body.mobile-ui05 #forgeMap460 header button::after {content:'返回';font-size:12px}
  body.mobile-ui05 #forgeGoal460 {margin:0;line-height:1.35}
  body.mobile-ui05 #forgeMapLocation18 {display:block;color:#ffe8aa;font-size:11px;margin:0}
  body.mobile-ui05 #forgeMapTools06 {margin:1px 0;gap:5px}
  body.mobile-ui05 #forgeMapTools06 span {display:none}
  body.mobile-ui05 #forgeMapScroll06 {flex:1 1 0;min-height:0;max-height:none}
  body.mobile-ui05 #forgeMap460 #forgeMapScroll06+p {margin:0;font-size:10px}
  body.mobile-ui05 #forgeMap460 #forgeStates460 {display:none}
  body.mobile-ui05 #forgeMap460 details {max-height:30dvh;overflow:auto}
  body.mobile-ui05 #forgeMap460 #forgeTravel460:not(:empty) {max-height:27dvh;overflow:auto}
  body.mobile-ui05 #forestJournal {padding:5px!important}
  body.mobile-ui05 #forestJournal article {box-sizing:border-box;width:97vw;max-height:calc(100dvh - 10px);padding:8px 11px}
  body.mobile-ui05 #forestJournal h2 {font-size:16px;margin:0 0 3px}
  body.mobile-ui05 #forestJournalClose {padding:4px 8px;margin:0;font-size:11px}
  body.mobile-ui05 #exploration455 {display:grid;grid-template-columns:minmax(0,1fr) minmax(150px,28%);
   grid-template-rows:repeat(5,auto) 1fr;align-items:start;gap:3px 10px}
  body.mobile-ui05 #map455 {grid-area:1/1/7/2;min-height:0}
  body.mobile-ui05 #map455 svg {height:calc(100dvh - 48px);max-height:none}
  body.mobile-ui05 #mapTabs455 {margin:0;gap:3px}
  body.mobile-ui05 #exploration455 button {padding:3px 6px;font-size:11px;min-height:27px}
  body.mobile-ui05 #exploration455 p {font-size:11px;line-height:1.35;margin:0}
  body.mobile-ui05 #clues455 {display:none}
  body.mobile-ui05 #exploration455 details {grid-column:2;margin:0;padding:3px 0;max-height:20dvh;overflow:auto;font-size:11px}
  body.mobile-ui05 #moonJournal {padding:8px 14px}
  body.mobile-ui05 .moon-journal-card {margin:0 auto;padding:12px;max-height:calc(100dvh - 16px);box-sizing:border-box;overflow:auto}
  body.mobile-ui05 #moonJournalTitle {font-size:18px;margin:0}
  body.mobile-ui05 #moonRouteSketch svg {height:min(34dvh,135px);width:100%}
  body.mobile-ui05 .moon-journal-card > small,body.mobile-ui05 .journal-footnote {display:none}
  body.mobile-ui05 .moon-journal-card p {font-size:11px;line-height:1.4;margin:4px 0}
  body.mobile-ui05 #bag459 {padding:8px 13px;overflow:hidden}
  body.mobile-ui05 #bag459 article {height:calc(100dvh - 16px);min-height:0;padding:8px 12px;display:flex;flex-direction:column}
  body.mobile-ui05 .folio4510 header {padding-bottom:3px}
  body.mobile-ui05 .folio4510 header small,body.mobile-ui05 .folio4510 footer {display:none}
  body.mobile-ui05 .folio4510 h2 {font-size:16px;margin:0}
  body.mobile-ui05 .folio4510 nav {margin:4px 0;gap:4px}
  body.mobile-ui05 #bag459 button {font-size:11px;padding:3px 7px;margin:0;min-height:28px}
  body.mobile-ui05 .folioBody4510 {flex:1;min-height:0;grid-template-columns:minmax(70px,13%) minmax(0,1fr) minmax(140px,33%);gap:8px}
  body.mobile-ui05 .folioBody4510>aside {grid-column:auto;display:block;padding:3px;font-size:11px}
  body.mobile-ui05 .folioBody4510>aside small {font-size:10px}
  body.mobile-ui05 .equipped4510 {width:42px;height:42px;margin:12px auto}
  body.mobile-ui05 .equipped4510 svg {width:36px}
  body.mobile-ui05 .tray4510,body.mobile-ui05 #detail4510 {min-height:0;overflow:auto}
  body.mobile-ui05 #bag459 #orbSlots459 {grid-template-columns:repeat(auto-fit,minmax(60px,1fr));gap:4px;margin:0}
  body.mobile-ui05 #bag459 .relic4510,body.mobile-ui05 #bag459[data-bag-category="2"] .relic4510 {width:100%;height:55px}
  body.mobile-ui05 #bag459 .relic4510 svg,body.mobile-ui05 #bag459[data-bag-category="2"] .relic4510 svg {width:26px;height:26px}
  body.mobile-ui05 #detail4510 {padding-left:6px;font-size:11px}
  body.mobile-ui05 #detail4510>svg {height:32px;width:32px;margin:2px auto}
  body.mobile-ui05 #detail4510 h3 {font-size:14px;margin:3px 0}
  body.mobile-ui05 #detail4510 p,body.mobile-ui05 #detail4510 .trade4510 {font-size:11px;line-height:1.45;margin:4px 0}
  body.mobile-ui05 #detail4510 .effect4510 {padding-top:3px}
  body.mobile-ui05 #gameOptionsOverlay448 article {padding:8px 11px}
  body.mobile-ui05 #gameOptionsOverlay448 article > p {margin:4px 0}
  body.mobile-ui05 #gameOptionsOverlay448 #gameSettingsBar {grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px!important;margin:5px 0!important}
  body.mobile-ui05 #gameOptionsOverlay448 #gameSettingsBar>button {min-height:31px!important;padding:3px 5px!important}
  body.mobile-ui05 #gameOptionsOverlay448 .options-help {display:none}
  body.mobile-ui05 #stardustKeyInner {width:min(680px,91vw);padding:8px 12px;max-height:calc(100dvh - 12px)}
  body.mobile-ui05 #stardustKeyList {grid-template-columns:repeat(3,minmax(0,1fr));gap:3px}
 }
`;
document.head.append(readingStyle18);

const forestFall19 = {x:1225, top:900, bottom:1520};

function forestWaterMix19() {
 const x=player.x+player.w/2, y=player.y+player.h;
 // 仅在入口东侧林瀑（x=930, y=324..615）及正下方连通地底瀑布（x=930..1225, y=615..1520）附近响起专属水声，其他森林区域完全安静不扰耳
 const dySurf=Math.max(324-y,0,y-620);
 const wSurf=Math.max(0,1-Math.hypot(930-x,dySurf*1.45)/560);
 const volSurf=.46*wSurf*wSurf;
 let best={dx:930-x,weight:wSurf,volume:volSurf};
 if (forestState.rootDoor454 && y>605) {
  const dyShaft=Math.max(610-y,0,y-910);
  const wShaft=Math.max(0,1-Math.hypot(930-x,dyShaft*1.35)/560);
  const {x:source,top,bottom}=forestFall19;
  const dyLow=Math.max(top-y,0,y-bottom);
  const wLow=Math.max(0,1-Math.hypot(source-x,dyLow*1.4)/600);
  if (wShaft>best.weight) best={dx:930-x,weight:wShaft,volume:.54*wShaft*wShaft};
  if (wLow>best.weight) best={dx:source-x,weight:wLow,volume:.58*wLow*wLow};
 }
 return best;
}

// v5.9.4 预览67：地表森林入口林瀑（从根系枢纽 hub 底部苔岩树洞自然涌出 → 砸在碎石盘根封井处渗入地底；击碎后一泻入地下落根门廊并顺苔槽汇入雨室瀑布！）
function drawSurfaceForestWaterfall67() {
 const sx=930, topY=330, open=!!forestState.rootDoor454;
 const botY=open?900:594;
 if (sx+240<cam||sx-240>cam+W/scale||botY+80<camY||topY-70>camY+H/scale) return;
 g.save();

 // 1) 真实物理源头：嵌在根系枢纽（hub y=300..332）底部的古树盘根苔岩泉穴（绝不凭空悬空出水！）
 const mouthG=g.createLinearGradient(sx,topY-18,sx,topY+24);
 mouthG.addColorStop(0,'#0e2428');mouthG.addColorStop(.55,'#1d4444');mouthG.addColorStop(1,'#346b62');
 g.fillStyle=mouthG;
 g.beginPath();
 g.moveTo(sx-74,topY-10);
 g.bezierCurveTo(sx-66,topY+16,sx-38,topY+22,sx-22,topY+12);
 g.quadraticCurveTo(sx,topY+20,sx+22,topY+12);
 g.bezierCurveTo(sx+38,topY+22,sx+66,topY+16,sx+74,topY-10);
 g.closePath();g.fill();
 // 泉穴暗洞深度与涌水石唇
 g.fillStyle='#07191d';
 g.beginPath();g.ellipse(sx,topY+6,30,10,0,0,7);g.fill();
 g.fillStyle='#63bfb6';
 g.beginPath();g.moveTo(sx-26,topY+5);g.quadraticCurveTo(sx,topY+18,sx+26,topY+5);
 g.quadraticCurveTo(sx,topY+11,sx-26,topY+5);g.fill();
 // 泉口垂挂苔藓与古树小蕨
 for (const [ox,oy,rx,ry] of [[-52,topY+2,16,7],[-34,topY+8,13,6],[34,topY+8,13,6],[52,topY+2,16,7]]) {
  g.fillStyle='#2f6957';g.beginPath();g.ellipse(sx+ox,oy,rx,ry,ox<0?.22:-.22,0,7);g.fill();
  g.fillStyle='#56a183';g.beginPath();g.ellipse(sx+ox,oy-2,rx*.65,ry*.55,ox<0?.22:-.22,0,7);g.fill();
 }
 g.strokeStyle='#397864';g.lineWidth=1.8;
 for (const fx of [-46,-30,30,48]) {
  g.beginPath();g.moveTo(sx+fx,topY+6);
  g.quadraticCurveTo(sx+fx+Math.sin(time*1.6+fx)*4,topY+24,sx+fx+(fx<0?-5:5),topY+36);g.stroke();
 }

 // 2) 柔和清透的林瀑水幕与光雾柱
 const hSpan=botY-topY;
 const aura=g.createLinearGradient(sx-68,0,sx+68,0);
 aura.addColorStop(0,'rgba(126,232,220,0)');
 aura.addColorStop(.5,'rgba(126,232,220,.24)');
 aura.addColorStop(1,'rgba(126,232,220,0)');
 g.fillStyle=aura;g.fillRect(sx-68,topY+6,136,hSpan);

 // 宽幅半透明瀑布本体
 const bodyG=g.createLinearGradient(sx-24,0,sx+24,0);
 bodyG.addColorStop(0,'rgba(84,186,184,.16)');
 bodyG.addColorStop(.32,'rgba(148,238,224,.46)');
 bodyG.addColorStop(.5,'rgba(218,255,248,.62)');
 bodyG.addColorStop(.68,'rgba(148,238,224,.46)');
 bodyG.addColorStop(1,'rgba(84,186,184,.16)');
 g.fillStyle=bodyG;
 g.beginPath();
 g.moveTo(sx-22,topY+8);
 g.bezierCurveTo(sx-28,topY+hSpan*.35,sx-19,topY+hSpan*.72,sx-25,botY);
 g.lineTo(sx+25,botY);
 g.bezierCurveTo(sx+19,topY+hSpan*.72,sx+28,topY+hSpan*.35,sx+22,topY+8);
 g.closePath();g.fill();

 // 灵动下落水丝
 g.lineCap='round';
 for (let i=0;i<10;i++) {
  const lane=sx-20+i*4.4;
  const speed=210+i*14;
  const span=Math.max(120,hSpan);
  const phase=(time*speed+i*67)%span;
  g.strokeStyle=i%3===0?'rgba(232,255,250,.72)':'rgba(130,230,222,.56)';
  g.lineWidth=i%3===0?1.6:2.6;
  for (const off of [0,-span*.5,span*.5]) {
   const y0=topY+10+phase+off;
   if (y0<topY+8||y0>botY-14) continue;
   const y1=Math.min(botY,y0+46+(i%3)*14);
   g.beginPath();g.moveTo(lane+Math.sin(y0*.04+i)*2,y0);
   g.quadraticCurveTo(lane-3,y0+(y1-y0)*.5,lane+2,y1);g.stroke();
  }
 }

 // 3) 底部水花与地下连续流路
 if (open) {
  // 瀑布直落落根门廊（y=900）溅起清透水池，并沿苔石浅溪流向东侧雨室瀑布（x=1225）
  const poolG=g.createRadialGradient(sx,botY+2,4,sx,botY+2,76);
  poolG.addColorStop(0,'rgba(208,255,244,.52)');poolG.addColorStop(1,'rgba(70,180,175,0)');
  g.fillStyle=poolG;g.beginPath();g.ellipse(sx,botY+2,76,20,0,0,7);g.fill();
  for (let i=0;i<3;i++) {
   const f=(time*.9+i*.33)%1;
   g.strokeStyle=`rgba(206,255,244,${((1-f)*.55).toFixed(3)})`;g.lineWidth=1.8;
   g.beginPath();g.ellipse(sx,botY+1,14+f*52,2.5+f*6,0,0,7);g.stroke();
  }
  // 门廊地面苔石浅溪（x=930 → 1225），无缝衔接下方雨室瀑布源头！
  const rivG=g.createLinearGradient(sx,0,1235,0);
  rivG.addColorStop(0,'rgba(176,250,238,.62)');rivG.addColorStop(.5,'rgba(118,224,214,.48)');rivG.addColorStop(1,'rgba(176,250,238,.65)');
  g.strokeStyle=rivG;g.lineWidth=5;
  g.beginPath();g.moveTo(sx+12,botY-1);g.quadraticCurveTo(1080,botY+2,1225,botY-1);g.stroke();
  for (let i=0;i<7;i++) {
   const rx=sx+24+((time*95+i*42)%275);
   g.strokeStyle='rgba(232,255,250,.68)';g.lineWidth=1.6;
   g.beginPath();g.moveTo(rx,botY-2);g.lineTo(rx+14,botY-2);g.stroke();
  }
 } else {
  // 未开启前：水花在碎石苔岩上四溅，细流渗入暗缝
  const mist=g.createRadialGradient(sx,botY,6,sx,botY,72);
  mist.addColorStop(0,'rgba(216,255,248,.58)');mist.addColorStop(.55,'rgba(112,226,216,.24)');mist.addColorStop(1,'rgba(60,160,165,0)');
  g.fillStyle=mist;g.beginPath();g.ellipse(sx,botY-4,72,28,0,0,7);g.fill();
  for (let i=0;i<10;i++) {
   const f=(time*1.9+i*.17)%1;
   const dir=i%2?1:-1;
   g.fillStyle=`rgba(218,255,248,${((1-f)*.8).toFixed(3)})`;
   g.beginPath();g.arc(sx+dir*(8+f*46),botY-Math.sin(Math.PI*f)*(18+(i%4)*7),1.7,0,7);g.fill();
  }
 }
 g.restore();
}

function drawForestWater19() {
 const {x,top,bottom}=forestFall19;
 if (x+240<cam||x-170>cam+W/scale) return;
 g.save();
 const glow=g.createLinearGradient(x-70,0,x+70,0);
 glow.addColorStop(0,'#7ad5cf00');glow.addColorStop(.48,'#7ad5cf37');glow.addColorStop(1,'#7ad5cf00');
 g.fillStyle=glow;g.fillRect(x-70,top,140,bottom-top);
 // 苔岩溢水石唇（紧贴落根门廊 y=900 边缘自然倾泻）
 g.fillStyle='#1f4b48';
 g.beginPath();g.moveTo(x-52,top-6);g.lineTo(x+44,top-6);g.lineTo(x+28,top+10);
 g.quadraticCurveTo(x+4,top+20,x-32,top+8);g.closePath();g.fill();
 g.fillStyle='#68beb4';
 g.beginPath();g.moveTo(x-28,top);g.quadraticCurveTo(x-20,top+14,x+28,top+4);g.lineTo(x+18,top+11);
 g.quadraticCurveTo(x-16,top+19,x-28,top);g.fill();
 g.lineCap='round';
 for(let i=0;i<12;i++){
  const lane=x-30+i*5.2, phase=(time*(190+i*12)+i*83)%(bottom-top);
  g.strokeStyle=i%3===0?'#b8efdb79':'#63c7c877';
  g.lineWidth=i%3===0?1.7:3.3;
  for(const start of [phase,phase-280,phase+280,phase+560]){
   const y=top+start;
   if(y<top||y>bottom-12)continue;
   g.beginPath();g.moveTo(lane+Math.sin(y*.03+i)*3,y);
   g.quadraticCurveTo(lane-7,y+34,lane+3,Math.min(bottom,y+65+i*2));g.stroke();
  }
 }
 for(let i=0;i<3;i++){
  const lane=x-16+i*14;
  g.strokeStyle=i===1?'#a0e5d459':'#62bdbd3e';g.lineWidth=3+i;
  g.beginPath();g.moveTo(lane,top+10);
  g.bezierCurveTo(lane-16,top+220,lane+14,bottom-200,lane+Math.sin(time*2+i)*4,bottom);
  g.stroke();
 }
 g.fillStyle='#347a776b';g.beginPath();g.ellipse(x+40,bottom+16,119,19,0,0,7);g.fill();
 for(let i=0;i<4;i++){
  const f=(time*.82+i*.25)%1;
  g.strokeStyle='#b7ebd8';g.globalAlpha=(1-f)*.52;g.lineWidth=2;
  g.beginPath();g.ellipse(x+f*55,bottom+9,18+f*89,3+f*8,0,0,7);g.stroke();
 }
 g.globalAlpha=.62;g.fillStyle='#b6f0df';
 for(let i=0;i<13;i++){
  const f=(time*1.75+i*.29)%1;
  g.beginPath();g.arc(x+(i%2?1:-1)*(5+i*f*5),bottom-Math.sin(Math.PI*f)*(12+i*1.6),1.3,0,7);g.fill();
 }
 g.restore();
}

const forestDeckBefore19=forestDrawPlatform;
forestDrawPlatform=function(b){
 if(b.id==='root-clog'){
  if(typeof drawRootClog67==='function')drawRootClog67(Boolean(forestState?.windLift&&!forestState?.rootClog454));
  return;
 }
 const sluice=b.seal==='windLift';
 const rootGate=b.id==='root-gate';
 const outer=b.id==='root-left-wall'||b.id==='root-right-wall';
 if(!sluice&&!rootGate&&!outer){
  forestDeckBefore19(b);
  if(b.root454&&b.specialShortcut08){
   g.save();g.strokeStyle='#8bb99a';g.lineWidth=2;
   for(let x=b.x+24;x<b.x+b.w-12;x+=34){
    g.beginPath();g.moveTo(x-5,b.y+14);g.lineTo(x,b.y+9);g.lineTo(x+5,b.y+14);g.stroke();
   }
   g.restore();
  }
  return;
 }
 const {x,y,w,h}=b;
 g.save();
 g.fillStyle=sluice?'#302c4c':rootGate?'#384331':'#173c38';
 g.fillRect(x,y,w,h);
 g.strokeStyle=sluice?'#cbb9e8':rootGate?'#b2c186':'#5a8e76';
 g.lineWidth=2;
 g.strokeRect(x+2,y+1,w-4,h-2);
 for(let yy=y+12;yy<y+h-12;yy+=outer?58:38){
  g.beginPath();g.moveTo(x+3,yy+13);g.lineTo(x+w*.5,yy);
  g.lineTo(x+w-3,yy+13);g.stroke();
  if(!outer){g.fillStyle=sluice?'#cab9e9':'#c9bd8b';g.beginPath();g.arc(x+w*.5,yy+9,2.4,0,7);g.fill();}
 }
 if(!outer&&Math.abs(player.x+player.w/2-x)<180){
  const labelY=Math.min(y+h-20,Math.max(y+25,player.y-28));
  const labelX=x+(player.x<x?-86:w+86);
  const text=sluice?'封印 · 先转动引流轮':'根扉 · 从另一侧开闩';
  g.font='600 12px system-ui';g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#10232eea';g.beginPath();g.roundRect(labelX-76,labelY-12,152,24,6);g.fill();
  g.fillStyle=sluice?'#eee1ff':'#e4e9c8';g.fillText(text,labelX,labelY);
 }
 g.restore();
};

function drawFirstSlam19(b,floor){
 const progress=1-Math.max(0,b.clock)/.96;
 g.strokeStyle='#ffd9a0';g.lineWidth=3;
 g.beginPath();g.ellipse(b.aimX,floor-5,96,18,0,-Math.PI/2,-Math.PI/2+Math.PI*2*progress);g.stroke();
 for(const dx of [-60,0,60]){
  const y=floor-120+64*progress;
  g.beginPath();g.moveTo(b.aimX+dx-7,y);g.lineTo(b.aimX+dx,y+8);g.lineTo(b.aimX+dx+7,y);g.stroke();
 }
}

function drawShotTrail19(shot,color,length) {
 const {x,y,vx,vy}=shot;
 const speed=Math.hypot(vx,vy);
 if(!speed)return;
 const tx=x-vx/speed*length, ty=y-vy/speed*length;
 const fade=g.createLinearGradient(tx,ty,x,y);
 fade.addColorStop(0,'#0000');fade.addColorStop(1,color);
 g.save();g.strokeStyle=fade;g.lineWidth=Math.max(2,(shot.r||6)*.53);g.lineCap='round';
 g.beginPath();g.moveTo(tx,ty);g.lineTo(x,y);g.stroke();g.restore();
}

