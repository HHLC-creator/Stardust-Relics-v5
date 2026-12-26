const SC23W_SRC={"w_sky": "assets/img/sc23w/w_sky.webp", "w_cloud_far": "assets/img/sc23w/w_cloud_far.webp", "w_cloud_mid": "assets/img/sc23w/w_cloud_mid.webp", "w_cloud_near": "assets/img/sc23w/w_cloud_near.webp", "w_cliff": "assets/img/sc23w/w_cliff.webp", "t_tile": "assets/img/sc23w/t_tile.webp", "t_plaster": "assets/img/sc23w/t_plaster.webp", "t_wood": "assets/img/sc23w/t_wood.webp", "t_stone": "assets/img/sc23w/t_stone.webp", "t_rock": "assets/img/sc23w/t_rock.webp", "w_town": "assets/img/sc23w/w_town.webp", "t_tile2": "assets/img/sc23w/t_tile2.webp", "k_up": "assets/img/sc23w/k_up.webp", "k_mid": "assets/img/sc23w/k_mid.webp", "k_down": "assets/img/sc23w/k_down.webp", "k_fold": "assets/img/sc23w/k_fold.webp"};const SC23W_R={"w_sky": 1.0, "w_cloud_far": 1.0, "w_cloud_mid": 1.0, "w_cloud_near": 1.0, "w_cliff": 1.0, "t_tile": 2.0, "t_plaster": 2.0, "t_wood": 2.0, "t_stone": 2.0, "t_rock": 2.0, "w_town": 1.0, "t_tile2": 2.0, "k_up": 2, "k_mid": 2, "k_down": 2, "k_fold": 2};
// ================= 预览23 · 第四章《风下长街》（level 3）· 地图、绘制、存档 =================
// 从烬星熔城的余烬眺台沿断轨走出山腹，第一次看见山外的天光。长街贴着山崖，云海就在脚下。
// 这一章教的是「读风、借风」：布旗、飞尘、燕子告诉你风往哪吹；顺风跨缺口、逆风躲屋檐、上升气流把人托高。
const SC23W={};
for(const k in SC23W_SRC){const im=new Image();im.decoding='async';im.src=SC23W_SRC[k];SC23W[k]=im}
const sc23wOk=k=>{const i=SC23W[k];return !!(i&&i.complete&&i.naturalWidth)};
const WIND_SAVE23='stardust_wind_v470';
let wind23=null,windResume23=false,windAction23El=null;
// ---------- 地图数据（v5.16.0 预览80《云崖钟心》：零穿模重排 + 钟心镇双层安全集市） ----------
// 房屋：x,w,top(屋脊=可站的屋顶面),style(0~3)；严格保留 >=80px 呼吸间距，杜绝连体撞屋与埋墙穿模；
// 真商铺/可进屋（room / bellShop80 / kiosk）有暖光门与独立招牌；背景民居（bgHouse80）不画干扰假门。
const WIND_HOUSES23=[
 // 【钟心镇主广场 x=960..3740 · 安全零怪双层枢纽】
 {x:980,w:280,top:375,s:0,lantern:1,room:0},                  // 热窑面包房
 {x:1380,w:300,top:350,s:1,banner:1,bellShop80:1,room:5},     // 风铃杂货铺（推门入店！）
 {x:1810,w:260,top:385,s:2,lantern:1,bgHouse80:1},            // 暖光背景民居（留白呼吸，不画假门）
 {x:2430,w:250,top:390,s:1,room:1},                           // 风筝铺（居中进镇！）
 {x:2860,w:220,top:470,s:9,kiosk:1},                          // 旧邮亭（上方零雨棚遮字）
 // 【风帆街 x=3760..4800 · 清晰留白，彻底移除埋墙屋 x=4600】
 {x:3840,w:280,top:365,s:0,lantern:1,room:2},                 // 老钟表匠 · 星针锻造工坊
 {x:4240,w:260,top:365,s:1,lantern:1,room:4},                 // 灯匠的家（与 4800 高墙留出 300px 舒展风帆广场）
 // 【晾衣巷 & 断桥头 x=5300..7000】（每栋房脚 100% 实打实落在石街面上，绝不悬空探出断口！）
 {x:5440,w:320,top:280,s:1,banner:1,bgHouse80:1},
 {x:5810,w:175,top:345,s:2,lantern:1,bgHouse80:1},
 {x:6320,w:260,top:350,s:0,banner:1,bgHouse80:1},
 // 【对岸塔站】
 {x:8380,w:520,top:320,s:8,station:1}
];
// 雨棚严格依附真实墙面侧翼、绝不悬空于蓝天、绝不遮挡门框/招牌或邮亭
const WIND_AWN23=[
 [992,502,86],[1392,502,96],[1845,495,190],[2440,502,78],
 [3852,502,88],[4250,502,82],[5480,475,160],[6355,490,145],[8430,485,130]
];
function windLayout23(){
 const P=[];const add=(x,y,w,h,kind,extra={})=>P.push({x,y,w,h,kind,w23:1,...extra});
 // 隧道与出山口（左端铁锚斜撑实钉入 x=520 崖壁的观景栈台，告别蓝天浮板！）
 add(0,610,900,140,'tunnel');add(0,180,520,150,'rockceil');add(520,360,168,18,'dock',{specialShortcut08:true,cliffDeck80:1});
 // 钟心镇主街（一楼集市 + 巷间空中木桥，柱脚实打实落地，绝不横穿屋瓦）
 add(900,610,1300,140,'street');
 add(1272,492,96,18,'dock',{specialShortcut08:true,townDeck80:1});
 add(1248,378,144,18,'dock',{specialShortcut08:true,townDeck80:1});
 add(1668,378,154,18,'dock',{specialShortcut08:true,townDeck80:1});
 // 断街缺口 2200-2380：旧货梯在缺口里升降
 add(2380,610,320,140,'street');add(2780,610,920,140,'street');add(3700,610,60,34,'hatch',{hatch23:1});add(3760,610,1040,140,'street');
 // 风帆街高墙（墙顶 350，移除挡路的 5090 实心钢塔，让高墙通畅！）与下行
 add(4800,350,500,400,'wall');add(5300,610,700,140,'street');add(5290,465,125,18,'dock',{specialShortcut08:true});
 add(6250,610,750,140,'street');add(6880,300,120,310,'wall',{bridgehead:1});
 // 断桥中段：悬着的旧吊箱、残塔
 add(7380,430,130,22,'cabin');add(7700,330,70,600,'pylon');
 // 对岸
 add(8050,610,1550,140,'street');add(8520,400,26,210,'grille',{grille23:1});
 add(8760,500,110,18,'dock',{specialShortcut08:true});add(8860,400,110,18,'dock',{specialShortcut08:true});add(8760,300,110,18,'dock',{specialShortcut08:true});add(8800,200,220,20,'dock',{specialShortcut08:true,farDock:1});
 // 钟塔外墙悬挑木栈道（右端实打实锚入 x=3440 钟塔石墙，告别浮空踏板！）
 add(3310,488,130,18,'dock',{specialShortcut08:true,towerDeck80:1});
 add(3275,372,165,18,'dock',{specialShortcut08:true,towerDeck80:1});
 add(3310,258,130,18,'dock',{specialShortcut08:true,towerDeck80:1});
 add(3240,150,240,20,'dock',{specialShortcut08:true,hubDock:1});
 // 房屋屋顶与雨棚
 for(const hh of WIND_HOUSES23)add(hh.x+14,hh.top,hh.w-28,18,'roof',{specialShortcut08:true,house:hh});
 for(const [x,y,w] of WIND_AWN23)add(x,y,w,16,'eave',{specialShortcut08:true});
 // 预览87 · 上层「云脊天桥廊道」（全实木落地/屋脊双柱承重，连通风帆街屋顶与三层彩鸢高空云栈！）
 add(4115,362,130,18,'dock',{specialShortcut08:true,townDeck80:1});
 add(4500,355,300,18,'dock',{specialShortcut08:true,townDeck80:1});
 add(5460,185,250,18,'dock',{specialShortcut08:true,skyBridge87:280});
 add(5820,210,165,18,'dock',{specialShortcut08:true,skyBridge87:345});
 add(6330,205,240,18,'dock',{specialShortcut08:true,skyBridge87:350});
 // 预览87 · 下层「崖腹 + 东延古风道钟脉长廊」（x=1880..6280，直通 6000..6250 天然上升暖风竖井！）
 add(1880,1650,1900,140,'belly');add(1840,1100,40,700,'bellywall');
 add(3780,1100,40,380,'bellywall');add(3780,1480,40,170,'bellywall',{aqueductGate87:1});
 add(3780,1650,740,140,'belly');
 add(4590,1540,120,16,'ledge',{specialShortcut08:true});
 add(4780,1650,1500,140,'belly');add(6280,1100,40,700,'bellywall');
 add(1880,1100,320,50,'bellyceil');add(2380,1100,320,50,'bellyceil');add(2780,1100,920,50,'bellyceil');
 add(3760,1100,2240,50,'bellyceil');
 add(2950,1460,140,16,'ledge',{specialShortcut08:true});add(2480,1520,130,16,'ledge',{specialShortcut08:true});add(3150,1540,120,16,'ledge',{specialShortcut08:true});
 add(4160,1510,130,16,'ledge',{specialShortcut08:true});add(5120,1490,140,16,'ledge',{specialShortcut08:true});
 add(6050,1340,120,16,'ledge',{specialShortcut08:true});add(6080,1020,120,16,'ledge',{specialShortcut08:true});
 return P;
}
const WIND_LAMPS23=[{id:'l0',x:300,y:610,name:'出山口'},{id:'l1',x:935,y:610,name:'晴檐镇口'},{id:'l2',x:2795,y:610,name:'旧邮亭'},{id:'l3',x:5000,y:350,name:'风帆街'},
 {id:'l4',x:6700,y:610,name:'断桥头'},{id:'l5',x:8220,y:610,name:'对岸塔站'},{id:'lh',x:2300,y:1650,name:'崖下灯'},{id:'l9',x:5540,y:1650,name:'古风道圣坛'}];
const WIND_STARS23=[[180,560],[420,560],[750,300],[1100,430],[1430,420],[1600,560],[1850,440],[2100,300],[2290,520],[2550,430],[3000,420],[3300,90],
 [3880,330],[4120,450],[4380,300],[4720,160],[4980,290],[5110,60],[5300,40],[5600,200],[5650,560],[5930,280],[6120,520],[6400,280],[6680,270],[6950,240],
 [7250,420],[7445,380],[7735,280],[7900,420],[8150,560],[8300,450],[8650,560],[8900,140],[9200,560],[9450,560],
 [2000,1600],[2480,1470],[2740,1300],[3010,1410],[3200,1490],[3550,1600],
 // 预览87：上层云脊天桥 + 下层古风道钟脉长廊专属星屑！
 [4180,312],[4650,305],[5580,138],[5900,160],[6450,152],
 [4020,1595],[4225,1460],[4650,1485],[4980,1595],[5190,1440],[5420,1595],[6110,1285],[6140,965]];
function windFresh23(){return {v:1,lamp:'l0',flags:{},stars:[],stamp:Date.now()}}
function windLoad23(){try{const v=JSON.parse(localStorage.getItem(WIND_SAVE23));if(!v||v.v!==1||!WIND_LAMPS23.some(l=>l.id===v.lamp))return null;v.flags=v.flags&&typeof v.flags==='object'?v.flags:{};v.stars=Array.isArray(v.stars)?v.stars.filter(s=>typeof s==='string'):[];return v}catch{return null}}
function windWrite23(){if(!wind23)return false;try{wind23.s.stars=collect.filter(c=>c.got).map(c=>c.key);wind23.s.stamp=Date.now();localStorage.setItem(WIND_SAVE23,JSON.stringify(wind23.s));return true}catch{return false}}
function windFlag23(k){return !!wind23?.s.flags[k]}
 function windSaveWarning23(text){
  wind23.saveWarningUntil=performance.now()+4200;
  srToast21(text,4200);
 }
 function windSet23(k,v=true){
  if(!wind23)return;
  wind23.s.flags[k]=v;
  if(windWrite23()===false&&performance.now()>=wind23.saveWarningUntil)windSaveWarning23('存档写入失败，这次进度未能保存');
 }
 function windSay23(t,d=3.2){if(typeof srToast21==='function'&&!(performance.now()<wind23?.saveWarningUntil))srToast21(t,d*1000)}
function windInit23(){
 WORLD=9600;boss=null;saws=[];lasers=[];meteorites=[];bouncePads=[];windZones=[];spikes=[];bossMarks=[];enemyShots=[];
 const save=windResume23?windLoad23():null;windResume23=false;
  wind23={s:save||windFresh23(),t:0,safe:{x:120,y:610},row:'',lift:{y:1640,dir:-1,wait:2,t:0},peek:0,ride:null,carX:3330,gust:{},sails:{},frontWind:0,frontOffset:0,notice:'',hintT:0,swallows:[],dust:[],kite:null,
   saveWarningUntil:0,npcL:save?.flags.ride?3300:1745,npcFace:1,npcBasket:0};
 platforms=windLayout23();
 if(windFlag23('window')){platforms=platforms.filter(b=>!b.hatch23)}
 if(windFlag23('window')||windFlag23('aqueductOpen87')){platforms=platforms.filter(b=>!b.aqueductGate87)}
 if(windFlag23('grille'))platforms=platforms.filter(b=>!b.grille23);
 platforms.push({x:2205,y:wind23.lift.y,w:170,h:20,kind:'lift',w23:1,lift23:1,specialShortcut08:true});
 collect=WIND_STARS23.map(([x,y])=>({x,y,key:x+':'+y,got:(wind23.s.stars||[]).includes(x+':'+y)}));
 score=collect.filter(c=>c.got).length;
 // 预览80：彻底清理所有不搭调的一章老史莱姆与鬼火，第四章全境纯净风系生态（且钟心镇 900..3760 零怪安全！）
 enemies=[];
 for(const L of WIND_LAMPS23)L.on=L.id===wind23.s.lamp||!!wind23.s.flags['lamp_'+L.id];
 const L=WIND_LAMPS23.find(l=>l.id===wind23.s.lamp)||WIND_LAMPS23[0];
 player.x=save?L.x+20:120;player.y=(save?L.y:610)-player.h;player.vx=0;player.vy=0;player.on=true;
 wind23.safe={x:player.x,y:player.y+player.h};checkpoint=player.x;
 cam=Math.max(0,Math.min(WORLD-W/scale,player.x-W/scale*.4));resetShaftView(player);
 windInitFx23();
 if(!windAction23El){windAction23El=document.createElement('button');windAction23El.id='windAction23';windAction23El.type='button';windAction23El.className='hide';document.body.appendChild(windAction23El);windAction23El.onclick=()=>windInteract23()}
 setTimeout(()=>{if(level===3&&playing&&!save)windSay23('第四章 · 风下长街 —— 前面有光',3.4)},900);
}
function windCamTarget23(p){
 const feet=p.y+p.h,h=H/scale;
 if(wind23?.ride)return Math.max(-700,Math.min(400,feet-h*.42));
 const peek=wind23?.peek||0;
 const street=Math.max(-900,Math.min(peek>0?700:260,feet-h*.72+peek*560));
 const cavern=Math.max(0,Math.min(1250,feet-h*.62));
 return street+(cavern-street)*shaftEase(690,1310,feet);
}
// ---------- 安全点与云海 ----------
function windSafeTick23(dt){
 const p=player;if(!wind23)return;
 if(p.on){const b=platforms.find(b=>!b.gone&&!b.lift23&&b.kind!=='cabin'&&Math.abs(p.y+p.h-b.y)<3&&p.x+p.w>b.x+8&&p.x<b.x+b.w-8);if(b&&b.w>=100)wind23.safe={x:Math.max(b.x+20,Math.min(b.x+b.w-40,p.x)),y:b.y}}
 const inBelly=p.x>1840&&p.x<6320&&p.y>700;
 if(p.y>1900||(!inBelly&&p.y>950)){
   const s=wind23.safe,fallY=p.y;
   const alive=p.hp>1;
   p.inv=0;hurt('env');
   if(alive){
    p.x=s.x;p.y=s.y-p.h;p.vx=0;p.vy=0;p.on=true;resetShaftView(p);
    windSay23('云海吞没了脚印 · 回到刚才的落脚处',2.6);
   }else{
    // 守候刻印可能挡下 hurt()，但致命跌落仍须回到檐灯。
    if(p.y===fallY)windRespawn23();
    windSay23('跌入云海 · 星光将你带回檐灯',2.6);
   }
 }
}
function windRespawn23(){const L=WIND_LAMPS23.find(l=>l.id===wind23.s.lamp)||WIND_LAMPS23[0];const p=player;p.hp=growthMaxHp30();p.x=L.x+20;p.y=L.y-p.h;p.vx=0;p.vy=0;p.inv=1.4;p.on=true;hpEl.textContent=growthHpText30();wind23.safe={x:p.x,y:L.y};resetShaftView(p);if(wind23.kite)windKiteReset23?.()}
function windLampTick23(){
 const p=player,feet=p.y+p.h,cx=p.x+p.w/2;
 for(const L of WIND_LAMPS23){if(Math.abs(cx-L.x)<34&&Math.abs(feet-L.y)<50&&p.on){
  if(wind23.s.lamp!==L.id||!L.on){const first=!L.on;L.on=true;wind23.s.lamp=L.id;wind23.s.flags['lamp_'+L.id]=1;p.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
    const persisted=windWrite23();
    if(persisted===false)windSaveWarning23(first?'檐灯亮了 · '+L.name+' · 存档写入失败，这次进度没能保存':'存档写入失败，本次进度未能保存');
    else if(persisted===true&&first)windSay23('檐灯亮了 · '+L.name+' · 进度已保存',2.8);
    if(first){burst(L.x,L.y-70,'#ffe2a8',24);tone(660,.25,'sine',.04)}
   }
  }}
}
// ---------- 背景 ----------
function wStrip23(key,ratioX,baseY,ratioY,alpha=1,drift=0){
 const im=SC23W[key];if(!im||!im.naturalWidth)return;const R=SC23W_R[key],step=im.naturalWidth/R,hU=im.naturalHeight/R,view=W/scale;
 const off=((cam*ratioX+drift)%step+step)%step,y=baseY-camY*ratioY;
 g.save();g.globalAlpha*=alpha;for(let x=-off;x<view;x+=step)g.drawImage(im,x,y,step,hU);g.restore();
}
function windEnv23(view,h){
 // 晴空：往上看时补更深的天蓝
 const highSky=shaftEase(10,240,-camY);
 const top=g.createLinearGradient(0,0,0,h);
 top.addColorStop(0,`rgb(${47-16*highSky},${134-23*highSky},${222-14*highSky})`);
 top.addColorStop(1,'#a8dcf6');g.fillStyle=top;g.fillRect(0,0,view,h);
 wStrip23('w_sky',.02,-20,.06);
 wStrip23('w_town',.1,330,.14,1);
 wStrip23('w_cloud_far',.06,500,.16,.95,time*4);
 // 远处的砂岩台地（被云海托着；下缘融入柔雾，避免街台下方露出一长条被拉糊的草地）
 const seaTop=650-camY;
 if(seaTop+70>0){g.save();g.beginPath();g.rect(0,0,view,Math.min(h,seaTop+70));g.clip();wStrip23('w_cliff',.24,360,.3,.92);g.restore()}
 if(seaTop<h){const haze=g.createLinearGradient(0,Math.max(0,seaTop-30),0,Math.max(seaTop+90,h));haze.addColorStop(0,'rgba(220,236,248,0)');haze.addColorStop(.32,'rgba(226,239,250,.85)');haze.addColorStop(1,'#e6f1fa');g.fillStyle=haze;g.fillRect(0,Math.max(0,seaTop-30),view,h-Math.max(0,seaTop-30))}
 wStrip23('w_cloud_mid',.36,640,.46,1,time*8);
 // 天上的风筝（远处的孩子在放）
 for(let i=0;i<3;i++){const kx=((i*820+200-cam*.12+time*6)%(view+400)+view+400)%(view+400)-200,ky=150+i*60-camY*.12+Math.sin(time*.9+i)*14;
  g.save();g.translate(kx,ky);g.rotate(Math.sin(time*1.3+i)*.2);g.fillStyle=['#ff6b5a','#ffc93c','#3ab0a8'][i];g.beginPath();g.moveTo(0,-14);g.lineTo(10,0);g.lineTo(0,16);g.lineTo(-10,0);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1;g.beginPath();g.moveTo(0,16);g.quadraticCurveTo(-10,40,6,60);g.stroke();g.restore()}
}
// ---------- 世界层：隧道、房屋、钟塔、索道、崖腹 ----------
function wVisible(x0,x1,y0,y1){const v=W/scale,h=H/scale;return x1>cam-60&&x0<cam+v+60&&y1>camY-60&&y0<camY+h+60}
function windBackdrop23(){
 if(!wind23)return;
 // 隧道：从三章熔城的断轨走出来——暗岩、余烬灯、铁轨；洞口石壁向外衔接到长街，消除漏白三角
 if(wVisible(-50,960,-900,800)){
  g.save();g.beginPath();g.moveTo(-60,-1200);g.lineTo(590,-1200);g.lineTo(590,180);g.quadraticCurveTo(612,340,582,612);g.lineTo(-60,612);g.closePath();
  windTexturePath39('t_rock',-60,-1200,680,1812);
  g.fillStyle='rgba(20,12,16,.55)';g.fill();
  g.strokeStyle='#2b1d1a';g.lineWidth=10;g.beginPath();g.moveTo(578,180);g.quadraticCurveTo(600,340,572,610);g.stroke();
  // 洞内深处
  const cave=g.createLinearGradient(0,0,580,0);cave.addColorStop(0,'#120a0c');cave.addColorStop(.68,'#2a1a1a');cave.addColorStop(1,'rgba(60,40,40,0)');g.fillStyle=cave;g.fillRect(-60,330,635,282);
  // 余烬灯
  for(const x of [80,250,420]){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.15*Math.sin(time*3+x);g.drawImage(sc22GlowEmber,x-60,380,120,120);g.restore();g.fillStyle='#3a2a22';g.fillRect(x-3,400,6,40);g.fillStyle='#ffb070';g.fillRect(x-5,392,10,10)}
  // 洞口透进来的天光（限缩在洞壁内缘，不刺出洞外留白边）
  g.save();g.globalCompositeOperation='lighter';const sh=g.createLinearGradient(562,0,280,0);sh.addColorStop(0,'rgba(255,230,190,.32)');sh.addColorStop(1,'rgba(255,230,190,0)');g.fillStyle=sh;g.beginPath();g.moveTo(558,334);g.lineTo(568,610);g.lineTo(250,610);g.lineTo(368,334);g.closePath();g.fill();g.restore();
  // 岩路衔接背风街砖台的挡石柱
  g.fillStyle='#6c5848';g.fillRect(888,596,22,158);g.fillStyle='#efe1c6';g.fillRect(885,592,28,7);
  // 铁轨（三章的断轨延伸出来）
  g.strokeStyle='#5a4a44';g.lineWidth=3;g.beginPath();g.moveTo(0,604);g.lineTo(640,604);g.stroke();
  g.fillStyle='#3a2c26';for(let x=10;x<640;x+=34)g.fillRect(x,604,18,5);
  g.strokeStyle='#7a5a4a';g.beginPath();g.moveTo(640,604);g.lineTo(700,596);g.lineTo(712,612);g.stroke();
  g.restore();
 }
 // 钟塔（背景，修好索道后塔门才开）
 if(wVisible(3380,3700,-800,620)){
  g.save();const x=3440,w=160;
  windTexture39('t_stone',x,-520,w,1130);g.fillStyle='rgba(255,240,220,.12)';g.fillRect(x,-520,w,1130);
  g.fillStyle='#4a3a30';g.fillRect(x-10,-540,w+20,24);
  // 钟面
  g.fillStyle='#f4ecdc';g.beginPath();g.arc(x+w/2,-380,46,0,7);g.fill();g.strokeStyle='#5a4a3a';g.lineWidth=4;g.stroke();
  const tt=time*.05;g.lineWidth=3;g.beginPath();g.moveTo(x+w/2,-380);g.lineTo(x+w/2+Math.cos(tt)*30,-380+Math.sin(tt)*30);g.moveTo(x+w/2,-380);g.lineTo(x+w/2+Math.cos(tt*12)*38,-380+Math.sin(tt*12)*38);g.stroke();
  // 塔门：预览85打通为可推门步入的「古钟塔 · 巨摆殿」（拱形雕石门框 + 暖金门缝光 + 铜牌）
  g.fillStyle='#4a3426';g.beginPath();g.arc(x+80,544,30,Math.PI,0);g.lineTo(x+110,610);g.lineTo(x+50,610);g.closePath();g.fill();
  g.fillStyle='#6b472f';g.beginPath();g.arc(x+80,546,24,Math.PI,0);g.lineTo(x+104,610);g.lineTo(x+56,610);g.closePath();g.fill();
  g.strokeStyle='#d6a85a';g.lineWidth=1.6;g.beginPath();g.arc(x+80,546,24,Math.PI,0);g.stroke();
  g.fillStyle='#e8c072';g.beginPath();g.arc(x+94,574,3,0,7);g.fill();
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.34+.1*Math.sin(time*2.2);g.drawImage(sc22GlowGold,x+38,546,84,84);g.restore();
  g.fillStyle='#ffcf8a';g.fillRect(x+58,607,44,3);
  g.fillStyle='#4a3020';g.fillRect(x+44,492,72,22);g.fillStyle='#f4e4c2';g.fillRect(x+47,495,66,16);
  g.fillStyle='#4a3020';g.font='bold 11.5px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('古 钟 塔',x+80,507);
  // 塔顶钟架
  g.strokeStyle='#5a4a3a';g.lineWidth=8;g.beginPath();g.moveTo(3290,-520);g.lineTo(3290,-700);g.lineTo(3730,-700);g.lineTo(3730,-520);g.stroke();
  g.restore();
 }
 // 房屋
 for(const hh of WIND_HOUSES23)if(wVisible(hh.x-40,hh.x+hh.w+40,hh.top-80,620))windHouse23(hh);
 // 索道
 windCable23();
 // 崖腹与古风道（预览87：视野东延至 6340，覆盖整个地下钟脉长廊与东端上升天光竖井！）
 if(wVisible(1800,6360,680,1800))windBelly23();
}
function windHouse23(hh){
 const {x,w,top}=hh,eave=top+44,base=hh.base||610,cols=['#efe2cf','#f3e8d6','#e7d6c2','#f6ecdc'];
 g.save();
 if(hh.station){ // 对岸塔站：预览85升级为暖灯石砌绞盘机房（彻底告别黑洞洞！）
  windTexture39('t_stone',x,eave,w,base-eave);g.fillStyle='rgba(255,240,220,.1)';g.fillRect(x,eave,w,base-eave);
  // 宽敞暖光拱形石亭机房（x+160..x+380，即世界坐标 8540..8760，正好包住 8700 绞盘！）
  const ax=x+162,aw=218,ay=eave+58,ah=base-ay;
  g.fillStyle='#3b2d26';g.beginPath();g.arc(ax+aw/2,ay+54,aw/2,Math.PI,0);g.lineTo(ax+aw,base);g.lineTo(ax,base);g.closePath();g.fill();
  const wg=g.createLinearGradient(0,ay,0,base);wg.addColorStop(0,'#4e3a2d');wg.addColorStop(1,'#6a4e3a');
  g.fillStyle=wg;g.beginPath();g.arc(ax+aw/2,ay+56,aw/2-10,Math.PI,0);g.lineTo(ax+aw-10,base);g.lineTo(ax+10,base);g.closePath();g.fill();
  // 石亭内双盏暖琥珀壁灯（照亮机房绝不黑洞洞）
  for(const lx of [ax+34,ax+aw-34]){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.46+.08*Math.sin(time*2.6+lx);g.drawImage(sc22GlowGold,lx-52,ay+32,104,104);g.restore();
   g.fillStyle='#4a3424';g.fillRect(lx-4,ay+72,8,6);g.fillStyle='#ffda90';g.beginPath();g.arc(lx,ay+82,6,0,7);g.fill();
  }
  // 真实机械绞盘：传动黄铜齿轮 + 卷筒钢索 + 连往站台顶滑轮的垂直牵引缆 + 三态信号灯
  const hasMill=windFlag23('mill'),hasRope=windFlag23('rope'),wSeq=wind23?.winchSeq85;
  const spinSpd=wSeq?6.5:(hasRope?2.2:(hasMill?1.4:0));
  const ga=(wind23&&(wind23.winchGearA85=(wind23.winchGearA85||0)+spinSpd*.016))||0;
  const gx=ax+78,gy=base-46,dx=ax+148,dy=base-44;
  // 东侧传送皮带槽（直通观风台大风车）
  g.strokeStyle=hasMill?'#b88848':'#5c4a3c';g.lineWidth=3.5;g.beginPath();g.moveTo(gx,gy-16);g.lineTo(x+w+20,gy-16);g.moveTo(gx,gy+16);g.lineTo(x+w+20,gy+16);g.stroke();
  // 重木铁架底座
  g.fillStyle='#4a3322';g.fillRect(ax+44,base-16,144,16);g.fillStyle='#785438';g.fillRect(ax+48,base-18,136,4);
  // 传动大铜齿轮
  g.save();g.translate(gx,gy);g.rotate(ga);
  g.fillStyle=hasMill?'#c9964a':'#6e5d52';g.beginPath();g.arc(0,0,22,0,7);g.fill();
  for(let k=0;k<8;k++){g.rotate(Math.PI/4);g.fillRect(-3.5,-27,7,8);}
  g.fillStyle='#3d2b1e';g.beginPath();g.arc(0,0,9,0,7);g.fill();g.fillStyle='#ffe2a0';g.beginPath();g.arc(0,0,3.5,0,7);g.fill();
  g.restore();
  // 绞盘卷筒与钢索绕圈
  g.fillStyle='#5c4534';g.fillRect(dx-24,dy-26,48,44);
  g.strokeStyle=hasRope||wSeq?'#e8c878':'#8a8078';g.lineWidth=2.4;
  for(let k=-16;k<=16;k+=6){g.beginPath();g.moveTo(dx+k,dy-22);g.lineTo(dx+k,dy+14);g.stroke();}
  g.fillStyle='#3a2b20';g.fillRect(dx-28,dy-28,6,48);g.fillRect(dx+22,dy-28,6,48);
  // 向上通往塔顶的钢索与挂钩演出
  if(hasRope||wSeq){
   const u=wSeq?Math.min(1,wSeq.t/2.4):1;
   const hookY=dy-24-(base-eave-40)*Math.min(1,u*1.4);
   g.strokeStyle='#d6c6a2';g.lineWidth=2.2;g.beginPath();g.moveTo(dx,dy-24);g.lineTo(dx,eave-20);g.stroke();
   if(wSeq&&u<.45){
    g.fillStyle='#ffe08a';g.beginPath();g.arc(dx,dy-24+Math.sin(u*20)*3,5,0,7);g.fill();
   }
   if(wSeq&&u>.2&&u<.88&&Math.random()<.45)burst(dx+(Math.random()-.5)*24,dy-14,'#ffe2a0',3);
   void hookY;
  }
  // 信号状态灯（红暗待机 / 暖金风力就绪 / 翠金索道通车）
  const sigCol=hasRope?'#6ae8b4':(hasMill||wSeq?'#ffd066':'#c45448');
  g.fillStyle='#34241a';g.fillRect(ax+aw/2-18,ay+12,36,16);
  g.fillStyle=sigCol;g.beginPath();g.arc(ax+aw/2,ay+20,5,0,7);g.fill();
  if(hasMill||hasRope){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.45;g.drawImage(sc22GlowGold,ax+aw/2-22,ay-2,44,44);g.restore();}
  // 石拱门铭牌
  g.fillStyle='#4a3020';g.fillRect(ax+aw/2-46,ay-14,92,20);g.fillStyle='#f4e4c2';g.fillRect(ax+aw/2-43,ay-11,86,14);
  g.fillStyle='#4a3020';g.font='bold 11px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('牵引绞盘房',ax+aw/2,ay);
 }else{
  // 白墙 + 木框
  windTexture39('t_plaster',x,eave,w,base-eave);g.fillStyle=cols[hh.s%4]+'55';g.fillRect(x,eave,w,base-eave);
  windTexture39('t_wood',x,eave,8,base-eave);windTexture39('t_wood',x+w-8,eave,8,base-eave);windTexture39('t_wood',x,eave+6,w,10);windTexture39('t_wood',x,base-130,w,8);
  // 窗：两层屋在横梁上方开二楼花窗；单层小屋与旧邮亭各自避开雨棚，把花窗留在门两侧一楼墙面
  if(!hh.kiosk){
   const twoStory=base-148-eave>=46;
   const wy=twoStory?Math.round(eave+Math.max(10,(base-146-eave-36)*.45)):base-102;
   const xs=twoStory?Array.from({length:Math.max(1,Math.floor(w/110))},(_,i)=>x+30+i*(w-60)/Math.max(1,Math.floor(w/110))+(Math.floor(w/110)<=1?(w-60)/2-30:0)):(w>=220?[x+18,x+w-62]:[x+16]);
   for(const wx of xs){
    g.fillStyle='#7a4a2a';g.fillRect(wx-3,wy-3,50,42);g.fillStyle='#8fd0f0';g.fillRect(wx,wy,44,36);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(wx+3,wy+3,8,14);g.fillStyle='#7a4a2a';g.fillRect(wx-5,wy+36,54,6);for(let f=0;f<5;f++){g.fillStyle=['#ff6b8a','#ffd34d','#ffffff','#ff8f5a','#c58aff'][(f+Math.round(wx))%5];g.beginPath();g.arc(wx+3+f*10,wy+33,4,0,7);g.fill()}g.fillStyle='#5fae5a';g.fillRect(wx-3,wy+34,50,3);g.strokeStyle='#5a3a26';g.lineWidth=2;g.beginPath();g.moveTo(wx+22,wy);g.lineTo(wx+22,wy+36);g.moveTo(wx,wy+18);g.lineTo(wx+44,wy+18);g.stroke()}}
  // 门：仅真正可进屋/商铺画暖光木门；背景民居（bgHouse80）改画花格暖窗与石基，告别一堆进不去的假棕色大门！
  if(!hh.kiosk&&!hh.bgHouse80){const dx=x+w/2-22;g.fillStyle='#3e271a';g.fillRect(dx-4,base-114,52,114);g.fillStyle='#623e28';g.fillRect(dx,base-110,44,110);
   g.fillStyle='#754d34';g.fillRect(dx+5,base-103,34,36);g.fillRect(dx+5,base-60,34,48);g.fillStyle='#d9cbb2';g.fillRect(dx-7,base-6,58,6);g.fillStyle='#e8c080';g.fillRect(dx+33,base-56,4,6)}
  else if(hh.bgHouse80){const ax=x+w/2-28;g.fillStyle='#c4b49c';g.fillRect(x+14,base-20,w-28,20);g.fillStyle='#6e4a32';g.fillRect(ax-3,base-88,62,48);g.fillStyle='#9ad0ea';g.fillRect(ax,base-85,56,42);g.strokeStyle='#5c3d28';g.lineWidth=2;g.beginPath();g.moveTo(ax+28,base-85);g.lineTo(ax+28,base-43);g.moveTo(ax,base-64);g.lineTo(ax+56,base-64);g.stroke();}
  if(hh.bellShop80){
   // 风铃杂货铺：去 Emoji，挂暖木风铃招牌与摇曳铜铃串
   const sx=x+w/2;
   for(let k=-2;k<=2;k++){const bx=sx+k*20,sw=Math.sin(time*2.8+k)*3;g.strokeStyle='#b89052';g.lineWidth=1.4;g.beginPath();g.moveTo(bx,eave+4);g.lineTo(bx+sw,eave+22);g.stroke();g.fillStyle=k%2?'#ffd27a':'#9fe8dc';g.beginPath();g.arc(bx+sw,eave+25,4.2,0,Math.PI*2);g.fill();}
  }
  if(!hh.kiosk&&hh.s%2===0){const chx=x+w-56;g.fillStyle='#785a4e';g.fillRect(chx,top-16,18,24);g.fillStyle='#563d34';g.fillRect(chx-2,top-18,22,5);
   g.save();g.fillStyle='rgba(255,248,238,.28)';for(let k=0;k<3;k++){const p=((time*.35+k*.33+hh.s)%1),sx=chx+9+p*22*Math.sign(windLocalX23(chx,top)||1),sy=top-22-p*26;g.globalAlpha=(1-p)*.28;g.beginPath();g.arc(sx,sy,4+p*6,0,7);g.fill()}g.restore()}
  g.fillStyle='#5c3b28';g.fillRect(x+4,eave,10,9);g.fillRect(x+w-14,eave,10,9);
 }
 // 屋顶：飞檐 + 筒瓦；屋脊就是可以站的地方
 g.beginPath();g.moveTo(x-26,eave);g.quadraticCurveTo(x-10,eave-6,x+8,top+6);g.lineTo(x+w-8,top+6);g.quadraticCurveTo(x+w+10,eave-6,x+w+26,eave);g.closePath();windTexturePath39(hh.s%2?'t_tile2':'t_tile',x-26,top+6,w+52,eave-top-6);
 g.fillStyle='rgba(120,50,30,.18)';g.beginPath();g.moveTo(x-26,eave);g.lineTo(x+w+26,eave);g.lineTo(x+w+10,eave-8);g.lineTo(x-10,eave-8);g.closePath();g.fill();
 g.fillStyle=hh.s%2?'#1f6e6c':'#9c3a22';g.fillRect(x+8,top,w-16,7);g.fillStyle=hh.s%2?'#9be3d8':'#ffb08a';g.fillRect(x+8,top,w-16,2);
 g.strokeStyle=hh.s%2?'#1f6e6c':'#9c3a22';g.lineWidth=4;g.beginPath();g.moveTo(x-26,eave);g.quadraticCurveTo(x-34,eave-6,x-30,eave-16);g.moveTo(x+w+26,eave);g.quadraticCurveTo(x+w+34,eave-6,x+w+30,eave-16);g.stroke();
 // 屋脊干净柔暖木梁线（去除旧版密密麻麻的小亮斑噪点）
 g.fillStyle='rgba(255,244,218,.42)';g.fillRect(x+14,top+1,w-28,2);
 if(hh.kiosk){ // 旧邮亭：绿漆木亭 + 邮筒
  g.fillStyle='#3e6a5a';g.fillRect(x+10,eave,w-20,base-eave);g.fillStyle='#2a4a40';g.fillRect(x+10,eave,w-20,12);
  g.fillStyle='#f4ecd8';g.fillRect(x+40,eave+30,w-80,40);g.font='bold 16px system-ui';g.textAlign='center';g.fillStyle='#2a4a40';g.fillText('旧 邮 亭',x+w/2,eave+56);
  g.fillStyle='#b5403a';g.fillRect(x+w-50,base-70,26,70);g.fillStyle='#e8d6b0';g.fillRect(x+w-46,base-60,18,4);
 }
 if(hh.lantern){const lx=x+w-30,ly=eave+14,sw=Math.sin(time*1.8+x)*.12*windLocalX23(lx,ly)/300;g.save();g.translate(lx,ly);g.rotate(sw);g.strokeStyle='#3a2a20';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);g.lineTo(0,14);g.stroke();
  g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.drawImage(sc22GlowEmber,-30,0,60,60);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#d8483a';g.beginPath();g.ellipse(0,30,12,16,0,0,7);g.fill();g.fillStyle='#ffcf8a';g.fillRect(-12,28,24,3);g.fillStyle='#3a2a20';g.fillRect(-6,12,12,4);g.fillRect(-6,44,12,4);g.restore()}
 if(hh.banner)windBanner23(x+20,eave+4,hh.s%2?'#3a4a8a':'#b8483e');
 if(hh.laundry)windLaundry23(x+w,eave+40,1700-(x+w));
 g.restore();
}
function windBanner23(x,y,col){
 // 布旗：方向和摆幅跟着当地的风走（静音也能读风）
 const wv=windLocalX23(x,y+30),k=Math.max(-1,Math.min(1,wv/320)),lift=Math.abs(k),fl=Math.sin(time*(4+lift*6)+x)*(.15+lift*.25);
 g.save();g.strokeStyle='#4a3a2a';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+110);g.stroke();
 g.fillStyle=col;g.beginPath();g.moveTo(x,y+4);
 const L=56,dir=k>=0?1:-1,droop=1-lift;
 for(let i=0;i<=8;i++){const t=i/8,xx=x+dir*L*t*(.35+.65*lift),yy=y+4+t*droop*60+Math.sin(time*7+t*4+x)*6*lift*t+fl*20*t;g.lineTo(xx,yy)}
 for(let i=8;i>=0;i--){const t=i/8,xx=x+dir*L*t*(.35+.65*lift),yy=y+34+t*droop*60+Math.sin(time*7+t*4+x+.6)*6*lift*t+fl*20*t;g.lineTo(xx,yy)}
 g.closePath();g.fill();g.fillStyle='rgba(255,240,210,.35)';g.fillRect(x+dir*6-2,y+10,4,18);g.restore();
}
function windLaundry23(x0,y,len){
 if(len<=0)return;const x1=x0+len,wv=windLocalX23(x0+len/2,y);
 g.save();g.strokeStyle='#6a5a4a';g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo((x0+x1)/2,y+26,x1,y);g.stroke();
 const cols=['#e86a5a','#f2d27a','#7ab0e0','#f4f0e6','#9ad0a0'];
 for(let i=0;i<6;i++){const t=(i+.5)/6,cx=x0+len*t,cy=y+Math.sin(t*Math.PI)*26,sw=Math.sin(time*3+i)*.1+Math.max(-.6,Math.min(.6,wv/400));
  g.save();g.translate(cx,cy);g.rotate(-sw*.6);g.fillStyle=cols[i%5];g.fillRect(-12,0,24,30+(i%2)*8);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(-12,0,24,4);g.restore()}
 g.restore();
}
function windCablePts23(){return [[3330,56],[5115,55],[7735,84],[8900,106]]}
function windCableY23(x){const P=windCablePts23();for(let i=0;i<P.length-1;i++){const [x0,y0]=P[i],[x1,y1]=P[i+1];if(x>=x0&&x<=x1){const t=(x-x0)/(x1-x0);return y0+(y1-y0)*t+Math.sin(t*Math.PI)*Math.min(16,(x1-x0)*.007)}}return P[0][1]}
function windCable23(){
 const P=windCablePts23(),wSeq=wind23?.winchSeq85,pullU=wSeq?Math.max(0,Math.min(1,(wSeq.t-.55)/1.35)):(windFlag23('rope')?1:0);
 const broken=pullU<0.02;
 const spin=(wind23.ride?wind23.ride.x:wind23.carX)*.04+(windFlag23('mill')?time*1.6:0)+(wSeq?time*5.5:0);
 g.save();
 // 预览85：接通牵引索时，峡谷断索在 1.35 秒内真实拉紧归位（不再一瞬间凭空接好！）
 const sagExtra=(1-pullU)*(1-pullU)*180;
 for(const [dy,lw,col] of [[1.5,2.2,'rgba(36,42,58,.42)'],[0,1.6,'#525b6d'],[-.7,.8,'rgba(220,232,245,.55)'],[4.5,1.1,'rgba(72,80,96,.55)']]){
  g.strokeStyle=col;g.lineWidth=lw;g.beginPath();let first=true;
  for(let x=P[0][0];;x=Math.min(P.at(-1)[0],x+25)){if(broken&&x>7300&&x<8600){first=true;continue}let y=windCableY23(x)+dy;if(!broken&&sagExtra>1&&x>7200&&x<8900){const m=Math.sin((x-7200)/1700*Math.PI);y+=sagExtra*m}if(first){g.moveTo(x,y);first=false}else g.lineTo(x,y);if(x===P.at(-1)[0])break}
  g.stroke();
 }
 if(broken){ // 断开的牵引索：两头带铜套箍随风摆荡
  const sw=Math.sin(time*1.4)*24,yL=windCableY23(7300),yR=windCableY23(8600);
  g.strokeStyle='#4c5364';g.lineWidth=1.8;g.beginPath();
  g.moveTo(7300,yL);g.quadraticCurveTo(7330+sw,yL+120,7300+sw*1.5,yL+260);
  g.moveTo(8600,yR);g.quadraticCurveTo(8570-sw,yR+100,8590-sw,yR+200);g.stroke();
  g.fillStyle='#c99b52';g.beginPath();g.arc(7300+sw*1.5,yL+260,3.5,0,7);g.arc(8590-sw,yR+200,3.5,0,7);g.fill();
 }
 // 四座索道塔架（高墙石塔 5090 改为纯背景优雅斜撑塔架，彻底不再挡路！）
 for(const [i,base] of [[0,150],[1,350],[2,330],[3,200]]){
  const [x,y]=P[i],h=Math.max(36,base-y);
  g.save();if(i===1)g.globalAlpha=.72;
  g.fillStyle='#4a3d38';g.fillRect(x-13,base-7,26,7);
  g.fillStyle='#5e4f46';g.fillRect(x-8,y+4,4,h-4);g.fillRect(x+4,y+4,4,h-4);
  g.strokeStyle='#7a695e';g.lineWidth=1.8;g.beginPath();
  for(let yy=y+12;yy<base-12;yy+=26){const yn=Math.min(base-6,yy+26);g.moveTo(x-6,yy);g.lineTo(x+6,yn);g.moveTo(x+6,yy);g.lineTo(x-6,yn)}
  g.stroke();
  g.fillStyle='#3d3540';g.fillRect(x-12,y+2,24,7);
  g.save();g.translate(x,y);g.rotate(spin*(i%2?-1:1));
  g.fillStyle='#504556';g.beginPath();g.arc(0,0,10,0,7);g.fill();
  g.strokeStyle='#d6ab62';g.lineWidth=2.2;g.beginPath();g.arc(0,0,8.5,0,7);
  for(let k=0;k<4;k++){const a=k*Math.PI/2;g.moveTo(-Math.cos(a)*8,-Math.sin(a)*8);g.lineTo(Math.cos(a)*8,Math.sin(a)*8)}
  g.stroke();g.fillStyle='#f4dfb0';g.beginPath();g.arc(0,0,2.5,0,7);g.fill();g.restore();
  g.restore();
 }
 // 索道车后景内壁（乘车时角色坐进车厢内部，前窗护栏由 windCableFront80 叠在角色前！）
 const cx=wind23.ride?wind23.ride.x:wind23.carX,cy=windCableY23(cx);
 if(wVisible(cx-100,cx+100,cy-40,cy+160)){
  g.fillStyle='#3b323b';g.fillRect(cx-14,cy-4,28,8);
  g.fillStyle='#d6ab62';g.beginPath();g.arc(cx-8,cy,4,0,7);g.arc(cx+8,cy,4,0,7);g.fill();
  g.strokeStyle='#5a4a3c';g.lineWidth=3;g.beginPath();g.moveTo(cx-7,cy+4);g.lineTo(cx-12,cy+28);g.moveTo(cx+7,cy+4);g.lineTo(cx+12,cy+28);g.stroke();
  g.fillStyle='#5c2420';g.fillRect(cx-58,cy+26,116,8);g.fillStyle='#d49f58';g.fillRect(cx-56,cy+26,112,2.5);
  // 车厢背板：暖深胡桃木舱壁 + 顶灯柔晕（让白蓝主角轮廓在暖暗窗格里一目了然、绝不发白融背景！）
  g.fillStyle='#3b221c';g.fillRect(cx-54,cy+34,108,60);
  g.fillStyle='#593528';g.fillRect(cx-46,cy+39,92,32);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.32;g.drawImage(sc22GlowGold,cx-28,cy+34,56,42);g.restore();
  g.fillStyle='#ffd992';g.beginPath();g.arc(cx,cy+41,3.2,0,7);g.fill();
  if(!wind23.ride){
   g.fillStyle='#a63e34';g.fillRect(cx-54,cy+34,108,60);
   g.strokeStyle='#d49f58';g.lineWidth=1.5;g.strokeRect(cx-53,cy+35,106,58);
   for(const wx of [cx-46,cx-14,cx+18]){
    g.fillStyle='#54291e';g.fillRect(wx-2,cy+40,32,26);
    g.fillStyle='#ffe2ad';g.fillRect(wx,cy+42,28,22);
    g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(wx+2,cy+42);g.lineTo(wx+11,cy+42);g.lineTo(wx+4,cy+64);g.lineTo(wx,cy+64);g.closePath();g.fill();
    g.fillStyle='#6b3b28';g.fillRect(wx+13,cy+42,2,22);
   }
   g.fillStyle='#722720';g.fillRect(cx-58,cy+92,116,8);g.fillStyle='#f4ecd8';g.fillRect(cx-42,cy+71,84,16);
   g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='#2f4f40';g.fillText(windFlag23('ride')?'晴檐镇 ⇄ 对岸':'晴檐镇口站',cx,cy+83);
  }
  const sw=Math.sin(time*2.2)*.14;g.save();g.translate(cx,cy+100);g.rotate(sw);
  g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(sc22GlowGold,-18,-4,36,36);
  g.globalCompositeOperation='source-over';g.globalAlpha=1;g.strokeStyle='#3d3540';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);g.lineTo(0,7);g.stroke();
  g.fillStyle='#ffda94';g.beginPath();g.arc(0,10,4,0,7);g.fill();g.restore();
 }
 g.restore();
}
// 预览80：乘车前景车厢壳，宽景玻璃窗完整露出主角头肩，下半身稳坐红漆车厢内看云海风景！
function windCableFront80(){
 if(!wind23||!wind23.ride)return;
 const cx=wind23.ride.x,cy=windCableY23(cx);
 g.save();
 // 左右立柱、顶部窄檐与下半红漆车门（宽景窗 cy+38..cy+71，清晰露出主角头肩！）
 g.fillStyle='#a63e34';
 g.fillRect(cx-54,cy+34,9,60);g.fillRect(cx+45,cy+34,9,60);
 g.fillRect(cx-54,cy+34,108,5);g.fillRect(cx-54,cy+71,108,23);
 // 窗间细木格 + 极轻透斜角玻璃反光（绝不糊住主角）
 g.fillStyle='#6b3b28';g.fillRect(cx-20,cy+39,3,32);g.fillRect(cx+17,cy+39,3,32);
 g.fillStyle='rgba(255,252,240,.15)';g.beginPath();g.moveTo(cx-42,cy+39);g.lineTo(cx-28,cy+39);g.lineTo(cx-38,cy+71);g.lineTo(cx-45,cy+71);g.closePath();g.fill();
 g.strokeStyle='#d49f58';g.lineWidth=1.5;g.strokeRect(cx-53,cy+35,106,58);
 g.fillStyle='#722720';g.fillRect(cx-58,cy+92,116,8);
 g.fillStyle='#f4ecd8';g.fillRect(cx-42,cy+74,84,15);
 g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='#2f4f40';g.fillText('晴檐镇 ⇄ 对岸',cx,cy+85);
 g.restore();
}
function windBelly23(){
 g.save();
 // 预览87：左右延伸实心崖岩底衬覆盖 900..7500（彻底包住崖腹 + 古风道钟脉长廊 + 东壁外延零穿帮！）
 g.fillStyle='#191112';g.fillRect(900,1060,6600,820);
 windTexture39('t_rock',1300,1080,6100,740);
 // 深岩暗角与竖向石柱阴影，打散贴图拼缝
 const caveShade=g.createLinearGradient(0,1100,0,1660);caveShade.addColorStop(0,'rgba(14,8,10,.58)');caveShade.addColorStop(.5,'rgba(36,22,18,.3)');caveShade.addColorStop(1,'rgba(24,14,12,.48)');
 g.fillStyle=caveShade;g.fillRect(1840,1100,4460,700);
 // 东段「古风道 · 钟脉长廊」（x=3780..6280）：暖灯石拱柱 + 泛微光星泉暗渠 + 垂挂青铜风铃暖灯 + 6000..6250 晴空天光竖井！
 if(wVisible(3740,6340,680,1750)){
  // 东端 6000..6250 天光竖井柔和青金光柱
  const shaftG=g.createLinearGradient(0,680,0,1650);
  shaftG.addColorStop(0,'rgba(162,226,255,.32)');shaftG.addColorStop(.55,'rgba(182,238,236,.16)');shaftG.addColorStop(1,'rgba(255,232,174,.14)');
  g.fillStyle=shaftG;g.fillRect(6000,680,250,970);
  // 古砖石拱廊柱与垂挂青铜风铃暖灯
  for(const ax of [3960,4340,5020,5460,5840]){
   if(!wVisible(ax-120,ax+120,1100,1680))continue;
   g.fillStyle='#2c211e';g.fillRect(ax-26,1150,52,500);
   g.fillStyle='rgba(232,206,166,.12)';g.fillRect(ax-24,1150,6,500);
   g.strokeStyle='#5a4538';g.lineWidth=3;g.beginPath();g.arc(ax,1240,86,Math.PI,0);g.stroke();
   // 拱顶垂下的暖金青铜风铃灯（温暖照亮整条地下风道，绝不黑洞洞！）
   const sw=Math.sin(time*2.2+ax)*.12;
   g.save();g.translate(ax,1152);g.rotate(sw);
   g.strokeStyle='#b88e50';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);g.lineTo(0,48);g.stroke();
   g.globalCompositeOperation='lighter';g.globalAlpha=.46+.08*Math.sin(time*2.8+ax);g.drawImage(sc22GlowGold,-64,12,128,128);g.globalCompositeOperation='source-over';g.globalAlpha=1;
   g.fillStyle='#e5b858';g.beginPath();g.moveTo(-10,60);g.quadraticCurveTo(0,44,10,60);g.closePath();g.fill();
   g.fillStyle='#fff2c2';g.beginPath();g.arc(0,62,4,0,7);g.fill();
   g.restore();
  }
  // 地下暗渠泛着青蓝微光的星泉水脉
  const waterG=g.createLinearGradient(0,1624,0,1650);waterG.addColorStop(0,'rgba(116,222,226,.22)');waterG.addColorStop(1,'rgba(72,168,186,.38)');
  g.fillStyle=waterG;g.fillRect(3800,1632,715,18);g.fillRect(4785,1632,1485,18);
  g.strokeStyle='rgba(216,252,255,.45)';g.lineWidth=1.4;
  for(let wx=3840;wx<6200;wx+=90){if(wx>4500&&wx<4800)continue;const s=Math.sin(time*2.4+wx*.02)*10;g.beginPath();g.moveTo(wx+s,1638);g.lineTo(wx+34+s,1638);g.stroke();}
 }
 for(const px of [2350,2900,3450]){const col=g.createLinearGradient(px-55,0,px+55,0);col.addColorStop(0,'rgba(16,10,12,0)');col.addColorStop(.5,'rgba(16,10,12,.34)');col.addColorStop(1,'rgba(16,10,12,0)');g.fillStyle=col;g.fillRect(px-55,1120,110,530)}
 // 崖腹人家：凿在岩壁里的拱门石屋（带门框、石檐与门前微光）
 for(const [x,lit] of [[2050,1],[2650,0],[3450,windFlag23('window')?2:0]]){
  g.fillStyle='#3d2d25';g.fillRect(x-64,1476,128,174);g.fillStyle='#241a1d';g.fillRect(x-56,1484,112,166);
  windTexture39('t_wood',x-68,1468,136,12);g.fillStyle='#b8946e';g.fillRect(x-68,1468,136,2);
  if(x===3450){ // 关着的窗 / 打开后一直亮着
   const open=windFlag23('window');g.fillStyle='#5c402c';g.fillRect(x-34,1506,68,54);g.fillStyle=open?'#ffd99a':'#3b2e26';g.fillRect(x-30,1510,60,46);
   if(open){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.72;g.drawImage(sc22GlowGold,x-90,1440,180,180);g.restore()}else{g.strokeStyle='#231710';g.lineWidth=2.5;for(let k=0;k<5;k++){g.beginPath();g.moveTo(x-30,1514+k*9);g.lineTo(x+30,1514+k*9);g.stroke()}}
  }else{g.fillStyle='#563d2d';g.fillRect(x-28,1516,56,44);g.fillStyle=lit?'#ffcf8a':'#362c32';g.fillRect(x-24,1520,48,36);if(lit){g.strokeStyle='#6d4d38';g.lineWidth=2;g.strokeRect(x-24,1520,48,36);g.beginPath();g.moveTo(x,1520);g.lineTo(x,1556);g.stroke()}}
  g.fillStyle='#5c3f2e';g.fillRect(x-23,1577,46,73);g.fillStyle='#462f22';g.fillRect(x-19,1581,38,69);g.fillStyle='#9e8268';g.fillRect(x-28,1645,56,5);
 }
 // 旧索道机房：双环铁木绞轮与斜支架
 g.strokeStyle='#44362e';g.lineWidth=8;g.beginPath();g.moveTo(2830,1650);g.lineTo(2900,1300);g.lineTo(2970,1650);g.stroke();
 g.strokeStyle='#635144';g.lineWidth=7;g.beginPath();g.arc(2900,1300,90,0,7);g.stroke();
 g.strokeStyle='#4a3b32';g.lineWidth=3;g.beginPath();g.arc(2900,1300,72,0,7);g.stroke();
 for(let k=0;k<8;k++){const a=k*Math.PI/4+time*.1;g.beginPath();g.moveTo(2900,1300);g.lineTo(2900+Math.cos(a)*88,1300+Math.sin(a)*88);g.stroke()}
 g.fillStyle='#3b2f28';g.beginPath();g.arc(2900,1300,16,0,7);g.fill();g.fillStyle='#c49b56';g.beginPath();g.arc(2900,1300,6,0,7);g.fill();
 g.restore();
}
// ---------- 平台 ----------
function windDrawPlatform23(b){
 if(b.kind==='roof')return;
 const {x,y,w,h}=b;g.save();
 if(b.kind==='street'||b.kind==='tunnel'){
  windTexture39(b.kind==='tunnel'?'t_rock':'t_stone',x,y,w,h);
  const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(255,250,235,.25)');gr.addColorStop(.2,'rgba(0,0,0,0)');gr.addColorStop(1,b.kind==='tunnel'?'rgba(30,20,20,.55)':'rgba(120,90,60,.35)');g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.fillStyle=b.kind==='tunnel'?'#6a5a52':'#fff6e4';g.fillRect(x,y,w,3);
  if(b.kind==='street'){g.fillStyle='#7cc46a';for(let k=x+6;k<x+w-6;k+=9){const hh2=3+((k*7)%5);g.fillRect(k,y-hh2+1,2,hh2)}}
  if(b.kind==='street'){ // 临崖的一侧有栏杆（画在路面下沿）
   g.fillStyle='#a8743e';for(let k=x+10;k<x+w;k+=60)g.fillRect(k,y+h-40,6,40);g.fillRect(x,y+h-42,w,5);
  }
 }else if(b.kind==='eave'||b.kind==='dock'||b.kind==='ledge'){
  const isPorch=b.kind==='eave'&&y>=465&&x!==8760;
  if(isPorch){
   // 店铺与屋檐门廊雨棚：墙梁木托 + 斜坡条纹帆布棚顶 + 木挑檐踏板 + 弧形垂边
   const accent=((Math.round(x/100))%2===0)?'#a84339':'#2b6a64';
   g.fillStyle='#4a3020';g.fillRect(x-2,y-17,w+4,5);
   g.save();g.beginPath();g.moveTo(x+2,y-14);g.lineTo(x+w-2,y-14);g.lineTo(x+w+4,y+1);g.lineTo(x-4,y+1);g.closePath();g.clip();
   g.fillStyle='#f3e7d0';g.fillRect(x-6,y-15,w+12,17);
   g.fillStyle=accent;for(let k=x-4;k<x+w+8;k+=24)g.fillRect(k,y-15,12,17);
   g.fillStyle='rgba(50,24,16,.14)';g.fillRect(x-6,y-15,w+12,4);g.restore();
   // 门廊两边雕花木托架与立柱头
   g.fillStyle='#4a3020';g.fillRect(x+6,y+5,5,24);g.fillRect(x+w-11,y+5,5,24);
   g.strokeStyle='#5e3d28';g.lineWidth=3;g.beginPath();g.moveTo(x+9,y+24);g.lineTo(x+28,y+5);g.moveTo(x+w-9,y+24);g.lineTo(x+w-28,y+5);g.stroke();
   // 可踩前檐木板 + 帆布扇贝裙边
   windTexture39('t_wood',x-4,y,w+8,7);g.fillStyle='rgba(255,235,205,.52)';g.fillRect(x-4,y,w+8,2);
   for(let k=x-2,i=0;k<x+w;k+=16,i++){g.fillStyle=i%2?accent:'#efe2c9';g.beginPath();g.arc(Math.min(x+w-3,k+8),y+7,7,0,Math.PI);g.fill()}
  }else{
   // 站台、岩架或塔楼悬挑踏板：带铁铆箍与斜撑托架
   if(b.kind==='ledge'){g.fillStyle='#b8946e';g.fillRect(x,y,w,10)}else windTexture39('t_wood',x,y,w,10);
   g.fillStyle='rgba(255,230,200,.45)';g.fillRect(x,y,w,2);
   if(b.kind!=='ledge'){
    g.fillStyle='#3d3540';g.fillRect(x+6,y,5,11);g.fillRect(x+w-11,y,5,11);
    g.strokeStyle='#3d3540';g.lineWidth=2.5;g.beginPath();g.moveTo(x+8,y+10);g.lineTo(x+24,y+28);g.moveTo(x+w-8,y+10);g.lineTo(x+w-24,y+28);g.stroke();
    g.fillStyle='#5c5060';g.fillRect(x+19,y+24,8,8);g.fillRect(x+w-27,y+24,8,8);
   }
  }
  if(b.townDeck80){
   // 钟心镇巷间木桥双柱实打实落地（到 y=610 路面）+ 护栏
   const hLeg=Math.max(20,610-y-10);
   for(const px of [x+16,x+w-24]){
    g.fillStyle='#5c3d28';g.fillRect(px,y+10,8,hLeg);
    g.fillStyle='#8c6242';g.fillRect(px+1,y+10,2,hLeg);
    g.fillStyle='#462d1c';g.fillRect(px-3,604,14,6);
   }
   g.strokeStyle='#7a5336';g.lineWidth=2.5;
   for(let rx=x+6;rx<x+w-4;rx+=22){g.beginPath();g.moveTo(rx,y);g.lineTo(rx,y-20);g.stroke();}
   g.beginPath();g.moveTo(x+2,y-20);g.lineTo(x+w-2,y-20);g.stroke();
  }
  if(b.cliffDeck80){
   // 出山口悬挑观景台：左端粗木斜撑 + 铁锚板牢牢钉入崖壁，加暖木护栏告别浮板！
   g.fillStyle='#3c343e';g.fillRect(x-2,y,10,58);
   g.strokeStyle='#5c3d28';g.lineWidth=6;g.beginPath();g.moveTo(x+w-18,y+10);g.lineTo(x+3,y+52);g.stroke();
   g.strokeStyle='#8c6242';g.lineWidth=2;g.beginPath();g.moveTo(x+w-19,y+9);g.lineTo(x+4,y+50);g.stroke();
   g.strokeStyle='#7a5336';g.lineWidth=2.4;
   for(let rx=x+12;rx<x+w-4;rx+=24){g.beginPath();g.moveTo(rx,y);g.lineTo(rx,y-19);g.stroke();}
   g.beginPath();g.moveTo(x+2,y-19);g.lineTo(x+w-2,y-19);g.stroke();
  }
  if(b.skyBridge87){
   // 预览87：三层「彩鸢高空云栈」双实木支柱牢牢扎根下方屋脊，带护栏与彩旗，绝不浮空！
   const hLeg=Math.max(18,b.skyBridge87-y-10);
   for(const px of [x+18,x+w-26]){
    g.fillStyle='#5c3d28';g.fillRect(px,y+10,8,hLeg);
    g.fillStyle='#8c6242';g.fillRect(px+1,y+10,2,hLeg);
    g.fillStyle='#3d2616';g.fillRect(px-3,b.skyBridge87-5,14,5);
   }
   g.strokeStyle='#7a5336';g.lineWidth=2.4;
   for(let rx=x+6;rx<x+w-4;rx+=24){g.beginPath();g.moveTo(rx,y);g.lineTo(rx,y-19);g.stroke();}
   g.beginPath();g.moveTo(x+2,y-19);g.lineTo(x+w-2,y-19);g.stroke();
  }
  if(b.towerDeck80){
   // 钟塔外墙悬挑木台：粗壮斜木撑 + 铁锚板牢牢钉入右端 x=3440 石墙！
   const wx=x+w;
   g.fillStyle='#3c343e';g.fillRect(wx-8,y,10,58);
   g.strokeStyle='#5c3d28';g.lineWidth=6;g.beginPath();g.moveTo(x+14,y+10);g.lineTo(wx-2,y+52);g.stroke();
   g.strokeStyle='#8c6242';g.lineWidth=2;g.beginPath();g.moveTo(x+15,y+9);g.lineTo(wx-3,y+50);g.stroke();
   g.strokeStyle='#7a5336';g.lineWidth=2.4;
   for(let rx=x+6;rx<wx-8;rx+=22){g.beginPath();g.moveTo(rx,y);g.lineTo(rx,y-19);g.stroke();}
   g.beginPath();g.moveTo(x+2,y-19);g.lineTo(wx-2,y-19);g.stroke();
  }
  g.fillStyle='rgba(255,244,218,.48)';g.fillRect(x+4,y+1,w-8,2);
 }else if(b.kind==='wall'||b.kind==='bellywall'||b.kind==='bellyceil'||b.kind==='rockceil'||b.kind==='belly'){
  if(b.aqueductGate87){
   // 古风道青铜栓石拱门（给阿默送信或从东口进风道拉栓即可打开！）
   g.fillStyle='#4a3b34';g.fillRect(x,y,w,h);
   g.strokeStyle='#c99a52';g.lineWidth=2.2;g.strokeRect(x+4,y+6,w-8,h-12);
   g.fillStyle='#d8ab56';g.fillRect(x+8,y+h/2-6,w-16,12);
   g.fillStyle='#ffe8a4';g.beginPath();g.arc(x+w/2,y+h/2,4,0,7);g.fill();
  }else{
   windTexture39(b.kind==='wall'?'t_stone':'t_rock',x,y,w,h);g.fillStyle=b.kind==='wall'?'rgba(255,240,220,.08)':'rgba(40,24,20,.3)';g.fillRect(x,y,w,h);g.fillStyle=b.kind==='wall'?'#fff6e4':'#c8a888';g.fillRect(x,y,w,3);if(b.kind==='wall'){g.fillStyle='#7cc46a';g.fillRect(x,y-2,w,4)}
  }
 }else if(b.kind==='pylon'){
  g.strokeStyle='#4a4450';g.lineWidth=4;g.beginPath();for(let yy=y;yy<y+h;yy+=40){g.moveTo(x,yy);g.lineTo(x+w,yy+40);g.moveTo(x+w,yy);g.lineTo(x,yy+40)}g.stroke();
  g.fillStyle='#5a5262';g.fillRect(x,y,6,h);g.fillRect(x+w-6,y,6,h);g.fillStyle='#7a7282';g.fillRect(x-6,y,w+12,8);
 }else if(b.kind==='cabin'){
  g.fillStyle='#8a3a32';g.fillRect(x,y,w,60);g.fillStyle='#d8b890';g.fillRect(x+10,y+12,30,22);g.fillRect(x+50,y+12,30,22);g.fillRect(x+90,y+12,30,22);g.fillStyle='#5a2a24';g.fillRect(x,y,w,6);
  g.strokeStyle='#3a3440';g.lineWidth=2;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y-200);g.stroke();
 }else if(b.kind==='grille'){
  g.fillStyle='#3a3440';g.fillRect(x,y,w,h);g.strokeStyle='#8a7a6a';g.lineWidth=2;for(let yy=y+6;yy<y+h;yy+=14){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke()}
  g.fillStyle='#ffb070';g.globalAlpha=.6+.3*Math.sin(time*4);g.fillRect(x-4,y+h/2-10,4,20);
 }else if(b.kind==='hatch'){
  windTexture39('t_wood',x,y,w,12);g.strokeStyle='#2a1c14';g.lineWidth=2;g.strokeRect(x+2,y+2,w-4,8);
 }else if(b.kind==='lift'){
  windTexture39('t_wood',x,y,w,14);g.fillStyle='#534852';g.fillRect(x,y+2,6,12);g.fillRect(x+w-6,y+2,6,12);
  g.strokeStyle='rgba(74,58,48,.52)';g.lineWidth=2;g.beginPath();g.moveTo(x+10,y);g.lineTo(x+10,GROUND);g.moveTo(x+w-10,y);g.lineTo(x+w-10,GROUND);g.stroke();
  g.globalCompositeOperation='lighter';for(let k=x+14;k<x+w-10;k+=24){g.globalAlpha=.55;g.drawImage(sc22GlowGold,k-8,y-10,16,16)}
 }
 g.restore();
}
// ---------- 檐灯（存档点）：挂在木杆上的红纸灯笼，点亮后暖光+风铃 ----------
function windLamps23(){
 for(const L of WIND_LAMPS23){if(!wVisible(L.x-60,L.x+60,L.y-160,L.y+10))continue;const on=L.on,cur=wind23.s.lamp===L.id,sw=Math.sin(time*1.7+L.x)*.08;
  g.save();g.fillStyle='#4a3428';g.fillRect(L.x-4,L.y-120,8,120);g.fillRect(L.x-4,L.y-120,34,6);
  g.translate(L.x+26,L.y-114);g.rotate(sw);
  if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(sc22GlowEmber,-50,-10,100,100);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  g.strokeStyle='#3a2a20';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);g.lineTo(0,10);g.stroke();
  g.fillStyle=on?'#e8503e':'#7a5a52';g.beginPath();g.ellipse(0,34,16,22,0,0,7);g.fill();g.fillStyle=on?'#ffd08a':'#9a8070';for(let k=-1;k<=1;k++)g.fillRect(-16,30+k*9,32,1.5);
  g.fillStyle='#3a2a20';g.fillRect(-8,10,16,5);g.fillRect(-8,54,16,5);
  // 风铃
  g.strokeStyle='#c9a86a';g.beginPath();g.moveTo(0,59);g.lineTo(Math.sin(time*3)*4,74);g.stroke();g.fillStyle='#e8d6a0';g.beginPath();g.arc(Math.sin(time*3)*4,76,3,0,7);g.fill();
  g.restore();
  if(cur){g.save();g.strokeStyle='rgba(255,210,140,.7)';g.lineWidth=2;g.beginPath();g.ellipse(L.x,L.y-1,34,6,0,0,7);g.stroke();g.restore()}
 }
}
// ================= 第四章 · 风：气流场、布旗/飞尘/燕子、风帆、旧货梯、居民与索道 =================
// 风场：steady 一直吹；gust 按节拍吹一阵停一阵（旗子先直起来、飞尘先变密，提前 0.6 秒预告）；drag 托住下落。
// shelter = 屋檐/摊棚下的背风处，人站在里面就不受这阵风。
const WIND_FIELDS23=[
 {id:'w1',x:680,y:240,w:150,h:370,vx:0,vy:-980,mode:'steady'},
 {id:'w2',x:1650,y:470,w:560,h:150,vx:-320,vy:0,mode:'gust',on:2.2,off:1.9,ph:0,shelter:[[1730,480,150,140],[1990,470,200,150]]},
 {id:'w2t',x:2110,y:300,w:320,h:320,vx:300,vy:-80,mode:'gust',on:1.5,off:2.6,ph:2.3},
 {id:'w3',x:3900,y:470,w:520,h:150,vx:-380,vy:0,mode:'gust',on:2.2,off:1.6,ph:.5,shelter:[[3940,500,120,120],[4090,500,120,120],[4260,480,130,140]]},
 {id:'w4',x:4540,y:150,w:260,h:470,vx:-260,vy:0,mode:'steady',sailOff:'s1',shelter:[[4605,480,120,140]]},
 {id:'w4u',x:4700,y:120,w:96,h:500,vx:30,vy:-1150,mode:'steady',sailOn:'s1'},
 {id:'w5',x:5850,y:250,w:460,h:370,vx:340,vy:-40,mode:'gust',on:1.7,off:2.2,ph:1},
 {id:'u1',x:3990,y:120,w:280,h:260,vx:300,vy:-60,mode:'steady'},
 {id:'u2',x:4535,y:60,w:60,h:300,vx:0,vy:-1050,mode:'steady'},
 {id:'u3',x:4900,y:-60,w:580,h:300,vx:390,vy:-90,mode:'steady'},
 {id:'bw',x:7000,y:0,w:1050,h:650,vx:-230,vy:0,mode:'steady',sailOff:'s2'},
 {id:'bc',x:7000,y:0,w:1050,h:650,vx:370,vy:-300,mode:'steady',sailOn:'s2'},
 {id:'hb',x:2680,y:760,w:120,h:560,vx:-50,vy:0,mode:'drag'},
 // 预览87：三层云脊升空风柱 + 古风道穿堂风涧 + 东端 6000..6250 金色上升暖风竖井！
 {id:'sky_up87',x:5260,y:130,w:115,h:240,vx:30,vy:-950,mode:'steady'},
 {id:'aq_chasm87',x:4525,y:1260,w:250,h:460,vx:40,vy:-980,mode:'steady'},
 {id:'aq_shaft87',x:6025,y:540,w:200,h:1120,vx:0,vy:-1060,mode:'steady'},
 {id:'ar',x:3180,y:-900,w:120,h:420,vx:0,vy:-1000,mode:'arena'},{id:'ar2',x:3720,y:-900,w:120,h:420,vx:0,vy:-1000,mode:'arena'}
];
const WIND_SAILS23={s1:{x:4660,y:610,name:'街口风帆'},s2:{x:6940,y:300,name:'桥头大风帆'}};
function windFieldOn23(f){if(f.sailOn)return windFlag23(f.sailOn);if(f.sailOff)return !windFlag23(f.sailOff);if(f.mode==='arena')return !!(wind23.kite&&wind23.kite.phase===2);return true}
function windStrength23(f){
 if(!windFieldOn23(f))return 0;if(f.mode!=='gust')return 1;
 const T=f.on+f.off,t=((wind23.t+f.ph)%T+T)%T;
 const u=Math.max(0,Math.min(1,t/.55,(f.on-t)/.55));return u*u*(3-2*u);
}
function windWarn23(f){if(f.mode!=='gust'||!windFieldOn23(f))return 0;const T=f.on+f.off,t=((wind23.t+f.ph)%T+T)%T;return t>T-.7?1-(T-t)/.7:0}
function windFieldAt23(f,x,y){return x>=f.x&&x<=f.x+f.w&&y>=f.y&&y<=f.y+f.h}
function windSheltered23(f,x,y){return !!f.shelter&&f.shelter.some(([a,b,w,h])=>x>a&&x<a+w&&y>b&&y<b+h)}
function windLocalX23(x,y){if(!wind23)return 60;let v=60;for(const f of WIND_FIELDS23){if(x<f.x||x>f.x+f.w||y<f.y-40||y>f.y+f.h)continue;const s=Math.max(windStrength23(f),windWarn23(f)*.55);v+=f.vx*s;if(f.vy<-600)v+=Math.sin(time*2+x)*60*s}return v}
function windSolidAt23(r){return platforms.some(b=>!b.gone&&!b.specialShortcut08&&r.x<b.x+b.w&&r.x+r.w>b.x&&r.y<b.y+b.h&&r.y+r.h>b.y)}
function windPushPlayer23(dx){
 const p=player,nx=Math.max(0,Math.min(WORLD-p.w,p.x+dx));
 if(!windSolidAt23({x:nx,y:p.y+2,w:p.w,h:p.h-4}))p.x=nx;
}
function windForces23(dt){
 const p=player;if(wind23.ride)return;
 const cx=p.x+p.w/2,cy=p.y+p.h*.5,glide=wind23.glide||0,on=p.on;
 let vx=0,drag=0,front=0;
 for(const f of WIND_FIELDS23){
  if(!windFieldAt23(f,cx,cy))continue;
  const s=windStrength23(f);if(s<=0||windSheltered23(f,cx,cy))continue;
  if(f.mode==='drag'){if(p.vy>170)p.vy=170;drag+=f.vx*s;continue}
  // 预览82：水平风场边缘 28px 柔化过渡，根治在风区边界进出时的 60Hz 鬼畜颤动！
  const edgeFade=f.vx?Math.max(0,Math.min(1,(cx-f.x)/28,(f.x+f.w-cx)/28)):1;
  const gust=f.mode==='gust';
  vx+=f.vx*s*edgeFade*(gust?1.15:1)*(on?(gust?.9:.7):1);
  if(f.mode!=='arena')front+=f.vx*s*edgeFade;
  if(f.vy<0){p.vy=Math.max(-640,p.vy+f.vy*s*dt*(2.6+(on?0:.9*glide)));if(p.on&&s>.5&&f.vy<-700){p.on=false;p.vy=Math.min(p.vy,-280)}p.dashReady=true}
  else if(f.vy>0)p.vy+=f.vy*s*dt;
 }
 const targetPush=(drag+vx*(1+.45*glide)*(p.dash>0?.3:1));
 wind23.pushVx=(wind23.pushVx||0)+(targetPush-(wind23.pushVx||0))*(1-Math.exp(-dt*10));
 if(Math.abs(wind23.pushVx)<2&&targetPush===0)wind23.pushVx=0;
 const dx=wind23.pushVx*dt;
 if(Math.abs(dx)>.01)windPushPlayer23(dx);
 wind23.frontWind+=(front-wind23.frontWind)*(1-Math.exp(-dt*8));
 wind23.frontOffset+=wind23.frontWind*dt*1.6;
}
// ---------- 风的可视化：飞尘线、碎叶、燕子 ----------
function windInitFx23(){wind23.dust=[];wind23.swallows=[];for(let i=0;i<7;i++)wind23.swallows.push({cx:600+i*80+(i>3?2600:0),cy:300+i*20,r:60+i*12,ph:i*1.3,sp:1.2+i*.15,x:0,y:0})}
function windFxTick23(dt){
 const view=W/scale,h=H/scale,D=wind23.dust;
 for(const f of WIND_FIELDS23){const s=Math.max(windStrength23(f),windWarn23(f)*.6);if(s<=0||f.mode==='drag')continue;
  if(f.x>cam+view+40||f.x+f.w<cam-40||f.y>camY+h+40||f.y+f.h<camY-40)continue;
  const rate=(f.w*f.h/40000)*s*(f.vy<-600?6:9);let n=rate*dt;while(n>0){if(Math.random()<n){const sp=Math.hypot(f.vx,f.vy)||1;D.push({x:f.x+Math.random()*f.w,y:f.y+Math.random()*f.h,vx:f.vx*1.6/ (f.vy<-600?2:1)+(f.vy<-600?(Math.random()-.5)*40:0),vy:f.vy<-600?-260-Math.random()*200:(Math.random()-.5)*20,life:.9+Math.random()*.6,max:1.4,leaf:Math.random()<.18})}n-=1}}
 for(const d of D){d.x+=d.vx*dt;d.y+=d.vy*dt;d.life-=dt}
 wind23.dust=D.filter(d=>d.life>0).slice(-260);
 for(const s of wind23.swallows){const up=s.cx<1000;s.ph+=dt*s.sp;const r=s.r;s.x=s.cx+Math.cos(s.ph)*r*1.6;s.y=s.cy+Math.sin(s.ph*2)*r*.4-(up?((time*30+s.cx)%220):0)}
}
function windFxDraw23(){
 g.save();g.lineCap='round';
 for(const d of wind23.dust){const a=Math.min(1,d.life/.3)*Math.min(1,(d.max-d.life)/.2+.2);
  if(d.leaf){g.fillStyle='rgba(150,190,110,'+a*.9+')';g.save();g.translate(d.x,d.y);g.rotate(time*6+d.x);g.fillRect(-3,-1.5,6,3);g.restore()}
  else{g.strokeStyle='rgba(255,252,245,'+a*.55+')';g.lineWidth=1.6;g.beginPath();g.moveTo(d.x,d.y);g.lineTo(d.x-d.vx*.06,d.y-d.vy*.06);g.stroke()}}
 g.strokeStyle='#24324a';g.lineWidth=2;
 for(const s of wind23.swallows){const f=Math.sin(time*14+s.ph)*5;g.beginPath();g.moveTo(s.x-9,s.y-2+f*.3);g.quadraticCurveTo(s.x-4,s.y-4-f,s.x,s.y);g.quadraticCurveTo(s.x+4,s.y-4-f,s.x+9,s.y-2+f*.3);g.stroke()}
 g.restore();
}
// ---------- 风帆 ----------
function windSailDraw23(k){
 const S=WIND_SAILS23[k],on=windFlag23(k),a=(wind23.sails[k]??(on?1:0));if(!wVisible(S.x-120,S.x+120,S.y-220,S.y+10))return;
 g.save();g.fillStyle='#4a3428';g.fillRect(S.x-5,S.y-190,10,190);g.fillRect(S.x-30,S.y-12,60,12);
 const ang=-.6+a*1.2,w=k==='s2'?130:90,hgt=k==='s2'?150:110;
 g.translate(S.x,S.y-180);g.scale(Math.cos(ang),1);
 g.fillStyle=k==='s2'?'#f0e2c4':'#e8d6b8';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(w*.7,hgt*.3+Math.sin(time*3)*6,w,hgt*.1);g.lineTo(w*.9,hgt);g.quadraticCurveTo(w*.5,hgt*.8,0,hgt);g.closePath();g.fill();
 g.strokeStyle='#8a6a4a';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.moveTo(0,hgt*i/4);g.lineTo(w*.95,hgt*.1+hgt*.9*i/4);g.stroke()}
 g.restore();
 g.save();g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='rgba(30,30,40,.75)';g.fillRect(S.x-48,S.y-232,96,20);g.fillStyle='#fff0d8';g.fillText(on?'风已转向':'可以转动',S.x,S.y-217);g.restore();
}
// ---------- 旧货梯（断街缺口里升降，连通崖腹） ----------
function windLiftTick23(dt){
 const L=wind23.lift,b=platforms.find(b=>b.lift23);if(!b)return;const p=player;
 const riding=p.on&&Math.abs(p.y+p.h-b.y)<4&&p.x+p.w>b.x&&p.x<b.x+b.w;
 if(L.wait>0){L.wait-=dt;if(L.wait<=0){L.dir=b.y>1000?-1:1}}
 else{const ny=b.y+L.dir*400*dt;const to=L.dir<0?610:1640;const done=L.dir<0?ny<=to:ny>=to;const y2=done?to:ny;if(riding)p.y+=y2-b.y;b.y=y2;if(done){L.wait=b.y<700?4:2.5;L.dir=0}}
}
// ---------- 居民 ----------
function windNpcs23(){
  return {laundry:{x:wind23.npcL,y:windFlag23('ride')?150:610,face:wind23.npcFace,name:'收衣服的人'},post:{x:2985,y:610,face:1,name:'邮差'}};
}
function windNpcDraw23(n,kind){
 if(!wVisible(n.x-40,n.x+40,n.y-90,n.y+5))return;
  const bob=Math.sin(time*2.2)*1.5,x=n.x,y=n.y;g.save();
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,y,18,4,0,0,7);g.fill();
 if(kind==='laundry'){
   const basketX=x+8-20*wind23.npcBasket;
  g.fillStyle='#8a4a3a';g.beginPath();g.moveTo(x-14,y);g.lineTo(x-11,y-34+bob);g.lineTo(x+11,y-34+bob);g.lineTo(x+14,y);g.closePath();g.fill();
  g.fillStyle='#e9e0cc';g.fillRect(x-10,y-30+bob,20,22);
  g.fillStyle='#f6e6d6';g.beginPath();g.arc(x,y-44+bob,11,0,7);g.fill();g.fillStyle='#2a2028';g.beginPath();g.arc(x,y-48+bob,11,Math.PI,0);g.fill();g.beginPath();g.arc(x+8,y-54+bob,5,0,7);g.fill();
  g.fillStyle='#2a2028';g.fillRect(x-4,y-45+bob,2,2);g.fillRect(x+3,y-45+bob,2,2);
  // 篮子 + 衣物：起风时抱紧
   g.fillStyle='#b08a5a';g.fillRect(basketX,y-26+bob,18,12);g.fillStyle='#f2d27a';g.fillRect(basketX+2,y-30+bob,14,5);
 }else{
  g.fillStyle='#3e6a5a';g.beginPath();g.moveTo(x-13,y);g.lineTo(x-11,y-34+bob);g.lineTo(x+11,y-34+bob);g.lineTo(x+13,y);g.closePath();g.fill();
  g.fillStyle='#f6e6d6';g.beginPath();g.arc(x,y-44+bob,11,0,7);g.fill();
  g.fillStyle='#2e5a4a';g.fillRect(x-12,y-56+bob,24,7);g.fillRect(x-4,y-50+bob,16,3);
  g.fillStyle='#2a2028';g.fillRect(x+2,y-45+bob,2,2);g.fillRect(x+7,y-45+bob,2,2);
  g.fillStyle='#8a5a3a';g.fillRect(x-16,y-30+bob,12,16);g.strokeStyle='#5a3a26';g.lineWidth=2;g.beginPath();g.moveTo(x-10,y-30+bob);g.lineTo(x+8,y-34+bob);g.stroke();
 }
 g.font='bold 11px system-ui';g.textAlign='center';
 const tw=g.measureText(n.name).width+12;
 g.fillStyle='rgba(16,24,38,.66)';g.beginPath();g.roundRect?g.roundRect(x-tw/2,y-77+bob,tw,16,7):g.rect(x-tw/2,y-77+bob,tw,16);g.fill();
 g.fillStyle='rgba(255,248,235,.96)';g.fillText(n.name,x,y-65+bob);
 g.restore();
}
// ---------- 互动 ----------
const WIND_TALK23={
 laundry:['风一来就往檐下躲。看见旗子直了没？那就是要来了。','等它停一停再走。这条街的人，都是这么过的。'],
 laundryAfter:['索道又能坐了！','我得赶早班车，把晒好的被单送去对岸。'],
 post1:['从山里出来的？那就是炉城的火又着了。','（他往对岸望了一眼）那根牵引索断了好些年，风一大就往塔上敲，当、当的。','信都送不过去。你要是往那边去，替我看看塔站。'],
 post2:['过桥有两条走法。','下面的背风街慢，但处处能躲风；屋脊上快，就是摔下来疼。','两条路最后都到断桥头。桥头塔上有面大风帆，转过来，风就往对岸吹。'],
 postAfter:['车来了！今天的信总算寄得出去。','……还有一封，地址写的是「崖下第三户」，每回都退回来。','我把它放进篮子，顺着绳子吊下去好几回了。'],
 postWindow:['崖下那扇窗亮了？','那封信……总算送到了。']
};
function windTargets23(){
 const p=player,cx=p.x+p.w/2,feet=p.y+p.h,T=[],N=windNpcs23(),near=(x,y,r=60)=>Math.abs(cx-x)<r&&Math.abs(feet-y)<60;
 if(near(N.laundry.x,N.laundry.y))T.push({k:'laundry',label:'和收衣服的人说话'});
 if(near(N.post.x,N.post.y))T.push({k:'post',label:'和邮差说话'});
 for(const k in WIND_SAILS23){const S=WIND_SAILS23[k];if(near(S.x,S.y,70)&&!windFlag23(k))T.push({k:'sail',id:k,label:'转动'+S.name})}
 if(!windFlag23('rope')&&!wind23.winchSeq85&&windFlag23('grille')&&near(8700,610,70))T.push({k:'winch',label:'接上跨崖牵引索'});
 if(windFlag23('rope')&&!wind23.ride&&!windFlag23('rideDone')&&Math.abs(wind23.carX-8900)<5&&near(8900,200,90))T.push({k:'board',label:'上车 · 回镇口'});
 if(near(2740,1650,60)&&!windFlag23('letter'))T.push({k:'basket',label:'看看卡住的篮子'});
 if(near(3450,1650,70)&&!windFlag23('window'))T.push({k:'window',label:windFlag23('letter')?'把信递进窗口':'敲敲紧闭的窗'});
 return T;
}
function windInteract23(){
 if(!playing||level!==3||!wind23||tutorialOpen455)return;
 const t=windTargets23()[0];if(!t)return;
 if(t.k==='laundry'){
  const N=windNpcs23();
  if(windFlag23('ride'))openBubble81(N.laundry.x,N.laundry.y-68,'收衣服的人','索道又能坐了！得赶早班车把晒好的被单送去对岸。',4.2);
  else openDialogue18('收衣服的人',WIND_TALK23.laundry);
 }
 if(t.k==='post'){const met=windFlag23('metPost'),N=windNpcs23();
  if(windFlag23('window'))openBubble81(N.post.x,N.post.y-68,'邮差','崖下那扇窗亮了……那封信总算送到了，谢谢你。',4.2);
  else openDialogue18('邮差',windFlag23('ride')?WIND_TALK23.postAfter:met?WIND_TALK23.post2:WIND_TALK23.post1);
  if(!met)windSet23('metPost');
 }
 if(t.k==='sail'){windSet23(t.id);wind23.sails[t.id]=0;burst(WIND_SAILS23[t.id].x,WIND_SAILS23[t.id].y-120,'#fff0d8',24);tone(392,.4,'triangle',.04);
  windSay23(t.id==='s1'?'风帆兜住了逆风 · 气流改成往上吹，借它上墙':'桥头大风帆转向了 · 风朝对岸吹，跳进去',3.6)}
 if(t.k==='winch'&&!wind23.winchSeq85){
  // 预览85：2.4 秒真实绞盘挂钩→卷筒轰鸣→峡谷钢索拉紧→发车演出！
  wind23.winchSeq85={t:0,stage:0};
  burst(8690,566,'#ffe2a8',18);shake=Math.max(shake,3.5);
  if(typeof g30Voice==='function'){g30Noise(0,.35,.04,520,.8,'bandpass');g30Voice(220,0,.3,.024,[1,2.2],[1,.3],.005,'triangle');}
  else tone(260,.3,'triangle',.04);
  windSay23('挂上铁钩 · 绞盘齿轮开始咬合拉紧牵引索……',2.3);
 }
 if(t.k==='board'){wind23.ride={x:8900,v:0};windSay23('坐稳了 —— 回镇口',3);tone(523,.3,'sine',.04)}
 if(t.k==='basket'){windSet23('letter');openDialogue18('旧信 · 崖下第三户',['篮子卡在崖下的乱石里，绳子一直通到上面的邮亭。','里面有一封信，信封磨得发白：寄往 崖下第三户。','你把信小心收好。'],{skin:'parchment'})}
 if(t.k==='window'){
  // 预览87：立体有灵魂的多选项送信互动——嘴硬心软、怕风又爱偷看旧信的退隐调琴师「窗后人 · 阿默」！
  const openChoice=(speaker,lines,leftLbl,rightLbl,onLeft,onRight)=>{
   openDialogue18(speaker,lines);
   if(typeof skipDialogue18!=='undefined'&&typeof nextDialogue18!=='undefined'){
    skipDialogue18.hidden=false;skipDialogue18.textContent=leftLbl;nextDialogue18.textContent=rightLbl;
    const prevNext=nextDialogue18.onclick,prevSkip=skipDialogue18.onclick;
    const restore=()=>{nextDialogue18.onclick=prevNext;skipDialogue18.onclick=prevSkip;};
    if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=restore;
    skipDialogue18.onclick=()=>{restore();if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=null;closeDialogue18();setTimeout(onLeft,130);};
    nextDialogue18.onclick=()=>{restore();if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=null;closeDialogue18();setTimeout(onRight,130);};
    if(typeof dlgSyncChoices81==='function')dlgSyncChoices81();
   }
  };
  const deliverFinish=(teased)=>{
   windSet23('window');windSet23('aqueductOpen87');
   platforms=platforms.filter(b=>!b.hatch23&&!b.aqueductGate87);
   windStairs23();burst(3450,1540,'#ffd99a',40);burst(3790,1560,'#8ef5e4',28);
   if(typeof g30Voice==='function')[523.3,659.3,784,1046.5].forEach((f,k)=>g30Voice(f,k*.08,.7,.015,[1,2],[1,.25]));
   else tone(587,.6,'sine',.04);
   openDialogue18('窗后人 · 阿默',teased
    ?['（窗缝咔哒一响，一只沾着松香的手飞快把信抢了进去）哼……果然是那老糊涂歪歪扭扭的字！','“崖下风大，替你留了一壶热麦茶”……嘁，七年了还是这套词。','听着，小皮猴！我把右边回邮亭的木梯和东边「古风道石拱门」的铜栓都替你拉开了！','顺着东边古风道往里走，藏着我年轻时调过音的「七管风弦圣坛」——看你老被风吹得东倒西歪，去借一阵扶摇直上的清风吧！']
    :['（窗后安静了两秒，随后传来木栓哗啦松开的声音）……这是邮差老头的字。','七年没见活人走这条崖底路了，我差点以为整座镇子都忘了这扇窗。','谢了，小旅人。右边回邮亭的楼梯我替你放下了，东边「古风道」的石拱门我也顺手拉开了栓。','里面深处藏着我年轻时调过音的「崖底风弦圣坛」——去共鸣它，能习得借风扶摇升空的星技，记得去试试看！']);
  };
  if(!windFlag23('letter')){
   openChoice('窗后人 · 阿默',
    ['（窗板后传来警惕的压低嗓音）……谁在外面敲窗？！要是上面派来收风税的，我可再把窗栓钉三根铁钉！'],
    '假装风税官逗逗他','老实说：只是路过旅人',
    ()=>openDialogue18('窗后人 · 阿默',['我就知道！！我这七年连窗帘都没拉开过半寸，一缕晴檐镇的风都没蹭过，凭什么交税！','快走快走，别踩坏我门槛！……除非你手里正好有谁托人捎给我的信，不然免谈！']),
    ()=>openDialogue18('窗后人 · 阿默',['路过的旅人？这崖底下七年没听见脚步声了……','你要是回上面看见旧邮亭那个老糊涂，千万别说我还住在这儿。对了——他要是问起卡在石头里的旧信篮，也别替他多管闲事！'])
   );
   return;
  }
  openChoice('窗后人 · 阿默',
   ['（木窗缝微微挑开一条小口，两只警觉的眼睛眨了眨）又是你？手里攥着张泛黄白纸干嘛……不会是催债单吧？'],
   '故意逗他：猜对了才给你','递上邮差七年前的旧信',
   ()=>deliverFinish(true),
   ()=>deliverFinish(false)
  );
 }
 if(t.k==='door')openBubble81(3520,520,'钟塔','塔门锁着，门缝里传来很低的钟声——索道修好那天才会敲响。',4.2);
 windUi23();
}
function windStairs23(){if(platforms.some(b=>b.stair23))return;for(let i=0;i<9;i++)platforms.push({x:3702,y:1545-i*105,w:56,h:14,kind:'eave',w23:1,stair23:1,specialShortcut08:true})}
function windTowerStairs23(){if(platforms.some(b=>b.tower23))return;
 [[3300,40],[3420,-70],[3300,-180],[3420,-290],[3300,-400]].forEach(([x,y])=>platforms.push({x,y,w:110,h:16,kind:'eave',w23:1,tower23:1,specialShortcut08:true}));
 platforms.push({x:3260,y:-520,w:500,h:24,kind:'dock',w23:1,tower23:1,arena23:1,specialShortcut08:true},{x:3160,y:-650,w:90,h:16,kind:'eave',w23:1,tower23:1,specialShortcut08:true},{x:3770,y:-650,w:90,h:16,kind:'eave',w23:1,tower23:1,specialShortcut08:true});
}
function windUi23(){
 if(!windAction23El)return;const t=level===3&&playing&&!tutorialOpen455&&!wind23?.ride?windTargets23()[0]:null;
 windAction23El.classList.toggle('hide',!t);
 if(t){
  const key='R|'+t.label;
  if(windAction23El.dataset.key83!==key){
   windAction23El.dataset.key83=key;
   windAction23El.innerHTML='<kbd class="wa83-key">R</kbd><span>'+t.label+'</span>';
  }
 }
}
UIManager.game(e=>{
 if(playing&&level===3&&!portraitPaused&&!window.stardustSettingsPaused&&!tutorialOpen455&&e.code==='KeyR'){
  if(!e.repeat)windInteract23();return true;
 }
});
// ---------- 索道：车开过来、坐车回程 ----------
function windRopeTick23(dt){
 const p=player;
 if(wind23.carGo&&!wind23.ride){wind23.carX=Math.min(8900,wind23.carX+dt*900);if(wind23.carX>=8900){wind23.carGo=0;windSay23('索道车到站了 · 上车回镇口',3)}}
 const R=wind23.ride;if(!R)return;
 R.v=Math.min(430,R.v+dt*160);R.x-=R.v*dt;
 if(R.x<5200&&!R.hint){R.hint=1;windSay23('从这么高往下看，整条长街都在脚下。',3.4)}
 if(R.x<3900&&!R.hint2){R.hint2=1;windSay23('邮亭边那根篮子绳一直垂进云里……云下面，好像有一盏灯。',4.2)}
 if(R.x<=3330){R.x=3330;wind23.ride=null;wind23.carX=3330;windSet23('ride');windSet23('rideDone');windTowerStairs23();
  p.x=3300;p.y=150-p.h;p.vx=0;p.vy=0;p.on=true;
  setTimeout(()=>{windSay23('钟塔里的钟响了 · 塔顶有什么东西被惊醒了',4);tone(196,1.2,'sine',.06);setTimeout(()=>tone(196,1.2,'sine',.05),900)},800);return}
 const cy=windCableY23(R.x);p.x=R.x-14;p.y=cy+84-p.h;p.vx=0;p.vy=0;p.on=true;p.inv=Math.max(p.inv,.2);
}
// 修好之后：信袋沿索道往对岸滑
function windMailDraw23(){if(!windFlag23('ride'))return;for(let i=0;i<3;i++){const t=((time*.04+i/3)%1),x=3330+(8900-3330)*t,y=windCableY23(x);if(!wVisible(x-20,x+20,y-10,y+40))continue;g.fillStyle='#8a6a4a';g.fillRect(x-1,y,2,12);g.fillStyle='#e8d6a8';g.fillRect(x-9,y+12,18,14);g.fillStyle='#b5403a';g.fillRect(x-2,y+16,4,4)}}
// ---------- 格栅：冲刺撞开 ----------
function windGrilleTick23(){
 const b=platforms.find(b=>b.grille23);if(!b)return;const p=player;
 const near=p.x+p.w>b.x-30&&p.x<b.x+b.w+30&&p.y+p.h>b.y&&p.y<b.y+b.h;
 if(near&&p.dash>0){platforms=platforms.filter(q=>q!==b);windSet23('grille');burst(b.x+13,b.y+100,'#ffb070',40);shake=Math.max(shake,8);tone(160,.4,'sawtooth',.05);windSay23('星焰冲刺撞开了检修格栅 · 里面是牵引绞盘',3.4)}
 else if(near&&!wind23.grilleHint){wind23.grilleHint=1;windSay23('检修格栅锈死了 · 用星焰冲刺（冲刺键）撞开它',3.6)}
}
// ---------- 低头看：站在篮子绳的缺口边，镜头往下探，看见崖下的灯 ----------
function windPeekTick23(dt){
 const p=player,cx=p.x+p.w/2,at=p.on&&Math.abs(p.y+p.h-610)<4&&((cx>2650&&cx<2705)||(cx>2775&&cx<2830))&&!windFlag23('window');
 wind23.peekT=at?(wind23.peekT||0)+dt:0;
 const want=wind23.peekT>.8?1:0;wind23.peek+=(want-wind23.peek)*Math.min(1,dt*2);
 if(wind23.peekT>.8&&!wind23.peekHint){wind23.peekHint=1;windSay23('篮子的绳子一直垂到崖下……那儿有一盏灯。跳下去，回风会接住你。',4.6)}
}
// ---------- 每帧 ----------
function windTick23(dt){
 if(level!==3||!wind23)return;
 wind23.t+=dt;
 for(const k in WIND_SAILS23){const tgt=windFlag23(k)?1:0;wind23.sails[k]=(wind23.sails[k]??tgt)+(tgt-(wind23.sails[k]??tgt))*Math.min(1,dt*2.5)}
 windForces23(dt);windLiftTick23(dt);windRopeTick23(dt);windGrilleTick23();windPeekTick23(dt);windFxTick23(dt);
  const gust=windStrength23(WIND_FIELDS23[1])>0;
  const after=windFlag23('ride');
  if(after){wind23.npcL=3300;wind23.npcFace=1}
  else{
   const target=gust||windWarn23(WIND_FIELDS23[1])>0?1790:1690;
   const dx=target-wind23.npcL;
   if(dx!==0){wind23.npcFace=Math.sign(dx);wind23.npcL+=wind23.npcFace*Math.min(Math.abs(dx),65*dt)}
  }
  wind23.npcBasket+=(Number(gust&&!after)-wind23.npcBasket)*(1-Math.exp(-8*dt));
 windSafeTick23(dt);windLampTick23();
  if(after)windTowerStairs23();
 if(windFlag23('window'))windStairs23();
 if(typeof windKiteTick23==='function')windKiteTick23(dt);
 // 换区提示
 const p=player,x=p.x,feet=p.y+p.h;const row=wind23.inRoom!=null?WIND_ROOMS31[wind23.inRoom].name:wind23.zip?'滑索':lowerView?(x>=3780?'古风道 · 钟脉长廊':'崖腹 · 旧索道人家'):x<560?'出山口 · 断轨隧道':x<900?'出山口':x<2200?'晴檐镇 · 集市':x<3760?'晴檐镇 · 邮亭广场':x<7000?(feet<365?'云脊天桥 · 彩鸢云栈':'风帆街 · 纸鸢巷'):x<8050?'断桥':x<9700?'对岸塔站':x<12400?'风铃集市':x<14900?'风车坡':x<17700?'观风台 · 大风车':'观风台 · 星镜云崖';
 if(row!==wind23.row){const first=!wind23.row;wind23.row=row;if(!first)windSay23('☁ '+row,2.2)}
 if(moonDeathCheck23())return;
 windUi23();
}
function moonDeathCheck23(){if(player.hp<=0){windRespawn23();return true}return false}
function windWorld23(){
 if(level!==3||!wind23)return;
 windLamps23();for(const k in WIND_SAILS23)windSailDraw23(k);
 const N=windNpcs23();windNpcDraw23(N.laundry,'laundry');windNpcDraw23(N.post,'post');
 // 崖下编织信篮 + 木绞桩绳索
 if(wVisible(2700,2790,560,1700)){const sw=Math.sin(time*1.3)*6,bx=2742+sw,by=windFlag23('letter')?1600:1640;
  g.save();g.strokeStyle='#8a7a5a';g.lineWidth=2;g.beginPath();g.moveTo(2740,594);g.lineTo(bx,by);g.stroke();
  if(!windFlag23('letter')){g.fillStyle='#a67d4e';g.fillRect(bx-16,by-8,32,20);g.fillStyle='#785634';g.fillRect(bx-17,by-10,34,4);g.fillRect(bx-14,by+1,28,2);
   g.fillStyle='#f4ecd8';g.fillRect(bx-9,by-14,16,8);g.fillStyle='#c4493b';g.fillRect(bx-3,by-12,4,4)}
  g.fillStyle='#5c4230';g.fillRect(2730,590,20,20);g.fillStyle='#7c5b43';g.fillRect(2726,588,28,6);g.fillStyle='#d8aa58';g.beginPath();g.arc(2740,593,3.5,0,7);g.fill();g.restore()}
 // 崖下灯的光（从上面看下去也能看到）
 if(wVisible(2200,2400,1500,1700)){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.4+.2*Math.sin(time*2);g.drawImage(sc22GlowGold,2240,1480,140,140);g.restore()}
 windMailDraw23();windFxDraw23();
 if(typeof windKiteDraw23==='function')windKiteDraw23();
}
function windFront23(view,h){
 if(level!==3||!wind23)return;
 // 云海：固定在街面下方的世界高度上
 const cloudAlpha=.96*(1-shaftEase(0,1,undergroundBlend));
 const cloud=SC23W.w_cloud_near,cloudY=820-camY;
 if(cloud.naturalWidth&&cloudY<h&&cloudAlpha>0){
  const ratio=SC23W_R.w_cloud_near,step=cloud.naturalWidth/ratio,cloudH=cloud.naturalHeight/ratio;
  const off=((cam+time*10)%step+step)%step;
  g.save();g.globalAlpha=cloudAlpha;
  for(let x=-off;x<view;x+=step)g.drawImage(cloud,x,cloudY,step,cloudH);
  if(cloudY+cloudH<h){g.fillStyle='#e8f2fb';g.fillRect(0,cloudY+cloudH-1,view,h-cloudY-cloudH+1)}
  g.restore();
 }
 // 起风时整屏一层细白流线
 if(wind23.inRoom!=null||wind23.ride||wind23.zip)return;
 const s=Math.min(1,Math.abs(wind23.frontWind)/340);
 if(s<=.05)return;
 const dir=Math.sign(wind23.frontWind);
 g.save();g.globalAlpha=(s-.05)*.18;g.strokeStyle='#fffaf0';g.lineWidth=1;
 for(let i=0;i<18;i++){
  const y=(i*53+time*40)%h,span=view+180,x=((i*137+wind23.frontOffset)%span+span)%span-90;
  g.beginPath();g.moveTo(x,y);g.lineTo(x-dir*90,y);g.stroke();
 }
 g.restore();
}

