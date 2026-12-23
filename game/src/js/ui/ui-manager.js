// One capture point. Screens own their existing open/close state, including
// tutorialOpen455 and stardustSettingsPaused. The stack owns input and focus.
const UIManager=window.UIManager=(()=>{
 const screens=new Map(),gameplay=[],stack=[];
 const directions={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
 const confirm=code=>['KeyK','KeyJ','Enter','NumpadEnter','Space'].includes(code);
 const shown=node=>node?.isConnected&&!node.closest('[hidden],.hide,[inert],dialog:not([open])');
 const canFocus=node=>shown(node)&&!node.disabled&&node.getClientRects().length&&getComputedStyle(node).visibility==='visible';
 const choices=root=>[...root.querySelectorAll('button,a[href],summary,input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter(canFocus);
 const top=()=>stack.at(-1);
 function focus(node){
  if(!canFocus(node))return;
  node.focus({preventScroll:true});
  node.scrollIntoView({block:'nearest',inline:'nearest'});
 }
 function move(root,dir){
  const list=choices(root),cur=document.activeElement;
  if(!list.includes(cur))return focus(list[0]);
  const r=cur.getBoundingClientRect(),horizontal=dir==='left'||dir==='right';
  let best,score=Infinity;
  for(const n of list){
   if(n===cur)continue;
   const q=n.getBoundingClientRect(),dx=q.x+q.width/2-r.x-r.width/2,dy=q.y+q.height/2-r.y-r.height/2;
   const along={left:-dx,right:dx,up:-dy,down:dy}[dir];
   const dist=along+2.4*Math.abs(horizontal?dy:dx);
   if(along>4&&dist<score){score=dist;best=n}
  }
  const delta=dir==='left'||dir==='up'?-1:1;
  focus(best||list[(list.indexOf(cur)+delta+list.length)%list.length]);
 }
 let ready=false;
 function sync(){
  if(!ready)return;
  const old=top();
  for(const spec of screens.values()){
   const root=spec.root(),i=stack.findIndex(s=>s.id===spec.id);
   const open=root&&(spec.visible?spec.visible(root):shown(root));
   if(i>=0&&(!open||stack[i].root!==root))stack.splice(i,1);
   if(open&&(i<0||!stack.some(s=>s.id===spec.id))){
    const source=top();
    stack.push({...spec,root,from:source?.id,opener:source?.last||document.activeElement});
    stack.sort((a,b)=>a.priority-b.priority);
   }
  }
  const s=top();
  if(old===s)return s;
  document.getElementById('pause21')?.toggleAttribute('data-covered',s?.id!=='pause21');
  if(!s){
   if(old?.opener&&!old.root.contains(old.opener)&&old.opener!==document.body)focus(old.opener);
   return;
  }
  const restore=old?.from===s.id&&s.root.contains(old.opener)&&canFocus(old.opener);
  const active=document.activeElement;
  const target=restore?old.opener:s.initial?.()||(s.root.contains(active)&&canFocus(active)?active:choices(s.root)[0]);
  if(target){s.last=target;focus(target)}
  return s;
 }
 function register(id,options={}){
  screens.set(id,{id,priority:20,root:()=>document.getElementById(id),...options});
  if(ready)sync();
 }
 function game(handler,priority=0){
  gameplay.push({handler,priority});
  gameplay.sort((a,b)=>b.priority-a.priority);
 }
 function adjust(node,delta){
  if(node.matches('input[type=range]')){
   if(delta>0)node.stepUp();else node.stepDown();
   node.dispatchEvent(new Event('input',{bubbles:true}));
  }else if(node.matches('select')){
   node.selectedIndex=Math.max(0,Math.min(node.options.length-1,node.selectedIndex+delta));
  }else return false;
  node.dispatchEvent(new Event('change',{bubbles:true}));return true;
 }
 function standard(s,e){
  const code=e.code,dir=directions[code],node=document.activeElement;
  if(code==='Escape'||code==='Backspace'){s.back?.();return}
  if(code==='Tab'){
   const list=choices(s.root),i=list.indexOf(node);
   focus(list[(i+(e.shiftKey?-1:1)+list.length)%list.length]);return;
  }
  if(dir){
   if(s.root.contains(node)&&(dir==='left'||dir==='right')&&adjust(node,dir==='right'?1:-1))return;
   move(s.root,dir);return;
  }
  if(confirm(code)){
   if(!s.root.contains(node)||!canFocus(node))focus(s.initial?.()||choices(s.root)[0]);
   else if(node.matches('select'))adjust(node,node.selectedIndex===node.options.length-1?-node.selectedIndex:1);
   else if(!node.matches('input[type=range]'))node.click();
  }
 }
 function route(e){
  const s=sync(),code=e.code;
  const recording=s?.priority===100;
  const typing=e.target.closest?.('textarea,input:not([type=button],[type=range],[type=checkbox],[type=radio]),[contenteditable=true]');
  if(!recording&&(e.isComposing||e.metaKey||e.ctrlKey||e.altKey||['F5','F11','F12'].includes(code)))return;
  if(!recording&&typing&&!['Escape','Tab'].includes(code)&&(!s||s.root.contains(e.target)))return;
  if(!s){
   for(const {handler} of gameplay){
    if(handler(e)===true||e.defaultPrevented){e.preventDefault();e.stopImmediatePropagation();break}
   }
  }else{
   e.preventDefault();e.stopImmediatePropagation();
   if(e.repeat&&(!directions[code]||recording))return;
   if(s.onKey?.(e)!==true)standard(s,e);
  }
  sync();
 }
 // Observe only screen transitions, never the animation or HUD contents.
 const observer=new MutationObserver(records=>{
  if(records.some(r=>screens.has(r.target.id)||r.target.matches?.('.sr-archive-confirm,[data-clear]')||r.target===document.body&&
   [...r.addedNodes,...r.removedNodes].some(n=>screens.has(n.id))))sync();
 });
 function start(){
  ready=true;
  observer.observe(document.body,{attributes:true,attributeFilter:['class','hidden','inert','open'],childList:true,subtree:true});
  sync();
 }
 document.addEventListener('focusin',e=>{
  const s=top();
  if(s?.root.contains(e.target)&&!e.target.closest('[inert],.sr-archive-confirm,[data-clear],dialog[open]'))s.last=e.target;
 },true);
 window.addEventListener('keydown',route,true);
 document.addEventListener('DOMContentLoaded',start,{once:true});
 return {register,game,top,sync,move,directions,confirm,get stack(){return stack.map(s=>s.id)}};
})();

