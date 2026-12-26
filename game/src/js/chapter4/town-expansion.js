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
  npc:{name:'晴铃',col:'#3e7c78',hat:'bell'}}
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
 M('kite',10150,435);M('puff',10900,360,{drift:1});M('chime',11420,520);M('puff',12380,470,{drift:1,big:1});M('kite',12900,435);
 M('puff',13900,320,{drift:1,big:1});M('kite',14650,210);M('chime',15400,145);M('puff',16100,70,{drift:1,big:1});M('kite',16900,60);M('chime',17900,145);M('kite',18500,80)}}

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
 const lamps=k==='bakery'?[x0+310,x0+620]:k==='bellshop'?[x0+385,x0+605]:k==='kite'?[x0+280,x0+740]:k==='clock'?[x0+240,x0+720]:k==='mill'?[x0+340,x0+790]:[];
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
  // 铜钥匙挂钩
  g.fillStyle='#8a7254';g.fillRect(x0+370,FY-172,14,14);
  if(!windFlag23('millKey')){g.fillStyle='#e5b84b';g.beginPath();g.arc(x0+377,FY-162,5,0,7);g.fill();g.fillRect(x0+375,FY-157,4,14)}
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
 }
 // 出口门
 g.fillStyle='#4a2e1e';g.fillRect(x0+76,FY-130,68,130);g.fillStyle='#6a4430';g.fillRect(x0+82,FY-124,56,124);g.fillStyle='#e8c080';g.fillRect(x0+128,FY-66,5,6);
 g.globalCompositeOperation='lighter';g.globalAlpha=.25;g.drawImage(WIND_GLASS31,x0+60,FY-60,100,100);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 // 宝箱
 if(R.chest){const open=windFlag23('chest'+i),cx=x0+880;g.fillStyle='#6a4024';g.fillRect(cx-30,FY-40,60,40);g.fillStyle='#d8a848';g.fillRect(cx-30,FY-24,60,4);g.fillRect(cx-4,FY-30,8,10);
  g.fillStyle='#7a4a2a';if(open){g.fillRect(cx-30,FY-62,60,10)}else{g.beginPath();g.moveTo(cx-30,FY-40);g.quadraticCurveTo(cx,FY-58,cx+30,FY-40);g.closePath();g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.15*Math.sin(time*3);g.drawImage(WIND_GLASS31,cx-30,FY-70,60,60);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
 windNpc31(x0+R.npcX,FY,R.npc,R);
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
{const ww=windWorld23;windWorld23=function(){
 ww();if(level!==3||!wind23)return;
 if(!windRoomAt31()){
  windMillDraw31();windZipDraw31();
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
