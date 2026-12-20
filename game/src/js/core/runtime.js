let menu21=null;const c=document.querySelector('canvas');let g=c.getContext('2d',{alpha:false});const menu=document.querySelector('#frontEnd'),stats=document.querySelector('#stats'),hpEl=document.querySelector('#hp'),status=document.querySelector('#status');let selectedAvatar='classic';
let W=0,H=0,scale=1,cam=0,camVelocity=0,camY=0,playing=false,last=0,time=0,shake=0,won=false;let WORLD=4700;let saws=[],lasers=[],meteorites=[],combatTexts=[],hitRings=[],combatHitstop=0,bouncePads=[],windZones=[],bossMarks=[];const GROUND=610;let level=0,selectedLevel=0,shots=[],enemyShots=[],boss=null,levelName=["第一章：月影遗迹","第二章：幽蓝深林","第三章：烬星熔城","第四章：风下长街","第五章：镜海回廊","第六章：霜星穹顶","第七章：黎明天阶"],levelTint=[0,1,2,3,4,5,6];let keys={},touch={},just={},jumpBuffer=0,coyote=0,slashParries=0,particles=[],stars=[],collect=[],enemies=[],platforms=[],spikes=[],checkpoint=0,player,score=0,total=0;let music=null,musicTimer=0,musicStep=0,muted=false;const originalBgm=document.querySelector('#realbgm');const bgms=[originalBgm,...document.querySelectorAll('audio[data-track]')];const bossNames=['月痕守望者','苔光巨灵','星核执律者','永夜王冠','潮汐观测者','霜晶守门人','破晓司辰'];const trackNames=['经典 · 星屑旧梦','幽林 · 萤火之歌','星核 · 水晶回声','永夜 · 黎明之前','镜海 · 潮汐回声','霜星 · 冰晶摇篮','天阶 · 破晓之歌'];let trackIndex=0;const trackBtn=document.createElement('button');trackBtn.id='trackBtn';trackBtn.textContent='♪ 经典 · 星屑旧梦';trackBtn.style.cssText='position:fixed;right:12px;top:91px;z-index:7;border:1px solid #9ceaff66;border-radius:15px;background:#142c4eea;color:#d4f6ff;padding:7px 10px;font-size:12px';document.body.appendChild(trackBtn);trackBtn.onclick=()=>{trackIndex=(trackIndex+1)%7;trackBtn.textContent='♪ '+trackNames[trackIndex];if(playing)startBgm()};
const MUTE_KEY='stardust_muted';
const LOWER_VIEW_SPLIT={0:800,3:1000};
let lowerView=false,undergroundBlend=0;
function shaftEase(from,to,value){
 const t=Math.max(0,Math.min(1,(value-from)/(to-from)));
 return t*t*(3-2*t);
}
function resetShaftView(p,center){
 lowerView=p.y+p.h>LOWER_VIEW_SPLIT[level];
 undergroundBlend=Number(lowerView);
 camY=center??(level===0?moonCamTarget22(p):windCamTarget23(p));
}
function stepShaftView(p,dt){
 const split=LOWER_VIEW_SPLIT[level],feet=p.y+p.h;
 // The entry and exit margins keep lighting and location labels steady on the lip.
 if(feet>=split+60)lowerView=true;
 else if(feet<=split-60)lowerView=false;
 undergroundBlend=Math.max(0,Math.min(1,undergroundBlend+(lowerView?1:-1)*dt/.3));
 const target=level===0?moonCamTarget22(p):windCamTarget23(p);
 const delta=(target-camY)*(1-Math.exp(-8*dt));
 // Bound each frame even when a lift or a fast fall moves the target ahead of us.
 const maxStep=1000*dt;
 camY+=Math.max(-maxStep,Math.min(maxStep,delta));
}
try{muted=localStorage.getItem(MUTE_KEY)==='1'}catch{}
const muteBtn=document.createElement('button');muteBtn.id='muteBtn';muteBtn.textContent=muted?'♫ 音乐关':'♫ 音乐开';muteBtn.style.cssText='position:fixed;right:14px;top:48px;z-index:5;border:1px solid #9ceaff66;border-radius:18px;background:#132b4bbd;color:#c9f6ff;padding:7px 12px;font-size:12px';document.body.appendChild(muteBtn);muteBtn.onclick=()=>{
 muted=!muted;
 try{localStorage.setItem(MUTE_KEY,muted?'1':'0')}catch{}
 muteBtn.textContent=muted?'♫ 音乐关':'♫ 音乐开';if(music&&music.state==='suspended')music.resume();bgms.forEach(a=>a.muted=muted);syncTitleBgm43();if(!muted&&playing&&!window.stardustSettingsPaused&&!tutorialOpen455&&!portraitPaused)resumeMusicAtPosition()};
const titleBgm43=document.getElementById('titlebgm');
const titleAudioHint43=document.getElementById('titleAudioHint');
const titleAudioUnlock43=new AbortController();
const titleVolume43=.52;
let uiAudioResume43,titleFade43=0;
titleBgm43.volume=titleVolume43;
function wantsTitleBgm43(){return !muted&&!playing&&!menu.classList.contains('hide')&&menu.dataset.screen!=='farewellScreen'}
function dismissTitleAudioHint43(){
 if(titleAudioHint43.hidden||titleAudioHint43.classList.contains('is-dismissing'))return;
 titleAudioHint43.classList.add('is-dismissing');
 Promise.allSettled(titleAudioHint43.getAnimations().map(animation=>animation.finished)).then(()=>{
  if(titleAudioHint43.classList.contains('is-dismissing'))titleAudioHint43.hidden=true;
  titleAudioHint43.classList.remove('is-dismissing');
 });
}
function syncTitleBgm43(){
 if(!wantsTitleBgm43()){
  titleAudioHint43.hidden=true;
  if(!titleBgm43.paused&&menu.dataset.screen==='farewellScreen'&&!muted){
   if(titleFade43)return;
   const started=performance.now(),volume=titleBgm43.volume;
   const fade=now=>{
    const remaining=Math.max(0,Math.min(1,1-(now-started)/1200));
    titleBgm43.volume=volume*remaining;
    if(remaining)titleFade43=requestAnimationFrame(fade);
    else{titleBgm43.pause();titleFade43=0}
   };
   titleFade43=requestAnimationFrame(fade);
  }else{
   cancelAnimationFrame(titleFade43);titleFade43=0;
   titleBgm43.pause();
  }
  return;
 }
 cancelAnimationFrame(titleFade43);titleFade43=0;
 titleBgm43.volume=titleVolume43;
 if(!titleBgm43.paused)return;
 return titleBgm43.play().then(dismissTitleAudioHint43).catch(error=>{
  if(error.name==='NotAllowedError'&&wantsTitleBgm43()&&titleBgm43.paused){
   titleAudioHint43.classList.remove('is-dismissing');
   titleAudioHint43.hidden=false;
  }
 });
}
new MutationObserver(syncTitleBgm43).observe(menu,{attributes:true,attributeFilter:['class','data-screen']});
function unlockTitleBgm43(event){
 // For touch, activation can arrive on pointerup or touchend instead of touchstart.
 if(!event.isTrusted||navigator.userActivation?.isActive===false)return;
 initAudio();
 if(music.state!=='running')uiAudioResume43=music.resume();
 const play=syncTitleBgm43();
 Promise.all([uiAudioResume43,play]).then(()=>{
  if(music.state==='running'&&(!wantsTitleBgm43()||!titleBgm43.paused))titleAudioUnlock43.abort();
 }).catch(()=>{});
}
for(const type of ['pointerdown','pointerup','keydown','touchstart','touchend','click']){
 addEventListener(type,unlockTitleBgm43,{capture:true,passive:true,signal:titleAudioUnlock43.signal});
}
syncTitleBgm43();
function initAudio(){if(music)return;music=new (window.AudioContext||window.webkitAudioContext)();const master=music.createGain();master.gain.value=.19;master.connect(music.destination);music.master=master;musicStep=0;musicTimer=setInterval(()=>{if(true)return;if(!playing||muted||!music||music.state!=='running')return;const step=musicStep++,bar=step%16,root=[220,174.61,196,164.81][Math.floor(step/16)%4];if(bar%4===0){tone(root/2,.8,'sine',.15);tone(root,.7,'triangle',.07)}const melody=[0,7,12,7,4,7,11,7,0,7,12,14,11,7,4,7];if(bar%2===0)tone(root*Math.pow(2,melody[bar]/12),.31,'sine',.065);if(bar%4===2)tone(root*2,.17,'triangle',.04)},240)}function tone(freq,dur,type='sine',vol=.07){if(!music||muted||music.state!=='running')return;let t=music.currentTime,o=music.createOscillator(),a=music.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+.018);a.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(a);a.connect(music.master);o.start(t);o.stop(t+dur+.02)}
// 毛毡般的起音、低音石钟共鸣。每个提示的所有声部都经过同一低通。
const uiStone43={
 hover:{cutoff:1100,attack:.003,notes:[[246.94,0,.020,.022]]},
 confirm:{cutoff:1500,attack:.008,notes:[[146.83,0,.36,.12],[293.66,0,.34,.17],[440,.012,.348,.065]]},
 start:{cutoff:1400,attack:.014,notes:[[110,0,.65,.18],[164.81,0,.64,.12],[220,.012,.62,.09],[277.18,.025,.625,.065]]},
 back:{cutoff:1250,attack:.007,notes:[[220,0,.15,.105],[164.81,.05,.17,.086]]},
 farewell:{cutoff:1450,attack:.035,notes:[[146.83,0,1.3,.20],[220,.018,1.25,.13],[369.99,.032,1.26,.08]]}
};
let lastUiHover43=-Infinity;
let uiBreath43;
function playUiHover(){
 const now=performance.now();
 if(!music||muted||music.state!=='running'||now-lastUiHover43<55)return;
 lastUiHover43=now;playUiStone43('hover');
}
function playUiConfirm(){playUiStone43('confirm')}
function playUiStart(){playUiStone43('start')}
function playUiBack(){playUiStone43('back')}
function playUiFarewell(){playUiStone43('farewell')}
function playUiStone43(cue){
 if(!music||muted)return;
 const play=()=>{
  if(muted||music.state!=='running')return;
  const ctx=music,now=ctx.currentTime,{cutoff,attack,notes}=uiStone43[cue];
  const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=cutoff;filter.Q.value=.42;filter.connect(ctx.master);
  if(cue==='hover'){
   if(!uiBreath43){
    uiBreath43=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.019),ctx.sampleRate);
    const breath=uiBreath43.getChannelData(0);
    for(let i=0;i<breath.length;i++)breath[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/breath.length)**2*.012;
   }
   const brush=ctx.createBufferSource();brush.buffer=uiBreath43;brush.connect(filter);brush.start(now);
  }
  for(const [pitch,delay,duration,strength] of notes){
   const at=now+delay;
   for(const [ratio,weight,decay] of [[1,1,1],[2,.18,.59],[2.68,.075,.36]]){
    const oscillator=ctx.createOscillator(),envelope=ctx.createGain();
    const end=duration*decay,gain=strength*weight;
    oscillator.frequency.setValueAtTime(pitch*ratio,at);
    envelope.gain.setValueAtTime(.0001,at);
    envelope.gain.exponentialRampToValueAtTime(gain,at+attack);
    envelope.gain.exponentialRampToValueAtTime(gain*.28,at+end*.54);
    envelope.gain.exponentialRampToValueAtTime(.0001,at+end);
    oscillator.connect(envelope);envelope.connect(filter);
    oscillator.start(at);oscillator.stop(at+end+.002);
   }
  }
 };
 if(music.state==='running')play();
 else uiAudioResume43?.then(play,()=>{});
}
// 独立音效：带噪声的剑刃、击中、冲刺与格挡
function sfx(kind){if(!music||muted||music.state!=='running')return;
 const now=music.currentTime,ctx=music;let duration=kind==='slash'?.19:kind==='impact'?.15:kind==='dash'?.26:.18;
 let n=Math.floor(ctx.sampleRate*duration),buf=ctx.createBuffer(1,n,ctx.sampleRate),data=buf.getChannelData(0);
 for(let i=0;i<n;i++){let t=i/n,noise=Math.random()*2-1;let envelope=Math.pow(1-t,kind==='slash'?1.8:3);data[i]=(noise*.68+Math.sin(i*(kind==='parry'?.16:.095)+t*24)*.32)*envelope;}
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=buf;
 filter.type=kind==='impact'?'lowpass':'bandpass';filter.frequency.setValueAtTime(kind==='impact'?720:kind==='slash'?2600:1900,now);
 filter.Q.value=.75;gain.gain.value=kind==='slash'?.29:kind==='impact'?.32:.22;
 src.connect(filter);filter.connect(gain);gain.connect(ctx.master);src.start(now);
 if(kind==='slash'){tone(720,.075,'triangle',.12);tone(260,.15,'sawtooth',.055)}
 if(kind==='impact'){tone(125,.14,'triangle',.17)}
 if(kind==='parry'){tone(1050,.18,'sine',.16)}
 if(kind==='dash'){tone(300,.21,'triangle',.11)}
}
// 四套原创程序合成背景曲：各章不同调性、旋律、节奏与配器
const scores=[
 {bpm:104,root:220,mode:[0,2,3,5,7,8,10],mel:[0,2,4,7,4,2,3,2,0,-2,0,3,5,4,2,0],chords:[0,5,3,4],wave:'sine'},
 {bpm:118,root:196,mode:[0,2,4,5,7,9,11],mel:[0,4,2,5,7,5,4,2,3,5,7,9,7,4,2,0],chords:[0,3,5,4],wave:'triangle'},
 {bpm:134,root:174.61,mode:[0,2,3,5,7,8,11],mel:[0,7,5,3,4,7,9,7,5,3,2,4,7,5,3,0],chords:[0,4,5,3],wave:'sawtooth'},
 {bpm:90,root:164.81,mode:[0,1,3,5,7,8,10],mel:[0,3,7,8,7,3,1,-2,0,5,8,10,8,7,3,1],chords:[0,5,1,4],wave:'triangle'}
];
let bgmLoop=null,bgmIndex=0,bgmStep=0;
function bgmNote(f,d,vol,wave,at){if(!music||muted||music.state!=='running')return;
 const osc=music.createOscillator(),env=music.createGain();osc.type=wave;osc.frequency.value=f;
 env.gain.setValueAtTime(.0001,at);env.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),at+.025);
 env.gain.exponentialRampToValueAtTime(.0001,at+d);osc.connect(env);env.connect(music.master);osc.start(at);osc.stop(at+d+.02);
}
function stopBgm(){if(bgmLoop){clearInterval(bgmLoop);bgmLoop=null}for(const a of bgms)a.pause();fade458=null;forgeMusicCue16=null}
function startBgm(){
 stopBgm();
 if(level===0&&musicStyle451==='new'&&battleMusic451.readyState<2&&!battleMusic451.loading458){
  battleMusic451.loading458=true;
  battleMusic451.preload='auto';
  battleMusic451.load();
 }
 const a=activeBgm451();musicCurrent451=a;a.currentTime=0;a.muted=muted;a.volume=forgeMusicGain14.get(a)??(a===exploreMusic451?.60:a===battleMusic451?.66:trackIndex===0?.86:.74);trackBtn.textContent='♪ '+trackNames[trackIndex];playBgm18(a);}
let musicStyle451='new',musicCurrent451=null;
try{musicStyle451=localStorage.getItem('stardust_music43')==='classic'?'classic':'new'}catch{}
const exploreMusic451=new Audio('assets/audio/exploration.mp3'),battleMusic451=new Audio('assets/audio/battle.mp3');
for(const a of [exploreMusic451,battleMusic451]){a.loop=true;a.preload='none';a.setAttribute('playsinline','');bgms.push(a)}
function activeBgm451(){return level===0&&musicStyle451==='new'?(boss?.alive&&boss.engaged451?battleMusic451:exploreMusic451):bgms[trackIndex]}
function adaptiveMusicTick451(dt){
 let target=activeBgm451();
 if(fade458&&(forgeMusicGain14.has(target)||forgeMusicGain14.has(musicCurrent451)))target=musicCurrent451;
 if(!musicCurrent451){musicCurrent451=target;return}
 const gain=a=>forgeMusicGain14.get(a)??(a===exploreMusic451?.60:a===battleMusic451?.66:a===forestBoss458?.62:a===rootHymn458?.66:trackIndex===0?.86:.74);
 if(target!==musicCurrent451){
  // Keep the outgoing recording until incoming audio can actually play.
  if(target.readyState<2){if(!target.loading458){target.loading458=true;target.preload="auto";target.load()}return}
  const old=musicCurrent451;
  if(!forgeAtMusicCue16(old,target))return;
  const aligned=forgeAlignMusic14(old,target);
  musicCurrent451=target;
  fade458={old,target,t:0,volume:old.volume,aligned,length:forgeFadeLength16(target,aligned)};
  target.volume=0;target.muted=muted;
  for(const a of bgms)if(a!==old&&a!==target)a.pause();
  target.play().catch(()=>{if(musicCurrent451===target){target.pause();musicCurrent451=old;old.volume=gain(old);fade458=null;playBgm18(old)}});
 } else forgeMusicCue16=null;
 if(fade458){
  const f=fade458;
  if(f.target!==musicCurrent451){fade458=null;return}
  if(forgeMusicGain14.has(f.target)&&(f.target.paused || f.target.seeking || f.target.readyState<2))return;
  f.t=Math.min(1,f.t+dt/f.length);
  const mix=f.aligned?f.t*f.t*(3-2*f.t):f.t;
  f.old.volume=f.volume*(f.aligned?1-mix:Math.cos(mix*Math.PI/2));
  f.target.volume=gain(f.target)*(f.aligned?mix:Math.sin(mix*Math.PI/2));
  if(f.t===1){f.old.pause();fade458=null}
 }
 else target.volume=Math.min(gain(target),target.volume+dt*.5);
}
function initMusicChoice451(){const b=document.createElement('button');b.id='musicStyle451';b.type='button';const sync=()=>b.textContent=musicStyle451==='new'?'♪ 第一章配乐':'♪ 原版配乐';b.onclick=()=>{musicStyle451=musicStyle451==='new'?'classic':'new';try{localStorage.setItem('stardust_music43',musicStyle451)}catch{}stopBgm();musicCurrent451=null;sync();if(playing&&!window.stardustSettingsPaused)startBgm()};sync();document.getElementById('gameSettingsBar').appendChild(b)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(initMusicChoice451,0),{once:true});else setTimeout(initMusicChoice451,0);

let seed=9317;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}function resize(){W=innerWidth;H=innerHeight;const dpr=Math.min(devicePixelRatio||1,level===0?1.55:1.5,Math.sqrt(3300000/Math.max(1,W*H)));c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';scale=Math.min(W/1080,H/720);if(scale<.26)scale=.26}addEventListener('resize',resize);resize();for(let i=0;i<125;i++)stars.push({x:rand()*WORLD,y:rand()*460,r:rand()*1.8+.5,p:rand()*6.28});
