// ================= v4.7.0 · 第四章《风下长街》：接入、结算与新内容 =================
levelName[3]='第四章：风下长街';
{const srt=srTick21;srTick21=function(dt){srt(dt);if(level===3&&wind23)windTick23(dt)}}
// 通关：负铃风鸢落败、钟声响起之后
function windComplete24(){
 windWrite23();playing=false;won=true;stopBgm();menu.classList.remove('hide');
 const got=collect.filter(c=>c.got).length;
 menu21.result('风下长街 · 钟声送信',`你读懂了风，修好了索道，让崖下那扇窗重新亮起。<br>星屑 ${got} / ${collect.length} · 旅程 ${Math.floor(time/60)} 分 ${Math.floor(time%60)} 秒`,0,'回到主菜单');
 document.querySelector('#returnChapters')?.classList.add('hide');if(windAction23El)windAction23El.classList.add('hide');
}
// ---------- 新增存档点：镇口索道站（坐过索道后点亮，离钟塔最近） ----------
WIND_LAMPS23.push({id:'lt',x:3420,y:150,name:'镇口索道站'});
// ---------- 街景装饰（预览82：彩带两端实打实拴在屋脊木旗杆上，绝不悬空断在蓝天里！） ----------
const WIND_BUNTING24=[[1030,2020,268,376,386],[2475,3030,295,392,472]];
const WIND_MILLS24=[[1530,350],[4370,365],[5600,280],[8640,320]];
function windDecor24(){
 for(const [x0,x1,y,b0,b1] of WIND_BUNTING24){if(!wVisible(x0-20,x1+20,y-30,Math.max(b0,b1)+20))continue;const wv=Math.max(-1,Math.min(1,windLocalX23((x0+x1)/2,y)/400));
  g.save();
  // 两端屋脊木旗杆 + 铜顶珠（给彩带真实物理挂点！）
  for(const [px,by] of [[x0,b0],[x1,b1]]){
   g.fillStyle='#5a3b26';g.fillRect(px-3,y-8,6,by-y+12);
   g.fillStyle='#8c6242';g.fillRect(px-2,y-8,2,by-y+10);
   g.fillStyle='#d8ab56';g.beginPath();g.arc(px,y-10,4.5,0,7);g.fill();
   g.fillStyle='#3f281a';g.fillRect(px-6,by,12,5);
  }
  g.strokeStyle='rgba(120,96,72,.72)';g.lineWidth=1.4;g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo((x0+x1)/2,y+28,x1,y);g.stroke();
  const cols=['#e07b68','#e8c56b','#6db7ae','#f5ecda'];
  for(let x=x0+20,i=0;x<x1-16;x+=36,i++){const t=(x-x0)/(x1-x0),yy=y+Math.sin(t*Math.PI)*28,sw=Math.sin(time*4+x*.04)*.2+wv*.45;
   g.save();g.translate(x,yy);g.rotate(-sw*.45);g.fillStyle=cols[i%cols.length];g.beginPath();g.moveTo(-7,0);g.lineTo(7,0);g.lineTo(sw*5,15);g.closePath();g.fill();g.restore()}
  g.restore()}
 for(const [x,y] of WIND_MILLS24){if(!wVisible(x-50,x+50,y-80,y+10))continue;const sp=time*(1.2+Math.abs(windLocalX23(x,y))/200);
  g.save();g.fillStyle='#f6efe2';g.fillRect(x-4,y-46,8,46);g.translate(x,y-46);
  for(let k=0;k<4;k++){g.save();g.rotate(sp+k*Math.PI/2);g.fillStyle=k%2?'#ff6b5a':'#fff6e8';g.beginPath();g.moveTo(0,0);g.lineTo(6,-4);g.lineTo(30,-6);g.lineTo(30,4);g.closePath();g.fill();g.restore()}
  g.fillStyle='#8a5a3a';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore()}
}
function windBreak24(){ // 街口风帆脚下的挡风矮墙：躲在后面就能去转风帆
 if(!wVisible(4560,4740,520,620))return;g.save();windTexture39('t_stone',4720,560,22,50);g.fillStyle='#fff6e4';g.fillRect(4720,558,22,3);g.fillStyle='#7cc46a';g.fillRect(4718,556,26,3);g.restore()}
{const wb=windBackdrop23;windBackdrop23=function(){wb();windDecor24();windBreak24()}}

// ---------- 风羽：滑翔（追风邮路的奖励） ----------
// 空中按住跳跃键：下落变慢，风对你的推力加大，上升气流托得更高。
function windGliding24(){const p=player;return level===3&&windFlag23('feather')&&!p.on&&p.vy>0&&(input('jump'))&&!wind23?.ride}
function windGlideTick24(dt){
 const active=windGliding24(),glide=wind23.glide||0;
 wind23.glide=active?Math.min(1,glide+dt*6):Math.max(0,glide-dt*5);
 if(active)player.vy=Math.min(player.vy,92);
}
function windGlideDraw24(){const k=wind23?.glide||0;if(k<=0)return;const p=player,x=p.x+p.w/2,y=p.y-8;
 g.save();g.globalAlpha=k;g.translate(x,y);g.rotate(Math.sin(time*6)*.06);
 g.fillStyle='#fff6e8';g.beginPath();g.moveTo(-34,6);g.quadraticCurveTo(0,-26,34,6);g.quadraticCurveTo(0,-6,-34,6);g.fill();
 g.fillStyle='#ff9f6b';g.beginPath();g.moveTo(-34,6);g.quadraticCurveTo(-17,-12,0,-10);g.quadraticCurveTo(-16,-2,-34,6);g.fill();
 g.strokeStyle='#8a6a4a';g.lineWidth=1.2;g.beginPath();g.moveTo(-30,6);g.lineTo(-6,26);g.moveTo(30,6);g.lineTo(6,26);g.stroke();g.restore()}

// ================= 风系新怪 =================
// 纸鸢：顺着风飘；发现你后先拉出一条虚线瞄准（0.7 秒），再沿虚线俯冲。被打中会撕破。
// 蒲公英绒团：跟着风漂。靠近时先鼓起来（0.5 秒），然后炸成一圈种子。踩它下劈会被弹得特别高。
// 风铃精：挂在檐下。发光 0.6 秒后摇响，贴着地面朝两边推出声浪——跳过去。
let windMobs24=[];
function windMob24(t,x,y,extra={}){return {t,x,y,hx:x,hy:y,hp:t==='chime'?2:t==='kite'?2:1,flash:0,st:'idle',T:Math.random()*1.5,ph:Math.random()*6.28,alive:true,vx:0,vy:0,...extra}}
function windMobBox24(m){if(m.t==='kite')return {x:m.x-26,y:m.y-26,w:52,h:52};if(m.t==='puff')return {x:m.x-22,y:m.y-22,w:44,h:44};return {x:m.x-24,y:m.y-20,w:48,h:m.t==='chime'?80:48}}
function windMobsInit24(){
 windMobs24=[];
 // 预览80：钟心镇安全区 (x=900..3760) 零怪物！野外风系生态怪保持舒适可触及高度，彻底告别“跳起来都砍不到”！
 const M=(...a)=>windMobs24.push(windMob24(...a));
 M('puff',4480,310,{drift:1,big:1});M('kite',5180,200);M('puff',6100,400,{drift:1,big:1});M('kite',6600,415);
 M('puff',7230,340,{drift:1,big:1});M('kite',7560,260);M('puff',7900,340,{drift:1,big:1});M('chime',8480,520);M('kite',9150,435);
}
function windKiteRecover24(m,hit){
 m.st='recover';m.T=hit?.78:1.15;
 m.ox=m.ox??m.hx;m.hx=Math.max(m.ox-180,Math.min(m.ox+180,m.x));
 // 预览80：受击仅轻度水平击退硬直，绝不再往天上乱飞逃跑！
 m.vx=hit?Math.sign(m.x-player.x)*85:0;m.vy=hit?-16:0;
}
function windMobHurt24(m,d){m.hp-=d;m.flash=.25;const b=windMobBox24(m);burst(b.x+b.w/2,b.y+b.h/2,m.t==='kite'?'#ffd6b0':m.t==='puff'?'#ffffff':'#ffe9a4',14);shake=Math.max(shake,3);combatHitstop=Math.max(combatHitstop,.04);sfx('impact');
 if(m.t==='kite'&&m.st==='dive')windKiteRecover24(m,true);
 if(m.hp<=0){m.alive=false;burst(b.x+b.w/2,b.y+b.h/2,'#fff6d8',26);if(m.t==='puff')windSeeds24(m.x,m.y,6);tone(m.t==='chime'?988:660,.25,'sine',.04)}}
function windSeeds24(x,y,n){for(let i=0;i<n;i++){const a=-Math.PI/2+(i-(n-1)/2)*.5;enemyShots.push({x,y,vx:Math.cos(a)*150+windLocalX23(x,y)*.2,vy:Math.sin(a)*150,life:2.6,r:6,col:'#fffbe8',kind:'seed24'})}}
function windMobsTick24(dt){
 const p=player,px=p.x+p.w/2,py=p.y+p.h/2;
 for(const m of windMobs24){if(!m.alive||m.recoil73&&stepRecoil73(m,dt))continue;
  m.flash=Math.max(0,m.flash-dt);m.T-=dt;m.ph+=dt;
  const dx=px-m.x,dy=py-m.y,dist=Math.hypot(dx,dy);
  if(m.t==='kite'){
   const wx=m.wx||0;
   m.wx=wx+(windLocalX23(m.hx,m.hy)*.12-wx)*(1-Math.exp(-dt*4));
   if(m.st==='idle'||m.st==='recover'){
    const aimX=m.hx+Math.sin(m.ph*.8)*40+m.wx,aimY=m.hy+Math.sin(m.ph*1.7)*16;
    const a=1-Math.exp(-dt*2.5);
    m.x+=(aimX-m.x)*a;m.y+=(aimY-m.y)*a;
    if(m.st==='recover'){
     const decay=Math.exp(-dt*7);
     m.x+=m.vx*(1-decay)/7;m.y+=m.vy*(1-decay)/7;
     m.vx*=decay;m.vy*=decay;
     if(m.T<=0){m.st='idle';m.T=1.2}
    }else if(dist<410&&m.T<=0){m.st='aim';m.T=.95;m.ax=px;m.ay=py}
   }
   else if(m.st==='aim'){m.ax+=(px-m.ax)*Math.min(1,dt*1.8);m.ay+=(py-m.ay)*Math.min(1,dt*1.8);if(m.T<=0){m.st='dive';m.T=.68;const a=Math.atan2(m.ay-m.y,m.ax-m.x);m.vx=Math.cos(a)*360;m.vy=Math.sin(a)*360;tone(520,.12,'triangle',.03)}}
   else if(m.st==='dive'){
    const nx=m.x+m.vx*dt,ny=m.y+m.vy*dt;
    if(windSolidAt23({x:nx-6,y:ny-6,w:12,h:12}))windKiteRecover24(m,false);
    else{m.x=nx;m.y=ny;if(m.T<=0)windKiteRecover24(m,false)}
   }
   if(m.st==='dive'&&p.inv<=0&&overlap(p,windMobBox24(m)))hurt();
  }else if(m.t==='puff'){
   // 预览86：修复 m.ph*(1.8+near*2.4) 相位自激鬼畜抽搐 Bug -> 改为逐帧累加独立平滑相位 m.bobPh！
   const near=Math.max(0,1-dist/260);
   m.bobPh=(m.bobPh??m.ph)+dt*(1.8+near*2.2);
   if(m.drift){const wv=windLocalX23(m.x,m.y);m.x+=(wv*.15)*dt;m.x+=(m.hx-m.x)*dt*.45;m.y=m.hy+Math.sin(m.bobPh)*(12+near*5)}
   m.face82=dx>=0?1:-1;
   if(m.st==='idle'&&dist<70&&!m.big){m.st='swell';m.T=.5}
   if(m.st==='swell'&&m.T<=0){m.alive=false;windSeeds24(m.x,m.y,7);burst(m.x,m.y,'#ffffff',20);tone(880,.15,'sine',.03)}
  }else if(m.t==='chime'){
   if(m.st==='idle'&&m.T<=0&&dist<520){m.st='glow';m.T=.6}
   if(m.st==='glow'&&m.T<=0){m.st='idle';m.T=2.6;const fy=windFloorBelow24(m.x,m.y);for(const d of [-1,1])windWaves24.push({x:m.x,y:fy,d,life:1.6});tone(1175,.4,'sine',.05);tone(1568,.5,'sine',.03)}
  }
 }
 windMobs24=windMobs24.filter(m=>m.alive||m.keep);
 // 声浪
 for(const w of windWaves24){w.life-=dt;w.x+=w.d*300*dt;if(p.inv<=0&&Math.abs(px-w.x)<18&&p.y+p.h>w.y-34&&p.y+p.h<=w.y+6)hurt()}
 windWaves24=windWaves24.filter(w=>w.life>0);
 // 子弹
 for(const s of shots){if(s.life<=0)continue;for(const m of windMobs24){if(!m.alive)continue;const b=windMobBox24(m);if(s.x>b.x&&s.x<b.x+b.w&&s.y>b.y&&s.y<b.y+b.h){s.life=0;windMobHurt24(m,growthShot30(s));break}}}
 // 下劈弹跳：纸鸢、绒团（特别高）、风铃精
 if(typeof POGO24!=='undefined'&&POGO24.t>0&&!POGO24.done){const B=pogoBox24(p);for(const m of windMobs24){if(!m.alive||POGO24.hit.has(m))continue;const b=windMobBox24(m);
  if(b.x<B.x+B.w&&b.x+b.w>B.x&&b.y<B.y+B.h&&b.y+b.h>B.y){POGO24.hit.add(m);const big=m.t==='puff';windMobHurt24(m,growthTestDamage30(1));pogoBounce24(p,m.x,b.y);if(big){p.vy=m.big?-840:-760;burst(m.x,m.y,'#ffffff',18)}break}}}
}
let windWaves24=[];
function windFloorBelow24(x,y){let best=y+400;for(const b of platforms)if(!b.gone&&x>b.x&&x<b.x+b.w&&b.y>y&&b.y<best)best=b.y;return best}
function windMelee24(ox,oy,angle,reach){
 if(level!==3)return;
 for(const m of windMobs24){if(!m.alive)continue;const b=windMobBox24(m);const rad=Math.max(32,Math.max(b.w,b.h)*.62);if(attackArcHits(ox,oy,angle,b.x+b.w/2,b.y+b.h/2,rad,reach+14)){if(Math.sin(angle)>.6&&!player.on)continue;windMobHurt24(m,growthDeal30(b.x+b.w/2,b.y))}}
 if(typeof windDummyHit80==='function')windDummyHit80(ox,oy,angle,reach);
 if(typeof windKiteMelee24==='function')windKiteMelee24(ox,oy,angle,reach);
}
function windMobsDraw24(){
 for(const m of windMobs24){if(!m.alive||!wVisible(m.x-60,m.x+60,m.y-60,m.y+60))continue;const f=m.flash>0;g.save();
  if(m.t==='kite'){
   if(m.st==='aim'){
    g.strokeStyle='rgba(255,78,56,.42)';g.lineWidth=6;g.beginPath();g.moveTo(m.x,m.y);g.lineTo(m.ax,m.ay);g.stroke();
    g.strokeStyle='#fff2b0';g.lineWidth=2;g.setLineDash([8,6]);g.beginPath();g.moveTo(m.x,m.y);g.lineTo(m.ax,m.ay);g.stroke();g.setLineDash([]);
   }
   const ang=m.st==='dive'?Math.atan2(m.vy,m.vx)+Math.PI/2:Math.sin(m.ph*2)*.25;
   g.translate(m.x,m.y);g.rotate(ang);
   g.fillStyle=f?'#ffffff':m.st==='aim'?'#ff8a6a':'#ffcf5a';g.beginPath();g.moveTo(0,-22);g.lineTo(17,0);g.lineTo(0,22);g.lineTo(-17,0);g.closePath();g.fill();
   g.fillStyle=f?'#ffffff':'#ff6b5a';g.beginPath();g.moveTo(0,-22);g.lineTo(17,0);g.lineTo(0,0);g.closePath();g.fill();g.beginPath();g.moveTo(0,22);g.lineTo(-17,0);g.lineTo(0,0);g.closePath();g.fill();
   g.strokeStyle='#7a4a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-22);g.lineTo(0,22);g.moveTo(-17,0);g.lineTo(17,0);g.stroke();
   g.fillStyle='#2a2028';g.beginPath();g.arc(-5,-4,2.2,0,7);g.arc(5,-4,2.2,0,7);g.fill();
   g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(0,22);for(let k=1;k<6;k++)g.lineTo(Math.sin(time*8+k)*6,22+k*8);g.stroke();
   for(let k=1;k<5;k++){g.fillStyle=['#3ab0a8','#ff6b5a'][k%2];g.fillRect(Math.sin(time*8+k*1.2)*6-3,22+k*9,6,3)}
  }else if(m.t==='puff'){
   const s=m.st==='swell'?1+(.5-m.T)*.85:1,r=(m.big?18:15)*s,hop=Math.sin(m.ph*3.6)*2.5,fc=m.face82||1;
   g.translate(m.x,m.y+hop);
   // 清晰可辨的敌意/可下劈暖光环（与背景纯白风车一眼区分！）
   g.strokeStyle=m.st==='swell'?'rgba(255,108,82,.82)':'rgba(255,198,96,.62)';
   g.lineWidth=2.2;g.setLineDash([5,4]);g.beginPath();g.arc(0,0,r+9+Math.sin(time*4.5+m.ph)*2,0,7);g.stroke();g.setLineDash([]);
   // 外圈蒲公英绒冠小瓣
   for(let k=0;k<12;k++){
    const a=k/12*6.28+Math.sin(m.ph*1.4)*.15;
    g.strokeStyle='rgba(255,246,228,.85)';g.lineWidth=1.4;
    g.beginPath();g.moveTo(Math.cos(a)*(r*.55),Math.sin(a)*(r*.55));g.lineTo(Math.cos(a)*(r+4),Math.sin(a)*(r+4));g.stroke();
    g.fillStyle=f?'#ffe4a8':m.st==='swell'?'#ffd4b8':'#fffbf0';
    g.beginPath();g.arc(Math.cos(a)*(r+5),Math.sin(a)*(r+5),3.4,0,7);g.fill();
   }
   // 圆润小风灵身子 + 一对小绒耳
   const bg=g.createRadialGradient(-3,-4,2,0,0,r);
   bg.addColorStop(0,f?'#ffffff':'#fffdf6');bg.addColorStop(.72,f?'#ffe2a4':m.st==='swell'?'#ffcfad':'#f5e4be');bg.addColorStop(1,'#d4a65a');
   g.fillStyle=bg;g.beginPath();g.arc(0,0,r*.82,0,7);g.fill();
   g.strokeStyle='#8a5f32';g.lineWidth=1.4;g.stroke();
   // 头顶两簇萌系晃动小触绒
   const earW=Math.sin(m.ph*5)*3;
   g.strokeStyle='#8a5f32';g.lineWidth=1.6;g.beginPath();g.moveTo(-5,-r*.72);g.quadraticCurveTo(-9+earW,-r-7,-12+earW,-r-9);g.moveTo(5,-r*.72);g.quadraticCurveTo(9+earW,-r-7,12+earW,-r-9);g.stroke();
   g.fillStyle='#ff9a6a';g.beginPath();g.arc(-12+earW,-r-9,2.8,0,7);g.arc(12+earW,-r-9,2.8,0,7);g.fill();
   // 眨眼小豆眼 + 粉腮红（面向玩家！）
   const blink=(m.ph%3.2)>3.06;
   g.fillStyle='#2a1e1a';
   if(blink){g.fillRect(fc*2-7,-2,4,1.6);g.fillRect(fc*2+3,-2,4,1.6);}
   else{g.beginPath();g.arc(fc*2-5,-2,2.4,0,7);g.arc(fc*2+5,-2,2.4,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(fc*2-5.6,-2.8,.8,0,7);g.arc(fc*2+4.4,-2.8,.8,0,7);g.fill();}
   g.fillStyle='rgba(255,126,112,.58)';g.beginPath();g.ellipse(fc*2-8.5,2.5,2.8,1.7,0,0,7);g.ellipse(fc*2+8.5,2.5,2.8,1.7,0,0,7);g.fill();
   if(m.st==='swell'){g.strokeStyle='#ff6b4a';g.lineWidth=2;g.beginPath();g.arc(fc*2,3,3.5,0,7);g.stroke();}
  }else{
   const sw=Math.sin(time*2+m.hx)*.08+(m.st==='glow'?Math.sin(time*40)*.15:0);
   g.strokeStyle='#8a6a4a';g.lineWidth=1.5;g.beginPath();g.moveTo(m.x,m.hy-26);g.lineTo(m.x,m.y-8);g.stroke();
   g.translate(m.x,m.y-8);g.rotate(sw);
   if(m.st==='glow'){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.8;g.drawImage(sc22GlowGold,-40,-20,80,80);g.restore()}
   g.fillStyle=f?'#ffffff':'#7fd6e8';g.beginPath();g.moveTo(-15,30);g.quadraticCurveTo(-14,0,0,0);g.quadraticCurveTo(14,0,15,30);g.closePath();g.fill();
   g.fillStyle='#3a8aa0';g.fillRect(-16,28,32,4);g.fillStyle='#ffe28a';g.beginPath();g.arc(0,36,4,0,7);g.fill();
   g.fillStyle='#24324a';g.beginPath();g.arc(-5,14,2,0,7);g.arc(5,14,2,0,7);g.fill();
   g.strokeStyle='#ff9fb2';g.lineWidth=2;g.beginPath();g.moveTo(0,40);g.lineTo(Math.sin(time*3)*5,58);g.stroke();g.fillStyle='#ff9fb2';g.fillRect(Math.sin(time*3)*5-5,56,10,14);
  }
  g.restore()}
 for(const w of windWaves24){if(!wVisible(w.x-40,w.x+40,w.y-60,w.y+10))continue;const a=Math.min(1,w.life*1.4);g.save();g.globalAlpha=a;
  // 预览80：高对比青深边 + 暖金核声浪，在明朗蓝天下也清晰锐利一眼可躲！
  for(let k=0;k<3;k++){
   g.strokeStyle='#1c5f76';g.lineWidth=5.5-k;
   g.beginPath();g.ellipse(w.x-w.d*k*11,w.y-18,7+k*4,20-k*3,0,w.d>0?-Math.PI/2:Math.PI/2,w.d>0?Math.PI/2:Math.PI*1.5);g.stroke();
   g.strokeStyle='#ffe99c';g.lineWidth=2.4-k*.4;
   g.beginPath();g.ellipse(w.x-w.d*k*11,w.y-18,7+k*4,20-k*3,0,w.d>0?-Math.PI/2:Math.PI/2,w.d>0?Math.PI/2:Math.PI*1.5);g.stroke();
  }
  g.restore()}
}

// ================= 特色房间一：追风邮路（预览80：摊位避开房门、8环高对比金红顺滑登墙、终点不掉进怪物房！） =================
const WIND_RACE24={x:3615,rings:[[3810,545],[3990,450],[4180,320],[4420,250],[4660,330],[4745,210],[4940,260],[5170,290]],limit:34};
function windRaceStart24(){wind23.race={i:0,t:WIND_RACE24.limit,fx:0};windSay23('追风邮路 · 出发！顺着金红风环一路冲上风帆高墙（共 '+WIND_RACE24.rings.length+' 环）',3);tone(784,.2,'triangle',.05);setTimeout(()=>tone(988,.25,'triangle',.05),160)}
function windRaceTick24(dt){
 const R=wind23.race;if(!R)return;R.t-=dt;R.fx=Math.max(0,R.fx-dt);
 const p=player,[rx,ry]=WIND_RACE24.rings[R.i];
 if(Math.hypot(p.x+p.w/2-rx,p.y+p.h/2-ry)<58){R.i++;R.fx=.35;burst(rx,ry,'#ffe69c',20);tone(660+R.i*60,.15,'sine',.05);
  if(R.i>=WIND_RACE24.rings.length){const used=WIND_RACE24.limit-R.t,best=wind23.s.raceBest;wind23.race=null;if(!best||used<best)wind23.s.raceBest=Math.round(used*10)/10;
   const first=!windFlag23('feather');windSet23('feather');burst(p.x,p.y,'#fff0c0',40);tone(1046,.4,'sine',.05);
   openDialogue18('风信童',first?['跑到了！'+used.toFixed(1)+' 秒，比我还快！','这根「风羽」给你。在空中按住跳跃键，就能像风筝一样慢慢滑下来。','有风的地方，它会带着你飘得更远。']:['又跑到了！这次 '+used.toFixed(1)+' 秒。'+(best&&used<best?'破纪录啦！':'最好成绩是 '+best+' 秒。')]);return}}
 if(R.t<=0){wind23.race=null;windSay23('风停了 · 没赶上 —— 回到邮路摊再试一次',3);tone(220,.3,'triangle',.04)}
}
function windRaceDraw24(){
 const R=wind23.race;
 const x=WIND_RACE24.x;if(wVisible(x-90,x+120,450,620)){g.save();g.fillStyle='#a8743e';g.fillRect(x-52,562,7,48);g.fillRect(x+45,562,7,48);g.fillStyle='#e5a93e';g.beginPath();g.moveTo(x-62,562);g.lineTo(x+62,562);g.lineTo(x+52,534);g.lineTo(x-52,534);g.closePath();g.fill();
  for(let k=0;k<6;k++){g.fillStyle=k%2?'#fff6e6':'#c85242';g.fillRect(x-60+k*20,562,20,7)}
  g.fillStyle='#fff6e4';g.fillRect(x-42,575,84,21);g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#8c3520';g.fillText('追风邮路',x,590);
  const kx=x+80,ky=610;g.fillStyle='#3d5c9a';g.beginPath();g.moveTo(kx-10,ky);g.lineTo(kx-8,ky-26);g.lineTo(kx+8,ky-26);g.lineTo(kx+10,ky);g.closePath();g.fill();g.fillStyle='#f6e6d6';g.beginPath();g.arc(kx,ky-36,9,0,7);g.fill();g.fillStyle='#4a3428';g.beginPath();g.arc(kx,ky-40,9,Math.PI,0);g.fill();
  g.strokeStyle='#8a6a4a';g.lineWidth=1.5;g.beginPath();g.moveTo(kx+12,ky-20);g.lineTo(kx+14,ky-52);g.stroke();g.translate(kx+14,ky-54);g.rotate(time*6);for(let k=0;k<4;k++){g.rotate(Math.PI/2);g.fillStyle=['#e06a5a','#f2c348','#4fb0a8','#7a8cff'][k];g.beginPath();g.moveTo(0,0);g.lineTo(10,-3);g.lineTo(8,6);g.closePath();g.fill()}
  g.restore();g.save();g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='rgba(20,30,48,.82)';g.fillRect(kx-24,ky-83,48,16);g.fillStyle='#fff4dc';g.fillText('风信童',kx,ky-71);g.restore()}
 if(!R)return;
 // 环间柔和引导虚线，一眼看懂下一步飞向哪
 g.save();g.strokeStyle='rgba(255,214,122,.58)';g.lineWidth=2.5;g.setLineDash([7,8]);g.beginPath();
 for(let i=R.i;i<WIND_RACE24.rings.length;i++){const [rx,ry]=WIND_RACE24.rings[i];i===R.i?g.moveTo(rx,ry):g.lineTo(rx,ry);}
 g.stroke();g.setLineDash([]);g.restore();
 WIND_RACE24.rings.forEach(([rx,ry],i)=>{if(i<R.i||!wVisible(rx-70,rx+70,ry-70,ry+70))return;const cur=i===R.i;g.save();g.globalAlpha=cur?1:.45;
  const rScale=cur?Math.sin(time*6)*3:0;
  g.strokeStyle=cur?'#c8422e':'#2f6b82';g.lineWidth=cur?7:4;g.beginPath();g.ellipse(rx,ry,32+rScale,44+rScale,0,0,7);g.stroke();
  g.strokeStyle=cur?'#ffe89a':'#d8f4ff';g.lineWidth=cur?3.2:2;g.beginPath();g.ellipse(rx,ry,26+rScale,38+rScale,0,0,7);g.stroke();
  g.fillStyle='rgba(18,32,52,.82)';g.beginPath();g.arc(rx,ry,13,0,7);g.fill();
  g.font='bold 14px system-ui';g.textAlign='center';g.fillStyle='#ffe89c';g.fillText(String(i+1),rx,ry+5);g.restore()});
 const [nx,ny]=WIND_RACE24.rings[R.i]||[0,0],p=player,a=Math.atan2(ny-(p.y+p.h/2),nx-(p.x+p.w/2));g.save();g.translate(p.x+p.w/2+Math.cos(a)*46,p.y+p.h/2+Math.sin(a)*46);g.rotate(a);g.fillStyle='#c8422e';g.beginPath();g.moveTo(13,0);g.lineTo(-7,-9);g.lineTo(-7,9);g.closePath();g.fill();g.fillStyle='#ffe89c';g.beginPath();g.moveTo(9,0);g.lineTo(-4,-5);g.lineTo(-4,5);g.closePath();g.fill();g.restore();
}
function windRaceHud24(view){const R=wind23.race;if(!R)return;g.save();g.font='bold 18px system-ui';g.textAlign='center';const t='追风邮路 · '+Math.max(0,R.t).toFixed(1)+' 秒 · '+R.i+' / '+WIND_RACE24.rings.length;
 g.fillStyle='rgba(20,40,70,.72)';const w=g.measureText(t).width+36;g.fillRect(view/2-w/2,74,w,32);g.fillStyle=R.t<8?'#ffb08a':'#ffeaa8';g.fillText(t,view/2,96);g.restore()}

// ================= 特色房间二：纸鸢之巷（预览80：不再跳下来偷袭锁死！改为巷口风铃战牌主动按 R 开启，且波次舒适零史莱姆！） =================
const WIND_ARENA24={x0:5320,x1:5980,gates:[5300,5990],bellX:5620};
function windArenaStart80(){
 if(wind23.arena||wind23.race||windFlag23('arena'))return;
 wind23.arena={wave:0,wait:.9,gust:0,gdir:1,gT:3.5};
 for(const x of WIND_ARENA24.gates)platforms.push({x,y:180,w:22,h:430,kind:'sheet24',w23:1,arenaGate24:1});
 windSay23('☁ 纸鸢之巷试炼开启 —— 彩幔落下了！',2.6);shake=Math.max(shake,4);tone(330,.3,'triangle',.05);
}
function windArenaTick24(dt){
 const A=wind23.arena,p=player;
 if(!A)return;
 if(p.hp<=0)return;
 if(A.wave>=2){A.gT-=dt;if(A.gT<=0){A.gust=A.gust?0:1;A.gT=A.gust?2.0:2.8;if(A.gust)A.gdir=-A.gdir}
  if(A.gust&&!p.dash){const nx=p.x+A.gdir*190*dt*(p.on?.7:1);if(!windSolidAt23({x:nx,y:p.y+2,w:p.w,h:p.h-4}))p.x=nx}}
 const left=windMobs24.filter(m=>m.arena&&m.alive).length+enemies.filter(e=>e.arena24&&e.alive).length;
 if(left>0)return;A.wait-=dt;if(A.wait>0)return;
 A.wave++;A.wait=1.2;
 const M=(...a)=>{const m=windMob24(...a);m.arena=1;windMobs24.push(m)};
 if(A.wave===1){M('kite',5480,450);M('kite',5790,450);windSay23('第一波 · 纸鸢 —— 看亮线躲俯冲，落地即可斩落',2.6)}
 else if(A.wave===2){M('puff',5520,450,{drift:1,big:1});M('puff',5780,450,{drift:1,big:1});M('kite',5650,420);windSay23('第二波 · 借蒲公英下劈弹起，趁机斩落纸鸢',2.6)}
 else if(A.wave===3){M('chime',5480,520);M('chime',5820,520);M('kite',5650,435);windSay23('第三波 · 风铃精 —— 跳起躲开金色声浪',2.6)}
 else{wind23.arena=null;windSet23('arena');platforms=platforms.filter(b=>!b.arenaGate24);
  for(const [x,y] of [[5480,440],[5600,390],[5720,440],[5840,390]]){const key='a24:'+x;if(!collect.some(c=>c.key===key)){collect.push({x,y,key,got:false});total=collect.length}}
  windSay23('纸鸢之巷 · 清空！彩幔收起，获赠四枚星屑与小镇委托进度',3.6);burst(5650,500,'#fff0c0',40);tone(784,.3,'sine',.05);setTimeout(()=>tone(1046,.4,'sine',.05),220)}
}
function windArenaReset24(){if(wind23.arena){wind23.arena=null;platforms=platforms.filter(b=>!b.arenaGate24);windMobs24=windMobs24.filter(m=>!m.arena);for(const e of enemies)if(e.arena24)e.alive=false}}
function windArenaDraw24(){
 // 未开启前：巷中立一座精致「纸鸢巷 · 风铃战柱」，玩家可自行准备就绪后按 R 挑战
 if(!wind23.arena&&!windFlag23('arena')&&wVisible(5560,5680,470,620)){
  const bx=WIND_ARENA24.bellX,by=610;
  g.save();g.fillStyle='#4a3428';g.fillRect(bx-5,by-104,10,104);g.fillRect(bx-24,by-104,48,7);
  g.fillStyle='#c85242';g.beginPath();g.arc(bx,by-84,12,0,Math.PI*2);g.fill();
  g.fillStyle='#ffe89c';g.beginPath();g.arc(bx,by-84,5,0,Math.PI*2);g.fill();
  g.fillStyle='rgba(20,30,48,.82)';g.fillRect(bx-56,by-132,112,20);
  g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='#ffe8a2';g.fillText('风铃试炼 · R 开启',bx,by-118);
  g.restore();
 }
 for(const b of platforms){if(!b.arenaGate24||!wVisible(b.x-40,b.x+60,b.y,b.y+b.h))continue;const sw=Math.sin(time*2+b.x)*6;g.save();
  g.strokeStyle='#8a6a4a';g.lineWidth=3;g.beginPath();g.moveTo(b.x-30,b.y);g.lineTo(b.x+b.w+30,b.y);g.stroke();
  const cols=b.x<5600?['#ff6b5a','#fff6e8','#ffc93c']:['#3ab0a8','#fff6e8','#7a8cff'];for(let j=0;j<3;j++){const x0=b.x-26+j*26;g.fillStyle=cols[j];g.beginPath();g.moveTo(x0,b.y);g.lineTo(x0+24,b.y);for(let k=1;k<=8;k++){g.lineTo(x0+24+Math.sin(time*2.4+k*.7+j)*k*.9,b.y+k*b.h/8)}for(let k=8;k>=1;k--){g.lineTo(x0+Math.sin(time*2.4+k*.7+j)*k*.9,b.y+k*b.h/8)}g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.08)';g.fillRect(x0,b.y,3,b.h)}
  g.restore()}
 const A=wind23.arena;if(!A||A.wave<2)return;
 for(const x of [5340,5960]){g.save();g.fillStyle='#a8743e';g.fillRect(x-3,470,6,140);const d=A.gust?A.gdir:(A.gT<.7?-A.gdir:0),L=d?46:20;g.fillStyle=A.gust?'#ff6b5a':'#ffc93c';
  g.beginPath();g.moveTo(x,474);g.lineTo(x+(d||1)*L,480+(d?Math.sin(time*12)*4:18));g.lineTo(x,500);g.closePath();g.fill();g.restore()}
}

