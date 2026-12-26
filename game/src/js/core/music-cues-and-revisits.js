const FORGE_STING35=[null,...['assets/audio/forge-sting-1.mp3','assets/audio/forge-sting-2.mp3','assets/audio/forge-sting-3.mp3'].map(src=>{
 const a=new Audio();a.preload='none';a.setAttribute('playsinline','');a.src=src;return a;
})];
let forgeStingLast35=-1;
{const t=srTick21;srTick21=function(dt){t(dt);if(level!==2||!playing){forgeStingLast35=-1;return}const st=forgeMusicStage14();if(forgeStingLast35<0){forgeStingLast35=st;return}if(st>forgeStingLast35){const a=FORGE_STING35[Math.min(3,st)];if(a&&!muted){a.currentTime=0;setBgmLevel69(a,.45);a.play().catch(()=>{})}}forgeStingLast35=st}}

// ===== 预览33 · 跨章节回访：风羽带回前三章 + 会招手的 NPC =====
// 原则：不在屏幕上写「去哪里」。只给三种若有若无的线索——
//  1）前三章各有一处「风眼」：没有风羽时，只看得见几缕往上飘的细光；有了风羽，按住跳跃就会被托上去，顶上有一只旧匣子。
//  2）第四章的人有新话要说时会抬手招呼、头上亮一个小红点、轻轻「嘿」一声；他们只说传闻，不报坐标。
//  3）章节卡片上，若那一章的风眼还没探过而你已有风羽，角落会有一根很淡的羽毛在飘。
const RV33_KEY='stardust_revisit33';
const RV33=(()=>{try{return JSON.parse(localStorage.getItem(RV33_KEY)||'{}')||{}}catch(e){return {}}})();
function rv33Save(){try{localStorage.setItem(RV33_KEY,JSON.stringify(RV33))}catch(e){}}
function rv33Feather(){try{if(level===3&&typeof wind23!=='undefined'&&wind23)return windFlag23('feather');const w=JSON.parse(localStorage.getItem('stardust_wind_v470')||'null');return !!w?.flags?.feather}catch(e){return false}}
const RV33_EYES=[
 {lv:0,x:5350,y0:610,y1:150,px:5290,py:130,lore:['匣子里压着一张旧图纸：月影遗迹的塔顶，原本是给风筝放线的地方。']},
 {lv:1,x:6600,y0:-2720,y1:-3150,px:6540,py:-3170,lore:['匣子里有一片干枯的树叶，叶脉被人用银线描过——像一张缩小的长街地图。']},
 {lv:2,x:2800,y0:610,y1:200,px:2740,py:180,lore:['匣子里是一枚旧徽章，背面刻着：风车坡磨坊 · 熔城分厂。']}
];
let rv33Feath=false,rv33Glide=0,rv33Init=-1;
function rv33Eye(){return RV33_EYES.find(e=>e.lv===level)}
function rv33Setup(){const e=rv33Eye();rv33Feath=rv33Feather();if(!e)return;
 if(!platforms.some(b=>b.rv33))platforms.push({x:e.px,y:e.py,w:120,h:16,rv33:1,specialShortcut08:true,kind:'ledge'})}
function rv33Tick(dt){
 if(!playing||!player)return;
 if(rv33Init!==level){rv33Init=level;rv33Feath=rv33Feather()}
 if(rv33Eye()&&!platforms.some(b=>b.rv33))rv33Setup();
 const p=player,e=rv33Eye();
 // 前三章的风羽滑翔（第四章由原系统处理）
 if(level<3&&rv33Feath&&!p.on&&p.vy>0&&input('jump')&&!p.climb45){p.vy=Math.min(p.vy,92);rv33Glide=Math.min(1,rv33Glide+dt*6)}else rv33Glide=Math.max(0,rv33Glide-dt*5);
 if(!e)return;
 const cx=p.x+p.w/2,cy=p.y+p.h/2;
 // 风眼：有风羽时按住跳跃被托上去
 if(rv33Feath&&Math.abs(cx-e.x)<46&&cy<e.y0+10&&cy>e.y1-20&&input('jump')&&!p.on){p.vy=Math.max(-520,Math.min(p.vy,-260)-900*dt);p.jumps=1;p.dashReady=true}
 if(rv33Feath&&Math.abs(cx-e.x)<46&&cy<e.y0+10&&cy>e.y1-20&&p.on&&input('jump')){p.vy=-420;p.on=false}
 // 匣子
 const key='eye'+e.lv;
 if(!RV33[key]&&Math.abs(cx-(e.px+60))<40&&Math.abs(p.y+p.h-e.py)<8){RV33[key]=1;rv33Save();
  if(typeof g30DropDust==='function')g30DropDust(e.px+60,e.py-20,30);
  if(typeof g30Voice==='function'){[659.3,987.8,1318.5].forEach((f,i)=>g30Voice(f,i*.1,1.4,.02,[1,2],[1,.25]))}
  setTimeout(()=>{if(typeof g30Banner==='function')g30Banner('风眼','旧匣子',e.lore[0],4200)},500)}
}
function rv33Draw(){
 const e=rv33Eye();if(!e)return;const k=rv33Feath?1:.35;
 g.save();g.globalCompositeOperation='lighter';
 for(let i=0;i<14;i++){const f=((time*(.18+i%3*.05))+i*.071)%1,y=e.y0-(e.y0-e.y1)*f,x=e.x+Math.sin(f*9+i)*16;
  g.globalAlpha=k*Math.sin(Math.PI*f)*.5;g.strokeStyle='#e8fbff';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(f*9+i+.5)*6,y-18);g.stroke()}
 g.globalCompositeOperation='source-over';
 // 顶上的匣子
 if(!RV33['eye'+e.lv]){const bx=e.px+60,by=e.py;g.globalAlpha=1;g.fillStyle='#6a4a30';g.fillRect(bx-14,by-20,28,20);g.fillStyle='#d8b878';g.fillRect(bx-14,by-12,28,3);g.globalAlpha=.4+.2*Math.sin(time*2);g.fillStyle='#fff6dc';g.beginPath();g.arc(bx,by-24,9,0,7);g.fill()}
 g.globalAlpha=1;g.fillStyle='#d8cfb8';g.fillRect(e.px,e.py,120,6);
 g.restore();
 // 滑翔时头顶的羽翼
 if(rv33Glide>0){const p=player,x=p.x+p.w/2,y=p.y-8;g.save();g.globalAlpha=rv33Glide;g.translate(x,y);g.rotate(Math.sin(time*6)*.06);
  g.fillStyle='#fff6e8';g.beginPath();g.moveTo(-34,6);g.quadraticCurveTo(0,-26,34,6);g.quadraticCurveTo(0,-6,-34,6);g.fill();g.restore()}
}
{const t=srTick21;srTick21=function(dt){t(dt);rv33Tick(dt)}}
{const rc=typeof returnToChapters==='function'?returnToChapters:null;if(rc)returnToChapters=function(){rv33Init=-1;return rc.apply(this,arguments)}}
{const hd=hero28Draw;hero28Draw=function(p){rv33Draw();hd(p)}}
window.rv33Gliding=()=>rv33Glide>.5;

/* ---------- 第四章：有新话时会招手的人 ---------- */
// 每条「新话」有触发条件；说过就记在存档里，不再招手。
const RV33_NEWS=[
 {npc:'邮差',id:'feather',when:()=>windFlag23('feather'),lines:['风羽？那是追风邮路的彩头吧。','老邮差们说，带着它的人，在哪儿都能摸到风——山那边的遗迹、林子、熔城，也有往上吹的地方。','只是平时没人感觉得到。你要是路过，留心那些往上飘的细光。']},
 {npc:'收衣服的人',id:'mill',when:()=>windFlag23('mill'),lines:['你听，坡上的大风车又转了！','风一顺，衣服半天就干。我那几床被单，可算不用再晾三天了。']},
 {npc:'老钟表匠',id:'boss',when:()=>windFlag23('boss'),lines:['钟又响了，响得正正好好。','那只鸟……也许它只是想守着点什么。谢谢你，让它走得体面。']},
 {npc:'面包师',id:'mill',when:()=>windFlag23('mill'),lines:['磨坊又转起来了！明早的面粉有着落了。','给你留了一个刚出炉的——呃，你吃不了？那闻一闻也好。']}
];
function rv33News(name){return RV33_NEWS.find(n=>n.npc===name&&n.when()&&!windFlag23('heard_'+n.npc+'_'+n.id))}
let rv33Hey=0;
function rv33Beckon(x,y,name){const n=rv33News(name);if(!n)return;const p=player,d=Math.abs(p.x+p.w/2-x);if(d>560||Math.abs(p.y+p.h-y)>240)return;
 const t=time*6,wave=Math.sin(t)*.5;g.save();
 // 抬手招呼
 g.strokeStyle='#f6e2d2';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x+9,y-30);g.lineTo(x+16+Math.cos(wave-1.2)*10,y-46+Math.sin(wave-1.2)*10);g.stroke();
 // 红点
 const pu=1+.15*Math.sin(time*5);g.fillStyle='#ff5a5a';g.beginPath();g.arc(x,y-76,4.5*pu,0,7);g.fill();g.fillStyle='#ffffffcc';g.beginPath();g.arc(x-1.2,y-77.5,1.3,0,7);g.fill();
 g.restore();
 rv33Hey-=1/60;if(rv33Hey<=0&&d<460){rv33Hey=7;if(typeof g30Voice==='function'){g30Voice(659.3,0,.25,.016,[1,2],[1,.3],.01);g30Voice(880,.12,.35,.014,[1,2],[1,.3],.01)}}
}
if(typeof windWorld23==='function'){const ww=windWorld23;windWorld23=function(){ww();if(level!==3||!wind23)return;
 const R=typeof windRoomAt31==='function'?windRoomAt31():null;
 if(R&&R.npc)rv33Beckon(R.x0+(R.npcX??640),WIND_FY31,R.npc.name);
 else if(!R){const N=windNpcs23();rv33Beckon(N.post.x,N.post.y,'邮差');rv33Beckon(N.laundry.x,N.laundry.y,'收衣服的人')}}}
// 对话时优先说新话
if(typeof windInteract23==='function'){const wi=windInteract23;windInteract23=function(){
 if(!playing||level!==3||!wind23||tutorialOpen455)return wi();const t=windTargets23()[0];if(!t)return wi();
 let name=t.k==='post'?'邮差':t.k==='laundry'?'收衣服的人':t.k==='talk31'?windRoomAt31()?.npc?.name:null;
 const n=name&&rv33News(name);if(n){windSet23('heard_'+n.npc+'_'+n.id);openDialogue18(n.npc,n.lines);return}
 return wi()}}

/* ---------- 章节卡片上的那根羽毛 ---------- */
function rv33Cards(){if(playing)return;const f=rv33Feather();
 for(const e of RV33_EYES){const b=document.querySelector('[data-chapter="'+e.lv+'"]');if(!b)continue;let m=b.querySelector('.rv33f');
  const on=f&&!RV33['eye'+e.lv];if(!on){m?.remove();continue}
  if(!m){m=document.createElement('span');m.className='rv33f';m.setAttribute('aria-label','这里好像有风');m.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 19C9 11 14 6 20 4c-1 6-5 11-13 15Zm0 0 9-9" fill="none" stroke="#fff6e8" stroke-width="1.6" stroke-linecap="round"/></svg>';b.style.position=b.style.position||'relative';b.appendChild(m)}}}
{const css=document.createElement('style');css.textContent='.rv33f{position:absolute;right:10px;top:8px;opacity:.55;pointer-events:none;animation:rv33f 3.2s ease-in-out infinite;filter:drop-shadow(0 0 4px #fff3)}@keyframes rv33f{0%,100%{transform:translateY(0) rotate(-6deg);opacity:.35}50%{transform:translateY(-4px) rotate(6deg);opacity:.7}}@media (prefers-reduced-motion:reduce){.rv33f{animation:none}}';document.head.appendChild(css)}
setInterval(rv33Cards,1500);setTimeout(rv33Cards,300);
