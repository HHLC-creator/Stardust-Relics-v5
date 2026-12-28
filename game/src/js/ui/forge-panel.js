/* ---------------- 星针与生命面板（B） ---------------- */
const g30Panel=document.createElement('div');g30Panel.id='growth30';g30Panel.className='hide';g30Panel.setAttribute('role','dialog');g30Panel.setAttribute('aria-modal','true');g30Panel.setAttribute('aria-labelledby','g30title');
g30Panel.innerHTML='<article class="g30folio sr69-folio"><header class="sr69-folio-head"><div><small>STARDUST · 星屑遗迹</small><h2 id="g30title">星针锻造</h2></div><nav class="sr64-folio-switch" aria-label="手账切换"><button type="button" data-folio-go="bag">星纹行囊<kbd>Q</kbd></button><button type="button" aria-current="page">星针锻造<kbd>B</kbd></button><button type="button" data-folio-go="map">羊皮地图<kbd>M</kbd></button></nav><button id="g30close" class="sr69-folio-close" type="button">返回 <kbd>Esc</kbd></button></header>'
 +'<div class="g30body"><section class="g30forge"><h3>星针 · 锻造</h3><canvas id="g30needleCv" width="1120" height="300"></canvas><div class="g30title"><b id="g30roman"></b><span id="g30name"></span></div><div class="g30pips" id="g30pips"></div><p class="g30lore" id="g30lore"></p><dl class="g30stats" id="g30stats"></dl><div class="g30cost" id="g30cost"></div><button id="g30forge" type="button"><span>按住锻造</span></button></section>'
 +'<section class="g30life"><h3>心之容器</h3><div class="g30hearts" id="g30hearts"></div><ul class="g30list" id="g30list"></ul><div class="g30cores" id="g30cores"></div></section></div>'
 +'<footer class="sr69-folio-foot"><span><kbd>W</kbd> 顶栏切页</span><span><kbd>K</kbd> 按住锻造</span><span><kbd>Q</kbd><kbd>B</kbd><kbd>M</kbd> 切换手账</span><span><kbd>Esc</kbd> 返回</span></footer></article>';
document.body.appendChild(g30Panel);
let g30Open=false,g30Focus=null,g30Anim=null,g30Hold=null;
const g30Cv=g30Panel.querySelector('#g30needleCv'),g30X=g30Cv.getContext('2d');
const NPAL30=[
 {blade:'#e6f7ff',edge:'#9ceaff',guard:'#8fb0c4',grip:'#2b5270',wrap:'#9ceaff',glow:'#9ceaff'},
 {blade:'#f1f5ff',edge:'#cfe0ff',guard:'#d7e4ff',grip:'#3b4f7b',wrap:'#e8efff',glow:'#cfe0ff'},
 {blade:'#eef8ea',edge:'#bfe6a0',guard:'#9fd47a',grip:'#6b5236',wrap:'#bfe6a0',glow:'#c9f0a8'},
 {blade:'#e8dfd8',edge:'#ffb56b',guard:'#b0703f',grip:'#3a2a24',wrap:'#ffb56b',glow:'#ffb56b'},
 {blade:'#fff8e8',edge:'#ffe0a0',guard:'#e8c46a',grip:'#5a4630',wrap:'#ffe9b8',glow:'#ffe0a0'}];
function g30DrawNeedle(lv,heat=0,sweep=-1,sparks=[]){
 const c=g30X,W2=g30Cv.width,H2=g30Cv.height,P=NPAL30[lv-1];c.clearRect(0,0,W2,H2);
 c.save();c.translate(W2*.5,H2*.52);
 const gl=c.createRadialGradient(0,0,10,0,0,W2*.45);gl.addColorStop(0,P.glow+(heat>0?'55':'22'));gl.addColorStop(1,P.glow+'00');c.fillStyle=gl;c.fillRect(-W2/2,-H2/2,W2,H2);
 // 砧台的淡影
 c.fillStyle='#00000040';c.beginPath();c.ellipse(20,92,360,12,0,0,7);c.fill();
 const L=-420,R=430,y=0;
 // 刃
 const bl=c.createLinearGradient(0,-12,0,12);bl.addColorStop(0,'#ffffff');bl.addColorStop(.45,P.blade);bl.addColorStop(1,P.edge);
 c.fillStyle=bl;c.beginPath();c.moveTo(-250,-9);c.lineTo(R-40,-3);c.lineTo(R,0);c.lineTo(R-40,3);c.lineTo(-250,9);c.closePath();c.fill();
 c.strokeStyle=P.edge;c.lineWidth=1.5;c.beginPath();c.moveTo(-240,0);c.lineTo(R-30,0);c.stroke();
 if(lv===4){c.strokeStyle='#ffb56b';c.lineWidth=2.4;c.globalAlpha=.85;c.beginPath();c.moveTo(-230,0);c.lineTo(R-70,0);c.stroke();c.globalAlpha=1}
 if(heat>0){c.globalAlpha=heat;c.fillStyle='#fff3d6';c.beginPath();c.moveTo(-250,-9);c.lineTo(R-40,-3);c.lineTo(R,0);c.lineTo(R-40,3);c.lineTo(-250,9);c.closePath();c.fill();c.globalAlpha=1}
 if(sweep>=0){const sx=-250+(R+250)*sweep;const sg=c.createLinearGradient(sx-60,0,sx+20,0);sg.addColorStop(0,'#ffffff00');sg.addColorStop(.7,'#ffffffcc');sg.addColorStop(1,'#ffffff00');c.fillStyle=sg;c.beginPath();c.moveTo(-250,-10);c.lineTo(R-40,-4);c.lineTo(R,0);c.lineTo(R-40,4);c.lineTo(-250,10);c.closePath();c.fill()}
 // 护手
 c.fillStyle=P.guard;
 if(lv===2){c.beginPath();c.moveTo(-262,-30);c.quadraticCurveTo(-238,0,-262,30);c.quadraticCurveTo(-248,0,-262,-30);c.fill();c.beginPath();c.arc(-258,0,6,0,7);c.fill()}
 else if(lv===3){for(const s of [-1,1]){c.beginPath();c.moveTo(-256,0);c.quadraticCurveTo(-246,s*20,-232,s*30);c.quadraticCurveTo(-252,s*24,-262,s*4);c.closePath();c.fill()}}
 else if(lv===5){c.beginPath();c.moveTo(-266,-24);c.lineTo(-248,-8);c.lineTo(-248,8);c.lineTo(-266,24);c.lineTo(-258,0);c.closePath();c.fill()}
 else{c.fillRect(-262,-22,12,44)}
 // 柄
 c.fillStyle=P.grip;c.fillRect(L+40,-7,-262-(L+40),14);
 c.strokeStyle=P.wrap;c.lineWidth=2;for(let x=L+48;x<-268;x+=12){c.beginPath();c.moveTo(x,-7);c.lineTo(x+7,7);c.stroke()}
 // 柄尾星
 c.save();c.translate(L+34,0);c.rotate(Math.PI/4);c.fillStyle=P.guard;c.fillRect(-8,-8,16,16);c.restore();c.fillStyle='#ffffff';c.beginPath();c.arc(L+34,0,3,0,7);c.fill();
 if(lv===5){c.strokeStyle='#e8c46a';c.lineWidth=1.5;c.beginPath();c.moveTo(L+34,8);c.quadraticCurveTo(L+30,30,L+40,44);c.stroke();c.fillStyle='#ffe0a0';c.beginPath();c.arc(L+40,50,7,0,7);c.fill()}
 for(const s of sparks){c.globalAlpha=Math.max(0,s.life/s.max);c.strokeStyle=s.col;c.lineWidth=2;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*.02,s.y-s.vy*.02);c.stroke()}
 c.globalAlpha=1;c.restore();
}
function g30Stats(lv){const k=growthNeedleK30(lv),f=k*2.5;return [k,f]}
function g30Render(){
 const lv=G30.needle,N=NEEDLE30[lv-1],next=NEEDLE30[lv],exp=growthExpected30();
 g30Panel.querySelector('#g30roman').textContent=N.roman;g30Panel.querySelector('#g30name').textContent=N.name;
 g30Panel.querySelector('#g30pips').innerHTML=NEEDLE30.map(n=>'<i class="'+(n.lv<=lv?'on':'')+'"></i>').join('');
 g30Panel.querySelector('#g30lore').textContent=N.line;
 const [k,f]=g30Stats(lv),fmt=v=>Math.round(v*10);
 let rows='<dt>本章推荐</dt><dd>星针 '+NEEDLE30[exp-1].roman+(lv<exp?' <em class="low">低于推荐 · 敌人会更耐打</em>':lv>exp?' <em>高于推荐</em>':'')+'</dd>';
 rows+='<dt>每击伤害</dt><dd>'+fmt(k)+(next?' <em>→ '+fmt(g30Stats(lv+1)[0])+'</em>':'')+'</dd>';
 rows+='<dt>蓄力斩</dt><dd>'+fmt(f)+(next?' <em>→ '+fmt(g30Stats(lv+1)[1])+'</em>':'')+'　<small style="color:#a9b6b0">（按住攻击蓄满后松开 · 不耗星能）</small></dd>';
 rows+='<dt>凝息</dt><dd>点击星能旁的「凝息」站定 0.9 秒，消耗 4 格恢复 2 心。移动或受击会中断。</dd>';
 g30Panel.querySelector('#g30stats').innerHTML=rows;
 const cost=g30Panel.querySelector('#g30cost'),btn=g30Panel.querySelector('#g30forge');
 if(!next){cost.innerHTML='<span class="ok">星针已经锻到最高</span>';btn.disabled=false;btn.setAttribute('aria-disabled','true');btn.querySelector('span').textContent='已是最高等级'}
 else{const dustOk=G30.stardust>=next.cost,cdustOk=G30.cores.includes(next.core);
  cost.innerHTML='<span class="'+(dustOk?'ok':'no')+'"><i style="background:linear-gradient(135deg,#fff3cf,#e9b85c 55%,#9a6b2a)"></i>✦ 星屑 '+G30.stardust+' / '+next.cost+'</span>'
   +'<span class="'+(cdustOk?'ok':'no')+'"><i style="background:'+CORES30[next.core].color+'"></i>锻材 · '+CORES30[next.core].name+(cdustOk?'':' <small>（'+CORES30[next.core].from+'）</small>')+'</span>';
  btn.disabled=false;btn.setAttribute('aria-disabled',String(!(dustOk&&cdustOk)));btn.querySelector('span').textContent=dustOk&&cdustOk?'按住锻造 → '+next.roman+' '+next.name:'还缺 '+[!dustOk&&(next.cost-G30.stardust)+' 星屑',!cdustOk&&CORES30[next.core].name+' ×1'].filter(Boolean).join(' · ')}
 const m=growthMaxHp30(),q=G30.shards.length%4;
 g30Panel.querySelector('#g30hearts').innerHTML='<svg viewBox="0 0 24 22">'+G30_QSVG(q).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg><p><b>'+m+'</b> 颗心<br>心之碎片 '+q+' / 4 · 共找到 '+G30.shards.length+' / '+SHARDS30.length+'</p>';
 g30Panel.querySelector('#g30list').innerHTML=SHARDS30.map(s=>{const got=g30Has(s.id);return '<li class="'+(got?'got':'')+'"><span class="dot"></span><span>'+CH30[s.ch]+'</span><span>'+(got?'已找到':s.hint)+'</span></li>'}).join('');
 g30Panel.querySelector('#g30cores').innerHTML=CORES30.map((c,i)=>'<span class="'+(G30.cores.includes(i)?'own':'')+'" style="'+(G30.cores.includes(i)?'border-color:'+c.color+'88':'')+'">'+c.name+'</span>').join('');
 if(!g30Anim)g30DrawNeedle(lv);
}
function growthOpen30(){if(!playing||tutorialOpen455||portraitPaused||window.stardustSettingsPaused||g30Open)return;g30Focus=document.activeElement;g30Open=true;tutorialOpen455=true;resetButtons();g30Render();g30Panel.classList.remove('hide');G30S.open();g30Btn.focus()}
function growthClose30(){if(!g30Open||g30Anim)return;g30HoldEnd(false);g30Open=false;tutorialOpen455=false;g30Panel.classList.add('hide');resetButtons();g30Focus?.focus?.()}
g30Panel.querySelector('#g30close').onclick=growthClose30;
g30Panel.querySelector('[data-folio-go="bag"]').onclick=()=>{growthClose30();if(typeof openBag459==='function')openBag459()};
g30Panel.querySelector('[data-folio-go="map"]').onclick=()=>{growthClose30();if(typeof map37Open==='function')map37Open()};
function g30HoldStart(){const b=g30Panel.querySelector('#g30forge');if(g30Anim||g30Hold)return;if(b.getAttribute('aria-disabled')==='true'){G30S.deny();b.classList.remove('g30shake');void b.offsetWidth;b.classList.add('g30shake');return}
 const snd=G30S.charge(),t0=performance.now();g30Hold={snd,raf:0};const step=()=>{const k=Math.min(1,(performance.now()-t0)/650);b.style.setProperty('--p',k);if(k>=1){g30HoldEnd(true);return}g30Hold.raf=requestAnimationFrame(step)};g30Hold.raf=requestAnimationFrame(step)}
function g30HoldEnd(done){if(!g30Hold)return;cancelAnimationFrame(g30Hold.raf);g30Hold.snd?.stop();g30Hold=null;const b=g30Panel.querySelector('#g30forge');b.style.setProperty('--p',0);if(done)g30Forge()}
function g30Forge(){
 const next=NEEDLE30[G30.needle];if(!next||G30.stardust<next.cost||!G30.cores.includes(next.core))return;
 const from=G30.needle;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const art=g30Panel.querySelector('.g30forge');let sparks=[],t0=performance.now(),hits=0,last=t0;
 g30Anim=true;g30Panel.querySelector('#g30forge').disabled=true;
 const strikes=[.25,.75,1.25],END=2.35;
 const frame=()=>{const now=performance.now(),t=(now-t0)/1000,dt=(now-last)/1000;last=now;
  while(hits<3&&t>=strikes[hits]){G30S.clink(hits);art.classList.remove('g30shake');void art.offsetWidth;art.classList.add('g30shake');
   const sx=-40+hits*70;for(let i=0;i<18;i++){const a=-Math.PI/2+(Math.random()-.5)*2.6,v=260+Math.random()*420;sparks.push({x:sx,y:-6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.45+Math.random()*.3,max:.75,col:Math.random()<.5?'#ffe7b0':'#ffffff'})}hits++}
  for(const s of sparks){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=900*dt;s.life-=dt}sparks=sparks.filter(s=>s.life>0);
  const heat=t<1.5?Math.min(.55,(hits/3)*.5+.05*Math.sin(t*30)):Math.max(0,.55-(t-1.5)*1.2);
  const lvShow=t<1.62?from:from+1;
  if(!reduce||t>1.5)g30DrawNeedle(lvShow,heat,t>1.62&&t<2.2?(t-1.62)/.58:-1,sparks);
  if(t>=1.62&&G30.needle===from){G30.needle=from+1;g30ChangeDust(-next.cost);G30S.forged();g30Render();g30Panel.querySelector('#g30forge').disabled=true}
  if(t<END)requestAnimationFrame(frame);else{g30Anim=null;g30Render();srToast21('星针锻造完成 · '+NEEDLE30[G30.needle-1].roman+' '+NEEDLE30[G30.needle-1].name,2600);(g30Panel.querySelector('#g30forge').disabled?g30Panel.querySelector('#g30close'):g30Panel.querySelector('#g30forge')).focus()}};
 requestAnimationFrame(frame);
}
const g30Btn=g30Panel.querySelector('#g30forge');
g30Btn.addEventListener('pointerdown',e=>{e.preventDefault();g30HoldStart()});['pointerup','pointerleave','pointercancel'].forEach(k=>g30Btn.addEventListener(k,()=>g30HoldEnd(false)));
UIManager.register('growth30',{
 initial:()=>g30Btn,
 back:()=>growthClose30(),
 onKey(e){
  const act=document.activeElement,dir=UIManager.directions[e.code];
  if(act?.closest?.('.sr69-folio-head')){
   const headBtns=[...g30Panel.querySelectorAll('.sr69-folio-head button')];
   if(dir==='left'||dir==='right'){
    const i=headBtns.indexOf(act);
    headBtns[(i+(dir==='left'?-1:1)+headBtns.length)%headBtns.length]?.focus();
    return true;
   }
   if(dir==='down'&&!g30Btn.disabled){g30Btn.focus();return true}
   if(UIManager.confirm(e.code)){act.click();return true}
  }
  if(dir==='up'&&act===g30Btn){
   (g30Panel.querySelector('.sr69-folio-head [aria-current="page"]')||g30Panel.querySelector('.sr69-folio-head button'))?.focus();
   return true;
  }
  if(UIManager.confirm(e.code)&&act===g30Btn){
   g30HoldStart();return true;
  }
  if(['KeyB','KeyQ','KeyM'].includes(e.code)){
   if(g30Anim||e.code==='KeyM'&&level>4)return true;
   growthClose30();
   if(e.code==='KeyQ')openBag459();
   if(e.code==='KeyM')map37Open();
   return true;
  }
 }
});
UIManager.game(e=>{
 if(e.code==='KeyB'&&playing&&!portraitPaused&&!window.stardustSettingsPaused&&!tutorialOpen455){
  if(!e.repeat)growthOpen30();
  return true;
 }
});
g30Btn.addEventListener('blur',()=>g30HoldEnd(false));
addEventListener('blur',()=>g30HoldEnd(false));
addEventListener('keyup',e=>{if(g30Open&&UIManager.confirm(e.code))g30HoldEnd(false)},true);
if(typeof dock455!=='undefined'){const b=document.createElement('button');b.type='button';b.textContent='星针 / 生命';b.onclick=growthOpen30;dock455.appendChild(b)}

{const cl=closeLesson455;closeLesson455=function(){if(g30Open){growthClose30();return}return cl.apply(this,arguments)}}

