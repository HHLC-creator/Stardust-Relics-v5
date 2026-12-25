// 沉月地宫 · 兵冢。战斗进程只在本次到访保留，传承落幕后月印与星技分别写入原存档。
const TOMB73={left:3680,right:4410,seat:4260,top:1320,floor:1350};
let tomb73;
function tombGround73(x){return x>=4200&&x<=4320?TOMB73.top:TOMB73.floor}
function tombActive73(){return level===0&&!!tomb73&&tomb73.state!=='idle'}
function tombRitual73(){return level===0&&tomb73?.state==='ritual'}
function tombNeeds73(){return !moonHasSeal22('b')||!g30HasArt('crescent')}
function tombReset73(){
 platforms=platforms.filter(b=>!b.tombGate73);
 enemies=enemies.filter(e=>!e.tomb73);
 tomb73={state:'idle',t:0,guard:null,souls:[]};
}
function tombPrompt73(){
 if(level!==0||moonDeath||!tomb73)return '';
 if(tomb73.state==='trial')return '试锋';
 if(!tombActive73()&&tombNeeds73()&&player.on&&Math.abs(player.x+player.w/2-TOMB73.seat)<90&&
    Math.abs(player.y+player.h-TOMB73.top)<40)return moonHasSeal22('b')?'重访圣座':'唤醒圣座';
 return '';
}
function tombTrialCast73(){
 if(!tombActive73()||tomb73.state!=='trial'||g30SkillEquipped('crescent'))return false;
 useArt72('crescent');
 return true;
}
function tombInteract73(){
 if(!tombPrompt73())return false;
 if(tomb73.state==='trial'){useArt72('crescent');return true}
 for(const x of [TOMB73.left-26,TOMB73.right]){
  platforms.push({x,y:735,w:26,h:TOMB73.floor-735,tombGate73:true});
  burst(x+13,1344,'#b0ddff',24);
 }
 tomb73.state='summon';tomb73.t=0;
 shake=Math.max(shake,5);
 moonSay('沉月兵冢 · 第一阵  /  破除守月之灵',2.6);
 return true;
}
function tombSpawn73(x,kind){
 const elite=kind==='guardian',fly=kind==='spirit';
 const e={x,y:tombGround73(x)-34-(fly?148:0),l:TOMB73.left+25,r:TOMB73.right-25,type:kind,tomb73:true,tombElite73:elite,
  alive:true,flash:0,hp:elite?14:2,vel:0,turn:0,dir:1,mode:'approach',t:0,move:0};
 enemies.push(e);
 burst(x,e.y+12,'#cfe7ff',18);
 return e;
}
function tombParry73(e){
 if(!e.tombElite73||!(e.mode==='rush'||(e.mode==='wind'&&e.t>.32)))return;
 e.mode='stun';e.t=0;
 burst(e.x,e.y,'#ffe5a8',20);
 combatHitstop=Math.max(combatHitstop,.09);
 shake=Math.max(shake,5);sfx('parry');
}
function tombStep73(e,dt){
 const p=player,px=p.x+p.w/2,py=p.y+p.h/2;
 const dx=px-e.x,dir=Math.sign(dx)||e.dir;
 const edge=x=>Math.max(TOMB73.left+25,Math.min(TOMB73.right-25,x));
 const next=mode=>{e.mode=mode;e.t=0};
 e.t+=dt;e.flash=Math.max(0,e.flash-dt);
 if(!e.tombElite73){
  if(e.recoil73&&stepRecoil73(e,dt))return;
  e.dir=dir;
  const air=e.type==='spirit';
  const diving=air&&e.t%3>1.45;
  e.x=edge(e.x+((air?diving?151:58:71)*dir+e.vel)*dt);
  e.vel*=Math.exp(-12*dt);
  const y=tombGround73(e.x)-34;
  e.y=air?Math.min(y,e.y+((diving?py-12:y-146+18*Math.sin(e.t*5))-e.y)*dt*3):y;
  if(e.t>.5&&p.dash<=0&&Math.abs(px-e.x)<28&&Math.abs(py-e.y-13)<32)hurt();
  return;
 }
 const hit=(w,h,x=e.x,y=e.y+9)=>{if(p.dash<=0&&Math.abs(px-x)<w&&Math.abs(py-y)<h)hurt()};
 switch(e.mode){
  case 'approach':{
   e.dir=dir;
   const range=[264,89,290][e.move];
   if(Math.abs(dx)>range)e.x=edge(e.x+dir*dt*(e.move===1?165:115));
   else if(e.t>.42){
    e.from=e.x;
    e.to=edge(e.x+dir*310);
    moonChime73('warn');
    next(['wind','gather','rise'][e.move]);
   }
   break;
  }
  case 'wind':if(e.t>=.55)next('rush');break;
  case 'rush':
   e.x=e.from+(e.to-e.from)*Math.min(1,e.t/.36);
   hit(41,41,e.x+e.dir*23,tombGround73(e.x)-24);
   if(e.t>=.36)next('recover');
   break;
  case 'gather':if(e.t>=.6)next('spin');break;
  case 'spin':
   if(p.dash<=0&&Math.hypot(dx,py-e.y-5)<116)hurt();
   if(e.t>=.42)next('recover');
   break;
  case 'rise':{
   const k=Math.min(1,e.t/.46);
   e.y=tombGround73(e.from)-34-196*(2*k-k*k);
   if(k>=1)next('suspend');
   return;
  }
  case 'suspend':
   if(e.t<.36)e.to=edge(px);
   e.x+=(e.to-e.x)*Math.min(1,dt*12);
   if(e.t>=.72){e.x=e.to;e.high=e.y;next('fall')}
   return;
  case 'fall':
   e.y=e.high+(tombGround73(e.x)-34-e.high)*Math.min(1,(e.t/.24)**2);
   hit(38,41);
   if(e.t<.24)return;
   hit(98,53,e.x,tombGround73(e.x)-15);
   burst(e.x,tombGround73(e.x),'#c1defc',28);
   shake=Math.max(6,shake);next('recover');
   break;
  case 'stun':
  case 'recover':
   if(e.t>(e.mode==='stun'?1.5:e.move===2?1.25:.78)){
    e.move=(e.move+1)%3;
    next('approach');
   }
   break;
 }
 e.y=tombGround73(e.x)-34;
}
function tombSlash73(x,y){
 if(!tombActive73()||tomb73.state!=='trial')return;
 tomb73.souls=tomb73.souls.filter(s=>{
  if(Math.hypot(x-s.x,y-s.y)>CRESCENT_RADIUS73)return true;
  burst(s.x,s.y,'#e8f4ff',24);
  return false;
 });
 if(tomb73.souls.length){
  moonSay('靠近余下的银雾残魂 · 再施弦月回斩',2.4);return;
 }
 for(const b of platforms)if(b.tombGate73)burst(b.x+13,b.y+b.h-85,'#ffe5a8',24);
 tombReset73();
 moonSay('试锋已成 · 兵冢石门开启',3);
}
function tombTick73(dt){
 if(!tombActive73())return;
 const a=tomb73,p=player;
 if(moonDeath||p.hp<=0){tombReset73();return}
 a.t+=dt;
 if(a.state==='ritual'){
  const k=Math.min(1,a.t/.95),q=k*k*(3-2*k);
  p.x=a.startX+(TOMB73.seat-p.w/2-a.startX)*q;
  p.y=a.startY+(TOMB73.top-p.h-a.startY)*q-55*Math.sin(k*Math.PI);
  p.vx=p.vy=p.dash=0;p.inv=1;
  camVelocity=0;
  cam+=(TOMB73.seat-W/scale*.5-cam)*(1-Math.exp(-4*dt));
  stepShaftView(p,dt);
  shake=Math.max(0,shake-30*dt);
  if(a.t<3.6)return;
  p.hp=growthMaxHp30();p.on=true;p.jumps=0;p.face=1;
  hpEl.textContent=growthHpText30();g30EnGain(g30EnMax);
  g30LearnArt('crescent');awardSeal73('b');
  a.state='trial';a.t=0;
  a.souls=[{x:4170,y:1314},{x:4325,y:1280},{x:4380,y:1315}];
  burst(TOMB73.seat,TOMB73.top-20,'#ffe5a8',30);
  return;
 }
 if(a.state==='trial'){
  if(g30En<2)g30EnGain(2-g30En);
  return;
 }
 if(a.state==='summon'){
  if(a.t<.72)return;
  tombSpawn73(3785,'sentinel');tombSpawn73(4376,'sentinel');tombSpawn73(4040,'spirit');
  a.state='first';a.t=0;
 }
 if(a.state==='prepare'){
  if(a.t<1.05)return;
  a.guard=tombSpawn73(p.x<4030?4290:3850,'guardian');
  a.state='duel';a.t=0;
 }
 let live=0;
 for(const e of enemies)if(e.tomb73&&e.alive){live++;tombStep73(e,dt)}
 if(live)return;
 if(a.state==='first'){
  a.state='prepare';a.t=0;
  moonSay('第二阵 · 残月守卫  /  突刺可迎刃弹反',2.6);
 }else if(a.state==='duel'){
  a.state='ritual';a.t=0;a.startX=p.x;a.startY=p.y;
  a.guard.y=tombGround73(a.guard.x)-34;
  p.inv=1;p.vx=p.vy=p.dash=0;
  moonChime73('ritual');
 }
}
function tombTrialKey73(){
 const i=G30.artSlots.indexOf('crescent');
 return i<0?'任一星技键':artKey72(i);
}
function tombGuide73(){
 if(!tombActive73())return null;
 const a=tomb73;
 if(a.state==='trial'){
  const s=a.souls[0];
  return {x:s.x,y:s.y,text:'试锋 · 靠近残魂，按 '+tombTrialKey73()+' 释放弦月回斩'};
 }
 const foe=enemies.find(e=>e.tomb73&&e.alive);
 return {x:foe?.x??4260,y:foe?.y??1280,text:tombRitual73()?'沉月残镰 · 承继':a.state==='duel'?'残月守卫 · 跳过突刺或迎刃弹反':'沉月兵冢 · 击退守月之灵'};
}
// 兵冢绘本。静态矢量轮廓复用，明暗随世界时间、守卫架势与传承节奏变化。
const {tombDraw73,tombOverlay73}=(()=>{
 const silver='#e8f4ff',gold='#ffe5a8',blue='#4a6fa5',indigo='#182948';
 const paths=new Map();
 function ink(d,fill,edge,w=1){
  if(!paths.has(d))paths.set(d,new Path2D(d));
  const p=paths.get(d);
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke(p)}
 }
 function wash(x,y,u,v,a,b){
  const c=g.createLinearGradient(x,y,u,v);c.addColorStop(0,a);c.addColorStop(1,b);return c;
 }
 function oval(x,y,w,h,c){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill();
 }
 function rim(x,y,r,col,w=1,a=0,b=7){
  g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=col;g.lineWidth=w;g.stroke();
 }
 function glow(x,y,w,h,alpha){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=alpha;
  g.drawImage(sc22GlowCyan,x-w/2,y-h/2,w,h);g.restore();
 }
 function shaft(x,y,h,w,k){
  g.save();g.translate(x,y);g.scale(w/100,h/520);g.globalAlpha*=k;
  ink('M-25 -520 L25 -520 91 0 -100 0Z',wash(0,-520,0,0,'#a4d5ff04','#badbff7a'));
  ink('M-12 -520 L7 -520 26 0 -42 0Z',wash(0,-520,0,0,'#c9dfff13','#e8f4ff65'));
  glow(0,-22,235,90,.62);
  for(let i=0;i<23;i++){
   const a=(time*.09+i*.371)%1;
   oval((Math.sin(i*12.5+time*.45)*.5+Math.cos(i)*.5)*(76-43*a),-a*510,1.4,2.1,'#e8f4ffaf');
  }
  g.restore();
 }
 function scythe(x,y,s,r){
  g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);
  ink('M-2 32 L-2 -45 2 -45 1 25 0 38Z',wash(-2,0,2,0,gold,blue));
  ink('M-6 -40 Q20 -76 49 -30 Q20 -53 7 -31 Q-1 -29 -6 -40Z',wash(0,-58,0,-31,silver,'#7ea4ca'),silver,.8);
  ink('M-8 -27 Q-24 -48 5 -57 Q-9 -45 3 -36Z',gold);
  ink('M0 -49 L6 -39 0 -29 -6 -39Z',indigo,gold);
  oval(0,-39,2,3,silver);
  ink('M-5 -31 Q-6 -18 -23 -10 Q-8 -10 -1 -27Z','#9dbaf2');
  g.restore();
 }
 function figure(nod,ghost){
  const cloth=wash(-19,-22,10,27,ghost?'#c0e3ff':'#4a6fa5',ghost?'#538dd724':'#162644');
  // 长披风、跪膝胫甲、覆额月冠及双层肩甲
  ink('M-10 -14 Q-26 -5 -32 17 L-47 29 Q-28 24 -32 32 Q-16 30 -3 18 L3 -9Z',cloth,'#9dbceb88');
  ink('M-16 -4 Q-25 23 -39 25 Q-26 24 -16 -4','#b3d2ff88');
  ink('M-9 12 L-16 28 -12 33 -2 33 -3 19 9 22 9 31 22 32 15 26 16 14Z','#10213e','#8aaacd');
  ink('M-14 -7 L0 -13 15 -7 8 4 14 20 0 15 -18 25 -10 5Z',cloth,'#8ba5cf');
  ink('M-12 0 L0 6 12 0 3 11 -3 11Z',gold);
  ink('M-4 -10 Q-21 -15 -24 3 L-12 0ZM4 -11 Q18 -15 22 1 L12 -2Z',wash(0,-12,0,0,silver,blue),gold,.8);
  g.save();g.translate(2,-13+4*nod);g.rotate(nod*.65);
  ink('M-8 -9 Q-6 -22 8 -18 L13 -11 10 2 3 7 -7 2Z','#0c1935','#93b5d8');
  ink('M-12 -6 Q-12 -23 5 -22 Q14 -20 15 -10 L6 -8 1 2 -4 -6 -9 3Z',wash(-10,-10,13,-15,blue,silver));
  ink('M-6 -16 Q-16 -21 -17 -33 Q-2 -15 12 -28 Q12 -20 6 -16 L1 -10Z',gold);
  ink('M3 -4 L11 -7 7 -3Z',silver);
  g.restore();
 }
 function ruins(x,i){
  g.save();g.translate(x,1350);
  oval(0,-1,70,7,'#060e2066');
  for(let j=0;j<4;j++){
   g.save();g.translate((j-1.5)*25,0);g.rotate(Math.sin(i*4+j*3)*.49);
   g.scale(1,.72+.43*Math.sin(j*3.4+i)**2);
   if((j+i)%2)ink('M-2 -5 L-1 -83 -7 -87 1 -116 7 -86 2 -83 2 -5Z',wash(0,-121,0,0,'#bed9f4','#283c63'));
   else{
    ink('M-5 -1 L-5 -45 -21 -53 -2 -52 -2 -71 2 -71 3 -52 19 -56 5 -45 3 -7Z',wash(0,-84,0,0,'#d9b985',blue));
    ink('M0 -45 L3 -4 0 -11Z',silver);
   }
   g.restore();
  }
  for(let j=0;j<8;j++){
   g.save();g.translate(15*j-52,0);g.scale(.65+(j%3)*.22,.47+Math.sin(j*17+i)**2);
   ink('M-18 0 L-11 -12 4 -17 14 -9 21 0Z',wash(0,-17,0,0,'#465f86','#101d3a'));
   ink('M-12 -11 L4 -17 14 -9 2 -13Z','#7a99bd');
   g.restore();
  }
  g.restore();
 }
 function mural(x){
  g.save();g.translate(x,1118);
  g.globalAlpha=.36;
  rim(0,0,97,'#a1bddd',3,.36,5.24);rim(0,0,105,gold,1.4,1.38,5.91);
  ink('M-58 -57 C-81 81 72 74 79 -28 C78 105 -100 100 -58 -57Z','#c5d9f1');
  scythe(-8,14,1.47,.65);
  for(let i=0;i<40;i++){
   g.save();g.translate(90*Math.cos(4.2*i),78*Math.sin(i*12.8));g.rotate(i*1.31);
   ink('M-4 0 L-1 -6 2 0 14 7Z','#152440');g.restore();
  }
  g.restore();
 }
 function gate(x){
  g.save();g.translate(x,1350);
  ink('M-13 0 V-615 H13 V0Z',wash(-13,0,13,0,'#37527b','#0f1f36'),'#95b6d4');
  for(let j=0;j<7;j++){
   g.save();g.translate(0,-53-91*j);
   ink('M0 39 L-8 0 0 -39 8 0Z',indigo,'#d2b688');
   rim(0,0,6,gold,2,.18,4.8);
   g.restore();
  }
  glow(0,-45,58,180,.65);g.restore();
 }
 function altar(){
  g.save();g.translate(4260,1320);
  oval(0,-1,52,6,'#132140cc');
  ink('M-43 0 L-36 -9 -21 -10 -16 -23 16 -23 21 -10 36 -9 43 0Z',wash(0,-24,0,0,'#93accd',indigo),gold);
  ink('M0 -26 L7 -16 0 -5 -7 -16Z',blue,gold);
  const a=tomb73;
  if(tombNeeds73()||tombRitual73()){
   const k=tombRitual73()?Math.min(1,Math.max(0,a.t-.52)):0;
   const y=-47-68*k;
   if(tombRitual73())g.globalAlpha=Math.max(0,Math.min(1,(2.5-a.t)*2));
   glow(0,y-32,138,142,.63);scythe(-11,y,1.18,.55*(1-k));
   if(tombRitual73())g.globalAlpha=Math.max(0,1-2*a.t);
   const sy=y-95+Math.sin(time*2)*5;
   glow(0,sy,90,90,.65);
   rim(0,sy,26,gold,1,.38+time,5.9+time);rim(0,sy,21,silver);
   oval(0,sy,15,15,silver);oval(-6,sy-3,13,13,indigo);
   g.textAlign='center';g.font='600 14px serif';g.fillStyle=gold;
   g.fillText('月印 · 朔',0,sy-37);
  }else{
   glow(0,-20,130,96,.46);
   rim(0,-31,21,gold,2,.22,2.98);
  }
  g.restore();
 }
 function fighter(e,nod=0){
  const elite=e.tombElite73,air=e.type==='spirit',m=e.mode;
  const y=e.y+(elite?0:11);
  oval(e.x,tombGround73(e.x)-1,elite?32:19,4,'#09142599');
  g.save();g.translate(e.x,y);g.scale(e.dir,1);
  if(elite&&!nod){
   const halo=g.createRadialGradient(0,0,14,0,0,60);
   halo.addColorStop(0,'#07152def');halo.addColorStop(1,'#07152d00');
   oval(0,0,60,60,halo);
   if(m==='wind'||m==='rush'){
    const k=m==='wind'?e.t/.55:1;
    const length=Math.abs(e.to-e.x)+33;
    g.fillStyle=wash(0,0,length,0,'#c8e7ff00','#ffe5a8aa');g.fillRect(0,8,length,3);
    glow(18,7,90*k,46,k);
    if(m==='rush'){
     ink('M59 9 Q-41 -16 -140 9 L-16 12 -74 23Z',wash(-138,0,58,0,'#4a6fa500',silver));
     g.rotate(.32);
    }
   }
   if(m==='spin'||m==='gather'){
    const k=m==='gather'?e.t/.6:1;
    glow(0,5,216,216,k*.5);
    rim(0,5,104,'#d2e7ff88');
    rim(0,5,104,gold,2,-1.57,-1.57+6.28*k);
    if(m==='spin'){
     g.save();g.rotate(e.t*21);
     ink('M0 -104 A104 104 0 1 1 -104 0 Q-74 117 28 78 Q139 14 0 -104',wash(-104,0,96,0,'#e8f4ff30',silver));g.restore();
    }
   }
   if(m==='suspend'||m==='fall'){
    const end=tombGround73(e.to)-y;
    g.fillStyle=wash(0,0,0,end,'#e8f4ff00','#ffe5a877');
    const dx=(e.to-e.x)*e.dir;g.fillRect(dx-14,0,28,end);
    oval(dx,end-2,98,6,'#ffe5a866');
   }
   if(m==='stun'||m==='recover')g.rotate(.23);
  }
  if(!elite)g.scale(.69,.69);
  if(air){glow(0,3,134,106,.66);g.globalAlpha=.85}
  if(e.flash>0)glow(0,0,119,112,e.flash*3);
  figure(nod,air);
  if(elite){
   const angle=nod?.8:m==='wind'?-.92:m==='rush'?1.58:m==='spin'?e.t*21:m==='fall'?2.14:.25;
   scythe(13,1,1.1,angle);
  }else if(!air)ink('M17 27 L17 -33 13 -37 18 -56 23 -37 20 -33 20 25Z',silver);
  g.restore();
 }
 function ritual(){
  const a=tomb73,t=a.t,p=player;
  if(t<1.55){
   g.save();g.globalAlpha=Math.min(1,(1.55-t)*1.8);
   fighter(a.guard,Math.min(1,t*2));g.restore();
  }
  const k=Math.min(1,t/1.8);
  for(let i=0;i<47;i++){
   const q=Math.max(0,Math.min(1,(k-.12-(i%8)*.046)*1.9));
   if(!q||q===1)continue;
   const x=a.guard.x*(1-q)+4260*q+25*Math.sin(8*i+q*5);
   const y=a.guard.y*(1-q)+1147*q-85*Math.sin(q*3.14+i*.07);
   oval(x,y,1.6,2.4,i%2?gold:silver);
  }
  if(t>1.35){
   const sy=1205,tx=p.x+p.w/2+9,ty=p.y+20;
   g.save();g.globalAlpha=Math.min(1,(t-1.35)*2,Math.max(0,(3.35-t)*2));
   for(let i=0;i<6;i++){
    const z=time*6+i*1.05;
    g.strokeStyle=i%2?'#b6ddffbb':'#e8f4ff99';g.lineWidth=1.3;g.beginPath();g.moveTo(4260,sy);
    g.bezierCurveTo(4260+85*Math.cos(z),sy+49,tx-48*Math.cos(z),ty-35,tx,ty);g.stroke();
   }
   glow(tx,ty,167,163,.9);g.restore();
  }
 }
 function tombDraw73(){
  if(level!==0||!tomb73||camY+H/scale<735||cam>4510||cam+W/scale<2880)return;
  const a=tomb73;
  const visible=x=>x+147>cam&&x-147<cam+W/scale;
  g.save();g.lineJoin='round';g.lineCap='round';
  for(const x of [3150,3530,4010])if(visible(x))mural(x);
  for(const x of [3210,4010,4260])if(visible(x))shaft(x,tombGround73(x),545,105,x===4260&&tombRitual73()?1:.37);
  for(const [i,x] of [3090,3320,3545,3890,4110].entries())if(visible(x))ruins(x,i);
  for(const x of [3450,3785])if(visible(x)){
   g.save();g.translate(x,1350);g.globalAlpha=.32;
   g.scale(2.12,2.12);g.translate(0,-25);figure(.78,false);
   ink('M-19 24 Q-19 6 -6 12 L0 14 8 7 16 24Z',wash(0,10,0,24,blue,indigo),'#7496af');
   ink('M8 25 L8 -5 1 -8 9 -9 10 -17 12 -9 19 -8 12 -5 11 25Z','#b9d3e9');
   g.restore();
  }
  if(visible(4260))altar();
  if(tombActive73()){
   gate(TOMB73.left-13);gate(TOMB73.right+13);
   for(const e of enemies)if(e.tomb73&&e.alive)fighter(e);
   if(tombRitual73())ritual();
   for(const s of a.souls){
    const bob=Math.sin(time*3+s.x)*4;
    g.save();g.translate(s.x,s.y+bob);
    glow(0,0,95,125,.74);
    g.scale(.69,.69);g.globalAlpha=.74;figure(.45,true);
    for(let i=0;i<6;i++)oval(Math.cos(time*2+i)*28,Math.sin(time*2+i)*33,1.8,2.6,silver);
    g.restore();
   }
  }
  g.restore();
 }
 function tombOverlay73(){
  if(!tombActive73())return;
  const a=tomb73,h=W/2;
  g.save();g.textAlign='center';g.lineCap='round';
  if(a.state==='duel'){
   const e=a.guard,y=Math.max(54,H*.093),w=Math.min(W*.38,410);
   const c=g.createRadialGradient(h,y,3,h,y,w*.78);c.addColorStop(0,'#07152dcd');c.addColorStop(1,'#07152d00');
   g.fillStyle=c;g.fillRect(h-w,y-39,w*2,74);
   g.font='600 17px serif';g.fillStyle=gold;g.fillText('残 月 守 卫',h,y-8);
   g.beginPath();g.moveTo(h-w/2,y+5);g.lineTo(h+w/2,y+5);g.lineWidth=6;g.strokeStyle='#081321';g.stroke();
   g.beginPath();g.moveTo(h-w/2,y+5);g.lineTo(h-w/2+w*Math.max(0,e.hp)/14,y+5);
   g.lineWidth=3.5;g.strokeStyle=wash(h-w/2,0,h+w/2,0,'#7bb4ff',silver);g.stroke();
   for(const i of [-1,1]){g.save();g.translate(h+i*w/2,y+5);ink('M0 -6 L8 0 0 6 -8 0Z',indigo,gold);g.restore()}
   const cue={wind:'掠斩 · 起跳或迎刃弹反',gather:'满月旋镰 · 离开光圈',suspend:'重斩 · 避开落点',stun:'弹反成功'}[e.mode];
   if(cue){g.font='14px serif';g.fillStyle=silver;g.fillText(cue,h,y+28)}
  }else if(tombRitual73()){
   const t=a.t,k=Math.min(1,t*3,(3.6-t)*2.6);
   g.globalAlpha=k;
   const y=H*.14;
   g.fillStyle=wash(0,0,0,H*.65,'#050b1aeb','#09142800');g.fillRect(0,0,W,H*.65);
   g.font='600 '+Math.min(35,W*.052)+'px serif';g.fillStyle=gold;g.fillText('沉月残镰 · 承继',h,y);
   g.fillStyle=wash(h-183,0,h,0,'#ffe5a800',gold);g.fillRect(h-183,y+17,183,1);
   g.fillStyle=wash(h,0,h+183,0,gold,'#ffe5a800');g.fillRect(h,y+17,183,1);
   g.globalAlpha=k*Math.min(1,Math.max(0,(t-.7)*2));
   g.font='17px serif';g.fillStyle=silver;g.fillText('习得主动星技「弦月回斩」· 同步获「月印·朔」',h,y+48,W*.86);
  }else if(a.state==='trial'){
   g.font='600 16px serif';g.fillStyle=gold;
   g.fillText('试锋 · '+tombTrialKey73()+'  弦月回斩  /  震碎残魂 '+(3-a.souls.length)+' / 3',h,H*.19,W*.66);
  }
  g.restore();
 }
 return {tombDraw73,tombOverlay73};
})();
