// ===== 预览22：泄压逃生 · 蒸汽前锋重做 =====
// 旧版：前锋从 x=9170 按固定 163/s 向左推，只在泵房地面一条窄带判定。玩家还在上层往下走时它已经先走了，
// 一落地就被判"追上"——看起来像一根会瞬移的飓风柱。
// 新版：等玩家下到泵房层（或排压 7 秒后）才从玩家身后涌出，整面墙高；速度按距离橡皮筋：
// 落后太远就追快（330），追近了就放慢（150，比跑步 275 慢），只要不停下来就追不上；停下或被喷口卡住才会被吞。
const STEAM22={far:520,mid:280,vFar:330,vMid:210,vNear:150};
let steamPuff22=null;
function steamPuffSprite22(){
 if(steamPuff22)return steamPuff22;
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 const r=x.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(235,248,242,.95)');r.addColorStop(.45,'rgba(205,232,224,.55)');r.addColorStop(1,'rgba(190,220,214,0)');
 x.fillStyle=r;x.fillRect(0,0,128,128);return steamPuff22=c;
}
// 预览26 再改（制作人反馈：前锋走向太固定，有时人还没到它就先过去了，玩家跟在它后面走毫无风险）：
// ① 只在玩家真正下到泵房层时，从玩家身后 520 处涌出——不会再「先过去」；
// ② 前锋永远不会跑到玩家前面：追上就停，人站进蒸汽里会被烫伤、往左推，退回右边（往回跑）直接判失败；
// ③ 不再是匀速：每 3～4.5 秒一次「急涌」（先嘶一声、前沿鼓起 0.5 秒，然后 0.7 秒冲 430/s），节奏随机；
// ④ 泵房地面与顶棚的泄压口会随机喷汽柱（先冒白汽 0.7 秒），逼着玩家边跑边跳，路线不再固定。
const STEAM_VENTS26=[[7420,'floor'],[7700,'ceil'],[7980,'floor'],[8260,'ceil'],[8520,'floor'],[8800,'ceil']];
function forgeSteamStep22(run,dt){
 const t=run.clock-run.drainAt132,feet=player.y+player.h,px=player.x+player.w;
 if(run.steam22==null){
  if(feet>1150&&player.x<9600){
   run.steam22=px+520;run.steamV22=STEAM22.vMid;run.steamHiss22=0;run.surge26={t:2.6+Math.random()*1.4,st:'idle'};run.vents26=STEAM_VENTS26.map(([x,k])=>({x,k,t:1+Math.random()*3,st:'idle'}));run.scald26=0;
   forgeSound06('steam',.09);forgeSay460('排压蒸汽从身后涌来 · 一路往左，看准地上的喷口',3.2);
  }
  return false;
 }
 const gap=run.steam22-px,S=run.surge26;
 S.t-=dt;
 if(S.st==='idle'&&S.t<=0){S.st='warn';S.t=.5;forgeSound06('steam',.06)}
 else if(S.st==='warn'&&S.t<=0){S.st='surge';S.t=.7}
 else if(S.st==='surge'&&S.t<=0){S.st='idle';S.t=3+Math.random()*1.5}
 let target=gap>STEAM22.far?STEAM22.vFar:gap>STEAM22.mid?STEAM22.vMid:STEAM22.vNear;
 if(S.st==='surge')target=430;else if(S.st==='warn')target*=.6;
 if(gap<=0)target=0; // 追上了就停：不会越过玩家跑到前面去
 run.steamV22+=(target-run.steamV22)*Math.min(1,dt*(S.st==='surge'?6:2.5));
 run.steam22=Math.max(7290,run.steam22-run.steamV22*dt);
 run.steamGap22=gap;
 if(gap<300){run.steamHiss22-=dt;if(run.steamHiss22<=0){run.steamHiss22=.55;forgeSound06('steam',.035)}}
 // 泄压口：只在前锋左边（玩家要去的方向）喷
 for(const v of run.vents26){if(v.x>run.steam22-40)continue;v.t-=dt;
  if(v.st==='idle'&&v.t<=0&&Math.abs(v.x-player.x)<700){v.st='warn';v.t=.7}
  else if(v.st==='warn'&&v.t<=0){v.st='jet';v.t=.9;forgeSound06('steam',.05)}
  else if(v.st==='jet'){if(v.t<=0){v.st='idle';v.t=1.8+Math.random()*2.2}
   const y0=v.k==='floor'?1390-300:610,y1=v.k==='floor'?1390:610+300;
   if(player.inv<=0&&player.x+player.w>v.x-26&&player.x<v.x+26&&player.y+player.h>y0&&player.y<y1){hurt('env');player.vx=-260}}}
 // 站进蒸汽：烫伤 + 往左推
 if(gap<0&&gap>-60){run.scald26-=dt;player.x-=180*dt;if(run.scald26<=0&&player.inv<=0){run.scald26=.8;hurt('env')}}
 return gap<-60&&player.x<9900;
}
function forgeSteamDraw22(run){
 if(run.vents26)for(const v of run.vents26){if(v.x<cam-80||v.x>cam+W/scale+80)continue;const up=v.k==='floor',y=up?1390:610;g.save();
  g.fillStyle='#3a3530';g.fillRect(v.x-22,up?y-8:y,44,8);g.fillStyle=v.st==='idle'?'#6a6058':'#ffb070';g.fillRect(v.x-14,up?y-10:y+8,28,3);
  if(v.st!=='idle'){const puff=steamPuffSprite22(),H=v.st==='warn'?60:300,a=v.st==='warn'?.5:.9;g.globalAlpha=a;for(let k=0;k<6;k++){const hh=H*(k+1)/6,r=22+k*8+(v.st==='jet'?Math.sin(time*20+k)*4:0);g.drawImage(puff,v.x-r,(up?y-hh:y+hh)-r,r*2,r*2)}}
  g.restore()}
 if(run.steam22==null){
  // 还没涌出：东侧管口先冒白汽，提示方向
  const k=Math.min(1,(run.clock-run.drainAt132)/2);
  for(let i=0;i<5;i++){const y=1230+i*34,ph=(time*1.6+i*.37)%1;g.save();g.globalAlpha=.35*k*(1-ph);g.drawImage(steamPuffSprite22(),9330-ph*90-40,y-40-ph*30,80+ph*60,80+ph*60);g.restore()}
  return;
 }
 const f=run.steam22,top=610,bot=1390,view=W/scale;
 if(f>cam+view+80)return;
 g.save();
 const right=Math.min(f+1600,cam+view+40);
 const body=g.createLinearGradient(f-30,0,f+260,0);
 body.addColorStop(0,'rgba(214,236,228,0)');body.addColorStop(.18,'rgba(214,236,228,.55)');body.addColorStop(.6,'rgba(196,224,216,.78)');body.addColorStop(1,'rgba(176,206,200,.72)');
 g.fillStyle=body;g.fillRect(f-30,top,right-f+30,bot-top);
 // 前沿翻滚的蒸汽团
 const puff=steamPuffSprite22();
 for(let i=0;i<14;i++){
  const y=top+30+i*(bot-top-40)/13,wob=Math.sin(time*3.1+i*1.7)*22+Math.sin(time*1.3+i)*14,r=70+((i*37)%5)*12+Math.sin(time*2+i)*10;
  g.globalAlpha=.85;g.drawImage(puff,f-r*.6+wob,y-r,r*2,r*2);
 }
 // 被推着走的气流条纹
 g.globalAlpha=.45;g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();
 for(let i=0;i<9;i++){const y=top+60+((i*97+time*40)%(bot-top-80)),x=f+40+((i*53-time*260)%220+220)%220;g.moveTo(x,y);g.lineTo(x+70+i%3*20,y)}
 g.stroke();
 // 急涌预告：前沿往前鼓一截
 if(run.surge26&&run.surge26.st==='warn'){g.globalAlpha=.6+.3*Math.sin(time*30);for(let i=0;i<8;i++){const y=top+60+i*(bot-top-120)/7,r=50+i%3*14;g.drawImage(puff,f-90-r+Math.sin(time*9+i)*10,y-r,r*2,r*2)}}
 // 追近时整面墙发红边
 const gap=run.steamGap22??999;
 if(gap<260){g.globalAlpha=(1-gap/260)*.5*(0.75+.25*Math.sin(time*12));g.fillStyle='#ff8a5a';g.fillRect(f-26,top,10,bot-top)}
 g.restore();
}

// ===== 预览22：三章存档点 · 「炉心星灯」 =====
// 一盏挂在铆钉铁柱上的小熔炉：未点亮时是冷铁和一粒暗红余烬；点亮后星火在炉膛里翻腾、火星往上飘；
// 当前存档点脚下多一圈金色铸铁环。
function forgeDrawLamp22(id){
 const {x,y}=forgePoint460(id);if(x<cam-80||x>cam+W/scale+80||y<forgeCamera460-40||y-160>forgeCamera460+H/scale)return;
 const lit=forge460.lamps.includes(id),cur=forge460.checkpoint===id,t=time+id*1.7;
 g.save();g.translate(x,y);g.scale(1.25,1.25);g.translate(-x,-y);
 if(!lit){g.globalCompositeOperation='lighter';g.globalAlpha=.22+.08*Math.sin(t*1.5);g.drawImage(sc22GlowEmber,x-40,y-142,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 // 底座：铸铁三脚座
 g.fillStyle='#1c1f22';g.beginPath();g.moveTo(x-30,y);g.lineTo(x-18,y-14);g.lineTo(x+18,y-14);g.lineTo(x+30,y);g.closePath();g.fill();
 g.fillStyle='#2e3438';g.fillRect(x-20,y-18,40,6);
 if(cur){g.strokeStyle='rgba(255,206,120,.85)';g.lineWidth=2;g.beginPath();g.ellipse(x,y-1,40,7,0,0,7);g.stroke()}
 // 立柱 + 铆钉
 const col=g.createLinearGradient(x-6,0,x+6,0);col.addColorStop(0,'#1a1d20');col.addColorStop(.5,'#4a5258');col.addColorStop(1,'#15181a');
 g.fillStyle=col;g.fillRect(x-5,y-78,10,62);
 g.fillStyle='#7a858b';for(let k=0;k<3;k++){g.beginPath();g.arc(x,y-28-k*18,1.6,0,7);g.fill()}
 // 炉膛：上宽下窄的铁笼
 const cy=y-102;
 g.fillStyle='#24292d';g.beginPath();g.moveTo(x-22,cy-16);g.lineTo(x+22,cy-16);g.lineTo(x+14,cy+22);g.lineTo(x-14,cy+22);g.closePath();g.fill();
 // 炉火
 if(lit){
  g.globalCompositeOperation='lighter';
  g.globalAlpha=.75+.25*Math.sin(t*3);g.drawImage(sc22GlowEmber,x-70,cy-70,140,140);
  g.globalAlpha=.55;g.drawImage(sc22GlowGold,x-34,cy-30,68,60);
  g.globalAlpha=1;
  for(let k=0;k<3;k++){const h=18+Math.sin(t*7+k*2)*5,w=8-k*2,ox=(k-1)*5;
   const fl=g.createLinearGradient(0,cy+14,0,cy+14-h);fl.addColorStop(0,'#ffcf6a');fl.addColorStop(.6,'#ff8a3d');fl.addColorStop(1,'rgba(255,90,40,0)');
   g.fillStyle=fl;g.beginPath();g.moveTo(x+ox-w,cy+14);g.quadraticCurveTo(x+ox-w*.6,cy+14-h*.6,x+ox+Math.sin(t*5+k)*3,cy+14-h);g.quadraticCurveTo(x+ox+w*.6,cy+14-h*.6,x+ox+w,cy+14);g.closePath();g.fill()}
  // 中心星芯
  g.fillStyle='#fff4d6';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4+t*.6,r=k%2?2.5:6;g.lineTo(x+Math.cos(a)*r,cy+4+Math.sin(a)*r)}g.closePath();g.fill();
  // 火星
  for(let k=0;k<6;k++){const ph=(t*.45+k/6)%1;g.globalAlpha=(1-ph)*.9;g.fillStyle='#ffd08a';g.beginPath();g.arc(x+Math.sin(k*2.3+t)*10*ph,cy-10-ph*70,1.6*(1-ph)+.6,0,7);g.fill()}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
 }else{
  g.fillStyle='rgba(150,50,30,'+(.45+.2*Math.sin(t*1.5))+')';g.beginPath();g.arc(x,cy+12,4,0,7);g.fill();
 }
 // 铁笼栅条压在火前面
 g.strokeStyle=lit?'#3b2a22':'#454c51';g.lineWidth=2.2;g.beginPath();
 for(let k=-2;k<=2;k++){g.moveTo(x+k*10,cy-16);g.lineTo(x+k*6.5,cy+22)}g.stroke();
 g.fillStyle='#3a4146';g.fillRect(x-25,cy-21,50,6);g.fillRect(x-16,cy+20,32,5);
 // 顶盖与烟囱
 g.fillStyle='#2a3034';g.beginPath();g.moveTo(x-18,cy-21);g.lineTo(x,cy-34);g.lineTo(x+18,cy-21);g.closePath();g.fill();
 g.fillRect(x-3,cy-44,6,12);
 g.restore();
}

// ===== 预览22：三章跑图 · 地形改造 + 通电灯柜 =====
// 原来 8 个房间共用 4 套平台模板、地面大多平铺，冲刺一路到底。这里给几处主路房间换上要看节奏的地形：
//   配电回廊：熔渣坑加宽，中间两块会塌的格栅（踩上 0.85 秒塌，2.65 秒后复原）
//   冷凝长廊：宽熔渣渠，靠一只来回摆的吊钩渡过去；上方的猫道是给会二段跳的人的近路
//   熔渣回收场：节拍蒸汽口，喷气那一下踩上去能被顶到高处的废料架（有星屑）
//   空轨装卸场：顶上的空轨吊车来回跑，跳上去能到左上角的调度台（有星屑）
// 通电灯柜：前半章 5 个车站房间里放断电的灯柜，全城通电后亮起来，打开给星屑。列车面板会标出还有灯柜没开的车站。
const FORGE_LOCKERS22=[{id:0,room:0,dx:700},{id:1,room:1,dx:1600},{id:2,room:8,dx:700},{id:3,room:9,dx:1500},{id:4,room:16,dx:1550}];
const FORGE_LAUNCH22=[{room:29,dx:595,w:64,off:0}];
let forgeLockerStar22={},forgePowerSeen22=null;
function forgeLocker22Pos(L){const q=forgeRooms460[L.room];return {x:q.x+L.dx,y:q.f}}
function forgeLockerOpen22(id){return (forge460.lockers22||[]).includes(id)}
function forgeTerrain22(){
 const Q=id=>forgeRooms460[id];
 const cut=(id,a,b)=>{const q=Q(id),x0=q.x+a,x1=q.x+b,out=[];
  for(const s of forgeSolids460)if(s.room===id&&s.kind==='deck'&&s.y===q.f&&s.x<x1&&s.x+s.w>x0){if(s.x<x0)out.push({...s,w:x0-s.x});if(s.x+s.w>x1)out.push({...s,x:x1,w:s.x+s.w-x1});s.cut22=1}
  forgeSolids460=forgeSolids460.filter(s=>!s.cut22).concat(out);
  forgeLava460=forgeLava460.filter(l=>l.room!==id);forgeLava460.push({x:x0,y:q.f+24,w:x1-x0,h:190,room:id})};
 // 配电回廊（3）
 {const q=Q(3);cut(3,870,1290);for(const dx of [905,1100])forgeSolids460.push({x:q.x+dx,y:q.f,w:110,h:24,kind:'grate22',room:3,crumble:true,timer:0,gone:0,crumble22:true});
  for(const v of forgeVents460)if(v.room===3)v.x=q.x+1440}
 // 冷凝长廊（11）
 {const q=Q(11);cut(11,870,1350);forgeSolids460.push({x:q.x+1000,y:q.f,w:120,h:22,kind:'hook22',room:11,moving:true,baseX:q.x+1000,range:150,phase:0,hook22:true});
  for(const v of forgeVents460)if(v.room===11)v.x=q.x+1540}
 // 熔渣回收场（29）：蒸汽口 + 高处废料架
 {const q=Q(29);forgeSolids460.push({x:q.x+690,y:q.f-470,w:250,h:24,kind:'catwalk',room:29,shelf22:true,specialShortcut08:true});
  for(const dx of [740,820,900])forgeStars460.push([q.x+dx,q.f-505])}
 // 空轨装卸场（6）：空轨吊车 + 左上调度台
 {const q=Q(6);forgeSolids460.push({x:q.x+900,y:q.f-470,w:120,h:22,kind:'crane22',room:6,moving:true,baseX:q.x+900,range:220,phase:1.3,crane22:true});
  forgeSolids460.push({x:q.x+220,y:q.f-560,w:200,h:24,kind:'catwalk',room:6,shelf22:true});
  for(const dx of [280,360])forgeStars460.push([q.x+dx,q.f-595])}
 // 灯柜里的星屑（排在列表最后，不影响旧存档的星屑编号）
 forgeLockerStar22={};
 for(const L of FORGE_LOCKERS22){const p=forgeLocker22Pos(L);for(const ox of [-26,26]){forgeLockerStar22[forgeStars460.length]=L.id;forgeStars460.push([p.x+ox,p.y-40])}}
}
const forgeGeometryBase22=forgeGeometry460;
forgeGeometry460=function(){forgeGeometryBase22();forgeTerrain22()};
const forgeInitBase22=forgeInit460;
forgeInit460=function(){forgeInitBase22();
 if(!Array.isArray(forge460.lockers22))forge460.lockers22=[];
 for(const s of collect){const lid=forgeLockerStar22[s.emberId];if(lid!==undefined&&!forgeLockerOpen22(lid)&&!s.got){s.realX22=s.x;s.x=-99999}}
 for(const e of enemies)if(e.room===11&&e.type==='crawler'&&e.l<forgeRooms460[11].x+1350){const x0=forgeRooms460[11].x;Object.assign(e,{l:x0+1400,r:x0+1640,x:x0+1500})}
 forgePowerSeen22=!!forge460.power;forgeCommSeen22=!!forge460.commission09;if(!Array.isArray(forge460.doorsSeen22))forge460.doorsSeen22=[];
};
forgeLabels460.locker22='灯柜';
const forgeAfterBefore22=forgeAfter460;
forgeAfter460=function(){forgeAfterBefore22();if(level!==2||forgeRun09)return;
 for(const L of FORGE_LOCKERS22){if(forgeLockerOpen22(L.id))continue;const p=forgeLocker22Pos(L);if(forgeNear460(p.x,p.y,60)){forgeTarget460={kind:'locker22',id:L.id};forgeLabels460.locker22=forge460.power?'打开通电灯柜':'灯柜 · 需要全城供电';break}}};
const forgeInteractBefore22=forgeInteract460;
forgeInteract460=function(){
 if(level===2&&playing&&forgeTarget460?.kind==='locker22'){const L=FORGE_LOCKERS22.find(l=>l.id===forgeTarget460.id);
  if(!forge460.power){forgeSay460('灯柜断电了 · 修好飞轮和传动总轴、全城通电后再来',3.5);forgeSound06('latch',.03);return}
  forge460.lockers22=[...(forge460.lockers22||[]),L.id];const p=forgeLocker22Pos(L);
  for(const s of collect)if(forgeLockerStar22[s.emberId]===L.id&&s.realX22!==undefined){s.x=s.realX22;delete s.realX22}
  burst(p.x,p.y-50,'#9ff8ea',30);forgeSound06('latch',.07);tone(784,.25,'sine',.04);
  const left=FORGE_LOCKERS22.filter(l=>!forgeLockerOpen22(l.id)).length;
  forgeSay460('灯柜打开了 · 星屑掉了出来'+(left?' · 城里还有 '+left+' 个灯柜':' · 灯柜全部打开'),4);
  forgeTarget460=null;forgeSave460();forgeUi460();return}
 forgeInteractBefore22();
};
function forgeLockerMark22(id){if(!forge460?.power)return '';const q=forgeRooms460[id];return FORGE_LOCKERS22.some(L=>!forgeLockerOpen22(L.id)&&forgeRooms460[L.room].r===q.r&&Math.abs(forgeRooms460[L.room].c-q.c)<=1)?' · 附近有未开的灯柜':''}
function forgeTerrainTick22(dt){
 if(level!==2)return;forgeDoorsTick22();
 if(forgePowerSeen22===false&&forge460.power){forgePowerSeen22=true;if(FORGE_LOCKERS22.some(L=>!forgeLockerOpen22(L.id)))setTimeout(()=>forgeSay460('全城通电 · 前半城的灯柜亮了，可以搭货运列车回去取',5),2600)}
 const p=player,feet=p.y+p.h,cx=p.x+p.w/2;
 for(const L of FORGE_LAUNCH22){const q=forgeRooms460[L.room],x=q.x+L.dx,t=(time+L.off)%2.4;
  if(t<.45&&p.vy>=0&&Math.abs(feet-q.f)<4&&Math.abs(cx-x)<L.w/2+6){p.vy=-1300;p.on=false;p.jumps=1;p.dashReady=true;p.lift22=.75;burst(x,q.f-10,'#e9f4f2',16);forgeSound06('steam',.05)}}
 // 被蒸汽顶起的那一段，不管有没有按住跳都按「按住」的重力算，保证能上到废料架
 if(p.lift22>0){p.lift22-=dt;if(p.vy<0&&!input('jump'))p.vy-=1150*dt}
}
function forgeTerrainDraw22(){
 const view=W/scale;forgeDoorsDraw22();
 for(const L of FORGE_LAUNCH22){const q=forgeRooms460[L.room],x=q.x+L.dx,t=(time+L.off)%2.4;if(x<cam-80||x>cam+view+80)continue;
  g.save();g.fillStyle='#22272b';g.fillRect(x-L.w/2,q.f-6,L.w,8);g.strokeStyle='#8a7a5a';g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(x+k*12,q.f-6);g.lineTo(x+k*12,q.f+2);g.stroke()}
  g.fillStyle=t>1.9?'#ffb35e':'#6a5a44';g.beginPath();g.arc(x+L.w/2+8,q.f-10,3,0,7);g.fill();
  const puff=t<.45?1-t/.45:t>1.9?(t-1.9)/.5*.25:0;
  if(puff>0){g.globalAlpha=puff;const s=steamPuffSprite22();for(let k=0;k<6;k++){const h=t<.45?k*70:k*14,r=30+k*8;g.drawImage(s,x-r+Math.sin(time*7+k)*6,q.f-h-r,r*2,r*2)}}
  g.restore()}
 for(const L of FORGE_LOCKERS22){const p=forgeLocker22Pos(L);if(p.x<cam-80||p.x>cam+view+80)continue;const open=forgeLockerOpen22(L.id),on=!!forge460.power;
  g.save();g.fillStyle='#1f2428';g.fillRect(p.x-26,p.y-86,52,86);g.fillStyle='#343c42';g.fillRect(p.x-22,p.y-82,44,78);
  g.strokeStyle='#596470';g.lineWidth=1.5;g.strokeRect(p.x-22,p.y-82,44,78);
  if(open){g.fillStyle='#0e1214';g.fillRect(p.x-18,p.y-76,36,66);g.fillStyle='#3b454c';g.save();g.translate(p.x-22,p.y-82);g.transform(1,.18,0,1,0,0);g.fillRect(-14,0,14,78);g.restore()}
  else{const c=on?'#9ff8ea':'#5a2a24';g.fillStyle=c;g.beginPath();g.arc(p.x,p.y-52,9,0,7);g.fill();
   if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.6+.3*Math.sin(time*3+L.id);g.drawImage(sc22GlowCyan,p.x-40,p.y-92,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1}
   g.fillStyle='#596470';g.fillRect(p.x+12,p.y-50,4,14)}
  g.fillStyle=on?'#ffcf8a':'#5a4a3a';g.fillRect(p.x-10,p.y-94,20,6);
  g.restore()}
}

// ===== 预览22：解锁的闸门「等你到门前才开」=====
// 以前：传动总炉一接通，东侧几道闸门在别的房间里自己升起，玩家看不到，也不知道路通了。
// 现在：解锁后闸门先保持关着，门框亮起绿色信号灯和一道光柱（远处就能看见），并提示「东侧闸门已解锁」；
// 玩家走到门前约 360 以内，闸门先亮灯、震动、喷汽，再缓缓升起。看过开门的门记进存档（doorsSeen22），之后读档直接是开的。
let forgeCommSeen22=null;
function forgeDoorUnlocked22(d){if(!d.gate||d.inspection12||d.gate==='break'||d.gate==='safety09')return false;return forge460[d.gate]===true}
function forgeDoorSeen22(d){return (forge460.doorsSeen22||[]).includes(d.id)}
const forgeBeforeBase22=forgeBefore460;
forgeBefore460=function(dt){
 const pre=new Map(forgeDoors460.map(d=>[d.id,d.progress]));
 forgeBeforeBase22(dt);
 if(level!==2)return;
 let changed=false;
 for(const d of forgeDoors460){
  if(!forgeDoorUnlocked22(d)||forgeDoorSeen22(d))continue;
  const p0=pre.get(d.id)??0,near=Math.abs(player.x+14-(d.x+d.w/2))<360&&Math.abs(player.y+player.h-(d.y+d.h))<260;
  if(!d.ritual22&&near&&!forgeRun09){d.ritual22=.001;forgeSay460('闸门已解锁 · 正在开启',2.6);forgeSound06('latch',.08);tone(523,.3,'triangle',.04);setTimeout(()=>tone(784,.4,'sine',.035),280)}
  if(!d.ritual22){d.progress=p0;changed=true;continue}
  d.ritual22+=dt;
  if(d.ritual22<.9){d.progress=p0;shake=Math.max(shake,1.6)}
  else{d.progress=Math.min(1,p0+dt*.75);if(Math.random()<.4)burst(d.x+d.w/2,d.y+d.h*(1-d.progress),'#d9f2ea',2)}
  changed=true;
  if(d.progress>=1){forge460.doorsSeen22=[...(forge460.doorsSeen22||[]),d.id];d.ritual22=0;forgeSave460();forgeSound06('steam',.06)}
 }
 if(changed)forgeApplyDoors460();
};
function forgeDoorsTick22(){
 if(level!==2)return;
 if(forgeCommSeen22===false&&forge460.commission09){forgeCommSeen22=true;
  const n=forgeDoors460.filter(d=>forgeDoorUnlocked22(d)&&!forgeDoorSeen22(d)).length;
  if(n)setTimeout(()=>forgeSay460('传动总炉接通 · 东侧 '+n+' 道闸门已解锁（亮绿灯的门）· 走到门前它会自己打开',6),1800)}
}
function forgeDoorsDraw22(){
 const view=W/scale;
 for(const d of forgeDoors460){if(!forgeDoorUnlocked22(d)||forgeDoorSeen22(d))continue;if(d.x<cam-200||d.x>cam+view+200)continue;
  const cx=d.x+d.w/2,top=d.y,bot=d.y+d.h,pulse=.6+.4*Math.sin(time*3),r=d.ritual22||0;
  g.save();g.globalCompositeOperation='lighter';
  // 光柱：远处也能看到
  const beam=g.createLinearGradient(0,top-420,0,top);beam.addColorStop(0,'rgba(120,255,190,0)');beam.addColorStop(1,'rgba(120,255,190,'+(.18+.1*pulse)+')');
  g.fillStyle=beam;g.fillRect(cx-22,top-420,44,420);
  g.globalAlpha=.55+.35*pulse;g.drawImage(sc22GlowLime,cx-60,top-70,120,100);
  // 门框两侧的绿灯
  for(let y=top+20;y<bot-6;y+=34){g.globalAlpha=r>0?1:.5+.5*Math.sin(time*4-y*.05);g.fillStyle='#9dffc8';g.fillRect(d.x-8,y,5,12);g.fillRect(d.x+d.w+3,y,5,12)}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  // 牌子
  g.fillStyle='rgba(10,30,24,.85)';g.fillRect(cx-34,top-44,68,22);g.strokeStyle='#9dffc8';g.lineWidth=1.2;g.strokeRect(cx-34,top-44,68,22);
  g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#c9ffe0';g.fillText(r>0?'开启中':'已解锁',cx,top-28);
  g.restore()}
}
// ===== 预览22：三种新怪 =====
// 壳背甲虫：正面砍会弹刀，只吃从上往下的劈砍；下劈命中会把你弹起来（借力跳）。
// 垂丝蛛：倒挂在平台底面，你从下面经过时垂丝落下咬人，往上劈才够得着。
// 回音镜：打不坏；它射出的光球被你劈中会原路弹回，弹回去的光球才能打碎它。
// 星灯、星门周围不放（tools/layout22.py、tools/forgesafe.py 一起校验 mobs22）。
const MOBS22_DATA={
 1:[{t:'shell',x:2460,y:-1880,l:2290,r:2640},{t:'shell',x:2100,y:300,l:1975,r:2245},
    {t:'spinner',x:2480,y:-288},{t:'spinner',x:4420,y:-1964},{t:'mirror',x:5470,y:-2360,range:470}],
 2:[{t:'shell',x:1500,y:2950,l:1300,r:1700},{t:'shell',x:11050,y:2950,l:10930,r:11180},
    {t:'spinner',x:4950,y:1944},{t:'spinner',x:6500,y:2599},{t:'mirror',x:5800,y:2950,range:520}]
};
let mobs22=[],mobOrbs22=[],mobs22Src=null,mobs22Seen={};
try{mobs22Seen=JSON.parse(localStorage.getItem('stardust_mobs22')||'{}')}catch(e){}
const MOB22_TIPS={shell:'壳背甲虫：正面砍会弹刀。①它冲撞完会累得掀起甲壳、露出发光的肚子——这时随便砍；②或者跳到它头顶，空中按住 S（↓）+ 攻击下劈，命中会把你弹起',
 spinner:'垂丝蛛：从平台底面垂下来咬人。按住 W（↑）再攻击往上劈',
 mirror:'回音镜：会朝你射光球。直接砍它就行；把光球劈回去，能一下打掉一大截'};
function mobs22Spawn(){
 mobs22=(MOBS22_DATA[level]||[]).map((m,i)=>({...m,i,alive:true,hp:m.t==='mirror'?4:level===1?3:2,flash:0,dir:1,charge:0,ph:i*.7,
  len:18,state:'idle',cool:0,maxLen:0,eye:0,clang:0,st:'walk',stT:0,cd:.8}));
 mobOrbs22=[];
 for(const m of mobs22)if(m.t==='spinner'){ // 垂到下面最近的落脚面上方 52
  let floor=m.y+420;for(const b of platforms)if(!b.gone&&b.x<m.x&&b.x+b.w>m.x&&b.y>m.y+40&&b.y<floor)floor=b.y;
  m.maxLen=Math.max(80,floor-m.y-52);
 }
}
function mobs22Box(m){
 if(m.t==='shell')return {x:m.x-22,y:m.y-30,w:44,h:30};
 if(m.t==='spinner')return {x:m.x-15,y:m.y+m.len-13,w:30,h:26};
 return {x:m.x-22,y:m.y-64,w:44,h:64};
}
function mobs22Tick(dt){
 if(mobs22Src!==enemies){mobs22Src=enemies;mobs22Spawn()}
 if(!mobs22.length)return;
 const p=player,px=p.x+p.w/2,py=p.y+p.h/2;
 for(const m of mobs22){
  if(!m.alive||m.recoil73&&stepRecoil73(m,dt))continue;
  m.ph+=dt;m.flash=Math.max(0,m.flash-dt);m.clang=Math.max(0,m.clang-dt);
  const dx=px-m.x,near=Math.abs(dx)<420&&Math.abs(py-m.y)<320;
  if(near&&!mobs22Seen[m.t]){mobs22Seen[m.t]=1;try{localStorage.setItem('stardust_mobs22',JSON.stringify(mobs22Seen))}catch(e){};if(typeof srToast21==='function')srToast21(MOB22_TIPS[m.t],5200)}
  if(m.t==='shell'){
   m.cd=Math.max(0,m.cd-dt/(level===1?.82:1));m.stT-=dt;
   if(m.st==='walk'){m.x+=m.dir*52*dt;if(m.x<m.l){m.x=m.l;m.dir=1}if(m.x>m.r){m.x=m.r;m.dir=-1}
    if(m.cd<=0&&Math.abs(dx)<300&&Math.abs(p.y+p.h-m.y)<80){m.st='wind';m.stT=.55;m.dir=Math.sign(dx)||1;if(typeof tone==='function')tone(180,.2,'sawtooth',.03)}}
   else if(m.st==='wind'){if(m.stT<=0){m.st='charge';m.stT=.75}}
   else if(m.st==='charge'){m.x+=m.dir*250*dt;let wall=false;if(m.x<m.l){m.x=m.l;wall=true}if(m.x>m.r){m.x=m.r;wall=true}
    if(m.stT<=0||wall){m.st='tired';m.stT=1.35;if(wall){shake=Math.max(shake,3);burst(m.x+m.dir*24,m.y-10,'#fff0c0',10)}}}
   else if(m.st==='tired'){if(m.stT<=0){m.st='walk';m.cd=1.3}}
   m.charge=m.st==='charge'?1:0;
  }else if(m.t==='spinner'){
   m.cool=Math.max(0,m.cool-dt);
   const below=Math.abs(dx)<70&&p.y>m.y&&p.y<m.y+m.maxLen+70;
   if(m.state==='idle'&&below&&m.cool<=0){m.state='drop';m.hold=0}
   if(m.state==='drop'){m.len=Math.min(m.maxLen,m.len+520*dt);if(m.len>=m.maxLen){m.hold+=dt;if(m.hold>.55)m.state='up'}}
   else if(m.state==='up'){m.len=Math.max(18,m.len-170*dt);if(m.len<=18){m.state='idle';m.cool=level===1?1.066:1.3}}
  }else if(m.t==='mirror'){
   m.cool-=dt/(level===1?.82:1);const inRange=Math.abs(dx)<(m.range||500)&&Math.abs(py-(m.y-38))<300;
   m.eye=inRange?Math.min(1,m.eye+dt*2):Math.max(0,m.eye-dt);
   if(!inRange)m.cool=Math.max(m.cool,1.1);
   else if(m.cool<=0&&enemyShotWall(m.x,m.y-38,px,py)===null){m.cool=1.7;const ex=m.x,ey=m.y-38,a=Math.atan2(py-ey,px-ex);mobOrbs22.push({x:ex+Math.cos(a)*24,y:ey+Math.sin(a)*24,vx:Math.cos(a)*265,vy:Math.sin(a)*265,life:3.5,ref:false,owner:m});if(typeof sfx==='function')sfx('shoot')}
  }
  // 接触伤害（回音镜本身不伤人）
  if(m.t!=='mirror'&&!(m.t==='shell'&&m.st==='tired')&&p.inv<=0&&overlap(p,mobs22Box(m)))hurt();
 }
 for(const o of mobOrbs22){
  const ox=o.x,oy=o.y;
  o.life-=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;
  if(!o.ref&&stopEnemyShot(o,ox,oy))continue;
  if(o.ref){const m=o.owner;if(m.alive&&Math.hypot(o.x-m.x,o.y-(m.y-38))<28){o.life=0;m.hp-=3;if(typeof growthNum30==='function')growthNum30(m.x,m.y-64,3,true);m.flash=.3;burst(m.x,m.y-38,'#e8d8ff',24);shake=Math.max(shake,5);if(m.hp<=0){m.alive=false;burst(m.x,m.y-30,'#fff2c8',40)}}}
  else if(p.inv<=0&&o.x>p.x-6&&o.x<p.x+p.w+6&&o.y>p.y-6&&o.y<p.y+p.h+6){o.life=0;hurt()}
  // 玩家子弹碰到光球只会互相抵消
  for(const s of shots)if(s.life>0&&!o.ref&&Math.hypot(s.x-o.x,s.y-o.y)<14){s.life=0;o.life=0;burst(o.x,o.y,'#d9c8ff',8)}
 }
 mobOrbs22=mobOrbs22.filter(o=>o.life>0);
 // 子弹：甲虫和回音镜弹开，垂丝蛛吃伤害
 for(const s of shots){if(s.life<=0)continue;for(const m of mobs22){if(!m.alive)continue;const b=mobs22Box(m);
  if(s.x>b.x&&s.x<b.x+b.w&&s.y>b.y&&s.y<b.y+b.h){s.life=0;if(m.t==='spinner'){m.hp-=growthShot30(s);m.flash=.2;burst(s.x,s.y,'#c9ffe9',10);if(m.hp<=0){m.alive=false;burst(m.x,m.y+m.len,'#c9ffe9',26)}}else if(m.t==='mirror'){mobs22Hurt24(m,growthShot30(s))}else{m.clang=.2;burst(s.x,s.y,'#fff0c0',8)}}}}
}
function mobs22Hurt24(m,dmg){m.hp-=dmg;m.flash=.25;const b=mobs22Box(m);burst(b.x+b.w/2,b.y+b.h/2,m.t==='shell'?'#c3fbff':'#c9ffe9',16);shake=Math.max(shake,4);if(typeof combatHitstop!=='undefined')combatHitstop=Math.max(combatHitstop,.05);if(typeof sfx==='function')sfx('impact');
 if(m.t==='shell'&&m.st!=='tired'&&m.hp>0){m.st='tired';m.stT=.9}
 if(m.hp<=0){m.alive=false;burst(b.x+b.w/2,b.y+b.h/2,m.t==='shell'?'#9ef8ff':'#c9ffe9',30)}}
function mobs22Melee(ox,oy,angle,reach){
 if(!mobs22.length)return;
 const p=player,down=Math.sin(angle)>.6;
 for(const m of mobs22){
  if(!m.alive)continue;const b=mobs22Box(m),cx=b.x+b.w/2,cy=b.y+b.h/2;
  if(!attackArcHits(ox,oy,angle,cx,cy,Math.max(b.w,b.h)*.45,reach))continue;
  if(m.t==='shell'){
   if(down&&!p.on&&p.y+p.h<m.y-6)continue; // 空中下劈由 pogo24 处理（命中即弹起）
   if(m.st==='tired'){mobs22Hurt24(m,growthDeal30(cx,cy-18));m.x+=Math.sign(m.x-(p.x+p.w/2))*10}
   else{m.clang=.25;p.vx-=Math.sign(m.x-(p.x+p.w/2))*220;burst(cx+(p.x<m.x?-18:18),cy,'#fff0c0',12);if(typeof sfx==='function')sfx('parry');if(m.st==='walk'){m.st='wind';m.stT=.55;m.dir=Math.sign(p.x+p.w/2-m.x)||1}}
  }else if(m.t==='spinner'){m.hp-=growthDeal30(cx,cy-18);m.flash=.25;burst(cx,cy,'#c9ffe9',16);m.state='up';if(typeof sfx==='function')sfx('impact');if(m.hp<=0){m.alive=false;burst(cx,cy,'#c9ffe9',30)}}
  else if(m.t==='mirror'){mobs22Hurt24(m,growthDeal30(cx,cy-30))}
  else{m.clang=.25;burst(cx,cy-20,'#fff0c0',10);if(typeof sfx==='function')sfx('parry')}
 }
 for(const o of mobOrbs22){
  if(o.ref||!attackArcHits(ox,oy,angle,o.x,o.y,12,reach))continue;
  const m=o.owner,ex=m.x,ey=m.y-38,a=Math.atan2(ey-o.y,ex-o.x);o.vx=Math.cos(a)*430;o.vy=Math.sin(a)*430;o.ref=true;o.life=3;
  burst(o.x,o.y,'#fff6d0',16);shake=Math.max(shake,3);if(typeof sfx==='function')sfx('parry');
 }
}
// ---- 绘制（世界坐标）。按章节换配色：森林=青绿甲壳/萤光；熔城=铁锈甲壳/余烬
function mobs22Pal(){return level===2?{shell:'#5a3a2a',shell2:'#a8603a',rim:'#ffb070',body:'#2b1d18',glow:'#ff9a52',silk:'rgba(255,210,170,.55)'}
 :{shell:'#1d4a4e',shell2:'#3f8f7f',rim:'#9ff8ea',body:'#0e2428',glow:'#9ff8ea',silk:'rgba(200,255,240,.5)'}}
function mobs22Draw(view){
 if(!mobs22.length&&!mobOrbs22.length)return;
 const P=mobs22Pal();
 for(const m of mobs22){
  if(!m.alive||m.x<cam-120||m.x>cam+view+120)continue;
  g.save();
  if(m.t==='shell'){
   const f=m.dir,wind=m.st==='wind',tired=m.st==='tired',x=m.x+(wind?Math.sin(time*70)*2:0),y=m.y,step=Math.sin(m.ph*(m.st==='charge'?26:11));
   // 腿
   g.strokeStyle=P.body;g.lineWidth=2.4;g.beginPath();
   for(let k=-1;k<=1;k++){const lx=x+k*12;g.moveTo(lx,y-8);g.lineTo(lx-f*5+(tired?0:step*(k%2?3:-3)),y)}g.stroke();
   // 力竭：露出发光的肚子（弱点）
   if(tired){const pul=.55+.45*Math.sin(time*9);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5+.4*pul;g.drawImage(sc22GlowGold,x-34,y-40,68,48);g.restore();
    g.fillStyle='#ffe7a0';g.beginPath();g.ellipse(x,y-13,17,8,0,0,7);g.fill();g.fillStyle='#fff8dc';g.beginPath();g.ellipse(x,y-14,9,4,0,0,7);g.fill()}
   // 甲壳：力竭时掀起并歪向后方
   g.save();if(tired){g.translate(x-f*16,y-12);g.rotate(-f*.55);g.translate(-(x-f*16),-(y-12)-10)}
   const gr=g.createLinearGradient(0,y-34,0,y-6);gr.addColorStop(0,m.flash>0?'#ffffff':wind?'#c8705a':P.shell2);gr.addColorStop(1,P.shell);
   g.fillStyle=gr;g.beginPath();g.moveTo(x-25,y-7);g.quadraticCurveTo(x-24,y-36,x+2,y-35);g.quadraticCurveTo(x+26,y-33,x+25,y-7);g.closePath();g.fill();
   g.strokeStyle=P.rim;g.globalAlpha=.75;g.lineWidth=1.5;g.beginPath();g.moveTo(x-18,y-24);g.quadraticCurveTo(x,y-34,x+18,y-24);g.stroke();
   g.globalAlpha=.4;g.beginPath();g.moveTo(x,y-34);g.lineTo(x,y-9);g.stroke();g.globalAlpha=1;g.restore();
   // 头和眼：蓄力/冲撞时眼睛变红
   g.fillStyle=P.body;g.beginPath();g.ellipse(x+f*24,y-12,8,7,0,0,7);g.fill();
   g.fillStyle=(wind||m.st==='charge')?'#ff5a3a':P.glow;g.beginPath();g.arc(x+f*27,y-14,wind?3:2,0,7);g.fill();
   if(m.clang>0){g.globalCompositeOperation='lighter';g.globalAlpha=m.clang*3;g.drawImage(sc22GlowGold,x-40,y-50,80,60);g.globalCompositeOperation='source-over';g.globalAlpha=1}
   // 状态提示：蓄力「!」；力竭「头顶转圈的星」+「砍！」
   g.textAlign='center';
   if(wind){g.font='bold 20px system-ui';g.fillStyle='#ff7a5a';g.globalAlpha=.7+.3*Math.sin(time*30);(level===1?forestLabel60('!',x,y-48):g.fillText('!',x,y-48));g.globalAlpha=1}
   if(tired){for(let k=0;k<3;k++){const a=time*5+k*2.09;g.fillStyle='#ffe7a0';g.beginPath();g.arc(x+Math.cos(a)*14,y-46+Math.sin(a)*4,2.2,0,7);g.fill()}
    if(m.stT>.35){g.font='bold 12px system-ui';g.fillStyle='#fff2c0';g.globalAlpha=.85;(level===1?forestLabel60('破绽',x,y-58):g.fillText('破绽',x,y-58));g.globalAlpha=1}}
   // 头顶下劈提示：玩家在它上方时，甲壳顶亮一圈
   const p=player;if(!tired&&!p.on&&p.y+p.h<m.y-20&&Math.abs(p.x+p.w/2-x)<110){g.strokeStyle='#e8fffb';g.lineWidth=2;g.globalAlpha=.45+.4*Math.sin(time*10);g.beginPath();g.moveTo(x-20,y-28);g.quadraticCurveTo(x,y-42,x+20,y-28);g.stroke();g.globalAlpha=1}
  }else if(m.t==='spinner'){
   const x=m.x,y=m.y,by=y+m.len;
   g.strokeStyle=P.silk;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x,by-10);g.stroke();
   g.fillStyle=P.body;g.fillRect(x-7,y-3,14,5);
   const wig=Math.sin(m.ph*9)*(m.state==='drop'?4:1.5);
   g.strokeStyle=P.body;g.lineWidth=2;g.beginPath();
   for(const s of [-1,1])for(let k=0;k<3;k++){g.moveTo(x+s*6,by-2+k*4);g.quadraticCurveTo(x+s*(15+k*2),by-12+k*6+wig*s,x+s*(19+k),by+4+k*5)}g.stroke();
   g.fillStyle=m.flash>0?'#ffffff':P.shell;g.beginPath();g.ellipse(x,by-4,11,13,0,0,7);g.fill();
   g.fillStyle=P.shell2;g.beginPath();g.ellipse(x,by+9,8,7,0,0,7);g.fill();
   g.globalCompositeOperation='lighter';g.fillStyle=P.glow;g.globalAlpha=.85;
   g.beginPath();g.arc(x-3.5,by+10,1.8,0,7);g.arc(x+3.5,by+10,1.8,0,7);g.fill();
   g.globalAlpha=.35;g.fillRect(x-1,by-12,2,12);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  }else{
   // v5.9.2 预览65：三片月银旋转菱镜面具灵（1/2/3 章自适应清透月银/青翠/暖金配色，彻底告别老旧灰块球！）
   const x=m.x,y=m.y,bob=Math.sin(time*2.6+m.x*.02)*4,ey=y-40+bob;
   const charge=m.eye>0&&m.cool<.7?Math.max(0,Math.min(1,1-m.cool/.7)):0;
   const pal=level===2?{a:'#ffe8c4',b:'#e09a56',c:'#5a3420',glow:'rgba(255,196,120,'}:
    level===1?{a:'#e8fff8',b:'#74e0c8',c:'#15484e',glow:'rgba(148,255,226,'}:
    {a:'#f2f7ff',b:'#9cc8f8',c:'#263c68',glow:'rgba(166,216,255,'};
   // 地面柔和灵影
   g.fillStyle='rgba(8,18,32,.36)';g.beginPath();g.ellipse(x,y-1,16,4,0,0,7);g.fill();
   // 外围灵光晕与蓄力收缩预警环
   g.save();g.globalCompositeOperation='lighter';
   const mg=g.createRadialGradient(x,ey,2,x,ey,38+charge*18);
   mg.addColorStop(0,pal.glow+(.28+charge*.46)+')');mg.addColorStop(1,pal.glow+'0)');
   g.fillStyle=mg;g.beginPath();g.arc(x,ey,56,0,7);g.fill();
   if(charge>0){
    g.strokeStyle=pal.glow+(.4+.6*charge)+')';g.lineWidth=1.8;
    g.beginPath();g.arc(x,ey,26+14*(1-charge),0,7);g.stroke();
   }
   g.restore();
   // 三片月银公转菱镜翼（优雅透亮切面 + 反光棱线）
   for(let k=0;k<3;k++){
    const ang=time*(1.4+charge*2.8)+k*Math.PI*2/3;
    const rx=x+Math.cos(ang)*26,ry=ey+Math.sin(ang)*17;
    g.save();g.translate(rx,ry);g.rotate(ang+Math.PI/2);
    const pg=g.createLinearGradient(-7,-11,7,11);
    pg.addColorStop(0,'#ffffff');pg.addColorStop(.5,m.flash>0?'#ffffff':pal.b);pg.addColorStop(1,pal.c);
    g.fillStyle=pg;
    g.beginPath();g.moveTo(0,-12);g.lineTo(7,0);g.lineTo(0,12);g.lineTo(-7,0);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.76)';g.lineWidth=1;g.stroke();
    g.restore();
   }
   // 中央极简月白面具灵核（温柔神性双眸 + 顶部小星冠）
   const coreG=g.createLinearGradient(x-13,ey-16,x+13,ey+16);
   coreG.addColorStop(0,m.flash>0?'#ffffff':pal.a);coreG.addColorStop(.68,pal.b);coreG.addColorStop(1,pal.c);
   g.fillStyle=coreG;
   g.beginPath();
   g.moveTo(x,ey-18);g.bezierCurveTo(x+16,-12+ey,x+14,ey+12,x,ey+17);
   g.bezierCurveTo(x-14,ey+12,x-16,-12+ey,x,ey-18);g.closePath();g.fill();
   g.strokeStyle='rgba(255,255,255,.78)';g.lineWidth=1.3;g.stroke();
   // 面具发光双眸（蓄力时转为暖金）
   g.fillStyle=charge>.25?'#ffe898':'#14253a';
   g.beginPath();g.ellipse(x-5,ey-1,2.6,3.5,-.1,0,7);g.ellipse(x+5,ey-1,2.6,3.5,.1,0,7);g.fill();
   g.fillStyle='#ffffff';g.beginPath();g.arc(x-4.5,ey-2.2,1.1,0,7);g.arc(x+5.5,ey-2.2,1.1,0,7);g.fill();
   // 血量微光星珠
   for(let k=0;k<m.hp;k++){g.fillStyle='#fff3c4';g.beginPath();g.arc(x-(m.hp-1)*4+k*8,ey+24,2.1,0,7);g.fill()}
   if(m.clang>0){g.globalCompositeOperation='lighter';g.globalAlpha=m.clang*3;g.drawImage(sc22GlowGold,x-40,ey-40,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  }
  g.restore();
 }
 for(const o of mobOrbs22){
  if(o.x<cam-40||o.x>cam+view+40)continue;
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.9;g.drawImage(o.ref?sc22GlowGold:sc22GlowPink,o.x-22,o.y-22,44,44);
  g.globalCompositeOperation='source-over';g.fillStyle=o.ref?'#fff4d0':'#f3e6ff';g.beginPath();g.arc(o.x,o.y,6,0,7);g.fill();g.restore();
 }
}
