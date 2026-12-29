// ================= 预览21：星灯刻印 · 星引 · 暂停 · 第二三章新机关 =================
// 所有新系统集中在这一段；原有函数只加了少量单行挂钩（见 stage_sr21.py），没有新增 wrapper。

/* ---------- 通用：提示条 ---------- */
const srToastEl21=document.createElement('div');srToastEl21.id='srToast21';srToastEl21.setAttribute('role','status');srToastEl21.setAttribute('aria-live','polite');document.body.appendChild(srToastEl21);
let srToastTimer21=0;
function srToast21(text,ms=2600){srToastEl21.textContent=text;srToastEl21.classList.add('on');clearTimeout(srToastTimer21);srToastTimer21=setTimeout(()=>srToastEl21.classList.remove('on'),ms)}
const note96=document.createElement('div');note96.id='guideNote96';note96.setAttribute('role','status');
document.body.append(note96);
let noteTimer96;
function guideNote96(text,duration){
 if(touch97()){note96.hidden=true;return}
 note96.textContent=text;note96.hidden=false;clearTimeout(noteTimer96);
 noteTimer96=setTimeout(()=>note96.hidden=true,duration);
}
function srHp21(){hpEl.textContent=growthHpText30()}

/* ---------- 星灯配装 ---------- */
const SR_LAMP_KEY21='stardust_lamp21';
const SR_CAPACITY_COSTS21=[60,110,170,240,320];
const SR_MAX_CAPACITY21=3+SR_CAPACITY_COSTS21.length;
const SR_ENGRAVES21=[
 {id:'glean',name:'拾光',unlockCost:6,slots:1,line:'拾取距离提升到 120，所有章节生效。',lore:'把星灯的光圈放宽一点，路过的星屑会自己落进来。'},
 {id:'trace',name:'寻迹',unlockCost:12,slots:1,line:'站定片刻，屏幕边缘亮起微光，指向 1400 以内最近的未取星屑。',lore:'灯芯会朝同类的方向轻轻偏去。'},
 {id:'mend',name:'星愈',unlockCost:18,slots:2,line:'每拾取 12 颗地图星屑，恢复 2 格星能，可用于凝息。',lore:'星屑本是旧灯里漏出的光，捡回来，灯也就亮回来。'},
 {id:'edge',name:'余辉',unlockCost:26,slots:2,line:'蓄力斩会再挥出一道星光新月，造成 60% 伤害。',lore:'蓄满的那一刀挥出去时，刃口上的光还没有散。'},
 {id:'step',name:'踏光',unlockCost:34,slots:2,line:'空中近战命中敌人时恢复冲刺；朝下攻击命中会把你弹起。',lore:'借着对手的身形，再往上走一步。'},
 {id:'vigil',name:'守候',unlockCost:44,slots:3,line:'受到致命一击时保留一颗心。用过之后，再拾取 8 枚星屑重新点亮。',lore:'为归来的人留一盏灯。这一次，是灯在等你。'},
 {id:'dashstep',name:'星芒步',unlockCost:55,slots:2,line:'冲刺冷却缩短 25%。冲刺后短时间移速 +15%，近战有 20% 概率造成 1.5 倍伤害。',lore:'一道星芒掠过，银针紧随其后。'},
 {id:'corefocus',name:'聚能晶',unlockCost:65,slots:2,line:'近战命中有 35% 概率额外获得 1 格星能，蓄力斩的攻击角度更宽。',lore:'将散开的星光聚在一点，再挥出去。'},
 {id:'gale',name:'林风疾行',unlockCost:0,slots:2,exploreOnly:true,sourceLabel:'深翠望台',line:'移动速度 +14%，冲刺冷却缩短 15%，全章节生效。',lore:'穿过深翠荆渊的林风，从此常驻灯芯。'},
 {id:'springpulse',name:'春脉回春',unlockCost:0,slots:1,exploreOnly:true,sourceLabel:'枯树庭古树',line:'凝息读条提速 25%，且每 9 秒自动轻缓回复 1 格星能（上限 4 格），全章节生效。',lore:'古树重记起春天的那一刻，一缕温柔的脉息顺着星灯留在了你身旁。'}
];
let srLamp21;
const srSlots21=ids=>SR_ENGRAVES21.reduce((n,e)=>n+(ids.includes(e.id)?e.slots:0),0);
const srUsedSlots21=()=>srSlots21(srLamp21.equipped);
const srOwn21=id=>srLamp21.owned.includes(id);
const srHas21=id=>srOwn21(id)&&srLamp21.equipped.includes(id);
const srDashSurge21=()=>srHas21('dashstep')&&player.dash<=0&&player.dashSurge21>0;
function srLoadLamp21(){
 const saved=G30.lamp;
 if(saved){srLamp21=saved;return}
 let legacy=null;
 try{legacy=JSON.parse(localStorage.getItem(SR_LAMP_KEY21))}catch{}
 const hadLegacy=legacy!==null;
 legacy??={};
 const owned=SR_ENGRAVES21.filter(e=>legacy.owned?.includes(e.id)).map(e=>e.id);
 const seen=[moonLoad()?.collected,forestLoad()?.collected,forgeLoad460()?.stars,windLoad23()?.stars];
 const found=Array.from({length:7},(_,i)=>[...new Set(seen[i]||[])]);
 const best=found.map((stars,i)=>Math.max(stars.length,Number(legacy.best?.[i])||0));
 const earned=best.reduce((a,b)=>a+b,0);
 // The old writer saved ownership only and derived spending from the original prices.
 const legacyCosts={glean:6,trace:12,mend:18,edge:26,step:34,vigil:44};
 const spent=Number.isFinite(legacy.spent)?Math.max(0,legacy.spent):owned.reduce((sum,id)=>sum+(legacyCosts[id]||0),0);
 srLamp21=G30.lamp={best,found,owned,equipped:[...owned],capacity:Math.max(3,srSlots21(owned))};
 G30.stardust+=Math.max(0,earned-spent);G30.stardustTotal+=earned;
 if(hadLegacy||seen.some(Array.isArray)||localStorage.getItem(G30_KEY)!==null)srLampSave21();
}
function srLampSave21(){g30Save()}
function srEquip21(id){
 if(!srOwn21(id))return false;
 const e=SR_ENGRAVES21.find(x=>x.id===id),equipped=srLamp21.equipped;
 if(srHas21(id))equipped.splice(equipped.indexOf(id),1);
 else if(srUsedSlots21()+e.slots<=srLamp21.capacity)equipped.push(id);
 else return false;
 srLampSave21();return true;
}
function srEngrave21(id){
 const e=SR_ENGRAVES21.find(x=>x.id===id);
 if(!e||e.exploreOnly||srOwn21(id)||G30.stardust<e.unlockCost)return false;
 srLamp21.owned.push(id);
 if(srUsedSlots21()+e.slots<=srLamp21.capacity)srLamp21.equipped.push(id);
 g30ChangeDust(-e.unlockCost);
 srToast21('星灯 ·「'+e.name+'」已解锁');tone(660,.18,'sine',.05);setTimeout(()=>tone(990,.22,'sine',.04),120);
 return true;
}
function srExpand21(){
 const cost=SR_CAPACITY_COSTS21[srLamp21.capacity-3];
 if(cost===undefined||G30.stardust<cost)return false;
 srLamp21.capacity++;g30ChangeDust(-cost);return true;
}
let srMendCount21=0,srVigilReady21=true,srVigilCount21=0;
function srSessionReset21(){setTimeout(()=>{if(!playing||srPaused21)return;let seen=null;try{seen=localStorage.getItem('stardust_guide21')}catch{}if(seen||srWisp21)return;srToast21(matchMedia('(pointer:coarse)').matches?'迷路时点「星引」，一缕星光会飞向下一个目标':'迷路时按 G，一缕星光会飞向下一个目标',4200);try{localStorage.setItem('stardust_guide21','1')}catch{}},5200);const host=level===2?document.getElementById('forgeBag460'):bagButton459;if(host){host.after(srGuideBtn21);srGuideBtn21.className=host.className.replace(/\bhide\b/g,'').trim()}const quick=document.getElementById('mobileQuick05');if(quick&&srGuideM21.parentElement!==quick)quick.appendChild(srGuideM21);srMendCount21=0;srVigilReady21=true;srVigilCount21=0;srWisp21=null;srStill21=0;srArcs21=[];srPaused21=false;pause21.hidden=true}
const srPickRadius21=base=>srHas21('glean')?Math.max(base,120):base;
function srLampPickup21(star){
 const key=star.emberId??star.key??star.saveKey452??((star.realX23??star.x)+':'+star.y);
 const found=srLamp21.found[level];
 if(!found.includes(key)){
  found.push(key);
  // Earlier revisions kept only a high-water count for overwritten chapter saves.
  if(found.length>srLamp21.best[level]){
   srLamp21.best[level]=found.length;
   g30ChangeDust(5);
  }else srLampSave21();
 }
 if(srHas21('mend')&&++srMendCount21>=12){srMendCount21=0;g30EnGain(2);srToast21('星愈 · 星能 +2')}
 if(srHas21('vigil')&&!srVigilReady21&&++srVigilCount21>=8){srVigilReady21=true;srVigilCount21=0;srToast21('守候重新点亮')}
}
function srVigil21(){
 if(typeof G30!=='undefined'&&G30.breadShield80>0&&player.inv<=0&&!(level===2&&forgeRun09?.kind==='escape'&&player.y+player.h>=forgeRun09.lava)){
  G30.breadShield80=0;g30Save();player.inv=1.35;shake=Math.max(shake,6);
  burst(player.x+14,player.y+20,'#ffe28a',28);
  hitRings.push({x:player.x+14,y:player.y+20,life:.5,max:.5,r:28,color:'#ffe28a'});
  if(typeof hpEl!=='undefined')hpEl.textContent=growthHpText30();
  srToast21('🍞 星角暖面包 · 金色护盾心替你挡下了这一击！');
  return true;
 }
 if(!srHas21('vigil')||!srVigilReady21||player.hp>1||player.inv>0||(level===2&&forgeRun09))return false;
 srVigilReady21=false;srVigilCount21=0;player.inv=1.6;shake=Math.max(shake,7);
 burst(player.x+14,player.y+20,'#ffe6a8',34);hitRings.push({x:player.x+14,y:player.y+20,life:.5,max:.5,r:28,color:'#ffe6a8'});
 srToast21('守候 · 星灯替你挡下了这一击');return true;
}
function srEdge21(p,ox,oy,ax,ay){
 if(!srHas21('edge')||!p.charged30)return;
 shots.push({x:ox+ax*34,y:oy+ay*34,vx:ax*660,vy:ay*660,life:.34,r:10,damage459:.6,edge21:true,angle21:Math.atan2(ay,ax)});
}
function srStep21(p,ay){if(!srHas21('step')||p.on)return;p.dashReady=true;if(ay>.55){p.vy=-520;p.jumps=1}}

/* ---------- 行囊：星灯刻印分页 + 空状态 ---------- */
let srLampSel21='glean';
const SR_EMPTY21={'武器星纹':'击败章节守卫后，它们会把星纹留给你。','收藏品':'藏在支路和暗处的旧物。留意墙后漏出来的光。','文档':'铭牌、手记和名册，记着这里发生过的事。','探索工具':'有些路要带着对的东西才进得去。'};
function srLampSvg21(){
 const ring=SR_ENGRAVES21.map((e,i)=>{const a=-Math.PI/2+i*2*Math.PI/SR_ENGRAVES21.length,x=100+Math.cos(a)*74,y=104+Math.sin(a)*74,on=srHas21(e.id),sel=e.id===srLampSel21;
  return '<g class="facet21'+(on?' on':'')+(sel?' sel':'')+'"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(sel?13:10)+'"/><text x="'+x.toFixed(1)+'" y="'+(y+4).toFixed(1)+'">'+e.name[0]+'</text></g>'}).join('');
 const lit=srLamp21.equipped.length/SR_ENGRAVES21.length;
 return '<svg viewBox="0 0 200 210" aria-hidden="true"><defs><radialGradient id="lampGlow21"><stop offset="0" stop-color="#ffe7b0" stop-opacity="'+(.35+lit*.6).toFixed(2)+'"/><stop offset="1" stop-color="#ffe7b0" stop-opacity="0"/></radialGradient></defs>'
  +'<circle cx="100" cy="104" r="96" fill="url(#lampGlow21)"/><circle cx="100" cy="104" r="74" fill="none" stroke="#a7bc9b44" stroke-dasharray="2 6"/>'
  +'<path d="M100 52c-6 0-9 4-9 9h18c0-5-3-9-9-9Z" fill="#c9b98a"/><path d="M84 64h32l6 12-6 46H84l-6-46Z" fill="#14272d" stroke="#d9c995" stroke-width="2"/>'
  +'<path d="M100 82c8 9 10 17 0 30-10-13-8-21 0-30Z" fill="#ffe2a0" opacity="'+(.3+lit*.7).toFixed(2)+'"/><path d="M80 128h40M88 136h24" stroke="#d9c995" stroke-width="2" stroke-linecap="round"/>'+ring+'</svg>';
}
function srLampRender21(panel){
 const e=SR_ENGRAVES21.find(x=>x.id===srLampSel21),bal=G30.stardust,used=srUsedSlots21(),cap=srLamp21.capacity;
 const owned=srOwn21(e.id),equipped=srHas21(e.id),expand=SR_CAPACITY_COSTS21[cap-3],fits=used+e.slots<=cap;
 panel.innerHTML='<div class="lamp21-purse"><p>✦ 星屑 <b>'+bal+'</b></p><small>槽位 '+used+' / '+cap+' · 已解锁 '+srLamp21.owned.length+' / '+SR_ENGRAVES21.length+'</small>'
  +(expand===undefined?'':'<button type="button" id="lampExpand21" '+(bal<expand?'disabled':'')+'>扩容至 '+(cap+1)+' 格 · '+expand+' 星屑</button>')+'</div>'
  +'<div class="lamp21-body"><figure class="lamp21-lamp">'+srLampSvg21()+'</figure><div class="lamp21-list" role="listbox" aria-label="星灯技能"></div>'
  +'<section class="lamp21-detail" aria-live="polite"><small>'+e.slots+' 格 · '+(equipped?'已装备':owned?'已解锁':'待解锁')+'</small><h3>'+e.name+'</h3><p class="lamp21-effect">'+e.line+'</p><p class="lamp21-lore">'+e.lore+'</p></section></div>';
 const expandBtn=panel.querySelector('#lampExpand21');
 if(expandBtn)expandBtn.onclick=()=>{if(srExpand21()){renderBag459();(document.getElementById('lampExpand21')||panel.querySelector('[aria-selected="true"]'))?.focus({preventScroll:true})}};
 const list=panel.querySelector('.lamp21-list');
 for(const x of SR_ENGRAVES21){const b=document.createElement('button');b.type='button';b.className='lamp21-item'+(srHas21(x.id)?' owned':srOwn21(x.id)||(!x.exploreOnly&&bal>=x.unlockCost)?' ready':'');b.dataset.lamp21=x.id;b.setAttribute('role','option');b.setAttribute('aria-selected',String(x.id===srLampSel21));
  b.innerHTML='<span class="lamp21-glyph">'+x.name[0]+'</span><span><strong>'+x.name+'</strong><small>'+x.slots+' 格 · '+(srHas21(x.id)?'已装备':srOwn21(x.id)?'已解锁':x.exploreOnly?'探索习得 · '+(x.sourceLabel||'深翠望台'):x.unlockCost+' 星屑')+'</small></span>';
  b.onclick=()=>{srLampSel21=x.id;renderBag459();panel.querySelector('[aria-selected="true"]').focus({preventScroll:true})};list.appendChild(b)}
 const act=document.createElement('button');act.type='button';act.id='lampEngrave21';act.disabled=owned?!equipped&&!fits:e.exploreOnly||bal<e.unlockCost;
 act.innerHTML=(equipped?'卸下':owned?fits?'装备':'槽位不足':e.exploreOnly?'探索习得 · '+(e.sourceLabel||'深翠望台'):'解锁 · '+e.unlockCost+' 星屑')+(act.disabled?'':' <kbd>J / K</kbd>');
 act.onclick=srLampConfirm21;panel.querySelector('.lamp21-detail').appendChild(act);
}
function srLampConfirm21(){
 if(srOwn21(srLampSel21)?srEquip21(srLampSel21):srEngrave21(srLampSel21)){
  renderBag459();document.querySelector('#lampPanel21 [aria-selected="true"]')?.focus({preventScroll:true});
 }
}
function srLampKey21(code){
 const i=SR_ENGRAVES21.findIndex(e=>e.id===srLampSel21),n=SR_ENGRAVES21.length;
 if((code==='KeyA'||code==='ArrowLeft')&&i===0){srBagTab22(-1);return}
 if((code==='KeyD'||code==='ArrowRight')&&i===n-1){srBagTab22(1);return}
 const step={KeyW:-2,ArrowUp:-2,KeyS:2,ArrowDown:2,KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1}[code];
 if(step){const j=i+step;if(j>=0&&j<n){srLampSel21=SR_ENGRAVES21[j].id;renderBag459()}}else if(code==='KeyJ'||code==='KeyK')srLampConfirm21();
}
function srLampTab21(active){
 const tabs=document.getElementById('bagTabs4510');
 if(active)tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected','false'));
 const t=document.createElement('button');t.type='button';t.className='lampTab21';t.innerHTML='星灯 <span>'+srUsedSlots21()+'/'+srLamp21.capacity+'</span>';t.setAttribute('aria-selected',String(active));
 t.onclick=()=>{tab4510=groups4510.length;renderBag459()};tabs.appendChild(t);
 let panel=document.getElementById('lampPanel21');
 if(!panel){panel=document.createElement('section');panel.id='lampPanel21';bag459.querySelector('.folioBody4510').after(panel)}
 panel.hidden=!active;const hint=[...bag459.querySelectorAll('footer span')].find(x=>x.textContent.includes('J / K'));if(hint)hint.lastChild.textContent=active?' 解锁 / 装备 / 卸下':' 装备 / 卸下';if(active){srLampRender21(panel);return}
 const empty=bag459.querySelector('.emptyShelf18'),name=groups4510[tab4510][0];
 if(empty){empty.textContent=SR_EMPTY21[name]||'旅途中获得的物品会收录在这里。';
  const detail=document.getElementById('detail4510');
  detail.innerHTML='<small>收藏进度</small><ul class="shelf21">'+groups4510.map(([n,ids])=>'<li><span>'+n+'</span><b>'+ids.filter(forgeBagOwns15).length+' / '+ids.length+'</b></li>').join('')+'</ul>';}
}

