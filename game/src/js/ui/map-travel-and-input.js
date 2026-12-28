/* ---------------- 打开 / 关闭 ---------------- */
function m37Chrome(){
 const cart=m37.querySelector('.m37-cart'),T=M37.travel;
 const ch=M37.world?-1:M37.ch,R=M37_REG[ch];
 cart.querySelector('small').textContent=M37.world?'星屑遗迹':R.no;
 cart.querySelector('h2').textContent=M37.world?'全 图':R.name.split('').join(' ');
 let pct='';if(!M37.world){const G=MAP37_GEO[ch],tot=G.labels.length,seen=m37AreasVisited(ch).size;pct='已绘 '+Math.min(seen,tot)+' / '+tot+' 处'}
 else{const n=[0,1,2,3,4].filter(c=>M37V[c]?.size).length;pct='已踏足 '+n+' / 5 地'}
 cart.querySelector('p').textContent=pct;
 const touch=document.body.classList.contains('mobile-ui05')||document.body.classList.contains('touch37');
 m37.querySelector('.m37-keys').innerHTML=T?(touch?'点星门选择 · 再点一次出发':'<kbd>A</kbd><kbd>D</kbd> 选择 · <kbd>K</kbd> 出发 · <kbd>Esc</kbd> 留下'):touch?'拖动查看 · 双指缩放':
  (m37.classList.contains('is-topbar-focus')
   ?'<kbd>A</kbd><kbd>D</kbd> 切换手账 · <kbd>K</kbd> 进入 · <kbd>S</kbd> 回到地图 · <kbd>Esc</kbd> 关闭手账'
   :'<kbd>W A S D</kbd> 平移 · <kbd>Z</kbd><kbd>X</kbd> / 滚轮 缩放 · <kbd>C</kbd> 定位 · <kbd>Tab</kbd> '+(M37.world?'回到本章':'全图')+' · <kbd>Esc</kbd> '+(M37.fromJournal?'返回游戏':'返回顶栏 / 再按关闭'));
 m37.querySelector('[data-m37="world"]').innerHTML=(M37.world?'本章':'全图')+' <kbd>Tab</kbd>';
 m37.querySelector('[data-m37="journal"]').hidden=!!T||level>2;
 m37.classList.toggle('travel',!!T);
 const tv=m37.querySelector('.m37-travel');tv.hidden=!T;
 if(T){const o=T.opts[M37.sel];const otherReady=T.opts.some(x=>x.ok&&!x.here);tv.querySelector('small').textContent=T.title;tv.querySelector('h3').textContent=o?o.name:'';
  tv.querySelector('p').textContent=o?(o.here?(otherReady?'你就在这里 · 按 A/D 切换其他星门':'你就在这里 · 先探索并唤醒另一座星门即可双向传送'):o.ok?(o.note||'可以前往 · 按 K / J / Enter 出发'):'尚未唤醒 · 要先自己走到'):'';
  tv.querySelector('[data-m37="go"]').disabled=!o||o.here||!o.ok}
}
function m37Sfx(kind){try{
 if(kind==='open'){g30Noise(0,.32,.016,1400,.6,'bandpass');g30Noise(.08,.22,.01,3200,.8,'bandpass');g30Voice(392,.05,.6,.006,[1,2],[1,.2],.02)}
 else if(kind==='close'){g30Noise(0,.22,.012,1100,.6,'bandpass')}
 else if(kind==='tick'){g30Voice(1318,0,.12,.006,[1,2],[1,.2],.003)}
 else if(kind==='go'){[523.3,784,1046.5,1568].forEach((f,i)=>g30Voice(f,i*.07,1.4,.016,[1,2,3],[1,.25,.08],.02));g30Noise(0,.9,.01,5200,.6,'highpass')}
}catch(e){}}
function map37Open(opts={}){
 if(M37.open||!playing||level>4||!player||portraitPaused||window.stardustSettingsPaused)return false;
 if(typeof bagOpen459!=='undefined'&&bagOpen459)return false;
 m37.hidden=false;document.body.classList.add('map37-open');m37Resize();
 M37.fromJournal=!!opts.fromJournal;M37.open=true;M37.going=false;M37.openedAt=performance.now();M37.keys.clear();
 tutorialOpen455=true;try{resetButtons()}catch(e){}keys={};just={};
 M37.ch=level;M37.world=false;M37.travel=opts.travel?m37TravelSetup(opts.travel):null;
 m37Mark(level,player.x+player.w/2,player.y+player.h/2);m37Seed(level);
 const z=m37RegionZ(level);
 if(M37.travel&&M37.sel>=0){const o=M37.travel.opts[M37.sel];m37Focus(level,o.x,o.y,z*.95,true);M37.z*=.9}
 else{m37Focus(level,player.x+player.w/2,player.y+player.h/2,z,true);M37.z*=.9}
 M37.fade=1;m37.classList.remove('is-topbar-focus');m37Chrome();
 (m37.querySelector(M37.travel?'[data-m37="go"]':'.m37-tools button:not([hidden])'))?.focus({preventScroll:true});
 m37Sfx('open');m37Save();
 return true;
}
function m37FinishClose(){
 M37.alpha=0;M37.fade=0;m37.hidden=true;document.body.classList.remove('map37-open');
 for(const c of [m37Fog,m37Ink])c.width=c.height=0;
}
function map37Close(instant){
 if(!M37.open)return;M37.open=false;M37.fade=-1;M37.travel=null;m37Sfx('close');m37Save();
 tutorialOpen455=false;keys={};just={};try{resetButtons()}catch(e){}
 if(instant)m37FinishClose();
}
// 每帧：相机缓动、按住的方向键平移、淡入淡出
function m37Tick(dt){
 if(M37.fade>0){M37.alpha=Math.min(1,M37.alpha+dt/.26);if(M37.alpha>=1)M37.fade=0}
 else if(M37.fade<0){M37.alpha=Math.max(0,M37.alpha-dt/.2);if(M37.alpha<=0)m37FinishClose()}
 m37.style.setProperty('--m37a',M37.alpha.toFixed(3));
 if(M37.open&&!M37.travel){let dx=0,dy=0;const K=M37.keys;if(K.has('KeyA')||K.has('ArrowLeft'))dx--;if(K.has('KeyD')||K.has('ArrowRight'))dx++;if(K.has('KeyW')||K.has('ArrowUp'))dy--;if(K.has('KeyS')||K.has('ArrowDown'))dy++;
  if(dx||dy){const sp=620/M37.z*dt;M37.tcx+=dx*sp;M37.tcy+=dy*sp;m37Clamp()}
  if(K.has('KeyZ')||K.has('Equal')||K.has('NumpadAdd')){M37.tz*=Math.pow(2.2,dt);m37Clamp()}
  if(K.has('KeyX')||K.has('Minus')||K.has('NumpadSubtract')){M37.tz/=Math.pow(2.2,dt);m37Clamp()}}
 const a=1-Math.pow(.0008,dt);M37.cx+=(M37.tcx-M37.cx)*a;M37.cy+=(M37.tcy-M37.cy)*a;M37.z*=Math.pow(M37.tz/M37.z,a);
 if(!M37.world&&!M37.travel){const r=m37RegionAt(M37.cx,M37.cy);if(r!==M37.ch&&r>=0){M37.ch=r;m37Chrome()}}
 if(!m37.hidden)m37Draw();
}
// 打开地图时：游戏不再定格。玩家与怪物停住，但风、萤火、灯光照常在动。
{const old=frame;frame=function(t){
 if(M37.open&&(!playing||portraitPaused||won))map37Close(true);
 if(M37.open||M37.fade!==0||M37.going){const dt=Math.max(0,Math.min(.033,(t-last)/1000||.016));last=t;
  if(playing&&player){time+=dt*.8;try{draw();srOverlay21()}catch(e){}}
  try{m37Tick(dt)}catch(e){console.error(e)}
  requestAnimationFrame(frame);return}
 old(t);
}}

/* ---------------- 旅行（星门 / 货运列车）---------------- */
function m37TravelSetup(t){
 if(t.kind==='forest'){
  const opts=FOREST_GATES22.map(g=>({id:g.id,x:g.x,y:g.y,name:g.name,here:g.id===t.from,ok:srGateAwake22(g.id)}));
  const garden=typeof srGardenOption66==='function'?srGardenOption66(t.from):null;
  if(garden)opts.push({...garden,ok:true});
  const here=opts.findIndex(o=>o.here);M37.sel=opts.findIndex((o,i)=>o.ok&&!o.here);if(M37.sel<0)M37.sel=here;
  return {kind:'forest',ch:1,title:'林间星门 · 选择目的地',opts};
 }
 if(t.kind==='forge'){
  const ok=id=>{const n=forgeRooms460[id].name;if(!forge460.commission09&&/货运中转站|炉心回廊|余烬眺台/.test(n))return false;if(!forge460.wardenDown17&&/余烬眺台/.test(n))return false;return true};
  const here=forgeRoomAt460(player.x+14,player.y+player.h-4)?.id;
  const opts=forge460.lamps.map(id=>{const p=forgePoint460(id);return {id,x:p.x,y:p.y,name:forgeRooms460[id].name,here:id===here,ok:ok(id),note:'乘货运列车前往'}});
  M37.sel=opts.findIndex(o=>o.ok&&!o.here);if(M37.sel<0)M37.sel=0;
  return {kind:'forge',ch:2,title:'货运列车 · 选择站台',opts};
 }
 return null;
}
function m37Pick(dx,dy){
 const T=M37.travel;if(!T)return;const cur=T.opts[M37.sel]||T.opts[0];let best=-1,bs=1e18;
 T.opts.forEach((o,i)=>{if(i===M37.sel)return;const ax=(o.x-cur.x)*M37_REG[T.ch].s,ay=(o.y-cur.y)*M37_REG[T.ch].s;const along=dx?ax*dx:ay*dy,across=dx?Math.abs(ay):Math.abs(ax);if(along<=1)return;const sc=along+across*1.6;if(sc<bs){bs=sc;best=i}});
 if(best<0){const n=T.opts.length;best=(M37.sel+(dx>0||dy>0?1:-1)+n)%n}
 M37.sel=best;const o=T.opts[best];M37.tcx=m37X(T.ch,o.x);M37.tcy=m37Y(T.ch,o.y);m37Clamp();m37Chrome();m37Sfx('tick');
}
function m37Go(){
 const T=M37.travel;if(!T||M37.going)return;const o=T.opts[M37.sel];if(!o||o.here||!o.ok){try{G30S.deny()}catch(e){}return}
 M37.going=true;m37Sfx('go');
 const tv=m37.querySelector('.m37-travel');tv.querySelector('p').textContent=T.kind==='forest'?'星门开启……':'列车进站……';
 // 镜头先推向目的地，纸面淡去，露出正在聚光的角色
 M37.tz=Math.min(m37MaxZ(T.ch),M37.z*1.6);M37.tcx=m37X(T.ch,o.x);M37.tcy=m37Y(T.ch,o.y);
 setTimeout(()=>{map37Close();try{burst(player.x+player.w/2,player.y+player.h/2,'#bff7e4',22)}catch(e){}},420);
 if(T.kind==='forest'){
  setTimeout(()=>{m37Veil.className='on'},700);
  setTimeout(()=>{try{if(o.garden)srGateTravel22(o.x,o.y,o.name);else{const g=FOREST_GATES22.find(x=>x.id===o.id);srGateTravel22(g.x,g.y,g.name)}}catch(e){console.error(e)}},980);
  setTimeout(()=>{m37Veil.className='';M37.going=false;try{burst(player.x+player.w/2,player.y+player.h/2,'#e9fff8',30)}catch(e){}},1080);
 }else if(T.kind==='forge'){
  setTimeout(()=>{M37.going=false;try{forgeStartRide12(o.id)}catch(e){console.error(e)}},620);
 }
}

/* ---------------- 输入 ---------------- */
m37.addEventListener('click',e=>{
 const go=e.target.closest('[data-folio-go]');
 if(go){map37Close(true);if(go.dataset.folioGo==='bag')openBag459();else if(go.dataset.folioGo==='forge')growthOpen30();return}
 const b=e.target.closest('[data-m37]');if(!b)return;const a=b.dataset.m37;
 if(a==='close'||a==='stay')map37Close();else if(a==='go')m37Go();else if(a==='world')m37SetWorld(!M37.world);
 else if(a==='center'){M37.ch=level;M37.world=false;m37Focus(level,player.x+player.w/2,player.y+player.h/2,Math.max(M37.tz,m37RegionZ(level)));m37Chrome()}
 else if(a==='in'){M37.tz*=1.45;m37Clamp()}else if(a==='out'){M37.tz/=1.45;m37Clamp()}
 else if(a==='journal'&&level<=2)m37Journal();
});
function m37Journal(){if(level>2)return;map37Close(true);M37.bypass=true;try{if(level===0)moonSetJournal(true);else if(level===1)forestOpenJournal();else if(level===2)forgeShowMap460(true)}catch(e){}M37.bypass=false}
UIManager.game(e=>{
 if(M37.going)return true;
 if((e.code==='KeyM'||e.code==='Tab')&&playing&&level<=4&&!tutorialOpen455&&!window.stardustSettingsPaused&&!portraitPaused){
  if(!e.repeat&&performance.now()-M37.openedAt>=250)map37Open();
  return true;
 }
},30);
UIManager.register('map37',{
 visible:()=>M37.open,back:()=>map37Close(),
 onKey(e){mapKey37(e);return true}
});
function mapKey37(e){
 const c=e.code,T=M37.travel,act=document.activeElement;
 const inTop=!!(!T&&act?.closest?.('.sr69-folio-head'));
 if(inTop){
  if(['Escape','Backspace'].includes(c)){if(!e.repeat)map37Close();return}
  if(['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(c)){
   const btns=[...m37.querySelectorAll('.sr69-folio-head button')];
   const i=btns.indexOf(act);
   btns[(i+(['KeyA','ArrowLeft'].includes(c)?-1:1)+btns.length)%btns.length]?.focus();
   m37Sfx('tick');return;
  }
  if(['KeyK','KeyJ','Enter','Space'].includes(c)){act.click();return}
  if(['KeyS','ArrowDown'].includes(c)){
   m37.classList.remove('is-topbar-focus');
   m37.querySelector('.m37-tools button:not([hidden])')?.focus();
   m37Chrome();m37Sfx('tick');return;
  }
 }
 if(!T&&!M37.world&&['KeyQ','KeyB'].includes(c)){
  map37Close(true);if(c==='KeyQ')openBag459();else growthOpen30();return;
 }
 if(performance.now()-M37.openedAt<180&&['KeyM','Tab'].includes(c))return;
 if(c==='KeyM'){if(!e.repeat)map37Close();return}
 if(['Escape','Backspace'].includes(c)){
  if(e.repeat)return;
  if(!T&&!M37.fromJournal){
   // 第一下 Esc 从地图画布退回顶栏手账切换栏，再按一次 Esc 关闭手账
   M37.keys.clear();
   m37.classList.add('is-topbar-focus');
   (m37.querySelector('.sr69-folio-head [aria-current="page"]')||m37.querySelector('.sr69-folio-head button'))?.focus();
   m37Chrome();m37Sfx('tick');return;
  }
  map37Close();return;
 }
 if(T){
  if(e.repeat&&!['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(c))return;
  if(c==='KeyA'||c==='ArrowLeft')m37Pick(-1,0);else if(c==='KeyD'||c==='ArrowRight')m37Pick(1,0);
  else if(c==='KeyW'||c==='ArrowUp')m37Pick(0,-1);else if(c==='KeyS'||c==='ArrowDown')m37Pick(0,1);
  else if(['KeyJ','KeyK','KeyR','Enter','Space'].includes(c))m37Go();
  return}
 if(c==='Tab'){if(!e.repeat)m37SetWorld(!M37.world);return}
 if(c==='KeyC'){M37.ch=level;M37.world=false;m37Focus(level,player.x+player.w/2,player.y+player.h/2,Math.max(M37.tz,m37RegionZ(level)));m37Chrome();return}
 if(c==='KeyN'&&!e.repeat&&level<=2){m37Journal();return}
 if(M37.world&&['KeyJ','KeyK','Enter','Space'].includes(c)){const r=M37.hoverRegion>=0?M37.hoverRegion:m37RegionAt(M37.cx,M37.cy);if(r>=0){M37.ch=r;m37SetWorld(false)}return}
 if(M37.world&&['KeyA','KeyD','ArrowLeft','ArrowRight','KeyQ','KeyE'].includes(c)&&!e.repeat){const order=[0,1,3,4,2];let i=order.indexOf(M37.hoverRegion);i=(i+(['KeyA','ArrowLeft','KeyQ'].includes(c)?-1:1)+order.length)%order.length;M37.hoverRegion=order[i];const R=M37_REG[order[i]];M37.tcx=(R.mx0+R.mx1)/2;M37.tcy=(R.my0+R.my1)/2;m37Sfx('tick');return}
 M37.keys.add(c);
}
addEventListener('keyup',e=>{M37.keys.delete(e.code)},true);
addEventListener('blur',()=>M37.keys.clear());
function m37Local(e){const r=m37cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
m37cv.addEventListener('wheel',e=>{if(!M37.open)return;e.preventDefault();const f=Math.pow(1.0018,-e.deltaY),S=m37W/2,T=m37H/2,pt=m37Local(e);
 const mx=(pt.x-S)/M37.z+M37.cx,my=(pt.y-T)/M37.z+M37.cy;M37.tz=Math.max(m37MinZ(),Math.min(m37MaxZ(M37.ch),M37.tz*f));
 M37.tcx=mx-(pt.x-S)/M37.tz;M37.tcy=my-(pt.y-T)/M37.tz;m37Clamp()},{passive:false});
m37cv.addEventListener('pointerdown',e=>{if(!M37.open)return;if(m37.classList.contains('is-topbar-focus')){m37.classList.remove('is-topbar-focus');m37Chrome()}m37cv.setPointerCapture(e.pointerId);const pt=m37Local(e);M37.ptr.set(e.pointerId,{x:pt.x,y:pt.y,x0:pt.x,y0:pt.y,t:performance.now()});
 if(M37.ptr.size===2){const [a,b]=[...M37.ptr.values()];M37.pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:M37.tz}}});
m37cv.addEventListener('pointermove',e=>{
 const pt=m37Local(e);
 if(M37.world&&M37.ptr.size===0){const mx=(pt.x-m37W/2)/M37.z+M37.cx,my=(pt.y-m37H/2)/M37.z+M37.cy;let h=-1;for(const k in M37_REG){const R=M37_REG[k];if(mx>R.mx0-200&&mx<R.mx1+200&&my>R.my0-300&&my<R.my1+200)h=+k}M37.hoverRegion=h}
 const p=M37.ptr.get(e.pointerId);if(!p)return;const dx=pt.x-p.x,dy=pt.y-p.y;p.x=pt.x;p.y=pt.y;
 if(M37.ptr.size===2&&M37.pinch){const [a,b]=[...M37.ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);M37.tz=Math.max(m37MinZ(),Math.min(m37MaxZ(M37.ch),M37.pinch.z*d/M37.pinch.d));M37.z=M37.tz;return}
 if(!M37.travel||true){M37.tcx-=dx/M37.z;M37.tcy-=dy/M37.z;M37.cx=M37.tcx;M37.cy=M37.tcy;m37Clamp()}});
const m37Up=e=>{const p=M37.ptr.get(e.pointerId);M37.ptr.delete(e.pointerId);if(M37.ptr.size<2)M37.pinch=null;if(!p||!M37.open)return;
 const pt=m37Local(e),moved=Math.hypot(pt.x-p.x0,pt.y-p.y0);if(moved>6)return;
 const mx=(pt.x-m37W/2)/M37.z+M37.cx,my=(pt.y-m37H/2)/M37.z+M37.cy;
 if(M37.travel){const T=M37.travel;let best=-1,bd=30;T.opts.forEach((o,i)=>{const d=Math.hypot((m37X(T.ch,o.x)-mx)*M37.z,(m37Y(T.ch,o.y-50)-my)*M37.z);if(d<bd){bd=d;best=i}});
  if(best>=0){if(best===M37.sel)m37Go();else{M37.sel=best;m37Chrome();m37Sfx('tick')}}return}
 if(M37.world){const r=m37RegionAt(mx,my);if(r>=0){M37.ch=r;m37SetWorld(false)}}};
m37cv.addEventListener('pointerup',m37Up);m37cv.addEventListener('pointercancel',e=>{M37.ptr.delete(e.pointerId);M37.pinch=null});
addEventListener('resize',()=>{if(!m37.hidden){m37Resize();m37Clamp()}});

/* ---------------- 接管原来的地图入口 ---------------- */
// Esc 会先被「关闭教程」那一层接走（地图打开时借用了 tutorialOpen455），这里让它关地图
{const o=closeLesson455;closeLesson455=function(){if(M37.open){map37Close();return}return o.apply(this,arguments)}}
{const o=moonSetJournal;moonSetJournal=function(open){if(open&&!M37.bypass){map37Open();return}return o.apply(this,arguments)}}
{const o=forestOpenJournal;forestOpenJournal=function(){if(!M37.bypass){map37Open();return}return o.apply(this,arguments)}}
{const o=forgeShowMap460;forgeShowMap460=function(open,travel){if(open&&!M37.bypass){if(travel){map37Open({travel:{kind:'forge'}})}else map37Open();return}return o.apply(this,arguments)}}
{const o=srGateUse22;srGateUse22=function(gate){if(!srGateAwake22(gate.id))return o(gate);map37Open({travel:{kind:'forest',from:gate.id}})}}
{const b=document.getElementById('mobileMap05');if(b)b.addEventListener('click',e=>{if(level===3||level===4){e.stopImmediatePropagation();map37Open()}},true)}

{const st=document.createElement('style');st.id='map37css';st.textContent=`
#map37{position:fixed;inset:0;z-index:88;--m37a:0;background:rgba(4,12,16,calc(var(--m37a)*.42));-webkit-backdrop-filter:blur(calc(var(--m37a)*3px)) saturate(.85);backdrop-filter:blur(calc(var(--m37a)*3px)) saturate(.85);font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif;color:#3a2a1a;touch-action:none;user-select:none}
#map37[hidden]{display:none}
#map37 .m37-canvas{position:absolute;inset:0;cursor:grab}
#map37 .m37-canvas:active{cursor:grabbing}
#map37 .m37-cart{position:absolute;left:calc(3vmin + 42px);top:calc(3vmin + 34px);opacity:var(--m37a);pointer-events:none;text-align:left}
#map37 .m37-cart small{display:block;font-size:11px;letter-spacing:4px;color:#7a5a30}
#map37 .m37-cart h2{margin:4px 0 2px;font:500 28px/1.2 "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC","SimSun",serif;letter-spacing:6px;color:#2e1d0c}
#map37 .m37-cart p{margin:0;font-size:12px;color:#6a5032;letter-spacing:1px}
#map37 .m37-keys{position:absolute;left:50%;bottom:calc(3vmin + 30px);transform:translateX(-50%);opacity:calc(var(--m37a)*.85);font-size:12px;color:#5a4128;white-space:nowrap;pointer-events:none}
#map37 kbd{display:inline-block;min-width:16px;padding:0 4px;margin:0 2px;border:1px solid #8a6a40aa;border-radius:4px;font:600 11px/17px system-ui;color:#4a3218;background:#efe2c1aa;text-align:center}
#map37 .m37-tools{position:absolute;right:calc(3vmin + 34px);top:calc(3vmin + 30px);display:flex;gap:6px;opacity:var(--m37a)}
#map37 .m37-tools button,#map37 .m37-travel button{font:600 12px system-ui,"PingFang SC","Microsoft YaHei",sans-serif;color:#3a2610;background:#e9dbb8;border:1px solid #8a6a40aa;border-radius:6px;padding:6px 10px;cursor:pointer;box-shadow:0 1px 0 #fff6 inset}
#map37 .m37-tools button:hover,#map37 .m37-tools button:focus-visible,#map37 .m37-travel button:hover,#map37 .m37-travel button:focus-visible{background:#f3e7c8;border-color:#a8771f;outline:none}
#map37 .m37-tools button[hidden]{display:none}
#map37.travel .m37-tools [data-m37="world"],#map37.travel .m37-tools [data-m37="center"]{display:none}
#map37 .m37-travel{position:absolute;left:50%;bottom:calc(3vmin + 58px);transform:translateX(-50%);min-width:280px;text-align:center;padding:12px 26px 14px;background:linear-gradient(#efe3c4,#e4d3aa);border:1px solid #8a6a40;border-radius:3px;box-shadow:0 0 0 4px #e4d3aa,0 0 0 5px #8a6a4066,0 14px 30px -14px #2a1a0a;opacity:var(--m37a)}
#map37 .m37-travel[hidden]{display:none}
#map37 .m37-travel small{display:block;font-size:11px;letter-spacing:3px;color:#7a5a30}
#map37 .m37-travel h3{margin:4px 0 2px;font:500 22px/1.3 "Songti SC","STSong","Noto Serif CJK SC","SimSun",serif;letter-spacing:5px;color:#2e1d0c}
#map37 .m37-travel p{margin:0 0 10px;font-size:12px;color:#6a5032}
#map37 .m37-travel-btns{display:flex;gap:8px;justify-content:center}
#map37 .m37-travel button[data-m37="go"]{background:#3c5a52;color:#f4ecd6;border-color:#2a403a}
#map37 .m37-travel button[data-m37="go"]:disabled{opacity:.45;cursor:default}
#veil37{position:fixed;inset:0;z-index:87;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 55%,#f4fffb,#bff2e6 45%,#7fd3c6);transition:opacity .28s ease}
#veil37.on{opacity:.92;transition:opacity .26s ease}
body.map37-open .hud,body.map37-open #g30hud{visibility:hidden!important}
body.map37-open #side37,body.map37-open #area37,body.map37-open #menu37,body.map37-open #prompts20,body.map37-open #srToast21{opacity:0!important;transition:opacity .2s}
@media (max-width:760px),(max-height:460px){#map37 .m37-cart h2{font-size:20px}#map37 .m37-tools{top:auto;bottom:calc(3vmin + 26px);right:50%;transform:translateX(50%)}#map37 .m37-keys{display:none}#map37 .m37-travel{bottom:calc(3vmin + 70px)}#map37 .m37-tools button{padding:6px 8px}}
body.mobile-ui05 #map37 .m37-tools kbd,body.touch37 #map37 .m37-tools kbd{display:none}
@media (prefers-reduced-motion:reduce){#veil37{transition:none}}
`;document.head.appendChild(st)}
