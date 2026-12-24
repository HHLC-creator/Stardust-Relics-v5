let forestHudBottom60=160;
const CH2_ART=window.CH2_ART={};
const ch2Decoded60=Promise.all(Object.entries({
 chest_closed:'assets/img/ch2/chest_closed.webp',chest_open:'assets/img/ch2/chest_open.webp',
 stele:'assets/img/ch2/stele.webp',
 mush:'assets/img/ch2/mush.webp',bud:'assets/img/ch2/bud.webp',
 flask:'assets/img/ch2/flask.webp'
}).map(async ([key,url])=>{
 const im=CH2_ART[key]=new Image();
 im.src=url;
 try{await im.decode();im.decoded60=true}catch{console.warn('幽林贴图解码失败',key)}
}));
function forestLabel60(text,x,y,wx=x,wy=y+60,screenY=y){
 if(!player||(screenY-camY)*scale<forestHudBottom60)return;
 const a=Math.min(1,(130-Math.abs(player.x+player.w/2-wx))/40,(110-Math.abs(player.y+player.h-wy))/35);
 if(a<=0)return;
 g.save();g.globalAlpha*=a;g.fillText(text,x,y);g.restore();
}
// v5.9.2 预览65：柔和深海半透明胶囊标牌（胶囊底与亮字同步淡入淡出，彻底告别黑糊残影描边！）
function forestPillLabel65(text,x,y,wx=x,wy=y+60,color='#f7f0d6',rangeX=210,rangeY=170){
 if(!player||!text)return;
 const a=Math.min(1,(rangeX-Math.abs(player.x+player.w/2-wx))/55,(rangeY-Math.abs(player.y+player.h-wy))/45);
 if(a<=0.02)return;
 g.save();
 g.globalAlpha*=a;
 g.font='600 12px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
 const tw=g.measureText(text).width,pw=tw+22,ph=24;
 g.fillStyle='rgba(7,22,32,.80)';
 g.strokeStyle='rgba(176,240,222,.42)';
 g.lineWidth=1;
 g.beginPath();g.roundRect(x-pw/2,y-16,pw,ph,12);g.fill();g.stroke();
 g.fillStyle=color;g.textAlign='center';g.textBaseline='alphabetic';
 g.fillText(text,x,y);
 g.restore();
}
function forestGroundArt61(im,x,y,w){
 if(!im.decoded60)return;
 const h=w*im.naturalHeight/im.naturalWidth;
 g.save();
 const shade=g.createRadialGradient(x,y,0,x,y,w*.63);
 shade.addColorStop(0,'#03181bd6');shade.addColorStop(1,'#03181b00');
 g.translate(x,y);g.scale(1,.2);g.translate(-x,-y);
 g.fillStyle=shade;g.beginPath();g.arc(x,y,w*.63,0,7);g.fill();g.restore();
 g.drawImage(im,x-w/2,y+2-h,w,h);
}
function forestChest60(x,y,opened){
 const im=opened?CH2_ART.chest_open:CH2_ART.chest_closed;
 forestGroundArt61(im,x,y,52);
}
// v4.4: authored surfaces, in world coordinates; all portals use feet coordinates.
// v4.4.7: authored routes. Platform positions use feet coordinates.
// v4.4.7: authored routes. Platform positions use feet coordinates.
const FOREST_SAVE='stardust_forest_journey_v44';
const FOREST_FLOOR=-2720;
const FOREST_ARENA={left:6350,right:7450,boss:6740};
const forestSurfaces=[
 ['entrance',0,610,1060,110],['step1',190,510,200,28],['step2',430,405,200,28],['hub',650,300,620,32],
 ['swamp1',420,190,160,22],['swamp2',180,90,170,22],['swampbed',20,90,160,35],['swamp3',30,-25,160,22],
 ['swamp4',230,-140,170,22],['sigil',420,-260,400,28],
 ['east1',1340,180,165,22],['east2',1550,60,1050,32],
 ['canopy1',1750,-320,830,32],['canopy2',1530,-450,220,26],['canopy3',1190,-570,320,30],['canopy4',1010,-685,190,24],
 ['heart',1260,-800,440,32],['secret',240,-650,400,28],
 ['inner1',1760,-920,185,24],['inner2',1980,-1040,185,24],['inner3',2200,-1160,185,24],['hollow',2420,-1280,290,32],
 ['inner4',2190,-1400,185,24],['inner5',1960,-1520,185,24],['inner6',1730,-1640,185,24],['valve',1200,-1760,650,30],
 ['side1',2240,-1640,170,22],['side2',2000,-1760,170,22],['moonGarden',2220,-1880,470,32],
 ['crown1',2790,-1400,190,24],['crown2',3010,-1520,1530,32],
 ['crown',3790,-2000,750,36],
 ['bough1',4650,-2120,190,24],['bough',4830,-2240,520,32],
 ['echo1',5370,-2360,700,32],['echo2',6140,-2480,200,24],['echo3',5810,-2600,185,24],
 ['court',6030,FOREST_FLOOR,1570,50],
 ['starBranchLow',1760,-65,165,22],['starBranchHigh',1960,-190,180,22],
 ['catchWest',0,435,150,24],['catchEast',1940,300,330,28],
 ['secretApproach1',650,-390,160,22],['secretApproach2',820,-520,160,22]
];
const FOREST_ROUTES={
 entry:['entrance','step1','step2','hub'],
 swamp:['hub','swamp1','swamp2','swamp3','swamp4','sigil'],
 trunk:['hub','east1','east2','canopy1','canopy2','canopy3','canopy4','heart'],
 inner:['heart','inner1','inner2','oldBattlePerch','inner3','hollow','inner4','inner5','inner6','valve'],
 crown:['hollow','crown1','crown2','crown'],
 bough:['crown','bough1','bough'],
 court:['bough','echo1','echo2','echo3','court'],
 garden:['inner5','side1','side2','moonGarden'],
 seed:['sigil','secretApproach1','secretApproach2','secret'],
 starVista:['side1','oldCrownPerch']
};
const FOREST_GATES22_DATA=[{id:'root',x:1190,y:300,name:'根系枢纽'},{id:'heart',x:1640,y:-800,name:'巨树心室'},{id:'hollow',x:2472,y:-1280,name:'树干中庭'},{id:'valve',x:1265,y:-1760,name:'古树引流轮'},{id:'crown',x:4100,y:-2000,name:'树冠钟台'},{id:'court',x:6215,y:-2720,name:'庭院门前'},{id:'grove',x:3720,y:1550,name:'枯树庭'},{id:'abyss',x:6630,y:-1800,name:'深翠望台'}].map(g=>({...g,gate22:true,color:'#9ff5e2'}));
const forestPortals=FOREST_GATES22_DATA;
const forestCheckpoints=[
 {id:'entry',x:65,y:610},{id:'root',x:820,y:300},{id:'heart',x:1450,y:-800},
 {id:'hollow',x:2630,y:-1280},{id:'crown',x:3900,y:-2000},{id:'bough',x:4930,y:-2240},{id:'court',x:6062,y:FOREST_FLOOR},{id:'burrow',x:1720,y:1100},
 {id:'abyss',x:5550,y:-1040}
];
const FOREST_FLASKS452=[{id:'root',x:1000,y:276},{id:'heart',x:1295,y:-824}];
const FOREST_CP_NAMES={abyss:'荆渊初灯',entry:'幽林入口',root:'根系枢纽',heart:'巨树心室',hollow:'树干中庭',crown:'树冠钟台',bough:'风枝守望',court:'庭院门前',burrow:'根脉交汇'};
const FOREST_AREA_NAMES={emeraldabyss:'深翠荆渊',mossnest:'萤苔隐巢',entry:'幽林入口',root:'根系枢纽',swamp:'荧光沼泽',canopy:'树干回廊',secret:'萤火隐庭',heart:'巨树心室',inner:'巨树之腹',westtree:'巨树西腹 · 根琴厅',hollow:'树干中庭',garden:'倒悬月庭',sporeforest:'立体孢子林',sporelow:'幽苔溪谷',sporehigh:'穹冠密枝',crown:'树冠钟台',bough:'风枝守望',court:'封印庭院',end:'林光归途',leaftrail:'晨叶藤海',rootmaze:'根下回廊',sporetrail:'荧光菇道',gloamwood:'幽暗萤火林'};
const FOREST_TRIALS=[{id:'bough-archer',x:5180,y:-2270,l:5150,r:5250,type:'archer',hp:3},{id:'bough-crawler',x:5070,y:-2270,l:5010,r:5110,type:'crawler',hp:3}];
function forestFresh(){return {routeRevision:447,checkpoint:'entry',gates22:[],sigil:false,heartLit:false,windLift:false,vineWallOpened54:false,westHarp54:false,westShortcut54:false,westCache54:false,abyssElite60:false,abyssNest59:false,abyssLoop59:false,abyssGate59:false,crownBell:false,echo:false,courtLit:false,crownLoop:false,fragment:false,loop:false,clue:false,seed:false,cleared:false,vista:false,vineLearned45:false,leafTrail451:false,leafRelic451:false,rootDoor454:false,rootClog454:false,rootLoop454:false,rootBloom454:false,rootLantern454:false,rootNote454:false,rootCache66:false,rootDust66:false,rootSeen454:0,gloamLamps53:0,gloamCleared53:false,visited:[],flasks452:[]}}
function forestInit(){
 WORLD=7800;platforms=forestSurfaces.map(([id,x,y,w,h])=>({id,x,y,w,h,forest:true,specialShortcut08:h<=26,twig22:h<=26}));
 spikes=[{x:60,y:68,w:65},{x:2450,y:38,w:60},{x:3400,y:-1542,w:70}];saws=[];lasers=[];meteorites=[];windZones=[];bouncePads=[];bossMarks=[];moonDeath=0;

 const mob=(id,x,y,l,r,type='slime',hp=3)=>({id,x,y,l,r,type,hp,alive:true,baseY:y,v:type==='bat'?48:44,vel:0,turn:0,flash:0,cool:1.23});
 enemies=[mob('entry-slime',540,580,480,620),mob('swamp-crawler',295,-170,260,350,'crawler'),mob('sigil-guard',100,-55,60,135),
  mob('trunk-slime',1840,30,1760,1920),mob('bridge-archer',2270,30,2190,2350,'archer'),mob('trunk-bat',2390,-465,2320,2470,'bat'),mob('canopy-guard',2140,-350,2050,2220,'crawler'),mob('trunk-crawler',1395,-600,1340,1440,'crawler'),
  mob('inner-crawler',2010,-1070,2000,2050,'crawler'),mob('inner-archer',2050,-1550,2000,2100,'archer'),mob('inner-bat',2100,-1250,2030,2180,'bat'),
  mob('valve-slime',1810,-1670,1770,1860),mob('crown-bat',3330,-1660,3280,3560,'bat'),mob('crown-left',3200,-1550,3140,3260,'crawler'),mob('crown-right',3690,-1550,3600,3770),mob('echo-patrol',5780,-2390,5670,5880,'crawler'),
  mob('echo-archer',6240,-2510,6180,6290,'archer'),
  ...FOREST_TRIALS.map(t=>({...mob(t.id,t.x,t.y,t.l,t.r,t.type,t.hp),trial:'bough'}))];srForestExtras21(mob);
 // Keep every v4.4.6 collectible coordinate for save compatibility; add the
 // new route's rewards separately. The old sky star has its own safe perch.
 platforms.push({id:'oldCrownPerch',x:2680,y:-1580,w:200,h:22,forest:true});
 platforms.push({id:'oldBattlePerch',x:2030,y:-1150,w:160,h:22,forest:true});
 collect=[];const points=[[155,555],[292,460],[500,355],[750,250],[490,140],[230,40],[100,-75],[310,-190],[570,-310],
  [1410,130],[1620,10],[1830,-115],[2040,-240],[1820,-370],[1610,-500],[1390,-620],[1170,-735],
  [1440,-850],[930,-570],[460,-700],[500,-700],[2110,-1200],[2770,-1630],
  [1840,-970],[2060,-1090],[2280,-1210],[2500,-1330],[2280,-1450],[2040,-1570],[1810,-1690],[1550,-1810],
  [2320,-1690],[2080,-1810],[2390,-1930],[2470,-1930],
  [2880,-1450],[3100,-1570],[3320,-1690],[3540,-1810],[3760,-1930],[4170,-2050],[4340,-2050],
  [4730,-2170],[4960,-2290],[5450,-2410],[5670,-2530],[5890,-2650],[6450,-2770],[7480,-2770]];
 const starMoves452={'3320:-1690':[3320,-1570],'3540:-1810':[3540,-1570],'3760:-1930':[3760,-1570],'5670:-2530':[5670,-2410]};for(const [x,y] of points){const key=x+':'+y,pos=starMoves452[key]||[x,y];collect.push({x:pos[0],y:pos[1],saveKey452:key,got:false})}
 ea59AddStars();
 forestState=forestFresh();if(forestResume){const saved=forestLoad();if(saved){forestState=saved.progress;time=saved.elapsed;const got=new Set(saved.collected);for(const s of collect)s.got=got.has(s.saveKey452||s.x+':'+s.y)}}forestResume=false;
 forestBattle=false;forestTarget=null;forestGuideTime=0;forestArea='';forestPortalCooldown=0;forestJournalOpen=false;forestJournal.classList.add('hide');
 if(forestState.echo)for(const e of enemies)if(e.trial==='bough')e.alive=false;
 boss={x:FOREST_ARENA.boss,y:FOREST_FLOOR-95,w:84,h:95,hp:28,maxHp:28,flash:0,cool:1.5,phase:1,alive:!forestState.cleared,state:'rest',clock:1.4,patternIndex:0};
 rootBloomTime454=forestState.rootBloom454?999:0;rootLanternRest454=0;if(forestState.rootBloom454&&typeof rootGrantRewards66==='function')rootGrantRewards66(true);forestRootSync454();score=collect.filter(s=>s.got).length;forestPlace(forestCheckpoints.find(c=>c.id===forestState.checkpoint)||forestCheckpoints[0]);
 forestApplySeal();forestToast('幽蓝深林 · 沿发亮的枝台攀上根系枢纽',5);forestJournalButton.classList.remove('hide');forestGuideUpdate447();
}

// ===== v4.4.2 P0：第二章存档兼容与备份保护（只碰存档，不改玩法/画面/音频） =====
// 设计目标：旧档一定能读；读不了要留证据 + 人话提示；绝不在无提示的情况下清档。
const FOREST_SAVE_VERSION=44;
const FOREST_AREA_IDS=Object.keys(FOREST_AREA_NAMES);
const FOREST_BACKUP_KEY='stardust_forest_backup';
let forestLoadIssue=null;   // 非空 = 有存档但这次没读成，界面要提示
let forestLoadedFrom=null;  // 'save' | 'migrated'

/* 版本迁移表：键=旧存档的 version，值=把旧结构转成当前结构的函数。
   以后升到 45，只需加一行 44:(v)=>{...}，不要再去改 if 判断。 */
const forestMigrations={
 44:(v)=>v,
};

/* 覆盖前先备份原文。只留最近 3 份，内容相同不重复存。 */
function forestBackupRaw(raw){
 // 没有旧档时无需备份；有旧档时必须确认备份成功，才能允许覆盖。
 if(raw==null)return true;
 try{
  const stored=localStorage.getItem(FOREST_BACKUP_KEY);
  const list=stored?JSON.parse(stored):[];
  if(!Array.isArray(list))return false;
  if(list.length&&list[0]&&list[0].raw===raw)return true;
  list.unshift({stamp:Date.now(),raw});
  localStorage.setItem(FOREST_BACKUP_KEY,JSON.stringify(list.slice(0,3)));
  // 写后复核，避免存储异常时误认为备份成功。
  const verify=JSON.parse(localStorage.getItem(FOREST_BACKUP_KEY)||'[]');
  return Array.isArray(verify)&&verify.some(item=>item&&item.raw===raw);
 }catch(e){return false;}
}

/* 存档提示条：挂在菜单面板里，样式内联，不新增 CSS 块。 */
function forestSaveNotice(msg,kind){
 forestLoadIssue=(kind==='warn')?msg:forestLoadIssue;
 try{
  let box=document.getElementById('forestSaveNotice');
  if(!box){
   box=document.createElement('p');
   box.id='forestSaveNotice';
   box.setAttribute('role','status');
   box.style.cssText='margin:8px auto 0;padding:8px 12px;border-radius:10px;font:12px/1.6 system-ui;max-width:92%;text-align:left;';
   document.getElementById('menuNotices').appendChild(box);
  }
  box.textContent=msg||'';
  box.style.display=msg?'block':'none';
  box.style.border=kind==='warn'?'1px solid #f2c66d88':'1px solid #8dd9ed66';
  box.style.background=kind==='warn'?'#3a2b16e0':'#122b43d0';
  box.style.color=kind==='warn'?'#ffe6b0':'#d8f2ff';
 }catch(e){}
}

function forestLoad(){
 forestLoadIssue=null;forestLoadedFrom=null;
 let raw=null;
 try{raw=localStorage.getItem(FOREST_SAVE);}catch(e){return null}
 if(!raw)return null;

 let v;
 try{v=JSON.parse(raw);}
 catch(e){
  const backedUp=forestBackupRaw(raw);
  forestSaveNotice(backedUp?'第二章存档已损坏（不是有效 JSON）。原始数据已备份到 '+FOREST_BACKUP_KEY+'，本次从幽林入口开始，旧档没有被删除。':'第二章存档已损坏，且备份失败！原始存档仍保留在本地，本次从幽林入口开始；请勿清理浏览器数据。','warn');
  return null;
 }
 if(!v||typeof v!=='object'){
  const backedUp=forestBackupRaw(raw);
  forestSaveNotice(backedUp?'第二章存档格式无法识别。原始数据已备份，本次从幽林入口开始。':'第二章存档格式无法识别，且备份失败！原始存档仍保留在本地，请勿清理浏览器数据。','warn');
  return null;
 }

 const ver=Number.isFinite(v.version)?v.version:0;
 const migrate=forestMigrations[ver];
 if(!migrate){
  const backedUp=forestBackupRaw(raw);
  forestSaveNotice(backedUp?'第二章存档是 v'+(ver||'未知')+' 格式，当前版本没有对应迁移。原始数据已备份，本次从幽林入口开始，旧档没有被删除。':'第二章存档是 v'+(ver||'未知')+' 格式，且备份失败！原始存档仍保留在本地，请勿清理浏览器数据。','warn');
  return null;
 }

 let data;
 try{data=migrate(v);}
 catch(e){
  const backedUp=forestBackupRaw(raw);
  forestSaveNotice(backedUp?'第二章存档迁移失败。原始数据已备份，本次从幽林入口开始，旧档没有被删除。':'第二章存档迁移失败，且备份失败！原始存档仍保留在本地，请勿清理浏览器数据。','warn');
  return null;
 }
 if(!data||typeof data.progress!=='object'||!data.progress){
  const backedUp=forestBackupRaw(raw);
  forestSaveNotice(backedUp?'第二章存档缺少进度字段。原始数据已备份，本次从幽林入口开始。':'第二章存档缺少进度字段，且备份失败！原始存档仍保留在本地，请勿清理浏览器数据。','warn');
  return null;
 }

 const pr=data.progress,p=forestFresh();p.supplies452=JSON.parse(JSON.stringify(supplyState452({supplies452:pr.supplies452})));
 for(const k of ['sigil','loop','clue','seed','cleared','vista','heartLit','windLift','vineWallOpened54','westHarp54','westShortcut54','westCache54','abyssElite60','abyssNest59','abyssLoop59','abyssGate59','crownBell','echo','courtLit','crownLoop','fragment','vineLearned45','leafTrail451','leafRelic451','rootDoor454','rootClog454','rootLoop454','rootBloom454','rootLantern454','rootNote454','rootCache66','rootDust66','gloamCleared53'])p[k]=pr[k]===true;p.bossReward18=p.cleared&&pr.bossReward18!==false;p.rewardX18=rewardX18(1,pr.rewardX18);p.rootSeen454=Number.isInteger(pr.rootSeen454)?Math.max(0,Math.min(63,pr.rootSeen454)):0;p.gloamLamps53=Number.isInteger(pr.gloamLamps53)?Math.max(0,Math.min(7,pr.gloamLamps53)):(p.gloamCleared53?7:0);p.gates22=Array.isArray(pr.gates22)?pr.gates22.filter(id=>FOREST_GATES22_DATA.some(g=>g.id===id)):[];
 // 旧存档若已经通过树冠或通关，自动视为藤蔓墙已推开，避免软锁。
 if(pr.checkpoint==='abyss'||pr.checkpoint==='abyssTop'||p.abyssGate59||pr.abyssShrine59||p.abyssElite60||p.abyssLoop59||p.abyssNest59||p.gates22.includes('abyss')||p.crownBell||p.cleared||pr.sporeTrial53||pr.checkpoint==='crown'||pr.checkpoint==='bough'||pr.checkpoint==='court')p.vineWallOpened54=true;
 p.flasks452=FOREST_FLASKS452.filter(f=>pr.flasks452?.includes(f.id)).map(f=>f.id);
 // Old completed journeys retain their unlocked destinations. Partial journeys
 // keep discoveries and checkpoint IDs while gaining the new exploration arc.
 if(!Number.isFinite(pr.routeRevision)){
  p.heartLit=p.heartLit||pr.checkpoint==='heart'||p.cleared||p.vista;
  if(p.cleared||p.vista){p.windLift=true;p.crownBell=true;p.echo=true;p.courtLit=true;p.crownLoop=true;}
 }
 p.routeRevision=447;

 // 检查点以稳定 id 为准。认不出的 id 只退回起点，其余进度照常保留，不判存档无效。
 if(pr.checkpoint==='abyssTop')pr.checkpoint='abyss';
 p.checkpoint=forestCheckpoints.some(c=>c.id===pr.checkpoint)?pr.checkpoint:'entry';if(p.checkpoint==='burrow'||p.rootBloom454||p.rootLoop454)p.rootDoor454=true;
 if(p.checkpoint!==pr.checkpoint){
  forestSaveNotice('存档里的检查点「'+(pr.checkpoint||'空')+'」已不存在，从幽林入口继续，其他进度都保留。','warn');
 }

 p.visited=Array.isArray(pr.visited)?[...new Set(pr.visited.filter(id=>FOREST_AREA_IDS.includes(id)))]:[];

 if(ver!==FOREST_SAVE_VERSION){
  forestLoadedFrom='migrated';
  forestSaveNotice('第二章存档已从 v'+ver+' 迁移到 v'+FOREST_SAVE_VERSION+'，可以继续。','info');
 }else{
  forestLoadedFrom='save';
 }

 return {
  progress:p,
  collected:Array.isArray(data.collected)?data.collected.filter(x=>typeof x==='string'):[],
  elapsed:Number.isFinite(data.elapsed)&&data.elapsed>=0?data.elapsed:0,
 };
}

function forestWrite(){
 try{
  const oldRaw=localStorage.getItem(FOREST_SAVE);
  if(oldRaw!==null&&!forestBackupRaw(oldRaw)){
   forestSaveNotice('存档未覆盖：旧存档备份失败，已保留原始存档。请释放浏览器存储空间后重试。','warn');
   return false;
  }
  localStorage.setItem(FOREST_SAVE,JSON.stringify({
   version:FOREST_SAVE_VERSION,
   progress:forestState,
   collected:collect.filter(s=>s.got).map(s=>s.saveKey452||s.x+':'+s.y),
   elapsed:time,
   stamp:Date.now(),
  }));
  forestLoadIssue=null;
  forestSaveNotice('','info');
  return true;
 }catch(e){
  forestSaveNotice('存档写入失败：浏览器未能保存进度。请勿清理浏览器数据，并检查存储空间。','warn');
  return false;
 }
}

let forestState=forestFresh(),forestResume=false,forestBattle=false,forestTarget=null,forestGuideTime=0,forestPortalCooldown=0,forestArea='',forestJournalOpen=false,forestToastUntil=0;
const forestNotice=document.createElement('div');forestNotice.id='forestNotice';forestNotice.setAttribute('role','status');document.body.appendChild(forestNotice);
const forestAction=document.createElement('button');forestAction.id='forestAction';forestAction.className='hide';document.body.appendChild(forestAction);
const forestJournalButton=document.createElement('button');forestJournalButton.id='forestJournalButton';forestJournalButton.className='hide';forestJournalButton.textContent='☘ 路线';document.body.appendChild(forestJournalButton);
const forestGuide=document.createElement('button');forestGuide.id='forestGuide447';forestGuide.type='button';forestGuide.className='hide';forestGuide.setAttribute('aria-label','查看当前目标与森林路线');document.body.appendChild(forestGuide);
const forestJournal=document.createElement('section');forestJournal.id='forestJournal';forestJournal.className='hide';forestJournal.setAttribute('role','dialog');forestJournal.setAttribute('aria-modal','true');forestJournal.setAttribute('aria-label','幽蓝深林路线与探索手记');
forestJournal.innerHTML='<article><button id="forestJournalClose">返回森林 · Esc</button><h2>幽蓝深林 · 一棵树的旅程</h2><p>主线：根系枢纽 → 沼泽根印 → 巨树心室 → 古树引流轮 → 树冠钟台 → 风枝守望 → 苔光庭院。星门走到就会唤醒，之后可在已唤醒的星门之间往返；金色虚线圈提示下一落脚点。</p><div id="forestCurrentGoal"></div><div id="forestRouteMap"></div><div id="forestJournalText"></div><div id="forestJournalKeys"></div></article>';
document.body.appendChild(forestJournal);
function forestToast(text,duration=3.5){forestNotice.textContent=text;forestNotice.classList.add('shown');forestToastUntil=time+duration}
function forestPlace(point){const p=player;p.arc61=false;p.mantle451=false;p.climb45=null;p.climbLock45=.2;p.x=point.x;p.y=point.y-p.h;p.vx=0;p.vy=0;p.dash=0;p.attack=0;p.on=true;p.jumps=0;p.dashReady=true;p.inv=1.2;resetButtons();const visible=W/scale;cam=Math.max(Math.min(0,65-visible*.5),Math.min(Math.max(0,WORLD-visible),p.x-visible*.5));camY=Math.max(-3450,Math.min(rootCameraLimit454(),p.y+22-H/scale*.5));camVelocity=0;forestPortalCooldown=.7;enemyShots=[];shots=[];bossMarks=[]}
function forestRespawn(fall){forestBattle=false;platforms=platforms.filter(p=>!p.forestArenaWall);player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();if(boss?.alive){boss.hp=boss.maxHp;boss.x=FOREST_ARENA.boss;boss.state='rest';boss.clock=1.4;boss.y=FOREST_FLOOR-95;boss.damageCooldown=0;boss.followupClock=0;boss.announcedPhase=1;boss.patternIndex=0}forestPlace(forestCheckpoints.find(c=>c.id===forestState.checkpoint)||forestCheckpoints[0]);forestToast(fall?'树根接住了星光 · 返回最近星灯，机关与发现保留':'星光重聚 · 返回最近星灯，守卫重新备战')}
function forestApplySeal(){
 sf54SyncDynamicWorld();
 platforms=platforms.filter(p=>!p.forestSeal);
 if(!forestState.vineWallOpened54)platforms.push({x:2730,y:-2450,w:26,h:1290,forestSeal:true,seal:'windLift'});
 if(!forestState.sigil||!forestState.crownBell||!forestState.echo)platforms.push({x:6350,y:FOREST_FLOOR-340,w:26,h:390,forestSeal:true,seal:'court'});
}
function forestAllowed(portal){return !portal.need||(Array.isArray(portal.need)?portal.need:[portal.need]).every(k=>forestState[k]===true)}
function forestCloseJournal(){forestJournalOpen=false;forestJournal.classList.add('hide');window.stardustJournalState4410?.();forestJournalButton.setAttribute('aria-expanded','false');resetButtons();if(playing&&!portraitPaused&&!window.stardustSettingsPaused)resumeMusicAtPosition();forestGuideUpdate447();forestJournalButton.focus()}
function forestOpenJournal(){if(!playing||level!==1||portraitPaused||window.stardustSettingsPaused)return;forestJournalOpen=true;forestJournalButton.setAttribute('aria-expanded','true');resetButtons();stopBgm();forestJournal.classList.remove('hide');forestRenderJournal();if(rootRoom454())forestRootJournal454();forestGuide.classList.add('hide');window.stardustJournalState4410?.();document.getElementById('forestJournalClose').focus()}
document.addEventListener('stardust-close-journals4410',()=>{if(moonJournalOpen)moonSetJournal(false);if(forestJournalOpen)forestCloseJournal()});
forestJournalButton.onclick=forestOpenJournal;forestGuide.onclick=forestOpenJournal;document.getElementById('forestJournalClose').onclick=forestCloseJournal;
function forestCurrentArea(){if(rootRoom454())return 'rootmaze';const x=player.x,y=player.y+player.h;if(forestState.leafTrail451&&x<1200&&y<-780)return 'leaftrail';if(x>7230&&y<-2400)return 'end';if(x>6000&&y<-2300)return 'court';if(x>4600&&y<-1800)return 'bough';if(x>3800&&y<-1800)return 'crown';if(x>2200&&x<2730&&y<-1810)return 'garden';if(x>2730&&y<-1250)return 'crown';if(x>1700&&y<-850)return y>-1370?'hollow':'inner';if(y<-1200)return 'inner';if(x<700&&y<-500)return 'secret';if(y<-740)return 'heart';if(x>1250&&y<260)return 'canopy';if(x<800&&y<270)return 'swamp';if(y<390)return 'root';return 'entry'}
function forestObjective447(){
 if(typeof rootInside454==='function'&&rootInside454())return rootObjective454();
 const s=forestState;
 const goal=(step,title,detail,target,route=[])=>({step,title,detail,target,route});
 if(!s.sigil)return goal(1,'唤醒沼泽根印','从根系枢纽向西，抓藤上攀。',[560,-260],player.y+player.h>390?FOREST_ROUTES.entry:FOREST_ROUTES.swamp);
 if(!s.heartLit)return goal(2,'点亮巨树心室星灯','沿东侧林桥抓藤，折回心室。',[1450,-800],FOREST_ROUTES.trunk);
 if(!s.windLift)return goal(3,'转动古树引流轮','从树干中庭折向左上。',[1550,-1760],FOREST_ROUTES.inner);
 if(!s.vineWallOpened54)return goal(4,'回树干中庭 · R 拨开藤蔓封印墙','可从引流轮星门返回中庭；或顺路借「园丁支路」唤醒地下枯树庭。',[2700,-1280]);
 if(!s.crownBell)return goal(5,'穿越翠荆孢林 · 敲响林光钟','下劈花苞过桥，按 ↑ 抓藤登钟台。',[4330,-2000],FOREST_ROUTES.crown);
 if(!s.echo)return goal(6,enemies.some(e=>e.trial==='bough'&&e.alive)?'风枝守望 · 清除守卫':'风枝守望 · 激活回声石','钟台右上方，守望台东端。',[5230,-2240],FOREST_ROUTES.bough);
 if(s.cleared)return goal(7,'封印庭院 · 古林荆冠鹿神已安息',s.rootBloom454?'向东离开庭院。':'向东离开庭院 · 或先借星门「园丁支路」唤醒地下古树扩容星露瓶！',[7480,FOREST_FLOOR]);
 return goal(7,'封印庭院 · 挑战古林荆冠鹿神',forestBattle?forestBossHint60(boss):'沿回声横廊向右上，穿过庭院门。',[forestBattle?boss.x:FOREST_ARENA.boss,FOREST_FLOOR],forestBattle?[]:FOREST_ROUTES.court);
}
const FOREST_VINES45=[
 {id:'root-vine',x:405,top:348,bottom:510,name:'入口练习藤',exit:{x:476,y:405}},
 {id:'swamp-vine',x:210,top:-185,bottom:90,name:'浅滩攀藤'},
 {id:'bridge-vine',x:2628,top:-395,bottom:60,name:'林桥古藤',exit:{x:2535,y:-320}},
 {id:'crown-vine',x:4578,top:-2100,bottom:-1520,name:'树冠悬藤',exit:{x:4490,y:-2000}},
 {id:'leaf-1',x:210,top:-950,bottom:-650,name:'回声藤',hidden:true},
 {id:'leaf-2',x:430,top:-1240,bottom:-920,name:'回声藤',hidden:true},
 {id:'leaf-3',x:650,top:-1520,bottom:-1210,name:'回声藤',hidden:true},
 {id:'leaf-4',x:870,top:-1810,bottom:-1490,name:'回声藤',hidden:true}
];
function forestVineActive451(v){if(v.root454)return forestState.rootDoor454&&(!v.need||forestState[v.need])&&(v.need!=='rootBloom454'||rootReady454());return !v.hidden||forestState.leafTrail451}
function forestClimbUpdate45(dt){
 const p=player;p.climbLock45=Math.max(0,(p.climbLock45||0)-dt);
 let vine=FOREST_VINES45.find(v=>v.id===p.climb45&&forestVineActive451(v));
 const up=input('aimUp'),down=input('aimDown'),horizontal=Number(input('right'))-Number(input('left'));
 if(vine&&(tap('jump')||tap('dash')||(horizontal&&!up&&!down))){p.climb45=null;p.mantle451=false;p.climbLock45=.32;p.on=false;p.jumps=1;p.dashReady=true;p.vy=tap('jump')?-610:0;p.vx=horizontal*275;jumpBuffer=0;coyote=0;return false}
 if(!vine&&up&&!input('attack')&&p.climbLock45<=0&&p.dash<=0){
  vine=FOREST_VINES45.find(v=>forestVineActive451(v)&&Math.abs(p.x+p.w/2-v.x)<=38&&p.y+p.h>v.top+12&&p.y<v.bottom+8);
  if(vine){const candidate={x:vine.x-p.w/2,y:p.y,w:p.w,h:p.h};if(platforms.some(b=>!b.gone&&overlap(candidate,b)))vine=null;
   else{p.climb45=vine.id;p.mantle451=false;p.dash=0;p.vx=0;p.vy=0;p.on=false;p.jumps=0;p.dashReady=true;if(!forestState.vineLearned45){forestState.vineLearned45=true;forestToast('亮叶藤：上下攀爬，跳跃松手；主藤爬到顶会翻上枝台',5)}}
  }
 }
 if(!vine){p.mantle451=false;return false}
 p.on=false;p.jumps=0;p.dashReady=true;p.vx=0;p.vy=0;coyote=0;jumpBuffer=0;
 if(vine.exit&&(p.mantle451||(up&&p.y<=vine.top+.1))){
  p.mantle451=true;const tx=vine.exit.x-p.w/2,ty=vine.exit.y-p.h;
  const dx=tx-p.x;p.x+=Math.sign(dx)*Math.min(Math.abs(dx),190*dt);
  if(Math.abs(tx-p.x)<.01){p.y+=Math.sign(ty-p.y)*Math.min(Math.abs(ty-p.y),190*dt);if(Math.abs(p.y-ty)<.01){p.climb45=null;p.mantle451=false;p.climbLock45=.3;p.on=true}}
  return true;
 }
 p.x=vine.x-p.w/2;
 const oldY=p.y,delta=(Number(down)-Number(up))*(forestState.leafRelic451?222:185)*dt;
 let y=Math.max(vine.top,Math.min(vine.bottom-p.h,p.y+delta));
 for(const b of platforms){if(b.gone||p.x+p.w<=b.x||p.x>=b.x+b.w)continue;if(delta<0&&oldY>=b.y+b.h&&y<b.y+b.h)y=b.y+b.h;if(delta>0&&oldY+p.h<=b.y&&y+p.h>b.y)y=b.y-p.h}
 p.y=y;return true;
}
function forestDrawVines45(){
 g.save();for(const v of FOREST_VINES45){if(!forestVineActive451(v)||v.x<cam-80||v.x>cam+W/scale+80||v.bottom<camY||v.top>camY+H/scale)continue;
  g.lineCap='round';g.strokeStyle='#173c2a';g.lineWidth=9;g.beginPath();g.moveTo(v.x,v.top-22);g.lineTo(v.x,v.bottom);g.stroke();g.strokeStyle=player.climb45===v.id?'#e4ffc2':'#8dcea1';g.lineWidth=3;g.stroke();
  for(let y=v.top+9;y<v.bottom;y+=60)for(const d of [-1,1]){g.fillStyle=d>0?'#a4d99a':'#5aab86';g.beginPath();g.ellipse(v.x+d*8,y+d*5,10,4,d*.5,0,7);g.fill()}
  g.fillStyle='#e0efba';g.font='11px system-ui';g.textAlign='center';if(Math.abs(player.x-v.x)<110&&Math.abs(player.y+player.h-v.bottom)<120)forestLabel60(v.name+' · ↑ 抓取',v.x,v.bottom+21);
 }if(player.climb45){g.fillStyle='#e9ffd2';g.font='bold 12px system-ui';g.textAlign='center';}g.restore();
}
function forestSecretSync451(){
 if(forestState.leafTrail451&&!platforms.some(p=>p.id==='leaf-reward'))platforms.push({id:'leaf-reward',x:920,y:-1850,w:200,h:28,forest:true});
}
function forestSecretTick451(){
 forestSecretSync451();const feet=player.y+player.h,cx=player.x+player.w/2;
 if(forestState.leafTrail451&&Math.abs(cx-1020)<55&&Math.abs(feet+1850)<28&&player.on){forestTarget={kind:'leaf-reward',label:forestState.leafRelic451?'回到萤火隐庭 · R':'收取晨叶徽记 · 隐藏收藏品 · R'};forestAction.classList.remove('hide');forestAction.textContent=forestTarget.label}
}
function forestSecretDraw451(){
 if(!forestState.leafTrail451)return;g.save();if(!forestState.leafRelic451){forestStar448(1020,-1902,14,'#edffc2');g.strokeStyle='#9bd8ad';g.lineWidth=2;g.beginPath();g.ellipse(1020,-1902,22,28,.4,0,7);g.stroke()}
 g.fillStyle='#d6efbe';g.font='12px system-ui';g.textAlign='center';forestLabel60(forestState.leafRelic451?'晨叶回响 · 攀爬 +20% · R 返回':'藤海尽头 · 晨叶徽记',1020,-1938);g.restore();
}

function forestNextWaypoint447(){
 const goal=forestObjective447();
 if(goal.step==='支线'&&goal.target)return {x:goal.target[0],y:goal.target[1],interaction:true};
 const feet=player.y+player.h;
 if(goal.step===5&&player.x>2720){
  if(feet<=-1960&&!player.climb45)return {x:4330,y:-2000,interaction:true};
  const short=player.climb45==='canopy-short-vine'||(!player.climb45&&feet<=-1690&&player.x<4200);
  const vine=FOREST_VINES45.find(v=>v.id===(short?'canopy-short-vine':'crown-vine'));
  if(player.climb45===vine.id)return {...vine.exit,interaction:true};
  return {x:vine.x,y:vine.bottom-30,vine:true};
 }
 const climbing=FOREST_VINES45.find(v=>v.id===player.climb45);
 if(climbing&&({'root-vine':1,'swamp-vine':1,'bridge-vine':2})[climbing.id]===goal.step&&climbing.exit)return {...climbing.exit,interaction:true};
 if(!goal.route.length)return {x:goal.target[0],y:goal.target[1],interaction:true};
 const route=goal.route.map(id=>platforms.find(b=>b.id===id)).filter(Boolean);let index=-1;
 for(let i=0;i<route.length;i++){const b=route[i];if(player.x+player.w>b.x&&player.x<b.x+b.w&&Math.abs(player.y+player.h-b.y)<30)index=i}
 if(index<0){let best=Infinity;route.forEach((b,i)=>{const dx=Math.max(b.x-player.x,player.x-(b.x+b.w),0),dy=Math.abs(player.y+player.h-b.y);const d=dx+dy*1.7;if(d<best){best=d;index=Math.max(0,i-1)}})}
 if(!route.length)return {x:goal.target[0],y:goal.target[1],interaction:true};
 const next=route[Math.min(route.length-1,index+1)],current=route[index];
 const v=current&&({'step1':'root-vine','swamp2':'swamp-vine','east2':'bridge-vine','crown2':'crown-vine'}[current.id]);if(v){const vine=FOREST_VINES45.find(n=>n.id===v);return {x:vine.x,y:vine.bottom-30,id:current.id,vine:true,run:current.w>500}}
 if(current&&next.y<current.y-60&&player.x+player.w>next.x-65&&player.x<next.x+next.w){const retreat=next.x-100;if(retreat>current.x+35&&retreat<current.x+current.w-35)return {x:retreat,y:current.y,id:current.id,headroom:true}}
 if(current&&['east2','canopy1','crown2','echo1'].includes(current.id)&&index<route.length-1){const towards=next.x+next.w/2>current.x+current.w/2;const launch=towards?current.x+current.w-55:current.x+55;if(Math.abs(launch-player.x)>160)return {x:launch,y:current.y,id:current.id,run:true}}
 if(index===route.length-1)return {x:goal.target[0],y:goal.target[1],interaction:true};
 return {x:next.x+next.w/2,y:next.y,id:next.id};
}
function forestGuideUpdate447(){
 const visible=playing&&level===1&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused;
 forestGuide.classList.toggle('hide',!visible);if(!visible)return;
 const goal=forestObjective447();
 const hint=goal.detail;
 // DOM text nodes keep toast text from being interpreted as markup.
 const key=goal.step+'|'+goal.title+'|'+hint+'|'+forestCurrentArea();
 if(forestGuide.dataset.key!==key){forestGuide.dataset.key=key;forestGuide.setAttribute('aria-label',goal.title+'，打开地图查看线索');forestGuide.replaceChildren();const title=document.createElement('strong');title.textContent=(typeof goal.step==='number'?goal.step+'/7':goal.step)+' · '+goal.title;const sub=document.createElement('span');sub.textContent=hint;forestGuide.appendChild(title);forestGuide.appendChild(sub);forestGuide.setAttribute('title',FOREST_AREA_NAMES[forestCurrentArea()]+' · '+goal.detail)}
}
function forestRenderJournal(){
 const p=forestState,goal=forestObjective447(),area=forestCurrentArea();document.getElementById('forestCurrentGoal').textContent=`当前目标 ${typeof goal.step==='number'?goal.step+'/7':goal.step}：${goal.title}。${goal.detail}`;
 const marks=[['根琴',p.westHarp54],['古殿',p.abyssNest59],['荆棘角甲卫',p.abyssElite60],['归藤',p.abyssLoop59],['地下古树',p.rootBloom454]];
 document.getElementById('forestJournalText').textContent='星屑 '+score+'/'+total+' · 最近星灯 '+FOREST_CP_NAMES[p.checkpoint]+' · '+marks.map(([name,on])=>name+(on?' ✓':' ○')).join(' · ');
 const nodes=[['entry',75,370,'入口'],['root',185,325,'根系枢纽'],['swamp',62,245,'沼泽根印'],['canopy',305,285,'树干回廊'],['heart',305,225,'巨树心室'],['hollow',405,180,'树干中庭'],['inner',285,130,'巨树之腹'],['westtree',170,115,'西腹根琴厅'],['sporeforest',495,145,'立体孢子林'],['emeraldabyss',455,253,'深翠荆渊'],['mossnest',455,330,'萤苔隐巢'],['crown',460,80,'树冠钟台'],['bough',560,155,'风枝守望'],['court',560,255,'苔光庭院'],['secret',62,155,'隐庭 · 可选'],['garden',265,50,'月庭 · 可选']];
 const edges=[['entry','root'],['root','swamp'],['root','canopy'],['canopy','heart'],['heart','hollow'],['hollow','inner'],['inner','westtree'],['hollow','sporeforest'],['sporeforest','emeraldabyss'],['emeraldabyss','mossnest'],['sporeforest','crown'],['crown','bough'],['bough','court'],['swamp','secret'],['inner','garden']];
 const node=id=>nodes.find(n=>n[0]===id),solid=edges.map(([a,b])=>{const A=node(a),B=node(b);return `<path d="M${A[1]} ${A[2]}L${B[1]} ${B[2]}"/>`}).join('');
 const loops=srGateAwake22('root')?FOREST_GATES22.filter(g=>!['root','grove'].includes(g.id)&&srGateAwake22(g.id)).map(g=>['root',{heart:'heart',hollow:'hollow',valve:'inner',crown:'crown',court:'court',abyss:'emeraldabyss'}[g.id]]):[];
 document.getElementById('forestRouteMap').innerHTML='<svg viewBox="0 0 660 410" role="img" aria-label="森林路线图，实线为林桥与攀登路径，虚线为已开启捷径"><g fill="none" stroke="#57968f" stroke-width="3">'+solid+'</g><g fill="none" stroke="#9ce9df" stroke-width="2" stroke-dasharray="7 6">'+loops.map(([a,b])=>{const A=node(a),B=node(b);return `<path d="M${A[1]} ${A[2]}Q40 15 ${B[1]} ${B[2]}"/>`}).join('')+'</g>'+nodes.map(([id,x,y,name])=>`<g opacity="${p.visited.includes(id)||id===area?1:.6}"><circle cx="${x}" cy="${y}" r="${id===area?10:6}" fill="${id===area?'#ffe3a0':'#94d4bb'}"/><text x="${x}" y="${y+23}" fill="#e0f5ed" text-anchor="middle" font-size="14">${name}${id===area?' · 你在这里':''}</text></g>`).join('')+'</svg><p class="forest-map-legend">实线：可走的林桥与攀登路线　虚线：已唤醒的星门　金色圆点：当前位置</p>';
 const readable=action=>{if(typeof km==='undefined')return action;const pair=Object.entries(km).find(([,v])=>v===action);return pair&&typeof stardustReadable==='function'?stardustReadable(pair[0]):action};
 document.getElementById('forestJournalKeys').textContent=`当前键位：跳跃 ${readable('jump')} · 攻击 ${readable('attack')} · 冲刺 ${readable('dash')} · 攀爬 ${readable('aimUp')} / ${readable('aimDown')} · R 互动 · M 手记。触屏使用屏幕按钮；空中再次跳跃可双跳。亮叶藤蔓：上抓取、上下攀爬、跳跃松手；配合左右跳向平台。星技槽 I / II：${artKey72(0)} / ${artKey72(1)}。${crestHint72()}。`;
}
function forestTick(dt){
 forestPortalCooldown=Math.max(0,forestPortalCooldown-dt);if(time>forestToastUntil)forestNotice.classList.remove('shown');
 const p=player,cx=p.x+p.w/2,feet=p.y+p.h,area=forestCurrentArea();
 if(area!==forestArea){forestArea=area;if(!forestState.visited.includes(area)){forestState.visited.push(area);forestWrite();forestToast(FOREST_AREA_NAMES[area]+' · '+({emeraldabyss:'借花苞下劈、二段跳或冲刺自由飞渡开阔深谷',mossnest:'宽敞古树根殿 · 东侧乘翠风可直返上层',root:forestState.sigil?'根印已唤醒 · 东侧树干通往心室':'先去西侧左上方寻找根印',inner:forestState.windLift?'水脉已通 · 回中庭亲手拨开藤蔓墙，或左探西腹根琴厅':'绕树腔点亮幽灯并攀上引流轮，西侧另藏水脉暗室',westtree:'四根发光古树根弦在此静候 · 读古碑后挥剑拨奏',sporeforest:'中层花苞连跳、下层幽苔溪谷、上层穹冠密枝三层连通',sporelow:'西端粉菇可回桥头，东端通向深翠荆渊',sporehigh:'上层树冠秘境 · 中段穹冠捷藤直登钟台',crown:'钟台在上方；钟台左侧有星门',bough:forestState.echo?'回声已接通 · 继续向右上抵达庭院':'清除守卫后，触碰右侧回声石',court:'先点亮星灯，再向右挑战守卫',secret:'可选支线 · 寻找幽蓝林种',garden:'可选支线 · 发现月纹残片',sporetrail:'空中下劈荧光巨菇与孢子囊，连跳抵达东端',gloamwood:'随萤火微光前行，点亮三盏古林灯花驱散暗雾'}[area]||'金色光环提示主线下一落脚点'),4)}}
 if(cx<800&&feet<260&&feet>-360){forestGuideTime+=dt;if(forestGuideTime>3&&!forestState.clue){forestState.clue=true;forestWrite();forestToast('萤火飞向沼泽上方隐庭 · 可继续攀登，也可从树干的金色门户抵达',4)}}
 if(boss&&!boss.alive&&!forestState.cleared){forestState.cleared=true;forestState.bossReward18=false;forestState.rewardX18=rewardX18(1,boss.x);forestBattle=false;platforms=platforms.filter(p=>!p.forestArenaWall);enemyShots=[];bossMarks=[];forestWrite();forestToast('古林荆冠鹿神安息了 · 接住落下的苔光星纹',6)}
 if(!forestBattle&&boss?.alive&&forestState.sigil&&forestState.windLift&&forestState.crownBell&&forestState.echo&&player.x>FOREST_ARENA.left+50&&cx<FOREST_ARENA.right&&player.on&&Math.abs(feet-FOREST_FLOOR)<8){forestBattle=true;boss.state='intro';boss.clock=1.1;boss.announcedPhase=1;boss.damageCooldown=0;platforms.push({x:FOREST_ARENA.left,y:FOREST_FLOOR-340,w:24,h:390,forestArenaWall:true},{x:FOREST_ARENA.right,y:FOREST_FLOOR-340,w:24,h:390,forestArenaWall:true});forestToast('古林荆冠鹿神 · 蓄力时闪避，星核绽放时反击',5)}
 for(const f of FOREST_FLASKS452){
  if(forestState.flasks452.includes(f.id)||Math.hypot(cx-f.x,feet-24-f.y)>=36||!refillFlask452())continue;
  forestState.flasks452.push(f.id);forestWrite();burst(f.x,f.y,'#b2f4fb',28);hitRings.push({x:f.x,y:f.y,life:.45,max:.45,r:14,color:'#b8fbff'});if(typeof sfx==='function')sfx('flask_get');if(typeof triggerMilestoneFx63==='function')triggerMilestoneFx63('flask',f.x,f.y);
 }
 forestTarget=null;const near=(x,y,r=54)=>Math.abs(cx-x)<r&&Math.abs(feet-y)<28&&p.on;
 for(const cp of forestCheckpoints)if(near(cp.x,cp.y))forestTarget={kind:'lamp',point:cp,label:'在'+FOREST_CP_NAMES[cp.id]+'星灯休息 / 保存'};
 if(near(560,-260))forestTarget={kind:'sigil',label:forestState.sigil?'根印已唤醒 · 休息':'唤醒沼泽根印 · 然后回枢纽向东攀登'};
 if(near(500,-650))forestTarget={kind:'seed',label:!forestState.seed?'收取林种':forestState.leafTrail451?'叶钟已响 · 左侧藤海开放':forestState.heartLit?'敲响叶钟 · 开启藤海':'叶钟沉睡 · 需点亮心室星灯'};
 if(near(1550,-1760))forestTarget={kind:'valve',label:forestState.windLift?'引流轮已开启 · 休息':forestState.sigil?'转动引流轮 · 打开中庭右侧根系门':'引流轮缺少根印 · 先探索沼泽'};
 if(near(2370,-1880))forestTarget={kind:'fragment',label:forestState.fragment?'月纹残片已收录 · 休息':'收集月纹残片 · 可选纪念物'};
 if(near(4330,-2000))forestTarget={kind:'bell',label:forestState.crownBell?'林光钟已响 · 休息':'敲响林光钟 · 前往右侧风枝守望'};
 if(near(5230,-2240))forestTarget={kind:'echo',label:forestState.echo?'风枝回声已激活 · 休息':enemies.some(e=>e.trial==='bough'&&e.alive)?'回声石被守卫封住 · 清除平台上的两名守卫':'激活风枝回声 · 解开庭院门'};
 if(near(7480,FOREST_FLOOR))forestTarget={kind:'exit',label:forestState.cleared?'阅读归途碑文 · 结束第二章':'归途碑文 · 守卫仍在守望'};
 if(forestPortalCooldown<=0&&!forestBattle)for(const gate of forestPortals)if((gate.id!=='abyss'||srGateAwake22('abyss'))&&near(gate.x,gate.y,58))forestTarget={kind:'portal',gate,label:gate.gate22?srGateLabel22(gate):gate.activate&&!forestState[gate.activate]?'开启回环 → '+gate.name:forestAllowed(gate)?'传送 → '+gate.name:'未开启 → '+gate.name+' · 先完成对应区域'};
 forestSecretTick451();forestRootTick454(dt);const visible=playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused;forestAction.classList.toggle('hide',!visible||!forestTarget||forestBattle);if(forestTarget)forestAction.textContent=forestTarget.label+' · R';
 forestJournalButton.classList.toggle('hide',!visible);forestJournalButton.setAttribute('aria-expanded',String(forestJournalOpen));forestGuideUpdate447();
}
function forestInteract(){
 if(level!==1||!playing||portraitPaused||forestJournalOpen||window.stardustSettingsPaused||forestBattle)return;forestTick(0);const t=forestTarget;if(!t)return;if(t.kind==='root454')return forestRootInteract454(t);
 let changed=false;const heal=()=>{player.hp=growthMaxHp30();hpEl.textContent=growthHpText30()};
 if(t.kind==='portal'){
  if(t.gate.gate22)return srGateUse22(t.gate);
  if(!forestAllowed(t.gate)){forestToast(t.label,4);return}
  const first=t.gate.activate&&!forestState[t.gate.activate];if(first){forestState[t.gate.activate]=true;changed=true}
  if(first&&t.gate.unlockOnly)forestToast('回环已开启 · 继续主线，或再次互动返回枢纽',4);
  else{forestPlace({x:t.gate.to[0],y:t.gate.to[1]});forestToast('已抵达：'+t.gate.name,3.5)}
 }else if(t.kind==='leaf-reward'){if(!forestState.leafRelic451){forestState.leafRelic451=true;changed=true;forestToast('发现晨叶徽记 · 亮叶藤攀爬速度提升 20%，回声已写入手记',5)}else{forestPlace({x:500,y:-650});forestToast('回到萤火隐庭',3)}}else if(t.kind==='lamp'){forestState.checkpoint=t.point.id;if(t.point.id==='heart')forestState.heartLit=true;if(t.point.id==='court')forestState.courtLit=true;heal();changed=true}
 else if(t.kind==='sigil'){forestState.sigil=true;heal();changed=true;forestToast('根印醒来 · 从右侧跳下回到枢纽，再沿东侧树干上行',5)}
 else if(t.kind==='seed'){const first=!forestState.seed;forestState.seed=true;forestState.clue=true;if(typeof triggerMilestoneFx63==='function')triggerMilestoneFx63('seed',500,-650);if(typeof sfx==='function')sfx('seed_bloom');if(forestState.heartLit&&!forestState.leafTrail451){forestState.leafTrail451=true;forestSecretSync451();forestToast('获得幽蓝林种 · 叶钟共鸣开启藤海！林种亦可借任意星门「园丁支路」送往地下枯树庭',6.5)}else forestToast(forestState.leafTrail451?'藤海已开放 · 幽蓝林种可借任意星门「园丁支路」送往地下枯树庭':first?'获得幽蓝林种！入口东侧地下「枯树庭」似在等待这粒春天（可从任意林间星门借园丁支路前往）':'叶钟尚未苏醒 · 先点亮心室星灯（林种可送往地下枯树庭）',6.5);heal();changed=true}
 else if(t.kind==='fragment'){forestState.fragment=true;heal();changed=true;forestToast('获得月纹残片 · 倒悬古树记住了你的来访；往下落就是树干中庭',5)}
 else if(t.kind==='valve'){if(!forestState.sigil){forestToast('需要沼泽根印 · 用星门回到根系枢纽，再走西侧',5);return}const firstValve=!forestState.windLift;forestState.windLift=true;heal();changed=true;forestToast(firstValve?'古树水脉奔涌！中庭东侧藤蔓墙已松动；另有一股清流直落地下「枯树庭」——任意星门已开启「园丁支路」！':'古树水脉流淌不息 · 中庭藤蔓与地下枯树庭均已引通水脉',7)}
 else if(t.kind==='bell'){if(!forestState.windLift){forestToast('先打开古树内部的引流轮');return}forestState.crownBell=true;heal();changed=true;forestToast('林光钟响起 · 继续向右上，前往风枝守望',5)}
 else if(t.kind==='echo'){if(enemies.some(e=>e.trial==='bough'&&e.alive)){forestToast('先清除风枝平台上的两名守卫，再激活回声石');return}if(!forestState.crownBell){forestToast('回声石尚未共鸣 · 先敲响树冠林光钟');return}forestState.echo=true;heal();changed=true;forestToast('回声接通了庭院封印 · 继续向右上，门前有最后一盏星灯',5)}
 else if(t.kind==='exit'){if(!forestState.cleared){forestToast('守卫仍在守望森林');return}emberStart23();return}
 if(changed){
  forestApplySeal();
  if(!forestWrite())forestToast('本次探索已生效，但浏览器未能保存；请勿关闭页面',5);
  else if(t.kind==='lamp')forestToast('星灯已点亮 · 生命恢复，旅程已记录');
 }
 forestGuideUpdate447();
}
forestAction.onclick=forestInteract;
function forestComplete(){forestWrite();forestCleanup();playing=false;won=true;stopBgm();menu.classList.remove('hide');menu21.result('幽蓝深林 · 一棵树的旅程',`你从树根走到树冠，又在归途看见来时的月光。<br>星屑 ${score} / ${total} · 纪念物 ${Number(forestState.seed)+Number(forestState.fragment)} / 2 · 旅程 ${Math.floor(time/60)} 分 ${Math.floor(time%60)} 秒`,2,'进入下一章');backBtn.classList.add('hide');padSizeBtn.classList.add('hide');document.body.classList.remove('moon-playing');leaveFullscreen()}
function forestCleanup(){if(player){player.climb45=null;player.climbLock45=0}forestJournalOpen=false;forestJournal.classList.add('hide');forestAction.classList.add('hide');forestJournalButton.classList.add('hide');forestGuide.classList.add('hide');forestNotice.classList.remove('shown')}
UIManager.game(e=>{
 if(playing&&level===1&&!portraitPaused&&!window.stardustSettingsPaused&&!tutorialOpen455&&e.code==='KeyR'){
  if(!e.repeat)forestInteract();return true;
 }
});

