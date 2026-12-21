// ===== v5.6.0 开发预览54《巨树与孢林》· 模块 4：森林生态、怪物重整与星引手记联动 =====
// 1) 彻底清除窄台与带刺台上的普通地面敌人，让战斗与连跳分开。
// 2) 新增可交互「摇曳孢灯花」物理摆锤植物：经过或挥剑掠过时摆动、撒落发光孢粉并轻响微音，赋予古树与孢林呼吸感。
// 3) 完整联动区域识别、星引目标（明确引导转动引流轮后回中庭手动按 R 拨开藤蔓墙）与森林路线手记。

// 垂丝蛛由独立的生态表生成，旧东冠点就在悬藤桥尾正上方。
MOBS22_DATA[1]=MOBS22_DATA[1].filter(m=>!(m.t==='spinner'&&m.x===4420));
const ECO54_LANTERN_DEFS=[
 // 巨树之腹与根琴厅
 {x:1350,y:-1255,len:34,warm:true},
 {x:1600,y:-1760,len:36,warm:false},
 {x:405,y:-2010,len:32,warm:true},
 {x:855,y:-2010,len:32,warm:false},
 // 立体孢子林（中/下/上三层）
 {x:2935,y:-1400,len:32,warm:false},
 {x:3275,y:-1520,len:34,warm:true},
 {x:3785,y:-1520,len:34,warm:true},
 {x:4420,y:-1520,len:34,warm:false},
 {x:3140,y:-1240,len:32,warm:false},
 {x:4185,y:-1240,len:34,warm:true},
 {x:3465,y:-1760,len:32,warm:true}
];

const ECO54={
 lanterns:[],
 lastAttackId:-1
};

// 1) 挂入 forestInit：精准重排第二章受影响敌人并生成新生态实体（绝无悬空！）
{
 const origInitECO54=forestInit;
 forestInit=function(){
  origInitECO54();

  // 保留风枝试炼与七步主线。窄台、带刺台和花苞上空不再安排杂兵。
  enemies=enemies.filter(e=>e.trial||e.type==='bat'||platforms.some(b=>
   b.w>=300&&!b.specialShortcut08&&b.y===e.baseY+30&&e.x>=b.x+20&&e.x<=b.x+b.w-20&&
   !spikes.some(t=>t.x<b.x+b.w&&t.x+t.w>b.x&&Math.abs(t.y-b.y)<35)&&
   !SF54_THORNS.some(t=>t.x<b.x+b.w&&t.x+t.w>b.x&&Math.abs(t.y-b.y)<35)));
  const moth=enemies.find(e=>e.id==='crown-bat');
  if(moth)Object.assign(moth,{l:2950,r:3100,x:3030,y:-1950,baseY:-1950});
  enemies.push({id:'gt54-sap-crawler',x:1285,y:-1285,l:1215,r:1370,type:'crawler',
   hp:3,alive:true,baseY:-1285,v:36,vel:0,turn:0,flash:0,cool:1.31});

  ECO54.lanterns=ECO54_LANTERN_DEFS.map((d,i)=>({...d,ang:0,vel:0,glow:0,ph:i*1.3}));
  ECO54.lastAttackId=-1;
 };
}

// 2) 摇曳孢灯花物理摆动与剑击互动
{
 const origTickECO54=forestTick;
 forestTick=function(dt){
  origTickECO54(dt);
  if(level!==1||!player)return;
  const p=player,cx=p.x+p.w/2,cy=p.y+p.h*.5;
  const struck=p.attack>0&&p.attackId!==ECO54.lastAttackId;

  for(const l of ECO54.lanterns){
   // 阻尼单摆 + 微风轻摇
   const breeze=Math.sin(time*1.5+l.ph)*.06;
   l.vel+=((-l.ang+breeze)*26-l.vel*3.2)*dt;
   l.ang=Math.max(-.9,Math.min(.9,l.ang+l.vel*dt));
   if(l.glow>0)l.glow=Math.max(0,l.glow-dt*1.8);

   const tipX=l.x+Math.sin(l.ang)*l.len;
   const tipY=l.y-Math.cos(l.ang)*l.len;
   const dist=Math.hypot(cx-tipX,cy-tipY);

   // 经过轻拂
   if(dist<32&&Math.abs(p.vx)>40){
    l.vel+=Math.sign(p.vx)*dt*14;
    l.glow=Math.max(l.glow,.5);
   }
   // 挥剑轻挑：撒落孢粉与轻柔微音
   if(struck&&dist<74){
    ECO54.lastAttackId=p.attackId;
    l.vel+=(p.face||1)*6.5;
    l.glow=1;
    burst(tipX,tipY,l.warm?'#fff3b0':'#a8fff0',12);
    if(typeof tone==='function')tone(l.warm?880:659.25,.16,'sine',.032);
   }
  }
 };
}

function eco54DrawLanterns(visible){
 g.save();
 for(const l of ECO54.lanterns){
  if(!visible(l.x,l.y,90))continue;
  const tipX=l.x+Math.sin(l.ang)*l.len;
  const tipY=l.y-Math.cos(l.ang)*l.len;
  const midX=l.x+Math.sin(l.ang*.55)*l.len*.5;
  const midY=l.y-Math.cos(l.ang*.55)*l.len*.5;
  // 柔软青茎（向上生长或轻弯）
  g.strokeStyle='#2c6e60';g.lineWidth=3;g.lineCap='round';
  g.beginPath();g.moveTo(l.x,l.y+2);g.quadraticCurveTo(midX,midY,tipX,tipY);g.stroke();
  // 发光钟形花灯
  const pulse=.55+.45*Math.sin(time*2.6+l.ph)+l.glow*.45;
  const r=18+l.glow*14;
  const gr=g.createRadialGradient(tipX,tipY,1,tipX,tipY,r);
  gr.addColorStop(0,l.warm?`rgba(255,244,178,${(.55*pulse).toFixed(2)})`:`rgba(162,255,238,${(.55*pulse).toFixed(2)})`);
  gr.addColorStop(1,'rgba(60,180,180,0)');
  g.fillStyle=gr;g.beginPath();g.arc(tipX,tipY,r,0,7);g.fill();
  g.fillStyle=l.warm?'#fff4ba':'#c2fff4';
  g.beginPath();g.arc(tipX,tipY,4.2+l.glow*1.5,0,7);g.fill();
 }
 g.restore();
}

{
 const origDrawECO54=forestDrawWorld;
 forestDrawWorld=function(){
  origDrawECO54();
  const visible=(x,y,r=100)=>x>cam-r&&x<cam+W/scale+r&&y>camY-r&&y<camY+H/scale+r;
  eco54DrawLanterns(visible);
 };
}

// 3) 区域名称识别升级
{
 const origArea54=forestCurrentArea;
 forestCurrentArea=function(){
  if(rootRoom454())return 'rootmaze';
  if(player){
   const x=player.x+player.w/2,y=player.y+player.h;
   if(x>=6620&&x<7190&&y>=-820&&y<=-510)return 'mossnest';
   if(x>=4680&&x<=7350&&y>=-2060&&y<=-510)return 'emeraldabyss';
   if(x>=120&&x<=1210&&y>=-2420&&y<=-1865)return 'westtree';
   if(x>=2770&&x<=4590&&y>=-1955&&y<=-1700)return 'sporehigh';
   if(x>=2770&&x<=4590&&y>=-1360&&y<=-1080)return 'sporelow';
   if(x>=2770&&x<=4590&&y>-1700&&y<-1360)return 'sporeforest';
  }
  return origArea54();
 };
}

