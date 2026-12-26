// ================= v5.7.0 预览55 · 第五章《镜海回廊》核心世界、九大区域与存档 =================
// 宏大立体双界银河城：WORLD=16200, 地平线 MIRROR_Y=420, 高穹 y=-1250, 潜镜深殿 y=+1420（体量全面超越第三章）
const MIRROR_SAVE55='stardust_mirror_v55';
const MIRROR_Y55=420;
const MIRROR_WORLD55=16200;
levelName[4]='第五章：镜海回廊';
bossNames[4]='潮汐观测者';

const M55_ZONES=[
 {id:'shore',    name:'浅滩初镜',   sub:'天空之镜 · 半月合圆',     x0:0,     x1:2200,  y0:-400,  y1:540},
 {id:'colonnade',name:'潮汐拱廊',   sub:'沉水白石 · 中心枢纽',     x0:2200,  x1:5200,  y0:-260,  y1:540},
 {id:'bay',      name:'沉月碎碑湾', sub:'金缮裂镜 · 碎碑岛链',     x0:5200,  x1:8400,  y0:-240,  y1:540},
 {id:'under',    name:'潜镜深殿',   sub:'表里倒悬 · 液态银海之下', x0:1800,  x1:6400,  y0:540,   y1:1600},
 {id:'abyss',    name:'逆流月渊',   sub:'星雨升空 · 镜影圣坛',     x0:6400,  x1:10400, y0:540,   y1:1600},
 {id:'dome',     name:'琉璃钟顶',   sub:'彩绘花窗 · 棱镜折光圣穹', x0:2400,  x1:6800,  y0:-1450, y1:-260},
 {id:'skybridge',name:'玫瑰花窗天桥',sub:'虹光高廊 · 旋镜滑翔',    x0:6800,  x1:11400, y0:-1450, y1:-240},
 {id:'twinhall', name:'双面镜厅',   sub:'通天晶镜 · 镜身双影',     x0:8400,  x1:11800, y0:-240,  y1:540},
 {id:'causeway', name:'黑镜长堤',   sub:'极夜极光 · 静默星海',     x0:11800, x1:13800, y0:-500,  y1:540},
 {id:'sanctum',  name:'观潮镜台',   sub:'无垠黑镜 · 潮汐观测者',   x0:13800, x1:16200, y0:-600,  y1:540}
];

const M55_LAMPS=[
 {id:'shore',    x:420,   y:420,  name:'浅滩初镜'},
 {id:'colonnade',x:3220,  y:420,  name:'潮汐拱廊'},
 {id:'under',    x:3560,  y:1160, name:'潜镜深殿'},
 {id:'abyss',    x:8780,  y:1140, name:'逆流月渊'},
 {id:'dome',     x:4680,  y:-680, name:'琉璃钟顶'},
 {id:'bay',      x:6560,  y:420,  name:'沉月碎碑湾'},
 {id:'twinhall', x:9160,  y:420,  name:'双面镜厅'},
 {id:'sanctum',  x:13580, y:420,  name:'观潮前庭'}
];

// 月井镜池：表世界 <-> 潜镜里世界 双向潜入点
const M55_WELLS=[
 {id:'wA_top', x:3680, y:420,  toX:3680, toY:1160, dir:'down', name:'月井镜池 · 潜入潜镜深殿'},
 {id:'wA_bot', x:3680, y:1160, toX:3680, toY:420,  dir:'up',   name:'银镜归井 · 浮回潮汐拱廊'},
 {id:'wB_top', x:6920, y:420,  toX:6920, toY:1160, dir:'down', name:'月井镜池 · 潜入逆流月渊'},
 {id:'wB_bot', x:6920, y:1160, toX:6920, toY:420,  dir:'up',   name:'银镜归井 · 浮回沉月碎碑湾'},
 {id:'wC_bot', x:9860, y:1140, toX:9160, toY:420,  dir:'up',   name:'圣坛镜井 · 跃入双面镜厅'}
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

// 去 AI 味月银鎏金星轨诗签提示与底部实体书签交互条（零暗蓝药丸！）
const mirrorNoticeEl55=(()=>{
 const d=document.createElement('div');d.id='mirrorNotice55';
 d.style.cssText='position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:26;max-width:min(600px,82vw);padding:8px 22px;border-radius:2px;background:linear-gradient(90deg,rgba(10,22,44,0),rgba(14,30,56,.82) 14%,rgba(14,30,56,.82) 86%,rgba(10,22,44,0));border-top:1px solid rgba(214,244,255,.42);border-bottom:1px solid rgba(242,218,158,.38);color:#f2fbff;font:500 13.5px/1.65 "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif;letter-spacing:1.1px;text-align:center;text-shadow:0 1px 6px rgba(4,12,28,.85);opacity:0;pointer-events:none;transition:opacity .32s ease';
 document.body.appendChild(d);return d;
})();

const mirrorActionEl55=(()=>{
 const b=document.createElement('button');b.id='mirrorAction55';b.type='button';b.className='hide';
 b.style.cssText='position:fixed;left:50%;bottom:max(66px,calc(48px + env(safe-area-inset-bottom)));transform:translateX(-50%);z-index:25;display:inline-flex;align-items:center;gap:10px;padding:8px 18px 8px 12px;border-radius:2px;background:linear-gradient(180deg,rgba(244,250,255,.94),rgba(224,238,248,.92));border:1px solid #9ec4dc;border-left:3px solid #d4b06a;color:#1b2f45;font:600 13px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif;letter-spacing:.7px;box-shadow:0 8px 22px rgba(6,16,34,.36),inset 0 1px 0 rgba(255,255,255,.85);cursor:pointer;touch-action:manipulation';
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
 // 预览89 物理破镜跃出水面隐藏高台 #2（海底薄银裂镜天窗 x=7600 正上方！）
 add(7490,155,220,18,'glass',{specialShortcut08:true});
 add(8180,420,260,96,'alabaster',{shallow:true});

 // ====== Zone 4A: 潜镜深殿 · 倒影水城 (里世界 x: 2000..6400, y: 660..1360) ======
 // 从月井A (3680,420) 穿破水平面落入 (3680,1160)
 add(3340,1160,640,90,'under'); // 潜镜星灯(3560) + 归井A(3680)
 // 西翼：倒悬回廊 + 逆流银瀑秘密心之碎片 (x=2180, y=940)
 add(3040,1110,200,20,'under',{specialShortcut08:true});
 add(2760,1040,200,20,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(2480,985,180,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(2060,940,340,36,'under'); // 逆流银瀑秘坛（心之碎片 m5_1！）
 // 东翼：穿行倒悬拱廊 -> 唤醒「倒影镇海碑」(5600,1180) 打通表世界断桥！
 add(4070,1135,160,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(4320,1075,260,24,'under',{specialShortcut08:true});
 add(4660,1020,155,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(4900,1080,260,24,'under',{specialShortcut08:true});
 add(5240,1130,155,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(5460,1180,460,80,'under'); // 倒影镇海碑台 (5600,1180) + 星潮日晷银钟 (5800,1180)
 // 预览89 亚特兰蒂斯下层大扩建：① 水晶气泡结界圣所 (x=4460..5140, y=1320) & ② 星潮日晷退潮显殿阶梯 (x=5480..6080, y=1345)
 add(4460,1320,680,46,'under',{bubbleFloor89:true});
 add(4280,1215,160,18,'under',{specialShortcut08:true});
 add(5180,1235,180,18,'under',{specialShortcut08:true});
 add(5460,1345,620,38,'under',{tideVault89:true,gone:true,specialShortcut08:true}); // 退潮后浮现的沉没星阶与秘殿！
 add(6010,1120,180,20,'under',{specialShortcut08:true});
 add(6220,1160,150,24,'under');
 // 预览88 趣味解谜②「镜渊探宝回溯」深凹秘台（无退路深坑，高台留影跃下拿碎月琉璃后一键带宝回溯！）
 add(6350,1350,260,36,'under');
 add(6348,1184,18,176,'under');
 add(6594,1184,18,176,'under');

 // ====== Zone 4B: 逆流月渊 · 镜影圣坛 (里世界 x: 6400..10200, y: 660..1420) ======
 add(6620,1160,620,90,'under'); // 归井B (6920,1160)
 // 双层倒悬试炼：下层银石 + 上层倒影阶梯，通往「镜影圣坛」习得「镜影回溯」!
 add(7320,1110,155,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(7560,1040,150,18,'reflect',{reflectTruth55:true,revealed:false,specialShortcut08:true});
 add(7800,1095,280,24,'under',{specialShortcut08:true});
 add(8170,1035,150,18,'kintsugi',{kintsugi55:true,timer:0,gone:0,specialShortcut08:true});
 add(8410,1095,180,20,'under',{specialShortcut08:true});
 // 预览89 亚特兰蒂斯下层大扩建：③ 水晶管风琴月门与回声琴阶大厅 (x=7140..8140, y=1320)
 add(7140,1320,1000,44,'under',{organHall89:true});
 add(8200,1215,180,18,'under',{specialShortcut08:true});
 // 镜影圣坛主殿（星灯 8780 + 银穹摆钟灵战场 + 镜影圣坛 9120 + 双莲压重门 9580 + 归井C 9860）
 add(8660,1140,1360,96,'under');
 add(9576,940,26,200,'glass',{echoGate88:true,gone:false}); // 解谜① 双莲压重晶门！
 add(8960,980,320,18,'glass',{specialShortcut08:true}); // 圣坛上方星辉廊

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

 return P;
}

// 72 枚精心分布于九大区域的星屑坐标
const M55_STARS=[
 // Zone 1 浅滩初镜 (8)
 [580,365],[860,365],[1120,365],[1370,315],[1530,260],[1690,205],[1920,190],[2080,365],
 // Zone 2 潮汐拱廊 (10)
 [2420,365],[2700,235],[2950,115],[3070,445],[3560,205],[3960,165],[4195,305],[4405,265],[4580,315],[4920,365],
 // Zone 3 沉月碎碑湾 (10)
 [5420,365],[5790,320],[6015,270],[6240,310],[5935,125],[6255,60],[6605,135],[7310,320],[7555,250],[8055,215],
 // Zone 4A 潜镜深殿 (10)
 [3140,1055],[2860,985],[2570,930],[2230,880],[4150,1080],[4450,1020],[4735,965],[5030,1025],[5315,1075],[5750,1120],
 // Zone 4B 逆流月渊 (8)
 [6760,1100],[7395,1055],[7635,985],[7940,1040],[8245,980],[8500,1040],[9120,925],[9580,1085],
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
 [4580,1265],[4720,1245],[4880,1245],[5020,1265],
 [5560,1290],[5720,1290],[5880,1290],[6000,1290],
 [7260,1265],[7420,1265],[7580,1265],[7740,1265],[7900,1265],[8040,1265],
 [8260,-700],[8390,-700],[7460,-760],[7700,-780],[9800,-660],[10160,-540]
];

function mirrorCamTargetY55(groundY,h){
 const shoreTy=MIRROR_Y55-h*.565;
 const freeTy=groundY-h*.58;
 const sm=v=>{const c=Math.max(0,Math.min(1,v));return c*c*(3-2*c)};
 const freeW=Math.max(sm((220-groundY)/260),sm((groundY-470)/160));
 return Math.max(-1380,Math.min(1040,shoreTy*(1-freeW)+freeTy*freeW));
}

function mirrorPlace55(x,y){
 if(!player)return;
 player.x=x-player.w/2;
 player.y=y-player.h;
 player.vx=0;player.vy=0;player.on=true;player.jumps=0;player.dashReady=true;player.dash=0;
 if(M55){
  M55.groundY=y;
  M55.realm=y>550?'under':'surface';
  M55.safeX=x;M55.safeY=y;
 }
 const view=W/scale,h=H/scale;
 cam=Math.max(0,Math.min(Math.max(0,WORLD-view),x-view*.46));
 camY=mirrorCamTargetY55(y,h);
 camVelocity=0;
}

function mirrorRespawn55(){
 if(!M55)return;
 const lp=M55_LAMPS.find(l=>l.id===M55.s.lamp)||M55_LAMPS[0];
 player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
 player.inv=1.2;
 enemyShots=[];shots=[];bossMarks=[];
 if(typeof mirrorBossReset55==='function')mirrorBossReset55();
 mirrorPlace55(lp.x,lp.y);
 mirrorSpawnRipple55(lp.x,lp.y,1.3);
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
 for(const b of platforms){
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

 platforms=mirrorBuildLayout55();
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
  origSetup55();
  if(level===4){
   mirrorInit55();
  }else{
   mirrorActionEl55.classList.add('hide');
   mirrorNoticeEl55.style.opacity='0';
  }
 };
}
