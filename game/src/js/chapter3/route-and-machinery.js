// Swept projectile collision is checked inside the existing shot update,
// before enemy/boss damage, so a projectile cannot damage through a shut door.
function forgeSegmentHit05(x0,y0,x1,y1,b,pad=2){
 let low=0,high=1;
 for(const [a,v,min,max] of [[x0,x1-x0,b.x-pad,b.x+b.w+pad],[y0,y1-y0,b.y-pad,b.y+b.h+pad]]){
  if(Math.abs(v)<1e-8){if(a<min||a>max)return null;continue;}
  let t0=(min-a)/v,t1=(max-a)/v;if(t0>t1)[t0,t1]=[t1,t0];low=Math.max(low,t0);high=Math.min(high,t1);if(high<low)return null;
 }
 return low>=0&&low<=1?low:null;
}
function forgePlayerWallHit05(s,ox,oy){
 let hit=null,fraction=2;
 for(const b of platforms){if(!(b.emberWall||b.kind==='deck')||b.h<=2)continue;const t=forgeSegmentHit05(ox,oy,s.x,s.y,b);if(t!==null&&t<fraction){fraction=t;hit=b;}}
 if(!hit)return false;
 const x=ox+(s.x-ox)*fraction,y=oy+(s.y-oy)*fraction;
 if(hit.gate==='break'&&!forge460.broken){
  const d=forgeDoors460.find(a=>a.id===hit.doorId);if(d){d.hp--;if(d.hp<=0){forge460.broken=true;d.target=1;forgeSay460('腐蚀隔栅拆开了 · 名册被保存在旧库房里');forgeSave460();}}
 }
 burst(x,y,hit.gate==='break'?'#d1b68a':'#b0c7c6',6);return true;
}

// A bounded, state-derived pilot. No new save flags, collision or combat rules.
let forgeWake06=null,forgePulse06=0,forgeSoundBucket06=-1,forgeNoise06=null;
const forgeClamp06=v=>Math.max(0,Math.min(1,v));
function forgePower06(delay=0){return !forge460.power?0:forgeWake06?forgeClamp06((time-forgeWake06.at-delay)/1.3):1;}
function forgeCycle06(){const t=time*.7;return {drive:forge460.chain?t:Math.sin(time*.7)*.012,cool:forge460.wheel?(Math.sin(time*2)+1)/2:0,heat:forgePower06(),load:forge460.guard?1:.7};}
function forgeReplay06(){if(level!==2||!forge460.power)return;forgeWake06={at:time};forgeSoundBucket06=-1;forgeSay460('炉厅巡检回放 · 可自由移动，按 Esc 跳过',6);}
const forgeInitBase06=forgeInit460;forgeInit460=function(){forgeInitBase06();forgeWake06=null;forgeSoundBucket06=-1;forgePulse06=0;};
const forgeInteractBase06=forgeInteract460;forgeInteract460=function(){
 const allowed=level===2&&playing&&!tutorialOpen455&&!window.stardustSettingsPaused&&!portraitPaused;
 const was=forge460.power,kind=forgeTarget460?.kind;forgeInteractBase06();
 if(!allowed)return;
 if(kind==='console'&&forge460.power){forgeReplay06();if(!was)forgeSay460('锁扣闭合 → 炉心升温 → 铜管送能 · Esc 跳过',6);}
};
UIManager.game(e=>{
 if(e.code==='Escape'&&forgeWake06&&level===2){
  forgeWake06=null;forgeSay460('炉火稳定 · 东侧轨道信号已接通');return true;
 }
},20);

// Cached noise, low-pass steel/steam transients, existing audio consent and mute.
function forgeSound06(kind,volume){
 if(!music||muted||music.state!=='running'||document.hidden)return false;
 if(!forgeNoise06||forgeNoise06.sampleRate!==music.sampleRate){forgeNoise06=music.createBuffer(1,music.sampleRate,music.sampleRate);const a=forgeNoise06.getChannelData(0);let n=761;for(let i=0;i<a.length;i++){n=(n*16807)%2147483647;a[i]=n/1073741824-1;}}
 const src=music.createBufferSource(),filter=music.createBiquadFilter(),gain=music.createGain(),t=music.currentTime,d=kind==='steam'?.65:.42;
 src.buffer=forgeNoise06;filter.type='lowpass';filter.frequency.value=kind==='steam'?1100:kind==='latch'?440:160;gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+d);
 src.connect(filter);filter.connect(gain);gain.connect(music.master);src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect();};src.start(t);src.stop(t+d+.02);return true;
}
const forgeBeforeBase06=forgeBefore460;forgeBefore460=function(dt){
 forgeBeforeBase06(dt);if(forgeWake06&&time-forgeWake06.at>6)forgeWake06=null;
 // No timers: pauses, maps and leaving the chapter stop scheduling immediately.
 const q=forgeRoomAt460(player.x+14,player.y+player.h),near=[2,3,10,11].includes(q.id);
 const bucket=Math.floor(time/1.6);if(!near||bucket===forgeSoundBucket06)return;forgeSoundBucket06=bucket;
 if(!playing||tutorialOpen455||window.stardustSettingsPaused||portraitPaused)return;
 const distance=Math.abs(player.x-(q.x+780)),v=.045*forgeClamp06(1-distance/1500);
 if(forgeWake06)forgeSound06(time-forgeWake06.at<1.7?'latch':'rumble',v*1.5);
 else if(forge460.power)forgeSound06(q.id===11?'steam':'rumble',v);
 else if(forge460.wheel&&q.id===11)forgeSound06('steam',v*.6);
 else if(forge460.chain&&q.id===3)forgeSound06('latch',v*.7);
 else if(bucket%4===0)forgeSound06('steam',v*.25);
};

function forgeFlow06(points,color,on,speed=65){
 forgeLine460(points,'#112631',18);forgeLine460(points,'#627674',12);forgeLine460(points,on?color:'#455653',5);
 if(!on)return;g.save();g.strokeStyle=color;g.lineWidth=3;g.setLineDash([12,38]);g.lineDashOffset=-time*speed;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore();
}
function forgeDial06(x,y,value,color){
 forgePlate460(x-29,y-29,58,58,'#142b36',29);g.strokeStyle='#9ca898';g.lineWidth=3;g.beginPath();g.arc(x,y,23,Math.PI*.8,Math.PI*2.2);g.stroke();const a=Math.PI*(.8+value*1.4);forgeLine460([[x,y],[x+Math.cos(a)*19,y+Math.sin(a)*19]],color,3);
}
function forgeWheel06(x,y,r,angle){
 g.save();g.translate(x,y);g.rotate(angle);g.strokeStyle='#b8a482';g.lineWidth=7;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke();for(let i=0;i<8;i++){g.rotate(Math.PI/4);forgeLine460([[9,0],[r+5,0]],'#6d8587',6);}g.fillStyle='#d9bb7b';g.beginPath();g.arc(0,0,8,0,7);g.fill();g.restore();
}
const forgeLandmarkBase06=forgeLandmark460;forgeLandmark460=function(q){
 forgeLandmarkBase06(q);if(![2,3,10,11].includes(q.id))return;
 g.save();g.translate(q.x,q.f);const s=forgeCycle06(),copper='#f0bc72',water='#9cddd1',p=forgePower06(1.6),near=Math.abs(player.x-(q.x+850))<550;
 if(q.id===2)forgeWindowArt04(820,-420,600,230,forgePalette460[q.district],forge460.power);
 // All routes are mounted above the walking band, in world coordinates.
 forgeFlow06([[0,-570],[780,-570],[780,-430],[1800,-430]],copper,forge460.chain,65);
 forgeFlow06([[0,-510],[720,-510],[720,-340],[1800,-340]],water,forge460.wheel,45);
 if(q.id===2){
  // Core heats first; branch indicators propagate from west to east afterwards.
  forgeGlowArt04(390,-235,200,'#ffc77818',.25+s.heat*.75);
  forgeDial06(700,-245,s.heat*.8+(forge460.wheel?.12:0),'#ffd38b');
  for(let i=0;i<8;i++){const power=forgePower06(1.6+i*.28);forgePlate460(840+i*110,-426,44,12,power>.05?`rgba(255,211,139,${.16+.84*power})`:'#34494d',4);}
  for(let i=0;i<3;i++){const y=-310+i*74;forgePlate460(185,y,52,13,'#63797b',4);forgePlate460(185+forgePower06(i*.3)*18,y,30,13,'#c4ad7d',3);}
  if(p>0){g.save();g.globalAlpha=p*.25;forgeLine460([[850,-430],[850,-270],[1640,-270]],'#f9d694',4);g.restore();}
 }else if(q.id===3){
  // Meshed wheels use opposite rotation with inverse radius speed.
  forgeWheel06(900,-245,64,s.drive);forgeWheel06(1003,-245,39,-s.drive*64/39);
  forgeLine460([[870,-310],[1260,-310],[1260,-175],[870,-175],[870,-310]],'#34474d',9);
  if(forge460.chain){g.save();g.setLineDash([8,15]);g.lineDashOffset=-time*38;forgeLine460([[870,-310],[1260,-310],[1260,-175],[870,-175],[870,-310]],'#a3a28a',3);g.restore();}
 }else if(q.id===11){
  // Pump travel, liquid packets, pressure and exhaust share one 3.14s cycle.
  forgePlate460(900,-265,45,125,'#243e49',6);forgePlate460(910,-245+s.cool*55,25,40,'#95ada1',4);
  forgeDial06(1030,-205,forge460.wheel?.64+Math.sin(time*2)*.06:.08,water);
  forgeFlow06([[940,-135],[1330,-135],[1330,-285]],water,forge460.wheel,45);
  if(forge460.wheel&&s.cool>.8){g.save();g.globalAlpha=(s.cool-.8)*1.6;for(let i=0;i<3;i++){g.strokeStyle='#c7e5d5';g.lineWidth=3;g.beginPath();g.moveTo(1330+i*12,-300);g.quadraticCurveTo(1320+i*12,-330,1340+i*12,-355);g.stroke();}g.restore();}
 }else{
  // Tower service gallery: small signal train, not a new collision platform.
  forgeLine460([[830,-250],[1630,-250]],'#687e7c',7);const xx=830+(forge460.power?(time*65)%650:0);
  forgePlate460(xx,-285,95,30,'#8c9382',6);for(const dx of [18,76])forgeWheel06(xx+dx,-250,9,forge460.power?-time*3:0);
  forgePlate460(1610,-310,22,38,forgePower06(3.8)>.9?'#b4dcc0':'#9a7357',6);
 }
 // A small inspection plate is readable nearby; no new persistent HUD stack.
 if(near){forgePlate460(810,-95,310,37,'#102732e8',7);g.fillStyle='#dfd9b8';g.font='13px system-ui';g.textAlign='center';g.fillText(q.id===11?(forge460.wheel?'回水循环 · 压力稳定':'回水循环 · 等待总阀'):q.id===3?(forge460.chain?'传动带已咬合':'传动带 · 等待总轴'):q.id===2?(forge460.power?'炉心巡检 · 控制台可重看启动':'铜管接传动 · 绿管接冷却'):'货运轨道 · '+(forge460.power?'运行中':'待供能'),965,-71);}
 g.restore();
};

// Industrial life is seen through clerestories, behind the playable machines.
// Fixed loops instead of allocated particles; hooks/loads are never platforms.
const forgeWindowBase06=forgeWindowArt04;forgeWindowArt04=function(x,y,w,h,pal,lit){
 forgeWindowBase06(x,y,w,h,pal,lit);if(w<300||h<180)return;
 g.save();g.beginPath();g.rect(x+9,y+10,w-18,h-20);g.clip();g.globalAlpha=.62;
 const on=forgePower06(2.5),cycle=(time*.12)%1,rail=y+h*.82;
 for(let i=0;i<3;i++){const sx=x+36+i*w*.28,sy=y+h*(.4+i*.09);forgePlate460(sx,sy,18,rail-sy,'#354d58',2);
  for(let j=0;j<3;j++){const age=(time*(on>.5?.35:.11)+i*.31+j/3)%1;g.globalAlpha=.14*(1-age)*(on>.5?1:.35);g.strokeStyle='#d1dbce';g.lineWidth=4+age*7;g.beginPath();g.moveTo(sx+9,sy);g.quadraticCurveTo(sx+14+age*15,sy-age*44,sx+age*27,sy-age*72);g.stroke();}}
 g.globalAlpha=.7;forgeLine460([[x,rail],[x+w,rail]],'#a0a48a',3);
 if(on>.5){const tx=x-110+((time*27)%(w+150));for(let i=0;i<3;i++){forgePlate460(tx-i*34,rail-17,29,14,'#a09a7b',3);forgePlate460(tx-i*34+4,rail-13,6,4,'#f4d58a',1);}}
 const ax=x+w*.72,top=y+24,hook=top+25+(on>.5?(1-Math.cos(cycle*Math.PI*2))*h*.16:20);
 g.globalAlpha=.55;forgeLine460([[ax,rail-4],[ax,top],[x+w-22,top]],'#a0a38e',5);forgeLine460([[ax+35,top],[ax+35,hook]],'#bac1a6',2);forgePlate460(ax+20,hook,30,21,'#83918a',3);g.restore();
};

// Map is a legible, native scroll surface on touch screens, with keyboard peers.
const forgeMapSvg06=document.getElementById('forgeMapSvg460'),forgeMapScroll06=document.createElement('div');
forgeMapScroll06.id='forgeMapScroll06';forgeMapScroll06.tabIndex=0;forgeMapScroll06.setAttribute('aria-label','区域地图，可上下左右拖动或用方向键滚动');forgeMapSvg06.before(forgeMapScroll06);forgeMapScroll06.append(forgeMapSvg06);
const forgeMapTools06=document.createElement('nav');forgeMapTools06.id='forgeMapTools06';forgeMapTools06.innerHTML='<button data-map06="minus">缩小 −</button><button data-map06="plus">放大 +</button><button data-map06="locate">定位自己 · C</button><span>拖动查看 · 方向键移动 · +/− 缩放</span>';forgeMapScroll06.before(forgeMapTools06);
const forgeMapStyle06=document.createElement('style');forgeMapStyle06.textContent='#forgeMapScroll06{overflow:auto;max-height:58vh;overscroll-behavior:contain;touch-action:pan-x pan-y;border:1px solid #647673;border-radius:10px}#forgeMap460 #forgeMapSvg460{width:var(--map-width06,1120px)!important;max-width:none!important;display:block;height:auto}#forgeMapTools06{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:9px 0}#forgeMapTools06 span{font-size:12px;color:#acbdb9}@media(pointer:coarse){#forgeMap460 article{width:98vw}#forgeMapScroll06{max-height:55vh}}';document.head.append(forgeMapStyle06);
let forgeMapZoom06=1;
function forgeMapSize06(z){const old=1120*forgeMapZoom06,cx=(forgeMapScroll06.scrollLeft+forgeMapScroll06.clientWidth/2)/old,cy=(forgeMapScroll06.scrollTop+forgeMapScroll06.clientHeight/2)/(old*530/1120);forgeMapZoom06=Math.max(1,Math.min(1.8,z));forgeMapSvg06.style.setProperty('--map-width06',1120*forgeMapZoom06+'px');forgeMapScroll06.scrollLeft=cx*1120*forgeMapZoom06-forgeMapScroll06.clientWidth/2;forgeMapScroll06.scrollTop=cy*530*forgeMapZoom06-forgeMapScroll06.clientHeight/2;}
function forgeMapLocate06(){const q=forgeRoomAt460(player.x+14,player.y+player.h);forgeMapScroll06.scrollLeft=(15+q.c*138+61)*forgeMapZoom06-forgeMapScroll06.clientWidth/2;forgeMapScroll06.scrollTop=(25+q.r*121+40)*forgeMapZoom06-forgeMapScroll06.clientHeight/2;}
for(const b of forgeMapTools06.querySelectorAll('button'))b.onclick=()=>b.dataset.map06==='locate'?forgeMapLocate06():forgeMapSize06(forgeMapZoom06+(b.dataset.map06==='plus'?.2:-.2));
const forgeShowMapBase06=forgeShowMap460;forgeShowMap460=function(open,travel=false){forgeShowMapBase06(open,travel);if(open&&forgeMap460){forgeMapSize06(forgeMapZoom06);forgeMapLocate06();}};
UIManager.register('forgeMap460',{
 back:()=>{const journal=!forgeTravel460;forgeShowMap460(false);if(journal)map37Open({fromJournal:true})},
 onKey(e){
  if(e.code==='KeyM'||e.code==='Tab'&&!forgeTravel460&&!e.shiftKey){forgeShowMap460(false);return true}
  const moves={ArrowLeft:[-110,0],ArrowRight:[110,0],ArrowUp:[0,-90],ArrowDown:[0,90]};
  if(moves[e.code]){forgeMapScroll06.scrollBy(...moves[e.code]);return true}
  if(e.code==='KeyC'){forgeMapLocate06();return true}
  if(['Equal','NumpadAdd','Minus','NumpadSubtract'].includes(e.code)){
   forgeMapSize06(forgeMapZoom06+(['Equal','NumpadAdd'].includes(e.code)?.2:-.2));return true;
  }
 }
});
// Existing onclick was captured before this module replaced the interaction.
document.getElementById('forgeAction460').onclick=()=>forgeInteract460();

// Chapter-wide operation model: derived exclusively from the existing save flags.
const forgeDistricts07=['ash','core','drive','rail','living','coolant','water','forge','archive','mine','heart'];
let forgeLocal07={until:0,room:-1},forgeSound07={bucket:-1,step:-1},forgeEncounter07=null;
function forgeOperation07(q,t=time){
 const powered=forge460.power,drive=forge460.chain,cool=forge460.wheel;
 const speed=powered?(forge460.guard?1.15:1):.7;
 return {powered,drive,cool,load:powered?(forge460.guard?1:.78):.08,
  shaft:drive?t*.65*speed:Math.sin(t*.4)*.015,
  pump:cool?(1-Math.cos(t*1.8))/2:0,
  forge:powered?(t+q.id*.41)%5:0,
  haul:powered?(t*.085+q.id*.17)%1:0,
  relieved:q.id===forgeLocal07.room&&t<forgeLocal07.until};
}
function forgeSteam07(x,y,t,amount=1){
 for(let i=0;i<4;i++){const age=(t*.34+i*.25)%1;g.save();g.globalAlpha=(1-age)*.19*amount;g.strokeStyle='#d9e3d4';g.lineWidth=4+age*13;g.beginPath();g.moveTo(x,y-age*65);g.bezierCurveTo(x+18+age*22,y-age*90,x-12+age*35,y-age*115,x+age*40,y-age*140);g.stroke();g.restore();}
}
function forgeLoad07(x,y,w,h,col){forgePlate460(x,y,w,h,col,4);forgeLine460([[x+5,y+4],[x+w-5,y+h-4],[x+w-5,y+4],[x+5,y+h-4]],'#c3b58a66',2);}
function forgeTrain07(x,y,t,run,span=1000){
 forgeLine460([[x,y],[x+span,y]],'#7e8d84',5);forgeLine460([[x,y+7],[x+span,y+7]],'#1a303a',3);
 const xx=x+(run?((t*65)%(span+240))-200:80);
 for(let i=0;i<3;i++){const px=xx-i*74;if(px<x-75||px>x+span)continue;forgeLoad07(px,y-45,66,33,i?'#596e70':'#9d9c81');for(const dx of [14,51])forgeWheel06(px+dx,y-6,9,run?-t*5:0);if(!i)forgePlate460(px+47,y-38,12,9,run?'#ead69a':'#3e555b',2);}
}
function forgeCrane07(x,y,t,run){
 const a=run?(t*.09)%1:0,dx=a<.25?a*400:a<.5?100:a<.75?100-(a-.5)*400:0;
 const drop=run?(a<.25||a>=.5&&a<.75?30:30+Math.sin((a% .25)*Math.PI*4)*105):90;
 forgeLine460([[x,y+220],[x,y],[x+310,y],[x+310,y+20]],'#647d80',12);forgeLine460([[x+12,y-3],[x+300,y-3]],'#b7ae8b',3);
 forgePlate460(x+80+dx,y-15,70,28,'#88968b',5);forgeLine460([[x+115+dx,y+13],[x+115+dx,y+drop]],'#aebba7',3);
 forgeLoad07(x+88+dx,y+drop,56,42,'#8d8e75');
}

// Skyline is not one repeating strip. Fixed world origins at three depths,
// with a connected viaduct, working freight, winches and staggered stacks.
const forgeBgBase07=forgeBg460;forgeBg460=function(view,h,by){
 forgeBgBase07(view,h,by);
 for(const k of [.17,.34]){const viewX=cam*k,viewY=by*k*.35;g.save();g.translate(-viewX,-viewY);const stride=1100;
  for(let row=Math.floor(by*k*.35/900)-1;row<=(by*k*.35+h)/900+1;row++){
   const base=row*900+260;
   if(base+14<viewY||base-340>viewY+h)continue;
   for(let i=Math.floor(cam*k/stride)-1;i<=(cam*k+view)/stride+1;i++){
    const x=i*stride;
     if(x+stride+75<viewX||x-80>viewX+view)continue;
     const seed=forgeHashArt04(i+row*13),run=forgePower06(2+seed*2)>.8;
    g.globalAlpha=k===.17?.42:.68;forgeLine460([[x-20,base],[x+stride+20,base]],'#657771',8);
    for(let j=0;j<3;j++){const sx=x+140+j*190,top=base-100-j%2*85;forgePlate460(sx,top,26,base-top,'#273e49',2);forgePlate460(sx-5,top,36,8,'#77877b',2);forgeSteam07(sx+13,top,time+j+i,run?1:.18);}
    forgeTrain07(x,base-5,time+i*3,run,stride);
    if(k===.34)forgeCrane07(x+740,base-240,time+i*5,run);
   }
  }g.restore();
 }
};

// Panoramas belong to wall apertures, not the screen border. They make the
// operating city visible inside enclosed rooms, where a skyline alone is hidden.
function forgePanorama07(q,s){
 if(['archive','living'].includes(q.district))return;
 const x=820,y=-570,w=820,h=300;g.save();g.beginPath();g.roundRect(x,y,w,h,18);g.clip();forgePlate460(x,y,w,h,'#18313b',0);
 for(let j=0;j<6;j++){const xx=x+30+j*140,top=y+45+(j%3)*28;forgePlate460(xx,top,90,h,'#29434b',0);for(let v=0;v<3;v++)forgePlate460(xx+18+v*22,top+30,8,20,s.powered?'#cdb98070':'#73897a25',2);if(j%2===0)forgeSteam07(xx+35,top,time+j,s.powered?.7:.14);}
 forgeTrain07(x,y+h-20,time+q.id*7,s.powered,w);forgeCrane07(x+480,y+55,time+q.id,s.powered);
 g.restore();forgeLine460([[x,y+h],[x,y],[x+w,y],[x+w,y+h]],'#587574',7);forgeLine460([[x+w/2,y],[x+w/2,y+h]],'#304c55',9);
}
const forgeLandmarkBase07=forgeLandmark460;forgeLandmark460=function(q){
 forgeLandmarkBase07(q);g.save();g.translate(q.x,q.f);const s=forgeOperation07(q),t=time,col=forgePalette460[q.district][2];
 // Room-wide continuous trunk. Endpoints align across adjacent rooms.
 if(!['living','archive'].includes(q.district))forgeFlow06([[0,-680],[1800,-680]],q.district==='coolant'||q.district==='water'?'#92d8ce':'#deb679',q.district==='coolant'||q.district==='water'?s.cool:s.drive,55);
 if(q.id===11){forgeWheel06(1100,-60,27,s.relieved?Math.PI/2:0);g.fillStyle='#bad8bc';g.font='12px system-ui';g.fillText('旁路泄压阀',1050,-110);}
 // Dedicated window only in selected large spaces, not stamped into every room.
 if([0,4,6,7,14,15,16,20,23,28,30,31].includes(q.id))forgePanorama07(q,s);
 if(q.district==='drive'){
  forgeLine460([[155,-180],[700,-180]],'#465e66',16);forgeWheel06(210,-180,58,s.shaft);forgeWheel06(308,-180,40,-s.shaft*58/40);
  forgeWheel06(600,-180,64,s.shaft*.8);g.save();g.setLineDash([10,20]);g.lineDashOffset=s.drive?-time*48:0;forgeLine460([[210,-245],[600,-245],[600,-115],[210,-115],[210,-245]],'#abb28e',5);g.restore();
  for(let i=0;i<3;i++){const x=380+i*70,lit=s.drive&&Math.sin(t*2-i*.4)>.1;forgePlate460(x,-192,16,24,lit?'#dfca8b':'#40585c',3);}
 }else if(['coolant','water'].includes(q.district)){
  forgeFlow06([[110,-205],[480,-205],[480,-92],[720,-92]],'#8fddd0',s.cool,60);
  forgePlate460(150,-180,58,125,'#253e49',8);forgePlate460(167,-160+s.pump*54,24,46,'#a6bdb1',4);forgeDial06(390,-130,s.cool?.66+Math.sin(t*1.8)*.07:.06,'#aae9d7');
  if(q.district==='water'){g.save();g.globalAlpha=.55;for(let j=0;j<5;j++){const yy=-155+j*19;const pts=[];for(let i=0;i<15;i++)pts.push([820+i*53,yy+Math.sin(i*.7-t*(s.cool?1.8:.3)+j)*4]);forgeLine460(pts,'#8bc7be',2);}g.restore();}
  if(s.cool&&s.pump>.8)forgeSteam07(680,-130,t,.5);
 }else if(q.district==='rail'){
  forgeCrane07(260,-440,t+q.id,s.powered);forgeTrain07(700,-135,t+q.id*11,s.powered,950);
  forgePlate460(710,-205,22,37,s.powered?'#a4d7ae':'#c59970',6);
 }else if(q.district==='forge'){forgeCylinderArt04(140,-430,105,350,forgePalette460[q.district],true);forgePipeArt04([[190,-430],[190,-570],[720,-570]],'#6c7e7d',15);if(s.powered)forgeSteam07(190,-565,t,.35);
 }else if(q.district==='living'){
  const sway=Math.sin(t*.7+q.id)*.055;forgeLine460([[1050,-500],[1050+Math.sin(sway)*150,-350]],'#8ca391',2);forgePlate460(1030+Math.sin(sway)*150,-350,40,53,'#b3a477',8);
  for(let i=0;i<5;i++){const x=850+i*140;forgePlate460(x,-250+Math.sin(t*.65+i)*5,35,50,'#81938860',2);}
 }else if(q.district==='archive'){
  forgePlate460(980,-145,170,16,'#657a77',4);forgeLine460([[1060,-145],[1060,-255],[1115,-275]],'#a19c7e',5);forgePlate460(1096,-285,45,20,'#dbcca0',8);
  for(let i=0;i<5;i++){g.globalAlpha=.12+Math.sin(t*.6+i)*.04;g.fillStyle='#e5d5ad';g.fillRect(1000+i*37+Math.sin(t*.25+i)*12,-220-((t*6+i*31)%140),2,2);}g.globalAlpha=1;
 }else if(['mine','heart','core'].includes(q.district)){
  const hot=s.powered?.6:.16;for(let i=0;i<8;i++){const age=(t*.27+i*.125)%1;g.globalAlpha=hot*(1-age);g.fillStyle='#e8b66d';g.fillRect(900+i*80+Math.sin(age*6+i)*12,-80-age*170,2,3);}g.globalAlpha=1;
  for(let i=0;i<5;i++){const x=900+i*135+((t*(s.powered?22:4))%100);g.strokeStyle=s.powered?'#e1a25f66':'#94795722';g.lineWidth=3;g.beginPath();g.ellipse(x,-170+Math.sin(t*2+i)*4,34,5,0,0,7);g.stroke();}
 }else {forgeSteam07(420,-330,t,.14);forgeLine460([[1130,-480],[1130+Math.sin(t*.5)*5,-300]],'#7d9486',3);}
 if(s.relieved){forgeDial06(760,-145,.16,'#a6e6d5');forgePlate460(725,-100,160,25,'#173339',5);g.fillStyle='#a5ddc9';g.font='12px system-ui';g.fillText('泄压中 · 安全旁路',735,-82);}
 g.restore();
};

// A real local tool: one timed relief valve makes a safe ground route while the
// high catwalk stays available. It never changes permanent main-route flags.
const forgeAfterBase07=forgeAfter460;forgeAfter460=function(){
 forgeAfterBase07();if(forgeNear460(11%8*1800+1100,forgeRooms460[11].f)&&!forgeTarget460)forgeTarget460={kind:'relief07',id:11};
};forgeLabels460.relief07='泄压阀 · 暂停本室喷汽8秒';
const forgeInteractBase07=forgeInteract460;forgeInteract460=function(){
 if(forgeTarget460?.kind!=='relief07')return forgeInteractBase07();
 if(level!==2||!playing||tutorialOpen455||window.stardustSettingsPaused||portraitPaused)return;
 forgeLocal07={room:11,until:time+8};forgeSay460('旁路泄压 · 喷口熄灭8秒，压力表正在回落');forgeSound06('steam',.045);
};
document.getElementById('forgeAction460').onclick=()=>forgeInteract460();
const forgeHazardBase07=forgeHazardPhase460;forgeHazardPhase460=function(a){const p=forgeHazardBase07(a);return a.room===forgeLocal07.room&&time<forgeLocal07.until?{...p,warn:false,hit:false}:p;};

// Authored encounters replace uniform pairs without raising global HP.
const forgeGeometryBase07=forgeGeometry460;forgeGeometry460=function(){
 forgeGeometryBase07();forgeRemodel07();for(const p of forgePresses460)if(p.room===20||p.room===22)p.x=forgeRooms460[p.room].x+(p.room===20?760:920);for(const [room,dx,dy,w] of [[22,680,120,300],[22,1010,240,250]]){const q=forgeRooms460[room];forgeSolids460.push({x:q.x+dx,y:q.f-dy,w,h:24,kind:'catwalk',room});}
};
function forgeRemodel07(){
 // The central tower is now a real two-storey atrium. A raised maintenance
 // bridge replaces the flat approach, leaving a broad open view into its base.
 const left=forgeSolids460.find(b=>b.room===2&&b.kind==='deck'&&b.x===3600);if(left)left.w=780;
 forgeSolids460.push({x:4380,y:460,w:420,h:24,kind:'catwalk',room:2},{x:4970,y:535,w:70,h:24,kind:'catwalk',room:2});
}
function forgeEnemy07(room,x,type,hp=type==='crawler'?3:4,y){const q=forgeRooms460[room];return {x:q.x+x,y:y??q.f-30,baseY:y??q.f-30,l:q.x+x-80,r:q.x+x+80,v:type==='crawler'?55:-35,vel:0,turn:0,hp,flash:0,alive:true,type,cool:2,room};}
const forgeInitBase07=forgeInit460;forgeInit460=function(){
 forgeInitBase07();forgeLocal07={until:0,room:-1};forgeEncounter07=null;forgeSound07={bucket:-1,step:-1};
 // Quiet homes and records contrast with work-floor pressure.
 enemies=enemies.filter(e=>!['living','archive'].includes(forgeRooms460[e.room]?.district)&&![6,11,22].includes(e.room));
 enemies.push(forgeEnemy07(6,1340,'archer',3,forgeRooms460[6].f-380),forgeEnemy07(22,790,'archer',3,forgeRooms460[22].f-150),forgeEnemy07(6,710,'crawler'),forgeEnemy07(6,1460,'knight'),forgeEnemy07(11,1340,'archer',3,forgeRooms460[11].f-290),forgeEnemy07(11,1180,'crawler'),{...forgeEnemy07(22,1050,'knight'),emberHeavy07:true});
 for(const e of enemies){const beds=forgeSolids460.filter(b=>!b.emberWall&&b.room===e.room&&b.w>=100).sort((a,b)=>(Math.abs(a.y-e.baseY-30)+Math.max(0,a.x-e.x,e.x-a.x-a.w)*2)-(Math.abs(b.y-e.baseY-30)+Math.max(0,b.x-e.x,e.x-b.x-b.w)*2));const b=beds[0];if(!b)continue;e.x=Math.max(b.x+35,Math.min(b.x+b.w-35,e.x));e.l=Math.max(b.x+25,e.x-80);e.r=Math.min(b.x+b.w-25,e.x+80);e.y=e.baseY=b.y-30;}

};

// Heavy sentinel: readable windup and recovery, small directional floor strike.
// Uses its existing HP, no shield. No attack can reach a different room.
const forgeBeforeBase07=forgeBefore460;forgeBefore460=function(dt){
 forgeBeforeBase07(dt);const q=forgeRoomAt460(player.x+14,player.y+player.h),s=forgeOperation07(q);
 for(const e of enemies)if(e.alive&&e.emberHeavy07){
  const priorSlam=e.slam07||0;e.cool=99;e.warn=0;e.slam07=Math.max(0,priorSlam-dt);e.rest07=Math.max(0,(e.rest07||0)-dt);
  if(priorSlam>0){e.v=0;e.vel=0;if(e.slam07===0&&!e.struck07){e.struck07=true;forgeSound06('latch',.07);if(q.id===e.room&&Math.abs(player.x-e.x)<115&&Math.abs(player.y+player.h-(e.baseY+30))<35)hurt();e.rest07=1.4;}}
  else if(e.rest07>0){e.v=0;e.vel=0;}else if(q.id===e.room&&Math.abs(player.x-e.x)<240){e.slam07=.9;e.struck07=false;e.v=0;e.vel=0;}
 }
 // Distinct quiet/noisy districts; no wall-clock timers or growing emitters.
 const bucket=Math.floor(time/2.4);if(bucket!==forgeSound07.bucket){forgeSound07.bucket=bucket;
  if(![2,3,10,11].includes(q.id)&&s.powered||s.cool&&['water','coolant'].includes(q.district)||s.drive&&q.district==='drive'){
   const quiet=['living','archive'].includes(q.district),kind=['water','coolant'].includes(q.district)?'steam':['forge','rail','drive'].includes(q.district)?'latch':'rumble';forgeSound06(kind,quiet?.008:.025);
  }
 }
 const step=Math.floor(time/.42);if(player.on&&Math.abs(player.vx)>85&&step!==forgeSound07.step){forgeSound07.step=step;forgeSound06('latch',.009);}
};
const forgeFeedbackBase07=forgeDrawCombatFeedback05;forgeDrawCombatFeedback05=function(visible){
 forgeFeedbackBase07(visible);for(const a of forgeLava460)if(visible(a.x,a.y,a.w,a.h)){for(let i=0;i<5;i++){const xx=a.x+((time*28+i*a.w/5)%a.w),yy=a.y+10+Math.sin(time*2+i)*5;g.strokeStyle='#edbd7955';g.lineWidth=2;g.beginPath();g.ellipse(xx,yy,10,3,0,0,7);g.stroke();}}for(const e of enemies)if(e.alive&&e.emberHeavy07&&visible(e.x-150,e.y-70,300,120)){
  g.save();g.strokeStyle=e.slam07>0?'#ffd090':'#9ca77e';g.lineWidth=3;g.setLineDash(e.slam07>0?[8,6]:[]);
  if(e.slam07>0){forgeLine460([[e.x-115,e.baseY+26],[e.x+115,e.baseY+26]],'#e9b372',3);g.font='12px system-ui';g.fillStyle='#ffe0a4';g.textAlign='center';g.fillText('重锤蓄力',e.x,e.y-34);}
  forgePlate460(e.x-30,e.y-24,18,35,'#a69570',4);forgeLine460([[e.x-21,e.y+9],[e.x-21,e.y+35]],'#8c9c90',5);g.restore();
 }
};

// The explored map shows connected halls and narrow service lanes, not 32
// identical cards. Coordinates still match the world grid and actual passages.
const forgeMapBase07=forgeShowMap460;forgeShowMap460=function(open,travel=false){
 forgeMapBase07(open,travel);if(!open||!forgeMap460)return;
 const seen=forgeSeen460,discovered=new Set(seen);if(forge460.relics.includes(27))for(const e of forgeEdges460){if(seen.has(e.a))discovered.add(e.b);if(seen.has(e.b))discovered.add(e.a);}
 const pos=q=>({x:15+q.c*138,y:25+q.r*121});let svg='';
 for(const e of forgeEdges460){if(!seen.has(e.a)||!seen.has(e.b))continue;const a=pos(forgeRooms460[e.a]),b=pos(forgeRooms460[e.b]);svg+=`<path d="M${a.x+61} ${a.y+42}L${b.x+61} ${b.y+42}" stroke="${e.gate&&!forge460[e.gate]?'#c59163':'#829f9b'}" stroke-width="6"/>`;}
 const grouped=new Set();for(const ids of [[2,10],[3,4,5],[6,7,14,15]]){
  const visible=ids.filter(id=>seen.has(id));if(visible.length!==ids.length)continue;ids.forEach(id=>grouped.add(id));const qs=ids.map(id=>pos(forgeRooms460[id])),x=Math.min(...qs.map(q=>q.x)),y=Math.min(...qs.map(q=>q.y)),w=Math.max(...qs.map(q=>q.x))+122-x,h=Math.max(...qs.map(q=>q.y))+80-y;
  svg+=`<path d="M${x} ${y+20}L${x+18} ${y}H${x+w-16}L${x+w} ${y+16}V${y+h-15}L${x+w-18} ${y+h}H${x+16}L${x} ${y+h-18}Z" fill="#283b40" stroke="#bdab85" stroke-width="2"/>`;
 }
 for(const q of forgeRooms460){if(!discovered.has(q.id))continue;const p=pos(q),pal=forgePalette460[q.district],known=seen.has(q.id),narrow=[9,11,25].includes(q.id);
  if(!grouped.has(q.id)){const inset=narrow?19:0,hh=narrow?50:80;svg+=`<path d="M${p.x+inset} ${p.y+15}h${122-inset*2}v${hh}h-${122-inset*2}Z" fill="${known?pal[0]:'#101a22'}" stroke="${pal[1]}" ${known?'':'stroke-dasharray="5 6"'}/>`;}
  if(!known)continue;svg+=`<text x="${p.x+61}" y="${p.y+40}" text-anchor="middle" font-size="13" fill="${pal[2]}">${q.name}</text>`;
  if(forgeLampIds460.includes(q.id))svg+=`<path d="M${p.x+24} ${p.y+49}l5 7 -5 7 -5 -7Z" fill="#b8e4c5"/>`;
  if(q.id===5||q.id===21)svg+=`<text x="${p.x+72}" y="${p.y+62}" font-size="11" fill="#d7c18c">${forge460[q.id===5?'chain':'wheel']?'已修复':'未接通'}</text>`;
 }
 const here=pos(forgeRoomAt460(player.x+14,player.y+player.h));svg+=`<circle cx="${here.x+61}" cy="${here.y+59}" r="6" fill="#ffe3a2" stroke="#fff8db" stroke-width="2"/>`;
 forgeMapSvg06.innerHTML=svg;
};

