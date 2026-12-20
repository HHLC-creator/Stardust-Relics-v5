// ===== 预览24 · 下劈（参考空洞骑士/丝之歌的手感）=====
// 空中按住 ↓ 攻击 = 下劈。下劈不再只在按键那一帧判定一次，而是有 0.2 秒的持续判定区（脚下一块）。
// 判定区里碰到敌人、甲虫、垂丝蛛、回音镜光球或首领：造成伤害（能打的话），并把你固定弹起一个高度，
// 同时刷新二段跳与冲刺——可以连续踩着敌人「弹跳」过去。一次下劈只弹一次。
const POGO24={t:0,id:-1,done:false,hit:new Set(),fx:0,fxX:0,fxY:0};
function pogoBox24(p){return {x:p.x-12,y:p.y+p.h-14,w:p.w+24,h:66}}
function pogoBounce24(p,x,y){
 POGO24.done=true;POGO24.t=0;p.vy=-585;p.on=false;p.jumps=1;p.dashReady=true;if('dash' in p)p.dash=0;
 if(typeof coyote!=='undefined')coyote=0;
 shake=Math.max(shake,3.5);if(typeof combatHitstop!=='undefined')combatHitstop=Math.max(combatHitstop,.06);
 POGO24.fx=.22;POGO24.fxX=x;POGO24.fxY=y;burst(x,y,'#e8fffb',14);
 if(typeof hitRings!=='undefined')hitRings.push({x,y,life:.24,max:.24,r:12,color:'#e8fffb'});
 if(typeof sfx==='function')sfx('impact');if(typeof tone==='function')tone(520,.08,'triangle',.05);
}
function pogoStart24(p){
 if(p.on||Math.sin(p.attackAngle)<.6)return;
 POGO24.t=.2;POGO24.id=p.attackId;POGO24.done=false;POGO24.hit.clear();
 // 按键那一帧，基础判定已经打中的普通敌人/首领：直接弹起
 const ox=p.x+14,oy=p.y+19,reach=p.charged30?100:72;
 for(const e of enemies)if(e.alive&&attackArcHits(ox,oy,p.attackAngle,e.x,e.y+(e.elite10?6:13),e.elite10?29:19,reach)){POGO24.hit.add(e);pogoBounce24(p,e.x,e.y);return}
 if(boss&&boss.alive&&attackArcHits(ox,oy,p.attackAngle,boss.x,boss.y+45,37,reach)){pogoBounce24(p,boss.x,p.y+p.h+20);return}
 pogoTick24(0);
}
function pogoTick24(dt){
 if(POGO24.fx>0)POGO24.fx=Math.max(0,POGO24.fx-dt);
 if(POGO24.t<=0||POGO24.done)return;
 POGO24.t-=dt;const p=player;if(!p||p.on){POGO24.t=0;return}
 const b=pogoBox24(p),inB=(x,y,r=0)=>x+r>b.x&&x-r<b.x+b.w&&y+r>b.y&&y-r<b.y+b.h;
 // 新三怪
 if(typeof mobs22!=='undefined')for(const m of mobs22){if(!m.alive||POGO24.hit.has(m))continue;const mb=mobs22Box(m);
  if(!(mb.x<b.x+b.w&&mb.x+mb.w>b.x&&mb.y<b.y+b.h&&mb.y+mb.h>b.y))continue;
  if(m.t==='shell'&&p.y+p.h>m.y-4)continue; // 得在甲壳上方
  POGO24.hit.add(m);
  mobs22Hurt24(m,growthDeal30(m.x,mb.y));
  pogoBounce24(p,m.x,mb.y);return}
 // 回音镜光球：踩上去也能弹（顺便弹回）
 if(typeof mobOrbs22!=='undefined')for(const o of mobOrbs22){if(o.ref||!inB(o.x,o.y,8))continue;const m=o.owner,a=Math.atan2(m.y-38-o.y,m.x-o.x);o.vx=Math.cos(a)*430;o.vy=Math.sin(a)*430;o.ref=true;o.life=3;pogoBounce24(p,o.x,o.y);return}
 // 普通敌人：后续帧进入判定区也算
 for(const e of enemies){if(!e.alive||POGO24.hit.has(e)||(level===2&&e.arrival12>0))continue;if(!inB(e.x,e.y+13,e.elite10?24:16))continue;
  POGO24.hit.add(e);e.hp-=growthDeal30(e.x,e.y-6);e.flash=.23;burst(e.x,e.y,'#b9a6ff',18);if(e.hp<=0){e.alive=false;burst(e.x,e.y,'#b9a6ff',20)}
  pogoBounce24(p,e.x,e.y);return}
 // 敌方弹幕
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

