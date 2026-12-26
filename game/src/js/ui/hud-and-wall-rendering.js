// ================= 预览37：游玩界面减负 =================
// 原来顶部四栏：章节+星屑 / 一排按钮 / 当前目标 / 提示，一路往下摞。现在：
//  · 左上一簇：血、星能（原有），下面一行小字：星屑数、星露瓶余量，再下一行当前目标（变化时亮一下，然后退成淡字）。
//  · 右上只留一个圆形菜单键（打开暂停菜单，设置、全屏、地图、行囊都在里面）。桌面端那排按钮整排收起。
//  · 进入新区域：画面上方淡入一次区域名（丝之歌式），两秒半后消失。
//  · 互动提示（R 休息、对话等）和临时通知挪到画面下方中间，像字幕一样，只在需要时出现。
//  · 桌面端不再显示触屏按键；一旦检测到触摸，自动出现。
const side37=document.createElement('div');side37.id='side37';side37.setAttribute('aria-live','polite');
side37.innerHTML='<span id="count37"></span><button id="heal37" type="button" hidden></button><p id="goal37"></p>';
document.body.appendChild(side37);
const count37=side37.querySelector('#count37'),heal37=side37.querySelector('#heal37'),goal37=side37.querySelector('#goal37');
const area37=document.createElement('div');area37.id='area37';area37.setAttribute('aria-hidden','true');area37.innerHTML='<small></small><b></b>';document.body.appendChild(area37);
const menu37=document.createElement('button');menu37.id='menu37';menu37.type='button';menu37.title='暂停菜单 · Esc';menu37.setAttribute('aria-label','暂停菜单');
menu37.innerHTML='<i></i><i></i><i></i>';menu37.onclick=()=>{srPause21(true)};document.body.appendChild(menu37);
const HUD37={t:0,goal:'',area:'',areaTimer:0,lvl:-1,fresh:0};
function hudArea37(name,sub){
 if(!name)return;area37.querySelector('small').textContent=sub||'';area37.querySelector('b').textContent=name;
 area37.classList.remove('on');void area37.offsetWidth;area37.classList.add('on');
 clearTimeout(HUD37.areaTimer);HUD37.areaTimer=setTimeout(()=>area37.classList.remove('on'),2700);
}
function hudAreaName37(){
 if(level===1)return rootRoom454()?.name||FOREST_AREA_NAMES[forestCurrentArea()]||'幽蓝深林';
 const el=level===2?document.getElementById('forgeAreaText20'):null;
 const t=(el&&!el.hidden?el.textContent:'')||'';return t.split(/\s*·\s*/)[0].replace(/^[^一-龥]+/,'').trim();
}
heal37.onclick=useFlask452;
function hudTick37(dt){
 HUD37.t+=dt;if(HUD37.t<.2)return;HUD37.t=0;
 document.body.classList.add('hud37');
 const g=document.getElementById('g30hud'),r=g&&g.getBoundingClientRect();
 if(r&&r.height)side37.style.top=Math.round(r.bottom+5)+'px';
 const st=(document.getElementById('stats')?.textContent||'').split('·')[0].replace(/\s+/g,' ').trim();
 if(count37.textContent!==st)count37.textContent=st;
 heal37.hidden=level>3||!mobile05CanAct()||srPaused21;
 if(!heal37.hidden)flaskButton452(heal37,supplyState452(journey452()),true);
 let goal='';try{goal=srGuideTarget21()?.text||''}catch{}
 if(goal!==HUD37.goal){HUD37.goal=goal;goal37.textContent=goal;goal37.hidden=!goal;if(goal&&HUD37.lvl===level){goal37.classList.add('fresh');HUD37.fresh=4}}
 if(HUD37.fresh>0){HUD37.fresh-=.2;if(HUD37.fresh<=0)goal37.classList.remove('fresh')}
 if(level===1)forestHudBottom60=(side37.getBoundingClientRect().bottom+22)*H/Math.max(1,innerHeight);
 const a=hudAreaName37();
 if(HUD37.lvl!==level){HUD37.lvl=level;HUD37.area=a;return}
 if(a&&a!==HUD37.area){HUD37.area=a;const now=performance.now();HUD37.seen=HUD37.seen||{};if(!(HUD37.seen[a]>now-25000)){HUD37.seen[a]=now;hudArea37(a,(levelName[level]||'').split('：')[1]||'')}}
 // 底部提示条叠在互动提示上方，永远不和它们重叠
 const pr=document.getElementById('prompts20'),pb=pr&&pr.getBoundingClientRect();
 const busy=!document.body.classList.contains('mobile-ui05')&&pb&&pb.height>4&&[...pr.children].some(n=>n.offsetParent!==null&&n.getBoundingClientRect().height>4);
 document.body.style.setProperty('--toast37',busy?Math.round(innerHeight-pb.top+10)+'px':'calc(9vh + 8px)');
}
{const t=srTick21;srTick21=function(dt){t(dt);try{hudTick37(dt)}catch(e){}}}
// 进入章节：画面上方淡入章节名
{const old=srSessionReset21;srSessionReset21=function(){old.apply(this,arguments);HUD37.lvl=-1;HUD37.goal='';goal37.classList.remove('fresh');
 const [a,b]=(levelName[level]||'').split('：');setTimeout(()=>{if(playing)hudArea37(b,a)},700)}}
// v5.10.0 预览69：暂停菜单已精简为无框 5 项，星针与生命由 B 键及三联手账顶栏直达，不再向暂停菜单注入额外按钮。
addEventListener('touchstart',()=>document.body.classList.add('touch37'),{passive:true,once:true});
{const st=document.createElement('style');st.id='hud37css';st.textContent=`
html body.hud37:not(.mobile-ui05) #explorerDock455,html body.hud37:not(.mobile-ui05) #forgeHud460 nav{display:none!important}
html body.hud37:not(.mobile-ui05) #gameFullscreen,html body.hud37:not(.mobile-ui05) #gameOptions448{display:none!important}
html body.hud37:not(.mobile-ui05):not(.touch37):not(.layout-editing) #controls.controls{display:none!important}
html body.hud37 .hud{width:auto!important;right:auto!important}
html body.hud37 .hud #stats{display:none!important}
html body.hud37 #prompts20 :is(#forgeAreaText20,#forestGuide447){display:none!important}
html body.hud37:not(.mobile-ui05) #prompts20{top:auto!important;bottom:calc(9vh + env(safe-area-inset-bottom))!important;gap:8px!important;width:min(620px,70vw)!important}
html body.hud37 #prompts20 :is(#moonToast,#forestNotice,#forgeNotice460){background:linear-gradient(90deg,#08191f00,#08191fd6 16%,#08191fd6 84%,#08191f00)!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#eef2e6!important;padding:7px 46px!important;font:500 14px/1.5 system-ui,"PingFang SC","Microsoft YaHei",sans-serif!important;letter-spacing:.5px;text-shadow:0 1px 3px #020c10}
html body.hud37 #prompts20 :is(#moonInteract,#forestAction,#forgeAction460){background:#0b2127e0!important;border:1px solid #e3cf9a70!important;border-radius:999px!important;color:#f6ecd0!important;font:600 13px/1.3 system-ui,"PingFang SC","Microsoft YaHei",sans-serif!important;padding:7px 16px!important;box-shadow:0 6px 20px -8px #000c!important}
html body.hud37 #srToast21{top:auto!important;bottom:max(122px,calc(15vh + 10px))!important;z-index:275!important;max-width:min(640px,78vw)!important;border-radius:12px!important;font-size:13px!important;line-height:1.55!important;text-align:center}
html body.hud37:has(#dialogue18.is-open,#bellShopModal80.is-open,#windBoardModal81.is-open) #srToast21{bottom:auto!important;top:max(18px,2.5vh)!important}
#side37{position:fixed;left:calc(12px + env(safe-area-inset-left));top:62px;z-index:20;pointer-events:none;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;max-width:min(380px,46vw);padding:5px 10px 6px;border-radius:11px;background:rgba(8,18,32,.48);border:1px solid rgba(190,225,255,.15);backdrop-filter:blur(4px);font:600 12px/1.35 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;color:#e8efe4;text-shadow:0 1px 3px #031016}
#side37 #count37{color:#f6e6b4;letter-spacing:.5px}
#side37 #heal37{pointer-events:auto;padding:2px 7px;border:1px solid #a9dfd966;border-radius:8px;background:#142e37;color:#d6f3ef;font:inherit;cursor:pointer}
#side37 #heal37:disabled{opacity:.55;cursor:default}
#side37 #goal37{flex-basis:100%;margin:3px 0 0;font-weight:500;color:#e8f2ec;opacity:.86;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity .8s ease,color .8s ease}
#side37 #goal37.fresh{opacity:1;color:#fff2c8}
#side37 #goal37::before{content:'';display:inline-block;width:5px;height:5px;margin:0 8px 2px 1px;transform:rotate(45deg);background:#e9cf8f;box-shadow:0 0 6px #e9cf8f}
#side37 #goal37[hidden]{display:none}
#area37{position:fixed;left:50%;top:calc(14vh + env(safe-area-inset-top));transform:translate(-50%,-6px);z-index:21;pointer-events:none;text-align:center;opacity:0;transition:opacity .8s ease,transform 1.1s cubic-bezier(.2,.7,.2,1);color:#f3ecd8;white-space:nowrap}
#area37.on{opacity:1;transform:translate(-50%,0)}
#area37 small{display:block;font:500 12px/1 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:6px;color:#dccd9ecc;margin-bottom:9px;text-shadow:0 1px 4px #021016}
#area37 small:empty{display:none}
#area37 b{display:block;font:500 26px/1.2 "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC","SimSun",serif;letter-spacing:9px;padding:8px 40px 10px 49px;position:relative;text-shadow:0 2px 14px #021018,0 0 2px #021018}
#area37 b::before,#area37 b::after{content:'';position:absolute;left:6%;right:6%;height:1px;background:linear-gradient(90deg,transparent,#e8d49aaa,transparent)}
#area37 b::before{top:0}#area37 b::after{bottom:0}
#menu37{position:fixed;top:calc(10px + env(safe-area-inset-top));right:calc(12px + env(safe-area-inset-right));z-index:24;width:36px;height:36px;padding:0;border-radius:50%;border:1px solid #cfe3dc40;background:#0a1e24a0;display:grid;place-content:center;gap:3px;cursor:pointer;opacity:.6;transition:opacity .2s,border-color .2s,transform .2s}
#menu37:hover,#menu37:focus-visible{opacity:1;border-color:#e9cf8f;outline:none}
#menu37:active{transform:scale(.94)}
#menu37 i{display:block;width:14px;height:1.5px;background:#e8efe4;border-radius:1px}
body:not(.hud37) :is(#side37,#menu37,#area37),body.mobile-ui05 #menu37,body:has(#frontEnd:not(.hide)) :is(#side37,#menu37,#area37){display:none!important}
body.mobile-ui05 #side37 #count37,body.mobile-ui05 #side37 #heal37{display:none}
body.mobile-ui05 #side37{max-width:36vw;font-size:11px}
body.mobile-ui05 #area37 b{font-size:20px;letter-spacing:6px}
html body.hud37.mobile-ui05 #srToast21{max-width:50vw!important;bottom:calc(5vh + env(safe-area-inset-bottom))!important;font-size:12px!important}
@media (prefers-reduced-motion:reduce){#area37,#side37 #goal37{transition:none}}
`;document.head.appendChild(st)}
// ================= 预览37：各章的墙重画 =================
// 原来的墙是「纯色方块 + 描边 + 箭头花纹」，跟背景毫无关系。这里只换画法，碰撞箱和开关逻辑一律不动：
//  · 第二章：盘根。几股带树皮纹理的根互相缠绕（和场景里的树枝同一套画法），长着苔和小叶；
//    封印的根上嵌着缓慢呼吸的符文光；守卫战的根栅从地里长出来；封印解开时根会缩回地里，散出光尘。
//  · 第一章：月石砌块。错缝石块、受月光的倒角、石缝里的苔；封门上三枚新月凹槽，点亮的会发光。
//  · 第四章：崖腹岩壁。不再是方方正正的土色块：边缘是起伏的岩口，有岩层纹、顶上的草和挂下来的碎石。
function w37h(n){n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)}

/* ---------------- 第二章：盘根 ---------------- */
const W37_RUNE={windLift:['#c9b8ff',typeof sc22GlowPink!=='undefined'?sc22GlowPink:null],court:['#f1dc9c',typeof sc22GlowGold!=='undefined'?sc22GlowGold:null],arena:['#ffb48a',typeof sc22GlowEmber!=='undefined'?sc22GlowEmber:null]};
function w37Roots(b,o={}){
 const {x,y,w,h}=b,cx=x+w/2,seed=x*.37+y*.11,n=o.strands||3,grow=o.grow==null?1:o.grow;
 if(grow<=0)return;
 g.save();
 if(grow<1){g.beginPath();g.rect(x-90,y+h*(1-grow)-10,w+180,h*grow+60);g.clip()}
 // 根后面一层暗影，让人看得出这里是实心的
 const sh=g.createLinearGradient(x-26,0,x+w+26,0);sh.addColorStop(0,'rgba(2,14,16,0)');sh.addColorStop(.5,'rgba(2,14,16,.5)');sh.addColorStop(1,'rgba(2,14,16,0)');
 g.fillStyle=sh;g.fillRect(x-26,y,w+52,h);
 const amp=Math.max(10,w*.55)+8,step=o.step||140;
 for(let i=0;i<n;i++){
  const ph=seed+i*2.3,off=(i-(n-1)/2)*Math.max(6,w*.32),width=(o.width||17)*(i===(n>>1)?1.18:.82);
  sc22Limb(()=>{let yy=y-14;g.moveTo(cx+off+Math.sin(ph+yy*.011)*amp,yy);
   while(yy<y+h+12){const y2=Math.min(y+h+16,yy+step),a=Math.sin(ph+yy*.011)*amp,c2=Math.sin(ph+y2*.011)*amp;
    g.bezierCurveTo(cx+off-a*.35,yy+step*.4,cx+off+c2*1.35,y2-step*.4,cx+off+c2,y2);yy=y2}},width,i%2?1:-1);
 }
 // 根须与苔
 g.strokeStyle='rgba(8,30,30,.85)';g.lineWidth=2;g.lineCap='round';
 for(let yy=y+50;yy<y+h-20;yy+=90){const k=w37h(yy*.13+seed);if(k<.4)continue;const sx=cx+(k-.5)*w*1.4,d=k>.7?1:-1;
  g.beginPath();g.moveTo(sx,yy);g.quadraticCurveTo(sx+d*16,yy+14,sx+d*10,yy+34+k*20);g.stroke()}
 if(typeof sc22Img==='function')for(let yy=y+70;yy<y+h-30;yy+=o.leafStep||210){const k=w37h(yy+seed*3);if(k<.3)continue;sc22Img('leaves'+((k*3)|0),cx+(k-.5)*w*1.8,yy+26,.2+.1*k,.5,.8)}
 // 封印符文：一枚圆环 + 新月，慢慢呼吸
 if(o.rune){const [col,glow]=W37_RUNE[o.rune]||W37_RUNE.windLift;
  for(let yy=y+110;yy<y+h-50;yy+=o.runeStep||300){const p=.5+.3*Math.sin(time*1.4+yy*.013);
   if(glow){g.globalCompositeOperation='lighter';g.globalAlpha=p*.75;g.drawImage(glow,cx-36,yy-36,72,72);g.globalCompositeOperation='source-over'}
   g.globalAlpha=.55+p*.45;g.strokeStyle=col;g.lineWidth=1.6;g.beginPath();g.arc(cx,yy,9.5,0,7);g.stroke();
   g.fillStyle=col;g.beginPath();g.arc(cx,yy,5.5,-1.25,1.25);g.arc(cx+3,yy,4.4,1.1,-1.1,true);g.closePath();g.fill();
   for(const d of [-1,1]){g.beginPath();g.moveTo(cx+d*13,yy);g.lineTo(cx+d*19,yy);g.stroke()}
   g.globalAlpha=1}}
 g.restore();
}
function w37Label(b,text,col){
 const near=Math.abs(player.x+player.w/2-(b.x+b.w/2));if(near>170)return;
 const a=Math.min(1,(170-near)/70);
 const ly=Math.min(b.y+b.h-30,Math.max(b.y+30,player.y-34)),lx=b.x+b.w/2+(player.x<b.x?-1:1)*(b.w/2+74);
 g.save();g.globalAlpha=a*.92;g.font='500 12px system-ui,"PingFang SC","Microsoft YaHei",sans-serif';g.textAlign='center';g.textBaseline='middle';
 g.shadowColor='#021014';g.shadowBlur=6;g.fillStyle=col;g.fillText(text,lx,ly);g.restore();
}
const W37_GONE=[];let w37Seen=new Map();
function w37ForestKey(b){return b.seal?'seal:'+b.seal:b.forestArenaWall?'arena:'+b.x:b.id==='root-gate'?'root-gate':null}
{const old=forestDrawPlatform;forestDrawPlatform=function(b){
 const sluice=b.seal==='windLift',court=b.seal==='court',gate=b.id==='root-gate',outer=b.id==='root-left-wall'||b.id==='root-right-wall',arena=!!b.forestArenaWall;
 if(!sluice&&!court&&!gate&&!outer&&!arena)return old(b);
 if(arena&&b._t37==null)b._t37=time;
 const grow=arena?Math.min(1,(time-b._t37)/.6):1;
 w37Roots(b,{strands:outer?4:gate?3:3,width:outer?24:gate?15:17,rune:sluice?'windLift':court?'court':arena?'arena':null,grow:grow<1?1-Math.pow(1-grow,3):1});
 if(sluice)w37Label(b,'封印 · 先转动引流轮','#e6dcff');
 else if(gate)w37Label(b,'根扉 · 从另一侧开闩','#e4e9c8');
 else if(court)w37Label(b,'封印 · 需要根印、林光钟与回声石','#f3e7c4');
}}
// 封印解开：根缩回地里
function w37ForestTick(dt){
 if(level!==1){w37Seen.clear();W37_GONE.length=0;return}
 const now=new Map();for(const b of platforms){const k=w37ForestKey(b);if(k)now.set(k,{x:b.x,y:b.y,w:b.w,h:b.h,seal:b.seal,arena:!!b.forestArenaWall,gate:b.id==='root-gate'})}
 for(const [k,r] of w37Seen)if(!now.has(k)&&W37_GONE.length<8)W37_GONE.push({...r,t:0});
 w37Seen=now;for(const e of W37_GONE)e.t+=dt;for(let i=W37_GONE.length-1;i>=0;i--)if(W37_GONE[i].t>1.6)W37_GONE.splice(i,1);
}
{const t=srTick21;srTick21=function(dt){t(dt);try{w37ForestTick(dt)}catch(e){}}}
{const old=forestHollow452;forestHollow452=function(){old();
 for(const e of W37_GONE){const k=Math.min(1,e.t/1.3),grow=1-k*k*(3-2*k);
  w37Roots(e,{strands:3,width:e.gate?15:17,rune:e.seal==='windLift'?'windLift':e.seal==='court'?'court':e.arena?'arena':null,grow});
  if(typeof sc22GlowCyan!=='undefined'){g.save();g.globalCompositeOperation='lighter';
   for(let i=0;i<14;i++){const q=w37h(i*3.7+e.x),yy=e.y+e.h*(1-grow)+(1-((e.t*.6+q)%1))*e.h*.5,a=(1-k)*.8;g.globalAlpha=a*(.4+.6*q);
    g.drawImage(sc22GlowCyan,e.x+e.w/2+(q-.5)*70-7,yy-7,14,14)}g.restore()}
 }}}

/* ---------------- 第一章：月石砌块 ---------------- */
function w37Masonry(x,y,w,h,o={}){
 const rowH=o.rowH||44,seed=x*.21+y*.05;
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const base=g.createLinearGradient(x,0,x+w,0);base.addColorStop(0,o.c0||'#22325c');base.addColorStop(.45,o.c1||'#30467a');base.addColorStop(1,o.c2||'#141f40');
 g.fillStyle=base;g.fillRect(x,y,w,h);
 for(let r=0,yy=y;yy<y+h;r++,yy+=rowH){
  const hh=Math.min(rowH,y+h-yy),k=w37h(r*7.31+seed);
  // 每块石头明暗略有不同
  g.fillStyle='rgba('+(k>.5?'190,210,255,':'0,6,24,')+(.04+.07*Math.abs(k-.5))+')';g.fillRect(x,yy,w,hh);
  // 倒角：上沿受光、下沿背光
  g.fillStyle='rgba(200,220,255,.28)';g.fillRect(x,yy+1,w,1.5);
  g.fillStyle='rgba(2,6,22,.55)';g.fillRect(x,yy+hh-2.5,w,2.5);
  if(w>30&&r%2){const jx=x+w*(.38+.24*k);g.fillStyle='rgba(2,6,22,.55)';g.fillRect(jx,yy,2,hh);g.fillStyle='rgba(200,220,255,.16)';g.fillRect(jx+2,yy,1,hh)}
  // 风化的小坑
  if(k>.62){g.fillStyle='rgba(4,10,30,.45)';g.beginPath();g.ellipse(x+w*(.2+.6*w37h(r+seed)),yy+hh*.55,2.4,1.6,0,0,7);g.fill()}
 }
 // 侧面体积
 const side=g.createLinearGradient(x,0,x+w,0);side.addColorStop(0,'rgba(180,205,255,.18)');side.addColorStop(.18,'rgba(0,0,0,0)');side.addColorStop(.8,'rgba(0,0,0,0)');side.addColorStop(1,'rgba(0,4,18,.5)');
 g.fillStyle=side;g.fillRect(x,y,w,h);
 g.restore();
 // 石缝里垂下的苔
 if(o.moss!==false){g.save();g.strokeStyle='rgba(120,200,170,.55)';g.lineWidth=1.4;g.lineCap='round';
  for(let i=0;i<Math.max(1,w/14);i++){const k=w37h(i*5.1+seed),sx=x+3+k*(w-6),len=8+k*22;if(k<.35)continue;
   g.beginPath();g.moveTo(sx,y+2);g.quadraticCurveTo(sx+Math.sin(time*.8+i)*2,y+len*.6,sx+1,y+len);g.stroke()}
  g.restore()}
}
function w37Crescent(cx,cy,on,col){
 g.save();g.fillStyle='rgba(2,6,22,.7)';g.beginPath();g.arc(cx,cy,12.5,0,7);g.fill();
 g.strokeStyle='rgba(190,210,255,.35)';g.lineWidth=1.2;g.beginPath();g.arc(cx,cy,13.5,0,7);g.stroke();
 if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.65+.2*Math.sin(time*2+cy);if(typeof sc22GlowPink!=='undefined')g.drawImage(sc22GlowPink,cx-32,cy-32,64,64);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 g.fillStyle=on?(col||'#f3ecff'):'#3a4a78';g.beginPath();g.arc(cx,cy,8.5,-1.3,1.3);g.arc(cx+4,cy,7,1.15,-1.15,true);g.closePath();g.fill();
 g.restore();
}
if(typeof moonDrawGate22==='function'){
 moonDrawGate22=function(b){const {x,y,w,h}=b;
  w37Masonry(x,y,w,h,{rowH:46});
  // 中央刻槽与三枚新月
  g.save();g.fillStyle='rgba(2,6,22,.35)';g.fillRect(x+w/2-3,y+30,6,h-60);g.restore();
  const n=moonSeals22();for(let i=0;i<3;i++)w37Crescent(x+w/2,y+90+i*120,i<n);
  // 门楣：比门略宽的一块压顶石
  w37Masonry(x-6,y-16,w+12,18,{rowH:18,moss:false,c0:'#2c3f70',c1:'#3c5590',c2:'#1a2850'});
 };
}
{const old=moonDrawStone;moonDrawStone=function(b){
 if(b.pillar22){const {x,y,w,h}=b;
  w37Masonry(x+3,y+18,w-6,h-36,{rowH:54});
  // 柱身凹槽
  g.save();g.strokeStyle='rgba(2,6,22,.4)';g.lineWidth=2;for(const f of [.3,.5,.7]){g.beginPath();g.moveTo(x+w*f,y+22);g.lineTo(x+w*f,y+h-22);g.stroke()}g.restore();
  w37Masonry(x-5,y,w+10,18,{rowH:18,moss:false,c0:'#2c3f70',c1:'#3c5590',c2:'#1a2850'});
  w37Masonry(x-7,y+h-18,w+14,18,{rowH:18,moss:false,c0:'#22325c',c1:'#30467a',c2:'#141f40'});
  w37Crescent(x+w/2,y+h*.42,false);return}
 if(b.cryptWall22){const vy0=Math.max(b.y,camY-40),vy1=Math.min(b.y+b.h,camY+H/scale+40);if(vy1>vy0)w37Masonry(b.x,b.y,b.w,b.h,{rowH:40,c0:'#1a2a4e',c1:'#22355f',c2:'#0b1430'});return}
 if(b.arena22){const {x,y,w,h}=b;w37Masonry(x,y,w,h,{rowH:42,c0:'#2a2150',c1:'#3a2c6a',c2:'#160f30'});
  g.save();g.globalCompositeOperation='lighter';for(let yy=y+30;yy<y+h-20;yy+=64){const p=.5+.4*Math.sin(time*3+yy*.05);g.globalAlpha=p;g.fillStyle='#c8a8ff';g.fillRect(x+w/2-1.5,yy,3,22);if(typeof sc22GlowPink!=='undefined'){g.globalAlpha=p*.5;g.drawImage(sc22GlowPink,x+w/2-20,yy-8,40,40)}}g.restore();return}
 return old(b);
}}

/* ---------------- 第四章：崖腹岩壁 ---------------- */
const W37_ROCK=new Set(['belly','bellywall','bellyceil','rockceil']);
function w37Rock(b){
 const {x,y,w,h}=b,seed=x*.013+y*.007,ceil=b.kind==='bellyceil'||b.kind==='rockceil';
 const J=(i,a)=>(w37h(i*1.7+seed)-.5)*a;
 g.save();g.beginPath();g.moveTo(x,y);
 // 上沿保持平直（能站的地方），左右是起伏的岩口，下沿挂着碎石
 g.lineTo(x+w,y);
 for(let yy=y+16,i=0;yy<y+h;yy+=18,i++)g.lineTo(x+w+Math.abs(J(i,18)),yy);
 g.lineTo(x+w+4,y+h);
 for(let xx=x+w-10,i=0;xx>x;xx-=20,i++)g.lineTo(xx,y+h+Math.abs(J(i+40,ceil?26:12)));
 g.lineTo(x-4,y+h);
 for(let yy=y+h-16,i=0;yy>y;yy-=18,i++)g.lineTo(x-Math.abs(J(i+80,18)),yy);
 g.closePath();
 windTexturePath39('t_rock',x-20,y,w+40,h+30);
 const sh=g.createLinearGradient(0,y,0,y+h);sh.addColorStop(0,'rgba(255,236,210,.16)');sh.addColorStop(.18,'rgba(60,36,24,.12)');sh.addColorStop(1,'rgba(30,18,14,.5)');g.fillStyle=sh;g.fill();
 g.save();g.clip();
 // 岩层：几道长而起伏的暗纹
 g.lineCap='round';
 for(let yy=y+38,i=0;yy<y+h-10;yy+=46+((i*13)%22),i++){
  g.strokeStyle='rgba(40,24,18,.32)';g.lineWidth=3;g.beginPath();g.moveTo(x-20,yy+J(i+120,10));
  for(let xx=x;xx<=x+w+20;xx+=60)g.lineTo(xx,yy+J(i*7+xx*.01,10));g.stroke();
  g.strokeStyle='rgba(255,230,200,.12)';g.lineWidth=1;g.beginPath();g.moveTo(x-20,yy+3+J(i+120,10));
  for(let xx=x;xx<=x+w+20;xx+=60)g.lineTo(xx,yy+3+J(i*7+xx*.01,10));g.stroke();
 }
 // 外缘的体积：左亮右暗
 const side=g.createLinearGradient(x-18,0,x+w+18,0);side.addColorStop(0,'rgba(255,230,200,.16)');side.addColorStop(.08,'rgba(0,0,0,0)');side.addColorStop(.92,'rgba(0,0,0,0)');side.addColorStop(1,'rgba(30,16,10,.45)');g.fillStyle=side;g.fillRect(x-20,y,w+40,h+30);
 g.restore();
 // 顶面：一道受光的边 + 草（天花板不长草）
 g.fillStyle='rgba(255,240,215,.75)';g.fillRect(x,y,w,2);
 if(!ceil){g.fillStyle='#7cc46a';for(let k=x+4;k<x+w-4;k+=7){const hh=2+((k*7)%6);g.fillRect(k,y-hh+1,2,hh)}
  g.fillStyle='#5aa452';for(let k=x+8;k<x+w-4;k+=13){const hh=3+((k*5)%5);g.fillRect(k,y-hh+1,2,hh)}}
 g.restore();
}
if(typeof windDrawPlatform23==='function'){const old=windDrawPlatform23;windDrawPlatform23=function(b){
 if(W37_ROCK.has(b.kind)&&!b.arenaGate24&&!b.bell24){wCached24(b,b.x-30,b.y-30,b.w+60,b.h+60,()=>w37Rock(b));return}
 old(b);
}}
