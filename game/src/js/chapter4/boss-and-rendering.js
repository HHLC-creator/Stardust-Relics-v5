// ================= 首领：负铃风鸢（钟塔顶） =================
// 一只把钟楼当巢的大风鸢，脚下用旧索道的绳子拴着那口大钟。
// 一阶段：盘旋 → 钟在哪边先响一声，它就从哪边俯冲，拖着钟贴地扫过（跳过钟，或者踩钟下劈弹起）→ 落在另一头的栏杆上收翼喘气（这时打它）。
//   每隔一轮会在高处撒羽毛，羽毛顺着风飘。
// 二阶段（一半血）：绳子断了，钟砸在塔顶正中，变成一块能站的台子；两侧上升气流打开。
//   它会贴着高空来回扫，然后扑到钟上敲钟——声浪沿着塔顶往两边推（站到钟上或者跳过去）；敲完会在钟上站一会儿（打它）；
//   有时它停在塔边的上升气流上方喘气——乘着气流飞上去打它。
const KITE24={x0:3270,x1:3750,floor:-520,mid:3510,max:24,rope:130};
function windKiteStart24(){const K={phase:1,hp:KITE24.max,x:KITE24.mid,y:-1050,st:'intro',T:2.4,side:1,cyc:0,flash:0,clang:0,bell:{x:KITE24.mid,y:-1050+KITE24.rope,state:'hung',vy:0},wing:0};wind23.kite=K;
 windSay23('钟塔顶 · 负铃风鸢',3);tone(196,1.2,'sine',.06);setTimeout(()=>tone(147,1.4,'sine',.05),700);shake=Math.max(shake,6)}
function windKiteReset23(){wind23.kite=null;platforms=platforms.filter(b=>!b.bell24);enemyShots=enemyShots.filter(s=>s.kind!=='feather24');windWaves24=windWaves24.filter(w=>!w.boss)}
function windKiteVuln24(K){return K.st==='perch'||K.st==='rest'||K.st==='sidehover'}
function windKiteBox24(K){return {x:K.x-66,y:K.y-40,w:132,h:74}}
function windBellBox24(K){const b=K.bell;return {x:b.x-30,y:b.y-30,w:60,h:56}}
function windKiteHurt24(d,melee=false,pierce=false){const K=wind23.kite;if(!K||K.st==='down'||K.st==='intro'||K.st==='snap')return;
 if(melee)growthBossImpact41();
 if(!pierce)d*=windKiteVuln24(K)?1.2:.6;
 K.hp=Math.max(0,K.hp-d);K.flash=.2;burst(K.x,K.y,'#ffffff',14);shake=Math.max(shake,4);combatHitstop=Math.max(combatHitstop,.05);sfx('impact');
 if(K.phase===1&&K.hp<=KITE24.max/2){K.phase=2;K.st='snap';K.T=1.3;tone(130,.6,'sawtooth',.04);windSay23('绳子断了 —— 钟砸下来了！两边的上升气流打开了',3.6)}
 if(K.hp<=0){K.st='down';K.T=4;tone(196,1.5,'sine',.06);setTimeout(()=>tone(262,1.5,'sine',.05),500);setTimeout(()=>tone(392,2,'sine',.05),1000);windSay23('负铃风鸢松开了钟绳，绕着钟楼飞了三圈 —— 往云海那边去了',4.2)}}
function windKiteMelee24(ox,oy,angle,reach){const K=wind23.kite;if(!K||K.st==='down')return;const b=windKiteBox24(K);
 if(attackArcHits(ox,oy,angle,b.x+b.w/2,b.y+b.h/2,40,reach)){if(Math.sin(angle)>.6&&!player.on&&windKiteVuln24(K))return;windKiteHurt24(growthHit30(),true)}}
function windKiteTick23(dt){
 const p=player,cx=p.x+p.w/2,feet=p.y+p.h;
 if(!wind23.kite){if(windFlag23('ride')&&!windFlag23('boss')&&cx>KITE24.x0+20&&cx<KITE24.x1-20&&Math.abs(feet-KITE24.floor)<6&&p.on)windKiteStart24();return}
 const K=wind23.kite;K.T-=dt;K.flash=Math.max(0,K.flash-dt);K.clang=Math.max(0,K.clang-dt);K.wing+=dt*(K.st==='perch'||K.st==='rest'?2:K.st==='swoop'||K.st==='gale'?14:8);
 // 预览86：彻底根治 Boss 战跌落塔顶后镜头锁死、人掉到街面还能交互卡死的严重 Bug！
 if(K.st!=='down'){
  // 左右高空乱风软界（保留二阶段两侧上升气流活动空间 3175..3845，防止被吹出塔界外）
  if(p.x<KITE24.x0-95){p.x=KITE24.x0-95;p.vx=Math.max(0,p.vx)}
  if(p.x+p.w>KITE24.x1+95){p.x=KITE24.x1+95-p.w;p.vx=Math.min(0,p.vx)}
  // 跌破塔顶下缘：扣血并立刻由乱风卷回钟塔顶台中央；若致命则直接正常重开并重置 Boss！
  if(p.y>KITE24.floor+115){
   const alive=p.hp>1,fallY=p.y;
   p.inv=0;hurt('env');
   if(alive){
    p.x=KITE24.mid-p.w/2;p.y=KITE24.floor-p.h-26;p.vx=0;p.vy=-250;p.on=false;p.inv=Math.max(p.inv,1.3);
    burst(KITE24.mid,KITE24.floor-30,'#ffe4a8',24);
    if(typeof g30Voice==='function')g30Voice(440,0,.35,.016,[1,2],[1,.25]);
    windSay23('高空乱风把你托回了钟塔顶台',2.2);
   }else if(p.y===fallY){
    windRespawn23();
   }
  }
 }
 const B=K.bell,F=KITE24.floor,windup=.8,swoop=1.2,entry=.85,galeLeg=1.2,lane=-730;
 const edge=(side,pad)=>side>0?KITE24.x1+pad:KITE24.x0-pad;
 const startFlight=(st,T)=>{K.st=st;K.T=T;K.sx=K.x;K.sy=K.y};
 const flight=(x,y,duration,arc=0)=>{
  const u=Math.max(0,Math.min(1,1-K.T/duration)),s=u*u*(3-2*u);
  K.x=K.sx+(x-K.sx)*s;K.y=K.sy+(y-K.sy)*s+arc*Math.sin(Math.PI*s)**2;
 };
 const toward=(tx,ty,k)=>{K.x+=(tx-K.x)*Math.min(1,dt*k);K.y+=(ty-K.y)*Math.min(1,dt*k)};
 const feathers=(n,spd)=>{for(let i=0;i<n;i++){const a=Math.atan2(p.y-K.y,cx-K.x)+(i-(n-1)/2)*.28;enemyShots.push({x:K.x,y:K.y+10,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,life:3.2,r:7,col:'#fff6e8',kind:'feather24'})}tone(880,.1,'triangle',.03)};
 switch(K.st){
  case 'intro':toward(KITE24.mid,-790,1.6);if(K.T<=0){K.st='hover';K.T=1.2}break;
  case 'hover':toward(Math.max(KITE24.x0,Math.min(KITE24.x1,cx)),K.phase===1?-742:-752,1.4);
   if(K.T<=0){K.cyc++;if(K.phase===1){if(K.cyc%3===0){K.st='feathers';K.T=1.4;K.n=0}else{K.side=Math.random()<.5?-1:1;startFlight('windup',windup);windToll24(K.side)}}
    else{const r=K.cyc%3;if(r===1){K.side=cx<KITE24.mid?1:-1;startFlight('galeEntry',entry)}else if(r===2){K.st='ringdive';K.T=.7}else{K.st='sidehover';K.side=Math.random()<.5?-1:1;K.T=2.2}}}break;
  case 'feathers':toward(KITE24.mid+Math.sin(time)*120,-752,1.2);if(K.T<1.1-K.n*.35&&K.n<3){K.n++;feathers(K.phase===1?3:5,K.phase===1?210:260)}if(K.T<=0){K.st='hover';K.T=.9}break;
  case 'windup':
   flight(edge(K.side,120),-728,windup);
   if(K.T<=0)startFlight('swoop',swoop);
   break;
  case 'swoop':
   flight(edge(-K.side,120),-728,swoop,12);
   if(K.T<=0){K.st='perch';K.T=2.4;K.px=K.side>0?KITE24.x0+30:KITE24.x1-30;windSay23('它落在栏杆上喘气 —— 现在！',1.6)}
   break;
  case 'perch':toward(K.px,F-44,6);if(K.T<=0){K.st='takeoff';K.T=.45;K.gx=Math.sign(cx-K.x)||1}break;
  case 'takeoff':toward(K.x,-760,3);if(Math.abs(cx-K.x)<320&&!p.dash){const nx=p.x+K.gx*320*dt;if(!windSolidAt23({x:nx,y:p.y+2,w:p.w,h:p.h-4}))p.x=Math.max(KITE24.x0-60,Math.min(KITE24.x1+40,nx))}if(K.T<=0){K.st='hover';K.T=1.1}break;
  case 'snap':toward(KITE24.mid,-800,2);if(B.state==='hung'){B.state='fall';B.vy=0}if(K.T<=0){K.st='hover';K.T=1.4}break;
  case 'galeEntry':
   flight(edge(K.side,140),lane,entry);
   if(K.T<=0){K.galeReturn=false;K.gx=edge(-K.side,140);startFlight('gale',galeLeg)}
   break;
  case 'gale':
   flight(K.gx,lane,galeLeg,10);
   if(Math.random()<dt*3)feathers(1,180);
   if(K.T<=0){
    if(K.galeReturn){K.st='hover';K.T=.8}
    else{K.galeReturn=true;K.gx=edge(K.side,140);startFlight('gale',galeLeg)}
   }
   break;
  case 'ringdive':toward(B.x,B.y-78,7);if(K.T<=0){K.st='rest';K.T=2.2;windToll24(0);for(const d of [-1,1])windWaves24.push({x:B.x+d*30,y:F,d,life:1.3,boss:1,big:1});shake=Math.max(shake,7)}break;
  case 'rest':toward(B.x,B.y-78,8);if(K.T<=0){K.st='hover';K.T=1}break;
  case 'sidehover':toward(K.side>0?KITE24.x1+70:KITE24.x0-70,-752,2.5);if(K.T<=0){K.st='hover';K.T=.6}break;
  case 'down':K.x+=120*dt;K.y-=90*dt;if(K.T<=0&&!windFlag23('boss')){windSet23('boss');wind23.kite=null;platforms=platforms.filter(b=>!b.bell24);
   openDialogue18('钟塔',['钟声顺着修好的索道一路传到对岸。','风停了一会儿。长街上的人推开窗，晾出了今天的被单。','邮差说，今天的信，终于都寄出去了。']);wind23.endPending=1}return;
 }
 // 钟
 if(B.state==='hung'){const rest=K.st==='perch'||K.st==='takeoff';B.x+=((rest?K.x+(K.x<KITE24.mid?70:-70):K.x+Math.sin(time*3)*6)-B.x)*Math.min(1,dt*(rest?5:12));B.y=Math.min(K.y+KITE24.rope,F-34)}
 else if(B.state==='fall'){B.vy+=1400*dt;B.y+=B.vy*dt;B.x+=(KITE24.mid-B.x)*Math.min(1,dt*3);if(B.y>=F-34){B.y=F-34;B.x=Math.max(KITE24.x0+70,Math.min(KITE24.x1-70,B.x));B.state='ground';shake=Math.max(shake,10);burst(B.x,F-10,'#e8d6a0',40);tone(110,.8,'sine',.07);
  platforms.push({x:B.x-32,y:F-62,w:64,h:62,kind:'bell24',w23:1,bell24:1})}}
 // 接触伤害
 if(p.inv<=0&&K.st!=='down'&&K.st!=='intro'&&!windKiteVuln24(K)&&overlap(p,{x:K.x-38,y:K.y-20,w:76,h:38}))hurt();
 if(p.inv<=0&&B.state==='hung'&&K.st==='swoop'&&overlap(p,windBellBox24(K)))hurt();
 // 子弹
 for(const s of shots){if(s.life<=0)continue;const b=windKiteBox24(K);if(s.x>b.x&&s.x<b.x+b.w&&s.y>b.y&&s.y<b.y+b.h){s.life=0;windKiteHurt24(growthShot30(s))}}
 // 下劈：踩鸟（喘气时）或踩吊着的钟（只弹起）
 if(typeof POGO24!=='undefined'&&POGO24.t>0&&!POGO24.done){const PB=pogoBox24(p),hit=b=>b.x<PB.x+PB.w&&b.x+b.w>PB.x&&b.y<PB.y+PB.h&&b.y+b.h>PB.y;
  if(B.state==='hung'&&hit(windBellBox24(K))&&!POGO24.hit.has(B)){POGO24.hit.add(B);pogoBounce24(p,B.x,B.y-26);tone(392,.3,'sine',.05)}
  else if(hit(windKiteBox24(K))&&!POGO24.hit.has(K)){POGO24.hit.add(K);windKiteHurt24(growthHit30(),true);pogoBounce24(p,K.x,K.y-20)}}
}
function windToll24(side){const K=wind23.kite;K.toll={side,t:.9};tone(side<0?330:side>0?440:196,.7,'sine',.06);setTimeout(()=>tone(side<0?330:side>0?440:196,.5,'sine',.03),160)}
function windKiteDraw23(){
 const K=wind23?.kite;if(!K)return;const B=K.bell,F=KITE24.floor;
 // 塔顶两侧的风向旗：鸟从哪边来，旗子先朝那边猛甩
 for(const [x,sd] of [[KITE24.x0-4,-1],[KITE24.x1+4,1]]){const hot=K.toll&&K.toll.t>0&&K.toll.side===sd;g.save();g.fillStyle='#a8743e';g.fillRect(x-3,F-120,6,120);g.fillStyle=hot?'#ff6b5a':'#ffc93c';
  g.beginPath();g.moveTo(x,F-118);g.lineTo(x+(hot?-sd*50:sd*24),F-110+(hot?Math.sin(time*20)*5:14));g.lineTo(x,F-96);g.closePath();g.fill();g.restore()}
 if(K.toll){K.toll.t-=1/60;if(K.toll.side){const x=K.toll.side>0?KITE24.x1+40:KITE24.x0-40;g.save();g.strokeStyle='rgba(255,230,160,'+Math.max(0,K.toll.t)+')';g.lineWidth=4;for(let k=0;k<3;k++){g.beginPath();g.arc(x,F-200,30+k*22+(.9-K.toll.t)*60,0,7);g.stroke()}g.restore()}}
 // 绳
 if(B.state==='hung'){g.save();g.strokeStyle='#8a6a4a';g.lineWidth=3;g.beginPath();g.moveTo(K.x-15,K.y+14);g.lineTo(B.x-10,B.y-31);g.moveTo(K.x+15,K.y+14);g.lineTo(B.x+10,B.y-31);g.stroke();g.restore()}
 // 钟
 g.save();g.translate(B.x,B.y);g.rotate(B.state==='hung'?Math.sin(time*3)*.12:0);g.scale(1.2,1.2);
 const bg=g.createLinearGradient(-26,0,26,0);bg.addColorStop(0,'#8a5a2a');bg.addColorStop(.45,'#e8b860');bg.addColorStop(1,'#7a4a20');g.fillStyle=bg;
 g.beginPath();g.moveTo(-12,-26);g.quadraticCurveTo(-24,-20,-24,10);g.lineTo(-30,24);g.lineTo(30,24);g.lineTo(24,10);g.quadraticCurveTo(24,-20,12,-26);g.closePath();g.fill();
 g.fillStyle='#5a3a1a';g.fillRect(-30,20,60,5);g.fillStyle='#fff0c0';g.fillRect(-14,-14,4,20);g.restore();
 // 鸟
 if(!wVisible(K.x-220,K.x+220,K.y-140,K.y+90))return;
 g.save();g.translate(K.x,K.y);const face=K.st==='perch'||K.st==='rest'?(player.x>K.x?1:-1):K.st==='swoop'?-K.side:K.st==='galeEntry'||K.st==='windup'?K.side:K.st==='gale'?(K.gx>K.x?1:-1):(player.x>K.x?1:-1);g.scale(face,1);
 const f=K.flash>0,flap=Math.sin(K.wing),still=K.st==='perch'||K.st==='rest';
 // 俯冲/疾掠时身体前倾
 g.rotate(K.st==='swoop'?.12:K.st==='gale'?.08:K.st==='takeoff'?-.15:0);
 // 尾带：两条长飘带（红、青），跟着风甩
 for(const [col,w,off] of [['#ff6b5a',7,-6],['#3ab0a8',5,6]]){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-96,off);for(let k=1;k<9;k++)g.lineTo(-96-k*20,off+Math.sin(time*5+k*.8+off)*10*(k/8)+k*2);g.stroke()}
 const key=still?'k_fold':flap>.42?'k_up':flap<-.42?'k_down':'k_mid',im=SC23W[key];
 if(im&&im.naturalWidth){const R_=SC23W_R[key],w=im.naturalWidth/R_,h=im.naturalHeight/R_;g.drawImage(im,-w*.6,-h*.5,w,h);
  if(f){g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(im,-w*.6,-h*.5,w,h);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
 if(windKiteVuln24(K)){g.fillStyle='rgba(255,240,180,.95)';for(let k=0;k<3;k++){const a=time*4+k*2.1;g.beginPath();g.arc(70+Math.cos(a)*20,-70+Math.sin(a)*5,3.2,0,7);g.fill()}}
 if(K.clang>0){g.globalCompositeOperation='lighter';g.globalAlpha=K.clang*3;g.drawImage(sc22GlowGold,-80,-60,160,120)}
 g.restore();
}
function windKiteHud24(view){
 const K=wind23?.kite;if(!K||K.st==='intro')return;
 // 预览86：星夜鎏金电影级首领血条（与鹿神/阿格尼斯统一美学，告别旧扁蓝条！）
 K.hpLag86=K.hpLag86==null?K.hp:K.hpLag86+(K.hp-K.hpLag86)*.09;
 const w=Math.min(440,view*.52),x=view/2-w/2,y=46,ratio=Math.max(0,K.hp/KITE24.max),lag=Math.max(ratio,K.hpLag86/KITE24.max);
 g.save();
 // 半透暮靛画框底衬 + 双细金线
 const bg=g.createLinearGradient(x-18,0,x+w+18,0);
 bg.addColorStop(0,'rgba(12,20,38,0)');bg.addColorStop(.12,'rgba(12,20,38,.78)');bg.addColorStop(.88,'rgba(12,20,38,.78)');bg.addColorStop(1,'rgba(12,20,38,0)');
 g.fillStyle=bg;g.fillRect(x-18,y-26,w+36,44);
 g.strokeStyle='rgba(242,212,148,.52)';g.lineWidth=1;
 g.beginPath();g.moveTo(x-4,y-24);g.lineTo(x+w+4,y-24);g.moveTo(x-4,y+16);g.lineTo(x+w+4,y+16);g.stroke();
 // 衬线标题
 g.font='700 14px "Noto Serif CJK SC","Songti SC",Georgia,serif';g.textAlign='center';
 g.fillStyle='#fff2cf';g.fillText(K.phase===2?'✦ 负铃风鸢 · 断绳狂风 ✦':'✦ 负铃风鸢 · 钟塔守卫 ✦',view/2,y-7);
 // 血槽与平滑追尾残影条
 g.fillStyle='rgba(255,244,218,.16)';g.fillRect(x,y+1,w,9);
 g.fillStyle='rgba(255,232,174,.52)';g.fillRect(x,y+1,w*lag,9);
 const bar=g.createLinearGradient(x,0,x+w,0);
 if(K.phase===2){bar.addColorStop(0,'#c94b3b');bar.addColorStop(.55,'#ea824a');bar.addColorStop(1,'#ffd278');}
 else{bar.addColorStop(0,'#b87c2e');bar.addColorStop(.55,'#e5b34c');bar.addColorStop(1,'#fff0b2');}
 g.fillStyle=bar;g.fillRect(x,y+1,w*ratio,9);
 g.strokeStyle='rgba(255,228,166,.7)';g.lineWidth=1;g.strokeRect(x-.5,y+.5,w+1,10);
 // 两端菱形金饰
 for(const dx of [x-8,x+w+8]){g.fillStyle='#f6d488';g.beginPath();g.moveTo(dx,y+1);g.lineTo(dx+4,y+5.5);g.lineTo(dx,y+10);g.lineTo(dx-4,y+5.5);g.closePath();g.fill();}
 g.restore();
}

// ================= 接线：初始化、每帧、绘制、互动 =================
{const wc=windCamTarget23;windCamTarget23=function(p){if(wind23&&wind23.kite){const h=H/scale;return KITE24.floor-h*.82}return wc(p)}}
{const wi=windInit23;windInit23=function(){wi();windMobsInit24();wind23.race=null;wind23.arena=null;wind23.kite=null;windWaves24=[];
 if(windFlag23('arena'))for(const [x,y] of [[5480,420],[5600,360],[5720,420],[5840,360]]){const key='a24:'+x;collect.push({x,y,key,got:(wind23.s.stars||[]).includes(key)})}
 score=collect.filter(c=>c.got).length}}
{const wr=windRespawn23;windRespawn23=function(){wr();windArenaReset24();if(wind23.race){wind23.race=null;windSay23('追风邮路中断了 · 回邮路摊再试',2.6)}}}
{const wt=windTick23;windTick23=function(dt){
 if(level!==3||!wind23)return;
 windGlideTick24(dt);wt(dt);windMobsTick24(dt);windRaceTick24(dt);windArenaTick24(dt);
 if(wind23.raceArm&&!tutorialOpen455){wind23.raceArm=0;windRaceStart24()}
 if(wind23.endPending&&!tutorialOpen455){wind23.endPending=0;windComplete24()}
}}
{const ww=windWorld23;windWorld23=function(){ww();if(level!==3||!wind23)return;windArenaDraw24();windRaceDraw24();windMobsDraw24();windGlideDraw24()}}
{const wf=windFront23;windFront23=function(view,h){wf(view,h);if(level!==3||!wind23)return;windRaceHud24(view);windKiteHud24(view)}}
{const wtg=windTargets23;windTargets23=function(){
 if(wind23?.kite&&wind23.kite.st!=='down')return [];
 const T=wtg(),p=player,cx=p.x+p.w/2,feet=p.y+p.h;
 if(!wind23.race&&Math.abs(cx-(WIND_RACE24.x+80))<72&&Math.abs(feet-610)<45)T.unshift({k:'race',label:'和风信童说话'});
 if(!wind23.arena&&!wind23.race&&!windFlag23('arena')&&Math.abs(cx-WIND_ARENA24.bellX)<68&&Math.abs(feet-610)<45)T.unshift({k:'arena80',label:'摇响风铃 · 开启纸鸢试炼'});
 return T}}
{const wint=windInteract23;windInteract23=function(){
 if(!playing||level!==3||!wind23||tutorialOpen455)return;const t=windTargets23()[0];
 if(t&&t.k==='arena80'){windArenaStart80();return}
 if(t&&t.k==='race'){
  if(!windFlag23('s1')){openDialogue18('风信童',['我在这儿摆邮路摊：顺着风冲上高墙，越快越好！','不过前面屋顶上一直刮逆风……先去把街口那面风帆转过来吧。']);return}
  openDialogue18('风信童',windFlag23('feather')?['再跑一趟？最好成绩 '+(wind23.s.raceBest||'—')+' 秒。要现在出发吗？']:['风帆转过来了！顺着 8 个金红风环一路冲上风帆高墙，跑到了就把我的「风羽」送你！要现在出发试跑吗？']);
  // 预览82：支持玩家自由选择「迎风出发」或「下次再来」（绝不强迫开跑！）
  if(typeof skipDialogue18!=='undefined'&&typeof nextDialogue18!=='undefined'){
   skipDialogue18.hidden=false;
   skipDialogue18.textContent='下次再来';
   nextDialogue18.textContent='迎风出发';
   const prevNext=nextDialogue18.onclick,prevSkip=skipDialogue18.onclick;
   const restore=()=>{nextDialogue18.onclick=prevNext;skipDialogue18.onclick=prevSkip;};
   if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=restore;
   nextDialogue18.onclick=()=>{restore();if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=null;wind23.raceArm=1;closeDialogue18();};
   skipDialogue18.onclick=()=>{restore();if(typeof dlgChoiceCleanup84!=='undefined')dlgChoiceCleanup84=null;wind23.raceArm=0;closeDialogue18();};
   if(typeof dlgSyncChoices81==='function')dlgSyncChoices81();
  }
  return}
 wint()}}

// ================= 第四章 · 静态缓存（房屋、街面、岩壁、雨棚等不会动的东西） =================
// 第一次出现时按屏幕实际像素密度画进一张小图，之后每帧直接贴图；3 秒没出现在画面里就释放。
const WCACHE24=new Map();
function wCached24(key,x0,y0,w,h,fn){
 const dens=Math.max(1,(c.width/Math.max(1,W))*scale),s=Math.min(2.4,dens,4096/w,4096/h);
 let e=WCACHE24.get(key);
 if(!e||Math.abs(e.s-s)/s>.12||e.x0!==x0||e.y0!==y0){
  const cv=e&&e.cv||document.createElement('canvas');cv.width=Math.max(1,Math.ceil(w*s));cv.height=Math.max(1,Math.ceil(h*s));
  const q=cv.getContext('2d'),main=g;g=q;q.setTransform(s,0,0,s,-x0*s,-y0*s);q.imageSmoothingEnabled=true;
  try{fn()}catch(err){console.error(err)}finally{g=main}
  e={cv,s,x0,y0,w,h,t:0};WCACHE24.set(key,e)}
 e.t=time;g.drawImage(e.cv,x0,y0,w,h);
}
function wCacheSweep24(){for(const [k,e] of WCACHE24)if(time-e.t>3||time<e.t){e.cv.width=e.cv.height=0;WCACHE24.delete(k)}}
const WSTATIC24=new Set(['street','tunnel','eave','dock','ledge','wall','bellywall','bellyceil','rockceil','belly','pylon']);
{const wh=windHouse23;windHouse23=function(hh){wCached24(hh,hh.x-46,hh.top-34,hh.w+92,(hh.base||610)+40-hh.top,()=>wh(hh))}}
{const wp=windDrawPlatform23;windDrawPlatform23=function(b){if(WSTATIC24.has(b.kind)&&!b.arenaGate24&&!b.bell24&&!b.townDeck80&&!b.towerDeck80&&!b.cliffDeck80&&!b.skyBridge87&&!b.aqueductGate87)wCached24(b,b.x-30,b.y-30,b.w+60,b.h+50,()=>wp(b));else wp(b)}}
{let sweepT=0;const wt=windTick23;windTick23=function(dt){wt(dt);sweepT+=dt;if(sweepT>1){sweepT=0;wCacheSweep24()}}}

// ================= 长街大风：整条街都在风里 =================
// 风场之外也有风：平时一阵微风，每 5～8.5 秒来一阵覆盖整个画面的大风（1.5～2.1 秒）。
// 来之前 1.1 秒：风声由弱到强、彩旗先甩向下风、画面边缘出现预告风线和「大风」提示。
// 大风里：地面被推 150/s、空中 230/s（冲刺时只剩三成），下落会被托一托；有风羽滑翔时被带得更远。
// 隧道、崖腹、竞速、怪物房、首领战、坐索道时不刮。
const GUST24={t:3,st:'calm',dir:-1,k:0,hint:0};
function windGustOn24(){const p=player;return level===3&&wind23&&!wind23.race&&!wind23.arena&&!wind23.kite&&!wind23.ride&&wind23.inRoom==null&&!wind23.zip&&p.x>3780&&p.y+p.h<900}
function windHasDirectedField24(x,y){
 return WIND_FIELDS23.some(f=>f.mode!=='drag'&&(Math.abs(f.vx)>=200||f.vy<=-600)
  &&windFieldAt23(f,x,y)&&windFieldOn23(f));
}
function windWhoosh24(vol,dur,rise){if(!music||muted||music.state!=='running'||document.hidden)return;
 if(!forgeNoise06||forgeNoise06.sampleRate!==music.sampleRate){forgeNoise06=music.createBuffer(1,music.sampleRate,music.sampleRate);const a=forgeNoise06.getChannelData(0);let n=761;for(let i=0;i<a.length;i++){n=(n*16807)%2147483647;a[i]=n/1073741824-1}}
 const t=music.currentTime,src=music.createBufferSource(),bp=music.createBiquadFilter(),gn=music.createGain();src.buffer=forgeNoise06;src.loop=true;bp.type='bandpass';bp.Q.value=.9;
 bp.frequency.setValueAtTime(rise?300:700,t);bp.frequency.linearRampToValueAtTime(rise?900:420,t+dur);gn.gain.setValueAtTime(.0001,t);gn.gain.linearRampToValueAtTime(vol*.09,t+(rise?dur*.9:.25));gn.gain.linearRampToValueAtTime(.0001,t+dur+(rise?.1:.5));
 src.connect(bp);bp.connect(gn);gn.connect(music.master);src.start(t);src.stop(t+dur+.6);src.onended=()=>{src.disconnect();bp.disconnect();gn.disconnect()}}
function windGustTick24(dt){
 const G=GUST24,p=player;G.hint=Math.max(0,G.hint-dt);
 if(!windGustOn24()||windHasDirectedField24(p.x+p.w/2,p.y+p.h/2)){
  G.k*=Math.max(0,1-dt*2.5);G.st='calm';G.t=3;G.hint=0;return;
 }
 G.t-=dt;
 if(G.st==='calm'&&G.t<=0){G.st='warn';G.t=1.1;G.dir=Math.random()<.65?-1:1;windWhoosh24(.7,G.t,true);G.hint=G.t}
 else if(G.st==='warn'&&G.t<=0){G.st='gust';G.t=1.5+Math.random()*.6;windWhoosh24(1,G.t,false);if(!wind23.s.gustTold){wind23.s.gustTold=1;windSay23('大风！顺风跳得更远，逆风时贴着墙或者等它过去',3.4)}}
 else if(G.st==='gust'&&G.t<=0){G.st='calm';G.t=5+Math.random()*3.5}
 G.k+=((G.st==='gust'?1:G.st==='warn'?.12:0)-G.k)*Math.min(1,dt*(G.st==='gust'?2.6:2.2));
 if(G.k<.02)return;
 const v=G.dir*(p.on?150:230)*G.k*(p.dash>0?.3:1)*(1+.5*(wind23.glide||0));
 windPushPlayer23(v*dt);
 if(!p.on&&p.vy>0)p.vy-=260*dt*G.k;
 if(G.st==='gust'){shake=Math.max(shake,.8);if(p.on&&Math.random()<dt*6)burst(p.x+p.w/2-G.dir*10,p.y+p.h-2,'#f4ead8',2)}
}
{const wl=windLocalX23;windLocalX23=function(x,y){return wl(x,y)+(GUST24.k>=.02&&windGustOn24()&&!windHasDirectedField24(x,y)?GUST24.dir*320*GUST24.k:0)}}
// 画面层：风线 + 被吹起的花瓣叶片；预告时上风那一侧先出现几道风线
const GUST24_P=Array.from({length:70},(_,i)=>({x:Math.random(),y:Math.random(),l:.4+Math.random()*.8,s:.7+Math.random()*.6,leaf:i%4===0,c:['#ff9fb2','#ffe36b','#9be36a','#ffffff'][i%4],ph:Math.random()*6}));
function windGustDraw24(view,h){
 const G=GUST24;if(wind23.inRoom!=null||wind23.zip||(G.k<.03&&G.st!=='warn'))return;const k=Math.max(G.k,G.st==='warn'?.25:0),d=G.dir;
 g.save();
 for(const q of GUST24_P){const n=G.st==='warn'?.25:1;if(q.x>n&&!q.leaf&&G.st==='warn')continue;
  q.x+=d*q.s*(G.st==='warn'?.6:1.6)/60;if(q.x>1.1)q.x-=1.2;if(q.x<-.1)q.x+=1.2;
  const sx=(d<0?q.x:q.x)*view,sy=q.y*h+Math.sin(time*3+q.ph)*8;
  if(q.leaf){g.globalAlpha=Math.min(1,k*1.2);g.fillStyle=q.c;g.save();g.translate(sx,sy);g.rotate(time*6*q.s+q.ph);g.beginPath();g.ellipse(0,0,5,2.4,0,0,7);g.fill();g.restore()}
  else{g.globalAlpha=k*.55;g.strokeStyle='#ffffff';g.lineWidth=1.6;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx-d*q.l*140*k,sy+Math.sin(time*4+q.ph)*3);g.stroke()}}
 if(G.hint>0){g.globalAlpha=Math.min(1,G.hint*2);g.font='bold 20px system-ui';g.textAlign='center';g.fillStyle='#ffffff';g.strokeStyle='rgba(30,60,100,.5)';g.lineWidth=4;
  const t=(d<0?'⟵ ⟵ 大风':'大风 ⟶ ⟶');g.strokeText(t,view/2,128);g.fillText(t,view/2,128)}
 g.restore();
}
{const wt=windTick23;windTick23=function(dt){wt(dt);if(level===3&&wind23)windGustTick24(dt)}}
{const wf=windFront23;windFront23=function(view,h){wf(view,h);if(level===3&&wind23)windGustDraw24(view,h)}}

// ================= 索道车：两头都能叫车、能来回坐（修：坐过一次后在对岸复活会被困住） =================
// 镇口站在 x≈3330（雨棚站台 y=150），对岸站在 x≈8900（y=200）。车停在哪头就在哪头上车；不在这头就按 R 叫过来。
// 第一次坐到镇口后，存档点自动设到「镇口索道站」，在钟塔顶被打倒会回到塔下，而不是对岸。
const WIND_STATION24={town:{x:3330,y:150},far:{x:8900,y:200}};
function windCarAt24(side){return Math.abs(wind23.carX-WIND_STATION24[side].x)<5&&!wind23.carGo}
{const wtg=windTargets23;windTargets23=function(){const T=wtg().filter(t=>t.k!=='board'),p=player,cx=p.x+p.w/2,feet=p.y+p.h;
 if(!windFlag23('rope')||wind23.ride)return T;
 const nearSt=s=>Math.abs(cx-WIND_STATION24[s].x)<110&&Math.abs(feet-WIND_STATION24[s].y)<60;
 if(nearSt('far'))T.unshift(windCarAt24('far')?{k:'board',to:'town',label:'上车 · 回镇口'}:{k:'callcar',to:'far',label:wind23.carGo?'索道车正在开过来…':'呼叫索道车'});
 if(windFlag23('rideDone')&&nearSt('town'))T.unshift(windCarAt24('town')?{k:'board',to:'far',label:'上车 · 去对岸'}:{k:'callcar',to:'town',label:wind23.carGo?'索道车正在开过来…':'呼叫索道车'});
 return T}}
{const wint=windInteract23;windInteract23=function(){
 if(!playing||level!==3||!wind23||tutorialOpen455)return;const t=windTargets23()[0];
 if(t&&t.k==='callcar'){if(!wind23.carGo){wind23.carGo=t.to;tone(440,.25,'triangle',.04);windSay23('拉响了站台的铃 · 索道车开过来了',2.6)}windUi23();return}
 if(t&&t.k==='board'){wind23.ride={x:wind23.carX,v:0,dir:t.to==='town'?-1:1,first:!windFlag23('rideDone')};windSay23(t.to==='town'?'坐稳了 —— 回镇口':'坐稳了 —— 去对岸',3);tone(523,.3,'sine',.04);windUi23();return}
 wint()}}
windRopeTick23=function(dt){
 const p=player;
 if(wind23.carGo&&!wind23.ride){const tx=WIND_STATION24[wind23.carGo===true||wind23.carGo===1?'far':wind23.carGo].x,d=Math.sign(tx-wind23.carX);
  wind23.carX+=d*dt*900;if((d>0&&wind23.carX>=tx)||(d<0&&wind23.carX<=tx)||d===0){wind23.carX=tx;wind23.carGo=0;windSay23('索道车到站了 · 按 R 上车',2.6)}}
 const R=wind23.ride;if(!R)return;
 const dir=R.dir||-1;R.v=Math.min(430,R.v+dt*160);R.x+=dir*R.v*dt;
 if(R.first&&dir<0){if(R.x<5200&&!R.hint){R.hint=1;windSay23('从这么高往下看，整条长街都在脚下。',3.4)}if(R.x<3900&&!R.hint2){R.hint2=1;windSay23('邮亭边那根篮子绳一直垂进云里……云下面，好像有一盏灯。',4.2)}}
 if(dir<0&&R.x<=3330){R.x=3330;wind23.ride=null;wind23.carX=3330;const first=!windFlag23('rideDone');windSet23('ride');windSet23('rideDone');windTowerStairs23();
  p.x=3300;p.y=150-p.h;p.vx=0;p.vy=0;p.on=true;
  const L=WIND_LAMPS23.find(l=>l.id==='lt');if(L){L.on=true;wind23.s.lamp='lt';wind23.s.flags.lamp_lt=1;windWrite23()}
  if(first)setTimeout(()=>{windSay23('钟塔里的钟响了 · 塔顶有什么东西被惊醒了（存档点：镇口索道站）',4.2);tone(196,1.2,'sine',.06);setTimeout(()=>tone(196,1.2,'sine',.05),900)},800);return}
 if(dir>0&&R.x>=8900){R.x=8900;wind23.ride=null;wind23.carX=8900;p.x=8870;p.y=200-p.h;p.vx=0;p.vy=0;p.on=true;windSay23('到对岸了',2);return}
 const cy=windCableY23(R.x);p.x=R.x-14;p.y=cy+94-p.h;p.vx=0;p.vy=0;p.on=true;p.inv=Math.max(p.inv,.2);
};
{const wr=windRespawn23;windRespawn23=function(...a){if(wind23&&wind23.ride){const to=(wind23.ride.dir||-1)<0?'town':'far';wind23.carX=WIND_STATION24[to].x;wind23.ride=null}if(wind23&&wind23.carGo){wind23.carX=WIND_STATION24[wind23.carGo===true||wind23.carGo===1?'far':wind23.carGo].x;wind23.carGo=0}return wr.apply(this,a)}}

