// Chapter-local supplies and rewards. Persist with the existing journey, never on death.
function journey452(){
 return level===0?moonProgress:level===1?forestState:level===2?forge460:level===3?wind23?.s:null;
}
function supplyMax452(){
 return (typeof G30!=='undefined'&&Array.isArray(G30.skills)&&G30.skills.includes('root_flask3'))||(typeof forestState!=='undefined'&&forestState?.rootBloom454)?3:2;
}
function supplyState452(p){if(!p)return null;const mx=supplyMax452();if(!p.supplies452||typeof p.supplies452!=='object')p.supplies452={bottles:1,tiers:0};const s=p.supplies452;s.bottles=Math.max(0,Math.min(mx,Number.isFinite(s.bottles)?Math.floor(s.bottles):1));s.tiers=Math.max(0,Math.min(2,Number.isFinite(s.tiers)?Math.floor(s.tiers):0));return s}
function journeySave452(){return [moonSaveExploration,forestWrite,forgeSave460,windWrite23][level]?.()}
function journeyNotice452(text){if(level===0)moonSay(text,4);else if(level===1)forestToast(text,4);else if(level===2)forgeSay460(text,4);else if(level===3)windSay23(text,4)}
function refillFlask452(){
 const s=supplyState452(journey452()),mx=supplyMax452();
 if(!s||s.bottles>=mx)return false;
 s.bottles++;supplyHint96();journeyNotice452('✦ 星露瓶 +1 · '+s.bottles+'/'+mx);return true;
}
function useFlask452(){
 if(!mobile05CanAct()||srPaused21||srFreeze22||player.hp<=0)return false;
 const s=supplyState452(journey452());if(!s)return false;
 if(g30En>=g30EnMax){journeyNotice452('星能已满 · 星露瓶留在行囊');return false}
 if(!s.bottles){journeyNotice452('星露瓶已用完 · 本章 8 / 16 颗地图星屑各奖一瓶');return false}
 const before=g30En;
 supplyHint96();s.bottles--;g30EnGain(4);journeySave452();
 if(level===2&&forge460.relics.includes(28))player.inv=Math.max(player.inv,.6);
 burst(player.x+14,player.y+20,'#b2f4fb',20);sfx('heal');
 journeyNotice452('✦ 星露瓶 · 星能 +'+(g30En-before));return true;
}
let supplyShown96=false;
function supplyHint96(){
 if(supplyShown96)return;
 supplyShown96=true;
 try{if(localStorage.getItem('stardust_supply96'))return;localStorage.setItem('stardust_supply96','1')}catch{}
 guideNote96(readable455('heal')+' 喝星露补星能 · F 凝息耗能回血',4600);
}
function rewardTick452(){
 const s=supplyState452(journey452()),mx=supplyMax452();if(!s)return;
 const tier=score>=16?2:score>=8?1:0;
 if(tier>s.tiers){
  supplyHint96();
  s.bottles=Math.min(mx,s.bottles+tier-s.tiers);s.tiers=tier;journeySave452();
  journeyNotice452(tier===1?'8 颗地图星屑 · 星引微光解锁 · 星露瓶 +1（上限 '+mx+'）':'16 颗地图星屑 · 点亮旅人星徽 · 星露瓶 +1（上限 '+mx+'）');
 }
}
function rewardDescription452(){const s=supplyState452(journey452()),mx=supplyMax452();return s?'探索奖赏：地图星屑达到 8 / 16 颗，各补一瓶星露瓶。8 颗扩大拾取范围，16 颗点亮旅人星徽。星露瓶 '+s.bottles+'/'+mx+(mx>=3?'（枯树庭古树已永久扩容至 3 瓶）':'')+'。':''}
function flaskButton452(b,s,withKey=false){
 const mx=supplyMax452();
 const label='✦ 星露瓶 '+s.bottles+'/'+mx+(withKey?' · '+stardustReadable(stardustCustom.heal||stardustKeyDefaults.heal):'');
 if(b.textContent!==label){
  b.textContent=label;b.setAttribute('aria-label','使用星露瓶（'+s.bottles+'/'+mx+'），恢复 4 格星能');
 }
 b.disabled=!s.bottles||g30En>=g30EnMax;
}
const nectarButton452=document.createElement('button');nectarButton452.id='nectar452';nectarButton452.type='button';nectarButton452.hidden=true;nectarButton452.onclick=useFlask452;document.body.appendChild(nectarButton452);
function supplyHud452(){
 const visible=level<4&&level!==2&&mobile05CanAct();nectarButton452.hidden=!visible;
 if(visible)flaskButton452(nectarButton452,supplyState452(journey452()),true);
}

function rootAtmosphere454(){
 const alive=forestState.rootBloom454;g.save();
 // v5.9.5 预览68：三座地下洞窟根拱全部扎实落地（分别落在交汇室 y=1100、封存雨室 y=1290、枯树庭 y=1550），彻底消灭 60~90px 悬空断拱脚！
 for(const [x,y,w,h] of [[1650,1106,340,290],[1145,1296,250,240],[3170,1556,540,410]]){g.strokeStyle='#31524a';g.lineWidth=14;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h*.55);g.bezierCurveTo(x-w/2,y-h*1.35,x+w/2,y-h*1.35,x+w/2,y-h*.55);g.lineTo(x+w/2,y);g.stroke()}
 for(let i=0;i<35;i++){const x=820+i*88,y=690+(i%4)*21;g.strokeStyle='#344c39';g.lineWidth=2;g.beginPath();g.moveTo(x,y-40);g.quadraticCurveTo(x+20,y+25,x-8,y+48);g.stroke();for(let j=0;j<4;j++){g.fillStyle=alive?'#638660':'#355d4d';g.beginPath();g.ellipse(x+Math.sin(j*3)*11,y+j*10,10,3,j%2?.6:-.6,0,7);g.fill()}}
 for(let i=0;i<45;i++){const x=820+(i*163)%3100+Math.sin(time*.4+i)*14,y=780+(i*71)%740-Math.sin(time*.7+i)*12;g.fillStyle=alive?'#d9efac88':'#8ec7be55';g.beginPath();g.arc(x,y,.8+i%3*.5,0,7);g.fill()}
 if(alive){const glow=g.createRadialGradient(3500,1380,0,3500,1380,650);glow.addColorStop(0,'#b9dc6c30');glow.addColorStop(1,'#a9d66b00');g.fillStyle=glow;g.fillRect(2850,730,1300,1300);for(let i=0;i<20;i++){const x=2830+i*55,y=1548;g.strokeStyle='#6c9b68';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-14,x+2,y-24);g.stroke();g.fillStyle=i%3?'#e9e6a0':'#b6e8c7';for(let j=0;j<5;j++){const a=j*6.28/5;g.beginPath();g.ellipse(x+2+Math.cos(a)*4,y-24+Math.sin(a)*4,3,2,a,0,7);g.fill()}}}g.restore();
}
function rootRainJar454(){g.save();g.fillStyle='#628a7b';g.beginPath();g.moveTo(1232,1237);g.bezierCurveTo(1238,1253,1219,1254,1225,1279);g.quadraticCurveTo(1250,1298,1275,1279);g.bezierCurveTo(1281,1254,1262,1253,1268,1237);g.closePath();g.fill();g.strokeStyle='#a1c4ab';g.lineWidth=3;g.beginPath();g.ellipse(1250,1236,19,5,0,0,7);g.stroke();g.beginPath();g.ellipse(1275,1264,12,15,0,Math.PI*1.4,Math.PI*.6);g.stroke();g.strokeStyle='#d0dfb0';g.lineWidth=1.5;g.beginPath();g.moveTo(1237,1255);g.quadraticCurveTo(1265,1260,1239,1279,1261,1282);g.stroke();g.fillStyle='#a69970';g.fillRect(1290,1275,22,14);g.fillStyle='#e4deb5';g.fillRect(1293,1272,16,12);if(typeof forestPillLabel65==='function')forestPillLabel65('封存雨罐 · 园丁的手记',1250,1212,1250,1290,'#e8f8d8',230,180);g.restore()}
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
 if(forestState.rootDoor454)for(const e of [{id:'burrow-crawler',x:1600,y:1520,l:1540,r:1710,type:'crawler'},{id:'burrow-archer',x:2470,y:1070,l:2400,r:2580,type:'archer'},{id:'burrow-sluice-guard',x:2310,y:1520,l:2240,r:2360,type:'crawler'}])if(!enemies.some(n=>n.id===e.id))enemies.push({...e,hp:3,alive:true,v:41,baseY:e.y,vel:0,turn:0,flash:0,cool:1.48});
 if(rootReady454()){add('root-grown-west',1270,300,670,32);add('root-grown-east',2270,300,1670,32)}
 for(const v of ROOT_VINES454)if(!FOREST_VINES45.some(x=>x.id===v.id))FOREST_VINES45.push(v);
 spikes=spikes.filter(s=>!s.root454);if(forestState.rootDoor454)spikes.push({x:1860,y:1688,w:60,root454:true});
}
function rootGrantRewards66(silent=false){
 let changed=false;
 if(typeof G30!=='undefined'&&Array.isArray(G30.skills)&&!G30.skills.includes('root_flask3')){
  G30.skills.push('root_flask3');changed=true;
 }
 if(typeof srLamp21!=='undefined'&&srLamp21&&typeof srOwn21==='function'&&!srOwn21('springpulse')){
  srLamp21.owned.push('springpulse');
  if(typeof srUsedSlots21==='function'&&srUsedSlots21()+1<=srLamp21.capacity)srLamp21.equipped.push('springpulse');
  changed=true;
 }
 if(!silent){
  const sup=supplyState452(forestState);
  if(sup)sup.bottles=supplyMax452();
  if(!forestState.rootDust66){
   forestState.rootDust66=true;
   if(typeof g30DropDust==='function')g30DropDust(3490,1450,18);
   if(typeof g30ChangeDust==='function')g30ChangeDust(60);
  }
 }
 if(changed&&typeof g30Save==='function')g30Save();
}
function rootObjective454(){
 const s=forestState,room=rootRoom454();
 let title='根下回廊 · 循水脉下行',detail='交汇室右侧的根扉从另一边上闩；向下落入潜流层绕到它背后。',target=!s.rootNote454?[1250,1290]:!s.rootClog454?[2467,1550]:!s.rootBloom454?[3490,1550]:[3980,1550];
 if(room?.id==='vestibule'){title='落根门廊 · 探访地下古树';detail='向右落到根脉交汇室；身后归藤始终能返回地表。';target=[1700,1100]}
 if(room?.id==='rain'){title=!s.rootCache66?'封存雨室 · 手记与琥珀星匣':'封存雨室 · 留下的园丁手记';detail=!s.rootCache66?'右侧藏着一只琥珀星匣，左侧雨罐留着园丁手记；旁边的攀藤可回潜流层。':'手记指明了唤醒古树的三件事；旁边的攀藤可返回潜流层。';target=!s.rootCache66?[1405,1290]:[1250,1290]}
 if(room?.id==='cistern'){
  if(!s.rootClog454){title='潜流蓄水层 · 击碎枯枝疏通水脉';detail=s.windLift?'清流正被东侧枯枝挡住！挥剑或星豆击碎枯枝，放水直奔枯树庭。':'东侧枯枝堵住了水槽，可先挥剑击碎；左侧攀藤通往封存雨室。';target=[2467,1550]}
  else if(!s.rootBloom454){title='潜流蓄水层 · 水脉已通，东赴枯树庭';detail=s.seed&&s.windLift?'水脉与林种齐备，径直向东去枯树庭唤醒古树！':!s.windLift?'水槽已通，可先去东侧唤醒「枯树庭星门」，再回上层转动引流轮。':'水槽已通，可先去东侧唤醒「枯树庭星门」，再去萤火隐庭取幽蓝林种。';target=[3490,1550]}
  else{title='潜流蓄水层 · 古树已复苏';detail='东侧枯树庭星门与新生天藤都已开放。';target=[3720,1550]}
 }
 if(room?.id==='grove'){
  if(s.rootBloom454){title='枯树庭 · 古树春脉已醒';detail='右侧新生天藤直返根系枢纽，树旁星门亦可随时往返；靠树按 R 可随时憩息回满。';target=[3980,1550]}
  else if(s.seed&&s.windLift&&s.rootClog454){title='枯树庭 · 种下幽蓝林种唤醒古树！';detail='林种与清流均已抵达！靠近树心按 R 种下春天，赢取星露瓶扩容与专属星灯刻印。';target=[3490,1480]}
  else if(!s.rootClog454){title='向西击碎潜流枯根障 · 疏通水脉';detail='清流与林种需通过西侧潜流根脉流入树根；先往左挥剑击碎盘错枯根。';target=[2467,1500]}
  else{
   const awake=typeof srGateAwake22==='function'&&srGateAwake22('grove');
   if(!s.seed&&!s.windLift){
    title=awake?'还缺「幽蓝林种」与「引流轮」· 借右侧星门返地表':'先唤醒右侧星门 · 返地表寻「幽蓝林种」与「引流轮」';
    detail='枯根已通，但地上还缺幽蓝林种（萤火隐庭）与上层引流轮；用右侧星门可一键借「园丁支路」直达萤火隐庭！';
   }else if(!s.seed){
    title=awake?'只差「幽蓝林种」！按 R 用右侧星门直达萤火隐庭':'唤醒右侧星门 · 借园丁支路直达萤火隐庭取林种';
    detail='水脉已奔涌入树根，只缺幽蓝林种！打开右侧枯树庭星门即可选「园丁支路 · 萤火隐庭」。';
   }else{
    title=awake?'只差上层「古树引流轮」！按 R 借右侧星门返回地表引水':'唤醒右侧星门 · 返回上层转动古树引流轮';
    detail='幽蓝林种已在手、枯根已通，只需回上层转动古树引流轮送来水脉，即可唤醒古树！';
   }
   target=[3720,1550];
  }
 }
 if(room?.id==='return'){title='新生返枝 · 接回根系枢纽';detail='向左沿新生翠枝走，原来的枢纽就在尽头；萤火提灯会在静立时回应未探支路。';target=[1080,300]}
 return {step:'支线',title,detail,target,route:[]};
}
function rootBreak454(){
 if(level!==1||!forestState.rootDoor454||forestState.rootClog454)return;
 forestState.rootClog454=true;forestRootSync454();forestWrite();
 burst(2467,1500,'#d4b282',22);burst(2467,1505,'#9efbe6',26);
 hitRings.push({x:2467,y:1505,life:.55,max:.55,r:18,color:'#9efbe6'});
 if(typeof sfx==='function')sfx('vine_open');
 shake=Math.max(shake,5.5);
 forestToast(forestState.windLift?(forestState.seed?'枯枝轰然散开！清流奔涌入东侧「枯树庭」——快去种下幽蓝林种唤醒古树！':'枯枝散开，清流已抵枯树庭！再取「萤火隐庭」的幽蓝林种即可唤醒古树'):'水槽枯枝已疏通！待转动上层「古树引流轮」引水后，清流将直奔枯树庭',5.5);
 forestGuideUpdate447();
}
function rootStrike454(x,y,angle,reach){
 if(level!==1)return;
 if(!forestState.rootDoor454&&attackArcHits(x,y,angle,930,588,68,reach)){forestRootInteract454({node:'entry'});return}
 if(forestState.rootDoor454&&!forestState.rootClog454&&attackArcHits(x,y,angle,2467,1510,38,reach))rootBreak454();
}
function forestRootTick454(dt){
 if(forestState.rootBloom454&&rootBloomTime454<3.2){rootBloomTime454=Math.min(3.2,rootBloomTime454+dt);if(rootBloomTime454===3.2){forestRootSync454();forestToast('新枝越过树壁，接回了最初的根系枢纽 · 右侧新生天藤已经长成！',5.5)}}
 rootLanternRest454=player.on&&Math.abs(player.vx)<8?rootLanternRest454+dt:0;
 const room=rootRoom454();if(room&&!((forestState.rootSeen454||0)&room.bit)){forestState.rootSeen454=(forestState.rootSeen454||0)|room.bit;forestWrite();forestToast('发现 · '+room.name,2.4)}
 const near=(x,y,range=70)=>Math.abs(player.x+13.5-x)<range&&Math.abs(player.y+player.h-y)<65;
 let node=null,label='';
 if(near(855,610,120)){node='entry';label=forestState.rootDoor454?'林瀑深井已开 · 顺瀑向下探索':'击碎碎石盘根封井 · 顺林瀑探入地底'}
 if(rootInside454()){
  if(near(1250,1290)){node='note';label=forestState.rootNote454?'重读园丁手记':'阅读封存的园丁手记'}
  if(near(1405,1290,62)&&!forestState.rootCache66){node='cache66';label='开启雨室琥珀星匣 · 获 +35 ✦星屑'}
  if(near(2040,1550)){node='loop';label=forestState.rootLoop454?'根闸已开启 · 右侧藤蔓回交汇室':'从内侧拉开根闸 · 接通回环'}
  if(near(3490,1550,95)){node='tree';label=!forestState.rootBloom454?(forestState.seed&&forestState.windLift&&forestState.rootClog454?'种下幽蓝林种 · 唤醒沉睡古树！':'查看沉睡古树'):!rootReady454()?'春脉正在唤醒古树':!forestState.rootLantern454?'取走萤火提灯':'古树春脉 · 憩息回满生命与星能'}
 }
 if(node)forestTarget={kind:'root454',node,label};
}
function forestRootInteract454(t){
 const s=forestState;
 if(t.node==='entry'){s.rootDoor454=true;forestRootSync454();forestToast('缠根松开了 · 沿落根门廊下行探访地下枯树庭（归藤随时可返）',4.5)}
 if(t.node==='note'){s.rootNote454=true;s.clue=true;forestToast('园丁手记：林种留在萤火隐庭；引流轮转动后，清开潜流枯枝，把它种在枯树庭。',7)}
 if(t.node==='cache66'&&!s.rootCache66){
  s.rootCache66=true;
  if(typeof g30DropDust==='function')g30DropDust(1405,1272,12);
  if(typeof g30ChangeDust==='function')g30ChangeDust(35);
  burst(1405,1270,'#ffe79c',26);hitRings.push({x:1405,y:1270,life:.5,max:.5,r:16,color:'#ffe79c'});
  if(typeof sfx==='function')sfx('flask_get');
  forestToast('开启雨室琥珀星匣 · 获得 +35 ✦ 星屑！（园丁手记就在左侧雨罐旁）',5);
 }
 if(t.node==='loop'){s.rootLoop454=true;forestRootSync454();forestToast('根闸从内侧拉开 · 上方竟是刚才的交汇室',4)}
 if(t.node==='tree'){
  if(!s.rootBloom454){
   if(!s.seed){forestToast('树皮里留着一枚种子的形状 · 可先唤醒右侧星门，再借「园丁支路」去萤火隐庭取幽蓝林种',5.5);return}
   if(!s.windLift||!s.rootClog454){forestToast(!s.windLift?'树下仍无来水 · 请先转动上层「古树引流轮」（可唤醒右侧星门直返）':'清流被西侧潜流枯枝堵住了 · 挥剑或星豆即可击碎！',5.5);return}
   s.rootBloom454=true;rootBloomTime454=0;player.inv=Math.max(player.inv,4);
   player.hp=growthMaxHp30();if(typeof srHp21==='function')srHp21();
   if(typeof g30EnGain==='function')g30EnGain(g30EnMax);
   rootGrantRewards66(false);
   if(typeof sfx==='function')sfx('seed_bloom');
   if(typeof triggerMilestoneFx63==='function')triggerMilestoneFx63('seed',3490,1460);
   burst(3490,1430,'#d5f9b5',45);
   forestToast('你把林种放进树心。古树重新记起春天——星露瓶扩容至 3 瓶，习得星灯刻印「春脉回春」！',7);
  }
  else if(rootReady454()&&!s.rootLantern454){s.rootLantern454=true;forestToast('获得萤火提灯 · 安全处站定，附近未探支路会回应微光',6);burst(player.x,player.y,'#edffaf',25)}
  else if(rootReady454()){
   player.hp=growthMaxHp30();if(typeof srHp21==='function')srHp21();
   if(typeof g30EnGain==='function')g30EnGain(g30EnMax);
   burst(3490,1470,'#d8ffd4',24);if(typeof sfx==='function')sfx('heal');
   forestToast('古树春脉轻拂 · 生命与星能已完全恢复',3.5);
  }
 }
 if(!forestWrite())forestToast('发现已生效，但浏览器未能保存，请勿关闭页面',5);forestGuideUpdate447();
}
function rootLanternTarget454(){
 if(!forestState.rootLantern454||rootLanternRest454<.8)return null;
 const targets=[];if(!forestState.seed)targets.push([500,-650]);if(!forestState.fragment)targets.push([2370,-1880]);if(!forestState.leafRelic451&&forestState.heartLit)targets.push([500,-650]);
 return targets.sort((a,b)=>Math.hypot(player.x-a[0],player.y-a[1])-Math.hypot(player.x-b[0],player.y-b[1])).find(t=>Math.hypot(player.x-t[0],player.y-t[1])<1150)||null;
}
// v5.9.4 预览67：天然林间根脉灵溪（彻底取代旧白线水管——用盘垂古根、苔石溪床、柔和弯曲树根水脉自然汇入古树根冠！）
function drawRootStream67(s){
 const water=s.windLift&&s.rootClog454,blockedWater=s.windLift&&!s.rootClog454;
 g.save();
 // A. 上层垂挂古树导水盘根（x=1700, y=690→1468，代替笔直竖白线）
 const drawHangRoot=(ox,w,col)=>{
  g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';
  g.beginPath();
  g.moveTo(1700+ox,685);
  g.bezierCurveTo(1676+ox,920,1728+ox,1190,1696+ox,1468);
  g.stroke();
 };
 drawHangRoot(-7,18,'#132a29');
 drawHangRoot(5,13,'#1f423d');
 drawHangRoot(-1,6,'#336358');
 // 垂根苔簇与蕨叶
 for(const [rx,ry,r] of [[1688,880,14],[1712,1070,13],[1694,1255,15],[1705,1395,12]]){
  g.fillStyle='#2a5b4e';g.beginPath();g.ellipse(rx,ry,r,r*.48,.3,0,7);g.fill();
  g.fillStyle='#4a8e74';g.beginPath();g.ellipse(rx,ry-2,r*.6,r*.3,.3,0,7);g.fill();
 }
 // 垂根底部接水苔岩浅潭（1700, 1468）
 g.fillStyle='#173634';g.beginPath();g.ellipse(1700,1472,44,12,0,0,7);g.fill();
 g.fillStyle='#2d6259';g.beginPath();g.ellipse(1700,1469,34,8,0,0,7);g.fill();

 // B. 天然弯曲根脉苔床（1700→3474 贴近林底自然蜿蜒、分叉编织进枯树左根冠，零生硬白线！）
 const traceChannel=(yOff=0,endX=3474)=>{
  g.beginPath();
  g.moveTo(1700,1476+yOff);
  g.bezierCurveTo(1920,1514+yOff,2180,1520+yOff,2450,1514+yOff);
  if(endX>2500){
   g.bezierCurveTo(2760,1508+yOff,3060,1512+yOff,3315,1526+yOff);
   g.quadraticCurveTo(3405,1532+yOff,3474,1540+yOff);
  }
 };
 // 深林根脉外廓与苔润木皮
 g.lineCap='round';g.lineJoin='round';
 g.strokeStyle='#142c2a';g.lineWidth=22;traceChannel(2);g.stroke();
 g.strokeStyle='#224741';g.lineWidth=14;traceChannel(0);g.stroke();
 g.strokeStyle='#34665b';g.lineWidth=6;traceChannel(-2);g.stroke();
 // 沿溪床点缀自然小苔石与微光林蕨
 for(let i=0;i<15;i++){
  const px=1760+i*112;
  const py=1512+Math.sin(i*1.1)*5+(px>3100?(px-3100)*.06:0);
  g.fillStyle=i%2?'#244c47':'#1c3e3c';
  g.beginPath();g.ellipse(px,py+8,11+(i%3)*4,5.5,0,0,7);g.fill();
  g.fillStyle='#44826d';
  g.beginPath();g.ellipse(px-1,py+5,7+(i%3)*2,3,0,0,7);g.fill();
  if(i%3===0){
   g.strokeStyle='#4e9579';g.lineWidth=1.5;
   g.beginPath();g.moveTo(px+6,py+5);g.quadraticCurveTo(px+12,py-7,px+17,py-11);g.stroke();
  }
 }
 // 干燥状态仅保留极柔和的沉睡翠脉纹（完全融入森林氛围，绝不刺眼）
 if(!water&&!blockedWater){
  g.strokeStyle='rgba(92,164,148,.28)';g.lineWidth=2;traceChannel(-1);g.stroke();
 }

 // C. 引流轮开启后：柔亮清透林间灵溪沿根脉蜿蜒奔流！
 if(blockedWater||water){
  // 1) 垂根顺流而下的晶莹水丝
  g.save();g.globalCompositeOperation='lighter';
  g.strokeStyle='rgba(140,248,230,.52)';g.lineWidth=5;
  g.beginPath();g.moveTo(1700,690);g.bezierCurveTo(1676,920,1728,1190,1696,1468);g.stroke();
  for(let i=0;i<8;i++){
   const f=(time*.38+i/8)%1;
   const u=1-f;
   const bx=u*u*u*1700+3*u*u*f*1676+3*u*f*f*1728+f*f*f*1696;
   const by=u*u*u*690+3*u*u*f*920+3*u*f*f*1190+f*f*f*1468;
   g.fillStyle='rgba(218,255,248,.82)';g.beginPath();g.arc(bx,by,2.6,0,7);g.fill();
  }
  // 2) 横向根脉灵溪（受阻时止于 x=2445 枯根障前；疏通后一泻织入古树根冠！）
  const endX=water?3474:2450;
  g.strokeStyle='rgba(96,226,210,.36)';g.lineWidth=11;traceChannel(-1,endX);g.stroke();
  g.strokeStyle='rgba(168,255,238,.74)';g.lineWidth=4.5;traceChannel(-2,endX);g.stroke();
  g.strokeStyle='rgba(232,255,250,.78)';g.lineWidth=1.8;traceChannel(-3,endX);g.stroke();
  // 柔和漂流的溪光星点（取代生硬小方块）
  const maxSpan=endX-1720;
  const count=water?20:10;
  for(let i=0;i<count;i++){
   const f=((time*(water?.11:.19)+i/count)%1);
   const wx=1718+f*maxSpan;
   const wy=1512+Math.sin((wx-1700)*.0042)*5+(wx>3150?(wx-3150)*.08:0);
   g.fillStyle=i%3?'rgba(220,255,246,.88)':'rgba(255,246,196,.85)';
   g.beginPath();g.ellipse(wx,wy-2,5.5,1.8,0,0,7);g.fill();
  }
  // 3) 若水已抵达古树：柔和青翠灵脉沿着古树根冠向上呼吸渗入树心！
  if(water){
   const pulse=.55+.45*Math.sin(time*2.6);
   g.strokeStyle=`rgba(156,255,222,${(.42+.32*pulse).toFixed(3)})`;g.lineWidth=3.2;
   g.beginPath();g.moveTo(3465,1534);g.bezierCurveTo(3488,1524,3494,1502,3490,1476);g.stroke();
   g.strokeStyle=`rgba(218,255,236,${(.36+.26*pulse).toFixed(3)})`;g.lineWidth=2;
   g.beginPath();g.moveTo(3474,1536);g.bezierCurveTo(3512,1524,3524,1486,3516,1438);g.stroke();
  }
  // 4) 若被枯根障阻挡：水流在西侧蓄起灵光水花与翻涌雾珠
  if(blockedWater){
   const sw=g.createRadialGradient(2434,1498,4,2434,1498,44);
   sw.addColorStop(0,'rgba(176,255,242,.56)');sw.addColorStop(1,'rgba(80,200,196,0)');
   g.fillStyle=sw;g.beginPath();g.arc(2434,1498,44,0,7);g.fill();
   for(let i=0;i<8;i++){
    const u=(time*2.0+i*.19)%1;
    g.fillStyle=`rgba(212,255,248,${((1-u)*.88).toFixed(3)})`;
    g.beginPath();g.arc(2436-u*26+Math.sin(i*2.7)*6,1496-Math.sin(Math.PI*u)*(24+(i%3)*10),2.2*(1-u*.35),0,7);g.fill();
   }
  }
  g.restore();
 }
 g.restore();
}

// v5.9.4 预览67：古林盘错枯根障（彻底取代4条单调棕色直棍，融入森林绘本厚重盘根与苔岩质感）
function drawRootClog67(blockedWater){
 const cx=2467,baseY=1550;
 g.save();
 // 底部柔和暗影
 g.fillStyle='rgba(5,18,20,.65)';g.beginPath();g.ellipse(cx,baseY+2,44,10,0,0,7);g.fill();
 // 多层盘曲交错枯树根与风化浮木
 const limbs=[
  [[-26,4,-38,-36,-10,-66,-18,-92],13,'#172722'],
  [[24,4,36,-32,8,-62,20,-90],12,'#192b24'],
  [[-12,4,14,-28,-22,-58,12,-86],11,'#2c4134'],
  [[10,4,-16,-24,24,-54,-8,-84],10,'#3e5440'],
  [[-22,-18,0,-38,24,-24,30,-56],8,'#56684b'],
  [[22,-14,-4,-44,-26,-32,-28,-66],7,'#737a56']
 ];
 g.lineCap='round';
 for(const [pts,w,col] of limbs){
  g.strokeStyle=col;g.lineWidth=w;
  g.beginPath();g.moveTo(cx+pts[0],baseY+pts[1]);
  g.bezierCurveTo(cx+pts[2],baseY+pts[3],cx+pts[4],baseY+pts[5],cx+pts[6],baseY+pts[7]);
  g.stroke();
 }
 // 嵌在枯根里的潮湿小苔石与零星残叶
 for(const [ox,oy,rx,ry] of [[-16,-14,13,9],[15,-18,12,8],[0,-46,11,7],[-14,-62,9,5],[14,-66,9,5]]){
  g.fillStyle='#244842';g.beginPath();g.ellipse(cx+ox,baseY+oy,rx,ry,.2,0,7);g.fill();
  g.fillStyle='#4b8870';g.beginPath();g.ellipse(cx+ox,baseY+oy-2.5,rx*.65,ry*.5,.2,0,7);g.fill();
 }
 // 中心可击碎微光裂隙（有水压时发清亮水青光，干燥时发柔和琥珀木光）
 const pulse=.55+.45*Math.sin(time*3.4);
 g.save();g.globalCompositeOperation='lighter';
 const cg=g.createRadialGradient(cx,baseY-42,2,cx,baseY-42,34);
 cg.addColorStop(0,blockedWater?`rgba(164,255,238,${(.58*pulse).toFixed(3)})`:`rgba(255,228,158,${(.44*pulse).toFixed(3)})`);
 cg.addColorStop(1,'rgba(80,180,170,0)');
 g.fillStyle=cg;g.beginPath();g.arc(cx,baseY-42,34,0,7);g.fill();
 g.strokeStyle=blockedWater?`rgba(208,255,246,${(.85*pulse).toFixed(3)})`:`rgba(255,236,178,${(.72*pulse).toFixed(3)})`;
 g.lineWidth=2;
 g.beginPath();g.moveTo(cx-6,baseY-64);g.lineTo(cx+4,baseY-46);g.lineTo(cx-5,baseY-26);g.stroke();
 g.restore();
 if(typeof forestPillLabel65==='function'){
  forestPillLabel65(blockedWater?'清流受阻！挥剑或星豆击碎枯根障':'盘错枯根障 · 挥剑或星豆可击碎',cx,baseY-108,cx,baseY,blockedWater?'#b8fff0':'#f7e2b2',260,190);
 }
 g.restore();
}
function forestRootDraw454(){
 const s=forestState;g.save();
 if(s.rootDoor454&&cam<4100&&cam+W/scale>700&&camY+H/scale>540){
  sc22RootCave();
  for(const [x,y,w] of [[970,800,370],[1700,1000,300],[1120,1450,510],[2720,1460,260]]){const glow=g.createRadialGradient(x,y,0,x,y,w);glow.addColorStop(0,s.rootBloom454?'#739c5644':'#487c7330');glow.addColorStop(1,'#15333600');g.fillStyle=glow;g.fillRect(x-w,y-w,w*2,w*2)}
  rootAtmosphere454();drawForestWater19();g.fillStyle='#274846';g.fillRect(1818,1683,195,27);g.strokeStyle='#79b5a877';g.lineWidth=2;g.beginPath();g.moveTo(1820,1685);g.quadraticCurveTo(1910,1675+Math.sin(time*2)*4,2010,1685);g.stroke();
  drawRootStream67(s);
  for(const v of ROOT_VINES454){if(!forestVineActive451(v))continue;g.strokeStyle='#35583c';g.lineWidth=15;g.beginPath();g.moveTo(v.x-90,v.top+18);g.quadraticCurveTo(v.x-45,v.top-50,v.x+25,v.top-22);g.stroke()}
  // 注：枯根障 (root-clog) 已由 forestDrawPlatform 原位渲染 drawRootClog67，避免方形草坪块遮挡盘错枯根！
  rootRainJar454();
  // 封存雨室琥珀星匣（早期探访也能立刻收获 +35 星屑惊喜）
  if(typeof forestChest60==='function'){
   if(!s.rootCache66){g.save();g.globalCompositeOperation='lighter';ea59Glow(1405,1274,38,'rgba(255,232,148,.32)');g.restore()}
   forestChest60(1405,1290,s.rootCache66);
   if(typeof forestPillLabel65==='function')forestPillLabel65(s.rootCache66?'雨室琥珀星匣 · 已开启':'雨室琥珀星匣 · R 开启',1405,1232,1405,1290,s.rootCache66?'#9ec4ba':'#ffebb0',190,160);
  }
  if(typeof forestPillLabel65==='function'){
   for(const [x,y,wy,t] of [[1150,835,900,'落根门廊'],[1810,1020,1100,'根脉交汇 · 上闩根扉 →'],[1620,1485,1550,'潜流蓄水层'],[3150,1485,1550,'枯树庭']]){forestPillLabel65(t,x,y,x,wy,'#cdeee0',240,180)}
   forestPillLabel65('← 封存雨室 · 回环根闸 ↑ · 枯树庭 →',2160,1500,2160,1550,'#e8f3be',260,180);
  }
  if(!s.rootBloom454){
   rootTree454();
   if(s.seed&&s.windLift&&s.rootClog454){
    const pulse=.55+.45*Math.sin(time*3.2);
    g.save();g.globalCompositeOperation='lighter';
    ea59Glow(3490,1468,62+pulse*18,'rgba(210,255,178,'+(.32+.24*pulse).toFixed(3)+')');
    g.restore();
    if(typeof forestPillLabel65==='function')forestPillLabel65('水脉与林种齐备 · R 种下春天唤醒古树',3490,1384,3490,1550,'#fff3b8',280,210);
   }
  }
 }
 if(s.rootBloom454&&cam<4200&&cam+W/scale>1100&&camY<1600&&camY+H/scale>100)rootTree454();
 // 密林入口已由 vine-gate.js 的重重藤蔓密林与拨开仪式精绘接管
 g.restore();
}
function forestLanternDraw454(){if(!forestState.rootLantern454)return;const target=rootLanternTarget454(),cx=player.x+14,cy=player.y-14;g.save();for(let i=0;i<7;i++){const f=((time*.35+i/7)%1),a=time+i*6.28/7,x=target?cx+(target[0]-cx)/Math.max(1,Math.hypot(target[0]-cx,target[1]-cy))*f*100:cx+Math.cos(a)*24,y=target?cy+(target[1]-cy)/Math.max(1,Math.hypot(target[0]-cx,target[1]-cy))*f*100:cy+Math.sin(a)*14;g.shadowColor='#eaff9a';g.shadowBlur=9;g.fillStyle='#f5ffd4';g.beginPath();g.arc(x,y,2.3,0,7);g.fill()}g.restore()}
function forestRootJournal454(){
 let box=document.getElementById('rootJournal454');if(!box){box=document.createElement('section');box.id='rootJournal454';document.querySelector('#forestJournal article').appendChild(box)}const s=forestState,seen=s.rootSeen454||0,edges=[[0,1],[1,2],[2,3],[2,4],[2,0],...(s.rootLoop454?[[2,1]]:[]),...(s.rootBloom454?[[4,5],[5,0]]:[])];
 box.innerHTML='<h3>根下回廊 · 走过的地方才会留下轮廓</h3><svg viewBox="0 0 560 290" role="img" aria-label="根下迷宫已探索房间与回环"><g fill="none" stroke="#6dada2" stroke-width="3">'+edges.filter(([a,b])=>(seen&ROOT_ROOMS454[a].bit)&&(seen&ROOT_ROOMS454[b].bit)).map(([a,b])=>{a=ROOT_ROOMS454[a];b=ROOT_ROOMS454[b];return `<path d="M${a.x} ${a.y}L${b.x} ${b.y}"/>`}).join('')+'</g>'+ROOT_ROOMS454.filter(n=>seen&n.bit).map(n=>`<rect x="${n.x-42}" y="${n.y-16}" width="84" height="32" rx="8" fill="${rootRoom454()?.id===n.id?'#736946':'#214c48'}"/><text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="12" fill="#eff7d9">${n.name}</text>`).join('')+'</svg><p>林种 '+(s.seed?'✓':'待寻')+' · 上层引水 '+(s.windLift?'✓':'未通')+' · 水槽 '+(s.rootClog454?'已疏通':'被枯枝阻塞')+' · 回环 '+(s.rootLoop454?'已开':'未开')+' · 古树 '+(s.rootBloom454?'已复苏':'沉睡')+' · 萤火提灯 '+(s.rootLantern454?'已获得':'未获得')+'。未探索的房间不提前显示。站定后，提灯只回应附近的可选支路。</p>';
}

