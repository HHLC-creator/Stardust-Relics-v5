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
// ---------- 街景装饰：彩旗串、屋顶小风车、花盆 ----------
const WIND_BUNTING24=[[960,1620,330],[1300,1960,300],[2420,3060,360],[3780,4520,320],[5450,6000,300],[8380,8900,300]];
const WIND_MILLS24=[[1420,340],[4380,360],[5560,260],[8640,320]];
function windDecor24(){
 for(const [x0,x1,y] of WIND_BUNTING24){if(!wVisible(x0,x1,y-20,y+60))continue;const wv=Math.max(-1,Math.min(1,windLocalX23((x0+x1)/2,y)/400));
  g.save();g.strokeStyle='#8a6a4a';g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo((x0+x1)/2,y+34,x1,y);g.stroke();
  const cols=['#ff6b5a','#ffc93c','#3ab0a8','#7a8cff','#ff9fc0','#ffffff'];
  for(let x=x0+14,i=0;x<x1-10;x+=26,i++){const t=(x-x0)/(x1-x0),yy=y+Math.sin(t*Math.PI)*34,sw=Math.sin(time*5+x*.05)*.25+wv*.6;
   g.save();g.translate(x,yy);g.rotate(-sw*.5);g.fillStyle=cols[i%cols.length];g.beginPath();g.moveTo(-8,0);g.lineTo(8,0);g.lineTo(sw*6,18);g.closePath();g.fill();g.restore()}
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
function windMobBox24(m){if(m.t==='kite')return {x:m.x-18,y:m.y-20,w:36,h:40};if(m.t==='puff')return {x:m.x-17,y:m.y-17,w:34,h:34};return {x:m.x-18,y:m.y-16,w:36,h:m.t==='chime'?72:40}}
function windMobsInit24(){
 windMobs24=[];
 // 野外（不在怪物房里）：给读风和弹跳用
 const M=(...a)=>windMobs24.push(windMob24(...a));
 M('kite',1500,300);M('kite',3300,300);M('puff',2030,420,{drift:1});M('puff',2280,380,{drift:1,big:1});
 M('chime',4155,534);M('puff',4470,250,{drift:1,big:1});M('kite',5180,150);M('puff',6100,360,{drift:1,big:1});M('kite',6600,240);
 M('puff',7230,330,{drift:1,big:1});M('kite',7560,200);M('puff',7900,330,{drift:1,big:1});M('chime',8480,514);M('kite',9150,380);
}
function windKiteRecover24(m,hit){
 m.st='recover';m.T=hit?1.3:1.4;
 m.ox=m.ox??m.hx;m.hx=Math.max(m.ox-260,Math.min(m.ox+260,m.x));
 m.vx=hit?Math.sign(m.x-player.x)*130:0;m.vy=hit?-72:0;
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
    }else if(dist<380&&m.T<=0){m.st='aim';m.T=.7;m.ax=px;m.ay=py}
   }
   else if(m.st==='aim'){m.ax+=(px-m.ax)*Math.min(1,dt*2);m.ay+=(py-m.ay)*Math.min(1,dt*2);if(m.T<=0){m.st='dive';m.T=.62;const a=Math.atan2(m.ay-m.y,m.ax-m.x);m.vx=Math.cos(a)*540;m.vy=Math.sin(a)*540;tone(520,.12,'triangle',.03)}}
   else if(m.st==='dive'){
    const nx=m.x+m.vx*dt,ny=m.y+m.vy*dt;
    if(windSolidAt23({x:nx-6,y:ny-6,w:12,h:12}))windKiteRecover24(m,false);
    else{m.x=nx;m.y=ny;if(m.T<=0)windKiteRecover24(m,false)}
   }
   if(m.st==='dive'&&p.inv<=0&&overlap(p,windMobBox24(m)))hurt();
  }else if(m.t==='puff'){
   if(m.drift){const wv=windLocalX23(m.x,m.y);m.x+=(wv*.15)*dt;m.x+=(m.hx-m.x)*dt*.4;m.y=m.hy+Math.sin(m.ph*1.3)*12}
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
 for(const m of windMobs24){if(!m.alive)continue;const b=windMobBox24(m);if(attackArcHits(ox,oy,angle,b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)*.45,reach)){if(Math.sin(angle)>.6&&!player.on)continue;windMobHurt24(m,growthDeal30(b.x+b.w/2,b.y))}}
 if(typeof windKiteMelee24==='function')windKiteMelee24(ox,oy,angle,reach);
}
function windMobsDraw24(){
 for(const m of windMobs24){if(!m.alive||!wVisible(m.x-60,m.x+60,m.y-60,m.y+60))continue;const f=m.flash>0;g.save();
  if(m.t==='kite'){
   if(m.st==='aim'){g.strokeStyle='rgba(255,90,70,.75)';g.lineWidth=2;g.setLineDash([8,8]);g.beginPath();g.moveTo(m.x,m.y);g.lineTo(m.ax,m.ay);g.stroke();g.setLineDash([])}
   const ang=m.st==='dive'?Math.atan2(m.vy,m.vx)+Math.PI/2:Math.sin(m.ph*2)*.25;
   g.translate(m.x,m.y);g.rotate(ang);
   g.fillStyle=f?'#ffffff':m.st==='aim'?'#ff8a6a':'#ffcf5a';g.beginPath();g.moveTo(0,-22);g.lineTo(17,0);g.lineTo(0,22);g.lineTo(-17,0);g.closePath();g.fill();
   g.fillStyle=f?'#ffffff':'#ff6b5a';g.beginPath();g.moveTo(0,-22);g.lineTo(17,0);g.lineTo(0,0);g.closePath();g.fill();g.beginPath();g.moveTo(0,22);g.lineTo(-17,0);g.lineTo(0,0);g.closePath();g.fill();
   g.strokeStyle='#7a4a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-22);g.lineTo(0,22);g.moveTo(-17,0);g.lineTo(17,0);g.stroke();
   g.fillStyle='#2a2028';g.beginPath();g.arc(-5,-4,2.2,0,7);g.arc(5,-4,2.2,0,7);g.fill();
   g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(0,22);for(let k=1;k<6;k++)g.lineTo(Math.sin(time*8+k)*6,22+k*8);g.stroke();
   for(let k=1;k<5;k++){g.fillStyle=['#3ab0a8','#ff6b5a'][k%2];g.fillRect(Math.sin(time*8+k*1.2)*6-3,22+k*9,6,3)}
  }else if(m.t==='puff'){
   const s=m.st==='swell'?1+(.5-m.T)*.8:1,r=(m.big?20:16)*s;
   g.globalAlpha=.9;for(let k=0;k<14;k++){const a=k/14*6.28+m.ph*.3;g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.2;g.beginPath();g.moveTo(m.x,m.y);g.lineTo(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r);g.stroke();g.fillStyle=f?'#ffe0a0':'#ffffff';g.beginPath();g.arc(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r,3.2,0,7);g.fill()}
   g.globalAlpha=1;g.fillStyle=m.big?'#ffd34d':'#c9a86a';g.beginPath();g.arc(m.x,m.y,5,0,7);g.fill();
   if(m.big){g.strokeStyle='rgba(255,211,77,.6)';g.lineWidth=2;g.beginPath();g.arc(m.x,m.y,r+7+Math.sin(time*4)*2,0,7);g.stroke()}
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
 for(const w of windWaves24){if(!wVisible(w.x-40,w.x+40,w.y-60,w.y+10))continue;const a=Math.min(1,w.life*1.4);g.save();g.globalAlpha=a;g.strokeStyle='#bff3ff';g.lineWidth=3;
  for(let k=0;k<3;k++){g.beginPath();g.ellipse(w.x-w.d*k*10,w.y-16,6+k*3,18-k*3,0,w.d>0?-Math.PI/2:Math.PI/2,w.d>0?Math.PI/2:Math.PI*1.5);g.stroke()}g.restore()}
}

// ================= 特色房间一：追风邮路（风场竞速） =================
// 风信童在集市口摆了个邮路摊：从这里出发，顺着风依次穿过 8 个风环，32 秒内落到晾衣巷口。
// 要先转过街口风帆（不然屋顶上逆风过不去）。奖励「风羽」：空中按住跳跃可以滑翔。
const WIND_RACE24={x:3830,rings:[[3990,560],[4170,440],[4310,300],[4565,190],[4745,150],[4985,280],[5200,300],[5420,540]],limit:32};
function windRaceStart24(){wind23.race={i:0,t:WIND_RACE24.limit,fx:0};windSay23('追风邮路 · 出发！穿过风环（'+WIND_RACE24.rings.length+' 个）',2.6);tone(784,.2,'triangle',.05);setTimeout(()=>tone(988,.25,'triangle',.05),160)}
function windRaceTick24(dt){
 const R=wind23.race;if(!R)return;R.t-=dt;R.fx=Math.max(0,R.fx-dt);
 const p=player,[rx,ry]=WIND_RACE24.rings[R.i];
 if(Math.hypot(p.x+p.w/2-rx,p.y+p.h/2-ry)<48){R.i++;R.fx=.35;burst(rx,ry,'#bff3ff',18);tone(660+R.i*60,.15,'sine',.05);
  if(R.i>=WIND_RACE24.rings.length){const used=WIND_RACE24.limit-R.t,best=wind23.s.raceBest;wind23.race=null;if(!best||used<best)wind23.s.raceBest=Math.round(used*10)/10;
   const first=!windFlag23('feather');windSet23('feather');burst(p.x,p.y,'#fff0c0',40);tone(1046,.4,'sine',.05);
   openDialogue18('风信童',first?['跑到了！'+used.toFixed(1)+' 秒，比我还快！','这根「风羽」给你。在空中按住跳跃键，就能像风筝一样慢慢滑下来。','有风的地方，它会带着你飘得更远。']:['又跑到了！这次 '+used.toFixed(1)+' 秒。'+(best&&used<best?'破纪录啦！':'最好成绩是 '+best+' 秒。')]);return}}
 if(R.t<=0){wind23.race=null;windSay23('风停了 · 没赶上 —— 回到邮路摊再试一次',3);tone(220,.3,'triangle',.04)}
}
function windRaceDraw24(){
 const R=wind23.race;
 // 摊位 + 风信童（手里一只风车）
 const x=WIND_RACE24.x;if(wVisible(x-80,x+80,450,620)){g.save();g.fillStyle='#a8743e';g.fillRect(x-60,560,8,50);g.fillRect(x+52,560,8,50);g.fillStyle='#ffc93c';g.beginPath();g.moveTo(x-70,560);g.lineTo(x+70,560);g.lineTo(x+60,530);g.lineTo(x-60,530);g.closePath();g.fill();
  for(let k=0;k<7;k++){g.fillStyle=k%2?'#ffffff':'#ff6b5a';g.fillRect(x-70+k*20,560,20,8)}
  g.fillStyle='#fff6e4';g.fillRect(x-44,574,88,22);g.font='bold 12px system-ui';g.textAlign='center';g.fillStyle='#c4502f';g.fillText('追风邮路',x,590);
  const kx=x+90,ky=610;g.fillStyle='#4a6ab0';g.beginPath();g.moveTo(kx-10,ky);g.lineTo(kx-8,ky-26);g.lineTo(kx+8,ky-26);g.lineTo(kx+10,ky);g.closePath();g.fill();g.fillStyle='#f6e6d6';g.beginPath();g.arc(kx,ky-36,9,0,7);g.fill();g.fillStyle='#4a3428';g.beginPath();g.arc(kx,ky-40,9,Math.PI,0);g.fill();
  g.strokeStyle='#8a6a4a';g.lineWidth=1.5;g.beginPath();g.moveTo(kx+12,ky-20);g.lineTo(kx+14,ky-52);g.stroke();g.translate(kx+14,ky-54);g.rotate(time*6);for(let k=0;k<4;k++){g.rotate(Math.PI/2);g.fillStyle=['#ff6b5a','#ffc93c','#3ab0a8','#7a8cff'][k];g.beginPath();g.moveTo(0,0);g.lineTo(10,-3);g.lineTo(8,6);g.closePath();g.fill()}
  g.restore();g.save();g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='rgba(40,40,60,.85)';g.fillText('风信童',kx,ky-70);g.restore()}
 if(!R)return;
 WIND_RACE24.rings.forEach(([rx,ry],i)=>{if(i<R.i||!wVisible(rx-60,rx+60,ry-60,ry+60))return;const cur=i===R.i;g.save();g.globalAlpha=cur?.95:.35;g.strokeStyle=cur?'#ffffff':'#bff3ff';g.lineWidth=cur?5:3;
  g.beginPath();g.ellipse(rx,ry,30+(cur?Math.sin(time*6)*3:0),42,0,0,7);g.stroke();g.strokeStyle=cur?'#3ab0a8':'#bff3ff';g.lineWidth=2;g.beginPath();g.ellipse(rx,ry,22,34,0,0,7);g.stroke();
  g.font='bold 14px system-ui';g.textAlign='center';g.fillStyle='#24324a';g.fillText(String(i+1),rx,ry+5);g.restore()});
 const [nx,ny]=WIND_RACE24.rings[R.i]||[0,0],p=player,a=Math.atan2(ny-(p.y+p.h/2),nx-(p.x+p.w/2));g.save();g.translate(p.x+p.w/2+Math.cos(a)*44,p.y+p.h/2+Math.sin(a)*44);g.rotate(a);g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.moveTo(10,0);g.lineTo(-6,-7);g.lineTo(-6,7);g.closePath();g.fill();g.restore();
}
function windRaceHud24(view){const R=wind23.race;if(!R)return;g.save();g.font='bold 18px system-ui';g.textAlign='center';const t='追风邮路 · '+Math.max(0,R.t).toFixed(1)+' 秒 · '+R.i+' / '+WIND_RACE24.rings.length;
 g.fillStyle='rgba(20,40,70,.6)';const w=g.measureText(t).width+36;g.fillRect(view/2-w/2,74,w,32);g.fillStyle=R.t<8?'#ffb08a':'#ffffff';g.fillText(t,view/2,96);g.restore()}

// ================= 特色房间二：纸鸢之巷（怪物房） =================
// 晾衣巷里一下子落下两张大被单，把巷子两头拦住。三波：纸鸢 → 绒团+纸鸢+巷风 → 风铃精+纸鸢+粘团。
const WIND_ARENA24={x0:5320,x1:5980,gates:[5300,5990]};
function windArenaTick24(dt){
 const A=wind23.arena,p=player,cx=p.x+p.w/2,feet=p.y+p.h;
 if(!A){if(!windFlag23('arena')&&cx>5430&&cx<5870&&Math.abs(feet-610)<6&&p.on){wind23.arena={wave:0,wait:1.2,gust:0,gdir:1,gT:3};
   for(const x of WIND_ARENA24.gates)platforms.push({x,y:180,w:22,h:430,kind:'sheet24',w23:1,arenaGate24:1});windSay23('☁ 纸鸢之巷 —— 被单落下来了！',2.6);shake=Math.max(shake,5);tone(330,.3,'triangle',.05)}return}
 if(p.hp<=0)return;
 // 巷风：第二波开始，左右交替吹（旗子先转向）
 if(A.wave>=2){A.gT-=dt;if(A.gT<=0){A.gust=A.gust?0:1;A.gT=A.gust?2.2:2.6;if(A.gust)A.gdir=-A.gdir}
  if(A.gust&&!p.dash){const nx=p.x+A.gdir*240*dt*(p.on?.7:1);if(!windSolidAt23({x:nx,y:p.y+2,w:p.w,h:p.h-4}))p.x=nx}}
 const left=windMobs24.filter(m=>m.arena&&m.alive).length+enemies.filter(e=>e.arena24&&e.alive).length;
 if(left>0)return;A.wait-=dt;if(A.wait>0)return;
 A.wave++;A.wait=1.4;
 const M=(...a)=>{const m=windMob24(...a);m.arena=1;windMobs24.push(m)};
 if(A.wave===1){M('kite',5450,380);M('kite',5650,320);M('kite',5850,380);windSay23('第一波 · 纸鸢 —— 看虚线，往旁边躲',2.4)}
 else if(A.wave===2){M('puff',5500,430,{drift:1});M('puff',5650,370,{drift:1});M('puff',5800,430,{drift:1});M('kite',5420,300);M('kite',5900,300);windSay23('第二波 · 巷风来了 —— 看旗子',2.4)}
 else if(A.wave===3){M('chime',5440,514);M('chime',5585,504);M('kite',5700,280);M('kite',5880,330);
  enemies.push({x:5800,y:577,l:5700,r:5960,v:56,vel:0,turn:0,hp:3,flash:0,alive:true,type:'slime',baseY:577,cool:1.2,arena24:1});windSay23('第三波 · 风铃精 —— 跳过声浪',2.4)}
 else{wind23.arena=null;windSet23('arena');platforms=platforms.filter(b=>!b.arenaGate24);
  for(const [x,y] of [[5480,420],[5600,360],[5720,420],[5840,360]]){const key='a24:'+x;if(!collect.some(c=>c.key===key)){collect.push({x,y,key,got:false});total=collect.length}}
  windSay23('纸鸢之巷 · 清空！被单收起来了 · 掉下来四枚星屑',3.4);burst(5650,500,'#fff0c0',40);tone(784,.3,'sine',.05);setTimeout(()=>tone(1046,.4,'sine',.05),220)}
}
function windArenaReset24(){if(wind23.arena){wind23.arena=null;platforms=platforms.filter(b=>!b.arenaGate24);windMobs24=windMobs24.filter(m=>!m.arena);for(const e of enemies)if(e.arena24)e.alive=false}}
function windArenaDraw24(){
 for(const b of platforms){if(!b.arenaGate24||!wVisible(b.x-40,b.x+60,b.y,b.y+b.h))continue;const sw=Math.sin(time*2+b.x)*6;g.save();
  g.strokeStyle='#8a6a4a';g.lineWidth=3;g.beginPath();g.moveTo(b.x-30,b.y);g.lineTo(b.x+b.w+30,b.y);g.stroke();
  const cols=b.x<5600?['#ff6b5a','#fff6e8','#ffc93c']:['#3ab0a8','#fff6e8','#7a8cff'];for(let j=0;j<3;j++){const x0=b.x-26+j*26;g.fillStyle=cols[j];g.beginPath();g.moveTo(x0,b.y);g.lineTo(x0+24,b.y);for(let k=1;k<=8;k++){g.lineTo(x0+24+Math.sin(time*2.4+k*.7+j)*k*.9,b.y+k*b.h/8)}for(let k=8;k>=1;k--){g.lineTo(x0+Math.sin(time*2.4+k*.7+j)*k*.9,b.y+k*b.h/8)}g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.08)';g.fillRect(x0,b.y,3,b.h)}
  g.restore()}
 const A=wind23.arena;if(!A||A.wave<2)return;
 for(const x of [5340,5960]){g.save();g.fillStyle='#a8743e';g.fillRect(x-3,470,6,140);const d=A.gust?A.gdir:(A.gT<.7?-A.gdir:0),L=d?46:20;g.fillStyle=A.gust?'#ff6b5a':'#ffc93c';
  g.beginPath();g.moveTo(x,474);g.lineTo(x+(d||1)*L,480+(d?Math.sin(time*12)*4:18));g.lineTo(x,500);g.closePath();g.fill();g.restore()}
}

