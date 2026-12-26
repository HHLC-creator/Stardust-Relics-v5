// ===== 预览31 · 成长系统地基：心之容器 / 星针锻造 / 星屑 =====
// 设计要点（完整说明见《成长系统设计》文档）：
//  · 生命：起始 3 颗心；每章藏 3 枚「心之碎片」，集齐 4 枚 = 生命上限 +1。
//  · 星针：主武器，Ⅰ→Ⅴ 五级。锻造要「星屑」（击败敌人掉落，可重复获得）+ 每章守卫留下的一种「锻材」。
//  · 章节强度：每章有推荐星针等级（第 N 章 = N 级）。达到推荐等级时伤害 = 原手感；
//    高于推荐打得更痛，低于推荐打得更慢——等于给每章敌人做了血量缩放，但不需要逐个改敌人。
//  · 近战：每一下都一样（不再三段递增）。命中积攒「星能」；按住攻击蓄满再松开 = 蓄力斩（×2.5）。
var G30_KEY='stardust_growth30';
// 只有登记在此处的技能才能进主动槽。剧情、补给标记仍随 skills 保存。
const SPEAR_WINDUP62=.18,SPEAR_ACTIVE62=.22,SPEAR_AFTER62=.32,SPEAR_MAX62=780;
const STAR_ARTS_REG=Object.assign(Object.create(null),{
 crescent:{
  id:'crescent',name:'弦月回斩',shortName:'弦月',subtitle:'环斩 · 击退',cost:2,cooldown:.55,cast:castCrescent73,
  source:'沉月地宫 · 残月圣座',color:'#dceeff',story:'守卫俯首的那一刻，残镰化成一弯银光，沿着针锋绕回掌心。',
  desc:'瞬间横扫身边一整圈，造成星针基础伤害的 2.2 倍，击退近身敌人。挥镰时仍会受伤，无法消除敌弹。',
  iconSvg:'<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6"><path d="M23 80 59 30M29 62l11 8M47 37l18 11"/><path d="M29 23Q66 -1 85 41Q92 63 68 84C85 55 65 28 29 23Z" fill="currentColor" fill-opacity=".3"/><path d="m48 19 10-6 6 12-10 6Z" fill="#ffe5a8" stroke-width="2"/><path d="m24 33 3 10 9 3-9 3-3 10-3-10-9-3 9-3Z" fill="currentColor" stroke="none"/></svg>'
 },
 spear:{
  id:'spear',name:'穿刺星矛',shortName:'星矛',subtitle:'贯穿 · 破甲',cost:2,
  cooldown:SPEAR_WINDUP62+SPEAR_ACTIVE62+SPEAR_AFTER62,cast:castSpear60,
  source:'古林星矛圣座',color:'#96f5d4',story:'守林人埋于古树根心的最后一柄星矛，借星辉贯空破甲。',
  desc:'短暂蓄势后向前贯出翡翠金星矛，穿透沿途敌人，破甲并击碎敌弹。',
  iconSvg:'<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M22 78 62 38M40 50 50 60"/><path d="M80 20 66 50 50 52 52 36Z" fill="currentColor" fill-opacity=".28"/></svg>'
 },
 aegis:{
  id:'aegis',name:'返星护幕',shortName:'护幕',subtitle:'格挡 · 反震回能',cost:1,cooldown:3,cast:castAegis74,
  source:'工匠街 · 调压器工位',color:'#ffd88a',story:'老调压员留在工位上的六棱星盾铭印，将炉火冲击化作反震余波返还掌心。',
  desc:'仅耗 1 格星能展开 0.60 秒熔金护幕，可挡开敌弹与敌方近身攻击；成功格挡即触发 165px 熔金反震波（清弹 + 2.4 倍范围伤害击退），并立刻返还 2 格星能（净赚 +1 格）！不挡激光、熔岩与坠落。',
  iconSvg:'<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6"><polygon points="50,12 83,31 83,69 50,88 17,69 17,31" fill="currentColor" fill-opacity=".22"/><polygon points="50,24 72,37 72,63 50,76 28,63 28,37" stroke-width="2" opacity=".78"/><path d="M50 32 54 46 68 50 54 54 50 68 46 54 32 50 46 46Z" fill="#fff5cf" stroke="none"/></svg>'
 },
 wind_ascent:{
  id:'wind_ascent',name:'御风扶摇',shortName:'扶摇',subtitle:'升空 · 旋风清弹',cost:1,cooldown:.65,cast:castWindAscent87,
  source:'风下长街 · 崖底风弦圣坛',color:'#8ef5e4',story:'古风道七管青铜风琴凝成的旋风星印，借云崖清风托翼扶摇直上九霄。',
  desc:'仅耗 1 格星能，卷起三层青金风旋星环高速扶摇升空（空中可二次拔高并刷新冲刺），同时以风环斩伤近身敌人并震碎周围弹幕。',
  iconSvg:'<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6"><path d="M50 84V20m-16 18L50 16l16 22" stroke-width="4"/><path d="M22 66c10 10 46 10 56 0M28 50c8 8 36 8 44 0M36 35c6 5 22 5 28 0" opacity=".88"/><path d="M24 30l4-8 4 8 8 4-8 4-4 8-4-8-8-4Z" fill="#ffe9a6" stroke="none"/></svg>'
 },
 mirror_echo:{
  id:'mirror_echo',name:'镜影回溯',shortName:'镜影',subtitle:'留影 · 镜裂回溯',cost:1,cooldown:1.1,cast:castMirrorEcho88,
  source:'逆流月渊 · 镜影圣坛',color:'#b8f4ff',story:'沉入镜海深处的月影分身仍记得你的脚步——一线银丝牵回身形，同时斩碎表里之间的阻隔。',
  desc:'两段式星技：① 第一按（0 星能）在当前位置留下一枚带有实体重量的「月影分身」（持续 7 秒，按 ↓+星技键可无损重放）；② 第二按（1 星能）瞬间回溯换位，沿连线划出银月镜裂斩波（2.35 倍伤害 + 必破镜盾 + 清弹幕 + 0.28 秒无敌并刷新空中冲刺）。',
  iconSvg:'<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"><ellipse cx="50" cy="50" rx="34" ry="20" transform="rotate(-32 50 50)" opacity=".45"/><path d="M20 76 80 24" stroke="#fff2c2" stroke-width="3.2"/><path d="M30 67a14 14 0 1 1 0-.1ZM70 33a14 14 0 1 1 0-.1Z" fill="currentColor" fill-opacity=".22"/><path d="M50 18l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#fff2c2" stroke="none"/></svg>'
 }
});
function g30HasArt(id,state=G30){return !!STAR_ARTS_REG[id]&&state.skills.includes(id)}
var G30=(function(){const d={v:3,skills:[],artSlots:[null,null],shards:[],stardust:0,stardustTotal:0,needle:1,cores:[],migrated:false,breadShield80:0};
 try{const v=JSON.parse(localStorage.getItem('stardust_growth30')||'null');if(v&&typeof v==='object'){
  if(Array.isArray(v.skills))d.skills=[...new Set(v.skills.filter(x=>typeof x==='string'))];
  // 老档未记录装备时沿用旧版默认，明确的空数组则保留卸下意图。
  const slots=Array.isArray(v.artSlots)?v.artSlots:
   (Array.isArray(v.equippedSkills)?v.equippedSkills:d.skills).filter(id=>g30HasArt(id,d));
  for(let i=0;i<2;i++)if(g30HasArt(slots[i],d)&&!d.artSlots.includes(slots[i]))d.artSlots[i]=slots[i];
  if(Array.isArray(v.shards))d.shards=v.shards.filter(x=>typeof x==='string');if(Array.isArray(v.cores))d.cores=v.cores.filter(n=>n>=0&&n<5);
  d.stardust=Math.max(0,Math.floor(v.stardust??v.ore)||0);d.stardustTotal=Math.max(d.stardust,Math.floor(v.stardustTotal??v.oreTotal)||0);d.lamp=v.lamp;d.needle=Math.max(1,Math.min(5,v.needle|0||1));d.migrated=!!v.migrated;d.breadShield80=v.breadShield80?1:0;if(Number.isInteger(v.devHeartOffset))d.devHeartOffset=v.devHeartOffset}}catch(e){}
 return g30BridgeArts72(d)})();
// 兼容旧接口与旧存档。紧凑列表只读派生，避免换槽后两份配置不一致。
function g30BridgeArts72(state){
 return Object.defineProperty(state,'equippedSkills',{enumerable:true,get(){return this.artSlots.filter(Boolean)}});
}
function g30Save(){try{localStorage.setItem(G30_KEY,JSON.stringify(G30))}catch(e){}}
function g30SkillEquipped(id){return g30HasArt(id)&&G30.artSlots.includes(id)}
function g30SetArtSlot(index,id){
 if((index!==0&&index!==1)||(id!==null&&!g30HasArt(id)))return false;
 if(id&&G30.artSlots[1-index]===id)G30.artSlots[1-index]=G30.artSlots[index];
 G30.artSlots[index]=id;
 g30Save();return true;
}
function g30LearnArt(id){
 if(!STAR_ARTS_REG[id]||g30HasArt(id))return;
 G30.skills.push(id);
 const empty=G30.artSlots.indexOf(null);
 if(empty<0)g30Save();
 else g30SetArtSlot(empty,id);
}
function g30ChangeDust(amount){
 const before=G30.stardust;G30.stardust=Math.max(0,before+amount);
 G30.stardustTotal+=Math.max(0,G30.stardust-before);
 g30Save();return G30.stardust;
}
function growthMaxHp30(){try{return Math.max(3,3+Math.floor(((G30&&G30.shards)||[]).length/4)+(G30.devHeartOffset||0))}catch(e){return 3}}
function growthHpText30(hp){const m=growthMaxHp30(),h=Math.max(0,Math.min(m,hp===undefined?(typeof player!=='undefined'&&player?player.hp:m):hp));return '♥ '.repeat(h)+'♡ '.repeat(m-h)+(G30&&G30.breadShield80?'💛':'')}

const NEEDLE30=[
 {lv:1,roman:'Ⅰ',name:'星针',line:'旧灯塔守夜人留下的细针，刃口里封着一线星光。'},
 {lv:2,roman:'Ⅱ',name:'月银星针',cost:120,core:0,line:'月银包住针身，挥过的地方会留下一道冷光。'},
 {lv:3,roman:'Ⅲ',name:'林心星针',cost:240,core:1,line:'林心木做柄，握久了是温的；针尖更稳。'},
 {lv:4,roman:'Ⅳ',name:'烬钢星针',cost:380,core:2,line:'在熔城的余火里回炉，针芯透出一线橙光。'},
 {lv:5,roman:'Ⅴ',name:'风铃星针',cost:540,core:3,line:'柄尾系着一枚小铃，挥针时有风跟着走。'}
];
const CORES30=[
 {name:'月银',from:'第一章守卫 · 月痕守望者',color:'#d7e8ff'},
 {name:'林心木',from:'第二章守卫 · 古林荆冠鹿神',color:'#cfe9a8'},
 {name:'烬钢',from:'第三章守卫 · 守炉人',color:'#ffc48a'},
 {name:'风铃铜',from:'第四章守卫 · 负铃风鸢',color:'#ffe2a0'},
 {name:'镜海月珀',from:'第五章守卫 · 潮汐观测者',color:'#aef4ff'}
];
const CH30=['月影遗迹','幽蓝深林','烬星熔城','风下长街','镜海回廊'];
// 心之碎片：每章 3 枚。pick = 场景里的实物；cond = 完成某件事；stars = 本章星屑拾取到 3/4
const SHARDS30=[
 {id:'m1',ch:0,kind:'pick',x:5050,y:1305,hint:'地下水道走到最东头'},
 {id:'m2',ch:0,kind:'cond',hint:'清空月下怪物房',test:()=>typeof moonArena22!=='undefined'&&moonArena22.state==='done'},
 {id:'m3',ch:0,kind:'stars',hint:'拾取本章 3/4 的星屑'},
 {id:'f1',ch:1,kind:'pick',x:2230,y:262,hint:'林间东侧，有一块专接落空的人的木台'},
 {id:'f2',ch:1,kind:'pick',x:7540,y:-2760,hint:'树冠庭院的最东头'},
 {id:'f3',ch:1,kind:'stars',hint:'拾取本章 3/4 的星屑'},
 {id:'g1',ch:2,kind:'pick',x:11855,y:100,hint:'熔城东北，比天车还高的检修台'},
 {id:'g2',ch:2,kind:'cond',hint:'完成泄压逃生',test:()=>typeof forge460!=='undefined'&&forge460.coolClear09},
 {id:'g3',ch:2,kind:'stars',hint:'拾取本章 3/4 的星屑'},
 {id:'w1',ch:3,kind:'pick',x:8990,y:160,hint:'镇尾最高的那片屋顶'},
 {id:'w2',ch:3,kind:'cond',hint:'跑完追风邮路',test:()=>typeof windFlag23==='function'&&windFlag23('feather')},
 {id:'w3',ch:3,kind:'cond',hint:'守住纸鸢之巷',test:()=>typeof windFlag23==='function'&&windFlag23('arena')},
 {id:'w5',ch:3,kind:'cond',hint:'共鸣崖底古风道的风弦圣坛',test:()=>typeof windFlag23==='function'&&windFlag23('windAltar87')},
 {id:'m5_1',ch:4,kind:'cond',hint:'潜镜深殿西翼 · 逆流银瀑后的秘坛',test:()=>typeof mirrorFlag55==='function'&&mirrorFlag55('shard1')},
 {id:'m5_2',ch:4,kind:'cond',hint:'琉璃钟顶 · 挥剑旋转棱镜合束金银虹光',test:()=>typeof mirrorFlag55==='function'&&mirrorFlag55('rainbowSolved')},
 {id:'m5_3',ch:4,kind:'stars',hint:'拾取第五章 3/4 的星屑'}
];
const g30Has=id=>G30.shards.includes(id);

/* ---------------- 伤害 ---------------- */
function growthExpected30(){return Math.max(1,Math.min(5,(level|0)+1))}
function growthNeedleK30(lv){return Math.max(.45,Math.min(2.4,1+.35*((lv||G30.needle)-growthExpected30())))}
function growthFinisher30(){return typeof player!=='undefined'&&player&&!!player.charged30}
function growthTestDamage30(amount){return devTools?.oneHit?10000:amount}
function growthShot30(shot){return growthTestDamage30(shot.damage459||1)}
function growthHit30(){return growthTestDamage30(growthNeedleK30()*(growthFinisher30()?2.5:1)*(srDashSurge21()&&Math.random()<.2?1.5:1))}
function meleeContact51(fin){
 if(fin&&!C30.impactPlayed){
  C30.impactPlayed=true;
  combatHitstop=Math.max(combatHitstop,.08);
  shake=Math.max(shake,6);
  sfx('power_hit');
 }
 const gain=Number(!fin)+Number(srHas21('corefocus')&&Math.random()<.35);
 if(gain)g30EnGain(gain);
}
function growthBossImpact41(){meleeContact51(growthFinisher30())}
const g30Nums=[];
function growthNum30(x,y,d,fin){g30Nums.push({x:x+(Math.random()*10-5),y,v:Math.max(1,Math.round(d*10)),fin,t:0});if(g30Nums.length>24)g30Nums.shift()}
function growthDeal30(x,y,e){
 const fin=growthFinisher30(),d=growthHit30();growthNum30(x,y,d,fin);meleeContact51(fin);
 if(fin){if(e&&typeof e.vel==='number')e.vel+=Math.sign(e.x-(player.x+player.w/2)||player.face)*220;
  hitRings.push({x,y:y+8,life:.26,max:.26,r:16,color:'#ffe2a8'})}
 return d;
}

/* ---------------- 声音（全部现场合成，经过一层轻混响） ---------------- */
let g30Rev=null;
function g30Out(){if(typeof music==='undefined'||!music||muted||music.state!=='running')return null;
 if(!g30Rev||g30Rev.ctx!==music){const c=music,len=Math.floor(c.sampleRate*1.4),buf=c.createBuffer(2,len,c.sampleRate);
  for(let ch=0;ch<2;ch++){const a=buf.getChannelData(ch);let n=ch?913:577;for(let i=0;i<len;i++){n=(n*16807)%2147483647;a[i]=(n/1073741824-1)*Math.pow(1-i/len,3.2)}}
  const cv=c.createConvolver();cv.buffer=buf;const wet=c.createGain();wet.gain.value=.32;cv.connect(wet);wet.connect(c.master);
  const dry=c.createGain();dry.gain.value=1;dry.connect(c.master);dry.connect(cv);g30Rev={ctx:c,dry}}
 return g30Rev.dry}
function g30Voice(f,at,dur,vol,parts,amps,attack=.006,type='sine'){const out=g30Out();if(!out)return;const c=music,t=c.currentTime+at;
 parts.forEach((p,i)=>{const o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.setValueAtTime(f*p,t);
  const v=vol*(amps[i]??.2),d=dur/(1+i*.6);gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(Math.max(.00012,v),t+attack);gn.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(gn);gn.connect(out);o.start(t);o.stop(t+d+.05);o.onended=()=>{o.disconnect();gn.disconnect()}})}
function g30Noise(at,dur,vol,freq,q=1,type='bandpass'){const out=g30Out();if(!out)return;const c=music,t=c.currentTime+at;
 if(!forgeNoise06||forgeNoise06.sampleRate!==c.sampleRate){forgeNoise06=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=forgeNoise06.getChannelData(0);let n=761;for(let i=0;i<a.length;i++){n=(n*16807)%2147483647;a[i]=n/1073741824-1}}
 const s=c.createBufferSource(),bp=c.createBiquadFilter(),gn=c.createGain();s.buffer=forgeNoise06;bp.type=type;bp.frequency.value=freq;bp.Q.value=q;
 gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+.004);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(bp);bp.connect(gn);gn.connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.05);s.onended=()=>{s.disconnect();bp.disconnect();gn.disconnect()}}
const G30S={
 dust(streak){const f=1320*Math.pow(2,Math.min(12,streak)/12);g30Voice(f,0,.09,.016,[1,2],[1,.25]);},
 shardNear(){g30Voice(2637,0,.9,.006,[1,2],[1,.3],.02);g30Voice(3136,.12,.8,.005,[1],[1],.02)},
 shardTake(){[1318.5,1661.2,1975.5,2637].forEach((f,i)=>g30Voice(f,i*.075,1.5,.026,[1,2,3.01],[1,.22,.07]));g30Noise(0,.35,.012,7200,.8,'highpass')},
 quarter(){g30Voice(1108.7,0,1.3,.03,[1,2,4.07],[1,.3,.06]);g30Voice(2217.5,.03,.9,.012,[1],[1])},
 heart(){[440,554.4,659.3,880].forEach((f,i)=>g30Voice(f,i*.05,2.8,.024,[1,2,3],[1,.3,.1],.07));g30Voice(110,0,2.2,.045,[1],[1],.5);g30Voice(1760,.32,1.6,.01,[1],[1],.02)},
 clink(i){const f=[1320,1245,1480][i%3];g30Noise(0,.06,.05,4200,5);g30Voice(f,0,.55,.024,[1,2.76,5.4,8.93],[1,.5,.28,.12],.002);g30Voice(180,0,.16,.04,[1],[1],.002,'triangle')},
 forged(){[523.3,659.3,784,1046.5].forEach((f,i)=>g30Voice(f,.05+i*.07,2.4,.022,[1,2,3],[1,.25,.08],.03));g30Noise(.05,.8,.01,6000,.7,'highpass')},
 charge(){const out=g30Out();if(!out)return null;const c=music,o=c.createOscillator(),gn=c.createGain(),t=c.currentTime;o.type='sine';o.frequency.setValueAtTime(330,t);o.frequency.exponentialRampToValueAtTime(660,t+.65);
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(.014,t+.1);o.connect(gn);gn.connect(out);o.start(t);return {stop(){const n=c.currentTime;gn.gain.cancelScheduledValues(n);gn.gain.setValueAtTime(gn.gain.value,n);gn.gain.exponentialRampToValueAtTime(.0001,n+.08);o.stop(n+.1)}}},
 deny(){g30Voice(196,0,.18,.03,[1,2],[1,.2],.004,'triangle')},
 open(){g30Noise(0,.28,.012,900,.6,'lowpass');g30Voice(784,.04,.5,.008,[1,2],[1,.2],.02)},
 core(){[392,587.3,784,1174.7].forEach((f,i)=>g30Voice(f,i*.09,2,.022,[1,2,3],[1,.3,.1],.02))}
};

/* ---------------- HUD：心之碎片 + 星屑 ---------------- */
const g30Css=document.createElement('style');g30Css.id='growth30css';g30Css.textContent=`
#g30hud{position:fixed;z-index:4;display:flex;align-items:center;gap:10px;pointer-events:none;font:600 13px/1 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;color:#f4ead0;text-shadow:0 2px 4px #06101e;transition:opacity .3s}
#g30hud.hide{opacity:0}
:is(#mend41,.art-hud72){pointer-events:auto;touch-action:manipulation;min-width:58px;min-height:28px;padding:3px 11px;border:1px solid #96e4d244;border-radius:999px;color:#b8d7dd;font:600 12px/1.2 system-ui,"PingFang SC",sans-serif;letter-spacing:.4px;background:rgba(12,28,44,.72);box-shadow:inset 0 1px 0 rgba(255,255,255,.1);transition:border-color .25s,color .25s,box-shadow .25s,transform .2s,background .25s;cursor:pointer}
:is(#mend41,.art-hud72).mend-ready{border-color:#9af7dcbb;color:#eafff6;background:linear-gradient(135deg,rgba(24,78,86,.86),rgba(18,52,72,.84));box-shadow:0 0 12px rgba(120,242,208,.28),inset 0 1px 0 rgba(255,255,255,.22);animation:mendPulse58 2s ease-in-out infinite}
:is(#mend41,.art-hud72).mend-casting{border-color:#e9fff6;color:#ffffff;background:linear-gradient(90deg,rgba(88,218,186,.62) var(--mend-progress,0%),rgba(14,38,54,.84) var(--mend-progress,0%));box-shadow:0 0 16px rgba(152,252,222,.46);animation:none}
@keyframes mendPulse58{0%,100%{box-shadow:0 0 10px rgba(120,242,208,.22)}50%{box-shadow:0 0 18px rgba(150,255,226,.52)}}
body.mobile-ui05 :is(#mend41,.art-hud72){min-height:40px}
body:has(#frontEnd:not(.hide)) :is(#mend41,.art-hud72),#g30hud.hide :is(#mend41,.art-hud72){display:none}
#g30hud .g30en{display:flex;gap:3px;align-items:center}
#g30hud .g30en i{width:9px;height:12px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:#9ceaff26;transition:background .2s,transform .2s,box-shadow .2s}
#g30hud .g30en i.on{background:linear-gradient(160deg,#ffffff,#9ceaff 55%,#4fb8d6)}
#g30hud .g30en i.pop{transform:scale(1.45)}
#g30hud .g30en.ready i.on{animation:g30ready 1.2s ease-in-out infinite}
@keyframes g30ready{50%{filter:brightness(1.35)}}
#g30hud .g30q{width:20px;height:18px;opacity:.85;transition:transform .25s,opacity .25s}
#g30hud .g30q.glow{transform:scale(1.35);opacity:1;filter:drop-shadow(0 0 6px #ffb3c1)}
#g30hud .g30wallet{display:flex;align-items:center;gap:4px;color:#ffe8a9}
#hp.g30grow{animation:g30grow 1.1s cubic-bezier(.2,.8,.2,1)}
@keyframes g30grow{0%{filter:none}25%{filter:drop-shadow(0 0 10px #ffd0da) brightness(1.4);transform:scale(1.12)}100%{filter:none;transform:none}}
#g30banner{position:fixed;left:50%;top:22vh;transform:translate(-50%,6px);z-index:61;text-align:center;pointer-events:none;opacity:0;transition:opacity .45s,transform .45s;color:#f4ead0;font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
#g30banner.on{opacity:1;transform:translate(-50%,0)}
#g30banner small{display:block;letter-spacing:6px;font-size:12px;color:#e3cf9acc;margin-bottom:8px}
#g30banner b{display:block;font-weight:500;font-size:26px;letter-spacing:6px;padding:8px 36px;border-top:1px solid #e3cf9a66;border-bottom:1px solid #e3cf9a66;background:linear-gradient(90deg,#0c1d2200,#0c1d22d8 22%,#0c1d22d8 78%,#0c1d2200)}
#g30banner span{display:block;margin-top:8px;font-size:13px;color:#d8e6e2;letter-spacing:1px}
.g30fly{position:fixed;z-index:62;width:26px;height:24px;margin:-12px 0 0 -13px;pointer-events:none;filter:drop-shadow(0 0 8px #ffc2cf)}
#growth30{position:fixed;inset:0;z-index:90;background:radial-gradient(ellipse at 30% 65%,#252b35f6,#08121bfc 66%);padding:clamp(12px,2.5dvh,24px) 4vw;box-sizing:border-box;overflow:auto;color:#e9efe6;font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif;opacity:1;transition:opacity .25s}
#growth30.hide{display:none}
#growth30 .g30folio{max-width:1180px;margin:auto;border:1px solid #c9b98a66;border-radius:3px;box-shadow:0 0 0 5px #0b1a20,0 0 0 6px #7a6f5255;padding:16px 24px;box-sizing:border-box;position:relative}
#growth30 header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #c9b98a44;padding-bottom:10px}
#growth30 header small{letter-spacing:3px;font-size:10px;color:#b5ab8d}
#growth30 h2{font-size:28px;font-weight:500;letter-spacing:6px;margin:8px 0 0}
#growth30 button{font:inherit;color:inherit;cursor:pointer}
#g30close{padding:8px 16px;border-radius:999px;border:1px solid #c9b98a66;background:#14262b}
#growth30 kbd{font:600 11px/1 system-ui;padding:2px 5px;border:1px solid #ffffff44;border-radius:4px;margin-left:4px;color:#f1dc9c}
#growth30 .g30body{display:grid;grid-template-columns:1.25fr 1fr;gap:28px;margin-top:14px}
#growth30 section h3{font-weight:500;letter-spacing:3px;font-size:13px;color:#d8cba3;margin:0 0 12px}
#g30needleCv{width:100%;height:clamp(72px,14dvh,120px);object-fit:contain;display:block;border-bottom:1px solid #c9b98a33}
#growth30 .g30title{display:flex;align-items:baseline;gap:14px;margin:8px 0 6px}
#growth30 .g30title b{font-size:30px;font-weight:400;color:#f1dc9c;font-family:Georgia,"Times New Roman",serif}
#growth30 .g30title span{font-size:22px;letter-spacing:4px}
#growth30 .g30lore{color:#b8c4bd;font-size:13px;line-height:1.7;margin:0 0 10px}
#growth30 .g30stats{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:14px;margin:0 0 12px}
#growth30 .g30stats dt{color:#a9b6b0}#growth30 .g30stats dd{margin:0;color:#f4ead0}
#growth30 .g30stats em{font-style:normal;color:#9fe7c6;margin-left:8px}
#growth30 .g30stats .low{color:#ffb0a0}
#growth30 .g30cost{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:10px}
#growth30 .g30cost span{display:flex;align-items:center;gap:8px;padding:7px 12px;border:1px solid #ffffff22;border-radius:999px;font-size:13px;background:#0f1f25}
#growth30 .g30cost span.ok{border-color:#9fe7c666}#growth30 .g30cost span.no{border-color:#ffb0a055;color:#ffcdbf}
#growth30 .g30cost i{width:8px;height:11px;display:inline-block;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
#g30forge{position:relative;padding:12px 26px;border-radius:999px;border:1px solid #e3cf9a99;background:#1c2a2a;letter-spacing:2px;overflow:hidden}
#g30forge::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#e9c97a55,#f6e3a888);transform-origin:left;transform:scaleX(var(--p,0))}
#g30forge span{position:relative}
#g30forge:disabled{opacity:.5;cursor:default}
#g30forge:focus-visible,#g30close:focus-visible{outline:2px solid #f1dc9c;outline-offset:3px}
#growth30 .g30pips{display:flex;gap:8px;margin:2px 0 0}
#growth30 .g30pips i{width:26px;height:4px;border-radius:2px;background:#ffffff1f}
#growth30 .g30pips i.on{background:#e9c97a}
#growth30 .g30life{border-left:1px solid #c9b98a33;padding-left:30px}
#growth30 .g30hearts{display:flex;align-items:center;gap:16px;margin-bottom:10px}
#growth30 .g30hearts svg{width:88px;height:80px}
#growth30 .g30hearts p{margin:0;font-size:14px;color:#d8e6e2;line-height:1.7}
#growth30 .g30hearts b{font-size:22px;color:#ff9fb1;font-weight:500}
#growth30 .g30list{list-style:none;margin:0;padding:0;display:grid;gap:4px}
#growth30 .g30list li{display:grid;grid-template-columns:18px 92px 1fr;gap:10px;align-items:center;font-size:13px;padding:6px 8px;border-radius:4px}
#growth30 .g30list li:nth-child(odd){background:#ffffff06}
#growth30 .g30list li.got{color:#f0dfe3}#growth30 .g30list li:not(.got){color:#9aa7a2}
#growth30 .g30list .dot{width:10px;height:10px;border-radius:50%;border:1px solid #ff9fb188}
#growth30 .g30list li.got .dot{background:#ff9fb1;border-color:#ff9fb1;box-shadow:0 0 6px #ff9fb188}
#growth30 .g30cores{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0 0}
#growth30 .g30cores span{font-size:12px;padding:6px 10px;border-radius:999px;border:1px dashed #ffffff26;color:#8f9b96}
#growth30 .g30cores span.own{border-style:solid;color:#f4ead0}
#growth30 footer{margin-top:14px;padding-top:9px;border-top:1px solid #c9b98a33;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12px;color:#a9b6b0}
#growth30 .g30shake{animation:g30shake .18s}
@keyframes g30shake{0%,100%{transform:none}30%{transform:translate(2px,1px)}60%{transform:translate(-2px,-1px)}}
@media (max-width:820px){#growth30 .g30body{grid-template-columns:1fr}#growth30 .g30life{border-left:0;padding-left:0}}
@media (prefers-reduced-motion:reduce){#g30banner,#g30hud .g30wallet,#hp.g30grow{transition:none;animation:none}}
`;document.head.appendChild(g30Css);
const G30_QSVG=(n)=>{const q=['M12 20 L12 6 C9 2 3 2 2 7 C1.3 11 5 15 12 20Z','M12 20 L12 6 C15 2 21 2 22 7 C22.7 11 19 15 12 20Z'];
 // 四分：左上、右上、右下、左下
 const parts=['M12 6.2 C9 2 3 2 2 7 L12 11Z','M12 6.2 C15 2 21 2 22 7 L12 11Z','M22 7 C22.7 11 19 15 12 20.5 L12 11Z','M2 7 C1.3 11 5 15 12 20.5 L12 11Z'];
 return '<svg viewBox="0 0 24 22" aria-hidden="true">'+parts.map((d,i)=>'<path d="'+d+'" fill="'+(i<n?'#ff9fb1':'#ff9fb11c')+'" stroke="#ffc4cf" stroke-width=".7" stroke-linejoin="round"/>').join('')+'</svg>'};
const g30Hud=document.createElement('div');g30Hud.id='g30hud';g30Hud.innerHTML='<span class="g30en" title="星能"></span><span class="g30q" title="心之碎片"></span><span class="g30wallet">✦ 星屑 <b>'+G30.stardust+'</b></span>';document.body.appendChild(g30Hud);
const g30Ban=document.createElement('div');g30Ban.id='g30banner';document.body.appendChild(g30Ban);
let g30DustShown=G30.stardust,g30HudT=0,g30BanTimer=0;
function g30QRender(extra=0){g30Hud.querySelector('.g30q').innerHTML=G30_QSVG(Math.min(4,G30.shards.length%4+extra))}
function g30Banner(small,big,line,ms=2800){g30Ban.innerHTML='<small>'+small+'</small><b>'+big+'</b>'+(line?'<span>'+line+'</span>':'');g30Ban.classList.add('on');clearTimeout(g30BanTimer);g30BanTimer=setTimeout(()=>g30Ban.classList.remove('on'),ms)}
function g30HudPlace(){const r=hpEl.getBoundingClientRect();g30Hud.style.left=Math.round(r.left)+'px';g30Hud.style.top=Math.round(r.bottom+4)+'px'}
g30QRender();

/* ---------------- 世界里的物件：星屑、心之碎片 ---------------- */
let g30Dust=[],g30Takes=[],g30Streak=0,g30StreakT=0,g30NearT=0;
const g30InFlight=new Set();
const g30AliveSeen=new WeakSet(),g30Dropped=new WeakSet();
function g30DropDust(x,y,n){for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.4,v=150+Math.random()*170;g30Dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,delay:.3+Math.random()*.22,trail:[]})}}
function g30ScanDeaths(){
 const scan=(arr,pos)=>{if(!arr)return;for(const e of arr){if(!e||typeof e!=='object')continue;if(e.alive){g30AliveSeen.add(e);g30Dropped.delete(e);continue}
  if(g30AliveSeen.has(e)&&!g30Dropped.has(e)){g30Dropped.add(e);const [x,y,big]=pos(e);g30DropDust(x,y,big?3+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2))}}};
 scan(typeof enemies!=='undefined'?enemies:null,e=>[e.x,e.y+6,e.elite10||e.heavy09||e.emberHeavy07||e.type==='shell']);
 scan(typeof mobs22!=='undefined'?mobs22:null,m=>{const b=mobs22Box(m);return [b.x+b.w/2,b.y+b.h/2,m.t==='shell']});
 scan(typeof windMobs24!=='undefined'?windMobs24:null,m=>[m.x,m.y,m.type==='shell'||m.t==='shell'||m.elite]);
}
function g30Pickups(){return SHARDS30.filter(s=>s.ch===level&&s.kind==='pick'&&!g30Has(s.id)&&!g30InFlight.has(s.id)&&!g30Takes.some(t=>t.id===s.id))}
function g30Award(s,x,y){if(g30Has(s.id)||g30InFlight.has(s.id)||g30Takes.some(t=>t.id===s.id))return;g30InFlight.add(s.id);g30Takes.push({id:s.id,x,y,t:0});G30S.shardTake();combatHitstop=Math.max(combatHitstop,.08);
 hitRings.push({x,y,life:.6,max:.6,r:34,color:'#ffd0da'});burst(x,y,'#ffe0e8',22)}
function g30Screen(wx,wy){const cy=level===2&&typeof forgeCamera460!=='undefined'?forgeCamera460:camY;const r=document.getElementById('game').getBoundingClientRect();return [r.left+(wx-cam)*scale*(r.width/(W||r.width)),r.top+(wy-cy)*scale*(r.height/(H||r.height))]}
function g30Fly(id,wx,wy){
 const [sx,sy]=g30Screen(wx,wy),q=g30Hud.querySelector('.g30q').getBoundingClientRect(),tx=q.left+q.width/2,ty=q.top+q.height/2;
 const el=document.createElement('div');el.className='g30fly';el.innerHTML='<svg viewBox="0 0 28 26"><defs><radialGradient id="g30fg" cx="40%" cy="35%"><stop offset="0%" stop-color="#fff4f7"/><stop offset="55%" stop-color="#ff9fb4"/><stop offset="100%" stop-color="#d45c7a"/></radialGradient></defs><path d="M14 23.5 C6 17.5 1.8 12.6 2.6 8 C3.8 2.4 10.4 2.4 14 7.2 C17.6 2.4 24.2 2.4 25.4 8 C26.2 12.6 22 17.5 14 23.5Z" fill="url(#g30fg)" stroke="#fff7f9" stroke-width="1.1"/><path d="M14 7.5 L12.3 12.5 L15.2 15.2 L13.4 20.4" fill="none" stroke="#fff9" stroke-width=".9"/></svg>';document.body.appendChild(el);
 const mx=(sx+tx)/2+(sx<tx?-54:54),my=Math.min(sy,ty)-76,K=[];for(let i=0;i<=24;i++){const t=i/24,u=1-t,x=u*u*sx+2*u*t*mx+t*t*tx,y=u*u*sy+2*u*t*my+t*t*ty;K.push({transform:`translate(${x}px,${y}px) scale(${1.35-.62*t}) rotate(${Math.sin(t*Math.PI)*22}deg)`,opacity:t>.9?(1-t)*10:1})}
 el.style.left='0px';el.style.top='0px';
 const an=el.animate(K,{duration:840,easing:'cubic-bezier(.38,0,.22,1)',fill:'forwards'});
 const owner=player;
 const done=()=>{el.remove();if(owner===player&&playing)g30Gain(id);else g30InFlight.delete(id)};
 an.onfinish=done;an.oncancel=()=>{el.remove();g30InFlight.delete(id)};
}
function g30Gain(id){
 g30InFlight.delete(id);
 if(g30Has(id))return;const before=growthMaxHp30();G30.shards.push(id);g30Save();
 const qn=G30.shards.length%4,qEl=g30Hud.querySelector('.g30q');
 if(growthMaxHp30()>before){
  g30QRender(4-0);qEl.classList.add('glow');G30S.heart();
  setTimeout(()=>{qEl.classList.remove('glow');g30QRender();player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();hpEl.classList.remove('g30grow');void hpEl.offsetWidth;hpEl.classList.add('g30grow');
   burst(player.x+14,player.y+20,'#ffd0da',26);hitRings.push({x:player.x+14,y:player.y+22,life:.6,max:.6,r:34,color:'#ffd0da'})},520);
  g30Banner('心之容器','生命上限 +1','四片归一 · 现在一共 '+growthMaxHp30()+' 颗心，已恢复全部生命',3200);
 }else{g30QRender();qEl.classList.add('glow');setTimeout(()=>qEl.classList.remove('glow'),420);G30S.quarter();
  srToast21('拾得一枚心之碎片 · '+qn+' / 4（还差 '+(4-qn)+' 枚凝成新心）',3200);}
}
function growthTick30(dt){
 if(!playing||!player)return;
 g30HudT-=dt;if(g30HudT<=0){g30HudT=.5;g30HudPlace()}
 g30ScanDeaths();let dust=0;
 const p=player,pcx=p.x+p.w/2,pcy=p.y+p.h*.45;
 // 星屑
 g30StreakT-=dt;if(g30StreakT<=0)g30Streak=0;
 const hasMagnet80=G30&&Array.isArray(G30.skills)&&G30.skills.includes('bell_magnet');
 for(const o of g30Dust){o.t+=dt;o.trail.unshift([o.x,o.y]);if(o.trail.length>5)o.trail.pop();
  const dl=hasMagnet80?o.delay*.22:o.delay;
  if(o.t<dl){o.vx*=Math.pow(.04,dt);o.vy=o.vy*Math.pow(.06,dt)+60*dt}
  else{const dx=pcx-o.x,dy=pcy-o.y,d=Math.hypot(dx,dy)||1,sp=Math.min(hasMagnet80?1550:1100,(hasMagnet80?460:260)+(o.t-dl)*(hasMagnet80?2000:1400));o.vx+=(dx/d*sp-o.vx)*Math.min(1,dt*10);o.vy+=(dy/d*sp-o.vy)*Math.min(1,dt*10);if(d<(hasMagnet80?24:16)){o.dead=true;dust++;G30S.dust(g30Streak++);g30StreakT=.45}}
  o.x+=o.vx*dt;o.y+=o.vy*dt}
 if(dust){g30Dust=g30Dust.filter(o=>!o.dead);g30ChangeDust(dust)}
 if(g30DustShown!==G30.stardust){g30DustShown=G30.stardust;g30Hud.querySelector('.g30wallet b').textContent=g30DustShown}
 // 心之碎片：实物拾取
 let near=false;
 for(const s of g30Pickups()){const by=s.y+Math.sin(time*2.2)*4;if(Math.hypot(pcx-s.x,pcy-by)<300)near=true;if(Math.abs(pcx-s.x)<24&&Math.abs(p.y+p.h/2-by)<36)g30Award(s,s.x,by)}
 g30NearT-=dt;if(near&&g30NearT<=0){g30NearT=3.2;G30S.shardNear()}
 // 条件类碎片（严守 g30InFlight 去重，绝不连飞三枚！）
 for(const s of SHARDS30){if(s.ch!==level||g30Has(s.id)||g30InFlight.has(s.id)||g30Takes.some(t=>t.id===s.id))continue;
  let ok=false;try{ok=s.kind==='cond'?!!s.test():s.kind==='stars'?(total>0&&score>=Math.ceil(total*.75)):false}catch(e){}
  if(ok){g30Award(s,pcx,p.y-30);g30Banner('心之碎片',s.kind==='stars'?'星屑收集 · 3/4':s.hint,'',2200)}}
 for(const t of g30Takes){t.t+=dt;if(!t.flown&&t.t>.55){t.flown=true;g30Fly(t.id,t.x,t.y-26)}}
 g30Takes=g30Takes.filter(t=>t.t<.6);
 // 锻材（击败守卫）
 g30CoreTick();
 for(const n of g30Nums)n.t+=dt;while(g30Nums.length&&g30Nums[0].t>.75)g30Nums.shift();
}
function g30CoreNow(ch){try{
 if(ch===0)return level===0?!!moonProgress.bossDefeated4511:!!moonLoad()?.bossDefeated4511;
 if(ch===1)return level===1?!!forestState.cleared:!!JSON.parse(localStorage.getItem(FOREST_SAVE)||'null')?.progress?.cleared;
 if(ch===2)return level===2?!!forge460.wardenDown17:!!forgeLoad460()?.wardenDown17;
 if(ch===3){if(level===3&&typeof windFlag23==='function')return windFlag23('boss');const w=JSON.parse(localStorage.getItem('stardust_wind_v470')||'null');return !!w?.flags?.boss}
}catch(e){}return false}
let g30CoreT=0;
function g30CoreTick(){g30CoreT-=1/60;if(g30CoreT>0)return;g30CoreT=1.2;
 for(let ch=0;ch<4;ch++){if(G30.cores.includes(ch)||!g30CoreNow(ch))continue;G30.cores.push(ch);g30ChangeDust(25);
  if(level===ch){G30S.core();g30Banner('获得锻材',CORES30[ch].name,'星针可以锻造到 '+NEEDLE30[ch+1].roman+' 级 · ✦ 星屑 +25 · 按 B 打开星针与生命',3600)}}}
// 旧存档迁移：按已经击败的守卫补齐锻材，并直接把星针升到对应等级（老玩家不会因为新系统变弱）
function g30Migrate(){if(G30.migrated)return;let n=0;for(let ch=0;ch<4;ch++){let ok=false;try{ok=ch===0?!!moonLoad()?.bossDefeated4511:ch===1?!!forestLoad()?.progress?.cleared:ch===2?!!forgeLoad460()?.wardenDown17:!!JSON.parse(localStorage.getItem('stardust_wind_v470')||'null')?.flags?.boss}catch(e){}
  if(ok){if(!G30.cores.includes(ch))G30.cores.push(ch);n++}}
 G30.needle=Math.max(G30.needle,Math.min(5,1+n));G30.migrated=true;if(n||localStorage.getItem(G30_KEY)!==null)g30Save();if(n)setTimeout(()=>srToast21&&srToast21('旧存档已同步：星针 '+NEEDLE30[G30.needle-1].roman+' · 锻材 '+n+' 种',4200),1200)}
try{g30Migrate()}catch(e){}

/* 世界层绘制：放在角色之前（碎片、星屑）与刀光之后（伤害数字） */
const g30Glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,214,224,.9)');gr.addColorStop(.35,'rgba(255,170,190,.35)');gr.addColorStop(1,'rgba(255,170,190,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return c})();
const g30DustGlow=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,236,180,.9)');gr.addColorStop(1,'rgba(124,238,255,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);return c})();
function g30HeartPath(c,s){c.beginPath();c.moveTo(0,9*s);c.bezierCurveTo(-7*s,3.5*s,-10.6*s,-.5*s,-10*s,-4.5*s);c.bezierCurveTo(-9*s,-9.5*s,-3*s,-9.5*s,0,-5.3*s);c.bezierCurveTo(3*s,-9.5*s,9*s,-9.5*s,10*s,-4.5*s);c.bezierCurveTo(10.6*s,-.5*s,7*s,3.5*s,0,9*s);c.closePath()}
function g30DrawShard(x,y,t,k=1,spin=1){
 g.save();g.translate(x,y);
 g.globalAlpha=.75*k;g.drawImage(g30Glow,-40,-40,80,80);g.globalAlpha=k;
 for(let i=0;i<3;i++){const a=t*1.4*spin+i*2.094,r=17;g.fillStyle='#ffe6ec';g.globalAlpha=k*(.45+.35*Math.sin(t*3+i));g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r*.45-2,1.4,0,7);g.fill()}
 g.globalAlpha=k;g.scale(Math.max(.18,Math.abs(Math.cos(t*1.1*spin))),1);
 const gr=g.createLinearGradient(-10,-9,10,9);gr.addColorStop(0,'#ffe3ea');gr.addColorStop(.45,'#ff9fb1');gr.addColorStop(1,'#d9667f');
 g30HeartPath(g,1);g.fillStyle=gr;g.fill();g.strokeStyle='#fff3f6';g.lineWidth=1;g.stroke();
 g.strokeStyle='#ffffffaa';g.lineWidth=.9;g.beginPath();g.moveTo(0,-5);g.lineTo(-1.6,0);g.lineTo(1.2,2.6);g.lineTo(-.6,7.4);g.stroke();
 const sw=((t*.42)%1)*30-15;g.save();g30HeartPath(g,1);g.clip();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(sw-3,-10);g.lineTo(sw+2,-10);g.lineTo(sw-6,10);g.lineTo(sw-11,10);g.closePath();g.fill();g.restore();
 g.restore();
}
function g30DrawShardShrine85(x,y,got){
 // 预览85：心之碎片专属小石龛祭台（落地托座 + 古铜莲座 + 柔光柱 + 玻罩微弧，告别路边凭空浮一颗的随便感！）
 const baseY=y+40;
 g.save();
 // 向上流淌的极轻星光柱
 if(!got){
  const beam=g.createLinearGradient(0,y-46,0,baseY-16);
  beam.addColorStop(0,'rgba(255,214,228,0)');beam.addColorStop(.55,'rgba(255,198,218,.18)');beam.addColorStop(1,'rgba(255,232,200,.28)');
  g.fillStyle=beam;g.fillRect(x-16,y-46,32,baseY-16-(y-46));
 }
 // 石龛基座（实打实落到下方地面 baseY）
 g.fillStyle='#5c504a';g.fillRect(x-22,baseY-8,44,8);
 g.fillStyle='#8c7c70';g.fillRect(x-18,baseY-18,36,10);
 g.fillStyle='#a89888';g.fillRect(x-20,baseY-21,40,3);
 // 鎏金莲花铜托
 g.fillStyle='#c99b52';g.beginPath();g.moveTo(x-14,baseY-21);g.lineTo(x-18,baseY-28);g.lineTo(x+18,baseY-28);g.lineTo(x+14,baseY-21);g.closePath();g.fill();
 g.fillStyle='#ffe2a8';g.fillRect(x-12,baseY-29,24,2);
 // 细石小拱龛与微光玻璃钟罩轮廓
 g.strokeStyle=got?'rgba(180,165,150,.38)':'rgba(255,236,226,.55)';g.lineWidth=1.5;
 g.beginPath();g.arc(x,y+2,20,Math.PI,0);g.lineTo(x+20,baseY-28);g.moveTo(x-20,y+2);g.lineTo(x-20,baseY-28);g.stroke();
 g.restore();
}
function growthWorld30(){
 for(const s of SHARDS30){if(s.ch===level&&s.kind==='pick')g30DrawShardShrine85(s.x,s.y,g30Has(s.id)||g30InFlight.has(s.id));}
 for(const s of g30Pickups())g30DrawShard(s.x,s.y+Math.sin(time*2.2)*3.5,time);
 for(const tk of g30Takes){const k=Math.min(1,tk.t/.55),e=1-Math.pow(1-k,3);g30DrawShard(tk.x,tk.y-e*26,time*4+k*6,1,3)}
 for(const o of g30Dust){g.globalAlpha=.55;g.drawImage(g30DustGlow,o.x-10,o.y-10,20,20);
  if(o.t>o.delay&&o.trail.length>2){g.strokeStyle='rgba(162,240,255,.52)';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(o.trail[0][0],o.trail[0][1]);for(const q of o.trail)g.lineTo(q[0],q[1]);g.stroke()}
  g.globalAlpha=1;g.save();g.translate(o.x,o.y);g.rotate(o.t*6);const crystal=g.createLinearGradient(0,-5,0,5);crystal.addColorStop(0,'#ffdf83');crystal.addColorStop(1,'#83ebf6');g.fillStyle=crystal;g.beginPath();g.moveTo(0,-4.5);g.lineTo(3.2,0);g.lineTo(0,4.5);g.lineTo(-3.2,0);g.closePath();g.fill();g.fillStyle='#fff4d6';g.beginPath();g.moveTo(0,-4.5);g.lineTo(1.4,-.6);g.lineTo(-1.4,-.6);g.closePath();g.fill();g.restore()}
 g.globalAlpha=1;
}
function growthNums30(){
 if(!g30Nums.length)return;g.save();g.textAlign='center';g.lineJoin='round';
 for(const n of g30Nums){const k=n.t/.75,rise=22*(1-Math.pow(1-Math.min(1,k*1.4),3)),pop=n.t<.08?1.3-n.t/.08*.3:1,a=k<.6?1:Math.max(0,1-(k-.6)/.4);
  g.globalAlpha=a;g.font=(n.fin?'700 ':'600 ')+Math.round((n.fin?17:13)*pop)+'px system-ui,"PingFang SC",sans-serif';
  if(level===1&&(n.y-rise-camY)*scale<forestHudBottom60)continue;
  g.lineWidth=n.fin?4:3;g.strokeStyle='#08141d';g.strokeText(n.v,n.x,n.y-rise);g.fillStyle=n.fin?'#ffd892':'#eef8ff';g.fillText(n.v,n.x,n.y-rise)}
 g.restore();
}
{const hd=hero28Draw;hero28Draw=function(p){if(p===player&&!window.mirrorReflectPass88)growthWorld30();hd(p)}}
{const hs=hero28Slash;hero28Slash=function(p){hs(p);growthNums30()}}
{const t=srTick21;srTick21=function(dt){t(dt);growthTick30(dt)}}

