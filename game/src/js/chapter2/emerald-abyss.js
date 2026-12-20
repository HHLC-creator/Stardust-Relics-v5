// 开发预览59《深翠荆渊》 · 平台与落点均用脚底坐标。
// 归藤在西侧给旧孢泉留出独立竖井，未开锁时无法从斜廊直接二跳登顶。
const EA59_PLATFORMS=[
 ['entry',4720,-1400,210],['slope1',4860,-1200,220],['camp',5280,-1080,240],
 ['midRest',5920,-1040,210],['eastFoot',6480,-960,230],
 ['nestEntry',5930,-760,180],['nestStep',5760,-620,90],['nestRoom',6060,-620,340],
 ['coil1',6790,-1080,190],['launch',7010,-1150,165],['coil2',6630,-1230,160],
 ['coil3',6850,-1375,175],['coil4',6680,-1510,160],['coil5',6930,-1630,205],
 ['overlook',6580,-1760,600],['skyEast',6110,-1710,295],
 ['skyWest',5550,-1660,265],['latchPlat',5220,-1720,220]
];
const EA59_BRIDGE=[['returnWest',4165,-1785,375],['returnEast',4690,-1720,530]];
// 地图在模块加载后注册一次。捷径解锁前不显示未长出的藤桥。
m37RegisterAbyss(EA59_PLATFORMS,EA59_BRIDGE);
const EA59_WINDS=[
 ['cross',5720,-1210,86,-895],['nest',6368,-1040,108,-560],
 ['crown',7184,-1840,66,-1090],['return',4552,-1850,112,-1515]
];
const EA59_BUDS=[
 [5030,-1248,-1200],[5230,-1160,-1020],
 [5610,-1040,-883],[5820,-1100,-883],
 [6135,-987,-850],[6305,-1015,-850],[6475,-1043,-960],
 [5865,-670,-546],[6035,-680,-546],
 [6810,-1180,-1080],[7000,-1330,-1080],
 [5960,-1710,-1600]
];
const EA59_STARS=[[4880,-1470],[5210,-1240],[5630,-1140],[6305,-1140],
 [5810,-667],[6220,-673],[6740,-1290],[7030,-1690],[5950,-1800]];
function ea59AddStars(){
 // 在 forestLoad 之前注册，由原版按存档槽恢复；新开局不会偷读旧槽。
 EA59_STARS.forEach(([x,y],i)=>collect.push({x,y,got:false,saveKey452:'ea59_s'+(i+1)}));
}
function ea59Platform([id,x,y,w]){
 platforms.push({id:'ea59_'+id,x,y,w,h:24,forest:true,specialShortcut08:true,twig22:true});
}
function ea59Wind([id,x,y,w,end]){
 windZones.push({id:'ea59_'+id,x,y,w,h:end-y,spore21:true,jumpLift54:true});
}
function ea59Bridge(){
 if(!forestState.abyssLoop59||platforms.some(p=>p.id==='ea59_returnEast'))return;
 EA59_BRIDGE.forEach(ea59Platform);
 ea59Wind(EA59_WINDS[3]);
}
// 记录各段安全点的左缘和脚底，与 forestPlace 保持一致。
const EA59_SAFE={slope:[4880,-1200],camp:[5390,-1080],mid:[5950,-1040],nest:[5776,-620],foot:[6520,-960]};
const EA59_THORNS=[
 ['hurdle',4840,-1428,42,28,'slope'],['hurdle',4960,-1228,40,28,'slope'],
 ['pit',5080,-1030,200,30,'slope'],['pit',5520,-895,435,30,'camp'],
 ['pit',6095,-865,305,30,'mid'],['hurdle',5940,-788,38,28,'nest'],
 ['pit',5850,-567,210,30,'nest'],
 ['wall',6560,-1380,30,112,'foot'],['wall',7085,-1510,32,114,'foot',true]
];
EA59_THORNS.forEach(([kind,x,y,w,h,safe,left],i)=>{
 const [rx,ry]=EA59_SAFE[safe];
 SF54_THORNS.push({id:'ea59_th'+i,ea59:true,kind,x,y,w,h,left,respawn:[rx,ry]});
});
EA59_BUDS.forEach(([x,y,stemY],i)=>SF54_BUDS_DEF.push({
 id:'ea59_b'+i,x,y,stemY,rx:30,ry:24,lean:i%2?9:-9
}));
for(const [x,y] of [[5315,-1080],[5490,-1080],[5980,-1040],[6380,-620],[6650,-1760],[7130,-1760],[5280,-1720]])
 ECO54_LANTERN_DEFS.push({x,y,len:32,warm:true});

const EA59_OBJECTS=[
 ['cache',6150,-620,'深翠秘匣','abyssNest59',50],
 ['memory',6315,-620,'古林残响碑'],
 ['shrine',7020,-1760,'深翠古碑','abyssShrine59',45],
 ['latch',5340,-1720,'翠棘锁扣','abyssLoop59']
];
let ea59LastSwing=-1,ea59Nest=false,ea59LeafStart=-10;
{
 const init=forestInit;
 forestInit=function(){
  init();
  ea59LastSwing=-1;ea59Nest=false;ea59LeafStart=-10;
  EA59_PLATFORMS.forEach(ea59Platform);
  EA59_WINDS.slice(0,3).forEach(ea59Wind);
  ea59Bridge();
  for(const [id,x,floor,l,r] of [['mid',6030,-1040,5990,6060],['east',6630,-960,6608,6659],['sky',5660,-1660,5620,5740]]){
   enemies.push({id:'ea59_'+id,type:'beetle59',x,y:floor-30,baseY:floor-30,l,r,
    hp:2,alive:true,v:39,vel:0,turn:0,flash:0,cool:1.5});
  }
  total=collect.length;score=collect.filter(a=>a.got).length;
 };
}
function ea59WakeGate(){
 const s=forestState;
 if(s.abyssGate59&&s.gates22.includes('abyss'))return;
 s.abyssGate59=true;
 if(!s.gates22.includes('abyss'))s.gates22.push('abyss');
 burst(6760,-1820,'#d4ffa8',24);sfx('lamp');forestWrite();
 forestToast('深翠望台 · 已加入林间星门，按 R 选择归途',4);
}
function ea59Use(obj){
 const [id,x,y,name,key,reward]=obj;
 if(id==='memory'){
  forestToast('「守林人把最后一柄古兵埋在树心。后来，连路也忘了它。唯有新芽，年年朝那扇石门生长。」',8);
  return;
 }
 if(forestState[key])return;
 forestState[key]=true;
 if(id==='latch'){
  ea59Bridge();ea59LeafStart=time;sfx('bounce');tone(523,.32,'sine',.035);
  for(const dx of [-96,-44,0,44])burst(x+dx,y-34,'#78ce87',10);
  forestToast('翠冠归藤舒展开了！沿藤桥西行，按住跳跃可乘风返回。',5);
 }else{
  g30ChangeDust(reward);player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
  sfx('lamp');forestToast(name+' · +'+reward+' ✦星屑，生命已回满',4);
 }
 sf54SpawnSpores(x,y-42,32,true);burst(x,y-42,'#9bf7a8',20);
 forestWrite();forestGuideUpdate447();
}
// 前两次花苞弹跳依次拨开逆风；离开这条空中航线即恢复普通物理。
function ea59CrossChain(){
 return SF54.chainT>0&&SF54.chainX>=6135&&SF54.chainX<=6475?SF54.chain:0;
}
function ea59WindFactor(p){
 const x=p.x+p.w/2,y=p.y+p.h;
 if(x<6170||x>=6400||y<-1450||y>-865||ea59Nest)return 1;
 const chain=ea59CrossChain();
 if(chain>=2||chain===1&&x<6340)return 1;
 return .32;
}
function ea59Goal(area,x,y){
 const s=forestState;
 const goal=(title,detail,...target)=>({step:'✧',title,detail,target,route:[]});
 if(area==='mossnest'||ea59Nest){
  if(s.abyssNest59||x>6230)return goal('萤巢归风柱','在东端跳入气流，按住跳跃升高后向右落到山脚。',6440,-960);
  if(y<=-710)return goal('萤苔隐巢','先向左越过矮棘，落到下层短枝，再往右下劈花苞。',5800,-620);
  return goal('深翠秘匣','向右越过短棘坑，按 R 开匣。',6150,-620);
 }
 if(y<-1560&&(x>5220||s.abyssLoop59)){
  if(x>6570&&!s.abyssShrine59)return goal('深翠望台','靠近星门，向东按 R 唤醒古碑。',7020,-1760);
  if(!s.abyssLoop59)return goal('翠冠归藤','向西踏枝，下劈花苞过谷。挥剑或按 R 解开锁扣。',5340,-1720);
  return goal('翠冠归藤','沿西侧藤桥返回东冠，或从望台星门传送。',4490,-1785);
 }
 if(x<5280)return goal('翠棘斜廊','跳过矮棘，下劈花苞后可再次二段跳和冲刺。',5390,-1080);
 if(x>=5920&&x<6480)return goal('悬苞飞渡 · 连劈破风','从石台右端跑出，空中向下挥剑。连续下劈两朵花苞破风，再冲刺或二段跳。',6305,-1015);
 if(x<6480)return goal('悬苞飞渡','按住跳跃借风，踏花向东。观景台萤火下可按 R 下探。',6530,-960);
 return goal('盘藤登冠','沿嫩枝左右跳跃，或从东侧跃入风柱，按住跳跃登顶。',6760,-1760);
}
function ea59Reset(p,[x,y]){
 p.x=x;p.y=y-p.h;p.vx=p.vy=p.dash=p.dashCooldown21=p.jumps=0;
 p.on=p.dashReady=true;p.mantle451=false;p.climb45=null;
 SF54.chain=SF54.chainT=0;ea59Nest=y===-620;
}
function ea59AtOpening(p){
 const x=p.x+p.w/2;
 return p.on&&x>=5955&&x<=6095&&Math.abs(p.y+p.h+1040)<6;
}
function ea59Drop(p){
 // 离开单向台 7px 的落地容差，收住横向速度，避免入口边缘擦刺。
 p.x=6020-p.w/2;p.y+=12;p.on=false;p.vy=70;p.vx=0;
 p.dash=jumpBuffer=coyote=0;ea59Nest=true;
}
function ea59Tick(){
 const p=player,x=p.x+p.w/2,y=p.y+p.h,s=forestState;
 if(x<4550||y<-2040||forestBattle||!s.vineWallOpened54){ea59Nest=false;return}
 if(x>=5760&&x<6480&&y>=-820&&y<=-510)ea59Nest=true;
 if(x>=6480||x<5750||y<-1120||(p.on&&y<=-960))ea59Nest=false;
 if(y>-510&&y<0&&x>=4680){
  ea59Reset(p,ea59Nest?EA59_SAFE.nest:x<5280?EA59_SAFE.slope:x<5920?EA59_SAFE.camp:x<6480?EA59_SAFE.mid:EA59_SAFE.foot);
  return;
 }
 if(p.attack>0&&ea59LastSwing!==p.attackId){
  ea59LastSwing=p.attackId;
  if(!s.abyssLoop59&&attackArcHits(x,p.y+19,p.attackAngle,5340,-1750,18,72))ea59Use(EA59_OBJECTS[3]);
 }
 // 允许站在台沿提前约 0.2 秒挥出下劈，离台后接续同一剑，不能重复弹起。
 if(!p.on&&x>=6140&&x<6200&&y>=-1040&&y<-1000&&p.vy>=0&&
    p.attack>.06&&p.attackId!==POGO24.id&&Math.sin(p.attackAngle)>.6)pogoStart24(p);
 if(!p.on)return;
 for(const [id,cx,cy] of [['abyss',5390,-1080],['abyssTop',6880,-1760]]){
  if(Math.abs(y-cy)<5&&Math.abs(x-cx)<84&&s.checkpoint!==id){
   s.checkpoint=id;forestWrite();sfx('lamp');forestToast(FOREST_CP_NAMES[id]+' · 已记录重生点',3);
  }
 }
 if(Math.abs(x-6760)<76&&Math.abs(y+1760)<10)ea59WakeGate();
 let label,obj;
 if(ea59AtOpening(p))label='循萤火下探';
 else{
  obj=EA59_OBJECTS.find(([,ox,oy])=>Math.abs(ox-x)<60&&Math.abs(oy-y)<8);
  if(!obj||s[obj[4]])return;
  label=obj[3]+(obj[5]?' · +'+obj[5]+' ✦':'');
 }
 forestTarget={kind:'ea59',label,obj};
 forestAction.textContent=label+(obj?' · R':' · 下＋跳跃 或 R');
 forestAction.classList.toggle('hide',!playing||portraitPaused||forestJournalOpen||!!window.stardustSettingsPaused);
}
{
 const tick=forestTick,interact=forestInteract;
 forestTick=function(dt){
  tick(dt);
  if(level===1&&player)ea59Tick();
 };
 forestInteract=function(){
  if(level===1&&playing&&!portraitPaused&&!forestJournalOpen&&!window.stardustSettingsPaused&&!forestBattle&&player.x>4600){
   forestTick(0);
   if(forestTarget?.kind==='ea59'){
    if(forestTarget.obj)ea59Use(forestTarget.obj);
    else{
     ea59Drop(player);
    }
    forestTarget=null;forestAction.classList.add('hide');return;
   }
  }
  return interact();
 };
 forestAction.onclick=forestInteract;
}

// 甲壳的高光随步态偏移，脚底始终对齐承载面。
function ea59Beetle(e){
 g.save();g.translate(e.x,e.baseY+30);g.scale(e.v>0?1:-1,1);
 const stride=Math.sin(time*12+e.x*.035);
 g.lineWidth=2.5;g.strokeStyle='#102c36';
 for(let i=-1;i<=1;i++){
  g.beginPath();g.moveTo(i*11,-10);g.lineTo(i*14+stride*(i?2:-2),-1);g.stroke();
 }
 g.fillStyle=e.flash?'#fff':'#164743';
 g.beginPath();g.ellipse(-2,-14,19,13,0,0,7);g.fill();g.stroke();
 g.fillStyle=e.flash?'#fff':'#5aaf88';
 g.beginPath();g.ellipse(-4,-19,15,8,-.19,0,7);g.fill();
 g.strokeStyle='#d1e99b';g.lineWidth=1.7;
 g.beginPath();g.moveTo(-17,-15);g.quadraticCurveTo(-8,-18,2,-26);g.stroke();
 g.fillStyle='#092735';g.beginPath();g.ellipse(13,-11,9,8,0,0,7);g.fill();
 g.fillStyle='#ffe397';g.fillRect(14,-15,3,5);
 g.beginPath();g.moveTo(16,-18);g.quadraticCurveTo(15,-23,23,-24);g.stroke();
 g.restore();
}
// 远景只在纵谷与视口相交时绘制。苔雾用透明径向渐变，垂灯随枝梢摆动。
function ea59Visible(x,y,w,h=w){
 return x+w>cam&&x-w<cam+W/scale&&y+h>camY&&y-h<camY+H/scale;
}
function ea59Glow(x,y,r,color){
 const fog=g.createRadialGradient(x,y,0,x,y,r);
 fog.addColorStop(0,color);fog.addColorStop(1,'rgba(26,91,70,0)');
 g.fillStyle=fog;g.fillRect(x-r,y-r,r*2,r*2);
}
function ea59Arch(x,y,w,h){
 sc22Limb(()=>{
  g.moveTo(x-w,y+12);g.bezierCurveTo(x-w*.92,y-h*1.24,x+w*.54,y-h*1.38,x+w,y+8);
 },w>160?22:12);
 for(let i=-2;i<=2;i++){
  const dx=x+i*w*.29,top=y-h*(.96-.08*i*i),end=top+22+8*(i%2);
  const sx=dx+Math.sin(time*1.7+i)*3;
  g.strokeStyle='#659575';g.lineWidth=1.6;g.beginPath();g.moveTo(dx,top);g.lineTo(sx,end);g.stroke();
  ea59Glow(sx,end,32,'rgba(255,214,93,.37)');
  g.fillStyle='#ffe5a0';g.beginPath();g.ellipse(sx,end,3,6,.12,0,7);g.fill();
 }
}
function ea59Background(){
 if(!ea59Visible(5940,-1230,1550,920))return;
 g.save();
 // 谷底托枝、东壁根须和高空花苞的根座。
 for(const [x,y,w] of [[5080,-1007,200],[5520,-872,435],[6095,-842,305],[5850,-544,210],[5920,-1600,88]]){
  if(!ea59Visible(x+w/2,y,w/2+40,90))continue;
  sc22Limb(()=>{g.moveTo(x-6,y-2);g.quadraticCurveTo(x+w*.5,y+34,x+w+6,y-2)},12);
 }
 for(const [x,y,d] of [[6564,-1268,1],[7113,-1396,-1]]){
  if(!ea59Visible(x,y,140,170))continue;
  sc22Limb(()=>{g.moveTo(x,y-118);g.quadraticCurveTo(x-d*24,y+12,x+d*90,y+41)},17);
  sc22Img('leaves0',x,y-118,.27,.5,.7);
 }
 for(const [x,y,d] of [[4880,-1010,1],[5500,-730,1],[6410,-570,-1],[7240,-900,-1]]){
  if(!ea59Visible(x,y-410,450,650))continue;
  g.globalAlpha=.5;
  sc22Limb(()=>{g.moveTo(x,y);g.bezierCurveTo(x-d*200,y-420,x+d*120,y-630,x-d*50,y-950)},83);
  sc22Limb(()=>{g.moveTo(x-d*38,y-310);g.quadraticCurveTo(x+d*42,y-520,x+d*350,y-532)},29);
  g.globalAlpha=.82;
  sc22Img('leaves1',x+d*341,y-535,.48,.5,.7);
  g.globalAlpha=1;
  ea59Glow(x+d*140,y-500,340,'rgba(44,137,97,.21)');
 }
 // 让休息台长在老树根肩上，细嫩枝台则保留轻薄轮廓。
 for(const [id,x,y,w] of EA59_PLATFORMS){
  if(!['camp','midRest','eastFoot','nestRoom','overlook','latchPlat'].includes(id)||!ea59Visible(x+w/2,y,w/2+30,130))continue;
  sc22Limb(()=>{g.moveTo(x+12,y+10);g.quadraticCurveTo(x+w*.45,y+48,x+w-12,y+10)},18);
  for(let j=0;j<3;j++){
   const u=x+w*(.2+.3*j);
   sc22Img('leaves'+j,u,y+25,.26,.5,.4);
  }
 }
 for(const args of [[5390,-1080,111,137],[6880,-1760,287,180],[6230,-620,159,115]]){
  if(ea59Visible(args[0],args[1],args[2]+45,230))ea59Arch(...args);
 }
 if(ea59Visible(6285,-1140,160,350)){
  const chain=ea59CrossChain();
  if(chain<2){
   g.strokeStyle='rgba(187,240,210,.42)';g.lineWidth=1.4;
   const span=chain?60:230;
   for(let i=0;i<22;i++){
    const u=(time*(.64+i%3*.12)+i*.381)%1;
    const x=6400-span*u,y=-920-(i*89)%475;
    g.globalAlpha=Math.sin(Math.PI*u);
    g.beginPath();g.moveTo(x+25,y-6);g.quadraticCurveTo(x+5,y-8,x,y);
    g.lineTo(x+6,y+1);g.stroke();
   }
   g.globalAlpha=1;
  }
  if(Math.abs(player.x-6090)<170&&Math.abs(player.y+player.h+1040)<65){
   g.font='bold 12px system-ui';g.textAlign='center';g.lineWidth=3;
   g.strokeStyle='#102d34';g.fillStyle='#f9edb3';
   const label='跑出枝端 · 连续下劈花苞破风';
   g.strokeText(label,6210,-1155);g.fillText(label,6210,-1155);
  }
 }
 if(ea59Visible(6025,-892,135,220)){
  for(let i=0;i<9;i++){
   const x=5959+16*i,end=-980+(i*47)%154;
   g.strokeStyle='rgba(117,193,135,.42)';g.lineWidth=2;
   g.beginPath();g.moveTo(x,-1035);g.quadraticCurveTo(x-12,-1000,x+6*Math.sin(time+i),end);g.stroke();
   g.fillStyle='#ffe998';g.fillRect(x+6*Math.sin(time+i),end+7*Math.sin(time*2+i),2,3);
  }
  ea59Glow(6020,-883,122,'rgba(240,205,96,.16)');
 }
 g.restore();
}
function ea59Details(){
 if(!ea59Visible(5720,-1230,1650,920))return;
 g.save();
 const age=time-ea59LeafStart;
 if(age>=0&&age<1.7&&ea59Visible(5280,-1710,270,180)){
  for(let i=0;i<26;i++){
   const u=age/1.7,angle=i*2.4+age*4;
   const lx=5340+Math.sin(i*13)*55-(65+i*5)*u+16*Math.sin(angle);
   const ly=-1750-Math.sin(u*Math.PI)*(35+i%6*10)+u*u*128;
   g.globalAlpha=1-u;g.fillStyle=i%3?'#82cc86':'#e9db85';
   g.beginPath();g.ellipse(lx,ly,6,2.5,angle,0,7);g.fill();
  }
  g.globalAlpha=1;
 }
 if(forestState.abyssLoop59){
  for(const [,x,y,w] of EA59_BRIDGE){
   if(!ea59Visible(x+w/2,y,w/2+24,50))continue;
   g.strokeStyle='#96edba';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.stroke();
   g.fillStyle='#65bb91';
   for(let i=10;i<w;i+=24){g.beginPath();g.ellipse(x+i,y+5,9,3,.55*Math.sin(i),0,7);g.fill()}
  }
 }
 for(const [id,x,y,name,key] of EA59_OBJECTS){
  if(!ea59Visible(x,y,135))continue;
  const done=!!forestState[key];
  g.save();g.translate(x,y);
  ea59Glow(0,-28,62,done?'rgba(89,221,161,.19)':'rgba(247,216,116,.29)');
  g.strokeStyle=done?'#70be9e':'#e6d590';g.lineWidth=2;g.fillStyle='#193f3b';
  if(id==='cache'){
   g.beginPath();g.roundRect(-23,-22,46,22,4);g.fill();g.stroke();
   g.save();g.translate(-22,-23);if(done)g.rotate(-.67);
   g.beginPath();g.roundRect(0,-12,44,13,5);g.fill();g.stroke();g.restore();
  }else if(id==='latch'){
   for(const d of [-1,1]){
    g.beginPath();g.moveTo(d*36,0);g.quadraticCurveTo(d*2,-5,d*(done?38:2),-33);g.stroke();
   }
   if(!done){g.beginPath();g.arc(0,-30,13,0,7);g.fill();g.stroke()}
  }else{
   g.beginPath();g.moveTo(-17,0);g.lineTo(-12,-47);g.lineTo(4,-57);g.lineTo(15,-44);g.lineTo(18,0);g.closePath();g.fill();g.stroke();
   g.beginPath();g.moveTo(-9,-14);g.lineTo(0,-6);g.lineTo(9,-14);g.stroke();
  }
  if(id!=='latch'||!done){
   g.save();g.translate(0,id==='cache'?-20:-30);g.rotate(Math.PI/4);
   g.fillStyle=done?'#7ec3a6':'#fff0ad';g.fillRect(-4,-4,8,8);g.restore();
  }
  g.textAlign='center';g.font='bold 12px system-ui';g.lineWidth=3;g.strokeStyle='#0a2229';g.fillStyle='#fff4c0';
  const label=done?(id==='latch'?'翠冠归藤 · 已通':name+' ✓'):name;
  g.strokeText(label,0,-71);g.fillText(label,0,-71);
  g.restore();
 }
 g.restore();
}
{
 const bg=forestDrawArchitecture447,world=forestDrawWorld;
 forestDrawArchitecture447=function(){bg();ea59Background()};
 forestDrawWorld=function(){world();ea59Details()};
}
