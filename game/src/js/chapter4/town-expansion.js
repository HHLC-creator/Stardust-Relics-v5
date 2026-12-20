// ===== 预览32 · 第四章扩建：风铃集市 · 风车坡 · 观风台 · 能进去的房子 =====
// 地图从 9600 扩到 19200（比第三章的 14400 还大）。故事线：对岸的绞盘没有动力 →
// 往东穿过风铃集市、爬上风车坡 → 在磨坊宿舍拿到刹车钥匙 → 观风台松开大风车 →
// 顺着滑索回到对岸 → 接上牵引索 → 坐索道回镇口打首领。
// 房子：带门牌的门都能进去（R），屋里有人、有家具、有箱子；风筝铺有一条支线，奖励心之碎片。
const WIND_FY31=3600; // 室内地板高度（远在云海下方的独立空间）
const WIND_ROOMS31=[
 {name:'面包房',sign:'面 包',x0:1200,music:'post',kind:'bakery',npcX:390,
  shelves:[[220,-100,175],[430,-195,190],[660,-135,160]],
  inspect:{x:750,k:'oven',label:'看看烤面包窑'},
  env:['#23140d','#110906'],
  npc:{name:'面包师',col:'#e9e0cc',hat:'chef'},chest:{stardust:15}},
 {name:'风筝铺',sign:'风 筝',x0:2700,music:'street',kind:'kite',npcX:550,
  shelves:[[190,-105,145],[390,-185,160],[600,-255,240],[790,-155,145]],
  inspect:{x:280,k:'kiteBoard',label:'看看风筝草图板'},
  env:['#132229','#091318'],
  npc:{name:'风筝匠',col:'#c9483e',hat:'cap'}},
 {name:'钟表铺',sign:'钟 表',x0:4200,music:'post',kind:'clock',npcX:315,
  shelves:[[210,-110,165],[420,-205,175],[700,-120,170]],
  inspect:{x:760,k:'bellSketch',label:'看看旧钟与图纸'},
  env:['#111726','#090d16'],
  npc:{name:'老钟表匠',col:'#3a4a6a',hat:'glass'},chest:{stardust:20}},
 {name:'磨坊宿舍',sign:'磨 坊',x0:5700,music:'belly',kind:'mill',npcX:430,
  shelves:[[210,-95,150],[560,-115,130],[720,-195,200]],
  inspect:{x:265,k:'stove',label:'看看取暖铁炉'},
  env:['#181814','#0b0c09'],
  npc:{name:'磨坊工',col:'#6a5a3a',hat:'scarf'}},
 {name:'灯匠的家',sign:'灯 匠',x0:7200,music:'belly',kind:'lamp',npcX:360,
  shelves:[[220,-105,155],[435,-175,150],[635,-115,175]],
  inspect:{x:690,k:'lanternRack',label:'看看半成品星灯'},
  env:['#201016','#0d070a'],
  npc:{name:'退休的灯匠',col:'#7a3a32',hat:'none'},chest:{stardust:20}}
];
function windLampStats31(){const list=typeof WIND_LAMPS23!=='undefined'?WIND_LAMPS23:[];const on=list.filter(L=>L.on||windFlag23('lamp_'+L.id)).length;return {on,total:list.length}}
function windTalkLines31(R){
 const n=R.npc.name,millOn=windFlag23('mill'),bossDone=windFlag23('boss');
 if(n==='面包师'){
  if(bossDone)return['钟塔那阵清脆的钟声传到集市时，刚出炉的一盘星角包刚好金黄。','风和了，街上的行人也敢慢慢挑面包了。','窑火我还留着余温，赶路累了随时进来歇歇脚。'];
  if(millOn)return['哎呀，听见对面大风车吱呀呀转起来的声音了，磨坊今晚总算有新面粉可磨了！','前些天面粉全靠老存货撑着，我都快改行烤玉米饼了。','墙角箱子里是我攒的星屑，打铁铺不收面包，你拿去吧。'];
  return['早啊！风大的日子面包发得最好——连发酵的面团都想往天上飘。','往东爬上风车坡，坡顶那架大风车停了好些天了，磨坊宿舍的人正发愁呢。','右边箱子里是我攒的星屑，打铁铺不收面包，你尽管拿去。'];
 }
 if(n==='风筝匠'){
  const got=WIND_KITES31.filter(k=>windFlag23(k.id)).length;
  if(windFlag23('kiteDone'))return bossDone?['三只风筝都挂在房梁上了，钟塔的风也顺畅了不少。','风再大，线攥在手里就不怕。']:['三只断线的纸鸢全挂回房梁上了——风再大，线攥在手里就不怕。','墙梁上留着位置，挑个好天气再把它们放上云海。'];
  if(got===3){windSet23('kiteDone');return['三只全找回来了！你看梁上悬着的那只，尾巴还系着我小时候编的结。','这是我在崖下风口捡到的，一块会发光的心形碎片。比起挂在墙上，你更用得上它。']}
  windSet23('kiteAsked');
  if(got)return['墙梁上已经挂回 '+got+' 只了，还差 '+(3-got)+' 只！','背风街的屋顶、断桥的残塔、还有风车坡高处——我都画在左边的草图板上了。'];
  return['前几天一阵反常的乱风，把我晾在廊下的三只风筝全刮走了。','一只挂在背风街的屋顶上，一只缠在断桥的残塔上，还有一只落去了风车坡那头。','要是你能帮我寻回来，我把压箱底的那块心形碎片送你。'];
 }
 if(n==='老钟表匠'){
  if(bossDone)return['大钟重新响起来那刻，我店里所有停摆的旧表摆锤都跟着震了一下。','原来那只大鸟守的不是钟，是怕高处的风把旧声响吹散。','现在风与钟声都归位了，老伙计们也能安稳走字。'];
  if(windFlag23('ride'))return['镇口的索道已经接通了吧？沿着钟塔外墙踩上去，风越大越要稳住呼吸。','记住：它听见钟声扑下来前总会先扯起一阵狂风，落在栏杆上喘息的那一两秒，才是你的机会。'];
  return['钟塔上那口大铜钟，是我年轻时候一节一节吊上去的。','后来盘踞了一只背铃的大鸟，谁敲钟它就顺着阵风发狂扑咬，塔顶的齿轮也被卡住了。','右边高立钟里还压着当年留下的图纸，走近看看大概对你有帮助。'];
 }
 if(n==='磨坊工'){
  if(millOn)return bossDone?['听见吗？磨盘转得匀匀实实，连风里的谷壳香都比前几天甜些。','多亏你爬上观风台，我这双老寒腿才不用再硬撑着上陡坡啦。']:['听见了吗？磨盘又在唱歌了！','对面山崖的绞盘也吃上风力了，沿着风车旁那条滑索就能直接滑回对岸站台。'];
  if(windFlag23('millKey'))return['铜钥匙你已经收好了，顺着东边风车坡一直爬上观风台就能找到大风车。','松开刹车之后，风车旁的滑索能直接荡回对岸塔站——风大时抓稳把手就行！'];
  windSet23('millKey');setTimeout(()=>windSay23('获得 · 大风车的刹车钥匙',3),400);
  return['大风车的刹车锈死好久了，铜钥匙就挂在我手边墙上，可我前阵子扭了脚爬不上观风台。','墙上那把钥匙你拿去吧！只要风车一转起来，整条缆绳和崖边的绞盘都有劲了。','风车旁边还绷着一条滑索，转完风车就能直接滑回对岸——别往下看云海就好。'];
 }
 if(n==='退休的灯匠'){
  const {on,total}=windLampStats31();
  if(bossDone&&on>=total)return['整条长街与云坡的 '+total+' 盏星灯全都亮透了，屋顶这串小纸灯也一盏不落。','风从街尾吹到钟塔，再也没有被吹熄的地方了。'];
  if(on>=total)return['了不得……整整 '+total+' 盏灯你一盏都没落下，全点亮了！','你看屋顶这排对照的小纸灯，跟着外面一起暖融融的，比过节还敞亮。'];
  return['这条风下长街的灯笼，大半是我年轻时一根竹篾一根竹篾扎出来的。','你看梁上这 '+total+' 盏小纸灯，每点亮外面一处星灯，这里就会跟着亮起一盏——现在已经亮了 '+on+' 盏啦。','灯笼不怕风，最怕没人心惦记着去点亮；旁边箱子里的星屑你拿去打铁铺用吧。'];
 }
 return ['风还在吹着呢。'];
}
function windInspectLines31(R){
 const k=R.inspect.k;
 if(k==='oven')return windFlag23('boss')
  ?['耐火砖窑里红炭还暖着，面粉混着焦黄麦芽香顺着烟囱漫出去。','刚烤好的星角包按规矩留了一只最饱满的在铁铲边上。']
  :['砖砌的半球烤窑正烘着炽红炉火，风箱随着外面的街风一呼一吸。','窑口铁架上晾着刚出炉的面包，肚子饿了或受伤时可以找面包师讨一块。'];
 if(k==='kiteBoard'){
  const got=WIND_KITES31.filter(q=>windFlag23(q.id)).length;
  const st=WIND_KITES31.map((q,idx)=>(idx===0?'背风街屋顶':idx===1?'断桥残塔':'风车坡高处')+'（'+(windFlag23(q.id)?'已挂回梁上':'仍在外头漂着')+'）');
  return['木板上钉着三张被风吹得起卷的纸鸢草图，旁边用红笔标着风向线。',st.join('；')+'。','目前已收回 '+got+' / 3 只断线风筝。'];
 }
 if(k==='bellSketch')return windFlag23('boss')
  ?['高立铜钟的摆锤正以稳准的节拍左右轻摆，每一声都跟塔顶那口大钟合拍。','泛黄的钟塔结构图角上，被老钟表匠用红墨水添了一行小字：「风铃归位」。']
  :['高立钟内部精密的黄铜齿轮正悄声咬合，旁边摊着钟塔与索道滑轮的原始手绘图。','图上特别圈出了风鸢最常停脚落翅的那截横栏：「蓄力后必在此喘息」。'];
 if(k==='stove')return windFlag23('mill')
  ?['铁炉膛里的木炭燃得很旺，墙上原本挂着刹车铜钥匙的铁钉已经空了。','从对面格子窗往外看，坡顶大风车的四片白帆正迎风稳定旋转。']
  :['小铁炉肚子烧得暖烘烘的，上面还温着半壶大麦茶。','炉旁木墙上的铜挂钩若还没摘走，就是大风车的刹车钥匙。'];
 const {on,total}=windLampStats31();
 return['木架上支着一盏尚未糊完最后一面红绸的八角星灯，竹骨削得细匀笔直。','屋檐那排同步风街星灯的小灯笼里，已经亮起了 '+on+' / '+total+' 盏。'];
}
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
 // 室内（每间屋各有高低货架/床铺/ loft）
 for(const R of WIND_ROOMS31){const x0=R.x0;
  add(x0,WIND_FY31,1000,140,'roomfloor',{room31:1});add(x0-40,WIND_FY31-460,40,600,'roomwall',{room31:1});add(x0+1000,WIND_FY31-460,40,600,'roomwall',{room31:1});add(x0,WIND_FY31-480,1000,40,'roomwall',{room31:1});
  for(const [dx,dy,w] of R.shelves)add(x0+dx,WIND_FY31+dy,w,14,'shelf',{specialShortcut08:true,room31:1})}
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
 if(wind23&&wind23.zip)return Math.max(-1450,Math.min(260,p.y+p.h-h*.5));
 return ct(p)}}
{const st=windSafeTick23;windSafeTick23=function(dt){if(wind23&&(wind23.inRoom!=null||wind23.zip))return;st(dt)}}
if(typeof WIND_ZONES24!=='undefined'){const last=WIND_ZONES24[WIND_ZONES24.length-1];last[2]=9640;WIND_ZONES24.push(['street',9640,12400],['bridge',12400,15000],['dawn',15000,1e9])}
{const mk=windMusicKey24;windMusicKey24=function(){const R=windRoomAt31();if(R&&!(wind23.kite&&wind23.kite.st!=='down'))return R.music;return mk()}}
{const ge=windEnv23;windEnv23=function(view,h){const R=windRoomAt31();if(R){const c=R.env||['#1c120c','#0e0906'],gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.fillRect(0,0,view,h);return}ge(view,h)}}
{const gb=windBackdrop23;windBackdrop23=function(){const R=windRoomAt31();if(R){windRoomDraw31(R,wind23.inRoom);return}gb()}}

/* ---------- 互动目标 ---------- */
function windDoorOf31(hh){const base=hh.base||610;return {x:hh.x+hh.w/2,y:base}}
{const wtg=windTargets23;windTargets23=function(){
 let T=wtg();const p=player,cx=p.x+p.w/2,feet=p.y+p.h,near=(x,y,r=46)=>Math.abs(cx-x)<r&&Math.abs(feet-y)<40,R=windRoomAt31();
 if(R){T=[];const i=wind23.inRoom;
  if(near(R.x0+110,WIND_FY31,58))T.push({k:'exit31',label:'出门'});
  if(near(R.x0+R.npcX,WIND_FY31,58))T.push({k:'talk31',label:'和'+R.npc.name+'说话'});
  if(R.inspect&&near(R.x0+R.inspect.x,WIND_FY31,54))T.push({k:'inspect31',label:R.inspect.label});
  if(R.chest&&!windFlag23('chest'+i)&&near(R.x0+880,WIND_FY31,58))T.push({k:'chest31',label:'打开箱子'});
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
 if(t.k==='talk31'){const R=windRoomAt31(),n=R.npc.name;let lines=windTalkLines31(R);
  if(R.kind==='bakery'&&!windFlag23('breadHeal')&&typeof growthMaxHp30==='function'&&player.hp<growthMaxHp30()){
   windSet23('breadHeal');player.hp=Math.min(growthMaxHp30(),player.hp+1);if(typeof hpEl!=='undefined')hpEl.textContent=growthHpText30();
   burst(player.x+player.w/2,player.y+player.h/2,'#ffd88a',16);if(typeof g30Voice==='function')[523.3,659.3,784].forEach((f,k)=>g30Voice(f,k*.06,.45,.014,[1,2],[1,.25]));
   setTimeout(()=>windSay23('🍞 吃下热乎乎的星角面包 · 生命 +1',2.8),350);
   lines=[...lines,'看你脸色有些发白，刚出窑还烫手的星角面包先掰一块垫垫肚子吧！']
  }
  openDialogue18(n,lines);return}
 if(t.k==='inspect31'){const R=windRoomAt31();if(typeof g30Voice==='function')g30Voice(659.3,0,.22,.01,[1,2],[1,.2]);openDialogue18(R.name,windInspectLines31(R));return}
 if(t.k==='chest31'){const i=wind23.inRoom,R=WIND_ROOMS31[i];windSet23('chest'+i);g30ChangeDust(R.chest.stardust);
  if(typeof g30Voice==='function'){g30Noise(0,.3,.03,600,.7,'lowpass');g30Voice(784,.1,.8,.016,[1,2],[1,.3])}windSay23('箱子里有 '+R.chest.stardust+' 枚星屑',2.4);return}
 if(t.k==='winchDead31'){openDialogue18('绞盘',['绞盘锈得纹丝不动，皮带一直连到东边的坡上去。','往东看，坡顶那架大风车的叶片一动不动。','要让绞盘转起来，得先让大风车转起来。']);windSet23('millAsked');return}
 if(t.k==='brake31'){if(!windFlag23('millKey')){openDialogue18('大风车',['刹车被一把铜锁锁住了。','坡下磨坊宿舍里的人，大概有钥匙。']);return}
  windSet23('mill');wind23.millSpinT=0;windSay23('刹车松开了 · 大风车转起来了！对岸的绞盘有劲了',4.2);
  if(typeof g30Voice==='function'){g30Noise(0,1.6,.05,300,.6,'lowpass');[196,246.9,293.7,392].forEach((f,k)=>g30Voice(f,.4+k*.12,2.4,.02,[1,2,3],[1,.3,.1],.05))}
  shake=Math.max(shake,6);burst(WIND_MILL31.x,WIND_MILL31.hub,'#fff6dc',40);return}
 if(t.k==='zip31'){wind23.zip={t:0,dur:7.2};windSay23('抓紧了 —— 滑回对岸',2.6);if(typeof g30Noise==='function')g30Noise(0,7,.012,1800,.6);return}
}}

/* ---------- 每帧：风筝拾取、滑索、风车 ---------- */
function windZipPos31(t){
 const x=18860+(8930-18860)*t,y=150-10*t-Math.sin(Math.PI*t)*115;
 const rise=Math.max(0,1-Math.abs(x-WIND_MILL31.x)/2080);
 const bank=rise*rise*(3-2*rise);
 return [x,y-bank*1050];
}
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
 // 滑索与双端 A 型木架锚塔（观风台 18860,150 -> 对岸站台 8930,140）
 if(wVisible(8840,19000,-1150,700)){g.save();
  g.strokeStyle='#3f3946';g.lineWidth=2.6;g.beginPath();for(let u=0;u<=1.001;u+=.02){const [x,y]=windZipPos31(u);u?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  g.strokeStyle='rgba(220,210,235,.32)';g.lineWidth=1;g.beginPath();for(let u=0;u<=1.001;u+=.04){const [x,y]=windZipPos31(u);u?g.lineTo(x,y-1):g.moveTo(x,y-1)}g.stroke();
  for(const [tx,ty,base] of [[8930,140,200],[18860,150,220]]){
   g.strokeStyle='#5a4534';g.lineWidth=6;g.beginPath();g.moveTo(tx-16,base);g.lineTo(tx-3,ty-4);g.moveTo(tx+16,base);g.lineTo(tx+3,ty-4);g.stroke();
   g.fillStyle='#453528';g.fillRect(tx-12,ty+18,24,5);g.fillRect(tx-20,base-6,40,6);
   g.fillStyle='#3d3540';g.fillRect(tx-8,ty-8,16,8);g.fillStyle='#d8ab56';g.beginPath();g.arc(tx,ty,6,0,7);g.fill();
   g.fillStyle='#453528';g.beginPath();g.arc(tx,ty,2.2,0,7);g.fill();
  }
  if(wind23.zip){const p=player,cx=p.x+p.w/2,ly=p.y-8;g.fillStyle='#4a404c';g.fillRect(cx-11,ly-9,22,10);g.fillStyle='#e2b458';g.beginPath();g.arc(cx-6,ly-7,3.5,0,7);g.arc(cx+6,ly-7,3.5,0,7);g.fill();
   g.strokeStyle='#8a6a48';g.lineWidth=2.2;g.beginPath();g.moveTo(cx-4,ly+1);g.lineTo(cx+1,p.y+15);g.moveTo(cx+4,ly+1);g.lineTo(cx+6,p.y+15);g.moveTo(cx-8,p.y+14);g.lineTo(cx+9,p.y+14);g.stroke()}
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
function windNpc31(x,y,n,R){
 const k=R?.kind||'bakery',sit=k==='mill'||k==='lamp',hy=sit?y+8:y,bob=Math.sin(time*(sit?1.6:2.2)+x)*(sit?.7:1.2),blink=(time*1.3+x)%4<.12;
 g.save();
 // 阴影与座椅（磨坊工坐木箱配拐杖；灯匠盘坐蒲团）
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x,y,sit?22:18,4.5,0,0,7);g.fill();
 if(k==='mill'){
  g.fillStyle='#5d4228';g.fillRect(x-16,y-22,32,22);g.strokeStyle='#3a2816';g.lineWidth=1.5;g.strokeRect(x-16,y-22,32,22);
  // 靠在箱边的手杖
  g.strokeStyle='#7a5634';g.lineWidth=3;g.beginPath();g.moveTo(x+16,y-2);g.lineTo(x+23,y-36);g.arc(x+27,y-36,4,Math.PI,0);g.stroke();
 }else if(k==='lamp'){
  g.fillStyle='#8c4a3c';g.beginPath();g.ellipse(x,y-4,20,6,0,0,7);g.fill();g.fillStyle='#b87258';g.beginPath();g.ellipse(x,y-6,17,4,0,0,7);g.fill();
 }
 // 身形与服装细节
 g.fillStyle=n.col;g.beginPath();
 if(k==='clock'){g.moveTo(x-15,hy);g.lineTo(x-13,hy-33+bob);g.lineTo(x+9,hy-35+bob);g.lineTo(x+14,hy)}
 else{g.moveTo(x-15,hy);g.lineTo(x-11,hy-34+bob);g.lineTo(x+11,hy-34+bob);g.lineTo(x+15,hy)}
 g.closePath();g.fill();
 if(k==='bakery'){g.fillStyle='#fffaf0';g.fillRect(x-9,hy-30+bob,18,24);g.fillStyle='rgba(235,220,195,.75)';g.fillRect(x-6,hy-20+bob,5,4);g.fillRect(x+2,hy-14+bob,4,3)}
 else if(k==='kite'){g.fillStyle='#344e5c';g.fillRect(x-10,hy-32+bob,20,8);g.fillStyle='#f3ead8';g.fillRect(x-7,hy-24+bob,14,18)}
 else if(k==='clock'){g.fillStyle='#232e44';g.fillRect(x-10,hy-32+bob,19,20);g.fillStyle='#d8a848';g.fillRect(x+2,hy-22+bob,5,2)}
 else if(k==='mill'){const tail=Math.sin(time*2.6)*.25;g.fillStyle='#c84a3a';g.fillRect(x-11,hy-36+bob,22,5);g.save();g.translate(x+7,hy-34+bob);g.rotate(tail);g.fillRect(-2,0,5,16);g.restore()}
 else if(k==='lamp'){g.fillStyle='#b55a4a';g.fillRect(x-9,hy-31+bob,18,4);g.fillStyle='#e8c488';g.fillRect(x-2,hy-27+bob,4,14)}
 // 头部与神态
 const cx=k==='clock'?x-1:x;
 g.fillStyle='#f6e2d2';g.beginPath();g.arc(cx,hy-45+bob,11,0,7);g.fill();
 g.fillStyle='#3a2a24';if(!blink){g.fillRect(cx-5,hy-46+bob,2,3);g.fillRect(cx+3,hy-46+bob,2,3)}else{g.fillRect(cx-5,hy-45+bob,3,1);g.fillRect(cx+3,hy-45+bob,3,1)}
 g.fillStyle='#ffbdc4';g.globalAlpha=.6;g.fillRect(cx-9,hy-41+bob,3,2);g.fillRect(cx+6,hy-41+bob,3,2);g.globalAlpha=1;
 // 胡须、帽子与发髻
 if(n.hat==='chef'){g.fillStyle='#fff';g.beginPath();g.arc(cx-5,hy-58+bob,6,0,7);g.arc(cx+5,hy-58+bob,6,0,7);g.arc(cx,hy-61+bob,7,0,7);g.fill();g.fillRect(cx-10,hy-56+bob,20,5)}
 else if(n.hat==='cap'){g.fillStyle='#3a4a8a';g.beginPath();g.arc(cx,hy-50+bob,11,Math.PI,0);g.fill();g.fillRect(cx,hy-52+bob,15,3)}
 else if(n.hat==='glass'){g.fillStyle='#d4d8dc';g.beginPath();g.arc(cx,hy-52+bob,11,Math.PI,0);g.fill();g.beginPath();g.moveTo(cx-7,hy-39+bob);g.lineTo(cx,hy-30+bob);g.lineTo(cx+7,hy-39+bob);g.closePath();g.fill();g.strokeStyle='#d8a848';g.lineWidth=1.4;g.beginPath();g.arc(cx-4,hy-45+bob,3.3,0,7);g.arc(cx+4,hy-45+bob,3.3,0,7);g.stroke();g.fillStyle='rgba(170,225,255,.35)';g.beginPath();g.arc(cx+4,hy-45+bob,2.4,0,7);g.fill()}
 else if(n.hat==='scarf'){g.fillStyle='#8a6a3a';g.beginPath();g.arc(cx,hy-50+bob,11,Math.PI,0);g.fill()}
 else{g.fillStyle='#dcd8d0';g.beginPath();g.arc(cx,hy-51+bob,10,Math.PI,0);g.fill();g.beginPath();g.arc(cx-10,hy-54+bob,4.5,0,7);g.fill()}
 // 各自手上的工匠动作
 if(k==='bakery'){
  const roll=Math.sin(time*4.5)*4;
  g.fillStyle='#f6e2d2';g.beginPath();g.arc(x-11+roll*.4,hy-24+bob,3,0,7);g.arc(x+11+roll*.4,hy-24+bob,3,0,7);g.fill();
  g.fillStyle='#a86f3e';g.fillRect(x-13+roll,hy-25+bob,26,4);g.fillStyle='#6a3f20';g.fillRect(x-16+roll,hy-24+bob,4,2);g.fillRect(x+12+roll,hy-24+bob,4,2);
 }else if(k==='kite'){
  const sp=Math.sin(time*3.2)*3;
  g.strokeStyle='#d8a848';g.lineWidth=1.8;g.beginPath();g.moveTo(x+12,hy-28+bob);g.lineTo(x+26,hy-44+bob);g.moveTo(x+13,hy-39+bob);g.lineTo(x+24,hy-33+bob);g.stroke();
  g.fillStyle='#e8c47a';g.beginPath();g.arc(x-11,hy-24+bob+sp*.4,4,0,7);g.fill();
 }else if(k==='clock'){
  const tick=Math.sin(time*2.8)*1.5;
  g.fillStyle='#f6e2d2';g.beginPath();g.arc(x-12,hy-23+bob,3,0,7);g.fill();
  g.fillStyle='#f0c45a';g.beginPath();g.arc(x-14,hy-26+bob+tick,4.5,0,7);g.fill();g.strokeStyle='#7a5820';g.lineWidth=1;g.stroke();
 }else if(k==='mill'){
  const rub=Math.sin(time*5)*1.6;
  g.fillStyle='#f6e2d2';g.beginPath();g.arc(x-13,hy-25+bob+rub,3.2,0,7);g.arc(x-9,hy-23+bob-rub,3.2,0,7);g.fill();
 }else if(k==='lamp'){
  const sw=Math.sin(time*2.2)*3;
  g.strokeStyle='#c99050';g.lineWidth=1.5;g.beginPath();g.moveTo(x+10,hy-24+bob);g.lineTo(x+22+sw*.5,hy-34+bob);g.stroke();
  g.strokeStyle='#e86452';g.lineWidth=1.4;g.strokeRect(x+20,hy-32+bob,10,12);
 }
 g.restore();
}
function windRoomDraw31(R,i){
 const x0=R.x0,FY=WIND_FY31,k=R.kind;
 g.save();
 // 各屋独立墙面、腰线与窗景
 if(k==='bakery'){
  const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#523222');wg.addColorStop(1,'#7c4c34');g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
  g.fillStyle='#d4c0a0';g.fillRect(x0,FY-136,1000,136);g.strokeStyle='rgba(120,82,54,.24)';g.lineWidth=1;
  for(let x=x0;x<=x0+1000;x+=36){g.beginPath();g.moveTo(x,FY-136);g.lineTo(x,FY);g.stroke()}
  for(let y=FY-102;y<FY;y+=34){g.beginPath();g.moveTo(x0,y);g.lineTo(x0+1000,y);g.stroke()}
  g.fillStyle='#6a3f26';g.fillRect(x0,FY-142,1000,8);
  for(const wx of [x0+235,x0+495]){
   g.fillStyle='#4a2b1a';g.beginPath();g.arc(wx,FY-330,52,Math.PI,0);g.lineTo(wx+52,FY-235);g.lineTo(wx-52,FY-235);g.closePath();g.fill();
   const sg=g.createLinearGradient(0,FY-382,0,FY-235);sg.addColorStop(0,'#467ab0');sg.addColorStop(1,'#f2c59f');g.fillStyle=sg;
   g.beginPath();g.arc(wx,FY-330,46,Math.PI,0);g.lineTo(wx+46,FY-241);g.lineTo(wx-46,FY-241);g.closePath();g.fill();
   g.strokeStyle='#4a2b1a';g.lineWidth=3;g.beginPath();g.moveTo(wx,FY-376);g.lineTo(wx,FY-241);g.moveTo(wx-46,FY-300);g.lineTo(wx+46,FY-300);g.stroke();
   g.fillStyle='#e87d5a';for(let b=-32;b<=24;b+=18){g.beginPath();g.moveTo(wx+b,FY-338);g.lineTo(wx+b+9,FY-325);g.lineTo(wx+b+18,FY-338);g.closePath();g.fill()}
   g.fillStyle='rgba(255,220,165,.09)';g.beginPath();g.moveTo(wx-46,FY-241);g.lineTo(wx+46,FY-241);g.lineTo(wx+110,FY);g.lineTo(wx-15,FY);g.closePath();g.fill();
  }
 }else if(k==='kite'){
  const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#243d45');wg.addColorStop(1,'#385963');g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
  g.fillStyle='#476970';g.fillRect(x0,FY-126,1000,126);g.fillStyle='#63858a';g.fillRect(x0,FY-132,1000,7);
  // 倾斜玻璃天窗
  g.fillStyle='#2a1f18';g.fillRect(x0+425,FY-456,340,120);
  const sg=g.createLinearGradient(0,FY-450,0,FY-342);sg.addColorStop(0,'#3f78b4');sg.addColorStop(1,'#a7dcf0');g.fillStyle=sg;g.fillRect(x0+433,FY-448,324,104);
  g.fillStyle='rgba(255,255,255,.72)';g.beginPath();g.ellipse(x0+540+Math.sin(time*.25)*32,FY-404,34,9,0,0,7);g.ellipse(x0+670-Math.sin(time*.18)*22,FY-382,24,7,0,0,7);g.fill();
  g.strokeStyle='#2a1f18';g.lineWidth=4;for(let rx=x0+514;rx<x0+740;rx+=81){g.beginPath();g.moveTo(rx,FY-448);g.lineTo(rx,FY-344);g.stroke()}
  // 外露木桁架屋梁
  g.fillStyle='#4e3828';g.fillRect(x0,FY-360,1000,12);for(let rx=x0+110;rx<x0+950;rx+=200){g.fillRect(rx,FY-460,12,105)}
 }else if(k==='clock'){
  const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#171f33');wg.addColorStop(1,'#27344f');g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
  g.fillStyle='#2e2018';g.fillRect(x0,FY-148,1000,148);g.fillStyle='#5c442c';g.fillRect(x0,FY-154,1000,6);
  // 大玫瑰齿轮圆窗与月光束
  const cx=x0+500,cy=FY-305;
  g.fillStyle='#3b2b1d';g.beginPath();g.arc(cx,cy,78,0,7);g.fill();
  const sg=g.createRadialGradient(cx,cy-18,6,cx,cy,70);sg.addColorStop(0,'#7aa8df');sg.addColorStop(1,'#1e2e4f');g.fillStyle=sg;g.beginPath();g.arc(cx,cy,70,0,7);g.fill();
  g.save();g.translate(cx,cy);g.rotate(time*.12);g.strokeStyle='rgba(232,190,115,.35)';g.lineWidth=3;
  for(let a=0;a<8;a++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,18);g.lineTo(0,68);g.stroke()}
  g.beginPath();g.arc(0,0,36,0,7);g.stroke();g.restore();
  g.fillStyle='rgba(175,215,255,.07)';g.beginPath();g.moveTo(cx-64,cy+25);g.lineTo(cx+64,cy+25);g.lineTo(cx+135,FY);g.lineTo(cx-95,FY);g.closePath();g.fill();
 }else if(k==='mill'){
  const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#353229');wg.addColorStop(1,'#4d473a');g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
  g.fillStyle='rgba(0,0,0,.09)';for(let y=FY-440;y<FY-140;y+=30)g.fillRect(x0,y,1000,2);
  g.fillStyle='#464440';g.fillRect(x0,FY-135,1000,135);g.strokeStyle='#2f2e2a';g.lineWidth=2;
  for(let x=x0;x<x0+1000;x+=64){g.strokeRect(x+2,FY-132,60,42);g.strokeRect(x-28,FY-88,60,42);g.strokeRect(x+2,FY-44,60,42)}
  // 格窗与窗外远处的山坡大风车剪影
  g.fillStyle='#3c2c1c';g.fillRect(x0+476,FY-386,216,144);
  const sg=g.createLinearGradient(0,FY-380,0,FY-248);sg.addColorStop(0,'#4f7aa6');sg.addColorStop(1,'#d4c2a2');g.fillStyle=sg;g.fillRect(x0+484,FY-378,200,128);
  g.fillStyle='#3b423a';g.beginPath();g.moveTo(x0+484,FY-250);g.lineTo(x0+600,FY-288);g.lineTo(x0+684,FY-250);g.closePath();g.fill();
  g.fillStyle='#2b302a';g.fillRect(x0+588,FY-322,18,46);
  g.save();g.translate(x0+597,FY-322);g.rotate(windFlag23('mill')?time*1.3:.35);g.strokeStyle='#f2ead8';g.lineWidth=2.5;
  for(let b=0;b<4;b++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,0);g.lineTo(0,-34);g.stroke()}g.restore();
  g.strokeStyle='#3c2c1c';g.lineWidth=4;g.strokeRect(x0+484,FY-378,200,128);g.beginPath();g.moveTo(x0+584,FY-378);g.lineTo(x0+584,FY-250);g.moveTo(x0+484,FY-314);g.lineTo(x0+684,FY-314);g.stroke();
 }else{
  const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#392027');wg.addColorStop(1,'#522e36');g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
  g.fillStyle='#46242a';g.fillRect(x0,FY-140,1000,140);g.fillStyle='#6b3a3f';g.fillRect(x0,FY-146,1000,6);
  // 月牙雕花圆窗
  const wx=x0+555,wy=FY-315;
  g.fillStyle='#30181d';g.beginPath();g.arc(wx,wy,66,0,7);g.fill();
  const sg=g.createLinearGradient(0,wy-60,0,wy+60);sg.addColorStop(0,'#172442');sg.addColorStop(1,'#3d5584');g.fillStyle=sg;g.beginPath();g.arc(wx,wy,60,0,7);g.fill();
  g.fillStyle='#fff2ca';g.beginPath();g.arc(wx-16,wy-16,13,0,7);g.fill();g.fillStyle='#24355a';g.beginPath();g.arc(wx-11,wy-19,11,0,7);g.fill();
  g.strokeStyle='#30181d';g.lineWidth=3;g.beginPath();g.moveTo(wx-60,wy);g.lineTo(wx+60,wy);g.moveTo(wx,wy-60);g.lineTo(wx,wy+60);g.stroke();
 }
 // 地板（随屋微调木色）
 const fCol=k==='clock'?'#3e2d22':k==='lamp'?'#4a2824':k==='kite'?'#5c4a38':k==='mill'?'#544838':'#734c2d';
 const pCol=k==='clock'?'#4f3b2c':k==='lamp'?'#5d352e':k==='kite'?'#6e5944':k==='mill'?'#635643':'#885b37';
 g.fillStyle=fCol;g.fillRect(x0-40,FY,1080,140);g.fillStyle=pCol;for(let x=x0-40;x<x0+1040;x+=88)g.fillRect(x,FY+2,84,10);
 g.fillStyle=k==='clock'?'#8a7052':'#b48658';g.fillRect(x0-40,FY,1080,3);
 // 通用吊灯（灯匠的家用自己的星灯串）
 const lamps=k==='bakery'?[x0+310,x0+620]:k==='kite'?[x0+280,x0+740]:k==='clock'?[x0+240,x0+720]:k==='mill'?[x0+340,x0+790]:[];
 for(const lx of lamps){
  g.strokeStyle='#231812';g.lineWidth=1.5;g.beginPath();g.moveTo(lx,FY-440);g.lineTo(lx,FY-358);g.stroke();
  g.globalCompositeOperation='lighter';g.globalAlpha=.48+.08*Math.sin(time*3+lx);g.drawImage(WIND_GLASS31,lx-86,FY-426,172,172);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle=k==='clock'?'#d8a848':'#e8a050';g.beginPath();g.ellipse(lx,FY-348,12,13,0,0,7);g.fill();
 }
 // 货架/床铺平台（与碰撞体严格一一对应）
 const shelfCol=k==='kite'?'#544030':k==='clock'?'#3b2a20':k==='mill'?'#4f3d2a':k==='lamp'?'#582c2c':'#4a2e1e';
 const topCol=k==='kite'?'#a8906e':k==='clock'?'#c09e68':k==='mill'?'#8a7456':k==='lamp'?'#b8685a':'#c08e5a';
 for(const [dx,dy,w] of R.shelves){
  const sx=x0+dx,sy=FY+dy;
  g.fillStyle=shelfCol;g.fillRect(sx,sy,w,14);g.fillStyle=topCol;g.fillRect(sx,sy,w,2.5);
  g.fillStyle='rgba(0,0,0,.22)';g.fillRect(sx+10,sy+14,5,12);g.fillRect(sx+w-15,sy+14,5,12);
 }
 // 各屋专属家具、手工作品与世界状态联动
 if(k==='bakery'){
  // 面包窑（inspect）+ 蒸汽 + 揉面长台 + 挂锅 + 货架面包
  g.fillStyle='#96462e';g.beginPath();g.moveTo(x0+685,FY);g.lineTo(x0+685,FY-128);g.quadraticCurveTo(x0+750,FY-196,x0+815,FY-128);g.lineTo(x0+815,FY);g.closePath();g.fill();
  g.fillStyle='#6d3322';g.fillRect(x0+736,FY-265,28,95);
  g.globalCompositeOperation='lighter';g.globalAlpha=.55+.2*Math.sin(time*5);g.drawImage(WIND_GLASS31,x0+698,FY-122,104,104);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='#24100c';g.beginPath();g.moveTo(x0+722,FY-16);g.lineTo(x0+722,FY-84);g.quadraticCurveTo(x0+750,FY-114,x0+778,FY-84);g.lineTo(x0+778,FY-16);g.closePath();g.fill();
  g.fillStyle='#ff8c3a';g.globalAlpha=.7+.25*Math.sin(time*6);g.fillRect(x0+732,FY-26,36,8);g.globalAlpha=1;
  for(let s=0;s<3;s++){const sy=FY-190-((time*22+s*18)%45);g.fillStyle='rgba(255,246,232,.25)';g.beginPath();g.arc(x0+744+s*7+Math.sin(time*2+s)*4,sy,4+s,0,7);g.fill()}
  // 揉面台与面粉袋
  g.fillStyle='#7e5436';g.fillRect(x0+348,FY-38,84,38);g.fillStyle='#f6eee0';g.fillRect(x0+354,FY-41,72,5);
  g.fillStyle='#e2d4b8';g.beginPath();g.ellipse(x0+318,FY-16,18,16,0,0,7);g.fill();
  // 三层货架上的面包与牛角包
  for(let m=0;m<4;m++){g.fillStyle='#db9648';g.beginPath();g.ellipse(x0+245+m*38,FY-110,14,9,0,0,7);g.fill()}
  for(let m=0;m<5;m++){g.fillStyle='#ecc06a';g.beginPath();g.ellipse(x0+455+m*34,FY-204,12,8,0,0,7);g.fill()}
  for(let m=0;m<3;m++){g.fillStyle='#c97e3c';g.beginPath();g.ellipse(x0+690+m*42,FY-145,14,10,0,0,7);g.fill()}
 }else if(k==='kite'){
  // 草图画板（inspect）
  g.fillStyle='#5c4028';g.fillRect(x0+264,FY-18,32,18);g.fillRect(x0+240,FY-78,80,60);g.fillStyle='#f4ebd2';g.fillRect(x0+246,FY-72,68,48);
  g.strokeStyle='#c9483e';g.lineWidth=1.5;g.strokeRect(x0+264,FY-62,30,26);
  // 三只任务风筝实物墙（已找回的挂起来随风微晃，未找回留虚线剪影）
  const cols=['#ff6b8a','#ffd34d','#9be3d8'];
  WIND_KITES31.forEach((kq,idx)=>{const kx=x0+475+idx*115,ky=FY-300;
   if(windFlag23(kq.id))windKiteToy31(kx,ky,cols[idx],time+idx);
   else{g.strokeStyle='rgba(255,255,255,.22)';g.setLineDash([4,4]);g.beginPath();g.moveTo(kx,ky-16);g.lineTo(kx+11,ky);g.lineTo(kx,ky+18);g.lineTo(kx-11,ky);g.closePath();g.stroke();g.setLineDash([])}
  });
  // 绳轴架与竹篾篓
  for(let r=0;r<4;r++){g.fillStyle=['#ff6b8a','#ffd34d','#9be3d8','#f2a460'][r];g.fillRect(x0+415+r*30,FY-205,16,20)}
  g.fillStyle='#9e7d4f';g.fillRect(x0+625,FY-272,46,16);
 }else if(k==='clock'){
  // 左书架、修表台灯与右高立铜钟（inspect）
  g.fillStyle='#3d281a';g.fillRect(x0+196,FY-210,72,210);
  for(let r=0;r<4;r++){for(let b=0;b<5;b++){g.fillStyle=['#8c3d35','#3d5d7a','#8f6e3a','#4d6b4a'][((r+b)%4)];g.fillRect(x0+204+b*11,FY-196+r*44,9,26)}}
  // 修表桌与黄铜台灯
  g.fillStyle='#4a3322';g.fillRect(x0+286,FY-38,68,38);
  g.globalCompositeOperation='lighter';g.globalAlpha=.42;g.drawImage(WIND_GLASS31,x0+268,FY-92,76,76);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='#d8a848';g.fillRect(x0+336,FY-56,5,18);g.beginPath();g.arc(x0+332,FY-56,8,Math.PI,0);g.fill();
  // 墙上挂表
  for(let c=0;c<3;c++){const cx=x0+270+c*200,cy=FY-286+(c%2)*32,r=20+c%2*5;g.fillStyle='#eadec4';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle='#6a4e2e';g.lineWidth=2.5;g.stroke();g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(time*(.7+c*.4))*r*.78,cy+Math.sin(time*(.7+c*.4))*r*.78);g.stroke()}
  // 高立座钟（boss 后微微发光）
  g.fillStyle='#4d311f';g.fillRect(x0+732,FY-252,66,252);g.fillStyle='#eadec4';g.beginPath();g.arc(x0+765,FY-214,21,0,7);g.fill();
  if(windFlag23('boss')){g.globalCompositeOperation='lighter';g.globalAlpha=.32+.1*Math.sin(time*3);g.drawImage(WIND_GLASS31,x0+725,FY-254,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  const sw=Math.sin(time*2.6)*.34;g.strokeStyle='#d8a848';g.lineWidth=2;g.beginPath();g.moveTo(x0+765,FY-176);g.lineTo(x0+765+Math.sin(sw)*58,FY-176+Math.cos(sw)*58);g.stroke();
  g.fillStyle='#d8a848';g.beginPath();g.arc(x0+765+Math.sin(sw)*58,FY-176+Math.cos(sw)*58,8,0,7);g.fill();
  g.fillStyle='#f4e8ca';g.fillRect(x0+806,FY-172,34,44);
 }else if(k==='mill'){
  // 取暖铁炉（inspect）+ 烟囱 + 挂钥匙墙钉 + 谷袋 + 双层床架（上铺即 [720,-195,200]）
  g.fillStyle='#242628';g.fillRect(x0+245,FY-78,44,78);g.fillRect(x0+261,FY-440,12,362);
  g.globalCompositeOperation='lighter';g.globalAlpha=.46+.16*Math.sin(time*6);g.drawImage(WIND_GLASS31,x0+218,FY-76,96,96);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='#ff7a38';g.fillRect(x0+255,FY-46,24,18);g.fillStyle='#8c949c';g.fillRect(x0+252,FY-92,24,14);
  // 铜钥匙挂钩
  g.fillStyle='#8a7254';g.fillRect(x0+370,FY-172,14,14);
  if(!windFlag23('millKey')){g.fillStyle='#e5b84b';g.beginPath();g.arc(x0+377,FY-162,5,0,7);g.fill();g.fillRect(x0+375,FY-157,4,14)}
  // 谷袋与双层床架
  for(let b=0;b<2;b++){g.fillStyle='#d4c298';g.beginPath();g.ellipse(x0+196+b*24,FY-20,16,20,0,0,7);g.fill()}
  g.fillStyle='#5c4028';g.fillRect(x0+722,FY-225,8,225);g.fillRect(x0+910,FY-225,8,225);
  g.fillStyle='#e8dcc0';g.fillRect(x0+730,FY-84,180,22);g.fillStyle='#b86e54';g.fillRect(x0+774,FY-86,120,16);
  g.fillStyle='#f0e4cc';g.fillRect(x0+730,FY-210,180,15);g.fillStyle='#5d7e8a';g.fillRect(x0+766,FY-212,132,14);g.fillStyle='#fff6e6';g.fillRect(x0+736,FY-220,34,12);
 }else if(k==='lamp'){
  // 屋顶同步星灯串：每点亮外边一处风街星灯，室内跟着亮一盏
  const lamps=typeof WIND_LAMPS23!=='undefined'?WIND_LAMPS23:[],cnt=lamps.length||9,span=640/Math.max(1,cnt-1);
  g.strokeStyle='#2b171b';g.lineWidth=1.5;g.beginPath();g.moveTo(x0+175,FY-392);g.quadraticCurveTo(x0+500,FY-352,x0+835,FY-392);g.stroke();
  for(let q=0;q<cnt;q++){
   const lx=x0+180+q*span,u=q/Math.max(1,cnt-1),ly=FY-386+40*4*u*(1-u),on=lamps[q]&&(lamps[q].on||windFlag23('lamp_'+lamps[q].id));
   if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.44+.1*Math.sin(time*2.6+q);g.drawImage(WIND_GLASS31,lx-34,ly-18,68,68);g.globalCompositeOperation='source-over';g.globalAlpha=1}
   g.fillStyle=on?'#eb5a46':'#6d474a';g.beginPath();g.ellipse(lx,ly+16,10,14,0,0,7);g.fill();
   g.fillStyle='#2a161a';g.fillRect(lx-5,ly+1,10,3);g.fillRect(lx-5,ly+29,10,3);
  }
  // 矮茶几与冒热气的茶壶
  g.fillStyle='#5c2f2c';g.fillRect(x0+264,FY-26,76,8);g.fillRect(x0+272,FY-18,7,18);g.fillRect(x0+325,FY-18,7,18);
  g.fillStyle='#8ab3a8';g.beginPath();g.ellipse(x0+300,FY-34,11,8,0,0,7);g.fill();
  g.fillStyle='rgba(255,244,230,.32)';g.beginPath();g.arc(x0+300+Math.sin(time*2)*3,FY-48-((time*12)%18),3,0,7);g.fill();
  // 半成品八角星灯木架（inspect）
  g.fillStyle='#5c3a28';g.fillRect(x0+686,FY-78,8,78);g.fillRect(x0+668,FY-10,44,10);
  g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.drawImage(WIND_GLASS31,x0+650,FY-135,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.strokeStyle='#f2be72';g.lineWidth=2;g.strokeRect(x0+668,FY-116,44,44);g.fillStyle='rgba(235,90,70,.55)';g.fillRect(x0+674,FY-110,18,32);
 }
 // 出口门
 g.fillStyle='#4a2e1e';g.fillRect(x0+76,FY-130,68,130);g.fillStyle='#6a4430';g.fillRect(x0+82,FY-124,56,124);g.fillStyle='#e8c080';g.fillRect(x0+128,FY-66,5,6);
 g.globalCompositeOperation='lighter';g.globalAlpha=.25;g.drawImage(WIND_GLASS31,x0+60,FY-60,100,100);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 // 宝箱
 if(R.chest){const open=windFlag23('chest'+i),cx=x0+880;g.fillStyle='#6a4024';g.fillRect(cx-30,FY-40,60,40);g.fillStyle='#d8a848';g.fillRect(cx-30,FY-24,60,4);g.fillRect(cx-4,FY-30,8,10);
  g.fillStyle='#7a4a2a';if(open){g.fillRect(cx-30,FY-62,60,10)}else{g.beginPath();g.moveTo(cx-30,FY-40);g.quadraticCurveTo(cx,FY-58,cx+30,FY-40);g.closePath();g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.15*Math.sin(time*3);g.drawImage(WIND_GLASS31,cx-30,FY-70,60,60);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
 windNpc31(x0+R.npcX,FY,R.npc,R);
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
