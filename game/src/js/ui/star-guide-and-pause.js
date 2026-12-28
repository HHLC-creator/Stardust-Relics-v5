/* ---------- 星引（G）：需要时才出现的弱引导 ---------- */
let srWisp21=null,srStill21=0,srArcs21=[];
function srForgeTarget21(){
 const s=forge460,here=forgeRoomAt460(player.x+14,player.y+player.h-4).id;
 const open=e=>!e.gate||(e.gate==='power'?s.power:e.gate==='archive'?s.archive:e.gate==='guard'?s.guard:true);
 const bfs=from=>{const prev=new Map([[from,null]]),q=[from];while(q.length){const a=q.shift();for(const e of forgeEdges460){if(!open(e))continue;const n=e.a===a?e.b:e.b===a?e.a:null;if(n===null||prev.has(n))continue;prev.set(n,{from:a,edge:e});q.push(n)}}return prev};
 const prev=bfs(here);
 // 与 forgeGoal460() 严格同源：补齐工匠街调节器、西线档案(26)、记忆库联锁(24)、双哨关(23)与炉心(30)
 let target=!s.driveClear09||!s.chain?5:!s.regulator12?9:!s.coolClear09?21:!s.power?2:!s.westRecords14?26:!s.westInterlock14?24:!s.guard?23:!s.wardenDown17?30:null;
 if(target===null){let best=Infinity;for(const [id] of prev){if(forgeSeen460.has(id))continue;let d=0,c=id;while(c!==here&&prev.get(c)){c=prev.get(c).from;d++}if(d&&d<best){best=d;target=id}}}
 const text=forgeGoal460();
 if(target===null||target===here||!prev.has(target)){
  const objPoint=target===9&&typeof forgeRegulatorPoint12!=='undefined'?forgeRegulatorPoint12
   :target===26&&typeof forgeRecords14!=='undefined'?forgeRecords14
   :target===24&&typeof forgeRelay14!=='undefined'?forgeRelay14
   :target===30&&typeof forgeReadiness14!=='undefined'?forgeReadiness14
   :target===2?forgePoint460(2,590)
   :target===21?forgePoint460(21,400)
   :target===5&&s.driveClear09&&typeof forgeDrivePoint12!=='undefined'?forgeDrivePoint12
   :null;
  if(objPoint)return {x:objPoint.x,y:objPoint.y-60,text};
  const q=forgeRooms460[target??here];return {x:q.x+900,y:q.f-90,text};
 }
 let c=target;while(prev.get(c).from!==here)c=prev.get(c).from;
 const step=prev.get(c),q=forgeRooms460[here],n=forgeRooms460[c];
 if(step.edge.vertical){const up=forgeRooms460[Math.min(here,c)];return {x:up.x+forgeShaftOffset460(up)+60,y:c>here?up.f-60:up.f+140,text}}
 return {x:n.c>q.c?n.x+70:q.x-70,y:q.f-70,text};
}
function srWindTarget21(){
 const point=(x,y,text)=>({x,y:y-45,text});
 const x=player.x+player.w/2,feet=player.y+player.h,flag=windFlag23;
 if(wind23.ride||wind23.zip)return point(x,feet,wind23.zip?'沿滑索返回对岸塔站':'等索道车到站');
 if(wind23.arena)return point((WIND_ARENA24.x0+WIND_ARENA24.x1)/2,610,'清空纸鸢之巷，等被单收起');
 if(wind23.race){
  const [x,y]=WIND_RACE24.rings[wind23.race.i];
  return {x,y,text:'追风邮路 · 穿过下一个风环'};
 }
 const room=windRoomAt31();
 if(room){
  if(room.kind==='mill'&&!flag('millKey'))return flag('millAskedKey')?point(room.x0+377,WIND_FY31-110,'从铁炉旁木墙的铜钩上亲自摘下刹车钥匙'):point(room.x0+(room.npcX??640),WIND_FY31,'和磨坊工说话，打听刹车钥匙在哪');
  if(room.kind==='clocktower'&&(flag('ride')||flag('boss'))&&!flag('boss'))return point(room.x0+500,WIND_FY31,'沿塔内检修梯直登钟楼高台');
  return point(room.x0+110,WIND_FY31,'从房门回到长街');
 }
 // 预览81：委任公告板星引追踪优先联动（完成后自动清除恢复主线指引）
 if(typeof windBoardTrack81!=='undefined'&&windBoardTrack81){
  if(flag(windBoardTrack81))windBoardTrack81=null;
  else if(windBoardTrack81==='window'){
   if(feet<=1000)return point(2290,610,'委任追踪 · 从旧货梯或邮亭旁篮子绳下潜崖腹');
   if(!flag('letter'))return point(2740,1650,'委任追踪 · 崖腹乱石处寻回卡住的信篮');
   return point(3450,1650,'委任追踪 · 将旧信递进崖下第三户窗门');
  }else if(windBoardTrack81==='kiteDone'){
   const nextK=typeof WIND_KITES31!=='undefined'&&WIND_KITES31.find(k=>!flag(k.id));
   if(nextK)return {x:nextK.x,y:nextK.y,text:'委任追踪 · 寻回下一只断线风筝'};
   const shop=WIND_HOUSES23.find(h=>h.room===1);
   return shop?point(shop.x+shop.w/2,610,'委任追踪 · 带回三只断线风筝给风筝铺'):point(2555,610,'委任追踪 · 回到风筝铺');
  }else if(windBoardTrack81==='arena'){
   return point(5620,610,'委任追踪 · 前往晾衣巷敲响风铃战柱');
  }else if(windBoardTrack81==='ride'){
   if(!flag('grille'))return point(8520,610,'委任追踪 · 冲刺撞开对岸检修格栅');
   if(!flag('mill')){
    if(!flag('millKey')){const dorm=windDoorOf31(WIND_HOUSES23.find(h=>h.room===3));return point(dorm.x,dorm.y,'委任追踪 · 去磨坊宿舍向磨坊工拿刹车钥匙');}
    return point(WIND_MILL31.x,WIND_MILL31.base,'委任追踪 · 松开坡顶大风车刹车');
   }
   if(!flag('rope'))return point(8700,610,'委任追踪 · 接通对岸牵引绞盘');
   return point(WIND_STATION24.far.x,WIND_STATION24.far.y,'委任追踪 · 乘坐对岸索道车返程');
  }
 }
 if(feet>1000){
  if((flag('window')||flag('aqueductOpen87'))&&!flag('windAltar87'))return point(5840,1650,'向东穿行古风道，共鸣崖底风弦圣坛习得《御风扶摇》');
  if(x>=5200)return point(6125,1560,'乘东端金色暖风竖井或《御风扶摇》一飞冲天回长街');
  return flag('window')
   ?point(3730,1545,'沿崖腹东侧的楼梯回旧邮亭')
   :point(2290,1640,'乘旧货梯回到街面');
 }
 if(flag('boss'))return point(KITE24.mid,KITE24.floor,'钟声已经传到对岸 · 风下长街主线完成');
 if(flag('ride')){
  if(x>=8050)return point(WIND_STATION24.far.x,WIND_STATION24.far.y,'从对岸站台乘索道回镇口');
  if(x<3260||x>3760||feet>180)return point(WIND_STATION24.town.x,WIND_STATION24.town.y,'沿旧邮亭旁的木栈道登上镇口索道站');
  return point(KITE24.mid,KITE24.floor,'沿钟塔外墙的台阶登顶，迎战负铃风鸢');
 }
 if(flag('rope'))return point(WIND_STATION24.far.x,WIND_STATION24.far.y,windCarAt24('far')
  ?'在对岸站台上车，坐索道回镇口':'登上对岸站台，等索道车来或按 R 呼叫');
 if(x<900)return point(760,610,'走出断轨隧道，进入晴檐镇集市');
 if(x<3110&&!flag('metPost'))return point(2985,610,'穿过晴檐镇双层集市，到旧邮亭找邮差');
 if(x<4800&&!flag('s1'))return point(WIND_SAILS23.s1.x,WIND_SAILS23.s1.y,'转动街口风帆，借上升气流登上高墙');
 if(x<8050)return point(WIND_SAILS23.s2.x,WIND_SAILS23.s2.y,flag('s2')
  ?'从桥头跃入顺风，借残塔落脚，到对岸塔站':'登上桥头高台，转动大风帆');
 if(!flag('grille'))return point(8520,610,'用星焰冲刺撞开对岸的检修格栅');
 if(!flag('mill')){
  if(!flag('millAsked')&&x<9000)return point(8700,610,'查看格栅后的牵引绞盘');
  if(!flag('millKey')){
   const dorm=windDoorOf31(WIND_HOUSES23.find(h=>h.room===3));
   return point(dorm.x,dorm.y,'向东去风车坡的磨坊宿舍，找磨坊工拿钥匙');
  }
  return point(WIND_MILL31.x,WIND_MILL31.base,'松开坡顶大风车的刹车，给绞盘送电');
 }
 if(x>=16630)return point(18860,220,'去观风台搭滑索，从东边返回对岸塔站');
 return point(8700,610,'回到对岸的牵引绞盘，接上索道牵引索');
}
function srGuideTarget21(){
 if(level===1){const w=forestNextWaypoint447(),goal=forestObjective447();return {x:w.x,y:w.y-30,text:goal.title}}
 if(level===2)return forgeRun09?null:srForgeTarget21();
 if(level===3)return srWindTarget21();
 if(level===0)return moonGuide22();
 return {x:WORLD-150,y:GROUND-80,text:'向东前进，抵达终点'};
}
// 星引分四段：聚光（星屑从四周盘旋汇到头顶）→ 成形（光球亮起、脉动）→ 引路（沿弧线缓缓飞向目标，拖出星尘）→ 抵达（光环绽开、停留后淡去）。
const SR_GATHER21=1.05,SR_FORM21=.55,SR_ARRIVE21=1.1;
const srGlow21=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,248,220,1)');gr.addColorStop(.25,'rgba(255,226,160,.75)');gr.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return c})();
function srGuide21(){
 if(!playing||srWisp21&&srWisp21.phase!=='arrive')return;
 const t=srGuideTarget21();if(!t){srToast21('封锁战中 · 星引暂时不会出现');return}
 const motes=[];for(let i=0;i<18;i++)motes.push({a:i/18*Math.PI*2+Math.random()*.3,r:95+Math.random()*70,delay:Math.random()*.35,spin:(Math.random()<.5?-1:1)*(1.6+Math.random())});
 srWisp21={phase:'gather',t:0,target:t,motes,trail:[],tx:0,ty:0,sx:0,sy:0,cx:0,cy:0,dur:2,far:false};
 [523,659,784].forEach((f,i)=>setTimeout(()=>playing&&tone(f,.22,'sine',.028),i*260));
}
function srWispAnchor21(){return [player.x+14,player.y-30]}
function srWispLaunch21(w){
 const [sx,sy]=srWispAnchor21(),t=w.target,dx=t.x-sx,dy=t.y-sy,d=Math.hypot(dx,dy)||1,k=Math.min(1,1300/d);
 Object.assign(w,{phase:'travel',t:0,sx,sy,tx:sx+dx*k,ty:sy+dy*k,far:k<1,dur:Math.max(1.6,Math.min(3.2,d*k/400))});
 w.cx=(w.sx+w.tx)/2+(dx>=0?-1:1)*Math.min(140,d*k*.12);w.cy=Math.min(w.sy,w.ty)-120-Math.min(160,d*k*.18);
 tone(392,.5,'triangle',.02);
}
function srWispPos21(w){
 if(w.phase==='gather'||w.phase==='form')return srWispAnchor21();
 if(w.phase==='arrive')return [w.tx,w.ty+Math.sin(w.t*3)*4];
 const u=Math.min(1,w.t/w.dur),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,v=1-e;
 return [v*v*w.sx+2*v*e*w.cx+e*e*w.tx,v*v*w.sy+2*v*e*w.cy+e*e*w.ty+Math.sin(w.t*5)*5];
}
function srWispTick21(dt){
 const w=srWisp21;if(!w)return;w.t+=dt;
 if(w.phase==='gather'&&w.t>=SR_GATHER21){w.phase='form';w.t=0;tone(1046,.35,'sine',.03);srToast21('星引 · '+w.target.text,4200)}
 else if(w.phase==='form'&&w.t>=SR_FORM21)srWispLaunch21(w);
 else if(w.phase==='travel'){const [x,y]=srWispPos21(w);for(let i=0;i<2;i++)w.trail.push({x:x+(Math.random()-.5)*8,y:y+(Math.random()-.5)*8,vx:(Math.random()-.5)*18,vy:10+Math.random()*24,life:1,max:.8+Math.random()*.6});if(w.t>=w.dur){w.phase='arrive';w.t=0;tone(880,.4,'sine',.025);setTimeout(()=>playing&&tone(1318,.5,'sine',.018),140)}}
 else if(w.phase==='arrive'&&w.t>=SR_ARRIVE21){srWisp21=null;return}
 for(const p of w.trail){p.life-=dt/p.max;p.x+=p.vx*dt;p.y+=p.vy*dt}
 w.trail=w.trail.filter(p=>p.life>0);
}
function srWispDraw21(){
 const w=srWisp21;if(!w)return;g.save();g.globalCompositeOperation='lighter';
 const glow=(x,y,r,a)=>{g.globalAlpha=Math.max(0,Math.min(1,a));g.drawImage(srGlow21,x-r,y-r,r*2,r*2)};
 const [ax,ay]=srWispAnchor21();
 if(w.phase==='gather'){
  for(const m of w.motes){const u=Math.max(0,Math.min(1,(w.t-m.delay)/(SR_GATHER21-m.delay))),e=1-Math.pow(1-u,3),r=m.r*(1-e),a=m.a+m.spin*u*2.2;
   glow(ax+Math.cos(a)*r,ay+Math.sin(a)*r*.75,7+4*(1-u),Math.min(1,u*3)*.9)}
  g.globalAlpha=.35*Math.min(1,w.t*2);g.strokeStyle='#ffe2a0';g.lineWidth=1.5;g.beginPath();g.ellipse(ax,ay,110*(1-w.t/SR_GATHER21)+10,80*(1-w.t/SR_GATHER21)+8,0,0,7);g.stroke();
  glow(ax,ay,14*w.t/SR_GATHER21,.6*w.t/SR_GATHER21);
 }else{
  for(const p of w.trail)glow(p.x,p.y,5*p.life+2,p.life*.7);
  const [x,y]=srWispPos21(w);
  let s=1,fade=1;
  if(w.phase==='form'){const u=w.t/SR_FORM21;s=u<.6?(u/.6)*1.25:1.25-.25*((u-.6)/.4);
   g.globalAlpha=.5*(1-u);g.strokeStyle='#fff0c0';g.lineWidth=2;g.beginPath();g.arc(x,y,12+u*70,0,7);g.stroke()}
  if(w.phase==='arrive'){fade=1-Math.max(0,(w.t-.6)/(SR_ARRIVE21-.6));for(const k of [0,.35]){const u=Math.max(0,Math.min(1,(w.t-k)/.7));g.globalAlpha=(1-u)*.6;g.strokeStyle='#ffe7b0';g.lineWidth=2.5;g.beginPath();g.arc(x,y,10+u*64,0,7);g.stroke()}}
  const pulse=1+.12*Math.sin(performance.now()/120);
  glow(x,y,46*s*pulse,.5*fade);glow(x,y,20*s,.95*fade);
  g.globalAlpha=.55*fade;g.strokeStyle='#fff4d0';g.lineWidth=1.2;const rot=performance.now()/900;
  for(let i=0;i<4;i++){const a=rot+i*Math.PI/2;g.beginPath();g.moveTo(x+Math.cos(a)*8*s,y+Math.sin(a)*8*s);g.lineTo(x+Math.cos(a)*24*s,y+Math.sin(a)*24*s);g.stroke()}
 }
 g.restore();
}

/* ---------- 第三章：电弧闸 + 巡逻无人机 ---------- */
function srForgeExtras21(){
 srArcs21=[];
 // 只放在作业区：住宅、档案、工坊休整间（9）、封锁战与逃生井（5/13/21）以及原作刻意清空的房间都不放。
 for(const id of [3,4,7,17,18,19,20,25]){
  const q=forgeRooms460[id];
  const x=[760,560,1450].map(dx=>q.x+dx).find(x=>forgeSolids460.some(b=>!b.emberWall&&b.y>=q.f-4&&b.y<=q.f+30&&b.x<=x-40&&b.x+b.w>=x+40)&&!forgeLava460.some(l=>Math.abs(l.x+l.w/2-x)<320&&Math.abs(l.y-q.f)<160));
  if(x)srArcs21.push({x,y:q.f,h:150,period:3.4,phase:(id*.77)%3.4,room:id,state:'off'});
 }
 for(const id of [3,7,15,17,19,25])enemies.push(forgeNewEnemy09(id,id%2?1180:520,'drone',2,forgeRooms460[id].f-250));
}
function srArcTick21(){
 const p=player;
 for(const a of srArcs21){
  const t=(time+a.phase)%a.period,prev=a.state;a.state=t<1.5?'off':t<2.1?'warn':'on';
  if(a.state==='on'&&prev!=='on'&&Math.abs(a.x-p.x)<900&&Math.abs(a.y-p.y)<500)tone(140,.12,'sawtooth',.018);
  if(a.state==='on'&&p.inv<=0&&p.x+p.w>a.x-9&&p.x<a.x+9&&p.y+p.h>a.y-a.h&&p.y<a.y)hurt('env');
 }
}
function srArcDraw21(a){
 const top=a.y-a.h;g.save();
 for(const yy of [a.y,top]){g.fillStyle='#2f3a40';g.fillRect(a.x-11,yy-(yy===a.y?16:0),22,16);g.fillStyle=a.state==='off'?'#4d5b5f':a.state==='warn'?'#ffd36a':'#9ff3ff';g.beginPath();g.arc(a.x,yy+(yy===a.y?-16:16),5,0,7);g.fill()}
 g.strokeStyle='#5a676b';g.lineWidth=3;g.beginPath();g.moveTo(a.x-14,top);g.lineTo(a.x-14,top-34);g.stroke();
 if(a.state==='off'){g.strokeStyle='#7fe9ff30';g.lineWidth=2;g.setLineDash([3,8]);g.beginPath();g.moveTo(a.x,top+20);g.lineTo(a.x,a.y-20);g.stroke();g.setLineDash([])}
 if(a.state==='warn'){g.globalAlpha=.35+.3*Math.sin(time*40);g.strokeStyle='#ffd36a';g.setLineDash([5,9]);g.lineWidth=2;g.beginPath();g.moveTo(a.x,top+20);g.lineTo(a.x,a.y-20);g.stroke();g.setLineDash([])}
 if(a.state==='on'){g.shadowColor='#8ff0ff';g.shadowBlur=18;for(let k=0;k<2;k++){g.strokeStyle=k?'#ffffff':'#7fe9ff';g.lineWidth=k?1.5:4;g.beginPath();g.moveTo(a.x,top+20);for(let yy=top+34;yy<a.y-20;yy+=14)g.lineTo(a.x+(Math.sin(yy*.7+time*55+k)*7),yy);g.lineTo(a.x,a.y-20);g.stroke()}}
 g.restore();
}

/* ---------- 第二章：弹跳菇、孢子上升气流、孢子花、更多林中生物 ---------- */
function srForestExtras21(mob){
 // 预览22 整理：星灯、星门所在平台保持安全，不再放怪；新增生物只放在通道和横桥上。
 // 抓台、月庭、冠层东段、回声横廊交给 mobs22.js 的新怪（甲虫/垂丝蛛/回音镜），这里不再重复放
 const add=[['sr21-east-bat',2060,-70,1900,2250,'bat']];
 for(const [id,x,y,l,r,type] of add)enemies.push(mob(id,x,y,l,r,type));
 for(const [id,x,y] of [['sr21-spore-canopy',1900,-350],['sr21-spore-crown2',3470,-1550]])
  enemies.push({...mob(id,x,y,x-115,x+115,'turret',3),spore21:true,cool:1.6});
 // 弹跳菇只留两处有用的：印台右端直上萤火隐庭的近路；回声横廊右端上到高处的回声台
 bouncePads.push(...[[790,-260,1000],[6020,-2360,960]].map(([x,y,power21])=>({x:x-23,y,w:46,pulse:0,power21,mush21:true})));
}
function srSporeDraw21(z){
 const {x,y,w,h}=z;
 const fade=t=>{const k=Math.max(0,Math.min(1,t*4.5,(1-t)*4.5));return k*k*(3-2*k)};
 const path=(u,i)=>x+w*(.5+i*.115+.075*Math.sin(u*8-time*2.6+i*1.1));
 g.save();g.lineCap='round';
 // 1) 无硬框柔边翠青气柱（水平与上下四端全渐变消隐，1080p 一眼看清且自然融合！）
 g.save();g.globalCompositeOperation='lighter';
 const hGrad=g.createLinearGradient(x,0,x+w,0);
 hGrad.addColorStop(0,'rgba(120,255,216,0)');
 hGrad.addColorStop(.26,'rgba(128,255,220,.085)');
 hGrad.addColorStop(.5,'rgba(180,255,234,.155)');
 hGrad.addColorStop(.74,'rgba(128,255,220,.085)');
 hGrad.addColorStop(1,'rgba(120,255,216,0)');
 g.fillStyle=hGrad;
 for(let j=0;j<16;j++){
  const u=j/16;
  g.globalAlpha=fade(u+.03);
  g.fillRect(x,y+h*u,w,h/16+2);
 }
 g.restore();
 // 2) 底部起风气旋光环（标明乘风起点）
 const cy=y+h-12;
 g.save();g.globalCompositeOperation='lighter';
 for(let k=0;k<2;k++){
  const p=(time*.9+k*.5)%1;
  g.globalAlpha=(1-p)*.52;
  g.strokeStyle=k?'#ffeaa8':'#a2ffdf';g.lineWidth=2.2*(1-p*.4);
  g.beginPath();g.ellipse(x+w*.5,cy-p*36,w*(.26+.20*p),7+p*4,0,0,7);g.stroke();
 }
 g.restore();
 // 3) 7 缕明亮盘旋上升风带（粗细渐变 + 翠白流光）
 for(let i=-3;i<=3;i++){
  const head=1-((time*(.58+Math.abs(i)*.04)+(i+3)*.17)%1)*1.38;
  g.strokeStyle=i%2===0?'#eafff8':'#98ffd8';
  g.lineWidth=i===0?2.8:2.1;
  for(let j=0;j<20;j++){
   const u=head+j*.016,v=u+.016;
   if(u<0||v>1)continue;
   g.globalAlpha=.82*fade(u)*Math.sin(Math.PI*(j+1)/21);
   g.beginPath();g.moveTo(path(u,i),y+h*u);g.lineTo(path(v,i),y+h*v);g.stroke();
  }
 }
 // 4) 14 片上升翠叶 + 26 粒暖金/碧翠发光孢尘
 for(let i=0;i<14;i++){
  const u=1-(time*(.34+(i%4)*.05)+i*.193)%1;
  const lx=path(u,(i%5)-2)+Math.sin(time*3.2+i)*8,ly=y+u*h;
  g.globalAlpha=fade(u)*.82;
  g.fillStyle=i%3===0?'#ffea98':'#94f7be';
  g.save();g.translate(lx,ly);g.rotate(time*2.8+i*1.7);
  g.beginPath();g.ellipse(0,0,5.2,2.2,0,0,7);g.fill();
  g.restore();
 }
 for(let i=0;i<24;i++){
  const u=1-(time*(.24+i%4*.035)+i*.38197)%1;
  g.globalAlpha=fade(u)*(.65+.3*Math.sin(time*3+i));
  g.fillStyle=i%3?'#fff2b2':'#dcfff2';g.beginPath();
  g.arc(path(u,i%5-2)+7*Math.sin(time+i),y+u*h,1.5+i%3*.55,0,7);g.fill();
 }
 g.restore();
}
function srSporeFlowerDraw21(e,y){
 // v5.9.2 预览65：层叠半透明翡翠荧光莲萼灵花（彻底取代旧紫粉五瓣几何花，零 shadowBlur！）
 const warn=e.cool<.52,sway=Math.sin(time*2.2+e.x*.03)*3;
 const open=warn?1.08:.76+.08*Math.sin(time*2.8);
 g.save();g.translate(e.x,y+28);g.lineCap=g.lineJoin='round';
 // 柔和接地影
 g.fillStyle='rgba(6,24,28,.38)';g.beginPath();g.ellipse(0,0,18,4,0,0,7);g.fill();
 // 纤弯冷青玉茎 + 双叶舒展
 const stG=g.createLinearGradient(0,0,0,-34);
 stG.addColorStop(0,'#144246');stG.addColorStop(1,'#56c8b2');
 g.strokeStyle=stG;g.lineWidth=4.5;
 g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-5+sway*.5,-16,sway,-34);g.stroke();
 for(const s of [-1,1]){
  g.fillStyle='#2a7a6e';
  g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(s*18,-18,s*22,-6);g.quadraticCurveTo(s*10,-3,0,-6);g.closePath();g.fill();
 }
 // 花萼柔和荧光晕
 g.translate(sway,-36);
 g.save();g.globalCompositeOperation='lighter';
 const gl=g.createRadialGradient(0,0,2,0,0,warn?36:26);
 gl.addColorStop(0,warn?'rgba(255,240,168,.62)':'rgba(148,255,224,.38)');
 gl.addColorStop(.55,warn?'rgba(255,196,214,.22)':'rgba(128,220,238,.12)');
 gl.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gl;g.beginPath();g.arc(0,0,36,0,7);g.fill();
 g.restore();
 // 外层 5 片清透青碧莲萼
 for(let k=0;k<5;k++){
  const a=-Math.PI/2+(k-2)*.48*open;
  g.save();g.rotate(a);
  const pg=g.createLinearGradient(0,0,0,-20);
  pg.addColorStop(0,e.flash?'#ffffff':'#246c6a');pg.addColorStop(1,e.flash?'#ffffff':'#8cf2dc');
  g.fillStyle=pg;
  g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(-7,-10,0,-21);g.quadraticCurveTo(7,-10,0,2);g.closePath();g.fill();
  g.restore();
 }
 // 内层 3 片半透明月白淡樱光瓣
 for(let k=0;k<3;k++){
  const a=-Math.PI/2+(k-1)*.36*open;
  g.save();g.rotate(a);
  const ig=g.createLinearGradient(0,0,0,-16);
  ig.addColorStop(0,e.flash?'#ffffff':'rgba(186,255,244,.88)');ig.addColorStop(1,e.flash?'#ffffff':'rgba(255,232,242,.92)');
  g.fillStyle=ig;
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-5.5,-8,0,-17);g.quadraticCurveTo(5.5,-8,0,0);g.closePath();g.fill();
  g.restore();
 }
 // 花心发光孢核（蓄力预警时暖金膨大脉冲）
 const coreR=warn?7.5+2*Math.sin(time*28):5.5;
 g.fillStyle=warn?'#fff2b0':'#dcfff4';
 g.beginPath();g.arc(0,-6,coreR,0,7);g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.arc(-1.5,-7.5,coreR*.38,0,7);g.fill();
 g.restore();
}

/* ---------- 每帧：逻辑与屏幕层 ---------- */
function srTick21(dt){if(typeof transTick23==='function')transTick23(dt);if(typeof forgeTerrainTick22==='function')forgeTerrainTick22(dt);if(typeof moonTick22==='function')moonTick22(dt);if(typeof mobs22Tick==='function')mobs22Tick(dt);if(typeof srTwigHint22==='function')srTwigHint22();
 const p=player;srStill21=p.on&&Math.abs(p.vx)<25?srStill21+dt:0;
 srWispTick21(dt);
 if(level===2)srArcTick21();
}
function srOverlay21(){
 const view=W/scale,h=H/scale,cy=level===2?forgeCamera460:camY;
 g.save();g.scale(scale,scale);g.translate(-cam,-cy);
 if(level===2)for(const a of srArcs21)if(a.x>cam-60&&a.x<cam+view+60)srArcDraw21(a);
 for(const s of shots)if(s.edge21){g.save();g.translate(s.x,s.y);g.rotate(s.angle21);g.globalAlpha=Math.min(1,s.life*4);g.strokeStyle='#fff3c4';g.shadowColor='#ffd98a';g.shadowBlur=16;g.lineWidth=4;g.beginPath();g.arc(-8,0,18,-1.1,1.1);g.stroke();g.restore()}
 srWispDraw21();
 g.restore();
 if(srHas21('trace')&&srStill21>.6&&playing){
  let best=null,bd=1400;for(const s of collect){if(s.got)continue;const d=Math.hypot(s.x-player.x,s.y-player.y);if(d<bd){bd=d;best=s}}
  if(best){const sx=(best.x-cam)*scale,sy=(best.y-cy)*scale,m=46,inside=sx>m&&sx<W-m&&sy>m&&sy<H-m,a=Math.min(1,(srStill21-.6)*3);g.save();g.globalAlpha=a*.85;g.strokeStyle='#ffe7a6';g.shadowColor='#ffd986';g.shadowBlur=14;g.lineWidth=2;
   if(inside){g.beginPath();g.arc(sx,sy,18+4*Math.sin(time*5),0,7);g.stroke()}
   else{const cx=W/2,cyy=H/2,ang=Math.atan2(sy-cyy,sx-cx),ex=Math.max(m,Math.min(W-m,sx)),ey=Math.max(m,Math.min(H-m,sy));g.translate(ex,ey);g.rotate(ang);g.fillStyle='#ffe7a6';g.beginPath();g.moveTo(12,0);g.lineTo(-8,-8);g.lineTo(-3,0);g.lineTo(-8,8);g.closePath();g.fill()}
   g.restore()}
 }
}

/* ---------- 暂停（Esc）：丝之歌式无框星夜舞台 ---------- */
let srPaused21=false,srFsQuiet21=0;
const pause21=document.createElement('section');pause21.id='pause21';pause21.hidden=true;pause21.setAttribute('role','dialog');pause21.setAttribute('aria-modal','true');pause21.setAttribute('aria-labelledby','pauseTitle21');
pause21.innerHTML='<div class="pause21-card">'
 +'<header><div class="sr69-ornament" aria-hidden="true"><span></span><i>☾ ✦ ☽</i><span></span></div><h2 id="pauseTitle21">暂 停</h2><p id="pauseWhere21"></p><p id="pauseStats21"></p><p id="pauseGoal21" hidden></p></header>'
 +'<nav class="pause21-actions" aria-label="暂停菜单">'
 +[['resume','继续游戏','Esc'],['options','游戏设置',''],['help','操作说明','F1'],['devtools','制作人测试','F9'],['exit','保存并返回主菜单','']].map(([a,t,k])=>'<button type="button" data-pause21="'+a+'"><i class="sr69-ptr" aria-hidden="true">✦</i><span>'+t+'</span><i class="sr69-ptr" aria-hidden="true">✦</i>'+(k?'<kbd>'+k+'</kbd>':'')+'</button>').join('')
 +'</nav><div class="sr69-ornament sr69-ornament-foot" aria-hidden="true"><span></span><i>✦</i><span></span></div>'
 +'<footer><kbd>W</kbd><kbd>S</kbd> 选择 · <kbd>K</kbd> 确认 · <kbd>Q</kbd> 行囊 · <kbd>B</kbd> 锻造 · <kbd>M</kbd> 地图 · <kbd>Esc</kbd> 继续</footer></div>';
document.body.appendChild(pause21);
function srCanPause21(){return playing&&!won&&!portraitPaused&&!bagOpen459&&!tutorialOpen455&&!moonJournalOpen&&!forestJournalOpen&&!forgeMap460&&dialogue18.hidden&&!window.stardustSettingsPaused&&!forgeRide12&&!mobile05MoreOpen&&!forgeRun09?.failed}
function srPause21(open){
 if(open&&!srCanPause21())return;
 srPaused21=open;pause21.hidden=!open;keys={};just={};srToastEl21.classList.remove('on');
 if(!open)return;
 const practice=devTools?.practice,trial=level>=5;
 document.getElementById('pauseWhere21').textContent=levelName[level]||'';
 const note=[practice?'练习模式 · 返回主菜单后不保留本次练习进度':trial?'早期试玩章节 · 返回后不保存进度':''].filter(Boolean).join(' · ');
 const goalEl=document.getElementById('pauseGoal21');goalEl.textContent=note;goalEl.hidden=!note;
 pause21.querySelector('[data-pause21="exit"] span').textContent=practice||trial?'返回主菜单':'保存并返回主菜单';
 document.getElementById('pauseStats21').textContent='本章星屑 '+score+' / '+total+'   ·   持有 ✦ '+G30.stardust+'   ·   生命 '+player.hp+' / '+growthMaxHp30();
 pause21.querySelector('[data-pause21="resume"]').focus();
}
function srPauseAct21(act){
 // Keep pause mounted underneath child pages so Back restores the selection.
 if(act==='bag')return openBag459();
 if(act==='map')return map37Open();
 if(act==='needle')return growthOpen30();
 if(act==='help')return openLesson455();
 if(act==='options')return document.getElementById('gameOptions448').click();
 if(act==='devtools')return devTools.show(true);
 srPause21(false);
 if(act==='guide')srGuide21();
 else if(act==='fullscreen'){srFsQuiet21=performance.now()+1500;document.getElementById('gameFullscreen').click()}
 else if(act==='exit')returnToChapters();
}
pause21.addEventListener('click',e=>{const b=e.target.closest('[data-pause21]');if(b)srPauseAct21(b.dataset.pause21);else if(e.target===pause21)srPause21(false)});
UIManager.register('pause21',{
 priority:10,initial:()=>pause21.querySelector('[data-pause21=resume]'),back:()=>srPause21(false),
 onKey(e){
  const action={KeyG:'guide',KeyQ:'bag',KeyM:'map',KeyB:'needle',F1:'help',F9:'devtools',KeyP:'resume'}[e.code];
  if(action){srPauseAct21(action);return true}
  const dir=UIManager.directions[e.code];
  if(dir==='up'||dir==='down'){
   const list=[...pause21.querySelectorAll('button:not([hidden])')];
   list[(list.indexOf(document.activeElement)+(dir==='up'?-1:1)+list.length)%list.length].focus();
   return true;
  }
 }
});
UIManager.game(e=>{
 if(e.code==='F9'){devTools.hotkey(e);return true}
 if(e.code==='KeyG'&&!km.KeyG&&!e.repeat&&srCanPause21()){srGuide21();return true}
});
// 全屏时 Esc 先被浏览器拿去退出全屏；退出后自动暂停，避免人已经松手、游戏还在跑。
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&playing&&!srPaused21&&performance.now()>srFsQuiet21)setTimeout(()=>srPause21(true),60)});
const srGuideBtn21=document.createElement('button');srGuideBtn21.type='button';srGuideBtn21.id='srGuideBtn21';srGuideBtn21.textContent='星引 · G';srGuideBtn21.setAttribute('aria-label','召唤星引，飞向下一个目标');srGuideBtn21.onclick=()=>srGuide21();
// 手机：放进顶部快捷栏（地图、工具旁边），一次点按就能召唤
const srGuideM21=document.createElement('button');srGuideM21.type='button';srGuideM21.id='srGuideM21';srGuideM21.textContent='星引';srGuideM21.setAttribute('aria-label','召唤星引，飞向下一个目标');srGuideM21.onclick=()=>srGuide21();

// Existing dialogs keep their own close semantics.
const KB_DIR22=UIManager.directions;
const KB_PANELS22={
 forgeRetryPanel09:()=>forgeRetry09(true),forgeRide12:()=>forgeEndRide12(),
 mobileMore05:()=>mobile05CloseMore(),gatePanel22:()=>srGateClose22()
};
for(const [id,back] of Object.entries(KB_PANELS22))UIManager.register(id,{priority:60,back});
for(const id of ['moonJournal','forestJournal']){
 const back=()=>{document.dispatchEvent(new Event('stardust-close-journals4410'));map37Open({fromJournal:true})};
 UIManager.register(id,{back,onKey:e=>{if(e.code==='KeyM'){back();return true}}});
}
UIManager.register('portraitGuard',{priority:40});
UIManager.register('devTools46',{
 priority:45,back:()=>devTools.show(false),
 onKey:e=>{if(e.code==='F9'){devTools.show(false);return true}}
});
const devConfirm69=()=>document.querySelector('#devTools46 [data-clear]');
UIManager.register('devConfirm69',{
 priority:80,root:devConfirm69,initial:()=>devConfirm69().querySelector('[data-dev=cancelClear]'),
 back:()=>devConfirm69().querySelector('[data-dev=cancelClear]').click()
});

// 行囊：A / D 在物品之间移动，走到头就换到相邻分类（包括最后的星灯刻印页），左右可以一路走完整个收藏。
function srBagTab22(dir){
 const n=groups4510.length+1;tab4510=(tab4510+dir+n)%n;
 if(tab4510<groups4510.length){const ids=visibleBagIds18();selected4510=dir>0?ids[0]:ids[ids.length-1]}
 else srLampSel21=dir>0?SR_ENGRAVES21[0].id:SR_ENGRAVES21[SR_ENGRAVES21.length-1].id;
 renderBag459();
}
function srBagEdge22(code){
 const left=code==='KeyA'||code==='ArrowLeft',right=code==='KeyD'||code==='ArrowRight';if(!left&&!right)return false;
 const ids=visibleBagIds18(),i=ids.indexOf(selected4510);
 if(left&&(i<=0)||right&&(i<0||i>=ids.length-1)){srBagTab22(left?-1:1);return true}
 return false;
}
