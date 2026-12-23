// One equipment slot; unlocks are independent of restarting a chapter.
try{const old=localStorage.getItem('stardust_relics459');if(old&&!localStorage.getItem('stardust_relics459_before4511'))localStorage.setItem('stardust_relics459_before4511',old)}catch{}
let relics459={owned:[],equip:'none'};
try{const s=JSON.parse(localStorage.getItem('stardust_relics459')||'{}');relics459.owned=Array.isArray(s.owned)?s.owned.filter(x=>['double','fan','seed','fragment','leaf','lantern','moonfragment'].includes(x)):[];relics459.equip=['double','fan'].includes(s.equip)&&relics459.owned.includes(s.equip)?s.equip:'none'}catch{}
function saveRelics459(){try{localStorage.setItem('stardust_relics459',JSON.stringify(relics459))}catch{}}
function own459(id){if(relics459.owned.includes(id))return;relics459.owned.push(id);saveRelics459();if(id==='double'||id==='fan'){const text='获得'+(id==='fan'?'月轮星纹 · 扇射':'苔光星纹 · 二连发')+' · 打开「收藏 / 能力」装备';if(level===0)moonSay(text,6);else forestToast(text,6)}}
let volley459=0;
function fireOrb459(p,a){
 const kind=relics459.equip,volley=++volley459;
 const canEmp=(kind==='fan'||kind==='double')&&typeof g30En==='number'&&g30En>=1;
 const baseBeanDmg=.36+.08*Math.max(0,((typeof G30!=='undefined'&&G30.needle)||1)-1);
 const k30=typeof growthNeedleK30==='function'?growthNeedleK30():1;
 const emit=(angle,damage,emp=false)=>shots.push({
  x:p.x+14+Math.cos(angle)*20,y:p.y+18,
  vx:Math.cos(angle)*(emp?610:535),vy:Math.sin(angle)*(emp?610:535),
  life:emp?1.75:1.35,r:emp?6.5:4.5,volley459:volley,damage459:damage,empowered62:emp||false
 });
 if(canEmp){
  g30EnSpend(1);
  if(kind==='fan'){for(const d of [-.21,0,.21])emit(a+d,.58*k30,'fan')}
  else{emit(a,.78*k30,'double');pending4510.push({owner:p,level,angle:a,volley,remaining:.11,damage62:.78*k30})}
  burst(p.x+14+Math.cos(a)*24,p.y+18,kind==='fan'?'#bfe0ff':'#a9ffd8',14);
  return true;
 }
 // 免费基础「小豆豆」：0 星能随时可用，轻巧补刀/拉怪，不与星能星技抢位
 emit(a,baseBeanDmg,false);
 return false;
}
function orbBossDamage459(shot){const b=boss,amount=growthShot30(shot),key=level===0?'damage451':'damageCooldown';if(shot.volley459&&b.lastVolley459===shot.volley459)b[key]=0;const old=b.hp;if(level===0)moonBossDamage451(amount,'ranged');else forestBossDamage448(amount,'ranged');if(b.hp<old)b.lastVolley459=shot.volley459}
const relicInfo459=[
 ['double','☾ 月轮球','击败月痕守望者','把守望者的追射刻进武器。每次发射两枚近轴月弹，每枚60%伤害；射击间隔不变。'],
 ['fan','✺ 苔光球','击败古林荆冠鹿神','树冠散开的光被收进星核。每次三枚扇形弹，每枚45%伤害；适合近距离与成群敌人。'],
 ['moonfragment','☽ 月纹残片','月纹小庭','旧城为归人保留的月光。纪念物；小庭可休息回血，不占能力槽。'],
 ['seed','❧ 幽蓝林种','萤火隐庭','园丁保存的最后一粒春天。可种入枯树庭，仍会保留图鉴记录；叶钟与心室共鸣可开启藤海。'],
 ['fragment','☽ 倒悬月片','倒悬月庭','古树曾把夜空当作屋顶。故事收藏；收集它可解锁展柜中的月庭铭文，不增加战斗数值。'],
 ['leaf','❦ 晨叶徽记','晨叶藤海','藤海行者留下的叶脉。永久提升亮叶藤攀爬速度20%，无需装备；抓藤时会显示加成。'],
 ['lantern','✧ 萤火提灯','枯树庭','园丁把寻路的萤火交给后来者。永久把森林星屑拾取距离增至145；站定后微光指向附近未取纪念物，无需装备。']
];
function collectionTick459(dt=0){tickVolley4510(dt);if(level>1)return;const p=level===0?moonProgress:forestState;if(level===0&&boss&&!boss.alive&&!p.bossDefeated4511){p.bossDefeated4511=true;p.bossReward18=false;p.rewardX18=rewardX18(0,boss.x);moonSaveExploration()}
 const map=level===0?{moonfragment:!!p.fragment,fan:!!p.bossReward18}:{seed:!!p.seed,fragment:!!p.fragment,leaf:!!p.leafRelic451,lantern:!!p.rootLantern454,double:!!p.bossReward18};
 journeyBag4511[level===0?'moon':'forest']=Object.keys(map).filter(k=>map[k]);devTools?.addTestRelics();syncJourney4511();}
let bagOpen459=false,bagFocus459=null;
const bag459=document.createElement('section');bag459.id='bag459';bag459.className='hide';bag459.setAttribute('role','dialog');bag459.setAttribute('aria-modal','true');bag459.setAttribute('aria-label','收藏与能力');
bag459.innerHTML='<article><button id="bagClose459">返回游戏 · Esc</button><h2>收藏与能力</h2><p>能力槽只有一个，装备后自动改变远程射击。纪念物与探索奖励不占槽。</p><div id="orbSlots459"></div><div id="relicCards459"></div></article>';document.body.appendChild(bag459);
const style459=document.createElement('style');style459.textContent='#bag459{position:fixed;inset:0;z-index:130;background:#061722ed;padding:16px;box-sizing:border-box;overflow:auto;color:#e1f2e8}#bag459 article{max-width:820px;margin:auto}#bag459 button{padding:10px 16px;margin:4px;border:1px solid #86c5ac;border-radius:10px;background:#193e42;color:#edf8e7}#bagClose459{float:right}#relicCards459{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}#relicCards459 section{padding:12px;background:#17373b;border:1px solid #658d80;border-radius:12px}#relicCards459 p{line-height:1.65;margin:8px 0}#orbSlots459{margin:18px 0}';document.head.appendChild(style459);
function renderBag459(){collectionTick459();const slots=document.getElementById('orbSlots459');slots.replaceChildren();for(const id of ['none','double','fan']){const b=document.createElement('button');const owned=id==='none'||relics459.owned.includes(id);b.textContent=(relics459.equip===id?'✓ ':'')+({none:'不装备',double:'月轮 · 双发',fan:'苔光 · 扇射'}[id])+(owned?'':' · 未获得');b.disabled=!owned;b.onclick=()=>{relics459.equip=id;saveRelics459();renderBag459()};slots.appendChild(b)}const cards=document.getElementById('relicCards459');cards.replaceChildren();for(const [id,name,place,desc] of relicInfo459){const card=document.createElement('section'),title=document.createElement('h3'),p=document.createElement('p'),where=document.createElement('small');const owned=relics459.owned.includes(id);title.textContent=(owned?'已获得 · ':'未获得 · ')+name;p.textContent=owned?desc:'发现后解锁介绍与用途。';where.textContent='来源：'+place;card.append(title,p,where);cards.appendChild(card)}}
function openBag459(){if(!playing||tutorialOpen455||portraitPaused||window.stardustSettingsPaused)return;bagFocus459=document.activeElement;if(forestJournalOpen)forestCloseJournal();if(moonJournalOpen)moonSetJournal(false);bagOpen459=true;tutorialOpen455=true;resetButtons();stopBgm();renderBag459();bag459.classList.remove('hide');document.getElementById('bagClose459').focus()}
function closeBag459(){bagOpen459=false;tutorialOpen455=false;bag459.classList.add('hide');resetButtons();if(playing&&!portraitPaused&&!window.stardustSettingsPaused)resumeMusicAtPosition();bagFocus459?.focus()}
const beforeCloseLesson459=closeLesson455;closeLesson455=function(){if(bagOpen459)closeBag459();else beforeCloseLesson459()};
document.getElementById('bagClose459').onclick=closeBag459;
const bagButton459=document.createElement('button');bagButton459.textContent='收藏 / 能力';bagButton459.onclick=openBag459;dock455.appendChild(bagButton459);
// Put the optional tree excursion on the outgoing main path, with a two-way shortcut.
const oldRootInteract459=forestRootInteract454;
forestRootInteract454=function(t){const before=forestState.rootBloom454;const result=oldRootInteract459(t);if(!before&&forestState.rootBloom454){forestState.rootLantern454=true;own459('lantern');forestWrite();forestToast('古树复苏！获赠【萤火提灯】·【星露瓶永久扩容 3/3】· 刻印【春脉回春】· +60 ✦星屑！',7.5)}return result};
const oldVineDraw459=forestDrawVines45;
forestDrawVines45=function(){oldVineDraw459();if(player.climb45&&forestState.leafRelic451){g.save();g.fillStyle='#e7ffc8';g.font='11px system-ui';g.textAlign='center';g.fillText('晨叶徽记 · 攀爬 +20%',player.x+14,player.y-35);g.restore()}};

let pending4510=[];
function tickVolley4510(dt){pending4510=pending4510.filter(s=>{if(s.owner!==player||s.level!==level||!playing||player.hp<=0)return false;s.remaining-=dt;if(s.remaining>0)return true;shots.push({x:player.x+14+Math.cos(s.angle)*20,y:player.y+18,vx:Math.cos(s.angle)*610,vy:Math.sin(s.angle)*610,life:1.75,r:6.5,damage459:s.damage62||.78,volley459:s.volley,empowered62:'double'});return false})}
// Migrate ownership by defeated guardian, not by the earlier mistaken firing label.
try{if(localStorage.getItem('stardust_relics459')&&!localStorage.getItem('stardust_orb_migration4510')){const swap=x=>x==='fan'?'double':x==='double'?'fan':x;relics459.owned=relics459.owned.map(swap);relics459.equip=swap(relics459.equip);saveRelics459();localStorage.setItem('stardust_orb_migration4510','true')}}catch{}
const lore4510={
 spear:{name:'穿刺星矛',source:'古林星矛圣座',kind:'主动星技 · 2星能',color:'#96f5d4',story:'守林人埋于古树根心的最后一柄星矛，借星辉贯空破甲。',effect:'消耗 2 格星能，按 I 键或点星矛按钮，短暂蓄势后贯出长达全屏的翡翠金星矛：穿透沿途全部敌人、击破护盾并劈碎敌弹。全 1～7 章生效。',trade:'与远射星纹互不冲突，可随时自由卸下或重新镶嵌；卸下后 I 键与 HUD 快捷按钮同步隐藏。',shape:'spear'},
 fan:{name:'月轮星纹',source:'月痕守望者',kind:'强化远射 · 1星能',color:'#b9d9ff',story:'守望者散开的月辉，凝在一枚微凉的星核里。',effect:'消耗 1 格星能，发射三枚强力扇形月刃；星能不足时无缝退回免费基础星豆。',trade:'与主动星技、凝息共享星能池；贴近连发可打出可观爆发。',shape:'fan'},
 double:{name:'苔光星纹',source:'古林荆冠鹿神',kind:'强化远射 · 1星能',color:'#c1dd99',story:'荆冠散落的第二声林间回响，仍留在这枚星核中。',effect:'消耗 1 格星能，沿瞄准方向连发两枚高亮苔光弹；星能不足时无缝退回免费基础星豆。',trade:'精准双连高伤，与近战攒星能形成节奏循环。',shape:'double'},
 moonfragment:{name:'月纹残片',source:'月纹小庭',kind:'旅途纪念',color:'#dfd5b5',story:'「旧桥熄灭之后，我们仍为归来的人，留了一盏灯。」',effect:'收藏铭文；月纹小庭可休息回血。',trade:'不占装备位，不提供战斗属性。',shape:'moon'},
 seed:{name:'幽蓝林种',source:'萤火隐庭',kind:'旅途纪念',color:'#9cdbbe',story:'园丁把最后一粒春天，留给了愿意倾听水声的人。',effect:'用于唤醒枯树庭；取得后保留收藏记录。',trade:'可从入口东侧或任意林间星门「园丁支路」前往地下枯树庭。',shape:'seed'},
 fragment:{name:'倒悬月片',source:'倒悬月庭',kind:'旅途纪念',color:'#e7ce8e',story:'「树根记得星空，即使森林已经忘记抬头。」',effect:'收录月庭铭文与旅途纪念。',trade:'故事收藏，不增加伤害或生命。',shape:'moon'},
 leaf:{name:'晨叶徽记',source:'晨叶藤海',kind:'探索馈赠',color:'#b9dca4',story:'穿过悬空藤海的行者，将路途刻成一片叶脉。',effect:'永久提升亮叶藤攀爬速度20%。',trade:'自动生效，不占武器星纹位。',shape:'leaf'},
 lantern:{name:'萤火提灯',source:'枯树庭',kind:'探索馈赠',color:'#eddf9b',story:'园丁没有留下一张地图，却留住了一群认路的萤火。',effect:'森林星屑拾取距离145；站定后指引附近未取纪念物。',trade:'自动生效，不占武器星纹位。',shape:'lamp'}
};
function sigilIcon4510(id){const x=lore4510[id]||lore4510.fan;let p={spear:'<path d="M22 78 62 38"/><path d="M80 20 66 50 50 52 52 36Z" fill="currentColor" fill-opacity=".28"/><path d="M40 50 50 60"/>',fan:'<path d="M25 73 16 28M50 76V17M75 73 84 28"/><path d="m10 40 6-12 11 8M42 27l8-10 8 10m15 9 11-8 6 12"/>',double:'<path d="M20 34h57m-9-9 10 9-10 9M20 65h57m-9-9 10 9-10 9"/><circle cx="16" cy="34" r="4"/><circle cx="16" cy="65" r="4"/>',moon:'<path d="M70 18a34 34 0 1 0 3 63A31 31 0 0 1 70 18Z"/>',seed:'<path d="M50 82V46M50 57C12 61 11 29 18 24c21-2 36 9 32 33Zm0-7c36 3 37-25 33-30-22-2-34 8-33 30Z"/>',leaf:'<path d="M21 80C5 41 35 19 82 17 81 65 64 89 21 80ZM22 78l47-47M41 57V36m0 21 24 1"/>',book:'<path d="M50 23c-12-10-26-9-36-5v55c11-5 26-3 36 5 10-8 25-10 36-5V18c-10-4-24-5-36 5v55M23 32h15m-15 10h15m24-10h15m-15 10h15"/>',lens:'<circle cx="50" cy="47" r="27"/><circle cx="50" cy="47" r="15"/><path d="m18 77 16-14m32 0 16 14M36 79h28"/>',lamp:'<path d="m50 13 26 29-9 38H33l-9-38Zm0 20-12 22 12 18 12-18Z"/><path d="M39 13c0-15 22-15 22 0M32 87h36"/>'}[x.shape];return '<svg viewBox="0 0 100 100" aria-hidden="true" style="color:'+x.color+'"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="50" r="43" stroke-width="1" opacity=".4"/><path d="M46 6 50 1 54 6M46 94l4 5 4-5" stroke-width="1"/>'+p+'</g></svg>'}
let tab4510=0,selected4510='fan';const groups4510=[['武器与星技',['spear','fan','double']],['旅途纪念',['moonfragment','seed','fragment']],['探索馈赠',['leaf','lantern']]];
bag459.innerHTML='<article class="folio4510 sr69-folio"><header class="sr69-folio-head"><div><small>STARDUST · 星屑遗迹</small><h2>星纹行囊</h2></div><nav class="sr64-folio-switch" aria-label="手账切换"><button type="button" aria-current="page">星纹行囊<kbd>Q</kbd></button><button type="button" data-folio-go="forge">星针锻造<kbd>B</kbd></button><button type="button" data-folio-go="map">羊皮地图<kbd>M</kbd></button></nav><button id="bagClose459" class="sr69-folio-close">返回 <kbd>Esc</kbd></button></header><nav id="bagTabs4510" aria-label="行囊分类"></nav><div class="folioBody4510"><aside id="loadout4510"></aside><section class="tray4510"><p id="trayTitle4510"></p><div id="orbSlots459"></div></section><section id="detail4510" aria-live="polite"></section></div><footer class="sr69-folio-foot"><span><kbd>W A S D</kbd> 导航（顶栏可切手账）</span><span><kbd>K</kbd> 装备 / 卸下</span><span><kbd>Q</kbd><kbd>B</kbd><kbd>M</kbd> 切页</span><span><kbd>Esc</kbd> 返回</span></footer></article>';
document.getElementById('bagClose459').onclick=closeBag459;
bag459.querySelector('[data-folio-go="forge"]').onclick=()=>{closeBag459();if(typeof growthOpen30==='function')growthOpen30()};
bag459.querySelector('[data-folio-go="map"]').onclick=()=>{closeBag459();if(typeof map37Open==='function')map37Open()};
style459.textContent+=`#bag459{background:radial-gradient(ellipse at 25% 70%,#283937e8,#08131bf8 65%);padding:4vh 4vw}#bag459 article{max-width:1240px;margin:auto}.folio4510{min-height:82vh;border:1px solid #a7bc9b77;border-radius:3px;box-shadow:0 0 0 5px #0b1a20,0 0 0 6px #61776955;position:relative;padding:22px 26px;box-sizing:border-box}.folio4510 header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #9eb99e55;padding-bottom:16px}.folio4510 header small{letter-spacing:3px;font-size:10px;color:#99b5ac}.folio4510 h2{font-size:30px;font-weight:500;letter-spacing:5px;margin:8px 0}.folio4510 h3{font-weight:500;letter-spacing:2px}.folio4510 nav{display:flex;gap:12px;justify-content:center;margin:16px 0 22px}.folio4510 nav button[aria-selected=true]{border-color:#dfd6ae;background:#3b4b40}.folioBody4510{display:grid;grid-template-columns:190px 1fr 310px;gap:26px;min-height:390px}.folioBody4510>aside{border-right:1px solid #a3b99a55;padding-right:24px;text-align:center;color:#aec0b5}.equipped4510{margin:30px auto 20px;width:120px;height:120px;border:1px solid #c8d7b3;transform:rotate(45deg);display:grid;place-items:center;background:#1d3339}.equipped4510 svg{width:90px;transform:rotate(-45deg)}.empty4510{font-size:40px;transform:rotate(-45deg);color:#7d9b94}.tray4510>p{margin-top:4px;color:#a0b7ae;font-size:12px;letter-spacing:2px}#orbSlots459{display:grid;grid-template-columns:repeat(3,96px);gap:22px;margin:28px 0}#bag459 .relic4510{width:96px;height:108px;padding:8px;border:1px solid transparent;border-radius:5px;background:transparent;margin:0;position:relative}#bag459 .relic4510 svg{width:70px;height:70px;filter:drop-shadow(0 0 9px #b3d2be44)}#bag459 .relic4510[aria-selected=true]{border-color:#ecddaf;background:#adcdab13}#bag459 .relic4510.locked4510 svg{opacity:.25;filter:none}.relic4510 small{font-size:10px;display:block;color:#b4c6bc}#detail4510{border-left:1px solid #a3b99a55;padding-left:24px}#detail4510>svg{width:100px;height:100px;display:block;margin:8px auto 18px}#detail4510 h3{font-size:24px;margin:10px 0 6px}#detail4510 p{font-size:14px;line-height:1.9}#detail4510 .effect4510{border-top:1px solid #839a8055;padding-top:15px;color:#e4ebcc}#detail4510 .trade4510{color:#afc2b9;font-size:12px}#bag459 button:focus-visible{outline:2px solid #ffe6b3;outline-offset:4px}#bag459 button:disabled{opacity:.45}.folio4510 footer{display:flex;gap:22px;flex-wrap:wrap;border-top:1px solid #9eb99e55;padding-top:16px;margin-top:18px;color:#a6b9b0;font-size:11px}#bag459 kbd{font:inherit;border:1px solid #a5b49b77;padding:2px 5px;border-radius:3px;margin-right:5px}@media(max-width:1000px){.folioBody4510{grid-template-columns:140px 1fr 240px;gap:16px}#orbSlots459{grid-template-columns:repeat(2,86px);gap:12px}.folio4510{padding:16px}.folioBody4510>aside{padding-right:12px}.equipped4510{width:90px;height:90px}.equipped4510 svg{width:65px}}@media(max-width:650px){#bag459{padding:12px}.folioBody4510{grid-template-columns:1fr 1fr}.folioBody4510>aside{grid-column:1/-1;border-right:0;border-bottom:1px solid #809b7b55;display:flex;align-items:center;gap:18px;padding-bottom:10px}.equipped4510{width:52px;height:52px;margin:12px}.equipped4510 svg{width:42px}#orbSlots459{grid-template-columns:repeat(2,minmax(50px,1fr));gap:6px}#bag459 .relic4510{width:100%;height:90px;padding:4px}#bag459 .relic4510 svg{width:55px;height:55px}.folio4510 nav{gap:0}.folio4510 nav button{padding:8px;font-size:12px}#detail4510{padding-left:12px}#detail4510 h3{font-size:20px}.folio4510 footer{gap:10px}.folio4510 h2{font-size:24px}#bag459 article{min-height:95vh}}`;
renderBag459=function(){collectionTick459();const ids=visibleBagIds18();if(!ids.includes(selected4510))selected4510=ids[0];const tabs=document.getElementById('bagTabs4510');tabs.replaceChildren();groups4510.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-selected',String(tab4510===i));b.onclick=()=>{tab4510=i;selected4510=groups4510[i][1][0];renderBag459()};tabs.appendChild(b)});const equipped=relics459.equip,slot=document.getElementById('loadout4510');slot.innerHTML='<small>武器星纹 · 单装备槽</small><div class="equipped4510">'+(equipped==='none'?'<span class="empty4510">◇</span>':sigilIcon4510(equipped))+'</div><p>'+(equipped==='none'?'原初星弹':lore4510[equipped].name)+'</p><small>单槽 · 不叠加 · 本轮旅程</small>';document.getElementById('trayTitle4510').textContent=groups4510[tab4510][0]+' / '+ids.filter(forgeBagOwns15).length+' 已收录';const grid=document.getElementById('orbSlots459');grid.replaceChildren();for(const id of ids){const owned=forgeBagOwns15(id),b=document.createElement('button');b.className='relic4510'+(owned?'':' locked4510');b.setAttribute('aria-label',lore4510[id].name+(owned?'':' · 未获得'));b.setAttribute('aria-selected',String(id===selected4510));b.dataset.relic=id;b.innerHTML=sigilIcon4510(id)+'<small>'+(equipped===id?'已装备':owned?lore4510[id].name:'未获得')+'</small>';b.onclick=()=>{selected4510=id;renderBag459()};grid.appendChild(b)}const detail=document.getElementById('detail4510');if(!selected4510){detail.replaceChildren();const empty=document.createElement('p');empty.className='emptyShelf18';empty.textContent='旅途中获得的物品会收录在这里。';grid.replaceChildren(empty);return;}const info=lore4510[selected4510],owned=true;detail.innerHTML=sigilIcon4510(selected4510)+'<small>'+info.kind+' · '+(owned?'已获得':'未获得')+'</small><h3>'+info.name+'</h3><p>'+(owned?info.story:'取得后查看详情。')+'</p><p class="effect4510">'+(owned?info.effect:'')+'</p><p class="trade4510">'+(owned?info.trade:'')+'</p><small>来源 · '+info.source+'</small>';if(tab4510===0){const b=document.createElement('button');b.id='equip4510';b.disabled=!owned;b.innerHTML=(equipped===selected4510?'卸下星纹':'装备星纹')+' <kbd>J / K</kbd>';b.onclick=()=>{relics459.equip=equipped===selected4510?'none':selected4510;saveRelics459();renderBag459()};detail.appendChild(b)}};
bagButton459.textContent='行囊 · Q';help455.textContent='怎么玩 · F1';
// Native confirmation still applies to category, close and equipment buttons.
// Every existing button remains usable by Tab/Shift+Tab and native Enter/Space.
const beforeGate4510=forestDrawPlatform;
forestDrawPlatform=function(b){if(!b.forestArenaWall)return beforeGate4510(b);g.save();g.fillStyle='#315344ee';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#b8d9a4';g.lineWidth=2;g.strokeRect(b.x,b.y,b.w,b.h);for(let y=b.y+10;y<b.y+b.h;y+=32){g.strokeStyle='#92b38a';g.beginPath();g.moveTo(b.x,y);g.lineTo(b.x+b.w,y+18);g.stroke()}if(Math.abs(player.x-b.x)<180){g.fillStyle='#dce9bf';g.font='12px system-ui';g.textAlign='center';g.fillText('根栅封门 · 击败守卫后开启',b.x+12,FOREST_FLOOR-180)}g.restore()};

style459.textContent+='#lampExpand21{border:1px solid #e3cf9a88;border-radius:9px;background:#263b38;color:#ffe7ae;padding:7px 11px;cursor:pointer}#lampExpand21:disabled{opacity:.48;cursor:default}#lampExpand21:focus-visible{outline:2px solid #ffe7ae;outline-offset:3px}#bag459{background:radial-gradient(ellipse at 25% 70%,#182e31,#08131b 72%)}.folio4510{background:#0a1b21}#detail4510>svg{filter:drop-shadow(0 0 16px #aec5a522)}#loadout4510 small{line-height:1.7}';

let journeyBag4511={moon:[],forest:[],equip:'none'};
try{const raw=localStorage.getItem('stardust_journey_bag4511');if(raw){const s=JSON.parse(raw);for(const [chapter,allowed] of [['moon',['fan','moonfragment']],['forest',['double','seed','fragment','leaf','lantern']]])journeyBag4511[chapter]=Array.isArray(s[chapter])?s[chapter].filter(k=>allowed.includes(k)):[];journeyBag4511.equip=s.equip||'none'}else{const old=localStorage.getItem('stardust_relics459');if(old&&!localStorage.getItem('stardust_relics459_before4511'))localStorage.setItem('stardust_relics459_before4511',old)}}catch{}
let lastBagWrite4511='';
function syncJourney4511(persist=true){relics459.owned=[...new Set([...journeyBag4511.moon,...journeyBag4511.forest])];if(!relics459.owned.includes(relics459.equip))relics459.equip='none';journeyBag4511.equip=relics459.equip;if(persist)try{const text=JSON.stringify(journeyBag4511);if(text!==lastBagWrite4511){localStorage.setItem('stardust_journey_bag4511',text);lastBagWrite4511=text}}catch{}}
relics459.equip=journeyBag4511.equip;syncJourney4511(false);
// Saving equipment does not promote a stale global-history item into a new journey.
saveRelics459=function(){syncJourney4511()};
const startBefore4511=startBtn.onclick;
startBtn.onclick=function(...args){const chapter=selectedLevel,resuming=chapter===0?moonSaveToResume:forestResume;if(!resuming&&chapter<2){if(chapter===0)journeyBag4511.moon=[];journeyBag4511.forest=[];if(!devTools?.testUnlocks)relics459.equip='none';devTools?.addTestRelics();syncJourney4511()}const result=startBefore4511.apply(this,args);collectionTick459();return result};
function stepBag4511(code){const ids=groups4510[tab4510][1];const step={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,KeyW:-2,ArrowUp:-2,KeyS:2,ArrowDown:2}[code]||0;selected4510=ids[(ids.indexOf(selected4510)+step+ids.length*2)%ids.length];renderBag459()}
function confirmBag4511(){const b=document.getElementById('equip4510');if(b&&!b.disabled)b.click()}
UIManager.register('bag459',{
 back:()=>closeBag459(),
 onKey(e){
  const node=document.activeElement,code=e.code;
  if(code==='KeyB'||code==='KeyM'){
   if(code==='KeyM'&&level>4)return true;
   closeBag459();if(code==='KeyB')growthOpen30();else map37Open();return true;
  }
  if(code==='KeyQ'){if(!e.repeat)closeBag459();return true}
  if(code==='BracketLeft'||code==='BracketRight'){bagTabStep37(code==='BracketLeft'?-1:1);return true}
  const dir=UIManager.directions[code],ok=UIManager.confirm(code);
  if(!dir&&!ok)return false;
  if(node.closest('.sr69-folio-head')){
   const headBtns=[...bag459.querySelectorAll('.sr69-folio-head button')];
   if(dir==='left'||dir==='right'){
    const i=headBtns.indexOf(node);
    headBtns[(i+(dir==='left'?-1:1)+headBtns.length)%headBtns.length]?.focus();
    bagZone37='folio';bag459.dataset.zone37='folio';bagTick37();return true;
   }
   if(dir==='down'){bagZone37='tabs';bagFocus37();bagTick37();return true}
   if(ok){node.click();return true}
   return true;
  }
  if(node.closest('#bagTabs4510')){
   if(dir==='up'){
    bagZone37='folio';bag459.dataset.zone37='folio';
    (bag459.querySelector('.sr69-folio-head [aria-current="page"]')||bag459.querySelector('.sr69-folio-head button'))?.focus();
    bagTick37();return true;
   }
   if(ok&&node.getAttribute('aria-selected')!=='true'){node.click();return true}
   return bagZoneKey37(ok?'KeyK':code);
  }
  if(!node.matches('[data-relic],.lamp21-item')){
   if(dir==='down'){bagZone37='tabs';bagFocus37();return true}
   return false;
  }
  if(node!==bagCurItem37()){node.click();return true}
  if(tab4510===groups4510.length)srLampKey21(ok?'KeyK':code);
  else if(ok)confirmBag4511();
  else stepBag4511(code);
  return true;
 }
});
UIManager.game(e=>{
 if(!playing||portraitPaused||window.stardustSettingsPaused||tutorialOpen455)return;
 if(e.code==='KeyQ'){if(!e.repeat)openBag459();return true}
 if(e.code==='F1'){if(!e.repeat)openLesson455();return true}
});
bagButton459.textContent='行囊 · Q';
const oldRenderBag4511=renderBag459;renderBag459=function(){oldRenderBag4511();document.getElementById('trayTitle4510').textContent+=' · 本轮旅程';document.getElementById('equip4510')?.querySelector('kbd')?.replaceChildren(document.createTextNode('J / K'))};

