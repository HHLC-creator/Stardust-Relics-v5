// Chapter-local supplies and rewards. Persist with the existing journey, never on death.
function journey452(){return level===0?moonProgress:level===1?forestState:null}
function supplyState452(p){if(!p)return null;if(!p.supplies452||typeof p.supplies452!=='object')p.supplies452={bottles:1,tiers:0};const s=p.supplies452;s.bottles=Math.max(0,Math.min(2,Number.isFinite(s.bottles)?Math.floor(s.bottles):1));s.tiers=Math.max(0,Math.min(2,Number.isFinite(s.tiers)?Math.floor(s.tiers):0));return s}
function journeySave452(){return level===0?moonSaveExploration():level===1?forestWrite():false}
function journeyNotice452(text){if(level===0)moonSay(text,4);else if(level===1)forestToast(text,4);else if(level===2)forgeSay460(text,4)}
function useNectar452(){
 if(!playing||portraitPaused||moonJournalOpen||forestJournalOpen||tutorialOpen455||window.stardustSettingsPaused||moonDeath||won||player.hp<=0)return false;
 const s=supplyState452(level===2?forge460:journey452());if(!s)return false;
 if(player.hp>=growthMaxHp30()){journeyNotice452('生命已满 · 蜜酿留在行囊');return false}
 if(!s.bottles){journeyNotice452(level===2?'蜜酿已用完':'蜜酿已用完 · 本章 8 / 16 星屑奖励各补一瓶');return false}
 s.bottles--;player.hp++;hpEl.textContent=growthHpText30();if(level===2)forgeSave460();else journeySave452();burst(player.x+14,player.y+20,'#c7f5b2',20);tone(660,.16,'sine',.025);journeyNotice452('生命蜜酿 · 恢复一颗心');return true;
}
function rewardTick452(){
 const s=supplyState452(journey452());if(!s)return;
 const tier=score>=16?2:score>=8?1:0;
 if(tier>s.tiers){const gain=tier-s.tiers;s.bottles=Math.min(2,s.bottles+gain);s.tiers=tier;journeySave452();journeyNotice452(tier===1?'8 枚星屑 · 星引微光解锁，近处星屑更易拾取；蜜酿 +1（上限 2）':'16 枚星屑 · 点亮旅人星徽；蜜酿 +1（上限 2）')}
}
function rewardDescription452(){const s=supplyState452(journey452());return s?`探索奖赏：8 枚解锁星引微光（拾取半径 35 → 65），16 枚获得旅人星徽；各补一瓶蜜酿，上限两瓶。当前蜜酿 ${s.bottles}/2。${s.tiers>=2?'旅人星徽 ✓':''} 均非通关条件。`:''}
const nectarButton452=document.createElement('button');nectarButton452.id='nectar452';nectarButton452.type='button';nectarButton452.hidden=true;nectarButton452.setAttribute('aria-label','使用生命蜜酿，恢复一颗心');nectarButton452.onclick=useNectar452;document.body.appendChild(nectarButton452);
function supplyHud452(){const visible=playing&&level<2&&!portraitPaused&&!moonJournalOpen&&!forestJournalOpen&&!tutorialOpen455&&!window.stardustSettingsPaused&&!moonDeath&&!won;nectarButton452.hidden=!visible;if(visible){const action=level===0?moonInteract:forestAction;nectarButton452.style.bottom=Math.max(H<=450?48:66,action.classList.contains('hide')?0:H-action.getBoundingClientRect().top+6)+'px';const s=supplyState452(journey452());nectarButton452.textContent='♧ 蜜酿 '+s.bottles+'/2 · '+stardustReadable(stardustCustom.heal||stardustKeyDefaults.heal);nectarButton452.setAttribute('aria-disabled',String(!s.bottles||player.hp>=growthMaxHp30()))}}

function rootAtmosphere454(){
 const alive=forestState.rootBloom454;g.save();
 for(const [x,y,w,h] of [[1650,1010,340,240],[1110,1230,250,210],[3170,1460,540,360]]){g.strokeStyle='#31524a';g.lineWidth=14;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h*.55);g.bezierCurveTo(x-w/2,y-h*1.35,x+w/2,y-h*1.35,x+w/2,y-h*.55);g.lineTo(x+w/2,y);g.stroke()}
 for(let i=0;i<35;i++){const x=820+i*88,y=690+(i%4)*21;g.strokeStyle='#344c39';g.lineWidth=2;g.beginPath();g.moveTo(x,y-40);g.quadraticCurveTo(x+20,y+25,x-8,y+48);g.stroke();for(let j=0;j<4;j++){g.fillStyle=alive?'#638660':'#355d4d';g.beginPath();g.ellipse(x+Math.sin(j*3)*11,y+j*10,10,3,j%2?.6:-.6,0,7);g.fill()}}
 for(let i=0;i<45;i++){const x=820+(i*163)%3100+Math.sin(time*.4+i)*14,y=780+(i*71)%740-Math.sin(time*.7+i)*12;g.fillStyle=alive?'#d9efac88':'#8ec7be55';g.beginPath();g.arc(x,y,.8+i%3*.5,0,7);g.fill()}
 if(alive){const glow=g.createRadialGradient(3500,1380,0,3500,1380,650);glow.addColorStop(0,'#b9dc6c30');glow.addColorStop(1,'#a9d66b00');g.fillStyle=glow;g.fillRect(2850,730,1300,1300);for(let i=0;i<20;i++){const x=2830+i*55,y=1548;g.strokeStyle='#6c9b68';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-14,x+2,y-24);g.stroke();g.fillStyle=i%3?'#e9e6a0':'#b6e8c7';for(let j=0;j<5;j++){const a=j*6.28/5;g.beginPath();g.ellipse(x+2+Math.cos(a)*4,y-24+Math.sin(a)*4,3,2,a,0,7);g.fill()}}}g.restore();
}
function rootRainJar454(){g.save();g.fillStyle='#628a7b';g.beginPath();g.moveTo(1232,1237);g.bezierCurveTo(1238,1253,1219,1254,1225,1279);g.quadraticCurveTo(1250,1298,1275,1279);g.bezierCurveTo(1281,1254,1262,1253,1268,1237);g.closePath();g.fill();g.strokeStyle='#a1c4ab';g.lineWidth=3;g.beginPath();g.ellipse(1250,1236,19,5,0,0,7);g.stroke();g.beginPath();g.ellipse(1275,1264,12,15,0,Math.PI*1.4,Math.PI*.6);g.stroke();g.strokeStyle='#d0dfb0';g.lineWidth=1.5;g.beginPath();g.moveTo(1237,1255);g.quadraticCurveTo(1265,1260,1239,1279,1261,1282);g.stroke();g.fillStyle='#a69970';g.fillRect(1290,1275,22,14);g.fillStyle='#e4deb5';g.fillRect(1293,1272,16,12);g.fillStyle='#dbecc6';g.font='12px system-ui';g.textAlign='center';g.fillText('封存雨罐 · 园丁的手记',1250,1215);g.restore()}
function rootTree454(){
 const grown=forestState.rootBloom454?Math.min(1,rootBloomTime454/3.2):0,top=1180-grown*1000;g.save();g.fillStyle='#334a32';g.beginPath();g.moveTo(3440,1550);g.bezierCurveTo(3530,1340,3490,1060,3520,top);g.lineTo(3590,top+16);g.bezierCurveTo(3545,1050,3585,1360,3600,1550);g.closePath();g.fill();
 for(let i=0;i<5;i++){g.strokeStyle=i%2?'#6b7f50':'#213e2d';g.lineWidth=2+i%2;g.beginPath();g.moveTo(3460+i*25,1540);g.bezierCurveTo(3530+i*9,1390,3500+i*15,1100,3530+i*10,top+20);g.stroke()}
 for(const d of [-1,1]){g.strokeStyle='#3f5b39';g.lineCap='round';g.lineWidth=22;g.beginPath();g.moveTo(3500,1530);g.bezierCurveTo(3500+d*50,1520,3500+d*100,1538,3500+d*170,1550);g.stroke();g.lineWidth=20;g.beginPath();g.moveTo(3520,1340);g.bezierCurveTo(3520+d*90,1260,3520+d*100,1230,3520+d*165,1190-grown*150);g.stroke();for(let i=0;i<5;i++){const x=3520+d*(55+i*27),y=1300-i*25-grown*40;g.strokeStyle='#54784a';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+d*15,y-26,x+d*39,y-38);g.stroke();if(grown)for(let j=0;j<2;j++){g.fillStyle=['#689d61','#8dbc73','#b5cf88'][j];g.beginPath();g.ellipse(x+d*(15+j*12),y-18-j*11,18*grown,7*grown,d*.6,0,7);g.fill()}}}
 if(grown)for(let i=0;i<18;i++){const a=i*2.4,x=3560+Math.cos(a)*(60+i*6),y=top-8+Math.sin(a)*38;g.fillStyle=['#345d3d','#4f7a4a','#709456'][i%3];g.beginPath();g.ellipse(x,y,50,24,Math.sin(a)*.3,0,7);g.fill()}
 if(rootBloomTime454>.8&&rootBloomTime454<3.2){g.save();g.globalAlpha=Math.sin((rootBloomTime454-.8)/2.4*Math.PI)*.7;g.fillStyle='#d5efbb';g.shadowColor='#dcffc0';g.shadowBlur=16;g.beginPath();g.arc(3380,1499,8,0,7);g.fill();g.beginPath();g.moveTo(3365,1539);g.quadraticCurveTo(3369,1506,3380,1508);g.quadraticCurveTo(3395,1511,3398,1539);g.closePath();g.fill();g.strokeStyle='#d5efbb';g.lineWidth=3;g.beginPath();g.moveTo(3387,1518);g.quadraticCurveTo(3407,1515,3407,1499);g.stroke();g.restore()}
 g.fillStyle='#172e23';g.beginPath();g.ellipse(3490,1470,26,42,-.15,0,7);g.fill();g.strokeStyle=grown?'#c8e893':'#667753';g.lineWidth=4;g.stroke();
 if(grown){const glow=g.createRadialGradient(3490,1470,1,3490,1470,100);glow.addColorStop(0,'#e6ffad99');glow.addColorStop(1,'#b7ec8e00');g.fillStyle=glow;g.fillRect(3390,1370,200,200);g.fillStyle='#e9ffc8';g.beginPath();g.moveTo(3490,1448);g.bezierCurveTo(3465,1470,3481,1487,3490,1490);g.bezierCurveTo(3512,1480,3501,1462,3490,1448);g.fill();g.fillStyle='#355a40';g.beginPath();g.moveTo(3565,435);g.bezierCurveTo(3150,317,2470,320,2260,332);g.bezierCurveTo(2470,300,3150,292,3555,405);g.closePath();g.fill();g.beginPath();g.moveTo(3540,365);g.bezierCurveTo(3700,254,3850,204,3995,170);g.bezierCurveTo(3830,190,3690,240,3560,345);g.closePath();g.fill();for(const [lx,ly] of [[2380,321],[2490,314],[3850,205],[3940,181]]){g.fillStyle='#547b49';g.beginPath();g.ellipse(lx,ly-5,24,7,-.3,0,7);g.fill()}for(let i=0;i<14;i++){g.fillStyle='#efffb8';g.beginPath();g.arc(3470+Math.sin(time+i*3)*65,1470-grown*(i*60)+Math.cos(time*2+i)*8,2.5,0,7);g.fill()}}g.restore();
}

const ROOT_ROOMS454=[
 {id:'vestibule',name:'落根门廊',bit:1,x:100,y:55},
 {id:'crossing',name:'根脉交汇室',bit:2,x:275,y:100},
 {id:'cistern',name:'潜流蓄水层',bit:4,x:170,y:235},
 {id:'rain',name:'封存雨室',bit:8,x:65,y:160},
 {id:'grove',name:'枯树庭',bit:16,x:455,y:235},
 {id:'return',name:'新生返枝',bit:32,x:455,y:45}
];
const ROOT_STONE454=[
 ['root-vestibule',860,900,540,34],['root-cross-west',1380,1100,740,34],['root-cross-east',2250,1100,750,34],
 ['root-view',3300,1100,650,34],['root-cistern-west',760,1550,1060,55],['root-cistern-east',2010,1550,1990,55],
 ['root-pit',1820,1710,190,45],['root-pit-step',1900,1630,90,24],['root-rain',1000,1290,500,32],
 ['root-left-wall',740,650,30,960],['root-roof',1060,650,2890,40],['root-terrace19',1375,1000,165,27],
 ['root-right-wall',4030,650,30,960],['root-gate',3000,815,35,285]
];
const ROOT_VINES454=[
 {id:'burrow-entry',x:930,top:500,bottom:900,name:'门廊归藤',exit:{x:1030,y:610},root454:true},
 {id:'burrow-west',x:800,top:800,bottom:1550,name:'西壁回环藤',exit:{x:900,y:900},root454:true},
 {id:'burrow-rain',x:980,top:1180,bottom:1550,name:'雨室攀藤',exit:{x:1120,y:1290},root454:true},
 {id:'burrow-loop',x:2190,top:1000,bottom:1550,name:'根闸回环藤',exit:{x:2300,y:1100},root454:true,need:'rootLoop454'},
 {id:'burrow-return',x:3980,top:190,bottom:1550,name:'新生天藤',exit:{x:3860,y:300},root454:true,need:'rootBloom454'}
];
let rootBloomTime454=0,rootLanternRest454=0,rootLastSeen454=0;
function rootReady454(){return forestState.rootBloom454&&rootBloomTime454>=3.2}
function rootInside454(p=player){return forestState.rootDoor454&&p.x>700&&p.x<4100&&p.y+p.h>730}
function rootRoom454(){const p=player,y=p.y+p.h;if(!rootInside454())return rootReady454()&&p.x>2270&&p.x<4020&&y>=280&&y<=330?ROOT_ROOMS454[5]:null;if(y<1130)return p.x<1480?ROOT_ROOMS454[0]:ROOT_ROOMS454[1];if(p.x<1550&&y<1370)return ROOT_ROOMS454[3];return p.x>=2600?ROOT_ROOMS454[4]:ROOT_ROOMS454[2]}
function rootCameraLimit454(){return rootInside454()?1500:80}
function forestRootSync454(){
 platforms=platforms.filter(p=>!p.root454);
 const entry=platforms.find(p=>p.id==='entrance');if(entry)entry.w=860;
 const add=(id,x,y,w,h)=>platforms.push({id,x,y,w,h,forest:true,root454:true,specialShortcut08:id==='root-terrace19'||id==='root-vestibule'});
 add('root-entry-east',1000,610,60,110);
 if(!forestState.rootDoor454)add('root-hatch',860,610,140,110);
 if(forestState.rootDoor454){for(const [id,x,y,w,h] of ROOT_STONE454)if(id!=='root-gate'||!rootReady454())add(id,x,y,w,h);if(!forestState.rootClog454)add('root-clog',2440,1470,55,80)}
 if(forestState.rootDoor454)for(const e of [{id:'burrow-crawler',x:1600,y:1520,l:1540,r:1710,type:'crawler'},{id:'burrow-archer',x:2470,y:1070,l:2400,r:2580,type:'archer'},{id:'burrow-sluice-guard',x:2310,y:1520,l:2240,r:2360,type:'crawler'}])if(!enemies.some(n=>n.id===e.id))enemies.push({...e,hp:2,alive:true,v:35,baseY:e.y,vel:0,turn:0,flash:0,cool:1.8});
 if(rootReady454()){add('root-grown-west',1270,300,670,32);add('root-grown-east',2270,300,1670,32)}
 for(const v of ROOT_VINES454)if(!FOREST_VINES45.some(x=>x.id===v.id))FOREST_VINES45.push(v);
 spikes=spikes.filter(s=>!s.root454);if(forestState.rootDoor454)spikes.push({x:1860,y:1688,w:60,root454:true});
}
function rootObjective454(){
 const s=forestState,room=rootRoom454();let title='探索根下回廊',detail='交汇室右侧的根扉从另一边上闩；下层潜流能绕到它背后。',target=forestState.rootLoop454?(forestState.rootClog454?[3490,1550]:[2467,1550]):[2140,1550];
 if(room?.id==='vestibule'){title='落根门廊 · 寻找水声';detail='向右落到交汇室；身后的归藤始终能返回地表。';target=[1700,1100]}
 if(room?.id==='rain'){title='封存雨室 · 留下的园丁手记';detail='旧雨罐还在等待来水；旁边的攀藤可以返回潜流层。';target=[1250,1290]}
 if(room?.id==='grove'){title=s.rootBloom454?'树心复苏 · 回到来时的森林':'一棵仍在等待的树';detail=s.rootBloom454?'在树前取走提灯；右侧新生天藤会带你看见旧路的新样子。':!s.seed?'这片树庭缺一颗幽蓝林种。雨室留下了线索。':!s.windLift?'树根仍然干涸。上层古树内部的引流轮能唤回水脉。':!s.rootClog454?'水道被下层枯枝堵住，近战或远程都能清开。':'水已抵达，靠近枯树按互动，种下林种。';target=[3490,1550]}
 if(room?.id==='return'){title='新枝接回了根系枢纽';detail='向左沿新生枝道走，原来的枢纽就在尽头；提灯会在静立时回应附近未探支路。';target=[1080,300]}
 return {step:'支线',title,detail,target,route:[]};
}
function rootBreak454(){if(level!==1||!forestState.rootDoor454||forestState.rootClog454)return;forestState.rootClog454=true;forestRootSync454();forestWrite();burst(2467,1500,'#c8a978',26);shake=Math.max(shake,4);forestToast(forestState.windLift?'枯枝散开，水流奔向了树庭':'水槽已疏通 · 等待上层引流轮送来水',4)}
function rootStrike454(x,y,angle,reach){if(level===1&&!forestState.rootClog454&&attackArcHits(x,y,angle,2467,1510,33,reach))rootBreak454()}
function forestRootTick454(dt){
 if(forestState.rootBloom454&&rootBloomTime454<3.2){rootBloomTime454=Math.min(3.2,rootBloomTime454+dt);if(rootBloomTime454===3.2){forestRootSync454();forestToast('新枝越过树壁，回到了最初的枢纽 · 右侧天藤已经长成',5)}}
 rootLanternRest454=player.on&&Math.abs(player.vx)<8?rootLanternRest454+dt:0;
 const room=rootRoom454();if(room&&!((forestState.rootSeen454||0)&room.bit)){forestState.rootSeen454=(forestState.rootSeen454||0)|room.bit;forestWrite();forestToast('发现 · '+room.name,2.2)}
 const near=(x,y,range=70)=>Math.abs(player.x+13.5-x)<range&&Math.abs(player.y+player.h-y)<65;
 let node=null,label='';
 if(near(920,610,95)){node='entry';label=forestState.rootDoor454?'根下入口已开放 · 向下探索':'拨开缠根 · 跟随地底水声'}
 if(rootInside454()){
  if(near(1250,1290)){node='note';label=forestState.rootNote454?'重读园丁手记':'阅读封存的园丁手记'}
  if(near(2140,1550)){node='loop';label=forestState.rootLoop454?'根闸已开启 · 右侧藤蔓回交汇室':'从内侧拉开根闸 · 接通回环'}
  if(near(3490,1550,90)){node='tree';label=!forestState.rootBloom454?'查看枯树 · 种下林种':!rootReady454()?'水脉正在唤醒古树':!forestState.rootLantern454?'取走萤火提灯':'新枝已通往来路 · 右侧攀藤'}
 }
 if(node)forestTarget={kind:'root454',node,label};
}
function forestRootInteract454(t){
 const s=forestState;
 if(t.node==='entry'){s.rootDoor454=true;forestRootSync454();forestToast('缠根松开了 · 落下后可沿归藤返回',4)}
 if(t.node==='note'){s.rootNote454=true;s.clue=true;forestToast('园丁手记：林种留在萤火隐庭；引流轮转动后，清开潜流枯枝，把它种在枯树庭。',7)}
 if(t.node==='loop'){s.rootLoop454=true;forestRootSync454();forestToast('根闸从内侧拉开 · 上方竟是刚才的交汇室',4)}
 if(t.node==='tree'){
  if(!s.rootBloom454){if(!s.seed){forestToast('树皮里留着一枚种子的形状 · 去寻找萤火隐庭',5);return}if(!s.windLift||!s.rootClog454){forestToast(!s.windLift?'树下没有水 · 上层引流轮尚未送来水脉':'水声停在下层枯枝处 · 用近战或远程疏通',5);return}s.rootBloom454=true;rootBloomTime454=0;player.inv=Math.max(player.inv,4);forestToast('你把林种放进树心。古树开始沿着旧水脉，重新记起春天。',6);burst(3490,1430,'#d5f9b5',45);tone(660,.5,'sine',.035)}
  else if(rootReady454()&&!s.rootLantern454){s.rootLantern454=true;forestToast('获得萤火提灯 · 安全处站定，附近未探支路会回应微光',6);burst(player.x,player.y,'#edffaf',25)}
 }
 if(!forestWrite())forestToast('发现已生效，但浏览器未能保存，请勿关闭页面',5);forestGuideUpdate447();
}
function rootLanternTarget454(){
 if(!forestState.rootLantern454||rootLanternRest454<.8)return null;
 const targets=[];if(!forestState.seed)targets.push([500,-650]);if(!forestState.fragment)targets.push([2370,-1880]);if(!forestState.leafRelic451&&forestState.heartLit)targets.push([500,-650]);
 return targets.sort((a,b)=>Math.hypot(player.x-a[0],player.y-a[1])-Math.hypot(player.x-b[0],player.y-b[1])).find(t=>Math.hypot(player.x-t[0],player.y-t[1])<1150)||null;
}
function forestRootDraw454(){
 const s=forestState;g.save();
 if(s.rootDoor454&&cam<4100&&cam+W/scale>700&&camY+H/scale>540){
  sc22RootCave();
  for(const [x,y,w] of [[970,800,370],[1700,1000,300],[1120,1450,510],[2720,1460,260]]){const glow=g.createRadialGradient(x,y,0,x,y,w);glow.addColorStop(0,s.rootBloom454?'#739c5644':'#487c7330');glow.addColorStop(1,'#15333600');g.fillStyle=glow;g.fillRect(x-w,y-w,w*2,w*2)}
  rootAtmosphere454();drawForestWater19();g.fillStyle='#274846';g.fillRect(1818,1683,195,27);g.strokeStyle='#79b5a877';g.lineWidth=2;g.beginPath();g.moveTo(1820,1685);g.quadraticCurveTo(1910,1675+Math.sin(time*2)*4,2010,1685);g.stroke();
  const water=s.windLift&&s.rootClog454;g.strokeStyle=water?'#9ae9d4aa':'#42615b';g.lineWidth=5;g.beginPath();g.moveTo(1700,690);g.lineTo(1700,1440);g.lineTo(3350,1440);g.lineTo(3460,1520);g.stroke();if(water)for(let i=0;i<16;i++){const x=1740+(i*103+time*100)%1550;g.fillStyle='#c8f9e4';g.fillRect(x,1437,12,3)}
  for(const v of ROOT_VINES454){if(!forestVineActive451(v))continue;g.strokeStyle='#35583c';g.lineWidth=15;g.beginPath();g.moveTo(v.x-90,v.top+18);g.quadraticCurveTo(v.x-45,v.top-50,v.x+25,v.top-22);g.stroke()}
  if(!s.rootClog454){g.strokeStyle='#926d48';g.lineWidth=9;for(let i=0;i<4;i++){g.beginPath();g.moveTo(2440+i*14,1550);g.lineTo(2454+i*8,1470);g.stroke()}g.fillStyle='#f2d5a0';g.font='12px system-ui';g.textAlign='center';g.fillText('堵住的枯枝 · 可击碎',2467,1452)}
  rootRainJar454();
  for(const [x,y,t] of [[1150,835,'落根门廊'],[1810,1020,'根脉交汇 · 上闩根扉 →'],[1620,1490,'潜流蓄水层'],[3150,1490,'枯树庭']]){g.fillStyle='#aac8b4';g.font='13px system-ui';g.textAlign='center';g.fillText(t,x,y)}
  g.fillStyle='#d9e7b1';g.font='12px system-ui';g.fillText('← 封存雨室       回环根闸 ↑       树庭 →',2160,1510);
  if(!s.rootBloom454)rootTree454();
 }
 if(s.rootBloom454&&cam<4200&&cam+W/scale>1100&&camY<1600&&camY+H/scale>100)rootTree454();
 if(!s.rootDoor454&&cam<1100&&cam+W/scale>800){g.strokeStyle='#8b9160';g.lineWidth=7;for(let x=870;x<1000;x+=25){g.beginPath();g.moveTo(x,610);g.quadraticCurveTo(x+12,590,x+23,610);g.stroke()}g.fillStyle='#e5e5b7';g.font='12px system-ui';g.textAlign='center';g.fillText('树根间传来水声',930,570)}
 g.restore();
}
function forestLanternDraw454(){if(!forestState.rootLantern454)return;const target=rootLanternTarget454(),cx=player.x+14,cy=player.y-14;g.save();for(let i=0;i<7;i++){const f=((time*.35+i/7)%1),a=time+i*6.28/7,x=target?cx+(target[0]-cx)/Math.max(1,Math.hypot(target[0]-cx,target[1]-cy))*f*100:cx+Math.cos(a)*24,y=target?cy+(target[1]-cy)/Math.max(1,Math.hypot(target[0]-cx,target[1]-cy))*f*100:cy+Math.sin(a)*14;g.shadowColor='#eaff9a';g.shadowBlur=9;g.fillStyle='#f5ffd4';g.beginPath();g.arc(x,y,2.3,0,7);g.fill()}g.restore()}
function forestRootJournal454(){
 let box=document.getElementById('rootJournal454');if(!box){box=document.createElement('section');box.id='rootJournal454';document.querySelector('#forestJournal article').appendChild(box)}const s=forestState,seen=s.rootSeen454||0,edges=[[0,1],[1,2],[2,3],[2,4],[2,0],...(s.rootLoop454?[[2,1]]:[]),...(s.rootBloom454?[[4,5],[5,0]]:[])];
 box.innerHTML='<h3>根下回廊 · 走过的地方才会留下轮廓</h3><svg viewBox="0 0 560 290" role="img" aria-label="根下迷宫已探索房间与回环"><g fill="none" stroke="#6dada2" stroke-width="3">'+edges.filter(([a,b])=>(seen&ROOT_ROOMS454[a].bit)&&(seen&ROOT_ROOMS454[b].bit)).map(([a,b])=>{a=ROOT_ROOMS454[a];b=ROOT_ROOMS454[b];return `<path d="M${a.x} ${a.y}L${b.x} ${b.y}"/>`}).join('')+'</g>'+ROOT_ROOMS454.filter(n=>seen&n.bit).map(n=>`<rect x="${n.x-42}" y="${n.y-16}" width="84" height="32" rx="8" fill="${rootRoom454()?.id===n.id?'#736946':'#214c48'}"/><text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="12" fill="#eff7d9">${n.name}</text>`).join('')+'</svg><p>林种 '+(s.seed?'✓':'待寻')+' · 上层引水 '+(s.windLift?'✓':'未通')+' · 水槽 '+(s.rootClog454?'已疏通':'被枯枝阻塞')+' · 回环 '+(s.rootLoop454?'已开':'未开')+' · 古树 '+(s.rootBloom454?'已复苏':'沉睡')+' · 萤火提灯 '+(s.rootLantern454?'已获得':'未获得')+'。未探索的房间不提前显示。站定后，提灯只回应附近的可选支路。</p>';
}

