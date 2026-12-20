// ===== 预览28 · 第三章泄压竖井重做（参考丝之歌远野熔岩逃脱的节奏）=====
// 去掉三条几乎封死整层的长隔板，改成一口敞开的竖井，分四段：
//  底舱：熔渣浮台，踩上去会塌、过一会儿再浮起来（左右两条路）
//  中段：熔渣泡，空中下劈它弹得更高，连着踩能一路弹上去；不会下劈的走左侧台阶
//  上段：白色蒸汽喷口，喷发时站进去被托上去；头顶会掉熔渣块，先看到亮线再落下
//  顶部：检修台拉连杆，冲破薄栅（不变）
// 熔渣上涨带「追赶」：离你太远就涨得快，贴得太近会稍慢——不能慢慢磨，也不会一失误就结束。
// 掉进熔渣：扣一颗心并被烫得弹起来，熔渣顿一下；最后一颗心时才算失败。
shaftBaffles19.length=0;
shaftDecks19.length=0;
shaftDecks19.push(
 // 底舱 · 熔渣浮台（t = 会塌）
 [9560,2070,170,'t'],[9800,1975,170,'t'],[10060,1885,180,'t'],[10320,1790,200,'t'],
 [9300,1975,150,'t'],[9420,1870,150,'t'],[9280,1770,160,'t'],
 [9560,1680,300],[10080,1690,170],
 // 中段 · 慢路台阶（左）
 [9300,1580,160],[9460,1480,150],[9290,1385,160],[9450,1290,170],
 // 中段 · 泡泡路出口（右）
 [10330,1290,200],[10100,1225,170],
 // 上段 · 中央平台与喷口
 [9640,1170,320],[9420,1060,150],[10120,1060,150],
 [9460,930,190],[10040,900,210],
 [9280,820,170],[9440,720,170],[9280,620,170],[9440,520,150],
 [10280,600,200],[9900,560,220],[9700,490,170],
 // 顶部检修台（原样）
 [9390,420,291],[9600,281,270]
);
shaftTurrets19.length=0;
shaftTurrets19.push({x:10522,y:1560,phase:0},{x:9258,y:1000,phase:.8});
shaftJets19.length=0;
pressureShaft19.limit=80;

const SHAFT28={
 bubbles:[[9990,1590],[10150,1490],[10310,1385],[9640,1530]],
 vents:[{x:9800,y:1170,h:430,phase:0},{x:10150,y:900,h:390,phase:1.5}],
 VCYCLE:3.3,VWARN:.7,VFIRE:1.5
};
function shaft28VentPhase(run,v){const t=((run.clock+v.phase)%SHAFT28.VCYCLE+SHAFT28.VCYCLE)%SHAFT28.VCYCLE;return t<SHAFT28.VWARN?'warning':t<SHAFT28.VWARN+SHAFT28.VFIRE?'fire':'off'}

{const tiles=shaftTiles19;shaftTiles19=function(){
 const T=tiles().filter(b=>!b.shaftLift19);
 for(const b of T)if(b.shaftDeck19){const d=shaftDecks19.find(([x,y])=>x===b.x&&y===b.y);if(d&&d[3]==='t'){b.temp28={st:'idle',t:0}}}
 return T}}

function shaft28Init(run){
 if(run.s28)return run.s28;
 return run.s28={bubbles:SHAFT28.bubbles.map(([x,y],i)=>({x,y,i,cd:0})),drops:[],nextDrop:0,hold:0,tipB:false,tipV:false,tipT:false};
}
function shaft28Temp(run,dt){
 const p=player,feet=p.y+p.h,cx=p.x+p.w/2;
 for(const b of platforms){const T=b.temp28;if(!T)continue;
  if(T.st==='idle'){if(!b.gone&&p.on&&Math.abs(feet-b.y)<4&&cx>b.x-4&&cx<b.x+b.w+4){T.st='crack';T.t=.6;forgeSound06('latch',.05)}}
  else if(T.st==='crack'){T.t-=dt;if(T.t<=0){T.st='gone';T.t=2.3;b.gone=true;burst(b.x+b.w/2,b.y+8,'#f0a35e',16)}}
  else if(T.st==='gone'){T.t-=dt;if(T.t<=0&&b.y<run.lava-10){T.st='idle';b.gone=false;burst(b.x+b.w/2,b.y+6,'#ffd59a',10)}}
 }
}
function shaft28Pop(b){b.cd=1.6;burst(b.x,b.y,'#ffb46a',18);if(typeof hitRings!=='undefined')hitRings.push({x:b.x,y:b.y,life:.3,max:.3,r:18,color:'#ffd59a'});forgeSound06('latch',.06)}
function shaft28BobY(b,run){return b.y+Math.sin(run.clock*2.1+b.i*1.7)*7}

// 下劈判定：熔渣泡
{const pt=pogoTick24;pogoTick24=function(dt){
 pt(dt);const run=forgeRun09;
 if(level!==2||run?.phase13!=='shaft19'||!run.s28||POGO24.t<=0||POGO24.done)return;
 const p=player,box=pogoBox24(p);
 for(const b of run.s28.bubbles){if(b.cd>0)continue;const y=shaft28BobY(b,run);if(y>run.lava-14)continue;
  if(b.x+24>box.x&&b.x-24<box.x+box.w&&y+24>box.y&&y-24<box.y+box.h){shaft28Pop(b);pogoBounce24(p,b.x,y);p.vy=-720;return}}
}}

{const prevTick=forgeTick09;forgeTick09=function(dt){
 const run=forgeRun09;
 if(run?.phase13!=='shaft19')return prevTick(dt);
 if(run.failed)return;
 const S=pressureShaft19,p=player,st=shaft28Init(run);
 run.clock+=dt;
 shaft28Temp(run,dt);
 for(const b of st.bubbles)if(b.cd>0)b.cd=Math.max(0,b.cd-dt);
 if(run.clock<S.warning)return;
 if(!run.surgeSound19){run.surgeSound19=true;forgeSound06('steam',.11)}
 let feet=p.y+p.h,center=p.x+p.w/2;
 // 熔渣上涨（带追赶）
 const gap=run.lava-feet,el=run.clock-S.warning;
 let v=Math.min(82,56+el*.7);
 if(gap>600)v*=2.7;else if(gap>400)v*=1.7;else if(gap<150)v*=.7;
 if(st.hold>0){st.hold-=dt;v*=.2}
 if(!(run.grilleOpen13&&center>=S.grille.x))run.lava-=v*dt;
 if(el>=S.limit)return forgeFail09('泄压超时 · 回总阀重新尝试');
 if(feet>=run.lava-3){
  if(p.hp<=1&&p.inv<=0)return forgeFail09('熔渣追上来了 · 浮台、熔渣泡和蒸汽都能把你送上去');
  if(p.inv<=0){hurt();forgeSay460('被熔渣烫了一下！快往上',2.2)}
  p.vy=-980;p.on=false;p.jumps=1;p.dashReady=true;st.hold=1.1;
  burst(center,run.lava,'#ffcf7a',22);shake=Math.max(shake,5);
 }
 // 第一次遇到时的提示
 feet=p.y+p.h;
 if(!st.tipB&&feet<1720){st.tipB=true;forgeSay460('熔渣泡：空中按 ↓ + 攻击下劈它，弹得更高 · 不会下劈就走左边台阶',4.6)}
 if(!st.tipV&&feet<1240){st.tipV=true;forgeSay460('白色蒸汽喷发时站进去，会被托上去',3.8)}
 // 蒸汽喷口：喷发时把人托起
 for(const vt of SHAFT28.vents){
  if(vt.y>run.lava||shaft28VentPhase(run,vt)!=='fire')continue;
  if(center>vt.x-36&&center<vt.x+36&&p.y+p.h>vt.y-vt.h&&p.y<vt.y+4){
   const top=vt.y-vt.h,k=Math.min(1,(p.y+p.h-top)/120);
   p.vy=Math.min(p.vy,-150-470*k);p.on=false;p.jumps=1;p.dashReady=true;
   if(Math.random()<dt*14)burst(center,p.y+p.h,'#f4fcff',2);
  }
 }
 // 头顶掉熔渣块
 if(feet<1260&&!run.grilleOpen13&&run.leverAt19===null){
  if(!st.tipT){st.tipT=true;st.nextDrop=run.clock+1.2}
  if(run.clock>=st.nextDrop){
   const x=Math.max(S.left+60,Math.min(S.right-60,center+(Math.random()*2-1)*170));
   st.drops.push({x,warn:.85,y:0,vy:0,on:false,life:2.6});st.nextDrop=run.clock+2.3+Math.random()*1.1;
  }
 }
 const camTop=forgeCamera460;
 st.drops=st.drops.filter(d=>{
  if(d.warn>0){d.warn-=dt;if(d.warn<=0){d.on=true;d.y=camTop-40;d.vy=420}return true}
  const oy=d.y;d.vy=Math.min(1100,d.vy+2200*dt);d.y+=d.vy*dt;d.life-=dt;
  for(const b of platforms){if(b.gone||!(b.shaftDeck19||b.shaftWall19))continue;
   if(oy<b.y&&d.y>=b.y&&d.x>b.x&&d.x<b.x+b.w){burst(d.x,b.y,'#e9945a',12);return false}}
  if(overlap(p,{x:d.x-13,y:d.y-13,w:26,h:26})){
   if(p.hp<=1&&p.inv<=0){forgeFail09('被落下的熔渣砸中 · 看到亮线就躲开');return false}
   hurt();burst(d.x,d.y,'#ffb46a',16);return false}
  return d.y<run.lava&&d.life>0;
 });
 if(run.failed)return;
 shaftTurretsStep19(run);
 for(const e of enemies)if(e.alive&&e.shaftDrone19&&e.y>run.lava-8){e.alive=false;burst(e.x,e.y,'#ffb46a',18)}
 // 薄栅与出口（与原版一致）
 feet=p.y+p.h;center=p.x+p.w/2;
 const door=S.grille;
 if(run.leverAt19!==null&&!run.grilleOpen13&&p.dash>0&&p.face>0&&center<door.x&&
  overlap(p,{x:door.x-13,y:door.y,w:door.w+13,h:door.h})){
  run.grilleOpen13=true;platforms=platforms.filter(b=>!b.shaftGrille19);
  burst(door.x+12,door.y+92,'#ffc397',24);forgeSound06('latch',.1);
 }
 if(run.grilleOpen13&&p.on&&Math.abs(feet-S.exit.y)<4&&center>=S.exit.x){
  const seconds=run.clock-S.warning;
  if(!forge460.pressureBest132||seconds<forge460.pressureBest132)forge460.pressureBest132=seconds;
  shaftRestore19(run);forgePlace460(9420,S.floor);forgeFinish09();
  forgeSay460('检修梯送你回到总阀 · 冷却已接通，西门返回中央炉厅',7);
 }
}}

// 顶部提示
{const ui=forgeUi460;forgeUi460=function(){
 ui();const run=forgeRun09,S=pressureShaft19;
 if(run?.phase13!=='shaft19'||forgeStage09.hidden||run.clock<S.warning)return;
 const y=player.y+player.h;
 const goal=run.grilleOpen13?'进入检修梯':run.leverAt19!==null?'从薄栅左侧向右冲刺':
  y<640?'上方检修台 · 拉下连杆':y<1200?'踩蒸汽上升 · 小心头顶落渣':y<1700?'下劈熔渣泡弹上去 · 或走左侧台阶':'踩浮台往上 · 浮台会塌';
 const m=Math.max(0,Math.round((run.lava-y)/10));
 forgeStage09.textContent=goal+' · 熔渣在脚下 '+m+' 米';
}}

// 画面：浮台裂纹、熔渣泡、蒸汽喷口、落渣
drawSteamColumn19=function(){};
{const dp=drawPressure19;drawPressure19=function(visible){
 dp(visible);const run=forgeRun09;
 if(run?.phase13!=='shaft19'||!run.s28)return;const st=run.s28,S=pressureShaft19;
 g.save();
 for(const b of platforms){const T=b.temp28;if(!T||!visible(b.x,b.y-10,b.w,40))continue;
  if(T.st==='gone'){const k=1-T.t/2.3;g.globalAlpha=.25+.35*k;g.strokeStyle='#f0a35e';g.lineWidth=2;g.setLineDash([8,8]);g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4);g.setLineDash([]);g.globalAlpha=1;continue}
  g.fillStyle=T.st==='crack'?'#ffb46a':'#e48a4c';g.globalAlpha=T.st==='crack'?.55+.35*Math.sin(run.clock*40):.38;
  g.fillRect(b.x,b.y,b.w,4);g.globalAlpha=1;
  g.strokeStyle='#3a1f18';g.lineWidth=2;g.beginPath();
  for(let i=1;i<4;i++){const x=b.x+b.w*i/4+(i%2?-6:6);g.moveTo(x,b.y+3);g.lineTo(x+(i%2?9:-8),b.y+b.h-2)}g.stroke();
 }
 // 蒸汽喷口
 for(const vt of SHAFT28.vents){
  if(vt.y>run.lava+10||!visible(vt.x-60,vt.y-vt.h,120,vt.h+20))continue;
  forgePlate460(vt.x-26,vt.y-8,52,10,'#9fb9b2',3);forgePlate460(vt.x-14,vt.y-14,28,8,'#6f8c88',3);
  if(run.clock<S.warning)continue;
  const ph=shaft28VentPhase(run,vt),top=vt.y-vt.h;
  if(ph==='warning'){for(let i=0;i<4;i++){const f=(run.clock*2.4+i*.25)%1;g.globalAlpha=(1-f)*.6;g.fillStyle='#eef8f4';g.beginPath();g.arc(vt.x+Math.sin(i*2+run.clock*5)*10,vt.y-14-f*46,6+f*9,0,7);g.fill()}g.globalAlpha=1}
  else if(ph==='fire'){
   const gr=g.createLinearGradient(0,top,0,vt.y);gr.addColorStop(0,'#eaf6f200');gr.addColorStop(.25,'#e2f2ee66');gr.addColorStop(1,'#f4fcffaa');
   g.fillStyle=gr;g.fillRect(vt.x-34,top,68,vt.h);
   g.strokeStyle='#ffffff';g.lineCap='round';
   for(let i=0;i<7;i++){const f=(run.clock*1.6+i/7)%1,yy=vt.y-f*vt.h,xx=vt.x-20+i%4*13+Math.sin(run.clock*6+i)*5;
    g.globalAlpha=Math.sin(Math.PI*f)*.7;g.lineWidth=3;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx,yy-34);g.stroke()}
   g.globalAlpha=1;
  }
 }
 // 熔渣泡
 for(const b of st.bubbles){const y=shaft28BobY(b,run);if(y>run.lava-14||!visible(b.x-40,y-40,80,80))continue;
  if(b.cd>0){const k=1-b.cd/1.6;g.globalAlpha=.25+.4*k;g.fillStyle='#ffb46a';g.beginPath();g.arc(b.x,y,4+10*k,0,7);g.fill();g.globalAlpha=1;continue}
  const glow=g.createRadialGradient(b.x,y,2,b.x,y,40);glow.addColorStop(0,'#ffcf7a88');glow.addColorStop(1,'#ffcf7a00');g.fillStyle=glow;g.fillRect(b.x-40,y-40,80,80);
  g.fillStyle='#6b2f22';g.beginPath();g.arc(b.x,y,21,0,7);g.fill();
  g.fillStyle='#ef8a45';g.beginPath();g.arc(b.x,y,17,0,7);g.fill();
  g.fillStyle='#ffd59a';g.beginPath();g.arc(b.x-5,y-6,6,0,7);g.fill();
  g.strokeStyle='#3a1f18';g.lineWidth=2;g.beginPath();g.moveTo(b.x-12,y+4);g.lineTo(b.x-2,y+9);g.lineTo(b.x+9,y+2);g.stroke();
  if(b.i===0&&!st.usedB){g.fillStyle='#ffe7bf';g.font='bold 15px system-ui';g.textAlign='center';g.fillText('↓ 下劈',b.x,y-34-Math.abs(Math.sin(run.clock*4))*5)}
 }
 // 落渣：先亮线，后落下
 for(const d of st.drops){
  if(d.warn>0){const k=1-d.warn/.85;g.globalAlpha=.25+.55*k;g.strokeStyle='#ffb46a';g.lineWidth=2+3*k;g.setLineDash([10,10]);g.lineDashOffset=-run.clock*80;
   g.beginPath();g.moveTo(d.x,forgeCamera460);g.lineTo(d.x,forgeCamera460+H/scale);g.stroke();g.setLineDash([]);
   g.fillStyle='#ffd59a';g.beginPath();g.arc(d.x,forgeCamera460+14,5+5*k,0,7);g.fill();g.globalAlpha=1;continue}
  g.globalAlpha=.4;g.fillStyle='#ffb46a';g.fillRect(d.x-6,d.y-60,12,50);g.globalAlpha=1;
  g.fillStyle='#5a2a20';g.beginPath();g.arc(d.x,d.y,14,0,7);g.fill();g.fillStyle='#f39a55';g.beginPath();g.arc(d.x-3,d.y-3,8,0,7);g.fill();
 }
 g.restore();
}}
{const pb=pogoBounce24;pogoBounce24=function(p,x,y){pb(p,x,y);const run=forgeRun09;if(run?.s28)run.s28.usedB=true}}

// ===== 预览24 · 第一章怪物房「守望试炼」战斗曲 =====
// 原创：由《星屑遗迹》核心主题改编（D 小调 · 138 BPM · 约 63 秒无缝循环）。试炼开始时 1.2 秒交叉淡入，结束/失败后淡回原曲。
const arenaMusic24=new Audio('assets/audio/moon-trial.mp3');
arenaMusic24.loop=true;arenaMusic24.preload='none';arenaMusic24.setAttribute('playsinline','');bgms.push(arenaMusic24);forgeMusicGain14.set(arenaMusic24,.54);
{const ab24=activeBgm451;activeBgm451=function(){if(level===0&&typeof moonArena22!=='undefined'&&moonArena22.state==='fight'&&!moonDeath)return arenaMusic24;return ab24()}}
