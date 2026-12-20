// ================= 预览37：行囊键盘分区 =================
// 行囊分成上下两块：上面是分类栏，下面是物品。
// 在分类栏上 A / D 只换分类，S（或 J / K）才下到物品；物品最上面一排按 W 回到分类栏，不再从底部绕回来。
let bagZone37='items',bagLastTab37=-1,bagFromBar37=false,bagFocusing37=false;
function bagItems37(){return tab4510===groups4510.length?[...document.querySelectorAll('#lampPanel21 .lamp21-item')]:[...document.querySelectorAll('#orbSlots459 [data-relic]')]}
function bagTabs37(){return [...document.querySelectorAll('#bagTabs4510 button')]}
function bagCurItem37(){return bagItems37().find(b=>b.getAttribute('aria-selected')==='true')||null}
function bagFocus37(){
 if(!bagOpen459)return;
 let el=bagZone37==='items'?bagCurItem37():null;
 if(!el){bagZone37='tabs';el=bagTabs37().find(b=>b.getAttribute('aria-selected')==='true')||bagTabs37()[0]}
 bag459.dataset.zone37=bagZone37;
 if(el&&document.activeElement!==el){bagFocusing37=true;el.focus({preventScroll:true});bagFocusing37=false}
 el?.scrollIntoView?.({block:'nearest',inline:'nearest'});
}
// 物品之间：左右按排列顺序走，上下按真实位置找最近的一格；没有更上面的一排就回到分类栏。
function bagNeighbor37(items,cur,dir){
 const r=cur.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2;
 let best=null,bs=Infinity;
 for(const n of items){
  if(n===cur)continue;const q=n.getBoundingClientRect(),dy=q.y+q.height/2-cy,dx=q.x+q.width/2-cx;
  const along=dir==='up'?-dy:dy;if(along<r.height*.5)continue;
  const s=along*3+Math.abs(dx);if(s<bs){bs=s;best=n}
 }
 return best;
}
function bagTabStep37(d){
 const n=groups4510.length+1;tab4510=(tab4510+d+n)%n;
 if(tab4510<groups4510.length){const ids=visibleBagIds18();selected4510=ids[0]}
 else srLampSel21=SR_ENGRAVES21[0].id;
 bagZone37='tabs';bagFromBar37=true;renderBag459();bagTick37();
}
function bagTick37(){try{g30Voice(1568,0,.09,.006,[1,2],[1,.18],.003)}catch{}}
// 返回 true 表示已经处理（分类栏、或物品顶排按 W 上去）
function bagZoneKey37(code){
 const dir=KB_DIR22[code];
 if(bagZone37==='tabs'){
  if(dir==='left'||dir==='right'){bagTabStep37(dir==='left'?-1:1);return true}
  if(dir==='down'||code==='KeyJ'||code==='KeyK'){
   if(bagItems37().length){bagZone37='items';bag459.dataset.zone37='items';bagFocus37();bagTick37()}
   return true;
  }
  return !!dir;
 }
 if(dir==='up'||dir==='down'){
  const items=bagItems37(),cur=bagCurItem37();
  if(!cur){if(dir==='up'){bagZone37='tabs';bagFocus37()}return true}
  const next=bagNeighbor37(items,cur,dir);
  if(!next){if(dir==='up'){bagZone37='tabs';bagFocus37();bagTick37()}return true}
  if(tab4510===groups4510.length){srLampSel21=next.dataset.lamp21}else selected4510=next.dataset.relic;
  renderBag459();return true;
 }
 return false;
}
{const old=stepBag4511;stepBag4511=function(code){if(bagZoneKey37(code))return;
 // 物品里左右：按排列顺序，走到头才换到相邻分类（预览22 的老规矩）
 if(!visibleBagIds18().length){const d=(code==='KeyA'||code==='ArrowLeft')?-1:1;srBagTab22(d);return}
 old(code)}}
{const old=srLampKey21;srLampKey21=function(code){if(bagZoneKey37(code))return;old(code)}}
{const old=confirmBag4511;confirmBag4511=function(){if(bagZone37==='tabs'){bagZoneKey37('KeyJ');return}old()}}
// 用 Q / E 这类快捷键换分类时，直接落在物品上（没有物品才停在分类栏）
{const old=renderBag459;renderBag459=function(){old.apply(this,arguments);
 if(bagOpen459&&bagLastTab37>=0&&tab4510!==bagLastTab37&&!bagFromBar37&&bagItems37().length)bagZone37='items';
 bagLastTab37=tab4510;bagFromBar37=false;bagFocus37()}}
{const old=openBag459;openBag459=function(){bagLastTab37=-1;old.apply(this,arguments);if(!bagOpen459)return;bagLastTab37=tab4510;bagZone37=bagItems37().length?'items':'tabs';bagFocus37()}}
bag459.addEventListener('focusin',e=>{
 if(bagFocusing37)return;const t=e.target;if(t.closest?.('#bagTabs4510')){bagZone37='tabs';bagFromBar37=true}else if(t.matches?.('[data-relic],.lamp21-item'))bagZone37='items';else return;
 bag459.dataset.zone37=bagZone37;
});
// 重新绘制时按钮会被换掉，焦点掉回 body 后 Tab 会跑出行囊；这里兜住。
document.addEventListener('keydown',e=>{if(!bagOpen459||e.key!=='Tab')return;if(!bag459.contains(document.activeElement)){e.preventDefault();bagFocus37()}},true);
{const st=document.createElement('style');st.textContent=`
#bag459[data-zone37="tabs"] #orbSlots459 .relic4510[aria-selected="true"],#bag459[data-zone37="tabs"] #lampPanel21 .lamp21-item[aria-selected="true"]{border-color:#e3cf9a66;box-shadow:none}
#bag459[data-zone37="items"] #bagTabs4510 button[aria-selected="true"]{box-shadow:none}
#bag459[data-zone37="tabs"] #bagTabs4510 button[aria-selected="true"]{box-shadow:0 0 0 1px #f1dc9c,0 6px 18px -8px #f1dc9c88}
#bag459 #bagTabs4510 button{position:relative}
#bag459[data-zone37="tabs"] #bagTabs4510 button[aria-selected="true"]::after{content:'';position:absolute;left:50%;bottom:-9px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#f1dc9c;box-shadow:0 0 8px #f1dc9c}
`;document.head.appendChild(st)}
{const hint=[...bag459.querySelectorAll('footer span')].find(x=>x.textContent.includes('W A S D'));if(hint)hint.lastChild.textContent=' 选择 · 顶排按 W 回到分类'}
