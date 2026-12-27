// ================= v5.7.0 预览55 · 第五章自适应三部曲配乐 & 第四章→第五章「观风台 · 驭风入镜」诗意衔接 =================

// 1) 第五章三首原创管弦/印象派无缝循环配乐（表海镜波 / 潜镜倒影 / 观潮圆舞曲）
const MIRROR_MUSIC55={};
for(const [k,src,vol] of [
 ['sea',  'assets/audio/mirror-sea.mp3',  .38],
 ['under','assets/audio/mirror-under.mp3',.36],
 ['boss', 'assets/audio/mirror-boss.mp3', .42]
]){
 const a=new Audio();a.loop=true;a.preload='none';a.setAttribute('playsinline','');a.src=src;
 MIRROR_MUSIC55[k]=a;bgms.push(a);
 if(typeof forgeMusicGain14!=='undefined')forgeMusicGain14.set(a,vol);
}

function mirrorMusicKey55(){
 if(!M55)return 'sea';
 if(M55.boss&&M55.boss.engaged&&M55.boss.alive)return 'boss';
 if(player&&player.y+player.h>550)return 'under';
 return 'sea';
}

// 2) 挂入 srTick21：驱动第五章每帧更新 + 第四章「观风台 · 驭风入镜」衔接演出
let ch4To5Glide55=null; // {t, dur, startX, startY}

function startWindToMirrorGlide55(){
 if(ch4To5Glide55)return;
 ch4To5Glide55={t:0,dur:3.25,startX:player.x,startY:player.y};
 if(typeof windSay23==='function')windSay23('✧ 晚风托起风羽，你滑翔过云海，向地平线那片天空之镜落去……',3.2);
 if(typeof sfx==='function')sfx('mirror_dive');
 if(typeof burst==='function')burst(player.x+14,player.y+20,'#ccf8ff',28);
}

function drawWindToMirrorGate55(){
 if(level!==3||!wind23||wind23.inRoom!=null)return;
 const lx=19060,ly=220;
 if(lx+420<cam||lx-220>cam+W/scale)return;

 g.save();
 // 悬崖以东远景：云雾缝隙里隐约露出的蓝调天空之镜与半月剪影！
 const horizonX=lx+260,horizonY=ly+135;
 const aura=g.createRadialGradient(horizonX,horizonY,18,horizonX,horizonY,240);
 aura.addColorStop(0,'rgba(218,252,255,.32)');
 aura.addColorStop(.5,'rgba(116,198,236,.16)');
 aura.addColorStop(1,'rgba(20,40,72,0)');
 g.fillStyle=aura;g.beginPath();g.arc(horizonX,horizonY,240,0,Math.PI*2);g.fill();

 // 引潮风灯（观风台栈道尽头的青白铜铃引路灯）
 const pulse=.65+.35*Math.sin(time*2.6);
 g.fillStyle='#5c4536';g.fillRect(lx-4,ly-108,8,108);
 g.strokeStyle='#d6c6a2';g.lineWidth=2;
 g.beginPath();g.moveTo(lx,ly-106);g.quadraticCurveTo(lx+24,ly-112,lx+30,ly-92);g.stroke();
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.75*pulse;
 g.drawImage(MC55.pearl,lx-22,ly-140,104,104);g.restore();
 g.fillStyle='#e8fdff';g.beginPath();g.ellipse(lx+30,ly-82,10,14,0,0,Math.PI*2);g.fill();
 g.strokeStyle='#ffe29c';g.lineWidth=1.6;g.stroke();

 // 三道悬于悬崖云海之上的发光银蓝风环（指引玩家张开风羽滑翔入镜！）
 for(let i=0;i<3;i++){
  const rx=lx+145+i*155,ry=ly-28+i*36+Math.sin(time*2.2+i*1.3)*8;
  g.save();g.globalCompositeOperation='lighter';
  g.globalAlpha=.48+.24*Math.sin(time*3+i);
  g.strokeStyle='#b8f6ff';g.lineWidth=3.2;
  g.beginPath();g.ellipse(rx,ry,16,38,0,0,Math.PI*2);g.stroke();
  g.strokeStyle='#ffeab0';g.lineWidth=1.4;
  g.beginPath();g.ellipse(rx,ry,11,28,0,0,Math.PI*2);g.stroke();
  g.restore();
 }
 // 诗意微标提示
 if(player&&Math.abs(player.x-lx)<260){
  g.fillStyle='#eafcff';g.font='600 12px system-ui';g.textAlign='center';
  g.shadowColor='#08162a';g.shadowBlur=6;
  g.fillText('观风台尽头 · 引潮风灯（按 R 或向东乘风滑翔入镜海）',lx-20,ly-134);
 }
 g.restore();
}

function drawWindToMirrorOverlay55(view,h){
 if(!ch4To5Glide55)return;
 const k=Math.min(1,ch4To5Glide55.t/ch4To5Glide55.dur);
 g.save();
 // 暮色由暖金渐变为第五章深靛蓝调星空 + 尾声珍珠巨幅水波涟漪！
 if(k>.22){
  const a=Math.min(1,(k-.22)/.58);
  const bg=g.createLinearGradient(0,0,0,h);
  bg.addColorStop(0,`rgba(11,20,44,${(a*.92).toFixed(3)})`);
  bg.addColorStop(.54,`rgba(78,128,162,${(a*.88).toFixed(3)})`);
  bg.addColorStop(.60,`rgba(235,253,255,${(a*.95).toFixed(3)})`);
  bg.addColorStop(1,`rgba(12,24,48,${(a*.96).toFixed(3)})`);
  g.fillStyle=bg;g.fillRect(0,0,view,h);
 }
 // 滑翔银光流线
 g.globalCompositeOperation='lighter';
 g.strokeStyle=`rgba(210,250,255,${((1-k*.5)*.45).toFixed(3)})`;g.lineWidth=2;
 for(let i=0;i<14;i++){
  const sx=((i*193-time*520)%view+view)%view,sy=(i*67)%h;
  g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+95,sy-14);g.stroke();
 }
 // 脚尖触水那一瞬：全屏珍珠青金同心涟漪荡开！
 if(k>.62){
  const rk=(k-.62)/.38;
  g.strokeStyle=`rgba(235,254,255,${((1-rk*.55)*.92).toFixed(3)})`;
  g.lineWidth=3.4*(1-rk*.5);
  for(let r=0;r<3;r++){
   const rad=Math.max(4,rk*view*.75-r*65);
   g.beginPath();g.ellipse(view/2,h*.60,rad,rad*.24,0,0,Math.PI*2);g.stroke();
  }
  g.fillStyle=`rgba(244,254,255,${(Math.sin(rk*Math.PI)*.95).toFixed(3)})`;
  g.font='500 24px "Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif';
  g.textAlign='center';
  g.fillText('第五章 · 镜海回廊',view/2,h*.42);
 }
 g.restore();
}

// 挂入 srTick21、windWorld23、windFront23、windTargets23、windInteract23 与 windComplete24
{
 const origTick55=srTick21;
 srTick21=function(dt){
  origTick55(dt);
  if(level===4&&M55)mirrorTick55(dt);
  if(level===3&&wind23){
   if(ch4To5Glide55){
    ch4To5Glide55.t+=dt;
    const k=Math.min(1,ch4To5Glide55.t/ch4To5Glide55.dur);
    if(player){
     player.x=ch4To5Glide55.startX+k*520;
     player.y=ch4To5Glide55.startY-Math.sin(k*Math.PI)*95+k*115;
     player.vx=180;player.vy=0;player.face=1;player.inv=1;
     if(Math.random()<dt*22)burst(player.x,player.y+22,'#d4fcff',1);
    }
    if(k>=1){
     ch4To5Glide55=null;
     windWrite23();
     menu21.launch({chapter:4,resume:true},{direct:true});
    }
   }else if(wind23.inRoom==null&&player&&player.x>19165&&player.y<360){
    // 从观风台栈道直接向东乘风跃出云海，也会自动触发「驭风入镜」！
    startWindToMirrorGlide55();
   }
  }
 };
}

if(typeof windSafeTick23==='function'){
 const os55=windSafeTick23;
 windSafeTick23=function(dt){if(ch4To5Glide55)return;return os55(dt)};
}
if(typeof windWorld23==='function'){
 const ow55=windWorld23;
 windWorld23=function(){ow55();drawWindToMirrorGate55()};
}
if(typeof windFront23==='function'){
 const of55=windFront23;
 windFront23=function(view,h){of55(view,h);drawWindToMirrorOverlay55(view,h)};
}
if(typeof windTargets23==='function'){
 const ot55=windTargets23;
 windTargets23=function(){
  const list=ot55();
  if(wind23&&wind23.inRoom==null&&player&&Math.abs(player.x+player.w/2-19060)<82&&Math.abs(player.y+player.h-220)<55){
   list.unshift({k:'toMirror55',label:'点亮引潮风灯 · 驭风滑翔前往第五章《镜海回廊》'});
  }
  return list;
 };
}
if(typeof windInteract23==='function'){
 const oi55=windInteract23;
 windInteract23=function(){
  if(playing&&level===3&&wind23&&!tutorialOpen455&&windTargets23()[0]?.k==='toMirror55'){
   startWindToMirrorGlide55();return;
  }
  return oi55();
 };
}
if(typeof windComplete24==='function'){
 windComplete24=function(){
  windWrite23();playing=false;won=true;stopBgm();menu.classList.remove('hide');
  const got=collect.filter(c=>c.got).length;
  menu21.result('风下长街 · 钟声送信',`你读懂了风，修好了索道，让崖下那扇窗重新亮起。<br>观风台尽头的云雾已经散开——下方是一片水天一色的镜海。<br>星屑 ${got} / ${collect.length} · 旅程 ${Math.floor(time/60)} 分 ${Math.floor(time%60)} 秒`,4,'乘风前往第五章 · 镜海回廊');
  document.querySelector('#returnChapters')?.classList.add('hide');
  if(windAction23El)windAction23El.classList.add('hide');
 };
}

// 3) 星引（G 键）与左上目标栏支持第五章智能指路（必须返回 text 字段！）
if(typeof srGuideTarget21==='function'){
 const og55=srGuideTarget21;
 srGuideTarget21=function(){
  if(level===4&&M55){
   if(!mirrorFlag55('underObelisk')){
    if(M55.realm==='under')return {x:6960,y:1260,text:'前往圣殿外庭'};
    return {x:3680,y:420,text:'前往潮汐拱廊「月井镜池」潜入潜镜深殿'};
   }
   if(!mirrorFlag55('mirrorEcho'))return {x:6920,y:420,text:'由月井 B 前往东翼，向西至中央圣坛领悟镜影步'};
   if(!mirrorFlag55('rainbowSolved'))return {x:4680,y:-820,text:'攀上琉璃钟顶 · 挥剑旋转棱镜合束虹光'};
   if(!mirrorFlag55('twinSolved'))return {x:9600,y:265,text:'在双面镜厅与星光倒影同步解开晶镜门'};
   if(!M55.s.cleared)return {x:14920,y:420,text:'步过黑镜长堤 · 迎战「潮汐观测者」'};
   return {x:14920,y:420,text:'镜海已迎黎明 · 自由探索余下星屑与秘境'};
  }
  return og55();
 };
}

// 4) 羊皮纸手绘地图：动态生成第五章《镜海回廊》完整地理坐标、星灯、月井与九大区域名网格！
if(typeof MAP37_GEO!=='undefined'&&typeof M37_REG!=='undefined'&&M37_REG[4]){
 const layout=mirrorBuildLayout55();
 const plats=layout.filter(b=>!b.bossWall55&&!b.bossShard55).map(b=>[
  Math.round(b.x),Math.round(b.y),Math.round(b.w),Math.round(Math.min(b.h,48)),
  b.kintsugi55?'c':b.reflectTruth55?'p':b.twinGate55?'s':b.specialShortcut08?'p':''
 ]);
 for(const [x,w,y] of [...M94_STEPS,...M94_LEDGES,[4680,240,945],[4960,320,945],[4390,180,1060],[5130,185,1080],[6160,1440,1260],[20000,6800,1520]])
  plats.push([x,y,w,30,'']);
 if(mirrorFlag55('oceanBell95'))plats.push([4570,1060,560,22,'p']);
 if(mirrorFlag55('galleryPrism95'))plats.push([22370,1179,270,22,'p']);
 const zones=[...M55_ZONES,{name:'汐莲海径',x0:3980,x1:6160,y0:540,y1:1980},
  ...M94_WINGS.map((name,i)=>({name,x0:20000+i*1360,x1:21360+i*1360,y0:540,y1:1980}))];
 const labels=zones.map(z=>[z.name,Math.round((z.x0+z.x1)/2),z.y0>500?1200:z.y1<0?-820:260]);
 const lamps=M55_LAMPS.map(l=>[l.x,l.y,l.name,l.id]);
 const gates=M55_WELLS.map(w=>[w.x,w.y,w.name,w.id]);
 gates.push([6960,1260,'进入沉穹银殿','court94'],[20190,1520,'返回外庭','hall94'],[24760,1520,'主神镜','altar94']);
 const S=400,gx0=0,gy0=-4,gw=67,gh=9;
 const names=['',...zones.map(z=>z.name)];
 const arr=[];
 for(let j=0;j<gh;j++){
  for(let i=0;i<gw;i++){
   const wx=(gx0+i+.5)*S,wy=(gy0+j+.5)*S;
   const zIdx=zones.findIndex(z=>wx>=z.x0&&wx<z.x1&&wy>=z.y0&&wy<z.y1);
   arr.push(zIdx>=0?zIdx+1:0);
  }
 }
 MAP37_GEO[4]={
  bounds:[0,-1300,26800,1920],
  rects:plats,labels,lamps,gates,marks:[],decor:{},
  grid:{S,gx0,gy0,gw,gh,names,cells:arr.join(','),arr}
 };
 const R=M37_REG[4];
 [R.bx0,R.by0,R.bx1,R.by1]=MAP37_GEO[4].bounds;
 R.mx0=R.ox;R.my0=R.oy;R.mx1=R.ox+(R.bx1-R.bx0)*R.s;R.my1=R.oy+(R.by1-R.by0)*R.s;
}
