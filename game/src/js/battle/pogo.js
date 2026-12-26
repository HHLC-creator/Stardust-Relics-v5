// ===== 预览24 → 预览77 · 全章节统一下劈系统（全小怪 + 全首领真实体积判定）=====
// 空中按住 ↓ 攻击 = 下劈。0.2 秒持续判定区覆盖 1～5 章全部敌怪与首领（哪怕首领处于防下劈护甲/苏醒期，也保留清脆弹刀体积与弹起，绝不穿模空气）。
const POGO24={t:0,id:-1,done:false,hit:new Set(),fx:0,fxX:0,fxY:0};
function pogoBox24(p){return {x:p.x-12,y:p.y+p.h-14,w:p.w+24,h:66}}
function pogoOverlap77(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function pogoBounce24(p,x,y,clang=false){
 POGO24.done=true;POGO24.t=0;p.vy=-585;p.on=false;p.jumps=1;p.dashReady=true;if('dash' in p)p.dash=0;
 if(typeof coyote!=='undefined')coyote=0;
 shake=Math.max(shake,3.5);if(typeof combatHitstop!=='undefined')combatHitstop=Math.max(combatHitstop,.06);
 POGO24.fx=.22;POGO24.fxX=x;POGO24.fxY=y;burst(x,y,clang?'#ffe4a6':'#e8fffb',14);
 if(typeof hitRings!=='undefined')hitRings.push({x,y,life:.24,max:.24,r:12,color:clang?'#ffe4a6':'#e8fffb'});
 if(typeof G30!=='undefined'&&G30.skills?.includes('bell_chime')&&typeof g30EnGain==='function'&&(time-(window._bellChimeCd80||0))>.75){
  window._bellChimeCd80=time;g30EnGain(1);burst(p.x+14,p.y+10,'#ffe8a6',6);
 }
 if(typeof sfx==='function')sfx(clang?'impact_armor':'pogo');
}
function pogoStart24(p){
 if(p.on||Math.sin(p.attackAngle)<.6)return;
 POGO24.t=.2;POGO24.id=p.attackId;POGO24.done=false;POGO24.hit.clear();
 // 按键首帧：若基础弧线已扫中普通敌人或首领，立刻弹起并记录防重复扣血
 const ox=p.x+14,oy=p.y+19,reach=p.charged30?100:72;
 for(const e of enemies){
  if(!e.alive||(level===2&&e.arrival12>0))continue;
  const cy=e.fly09?e.y+3:e.y+(e.elite10||e.elite60||e.type==='spearShade62'?6:13);
  const rad=e.fly09?28:e.elite10||e.elite60||e.type==='spearShade62'?29:19;
  if(attackArcHits(ox,oy,p.attackAngle,e.x,cy,rad,reach)){POGO24.hit.add(e);pogoBounce24(p,e.x,cy-10);return}
 }
 if(boss&&boss.alive&&(level!==1||forestBattle)&&attackArcHits(ox,oy,p.attackAngle,boss.x,boss.y+45,42,reach)){
  POGO24.hit.add(boss);pogoBounce24(p,boss.x,p.y+p.h+16);return;
 }
 if(level===2&&typeof forgeWarden17!=='undefined'&&forgeWarden17&&!['dormant','dead'].includes(forgeWarden17.stage)){
  const f=forgeWarden17;
  if(attackArcHits(ox,oy,p.attackAngle,f.x,f.floor-115,62,reach)||attackArcHits(ox,oy,p.attackAngle,f.x,f.floor-50,54,reach)){
   POGO24.hit.add(f);
   const armored=f.stage==='wake'||f.stage==='shift';
   pogoBounce24(p,f.x,Math.max(f.floor-180,p.y+p.h+12),armored);return;
  }
 }
 if(level===4&&typeof M55!=='undefined'&&M55){
  for(const e of M55.enemies){
   if(!e.alive||e.submerged)continue;
   if(e.last===p.attackId||attackArcHits(ox,oy,p.attackAngle,e.x,e.y,26,reach)){
    POGO24.hit.add(e);pogoBounce24(p,e.x,e.y-12,!!e.shield);return;
   }
  }
  const mb=M55.boss;
  if(mb?.alive&&mb.engaged&&(mb.last===p.attackId||attackArcHits(ox,oy,p.attackAngle,mb.x,mb.y-42,52,reach))){
   POGO24.hit.add(mb);pogoBounce24(p,mb.x,mb.y-60);return;
  }
 }
 pogoTick24(0);
}
function pogoTick24(dt){
 if(POGO24.fx>0)POGO24.fx=Math.max(0,POGO24.fx-dt);
 if(POGO24.t<=0||POGO24.done)return;
 POGO24.t-=dt;const p=player;if(!p||p.on){POGO24.t=0;return}
 const b=pogoBox24(p),inB=(x,y,r=0)=>x+r>b.x&&x-r<b.x+b.w&&y+r>b.y&&y-r<b.y+b.h;
 // 1) 新三怪（甲壳怪/垂丝蛛/回音镜）
 if(typeof mobs22!=='undefined')for(const m of mobs22){if(!m.alive||POGO24.hit.has(m))continue;const mb=mobs22Box(m);
  if(!pogoOverlap77(mb,b))continue;
  if(m.t==='shell'&&p.y+p.h>m.y-4)continue;
  POGO24.hit.add(m);
  mobs22Hurt24(m,growthDeal30(m.x,mb.y));
  pogoBounce24(p,m.x,mb.y);return}
 // 2) 回音镜光球：下劈弹起顺便弹回
 if(typeof mobOrbs22!=='undefined')for(const o of mobOrbs22){if(o.ref||!inB(o.x,o.y,8))continue;const m=o.owner,a=Math.atan2(m.y-38-o.y,m.x-o.x);o.vx=Math.cos(a)*430;o.vy=Math.sin(a)*430;o.ref=true;o.life=3;pogoBounce24(p,o.x,o.y);return}
 // 3) 全章节通用 enemies（含一章残月守卫、二章甲虫/枪影/精英、三章旋翼机蜂与督工）
 for(const e of enemies){
  if(!e.alive||POGO24.hit.has(e)||(level===2&&e.arrival12>0))continue;
  const cy=e.fly09?e.y+3:e.y+(e.elite10||e.elite60||e.type==='spearShade62'?6:13);
  const rad=e.fly09?28:e.elite10||e.elite60||e.type==='spearShade62'?28:18;
  if(!inB(e.x,cy,rad))continue;
  POGO24.hit.add(e);
  if(e.tomb73&&typeof tombParry73==='function')tombParry73(e);
  if(e.elite60&&(e.mode==='rush'||e.mode==='leap')&&typeof eliteParry60==='function')eliteParry60(e,p.face);
  if(e.type==='spearShade62'&&(e.mode==='thrust'||e.mode==='arcLeap')&&typeof spearShadeParry62==='function')spearShadeParry62(e,p.face);
  e.hp-=growthDeal30(e.x,e.y-6,e);e.flash=.23;burst(e.x,cy,'#b9a6ff',18);
  if(e.hp<=0){e.alive=false;burst(e.x,cy,'#b9a6ff',20);if(typeof sfx==='function')sfx('enemy_die')}
  pogoBounce24(p,e.x,cy-10);return;
 }
 // 4) 第一章/第二章首领（月痕守望者 / 古林荆冠鹿神）持续下劈体积
 if(boss&&boss.alive&&(level!==1||forestBattle)&&!POGO24.hit.has(boss)){
  const bb={x:boss.x-44,y:boss.y-10,w:88,h:112};
  if(pogoOverlap77(bb,b)){
   POGO24.hit.add(boss);
   if(level===0)moonBossDamage451(growthHit30(),'melee');
   else if(level===1)forestBossDamage448(growthHit30(),'melee');
   else{boss.hp=Math.max(0,boss.hp-growthDeal30(boss.x,boss.y+20));boss.flash=.24;if(!boss.hp)boss.alive=false}
   pogoBounce24(p,boss.x,Math.max(boss.y,p.y+p.h+8));return;
  }
 }
 // 5) 第三章首领「熔心守卫 · 阿格尼斯」真实体积（护甲/苏醒期防下劈减伤或弹刀，但绝不漏体积！）
 if(level===2&&typeof forgeWarden17!=='undefined'&&forgeWarden17&&!['dormant','dead'].includes(forgeWarden17.stage)&&!POGO24.hit.has(forgeWarden17)){
  const f=forgeWarden17,wb={x:f.x-64,y:f.floor-196,w:128,h:196};
  if(pogoOverlap77(wb,b)){
   POGO24.hit.add(f);
   const armored=f.stage==='wake'||f.stage==='shift';
   if(!armored)forgeWardenDamage17(growthHit30(),'melee');
   pogoBounce24(p,f.x,Math.max(f.floor-180,p.y+p.h+8),armored);return;
  }
 }
 // 6) 第五章镜海全小怪 + 首领「潮汐观测者」真实下劈体积
 if(level===4&&typeof M55!=='undefined'&&M55){
  for(const e of M55.enemies){
   if(!e.alive||e.submerged||POGO24.hit.has(e))continue;
   const eb={x:e.x-24,y:e.y-28,w:48,h:54};
   if(!pogoOverlap77(eb,b))continue;
   POGO24.hit.add(e);
   const shielded=!!e.shield;
   if(e.last!==p.attackId){e.last=p.attackId;mirrorDamage55(e,0,null,growthHit30());}
   pogoBounce24(p,e.x,e.y-12,shielded);return;
  }
  const mb=M55.boss;
  if(mb?.alive&&mb.engaged&&!POGO24.hit.has(mb)){
   const bb={x:mb.x-54,y:mb.y-96,w:108,h:118};
   if(pogoOverlap77(bb,b)){
    POGO24.hit.add(mb);
    if(mb.last!==p.attackId){mb.last=p.attackId;mirrorTideHit55(mb,growthDeal30(mb.x,mb.y-45));}
    pogoBounce24(p,mb.x,Math.max(mb.y-80,p.y+p.h+8));return;
   }
  }
 }
 // 7) 敌方弹幕
 if(typeof enemyShots!=='undefined')for(const s of enemyShots){if(s.life>0&&inB(s.x,s.y,s.r||6)){s.life=0;pogoBounce24(p,s.x,s.y);return}}
}
function pogoDraw24(){
 const p=player;if(!p)return;
 if(POGO24.t>0&&!POGO24.done){const k=POGO24.t/.2,cx=p.x+p.w/2,cy=p.y+p.h+6;
  g.save();g.globalAlpha=.35+.5*k;g.strokeStyle='#e8fffb';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(cx,cy-18,38,Math.PI*.18,Math.PI*.82);g.stroke();
  g.globalAlpha*=.5;g.lineWidth=10;g.strokeStyle='#9ef8ff';g.beginPath();g.arc(cx,cy-18,34,Math.PI*.25,Math.PI*.75);g.stroke();g.restore()}
 if(POGO24.fx>0){const k=POGO24.fx/.22;g.save();g.globalAlpha=k;g.strokeStyle='#ffffff';g.lineWidth=3;g.beginPath();g.moveTo(POGO24.fxX-30*(1.3-k),POGO24.fxY);g.lineTo(POGO24.fxX+30*(1.3-k),POGO24.fxY);g.stroke();g.restore()}
}
{const srt24=srTick21;srTick21=function(dt){srt24(dt);pogoTick24(dt)}}
{const md24=mobs22Draw;mobs22Draw=function(view){md24(view);pogoDraw24()}}

