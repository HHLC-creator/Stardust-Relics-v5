// ===== 预览32 · 第四章扩建：风铃集市 · 风车坡 · 观风台 · 能进去的房子 =====
// 地图从 9600 扩到 19200（比第三章的 14400 还大）。故事线：对岸的绞盘没有动力 →
// 往东穿过风铃集市、爬上风车坡 → 在磨坊宿舍拿到刹车钥匙 → 观风台松开大风车 →
// 顺着滑索回到对岸 → 接上牵引索 → 坐索道回镇口打首领。
// 房子：带门牌的门都能进去（R），屋里有人、有家具、有箱子；风筝铺有一条支线，奖励心之碎片。
const WIND_FY31=3600; // 室内地板高度（远在云海下方的独立空间）
const WIND_ROOMS31=[
 {name:'面包房',sign:'面 包',x0:1200,music:'post',kind:'bakery',npc:{name:'面包师',col:'#e9e0cc',hat:'chef'},chest:{ore:15}},
 {name:'风筝铺',sign:'风 筝',x0:2700,music:'street',kind:'kite',npc:{name:'风筝匠',col:'#c9483e',hat:'cap'}},
 {name:'钟表铺',sign:'钟 表',x0:4200,music:'post',kind:'clock',npc:{name:'老钟表匠',col:'#3a4a6a',hat:'glass'},chest:{ore:20}},
 {name:'磨坊宿舍',sign:'磨 坊',x0:5700,music:'belly',kind:'mill',npc:{name:'磨坊工',col:'#6a5a3a',hat:'scarf'}},
 {name:'灯匠的家',sign:'灯 匠',x0:7200,music:'belly',kind:'lamp',npc:{name:'退休的灯匠',col:'#7a3a32',hat:'none'},chest:{ore:20}}
];
const WIND_TALK31={
 '面包师':['早啊！风大的日子面包发得最好——面团也想往天上飞。','往东是风车坡。坡顶那架大风车停了好些天了，磨坊的人急得团团转。','箱子里是我攒的星铁，打铁铺不收面包，你拿去吧。'],
 '风筝匠':['前几天一阵怪风，把我挂在外面晾的三只风筝全刮跑了。','一只挂在背风街的屋顶上，一只缠在断桥的残塔上，还有一只……好像落在风车坡那边。','要是你能帮我找回来，我把压箱底的宝贝送你。'],
 '风筝匠·完成':['都找回来了！你看这只的尾巴，还系着我小时候编的结。','这是我在崖下捡到的，一块会发光的心形碎片。比起我，你更用得上它。'],
 '风筝匠·之后':['风再大，线在手里就不怕。'],
 '老钟表匠':['钟塔上那口钟，是我年轻时候装上去的。','后来来了一只大鸟，把钟当成了自己的东西。它听见钟声就会发疯似的扑下来。','要是你上塔……记住，它落在栏杆上喘气的时候，就是机会。'],
 '磨坊工':['大风车的刹车卡死了，刹车钥匙一直在我这儿，可我腿脚不好，爬不上观风台。','钥匙给你。风车一转起来，对岸的绞盘就有劲了。','风车旁边有一条滑索，能直接滑回对岸——别往下看就行。'],
 '磨坊工·之后':['听见了吗？磨盘又在唱歌了。'],
 '退休的灯匠':['这条街上的灯笼，一大半是我扎的。','灯笼不怕风，怕的是没人点。你一路点过来的那些，我在窗口都看见了。','箱子里有些星铁，给打铁的换几颗钉子吧。']
};
// 新房子（集市在地面 610；磨坊宿舍立在风车坡第一层台地 480）
WIND_HOUSES23.push(
 {x:9760,w:300,top:330,s:0,lantern:1,room:0},{x:10220,w:320,top:300,s:1,banner:1,room:1},{x:10700,w:240,top:360,s:2},
 {x:11120,w:280,top:260,s:3,lantern:1,tall:1},{x:11640,w:300,top:320,s:0,banner:1,room:2},{x:12560,w:260,top:360,s:1,lantern:1},
 {x:13520,w:300,top:200,s:2,base:480,room:3}
);
{const h=WIND_HOUSES23.find(h=>h.x===4250);if(h)h.room=4}
WIND_BUNTING24.push([9760,10540,300],[11120,11940,280],[15000,16300,150],[17000,18800,150]);WIND_MILLS24.push([10380,300],[11260,260],[13670,200],[15400,220],[17400,220],[18200,220]);
WIND_AWN23.push([9940,490,120],[10580,480,110],[10990,470,120],[11460,490,130],[12000,480,140],[12880,470,130]);
WIND_LAMPS23.push({id:'l6',x:9690,y:610,name:'风铃集市'},{id:'l7',x:13360,y:480,name:'风车坡'},{id:'l8',x:15900,y:220,name:'观风台'});
WIND_STARS23.push(
 [9860,290],[10380,260],[10840,320],[11260,220],[11500,430],[11790,280],[12050,430],[12380,420],[12700,320],[12940,420],
 [13260,500],[13700,160],[14000,370],[14420,300],[14700,250],[14860,230],[15200,160],[15600,170],[16000,170],[16420,20],[16820,-80],[16600,-200],[17300,170],[17800,170],[18300,170],[18750,170],
 [1700,3550],[3200,3550],[4700,3550],[6200,3550],[7700,3550]
);
const WIND_KITES31=[{id:'kA',x:2150,y:262},{id:'kB',x:7735,y:286},{id:'kC',x:14520,y:300}];
if(typeof SHARDS30!=='undefined')SHARDS30.push({id:'w4',ch:3,kind:'cond',hint:'帮风筝铺找回三只断线风筝',test:()=>windFlag23('kiteDone')});
const WIND_MILL31={x:16630,base:220,hub:-330,r:250};
function windEastLayout31(){
 const P=[],add=(x,y,w,h,kind,extra={})=>P.push({x,y,w,h,kind,w23:1,...extra});
 add(9600,610,2700,140,'street');                         // 风铃集市
 add(12460,610,840,140,'street');                         // 渠桥东
 add(12290,560,70,14,'ledge',{specialShortcut08:true});    // 渠上的踏石
 add(13300,480,800,270,'street');add(13180,545,110,16,'eave',{specialShortcut08:true});
 add(14100,350,800,400,'street');add(13980,415,110,16,'eave',{specialShortcut08:true});
 add(14900,220,2800,530,'street');add(14780,285,110,16,'eave',{specialShortcut08:true});
 add(17700,220,1500,24,'dock',{specialShortcut08:true});   // 观风台栈道
 add(17700,244,1500,500,'wall');
 // 坡上的高台与风车塔周围的架子
 add(14400,250,140,16,'ledge',{specialShortcut08:true});add(15150,190,120,16,'ledge',{specialShortcut08:true});
 add(16360,90,130,16,'ledge',{specialShortcut08:true});add(16760,-10,130,16,'ledge',{specialShortcut08:true});add(16540,-130,150,16,'ledge',{specialShortcut08:true});
 // 室内
 for(const R of WIND_ROOMS31){const x0=R.x0;
  add(x0,WIND_FY31,1000,140,'roomfloor',{room31:1});add(x0-40,WIND_FY31-460,40,600,'roomwall',{room31:1});add(x0+1000,WIND_FY31-460,40,600,'roomwall',{room31:1});add(x0,WIND_FY31-480,1000,40,'roomwall',{room31:1});
  add(x0+330,WIND_FY31-110,170,14,'shelf',{specialShortcut08:true,room31:1});add(x0+560,WIND_FY31-210,140,14,'shelf',{specialShortcut08:true,room31:1})}
 return P;
}
const WIND_GLASS31=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,214,150,.85)');gr.addColorStop(1,'rgba(255,170,90,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return c})();

/* ---------- 进出房门 ---------- */
const windFade31=document.createElement('div');windFade31.id='windFade31';
windFade31.style.cssText='position:fixed;inset:0;background:#0a0806;opacity:0;pointer-events:none;transition:opacity .24s ease;z-index:40';document.body.appendChild(windFade31);
let windDoorBusy31=false;
function windDoorSfx31(open){if(typeof g30Voice!=='function')return;g30Noise(0,.22,.03,open?700:500,.8,'lowpass');g30Voice(open?196:174.6,0,.25,.03,[1,2.3],[1,.3],.004,'triangle');if(open)g30Voice(1318.5,.12,.6,.006,[1],[1])}
function windEnterRoom31(i,from){if(windDoorBusy31)return;windDoorBusy31=true;windDoorSfx31(true);windFade31.style.opacity='1';
 setTimeout(()=>{const R=WIND_ROOMS31[i],p=player;wind23.inRoom=i;wind23.roomFrom=from;p.x=R.x0+110;p.y=WIND_FY31-p.h;p.vx=0;p.vy=0;p.on=true;
  cam=Math.max(0,R.x0+500-W/scale/2);camY=windCamTarget23(p);windSay23('🚪 '+R.name,1.8);windFade31.style.opacity='0';setTimeout(()=>windDoorBusy31=false,240)},260)}
function windLeaveRoom31(){if(windDoorBusy31)return;windDoorBusy31=true;windDoorSfx31(false);windFade31.style.opacity='1';
 setTimeout(()=>{const p=player,f=wind23.roomFrom;wind23.inRoom=null;p.x=f.x-p.w/2;p.y=f.y-p.h;p.vx=0;p.vy=0;p.on=true;camY=windCamTarget23(p);cam=Math.max(0,Math.min(WORLD-W/scale,p.x-W/scale*.4));
  windFade31.style.opacity='0';setTimeout(()=>windDoorBusy31=false,240)},260)}
function windRoomAt31(){return wind23&&wind23.inRoom!=null?WIND_ROOMS31[wind23.inRoom]:null}

/* ---------- 初始化 ---------- */
{const wi=windInit23;windInit23=function(){
 wi();if(!wind23)return;
 WORLD=19200;wind23.inRoom=null;wind23.zip=null;wind23.millSpin=windFlag23('mill')?1:0;
 platforms.push(...windEastLayout31());
 const mob=(x,type,hp,l,r,y)=>({x,y,l,r,v:type==='wisp'?61:56,vel:0,turn:0,hp,flash:0,alive:true,type,baseY:y,cool:1.2+(x%5)*.2});
 enemies.push(mob(10500,'slime',2,10300,10800,577),mob(11900,'slime',2,11700,12200,577),mob(11300,'wisp',2,11100,11500,300),mob(12900,'slime',2,12700,13200,577),
  mob(13800,'slime',2,13500,14050,447),mob(14500,'wisp',2,14300,14800,200),mob(15600,'slime',2,15300,16000,187),mob(16200,'archer',2,16100,16300,187),mob(17400,'wisp',2,17100,17700,60),mob(18200,'slime',2,17900,18600,187));
 cam=Math.max(0,Math.min(WORLD-W/scale,player.x-W/scale*.4));
}}
{const wm=windMobsInit24;windMobsInit24=function(){wm();const M=(...a)=>windMobs24.push(windMob24(...a));
 M('kite',10100,260);M('puff',10900,330,{drift:1});M('chime',11420,534);M('puff',12380,470,{drift:1,big:1});M('kite',12900,260);
 M('puff',13900,300,{drift:1,big:1});M('kite',14650,120);M('chime',15400,144);M('puff',16100,40,{drift:1,big:1});M('kite',16900,-40);M('chime',17900,144);M('kite',18500,40)}}

/* ---------- 镜头、云海、风、音乐：室内与滑索例外 ---------- */
{const ct=windCamTarget23;windCamTarget23=function(p){const h=H/scale;
 if(wind23&&wind23.inRoom!=null)return WIND_FY31-h*.78;
 if(wind23&&wind23.zip)return Math.max(-900,Math.min(260,p.y+p.h-h*.5));
 return ct(p)}}
{const st=windSafeTick23;windSafeTick23=function(dt){if(wind23&&(wind23.inRoom!=null||wind23.zip))return;st(dt)}}
if(typeof WIND_ZONES24!=='undefined'){const last=WIND_ZONES24[WIND_ZONES24.length-1];last[2]=9640;WIND_ZONES24.push(['street',9640,12400],['bridge',12400,15000],['dawn',15000,1e9])}
{const mk=windMusicKey24;windMusicKey24=function(){const R=windRoomAt31();if(R&&!(wind23.kite&&wind23.kite.st!=='down'))return R.music;return mk()}}
{const ge=windEnv23;windEnv23=function(view,h){if(windRoomAt31()){const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1c120c');gr.addColorStop(1,'#0e0906');g.fillStyle=gr;g.fillRect(0,0,view,h);return}ge(view,h)}}
{const gb=windBackdrop23;windBackdrop23=function(){const R=windRoomAt31();if(R){windRoomDraw31(R,wind23.inRoom);return}gb()}}

/* ---------- 互动目标 ---------- */
function windDoorOf31(hh){const base=hh.base||610;return {x:hh.x+hh.w/2,y:base}}
{const wtg=windTargets23;windTargets23=function(){
 let T=wtg();const p=player,cx=p.x+p.w/2,feet=p.y+p.h,near=(x,y,r=46)=>Math.abs(cx-x)<r&&Math.abs(feet-y)<40,R=windRoomAt31();
 if(R){T=[];const i=wind23.inRoom;
  if(near(R.x0+110,WIND_FY31,60))T.push({k:'exit31',label:'出门'});
  if(near(R.x0+640,WIND_FY31,60))T.push({k:'talk31',label:'和'+R.npc.name+'说话'});
  if(R.chest&&!windFlag23('chest'+i)&&near(R.x0+880,WIND_FY31,60))T.push({k:'chest31',label:'打开箱子'});
  return T}
 for(const hh of WIND_HOUSES23){if(hh.room==null)continue;const d=windDoorOf31(hh);if(near(d.x,d.y,34))T.unshift({k:'enter31',room:hh.room,from:d,label:'进入 '+WIND_ROOMS31[hh.room].name})}
 // 对岸绞盘：大风车没转之前没有动力
 if(!windFlag23('rope')&&windFlag23('grille')&&!windFlag23('mill')&&near(8700,610,70)){T=T.filter(t=>t.k!=='winch');T.unshift({k:'winchDead31',label:'看看绞盘'})}
 if(near(WIND_MILL31.x,WIND_MILL31.base,70)&&!windFlag23('mill'))T.unshift({k:'brake31',label:'松开大风车的刹车'});
 if(windFlag23('mill')&&near(18860,220,70)&&!wind23.zip)T.unshift({k:'zip31',label:'顺着滑索回对岸'});
 return T}}
{const wint=windInteract23;windInteract23=function(){
 if(!playing||level!==3||!wind23||tutorialOpen455||windDoorBusy31)return;const t=windTargets23()[0];
 if(!t||!/31$/.test(t.k))return wint();
 if(t.k==='enter31')return windEnterRoom31(t.room,t.from);
 if(t.k==='exit31')return windLeaveRoom31();
 if(t.k==='talk31'){const R=windRoomAt31(),n=R.npc.name;let lines=WIND_TALK31[n];
  if(n==='风筝匠'){const got=WIND_KITES31.filter(k=>windFlag23(k.id)).length;
   if(windFlag23('kiteDone'))lines=WIND_TALK31['风筝匠·之后'];
   else if(got===3){lines=WIND_TALK31['风筝匠·完成'];windSet23('kiteDone')}
   else{windSet23('kiteAsked');if(got)lines=['已经找回 '+got+' 只了！还差 '+(3-got)+' 只。','背风街的屋顶、断桥的残塔、风车坡——就这三处。']}}
  if(n==='磨坊工'){if(windFlag23('millKey'))lines=WIND_TALK31['磨坊工·之后'];else{windSet23('millKey');setTimeout(()=>windSay23('获得 · 大风车的刹车钥匙',3),400)}}
  openDialogue18(n,lines);return}
 if(t.k==='chest31'){const i=wind23.inRoom,R=WIND_ROOMS31[i];windSet23('chest'+i);if(typeof g30DropOre==='function')g30DropOre(R.x0+880,WIND_FY31-30,R.chest.ore);
  if(typeof g30Voice==='function'){g30Noise(0,.3,.03,600,.7,'lowpass');g30Voice(784,.1,.8,.016,[1,2],[1,.3])}windSay23('箱子里有 '+R.chest.ore+' 枚星铁',2.4);return}
 if(t.k==='winchDead31'){openDialogue18('绞盘',['绞盘锈得纹丝不动，皮带一直连到东边的坡上去。','往东看，坡顶那架大风车的叶片一动不动。','要让绞盘转起来，得先让大风车转起来。']);windSet23('millAsked');return}
 if(t.k==='brake31'){if(!windFlag23('millKey')){openDialogue18('大风车',['刹车被一把铜锁锁住了。','坡下磨坊宿舍里的人，大概有钥匙。']);return}
  windSet23('mill');wind23.millSpinT=0;windSay23('刹车松开了 · 大风车转起来了！对岸的绞盘有劲了',4.2);
  if(typeof g30Voice==='function'){g30Noise(0,1.6,.05,300,.6,'lowpass');[196,246.9,293.7,392].forEach((f,k)=>g30Voice(f,.4+k*.12,2.4,.02,[1,2,3],[1,.3,.1],.05))}
  shake=Math.max(shake,6);burst(WIND_MILL31.x,WIND_MILL31.hub,'#fff6dc',40);return}
 if(t.k==='zip31'){wind23.zip={t:0,dur:7.2};windSay23('抓紧了 —— 滑回对岸',2.6);if(typeof g30Noise==='function')g30Noise(0,7,.012,1800,.6);return}
}}

/* ---------- 每帧：风筝拾取、滑索、风车 ---------- */
function windZipPos31(t){const x0=18860,y0=150,x1=8930,y1=140,u=t;const x=x0+(x1-x0)*u,y=y0+(y1-y0)*u-Math.sin(Math.PI*u)*110;return [x,y]}
{const wt=windTick23;windTick23=function(dt){
 if(level===3&&wind23&&wind23.zip){const Z=wind23.zip,p=player;Z.t+=dt;const u=Math.min(1,(1-Math.cos(Math.min(1,Z.t/Z.dur)*Math.PI))/2);const [x,y]=windZipPos31(u);
  p.x=x-p.w/2;p.y=y+8;p.vx=-300;p.vy=0;p.on=false;p.inv=Math.max(p.inv,.2);
  if(Z.t>=Z.dur){wind23.zip=null;p.x=8930-p.w/2;p.y=200-p.h;p.vx=0;p.on=true;windSay23('到对岸塔站顶上了 · 下去接上牵引索',2.8)}
  camY=camY+(windCamTarget23(p)-camY)*Math.min(1,dt*4);
 }
 wt(dt);if(level!==3||!wind23)return;
 {const R=windRoomAt31();if(R){const v=W/scale;cam=v>=1080?R.x0+500-v/2:Math.max(R.x0-40,Math.min(R.x0+1040-v,player.x-v*.45))}}
 if(windFlag23('mill'))wind23.millSpin=Math.min(1,(wind23.millSpin||0)+dt*.25);
 const p=player,cx=p.x+p.w/2,cy=p.y+p.h/2;
 for(const k of WIND_KITES31){if(windFlag23(k.id))continue;if(Math.abs(cx-k.x)<30&&Math.abs(cy-k.y)<44){windSet23(k.id);const n=WIND_KITES31.filter(q=>windFlag23(q.id)).length;
  burst(k.x,k.y,'#ffe2a8',18);if(typeof g30Voice==='function')[1046.5,1318.5].forEach((f,i)=>g30Voice(f,i*.08,.8,.016,[1,2],[1,.25]));
  windSay23('找到断线风筝 '+n+' / 3'+(n===3?' · 回风筝铺看看':windFlag23('kiteAsked')?'':' · 风筝铺的人也许认得'),3)}}
}}

/* ---------- 绘制 ---------- */
function windKiteToy31(x,y,col,t){g.save();g.translate(x,y);g.rotate(Math.sin(t*2+x)*.15);
 g.fillStyle=col;g.beginPath();g.moveTo(0,-16);g.lineTo(11,0);g.lineTo(0,18);g.lineTo(-11,0);g.closePath();g.fill();
 g.strokeStyle='#ffffffaa';g.lineWidth=1;g.beginPath();g.moveTo(0,-16);g.lineTo(0,18);g.moveTo(-11,0);g.lineTo(11,0);g.stroke();
 g.strokeStyle='#5a4030';g.beginPath();g.moveTo(0,18);for(let i=1;i<6;i++)g.lineTo(Math.sin(t*3+i)*5,18+i*7);g.stroke();
 for(let i=1;i<4;i++){g.fillStyle=['#ffd34d','#ff6b8a','#9be3d8'][i-1];g.fillRect(Math.sin(t*3+i*1.6)*5-3,18+i*9,6,3)}g.restore()}
function windZipDraw31(){
 // 滑索
 if(wVisible(8900,19000,-100,700)){g.save();g.strokeStyle='#4a4450';g.lineWidth=2;g.beginPath();for(let u=0;u<=1.001;u+=.02){const [x,y]=windZipPos31(u);u?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  g.fillStyle='#5a4a3a';g.fillRect(18840,140,40,80);g.fillStyle='#3a2a20';g.fillRect(8995,120,14,80);
  if(wind23.zip){const p=player,cx=p.x+p.w/2,ly=p.y-8;g.fillStyle='#6a5a4a';g.fillRect(cx-9,ly-7,18,9);g.fillStyle='#d8a848';g.beginPath();g.arc(cx-5,ly-6,3,0,7);g.arc(cx+5,ly-6,3,0,7);g.fill();g.strokeStyle='#8a6a48';g.lineWidth=2;g.beginPath();g.moveTo(cx-3,ly+2);g.lineTo(cx+2,p.y+15);g.moveTo(cx+3,ly+2);g.lineTo(cx+5,p.y+15);g.stroke()}
  g.restore()}
}
function windMillDraw31(){const M=WIND_MILL31;if(!wVisible(M.x-320,M.x+320,M.hub-300,M.base+10))return;
 g.save();
 // 塔身
 g.fillStyle='#d9c8b0';g.beginPath();g.moveTo(M.x-110,M.base);g.lineTo(M.x-70,M.hub+40);g.lineTo(M.x+70,M.hub+40);g.lineTo(M.x+110,M.base);g.closePath();g.fill();
 g.fillStyle='rgba(120,80,50,.18)';g.beginPath();g.moveTo(M.x+20,M.base);g.lineTo(M.x+30,M.hub+40);g.lineTo(M.x+70,M.hub+40);g.lineTo(M.x+110,M.base);g.closePath();g.fill();
 g.fillStyle='#8a3a2a';g.beginPath();g.moveTo(M.x-90,M.hub+50);g.quadraticCurveTo(M.x,M.hub-60,M.x+90,M.hub+50);g.closePath();g.fill();
 g.fillStyle='#5a3a28';g.fillRect(M.x-24,M.base-80,48,80);g.fillStyle='#8fd0f0';g.fillRect(M.x-18,M.hub+110,36,40);g.fillRect(M.x-18,M.hub+230,36,40);
 // 刹车与锁
 if(!windFlag23('mill')){g.fillStyle='#7a5a3a';g.fillRect(M.x+60,M.base-60,10,60);g.fillStyle='#d8a848';g.beginPath();g.arc(M.x+65,M.base-66,7,0,7);g.fill()}
 // 叶片
 const ang=(wind23.millAngle31=(wind23.millAngle31||0)+(.002+(wind23.millSpin||0)*.035));
 g.translate(M.x,M.hub);g.rotate(ang);
 for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);g.fillStyle='#6a4a30';g.fillRect(-4,-M.r,8,M.r);
  g.fillStyle='rgba(250,244,228,.92)';g.fillRect(6,-M.r+10,46,M.r-60);g.strokeStyle='#8a6a48';g.lineWidth=1.5;for(let y=-M.r+10;y<-60;y+=26){g.beginPath();g.moveTo(6,y);g.lineTo(52,y);g.stroke()}g.restore()}
 g.fillStyle='#4a3020';g.beginPath();g.arc(0,0,18,0,7);g.fill();g.fillStyle='#d8a848';g.beginPath();g.arc(0,0,7,0,7);g.fill();
 g.restore();
}
function windDoorSign31(hh){const R=WIND_ROOMS31[hh.room],d=windDoorOf31(hh);if(!wVisible(d.x-60,d.x+60,d.y-170,d.y+10))return;
 g.save();
 // 门缝里漏出来的暖光 + 门牌
 g.globalCompositeOperation='lighter';g.globalAlpha=.35+.1*Math.sin(time*2+hh.x);g.drawImage(WIND_GLASS31,d.x-40,d.y-60,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 g.fillStyle='#ffcf8a';g.fillRect(d.x-22,d.y-3,44,3);
 g.fillStyle='#5a3a28';g.fillRect(d.x-34,d.y-142,68,24);g.fillStyle='#f4e2c0';g.fillRect(d.x-31,d.y-139,62,18);
 g.fillStyle='#5a3a28';g.font='bold 12px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText(R.sign,d.x,d.y-125);
 const p=player;if(Math.abs(p.x+p.w/2-d.x)<34&&Math.abs(p.y+p.h-d.y)<40){g.fillStyle='rgba(255,236,200,.9)';g.beginPath();g.moveTo(d.x,d.y-150);g.lineTo(d.x-6,d.y-160);g.lineTo(d.x+6,d.y-160);g.closePath();g.fill()}
 g.restore()}
function windNpc31(x,y,n){const bob=Math.sin(time*2+x)*1.2,blink=(time*1.3+x)%4<.12;g.save();
 g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y,18,4,0,0,7);g.fill();
 g.fillStyle=n.col;g.beginPath();g.moveTo(x-15,y);g.lineTo(x-11,y-34+bob);g.lineTo(x+11,y-34+bob);g.lineTo(x+15,y);g.closePath();g.fill();
 if(n.hat==='chef'){g.fillStyle='#fff';g.fillRect(x-9,y-30+bob,18,24)}
 g.fillStyle='#f6e2d2';g.beginPath();g.arc(x,y-45+bob,11,0,7);g.fill();
 g.fillStyle='#3a2a24';if(!blink){g.fillRect(x-5,y-46+bob,2,3);g.fillRect(x+3,y-46+bob,2,3)}else{g.fillRect(x-5,y-45+bob,3,1);g.fillRect(x+3,y-45+bob,3,1)}
 g.fillStyle='#ffbdc4';g.globalAlpha=.6;g.fillRect(x-9,y-41+bob,3,2);g.fillRect(x+6,y-41+bob,3,2);g.globalAlpha=1;
 if(n.hat==='chef'){g.fillStyle='#fff';g.beginPath();g.arc(x-5,y-58+bob,6,0,7);g.arc(x+5,y-58+bob,6,0,7);g.arc(x,y-61+bob,7,0,7);g.fill();g.fillRect(x-10,y-56+bob,20,5)}
 else if(n.hat==='cap'){g.fillStyle='#3a4a8a';g.beginPath();g.arc(x,y-50+bob,11,Math.PI,0);g.fill();g.fillRect(x,y-52+bob,15,3)}
 else if(n.hat==='glass'){g.fillStyle='#c8c8c8';g.beginPath();g.arc(x,y-52+bob,11,Math.PI,0);g.fill();g.strokeStyle='#6a5a3a';g.lineWidth=1.2;g.beginPath();g.arc(x-4,y-45+bob,3,0,7);g.arc(x+4,y-45+bob,3,0,7);g.stroke()}
 else if(n.hat==='scarf'){g.fillStyle='#8a6a3a';g.beginPath();g.arc(x,y-50+bob,11,Math.PI,0);g.fill();g.fillStyle='#c84a3a';g.fillRect(x-11,y-36+bob,22,5)}
 else{g.fillStyle='#d8d8d0';g.beginPath();g.arc(x,y-51+bob,10,Math.PI,0);g.fill()}
 g.restore()}
function windRoomDraw31(R,i){const x0=R.x0,FY=WIND_FY31;
 g.save();
 // 墙：木墙板 + 腰线 + 墙纸
 const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#3e2a1e');wg.addColorStop(1,'#5a3e2a');g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
 g.fillStyle='rgba(255,220,170,.05)';for(let x=x0;x<x0+1000;x+=36)g.fillRect(x,FY-440,16,300);
 g.fillStyle='#6a4630';g.fillRect(x0,FY-150,1000,150);g.fillStyle='#7a5238';for(let x=x0;x<x0+1000;x+=50)g.fillRect(x+2,FY-140,46,130);g.fillStyle='#8a6040';g.fillRect(x0,FY-156,1000,8);
 // 窗：外面是天
 for(const wx of [x0+230,x0+770]){g.fillStyle='#4a2e1e';g.fillRect(wx-58,FY-400,116,150);const sg=g.createLinearGradient(0,FY-394,0,FY-256);sg.addColorStop(0,'#5aa8e8');sg.addColorStop(1,'#bfe6f6');g.fillStyle=sg;g.fillRect(wx-52,FY-394,104,138);
  g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(wx-10+Math.sin(time*.2+wx)*20,FY-330,26,8,0,0,7);g.fill();g.fillStyle='#4a2e1e';g.fillRect(wx-2,FY-394,4,138);g.fillRect(wx-52,FY-328,104,4);
  g.fillStyle='#c8584a';g.fillRect(wx-64,FY-408,22,170);g.fillRect(wx+42,FY-408,22,170);g.fillStyle='rgba(255,240,200,.08)';g.beginPath();g.moveTo(wx-52,FY-256);g.lineTo(wx+52,FY-256);g.lineTo(wx+120,FY);g.lineTo(wx-20,FY);g.closePath();g.fill()}
 // 地板
 g.fillStyle='#7a5030';g.fillRect(x0-40,FY,1080,140);g.fillStyle='#8e6038';for(let x=x0-40;x<x0+1040;x+=90)g.fillRect(x,FY+2,86,10);g.fillStyle='#b8885a';g.fillRect(x0-40,FY,1080,3);
 // 吊灯
 for(const lx of [x0+380,x0+640]){g.strokeStyle='#2a1c14';g.lineWidth=1.5;g.beginPath();g.moveTo(lx,FY-440);g.lineTo(lx,FY-360);g.stroke();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.08*Math.sin(time*3+lx);g.drawImage(WIND_GLASS31,lx-90,FY-430,180,180);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#e8a050';g.beginPath();g.ellipse(lx,FY-350,12,14,0,0,7);g.fill()}
 // 家具
 const shelf=(x,y,w)=>{g.fillStyle='#4a2e1e';g.fillRect(x,y,w,14);g.fillStyle='#b8885a';g.fillRect(x,y,w,2);g.fillRect(x+8,y+14,4,FY-y-14);g.fillRect(x+w-12,y+14,4,FY-y-14)};
 shelf(x0+330,FY-110,170);shelf(x0+560,FY-210,140);
 if(R.kind==='bakery'){g.fillStyle='#9a4a32';g.beginPath();g.moveTo(x0+700,FY);g.lineTo(x0+700,FY-150);g.quadraticCurveTo(x0+780,FY-230,x0+860,FY-150);g.lineTo(x0+860,FY);g.closePath();g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=.6+.2*Math.sin(time*5);g.drawImage(WIND_GLASS31,x0+720,FY-130,120,120);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#2a1410';g.beginPath();g.moveTo(x0+740,FY-20);g.lineTo(x0+740,FY-100);g.quadraticCurveTo(x0+780,FY-140,x0+820,FY-100);g.lineTo(x0+820,FY-20);g.closePath();g.fill();
  for(let k=0;k<5;k++){g.fillStyle='#d89a50';g.beginPath();g.ellipse(x0+350+k*30,FY-122,13,8,0,0,7);g.fill()}for(let k=0;k<4;k++){g.fillStyle='#e8b060';g.beginPath();g.ellipse(x0+580+k*30,FY-222,11,7,0,0,7);g.fill()}}
 if(R.kind==='kite'){for(let k=0;k<5;k++)windKiteToy31(x0+150+k*170,FY-300+Math.sin(k)*30,['#ff6b8a','#ffd34d','#9be3d8','#c58aff','#ff8f5a'][k],time+k);g.fillStyle='#6a4630';g.fillRect(x0+700,FY-70,160,70);g.fillStyle='#e8d8b8';for(let k=0;k<3;k++){g.beginPath();g.arc(x0+730+k*40,FY-80,10,0,7);g.fill()}}
 if(R.kind==='clock'){for(let k=0;k<4;k++){const cx=x0+150+k*220,cy=FY-300+(k%2)*50,r=22+k%2*8;g.fillStyle='#e8dcc0';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle='#4a2e1e';g.lineWidth=3;g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(time*(.5+k*.3))*r*.8,cy+Math.sin(time*(.5+k*.3))*r*.8);g.moveTo(cx,cy);g.lineTo(cx+Math.cos(time*.05+k)*r*.5,cy+Math.sin(time*.05+k)*r*.5);g.stroke()}
  g.fillStyle='#5a3a24';g.fillRect(x0+720,FY-260,70,260);g.fillStyle='#e8dcc0';g.beginPath();g.arc(x0+755,FY-220,22,0,7);g.fill();const sw=Math.sin(time*2.6)*.35;g.strokeStyle='#d8a848';g.lineWidth=2;g.beginPath();g.moveTo(x0+755,FY-180);g.lineTo(x0+755+Math.sin(sw)*60,FY-180+Math.cos(sw)*60);g.stroke();g.fillStyle='#d8a848';g.beginPath();g.arc(x0+755+Math.sin(sw)*60,FY-180+Math.cos(sw)*60,8,0,7);g.fill()}
 if(R.kind==='mill'){g.fillStyle='#5a3e2a';g.fillRect(x0+720,FY-200,200,200);g.fillStyle='#e8dcc0';g.fillRect(x0+730,FY-190,180,60);g.fillRect(x0+730,FY-100,180,60);for(let k=0;k<4;k++){g.fillStyle='#d8c8a0';g.beginPath();g.ellipse(x0+360+k*40,FY-22,22,24,0,0,7);g.fill();g.fillStyle='#a89870';g.fillRect(x0+350+k*40,FY-46,20,6)}
  g.save();g.translate(x0+170,FY-300);g.rotate(time*.4);g.strokeStyle='#8a6a48';g.lineWidth=4;for(let k=0;k<4;k++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,0);g.lineTo(0,-60);g.stroke()}g.restore()}
 if(R.kind==='lamp'){for(let k=0;k<6;k++){const lx=x0+150+k*130,ly=FY-320+(k%2)*40,on=k%2===0;g.strokeStyle='#2a1c14';g.lineWidth=1;g.beginPath();g.moveTo(lx,FY-440);g.lineTo(lx,ly-20);g.stroke();if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(WIND_GLASS31,lx-40,ly-40,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1}g.fillStyle=on?'#e8503e':'#7a5a52';g.beginPath();g.ellipse(lx,ly,13,17,0,0,7);g.fill();g.fillStyle='#3a2a20';g.fillRect(lx-6,ly-20,12,4);g.fillRect(lx-6,ly+16,12,4)}}
 // 出口门
 g.fillStyle='#4a2e1e';g.fillRect(x0+76,FY-130,68,130);g.fillStyle='#6a4430';g.fillRect(x0+82,FY-124,56,124);g.fillStyle='#e8c080';g.fillRect(x0+128,FY-66,5,6);
 g.globalCompositeOperation='lighter';g.globalAlpha=.25;g.drawImage(WIND_GLASS31,x0+60,FY-60,100,100);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 // 箱子
 if(R.chest){const open=windFlag23('chest'+i),cx=x0+880;g.fillStyle='#6a4024';g.fillRect(cx-30,FY-40,60,40);g.fillStyle='#d8a848';g.fillRect(cx-30,FY-24,60,4);g.fillRect(cx-4,FY-30,8,10);
  g.fillStyle='#7a4a2a';if(open){g.fillRect(cx-30,FY-62,60,10)}else{g.beginPath();g.moveTo(cx-30,FY-40);g.quadraticCurveTo(cx,FY-58,cx+30,FY-40);g.closePath();g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.15*Math.sin(time*3);g.drawImage(WIND_GLASS31,cx-30,FY-70,60,60);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
 windNpc31(x0+640,FY,R.npc);
 g.restore();
}
{const ww=windWorld23;windWorld23=function(){
 ww();if(level!==3||!wind23)return;
 if(!windRoomAt31()){
  windMillDraw31();windZipDraw31();
  for(const hh of WIND_HOUSES23)if(hh.room!=null)windDoorSign31(hh);
  for(const k of WIND_KITES31)if(!windFlag23(k.id)&&wVisible(k.x-30,k.x+30,k.y-30,k.y+70))windKiteToy31(k.x,k.y,k.id==='kA'?'#ff6b8a':k.id==='kB'?'#ffd34d':'#9be3d8',time);
 }
}}

// 第三章：接通传动 / 冷却 / 点燃中央炉时，奏一句短回应，再由主线进入下一层编配
