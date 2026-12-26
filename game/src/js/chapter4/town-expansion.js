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
  npc:{name:'退休的灯匠',col:'#7a3a32',hat:'none'},chest:{stardust:20}},
 {name:'风铃杂货铺',sign:'风 铃 铺',x0:8700,music:'post',kind:'bellshop',npcX:495,
  shelves:[[210,-118,165],[665,-118,175]],
  inspect:{x:745,k:'bellShelf',label:'端详琳琅货架'},
  env:['#23180f','#120b07'],
  npc:{name:'晴铃',col:'#3e7c78',hat:'bell'}},
 {name:'古钟塔 · 巨摆殿',sign:'古 钟 塔',x0:10200,music:'post',kind:'clocktower',npcX:null,
  shelves:[[180,-115,175],[675,-115,235]],
  inspect:{x:255,k:'towerLog',label:'翻阅古钟塔修缮手记'},
  env:['#161d2c','#0c101a'],
  npc:null,chest:{stardust:35}}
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
  if(windFlag23('millKey'))return['铜钥匙你已经亲手摘下来啦，顺着东边风车坡一直爬上观风台就能找到大风车。','松开刹车之后，风车旁的滑索能直接荡回对岸塔站——风大时抓稳把手就行！'];
  windSet23('millAskedKey');
  return['大风车的刹车锈死好久了，铜钥匙就挂在我左手边铁炉旁的黄铜墙钩上，可我前阵子扭了脚站不起来。','劳驾你走去墙边亲自把那把系着红穗的铜钥匙摘下来吧！','只要用它打开观风台大风车的刹车锁，整条缆绳和对岸的绞盘就全有劲了。'];
 }
 if(n==='退休的灯匠'){
 const {on,total}=windLampStats31();
  if(bossDone&&on>=total)return['整条长街与云坡的 '+total+' 盏星灯全都亮透了，屋顶这串小纸灯也一盏不落。','风从街尾吹到钟塔，再也没有被吹熄的地方了。'];
  if(on>=total)return['了不得……整整 '+total+' 盏灯你一盏都没落下，全点亮了！','你看屋顶这排对照的小纸灯，跟着外面一起暖融融的，比过节还敞亮。'];
  return['这条风下长街的灯笼，大半是我年轻时一根竹篾一根竹篾扎出来的。','你看梁上这 '+total+' 盏小纸灯，每点亮外面一处星灯，这里就会跟着亮起一盏——现在已经亮了 '+on+' 盏啦。','灯笼不怕风，最怕没人心惦记着去点亮；旁边箱子里的星屑你拿去打铁铺用吧。'];
 }
 if(n==='晴铃'){
  if(bossDone)return['听见大钟重新敲响那会儿，我屋檐下这三十多串风铃一块儿齐声和鸣，好听得我都忘了记账。','现在往来的旅人渐渐多了，架上的旧物总算都能寻到懂它的主人。'];
  if(windFlag23('ride'))return['索道通了之后，对岸的商船和信使也能过来了——货架上的磁星铃一直替你留着呢。','看中哪件只管翻账簿，都是晴檐镇多年收来的老物件。'];
  return['欢迎光临晴檐镇的风铃铺！外头风大，先歇口气再慢慢挑。','架上这些风铃、风带和老舆图，大多是街坊与远行客寄存在这儿的珍藏——有眼缘的都可以用星屑换走。'];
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
 if(k==='bellShelf'){
  const bought=typeof G30!=='undefined'?BELL_SHOP_ITEMS80.filter(it=>G30.skills.includes(it.id)).length:0;
  return bought>=BELL_SHOP_ITEMS80.length
   ?['三层胡桃木货架上已经贴满朱红的「已藏」小笺，几只琉璃试音铃仍在窗风里轻轻叮当。','晴铃在账簿末页添了一行小字：「此间珍藏，俱已逢主。」']
   :['胡桃木货架上井井有条地陈列着铜铃、燕羽风带与泛黄舆图，每件器物旁都压着晴铃手写的羊皮纸签。','想挑哪一件，走到柜台前找晴铃翻开货架账簿便是。'];
 }
 if(k==='towerLog'){
  return windFlag23('boss')
   ?['《古钟塔修缮手记 · 末页》','「今日大钟复鸣，卡涩七载的主摆齿轮竟自行咬合如新。原来那只负铃风鸢并非恶兽，只是守着风里残存的旧钟韵不肯离去。」','「塔中检修绳梯已长久放下，日后往来旅人可由大厅径直登台观云。——老钟表匠 记」']
   :['《古钟塔修缮手记 · 节录》','「晴檐镇立于云崖之上，全凭这口大铜钟为远航风船定音。七年前大风吹断跨崖牵引索，一只背负碎铃的大鸟筑巢钟冠，谁敲钟它便顺风发狂。」','「塔顶检修绳梯也被狂风卷上了高梁。若有人能修通对岸索道、乘车返镇并自外栈道登顶平息风乱，便可从塔顶放下这座内部捷径梯。」'];
 }
 const {on,total}=windLampStats31();
 return['木架上支着一盏尚未糊完最后一面红绸的八角星灯，竹骨削得细匀笔直。','屋檐那排同步风街星灯的小灯笼里，已经亮起了 '+on+' / '+total+' 盏。'];
}
// 东半段民居改为背景层次屋（核心商铺已收束至钟心镇双层枢纽，保留坡上磨坊宿舍 room:3）
WIND_HOUSES23.push(
 {x:9760,w:300,top:330,s:0,lantern:1,bgHouse80:1},{x:10240,w:300,top:310,s:1,banner:1,bgHouse80:1},{x:10740,w:240,top:360,s:2,bgHouse80:1},
 {x:11160,w:280,top:280,s:3,lantern:1,tall:1,bgHouse80:1},{x:11660,w:290,top:325,s:0,banner:1,bgHouse80:1},{x:12580,w:260,top:360,s:1,lantern:1,bgHouse80:1},
 {x:13520,w:300,top:200,s:2,base:480,room:3}
);
WIND_MILLS24.push([10390,310],[13670,200],[15400,220],[17400,220]);
WIND_AWN23.push([9820,490,120],[10290,485,120],[11210,490,120],[11710,485,130],[12620,485,120]);
WIND_LAMPS23.push({id:'l6',x:9690,y:610,name:'风铃集市'},{id:'l7',x:13360,y:480,name:'风车坡'},{id:'l8',x:15900,y:220,name:'观风台'});
WIND_STARS23.push(
 [9860,290],[10380,260],[10840,320],[11260,220],[11500,430],[11790,280],[12050,430],[12380,420],[12700,320],[12940,420],
 [13260,500],[13700,160],[14000,370],[14420,300],[14700,250],[14860,230],[15200,160],[15600,170],[16000,170],[16420,20],[16820,-80],[16600,-200],[17300,170],[17800,170],[18300,170],[18750,170],
 [1700,3550],[3200,3550],[4700,3550],[6200,3550],[7700,3550]
);
// 预览82：三只断线风筝实打实挂在真实建筑上（民居高烟囱 / 断桥残塔顶 / 风车坡木架），拖着缠绕断线，绝不凭空悬浮蓝天！
const WIND_KITES31=[{id:'kA',x:2018,y:348,ax:2022,ay:378},{id:'kB',x:7735,y:304,ax:7735,ay:330},{id:'kC',x:14470,y:222,ax:14470,ay:250}];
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
 // 预览86：风车坡与观风台高台全部配实木斜撑/落地脚手架（由 windHighlandDraw86 实打实接地，彻底告别蓝天浮板！）
 add(14400,250,140,16,'ledge',{specialShortcut08:true,highlandScaffold86:350});
 add(15150,190,120,16,'ledge',{specialShortcut08:true,highlandScaffold86:220});
 add(16360,90,130,16,'ledge',{specialShortcut08:true,highlandScaffold86:220});
 add(16760,-10,130,16,'ledge',{specialShortcut08:true,highlandScaffold86:220});
 add(16540,-130,150,16,'ledge',{specialShortcut08:true,highlandScaffold86:220});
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
   cam=Math.max(0,R.x0+500-W/scale/2);resetShaftView(p);windSay23('🚪 '+R.name,1.8);windFade31.style.opacity='0';setTimeout(()=>windDoorBusy31=false,240)},260)}
function windLeaveRoom31(){if(windDoorBusy31)return;windDoorBusy31=true;windDoorSfx31(false);windFade31.style.opacity='1';
  setTimeout(()=>{const p=player,f=wind23.roomFrom;wind23.inRoom=null;p.x=f.x-p.w/2;p.y=f.y-p.h;p.vx=0;p.vy=0;p.on=true;resetShaftView(p);cam=Math.max(0,Math.min(WORLD-W/scale,p.x-W/scale*.4));
  windFade31.style.opacity='0';setTimeout(()=>windDoorBusy31=false,240)},260)}
function windRoomAt31(){return wind23&&wind23.inRoom!=null?WIND_ROOMS31[wind23.inRoom]:null}

/* ---------- 初始化 ---------- */
{const wi=windInit23;windInit23=function(){
 wi();if(!wind23)return;
 WORLD=19200;wind23.inRoom=null;wind23.zip=null;wind23.millSpin=windFlag23('mill')?1:0;
 platforms.push(...windEastLayout31());
 // 预览80：不再塞入一章史莱姆/鬼火，东半段同样保持纯净风系怪！
 cam=Math.max(0,Math.min(WORLD-W/scale,player.x-W/scale*.4));
}}
{const wm=windMobsInit24;windMobsInit24=function(){wm();const M=(...a)=>windMobs24.push(windMob24(...a));
 // 预览85：风铃集市 (9600..12260) 为晴檐东段热闹安全集市，野外风系怪优雅移至渠桥东与风车坡 (12550..18600)！
 M('puff',12580,470,{drift:1,big:1});M('kite',12920,435);M('chime',13460,410);
 M('puff',13920,320,{drift:1,big:1});M('kite',14650,210);M('chime',15660,145);M('puff',16120,75,{drift:1,big:1});M('kite',17120,65);M('chime',17860,145);M('kite',18520,80);
 // 预览87：下层「古风道 · 钟脉长廊」专属风道守卫
 M('chime',4280,1575);M('puff',5240,1460,{drift:1,big:1});}}

/* ---------- 镜头、云海、风、音乐：室内与滑索例外 ---------- */
{const ct=windCamTarget23;windCamTarget23=function(p){const h=H/scale;
 if(wind23&&wind23.inRoom!=null)return WIND_FY31-h*.78;
 if(wind23&&wind23.zip)return Math.max(-1450,Math.min(260,p.y+p.h-h*.5));
 return ct(p)}}
{const st=windSafeTick23;windSafeTick23=function(dt){if(wind23&&(wind23.inRoom!=null||wind23.zip))return;st(dt)}}
if(typeof WIND_ZONES24!=='undefined'){const last=WIND_ZONES24[WIND_ZONES24.length-1];last[2]=9640;WIND_ZONES24.push(['street',9640,12400],['bridge',12400,15000],['dawn',15000,1e9])}
{const mk=windMusicKey24;windMusicKey24=function(){const R=windRoomAt31();if(R&&!(wind23.kite&&wind23.kite.st!=='down'))return R.music;return mk()}}
{const ge=windEnv23;windEnv23=function(view,h){const R=windRoomAt31();if(R){const c=R.env||['#1c120c','#0e0906'],gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.fillRect(0,0,view,h);return}ge(view,h)}}
{const gb=windBackdrop23;windBackdrop23=function(){const R=windRoomAt31();if(R){windRoomDraw31(R,wind23.inRoom);return}gb();windHighlandDraw86();windMillDraw31();}}

/* ---------- 互动目标 ---------- */
function windDoorOf31(hh){const base=hh.base||610;return {x:hh.x+hh.w/2,y:base}}
{const wtg=windTargets23;windTargets23=function(){
 let T=wtg();const p=player,cx=p.x+p.w/2,feet=p.y+p.h,near=(x,y,r=46)=>Math.abs(cx-x)<r&&Math.abs(feet-y)<40,R=windRoomAt31();
 if(R){T=[];const i=wind23.inRoom;
  if(near(R.x0+110,WIND_FY31,58))T.push({k:'exit31',label:'出门'});
  if(R.npc&&near(R.x0+R.npcX,WIND_FY31,58))T.push({k:'talk31',label:'和'+R.npc.name+'说话'});
  if(R.kind==='mill'&&!windFlag23('millKey')&&!wind23.keyAnim85&&near(R.x0+377,WIND_FY31,64))T.unshift({k:'pickKey31',label:'从墙钩摘下大风车铜钥匙'});
  if(R.kind==='clocktower'&&near(R.x0+500,WIND_FY31,66)){
   if(windFlag23('ride')||windFlag23('boss'))T.unshift({k:'towerClimb31',label:'沿塔内检修梯直登钟楼高台'});
   else T.push({k:'towerLadderLocked31',label:'仰望高悬的塔顶检修梯'});
  }
  if(R.inspect&&near(R.x0+R.inspect.x,WIND_FY31,54))T.push({k:'inspect31',label:R.inspect.label});
  if(R.chest&&!windFlag23('chest'+i)&&near(R.x0+880,WIND_FY31,58))T.push({k:'chest31',label:R.kind==='clocktower'?'开启星铜礼匣':'打开箱子'});
  return T}
 if(near(3520,610,44))T.unshift({k:'enter31',room:6,from:{x:3520,y:610},label:'进入 古钟塔 · 巨摆殿'});
 for(const hh of WIND_HOUSES23){if(hh.room==null)continue;const d=windDoorOf31(hh);if(near(d.x,d.y,34))T.unshift({k:'enter31',room:hh.room,from:d,label:'进入 '+WIND_ROOMS31[hh.room].name})}
 // 预览87：上层云脊天桥活人 NPC（晒云猫婆婆 / 观云少年阿风 / 云脊试音铜钟）
 if(near(4380,365,64))T.unshift({k:'catGrandma31',label:'和晒云猫婆婆搭话'});
 if(near(5580,185,64))T.unshift({k:'windBoy31',label:'和观云少年阿风搭话'});
 if(near(6460,205,64))T.unshift({k:'skyBell31',label:windFlag23('skyBell87')?'再敲响云脊试音钟':'敲响云脊试音铜钟'});
 // 预览87：下层古风道活人互动（内侧开门栓 / 迷路小信鸽咕咕 / 崖底风弦圣坛习得《御风扶摇》！）
 if(!windFlag23('aqueductOpen87')&&!windFlag23('window')&&near(3845,1650,62))T.unshift({k:'aqBolt31',label:'从内侧拉开古风道铜栓'});
 if(near(4960,1650,64))T.unshift({k:'pigeon31',label:'逗逗迷路的小信鸽咕咕'});
 if(near(5840,1650,74))T.unshift({k:'windAltar31',label:windFlag23('windAltar87')?'倾听风弦圣坛余韵':'共鸣崖底风弦圣坛'});
 // 东段「风铃集市」三大互动地标（陶笛摊 / 蜜桃茶摊 / 寄愿风铃架）
 if(near(10160,610,64))T.unshift({k:'ocarina31',label:'试吹云釉陶笛'});
 if(near(11070,610,64))T.unshift({k:'tea31',label:windFlag23('teaFree85')?'品一杯云崖蜜桃茶（15 星屑）':'接过阿婆的免费蜜桃茶'});
 if(near(12010,610,64))T.unshift({k:'wishBell31',label:windFlag23('wishBell85')?'轻敲旅人星纹风铃':'挂上旅人星纹风铃'});
 // 对岸绞盘：大风车没转之前没有动力
 if(!windFlag23('rope')&&!wind23.winchSeq85&&windFlag23('grille')&&!windFlag23('mill')&&near(8700,610,70)){T=T.filter(t=>t.k!=='winch');T.unshift({k:'winchDead31',label:'看看绞盘'})}
 if(near(WIND_MILL31.x,WIND_MILL31.base,74)&&!windFlag23('mill')&&!wind23.millSeq85)T.unshift({k:'brake31',label:windFlag23('millKey')?'用铜钥匙松开大风车刹车':'查看大风车刹车锁'});
 if(near(18100,220,68))T.unshift({k:'telescope31',label:'透过观风铜镜远眺晴檐镇'});
 if(windFlag23('mill')&&near(18860,220,70)&&!wind23.zip)T.unshift({k:'zip31',label:'顺着滑索回对岸'});
 return T}}
{const wint=windInteract23;windInteract23=function(){
 if(!playing||level!==3||!wind23||tutorialOpen455||windDoorBusy31)return;const t=windTargets23()[0];
 if(!t||!/31$/.test(t.k))return wint();
 if(t.k==='enter31')return windEnterRoom31(t.room,t.from);
 if(t.k==='exit31')return windLeaveRoom31();
 if(t.k==='talk31'){const R=windRoomAt31(),n=R.npc.name;
  if(R.kind==='bellshop'){
   openDialogue18('晴铃',[windFlag23('boss')?'风和日暖，店里的风铃听着格外清脆——旅人今天想翻翻货架账簿，还是坐下来随口聊聊？':'门铃响啦，欢迎光临晴檐镇的风铃杂货铺！想先翻看货架账簿挑挑旧物，还是随便聊聊？']);
   if(typeof skipDialogue18!=='undefined'&&typeof nextDialogue18!=='undefined'){
    skipDialogue18.hidden=false;
    skipDialogue18.textContent='随口聊聊';
    nextDialogue18.textContent='翻看货架账簿';
    const prevNext=nextDialogue18.onclick,prevSkip=skipDialogue18.onclick;
    const restore=()=>{nextDialogue18.onclick=prevNext;skipDialogue18.onclick=prevSkip;};
    if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=restore;
    nextDialogue18.onclick=()=>{restore();if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=null;closeDialogue18();setTimeout(()=>openBellShop80(true),120);};
    skipDialogue18.onclick=()=>{restore();if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=null;closeDialogue18();setTimeout(()=>openDialogue18('晴铃',windTalkLines31(R)),140);};
    if(typeof dlgSyncChoices81==='function')dlgSyncChoices81();
   }
   return;
  }
  let lines=windTalkLines31(R);
  if(R.kind==='bakery'&&!windFlag23('breadHeal')&&typeof growthMaxHp30==='function'&&player.hp<growthMaxHp30()){
   windSet23('breadHeal');player.hp=Math.min(growthMaxHp30(),player.hp+1);if(typeof hpEl!=='undefined')hpEl.textContent=growthHpText30();
   burst(player.x+player.w/2,player.y+player.h/2,'#ffd88a',16);if(typeof g30Voice==='function')[523.3,659.3,784].forEach((f,k)=>g30Voice(f,k*.06,.45,.014,[1,2],[1,.25]));
   setTimeout(()=>windSay23('吃下热乎乎的星角面包 · 生命 +1',2.8),350);
   lines=[...lines,'看你脸色有些发白，刚出窑还烫手的星角面包先掰一块垫垫肚子吧！']
  }
  openDialogue18(n,lines);return}
 if(t.k==='pickKey31'){
  const R=windRoomAt31();if(!R||windFlag23('millKey'))return;
  windSet23('millKey');
  wind23.keyAnim85={sx:R.x0+377,sy:WIND_FY31-156,t:0};
  burst(R.x0+377,WIND_FY31-156,'#ffe29a',20);
  if(typeof g30Voice==='function')[880,1174.7,1568].forEach((f,k)=>g30Voice(f,k*.06,.45,.014,[1,2],[1,.25]));
  windSay23('取下 · 大风车黄铜刹车钥匙（可以去观风台解锁大风车啦）',3.6);
  return;
 }
 if(t.k==='towerClimb31'){
  if(windDoorBusy31)return;windDoorBusy31=true;windDoorSfx31(true);windFade31.style.opacity='1';
  setTimeout(()=>{const p=player;wind23.inRoom=null;p.x=3350-p.w/2;p.y=150-p.h;p.vx=0;p.vy=0;p.on=true;
   resetShaftView(p);cam=Math.max(0,Math.min(WORLD-W/scale,p.x-W/scale*.4));
   windSay23('沿古钟塔检修梯直抵钟楼高台',2.6);windFade31.style.opacity='0';setTimeout(()=>windDoorBusy31=false,240)},260);
  return;
 }
 if(t.k==='towerLadderLocked31'){
  openDialogue18('塔顶检修梯',['一条粗麻绳梯被塔顶狂风卷在了高梁上，够不到底端。','若先修通对岸索道乘车返镇，便能顺塔外栈道登顶放下这座内部捷径梯。']);
  return;
 }
 if(t.k==='catGrandma31'){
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
  openChoice('晒云猫婆婆',
   ['哎呀，难得有小旅人爬上屋顶云桥来晒太阳！我家橘猫团子正在打呼噜呢，要不要顺手摸一把？'],
   '撸一把晒太阳的橘猫','打听云脊与崖底秘闻',
   ()=>{
    const first=!windFlag23('petCat87');
    if(first){windSet23('petCat87');if(typeof g30ChangeDust==='function')g30ChangeDust(20);}
    burst(4414,352,'#ffb8c8',18);if(typeof g30Voice==='function')[659.3,880,1046.5].forEach((f,k)=>g30Voice(f,k*.07,.35,.012,[1,2],[1,.2]));
    openDialogue18('晒云猫婆婆',[
     '（橘猫团子舒服地翻出圆肚皮，喉咙里呼噜呼噜响成一片！）',
     first?'哈哈，小家伙真讨团子喜欢！这 20 枚从云缝里落进被单的星屑拿去买蜜桃茶喝吧～':'团子记住你的味道啦，下次路过屋顶随时再来挠挠它下巴！'
    ]);
   },
   ()=>openDialogue18('晒云猫婆婆',[
    '沿着高架木桥往东上风帆高墙，再借风跳上三层「彩鸢高空云栈」，尽头挂着老风铃匠留下的「云脊试音钟」呢。',
    '还有呀——崖底下那个总说自己讨厌风的阿默，其实天天都在偷听楼上邮亭的信篮声，你要是帮他递了信，准会发现他藏着的好宝贝！'
   ])
  );
  return;
 }
 if(t.k==='windBoy31'){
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
  openChoice('观云少年 · 阿风',
   ['哟！你竟然爬上三层彩鸢云栈啦！快看我手里这根风筝线——今天云海上的风速足足有三百节！'],
   '拆台：烟囱上挂着只风筝吧？','夸他风筝放得真高真稳',
   ()=>openDialogue18('观云少年 · 阿风',[
    '（阿风的耳朵瞬间红透）什、什么挂民居烟囱上了！那叫高空战略性定点系留测风，懂不懂科学呀！！',
    '……咳，那啥，要是你替风筝铺大叔摘下来了，千万别说是我的，拜托啦！'
   ]),
   ()=>openDialogue18('观云少年 · 阿风',[
    '哈哈有眼光！站在这儿能把整条长街和断桥看得一清二楚——右边东头那口「云脊试音钟」敲起来老带劲了！',
    windFlag23('windAltar87')?'哇你居然已经学会崖底圣坛的《御风扶摇》了！在这高空连跳带飞简直帅呆啦！':'听说崖底古风道深处藏着一座七管风弦圣坛，学会里面的升空星技就能在三层云栈之间自由扶摇直上！'
   ])
  );
  return;
 }
 if(t.k==='skyBell31'){
  const first=!windFlag23('skyBell87');
  if(first){windSet23('skyBell87');if(typeof g30ChangeDust==='function')g30ChangeDust(35);}
  wind23.skyBellSwing87=1;
  burst(6460,152,'#ffe8a6',30);
  if(typeof g30Voice==='function')[587.3,880,1174.7,1760].forEach((f,k)=>g30Voice(f,k*.06,1.1,.015,[1,2],[1,.25]));
  windSay23(first?'云脊试音钟清鸣回荡云海 · 震落檐角珍藏（✦ 35 星屑）':'云脊试音钟发出清越泛音，惊起云海一串白燕',3.4);
  return;
 }
 if(t.k==='aqBolt31'){
  windSet23('aqueductOpen87');
  platforms=platforms.filter(b=>!b.aqueductGate87);
  burst(3800,1560,'#8ef5e4',28);shake=Math.max(shake,4);
  if(typeof g30Voice==='function')[392,523.3,659.3].forEach((f,k)=>g30Voice(f,k*.07,.45,.016,[1,2],[1,.25]));
  windSay23('拉开青铜门栓 · 古风道已与西侧崖腹双向打通！',3.4);
  return;
 }
 if(t.k==='pigeon31'){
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
  openChoice('迷路小信鸽 · 咕咕',
   ['咕咕？（一只脚环挂着小铜信筒的胖乎乎白鸽歪着脑袋打量你，好像在暗渠里找路迷糊了）'],
   '喂两粒星角面包渣','问它圣坛和出口在哪',
   ()=>{
    const first=!windFlag23('feedPigeon87');
    if(first){windSet23('feedPigeon87');if(typeof g30ChangeDust==='function')g30ChangeDust(20);}
    burst(4960,1625,'#ffe8a6',18);if(typeof g30Voice==='function')[784,987.8,1174.7].forEach((f,k)=>g30Voice(f,k*.07,.3,.012,[1,2],[1,.2]));
    openDialogue18('迷路小信鸽 · 咕咕',[
     '咕咕咕！！（小信鸽开心得原地蹦了两下，把面包渣啄得干干净净！）',
     first?'它感激地从翅膀底下抖出一小撮在星泉暗渠里捡到的亮晶晶星屑送给你（✦ 20 星屑）！':'小信鸽蹭了蹭你的鞋尖，看起来已经记起回旧邮亭的路啦！'
    ]);
   },
   ()=>openDialogue18('迷路小信鸽 · 咕咕',[
    '咕——咕！（它神气地朝东边扑棱了两下翅膀：再往前走几步就是泛着青金星光的「崖底风弦圣坛」！）',
    '（接着它又抬头望了望更东边亮着天光的竖井：圣坛旁边还有一股直通晴檐长街的金色暖风井，可以直接飞上去哦！）'
   ])
  );
  return;
 }
 if(t.k==='windAltar31'){
  if(windFlag23('windAltar87')){
   burst(5840,1570,'#8ef5e4',22);
   if(typeof g30Voice==='function')[523.3,659.3,784,1046.5,1318.5].forEach((f,k)=>g30Voice(f,k*.08,.9,.014,[1,2],[1,.25]));
   openDialogue18('崖底风弦圣坛',['七管青铜风琴应声轻鸣，一缕清冽的青金长风绕着你的肩头盘旋。','（已习得第四章主动星技《御风扶摇》，可按 Q 打开星纹行囊随时装入 I 或 ↑+I 槽位！）'],{skin:'parchment'});
   return;
  }
  windSet23('windAltar87');
  if(typeof g30LearnArt==='function')g30LearnArt('wind_ascent');
  if(typeof g30EnGain==='function')g30EnGain(6);
  burst(5840,1560,'#8ef5e4',42);burst(5840,1540,'#ffe9a6',26);
  hitRings.push({x:5840,y:1565,life:.75,max:.75,r:48,color:'#8ef5e4'});
  shake=Math.max(shake,6);
  if(typeof g30Voice==='function'){
   g30Noise(0,1.2,.03,900,.5,'bandpass');
   [392,493.9,587.3,784,987.8,1174.7].forEach((f,k)=>g30Voice(f,k*.09,1.8,.018,[1,2,3],[1,.3,.1]));
  }
  openDialogue18('崖底风弦圣坛 · 星技传承',[
   '七管古铜风琴齐声共鸣，积蓄多年的云崖清风化作青金星印汇入掌心！',
   '习得全新第四章主动星技 —— 【御风扶摇】！（仅耗 1 格星能，卷起三层青金风旋扶摇直上高空、刷新冲刺并震碎周身弹幕；按 Q 可自由调整槽位！）',
   '快转身试试用《御风扶摇》配合东侧金色暖风竖井一飞冲天，直上晴檐长街与三层云脊天桥吧！'
  ],{skin:'parchment'});
  return;
 }
 if(t.k==='ocarina31'){
  // 云釉陶笛摊：奏一段 6 音符云雀清风调 + 飘落金风花瓣 + 补满星能！
  const notes=[523.3,587.3,659.3,784,880,1046.5];
  if(typeof g30Voice==='function')notes.forEach((f,k)=>g30Voice(f,k*.11,.42,.014,[1,2],[1,.18],.02,'sine'));
  if(typeof g30EnGain==='function')g30EnGain(6);
  burst(10160,555,'#aee8ff',22);burst(10160,540,'#ffe49c',14);
  if(typeof openBubble81==='function')openBubble81(10160,520,'陶笛艺匠','吹得真亮堂！风铃听见这支云雀调都会跟着和鸣，满格星能送你赶路～',4.2);
  return;
 }
 if(t.k==='tea31'){
  const free=!windFlag23('teaFree85');
  if(!free&&typeof G30!=='undefined'&&G30.stardust<15){
   if(typeof openBubble81==='function')openBubble81(11070,520,'茶摊阿婆','兜里星屑不够没关系呀，先去街上逛逛再来歇脚～',3.8);
   return;
  }
  if(free)windSet23('teaFree85');
  else if(typeof g30ChangeDust==='function')g30ChangeDust(-15);
  const maxH=typeof growthMaxHp30==='function'?growthMaxHp30():4;
  if(player.hp<maxH){player.hp=Math.min(maxH,player.hp+1);if(typeof hpEl!=='undefined')hpEl.textContent=growthHpText30();}
  burst(player.x+player.w/2,player.y+player.h/2,'#ffc89c',24);
  if(typeof g30Voice==='function')[587.3,739.9,880].forEach((f,k)=>g30Voice(f,k*.08,.5,.013,[1,2],[1,.2]));
  windSay23(free?'阿婆请客 · 暖香云崖蜜桃茶（生命回复 +1）':'品过云崖蜜桃茶 · 浑身暖融融（生命回复 +1）',3.2);
  if(typeof openBubble81==='function')openBubble81(11070,520,'茶摊阿婆',free?'远道来的小旅人，头一杯新摘的云崖蜜桃茶算阿婆请客，暖暖身子！':'慢慢喝别烫着，往东上风车坡可风大着呢！',4.2);
  return;
 }
 if(t.k==='wishBell31'){
  const first=!windFlag23('wishBell85');
  if(first){windSet23('wishBell85');if(typeof g30ChangeDust==='function')g30ChangeDust(30);}
  burst(12010,515,'#ffe8a4',28);
  if(typeof g30Voice==='function')[659.3,784,987.8,1318.5,1568].forEach((f,k)=>g30Voice(f,k*.07,.85,.014,[1,2],[1,.3]));
  windSay23(first?'挂上星纹风铃 · 清音传遍风铃集市（赠礼 ✦ 30 星屑）':'轻敲星纹风铃 · 满街长廊随之齐声和鸣',3.6);
  if(typeof openBubble81==='function')openBubble81(11880,535,'集市街坊',first?'好清脆的星纹铃声！这枚风铃从此就留在晴檐集市替你守风啦！':'听这铃音，今天一定是个顺风的好日子！',4.2);
  return;
 }
 if(t.k==='inspect31'){const R=windRoomAt31();if(typeof g30Voice==='function')g30Voice(659.3,0,.22,.01,[1,2],[1,.2]);openDialogue18(R.inspect.k==='towerLog'?'古钟塔修缮手记':R.name,windInspectLines31(R),R.inspect.k==='towerLog'?{skin:'parchment'}:null);return}
 if(t.k==='chest31'){const i=wind23.inRoom,R=WIND_ROOMS31[i];windSet23('chest'+i);g30ChangeDust(R.chest.stardust);
  if(typeof g30Voice==='function'){g30Noise(0,.3,.03,600,.7,'lowpass');g30Voice(784,.1,.8,.016,[1,2],[1,.3])}windSay23((R.kind==='clocktower'?'老钟表匠的星铜礼匣藏着 ':'箱子里有 ')+R.chest.stardust+' 枚星屑',2.8);return}
 if(t.k==='winchDead31'){openDialogue18('绞盘',['绞盘锈得纹丝不动，皮带一直连到东边的坡上去。','往东看，坡顶那架大风车的叶片一动不动。','要让绞盘转起来，得先让大风车转起来。']);windSet23('millAsked');return}
 if(t.k==='brake31'){if(!windFlag23('millKey')){openDialogue18('大风车',['刹车杆被一把厚重的黄铜挂锁死死锁住了。','坡下磨坊宿舍里那位扭了脚的磨坊工，墙钩上正挂着开锁的铜钥匙。']);return}
  // 预览85：2.6 秒真实机械解锁演出（插铜钥匙开锁 → 沉重木刹车杆轰然放下 → 巨型四叶风车震颤提速！）
  wind23.millSeq85={t:0,stage:0};
  burst(WIND_MILL31.x+66,WIND_MILL31.base-58,'#ffe69c',18);
  if(typeof g30Voice==='function')[1046.5,1318.5].forEach((f,k)=>g30Voice(f,k*.09,.3,.014,[1,2],[1,.25]));
  windSay23('插入黄铜钥匙 · 拧开大风车刹车铜锁……',2.4);
  return}
 if(t.k==='telescope31'){
  const first=!windFlag23('vista86');
  if(first){windSet23('vista86');if(typeof g30ChangeDust==='function')g30ChangeDust(40);}
  burst(18100,165,'#ffe8a4',22);
  if(typeof g30Voice==='function')[523.3,659.3,784,1046.5].forEach((f,k)=>g30Voice(f,k*.1,.9,.014,[1,2],[1,.25]));
  openDialogue18('观风星镜 · 云海远眺',[
   '黄铜镜筒越过翻涌的云海，将整座晴檐镇收进澄明光圈：红瓦与青瓦沿崖排开，旧邮亭旁的古钟塔直指晴空。',
   windFlag23('boss')?'钟冠的铜钟在阳光下泛着柔和金光，长街的彩旗与风铃集市正顺着和风一起轻轻摇晃。':'高处的风穿过风车坡与断桥，正静静等着跨崖索道与钟声重新连成一线。',
   first?'你在观风石台刻痕旁拾得前人留给远行客的星屑赠礼（✦ 40 星屑）。':'云海无边，风从这里吹向下一座遥远的岸边。'
  ],{skin:'parchment'});
  return;
 }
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
 }
 wt(dt);if(level!==3||!wind23)return;
 {const R=windRoomAt31();if(R){const v=W/scale;cam=v>=1080?R.x0+500-v/2:Math.max(R.x0-40,Math.min(R.x0+1040-v,player.x-v*.45))}}
 // 预览85：磨坊墙钩摘取钥匙飞行动画
 if(wind23.keyAnim85){wind23.keyAnim85.t+=dt;if(wind23.keyAnim85.t>=.9)wind23.keyAnim85=null;}
 // 预览85：观风台大风车 2.6 秒机械解锁演出
 if(wind23.millSeq85){
  const S=wind23.millSeq85;S.t+=dt;
  if(S.stage<1&&S.t>=.65){S.stage=1;burst(WIND_MILL31.x+66,WIND_MILL31.base-56,'#ffe496',26);shake=Math.max(shake,3);if(typeof g30Voice==='function')g30Voice(659.3,0,.35,.018,[1,2],[1,.25]);}
  if(S.stage<2&&S.t>=1.35){S.stage=2;shake=Math.max(shake,5.5);burst(WIND_MILL31.x,WIND_MILL31.hub,'#fff6dc',36);if(typeof g30Noise==='function')g30Noise(0,1.2,.045,320,.6,'lowpass');}
  if(S.t>=1.35)wind23.millSpin=Math.min(1,(S.t-1.35)/1.25);
  if(S.t>=2.55){wind23.millSeq85=null;windSet23('mill');wind23.millSpin=1;
   if(typeof g30Voice==='function')[196,246.9,293.7,392,587.3].forEach((f,k)=>g30Voice(f,k*.09,2.2,.018,[1,2,3],[1,.3,.1],.04));
   burst(WIND_MILL31.x,WIND_MILL31.hub,'#ffe6a8',44);windSay23('刹车松开了 · 大风车呼啸运转，风力顺着皮带传向对岸绞盘！',4.2);}
 }
 // 预览85：对岸绞盘 2.4 秒机械咬合拉紧演出
 if(wind23.winchSeq85){
  const S=wind23.winchSeq85;S.t+=dt;
  if(S.stage<1&&S.t>=.65){S.stage=1;shake=Math.max(shake,4);burst(8690,566,'#ffd888',24);if(typeof g30Noise==='function')g30Noise(0,1.1,.038,440,.7,'bandpass');}
  if(S.stage<2&&S.t>=1.7){S.stage=2;burst(8650,480,'#8ef5c8',24);if(typeof g30Voice==='function')g30Voice(523.3,0,.45,.018,[1,2],[1,.25]);}
  if(S.t>=2.4){wind23.winchSeq85=null;windSet23('rope');wind23.carGo=1;
   if(typeof g30Voice==='function')[392,493.9,587.3,784].forEach((f,k)=>g30Voice(f,k*.08,1.2,.018,[1,2],[1,.25]));
   burst(8690,550,'#ffe2a8',36);windSay23('牵引索咬合拉紧 · 跨崖索道重新通车，缆车正从晴檐镇驶来！',4.2);}
 }
 // 预览85：东段风铃集市街坊偶遇头顶气泡（不锁移动，鲜活热闹！）
 if(!windRoomAt31()&&typeof openBubble81==='function'){
  const px=player.x+player.w/2,py=player.y+player.h;
  if(Math.abs(py-610)<60){
   if(!wind23.bazGreetA&&Math.abs(px-10580)<85){wind23.bazGreetA=1;openBubble81(10580,535,'挑风铃的姑娘',windFlag23('rope')?'索道通车啦，集市今天挂出了压箱底的琉璃风铃！':'茶摊阿婆今天煮了新摘的云崖蜜桃，走累了去讨一杯呀～',4);}
   if(!wind23.bazGreetB&&Math.abs(px-11440)<85){wind23.bazGreetB=1;openBubble81(11440,535,'听笛的旅商',windFlag23('wishBell85')?'刚挂上的那枚星纹风铃声音真透亮，听得人心里都敞亮！':'东边风铃长廊尽头有座寄愿风铃架，旅人都能亲手挂一枚铃呢。',4);}
  }
 }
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
 // 预览85：精工黄铜齿轮刹车座 + 可动厚木刹车杆 + 铜锁开锁机械演出！
 {
  const mSeq=wind23?.millSeq85,isUnlocked=windFlag23('mill');
  const leverU=isUnlocked?1:(mSeq?Math.max(0,Math.min(1,(mSeq.t-.65)/.75)):0);
  const bx=M.x+68,by=M.base;
  // 木石底座与啮合铜棘轮
  g.fillStyle='#4a3322';g.fillRect(bx-18,by-22,36,22);
  g.save();g.translate(bx,by-26);g.rotate(isUnlocked||leverU>.5?(wind23.millAngle31||0)*3:0);
  g.fillStyle='#b88946';g.beginPath();g.arc(0,0,14,0,7);g.fill();
  for(let k=0;k<8;k++){g.rotate(Math.PI/4);g.fillRect(-2.5,-17,5,5);}
  g.fillStyle='#3d281a';g.beginPath();g.arc(0,0,5,0,7);g.fill();g.restore();
  // 可动粗木刹车杆（从锁死 -0.35rad 轰然扳至松开 +0.58rad！）
  g.save();g.translate(bx,by-22);g.rotate(-.35+leverU*.93);
  g.fillStyle='#784e2e';g.fillRect(-4,-54,8,54);
  g.fillStyle='#d8a84c';g.beginPath();g.arc(0,-54,6,0,7);g.fill();g.restore();
  // 未完全开锁前的黄铜挂锁 + 开锁瞬间旋转的铜钥匙与弹开动画
  if(!isUnlocked&&(!mSeq||mSeq.t<.82)){
   const pop=mSeq&&mSeq.t>=.65?(mSeq.t-.65)/.17:0;
   const lx=bx-8+pop*18,ly=by-58-pop*26;
   g.save();g.translate(lx,ly);g.rotate(pop*1.4);g.globalAlpha=1-pop*.7;
   g.strokeStyle='#e8c468';g.lineWidth=2.5;g.beginPath();g.arc(0,-6,6,Math.PI,0);g.stroke();
   g.fillStyle='#d49b3c';g.fillRect(-8,-6,16,14);g.fillStyle='#3d2614';g.fillRect(-1.5,-1,3,6);
   if(mSeq&&mSeq.t<.65){
    // 正在旋转拧锁的黄铜钥匙！
    g.save();g.translate(0,1);g.rotate(Math.sin(mSeq.t*16)*.55);
    g.fillStyle='#ffe28a';g.fillRect(0,-2,18,4);g.beginPath();g.arc(20,0,5.5,0,7);g.fill();
    g.fillStyle='#d49b3c';g.beginPath();g.arc(20,0,2.2,0,7);g.fill();g.restore();
   }
   g.restore();
  }
 }
 // 叶片（启动中段带轻微震颤提速）
 const shudder=wind23?.millSeq85&&wind23.millSeq85.t>1.1&&wind23.millSeq85.t<1.5?Math.sin(wind23.millSeq85.t*45)*.025:0;
 const ang=(wind23.millAngle31=(wind23.millAngle31||0)+(.002+(wind23.millSpin||0)*.035))+shudder;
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
 else if(n.hat==='bell'){
  g.fillStyle='#5b3a29';g.beginPath();g.arc(cx,hy-49+bob,12,Math.PI*.88,Math.PI*2.12);g.fill();
  g.fillRect(cx-12,hy-48+bob,4,13);g.fillRect(cx+8,hy-48+bob,4,13);
  g.fillStyle='#e5b856';g.beginPath();g.arc(cx+10,hy-52+bob,3.6,0,7);g.fill();
  g.fillStyle='#9fe3d8';g.fillRect(cx+9,hy-48+bob,2,6);
 }
 else{g.fillStyle='#dcd8d0';g.beginPath();g.arc(cx,hy-51+bob,10,Math.PI,0);g.fill();g.beginPath();g.arc(cx-10,hy-54+bob,4.5,0,7);g.fill()}
 // 各自手上的工匠动作
 if(k==='bellshop'){
  const sw=Math.sin(time*2.6)*3;
  g.strokeStyle='#c9984c';g.lineWidth=1.5;g.beginPath();g.moveTo(x+11,hy-25+bob);g.lineTo(x+21+sw*.4,hy-35+bob);g.stroke();
  g.fillStyle='#ffe296';g.beginPath();g.arc(x+21+sw*.4,hy-33+bob,3.5,0,7);g.fill();
 }else if(k==='bakery'){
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
 }else if(k==='bellshop'){
  const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#5d412c');wg.addColorStop(.55,'#7c593c');wg.addColorStop(1,'#8c6646');
  g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
  g.fillStyle='#dfd0b2';g.fillRect(x0,FY-138,1000,138);
  g.fillStyle='#593822';g.fillRect(x0,FY-145,1000,8);
  g.strokeStyle='rgba(104,70,42,.22)';g.lineWidth=1.4;
  for(let x=x0+20;x<x0+990;x+=58){g.beginPath();g.moveTo(x,FY-137);g.lineTo(x,FY);g.stroke();}
  for(const wx of [x0+245,x0+745]){
   g.fillStyle='#4a2d1b';g.beginPath();g.arc(wx,FY-325,52,Math.PI,0);g.lineTo(wx+52,FY-226);g.lineTo(wx-52,FY-226);g.closePath();g.fill();
   const sg=g.createLinearGradient(0,FY-376,0,FY-226);sg.addColorStop(0,'#5492c8');sg.addColorStop(1,'#f2dec0');g.fillStyle=sg;
   g.beginPath();g.arc(wx,FY-325,46,Math.PI,0);g.lineTo(wx+46,FY-232);g.lineTo(wx-46,FY-232);g.closePath();g.fill();
   g.fillStyle='rgba(255,252,244,.65)';g.beginPath();g.ellipse(wx-12+Math.sin(time*.3+wx)*10,FY-312,20,7,0,0,7);g.fill();
   g.strokeStyle='#4a2d1b';g.lineWidth=3;g.beginPath();g.moveTo(wx,FY-371);g.lineTo(wx,FY-232);g.moveTo(wx-46,FY-294);g.lineTo(wx+46,FY-294);g.stroke();
   g.fillStyle='rgba(255,232,184,.08)';g.beginPath();g.moveTo(wx-46,FY-232);g.lineTo(wx+46,FY-232);g.lineTo(wx+108,FY);g.lineTo(wx-18,FY);g.closePath();g.fill();
  }
  g.fillStyle='#482c1a';g.fillRect(x0,FY-412,1000,14);
  for(let b=0;b<9;b++){
   const bx=x0+145+b*88,len=42+(b%3)*20,sw=Math.sin(time*2.2+b*1.1)*6;
   g.strokeStyle='rgba(218,176,104,.75)';g.lineWidth=1.3;g.beginPath();g.moveTo(bx,FY-398);g.lineTo(bx+sw,FY-398+len);g.stroke();
   g.fillStyle=['#e8b85a','#7ecfc8','#e48c78','#f2df9e'][b%4];
   g.beginPath();g.moveTo(bx+sw-6,FY-398+len+10);g.quadraticCurveTo(bx+sw,FY-398+len-4,bx+sw+6,FY-398+len+10);g.closePath();g.fill();
   g.fillStyle='#f6ebd4';g.fillRect(bx+sw-2,FY-398+len+12,4,13);
  }
 }else if(k==='clocktower'){
  // 预览85：古钟塔 · 巨摆殿（庄严拱顶石殿 + 双扇高挑晴空尖拱窗 + 温暖日光束 + 巨型黄铜钟摆与啮合齿轮群）
  const wg=g.createLinearGradient(0,FY-480,0,FY);wg.addColorStop(0,'#1f2838');wg.addColorStop(.55,'#2e394e');wg.addColorStop(1,'#3c4352');
  g.fillStyle=wg;g.fillRect(x0-40,FY-480,1080,480);
  // 砌石砖缝暗纹与石柱
  g.strokeStyle='rgba(16,20,30,.24)';g.lineWidth=1.4;
  for(let y=FY-420;y<FY;y+=44){g.beginPath();g.moveTo(x0,y);g.lineTo(x0+1000,y);g.stroke();}
  for(const px of [x0+160,x0+370,x0+630,x0+840]){
   g.fillStyle='#242c3b';g.fillRect(px-14,FY-460,28,460);
   g.fillStyle='rgba(220,202,168,.12)';g.fillRect(px-14,FY-460,4,460);
  }
  // 顶穹天窗漏光
  const skyB=g.createLinearGradient(0,FY-460,0,FY);skyB.addColorStop(0,'rgba(255,232,174,.22)');skyB.addColorStop(1,'rgba(255,232,174,0)');
  g.fillStyle=skyB;g.beginPath();g.moveTo(x0+430,FY-460);g.lineTo(x0+570,FY-460);g.lineTo(x0+650,FY);g.lineTo(x0+350,FY);g.closePath();g.fill();
  // 左右高挑拱窗
  for(const wx of [x0+265,x0+735]){
   g.fillStyle='#19202e';g.beginPath();g.arc(wx,FY-342,42,Math.PI,0);g.lineTo(wx+42,FY-205);g.lineTo(wx-42,FY-205);g.closePath();g.fill();
   const sg=g.createLinearGradient(0,FY-384,0,FY-205);sg.addColorStop(0,'#4f8ec7');sg.addColorStop(1,'#f2d8b2');
   g.fillStyle=sg;g.beginPath();g.arc(wx,FY-342,36,Math.PI,0);g.lineTo(wx+36,FY-211);g.lineTo(wx-36,FY-211);g.closePath();g.fill();
   g.strokeStyle='#19202e';g.lineWidth=3;g.beginPath();g.moveTo(wx,FY-378);g.lineTo(wx,FY-211);g.moveTo(wx-36,FY-295);g.lineTo(wx+36,FY-295);g.stroke();
   g.fillStyle='rgba(255,234,186,.08)';g.beginPath();g.moveTo(wx-36,FY-211);g.lineTo(wx+36,FY-211);g.lineTo(wx+96,FY);g.lineTo(wx-24,FY);g.closePath();g.fill();
  }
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
 // 地板（随屋微调木色/古石色）
 const fCol=k==='clocktower'?'#353b47':k==='clock'?'#3e2d22':k==='lamp'?'#4a2824':k==='kite'?'#5c4a38':k==='mill'?'#544838':'#734c2d';
 const pCol=k==='clocktower'?'#464e5e':k==='clock'?'#4f3b2c':k==='lamp'?'#5d352e':k==='kite'?'#6e5944':k==='mill'?'#635643':'#885b37';
 g.fillStyle=fCol;g.fillRect(x0-40,FY,1080,140);g.fillStyle=pCol;for(let x=x0-40;x<x0+1040;x+=88)g.fillRect(x,FY+2,84,10);
 g.fillStyle=k==='clocktower'?'#8d97a8':k==='clock'?'#8a7052':'#b48658';g.fillRect(x0-40,FY,1080,3);
 // 通用吊灯（灯匠的家用自己的星灯串）
 const lamps=k==='bakery'?[x0+310,x0+620]:k==='bellshop'?[x0+385,x0+605]:k==='clocktower'?[x0+325,x0+675]:k==='kite'?[x0+280,x0+740]:k==='clock'?[x0+240,x0+720]:k==='mill'?[x0+340,x0+790]:[];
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
  // 揉面台、面粉麻袋与壁挂铜锅
  g.fillStyle='#6d4428';g.fillRect(x0+344,FY-40,92,40);g.fillStyle='#523019';g.fillRect(x0+348,FY-34,84,28);
  g.fillStyle='#f6eee0';g.fillRect(x0+348,FY-43,84,5);
  // 撒粉案板 + 擀面杖 + 小面团
  g.fillStyle='#d4b07c';g.fillRect(x0+366,FY-46,42,3);
  g.fillStyle='#f9f2e2';g.beginPath();g.ellipse(x0+387,FY-48,11,5,0,0,7);g.fill();
  g.fillStyle='#a67442';g.fillRect(x0+398,FY-49,18,3.5);
  // 束口面粉麻袋
  g.fillStyle='#dfd0b2';g.beginPath();g.ellipse(x0+316,FY-16,19,17,0,0,7);g.fill();
  g.fillStyle='#c4ae86';g.fillRect(x0+308,FY-34,16,5);g.fillStyle='#a84434';g.fillRect(x0+307,FY-30,18,3);
  // 壁挂铜锅（增添烘培坊烟火质感）
  for(let p=0;p<2;p++){const px=x0+606+p*36,py=FY-182;g.strokeStyle='#4a2e1e';g.lineWidth=2;g.beginPath();g.moveTo(px,py-14);g.lineTo(px,py);g.stroke();g.fillStyle='#b86c3b';g.beginPath();g.arc(px,py+10,11-p*2,0,7);g.fill();g.fillStyle='#e5a468';g.beginPath();g.arc(px-3,py+7,4,0,7);g.fill();}
  // 预览82：绘本手绘级多形态烘焙（彻底告别粗糙纯色黄椭圆！）
  const drawBoule82=(bx,by,r)=>{
   const bg=g.createRadialGradient(bx-3,by-4,2,bx,by,r+2);bg.addColorStop(0,'#f6d48c');bg.addColorStop(.65,'#cf8438');bg.addColorStop(1,'#87471c');
   g.fillStyle=bg;g.beginPath();g.arc(bx,by+1,r,Math.PI,0);g.lineTo(bx+r,by+4);g.quadraticCurveTo(bx,by+7,bx-r,by+4);g.closePath();g.fill();
   g.strokeStyle='#6d3614';g.lineWidth=1.2;g.stroke();
   // 割包焦脆裂纹 + 轻撒面粉
   g.strokeStyle='#fae8bc';g.lineWidth=1.4;g.beginPath();g.moveTo(bx-6,by-r*.55);g.lineTo(bx-2,by-2);g.moveTo(bx+1,by-r*.65);g.lineTo(bx+5,by-2);g.stroke();
  };
  const drawCroissant82=(cx,cy)=>{
   g.save();g.translate(cx,cy);
   g.fillStyle='#d88834';g.beginPath();g.moveTo(-13,3);g.quadraticCurveTo(-7,-11,0,-9);g.quadraticCurveTo(7,-11,13,3);g.quadraticCurveTo(7,1,0,-1);g.quadraticCurveTo(-7,1,-13,3);g.closePath();g.fill();
   g.fillStyle='#f4c268';g.beginPath();g.ellipse(0,-4,6.5,4.2,0,0,7);g.fill();
   g.strokeStyle='#8c4a1a';g.lineWidth=1.1;g.beginPath();g.moveTo(-5,-7);g.lineTo(-4,-1);g.moveTo(5,-7);g.lineTo(4,-1);g.stroke();
   g.restore();
  };
  // 下层架：乡村割包欧包 + 编织法棍篮
  for(let m=0;m<3;m++)drawBoule82(x0+242+m*42,FY-110,13);
  g.fillStyle='#9b6b3a';g.fillRect(x0+362,FY-116,32,12);g.strokeStyle='#6e4620';g.lineWidth=1.2;g.strokeRect(x0+362,FY-116,32,12);
  for(let b=0;b<3;b++){g.save();g.translate(x0+370+b*8,FY-116);g.rotate(-.28+b*.24);g.fillStyle='#df9c46';g.beginPath();g.ellipse(0,-9,4,13,0,0,7);g.fill();g.strokeStyle='#f7dfb0';g.lineWidth=1;g.beginPath();g.moveTo(-2,-13);g.lineTo(2,-10);g.moveTo(-2,-6);g.lineTo(2,-3);g.stroke();g.restore();}
  // 中层架：金黄星角可颂
  for(let m=0;m<5;m++)drawCroissant82(x0+452+m*35,FY-202);
  // 窑边架：刚出炉冒热气的圆欧包
  for(let m=0;m<2;m++)drawBoule82(x0+692+m*38,FY-144,12);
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
  // 预览85：精工手绘木牌铜钩 + 雕花大风车黄铜刹车钥匙（带轻晃红流苏与微光呼吸提示，等玩家亲手摘下！）
  g.fillStyle='#4a2e1a';g.fillRect(x0+360,FY-182,34,42);g.strokeStyle='#b88a4a';g.lineWidth=1.4;g.strokeRect(x0+362,FY-180,30,38);
  g.fillStyle='#c99a4c';g.beginPath();g.arc(x0+377,FY-168,3.2,0,7);g.fill();
  if(!windFlag23('millKey')){
   const sw=Math.sin(time*2.4)*.08;
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.38+.14*Math.sin(time*3.2);g.drawImage(WIND_GLASS31,x0+345,FY-190,64,64);g.restore();
   g.save();g.translate(x0+377,FY-166);g.rotate(sw);
   // 钥匙环与雕花柄
   g.strokeStyle='#f2c85c';g.lineWidth=3.2;g.beginPath();g.arc(0,4,7.5,0,7);g.stroke();
   g.fillStyle='#e5b244';g.fillRect(-2.2,11,4.4,24);g.fillRect(2,24,6.5,3.2);g.fillRect(2,30,5,3.2);
   g.fillStyle='#fff6d2';g.fillRect(-1,12,1.4,18);
   // 系在钥匙环上的朱红编织穗子
   g.strokeStyle='#c94234';g.lineWidth=2.4;g.beginPath();g.moveTo(-6,6);g.quadraticCurveTo(-13,16,-11+Math.sin(time*3.2)*2,27);g.stroke();
   g.fillStyle='#e85c4a';g.beginPath();g.arc(-11+Math.sin(time*3.2)*2,28,3,0,7);g.fill();
   g.restore();
  }
  if(wind23.keyAnim85){
   // 摘下瞬间：黄铜钥匙划出金色弧线飞向主角手心！
   const A=wind23.keyAnim85,u=Math.min(1,A.t/.85),e=1-Math.pow(1-u,3);
   const tx=player.x+player.w/2,ty=player.y+18;
   const kx=A.sx+(tx-A.sx)*e,ky=A.sy+(ty-A.sy)*e-Math.sin(u*Math.PI)*56;
   g.save();g.translate(kx,ky);g.rotate(u*Math.PI*2);g.globalAlpha=1-u*.3;
   g.strokeStyle='#ffe28a';g.lineWidth=3.4;g.beginPath();g.arc(0,-6,8,0,7);g.stroke();
   g.fillStyle='#f4c652';g.fillRect(-2.2,2,4.4,22);g.fillRect(2,14,6,3);g.fillRect(2,20,5,3);
   g.restore();
  }
  // 谷袋与双层床架
  for(let b=0;b<2;b++){g.fillStyle='#d4c298';g.beginPath();g.ellipse(x0+196+b*24,FY-20,16,20,0,0,7);g.fill()}
  g.fillStyle='#5c4028';g.fillRect(x0+722,FY-225,8,225);g.fillRect(x0+910,FY-225,8,225);
  g.fillStyle='#e8dcc0';g.fillRect(x0+730,FY-84,180,22);g.fillStyle='#b86e54';g.fillRect(x0+774,FY-86,120,16);
  g.fillStyle='#f0e4cc';g.fillRect(x0+730,FY-210,180,15);g.fillStyle='#5d7e8a';g.fillRect(x0+766,FY-212,132,14);g.fillStyle='#fff6e6';g.fillRect(x0+736,FY-220,34,12);
 }else if(k==='bellshop'){
  // 壁挂式三层胡桃木珍宝货架（抬高至腰线以上 FY-286..FY-104，让下方晴铃清晰立体不粘背景）
  const sx=x0+382,sw=236,owned=id=>typeof G30!=='undefined'&&G30.skills.includes(id);
  g.fillStyle='#4a2c19';g.fillRect(sx,FY-286,sw,182);
  g.fillStyle='#5c3a22';g.fillRect(sx+9,FY-277,sw-18,164);
  g.strokeStyle='rgba(232,198,142,.26)';g.lineWidth=1.2;g.strokeRect(sx+11,FY-275,sw-22,160);
  // 下方木托架
  g.fillStyle='#4a2c19';g.fillRect(sx+26,FY-104,10,16);g.fillRect(sx+sw-36,FY-104,10,16);
  for(const ly of [FY-222,FY-162,FY-111]){
   g.fillStyle='#73492a';g.fillRect(sx+6,ly,sw-12,8);
   g.fillStyle='#b8864e';g.fillRect(sx+6,ly,sw-12,2);
  }
  const soldTag=(tx,ty)=>{g.fillStyle='#a8362a';g.fillRect(tx-8,ty-10,16,10);g.fillStyle='#f8ebd0';g.fillRect(tx-5,ty-6,10,2);};
  if(!owned('bell_magnet')){g.fillStyle='#f0c45c';g.beginPath();g.arc(sx+64,FY-238,11,Math.PI,0);g.lineTo(sx+77,FY-224);g.lineTo(sx+51,FY-224);g.closePath();g.fill();g.fillStyle='#fff6d4';g.beginPath();g.arc(sx+64,FY-223,3,0,7);g.fill();}else soldTag(sx+64,FY-223);
  if(!owned('bell_stride')){g.fillStyle='#5ebcb2';g.beginPath();g.ellipse(sx+168,FY-232,22,8,-.18,0,7);g.fill();g.strokeStyle='#d6f8f0';g.lineWidth=1.5;g.beginPath();g.moveTo(sx+150,FY-230);g.lineTo(sx+186,FY-234);g.stroke();}else soldTag(sx+168,FY-223);
  if(!owned('bell_chime')){g.fillStyle='#d48a46';g.beginPath();g.arc(sx+48,FY-178,10,Math.PI,0);g.lineTo(sx+60,FY-164);g.lineTo(sx+36,FY-164);g.closePath();g.fill();}else soldTag(sx+48,FY-163);
  if(!owned('bell_shard')){
   g.fillStyle='rgba(255,156,184,.34)';g.beginPath();g.arc(sx+118,FY-176,15,0,7);g.fill();
   g.fillStyle='#ff8eb0';g.beginPath();g.moveTo(sx+118,FY-166);g.lineTo(sx+110,FY-176);g.lineTo(sx+118,FY-184);g.lineTo(sx+126,FY-176);g.closePath();g.fill();
   g.strokeStyle='rgba(255,248,236,.58)';g.lineWidth=1.2;g.beginPath();g.arc(sx+118,FY-163,16,Math.PI,0);g.stroke();
  }else soldTag(sx+118,FY-163);
  if(!owned('bell_map')){g.fillStyle='#ebd7ad';g.fillRect(sx+162,FY-176,34,11);g.fillStyle='#a84232';g.fillRect(sx+177,FY-176,4,11);}else soldTag(sx+179,FY-163);
  // 货架下层手绘小摆件（风铃盒、铜铃瓶、手账卷）
  g.fillStyle='#c99352';g.fillRect(sx+26,FY-134,30,23);g.fillStyle='#8c4334';g.fillRect(sx+38,FY-134,6,23);
  g.fillStyle='#78c8c0';g.beginPath();g.arc(sx+118,FY-123,11,0,7);g.fill();g.fillStyle='#e8d5b0';g.fillRect(sx+114,FY-137,8,6);
  g.fillStyle='#ebd7ad';g.fillRect(sx+164,FY-128,38,17);g.fillStyle='#b8864e';g.fillRect(sx+164,FY-122,38,2);
  for(let j=0;j<4;j++){g.fillStyle=['#78c8c0','#e8a65a','#d87468','#9ab4e8'][j];g.fillRect(x0+228+j*32,FY-140,14,22);g.fillStyle='#5c3a22';g.fillRect(x0+231+j*32,FY-144,8,4);}
  for(let j=0;j<3;j++){g.fillStyle=['#e8b85a','#7ecfc8','#d87468'][j];g.beginPath();g.arc(x0+696+j*44,FY-132,12,0,7);g.fill();g.strokeStyle='#5c3a22';g.lineWidth=1.4;g.stroke();}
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
 }else if(k==='clocktower'){
  // 预览85：古钟塔 · 巨摆殿核心机关（三组啮合古铜巨轮 + 庄严主钟摆 + 左手记石台 + 中央塔顶检修绳梯）
  const bossDone=windFlag23('boss'),rideDone=windFlag23('ride');
  const drawGear=(gx,gy,r,teeth,ang,col)=>{
   g.save();g.translate(gx,gy);g.rotate(ang);
   g.strokeStyle=col;g.lineWidth=6;g.beginPath();g.arc(0,0,r,0,7);g.stroke();
   g.fillStyle=col;for(let t=0;t<teeth;t++){g.rotate(Math.PI*2/teeth);g.fillRect(-3.5,-r-7,7,9);}
   g.lineWidth=3;for(let s=0;s<6;s++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,r);g.stroke();}
   g.fillStyle='#242c3b';g.beginPath();g.arc(0,0,r*.24,0,7);g.fill();g.stroke();g.restore();
  };
  const gt=bossDone?time*.48:Math.sin(time*.7)*.05;
  drawGear(x0+425,FY-292,58,12,gt,bossDone?'#cfa052':'#7a6a58');
  drawGear(x0+565,FY-250,44,10,-gt*1.3,bossDone?'#dfba6e':'#8a7864');
  drawGear(x0+512,FY-368,36,9,gt*1.6,bossDone?'#b8883e':'#6d5e4e');
  // 巨型黄铜主钟摆
  const pAng=bossDone?Math.sin(time*1.55)*.28:Math.sin(time*.8)*.04;
  g.save();g.translate(x0+500,FY-442);g.rotate(pAng);
  g.fillStyle='#b88842';g.fillRect(-3.5,0,7,322);
  g.fillStyle='#e5bc64';g.beginPath();g.arc(0,326,30,0,7);g.fill();
  g.strokeStyle='#7a5220';g.lineWidth=3;g.stroke();
  g.fillStyle='#fff4d2';g.beginPath();g.arc(0,326,11,0,7);g.fill();
  if(bossDone){g.globalCompositeOperation='lighter';g.globalAlpha=.34+.1*Math.sin(time*3);g.drawImage(WIND_GLASS31,-64,262,128,128);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
  g.restore();
  // 中央「塔顶检修绳梯」（索道修通/击败 Boss 后垂落至地面供直登钟楼高台！）
  const ladderOpen=rideDone||bossDone,botY=ladderOpen?FY-6:FY-246;
  g.strokeStyle='#9a7446';g.lineWidth=3;
  g.beginPath();g.moveTo(x0+482,FY-460);g.lineTo(x0+482,botY);g.moveTo(x0+518,FY-460);g.lineTo(x0+518,botY);g.stroke();
  g.fillStyle='#b88a54';for(let ly=FY-436;ly<botY-6;ly+=24)g.fillRect(x0+480,ly,40,4.5);
  if(ladderOpen){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.32+.1*Math.sin(time*2.6);g.drawImage(WIND_GLASS31,x0+452,FY-88,96,96);g.restore();
  }else{
   // 卷在半空的绳捆
   g.fillStyle='#8c663b';g.beginPath();g.ellipse(x0+500,botY+4,24,10,0,0,7);g.fill();
  }
  // 左侧石雕读经台 + 《古钟塔修缮手记》（inspect）
  g.fillStyle='#5c5654';g.fillRect(x0+242,FY-52,26,52);g.fillRect(x0+230,FY-58,50,8);
  g.fillStyle='#f4e6c4';g.beginPath();g.moveTo(x0+234,FY-58);g.lineTo(x0+255,FY-66);g.lineTo(x0+276,FY-58);g.lineTo(x0+272,FY-50);g.lineTo(x0+238,FY-50);g.closePath();g.fill();
  g.strokeStyle='#8c6a3c';g.lineWidth=1.2;g.stroke();
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.28;g.drawImage(WIND_GLASS31,x0+215,FY-104,80,80);g.restore();
 }
 // 出口门
 g.fillStyle='#4a2e1e';g.fillRect(x0+76,FY-130,68,130);g.fillStyle='#6a4430';g.fillRect(x0+82,FY-124,56,124);g.fillStyle='#e8c080';g.fillRect(x0+128,FY-66,5,6);
 g.globalCompositeOperation='lighter';g.globalAlpha=.25;g.drawImage(WIND_GLASS31,x0+60,FY-60,100,100);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 // 宝箱
 if(R.chest){const open=windFlag23('chest'+i),cx=x0+880;g.fillStyle='#6a4024';g.fillRect(cx-30,FY-40,60,40);g.fillStyle='#d8a848';g.fillRect(cx-30,FY-24,60,4);g.fillRect(cx-4,FY-30,8,10);
  g.fillStyle='#7a4a2a';if(open){g.fillRect(cx-30,FY-62,60,10)}else{g.beginPath();g.moveTo(cx-30,FY-40);g.quadraticCurveTo(cx,FY-58,cx+30,FY-40);g.closePath();g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.15*Math.sin(time*3);g.drawImage(WIND_GLASS31,cx-30,FY-70,60,60);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
 if(R.npc)windNpc31(x0+R.npcX,FY,R.npc,R);
 if(k==='bellshop'){
  // 胡桃木柜台前景（晴铃站在柜台后，旅人站在柜台前，账簿与铜摇铃置于台面）
  g.fillStyle='#5d3921';g.fillRect(x0+412,FY-29,166,29);
  g.fillStyle='#784d2e';g.fillRect(x0+420,FY-24,150,19);
  g.fillStyle='#e8d5b0';g.fillRect(x0+406,FY-34,178,5);
  g.fillStyle='#b88e58';g.fillRect(x0+406,FY-29,178,2);
  g.fillStyle='#f6ebd4';g.fillRect(x0+438,FY-40,34,6);g.strokeStyle='#7a532e';g.lineWidth=1.2;g.strokeRect(x0+438,FY-40,34,6);
  g.fillStyle='#e0b052';g.beginPath();g.arc(x0+544,FY-34,6.5,Math.PI,0);g.closePath();g.fill();g.fillRect(x0+542,FY-42,4,2);
 }
 g.restore();
}
// ===== 预览85：东段「风铃集市」（x=9600..12260）实景三大市集地标、风铃长廊与热闹街坊 =====
function windBazaarDraw85(){
 if(!wVisible(9600,12350,240,630))return;
 const FY=610;
 g.save();
 // 1. 两段扎根地面的实木暖灯彩旗拱线（x=9740..10740 与 x=10740..11500，绝不浮空！）
 for(const px of [9740,10740,11500]){
  g.fillStyle='#5a3b24';g.fillRect(px-5,FY-224,10,224);g.fillStyle='#8c623d';g.fillRect(px-4,FY-224,3,224);
  g.fillStyle='#3d2616';g.fillRect(px-10,FY-8,20,8);
  g.fillStyle='#ffe098';g.beginPath();g.arc(px,FY-228,6,0,7);g.fill();
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.42;g.drawImage(WIND_GLASS31,px-34,FY-262,68,68);g.restore();
 }
 for(const [x0,x1] of [[9740,10740],[10740,11500]]){
  g.strokeStyle='#4a3628';g.lineWidth=1.6;g.beginPath();g.moveTo(x0,FY-218);g.quadraticCurveTo((x0+x1)/2,FY-182,x1,FY-218);g.stroke();
  for(let i=1;i<=9;i++){
   const t=i/10,fx=x0+(x1-x0)*t,fy=FY-218+36*4*t*(1-t),sw=Math.sin(time*3+i)*2;
   g.fillStyle=['#e86b58','#f2c95c','#6bc2ba','#f4e6ca','#8ab4e6'][i%5];
   g.beginPath();g.moveTo(fx-6,fy);g.lineTo(fx+6,fy);g.lineTo(fx+sw,fy+16);g.closePath();g.fill();
  }
 }
 // 2. 摊位一：「云釉陶笛摊」（x=10080..10240，陶笛艺匠吹奏）
 if(wVisible(10020,10300,420,620)){
  const sx=10080,sw=160;
  // 落地木柱 + 蓝白条纹篷
  g.fillStyle='#5b3a22';g.fillRect(sx+6,FY-128,7,128);g.fillRect(sx+sw-13,FY-128,7,128);
  for(let i=0;i<8;i++){g.fillStyle=i%2?'#f4ebd6':'#3c7da8';g.fillRect(sx+i*20,FY-134,20,22);g.beginPath();g.arc(sx+i*20+10,FY-112,10,0,Math.PI);g.fill();}
  g.fillStyle='#4a2e1a';g.fillRect(sx-2,FY-138,sw+4,5);
  // 摊主陶笛艺匠
  const nx=sx+78,bob=Math.sin(time*2.6)*1.2;
  g.fillStyle='#2e5d7a';g.beginPath();g.moveTo(nx-13,FY-38);g.lineTo(nx-10,FY-70+bob);g.lineTo(nx+10,FY-70+bob);g.lineTo(nx+13,FY-38);g.closePath();g.fill();
  g.fillStyle='#f6e2d0';g.beginPath();g.arc(nx,FY-80+bob,10,0,7);g.fill();
  g.fillStyle='#3d2a20';g.beginPath();g.arc(nx,FY-84+bob,10,Math.PI,0);g.fill();
  g.fillStyle='#68b8d8';g.beginPath();g.ellipse(nx+8,FY-75+bob,6,3.5,.2,0,7);g.fill();
  // 飘浮小音符
  const nt=(time*.8)%1;g.fillStyle='rgba(255,244,210,'+(1-nt)*.85+')';g.font='bold 13px system-ui';g.fillText('♪',nx+18+nt*18,FY-86-nt*24);
  // 木柜台 + 格子桌布 + 5 只彩釉陶笛
  g.fillStyle='#6c4529';g.fillRect(sx+8,FY-42,sw-16,42);g.fillStyle='#e8eff6';g.fillRect(sx+6,FY-46,sw-12,8);g.fillStyle='#4a88b5';g.fillRect(sx+6,FY-41,sw-12,3);
  for(let j=0;j<5;j++){g.fillStyle=['#62b8d8','#f2c864','#e87c6c','#86d4c4','#a2b4e8'][j];g.beginPath();g.ellipse(sx+26+j*27,FY-50,8,4.8,-.15,0,7);g.fill();g.fillStyle='#fff';g.fillRect(sx+24+j*27,FY-52,2,2);}
  g.fillStyle='#4a2e1a';g.fillRect(sx+32,FY-156,96,19);g.fillStyle='#f6ebd4';g.fillRect(sx+35,FY-153,90,13);
  g.fillStyle='#2b536e';g.font='bold 11px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('云釉陶笛摊',sx+80,FY-143);
 }
 // 3. 摊位二：「晴空果茶摊」（x=10990..11150，茶摊阿婆 + 冒白气铜壶 + 蜜桃茶罐）
 if(wVisible(10920,11220,420,620)){
  const sx=10990,sw=160;
  g.fillStyle='#5b3a22';g.fillRect(sx+6,FY-128,7,128);g.fillRect(sx+sw-13,FY-128,7,128);
  for(let i=0;i<8;i++){g.fillStyle=i%2?'#f7edd8':'#c85b44';g.fillRect(sx+i*20,FY-134,20,22);g.beginPath();g.arc(sx+i*20+10,FY-112,10,0,Math.PI);g.fill();}
  g.fillStyle='#4a2e1a';g.fillRect(sx-2,FY-138,sw+4,5);
  // 茶摊阿婆
  const nx=sx+82,bob=Math.sin(time*2.1)*1.1;
  g.fillStyle='#9c4c3c';g.beginPath();g.moveTo(nx-14,FY-38);g.lineTo(nx-10,FY-70+bob);g.lineTo(nx+10,FY-70+bob);g.lineTo(nx+14,FY-38);g.closePath();g.fill();
  g.fillStyle='#f6e6d6';g.fillRect(nx-8,FY-66+bob,16,22);
  g.fillStyle='#f6e2d0';g.beginPath();g.arc(nx,FY-80+bob,10,0,7);g.fill();
  g.fillStyle='#e2dcd4';g.beginPath();g.arc(nx,FY-84+bob,10,Math.PI,0);g.fill();g.beginPath();g.arc(nx-9,FY-87+bob,4.5,0,7);g.fill();
  // 木茶柜 + 冒热气铜茶壶 + 蜜桃罐与釉瓷茶杯
  g.fillStyle='#6c4529';g.fillRect(sx+8,FY-42,sw-16,42);g.fillStyle='#e8d4b2';g.fillRect(sx+6,FY-46,sw-12,6);
  // 铜壶与热气
  g.fillStyle='#d48a42';g.beginPath();g.ellipse(sx+38,FY-54,11,8,0,0,7);g.fill();g.strokeStyle='#b86e2e';g.lineWidth=2;g.beginPath();g.arc(sx+38,FY-58,8,Math.PI,0);g.stroke();
  for(let s=0;s<3;s++){const st=(time*.7+s*.33)%1;g.fillStyle='rgba(255,250,240,'+(1-st)*.5+')';g.beginPath();g.arc(sx+38+Math.sin(time*3+s)*4,FY-64-st*22,3+st*3,0,7);g.fill();}
  // 蜜桃罐与茶杯
  g.fillStyle='#ff9f84';g.beginPath();g.arc(sx+110,FY-52,6.5,0,7);g.arc(sx+123,FY-52,6.5,0,7);g.fill();
  g.fillStyle='#78b8a8';g.fillRect(sx+64,FY-54,9,8);g.fillRect(sx+78,FY-54,9,8);
  g.fillStyle='#4a2e1a';g.fillRect(sx+32,FY-156,96,19);g.fillStyle='#f6ebd4';g.fillRect(sx+35,FY-153,90,13);
  g.fillStyle='#8c3828';g.font='bold 11px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('晴空果茶摊',sx+80,FY-143);
 }
 // 4. 地标三：「彩羽风铃长廊」（x=11520..11880，三根落地实木柱 + 雕檐顶梁 + 14 串波浪摇曳的彩釉风铃！）
 if(wVisible(11480,11940,360,620)){
  const ax=11520,aw=360;
  for(const px of [ax,ax+aw/2,ax+aw]){
   g.fillStyle='#5c3a22';g.fillRect(px-6,FY-182,12,182);g.fillStyle='#8c6240';g.fillRect(px-4,FY-182,3,182);
   g.fillStyle='#3d2616';g.fillRect(px-11,FY-9,22,9);
  }
  // 飞檐木拱梁
  g.fillStyle='#4a2d1a';g.fillRect(ax-14,FY-190,aw+28,12);
  g.fillStyle='#9c3e2e';g.fillRect(ax-18,FY-198,aw+36,8);g.fillStyle='#f2d49c';g.fillRect(ax-14,FY-190,aw+28,2);
  // 14 串随风波浪起伏的琉璃/黄铜/青瓷风铃！
  for(let i=0;i<14;i++){
   const bx=ax+16+i*25,len=28+(i%3)*12,sw=Math.sin(time*2.8+i*.55)*6;
   g.strokeStyle='rgba(232,196,126,.8)';g.lineWidth=1.2;g.beginPath();g.moveTo(bx,FY-178);g.lineTo(bx+sw,FY-178+len);g.stroke();
   g.fillStyle=['#f2c85c','#76cfc6','#eb7c6c','#9ab8ee','#f4e2a8'][i%5];
   g.beginPath();g.moveTo(bx+sw-5.5,FY-178+len+9);g.quadraticCurveTo(bx+sw,FY-178+len-3,bx+sw+5.5,FY-178+len+9);g.closePath();g.fill();
   g.fillStyle='#fbf0da';g.fillRect(bx+sw-1.8,FY-178+len+10,3.6,11);
  }
 }
 // 5. 地标四：「旅人寄愿风铃架」（x=11960..12060，挂上旅人专属星纹风铃后永久悬于此！）
 if(wVisible(11920,12120,440,620)){
  const rx=11960,rw=100;
  g.fillStyle='#5c3a22';g.fillRect(rx+6,FY-126,8,126);g.fillRect(rx+rw-14,FY-126,8,126);
  g.fillStyle='#4a2d1a';g.fillRect(rx-4,FY-132,rw+8,9);g.fillRect(rx+6,FY-78,rw-12,5);
  // 街坊们的木愿风铃
  for(let j=0;j<4;j++){
   const bx=rx+20+j*16,sw=Math.sin(time*2.6+j*1.2)*3;
   g.strokeStyle='#b88e50';g.lineWidth=1.2;g.beginPath();g.moveTo(bx,FY-123);g.lineTo(bx+sw,FY-104);g.stroke();
   g.fillStyle=['#e8b85a','#7ecfc8','#e48c78','#a2b8e8'][j];g.beginPath();g.arc(bx+sw,FY-101,4.5,0,7);g.fill();
   g.fillStyle='#f6ebd4';g.fillRect(bx+sw-2,FY-96,4,10);
  }
  // 旅人亲手挂上的星纹银金风铃（挂上后璀璨闪烁！）
  if(windFlag23('wishBell85')){
   const bx=rx+rw-24,sw=Math.sin(time*3.2)*4;
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5+.15*Math.sin(time*3.4);g.drawImage(WIND_GLASS31,bx-28,FY-126,56,56);g.restore();
   g.strokeStyle='#ffe89c';g.lineWidth=1.6;g.beginPath();g.moveTo(bx,FY-123);g.lineTo(bx+sw,FY-100);g.stroke();
   g.fillStyle='#ffe28a';g.beginPath();g.moveTo(bx+sw-7,FY-91);g.quadraticCurveTo(bx+sw,FY-105,bx+sw+7,FY-91);g.closePath();g.fill();
   g.fillStyle='#fff9e4';g.fillRect(bx+sw-2.5,FY-90,5,13);
  }
  g.fillStyle='#4a2e1a';g.fillRect(rx+6,FY-150,88,17);g.fillStyle='#f6ebd4';g.fillRect(rx+9,FY-147,82,11);
  g.fillStyle='#5c381c';g.font='bold 10.5px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('寄愿风铃架',rx+50,FY-138);
 }
 // 6. 两位悠闲逛集的街坊（挑风铃的姑娘 x=10580 / 听笛的旅商 x=11440）
 for(const [vx,col,hair] of [[10580,'#d47a6a','#4a2e22'],[11440,'#4f7c6c','#2c3648']]){
  if(!wVisible(vx-40,vx+40,FY-90,FY+10))continue;
  const bob=Math.sin(time*2.2+vx)*1.2;
  g.fillStyle='rgba(0,0,0,.16)';g.beginPath();g.ellipse(vx,FY,14,3.5,0,0,7);g.fill();
  g.fillStyle=col;g.beginPath();g.moveTo(vx-12,FY);g.lineTo(vx-9,FY-32+bob);g.lineTo(vx+9,FY-32+bob);g.lineTo(vx+12,FY);g.closePath();g.fill();
  g.fillStyle='#f6e2d0';g.beginPath();g.arc(vx,FY-42+bob,9.5,0,7);g.fill();
  g.fillStyle=hair;g.beginPath();g.arc(vx,FY-46+bob,9.5,Math.PI,0);g.fill();
  g.fillStyle='#2a2024';g.fillRect(vx-4,FY-43+bob,2,2);g.fillRect(vx+2,FY-43+bob,2,2);
 }
 g.restore();
}
// ===== 预览86：风车坡与观风台（x=13300..19000）完整云崖风物景观（彻底告别“烂尾楼”空旷感，全实木落地零浮板！） =====
function windHighlandDraw86(){
 if(!wVisible(13250,19100,-240,560))return;
 g.save();
 // 1. 给风车坡与大风车周围 5 处高台补画实打实落地的木架/斜撑（告别蓝天光秃浮板！）
 const scaffolds=[
  [14400,250,140,350,0],[15150,190,120,220,0],
  [16360,90,130,220,1],[16760,-10,130,220,-1],[16540,-130,150,220,0]
 ];
 for(const [sx,sy,sw,baseY,braceDir] of scaffolds){
  if(!wVisible(sx-40,sx+sw+40,sy-30,baseY+10))continue;
  if(braceDir===0&&sy>-80){
   // 落地双木柱 + 交叉斜撑
   for(const px of [sx+14,sx+sw-20]){
    g.fillStyle='#5c3d28';g.fillRect(px,sy+10,7,baseY-sy-10);
    g.fillStyle='#8c6242';g.fillRect(px+1,sy+10,2,baseY-sy-10);
    g.fillStyle='#3d2616';g.fillRect(px-3,baseY-6,13,6);
   }
   g.strokeStyle='#6e4b30';g.lineWidth=2.5;
   g.beginPath();g.moveTo(sx+17,sy+14);g.lineTo(sx+sw-17,baseY-10);g.moveTo(sx+sw-17,sy+14);g.lineTo(sx+17,baseY-10);g.stroke();
  }else if(braceDir!==0){
   // 锚入大风车塔身的粗木斜撑托架（左台向右撑入塔壁，右台向左撑入塔壁）
   const wallX=braceDir>0?sx+sw-6:sx+6,farX=braceDir>0?sx+14:sx+sw-14;
   g.fillStyle='#3e3338';g.fillRect(wallX-4,sy+6,8,64);
   g.strokeStyle='#5c3d28';g.lineWidth=6;g.beginPath();g.moveTo(farX,sy+10);g.lineTo(wallX,sy+62);g.stroke();
   g.strokeStyle='#8c6242';g.lineWidth=2;g.beginPath();g.moveTo(farX,sy+9);g.lineTo(wallX,sy+60);g.stroke();
  }else{
   // 顶层风车检修挑台：双斜木梁牢牢撑在大风车塔壁两侧
   g.strokeStyle='#5c3d28';g.lineWidth=5;
   g.beginPath();g.moveTo(sx+16,sy+10);g.lineTo(sx+46,sy+58);g.moveTo(sx+sw-16,sy+10);g.lineTo(sx+sw-46,sy+58);g.stroke();
  }
  // 细木护栏
  g.strokeStyle='#7a5336';g.lineWidth=2;
  for(let rx=sx+8;rx<sx+sw-4;rx+=24){g.beginPath();g.moveTo(rx,sy);g.lineTo(rx,sy-16);g.stroke();}
  g.beginPath();g.moveTo(sx+4,sy-16);g.lineTo(sx+sw-4,sy-16);g.stroke();
 }
 // 2. 观风台长街石木矮栏 + 暖铜路灯 + 随风起伏的金麦与野雏菊（x=14920..18920, y=220）
 const Y=220;
 if(wVisible(14900,18960,120,240)){
  // 错落有致的云崖木矮栅栏（留出风车门与交互点呼吸空档）
  const fenceSegs=[[14930,15040],[15270,15780],[15920,16480],[16780,17000],[17240,17520],[17680,18010],[18200,18310],[18440,18680]];
  for(const [x0,x1] of fenceSegs){
   if(!wVisible(x0-20,x1+20,Y-40,Y+10))continue;
   g.fillStyle='#6c4a30';for(let x=x0;x<=x1;x+=36)g.fillRect(x,Y-24,5,24);
   g.fillStyle='#8c6240';g.fillRect(x0,Y-21,x1-x0+5,3.5);g.fillRect(x0,Y-11,x1-x0+5,3);
  }
  // 暖铜里程小风灯柱
  for(const lx of [15030,15530,16100,17120,17680,18290]){
   if(!wVisible(lx-50,lx+50,Y-110,Y+10))continue;
   g.fillStyle='#4a3222';g.fillRect(lx-3,Y-78,6,78);g.fillRect(lx-3,Y-78,20,4);
   const sw=Math.sin(time*2.2+lx)*.12;
   g.save();g.translate(lx+14,Y-74);g.rotate(sw);
   g.globalCompositeOperation='lighter';g.globalAlpha=.42;g.drawImage(WIND_GLASS31,-26,-16,52,52);g.globalCompositeOperation='source-over';g.globalAlpha=1;
   g.fillStyle='#ffd68a';g.beginPath();g.ellipse(0,10,6,8,0,0,7);g.fill();
   g.fillStyle='#3d281a';g.fillRect(-4,1,8,2.5);g.fillRect(-4,17,8,2.5);g.restore();
  }
  // 沿崖摇曳的金色高地麦穗与小白雏菊
  for(let x=14940;x<18900;x+=42){
   if(!wVisible(x-20,x+20,Y-36,Y+6))continue;
   if(Math.abs(x-WIND_MILL31.x)<125)continue;
   const sw=Math.sin(time*2.8+x*.03)*4;
   g.strokeStyle='#88b862';g.lineWidth=1.6;
   g.beginPath();g.moveTo(x,Y);g.quadraticCurveTo(x+sw*.5,Y-10,x+sw,Y-18-(x%7));g.stroke();
   g.beginPath();g.moveTo(x+6,Y);g.quadraticCurveTo(x+6+sw*.6,Y-8,x+8+sw,Y-14-(x%5));g.stroke();
   if((x/42|0)%3===0){g.fillStyle='#f4cf6a';g.beginPath();g.ellipse(x+sw,Y-20-(x%7),3,5,.2,0,7);g.fill();}
   else if((x/42|0)%3===1){g.fillStyle='#fffaf0';g.beginPath();g.arc(x+8+sw,Y-15-(x%5),3,0,7);g.fill();g.fillStyle='#f2c44c';g.beginPath();g.arc(x+8+sw,Y-15-(x%5),1.3,0,7);g.fill();}
  }
 }
 // 3. 风车西侧「云崖晒麦坪」（x=15060..15250：木晒麦架 + 堆叠麦袋 + 石磨盘，呼应磨坊主题！）
 if(wVisible(15000,15320,Y-120,Y+10)){
  // 晒麦木架
  g.fillStyle='#5c3a22';g.fillRect(15065,Y-88,7,88);g.fillRect(15145,Y-88,7,88);g.fillRect(15058,Y-86,100,6);g.fillRect(15065,Y-48,86,5);
  for(let i=0;i<5;i++){
   const wx=15078+i*16,sw=Math.sin(time*2.6+i)*2;
   g.fillStyle='#e5bc5c';g.beginPath();g.moveTo(wx,Y-80);g.lineTo(wx-6+sw,Y-54);g.lineTo(wx+6+sw,Y-54);g.closePath();g.fill();
   g.fillStyle='#b84c38';g.fillRect(wx-3,Y-74,6,3);
  }
  // 鼓鼓的面粉麦袋与圆石磨盘
  for(const [bx,by,r] of [[15178,Y-16,16],[15206,Y-14,14],[15192,Y-32,12]]){
   g.fillStyle='#e2d0aa';g.beginPath();g.ellipse(bx,by,r,r*.88,0,0,7);g.fill();
   g.strokeStyle='#9c7e52';g.lineWidth=1.4;g.stroke();
   g.fillStyle='#b84c38';g.fillRect(bx-5,by-r*.7,10,3);
  }
  g.fillStyle='#9e968c';g.beginPath();g.ellipse(15242,Y-14,18,14,0,0,7);g.fill();g.fillStyle='#6e6860';g.beginPath();g.arc(15242,Y-14,4.5,0,7);g.fill();
 }
 // 4. 风坡木路标 & 测风袖筒旗杆（x=15840）
 if(wVisible(15780,15940,Y-160,Y+10)){
  const mx=15840;
  g.fillStyle='#5a3b24';g.fillRect(mx-4,Y-132,8,132);g.fillStyle='#3d2616';g.fillRect(mx-10,Y-7,20,7);
  // 双指路牌
  g.fillStyle='#f2e2c2';g.beginPath();g.moveTo(mx-4,Y-86);g.lineTo(mx+44,Y-86);g.lineTo(mx+54,Y-77);g.lineTo(mx+44,Y-68);g.lineTo(mx-4,Y-68);g.closePath();g.fill();
  g.strokeStyle='#6e4c2e';g.lineWidth=1.4;g.stroke();
  g.fillStyle='#5c3a20';g.font='bold 9.5px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('观风大风车',mx+22,Y-74);
  // 随风飘舞的红白测风袖筒
  const fl=Math.sin(time*5)*5;
  for(let s=0;s<4;s++){
   g.fillStyle=s%2?'#f6eedc':'#d85240';
   g.beginPath();g.moveTo(mx+4+s*11,Y-128+s*1.2+fl*.2*s);g.lineTo(mx+15+s*11,Y-126+s*1.4+fl*.25*(s+1));
   g.lineTo(mx+15+s*11,Y-114-s*1.2+fl*.25*(s+1));g.lineTo(mx+4+s*11,Y-112-s*1+fl*.2*s);g.closePath();g.fill();
  }
 }
 // 5. 三棵云崖银桦风树（x=17020 / 17580 / 18360，石花坛扎根 + 柔和随风摇曳的苍翠树冠！）
 for(const [tx,scaleT] of [[17020,1.0],[17580,1.15],[18360,.92]]){
  if(!wVisible(tx-90,tx+90,Y-210,Y+10))continue;
  const sw=Math.sin(time*1.9+tx*.02)*6*scaleT;
  // 落地石砌树坛
  g.fillStyle='#8d8376';g.fillRect(tx-24,Y-12,48,12);g.fillStyle='#b6ab9c';g.fillRect(tx-27,Y-15,54,4);
  // 舒展微倾的银桦木干
  g.strokeStyle='#6a4a32';g.lineWidth=9*scaleT;g.lineCap='round';
  g.beginPath();g.moveTo(tx,Y-12);g.quadraticCurveTo(tx+6*scaleT,Y-68*scaleT,tx+12*scaleT+sw*.35,Y-118*scaleT);g.stroke();
  g.strokeStyle='#8e6848';g.lineWidth=3*scaleT;
  g.beginPath();g.moveTo(tx-2,Y-16);g.quadraticCurveTo(tx+4*scaleT,Y-68*scaleT,tx+10*scaleT+sw*.35,Y-114*scaleT);g.stroke();
  // 三团层次分明的绘本柔绿树冠
  const cx=tx+12*scaleT+sw,cy=Y-126*scaleT;
  g.fillStyle='#4a8268';g.beginPath();g.arc(cx-24*scaleT,cy+14*scaleT,26*scaleT,0,7);g.arc(cx+26*scaleT,cy+10*scaleT,24*scaleT,0,7);g.fill();
  g.fillStyle='#62a07e';g.beginPath();g.arc(cx,cy-6*scaleT,34*scaleT,0,7);g.fill();
  g.fillStyle='#8cc49a';g.beginPath();g.arc(cx-8*scaleT,cy-16*scaleT,18*scaleT,0,7);g.arc(cx+14*scaleT,cy-4*scaleT,14*scaleT,0,7);g.fill();
 }
 // 6. 观风台互动秘境：「观风星镜台」（x=18100：石砌罗盘观景台 + 远眺黄铜天文望远镜！）
 if(wVisible(17980,18220,Y-140,Y+10)){
  const ox=18100;
  g.fillStyle='#7c746a';g.fillRect(ox-58,Y-12,116,12);g.fillStyle='#a89e90';g.fillRect(ox-46,Y-20,92,8);
  g.fillStyle='#d8ae5c';g.fillRect(ox-32,Y-22,64,2.5);
  // 铜镜三脚架与倾斜指向西侧晴檐镇的望远镜筒
  g.strokeStyle='#5c3d24';g.lineWidth=4;
  g.beginPath();g.moveTo(ox-16,Y-20);g.lineTo(ox,Y-62);g.lineTo(ox+16,Y-20);g.stroke();
  g.save();g.translate(ox,Y-66);g.rotate(-.24);
  g.fillStyle='#d4a046';g.fillRect(-30,-6,52,12);g.fillStyle='#f4d482';g.fillRect(-26,-4,44,4);
  g.fillStyle='#6b4620';g.fillRect(-34,-8,7,16);g.fillRect(20,-5,8,10);
  g.fillStyle='#9ce4ff';g.beginPath();g.ellipse(-34,0,2.5,6,0,0,7);g.fill();
  g.restore();
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.32+.1*Math.sin(time*2.6);g.drawImage(WIND_GLASS31,ox-52,Y-102,72,72);g.restore();
  g.fillStyle='#4a2e1a';g.fillRect(ox-40,Y-112,80,17);g.fillStyle='#f6ebd4';g.fillRect(ox-37,Y-109,74,11);
  g.fillStyle='#5c381c';g.font='bold 10.5px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('观风星镜台',ox,Y-100);
 }
 // 7. 观风滑索启程亭（x=18690..18840：条纹帆布木凉亭 + 启程铜铃 + 盘绳长凳）
 if(wVisible(18640,18940,Y-160,Y+10)){
  const px=18690,pw=144;
  g.fillStyle='#5b3a22';g.fillRect(px+6,Y-122,7,122);g.fillRect(px+pw-13,Y-122,7,122);
  for(let i=0;i<8;i++){g.fillStyle=i%2?'#f4ebd6':'#2f7068';g.fillRect(px+i*18,Y-128,18,20);g.beginPath();g.arc(px+i*18+9,Y-108,9,0,Math.PI);g.fill();}
  g.fillStyle='#4a2e1a';g.fillRect(px-3,Y-132,pw+6,5);
  // 亭下木长凳与盘好的滑索备用绳圈
  g.fillStyle='#784e2e';g.fillRect(px+22,Y-24,78,6);g.fillRect(px+28,Y-18,6,18);g.fillRect(px+88,Y-18,6,18);
  g.strokeStyle='#c9a66c';g.lineWidth=3.5;g.beginPath();g.arc(px+116,Y-12,10,0,7);g.stroke();
  // 亭檐小铜铃
  const sw=Math.sin(time*3)*2.5;g.strokeStyle='#b88e50';g.lineWidth=1.4;g.beginPath();g.moveTo(px+pw-24,Y-108);g.lineTo(px+pw-24+sw,Y-90);g.stroke();
  g.fillStyle='#e8b856';g.beginPath();g.arc(px+pw-24+sw,Y-88,5,0,7);g.fill();
  g.fillStyle='#4a2e1a';g.fillRect(px+28,Y-150,88,18);g.fillStyle='#f6ebd4';g.fillRect(px+31,Y-147,82,12);
  g.fillStyle='#24544c';g.font='bold 10.5px system-ui,"PingFang SC",sans-serif';g.textAlign='center';g.fillText('观风滑索亭',px+72,Y-137);
 }
 g.restore();
}
// ===== 预览87：三层立体世界专属活人 NPC 与圣坛绘景（上层猫婆婆&橘猫 / 观云少年阿风 / 云脊试音钟；下层迷路信鸽咕咕 / 七管风弦圣坛！） =====
function windVerticalWorld87(){
 g.save();
 // 1. 上层灯匠屋顶阳光露台：「晒云猫婆婆 & 橘猫团子」（x=4380, y=365）
 if(wVisible(4300,4480,250,390)){
  const x=4380,y=365,bob=Math.sin(time*1.8)*1;
  // 竹篮与晒太阳的软被
  g.fillStyle='#a87c4a';g.fillRect(x-38,y-18,26,18);g.fillStyle='#f4e8d2';g.beginPath();g.arc(x-25,y-20,12,Math.PI,0);g.fill();
  // 猫婆婆
  g.fillStyle='#6d5a84';g.beginPath();g.moveTo(x-13,y);g.lineTo(x-10,y-32+bob);g.lineTo(x+10,y-32+bob);g.lineTo(x+13,y);g.closePath();g.fill();
  g.fillStyle='#f6e6d6';g.fillRect(x-8,y-26+bob,16,18);
  g.fillStyle='#f6e2d0';g.beginPath();g.arc(x,y-42+bob,10,0,7);g.fill();
  g.fillStyle='#e2ded8';g.beginPath();g.arc(x,y-46+bob,10,Math.PI,0);g.fill();g.beginPath();g.arc(x+9,y-48+bob,4.5,0,7);g.fill();
  g.fillStyle='#2a2024';g.fillRect(x-4,y-43+bob,2,1.5);g.fillRect(x+2,y-43+bob,2,1.5);
  // 旁边团成球的橘猫团子（尾巴轻轻一摆一摆！）
  const cx=x+34,cy=y-7,tw=Math.sin(time*3.2)*5;
  g.fillStyle='#e89a4c';g.beginPath();g.ellipse(cx,cy,13,8,0,0,7);g.fill();
  g.fillStyle='#f4b86a';g.beginPath();g.arc(cx-8,cy-4,6.5,0,7);g.fill();
  g.beginPath();g.moveTo(cx-13,cy-9);g.lineTo(cx-10,cy-15);g.lineTo(cx-7,cy-9);g.moveTo(cx-7,cy-9);g.lineTo(cx-4,cy-15);g.lineTo(cx-2,cy-9);g.fill();
  g.strokeStyle='#d47c32';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(cx+11,cy);g.quadraticCurveTo(cx+20,cy-6+tw,cx+16,cy-14+tw);g.stroke();
 }
 // 2. 三层彩鸢高空云栈：「观云少年 · 阿风」（x=5580, y=185）
 if(wVisible(5500,5700,40,210)){
  const x=5580,y=185,bob=Math.sin(time*2.8)*1.4;
  // 少年背影/侧身 + 青白围巾飘扬 + 放上蓝天的风筝线
  g.fillStyle='#3c6e8c';g.beginPath();g.moveTo(x-12,y);g.lineTo(x-9,y-32+bob);g.lineTo(x+9,y-32+bob);g.lineTo(x+12,y);g.closePath();g.fill();
  g.fillStyle='#e85c48';g.fillRect(x-9,y-34+bob,18,5);g.fillRect(x-20,y-33+bob+Math.sin(time*5)*2,12,4);
  g.fillStyle='#f6e2d0';g.beginPath();g.arc(x,y-43+bob,9.5,0,7);g.fill();
  g.fillStyle='#3d2c22';g.beginPath();g.arc(x,y-47+bob,10,Math.PI,0);g.fill();
  // 黄铜防风护目镜
  g.strokeStyle='#e8b852';g.lineWidth=1.8;g.strokeRect(x-7,y-50+bob,6,4);g.strokeRect(x+1,y-50+bob,6,4);
  // 手里的线轴与飞在高空的彩筝
  const kx=x+56+Math.sin(time*1.8)*14,ky=y-112+Math.sin(time*2.6)*8;
  g.strokeStyle='rgba(255,250,238,.78)';g.lineWidth=1.3;g.beginPath();g.moveTo(x+10,y-24+bob);g.quadraticCurveTo(x+32,y-60,kx,ky+12);g.stroke();
  windKiteToy31(kx,ky,'#68d4c8',time);
 }
 // 3. 东段三层云栈：「云脊试音铜钟」（x=6460, y=205）
 if(wVisible(6380,6540,90,220)){
  const x=6460,y=205;
  if(wind23.skyBellSwing87>0)wind23.skyBellSwing87=Math.max(0,wind23.skyBellSwing87-.016);
  const sw=Math.sin(time*14)*(wind23.skyBellSwing87||0)*.35+Math.sin(time*2)*.05;
  g.fillStyle='#5a3a22';g.fillRect(x-30,y-96,7,96);g.fillRect(x+23,y-96,7,96);g.fillRect(x-36,y-102,72,9);
  g.save();g.translate(x,y-93);g.rotate(sw);
  g.strokeStyle='#b88e50';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,18);g.stroke();
  g.fillStyle='#e5b856';g.beginPath();g.moveTo(-14,42);g.quadraticCurveTo(-12,18,0,18);g.quadraticCurveTo(12,18,14,42);g.closePath();g.fill();
  g.fillStyle='#8c5a20';g.fillRect(-16,40,32,4);g.fillStyle='#fff4cc';g.beginPath();g.arc(0,46,3.5,0,7);g.fill();
  g.restore();
  if(!windFlag23('skyBell87')){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35+.12*Math.sin(time*3);g.drawImage(WIND_GLASS31,x-34,y-86,68,68);g.restore();}
 }
 // 4. 下层古风道：「迷路小信鸽 · 咕咕」（x=4960, y=1650）
 if(wVisible(4880,5040,1560,1665)){
  const x=4960,y=1650,hop=Math.abs(Math.sin(time*3.2))*3;
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x,y,10,3,0,0,7);g.fill();
  g.fillStyle='#f8f6f0';g.beginPath();g.ellipse(x,y-10-hop,11,8,-.15,0,7);g.fill();
  g.beginPath();g.arc(x+8,y-18-hop,5.5,0,7);g.fill();
  g.fillStyle='#d8e4ec';g.beginPath();g.ellipse(x-2,y-10-hop,7,4,.2,0,7);g.fill();
  g.fillStyle='#f09c44';g.beginPath();g.moveTo(x+13,y-18-hop);g.lineTo(x+18,y-16-hop);g.lineTo(x+13,y-15-hop);g.closePath();g.fill();
  g.fillStyle='#2a2024';g.beginPath();g.arc(x+10,y-19-hop,1.3,0,7);g.fill();
  // 脚环小铜信筒
  g.fillStyle='#e5b852';g.fillRect(x+1,y-5-hop,5,3.5);
 }
 // 5. 下层终极圣地：「崖底风弦圣坛 · 七管古铜风琴」（x=5840, y=1650）
 if(wVisible(5700,5980,1400,1670)){
  const x=5840,y=1650,got=windFlag23('windAltar87');
  // 向上绽放的青金星辉圣柱
  const beam=g.createLinearGradient(0,y-220,0,y);
  beam.addColorStop(0,'rgba(142,245,228,0)');beam.addColorStop(.55,got?'rgba(142,245,228,.16)':'rgba(142,245,228,.34)');beam.addColorStop(1,'rgba(255,232,174,.26)');
  g.fillStyle=beam;g.fillRect(x-52,y-220,104,220);
  // 两级古石雕台座
  g.fillStyle='#4a4446';g.fillRect(x-68,y-12,136,12);g.fillStyle='#686062';g.fillRect(x-54,y-26,108,14);
  g.fillStyle='#c99d56';g.fillRect(x-50,y-28,100,2.5);
  // 七根高低错落的古铜风琴音管
  const hs=[54,76,98,124,98,76,54];
  for(let i=0;i<7;i++){
   const px=x-36+i*12,h=hs[i];
   g.fillStyle=i===3?'#e8c066':'#c49448';g.fillRect(px-3.5,y-28-h,7,h);
   g.fillStyle='#fff4ce';g.fillRect(px-2.5,y-26-h,2,h-4);
   g.fillStyle='#5c3a1c';g.fillRect(px-4.5,y-28-h,9,4);
  }
  // 圣坛上方缓缓旋转的青金风旋星印
  const gy=y-170+Math.sin(time*2.6)*6;
  g.save();g.translate(x,gy);
  g.globalCompositeOperation='lighter';g.globalAlpha=got?.38:.75;g.drawImage(WIND_GLASS31,-48,-48,96,96);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.rotate(time*(got?.8:1.8));
  g.strokeStyle=got?'rgba(142,245,228,.65)':'#8ef5e4';g.lineWidth=2.4;
  g.beginPath();g.arc(0,0,18,0,Math.PI*1.6);g.stroke();
  g.strokeStyle='#ffe9a6';g.lineWidth=2;g.beginPath();g.arc(0,0,11,Math.PI*.4,Math.PI*2);g.stroke();
  g.fillStyle='#fff6d8';g.beginPath();g.arc(0,0,4,0,7);g.fill();
  g.restore();
 }
 g.restore();
}
{const ww=windWorld23;windWorld23=function(){
 ww();if(level!==3||!wind23)return;
 if(!windRoomAt31()){
  windBazaarDraw85();
  windVerticalWorld87();
  windZipDraw31();
  windTownPropsDraw80();
  for(const hh of WIND_HOUSES23)if(hh.room!=null)windDoorSign31(hh);
  for(const k of WIND_KITES31)if(!windFlag23(k.id)&&wVisible(k.x-40,k.x+40,k.y-40,k.y+80)){
   // 预览82：绘出风筝缠在烟囱/塔架/木棚上的真实白色断线
   if(k.ax!=null){g.save();g.strokeStyle='rgba(250,245,232,.86)';g.lineWidth=1.4;g.beginPath();g.moveTo(k.ax,k.ay);g.quadraticCurveTo((k.ax+k.x)/2+Math.sin(time*3+k.x)*5,(k.ay+k.y)/2,k.x,k.y+12);g.stroke();g.fillStyle='#f5ebd6';g.beginPath();g.arc(k.ax,k.ay,2.6,0,7);g.fill();g.restore();}
   windKiteToy31(k.x,k.y,k.id==='kA'?'#ff6b8a':k.id==='kB'?'#ffd34d':'#9be3d8',time);
  }
 }else{
  windRoomPropsDraw80(windRoomAt31());
 }
}}

// ===== v5.16.3 预览83：晴檐镇「风铃杂货铺」防 AI 味羊皮纸手账左右双栏商店（零胶囊 / 零 Emoji / 零程序员词 / 朱红已藏方印） =====
const BELL_SHOP_ITEMS80=[
 {id:'bell_magnet',name:'磁星风铃',cost:160,kind:'晴檐古物',
  story:'悬在铺顶最久的一枚磁芯铜铃，每逢晴夜落星，檐下散落的微光总爱朝它缓缓聚拢。',
  note:'周身散落星屑自动划弧归怀',
  banter:'「这枚磁芯铃悬在檐下十年了，每逢落星夜，院里的星屑总爱往它跟前凑。」'},
 {id:'bell_stride',name:'疾步风带',cost:200,kind:'云崖织物',
  story:'以山崖细麻混织雨燕落羽编成的腕带，顺风逆风之间，踏步转身皆轻盈如燕。',
  note:'星焰冲刺回气大为轻快',
  banter:'「是老邮差年轻时托织娘编的束带，系上它，逆风过断桥都省一半脚力。」'},
 {id:'bell_chime',name:'余韵铜铃',cost:240,kind:'旧塔余铸',
  story:'老钟表匠用钟塔余料铸出的掌心小铃，借力腾跃之际铃韵不绝，引星能回涌。',
  note:'借力下劈跃起时额外生一格星能',
  banter:'「别看它小，敲起来带钟塔的尾韵。在空中下劈借力时，能听见星能跟着响。」'},
 {id:'bell_shard',name:'心之碎片',cost:220,kind:'星心残片',
  story:'装在玻璃钟罩里的暖粉晶瓣，贴近掌心时能听见如同心跳般温柔的微响。',
  note:'集齐四瓣可永久增一格命心',
  banter:'「前些天从云海飘上来的小晶瓣，在我这儿总发着温热的光，想必是在等它的主人。」'},
 {id:'bell_map',name:'云崖风图',cost:90,kind:'手绘舆图',
  story:'以炭笔与淡青水彩绘就的风街折图，细细勾出了崖腹旧梯与几处风筝挂点。',
  note:'载录三处断线风筝去处与崖腹线索',
  banter:'「风筝匠老哥丢了三只纸鸢急得直跳脚，我都替他把挂点圈在这张图里了。」'}
];
const BELL_ART83={
 bell_magnet:'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="38" fill="#f2d69b" fill-opacity=".28"/><path d="M50 14v10" stroke="#784d24" stroke-width="3.2" stroke-linecap="round"/><path d="M32 56c0-17 8-30 18-30s18 13 18 30l6 10H26l6-10Z" fill="#e6b658" stroke="#6b421c" stroke-width="2.6" stroke-linejoin="round"/><path d="M37 48c2-11 6-17 13-17" fill="none" stroke="#fff4cc" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="70" r="5" fill="#9a5c22" stroke="#5c3412" stroke-width="2"/><path d="M50 75v12" stroke="#8a5a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M43 87h14l-2 7H45Z" fill="#c94b3b" stroke="#6b241c" stroke-width="1.6"/><path d="M20 40c-6 7-6 18 0 25M80 40c6 7 6 18 0 25" fill="none" stroke="#c88a32" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/><path d="M18 26l3-6 3 6 6 3-6 3-3 6-3-6-6-3Zm61 0 2.5-5 2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5Z" fill="#d99a32"/></svg>',
 bell_stride:'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="38" fill="#9ddcd2" fill-opacity=".26"/><path d="M16 64c15-28 38-36 68-34-12 13-22 28-28 45-13-8-25-11-40-11Z" fill="#5fb8ae" stroke="#285c58" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 54c18-10 34-12 52-11" fill="none" stroke="#e4fbf6" stroke-width="2.6" stroke-linecap="round"/><path d="M22 73c17-3 32 3 47 11" fill="none" stroke="#c69142" stroke-width="2.4" stroke-linecap="round"/><path d="M62 24c8-5 16-7 22-6-3 7-8 12-14 16" fill="#f3d696" stroke="#7a5324" stroke-width="2" stroke-linejoin="round"/></svg>',
 bell_chime:'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="38" fill="#ecc288" fill-opacity=".26"/><path d="M50 15v9" stroke="#6e3f1b" stroke-width="3" stroke-linecap="round"/><path d="M31 55c0-18 9-30 19-30s19 12 19 30l5 9H26l5-9Z" fill="#d68c48" stroke="#633616" stroke-width="2.6" stroke-linejoin="round"/><path d="M36 46c2-10 7-15 14-15" fill="none" stroke="#ffecc4" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="69" r="5" fill="#ffe08e" stroke="#6b3e18" stroke-width="2"/><path d="M20 71c9 10 21 15 30 15s21-5 30-15M30 80c7 6 14 9 20 9s13-3 20-9" fill="none" stroke="#b66b2a" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 4"/></svg>',
 bell_shard:'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="38" fill="#f2b2c2" fill-opacity=".28"/><path d="M50 80 C24 64 18 37 32 26 C40 20 48 26 50 34 C52 26 60 20 68 26 C82 37 76 64 50 80 Z" fill="#e87c9a" stroke="#7d2b44" stroke-width="2.6" stroke-linejoin="round"/><path d="M34 35 C30 42 32 52 40 60" fill="none" stroke="#ffe8ee" stroke-width="2.6" stroke-linecap="round"/><path d="M50 34 L45 50 L56 54 L50 77" fill="none" stroke="#fff3d6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 bell_map:'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="38" fill="#dfc48c" fill-opacity=".28"/><path d="M16 26l22-7 24 8 22-7v54l-22 7-24-8-22 7Z" fill="#f2e2bc" stroke="#6c4b24" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 19v54M62 27v54" stroke="#9e7a48" stroke-width="1.8"/><path d="M24 46c9-7 16 4 25-2s14-9 25-2" fill="none" stroke="#4a7c82" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 3"/><circle cx="72" cy="40" r="4.5" fill="#c44434" stroke="#6c1f16" stroke-width="1.5"/><path d="M26 60l6-6 6 6" fill="none" stroke="#8a6234" stroke-width="2" stroke-linecap="round"/></svg>'
};
const BELL_HANG_SVG83='<svg class="bs83-chime" viewBox="0 0 36 52" aria-hidden="true"><line x1="18" y1="0" x2="18" y2="12" stroke="#c89a4d" stroke-width="1.8"/><path d="M10 26c0-8 3.6-14 8-14s8 6 8 14l2.5 5H7.5L10 26Z" fill="#e2b358" stroke="#6b421c" stroke-width="1.6"/><circle cx="18" cy="33" r="2.4" fill="#7c4a1d"/><line x1="18" y1="35" x2="18" y2="41" stroke="#c89a4d" stroke-width="1.4"/><rect x="14.5" y="41" width="7" height="10" rx="1" fill="#b84234" stroke="#6e2219" stroke-width="1"/></svg>';
const BELL_STAR_SVG83='<svg class="bs83-star" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 1l2.1 5.9L17 9l-5.9 2.1L9 17l-2.1-5.9L1 9l5.9-2.1Z" fill="#c48a2c"/></svg>';
if(typeof SHARDS30!=='undefined'&&!SHARDS30.some(s=>s.id==='w_shop')){
 SHARDS30.push({id:'w_shop',ch:3,kind:'cond',hint:'在晴檐镇风铃杂货铺购得心之碎片',test:()=>typeof G30!=='undefined'&&G30.skills.includes('bell_shard')});
}
const bellShopCss80=document.createElement('style');
bellShopCss80.textContent=`
#bellShopModal80[hidden]{display:none!important}
#bellShopModal80{position:fixed;inset:0;z-index:246;display:grid;place-items:center;padding:18px;
 background:radial-gradient(ellipse 76% 68% at 50% 46%,rgba(22,14,8,.42),rgba(10,7,5,.74));
 backdrop-filter:blur(3px);opacity:0;pointer-events:none;
 transition:opacity 240ms cubic-bezier(.22,1,.36,1);
 font-family:"Noto Serif CJK SC","Songti SC","STSong",Georgia,serif}
#bellShopModal80.is-open{opacity:1;pointer-events:auto}
#bellShopModal80.is-leaving{opacity:0;pointer-events:none;transition:opacity 200ms cubic-bezier(.4,0,1,1)}
#bellShopModal80 .bs83-folio{position:relative;width:min(820px,94vw);max-height:90dvh;padding:13px;border-radius:10px;
 background:linear-gradient(158deg,#623d24,#462916 55%,#341d10);
 border:2px solid #8a5e39;
 box-shadow:0 26px 66px rgba(8,4,2,.72),inset 0 2px 0 rgba(255,228,184,.2),inset 0 -3px 8px rgba(14,6,2,.55);
 transform:translateY(14px) scale(.98);opacity:0;
 transition:transform 260ms cubic-bezier(.22,1,.36,1),opacity 260ms cubic-bezier(.22,1,.36,1)}
#bellShopModal80.is-open .bs83-folio{transform:translateY(0) scale(1);opacity:1}
#bellShopModal80.is-leaving .bs83-folio{transform:translateY(10px) scale(.985);opacity:0;transition:transform 200ms ease,opacity 200ms ease}
#bellShopModal80 .bs83-chime{position:absolute;top:-8px;z-index:4;width:28px;height:42px;pointer-events:none;transform-origin:50% 0%;animation:bs83Sway 3.4s ease-in-out infinite;filter:drop-shadow(0 3px 4px rgba(18,8,2,.45))}
#bellShopModal80 .bs83-chime.ch-l{left:28px}
#bellShopModal80 .bs83-chime.ch-r{right:118px;animation-delay:-1.5s}
@keyframes bs83Sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
#bellShopModal80 .bs83-bookmark{position:absolute;top:-10px;right:24px;z-index:3;cursor:pointer;
 padding:10px 14px 12px;border:1px solid #c99c57;border-top:0;border-radius:0 0 4px 4px;
 background:linear-gradient(180deg,#8c3228,#6b221a);color:#fbe9c8;
 font:600 12.5px "Noto Serif CJK SC",serif;letter-spacing:1.4px;
 box-shadow:0 6px 14px rgba(18,6,4,.46);transition:transform 160ms ease,background 160ms ease}
#bellShopModal80 .bs83-bookmark:hover{transform:translateY(2px);background:linear-gradient(180deg,#a33b30,#7d2920)}
#bellShopModal80 .bs83-paper{position:relative;border-radius:5px;padding:22px 26px 18px;color:#342314;
 background:radial-gradient(ellipse 90% 70% at 50% 0%,rgba(255,252,242,.68),transparent 60%),
  linear-gradient(166deg,#f8efe0,#eeddc0 62%,#e4cda2);
 border:1.5px solid #a17c4a;
 box-shadow:inset 0 0 28px rgba(132,90,38,.18),inset 0 0 0 4px rgba(255,250,238,.36),inset 0 0 0 5px rgba(146,108,58,.28)}
#bellShopModal80 .bs83-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;
 padding:0 4px 12px;margin-bottom:16px;border-bottom:1.5px solid rgba(138,98,48,.42)}
#bellShopModal80 h2{margin:0;font-size:21px;font-weight:700;letter-spacing:3px;color:#3d2411}
#bellShopModal80 .bs83-sub{margin:3px 0 0;font-size:12px;letter-spacing:1.2px;color:#7a5834}
#bellShopModal80 .bs83-wallet{display:inline-flex;align-items:center;gap:6px;padding-right:76px;
 font-size:14px;font-weight:700;letter-spacing:1px;color:#6b4118}
#bellShopModal80 .bs83-star{width:14px;height:14px;flex:none}
#bellShopModal80 .bs83-body{display:grid;grid-template-columns:1fr 1.12fr;gap:24px;align-items:stretch}
@media (max-width:680px){#bellShopModal80 .bs83-body{grid-template-columns:1fr;gap:14px}}
#bellShopModal80 .bs83-shelf{display:flex;flex-direction:column;border-right:1px solid rgba(138,98,48,.34);padding-right:20px}
#bellShopModal80 .bs83-item{position:relative;display:flex;align-items:center;gap:12px;width:100%;text-align:left;
 padding:10px 10px 10px 14px;border:0;border-bottom:1px dashed rgba(138,98,48,.34);border-radius:3px;
 background:transparent;color:#352212;font-family:inherit;cursor:pointer;
 transition:background 150ms ease,transform 150ms ease}
#bellShopModal80 .bs83-item:last-child{border-bottom:0}
#bellShopModal80 .bs83-item:hover{background:rgba(188,136,56,.11)}
#bellShopModal80 .bs83-item.is-sel{background:rgba(198,144,58,.18);box-shadow:inset 3px 0 0 #9e382a}
#bellShopModal80 .bs83-item:focus-visible{outline:1.5px solid #9e382a;outline-offset:-1px}
#bellShopModal80 .bs83-thumb{width:40px;height:40px;flex:none;display:grid;place-items:center}
#bellShopModal80 .bs83-thumb svg{width:38px;height:38px}
#bellShopModal80 .bs83-iname{flex:1 1 auto;font-size:15.5px;font-weight:700;letter-spacing:1px;color:#342010}
#bellShopModal80 .bs83-ikind{display:block;margin-top:2px;font:500 11px system-ui,"PingFang SC",sans-serif;color:#82603b;letter-spacing:.6px}
#bellShopModal80 .bs83-price{display:inline-flex;align-items:center;gap:4px;font-size:13.5px;font-weight:700;color:#7a4b1b;white-space:nowrap}
#bellShopModal80 .bs83-stamp{display:inline-block;padding:2px 6px;border:1.5px solid #a63226;border-radius:2px;
 color:#a63226;font-size:11.5px;font-weight:700;letter-spacing:1.5px;transform:rotate(-6deg);
 background:rgba(196,62,48,.07);line-height:1.2}
#bellShopModal80 .bs83-detail{display:flex;flex-direction:column;justify-content:space-between;padding:4px 4px 2px 2px}
#bellShopModal80 .bs83-stage{display:flex;align-items:center;gap:18px;margin-bottom:12px}
#bellShopModal80 .bs83-art{width:94px;height:94px;flex:none;display:grid;place-items:center;
 border:1px solid rgba(142,102,52,.42);border-radius:4px;
 background:radial-gradient(circle at 50% 45%,rgba(255,252,242,.72),rgba(222,196,150,.32));
 box-shadow:inset 0 0 14px rgba(132,90,38,.12)}
#bellShopModal80 .bs83-art svg{width:82px;height:82px}
#bellShopModal80 .bs83-dtitle{margin:0;font-size:21px;font-weight:700;letter-spacing:2px;color:#361f0e}
#bellShopModal80 .bs83-dkind{margin:4px 0 0;font-size:12px;letter-spacing:1.5px;color:#886136}
#bellShopModal80 .bs83-story{margin:0 0 10px;font-size:14px;line-height:1.78;color:#3d2a18}
#bellShopModal80 .bs83-note{margin:0 0 14px;padding:7px 0 0;border-top:1px solid rgba(138,98,48,.28);
 font:600 12.5px system-ui,"PingFang SC",sans-serif;color:#784d20;letter-spacing:.5px}
#bellShopModal80 .bs83-banter{position:relative;margin:0 0 16px;padding:10px 14px;border-left:2.5px solid #9e382a;
 background:rgba(138,98,48,.08);font-size:13px;line-height:1.68;color:#4f351e}
#bellShopModal80 .bs83-banter b{display:block;margin-bottom:3px;font-size:11.5px;letter-spacing:1.2px;color:#8c3228}
#bellShopModal80 .bs83-buyrow{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:6px}
#bellShopModal80 .bs83-buy{cursor:pointer;padding:10px 22px;border-radius:3px;
 border:1.5px solid #c69a54;background:linear-gradient(180deg,#5d3a22,#3f2514);color:#fbe8c0;
 font:700 14px "Noto Serif CJK SC",serif;letter-spacing:1.8px;
 box-shadow:0 5px 14px rgba(24,12,4,.36),inset 0 1px 0 rgba(255,232,184,.24);
 transition:transform 150ms ease,background 150ms ease}
#bellShopModal80 .bs83-buy:hover:not(:disabled){transform:translateY(-1px);background:linear-gradient(180deg,#70462a,#4c2d18)}
#bellShopModal80 .bs83-buy:disabled{cursor:default;background:transparent;border:1.5px solid #a63226;color:#a63226;box-shadow:none}
#bellShopModal80 .bs83-buy.is-poor:disabled{border-color:#9e8362;color:#8c7456}
#bellShopModal80 .bs83-hint{font:500 11.5px system-ui,"PingFang SC",sans-serif;color:#82623e}
`;
document.head.appendChild(bellShopCss80);
const bellShopModal80=document.createElement('section');
bellShopModal80.id='bellShopModal80';bellShopModal80.hidden=true;bellShopModal80.setAttribute('role','dialog');bellShopModal80.setAttribute('aria-modal','true');
bellShopModal80.setAttribute('aria-label','晴檐镇风铃铺货架账簿');
bellShopModal80.innerHTML=
 '<div class="bs83-folio">' +
  BELL_HANG_SVG83.replace('bs83-chime','bs83-chime ch-l') +
  BELL_HANG_SVG83.replace('bs83-chime','bs83-chime ch-r') +
  '<button type="button" class="bs83-bookmark" id="bs80Close">合卷 · Esc</button>' +
  '<div class="bs83-paper">' +
   '<header class="bs83-head">' +
    '<div><h2>风铃铺 · 货架账簿</h2><p class="bs83-sub">晴檐镇 · 掌柜晴铃手记</p></div>' +
    '<div class="bs83-wallet" id="bs80Wallet"></div>' +
   '</header>' +
   '<div class="bs83-body">' +
    '<div class="bs83-shelf" id="bs80List" role="listbox" aria-label="风铃铺货架"></div>' +
    '<div class="bs83-detail" id="bs83Detail"></div>' +
   '</div>' +
  '</div>' +
 '</div>';
document.body.appendChild(bellShopModal80);
let bellShopOpen80=false,bellShopSel83=0,bellShopCloseTimer83=0;
function renderBellShop80(){
 const dust=typeof G30!=='undefined'?G30.stardust:0;
 document.getElementById('bs80Wallet').innerHTML=BELL_STAR_SVG83+'<span>行囊星屑 · '+dust+'</span>';
 const list=document.getElementById('bs80List');list.innerHTML='';
 BELL_SHOP_ITEMS80.forEach((item,idx)=>{
  const owned=typeof G30!=='undefined'&&G30.skills.includes(item.id);
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='bs83-item'+(idx===bellShopSel83?' is-sel':'');
  btn.setAttribute('role','option');
  btn.setAttribute('aria-selected',String(idx===bellShopSel83));
  btn.innerHTML=
   '<span class="bs83-thumb">'+BELL_ART83[item.id]+'</span>' +
   '<span class="bs83-iname">'+item.name+'<span class="bs83-ikind">'+item.kind+'</span></span>' +
   (owned?'<span class="bs83-stamp">已藏</span>':'<span class="bs83-price">'+BELL_STAR_SVG83+item.cost+'</span>');
  btn.onclick=()=>{bellShopSel83=idx;renderBellShop80();};
  list.appendChild(btn);
 });
 const cur=BELL_SHOP_ITEMS80[bellShopSel83]||BELL_SHOP_ITEMS80[0];
 const owned=typeof G30!=='undefined'&&G30.skills.includes(cur.id);
 const canAfford=dust>=cur.cost;
 const detail=document.getElementById('bs83Detail');
 detail.innerHTML=
  '<div>' +
   '<div class="bs83-stage"><div class="bs83-art">'+BELL_ART83[cur.id]+'</div><div><h3 class="bs83-dtitle">'+cur.name+'</h3><p class="bs83-dkind">'+cur.kind+'</p></div></div>' +
   '<p class="bs83-story">'+cur.story+'</p>' +
   '<p class="bs83-note">'+cur.note+'</p>' +
   '<blockquote class="bs83-banter"><b>晴铃</b>'+cur.banter+'</blockquote>' +
  '</div>' +
  '<div class="bs83-buyrow">' +
   '<span class="bs83-hint">方向键挑物 · K 购入</span>' +
   '<button type="button" class="bs83-buy'+(!owned&&!canAfford?' is-poor':'')+'" id="bs83BuyBtn"'+(owned||!canAfford?' disabled':'')+'>'+(owned?'已藏入行囊':canAfford?'购入此物 · '+cur.cost+' 星屑':'星屑尚缺 · 需 '+cur.cost)+'</button>' +
  '</div>';
 const buyBtn=document.getElementById('bs83BuyBtn');
 if(buyBtn){
  buyBtn.onclick=()=>{
   if(owned||G30.stardust<cur.cost)return;
   g30ChangeDust(-cur.cost);
   if(!G30.skills.includes(cur.id))G30.skills.push(cur.id);
   g30Save();
   if(cur.id==='bell_shard'&&typeof g30Gain==='function')g30Gain('w_shop');
   if(typeof g30Voice==='function')[587.3,880,1174.7].forEach((f,i)=>g30Voice(f,i*.06,.55,.018,[1,2],[1,.25]));
   renderBellShop80();
  };
 }
}
function openBellShop80(open=true){
 if(open){
  if(bellShopCloseTimer83){clearTimeout(bellShopCloseTimer83);bellShopCloseTimer83=0;}
  bellShopOpen80=true;tutorialOpen455=true;resetButtons();
  bellShopModal80.hidden=false;bellShopModal80.classList.remove('is-leaving');
  renderBellShop80();
  if(typeof g30Voice==='function')[523.3,659.3].forEach((f,i)=>g30Voice(f,i*.06,.35,.012,[1,2],[1,.2]));
  requestAnimationFrame(()=>{
   if(!bellShopOpen80)return;
   bellShopModal80.classList.add('is-open');
   const sel=bellShopModal80.querySelector('.bs83-item.is-sel');
   if(sel)sel.focus({preventScroll:true});
  });
 }else{
  if(!bellShopOpen80&&bellShopModal80.hidden)return;
  bellShopOpen80=false;tutorialOpen455=false;resetButtons();
  bellShopModal80.classList.remove('is-open');bellShopModal80.classList.add('is-leaving');
  if(bellShopCloseTimer83)clearTimeout(bellShopCloseTimer83);
  bellShopCloseTimer83=setTimeout(()=>{
   bellShopCloseTimer83=0;
   if(!bellShopOpen80){bellShopModal80.hidden=true;bellShopModal80.classList.remove('is-leaving');}
  },210);
 }
}
document.getElementById('bs80Close').onclick=()=>openBellShop80(false);
bellShopModal80.addEventListener('click',e=>{if(e.target===bellShopModal80)openBellShop80(false);});
{const prevClose=closeLesson455;closeLesson455=function(){if(bellShopOpen80){openBellShop80(false);return}prevClose()};}
UIManager.register('bellShopModal80',{
 priority:72,visible:()=>bellShopOpen80,back:()=>openBellShop80(false),
 initial:()=>bellShopModal80.querySelector('.bs83-item.is-sel')||document.getElementById('bs80Close'),
 onKey(e){
  if(!bellShopOpen80)return false;
  if(e.code==='Escape'){if(!e.repeat)openBellShop80(false);return true;}
  if(e.code==='ArrowDown'||e.code==='KeyS'){bellShopSel83=(bellShopSel83+1)%BELL_SHOP_ITEMS80.length;renderBellShop80();bellShopModal80.querySelector('.bs83-item.is-sel')?.focus({preventScroll:true});return true;}
  if(e.code==='ArrowUp'||e.code==='KeyW'){bellShopSel83=(bellShopSel83+BELL_SHOP_ITEMS80.length-1)%BELL_SHOP_ITEMS80.length;renderBellShop80();bellShopModal80.querySelector('.bs83-item.is-sel')?.focus({preventScroll:true});return true;}
  if(e.code==='KeyK'||e.code==='Enter'||e.code==='Space'){if(!e.repeat)document.getElementById('bs83BuyBtn')?.click();return true;}
  return false;
 }
});

// ================= 预览81：手绘木框火漆印章委任公告板（独立面板 + 图钉倾斜羊皮纸条 + 点击联动星引追踪） =================
let windBoardOpen81=false,windBoardTrack81=null,windBoardCloseTimer81=0,windBoardFocusIdx81=0;
const windBoardCss81=document.createElement('style');
windBoardCss81.textContent=`
#windBoardModal81[hidden]{display:none!important}
#windBoardModal81{position:fixed;inset:0;z-index:248;display:grid;place-items:center;padding:18px;
 background:radial-gradient(ellipse 80% 72% at 50% 48%,rgba(8,14,26,.46),rgba(4,8,16,.78));
 backdrop-filter:blur(4px);opacity:0;pointer-events:none;
 transition:opacity 240ms cubic-bezier(.22,1,.36,1);
 font-family:"Noto Serif CJK SC","Songti SC","PingFang SC",serif}
#windBoardModal81.is-open{opacity:1;pointer-events:auto}
#windBoardModal81.is-leaving{opacity:0;pointer-events:none;transition:opacity 200ms cubic-bezier(.4,0,1,1)}
/* 外层手绘胡桃木拼接画框 */
#windBoardModal81 .wb81-frame{position:relative;width:min(820px,94vw);max-height:90dvh;overflow:visible;
 padding:16px;border-radius:14px;
 background:linear-gradient(155deg,#6c4429 0%,#4e2f1b 45%,#3c2213 100%);
 border:2px solid #8a5c38;
 box-shadow:0 26px 68px rgba(2,5,12,.74),inset 0 2px 0 rgba(255,222,174,.22),inset 0 -3px 8px rgba(18,8,2,.55);
 transform:translateY(16px) scale(.97);opacity:0;
 transition:transform 260ms cubic-bezier(.22,1,.36,1),opacity 260ms cubic-bezier(.22,1,.36,1)}
#windBoardModal81.is-open .wb81-frame{transform:translateY(0) scale(1);opacity:1}
#windBoardModal81.is-leaving .wb81-frame{transform:translateY(12px) scale(.98);opacity:0;
 transition:transform 200ms cubic-bezier(.4,0,1,1),opacity 200ms cubic-bezier(.4,0,1,1)}
/* 四角古铜包角与铆钉 */
#windBoardModal81 .wb81-corner{position:absolute;width:20px;height:20px;pointer-events:none;
 border:3px solid #c69a57;opacity:.82}
#windBoardModal81 .wc-tl{top:6px;left:6px;border-right:0;border-bottom:0;border-radius:5px 0 0 0}
#windBoardModal81 .wc-tr{top:6px;right:6px;border-left:0;border-bottom:0;border-radius:0 5px 0 0}
#windBoardModal81 .wc-bl{bottom:6px;left:6px;border-right:0;border-top:0;border-radius:0 0 0 5px}
#windBoardModal81 .wc-br{bottom:6px;right:6px;border-left:0;border-top:0;border-radius:0 0 5px 0}
/* 顶部雕花木牌匾 */
#windBoardModal81 .wb81-plaque{position:relative;margin:-30px auto 12px;width:fit-content;padding:7px 26px;
 border-radius:9px;background:linear-gradient(180deg,#5d3920,#3f2414);
 border:1.5px solid #c99d58;box-shadow:0 8px 20px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,232,188,.25);
 color:#ffe6ae;font-size:clamp(16px,2vw,20px);font-weight:700;letter-spacing:2.4px;text-align:center}
/* 软木衬底面板 */
#windBoardModal81 .wb81-cork{position:relative;padding:20px 22px 16px;border-radius:8px;
 background:radial-gradient(circle at 22% 18%,rgba(222,178,124,.22),transparent 46%),
  radial-gradient(circle at 78% 82%,rgba(74,42,20,.26),transparent 52%),
  repeating-radial-gradient(circle at 12px 14px,rgba(56,30,14,.09) 0 1px,transparent 1px 11px),
  linear-gradient(160deg,#9b704a,#845b39 58%,#734d2f);
 box-shadow:inset 0 4px 16px rgba(24,10,3,.52),inset 0 0 0 1px rgba(48,24,10,.45)}
#windBoardModal81 .wb81-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 20px}
@media (max-width:640px){#windBoardModal81 .wb81-grid{grid-template-columns:1fr;gap:14px}}
/* 4 张微斜手写羊皮委托纸条 */
#windBoardModal81 .wb81-note{position:relative;text-align:left;cursor:pointer;padding:18px 18px 14px;
 border-radius:4px 4px 6px 4px;border:1px solid #b59262;
 background:linear-gradient(164deg,#fbf2de,#efe0be 72%,#e4cfa4);
 color:#352414;font-family:inherit;
 box-shadow:2px 7px 18px rgba(26,12,4,.38),inset 0 0 18px rgba(145,102,48,.14);
 transform:rotate(var(--rot,0deg));
 transition:transform 190ms cubic-bezier(.22,1,.36,1),box-shadow 190ms ease,border-color 190ms ease}
#windBoardModal81 .wb81-note:hover,#windBoardModal81 .wb81-note:focus-visible{
 transform:rotate(0deg) translateY(-4px) scale(1.015);
 box-shadow:0 14px 28px rgba(18,8,2,.48),0 0 0 2px #f6cf7c;
 border-color:#d89c42;outline:none;z-index:2}
#windBoardModal81 .wb81-note.is-tracked{
 border-color:#d4922c;box-shadow:0 10px 24px rgba(26,12,4,.42),0 0 0 2px rgba(255,214,118,.88)}
#windBoardModal81 .wb81-note.is-done{
 background:linear-gradient(164deg,#f4ebd4,#e5d6b4 75%,#d8c499);color:#523e2a}
/* 立体圆头图钉 */
#windBoardModal81 .wb81-pin{position:absolute;top:-7px;left:50%;transform:translateX(-50%);
 width:14px;height:14px;border-radius:50%;
 background:radial-gradient(circle at 35% 32%,#ff9b85,#b63a2c 68%,#6e1c14);
 box-shadow:0 3px 5px rgba(20,8,2,.5),inset 0 1px 1px rgba(255,255,255,.55)}
#windBoardModal81 .wb81-note.is-tracked .wb81-pin{
 background:radial-gradient(circle at 35% 32%,#fff6cc,#e8b038 65%,#9c6410);
 box-shadow:0 0 12px rgba(255,212,102,.85),0 3px 5px rgba(20,8,2,.45)}
#windBoardModal81 .wb81-note.is-done .wb81-pin{
 background:radial-gradient(circle at 35% 32%,#9ed4be,#3b7f64 68%,#224e3c)}
#windBoardModal81 .wb81-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
#windBoardModal81 .wb81-from{font:600 11px system-ui,"PingFang SC",sans-serif;letter-spacing:.6px;
 color:#7e5832;padding:2px 7px;border-radius:999px;background:rgba(136,96,48,.13)}
#windBoardModal81 .wb81-prog{font:600 11.5px system-ui,"PingFang SC",sans-serif;color:#8c4e1f}
#windBoardModal81 .wb81-note.is-done .wb81-prog{color:#2d6e52}
#windBoardModal81 .wb81-title{margin:0 0 5px;font-size:16.5px;font-weight:700;color:#2e1d0f;letter-spacing:.6px}
#windBoardModal81 .wb81-desc{margin:0 0 11px;font-size:12.8px;line-height:1.58;color:#543d26;
 font-family:system-ui,"PingFang SC",sans-serif}
#windBoardModal81 .wb81-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;
 padding-top:8px;border-top:1px dashed rgba(132,96,52,.36);font-family:system-ui,"PingFang SC",sans-serif}
#windBoardModal81 .wb81-reward{font-size:11.5px;font-weight:600;color:#6c4820;display:inline-flex;align-items:center;gap:4px}
#windBoardModal81 .wb81-track{font-size:11.5px;font-weight:600;color:#9d5818}
#windBoardModal81 .wb81-note.is-tracked .wb81-track{color:#b35f0a}
/* 完成后压盖的绯红星纹火漆印章 */
#windBoardModal81 .wb81-seal{position:absolute;right:12px;bottom:10px;width:54px;height:54px;border-radius:50%;
 display:grid;place-items:center;pointer-events:none;transform:rotate(-14deg);
 background:radial-gradient(circle at 36% 32%,#d85242,#9d2720 62%,#6d1410);
 border:2px dashed rgba(255,216,184,.48);
 box-shadow:0 4px 10px rgba(48,8,6,.45),inset 0 2px 4px rgba(255,198,176,.35);
 color:#ffebd2;font-size:11px;font-weight:700;line-height:1.15;text-align:center;letter-spacing:.5px}
/* 底部灯串进度与返回提示 */
#windBoardModal81 .wb81-foot{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;
 margin-top:14px;padding:8px 6px 0;color:#f6e2b8;font:500 12.5px system-ui,"PingFang SC",sans-serif}
#windBoardModal81 .wb81-lamps{display:inline-flex;align-items:center;gap:8px}
#windBoardModal81 .wb81-lamp{display:inline-block;width:11px;height:14px;border-radius:6px;
 background:#4d382c;border:1px solid rgba(255,220,160,.28);transition:all 200ms ease}
#windBoardModal81 .wb81-lamp.on{background:radial-gradient(circle at 45% 40%,#fff5c8,#f4a63a 70%,#c4542a);
 border-color:#ffe8a4;box-shadow:0 0 10px rgba(255,204,102,.85)}
#windBoardModal81 .wb81-close{cursor:pointer;background:rgba(36,22,14,.68);color:#ffe8ba;
 border:1px solid rgba(232,196,132,.52);border-radius:999px;padding:5px 14px;
 font:500 12px system-ui,"PingFang SC",sans-serif;transition:background 160ms ease}
#windBoardModal81 .wb81-close:hover{background:rgba(68,42,24,.88)}
`;
document.head.appendChild(windBoardCss81);

const windBoardModal81=document.createElement('section');
windBoardModal81.id='windBoardModal81';
windBoardModal81.hidden=true;
windBoardModal81.setAttribute('role','dialog');
windBoardModal81.setAttribute('aria-modal','true');
windBoardModal81.setAttribute('aria-label','风下长街镇民委任板');
windBoardModal81.innerHTML=
 '<div class="wb81-frame">' +
  '<i class="wb81-corner wc-tl" aria-hidden="true"></i><i class="wb81-corner wc-tr" aria-hidden="true"></i>' +
  '<i class="wb81-corner wc-bl" aria-hidden="true"></i><i class="wb81-corner wc-br" aria-hidden="true"></i>' +
  '<div class="wb81-plaque">✦ 风下长街 · 镇民委任板 ✦</div>' +
  '<div class="wb81-cork">' +
   '<div class="wb81-grid" id="wb81Grid"></div>' +
  '</div>' +
  '<div class="wb81-foot">' +
   '<div class="wb81-lamps" id="wb81Lamps"></div>' +
   '<div style="display:flex;align-items:center;gap:12px">' +
    '<span id="wb81Status" style="color:#ffe4a0;opacity:.92">点击纸条或按 K 联动星引追踪</span>' +
    '<button type="button" class="wb81-close" id="wb81Close">收起 · Esc</button>' +
   '</div>' +
  '</div>' +
 '</div>';
document.body.appendChild(windBoardModal81);

function windBoardItems81(){
 const kiteN=WIND_KITES31.filter(k=>windFlag23(k.id)).length;
 return [
  {id:'ride',rot:'-1.6deg',from:'邮差托付',title:'修通长街索道',
   desc:'渡过断桥、撞开检修格栅并重振坡顶大风车，替街坊重新接通跨崖索道。',
   reward:'🚡 索道通航 · 钟塔启封',done:windFlag23('ride'),
   prog:windFlag23('ride')?'已完成':windFlag23('rope')?'索道已通 · 待返程':windFlag23('mill')?'风车已转 · 接绞盘':'待修牵引索'},
  {id:'window',rot:'1.4deg',from:'崖下旧信',title:'崖下第三户送信',
   desc:'乘旧货梯或沿邮亭旁篮子绳下潜崖腹，寻回卡住的信篮并送抵那扇紧闭的窗。',
   reward:'🪜 崖腹捷径 · 暖窗点亮',done:windFlag23('window'),
   prog:windFlag23('window')?'已完成':windFlag23('letter')?'已拾旧信 · 找窗门':'待寻信篮'},
  {id:'kiteDone',rot:'1.1deg',from:'风筝铺托付',title:'寻回三只断线风筝',
   desc:'帮风筝铺找回被大风刮走的 3 只断线风筝，带回铺里换取店主珍藏的心碎谢礼。',
   reward:'💎 心之碎片 · 铺主谢礼',done:windFlag23('kiteDone'),
   prog:windFlag23('kiteDone')?'已完成':(kiteN===3?'已集 3/3 · 回风筝铺':'已寻 '+kiteN+' / 3')},
  {id:'arena',rot:'-1.3deg',from:'街巷守望',title:'平息纸鸢之巷风乱',
   desc:'前往东侧晾衣巷敲响「风铃战柱」，击退作乱的风系小怪，还街巷一份安宁。',
   reward:'✦ 4 枚星屑 · 巷道安宁',done:windFlag23('arena'),
   prog:windFlag23('arena')?'已完成':'待敲风铃战柱'}
 ];
}

function renderWindBoard81(){
 const items=windBoardItems81();
 if(windBoardTrack81&&windFlag23(windBoardTrack81))windBoardTrack81=null;
 const grid=document.getElementById('wb81Grid');grid.innerHTML='';
 items.forEach((it,idx)=>{
  const tracked=!it.done&&windBoardTrack81===it.id;
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='wb81-note'+(it.done?' is-done':'')+(tracked?' is-tracked':'');
  btn.style.setProperty('--rot',it.rot);
  btn.dataset.idx=String(idx);
  btn.innerHTML=
   '<span class="wb81-pin" aria-hidden="true"></span>' +
   '<div class="wb81-top"><span class="wb81-from">'+it.from+'</span><span class="wb81-prog">'+(it.done?'✓ ':'◦ ')+it.prog+'</span></div>' +
   '<h3 class="wb81-title">'+it.title+'</h3>' +
   '<p class="wb81-desc">'+it.desc+'</p>' +
   '<div class="wb81-meta"><span class="wb81-reward">'+it.reward+'</span>' +
    (it.done?'':'<span class="wb81-track">'+(tracked?'✦ 星引追踪中':'点击追踪 ✦')+'</span>') +
   '</div>' +
   (it.done?'<span class="wb81-seal" aria-hidden="true">已结<br>✦</span>':'');
  btn.onclick=()=>{
   windBoardFocusIdx81=idx;
   const st=document.getElementById('wb81Status');
   if(it.done){
    if(st)st.textContent='✦ 「'+it.title+'」已盖上火漆印章结案啦！';
    if(typeof g30Voice==='function')g30Voice(659.3,0,.18,.012,[1,2],[1,.2]);
    return;
   }
   if(windBoardTrack81===it.id){
    windBoardTrack81=null;
    renderWindBoard81();
    if(st)st.textContent='已取消追踪 · 星引恢复主线引导';
    return;
   }
   windBoardTrack81=it.id;
   if(typeof g30Voice==='function')[587.3,880].forEach((f,i)=>g30Voice(f,i*.07,.45,.016,[1,2],[1,.2]));
   openWindBoard81(false);
   windSay23('✦ 星引已锁定委任「'+it.title+'」',3.2);
   setTimeout(()=>{if(level===3&&playing&&typeof srGuide21==='function')srGuide21();},180);
  };
  grid.appendChild(btn);
 });
 const doneCnt=items.filter(it=>it.done).length;
 let lampsHtml='<span>🏮 广场庆典暖灯 '+doneCnt+' / 4</span>';
 for(let i=0;i<4;i++)lampsHtml+='<i class="wb81-lamp'+(i<doneCnt?' on':'')+'" aria-hidden="true"></i>';
 document.getElementById('wb81Lamps').innerHTML=lampsHtml;
}

function openWindBoard81(open=true){
 if(open){
  if(windBoardCloseTimer81){clearTimeout(windBoardCloseTimer81);windBoardCloseTimer81=0;}
  windBoardOpen81=true;tutorialOpen455=true;resetButtons();
  windBoardModal81.hidden=false;windBoardModal81.classList.remove('is-leaving');
  renderWindBoard81();
  if(typeof g30Voice==='function')g30Voice(392,0,.22,.012,[1,2],[1,.2]);
  requestAnimationFrame(()=>{
   if(!windBoardOpen81)return;
   windBoardModal81.classList.add('is-open');
   const first=windBoardModal81.querySelector('.wb81-note:not(.is-done)')||windBoardModal81.querySelector('.wb81-note');
   if(first)first.focus({preventScroll:true});
  });
 }else{
  if(!windBoardOpen81&&windBoardModal81.hidden)return;
  windBoardOpen81=false;tutorialOpen455=false;resetButtons();
  windBoardModal81.classList.remove('is-open');windBoardModal81.classList.add('is-leaving');
  if(windBoardCloseTimer81)clearTimeout(windBoardCloseTimer81);
  windBoardCloseTimer81=setTimeout(()=>{
   windBoardCloseTimer81=0;
   if(!windBoardOpen81){windBoardModal81.hidden=true;windBoardModal81.classList.remove('is-leaving');}
  },210);
 }
}
document.getElementById('wb81Close').onclick=()=>openWindBoard81(false);
windBoardModal81.addEventListener('click',e=>{if(e.target===windBoardModal81)openWindBoard81(false);});
{const prevClose=closeLesson455;closeLesson455=function(){if(windBoardOpen81){openWindBoard81(false);return}prevClose()};}
UIManager.register('windBoardModal81',{
 priority:72,visible:()=>windBoardOpen81,back:()=>openWindBoard81(false),
 initial:()=>windBoardModal81.querySelector('.wb81-note:not(.is-done)')||document.getElementById('wb81Close'),
 onKey(e){
  if(!windBoardOpen81)return false;
  if(e.code==='Escape'){if(!e.repeat)openWindBoard81(false);return true;}
  const notes=[...windBoardModal81.querySelectorAll('.wb81-note')];
  if(!notes.length)return false;
  let idx=notes.indexOf(document.activeElement);if(idx<0)idx=windBoardFocusIdx81;
  if(e.code==='ArrowRight'||e.code==='KeyD'){idx=(idx+1)%notes.length;windBoardFocusIdx81=idx;notes[idx].focus();return true;}
  if(e.code==='ArrowLeft'||e.code==='KeyA'){idx=(idx+notes.length-1)%notes.length;windBoardFocusIdx81=idx;notes[idx].focus();return true;}
  if(e.code==='ArrowDown'||e.code==='KeyS'){idx=(idx+2)%notes.length;windBoardFocusIdx81=idx;notes[idx].focus();return true;}
  if(e.code==='ArrowUp'||e.code==='KeyW'){idx=(idx+notes.length-2)%notes.length;windBoardFocusIdx81=idx;notes[idx].focus();return true;}
  if(e.code==='KeyK'||e.code==='Enter'||e.code==='Space'){if(!e.repeat&&notes[idx])notes[idx].click();return true;}
  return false;
 }
});

// 练刀草人木桩（广场 x=3245, y=610）：打完回能、爆真实伤害数字，方便试刀与试星技
const WIND_DUMMY80={x:3245,y:610,sway:0,v:0,flash:0};
function windDummyHit80(ox,oy,angle,reach){
 if(level!==3||!wind23||windRoomAt31())return;
 const D=WIND_DUMMY80;
 if(attackArcHits(ox,oy,angle,D.x,D.y-34,26,reach+12)){
  const dmg=growthDeal30(D.x,D.y-52);
  D.v=(player.x+player.w/2<D.x?1:-1)*10;D.flash=.22;
  burst(D.x,D.y-36,'#ffe29c',12);shake=Math.max(shake,2.2);sfx('impact');
  if(typeof g30EnGain==='function')g30EnGain(1);
 }
}
{const wt=windTick23;windTick23=function(dt){
 wt(dt);
 if(level!==3||!wind23)return;
 const D=WIND_DUMMY80;D.flash=Math.max(0,D.flash-dt);
 D.v+=(-D.sway*48-D.v*7)*dt;D.sway+=D.v*dt;
 if(!windRoomAt31()){
  for(const s of shots)if(s.life>0&&Math.abs(s.x-D.x)<22&&s.y>D.y-66&&s.y<D.y){
   s.life=0;growthShot30(s);D.v=(s.vx>=0?1:-1)*7;D.flash=.2;burst(D.x,D.y-36,'#b8f6ff',10);sfx('impact');
  }
 }
}}

function windTownPropsDraw80(){
 // 1) 小镇委托公告板（旧邮亭旁 x=3135）
 if(wVisible(3075,3195,500,620)){
  const x=3135,y=610;
  g.save();
  g.fillStyle='#5a3c28';g.fillRect(x-28,y-64,6,64);g.fillRect(x+22,y-64,6,64);
  g.fillStyle='#4a3020';g.fillRect(x-36,y-106,72,50);
  g.fillStyle='#d8be92';g.fillRect(x-32,y-102,64,42);
  // 贴在板上的委托纸条（完成变绿勾）
  const done=[windFlag23('ride'),windFlag23('window'),windFlag23('kiteDone'),windFlag23('arena')];
  for(let i=0;i<4;i++){
   const px=x-26+(i%2)*30,py=y-96+Math.floor(i/2)*19;
   g.fillStyle=done[i]?'#c8ebd8':'#fff6e2';g.fillRect(px,py,22,14);
   g.fillStyle=done[i]?'#2f8058':'#b85842';g.fillRect(px+9,py-2,4,4);
  }
  g.fillStyle='rgba(20,30,48,.82)';g.fillRect(x-34,y-126,68,16);
  g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='#ffe8aa';g.fillText('小镇委托板',x,y-114);
  g.restore();
 }
 // 2) 练刀草人木桩（x=3245）
 if(wVisible(3195,3295,520,620)){
  const D=WIND_DUMMY80,f=D.flash>0;
  g.save();g.translate(D.x,D.y);
  g.fillStyle='rgba(10,16,24,.28)';g.beginPath();g.ellipse(0,1,20,4,0,0,Math.PI*2);g.fill();
  g.rotate(D.sway*.09);
  g.fillStyle='#5c3d28';g.fillRect(-4,-60,8,60);g.fillRect(-20,-42,40,6);
  g.fillStyle=f?'#fff7df':'#cfa86e';g.beginPath();g.roundRect(-13,-56,26,32,6);g.fill();
  g.strokeStyle='#7a5832';g.lineWidth=1.8;g.stroke();
  g.fillStyle=f?'#fff7df':'#e0be84';g.beginPath();g.arc(0,-66,11,0,Math.PI*2);g.fill();g.stroke();
  g.fillStyle='#4a3426';g.fillRect(-5,-68,2.5,2.5);g.fillRect(3,-68,2.5,2.5);
  g.restore();
 }
 // 3) 小镇随委托完成点亮的庆典暖灯串
 const doneCnt=[windFlag23('ride'),windFlag23('window'),windFlag23('kiteDone'),windFlag23('arena')].filter(Boolean).length;
 if(doneCnt>0&&wVisible(1000,3200,240,360)){
  g.save();
  for(let i=0;i<doneCnt*3;i++){
   const lx=1120+i*170,ly=296+Math.sin(i*1.1)*12;
   g.globalCompositeOperation='lighter';g.globalAlpha=.42;g.drawImage(sc22GlowGold,lx-26,ly-26,52,52);
   g.globalCompositeOperation='source-over';g.globalAlpha=1;
   g.fillStyle='#ffd67a';g.beginPath();g.arc(lx,ly,4.2,0,Math.PI*2);g.fill();
  }
  g.restore();
 }
}
function windRoomPropsDraw80(R){
 if(!R)return;
 const x0=R.x0,FY=WIND_FY31;
 if(R.kind==='bakery'){
  // 预览82：精绘热窑面包柜台（圆弧玻璃防尘罩 + 星角金酥面包 + 袅袅热气 + 暖木手写小立牌，彻底告别黑框！）
  const cx=x0+564;
  g.save();
  g.fillStyle='#5c3820';g.fillRect(cx-52,FY-42,104,42);g.fillStyle='#784b2c';g.fillRect(cx-46,FY-35,92,29);
  g.fillStyle='#f6e6c8';g.fillRect(cx-56,FY-47,112,6);g.fillStyle='#d4b68c';g.fillRect(cx-56,FY-41,112,2);
  // 托盘与刚出炉的星角金酥暖面包
  g.fillStyle='#a87642';g.fillRect(cx-24,FY-50,48,3.5);
  const bg=g.createRadialGradient(cx-4,FY-62,2,cx,FY-56,19);bg.addColorStop(0,'#ffe8a6');bg.addColorStop(.6,'#d88c38');bg.addColorStop(1,'#8c481c');
  g.fillStyle=bg;g.beginPath();g.arc(cx,FY-51,16,Math.PI,0);g.closePath();g.fill();
  g.strokeStyle='#fff0c4';g.lineWidth=1.5;g.beginPath();g.moveTo(cx-6,FY-62);g.lineTo(cx,FY-54);g.lineTo(cx+6,FY-62);g.stroke();
  // 半透玻璃甜品罩 + 玻璃顶钮 + 袅袅暖热气
  g.fillStyle='rgba(232,248,255,.16)';g.beginPath();g.arc(cx,FY-50,24,Math.PI,0);g.closePath();g.fill();
  g.strokeStyle='rgba(255,248,232,.48)';g.lineWidth=1.4;g.stroke();
  g.fillStyle='#ffe8b2';g.beginPath();g.arc(cx,FY-75,3,0,7);g.fill();
  for(let k=0;k<2;k++){const u=((time*.55+k*.5)%1);g.strokeStyle='rgba(255,246,228,'+((1-u)*.38).toFixed(2)+')';g.lineWidth=1.6;g.beginPath();g.moveTo(cx-6+k*12,FY-78-u*18);g.quadraticCurveTo(cx-10+k*12+Math.sin(time*4+k)*4,FY-86-u*18,cx-4+k*12,FY-94-u*18);g.stroke();}
  // 暖木羊皮小立牌（替代旧版黑方框）
  g.fillStyle='#5c3a22';g.fillRect(cx-58,FY-106,116,22);g.fillStyle='#f5e8cc';g.fillRect(cx-55,FY-103,110,16);
  g.font='bold 11px "Noto Serif CJK SC",system-ui';g.textAlign='center';g.fillStyle='#5a3316';g.fillText('✦ 星角暖面包 · 25星屑',cx,FY-91);
  g.restore();
 }
 if(R.kind==='clock'){
  // 老钟表匠工坊内的实体星针锻造砧！
  const ax=x0+540;
  g.save();
  g.fillStyle='#3d2c22';g.fillRect(ax-26,FY-28,52,28);
  g.fillStyle='#5c6e78';g.beginPath();g.moveTo(ax-36,FY-42);g.lineTo(ax+28,FY-42);g.lineTo(ax+40,FY-34);g.lineTo(ax+22,FY-26);g.lineTo(ax-24,FY-26);g.closePath();g.fill();
  g.fillStyle='#d9c496';g.fillRect(ax-32,FY-43,60,3);
  g.fillStyle='rgba(20,30,48,.82)';g.fillRect(ax-52,FY-74,104,20);
  g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='#ffe8a2';g.fillText('⚒ 星针锻造砧 · R',ax,FY-60);
  g.restore();
 }
}
{const wtg=windTargets23;windTargets23=function(){
 const T=wtg(),p=player,cx=p.x+p.w/2,feet=p.y+p.h,R=windRoomAt31();
 const near=(x,y,r=56)=>Math.abs(cx-x)<r&&Math.abs(feet-y)<46;
 if(R){
  if(R.kind==='bakery'&&near(R.x0+564,WIND_FY31,64))T.unshift({k:'buyBread80',label:'买一块星角暖面包（25 星屑）'});
  if(R.kind==='clock'&&near(R.x0+540,WIND_FY31,64))T.unshift({k:'anvil80',label:'使用实体星针锻造砧'});
  return T;
 }
 if(near(3135,610,54))T.unshift({k:'board80',label:'查看镇民委任板'});
 return T;
}}
{const wint=windInteract23;windInteract23=function(){
 if(!playing||level!==3||!wind23||tutorialOpen455||windDoorBusy31)return;
 const t=windTargets23()[0];
 if(t?.k==='bellShop80'){openBellShop80(true);return;}
 if(t?.k==='buyBread80'){
  if(G30.stardust<25){windSay23('星屑不足 25 · 面包师冲你笑笑说下次再来',2.6);return;}
  g30ChangeDust(-25);
  player.hp=growthMaxHp30();
  G30.breadShield80=1;g30Save();
  if(typeof hpEl!=='undefined')hpEl.textContent=growthHpText30();
  burst(player.x+14,player.y+18,'#ffe28a',26);
  if(typeof g30Voice==='function')[523.3,659.3,784,1046.5].forEach((f,i)=>g30Voice(f,i*.05,.5,.016,[1,2],[1,.25]));
  windSay23('🍞 咬下热腾腾的星角暖面包 · 生命回满并获得金色护盾心 💛！',4);
  return;
 }
 if(t?.k==='anvil80'){
  if(typeof openGrowth30==='function'){if(typeof g30Voice==='function')g30Voice(880,0,.3,.02,[1,2.4],[1,.3]);openGrowth30();}
  return;
 }
 if(t?.k==='board80'){
  openWindBoard81(true);
  return;
 }
 wint();
}}

// 第三章：接通传动 / 冷却 / 点燃中央炉时，奏一句短回应，再由主线进入下一层编配
