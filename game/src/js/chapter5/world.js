// ================= v5.7.0 预览55 · 第五章《镜海回廊》核心世界、九大区域与存档 =================
// 主地图 WORLD=16200，表海 y=420，沉穹圣殿主地面 y=1520。
const MIRROR_SAVE55='stardust_mirror_v55';
const MIRROR_Y55=420;
const MIRROR_WORLD55=16200;
const M89_MID_ARENA={x:8960,y:1340,left:8550,right:9380,top:880,wallW:20};
const M90_INNER_ROOM={left:17000,right:18200,floorY:1520};
levelName[4]='第五章：镜海回廊';
bossNames[4]='潮汐观测者';

const M55_ZONES=[
 {id:'shore',    name:'浅滩初镜',   sub:'天空之镜 · 半月合圆',     x0:0,     x1:2200,  y0:-400,  y1:540},
 {id:'colonnade',name:'潮汐拱廊',   sub:'沉水白石 · 中心枢纽',     x0:2200,  x1:5200,  y0:-260,  y1:540},
 {id:'bay',      name:'沉月碎碑湾', sub:'金缮裂镜 · 碎碑岛链',     x0:5200,  x1:8400,  y0:-240,  y1:540},
 {id:'under',    name:'潜镜深殿',   sub:'表里倒悬 · 液态银海之下', x0:1800,  x1:6400,  y0:540,   y1:1980},
 {id:'abyss',    name:'逆流月渊',   sub:'星雨升空 · 镜影圣坛',     x0:6400,  x1:10400, y0:540,   y1:1980},
 {id:'dome',     name:'琉璃钟顶',   sub:'彩绘花窗 · 棱镜折光圣穹', x0:2400,  x1:6800,  y0:-1450, y1:-260},
 {id:'skybridge',name:'玫瑰花窗天桥',sub:'虹光高廊 · 旋镜滑翔',    x0:6800,  x1:11400, y0:-1450, y1:-240},
 {id:'twinhall', name:'双面镜厅',   sub:'通天晶镜 · 镜身双影',     x0:8400,  x1:11800, y0:-240,  y1:540},
 {id:'causeway', name:'黑镜长堤',   sub:'极夜极光 · 静默星海',     x0:11800, x1:13800, y0:-500,  y1:540},
 {id:'sanctum',  name:'观潮镜台',   sub:'无垠黑镜 · 潮汐观测者',   x0:13800, x1:16200, y0:-600,  y1:540},
 {id:'innerSanctum',name:'沉穹镜心内殿',sub:'主镜深处 · 照见自我', x0:16600, x1:18600, y0:1000, y1:1980}
];

const M55_LAMPS=[
 {id:'shore',    x:420,   y:420,  name:'浅滩初镜'},
 {id:'colonnade',x:3220,  y:420,  name:'潮汐拱廊'},
 {id:'under',    x:3560,  y:1160, name:'潜镜深殿'},
 {id:'abyss',    x:8780,  y:1340, name:'逆流月渊'},
 {id:'dome',     x:4680,  y:-680, name:'琉璃钟顶'},
 {id:'bay',      x:6560,  y:420,  name:'沉月碎碑湾'},
 {id:'twinhall', x:9160,  y:420,  name:'双面镜厅'},
 {id:'sanctum',  x:13580, y:420,  name:'观潮前庭'}
];

// 月井镜池：表世界 <-> 潜镜里世界 双向潜入点
const M55_WELLS=[
 {id:'wA_top', x:3680, y:420,  toX:3680, toY:1160, dir:'down', name:'月井镜池 · 潜入潜镜深殿'},
 {id:'wA_bot', x:3680, y:1160, toX:3680, toY:420,  dir:'up',   name:'银镜归井 · 浮回潮汐拱廊'},
 {id:'wB_top', x:6920, y:420,  toX:6830, toY:1300, dir:'down', name:'月井镜池 · 潜入逆流月渊'},
 {id:'wB_bot', x:6830, y:1300, toX:6920, toY:420,  dir:'up',   name:'银镜归井 · 浮回沉月碎碑湾'},
 {id:'wC_bot', x:9860, y:1340, toX:9160, toY:420,  dir:'up',   name:'圣坛镜井 · 跃入双面镜厅'}
];

// 镜海全局实时态
let M55=null;

function mirrorFresh55(){
 return {
  v:55,
  lamp:'shore',
  lamps:['shore'],
  flags:{},
  stars:[],
  visited:['shore'],
  cleared:false
 };
}

// 导入和现场读档使用同一套规则。可选字段沿用旧档默认值。
function mirrorSaveIssue55(v){
 const lamp=id=>M55_LAMPS.some(l=>l.id===id);
 const list=(a,test)=>Array.isArray(a)&&a.every(test);
 if(!v||v.v!==55)return '版本应为 55';
 if(v.lamp!==undefined&&!lamp(v.lamp))return '当前星灯无法识别';
 if(v.lamps!==undefined&&!list(v.lamps,lamp))return '点亮的星灯列表无效';
 if(v.stars!==undefined&&!list(v.stars,i=>Number.isInteger(i)&&i>=0&&i<M55_STARS.length))return '星屑序号超出范围或不是整数';
 if(v.flags!==undefined&&(!v.flags||typeof v.flags!=='object'||Array.isArray(v.flags)||
    !Object.values(v.flags).every(f=>typeof f==='boolean'||f===0||f===1)))return '机关记录无效';
 if(v.visited!==undefined&&!list(v.visited,id=>typeof id==='string'))return '探索区域列表无效';
 if(v.cleared!==undefined&&typeof v.cleared!=='boolean')return '通关标记无效';
 if(v.stamp!==undefined&&!Number.isFinite(v.stamp))return '存档时间无效';
 return '';
}

// null 仅表示没有存档；读取失败时返回 undefined，禁止后续自动保存覆盖原文。
function mirrorLoad55(){
 try{
  const raw=localStorage.getItem(MIRROR_SAVE55);
  if(raw===null)return null;
  const v=JSON.parse(raw);
  if(mirrorSaveIssue55(v))return;
  const s={...mirrorFresh55(),...v};
  s.lamps=[...new Set(['shore',...s.lamps,s.lamp])];
  return s;
 }catch{return undefined}
}

function mirrorWrite55(){
 if(!M55||devTools?.practice)return true;
 if(M55.readOnly)return false;
 M55.s.stars=collect.map((c,i)=>c.got?i:-1).filter(i=>i>=0);
 M55.s.stamp=Date.now();
 try{localStorage.setItem(MIRROR_SAVE55,JSON.stringify(M55.s));return true}catch(e){return false}
}

function mirrorFlag55(k){return !!(M55&&M55.s.flags[k])}
function mirrorSet55(k,v=true){if(!M55)return;M55.s.flags[k]=v;mirrorWrite55()}

function mirrorZoneAt55(x,y){
 for(const z of M55_ZONES){
  if(x>=z.x0&&x<z.x1&&y>=z.y0&&y<z.y1)return z;
 }
 return y>540?M55_ZONES[3]:M55_ZONES[0];
}

// 去 AI 味月银宣纸鎏金星轨诗签提示与底部实体书签交互条（零暗蓝药丸！）
const mirrorNoticeEl55=(()=>{
 const d=document.createElement('div');d.id='mirrorNotice55';
 d.style.cssText='position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:26;max-width:min(620px,84vw);padding:9px 28px;border-radius:2px;background:linear-gradient(90deg,rgba(242,248,255,0),rgba(242,248,255,.94) 12%,rgba(232,242,252,.94) 88%,rgba(232,242,252,0));border-top:1px solid rgba(198,162,92,.72);border-bottom:1px solid rgba(138,176,208,.75);color:#172d44;font:600 13.5px/1.65 "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif;letter-spacing:1.1px;text-align:center;box-shadow:0 10px 26px rgba(6,16,34,.22);opacity:0;pointer-events:none;transition:opacity .32s ease';
 document.body.appendChild(d);return d;
})();

const mirrorActionEl55=(()=>{
 const b=document.createElement('button');b.id='mirrorAction55';b.type='button';b.className='hide';
 b.style.cssText='position:fixed;left:50%;bottom:max(66px,calc(48px + env(safe-area-inset-bottom)));transform:translateX(-50%);z-index:25;display:inline-flex;align-items:center;gap:10px;max-width:min(700px,92vw);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:8px 18px 8px 12px;border-radius:2px;background:linear-gradient(180deg,rgba(244,250,255,.94),rgba(224,238,248,.92));border:1px solid #9ec4dc;border-left:3px solid #d4b06a;color:#1b2f45;font:600 13px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif;letter-spacing:.7px;box-shadow:0 8px 22px rgba(6,16,34,.36),inset 0 1px 0 rgba(255,255,255,.85);cursor:pointer;touch-action:manipulation';
 document.body.appendChild(b);return b;
})();

function mirrorSay55(text,dur=3.4){
 if(!M55)return;
 mirrorNoticeEl55.textContent=text;
 mirrorNoticeEl55.style.opacity='1';
 M55.noticeUntil=time+dur;
}

// ---------- 九大区域精细立体地形构建 ----------
function mirrorBuildLayout55(){
 const P=[],add=(x,y,w,h,skin,extra={})=>P.push({x,y,w,h,skin,m55:1,...extra});

 // ====== Zone 1: 浅滩初镜 (x: 0..2200, y: 420) ======
 // 广袤如镜的浅水白石浅滩，步步生涟漪
 add(0,420,1260,96,'alabaster',{shallow:true});
 // 「水中藏真」第一处惊艳直觉：x=1260..1720 表面空无一物，倒影里却发着冰蓝微光阶梯！
 add(1310,368,120,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(1470,312,120,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(1630,260,130,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 // 浅滩下方防落水托底（就算没看倒影掉下去，也只是轻轻踩回浅水继续试！）
 add(1260,432,520,84,'alabaster',{shallow:true});
 // 东侧初镜拱门石台
 add(1780,420,440,96,'alabaster',{shallow:true});
 add(1830,245,190,20,'alabaster',{specialShortcut08:true}); // 高处观月台

 // ====== Zone 2: 潮汐拱廊 · 中心枢纽 (x: 2200..5200, y: 420) ======
 add(2200,420,760,96,'alabaster',{shallow:true});
 // 潮汐涨落水池缺口（退潮露出海底秘台 x=3000..3120, y=492；涨潮莲灯升起）
 add(2960,492,220,24,'under',{tideSecret:true});
 add(3180,420,880,96,'alabaster',{shallow:true}); // 含星灯(3220)与月井A(3680)
 // 向上的拱廊白石阶梯 -> 通往 Zone 5 琉璃钟顶
 add(2620,290,170,20,'alabaster',{specialShortcut08:true});
 add(2860,170,180,20,'alabaster',{specialShortcut08:true});
 add(2600,45,190,20,'alabaster',{specialShortcut08:true});
 add(2870,-85,200,20,'glass',{specialShortcut08:true});
 add(3160,-210,220,20,'glass',{specialShortcut08:true});
 // 拱廊上层走廊（高处观景 + 隐藏星屑）
 add(3460,260,220,18,'alabaster',{specialShortcut08:true});
 add(3860,220,210,18,'alabaster',{specialShortcut08:true});
 // 表世界断桥（x=4060..4640）：在潜镜深殿唤醒镇海碑后会凝结出完整白玉长桥！同时上方也可靠倒影阶梯/滑翔跨越
 add(4130,360,130,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(4340,320,130,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(4520,370,120,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(4060,420,580,22,'alabaster',{bridge55:true,gone:true,specialShortcut08:true}); // 镇海碑唤醒后现身！
 add(4640,420,580,96,'alabaster',{shallow:true});
 // 预览89 物理破镜跃出水面隐藏高台（海底薄银裂镜天窗 x=4640 正上方！）
 add(4520,175,240,18,'glass',{specialShortcut08:true});

 // ====== Zone 3: 沉月碎碑湾 (x: 5200..8400, y: 420) ======
 add(5220,420,420,96,'alabaster',{shallow:true});
 // 金缮裂镜台跑酷段（踩上裂开流金纹，0.85s 碎裂成星芒，2.8s 倒流复原）
 add(5720,375,145,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(5945,325,145,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(6170,365,145,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 // 沉月碎碑中心岛（含星灯 6560 + 月井B 6920）
 add(6390,420,760,96,'alabaster',{shallow:true});
 // 高空碎碑浮台（有星屑 + 折光水母）
 add(5850,180,170,18,'alabaster',{specialShortcut08:true});
 add(6160,115,190,18,'alabaster',{specialShortcut08:true});
 add(6500,190,210,18,'alabaster',{specialShortcut08:true});
 // 东湾旋镜弹射海峡（45° 旋镜 + 金缮台 + 倒影阶梯，通往双面镜厅）
 add(7240,375,140,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(7490,305,135,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(7740,350,145,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(7980,270,150,18,'alabaster',{specialShortcut08:true});
 // 东湾裂镜天窗正上方的隐藏高台。
 add(7550,155,220,18,'glass',{specialShortcut08:true});
 add(8180,420,260,96,'alabaster',{shallow:true});

 // ====== Zone 4A: 潜镜深殿 · 沉穹圣殿西翼 ======
 // 从月井A (3680,420) 穿破水平面落入 (3680,1160)
 add(3340,1160,640,90,'under'); // 潜镜星灯(3560) + 归井A(3680)
 // 西翼：倒悬回廊 + 逆流银瀑秘密心之碎片 (x=2180, y=940)
 add(3040,1110,200,20,'under',{specialShortcut08:true});
 add(2760,1040,200,20,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(2480,985,180,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(2060,940,340,36,'under'); // 逆流银瀑秘坛（心之碎片 m5_1！）
 // 外立面西正门连贯三段下行白玉踏阶（零门口缝隙，自然跨过西石门廊直抵西殿镜面地坪！）
 add(4020,1220,165,24,'under',{specialShortcut08:true,corbel90:true});
 add(4165,1320,165,24,'under',{specialShortcut08:true,corbel90:true});
 add(4305,1420,165,24,'under',{specialShortcut08:true,corbel90:true});
 // 西殿气泡圣所主地坪（向左延伸入西门洞下 x=4420，彻底消灭门口 15px 跌落缝）+ 精准对齐 P0(4499)-P1(4871)-P2(5244) 柱间连拱挑台（0 横劈柱身！）
 add(4420,1520,900,80,'under',{bubbleFloor89:true,mirrorFloor90:true});
 add(4545,1345,275,22,'under',{specialShortcut08:true,corbel90:true,spanArch92:true});
 add(4925,1355,270,22,'under',{specialShortcut08:true,corbel90:true,spanArch92:true});
 add(5275,1410,185,22,'under',{specialShortcut08:true,corbel90:true});
 // 中殿上层镇海碑/日晷双柱主高台（精准架于 P3(5616) 与 P4(5988) 承重柱之间，附落地石拱腿）与下层退潮秘匣
 add(5470,1300,535,30,'under',{corbel90:true,specialShortcut08:true,pillarLegs92:1520});
 add(5460,1520,680,80,'under',{tideVault89:true,gone:true,mirrorFloor90:true,specialShortcut08:true});
 add(6035,1290,280,22,'under',{specialShortcut08:true,corbel90:true,spanArch92:true});
 // 镜渊探宝回溯白玉雕花沉井（紧贴 P5(6361) 与 P6(6733) 柱墩，彻底告别深蓝直方盒！）
 add(6350,1520,260,56,'under',{mirrorFloor90:true});
 add(6348,1300,22,226,'under',{wellWall92:true});
 add(6592,1300,22,226,'under',{wellWall92:true});

 // ====== Zone 4B: 逆流月渊 · 沉穹中央大圣殿（管风琴墙 × 巨构主神镜 × 2.5D纵深阶梯） ======
 add(6620,1300,440,46,'under',{corbel90:true,pillarLegs92:1520});
 // 中央主殿宽幅浅镜面大理石主地坪 + 两翼精准跨柱挑台（P7-P8 与 P9-P10 之间，为中央 P8-P9 巨构主镜与大阶梯让出完整视觉中心！）
 add(7060,1520,1320,84,'under',{organHall89:true,mirrorFloor90:true});
 add(7145,1345,285,22,'under',{specialShortcut08:true,corbel90:true,spanArch92:true});
 add(7895,1345,285,22,'under',{specialShortcut08:true,corbel90:true,spanArch92:true});
 add(8265,1425,245,24,'under',{specialShortcut08:true,corbel90:true});
 // 银穹摆钟灵战场与通往双莲门、归井C的东钟楼露台（连贯白玉拱廊收口，0 矩形截断！）
 const arena=M89_MID_ARENA;
 add(8510,arena.y,880,96,'under',{mirrorFloor90:true});
 add(9390,arena.y,650,96,'under',{mirrorFloor90:true});
 add(8625,1195,125,20,'under',{specialShortcut08:true,corbel90:true});
 add(9185,1195,125,20,'under',{specialShortcut08:true,corbel90:true});
 for(const x of [arena.left,arena.right]){
  add(x,arena.top,arena.wallW,1380-arena.top,'glass',{midBossWall89:true,gone:true});
 }
 add(9576,1140,26,200,'glass',{echoGate88:true,gone:false}); // 双莲压重门

 // ====== Zone 5: 琉璃钟顶 · 折光圣穹 (高空彩绘温室 x: 2600..6800, y: -1200..-180) ======
 // 宏大对称彩绘玻璃教堂穹顶：挥剑旋转 5 面古铜棱镜，将月银光+霞金光合束于中央玫瑰水晶！
 add(3100,-320,460,24,'glass',{specialShortcut08:true});
 add(3660,-440,340,22,'glass',{specialShortcut08:true});
 add(4100,-560,340,22,'glass',{specialShortcut08:true});
 // 中央玫瑰圣穹台（星灯 4680 + 中央合束玫瑰水晶 4680,-820 + 心之碎片 m5_2！）
 add(4440,-680,520,30,'glass');
 // 西侧霞金光束平台（含棱镜 1 & 2，加宽左右安全踏足余量 >= 100px）
 add(2980,-620,340,22,'glass',{specialShortcut08:true});
 add(3440,-760,460,22,'glass',{specialShortcut08:true});
 add(3810,-860,430,22,'glass',{specialShortcut08:true});
 // 东侧月银光束平台（含棱镜 3 & 4 & 5，加宽左右安全踏足余量 >= 100px）
 add(5100,-560,340,22,'glass',{specialShortcut08:true});
 add(5550,-700,480,22,'glass',{specialShortcut08:true});
 add(5950,-840,470,22,'glass',{specialShortcut08:true});
 // 被光束照亮后绽放的「暗晶花蕾踏板」（高空捷径与宝箱台）
 add(4520,-940,320,18,'glass',{prismBloom55:'rainbow',gone:true,specialShortcut08:true}); // 虹光合束后绽放的穹顶宝台！
 add(6480,-740,340,24,'glass',{specialShortcut08:true});

 // ====== Zone 6: 玫瑰花窗天桥 · 虹光高廊 (高空滑翔弹射长廊 x: 6800..11200, y: -1100..-160) ======
 // 45° 悬空旋镜连环弹射 × 风羽滑翔的极致美学爽局！
 add(6920,-640,280,22,'glass',{specialShortcut08:true});
 add(7420,-580,180,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(7920,-690,260,22,'glass',{specialShortcut08:true});
 // 预览89 玫瑰花窗天桥中段：三面转镜折光显形「月光桥」！
 add(8180,-645,290,18,'reflect',{moonBridge89:true,gone:true,specialShortcut08:true});
 add(8480,-610,180,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(8980,-720,320,24,'glass',{specialShortcut08:true}); // 高廊玫瑰观景台
 add(9580,-600,220,20,'glass',{specialShortcut08:true});
 add(10080,-480,260,22,'glass',{specialShortcut08:true});
 // 高空降落至双面镜厅东翼的阶梯平台
 add(10560,-280,240,20,'glass',{specialShortcut08:true});
 add(10920,-80,240,20,'alabaster',{specialShortcut08:true});
 add(11200,150,240,20,'alabaster',{specialShortcut08:true});

 // ====== Zone 7: 双面镜厅 (x: 8400..11800, y: 420) ======
 // 宏伟对称长厅：中央通天晶镜 x=10100，左右完全对称结构，与镜中星光孪生体合舞解开双色光锁！
 add(8440,420,1640,96,'alabaster',{shallow:true}); // 西厅（玩家主活动侧，含星灯 9160）
 add(10120,420,1680,96,'alabaster',{shallow:true}); // 东厅（镜像侧，解锁光门后亲自走过并迎战双生剑侍！）
 // 通天晶镜中墙（解开双影谜题后化成璀璨穿行光门！）
 add(10084,-60,32,480,'glass',{twinGate55:true,gone:false});
 // 西侧阶梯与对称高台（东侧镜像位置有对应的水晶钟与符印！）
 add(8740,290,210,18,'alabaster',{specialShortcut08:true});
 add(9080,185,220,18,'alabaster',{specialShortcut08:true});
 add(9480,265,240,18,'alabaster',{specialShortcut08:true});
 // 东侧镜像对称高台
 add(10480,265,240,18,'alabaster',{specialShortcut08:true});
 add(10900,185,220,18,'alabaster',{specialShortcut08:true});
 add(11250,290,210,18,'alabaster',{specialShortcut08:true});

 // ====== Zone 8: 黑镜长堤 (x: 11800..13800, y: 420) ======
 // 极夜极光下如黑曜石般镜平的仪式长堤（通向最终观潮镜台）
 add(11800,420,2000,96,'obsidian',{shallow:true});
 add(12450,275,240,18,'obsidian',{specialShortcut08:true});
 add(13000,225,260,18,'obsidian',{specialShortcut08:true});

 // ====== Zone 9: 观潮镜台 · 无垠黑镜 Boss 战舞台 (x: 13800..16200, y: 420) ======
 // 主黑镜湖面（三阶段「碎镜星海」时分裂为 5 块漂浮金缮碎镜岛，平时无缝平整！）
 add(13800,420,2400,110,'obsidian',{shallow:true,bossFloor55:true});
 // 舞台两侧优雅的浮空黑镜侧台（便于躲避潮汐光浪与借助棱镜反击）
 add(14120,255,190,18,'obsidian',{specialShortcut08:true});
 add(15390,255,190,18,'obsidian',{specialShortcut08:true});
 // 三阶段碎镜岛屿（平时 gone:true，进入 Phase 3 自动升起发光！）
 add(14080,412,260,22,'kintsugi',{bossShard55:true,gone:true,specialShortcut08:true});
 add(14460,368,240,22,'kintsugi',{bossShard55:true,gone:true,specialShortcut08:true});
 add(14830,418,260,22,'kintsugi',{bossShard55:true,gone:true,specialShortcut08:true});
 add(15200,368,240,22,'kintsugi',{bossShard55:true,gone:true,specialShortcut08:true});
 add(15560,412,260,22,'kintsugi',{bossShard55:true,gone:true,specialShortcut08:true});
 // 战斗时两侧透明星仪空气墙
 add(13840,-280,26,720,'obsidian',{bossWall55:true,gone:true});
 add(15980,-280,26,720,'obsidian',{bossWall55:true,gone:true});

 // ====== 沉穹镜心内殿 · 由主镜进出，位于主地图边界之外 ======
 add(17000,1520,1200,80,'under',{innerSanctum90:true,mirrorFloor90:true});
 add(16976,960,24,640,'glass',{innerSanctum90:true});
 add(18200,960,24,640,'glass',{innerSanctum90:true});
 add(17110,1365,190,22,'under',{specialShortcut08:true,corbel90:true,innerSanctum90:true});
 add(17900,1365,190,22,'under',{specialShortcut08:true,corbel90:true,innerSanctum90:true});

 return P;
}

// 存档按索引记录这 96 枚星屑。
const M55_STARS=[
 // Zone 1 浅滩初镜 (8)
 [580,365],[860,365],[1120,365],[1370,315],[1530,260],[1690,205],[1920,190],[2080,365],
 // Zone 2 潮汐拱廊 (10)
 [2420,365],[2700,235],[2950,115],[3070,445],[3560,205],[3960,165],[4195,305],[4405,265],[4580,315],[4920,365],
 // Zone 3 沉月碎碑湾 (10)
 [5420,365],[5790,320],[6015,270],[6240,310],[5935,125],[6255,60],[6605,135],[7310,320],[7555,250],[8055,215],
 // Zone 4A 潜镜深殿 (10)
 [3140,1055],[2860,985],[2570,930],[2230,880],[4150,1160],[4450,1360],[4735,1465],[5030,1465],[5375,1350],[5750,1245],
 // Zone 4B 逆流月渊 (8)
 [6760,1245],[7395,1335],[7635,1095],[7940,1320],[8245,1300],[8470,1375],[9120,1285],[9625,1285],
 // Zone 5 琉璃钟顶 (10)
 [3240,-375],[3820,-495],[4260,-615],[3140,-675],[3600,-815],[4080,-915],[5260,-615],[5730,-755],[6220,-895],[4680,-1005],
 // Zone 6 玫瑰花窗天桥 (8)
 [7060,-695],[7510,-635],[8050,-745],[8570,-665],[9140,-775],[9690,-655],[10210,-535],[10680,-335],
 // Zone 7 双面镜厅 (6)
 [8845,235],[9190,130],[9600,210],[10600,210],[11010,130],[11355,235],
 // Zone 8 黑镜长堤 (2)
 [12570,220],[13130,170],
 // 预览89 亚特兰蒂斯海底大圣殿 & 破镜跃出高台 & 花窗月光桥新增星屑 (24 -> 共 96 枚！)
 [4580,120],[4700,120],[7550,100],[7660,100],
 [4580,1465],[4720,1445],[4880,1445],[5020,1465],
 [5560,1465],[5720,1465],[5880,1465],[6000,1465],
 [7260,1465],[7420,1465],[7580,1465],[7740,1465],[7900,1465],[8040,1465],
 [8260,-700],[8390,-700],[7460,-760],[7700,-780],[9800,-660],[10160,-540]
];

function mirrorCamTargetY55(groundY,h){
 const shoreTy=MIRROR_Y55-h*.565;
 // 深海沉穹圣殿使用黄金构图比例；中央巨构主镜区(x=7100..8260)略微抬镜至 h*.81，一镜完整收尽八芒星芒十字、379px巨构主神镜、通高管风琴、468px纵深阶梯与宽幅镜面地板倒影！
 const px=player?player.x+player.w/2:0;
 const inCenterHall=M55&&M55.realm==='under'&&!M55.innerSanctum90&&groundY>=1440&&px>7080&&px<8260;
 const ratio=inCenterHall?.81:(groundY>=1150?.735:.58);
 const freeTy=groundY-h*ratio;
 const sm=v=>{const c=Math.max(0,Math.min(1,v));return c*c*(3-2*c)};
 const freeW=Math.max(sm((220-groundY)/260),sm((groundY-470)/160));
 const raw=shoreTy*(1-freeW)+freeTy*freeW;
 // 圣殿内限制镜头上界，确保跳至最高挑台时视口顶部仍被厚重哥特石穹顶稳稳包覆，绝不露出平直贴图截断线！
 if(M55&&M55.realm==='under'&&!M55.innerSanctum90){
  if(px>4400&&px<10100){
   const minY=px>8480?665:735;
   return Math.max(minY,Math.min(1380,raw));
  }
 }
 return Math.max(-1380,Math.min(1380,raw));
}

function mirrorInnerCamX90(x,view){
 const left=M90_INNER_ROOM.left-20,right=M90_INNER_ROOM.right+20;
 if(view>=right-left)return (left+right-view)*.5;
 return Math.max(left,Math.min(right-view,x-view*.5));
}

function mirrorInnerCamY90(h){return M90_INNER_ROOM.floorY-h*.72}

// 房间只属于当前运行实例。旧档仍以星灯恢复，旧廊与外庭共享坐标、隔离实体。
const M93_ROOMS={
 courtyard:{left:2060,right:5660,floorY:1260,door:5130,name:'圣殿外庭'},
 vestibule:{left:20000,right:21600,floorY:1520,door:20190,east:21480,name:'观海前厅'},
 legacyHall:{left:4020,door:4490,floorY:1520,name:'深殿旧廊'},
 innerSanctum:M90_INNER_ROOM,
 corridor:null,organRoom:null,altar:null
};
function mirrorSample93(){return M55.roomId93==='courtyard'||M55.roomId93==='vestibule'}
function mirrorRoom93(id){
 const m=M55;
 if(m.roomId93===id)return;
 m.roomId93=id;
 m.zoneBanner.t=0;
 m.legacyEnemies93??=m.enemies;
 m.enemies=mirrorSample93()?[]:m.legacyEnemies93;
 m.innerSanctum90=id==='innerSanctum';
 mirrorClearEcho90();
 shots=[];enemyShots=[];
 const court=id==='courtyard',hall=id==='vestibule',room=M93_ROOMS[id];
 platforms=m.layout93;
 if(court||hall){
  const slab=(x,y,w,kind,h=800)=>({x,y,w,h,kind93:kind,m55:1,specialShortcut08:kind==='balcony'});
  if(court){
   platforms=m.layout93.filter(b=>b.y>550&&b.x<3980);
   for(let i=0;i<3;i++)platforms.push(slab(3980+i*60,1185+i*25,60,'step'));
   platforms.push(slab(4160,room.floorY,room.right-4160,'bridge'));
  }else{
   // 原图中阳台左端与镜柱托座等高，整段石面均可站立。
   platforms=[slab(room.left,room.floorY,room.right-room.left,'hall'),slab(20978,1203,340,'balcony',22)];
  }
 }
 // 保持 collect 数组与 got 位次，切房时解除跨房吸附。
 collect.forEach((s,i)=>{
  const [x,y]=M55_STARS[i];
  s.y=hall||court&&(x>=3980||y<=550)?-30000:y;
  s.mx=s.my=null;s.mLock86=false;s.mTrail=[];
 });
}
function mirrorCamera93(snap=false,dt=1/60){
 const room=M93_ROOMS[M55.roomId93],v=W/scale,h=H/scale;
 const x=player.x+player.w/2,feet=player.y+player.h;
 const target=v>room.right-room.left?(room.left+room.right-v)/2:
  Math.max(room.left,Math.min(room.right-v,x-v*.46));
 const floor=M55.roomId93==='courtyard'?Math.min(1260,1160+Math.max(0,x-3980)*.5):room.floorY;
 const west=Math.max(0,Math.min(1,(4480-x)/500));
 const bottomBand=Math.min(156,Math.max(96,h*.235));
 const ty=Math.min(floor-h+bottomBand+west*70,feet-175);
 cam=snap||v>=room.right-room.left?target:
  Math.max(room.left,Math.min(room.right-v,cam+(target-cam)*(1-Math.exp(-9*dt))));
 camY=snap?ty:camY+(ty-camY)*(1-Math.exp(-6.6*dt));
}
function mirrorRoomAt93(x,y){
 if(y<=550)return 'surface';
 if(x>=M93_ROOMS.vestibule.left)return 'vestibule';
 if(x>=16800)return 'innerSanctum';
 const court=M93_ROOMS.courtyard;
 return x<=3980||(x<=court.right&&y<=1320)?'courtyard':'legacyHall';
}
function mirrorLand55(x,y,roomId){
 mirrorRoom93(roomId||mirrorRoomAt93(x,y));
 player.x=x-player.w/2;
 player.y=y-player.h;
 player.vx=0;player.vy=0;player.on=true;player.jumps=0;player.dashReady=true;player.dash=0;
 if(M55){
  M55.groundY=y;
  M55.realm=y>550?'under':'surface';
  M55.safeX=x;M55.safeY=y;
  M55.bubbleJump89=false;
  M55.inBubble89=mirrorInBubble89(x,y-player.h/2);
  M55.sanctumInside90=mirrorSanctumWeight90(x,y-player.h/2);
 }
 const view=W/scale,h=H/scale;
 cam=M55?.innerSanctum90?mirrorInnerCamX90(x,view):Math.max(0,Math.min(Math.max(0,WORLD-view),x-view*.46));
 camY=M55?.innerSanctum90?mirrorInnerCamY90(h):mirrorCamTargetY55(y,h);
 camVelocity=0;
 if(mirrorSample93())mirrorCamera93(true);
}

function mirrorPlace55(x,y,roomId){
 if(!player)return;
 if(M55){
  if(M55.a89?.midBoss.engaged)mirrorResetMidBoss89();
  mirrorResetDepth90();
  mirrorClearEcho90();
  M55.target=null;
  mirrorActionEl55.classList.add('hide');
 }
 mirrorLand55(x,y,roomId);
}

function mirrorRespawn55(){
 if(!M55)return;
 const lp=M55_LAMPS.find(l=>l.id===M55.s.lamp)||M55_LAMPS[0];
 player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
 player.inv=1.2;
 enemyShots=[];shots=[];bossMarks=[];
 if(typeof mirrorBossReset55==='function')mirrorBossReset55();
 // 战斗中在逆流月渊星灯复活时，落在锁墙外的西侧踏阶。
 const arenaRespawn=lp.id==='abyss'&&M55.a89?.midBoss.engaged;
 const x=arenaRespawn?8390:lp.x,y=arenaRespawn?1425:lp.y;
 mirrorPlace55(x,y);
 M55.respawnFade92=1;
 mirrorSpawnRipple55(x,y,1.3);
 mirrorSay55('✦ 镜波重聚 · 回到星灯「'+lp.name+'」',2.6);
}

function mirrorSyncWorldFlags55(){
 if(!M55)return;
 const bridgeUp=mirrorFlag55('underObelisk');
 const twinOpen=mirrorFlag55('twinSolved');
 const rainbowDone=mirrorFlag55('rainbowSolved');
 const echoGateOpen=mirrorFlag55('echoGate88');
 const tideEbbed=mirrorFlag55('sundialEbb89');
 const moonBridgeUp=mirrorFlag55('moonBridge89');
 for(const b of M55.layout93){
  if(b.bridge55)b.gone=!bridgeUp;
  if(b.twinGate55)b.gone=twinOpen;
  if(b.prismBloom55==='rainbow')b.gone=!rainbowDone;
  if(b.echoGate88)b.gone=echoGateOpen;
  if(b.tideVault89)b.gone=!tideEbbed;
  if(b.moonBridge89)b.gone=!moonBridgeUp;
 }
}

function mirrorInit55(){
 WORLD=MIRROR_WORLD55;
 const saved=mirrorLoad55();
 const s=saved||mirrorFresh55();
 if(typeof windAction23El!=='undefined'&&windAction23El)windAction23El.classList.add('hide');
 M55={
  s,
  readOnly:saved===undefined,
  t:0,
  tide:0,         // 潮汐相位 -1..+1
  ripples:[],     // 镜面水波涟漪 {x,y,r,maxR,life,max,col}
  drops:[],       // 飞溅晶莹水珠
  shards:[],      // 金缮碎镜飞片
  butterflies:[], // 击败Boss后漫天银金光蝶
  prisms:[],      // 挥剑可转古铜棱镜
  emitters:[],    // 星光束源
  rays:[],        // 实时光学折射线段
  bouncePrisms:[],// 45° 悬空旋镜弹射点
  echo:null,      // 第五章星技「镜影步」残像 {x,y,face,life,max,trails}
  echoCD:0,
  twin:{leftSeal:false,rightBell:false,bellGlow:0,sealGlow:0},
  diveAnim:0,     // 破镜潜入全屏水银涟漪动画 0..1
  diveTarget:null,
  diveMidDone:false,
  depthWalk90:null,
  depthFade90:0,
  depthScale90:1,
  depthBack90:false,
  innerSanctum90:false,
  sanctumInside90:0,
  wasInSanctum92:false,
  sanctumChimeCD92:0,
  sanctumGlow92:0,
  respawnFade92:0,
  zoneId:'',
  zoneBanner:{name:'',sub:'',t:0},
  noticeUntil:0,
  target:null,
  enemies:[],
  boss:null,
  dawnBlend:s.cleared?1:0,
  footRippleT:0,
  wasOn:true,
  groundY:420,
  realm:'surface',
  safeX:420,
  safeY:420,
  diveDir:'down'
 };

 platforms=M55.layout93=mirrorBuildLayout55();
 spikes=[];saws=[];lasers=[];meteorites=[];bouncePads=[];windZones=[];enemies=[];enemyShots=[];shots=[];bossMarks=[];
 boss=null; // 第五章使用专属三阶段 M55.boss（潮汐观测者），不启用旧版通用占位 boss
 collect=M55_STARS.map(([x,y],i)=>({x,y,got:s.stars.includes(i)}));
 score=collect.filter(c=>c.got).length;
 total=collect.length;
 stats.textContent=`✦ ${score} / ${total}　·　${levelName[level]}`;

 if(typeof mirrorSetupMechanics55==='function')mirrorSetupMechanics55();
 if(typeof mirrorSpawnEnemies55==='function')mirrorSpawnEnemies55();
 if(typeof mirrorBossInit55==='function')mirrorBossInit55();
 // 旧档平滑迁移：若老档已领悟过镜影步，自动收录进全章通用主动星技《镜影回溯》！
 if(s.flags?.mirrorEcho&&typeof g30LearnArt==='function'&&!g30HasArt('mirror_echo'))g30LearnArt('mirror_echo');
 if(s.flags?.prismCrest88&&typeof own459==='function'&&!relics459.owned.includes('prism'))own459('prism');
 if(typeof mirrorInitSanctum88==='function')mirrorInitSanctum88();
 if(typeof mirrorInitAtlantis89==='function')mirrorInitAtlantis89();
 mirrorSyncWorldFlags55();

 const lp=M55_LAMPS.find(l=>l.id===s.lamp)||M55_LAMPS[0];
 mirrorPlace55(lp.x,lp.y);
 mirrorSpawnRipple55(lp.x,lp.y,1.6);
 M55.zoneId=mirrorZoneAt55(lp.x,lp.y).id;
 // 开局已有全局章节大标题 #g30banner，不再同屏重复叠出 zoneBanner 避免文字重影
 M55.zoneBanner={name:'',sub:'',t:0};
 if(M55.readOnly)mirrorSay55('镜海存档读取失败 · 已保留原档，本次不会写入第五章进度，请从备份恢复。',8);
 else mirrorSay55('✧ 镜海回廊 · 低头看看水面倒影，或许藏着通往高处的路',4.8);
}

function mirrorSpawnRipple55(x,y,pow=1,col='#d8fcff'){
 if(!M55)return;
 if(M55.ripples.length>46)M55.ripples.shift();
 M55.ripples.push({x,y,r:6*pow,maxR:(46+Math.random()*28)*pow,life:1.05+pow*.25,max:1.05+pow*.25,col});
 const n=Math.min(8,Math.round(3*pow));
 for(let i=0;i<n;i++){
  if(M55.drops.length>64)break;
  M55.drops.push({
   x:x+(Math.random()-.5)*18,
   y:y-2,
   vx:(Math.random()-.5)*95*pow,
   vy:-(75+Math.random()*115)*pow,
   r:1.5+Math.random()*2,
   life:.55+Math.random()*.3,
   max:.85,
   col
  });
 }
}

// 挂入核心 setup()：当 level===4 时接管第五章完整初始化
{
 const origSetup55=setup;
 setup=function(){
  if(M55?.depthWalk90?.route93)mirrorResetDepth90();
  origSetup55();
  if(level===4){
   mirrorInit55();
  }else{
   mirrorActionEl55.classList.add('hide');
   mirrorNoticeEl55.style.opacity='0';
  }
 };
}
