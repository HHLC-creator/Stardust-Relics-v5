let menu21=null;const c=document.querySelector('canvas');let g=c.getContext('2d',{alpha:false});const menu=document.querySelector('#frontEnd'),stats=document.querySelector('#stats'),hpEl=document.querySelector('#hp'),status=document.querySelector('#status');let selectedAvatar='classic';
let W=0,H=0,scale=1,cam=0,camVelocity=0,camY=0,playing=false,last=0,time=0,shake=0,won=false;let WORLD=4700;let saws=[],lasers=[],meteorites=[],combatTexts=[],hitRings=[],combatHitstop=0,bouncePads=[],windZones=[],bossMarks=[];const GROUND=610;let level=0,selectedLevel=0,shots=[],enemyShots=[],boss=null,levelName=["第一章：月影遗迹","第二章：幽蓝深林","第三章：烬星熔城","第四章：风下长街","第五章：镜海回廊","第六章：霜星穹顶","第七章：黎明天阶"],levelTint=[0,1,2,3,4,5,6];let keys={},touch={},just={},jumpBuffer=0,coyote=0,slashParries=0,particles=[],stars=[],collect=[],enemies=[],platforms=[],spikes=[],checkpoint=0,player,score=0,total=0;let music=null,muted=settings69.get().muted;
const bgms=[];
const bossNames=['月痕守望者','古林荆冠鹿神','星核执律者','永夜王冠','潮汐观测者','霜晶守门人','破晓司辰'];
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
const titleBgm43=document.getElementById('titlebgm');
const titleAudioHint43=document.getElementById('titleAudioHint');
const titleAudioUnlock43=new AbortController();
const titleVolume43=.52;
let uiAudioResume43,titleFade43=0;
// Store the unscaled envelope. Changing a slider during a fade or a duck must
// never feed the already scaled HTML volume back into the next frame.
const bgmLevels69=new Map();
let duckGain69=1,duckTimer69=0;
function setBgmLevel69(audio,levelGain){
 const prefs=settings69.get();
 const duck=audio===titleBgm43?1:duckGain69;
 bgmLevels69.set(audio,levelGain);
 audio.muted=prefs.muted;
 audio.volume=prefs.muted?0:Math.min(1,levelGain*duck*prefs.masterVolume*prefs.bgmVolume);
}
function refreshBgm69(){
 for(const [audio,gain] of bgmLevels69)setBgmLevel69(audio,gain);
}
function sfxOutput69(prefs){
 return prefs.muted?0:prefs.masterVolume*prefs.sfxVolume;
}
settings69.subscribe((prefs,previous)=>{
 muted=prefs.muted;
 if(music)music.sfxBus.gain.value=sfxOutput69(prefs);
 if(prefs.sfxVolume===0)clearDuck69();
 refreshBgm69();
 if(muted===previous.muted)return;
 if(muted){C30.snd?.stop();stopMilestone456()}
 else if(music?.state==='suspended')music.resume().catch(()=>{});
 syncTitleBgm43();
 if(!muted&&playing&&(!window.stardustSettingsPaused||window.stardustOptionsOpen)&&!tutorialOpen455&&!portraitPaused&&!moonJournalOpen&&!forestJournalOpen)resumeMusicAtPosition();
});
setBgmLevel69(titleBgm43,titleVolume43);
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
   const started=performance.now(),volume=bgmLevels69.get(titleBgm43);
   const fade=now=>{
    const remaining=Math.max(0,Math.min(1,1-(now-started)/1200));
    setBgmLevel69(titleBgm43,volume*remaining);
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
 setBgmLevel69(titleBgm43,titleVolume43);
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
function initAudio(){
 if(music)return;
 music=new (window.AudioContext||window.webkitAudioContext)();
 const comp=music.createDynamicsCompressor();comp.threshold.value=-10;comp.knee.value=12;comp.ratio.value=6;comp.attack.value=.003;comp.release.value=.12;
 // Keep the original device trim and compression separate from the user's
 // post-compressor output gain. Ambient water also joins the final SFX bus.
 const master=music.createGain(),sfxBus=music.createGain();
 master.gain.value=mobile05IsPhone()?.27:.19;
 sfxBus.gain.value=sfxOutput69(settings69.get());
 master.connect(comp);comp.connect(sfxBus);sfxBus.connect(music.destination);
 music.master=master;music.sfxBus=sfxBus;
 preloadSfx50(music);
}
function tone(freq,dur,type='sine',vol=.07){if(!music||muted||music.state!=='running')return;let t=music.currentTime,o=music.createOscillator(),a=music.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(a);a.connect(music.master);o.start(t);o.stop(t+dur+.02)}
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
// 采样与合成回退共用冷却、压限和配乐闪避。
const sfxState48={white:null,pink:null,last:Object.create(null),collectCombo:0,collectAt:-Infinity};
const sfxCool48={slash:45,impact:40,impact_armor:45,impact_boss:45,pogo:45,parry:45,hurt:140,land:65,jump:55,double_jump:55,collect:38,enemy_die:45,ranged:60};
const sfxPent48=[0,2,4,7,9];
const sfxBuffers50=new Map();
const sfxVariantIndex50=Object.create(null);
const sfxVariants50={slash:3,power_slash:2,power_hit:1,impact:3,impact_boss:2,impact_armor:2,parry:2,pogo:2,hurt:2,death:1,
 enemy_die:2,jump:2,double_jump:1,dash:2,ranged:2,bounce:1,heal:1,lamp:1,boss_roar:1,vine_open:1,harp_awaken:1,mirror_dive:1,prism_turn:1,glass_shatter:1,mend_charge:1,mend_bloom:1,mend_cancel:1,spear_cast:1,spear_ritual:1,crown_bell:1,echo_stone:1,seed_bloom:1,flask_get:1};
const sfxDucks50={hurt:[.42,260],death:[.22,820],boss_roar:[.55,480],vine_open:[.70,1750],harp_awaken:[.24,9800],mirror_dive:[.62,1500],mend_bloom:[.68,950],spear_cast:[.64,460],spear_ritual:[.22,4400],crown_bell:[.20,5600],echo_stone:[.30,3300],seed_bloom:[.28,3400],flask_get:[.62,1600]};
// Each cue defines its vibration, weak and strong rumble, duration, and optional shake floor.
const sfxHaptics50={
 parry:[18,.35,.55,45,4.2],
 impact_boss:[28,.45,.75,70,5.5],
 impact_armor:[12,.25,.30,35],
 hurt:[[35,30,55],.7,.85,130],
 death:[[70,40,110],.8,1,220],
 boss_roar:[[50,30,80],.55,.8,180,5],
 vine_open:[[30,40,35,60,55],.35,.55,240,3.2],
 harp_awaken:[[25,50,35,70,60],.25,.45,320,2.8],
 mend_bloom:[[16,28,22],.18,.32,120],
 spear_cast:[[22,18,48],.45,.82,160,5.0],
 spear_ritual:[[24,45,32,65,48],.26,.48,340,2.5],
 crown_bell:[[40,55,45,80,55],.35,.68,420,4.5],
 echo_stone:[[22,35,28],.24,.42,240,2.2],
 seed_bloom:[[20,30,26],.20,.38,240,2.0],
 flask_get:[[14,22,18],.15,.26,110]
};
function preloadSfx50(ctx){
 const fetchFiles=/^https?:$/.test(location.protocol)&&document.getElementById('sfx-data50')?.hasAttribute('data-split');
 for(const [name,uri] of Object.entries(window.STARDUST_SFX_DATA50||{})){
  decodeSfx50(ctx,name,uri,fetchFiles).then(buffer=>sfxBuffers50.set(name,buffer),error=>{
   console.warn(`SFX ${name}:`,error);
  });
 }
}
async function decodeSfx50(ctx,name,uri,fetchFiles){
 if(fetchFiles){
  try{
   const response=await fetch(`assets/audio/sfx/${name}.mp3`);
   if(response.ok)return await ctx.decodeAudioData(await response.arrayBuffer());
  }catch{} // 原文件请求失败时仍可解码同一条内嵌采样。
 }
 const bytes=atob(uri.slice(uri.indexOf(',')+1));
 return ctx.decodeAudioData(Uint8Array.from(bytes,byte=>byte.charCodeAt(0)).buffer);
}
function nextSfxSample50(kind,at){
 if(kind==='land')return level===1?'land_moss':level===2?'land_metal':level===3?'land_wood':'land_stone';
 if(kind==='vine_open'||kind==='harp_awaken'||kind==='mirror_dive'||kind==='prism_turn'||kind==='glass_shatter'||kind==='mend_charge'||kind==='mend_bloom'||kind==='mend_cancel'||kind==='spear_cast'||kind==='spear_ritual'||kind==='crown_bell'||kind==='echo_stone'||kind==='seed_bloom'||kind==='flask_get')return kind;
 if(kind==='collect'){
  sfxState48.collectCombo=at-sfxState48.collectAt<1250?Math.min(sfxPent48.length-1,sfxState48.collectCombo+1):0;
  sfxState48.collectAt=at;
  return `collect_${sfxState48.collectCombo}`;
 }
 const index=sfxVariantIndex50[kind]??0;
 sfxVariantIndex50[kind]=(index+1)%sfxVariants50[kind];
 return `${kind}_${index}`;
}
function triggerSfxHaptic50(kind){
 const cue=sfxHaptics50[kind];
 if(!cue)return;
 const [pattern,weakMagnitude,strongMagnitude,duration,shakeFloor]=cue;
 if(shakeFloor)shake=Math.max(shake,shakeFloor);
 if(!settings69.get().vibration)return;
 try{navigator.vibrate?.(pattern)}catch{}
 let pads;
 try{pads=navigator.getGamepads?.()}catch{}
 for(const pad of pads||[]){
  try{
   pad?.vibrationActuator?.playEffect?.('dual-rumble',{duration,weakMagnitude,strongMagnitude})?.catch(()=>{});
  }catch{}
 }
}
function sfxEnsureNoise48(ctx){
 if(sfxState48.white&&sfxState48.white.sampleRate===ctx.sampleRate)return;
 const len=Math.floor(ctx.sampleRate*.5);
 const wb=ctx.createBuffer(1,len,ctx.sampleRate),wd=wb.getChannelData(0);
 const pb=ctx.createBuffer(1,len,ctx.sampleRate),pd=pb.getChannelData(0);
 let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
 for(let i=0;i<len;i++){
  const w=Math.random()*2-1;wd[i]=w;
  b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.96900*b2+w*.1538520;
  b3=.86650*b3+w*.3104856;b4=.55000*b4+w*.5329522;b5=-.7616*b5-w*.0168980;
  pd[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.14;b6=w*.115926;
 }
 sfxState48.white=wb;sfxState48.pink=pb;
}
function clearDuck69(){
 clearTimeout(duckTimer69);
 duckTimer69=0;
 if(duckGain69===1)return;
 duckGain69=1;
 refreshBgm69();
}
function duckBgm48(factor,ms){
 if(!musicCurrent451||musicCurrent451.paused||muted||!settings69.get().sfxVolume)return;
 clearTimeout(duckTimer69);
 duckGain69=factor;
 refreshBgm69();
 duckTimer69=setTimeout(clearDuck69,ms);
}
function sfxNoise48(ctx,now,buf,dur,ftype,f0,f1,q,vol,att=.002,delay=0){
 const at=now+delay,src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),g=ctx.createGain();
 src.buffer=buf;flt.type=ftype;flt.Q.value=q;
 flt.frequency.setValueAtTime(Math.max(40,f0),at);
 if(f1&&f1!==f0)flt.frequency.exponentialRampToValueAtTime(Math.max(40,f1),at+dur);
 g.gain.setValueAtTime(.0001,at);
 g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),at+Math.min(att,dur*.4));
 g.gain.exponentialRampToValueAtTime(.0001,at+dur);
 src.connect(flt);flt.connect(g);g.connect(ctx.master);
 src.start(at);src.stop(at+dur+.015);
}
function sfxOsc48(ctx,now,type,f0,f1,dur,vol,att=.003,delay=0,lpf=0){
 const at=now+delay,o=ctx.createOscillator(),g=ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(Math.max(25,f0),at);
 if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(25,f1),at+dur);
 g.gain.setValueAtTime(.0001,at);
 g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),at+Math.min(att,dur*.45));
 g.gain.exponentialRampToValueAtTime(.0001,at+dur);
 o.connect(g);
 if(lpf>0){
  const flt=ctx.createBiquadFilter();flt.type='lowpass';flt.frequency.value=lpf;flt.Q.value=.5;
  g.connect(flt);flt.connect(ctx.master);
 }else g.connect(ctx.master);
 o.start(at);o.stop(at+dur+.015);
}
// 月铃只重用已预载的音效采样，经过成长系统的短混响和游戏音效总线。
function moonChime73(event,n){
 if(event==='slash')sfx('slash');
 const out=g30Out();if(!out)return;
 function ring(name,rate,level){
  const buffer=sfxBuffers50.get(name);
  if(!buffer)return;
  const src=music.createBufferSource(),gain=music.createGain();
  src.buffer=buffer;src.playbackRate.value=rate;gain.gain.value=level;
  src.connect(gain);gain.connect(out);src.start();
 }
 switch(event){
  case 'lamp':ring('collect_'+(n-1),1,1);break;
  case 'warn':ring('parry_0',1.28,.65);break;
  case 'ritual':ring('harp_awaken',.92,.8);ring('crown_bell',1,.7);break;
  case 'seal':ring('echo_stone',1,.8);break;
  case 'slash':ring('parry_1',1.32,.52);ring('crown_bell',1.65,.22);break;
 }
}
function sfx(kind,opts){
 if(kind!=='land'&&kind!=='collect'&&!Object.hasOwn(sfxVariants50,kind))return;
 const tMs=performance.now(),cool=sfxCool48[kind]||0;
 if(tMs-(sfxState48.last[kind]??-Infinity)<cool)return;
 sfxState48.last[kind]=tMs;
 triggerSfxHaptic50(kind);
 if(!music||muted||music.state!=='running')return;
 const duck=sfxDucks50[kind];
 if(duck)duckBgm48(...duck);
 const buffer=sfxBuffers50.get(nextSfxSample50(kind,tMs));
 if(buffer){
  const source=music.createBufferSource();
  source.buffer=buffer;
  if(kind!=='collect'&&kind!=='vine_open'&&kind!=='harp_awaken'&&kind!=='spear_ritual'&&kind!=='crown_bell'&&kind!=='echo_stone'&&kind!=='seed_bloom'&&kind!=='flask_get'){
   const comboBoost=kind==='slash'&&opts?.combo ? .05 : 0;
   source.playbackRate.value=1+(Math.random()*2-1)*.04+comboBoost;
  }
  source.connect(music.master);
  source.start();
  return;
 }
 if(kind==='power_slash'){
  g30Noise(0,.26,.05,620,.7,'lowpass');g30Noise(0,.14,.03,3200,1.2);
 }else if(kind==='power_hit')g30Noise(0,.1,.045,460,1.2);
 else playSynthSfx48(kind,opts);
}
function playSynthSfx48(kind,opts){
 const ctx=music,now=ctx.currentTime;sfxEnsureNoise48(ctx);
 const jit=kind==='collect'?1:1+(Math.random()*2-1)*.04;
 const gJit=1+(Math.random()*2-1)*.08;
 const W=sfxState48.white,P=sfxState48.pink;
 if(kind==='slash'){
  const comboBoost=opts?.combo?1.08:1;
  sfxNoise48(ctx,now,W,.022,'highpass',2600*jit,1800*jit,.6,.22*gJit,.002);
  sfxNoise48(ctx,now,P,.135,'bandpass',2900*jit*comboBoost,900*jit,1.05,.38*gJit,.003);
  sfxOsc48(ctx,now,'triangle',620*jit*comboBoost,260*jit,.11,.13*gJit,.003,0,2200);
  sfxOsc48(ctx,now,'sine',1280*jit*comboBoost,920*jit,.075,.045*gJit,.004,.012,2800);
 }else if(kind==='impact'||kind==='impact_boss'||kind==='pogo'){
  const bossHit=kind==='impact_boss';
  // Layer A: 2ms 尖锐晶体冷钢瞬态（穿透音乐，锁住命中停顿首帧）
  sfxNoise48(ctx,now,W,.036,'bandpass',3100*jit,1450*jit,1.1,.46*gJit,.0015);
  sfxOsc48(ctx,now,'triangle',1420*jit,460*jit,.042,.22*gJit,.0015,0,3600);
  // Layer B: 胸腔实心低频微震
  sfxOsc48(ctx,now,'sine',(bossHit?96:132)*jit,(bossHit?44:56)*jit,bossHit?.18:.135,(bossHit?.52:.40)*gJit,.002,0,420);
  sfxOsc48(ctx,now,'triangle',(bossHit?195:245)*jit,(bossHit?90:110)*jit,.09,.15*gJit,.002,0,900);
  // Layer C: 28ms 轻延迟星屑余韵，在 Hitstop 解冻瞬间荡开
  sfxOsc48(ctx,now,'sine',(bossHit?440:587.33)*jit,(bossHit?392:523.25)*jit,bossHit?.17:.125,.085*gJit,.006,.026,2200);
  if(kind==='pogo'){
   sfxOsc48(ctx,now,'triangle',520*jit,820*jit,.115,.15*gJit,.003,.008,2400);
   sfxOsc48(ctx,now,'sine',1040*jit,1280*jit,.095,.07*gJit,.005,.02,2800);
  }
 }else if(kind==='impact_armor'){
  sfxNoise48(ctx,now,W,.028,'bandpass',3600*jit,2100*jit,1.5,.36*gJit,.0015);
  for(const [r,v,d] of [[1,.22,.16],[2.38,.12,.11],[3.7,.06,.075]])sfxOsc48(ctx,now,'sine',590*r*jit,560*r*jit,d,v*gJit,.002,0,3400);
  sfxOsc48(ctx,now,'triangle',165*jit,115*jit,.065,.12*gJit,.002,0,600);
 }else if(kind==='parry'){
  sfxNoise48(ctx,now,W,.026,'highpass',2800*jit,2200*jit,.8,.34*gJit,.001);
  for(const [r,v,d] of [[1,.24,.26],[2.38,.14,.19],[3.62,.075,.12]])sfxOsc48(ctx,now,'sine',740*r*jit,740*r*jit,d,v*gJit,.0015,0,3800);
  sfxOsc48(ctx,now,'sine',1480*jit,1480*jit,.22,.07*gJit,.004,.018,3200);
 }else if(kind==='hurt'){
  sfxOsc48(ctx,now,'sine',148*jit,48*jit,.21,.50*gJit,.002,0,380);
  sfxNoise48(ctx,now,P,.14,'bandpass',1350*jit,420*jit,.9,.34*gJit,.002);
  sfxOsc48(ctx,now,'sawtooth',296*jit,215*jit,.19,.15*gJit,.004,0,1050);
  sfxOsc48(ctx,now,'triangle',278*jit,196*jit,.21,.14*gJit,.004,.01,1050);
 }else if(kind==='death'){
  sfxOsc48(ctx,now,'sine',196,82,.85,.44,.008,0,620);
  sfxOsc48(ctx,now,'triangle',293.66,146.83,.72,.18,.012,.04,1100);
  for(const [i,f] of [[0,587.33],[1,440],[2,329.63],[3,220]])sfxOsc48(ctx,now,'sine',f,f*.96,.38,.09,.008,.08+i*.085,1800);
  sfxNoise48(ctx,now,P,.45,'lowpass',950,240,.6,.18,.015,.03);
 }else if(kind==='enemy_die'){
  sfxNoise48(ctx,now,W,.055,'bandpass',2200*jit,900*jit,.9,.24*gJit,.002);
  sfxOsc48(ctx,now,'sine',180*jit,95*jit,.10,.22*gJit,.002,0,500);
  for(const [i,f] of [[0,659.25],[1,880],[2,1318.5]])sfxOsc48(ctx,now,'sine',f*jit,f*1.02*jit,.16,.075*gJit,.004,.018+i*.038,2600);
 }else if(kind==='jump'||kind==='double_jump'){
  const dbl=kind==='double_jump';
  sfxOsc48(ctx,now,'sine',(dbl?320:205)*jit,(dbl?680:450)*jit,dbl?.115:.085,(dbl?.17:.15)*gJit,.004,0,1600);
  sfxNoise48(ctx,now,P,dbl?.085:.06,'bandpass',(dbl?1650:1050)*jit,(dbl?2300:1450)*jit,1.1,(dbl?.14:.11)*gJit,.004);
  if(dbl)sfxOsc48(ctx,now,'sine',880*jit,1174*jit,.11,.065*gJit,.006,.016,2400);
 }else if(kind==='land'){
  const lv=level;
  const f0=lv===1?115:lv===2?195:lv===3?145:160;
  const nf=lv===1?580:lv===2?1450:lv===3?760:940;
  sfxOsc48(ctx,now,'sine',f0*jit,52*jit,.065,.20*gJit,.002,0,460);
  sfxNoise48(ctx,now,P,.055,'bandpass',nf*jit,nf*.55*jit,1.0,.14*gJit,.002);
  if(lv===2)sfxOsc48(ctx,now,'triangle',740*jit,690*jit,.06,.045*gJit,.002,0,2200);
 }else if(kind==='dash'){
  sfxNoise48(ctx,now,W,.025,'highpass',2200*jit,1400*jit,.7,.18*gJit,.002);
  sfxNoise48(ctx,now,P,.21,'bandpass',2050*jit,460*jit,1.15,.32*gJit,.004);
  sfxOsc48(ctx,now,'triangle',265*jit,130*jit,.17,.16*gJit,.004,0,1200);
  sfxOsc48(ctx,now,'sine',784*jit,1046*jit,.12,.045*gJit,.008,.025,2200);
 }else if(kind==='ranged'){
  sfxNoise48(ctx,now,W,.035,'bandpass',2400*jit,1200*jit,1.2,.14*gJit,.002);
  sfxOsc48(ctx,now,'triangle',540*jit,860*jit,.11,.14*gJit,.003,0,2200);
  sfxOsc48(ctx,now,'sine',1080*jit,1320*jit,.10,.06*gJit,.004,.012,2600);
 }else if(kind==='bounce'){
  sfxOsc48(ctx,now,'sine',255*jit,640*jit,.16,.20*gJit,.003,0,1900);
  sfxOsc48(ctx,now,'triangle',510*jit,960*jit,.13,.09*gJit,.005,.018,2400);
 }else if(kind==='collect'){
  const base=587.33*Math.pow(2,sfxPent48[sfxState48.collectCombo]/12)*jit;
  sfxOsc48(ctx,now,'sine',base,base,.18,.15*gJit,.003,0,2800);
  sfxOsc48(ctx,now,'sine',base*2,base*2,.12,.055*gJit,.003,0,3400);
  sfxOsc48(ctx,now,'triangle',base*3.01,base*3.01,.065,.022*gJit,.002,0,3800);
 }else if(kind==='heal'){
  sfxOsc48(ctx,now,'sine',220,330,.12,.14,.018,0,1100);
  for(const [i,f] of [[0,440],[1,659.25],[2,880]])sfxOsc48(ctx,now,'sine',f,f,.36,.10,.01,.095+i*.035,2200);
  sfxNoise48(ctx,now,P,.16,'bandpass',1400,2200,1.2,.08,.02,.08);
 }else if(kind==='lamp'){
  sfxOsc48(ctx,now,'sine',130,86,.14,.24,.004,0,500);
  for(const [i,f] of [[0,293.66],[1,440],[2,587.33],[3,880]])sfxOsc48(ctx,now,'sine',f,f,.48,.11,.01,.035+i*.065,2000);
 }else if(kind==='boss_roar'){
  sfxOsc48(ctx,now,'sawtooth',76,58,.52,.22,.03,0,420);
  sfxOsc48(ctx,now,'triangle',114,96,.48,.18,.035,.02,680);
  sfxNoise48(ctx,now,P,.46,'lowpass',460,180,.8,.22,.04,0);
 }
}
function stopBgm(){
 for(const a of bgms)a.pause();
 for(const sting of FORGE_STING35)if(sting)sting.pause();
 fade458=null;forgeMusicCue16=null;
 clearDuck69();
}
function startBgm(){
 stopBgm();
 if(level===0&&battleMusic451.readyState<2&&!battleMusic451.loading458){
  battleMusic451.loading458=true;
  battleMusic451.preload='auto';
  battleMusic451.load();
 }
 if(level===1&&forestExplore53.readyState<2&&!forestExplore53.loading458){
  forestExplore53.loading458=true;
  forestExplore53.preload='auto';
  forestExplore53.load();
 }
 const a=activeBgm451();
 musicCurrent451=a;
 a.currentTime=0;
 setBgmLevel69(a,bgmGain69(a));
 playBgm18(a);
}
let musicCurrent451=null;
const exploreMusic451=new Audio('assets/audio/exploration.mp3'),battleMusic451=new Audio('assets/audio/battle.mp3');
for(const a of [exploreMusic451,battleMusic451]){a.loop=true;a.preload='none';a.setAttribute('playsinline','');bgms.push(a)}
// All score selectors are evaluated after the chapter modules have loaded.
function activeBgm451(){
 switch(level){
  case 0:
   if(moonArena22.state==='fight'&&!moonDeath)return arenaMusic24;
   return boss?.alive&&boss.engaged451?battleMusic451:exploreMusic451;
  case 1:
   if(forestBattle&&boss?.alive)return forestBoss458;
   if(nestTrialActive62())return nestTrialBgm62;
   return time<rootCueEnd458?rootHymn458:forestExplore53;
  case 2:
   if(forgeWarden17)return forgeWardenMusic17;
   if(forgeRun09?.kind==='combat')return forgeCombatMusic14;
   if(forgeRun09?.kind==='escape')return forgeEscapeMusic14;
   return forgeExploration14[forgeMusicStage14()];
  case 3:return WIND_MUSIC24[windMusicKey24()];
  case 4:return MIRROR_MUSIC55[mirrorMusicKey55()];
  case 5:return MIRROR_MUSIC55.sea;
  default:return exploreMusic451;
 }
}
function bgmGain69(a){
 if(a===exploreMusic451)return .60;
 if(a===battleMusic451||a===rootHymn458)return .66;
 if(a===forestExplore53||a===forestBoss458)return .62;
 return forgeMusicGain14.get(a)??.74;
}
function adaptiveMusicTick451(dt){
 let target=activeBgm451();
 if(fade458&&(forgeMusicGain14.has(target)||forgeMusicGain14.has(musicCurrent451)))target=musicCurrent451;
 if(!musicCurrent451)return; // The spear ritual intentionally suspends the score.
 if(target!==musicCurrent451){
  // Keep the outgoing recording until incoming audio can actually play.
  if(target.readyState<2){if(!target.loading458){target.loading458=true;target.preload="auto";target.load()}return}
  const old=musicCurrent451;
  if(!forgeAtMusicCue16(old,target))return;
  const aligned=forgeAlignMusic14(old,target);
  musicCurrent451=target;
  const transition=fade458={old,target,t:0,volume:bgmLevels69.get(old),aligned,length:forgeFadeLength16(target,aligned)};
  setBgmLevel69(target,0);
  for(const a of bgms)if(a!==old&&a!==target)a.pause();
  target.play().catch(()=>{if(fade458===transition){target.pause();musicCurrent451=old;setBgmLevel69(old,bgmGain69(old));fade458=null;playBgm18(old)}});
 } else forgeMusicCue16=null;
 if(fade458){
  const f=fade458;
  if(f.target!==musicCurrent451){fade458=null;return}
  if(forgeMusicGain14.has(f.target)&&(f.target.paused || f.target.seeking || f.target.readyState<2))return;
  f.t=Math.min(1,f.t+dt/f.length);
  const mix=f.aligned?f.t*f.t*(3-2*f.t):f.t;
  setBgmLevel69(f.old,f.volume*(f.aligned?1-mix:Math.cos(mix*Math.PI/2)));
  setBgmLevel69(f.target,bgmGain69(f.target)*(f.aligned?mix:Math.sin(mix*Math.PI/2)));
  if(f.t===1){f.old.pause();fade458=null}
 }
}

let seed=9317;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}function resize(){W=innerWidth;H=innerHeight;const dpr=Math.min(devicePixelRatio||1,level===0?1.55:1.5,Math.sqrt(3300000/Math.max(1,W*H)));c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';scale=Math.min(W/1080,H/720);if(scale<.26)scale=.26}addEventListener('resize',resize);resize();for(let i=0;i<125;i++)stars.push({x:rand()*WORLD,y:rand()*460,r:rand()*1.8+.5,p:rand()*6.28});
