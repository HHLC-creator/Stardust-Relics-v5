// ================= 预览23 · 章节衔接 =================
// 第一章 → 第二章「林缘古道」：打完守望者往东，月光古城渐变成松林古城（概念图2）。小游戏「萤火灯笼」：22 秒抓住 10 只萤火，
//   林间三盏路灯亮起，灯下掉出星屑。抓不满也能直接走，回到灯柱左边就能再挑战。
// 第二章 → 第三章「烬林山道」：读完归途碑文不再直接结束，山道往东通向熔城。小玩法「火种接力」：火种几秒就会熄，
//   一路点亮火盆续火，带着火赶到城门把信号灯点着，第二章才算走完。森林的青蓝在这段慢慢换成余烬的暗橙。
// ---------- 第一章：萤火灯笼 ----------
const FF_START23=6300,FF_LAMPS23=[6450,6800,7150],FF_STARS23=['6500:460','6780:395','7050:460'];
let ff23=null;
function ffInit23(){
 ff23={state:moonProgress.ff23?'won':'idle',t:0,n:0,flies:[],best:0};
 for(const s of collect)if(FF_STARS23.includes(s.x+':'+s.y)&&!s.got&&!moonProgress.ff23){s.realX23=s.x;s.x=-99999}
}
const moonInitMapBase23=moonInitMap;moonInitMap=function(){moonInitMapBase23();ffInit23()};
function ffTick23(dt){
 if(level!==0||!ff23)return;const p=player,cx=p.x+p.w/2,cy=p.y+p.h/2,bossDone=!boss||!boss.alive;
 if(ff23.state==='fail'&&cx<FF_START23-20)ff23.state='idle';
 if(ff23.state==='idle'&&bossDone&&cx>FF_START23&&cx<FF_START23+80&&Math.abs(p.y+p.h-610)<10){
  ff23.state='run';ff23.t=22;ff23.n=0;ff23.flies=[];const r=sc22Rng(Math.floor(time*1000));
  for(let i=0;i<14;i++)ff23.flies.push({x:6420+r()*860,y:390+r()*190,ph:r()*6.28,vx:0,vy:0,flee:0});
  moonSay('萤火灯笼 · 22 秒内抓住 10 只萤火，点亮林间的灯',3.4);tone(784,.2,'sine',.04);
 }
 if(ff23.state!=='run')return;
 ff23.t-=dt;
 for(const f of ff23.flies){if(f.got)continue;f.ph+=dt;
  const dx=f.x-cx,dy=f.y-cy,d=Math.hypot(dx,dy)||1;
  if(d<90){f.vx+=dx/d*260*dt;f.vy+=dy/d*200*dt}
  f.vx+=Math.cos(f.ph*1.7)*40*dt;f.vy+=Math.sin(f.ph*1.3)*40*dt;f.vx*=.96;f.vy*=.96;
  f.x=Math.max(6380,Math.min(7320,f.x+f.vx*dt));f.y=Math.max(340,Math.min(585,f.y+f.vy*dt));
  const hit=d<28||(p.attack>0&&attackArcHits(p.x+14,p.y+19,p.attackAngle||0,f.x,f.y,10,70));
  if(hit){f.got=true;ff23.n++;burst(f.x,f.y,'#efffc4',10);tone(660+ff23.n*40,.12,'sine',.035)}
 }
 if(ff23.n>=10){ff23.state='won';moonProgress.ff23=true;moonSaveExploration();
  for(const s of collect)if(s.realX23!==undefined){s.x=s.realX23;delete s.realX23}
  moonSay('灯笼装满了 · 林间的灯一盏盏亮起来，灯下有星屑',4);tone(523,.3,'triangle',.04);setTimeout(()=>tone(784,.4,'sine',.04),220);return}
 if(ff23.t<=0){ff23.state='fail';ff23.flies=[];moonSay('萤火散进林子里了 · 回到灯柱左边，再走过来就能重来',3.6)}
}
function ffDraw23(){
 if(level!==0||!ff23)return;const v=W/scale;
 if(cam+v<FF_START23-120||cam>7400)return;
 // 起点灯柱 + 三盏林间路灯
 const won=ff23.state==='won';
 const post=(x,lit,big)=>{g.save();g.fillStyle='#3a2a1e';g.fillRect(x-3,610-(big?130:110),6,big?130:110);g.fillRect(x-3,610-(big?130:110),22,4);
  const lx=x+16,ly=610-(big?118:98);if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=.8;g.drawImage(sc22GlowLime,lx-40,ly-20,80,80);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  g.fillStyle=lit?'#f2ffc8':'#4a5a4a';g.beginPath();g.ellipse(lx,ly+18,9,13,0,0,7);g.fill();g.strokeStyle='#3a2a1e';g.lineWidth=1.5;g.strokeRect(lx-9,ly+5,18,26);g.restore()};
 post(FF_START23,ff23.state==='run'||won,true);for(const x of FF_LAMPS23)post(x,won,false);
 if(ff23.state==='idle'&&(!boss||!boss.alive)){g.save();g.font='bold 13px system-ui';g.textAlign='center';g.fillStyle='rgba(20,40,30,.75)';g.fillRect(FF_START23-56,440,112,22);g.fillStyle='#eaffd0';g.fillText('萤火灯笼 · 走过来',FF_START23,456);g.restore()}
 g.save();g.globalCompositeOperation='lighter';
 for(const f of ff23.flies){if(f.got)continue;const b=.6+.4*Math.sin(time*6+f.ph*3);g.globalAlpha=b;g.drawImage(sc22GlowLime,f.x-14,f.y-14,28,28);g.fillStyle='#fbffe0';g.fillRect(f.x-1.5,f.y-1.5,3,3)}
 g.restore();
}
function ffHud23(view,h){
 if(level!==0||!ff23||ff23.state!=='run')return;
 g.save();g.font='bold 18px system-ui';g.textAlign='center';const txt='萤火 '+ff23.n+' / 10 · '+Math.max(0,Math.ceil(ff23.t))+' 秒';
 const w=g.measureText(txt).width+36;g.fillStyle='rgba(16,36,28,.72)';g.fillRect(view/2-w/2,86,w,32);g.strokeStyle='rgba(220,255,190,.6)';g.strokeRect(view/2-w/2,86,w,32);
 g.fillStyle=ff23.t<6?'#ffd08a':'#eaffd0';g.fillText(txt,view/2,108);g.restore();
}
if(typeof moonWorld22==='function'){const mw=moonWorld22;moonWorld22=function(){mw();ffDraw23()}}
{const mf=moonFront23;moonFront23=function(view,h){mf(view,h);ffHud23(view,h)}}
// ---------- 第二章：烬林山道 · 火种接力 ----------
const EMBER_BRAZ23=[7960,8620,9060],EMBER_GATE23=9380;
let ember23=null;
function emberStart23(){
 if(ember23){forestToast('火种在手里 · 沿山道往东',2.5);return}
 WORLD=9600;const F=FOREST_FLOOR;
 platforms.push({id:'ember1',x:7600,y:F,w:420,h:50,forest:true,ember23:1},{id:'ember2',x:8090,y:F-80,w:220,h:30,forest:true,ember23:1},
  {id:'ember3',x:8380,y:F,w:300,h:50,forest:true,ember23:1},{id:'ember4',x:8740,y:F-120,w:200,h:24,forest:true,ember23:1,specialShortcut08:true,twig22:true},
  {id:'ember5',x:8990,y:F-40,w:610,h:50,forest:true,ember23:1},{id:'ember6',x:7600,y:F+170,w:1900,h:60,forest:true,ember23:1},
  {id:'ember7',x:8030,y:F+80,w:150,h:22,forest:true,ember23:1,specialShortcut08:true,twig22:true},{id:'ember8',x:8700,y:F+80,w:150,h:22,forest:true,ember23:1,specialShortcut08:true,twig22:true});
 ember23={life:6,max:6,lit:[],out:false,done:false};
 openDialogue18('归途碑文',['「林外的路通向一座不灭的城。」','碑脚的石缝里还埋着一点火种，你小心地把它捧了起来。','火种几秒就会熄。沿着烬林山道一路点亮火盆续火，带着火走到熔城城门。']);
}
function emberTick23(dt){
 if(level!==1||!ember23||ember23.done)return;const p=player,cx=p.x+p.w/2,feet=p.y+p.h,F=FOREST_FLOOR;
 if(cx<7560)return;
 for(const x of EMBER_BRAZ23){if(Math.abs(cx-x)<46&&feet<F+30&&feet>F-200){
  if(!ember23.lit.includes(x)){if(ember23.out)continue;ember23.lit.push(x);burst(x,F-160,'#ffb070',26);tone(440+ember23.lit.length*110,.25,'triangle',.04);forestToast('火盆点亮了 · 火种续满',1.8)}
  if(ember23.lit.includes(x)){if(ember23.out)forestToast('从火盆重新引了火',1.6);ember23.life=ember23.max;ember23.out=false}}}
 if(!ember23.out){ember23.life-=dt;if(ember23.life<=0){ember23.out=true;ember23.life=0;forestToast('火种灭了 · 回到点亮的火盆重新引火（第一个火盆在碑文东边）',3.2);burst(cx,p.y,'#8a7a70',10)}}
 if(ember23.out&&ember23.lit.length===0&&cx<7700){ember23.out=false;ember23.life=ember23.max;forestToast('碑脚的火种还没灭尽 · 重新捧起',1.8)}
 if(cx>EMBER_GATE23-60&&feet<F+10){
  if(ember23.out)return void(ember23.hint||(ember23.hint=1,forestToast('城门的信号灯要用火种点 · 回去引火',2.6)));
  ember23.done=true;burst(EMBER_GATE23,F-200,'#ffd08a',50);shake=Math.max(shake,6);tone(330,.5,'triangle',.05);setTimeout(()=>tone(494,.6,'sine',.04),260);
  forestToast('城门的信号灯亮了 · 前面就是烬星熔城',3);setTimeout(()=>{if(level===1){forestState.vista=true;forestComplete()}},1600);
 }
}
function emberSky23(view,h){
 if(level!==1)return;const c=cam+view/2,k=Math.max(0,Math.min(1,(c-7200)/1500));if(k<=0)return;
 g.save();
 const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(40,18,30,'+k*.65+')');gr.addColorStop(.6,'rgba(120,50,40,'+k*.45+')');gr.addColorStop(1,'rgba(255,140,70,'+k*.35+')');g.fillStyle=gr;g.fillRect(0,0,view,h);
 // 远处熔城：烟囱剪影 + 炉火
 const off=-(cam*.08)%900;g.globalAlpha=k;
 for(let i=-1;i<3;i++){const bx=off+i*900+view*.45;g.fillStyle='#2a1418';
  for(const [dx,w,hh] of [[0,40,260],[70,30,200],[140,60,150],[230,34,300],[300,80,120]]){g.fillRect(bx+dx,h*.62-hh,w,hh+40);
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=k*.5;g.drawImage(sc22GlowEmber,bx+dx-20,h*.62-hh-40,w+40,60);g.restore();
   g.fillStyle='rgba(60,40,50,'+k*.35+')';for(let s=0;s<4;s++){const sy=h*.62-hh-30-s*40-((time*20)%40);g.beginPath();g.arc(bx+dx+w/2+s*8+Math.sin(time+s)*6,sy,14+s*6,0,7);g.fill()}g.fillStyle='#2a1418'}}
 g.restore();
}
function emberWorld23(){
 if(level!==1||!ember23)return;const F=FOREST_FLOOR;
 // 火盆
 for(const x of EMBER_BRAZ23){const lit=ember23.lit.includes(x);g.save();g.fillStyle='#3a2a24';g.fillRect(x-6,F-90,12,90);g.fillStyle='#5a4036';g.beginPath();g.moveTo(x-26,F-96);g.lineTo(x+26,F-96);g.lineTo(x+16,F-80);g.lineTo(x-16,F-80);g.closePath();g.fill();
  if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=.8+.2*Math.sin(time*9+x);g.drawImage(sc22GlowEmber,x-60,F-170,120,120);g.globalAlpha=1;g.fillStyle='#ffd08a';g.beginPath();g.moveTo(x-12,F-96);g.quadraticCurveTo(x+Math.sin(time*8)*5,F-140,x+12,F-96);g.fill()}
  else{g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#ffd8b0';g.fillText('火盆',x,F-108)}
  g.restore()}
 // 熔城城门
 const x=EMBER_GATE23;g.save();g.fillStyle='#2a1c1c';g.fillRect(x-20,F-40-320,240,360);g.fillStyle='#4a2e26';g.fillRect(x-30,F-40-340,260,30);
 g.fillStyle='#1a1010';g.beginPath();g.moveTo(x+30,F-40);g.lineTo(x+30,F-40-200);g.arc(x+100,F-40-200,70,Math.PI,0);g.lineTo(x+170,F-40);g.closePath();g.fill();
 const on=ember23.done;if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.9;g.drawImage(sc22GlowEmber,x+40,F-40-420,120,120);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 g.fillStyle=on?'#ffcf7a':'#5a4036';g.beginPath();g.arc(x+100,F-40-360,14,0,7);g.fill();
 g.font='bold 14px system-ui';g.textAlign='center';g.fillStyle='#ffd8b0';g.fillText('烬星熔城',x+100,F-40-386);g.restore();
 // 余烬飘
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const ex=7600+((i*211+time*30)%1900),ey=F-60-((i*97+time*50)%420);g.globalAlpha=.4+.4*Math.sin(time*3+i);g.fillStyle='#ffb070';g.fillRect(ex,ey,2,2)}g.restore();
}
function emberHud23(view,h){
 if(level!==1||!ember23||ember23.done||player.x<7560)return;
 g.save();const w=220,x0=view/2-w/2;g.fillStyle='rgba(40,20,16,.75)';g.fillRect(x0,86,w,30);g.strokeStyle='rgba(255,200,140,.6)';g.strokeRect(x0,86,w,30);
 const k=ember23.life/ember23.max;g.fillStyle=ember23.out?'#5a4a44':k<.35?'#ff7a4a':'#ffb070';g.fillRect(x0+70,96,(w-84)*k,10);
 g.font='bold 14px system-ui';g.textAlign='left';g.fillStyle='#ffe0c0';g.fillText(ember23.out?'火种灭了':'火种',x0+12,107);
 g.textAlign='right';g.fillText('火盆 '+ember23.lit.length+'/3',x0+w-10,128+0);g.restore();
}
function transTick23(dt){ffTick23(dt);emberTick23(dt)}

// ===== 预览24 · 流畅度：背景低分辨率合成 + 自适应画质 =====
// 前三章的远景（天空、远山、雾、树林、机庭房间底图）都是柔和的手绘层，叠了十几层全屏绘制。
// 这里把它们画到一张缩小的离屏画布上，再一次性放大贴回主画布：画面几乎看不出差别，
// 像素填充量降到原来的 1/3～1/6。人物、平台、怪物、文字仍按原分辨率绘制，保持清晰。
const PERF24_TIERS=[{bg:1,dpr:1.5,wall:1,label:'高'},{bg:.72,dpr:1.25,wall:.8,label:'中'},{bg:.5,dpr:1,wall:.6,label:'低'}];
const perf24={auto:true,tier:0,test:null,win:[],winT:0,slowWins:0,since:0,lastT:0,lastLevel:-1,playingSince:0};
try{const v=localStorage.getItem('stardust_perf24');if(v!==null){const t=+v;if(t>=0&&t<PERF24_TIERS.length)perf24.tier=t|0}}catch(e){}
const BG24=document.createElement('canvas'),BG24x=BG24.getContext('2d',{alpha:false});
function lowres24(fn,cap=1){
 if(Math.min(cap,PERF24_TIERS[perf24.tier].bg)>=1&&!perf24.test){fn();return}
 if(perf24.test==='nobg'){g.fillStyle='#000';g.fillRect(0,0,W/scale,H/scale);return}
 const T=PERF24_TIERS[perf24.tier],sc=Math.min(cap,T.bg),bw=Math.max(2,Math.round(c.width*sc)),bh=Math.max(2,Math.round(c.height*sc));
 if(BG24.width!==bw||BG24.height!==bh){BG24.width=bw;BG24.height=bh}
 const main=g;g=BG24x;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.shadowBlur=0;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';
 g.fillStyle='#000';g.fillRect(0,0,bw,bh);
 const k=bw/W*scale;g.setTransform(k,0,0,k,0,0);g.save();
 try{fn()}catch(e){console.error(e)}finally{g.restore();g=main}
 main.save();main.setTransform(1,0,0,1,0,0);main.globalAlpha=1;main.globalCompositeOperation='source-over';main.imageSmoothingEnabled=true;main.imageSmoothingQuality='low';
 main.drawImage(BG24,0,0,c.width,c.height);main.restore();
}
// 月影石台的投影：原来每帧每块石台都做一次 shadowBlur（显卡上非常贵），改为第一次画时烘焙一张带投影的贴图。
function moonStoneShadow24(b,x,y,w,h){
 let s=b.moonSh24;
 if(!s||s.w!==w||s.h!==h||s.art!==b.moonArt){const R=1.25,pad=28,cv=document.createElement('canvas');cv.width=Math.ceil((w+pad*2)*R);cv.height=Math.ceil((h+pad*2)*R);
  const q=cv.getContext('2d');q.scale(R,R);q.shadowColor='#010b23';q.shadowBlur=16*R;q.shadowOffsetY=7*R;q.drawImage(b.moonArt,pad,pad,w,h);
  s=b.moonSh24={c:cv,w,h,pad,art:b.moonArt}}
 g.drawImage(s.c,x-s.pad,y-s.pad,w+s.pad*2,h+s.pad*2);
}
// 自适应：前三章里连续两段（每段约 2 秒）平均帧间隔超过 21ms（低于约 48 帧），自动降一档画质并记住。
function perf24Apply(){try{localStorage.setItem('stardust_perf24',String(perf24.tier))}catch(e){}resize()}
function perf24SetTier(t){t=Math.max(0,Math.min(PERF24_TIERS.length-1,t|0));if(t===perf24.tier)return;perf24.tier=t;perf24Apply();perf24.sync&&perf24.sync()}
function perf24Frame(now){
 requestAnimationFrame(perf24Frame);
 const dt=now-(perf24.lastT||now);perf24.lastT=now;
 const active=typeof playing!=='undefined'&&playing&&level<=4&&!document.hidden&&!window.stardustSettingsPaused;
 if(level!==perf24.lastLevel){perf24.lastLevel=level;perf24.win.length=0;perf24.winT=0;perf24.slowWins=0;perf24.since=now;resize()}
 if(active)perf24MaybeTip();
 if(!active||!perf24.auto){perf24.win.length=0;perf24.winT=0;perf24.since=now;return}
 if(now-perf24.since<2000||dt<=0||dt>250)return;
 perf24.win.push(dt);perf24.winT+=dt;
 if(perf24.winT>=1500&&perf24.win.length>=15){const a=perf24.win.slice().sort((x,y)=>x-y),cut=Math.floor(a.length*.08),mid=a.slice(cut,a.length-cut),avg=mid.reduce((s,v)=>s+v,0)/mid.length;perf24.win.length=0;perf24.winT=0;
  if(avg>22.5){perf24.slowWins++;if(perf24.slowWins>=2&&perf24.tier<PERF24_TIERS.length-1){perf24.slowWins=0;perf24.since=now;perf24SetTier(perf24.tier+1)}}else perf24.slowWins=0}
}
requestAnimationFrame(perf24Frame);
// 分辨率：前三章按当前画质档限制像素比；图像缩放改用双线性（中/高质量缩放在显卡上额外做多级采样）
{const perf24ResizeBefore=resize;
 resize=function(){perf24ResizeBefore();
  if(level<=4&&!mobile05IsPhone()){const cap=PERF24_TIERS[perf24.tier].dpr,cur=c.width/Math.max(1,W);
   if(cur>cap+.01){c.width=Math.round(W*cap);c.height=Math.round(H*cap);g.setTransform(cap,0,0,cap,0,0)}
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low'}
 }}
window.stardustPerf24={get tier(){return perf24.tier},set:perf24SetTier,tiers:PERF24_TIERS,set auto(v){perf24.auto=!!v},get auto(){return perf24.auto}};
// 设置里加一个画质按钮（只影响前三章）：高 / 中 / 低，手动选择后不再自动降档
function perf24Button(){const bar=document.getElementById('gameSettingsBar');if(!bar||document.getElementById('perf24Btn'))return;const b=document.createElement('button');b.id='perf24Btn';b.type='button';
 const sync=()=>b.textContent='▣ 画质 · '+PERF24_TIERS[perf24.tier].label+(perf24.auto?'（自动）':'');
 b.onclick=()=>{perf24.auto=false;perf24SetTier((perf24.tier+PERF24_TIERS.length-1)%PERF24_TIERS.length);sync()};sync();perf24.sync=sync;bar.appendChild(b)}
addEventListener('load',()=>{perf24Button();setTimeout(perf24Button,1200)});setTimeout(perf24Button,0);
// 全屏暗角在中/低档省掉（每帧一次全屏混合）
{const fg24=forgeGrade21;forgeGrade21=function(view,h){if(perf24.tier===0)fg24(view,h)}}
// ===== 显卡识别 + 性能自检 =====
// 浏览器里能看到它实际用的是哪块显卡：如果是核显、或者是「软件渲染」，前三章的大幅手绘背景就会很卡。
function perf24Gpu(){try{const cv=document.createElement('canvas'),gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');if(!gl)return {name:'（浏览器未提供 WebGL：可能关闭了图形加速）',soft:true,igpu:false};
 const d=gl.getExtension('WEBGL_debug_renderer_info'),name=d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
 const soft=/swiftshader|basic render|llvmpipe|software|microsoft basic/i.test(name),igpu=/intel|iris|uhd graphics|radeon\(tm\) graphics|radeon graphics|vega|adreno|apple/i.test(name)&&!/nvidia|geforce|rtx|radeon rx/i.test(name);
 return {name,soft,igpu}}catch(e){return {name:'未知',soft:false,igpu:false}}}
const PERF24_GPU=perf24Gpu();
try{if(localStorage.getItem('stardust_perf24')===null&&PERF24_GPU.soft)perf24.tier=2}catch(e){}
function perf24Panel(html){let el=document.getElementById('perf24Panel');if(!el){el=document.createElement('div');el.id='perf24Panel';el.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9999;max-width:min(560px,92vw);background:#0d1f2bf2;color:#e6f6ff;border:1px solid #9ceaff88;border-radius:14px;padding:16px 18px;font:13px/1.7 system-ui;box-shadow:0 8px 30px #0008';document.body.appendChild(el)}
 el.innerHTML=html+'<div style="text-align:right;margin-top:10px"><button type="button" style="font:inherit;padding:5px 14px;border-radius:9px;border:1px solid #9ceaff88;background:#173b53;color:#e6fbff" onclick="this.closest(\'#perf24Panel\').remove()">关闭</button></div>';return el}
 function perf24Browser(ua){
  if(/\bEdg(?:A|iOS)?\//.test(ua))return {name:'Microsoft Edge',saving:'关闭 Microsoft Edge 的「效率模式」'};
  if(/\b(?:Chrome|CriOS)\//.test(ua)&&!/\b(?:Edge|OPR|OPiOS|Opera)\//.test(ua))return {name:'Google Chrome',saving:'关闭 Google Chrome 的「节能模式」'};
  if(/\b(?:Firefox|FxiOS)\//.test(ua))return {name:'Firefox',saving:'检查 Firefox 或系统是否启用了省电模式'};
  return {name:'当前浏览器',saving:'检查当前浏览器或系统是否启用了省电模式'};
 }
 const PERF24_BROWSER=perf24Browser(navigator.userAgent);
 function perf24GpuTip(){const G=PERF24_GPU,B=PERF24_BROWSER.name;
  if(G.soft)return '<b style="color:#ffb08a">浏览器正在用软件（CPU）画画面</b>，没有用显卡。请在 '+B+' 的设置里打开图形加速（若有此选项），然后重启浏览器。';
  if(G.igpu)return '<b style="color:#ffd58a">浏览器用的是核显</b>，没用独立显卡。Windows 设置 → 系统 → 屏幕 → 显示卡（图形）→ 把 '+B+' 设为「高性能」，然后重启浏览器。';
 return '浏览器用的是独立显卡。'}
// 自检：在当前章节里依次测 4 种情况各 2 秒，看卡在哪一步。结果截图发给开发者即可。
async function perf24SelfTest(){
 if(!playing||level>2){perf24Panel('请先进入第一、二或三章，再点「性能自检」。');return}
 const was={tier:perf24.tier,auto:perf24.auto};perf24.auto=false;
 const measure=ms=>new Promise(res=>{let n=0,js=0,t0=performance.now();const d0=draw;draw=function(){const a=performance.now();d0.apply(this,arguments);js+=performance.now()-a};
  const f=()=>{n++;if(performance.now()-t0<ms)requestAnimationFrame(f);else{draw=d0;res({fps:n*1000/(performance.now()-t0),js:js/n})}};requestAnimationFrame(f)});
 const P=perf24Panel('正在自检，大约 10 秒，请不要操作……');P.style.pointerEvents='none';
 const rows=[];const run=async(label,setup,undo)=>{setup();await new Promise(r=>setTimeout(r,400));const m=await measure(2000);undo();rows.push([label,m])};
 const oDI=CanvasRenderingContext2D.prototype.drawImage;
 await run('当前设置',()=>{},()=>{});
 await run('关掉背景层',()=>{perf24.test='nobg'},()=>{perf24.test=null});
 await run('不画大图片',()=>{CanvasRenderingContext2D.prototype.drawImage=function(im){if(im&&im.naturalWidth*im.naturalHeight>65536)return;return oDI.apply(this,arguments)}},()=>{CanvasRenderingContext2D.prototype.drawImage=oDI});
 await run('画质「低」',()=>{perf24.tier=2;resize()},()=>{perf24.tier=was.tier;resize()});
 perf24.auto=was.auto;
 const hz=rows[0].m?0:0;
 perf24Panel('<b>性能自检结果</b>（截图发给开发者）<br>章节：第'+(level+1)+'章　画布：'+c.width+'×'+c.height+'　屏幕缩放：'+(devicePixelRatio||1)+'<br>显卡：'+PERF24_GPU.name+'<br>'+perf24GpuTip()+
  '<table style="width:100%;margin-top:8px;border-collapse:collapse">'+rows.map(([l,m])=>'<tr><td style="padding:2px 6px">'+l+'</td><td style="padding:2px 6px;text-align:right">'+m.fps.toFixed(0)+' 帧</td><td style="padding:2px 6px;text-align:right;color:#9fc3d6">脚本 '+m.js.toFixed(1)+' ms</td></tr>').join('')+'</table>'+
   '<div style="color:#9fc3d6;margin-top:6px">笔记本请插上电源，并'+PERF24_BROWSER.saving+'后再测。</div>');
}
function perf24TestButton(){const bar=document.getElementById('gameSettingsBar');if(!bar||document.getElementById('perf24Test'))return;const b=document.createElement('button');b.id='perf24Test';b.type='button';b.textContent='⏱ 性能自检';
 b.onclick=()=>{window.stardustCloseOptions448?.();setTimeout(perf24SelfTest,400)};bar.appendChild(b)}
addEventListener('load',()=>{perf24TestButton();setTimeout(perf24TestButton,1200)});setTimeout(perf24TestButton,0);
// 首次进入前三章时，如果发现没用显卡/用的是核显，提示一次
let perf24Tipped=false;
function perf24MaybeTip(){if(perf24Tipped||!playing||level>2)return;perf24Tipped=true;if(!(PERF24_GPU.soft||PERF24_GPU.igpu))return;try{if(localStorage.getItem('stardust_perf24_tip'))return;localStorage.setItem('stardust_perf24_tip','1')}catch(e){}
 setTimeout(()=>{const el=perf24Panel('<b>画面可能会卡</b><br>显卡：'+PERF24_GPU.name+'<br>'+perf24GpuTip()+'<br>也可以在设置里把「画质」调低。');el.style.top='86px';el.style.transform='translateX(-50%)';el.style.pointerEvents='none';el.querySelector('button').style.pointerEvents='auto';setTimeout(()=>el.remove(),14000)},1500)}
// ===== 预览25 · 横向重复纹理改为分段贴图 =====
// 「只横向重复」（repeat-x）的图案填充在显卡上要走很慢的模拟路径（Codex 在 RTX 5070 上实测：第二章去掉苔草条 34 → 157 帧）。
// 这里按原图案的对齐方式（世界坐标 x=0 起铺，顶边与原来相同，超出图高的部分透明）逐段 drawImage。
function stripX24(img,R,x,y,w,h){
 if(!img||!img.naturalWidth||w<=0)return;
 const tw=img.naturalWidth/R,th=img.naturalHeight/R,hh=Math.min(h,th),sh=hh*R;
 for(let tx=Math.floor(x/tw)*tw;tx<x+w;tx+=tw){const a=Math.max(x,tx),b=Math.min(x+w,tx+tw);if(b<=a)continue;
  const pad=b<x+w?.6:0; // 段与段之间多画 0.6 单位，避免抗锯齿留下发丝缝
  g.drawImage(img,(a-tx)*R,0,Math.min(img.naturalWidth-(a-tx)*R,(b-a+pad)*R),sh,a,y,Math.min(b-a+pad,tx+tw-a),hh)}
}

// ===== 预览24 · 第一章修正 =====
// 萤火：固定在世界里（跟着地形走），角色移动时它们留在原地，只是自己缓慢飘动。
let moonFFW24=null;
function moonFirefliesWorld24(){
 if(level!==0)return;
 if(!moonFFW24){moonFFW24=[];const r=sc22Rng(2424);for(let x=-400;x<WORLD+400;x+=26+r()*40)moonFFW24.push({x,y:-650+r()*1700,ph:r()*6.28,sp:.3+r()*.6})}
 const view=W/scale,h=H/scale,x0=cam-30,x1=cam+view+30,y0=camY-30,y1=camY+h+30,wF=moonStyleF23(cam+view/2);
 g.save();g.globalCompositeOperation='lighter';
 for(const f of moonFFW24){if(f.x<x0||f.x>x1)continue;const x=f.x+Math.sin(time*f.sp*.7+f.ph)*18,y=f.y+Math.sin(time*f.sp+f.ph)*14;if(y<y0||y>y1)continue;
  const b=.35+.65*Math.max(0,Math.sin(time*1.7*f.sp+f.ph*2));g.globalAlpha=b*.8;g.drawImage(wF>.5?sc22GlowLime:sc22GlowCyan,x-9,y-9,18,18);g.globalAlpha=b;g.fillStyle=wF>.5?'#efffc4':'#e9f6ff';g.fillRect(x-1,y-1,2,2)}
 g.restore();
}
if(typeof moonWorld22==='function'){const mw24=moonWorld22;moonWorld22=function(){mw24();moonFirefliesWorld24()}}
// 星灯：任何一盏已点亮的星灯都可以反复存档。离开灯旁再回来碰一下，就在这盏灯重新存档并回满生命。
function moonLampTouch24(){
 for(const l of moonLamps){
  const dx=Math.abs(player.x+13-l.x),dy=Math.abs(player.y+player.h-l.y);
  if(!(dx<35&&dy<70)){if(dx>90||dy>150)l.arm24=true;continue}
  if(!l.on){moonLampActivate(l);continue}
  if(time<1.5){l.arm24=false;continue}
  if(l.arm24!==false)moonLampActivate(l);
 }
}

