// Large, physical factory network. Previous previews and their save key remain untouched.
const FORGE460_KEY='stardust_factory_layout04';
const FW460=1800,FH460=780,FCOLS460=8;
const forgeRoomData460=[
 ['灰烬城门','ash','gate'],['守炉人休息所','ash','keeper'],['中央炉厅','core','furnace'],['配电回廊','drive','switch'],['飞轮机房','drive','flywheel'],['传动总室','drive','engine'],['空轨装卸场','rail','crane'],['东门信号楼','rail','signal'],
 ['旧宿舍','living','homes'],['工匠街','living','homes'],['塔底检修站','core','service'],['冷凝长廊','coolant','condenser'],['泵房','coolant','pump'],['调压机组','coolant','pressure'],['货运中转站','rail','train'],['升降总井','rail','lift'],
 ['蓄水槽','water','reservoir'],['水下检修渠','water','canal'],['旧水闸','water','sluice'],['滤芯庭','water','filter'],['退火工坊','forge','kiln'],['冷却总阀','coolant','valve'],['重锤车间','forge','hammer'],['双哨关','forge','sentries'],
 ['记忆库','archive','books'],['旧运煤道','mine','coal'],['地下档案','archive','archive'],['星核观测室','archive','observatory'],['地热井','mine','thermal'],['熔渣回收场','mine','slag'],['炉心回廊','heart','heart'],['余烬眺台','heart','vista']
];
const forgePalette460={ash:['#222c35','#b59a74','#dfb27f'],core:['#292b31','#c8a879','#ffd38b'],drive:['#222c36','#899da8','#e6bf7f'],rail:['#252e34','#bca477','#e2c18d'],living:['#293034','#9f9d80','#ecd6a0'],coolant:['#1d3037','#8ab9b4','#b7ede0'],water:['#1b303a','#739da9','#b2d6db'],forge:['#33292c','#b29175','#f5ae73'],archive:['#282a38','#aaa1bb','#e0d3ef'],mine:['#292a2c','#9c8a74','#e4b676'],heart:['#302b32','#c0a28a','#ffe1a5']};
const forgeRooms460=forgeRoomData460.map(([name,district,landmark],id)=>({id,name,district,landmark,c:id%8,r:Math.floor(id/8),x:id%8*FW460,f:610+Math.floor(id/8)*FH460}));
const forgeVertical460=[[0,8],[2,10],[5,13],[7,15],[8,16],[10,18],[13,21],[15,23],[17,25],[19,27],[20,28],[22,30],[23,31]];
const forgeEdges460=[];
for(let r=0;r<4;r++)for(let c=0;c<7;c++){const a=r*8+c;if([8,18].includes(a))continue;forgeEdges460.push({a,b:a+1,gate:a===27?'archive':c===5||r===2&&c===6?'power':null});}
for(const [a,b] of forgeVertical460)forgeEdges460.push({a,b,vertical:true});
const forgeShaftOffset460=q=>[5,8,10,13,15,23].includes(q.id)?1260:1160;
const forgeStairOffset460=(q,i)=>{const parent=forgeVertical460.find(([,b])=>b===q.id);const shifted=parent&&forgeShaftOffset460(forgeRooms460[parent[0]])===1260;return shifted&&i===6?1340:shifted&&i===5?1100:i%2?1000:1250;};
const forgeLampIds460=[0,1,2,10,12,14,15,16,19,21,22,24,26,28,30,31];
const forgeNotes460={8:['夜班的床','交接铃停后，工人还给最晚归来的人留着一张床。'],11:['冷凝铭牌','先有冷却，炉火才不会吞掉街道。总阀在下层东段。'],15:['最后一班','货运线路曾把食物送往山外。供能恢复后，可从中转站搭车回已点亮的星灯。'],19:['清水约定','他们修这道水闸，为的是让森林也有水喝。'],24:['灯火名册','记下的是修理工、厨师和看轨人；这座城不只是一台机器。'],27:['观测记录','远山的光会随地热起伏。记录者的署名和日期已经烧毁。'],29:['回收工的信','炉渣里还能找出好铁。别把没发光的东西都叫废物。'],31:['路没有到此为止','山外的轨道仍然断着。夜色退尽后，工厂把最后一盏灯留给了离开的人。']};
let forgeFresh460=()=>({region:'factory04',schema:4,wheel:false,chain:false,power:false,guard:false,archive:false,broken:false,trial:false,checkpoint:0,stars:[],seen:[],notes:[],nectar:[],relics:[],lamps:[0],supplies452:{bottles:1,tiers:0}});
let forge460=forgeFresh460(),forgeResume460=false,forgeMap460=false,forgeTarget460=null,forgeNotice460='',forgeUntil460=0,forgeBloom460=0,forgeSeen460=new Set(),forgeCamera460=0,forgeArea460=-1,forgeAreaUntil460=0,forgeSafe460=null,forgeTravel460=false;
let forgeDoors460=[],forgeTrial460={stage:'idle',clock:0,lava:4000};
let forgeSolids460=[],forgeStars460=[],forgeVents460=[],forgePresses460=[],forgeLava460=[],forgeBelts460=[],forgeNectar460=[],forgeRelics460=[];
const forgeRoomAt460=(x,y)=>{const direct=forgeRooms460.find(q=>x>=q.x&&x<q.x+FW460&&y>q.f-FH460+2&&y<=q.f+5);if(direct)return direct;for(const a of forgeLava460){const q=forgeRooms460[a.room];if(q&&x>=a.x-24&&x<=a.x+a.w+24&&y>q.f+5&&y<=q.f+135)return q;}return forgeRooms460[Math.min(31,Math.max(0,Math.floor((y-610+FH460)/FH460)*8+Math.floor(x/FW460)))];};
function forgeLoad460(){try{const a=JSON.parse(localStorage.getItem(FORGE460_KEY));if(a?.region!=='factory04'||a.schema!==4)return null;const s=forgeFresh460();for(const k of ['wheel','chain','guard','archive','broken','trial'])s[k]=a[k]===true;s.power=a.power===true&&s.wheel&&s.chain;s.sentryRelays20=s.guard?3:Number.isInteger(a.sentryRelays20)?a.sentryRelays20&3:0;s.checkpoint=forgeLampIds460.includes(a.checkpoint)?a.checkpoint:0;for(const [k,max] of [['stars',500],['seen',32],['notes',32],['nectar',32],['relics',32],['lamps',32]])s[k]=Array.isArray(a[k])?[...new Set(a[k].filter(x=>Number.isInteger(x)&&x>=0&&x<max))]:s[k];s.notes=s.notes.filter(id=>forgeNotes460[id]);s.lamps=s.lamps.filter(id=>forgeLampIds460.includes(id));s.relics=s.relics.filter(id=>[9,24,25,27,28].includes(id));if(!s.lamps.includes(0))s.lamps.unshift(0);s.supplies452=a.supplies452;supplyState452(s);s.lockers22=Array.isArray(a.lockers22)?a.lockers22.filter(n=>Number.isInteger(n)&&n>=0&&n<16):[];s.doorsSeen22=Array.isArray(a.doorsSeen22)?a.doorsSeen22.filter(x=>typeof x==='string').slice(0,40):[];return s}catch{return null}}
function forgeSave460(){if(level!==2)return false;forge460.stars=collect.filter(s=>s.got).map(s=>s.emberId);forge460.seen=[...forgeSeen460];try{localStorage.setItem(FORGE460_KEY,JSON.stringify(forge460));return true}catch{forgeSay460('本次发现已生效，浏览器没有保存成功。请勿关闭页面');return false}}
function forgeSay460(s,d=4){forgeNotice460=s;forgeUntil460=time+d}
function forgePlace460(x,f){Object.assign(player,{x,y:f-player.h,vx:0,vy:0,on:true,jumps:0,dash:0,dashReady:true,inv:1.5,attack:0,attackCD:0,shootCD:0,attackWindow:0});cam=Math.max(0,Math.min(WORLD-W/scale,x-W/scale*.5));forgeCamera460=f-H/scale*.70;camY=0;camVelocity=0;shots=[];enemyShots=[];attackBufferTime=0;resetButtons();forgeSafe460={x,f};}
function forgeSpawn460(){const p=forgePoint460(forge460.checkpoint);forgePlace460(p.x,p.y);player.hp=growthMaxHp30();checkpoint=player.x;hpEl.textContent=growthHpText30()}
function forgeGeometry460(){
 forgeSolids460=[];forgeStars460=[];forgeVents460=[];forgePresses460=[];forgeLava460=[];forgeBelts460=[];forgeNectar460=[];forgeRelics460=[];
 const solid=(x,y,w,h,kind='deck',room=-1)=>forgeSolids460.push({x,y,w,h,emberWall:kind==='wall',kind,room});
 for(const q of forgeRooms460){const {id,x,f}=q,down=forgeVertical460.some(([a])=>a===id),up=forgeVertical460.some(([,b])=>b===id);
  // Concrete floor openings align with real maintenance shafts, not teleport doors.
  if(down){const hole=forgeShaftOffset460(q);solid(x,f,hole,42,'deck',id);solid(x+hole+290,f,1800-hole-290,42,'deck',id)}
  else if(!up&&[3,6,9,11,20,25,28,29].includes(id)){solid(x,f,870,42,'deck',id);solid(x+1050,f,750,42,'deck',id);forgeLava460.push({x:x+870,y:f+90,w:180,h:150,room:id});}
  else solid(x,f,1800,42,'deck',id);
  if(q.r===0)solid(x,f-FH460,1800,38,'wall',id);
  if(q.c===0)solid(x-28,f-FH460,28,FH460+42,'wall',id);
  if(q.c===7)solid(x+1800,f-FH460,28,FH460+42,'wall',id);
  if(q.c<7)solid(x+1780,f-FH460,20,forgeEdges460.some(e=>e.a===id&&!e.vertical)?FH460-210:FH460,'wall',id);
  if(up){for(let i=1;i<=6;i++)solid(x+forgeStairOffset460(q,i),f-(i===6?730:i*125),id===31&&i===6?180:200,24,'stair',id);}
  else if(!down&&![0,1,2,12,14,16,26,31].includes(id)){
   const variants=[[[230,125,240],[560,250,260],[1130,135,260]],[[240,150,300],[650,285,220],[1220,150,270]],[[300,125,220],[650,240,330],[1210,350,260]],[[250,140,260],[620,140,330],[1210,260,250]]];
   for(const [dx,dy,w] of variants[id%4]){
    if(id===24&&dx===560){forgeStars460.push([490,f-35]);continue}
    solid(x+dx,f-dy,w,24,'catwalk',id);forgeStars460.push([x+dx+w*.5,f-dy-35]);
   }
  }
  // Every chamber has discoveries on its traversable floor, not leftovers in empty air.
  for(const dx of down?[290,550,1640]:[320,650,1540])forgeStars460.push([x+dx,f-35,1]);
  if(up)for(const i of [2,4,6])forgeStars460.push([x+forgeStairOffset460(q,i)+100,f-(i===6?730:i*125)-35]);
  if([3,4,9,11,13,17,20,21,25,28,29,30].includes(id))forgeVents460.push({x:x+(down?450:down===false&&up?560:1250),y:f,phase:id*.67,room:id});
  if([6,20,22,29].includes(id)){forgePresses460.push({x:x+1260,y:f,phase:id*.41,room:id});forgeBelts460.push({x:x+1120,y:f,w:440,dir:id%2?1:-1});}
  const flaskX={1:390,16:480,24:1510}[id];if(flaskX)forgeNectar460.push({id,x:x+flaskX,y:f-26});
 }
 forgeRelics460=[{id:9,x:9%8*1800+410,y:forgeRooms460[9].f-185,name:'守炉人的保温壶',detail:'收下时补一瓶星露瓶。星灯休息时至少补到一瓶，上限两瓶。'},{id:24,x:180,y:forgeRooms460[24].f-35,name:'无名工匠名册',detail:'地图中整理八处铭文的已读进度，并显示未读铭文所在区域名。它记录工人留下的故事。'},{id:27,x:forgeRooms460[27].x+1100,y:forgeRooms460[27].f-410,name:'星核透镜',detail:'地图上显示与你当前房间相邻、尚未进入的通道。'}];
 // The transmission coupling is reached through its service gallery, above the floor route.
 for(const [dx,dy,w] of [[960,120,240],[1340,240,260],[1080,360,240],[1370,480,260]]){solid(9000+dx,610-dy,w,24,'catwalk',5);forgeStars460.push([9000+dx+w*.5,610-dy-35]);}
 // Put optional rewards on actual authored perches.
 // Rewards use the existing workbench and maintenance-shaft landings.
 solid(650,forgeRooms460[24].f-FH460,30,FH460-205,'wall',24);
 // Keep the existing collectible id while clearing the corroded grille silhouette.
 const grilleStar=forgeStars460.find(a=>a[0]===650&&a[1]===forgeRooms460[24].f-35);if(grilleStar)grilleStar[0]=590;
 forgeStars460.push([forgeRooms460[2].x+500,forgeRooms460[2].f-35]);
 forgeRelics460.push({id:28,x:forgeRooms460[20].x+1590,y:forgeRooms460[20].f-35,name:'耐热瓶套',detail:'使用星露瓶后至少获得 0.6 秒受伤保护。'});
}
function forgeSync460(){
 const old=new Map(forgeDoors460.map(d=>[d.id,d]));forgeDoors460=[];
 const door=(id,x,y,w,h,gate)=>{const was=old.get(id),open=(gate==='break'?forge460.broken:forge460[gate])===true;forgeDoors460.push({id,x,y,w,h,gate,hp:gate==='break'?(was?.hp??3):undefined,maxHp:3,progress:was?Math.max(0,Math.min(1,was.progress)):open?1:0,target:open?1:0});};
 for(const e of forgeEdges460)if(e.gate){const a=forgeRooms460[e.a];door('edge'+e.a,a.x+1780,a.f-210,20,210,e.gate);}
 const q=forgeRooms460[31];door('terrace',q.x+1600,q.f-FH460+42,28,FH460-42,'guard');
 const n=forgeRooms460[24];door('relic',n.x+650,n.f-205,30,205,'break');
 forgeApplyDoors460();
}
function forgeApplyDoors460(){platforms=platforms.filter(p=>!p.emberShortcut);for(const d of forgeDoors460){const hh=d.h*(1-d.progress);if(hh>2)platforms.push({x:d.x,y:d.y,w:d.w,h:hh,emberWall:true,emberGate:true,emberShortcut:true,doorId:d.id,gate:d.gate});}

}
function forgeInit460(){WORLD=14400;forge460=forgeResume460?(forgeLoad460()||forgeFresh460()):forgeFresh460();forgeResume460=false;forgeMap460=false;forgeMapPanel460.hidden=true;forgeTravel460=false;forgeTarget460=null;forgeSeen460=new Set(forge460.seen);forgeBloom460=forge460.power?12:0;forgeArea460=-1;forgeDoors460=[];forgeTrial460={stage:'idle',clock:0,lava:4000};forgeGeometry460();platforms=forgeSolids460.map(p=>({...p}));spikes=[];saws=[];lasers=[];meteorites=[];windZones=[];bouncePads=[];boss=null;bossMarks=[];collect=forgeStars460.map(([x,y,filler],emberId)=>({x,y,emberId,got:forge460.stars.includes(emberId),filler})).filter(s=>!s.filler||s.got);
 enemies=[];for(const q of forgeRooms460){if([0,1,2,10,12,14,16,24,26,31].includes(q.id))continue;for(let i=0;i<2;i++){const type=q.id===23?'knight':i===0?'crawler':q.id%3===0?'archer':'knight',dx=i===0?330:1620;enemies.push({x:q.x+dx,y:q.f-30,baseY:q.f-30,l:q.x+(i===1&&forgeVertical460.some(([a])=>a===q.id)?Math.max(dx-110,forgeShaftOffset460(q)+310):dx-110),r:q.x+dx+110,v:i===0?58:-40,vel:0,turn:0,hp:q.id===23?8:type==='crawler'?3:4,flash:0,alive:q.id!==23||!forge460.guard,type,cool:2,room:q.id,emberGuard:q.id===23});}}
 srForgeExtras21();forgeSync460();forgeSpawn460();score=collect.filter(s=>s.got).length;total=collect.length;forgeSay460(forge460.wardenDown17&&!forge460.wardenReward18?'阿格尼斯已停机 · 回炉心机庭拾取星核':'烬星熔城 · 城门右侧是守炉人的休息所',5);}
const setupBefore460=setup;setup=function(){setupBefore460();if(level===2){forgeInit460();stats.textContent=`✦ ${score} / ${total} · 第三章：烬星熔城`;status.textContent='烬星熔城 · 机庭苏醒'}};
const journeyBefore460=journey452;journey452=function(){return level===2?forge460:journeyBefore460()};
const saveBefore460=journeySave452;journeySave452=function(){return level===2?forgeSave460():saveBefore460()};
const noticeBefore460=journeyNotice452;journeyNotice452=function(s){if(level===2)forgeSay460(s);else noticeBefore460(s)};
const hurtBefore460=hurt;hurt=function(){if(level!==2)return hurtBefore460();if(player.inv>0||srVigil21())return;player.hp--;player.inv=1.3;shake=5;burst(player.x+14,player.y+20,'#ffc18b',12);if(player.hp<=0){forgeResetTrial460();forgeSpawn460();forgeSay460('返回最近星灯 · 机关与发现保留')}hpEl.textContent=growthHpText30()};
const forgeNotePoint460=id=>forgePoint460(id,id===9?210:420);
const forgeNear460=(x,y,r=80)=>Math.abs(player.x+14-x)<r&&Math.abs(player.y+player.h-y)<38&&player.on;
const FORGE_LAMP_DX22={0:420,1:1150,2:1550,9:760,10:900,14:900,15:740,16:760,19:720,21:900,22:200,24:1220,26:1180,28:1260,30:900,31:900};
const forgePoint460=(id,dx=180)=>({x:forgeRooms460[id].x+(dx===180&&FORGE_LAMP_DX22[id]!=null?FORGE_LAMP_DX22[id]:id===4&&dx===180?1520:dx),y:forgeRooms460[id].f});
function forgeInteract460(){if(level!==2||!playing||tutorialOpen455||window.stardustSettingsPaused||portraitPaused||!forgeTarget460)return;const t=forgeTarget460;
 if(t.kind==='lamp'){
  forge460.checkpoint=t.id;if(!forge460.lamps.includes(t.id))forge460.lamps.push(t.id);
  player.hp=growthMaxHp30();if(forge460.relics.includes(9))supplyState452(forge460).bottles=Math.max(1,supplyState452(forge460).bottles);hpEl.textContent=growthHpText30();
  if(forgeSave460())forgeSay460(forgeRooms460[t.id].name+' · 星灯已保存，生命恢复');
  forgeUi460();return;
 }
 if(t.kind==='archive'){forge460.archive=true;forgeSync460();forgeSay460('地热井西门锁扣已解除 · 可直接往返星核观测室');}
 if(t.kind==='trial'){forgeStartTrial460();}
 if(t.kind==='keeper'){forgeSay460(!forge460.power?'守炉人 · 阿岑：沿亮铜管向东，上层接传动，下层开冷却阀。两路都能绕回中央炉厅。':'阿岑：城市终于有了心跳。中转站的车能送你回亮过的灯，东端还有守卫没停下来。',9);}
 if(t.kind==='wheel'||t.kind==='chain'){forge460[t.kind]=true;forgeSync460();forgeSay460(t.kind==='wheel'?'冷却水接入主炉 · 沿蓝绿回水管可以返回中央炉厅':'传动总轴已咬合 · 沿铜色动力线可以返回中央炉厅',6);burst(player.x+15,player.y,'#f5d298',28);}
 if(t.kind==='console'){if(!forge460.wheel||!forge460.chain){forgeSay460('中央炉：'+(!forge460.chain?'传动未接通　':'')+(!forge460.wheel?'冷却未接通':'')+' · 地图可查看已发现的线路');return}if(!forge460.power){forge460.power=true;forgeBloom460=0;forgeSync460();forgeSay460('熔城重新呼吸 · 炉心机庭需要双哨与西线联锁，打开区域图查看',7);shake=4;burst(player.x+150,player.y-160,'#ffe4ac',40);}else forgeSay460('炉火稳定 · 东门运输线已经开放');}
 if(t.kind==='return'){forgeSave460();menu21.launch({chapter:1,resume:!!forestLoad()},{direct:true});return;}
 if(t.kind==='note'){if(!forge460.notes.includes(t.id))forge460.notes.push(t.id);forgeSay460(forgeNotes460[t.id].join(' · '),10);}
 if(t.kind==='travel'){if(!forge460.power)forgeSay460('货运调度台尚无动力。中央炉启动后，可搭车前往已点亮的星灯。',6);else{forgeSave460();forgeShowMap460(true,true);return}}
 if(t.kind==='vista'&&forge460.wardenDown17)forgeSay460('阿格尼斯已停机，烬星熔城的最后一班结束了。',8);
 forgeSave460();forgeUi460();}
function forgeBefore460(dt){
 if(typeof forgeAct2HatchOpen78==='function')forge460.act2Open78=forgeAct2HatchOpen78();
 for(const d of forgeDoors460){d.target=(d.gate==='break'?forge460.broken:forge460[d.gate])===true?1:0;d.progress=Math.max(0,Math.min(d.target,d.progress+Math.max(0,dt)*.85));}forgeApplyDoors460();forgeTrialTick460(dt);
 for(const e of enemies)if(e.type==='archer'&&(Math.abs(player.y-e.y)>100||forgeRoomAt460(player.x+14,player.y+player.h).id!==e.room))e.cool=Math.max(e.cool,1);
 enemyShots=enemyShots.filter(s=>!platforms.some(b=>overlap({x:s.x+(s.vx||0)*dt-3,y:s.y+(s.vy||0)*dt-3,w:6,h:6},b)));
 for(const b of forgeBelts460)if(forge460.power&&player.on&&Math.abs(player.y+player.h-b.y)<3&&player.x>b.x&&player.x+player.w<b.x+b.w)player.x+=b.dir*42*dt;
 forgeBloom460=Math.min(12,forgeBloom460+dt);
 const h=H/scale,screenY=player.y+23-forgeCamera460;let target=forgeCamera460;if(screenY<h*.35)target=player.y+23-h*.35;else if(screenY>h*.72)target=player.y+23-h*.72;forgeCamera460+=(target-forgeCamera460)*Math.min(1,dt*7);
}
function forgeHazardPhase460(a){const t=(time+a.phase)%5;return {warn:t>=2.3&&t<3.2,hit:t>=3.2&&t<3.95,t}}
function forgeAfter460(){
 const q=forgeRoomAt460(player.x+14,player.y+player.h);forgeTarget460=null;
 const candidates=[{kind:'return',id:0,...forgePoint460(0,100)},{kind:'keeper',id:1,...forgePoint460(1,650)},{kind:'console',id:2,...forgePoint460(2,590)},{kind:'chain',id:5,x:9000+1510,y:610-480},{kind:'wheel',id:21,...forgePoint460(21,400)},{kind:'travel',id:14,...forgePoint460(14,620)},{kind:'vista',id:31,...forgePoint460(31,1774)},{kind:'archive',id:28,...forgePoint460(28,forgeLatchOffset16)},{kind:'trial',id:28,...forgePoint460(28,620)}];
 for(const id of forgeLampIds460)candidates.push({kind:'lamp',id,...forgePoint460(id)});
 for(const id of Object.keys(forgeNotes460).map(Number))candidates.push({kind:'note',id,...forgeNotePoint460(id)});
 for(const t of candidates)if(forgeNear460(t.x,t.y)&&!(['wheel','chain','archive'].includes(t.kind)&&forge460[t.kind])&&!(t.kind==='trial'&&(forge460.trial||forgeTrial460.stage!=='idle'))&&!(t.kind==='vista'&&!forge460.guard)){forgeTarget460=t;break}
 if(q.id!==forgeArea460){forgeArea460=q.id;forgeAreaUntil460=time+3.5;}
 if(!forgeSeen460.has(q.id)){forgeSeen460.add(q.id);forgeSave460();}
 for(const a of forgeVents460)if(a.room===q.id&&forgeHazardPhase460(a).hit&&overlap(player,{x:a.x-22,y:a.y-155,w:44,h:155}))hurt('env');
 for(const a of forgePresses460)if(forge460.power&&a.room===q.id&&forgeHazardPhase460(a).hit&&overlap(player,{x:a.x-48,y:a.y-80,w:96,h:80}))hurt('env');
 let fell=player.y>610+3*FH460+220,fellLava=null;
 for(const a of forgeLava460)if((a.room===q.id||forgeLavaRelevant10(a))&&overlap(player,{x:a.x+2,y:a.y-18,w:Math.max(8,a.w-4),h:a.h+18})){fell=true;fellLava=a;break;}
 if(fell){const safe=forgeSafe460?{...forgeSafe460}:null,alive=player.hp>1,prevCam=cam,prevBy=forgeCamera460;if(fellLava)burst(player.x+14,fellLava.y,'#ffb868',18);player.inv=0;hurt('env');if(alive&&safe){forgePlace460(safe.x,safe.f);if(Math.abs(safe.x-prevCam-W/scale*.5)<FW460*.8&&Math.abs(safe.f-prevBy-H/scale*.7)<FH460*.8){cam=prevCam;forgeCamera460=prevBy;}}forgeSay460('避开熔沟与深井 · 返回刚才的落脚处，损失一颗心');}
 if(player.on){const px=player.x+player.w*.5,py=player.y+player.h;const onSolid=platforms.some(b=>!b.gone&&!b.crumble&&!b.crumble22&&!b.moving&&!b.hook22&&!b.crane22&&!b.release13&&!b.fold132&&!b.emberGate&&px>=b.x+14&&px<=b.x+b.w-14&&Math.abs(py-b.y)<6);const nearDanger=platforms.some(b=>b.emberGate&&Math.abs(px-b.x)<58)||forgeLava460.some(a=>Math.abs(py-(a.y-24))<48&&px>a.x-36&&px<a.x+a.w+36);if(onSolid&&!nearDanger)forgeSafe460={x:player.x,f:py};}
 for(const a of forgeNectar460)if(!forge460.nectar.includes(a.id)&&Math.hypot(player.x+14-a.x,player.y+22-a.y)<35&&refillFlask452()){
  forge460.nectar.push(a.id);forgeSave460();burst(a.x,a.y,'#b2f4fb',18);
 }
 for(const a of forgeRelics460)if((a.id!==28||forge460.trial)&&!forge460.relics.includes(a.id)&&Math.hypot(player.x+14-a.x,player.y+22-a.y)<38){forge460.relics.push(a.id);if(a.id===9)supplyState452(forge460).bottles=Math.min(2,supplyState452(forge460).bottles+1);forgeSay460(a.name+' · '+a.detail,9);forgeSave460();}
 if(collect.filter(s=>s.got).length!==forge460.stars.length)forgeSave460();forgeUi460();
}
const updateBefore460=update;update=function(dt){if(level!==2)return updateBefore460(dt);forgeBefore460(dt);updateBefore460(dt);forgeBreakTick460();forgeAfter460();};
function forgeGoal460(){return !forge460.chain&&!forge460.wheel?'唤醒工厂：接通东侧传动与下层冷却，再回中央炉厅。':!forge460.chain?'冷却已接通 · 寻找上层传动总室。':!forge460.wheel?'传动已接通 · 寻找下层冷却总阀。':!forge460.power?'两路已经就绪 · 回中央炉厅启动熔炉。':!forge460.guard?'城市已苏醒 · 东段货运与双哨关已开放。':'余烬眺台已经开放 · 可继续探索支路与档案。'}
const forgeHud460=document.createElement('div');forgeHud460.id='forgeHud460';forgeHud460.hidden=true;forgeHud460.innerHTML='<div id="forgeNotice460" role="status"></div><button id="forgeAction460"></button><nav><button id="forgeMapButton460">地图 · M / Tab</button><button id="forgeHeal460">✦ 星露瓶 · H</button><button id="forgeBag460">行囊 · Q</button></nav>';document.body.appendChild(forgeHud460);
const forgeMapPanel460=document.createElement('section');forgeMapPanel460.id='forgeMap460';forgeMapPanel460.hidden=true;forgeMapPanel460.setAttribute('role','dialog');forgeMapPanel460.setAttribute('aria-modal','true');forgeMapPanel460.innerHTML='<article><header><h2>烬星熔城 · 区域图</h2><button id="forgeMapClose460">返回 · Esc / M / Tab</button></header><p id="forgeGoal460"></p><svg id="forgeMapSvg460" viewBox="0 0 1120 530" role="img" aria-label="已探索的房间、实体通道、星灯与当前位置"></svg><p>金点：你　菱形：星灯　连接线：实际通道　虚线轮廓：已发现入口，内部尚未探索</p><p id="forgeStates460"></p><div id="forgeTravel460"></div><details><summary>已收录的工厂手记 · Enter 展开</summary><div id="forgeNotes460"></div></details></article>';document.body.appendChild(forgeMapPanel460);
const forgeStyle460=document.createElement('style');forgeStyle460.textContent='.ember-playing460 #explorerDock455{display:none!important}#forgeHud460[hidden],#forgeMap460[hidden]{display:none!important}#forgeHud460{position:fixed;z-index:12;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:7px;width:max-content;max-width:min(610px,92vw);pointer-events:none}#forgeHud460 nav{display:flex;gap:5px;background:#121c24ed;padding:5px;border:1px solid #806b51;border-radius:11px}#forgeHud460 button,#forgeMap460 button{pointer-events:auto;background:#29333b;color:#f5dfc4;border:1px solid #a48d68;border-radius:7px;padding:8px 12px;font:600 13px system-ui}#forgeNotice460{padding:9px 15px;background:#14212bf2;color:#f6dfbc;border:1px solid #7c6956;border-radius:10px;font:14px/1.6 system-ui;text-align:center;max-width:90vw}#forgeNotice460:empty{display:none}#forgeAction460[hidden]{display:none}#forgeMap460{position:fixed;inset:0;z-index:120;background:#080f18f5;display:grid;place-items:center;padding:16px;box-sizing:border-box}#forgeMap460 article{box-sizing:border-box;width:min(1120px,96vw);max-height:96vh;overflow:auto;background:#15212a;border:1px solid #947d60;border-radius:14px;padding:20px;color:#ecd8bd;font:14px/1.6 system-ui}#forgeMap460 header{display:flex;justify-content:space-between;align-items:center;gap:16px}#forgeMap460 h2{font-size:23px;margin:0}#forgeMap460 svg{width:100%;background:#0b141d;border-radius:10px}#forgeMap460 summary{cursor:pointer}#forgeMap460 button:focus-visible,#forgeMap460 summary:focus-visible{outline:3px solid #ffe1a0;outline-offset:3px}#forgeTravel460{display:flex;flex-wrap:wrap;gap:7px}#forgeNotes460 p{padding:9px 13px;border-left:2px solid #af9873;background:#1f2c35} @media(max-height:450px){#forgeHud460{gap:4px;bottom:5px}#forgeHud460 button{padding:5px 9px;font-size:11px}#forgeNotice460{padding:5px 10px;font-size:12px}#forgeMap460 article{padding:12px}}';document.head.appendChild(forgeStyle460);
const forgeLabels460={return:'返回幽蓝深林',keeper:'守炉人 · 阿岑',lamp:'星灯 · 休息／保存',note:'阅读工厂手记',archive:'解除检修门锁扣',trial:'热井稳压 · 可选解谜',wheel:'接通冷却总阀',chain:'接通传动总轴',console:'中央炉 · 检查／启动',travel:'货运调度 · 搭车',vista:'眺望山外'};
function forgeUi460(){document.body.classList.toggle('ember-playing460',level===2&&playing);const visible=level===2&&playing&&!tutorialOpen455&&!portraitPaused&&!window.stardustSettingsPaused;forgeHud460.hidden=!visible;if(!visible)return;document.getElementById('forgeNotice460').textContent=time<forgeUntil460?forgeNotice460:'';const a=document.getElementById('forgeAction460');a.hidden=!forgeTarget460;a.textContent=(forgeLabels460[forgeTarget460?.kind]||'')+' · R';flaskButton452(document.getElementById('forgeHeal460'),supplyState452(forge460),true);}
document.getElementById('forgeAction460').onclick=forgeInteract460;document.getElementById('forgeHeal460').onclick=useFlask452;document.getElementById('forgeBag460').onclick=openBag459;
function forgeShowMap460(open,travel=false){if(open&&(level!==2||!playing||tutorialOpen455||portraitPaused||window.stardustSettingsPaused))return;forgeMap460=open;forgeTravel460=open&&travel;forgeMapPanel460.hidden=!open;tutorialOpen455=open;resetButtons();if(open){stopBgm();document.getElementById('forgeGoal460').textContent=forgeGoal460();document.getElementById('forgeStates460').textContent=`已探索 ${forgeSeen460.size}/32 房间 · `+(forge460.chain?'✓':'○')+' 传动　'+(forge460.wheel?'✓':'○')+' 冷却　'+(forge460.power?'✓':'○')+' 中央炉　'+(forge460.guard?'✓':'○')+' 双哨';
 const discovered=new Set(forgeSeen460);if(forge460.relics.includes(27))for(const e of forgeEdges460){if(forgeSeen460.has(e.a))discovered.add(e.b);if(forgeSeen460.has(e.b))discovered.add(e.a);}let s='';const rect=q=>({x:15+q.c*138,y:25+q.r*121});
 for(const e of forgeEdges460){if(!forgeSeen460.has(e.a)&&!forgeSeen460.has(e.b))continue;if(!forge460.relics.includes(27)&&!(forgeSeen460.has(e.a)&&forgeSeen460.has(e.b)))continue;const a=rect(forgeRooms460[e.a]),b=rect(forgeRooms460[e.b]);s+=`<path d="M${a.x+61} ${a.y+40} L${b.x+61} ${b.y+40}" stroke="${e.gate&&!forge460[e.gate]?'#d89d65':'#6e9196'}" stroke-width="5" fill="none"/>`;}
 for(const q of forgeRooms460){if(!discovered.has(q.id))continue;const {x,y}=rect(q),seen=forgeSeen460.has(q.id),pal=forgePalette460[q.district];s+=`<rect x="${x}" y="${y}" width="122" height="80" rx="9" fill="${seen?pal[0]:'#101a22'}" stroke="${seen?pal[1]:'#50616a'}" stroke-width="2" ${seen?'':'stroke-dasharray="4 5"'}/>`;if(seen){s+=`<text x="${x+61}" y="${y+31}" fill="${pal[2]}" text-anchor="middle" font-size="13">${q.name}</text>`;if(forgeLampIds460.includes(q.id))s+=`<path d="M${x+26} ${y+49}l6 8 -6 8 -6 -8Z" fill="${forge460.lamps.includes(q.id)?'#b2f8df':'#657c79'}"/>`;if(q.id===5||q.id===21)s+=`<text x="${x+65}" y="${y+62}" fill="#ddc792" text-anchor="middle" font-size="11">${q.id===5?(forge460.chain?'传动 ✓':'传动 ○'):(forge460.wheel?'冷却 ✓':'冷却 ○')}</text>`;}}
 const q=forgeRoomAt460(player.x+14,player.y+player.h),a=rect(q);s+=`<circle cx="${a.x+61}" cy="${a.y+57}" r="6" fill="#ffe4a0" stroke="#fff8dd" stroke-width="2"/>`;document.getElementById('forgeMapSvg460').innerHTML=s;
 document.getElementById('forgeNotes460').innerHTML=(forge460.relics.includes(24)?'<p>工厂铭文 '+forge460.notes.length+'/8 · '+Object.keys(forgeNotes460).map(Number).map(id=>(forge460.notes.includes(id)?'✓ ':'○ ')+forgeRooms460[id].name).join(' / ')+'</p>':'')+forge460.notes.map(id=>`<p><b>${forgeNotes460[id][0]}</b><br>${forgeNotes460[id][1]}</p>`).join('')||'<p>阅读有纸页图案的工厂铭牌后，会在这里收录。</p>';
 const t=document.getElementById('forgeTravel460');t.innerHTML='';if(forgeTravel460)for(const id of forge460.lamps){const b=document.createElement('button');b.textContent='搭车：'+forgeRooms460[id].name+forgeLockerMark22(id);b.onclick=()=>{forgeShowMap460(false);const p=forgePoint460(id);forgePlace460(p.x,p.y);forgeSay460('货运列车抵达 · '+forgeRooms460[id].name);};t.appendChild(b);}document.getElementById('forgeMapClose460').focus();}else if(playing)resumeMusicAtPosition();forgeUi460();}
document.getElementById('forgeMapButton460').onclick=()=>forgeShowMap460(true);document.getElementById('forgeMapClose460').onclick=()=>forgeShowMap460(false);
const closeBefore460=closeLesson455;closeLesson455=function(){if(forgeMap460)forgeShowMap460(false);else closeBefore460()};
UIManager.game(e=>{
 if(playing&&level===2&&!portraitPaused&&!window.stardustSettingsPaused&&!tutorialOpen455&&e.code==='KeyR'){
  if(!e.repeat)forgeInteract460();return true;
 }
});
const hudBefore460=supplyHud452;supplyHud452=function(){hudBefore460();forgeUi460()};
addEventListener('beforeunload',()=>{if(level===2&&playing)forgeSave460()});
function forgeGear460(x,y,r,powered){g.save();g.translate(x,y);g.rotate(powered?time*.35:0);g.strokeStyle=powered?'#bfa77b':'#56646b';g.lineWidth=Math.max(4,r*.09);g.beginPath();g.arc(0,0,r,0,7);g.stroke();for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillStyle=powered?'#8e8166':'#3b4b55';g.fillRect(-r*.07,-r-5,r*.14,13);g.fillRect(-3,-r,6,r)}g.fillStyle='#15232e';g.beginPath();g.arc(0,0,r*.2,0,7);g.fill();g.restore();}
function forgePlate460(x,y,w,h,col,r=5){g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();}
function forgeLine460(points,col,width=3){g.strokeStyle=col;g.lineWidth=width;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();}
function forgeLandmark460(q){
 const {x,f,landmark:k,district:d}=q,pal=forgePalette460[d],on=forge460.power;
 g.save();g.translate(x,f);const pipe=(xx,yy,w,h)=>{forgePlate460(xx,yy,w,h,'#12222b',7);forgePlate460(xx+3,yy+2,Math.max(2,w-7),Math.max(3,h-7),pal[1]+'55',4)};
 // All large scenery is anchored to room/world coordinates. No screen-edge chains.
 if(k==='furnace'||k==='heart'){
  const cx=390;const halo=g.createRadialGradient(cx,-230,10,cx,-230,400);halo.addColorStop(0,on?'#ed9c4c55':'#a45f3525');halo.addColorStop(1,'#ea8f4400');g.fillStyle=halo;g.fillRect(-10,-630,800,700);
  forgePlate460(150,-550,480,550,'#14222b',40);const shell=g.createLinearGradient(150,0,630,0);shell.addColorStop(0,'#69706c');shell.addColorStop(.24,'#45525a');shell.addColorStop(1,'#1c2b36');forgePlate460(172,-535,435,520,shell,65);
  forgePlate460(240,-450,290,355,on?'#ba673b':'#48352f',95);forgePlate460(270,-405,230,285,on?'#f4b66c':'#6d4531',75);
  for(let i=0;i<6;i++)forgePlate460(275+i*40,-405,10,285,'#24323bd9',3);
  for(const yy of [-455,-100]){forgePlate460(151,yy,470,25,'#31414c',4);forgePlate460(151,yy,470,4,pal[1]);}
  pipe(115,-360,36,330);pipe(629,-480,40,450);forgePlate460(130,-25,520,25,'#727468',7);
  forgeLine460([[640,-460],[700,-460],[700,-650],[1760,-650]],on?'#e2bd7d':'#5e6f74',8);
 }else if(k==='keeper'){
  forgePlate460(330,-300,520,300,'#222e37',26);forgeLine460([[310,-300],[590,-450],[870,-300]],'#b2a17d',12);forgePlate460(380,-245,180,150,'#d3a06466',40);g.fillStyle='#e8c997';g.fillRect(393,-232,150,4);g.fillRect(465,-240,4,138);
  forgePlate460(590,-220,160,220,'#101d26',65);forgePlate460(850,-95,210,95,'#35434b');forgePlate460(870,-85,170,5,'#b7a786');
  g.fillStyle='#d6b988';g.font='20px system-ui';g.textAlign='center';g.fillText('守 炉 人 休 息 所',600,-326);
 }else if(['flywheel','engine','switch'].includes(k)){
  forgePlate460(130,-510,510,510,'#162630',15);forgeLine460([[155,-500],[155,-30],[620,-30]],'#65808a',6);forgeGear460(365,-260,165,on||k==='engine'&&forge460.chain);forgeGear460(580,-400,86,on);forgeLine460([[360,-260],[360,-570],[1700,-570]],on?'#ddbe84':'#6c7b7e',12);
  for(let i=0;i<4;i++){forgePlate460(140+i*112,-73,86,45,'#33434c');g.fillStyle=on?'#edcb85':'#73816f';g.fillRect(154+i*112,-60,58,7);}
 }else if(['condenser','pump','pressure','valve','filter'].includes(k)){
  for(let i=0;i<3;i++){const xx=160+i*150;forgePlate460(xx,-440-i%2*70,110,440+i%2*70,'#203c47',40);forgePlate460(xx+9,-420-i%2*70,12,360,'#84b2b45c',5);for(let j=0;j<4;j++)forgePlate460(xx-4,-350+j*95,118,12,'#536e74',3);}
  pipe(110,-520,560,28);pipe(110,-80,560,28);forgeGear460(665,-210,50,forge460.wheel);forgeLine460([[690,-205],[730,-205],[730,-65],[1720,-65]],forge460.wheel?'#91d0bd':'#4c7477',10);
 }else if(['reservoir','canal','sluice'].includes(k)){
  forgePlate460(80,-500,600,470,'#152d39',35);forgePlate460(110,-465,540,425,'#294b59',25);const water=g.createLinearGradient(0,-250,0,0);water.addColorStop(0,'#6b9c9e66');water.addColorStop(1,'#17313d');forgePlate460(110,-270,540,230,water,6);forgeLine460([[115,-270],[240,-267],[400,-275],[650,-270]],'#a1c3ba88',3);for(let i=0;i<5;i++)pipe(120+i*120,-480,13,450);forgeGear460(700,-310,70,forge460.wheel);
 }else if(['crane','train','signal','lift'].includes(k)){
  forgeLine460([[120,-20],[120,-600],[700,-600],[700,-380]],'#51636d',18);forgeLine460([[135,-585],[682,-585]],pal[1],3);forgePlate460(470,-385,220,95,'#5e6260',9);forgeLine460([[580,-290],[580,-200]],'#85918d',5);forgePlate460(300,-135,380,105,'#3e5058',12);for(const xx of [365,610]){g.fillStyle='#182732';g.beginPath();g.arc(xx,-28,30,0,7);g.fill();forgeGear460(xx,-28,21,on);}
  forgePlate460(220,-143,520,8,pal[1]);if(on){forgePlate460(360,-120,115,35,'#b8b89966');}for(let i=0;i<5;i++)forgePlate460(1530,-180-i*70,115,45,'#374a51');
 }else if(k==='homes'){
  for(let i=0;i<3;i++){const xx=70+i*210;forgePlate460(xx,-260-i%2*100,185,260+i%2*100,'#253b42',8);forgeLine460([[xx,-260-i%2*100],[xx+93,-325-i%2*100],[xx+185,-260-i%2*100]],'#728880',7);forgePlate460(xx+25,-220-i%2*85,55,70,'#c2ac7466',14);forgePlate460(xx+110,-120,50,120,'#111f29',23);}forgeLine460([[100,-400],[630,-390]],'#819183',2);for(let i=0;i<7;i++)forgePlate460(100+i*73,-397,32,42,'#6a7c7888',2);
 }else if(['books','archive','observatory'].includes(k)){
  if(k==='observatory'){g.strokeStyle='#728398';g.lineWidth=7;g.beginPath();g.arc(390,-250,220,Math.PI,Math.PI*2);g.stroke();forgeGear460(390,-250,142,on);forgeLine460([[390,-250],[550,-430]],'#adaca4',32);forgePlate460(360,-250,60,250,'#344552');}
  else for(let i=0;i<4;i++){const xx=90+i*145;forgePlate460(xx,-480,125,480,'#343749',8);for(let j=0;j<5;j++){forgePlate460(xx+8,-440+j*85,109,5,'#7b8390');for(let k2=0;k2<5;k2++)forgePlate460(xx+14+k2*19,-420+j*85,12,52,['#7a7978','#6a7b83','#928a79'][(i+j+k2)%3],2);}}
  forgeLine460([[160,-540],[620,-540]],'#c9b78355',3);
 }else if(['kiln','hammer','sentries'].includes(k)){
  forgePlate460(120,-420,530,420,'#25313a',60);forgePlate460(185,-340,395,295,'#2d2828',100);forgePlate460(220,-300,325,250,'#bc6e3a55',80);forgeLine460([[115,-420],[655,-420]],'#9b9784',12);for(let i=0;i<5;i++)pipe(150+i*100,-550,22,130);forgePlate460(265,-110,250,110,'#5a5b55',15);forgePlate460(240,-130,300,30,'#a69779',3);
 }else if(['coal','thermal','slag'].includes(k)){
  forgeLine460([[100,-70],[160,-610],[650,-610],[700,-70]],'#6b6c61',19);for(let i=0;i<5;i++)forgeLine460([[160,-560+i*100],[650,-470+i*100]],'#414d51',9);forgePlate460(200,-240,370,220,'#1c2a30',20);if(k==='thermal'){const z=g.createRadialGradient(380,-100,10,380,-100,300);z.addColorStop(0,'#e69b5555');z.addColorStop(1,'#b0653200');g.fillStyle=z;g.fillRect(80,-400,600,500);}else for(let i=0;i<7;i++)poly([[180+i*65,-20],[220+i*65,-120-i%3*15],[270+i*65,-20]],'#26343b');
 }else if(k==='vista'){
  g.fillStyle='#9a8b6355';g.beginPath();g.arc(1100,-350,230,0,7);g.fill();for(let i=0;i<5;i++)poly([[700+i*230,0],[950+i*210,-240-i%2*100],[1220+i*210,0]],'#273740');forgeLine460([[200,-180],[1650,-180]],'#879b96',4);
 }else{
  forgePlate460(120,-480,530,480,'#1b2d39',90);forgePlate460(175,-420,420,420,'#11232e',100);forgeLine460([[95,-480],[675,-480]],pal[1],10);forgeGear460(390,-335,75,on);
 }
 // Lamps and small joints belong to a wall, never a viewport border.
 for(const xx of [100,1730]){forgePlate460(xx,-200,5,160,'#52696f');forgePlate460(xx-9,-214,23,23,on?pal[2]:'#717a70',7);}g.restore();
}
function forgeBg460(view,h,by){const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#101d29');sky.addColorStop(1,'#485052');g.fillStyle=sky;g.fillRect(0,0,view,h);for(const [k,col] of [[.08,'#34434c'],[.26,'#283b48'],[.5,'#1c2d3a']]){g.save();g.translate(-cam*k,-by*k*.25);const base=h+by*k*.25+80;for(let i=Math.floor(cam*k/320)-1;i<(cam*k+view)/320+2;i++){const ht=200+(Math.sin(i*4.67)*.5+.5)*300,x=i*320;g.fillStyle=col;g.beginPath();g.moveTo(x,base);g.lineTo(x,base-ht);g.lineTo(x+60,base-ht-45);g.lineTo(x+175,base-ht);g.lineTo(x+220,base);g.fill();if(k===.26&&forge460.power){g.fillStyle='#d4a16e44';for(let j=0;j<3;j++)g.fillRect(x+52+j*38,base-ht+70,10,24);}}g.restore();}const glow=g.createRadialGradient(view*.12,h*.3,0,view*.12,h*.3,view*.8);glow.addColorStop(0,'#bd95651a');glow.addColorStop(1,'#00000000');g.fillStyle=glow;g.fillRect(0,0,view,h);}
const FORGE_STATE_LANDMARKS21=['furnace','heart','engine','keeper'];
// 暗角只在尺寸变化时重画一次，之后每帧贴图。
let forgeGradeCache21=null;
function forgeGrade21(view,h){
 const w=Math.max(1,Math.round(view/4)),hh=Math.max(1,Math.round(h/4));
 if(!forgeGradeCache21||forgeGradeCache21.width!==w||forgeGradeCache21.height!==hh){const c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d'),v=x.createRadialGradient(w/2,hh*.46,Math.min(w,hh)*.32,w/2,hh*.5,Math.max(w,hh)*.78);v.addColorStop(0,'#00000000');v.addColorStop(1,'#04070b80');x.fillStyle=v;x.fillRect(0,0,w,hh);forgeGradeCache21=c}
 g.drawImage(forgeGradeCache21,0,0,view,h);
}
// 预览78《熔脉明途》：场景隐引导三件套（克制旧黄铜与拉丝钢风格，零塑料感、零滤镜）
function forgeDrawGuidance78(q,pal){
 const {id,x,f}=q,on=!!forge460.power,reg=!!forge460.regulator12,ch=!!forge460.chain,wh=!!forge460.wheel;
 const rec=!!forge460.westRecords14,inter=!!forge460.westInterlock14,gd=!!forge460.guard,bossDone=!!forge460.wardenDown17;
 g.save();
 // 1) 四大主翼动态导流管灯（沿房间上部横梁轻盈流动，自然暗示当前主线方向）
 let flow=null;
 if(!ch&&[2,3,4].includes(id))flow={dir:1,col:'#f0c276',glow:'#ffe2a8'};
 else if(ch&&!on&&!reg&&id===2)flow={dir:0,col:'#f0c276',glow:'#ffe2a8'}; // 提示往下走塔底
 else if(ch&&!reg&&[10,9].includes(id))flow={dir:-1,col:'#f0c276',glow:'#ffe2a8'};
 else if(reg&&!wh&&[9,10,11,12,13].includes(id))flow={dir:1,col:'#7fdac8',glow:'#b9fff0'};
 else if(ch&&wh&&!on&&[3,4,5,11,12,13].includes(id))flow={dir:-1,col:id<8?'#f0c276':'#7fdac8',glow:'#ffe8ba'};
 else if(on&&!rec&&[18,19,27].includes(id))flow={dir:id===27?-1:1,col:'#c7b2f0',glow:'#ebdfff'};
 else if(on&&!rec&&[24,25].includes(id))flow={dir:1,col:'#c7b2f0',glow:'#ebdfff'};
 else if(on&&rec&&!inter&&[26,25].includes(id))flow={dir:-1,col:'#c7b2f0',glow:'#ebdfff'};
 else if(on&&!gd&&[14,15,22].includes(id))flow={dir:1,col:'#f29c74',glow:'#ffd0b2'};
 else if(on&&inter&&gd&&!bossDone&&[22,29].includes(id))flow={dir:1,col:'#ffe19c',glow:'#fff5d6'};
 if(flow){
  const cy=f-562,x0=x+76,x1=x+1724;
  g.strokeStyle='#15232c';g.lineWidth=7;g.beginPath();g.moveTo(x0,cy);g.lineTo(x1,cy);g.stroke();
  g.strokeStyle='#4e6068';g.lineWidth=2.5;g.beginPath();g.moveTo(x0,cy);g.lineTo(x1,cy);g.stroke();
  for(let bx=x0+80;bx<x1-40;bx+=240){
   g.fillStyle='#2a3b44';g.fillRect(bx-5,cy-6,10,12);
   g.fillStyle='#788a8c';g.fillRect(bx-3,cy-4,6,2);
  }
  if(flow.dir!==0){
   const step=260,shift=((time*88*flow.dir)%step+step)%step;
   for(let bx=x0+shift;bx<x1-20;bx+=step){
    const sg=g.createRadialGradient(bx,cy,1,bx,cy,18);
    sg.addColorStop(0,flow.glow);sg.addColorStop(.45,flow.col+'66');sg.addColorStop(1,flow.col+'00');
    g.fillStyle=sg;g.beginPath();g.arc(bx,cy,18,0,Math.PI*2);g.fill();
    g.fillStyle=flow.glow;g.beginPath();g.arc(bx,cy,3.2,0,Math.PI*2);g.fill();
    g.fillStyle=flow.col;g.beginPath();
    g.moveTo(bx+flow.dir*11,cy);g.lineTo(bx+flow.dir*5,cy-3.5);g.lineTo(bx+flow.dir*5,cy+3.5);g.closePath();g.fill();
   }
  }
 }
 // 2) 中央炉厅 (2)：四翼城脉黄铜状态墙板（抬头一眼读懂全城四大进度，高悬于扶手上方绝不遮挡）
 if(id===2){
  const bx=x+782,by=f-422,bw=248,bh=156;
  const body=g.createLinearGradient(bx,by,bx,by+bh);
  body.addColorStop(0,'#273842');body.addColorStop(.5,'#1b2b34');body.addColorStop(1,'#132028');
  forgePlate460(bx-5,by-5,bw+10,bh+10,'#0f1a22',10);
  forgePlate460(bx,by,bw,bh,body,8);
  g.strokeStyle='#968466';g.lineWidth=2;g.beginPath();g.roundRect(bx+1,by+1,bw-2,bh-2,7);g.stroke();
  for(const [rx,ry] of [[bx+10,by+10],[bx+bw-10,by+10],[bx+10,by+bh-10],[bx+bw-10,by+bh-10]]){
   g.fillStyle='#b5a27e';g.beginPath();g.arc(rx,ry,2.2,0,Math.PI*2);g.fill();
  }
  g.fillStyle='#e5cfa2';g.font='600 12px system-ui';g.textAlign='center';
  g.fillText('烬城脉络 · 四翼状态',bx+bw*.5,by+24);
  const cx=bx+bw*.5,cy=by+92;
  const nodes=[
   {dx:-68,dy:-28,ok:ch,col:'#f5c676',name:'上东·传动'},
   {dx:68,dy:-28,ok:wh,col:'#8ee8d4',name:'下东·冷却'},
   {dx:-68,dy:30,ok:inter,col:'#d7b9ff',name:'西南·联锁'},
   {dx:68,dy:30,ok:gd,col:'#ff9d78',name:'东南·双哨'},
  ];
  for(const n of nodes){
   const nx=cx+n.dx,ny=cy+n.dy;
   g.strokeStyle=n.ok?n.col+'cc':'#3e525c';g.lineWidth=n.ok?2.4:1.6;
   g.beginPath();g.moveTo(cx,cy);g.lineTo(nx,ny);g.stroke();
   if(n.ok){
    const ng=g.createRadialGradient(nx,ny,1,nx,ny,18);
    ng.addColorStop(0,n.col+'aa');ng.addColorStop(1,n.col+'00');
    g.fillStyle=ng;g.beginPath();g.arc(nx,ny,18,0,Math.PI*2);g.fill();
   }
   g.fillStyle='#101c24';g.beginPath();g.arc(nx,ny,9,0,Math.PI*2);g.fill();
   g.strokeStyle=n.ok?n.col:'#5c7076';g.lineWidth=1.8;g.stroke();
   g.fillStyle=n.ok?n.col:'#35464f';g.beginPath();g.arc(nx,ny,4.8,0,Math.PI*2);g.fill();
   g.fillStyle=n.ok?'#f4e7c8':'#8c9ea4';g.font='600 10.5px system-ui';g.textAlign='center';
   g.fillText(n.name,nx,ny+20);
  }
  // 中心主炉菱灯
  if(on){
   const cg=g.createRadialGradient(cx,cy,2,cx,cy,26);
   cg.addColorStop(0,'rgba(255,226,154,.7)');cg.addColorStop(1,'rgba(255,180,90,0)');
   g.fillStyle=cg;g.beginPath();g.arc(cx,cy,26,0,Math.PI*2);g.fill();
  }
  g.fillStyle=on?'#ffe29e':'#44535c';g.strokeStyle='#c9b080';g.lineWidth=1.6;
  g.beginPath();g.moveTo(cx,cy-11);g.lineTo(cx+11,cy);g.lineTo(cx,cy+11);g.lineTo(cx-11,cy);g.closePath();g.fill();g.stroke();
 }
 // 3) 塔底检修站 (10) 西门：缺压嘶汽表组 + 暖铜工坊指引牌（自然引导往西走工匠街）
 if(id===10){
  const wx=x+124,wy=f;
  // 墙面铸铁气压表组与管路
  forgeLine460([[wx+56,wy-6],[wx+56,wy-142],[wx+18,wy-142]],'#22353f',11);
  forgeLine460([[wx+56,wy-10],[wx+56,wy-142],[wx+18,wy-142]],reg?'#6ea59c':'#8a785c',4);
  g.fillStyle='#192a34';g.beginPath();g.arc(wx+56,wy-142,16,0,Math.PI*2);g.fill();
  g.strokeStyle=reg?'#96d8c8':'#d8a764';g.lineWidth=2.5;g.stroke();
  const ang=reg?-0.6:Math.PI*0.72+Math.sin(time*9)*.18;
  forgeLine460([[wx+56,wy-142],[wx+56+Math.cos(ang)*10,wy-142+Math.sin(ang)*10]],reg?'#b8f5e2':'#ffba6b',2.2);
  if(!reg){
   // 轻柔泄压白汽（视觉显缺，不吵闹）
   for(let i=0;i<3;i++){
    const ph=(time*.85+i*.33)%1;
    g.globalAlpha=(1-ph)*.34;g.fillStyle='#e8efe8';
    g.beginPath();g.arc(wx+44-ph*28,wy-152-ph*24,4+ph*10,0,Math.PI*2);g.fill();
   }
   g.globalAlpha=1;
   // 西侧门洞上方暖铜悬灯 + 方向铭牌
   const lx=x+98,ly=f-244,sw=Math.sin(time*1.8)*2.5;
   const lg=g.createRadialGradient(lx+sw,ly+26,4,lx+sw,ly+26,86);
   lg.addColorStop(0,'rgba(255,214,132,.46)');lg.addColorStop(.55,'rgba(240,174,90,.15)');lg.addColorStop(1,'rgba(240,174,90,0)');
   g.fillStyle=lg;g.beginPath();g.arc(lx+sw,ly+26,86,0,Math.PI*2);g.fill();
   forgeLine460([[lx,ly-42],[lx+sw,ly+16]],'#8f7d60',2);
   forgePlate460(lx+sw-10,ly+14,20,16,'#3c3229',5);
   g.fillStyle='#ffe4a4';g.beginPath();g.arc(lx+sw,ly+25,5,0,Math.PI*2);g.fill();
   const sx=x+124,sy=f-212;
   forgePlate460(sx-62,sy-16,144,24,'#16242de6',5);
   g.strokeStyle='#c9a36a';g.lineWidth=1.4;g.beginPath();g.roundRect(sx-62,sy-16,144,24,5);g.stroke();
   g.fillStyle='#f4d79e';g.font='600 11.5px system-ui';g.textAlign='center';
   g.fillText('← 西侧工匠街 · 调压芯',sx+10,sy);
  }
 }
 // 4) 工匠街 (9)：未领调压器时，自东入口一路垂挂暖铜工坊小灯直指工作台
 if(id===9&&!reg){
  const lamps=[1560,1260,960,680];
  for(let i=0;i<lamps.length;i++){
   const lx=x+lamps[i],drop=180+i*28,ly=f-560+drop,sw=Math.sin(time*1.5+i)*.9*2.5;
   forgeLine460([[lx,f-580],[lx+sw,ly]],'#6f6655',1.8);
   const lg=g.createRadialGradient(lx+sw,ly+12,3,lx+sw,ly+12,72);
   lg.addColorStop(0,'rgba(255,218,140,.38)');lg.addColorStop(1,'rgba(255,190,100,0)');
   g.fillStyle=lg;g.beginPath();g.arc(lx+sw,ly+12,72,0,Math.PI*2);g.fill();
   g.fillStyle='#4a3d31';g.beginPath();g.moveTo(lx+sw-11,ly+6);g.lineTo(lx+sw+11,ly+6);g.lineTo(lx+sw+5,ly-3);g.lineTo(lx+sw-5,ly-3);g.closePath();g.fill();
   g.fillStyle='#ffe8ae';g.beginPath();g.arc(lx+sw,ly+8,3.6,0,Math.PI*2);g.fill();
  }
 }
 g.restore();
}
function forgeDraw460(){
 const view=W/scale,h=H/scale,by=forgeCamera460,visible=(x,y,w=0,hh=0)=>x+w>cam-60&&x<cam+view+60&&y+hh>by-60&&y<by+h+60;
 g.clearRect(0,0,W,H);g.save();g.scale(scale,scale);lowres24(()=>{forgeBg460(view,h,by);g.save();forgeWardenShake17();g.translate(-cam,-by);for(const q of forgeRooms460){if(visible(q.x,q.f-FH460,FW460,FH460+100))forgeRoomArt21(q,forgePalette460[q.district])}g.restore()});g.save();forgeWardenShake17();g.translate(-cam,-by);forgeBeginRoomView04(view,h,by);
 for(const q of forgeRooms460){if(!visible(q.x,q.f-FH460,FW460,FH460+100))continue;const pal=forgePalette460[q.district];
  // 大型几何地标只保留承载剧情状态的四处（炉厅/炉心随供能点亮、传动总室随离合、守炉人休息所），其余交给分区手绘底图。
  if(!drawShaftRoom19(q)&&FORGE_STATE_LANDMARKS21.includes(q.landmark)){g.save();g.globalAlpha=.85;forgeLandmark460(q);g.restore()}else if([24,26,30].includes(q.id)){g.save();window.forgeMachineOnly24=true;try{forgeLandmark460(q)}finally{window.forgeMachineOnly24=false}g.restore()}
  forgeDrawGuidance78(q,pal);
  if(q.c<7&&forgeEdges460.some(e=>e.a===q.id&&!e.vertical)){forgePlate460(q.x+1743,q.f-200,37,200,'#0c1c27',3);forgeLine460([[q.x+1740,q.f-5],[q.x+1740,q.f-200],[q.x+1778,q.f-200]],pal[1]+'88',4);if(!forgePressureExitClosed15(q)&&forgePassageOpen05(forgeEdges460.find(e=>e.a===q.id&&!e.vertical))){g.fillStyle=pal[2];poly([[q.x+1751,q.f-116],[q.x+1764,q.f-108],[q.x+1751,q.f-100]],pal[2]);}const next=forgeRooms460[q.id+1];if(!forgePressureExitClosed15(q)&&Math.abs(player.x-(q.x+1780))<240){g.fillStyle=pal[2];g.font='12px system-ui';g.textAlign='right';g.fillText(next.name+' →',q.x+1766,q.f-220);}}
  if(q.c>0&&forgeEdges460.some(e=>e.b===q.id&&!e.vertical)&&!forgePressureExitClosed15(forgeRooms460[q.id-1])&&Math.abs(player.x-q.x)<240){g.fillStyle=pal[2];g.font='12px system-ui';g.textAlign='left';g.fillText('← '+forgeRooms460[q.id-1].name,q.x+36,q.f-220);}
  for(const [a,b] of forgeVertical460)if(a===q.id){const hole=forgeShaftOffset460(q),edge=forgeEdges460.find(e=>e.vertical&&e.a===a&&e.b===b),open=!edge||forgePassageOpen05(edge);if(open){forgeLine460([[q.x+hole-4,q.f+4],[q.x+hole-4,q.f+640]],'#52686e44',4);forgeLine460([[q.x+hole+294,q.f+4],[q.x+hole+294,q.f+640]],'#52686e44',4);g.fillStyle='#c4d6cc';g.font='600 13px system-ui';g.textAlign='center';g.fillText('↓ '+forgeRooms460[b].name,q.x+hole+145,q.f-18);}else{g.fillStyle='#d2ae7a';g.font='600 12px system-ui';g.textAlign='center';g.fillText('通电后开启 · '+forgeRooms460[b].name,q.x+hole+145,q.f-16);}}
 }
 for(const q of forgeRooms460)if(forgeVertical460.some(([a])=>a===q.id)&&forgeVertical460.some(([,b])=>b===q.id)&&visible(q.x+1000,q.f-160,600,180)){forgeLine460([[q.x+1110,q.f-148],[q.x+1160,q.f-148]],'#d9caa5',3);poly([[q.x+1158,q.f-155],[q.x+1170,q.f-148],[q.x+1158,q.f-141]],'#d9caa5');}
 for(const a of forgeLava460)if(forgeLavaRelevant10(a)&&player.y<a.y+a.h+180&&visible(a.x-75,a.y-110,a.w+150,a.h+115))forgeDrawLava12(a);
 for(const b of platforms){if(b.gone||b.routeSeal09||b.flameGrille17||b.wardenArena17&&b.emberWall||!visible(b.x,b.y,b.w,b.h+30))continue;const q=forgeRooms460[b.room],pal=forgePalette460[q?.district||'core'];
  if(b.doorId)continue;if(b.gate==='trial'&&b.w===20){forgeDrawDoor460({...b,gate:'guard'},0);continue;}if(b.emberWall){if(b.w>120&&b.h<70&&!b.emberGate){forgeDrawPlatform10(b,pal);continue;}forgePlate460(b.x,b.y,b.w,b.h,'#15242e',1);g.fillStyle=b.emberGate?'#b38e59':'#42535a';g.fillRect(b.x,b.y,3,b.h);if(b.emberGate){for(let y=b.y+10;y<b.y+b.h;y+=26)forgePlate460(b.x+3,y,b.w-6,5,'#ba9a69',0);g.fillStyle='#efd49a';g.font='11px system-ui';g.textAlign='right';g.fillText(b.gate==='guard'?'双哨联锁':'动力门',b.x-10,b.y+b.h*.6);}continue;}
  forgeDrawPlatform10(b,pal);
 }
 for(const d of forgeDoors460)if(visible(d.x-12,d.y,d.w+24,d.h+35))forgeDrawDoor460(d,d.progress);
 forgeTrialDraw460(visible);
 for(const a of forgeBelts460)if(visible(a.x-10,a.y-4,a.w+20,22)){
  g.save();
  forgePlate460(a.x,a.y+2,a.w,11,'#182832',4);
  forgePlate460(a.x+4,a.y+3.5,a.w-8,8,'#3a484e',3);
  const shift=forge460.power?((time*48*a.dir)%28+28)%28:0;
  for(let cx=a.x+10+shift;cx<a.x+a.w-10;cx+=28){
   g.fillStyle='#c5a874';g.beginPath();
   g.moveTo(cx+a.dir*5,a.y+7.5);g.lineTo(cx-a.dir*3,a.y+4.5);g.lineTo(cx-a.dir*3,a.y+10.5);g.closePath();g.fill();
  }
  for(const rx of [a.x+5,a.x+a.w-5]){
   g.fillStyle='#243640';g.beginPath();g.arc(rx,a.y+7.5,6,0,Math.PI*2);g.fill();
   g.strokeStyle='#a89874';g.lineWidth=1.8;g.stroke();
   g.fillStyle='#d8c496';g.beginPath();g.arc(rx,a.y+7.5,2,0,Math.PI*2);g.fill();
  }
  g.restore();
 }
 for(const a of forgeVents460)if(visible(a.x-55,a.y-180,110,200))forgeDrawVent12(a);
 for(const a of forgePresses460)if(visible(a.x-80,a.y-470,160,480))forgeDrawPress10(a);
 for(const id of forgeLampIds460)forgeDrawLamp22(id);
 // 预览76：绘本 Q 版重塑「守炉人 · 阿岑」（贴地影 + 暖铜匠师披风 + 护目镜工帽 + 手提暖光油灯，零滤镜）
 {const {x,y}=forgePoint460(1,650);if(visible(x-65,y-130,130,135)){
  const bob=Math.sin(time*2.2)*1.5,lanSway=Math.sin(time*2.8)*2.5;
  g.save();g.translate(x,y);
  g.fillStyle='rgba(8,14,22,.46)';g.beginPath();g.ellipse(0,1,24,4.8,0,0,Math.PI*2);g.fill();
  // 手提黄铜油灯柔光晕
  const lg=g.createRadialGradient(-28+lanSway,-34+bob,4,-28+lanSway,-34+bob,56);
  lg.addColorStop(0,'rgba(255,234,162,.58)');lg.addColorStop(.5,'rgba(255,178,94,.20)');lg.addColorStop(1,'rgba(255,150,70,0)');
  g.fillStyle=lg;g.beginPath();g.arc(-28+lanSway,-34+bob,56,0,Math.PI*2);g.fill();
  g.translate(0,bob);
  // 深青暖金匠师大斗篷
  const coat=g.createLinearGradient(-20,-54,20,0);
  coat.addColorStop(0,'#5d8388');coat.addColorStop(.55,'#355561');coat.addColorStop(1,'#1e3440');
  g.fillStyle='#16252f';g.beginPath();g.moveTo(-21,-2);g.quadraticCurveTo(-22,-42,0,-56);g.quadraticCurveTo(22,-42,21,-2);g.closePath();g.fill();
  g.fillStyle=coat;g.beginPath();g.moveTo(-19,-3);g.quadraticCurveTo(-20,-40,0,-54);g.quadraticCurveTo(20,-40,19,-3);g.closePath();g.fill();
  // 暖金织带围巾与铜扣
  const scarf=g.createLinearGradient(-22,-54,22,-36);scarf.addColorStop(0,'#f2ca8c');scarf.addColorStop(1,'#b57b4a');
  g.fillStyle=scarf;g.beginPath();g.roundRect(-22,-54,44,16,8);g.fill();
  // 奶油圆脸 + 温和笑眼 + 粉腮红
  g.fillStyle='#fff6e4';g.beginPath();g.arc(0,-64,17.5,0,Math.PI*2);g.fill();
  g.fillStyle='#f6b9a8';g.beginPath();g.ellipse(-10,-59,3,1.6,0,0,Math.PI*2);g.ellipse(10,-59,3,1.6,0,0,Math.PI*2);g.fill();
  g.strokeStyle='#243646';g.lineWidth=2.2;g.lineCap='round';
  g.beginPath();g.arc(-6.5,-63,3.2,Math.PI*1.12,Math.PI*1.88);g.stroke();
  g.beginPath();g.arc(6.5,-63,3.2,Math.PI*1.12,Math.PI*1.88);g.stroke();
  // 复古圆顶工匠帽 + 铜框护目镜
  const hat=g.createLinearGradient(-22,-88,22,-68);hat.addColorStop(0,'#d49b62');hat.addColorStop(1,'#7d5034');
  g.fillStyle=hat;g.beginPath();g.arc(0,-70,19,Math.PI,Math.PI*2);g.lineTo(22,-69);g.lineTo(-22,-69);g.closePath();g.fill();
  for(const gx of [-7,7]){g.fillStyle='#3b2c26';g.beginPath();g.arc(gx,-74,5.4,0,Math.PI*2);g.fill();g.fillStyle='#bfeff2';g.beginPath();g.arc(gx,-74,3.4,0,Math.PI*2);g.fill();}
  // 提灯小手与黄铜油灯
  g.strokeStyle='#3d5d68';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-16,-40);g.lineTo(-26,-44);g.stroke();
  g.strokeStyle='#d4a062';g.lineWidth=1.8;g.beginPath();g.moveTo(-26,-44);g.lineTo(-28+lanSway,-39);g.stroke();
  g.fillStyle='#4a362a';g.beginPath();g.roundRect(-34+lanSway,-40,12,16,4);g.fill();
  g.fillStyle='#fff3ba';g.beginPath();g.arc(-28+lanSway,-32,4.2,0,Math.PI*2);g.fill();
  g.fillStyle='#ffe6b3';g.font='600 13px "Songti SC",Georgia,serif';g.textAlign='center';g.fillText('守炉人 · 阿岑',0,-102);
  g.restore();
 }}
 for(const [kind,id,dx] of [['chain',5,1510],['wheel',21,400],['console',2,590],['travel',14,620]]){
  if(forgeRun09?.phase13!=='shaft19'||(id!==5&&id!==21))forgeDrawControl12(kind,id,dx);
 }
 for(const id of Object.keys(forgeNotes460).map(Number)){const {x,y}=forgeNotePoint460(id);if(!visible(x-28,y-72,56,76))continue;
  const read=forge460.notes.includes(id);
  g.save();g.translate(x,y);
  g.fillStyle='rgba(8,14,22,.4)';g.beginPath();g.ellipse(0,1.5,18,3.6,0,0,Math.PI*2);g.fill();
  // 立式铸铁底座 + 雕刻黄铜铭文碑（告别旧版薄纸片方框）
  forgePlate460(-12,-8,24,8,'#263842',2);forgePlate460(-3.5,-24,7,18,'#425760',1);
  const fr=g.createLinearGradient(-17,-62,17,-20);fr.addColorStop(0,'#8d7754');fr.addColorStop(.5,'#574636');fr.addColorStop(1,'#2c2521');
  forgePlate460(-17,-62,34,42,fr,5);
  const pg=g.createLinearGradient(0,-58,0,-24);pg.addColorStop(0,read?'#ced6cc':'#f2e2be');pg.addColorStop(1,read?'#8e9c96':'#bda379');
  forgePlate460(-13,-58,26,34,pg,3);
  for(let j=0;j<3;j++)forgeLine460([[-8,-48+j*8],[8,-48+j*8]],read?'#455452':'#5b4634',1.8);
  g.fillStyle=read?'#97cbb8':'#ffd580';g.beginPath();g.arc(0,-66,2.8,0,Math.PI*2);g.fill();
  g.restore();
 }
 for(const a of forgeRelics460)if((a.id!==28||forge460.trial)&&!forge460.relics.includes(a.id)&&visible(a.x-32,a.y-32,64,64)){
  const bob=Math.sin(time*2.8+a.x)*3,rg=g.createRadialGradient(a.x,a.y+bob,3,a.x,a.y+bob,28);
  rg.addColorStop(0,'rgba(255,232,164,.55)');rg.addColorStop(1,'rgba(255,190,110,0)');
  g.fillStyle=rg;g.beginPath();g.arc(a.x,a.y+bob,28,0,Math.PI*2);g.fill();
  forgeGear460(a.x,a.y+bob,16,true);poly([[a.x,a.y+bob-10],[a.x+6.5,a.y+bob],[a.x,a.y+bob+10],[a.x-6.5,a.y+bob]],'#fff0be');
 }
 for(const a of forgeNectar460)if(!forge460.nectar.includes(a.id)&&visible(a.x-28,a.y-30,56,60)){
  const bob=Math.sin(time*2.6+a.x)*2.5,ng=g.createRadialGradient(a.x,a.y+bob,2,a.x,a.y+bob,24);
  ng.addColorStop(0,'rgba(174,252,226,.55)');ng.addColorStop(1,'rgba(120,230,200,0)');
  g.fillStyle=ng;g.beginPath();g.arc(a.x,a.y+bob,24,0,Math.PI*2);g.fill();
  g.fillStyle='#2a585c';g.beginPath();g.arc(a.x,a.y+bob+4,11,0,Math.PI*2);g.fill();
  g.fillStyle='#aafae2';g.beginPath();g.arc(a.x,a.y+bob+4,9,0,Math.PI*2);g.fill();
  g.fillStyle='#fff';g.globalAlpha=.65;g.beginPath();g.arc(a.x-3,a.y+bob+1,2.6,0,Math.PI*2);g.fill();g.globalAlpha=1;
  forgePlate460(a.x-4.5,a.y+bob-11,9,7,'#e2be82',2);
 }
 for(const s of collect)if(!s.got&&visible(s.x-18,s.y-20,36,40)){
  const y=s.y+Math.sin(time*2.6+s.x)*3.5;
  const sg=g.createRadialGradient(s.x,y,1,s.x,y,14);sg.addColorStop(0,'rgba(255,236,168,.55)');sg.addColorStop(1,'rgba(255,200,110,0)');
  g.fillStyle=sg;g.beginPath();g.arc(s.x,y,14,0,Math.PI*2);g.fill();
  poly([[s.x,y-9],[s.x+6.5,y],[s.x,y+9],[s.x-6.5,y]],'#ffe9a6');
  poly([[s.x,y-4.5],[s.x+3,y],[s.x,y+4.5],[s.x-3,y]],'#ffffff');
 }
 drawPressure19(visible);
 forgeTerrainDraw22();
 for(const e of enemies)if(e.alive&&visible(e.x-65,e.y-65,130,120))forgeDrawEnemy10(e);
 mobs22Draw(W/scale);
 forgeDrawWardenWorld17(visible);
 drawChapterReward18();
 for(const s of [...shots,...enemyShots])if(visible(s.x-18,s.y-18,36,36)){const isEmber=s.empowered62==='ember';g.fillStyle=s.warden17?'#ff875a':isEmber?'#ffbe6b':s.aegisTest74?'#ffe69c':shots.includes(s)?'#baffef':'#ffbc7d';drawShotTrail19(s,isEmber?'#ff8642':g.fillStyle,isEmber?34:22);g.beginPath();g.arc(s.x,s.y,s.r||6,0,7);g.fill();if(isEmber){g.fillStyle='#fff6d2';g.beginPath();g.arc(s.x,s.y,(s.r||8)*.48,0,7);g.fill();}}
 const p=player;hero28Draw(p);hero28Slash(p);
 for(const a of particles)if(visible(a.x,a.y,8,8)){g.globalAlpha=Math.min(1,a.life*2);g.fillStyle=a.color;g.fillRect(a.x,a.y,a.r,a.r)}g.globalAlpha=1;
 forgeDrawCombatFeedback05(visible);forgeEndRoomView04();g.restore();sc22ForgeFront(view,h);forgeGrade21(view,h);forgeDrawWardenHud17(view);g.restore();
}
const drawBefore460=draw;draw=function(){if(level===2)forgeDraw460();else drawBefore460()};

