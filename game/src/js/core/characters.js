// ===== 预览30 · 角色大升级「小白 2.0」=====
// 所有章节共用同一套角色绘制（以前第三章单独画了一个简化版小白、冲刺和刀光也是另一套）。
// 纯外观：不改任何判定、物理、操作。
// - 姿态机：待机呼吸/眨眼、跑步步态（按位移走步，不会滑步）、起跳拉伸、空中收腿/下落、落地压缩、冲刺前倾、
//   攻击时手臂和星针跟着挥、下劈收腿、受击后仰、攀藤、风羽滑翔
// - 披风与围巾：真实摆动（跟随速度、重力；第四章还会被风吹）
// - 冲刺残影、落地/起跳/奔跑扬尘、三段连斩月牙刀光（三章一致）
const newHero96=()=>({t:-1,phase:0,blinkT:2.5,blink:0,prevOn:true,prevVy:0,prevX:null,prevY:null,dust:[],after:[],afterT:0,runDust:0,cape:null,scarf:null,hurtT:0,prevHp:3,flashT:0});
let HERO28=newHero96();
// 同步借用现有角色画笔，序章独立维护披风、步态、残影与时钟。
function drawMorningHero96(ctx,p,pose,clock){
 const oldContext=g,oldTime=time,oldPose=HERO28;
 try{g=ctx;time=clock;HERO28=pose;hero28Draw(p);hero28Slash(p)}
 finally{g=oldContext;time=oldTime;HERO28=oldPose}
}
function hero28Tint(){return level===2&&typeof forgeStarflame17!=='undefined'&&forgeStarflame17}
function hero28Chain(n,len){return {n,len,pts:Array.from({length:n},()=>({x:0,y:0,px:0,py:0})),init:false}}
function hero28ChainStep(c,ax,ay,dt,wind,grav){
 const P=c.pts;
 if(!c.init||Math.hypot(P[0].x-ax,P[0].y-ay)>90){for(let i=0;i<c.n;i++){P[i].x=P[i].px=ax-player.face*i*c.len*.7;P[i].y=P[i].py=ay+i*c.len*.7}c.init=true}
 P[0].x=ax;P[0].y=ay;P[0].px=ax;P[0].py=ay;
 const d2=dt*dt;
 for(let i=1;i<c.n;i++){const q=P[i],vx=(q.x-q.px)*.9,vy=(q.y-q.py)*.9;q.px=q.x;q.py=q.y;q.x+=vx+wind*d2;q.y+=vy+grav*d2}
 for(let k=0;k<3;k++)for(let i=1;i<c.n;i++){const a=P[i-1],b=P[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-c.len)/d;b.x-=dx*f;b.y-=dy*f}
}
// 角色局部坐标原点 = 脚底中点；x 朝面向方向为正
function hero28Pose(p){
 const H=HERO28,on=p.on,spd=Math.abs(p.vx),runK=on?Math.min(1,spd/200):0;
 const atk=p.attack>0,climb=!!p.climb45,glide=level===3&&(typeof windGliding24==='function'&&windGliding24()||typeof wind23!=='undefined'&&!!wind23&&!!wind23.zip)||(typeof window.rv33Gliding==='function'&&window.rv33Gliding());
 let lean=0,sx=1,sy=1;
 if(on)lean=Math.sign(p.vx)*p.face*runK*.12;
 if(p.dash>0){lean=.2;sx=1.18;sy=.88}
 else if(!on&&!climb){if(p.vy<-250){sx=.93;sy=1.08}else if(p.vy>420){sx=.97;sy=1.04}}
 const land=p.landPulse>0?p.landPulse/.14:0,jump=p.jumpPulse>0?p.jumpPulse/.16:0;
 sx*=1+.14*land-.06*jump;sy*=1-.14*land+.08*jump;
 if(H.hurtT>0)lean-=.22*H.hurtT/.35;
 const breathe=on&&spd<20&&!atk?Math.sin(time*2.6)*.6:0;
 return {on,spd,runK,atk,climb,glide,lean,sx,sy,breathe};
}
function hero28Update(p,dt,po){
 const H=HERO28,cx=p.x+p.w/2,fy=p.y+p.h;
 // 步态相位按实际位移推进（不滑步）
 if(H.prevX!==null&&po.on&&Math.abs(cx-H.prevX)<60)H.phase+=Math.abs(cx-H.prevX)/11;
 else if(!po.on)H.phase+=dt*2;
 // 眨眼
 H.blinkT-=dt;if(H.blinkT<=0){H.blink=.13;H.blinkT=2.2+Math.random()*3.2}H.blink=Math.max(0,H.blink-dt);
 // 受击
 if(p.hp<H.prevHp){H.hurtT=.35;H.flashT=.12}H.prevHp=p.hp;H.hurtT=Math.max(0,H.hurtT-dt);H.flashT=Math.max(0,H.flashT-dt);
 // 扬尘
 const dustCol=level===2?'#c9b9a3':level===3?'#eef3ea':'#cfe6ee';
 if(po.on&&!H.prevOn&&H.prevVy>260&&H.prevX!==null&&Math.abs(cx-H.prevX)<80){const n=4+Math.min(4,Math.floor(H.prevVy/180));for(let i=0;i<n;i++){const s=i%2?1:-1;H.dust.push({x:cx+s*(4+i*2),y:fy-2,vx:s*(40+i*22),vy:-15-i*6,r:3+i*.6,life:.42,max:.42,col:dustCol})}}
 if(!po.on&&H.prevOn&&p.vy<-200){for(let i=0;i<3;i++)H.dust.push({x:cx+(i-1)*6,y:fy-1,vx:(i-1)*35,vy:-8,r:2.6,life:.3,max:.3,col:dustCol})}
 if(po.on&&po.spd>200&&p.dash<=0){H.runDust-=dt;if(H.runDust<=0){H.runDust=.16;H.dust.push({x:cx-Math.sign(p.vx)*8,y:fy-2,vx:-Math.sign(p.vx)*30,vy:-14,r:2.2,life:.3,max:.3,col:dustCol})}}
 for(const d of H.dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=1-dt*4;d.vy+=30*dt;d.r+=dt*7;d.life-=dt}
 H.dust=H.dust.filter(d=>d.life>0);if(H.dust.length>40)H.dust.splice(0,H.dust.length-40);
 // 冲刺残影
 if(p.dash>0){H.afterT-=dt;if(H.afterT<=0){H.afterT=.04;H.after.push({x:cx,y:fy,face:p.face,life:.2,max:.2})}}
 for(const a of H.after)a.life-=dt;H.after=H.after.filter(a=>a.life>0);
 H.prevOn=po.on;H.prevVy=p.vy;H.prevX=cx;H.prevY=fy;
}
function hero28Ghost(x,y,face,alpha,col){
 g.save();g.globalAlpha=alpha;g.translate(x,y);g.scale(face,1);g.fillStyle=col;
 g.beginPath();g.arc(1,-34,12.5,0,7);g.fill();
 g.beginPath();g.moveTo(-10,-24);g.quadraticCurveTo(0,-27,10,-24);g.lineTo(11,-6);g.lineTo(-11,-6);g.closePath();g.fill();
 g.beginPath();g.moveTo(-8,-23);g.quadraticCurveTo(-24,-14,-22,-4);g.lineTo(-6,-8);g.closePath();g.fill();
 g.fillRect(-6,-8,4,8);g.fillRect(2,-8,4,8);
 if(typeof selectedAvatar!=='undefined'&&selectedAvatar==='snow'){g.beginPath();g.ellipse(-16,-36,5,10,.5,0,7);g.fill()}
 if(typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog'){g.beginPath();g.moveTo(-7,-45);g.lineTo(-10,-53);g.lineTo(-2,-48);g.moveTo(5,-45);g.lineTo(10,-53);g.lineTo(11,-44);g.closePath();g.fill();g.beginPath();g.ellipse(-15,-34,4.5,9,.35,0,7);g.fill()}
 g.restore();
}
function hero28Leg(hx,hy,fx,fy,front,pal){
 const kx=(hx+fx)/2+2.2,ky=(hy+fy)/2-.5;
 g.strokeStyle=pal?(front?pal[0]:pal[1]):front?'#e4f3fb':'#c4d9e6';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';
 g.beginPath();g.moveTo(hx,hy);g.lineTo(kx,ky);g.lineTo(fx,fy-1.5);g.stroke();
 g.fillStyle=pal?pal[2]:front?'#1e3a52':'#182e42';g.beginPath();g.ellipse(fx+1.2,fy-1.6,3.9,2.4,0,0,7);g.fill();
}
function hero28Arm(sx,sy,ex,ey,front,sleeve,hand){
 g.strokeStyle=sleeve||(front?'#2d5674':'#1d3a52');g.lineWidth=4.2;g.lineCap='round';
 g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.stroke();
 if(sleeve){g.strokeStyle='#9fb3d688';g.lineWidth=1;g.stroke()}
 g.fillStyle=hand||(front?'#d6e8f3':'#b9cfdd');g.beginPath();g.arc(ex,ey,2,0,7);g.fill();
}
function hero28Draw(p){
 const H=HERO28;let dt=H.t<0?0:time-H.t;H.t=time;dt=Math.max(0,Math.min(.05,dt));
 const po=hero28Pose(p);if(dt>0)hero28Update(p,dt,po);
 const cx=p.x+p.w/2,fy=p.y+p.h,face=p.face||1,star=hero28Tint();
 const capeA=star?'#c9774a':'#5f9bbf',capeB=star?'#8f4f35':'#3d6f90',accent=star?'#ffc98a':'#9ceaff';
 // 扬尘
 for(const d of H.dust){g.globalAlpha=Math.max(0,d.life/d.max)*.55;g.fillStyle=d.col;g.beginPath();g.arc(d.x,d.y,d.r,0,7);g.fill()}g.globalAlpha=1;
 // 冲刺：速度线 + 残影
 if(p.dash>0){g.save();g.strokeStyle=star?'#ffd9a8':'#dffaff';g.lineCap='round';
  for(let i=0;i<4;i++){const yy=fy-10-i*9,len=40+((i*37+Math.floor(time*30))%3)*14,x0=cx-face*(18+i*5);g.globalAlpha=.55-i*.08;g.lineWidth=2.2-i*.3;g.beginPath();g.moveTo(x0,yy);g.lineTo(x0-face*len,yy);g.stroke()}g.restore()}
 for(const a of H.after)hero28Ghost(a.x,a.y,a.face,(a.life/a.max)*.22,star?'#ffb873':(typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog'?'#c9a8ff':'#8fe6ff'));
 // 第一章：夜色里的柔光
 if(level===0){const gl=g.createRadialGradient(cx,fy-28,4,cx,fy-28,46);gl.addColorStop(0,'#a9f2ff33');gl.addColorStop(1,'#a9f2ff00');g.fillStyle=gl;g.fillRect(cx-46,fy-74,92,92)}
 const blinkInv=p.inv>0&&Math.floor(time*14)%2===1;
 g.save();if(blinkInv)g.globalAlpha=.38;
 g.translate(cx,fy);
 // —— 姿态变换（披风锚点也用同一变换算世界坐标）
 const lean=po.lean,sx=po.sx,sy=po.sy,by=po.breathe;
 const toW=(lx,ly)=>{const X=lx*sx,Y=ly*sy,c=Math.cos(lean),s=Math.sin(lean);return [cx+face*(X*c-Y*s),fy+(X*s+Y*c)]};
 // —— 披风、围巾（世界坐标模拟）
 const snow=typeof selectedAvatar!=='undefined'&&selectedAvatar==='snow';const jian=typeof selectedAvatar!=='undefined'&&selectedAvatar==='jian';const xiaog=typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog';
 if(!H.cape){H.cape=hero28Chain(5,5.4);H.scarf=hero28Chain(6,4.2);H.tail=hero28Chain(6,4.4)}
 let wind=-p.vx*7-face*170;if(level===3&&typeof windLocalX23==='function')wind+=(windLocalX23(cx,fy-30)-60)*5;
 if(p.dash>0)wind-=face*900;
 const grav=po.glide?120:po.on?900:p.vy<0?1300:500;
 const [ca,cb]=toW(-5,-24+by),[sa,sb]=toW(-3,-24.5+by);
 const [ta,tb]=xiaog?toW(-8,-11+by*.5):toW(-12,-41+by);
 if(dt>0){hero28ChainStep(H.cape,ca,cb,dt,wind,grav);hero28ChainStep(H.scarf,sa,sb,dt,wind*1.25,grav*.55);hero28ChainStep(H.tail,ta,tb,dt,wind*(xiaog?.95:.8),grav*(xiaog?.42:1.1))}
 const L=pt=>[(pt.x-cx)*face,pt.y-fy];
 g.scale(face,1);
 if(xiaog)hero28XiaogBack(H,L,toW,by);
 else if(jian)hero28JianBack(H,L,toW,by);
 else if(!snow){
  // 披风：沿摆动链条展开，外侧宽、内侧窄
  const C=H.cape.pts.map(L),n=C.length,outer=[],inner=[];
  for(let i=0;i<n;i++){const A=C[Math.max(0,i-1)],B=C[Math.min(n-1,i+1)];let dx=B[0]-A[0],dy=B[1]-A[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
   let nx=-dy,ny=dx;if(nx>0){nx=-nx;ny=-ny}const k=i/(n-1),wo=4+k*8,wi=2+k*3;
   outer.push([C[i][0]+nx*wo,C[i][1]+ny*wo]);inner.push([C[i][0]-nx*wi,C[i][1]-ny*wi])}
  const sh=L({x:toW(5,-24+by)[0],y:toW(5,-24+by)[1]});
  g.fillStyle=capeB;g.beginPath();g.moveTo(sh[0],sh[1]);for(const q of outer)g.lineTo(q[0],q[1]);for(let i=n-1;i>=0;i--)g.lineTo(inner[i][0],inner[i][1]);g.closePath();g.fill();
  g.fillStyle=capeA;g.beginPath();g.moveTo(sh[0],sh[1]);for(let i=0;i<n;i++)g.lineTo((outer[i][0]*2+C[i][0])/3,(outer[i][1]*2+C[i][1])/3+1);for(let i=n-1;i>=0;i--)g.lineTo(inner[i][0],inner[i][1]);g.closePath();g.fill();
  g.strokeStyle='#ffffff30';g.lineWidth=1;g.beginPath();g.moveTo(outer[n-1][0],outer[n-1][1]);g.lineTo(inner[n-1][0],inner[n-1][1]);g.stroke();
 }
 else hero28SnowBack(H,L,toW,by);
 g.rotate(lean);g.scale(sx,sy);
 if(H.flashT>0)g.globalCompositeOperation='screen';
 if(xiaog){
  hero28Xiaog(p,po,H,by);
 }else if(jian){
  hero28Jian(p,po,H,by);
 }else if(snow){
  hero28Snow(p,po,H,by);
 }else{
  // —— 腿
  const [f1x,f1y,f2x,f2y]=hero28Feet(p,po,H);
  const hipY=-9+by*.3;
  hero28Leg(-2.5,hipY,f1x,f1y,false);
  // —— 后臂
  const armPh=po.on&&po.runK>.05?Math.sin(H.phase+Math.PI)*po.runK:0;
  if(!po.atk)hero28Arm(-4,-20+by,po.glide?-7:-5-armPh*5,po.glide?-31:po.climb?-30:-14+Math.abs(armPh)*1.5,false);
  // —— 躯干：束腰短袍
  const tg=g.createLinearGradient(0,-25,0,-6);tg.addColorStop(0,'#2b5270');tg.addColorStop(1,'#1d3a52');g.fillStyle=tg;
  g.beginPath();g.moveTo(-8.5,-24+by);g.quadraticCurveTo(0,-27+by,8.5,-24+by);g.quadraticCurveTo(10.5,-14,11.5,-7);g.quadraticCurveTo(0,-4,-11.5,-7);g.quadraticCurveTo(-10.5,-14,-8.5,-24+by);g.closePath();g.fill();
  g.strokeStyle='#3d6a8a';g.lineWidth=1.2;g.beginPath();g.moveTo(3,-23+by);g.quadraticCurveTo(5,-15,4,-8);g.stroke();
  g.fillStyle=accent;g.fillRect(-9.5,-13+by*.5,19,2.6);
  g.fillStyle='#ffffff';g.save();g.translate(4,-11.7+by*.5);g.rotate(Math.PI/4);g.fillRect(-1.8,-1.8,3.6,3.6);g.restore();
  hero28Leg(2.5,hipY,f2x,f2y,true);
  // —— 头
  const hy=-35+by;
  const hg=g.createRadialGradient(-3,hy-4,2,1,hy,13.5);hg.addColorStop(0,'#ffffff');hg.addColorStop(.7,'#eaf6ff');hg.addColorStop(1,'#c9e1f0');
  g.fillStyle=hg;g.beginPath();g.arc(1,hy,12.5,0,7);g.fill();
  // 发旋（经典小白的尖发）
  g.fillStyle='#f4fbff';g.beginPath();g.moveTo(-12,hy-4);g.lineTo(-11,hy-14);g.lineTo(-4,hy-10);g.lineTo(1,hy-18.5+Math.sin(time*3)*.6);g.lineTo(7,hy-11);g.lineTo(12,hy-5);g.lineTo(3,hy-8);g.lineTo(-5,hy-6);g.closePath();g.fill();
  g.strokeStyle='#c4dcea';g.lineWidth=.8;g.stroke();
  // 眼睛（会眨）
  const ey=hy+1,eh=H.blink>0?.35:2.5;
  g.fillStyle='#244f6b';g.beginPath();g.ellipse(4.2,ey,1.7,eh,0,0,7);g.ellipse(9.2,ey,1.6,eh,0,0,7);g.fill();
  if(H.blink<=0){g.fillStyle='#ffffff';g.fillRect(3.9,ey-1.9,.9,.9);g.fillRect(8.9,ey-1.9,.9,.9)}
  g.fillStyle='#ffc6d2';g.globalAlpha*=.5;g.beginPath();g.ellipse(1.2,ey+3.6,2.2,1,0,0,7);g.ellipse(11.4,ey+3.4,1.6,.9,0,0,7);g.fill();g.globalAlpha=blinkInv?.38:1;
 }
 g.restore();
 // 围巾（画在头前、身体之上，飘带向后）
 if(!snow&&!jian&&!xiaog){
  const S=H.scarf.pts;g.save();g.strokeStyle=accent;g.lineCap='round';g.lineJoin='round';
  g.lineWidth=3.6;g.beginPath();g.moveTo(S[0].x,S[0].y);for(let i=1;i<S.length;i++)g.lineTo(S[i].x,S[i].y);g.stroke();
  g.strokeStyle='#ffffff99';g.lineWidth=1.1;g.beginPath();g.moveTo(S[0].x,S[0].y-1);for(let i=1;i<S.length-1;i++)g.lineTo(S[i].x,S[i].y-1);g.stroke();
  const [n1x,n1y]=toW(-7,-24.5+po.breathe),[n2x,n2y]=toW(9,-24.5+po.breathe);
  g.lineWidth=4.4;g.strokeStyle=accent;g.beginPath();g.moveTo(n1x,n1y);g.lineTo(n2x,n2y);g.stroke();
  g.restore();
  // 前臂 + 星针
  hero28FrontArm(p,po,toW);
 }else if(xiaog)hero28FrontArm(p,po,toW,'#f4f0ff','#ffe6e0');
 else hero28FrontArm(p,po,toW,'#e9effd','#ffe4de');
}
function hero28Feet(p,po,H){
 const ph=H.phase;let f1x,f1y,f2x,f2y;
  if(po.climb){const c=Math.sin(time*9)*(Math.abs(p.vy)>10?1:0);f1x=-3;f1y=-2+c*3;f2x=4;f2y=-2-c*3}
  else if(po.glide){f1x=-3;f1y=1;f2x=2;f2y=2}
  else if(p.dash>0){f1x=-8;f1y=-1;f2x=6;f2y=-3}
  else if(!po.on){if(p.vy<0){f1x=-4;f1y=-5;f2x=5;f2y=-3}else{const k=Math.min(1,p.vy/600);f1x=-4-k*2;f1y=-1+k;f2x=4-k;f2y=1}}
  else if(po.runK>.05){const a=Math.sin(ph),b=Math.sin(ph+Math.PI);f1x=-2+a*7*po.runK;f1y=-Math.max(0,Math.cos(ph))*4.5*po.runK;f2x=2+b*7*po.runK;f2y=-Math.max(0,Math.cos(ph+Math.PI))*4.5*po.runK}
  else{f1x=-4;f1y=0;f2x=4;f2y=0}
 return [f1x,f1y,f2x,f2y];
}
function hero28FrontArm(p,po,toW,sleeve,hand){
 const H=HERO28,face=p.face||1;
 const [shx,shy]=toW(4,-20+po.breathe);
 let ex,ey,blade=null;
 if(po.atk){
  const dur=.26,prog=Math.max(0,Math.min(1,1-p.attack/dur));
  const ang=Number.isFinite(p.attackAngle)?p.attackAngle:(face>0?0:Math.PI);
  const sw=Math.min(1,prog/.42),e=1-Math.pow(1-sw,3),rev=!p.charged30&&(p.swing30|0)%2===1;
  const off=rev?(.95-e*1.9):(-.95+e*1.9),aa=ang+off*(Math.cos(ang)>=0?1:-1);
  ex=shx+Math.cos(aa)*10;ey=shy+Math.sin(aa)*10;blade=aa;
 }else if(p===player&&C30.charge>0){
  const k=Math.min(1,C30.charge/C30_FULL);
  ex=shx+face*8;ey=shy+5;
  blade=(face>0?0:Math.PI)-face*(.65+k*.58);
 }else{
  const armPh=po.on&&po.runK>.05?Math.sin(H.phase)*po.runK:0;
  const [x,y]=po.glide?toW(7,-31):po.climb?toW(6,-31+Math.sin(time*9)*3):p.dash>0?toW(-6,-15):toW(5+armPh*5,-14+Math.abs(armPh)*1.5+po.breathe);ex=x;ey=y;
 }
 g.save();hero28Arm(shx,shy,ex,ey,true,sleeve,hand);
 if(blade!==null){const star=hero28Tint(),xg=!star&&typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog',c=Math.cos(blade),s=Math.sin(blade);
  g.lineCap='round';g.strokeStyle=star?'#ffcf8f88':xg?'#d1b3ff99':'#9ef3ff88';g.lineWidth=5;g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+c*24,ey+s*24);g.stroke();
  g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.moveTo(ex-c*3,ey-s*3);g.lineTo(ex+c*24,ey+s*24);g.stroke();
  if(!po.atk&&C30.full){
   g.save();g.translate(ex+c*24,ey+s*24);g.rotate(time*2);
   const r=5+2*Math.sin(time*12);
   g.shadowColor=xg?'#e2b8ff':'#fff0bc';g.shadowBlur=9;g.fillStyle=xg?'#f8edff':'#fffbe3';g.beginPath();
   for(let i=0;i<8;i++){const a=i*Math.PI/4,d=i%2?1.6:r;g.lineTo(Math.cos(a)*d,Math.sin(a)*d)}
   g.closePath();g.fill();g.restore();
  }
  g.fillStyle=star?'#ffc98a':xg?'#c7a6ff':'#9ceaff';g.beginPath();g.arc(ex-c*3,ey-s*3,2.2,0,7);g.fill()}
 g.restore();
}
// 三段连斩：月牙刀光（所有章节一致；范围与真实判定 65 / 77 / 89 对齐）
function hero28Slash(p){
 if(!(p.attack>0))return;
 const ch=!!p.charged30,a=ch?2:0,dur=.26,prog=Math.max(0,Math.min(1,1-p.attack/dur));
 const ang=Number.isFinite(p.attackAngle)?p.attackAngle:(p.face>0?0:Math.PI);
 const R=ch?98:69,span=ch?2.3:1.75,rev=!ch&&(p.swing30|0)%2===1,sw=Math.min(1,prog/(ch?.34:.42)),e=1-Math.pow(1-sw,3);
 const star=hero28Tint(),xg=!star&&typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog',cols=star?['#ffd9a8','#ffc08a','#fff0c8']:xg?['#b6d8ff','#d6b3ff','#ffe8be']:['#bafaff','#c9bfff','#fff0d0'];
 const fade=prog<.42?1:Math.max(0,1-(prog-.42)/.58);
 const flip=Math.cos(ang)>=0?1:-1;
 g.save();g.translate(p.x+14,p.y+19);g.rotate(ang);if(flip<0)g.scale(1,-1);if(rev)g.scale(1,-1);
 const a0=-span/2,a1=a0+span*e,tail=Math.max(a0,a1-span*.95);
 const crescent=(rad,maxW,alpha,col)=>{
  const N=18;g.globalAlpha=alpha*fade;g.fillStyle=col;g.beginPath();
  for(let i=0;i<=N;i++){const t=i/N,th=tail+(a1-tail)*t;g.lineTo(Math.cos(th)*rad,Math.sin(th)*rad)}
  for(let i=N;i>=0;i--){const t=i/N,th=tail+(a1-tail)*t,w=maxW*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.05)),.8)*(.35+.65*t);g.lineTo(Math.cos(th)*(rad-w),Math.sin(th)*(rad-w))}
  g.closePath();g.fill();
 };
 crescent(R+2,15+a*8,.32,cols[a]);
 crescent(R,10+a*6,.85,cols[a]);
 crescent(R-1,3.2+a*.6,1,'#ffffff');
 if(ch){crescent(R-26,12,.62,cols[a]);crescent(R+14,6,.35,'#ffffff');crescent(R-15,2,.92,'#fffbe3')}
 g.globalAlpha=fade;g.fillStyle='#ffffff';const tx=Math.cos(a1)*(R-3),ty=Math.sin(a1)*(R-3);
 g.beginPath();g.moveTo(tx-5,ty);g.lineTo(tx,ty-2.2);g.lineTo(tx+5,ty);g.lineTo(tx,ty+2.2);g.closePath();g.fill();
 g.beginPath();g.moveTo(tx,ty-5);g.lineTo(tx+2.2,ty);g.lineTo(tx,ty+5);g.lineTo(tx-2.2,ty);g.closePath();g.fill();
 g.restore();
}

// ===== 汐雪（小雪）2.0：侧马尾会甩、会眨眼、会拿星针 =====
function hero28SnowBack(H,L,toW,by){
 // 侧马尾（世界坐标链条 → 面向空间）
 const T=H.tail.pts.map(L),n=T.length,A=[],B=[];
 for(let i=0;i<n;i++){const P=T[Math.max(0,i-1)],Q=T[Math.min(n-1,i+1)];let dx=Q[0]-P[0],dy=Q[1]-P[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
  const k=i/(n-1),w=(1-k)*4.6+1.2+Math.sin(k*Math.PI)*2.2;A.push([T[i][0]-dy*w,T[i][1]+dx*w]);B.push([T[i][0]+dy*w,T[i][1]-dx*w])}
 g.fillStyle='#b8c9e8';g.strokeStyle='#758eaf';g.lineWidth=.8;g.beginPath();g.moveTo(A[0][0],A[0][1]);
 for(let i=1;i<n;i++)g.lineTo(A[i][0],A[i][1]);g.quadraticCurveTo(T[n-1][0]+(T[n-1][0]-T[n-2][0])*.8,T[n-1][1]+(T[n-1][1]-T[n-2][1])*.8,B[n-1][0],B[n-1][1]);
 for(let i=n-2;i>=0;i--)g.lineTo(B[i][0],B[i][1]);g.closePath();g.fill();g.stroke();
 g.strokeStyle='#e4eeff';g.lineWidth=1.6;g.beginPath();g.moveTo(T[0][0],T[0][1]);for(let i=1;i<n-1;i++)g.lineTo((T[i][0]+A[i][0])/2,(T[i][1]+A[i][1])/2);g.stroke();
 // 小披风
 const C=H.cape.pts.map(L),m=C.length,O=[],I=[];
 for(let i=0;i<m;i++){const P=C[Math.max(0,i-1)],Q=C[Math.min(m-1,i+1)];let dx=Q[0]-P[0],dy=Q[1]-P[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;let nx=-dy,ny=dx;if(nx>0){nx=-nx;ny=-ny}
  const k=i/(m-1);O.push([C[i][0]+nx*(3+k*6),C[i][1]+ny*(3+k*6)]);I.push([C[i][0]-nx*(2+k*2),C[i][1]-ny*(2+k*2)])}
 const sh=L({x:toW(5,-23+by)[0],y:toW(5,-23+by)[1]});
 g.fillStyle='#5f7fb3';g.beginPath();g.moveTo(sh[0],sh[1]);for(const q of O)g.lineTo(q[0],q[1]);for(let i=m-1;i>=0;i--)g.lineTo(I[i][0],I[i][1]);g.closePath();g.fill();
 g.fillStyle='#7895c4';g.beginPath();g.moveTo(sh[0],sh[1]);for(let i=0;i<m;i++)g.lineTo((O[i][0]*2+C[i][0])/3,(O[i][1]*2+C[i][1])/3);for(let i=m-1;i>=0;i--)g.lineTo(I[i][0],I[i][1]);g.closePath();g.fill();
}
function hero28Snow(p,po,H,by){
 const [f1x,f1y,f2x,f2y]=hero28Feet(p,po,H),pal=['#eef3ff','#cfd9f0','#334b71'],hipY=-9+by*.3;
 hero28Leg(-2.5,hipY,f1x,f1y,false,pal);
 const armPh=po.on&&po.runK>.05?Math.sin(H.phase+Math.PI)*po.runK:0;
 if(!po.atk)hero28Arm(-5,-20+by,po.glide?-7:-6-armPh*5,po.glide?-31:po.climb?-30:-13+Math.abs(armPh)*1.5,false,'#d9e2f6','#f5d6d2');
 hero28Leg(2.5,hipY,f2x,f2y,true,pal);
 // 宽松浅色卫衣（下摆随动作轻摆）
 const hem=Math.sin(time*7)*.8*(po.on?po.runK:1)+(po.on?0:p.vy<0?1.5:-1.5);
 g.fillStyle='#f3f6ff';g.beginPath();g.moveTo(-10,-24+by);g.quadraticCurveTo(0,-28+by,10,-24+by);g.lineTo(12,-7+hem*.5);g.quadraticCurveTo(1,-3+hem,-11,-7+hem*.5);g.closePath();g.fill();
 g.strokeStyle='#a1bbdb';g.lineWidth=1.1;g.stroke();
 g.fillStyle='#9abddd';g.fillRect(-7,-19+by*.6,14,2);g.fillRect(-5,-14+by*.6,10,2);
 g.strokeStyle='#c9d6ee';g.lineWidth=.9;g.beginPath();g.moveTo(-3,-23+by);g.lineTo(-4,-17+by);g.moveTo(4,-23+by);g.lineTo(5,-17+by);g.stroke();
 g.fillStyle='#f0e5eb';g.beginPath();g.arc(-4,-16+by,1.8,0,7);g.arc(5,-16+by,1.8,0,7);g.fill();
 // 头：后发 → 脸 → 刘海 → 侧发
 const hy=by;
 g.fillStyle='#c3d1ed';g.beginPath();g.ellipse(0,-35+hy,12.5,14,0,0,7);g.fill();
 g.fillStyle='#ffe4de';g.beginPath();g.ellipse(1,-32+hy,10,10.5,0,0,7);g.fill();
 g.fillStyle='#f0f6ff';g.beginPath();g.moveTo(-12,-39+hy);g.quadraticCurveTo(-10,-52+hy,0,-51+hy);g.quadraticCurveTo(12,-52+hy,14,-38+hy);g.lineTo(9,-35+hy);g.lineTo(6,-41+hy);g.lineTo(1,-35+hy);g.lineTo(-4,-43+hy);g.lineTo(-10,-36+hy);g.closePath();g.fill();
 g.strokeStyle='#b8cbed';g.lineWidth=.8;g.stroke();
 g.strokeStyle='#f0f6ff';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(2,-51+hy);g.quadraticCurveTo(5+Math.sin(time*4)*1.2,-57+hy,8,-54+hy);g.stroke();
 g.fillStyle='#e9f2ff';g.beginPath();g.moveTo(-9,-40+hy);g.lineTo(-12,-24+hy+Math.sin(time*5)*.6);g.lineTo(-7,-27+hy);g.lineTo(-6,-36+hy);g.closePath();g.fill();
 g.beginPath();g.moveTo(12,-38+hy);g.lineTo(13.5,-27+hy);g.lineTo(10,-29+hy);g.closePath();g.fill();
 // 眼睛：受击时 >_<，平时会眨
 const ey=-32+hy;
 if(H.hurtT>0){g.strokeStyle='#3f81b5';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(-5,ey-2);g.lineTo(-2,ey);g.lineTo(-5,ey+2);g.moveTo(8,ey-2);g.lineTo(5,ey);g.lineTo(8,ey+2);g.stroke()}
 else if(H.blink>0){g.strokeStyle='#3f81b5';g.lineWidth=1.2;g.beginPath();g.moveTo(-5,ey);g.quadraticCurveTo(-3,ey+1.2,-1,ey);g.moveTo(4,ey);g.quadraticCurveTo(6,ey+1.2,8,ey);g.stroke()}
 else{g.fillStyle='#3f81b5';g.beginPath();g.ellipse(-3,ey,1.9,2.7,0,0,7);g.ellipse(6,ey,2.1,2.7,0,0,7);g.fill();
  g.fillStyle='#24557f';g.beginPath();g.ellipse(-3,ey+.8,1.2,1.5,0,0,7);g.ellipse(6,ey+.8,1.3,1.5,0,0,7);g.fill();
  g.fillStyle='#f6fdff';g.fillRect(-3.7,ey-2,1.2,1.4);g.fillRect(5.4,ey-2,1.2,1.4);g.fillRect(-2.3,ey+1.1,.6,.6);g.fillRect(6.8,ey+1.1,.6,.6)}
 g.strokeStyle='#bd899d';g.lineWidth=.8;g.beginPath();
 if(po.atk||H.hurtT>0){g.moveTo(1,ey+5);g.lineTo(3.2,ey+5)}else g.arc(2,ey+4,1.1,0,Math.PI);g.stroke();
 g.fillStyle='#ffbdc4';g.globalAlpha*=.6;g.beginPath();g.ellipse(-8,ey+4,2.5,1.1,0,0,7);g.ellipse(10,ey+4,2.5,1.1,0,0,7);g.fill();g.globalAlpha/=.6;
 // 发结 + 冰蓝星花发夹（微微闪光）
 g.fillStyle='#8fa7cf';g.beginPath();g.ellipse(-12,-41+hy,2.6,3.2,.4,0,7);g.fill();
 g.save();g.translate(-13,-42+hy);g.rotate(Math.PI/4+Math.sin(time*2)*.08);g.fillStyle='#a3edff';g.fillRect(-3.4,-3.4,6.8,6.8);g.restore();
 g.fillStyle='#fbfdff';g.beginPath();g.arc(-13,-42+hy,1.4,0,7);g.fill();
 const tw=(Math.sin(time*3.1)+1)/2;g.globalAlpha*=tw*.8;g.strokeStyle='#ffffff';g.lineWidth=.8;g.beginPath();g.moveTo(-16,-45+hy);g.lineTo(-16,-49+hy);g.moveTo(-18,-47+hy);g.lineTo(-14,-47+hy);g.stroke();g.globalAlpha=1;
}

// ================= 预览38：星笺（Claude 的角色）=================
// 一个背着地图卷轴的小制图师：墨色短发、发梢像余烬一样泛橙，琥珀色眼睛；
// 羊皮纸色的制图外套上有淡淡的地图墨线，领口一枚暖橙星章；身后飘着一条由纸页拼成的长围巾，耳后别着星针笔。
function hero28JianBack(H,L,toW,by){
 // 纸页围巾（用马尾的链条）：一节一节的纸，边上有墨线
 const T=H.tail.pts.map(L),n=T.length;
 for(let i=0;i<n-1;i++){const P=T[i],Q=T[i+1],dx=Q[0]-P[0],dy=Q[1]-P[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=3.4-i*.25;
  g.fillStyle=i%2?'#e9dcb9':'#f3e9cf';g.strokeStyle='#8a6a40';g.lineWidth=.7;g.beginPath();g.moveTo(P[0]+nx*w,P[1]+ny*w);g.lineTo(Q[0]+nx*w*.9,Q[1]+ny*w*.9);g.lineTo(Q[0]-nx*w*.9,Q[1]-ny*w*.9);g.lineTo(P[0]-nx*w,P[1]-ny*w);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(110,80,40,.45)';g.beginPath();g.moveTo((P[0]+Q[0])/2-nx*w*.5,(P[1]+Q[1])/2-ny*w*.5);g.lineTo((P[0]+Q[0])/2+nx*w*.5,(P[1]+Q[1])/2+ny*w*.5);g.stroke()}
 // 短斗篷：旧羊皮纸色
 const C=H.cape.pts.map(L),m=C.length,O=[],I=[];
 for(let i=0;i<m;i++){const P=C[Math.max(0,i-1)],Q=C[Math.min(m-1,i+1)];let dx=Q[0]-P[0],dy=Q[1]-P[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;let nx=-dy,ny=dx;if(nx>0){nx=-nx;ny=-ny}
  const k=i/(m-1);O.push([C[i][0]+nx*(3+k*7),C[i][1]+ny*(3+k*7)]);I.push([C[i][0]-nx*(2+k*2),C[i][1]-ny*(2+k*2)])}
 const sh=L({x:toW(5,-23+by)[0],y:toW(5,-23+by)[1]});
 g.fillStyle='#b89a6a';g.beginPath();g.moveTo(sh[0],sh[1]);for(const q of O)g.lineTo(q[0],q[1]);for(let i=m-1;i>=0;i--)g.lineTo(I[i][0],I[i][1]);g.closePath();g.fill();
 g.fillStyle='#d8c296';g.beginPath();g.moveTo(sh[0],sh[1]);for(let i=0;i<m;i++)g.lineTo((O[i][0]*2+C[i][0])/3,(O[i][1]*2+C[i][1])/3);for(let i=m-1;i>=0;i--)g.lineTo(I[i][0],I[i][1]);g.closePath();g.fill();
 g.strokeStyle='rgba(120,90,50,.5)';g.lineWidth=.7;g.beginPath();g.moveTo(O[m-1][0],O[m-1][1]);g.lineTo(I[m-1][0],I[m-1][1]);g.stroke();
}
function hero28Jian(p,po,H,by){
 const [f1x,f1y,f2x,f2y]=hero28Feet(p,po,H),pal=['#efe3c4','#cdb88d','#4a3424'],hipY=-9+by*.3;
 hero28Leg(-2.5,hipY,f1x,f1y,false,pal);
 const armPh=po.on&&po.runK>.05?Math.sin(H.phase+Math.PI)*po.runK:0;
 if(!po.atk)hero28Arm(-5,-20+by,po.glide?-7:-6-armPh*5,po.glide?-31:po.climb?-30:-13+Math.abs(armPh)*1.5,false,'#e6d6b0','#f6dccb');
 hero28Leg(2.5,hipY,f2x,f2y,true,pal);
 // 制图外套
 const hem=Math.sin(time*7)*.8*(po.on?po.runK:1)+(po.on?0:p.vy<0?1.5:-1.5);
 g.fillStyle='#f1e6c9';g.beginPath();g.moveTo(-10,-24+by);g.quadraticCurveTo(0,-28+by,10,-24+by);g.lineTo(11.5,-6+hem*.5);g.quadraticCurveTo(1,-2.5+hem,-10.5,-6+hem*.5);g.closePath();g.fill();
 g.strokeStyle='#9a7a4a';g.lineWidth=1.1;g.stroke();
 g.save();g.clip();g.strokeStyle='rgba(110,80,40,.28)';g.lineWidth=.7;g.beginPath();g.moveTo(-9,-15+by);g.lineTo(-3,-18+by);g.lineTo(3,-14+by);g.lineTo(9,-17+by);g.moveTo(-8,-9+by);g.quadraticCurveTo(0,-12+by,8,-9+by);g.stroke();
 g.strokeStyle='rgba(80,120,110,.35)';g.beginPath();g.moveTo(-6,-21+by);g.lineTo(-2,-23+by);g.stroke();g.restore();
 // 腰带与卷轴包
 g.fillStyle='#5a3e26';g.fillRect(-10,-11+by*.5,21,2.2);g.fillStyle='#e0cfa4';g.strokeStyle='#7a5a32';g.lineWidth=.8;g.beginPath();g.ellipse(-8,-9+by*.5,2,3.4,0,0,7);g.fill();g.stroke();
 // 领口的暖橙星章
 const tw=.75+.25*Math.sin(time*3);g.fillStyle='rgba(255,'+Math.round(160+40*tw)+',100,1)';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,r=i%2?1:2.6;g.lineTo(3+Math.cos(a)*r,-21+by+Math.sin(a)*r)}g.closePath();g.fill();
 // 头：后发 → 脸 → 刘海
 const hy=by;
 g.fillStyle='#3a2a20';g.beginPath();g.ellipse(0,-35+hy,12.5,13.5,0,0,7);g.fill();
 // 发梢像余烬，泛一点橙
 g.fillStyle='#c8794a';g.beginPath();g.moveTo(-12,-30+hy);g.quadraticCurveTo(-13,-23+hy,-9,-22+hy);g.lineTo(-8,-28+hy);g.closePath();g.fill();
 g.fillStyle='#ffe2d4';g.beginPath();g.ellipse(1,-32+hy,10,10.5,0,0,7);g.fill();
 g.fillStyle='#43301f';g.beginPath();g.moveTo(-12,-38+hy);g.quadraticCurveTo(-9,-51+hy,1,-50+hy);g.quadraticCurveTo(13,-50+hy,13.5,-37+hy);g.lineTo(10,-35+hy);g.lineTo(7,-40+hy);g.lineTo(3,-36+hy);g.lineTo(-2,-42+hy);g.lineTo(-7,-37+hy);g.lineTo(-10,-35+hy);g.closePath();g.fill();
 g.strokeStyle='#5e4430';g.lineWidth=1;g.beginPath();g.moveTo(-6,-48+hy);g.quadraticCurveTo(0,-46+hy,5,-49+hy);g.stroke();
 g.strokeStyle='#43301f';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(3,-50+hy);g.quadraticCurveTo(6+Math.sin(time*4)*1.2,-55+hy,9,-52+hy);g.stroke();
 g.fillStyle='#43301f';g.beginPath();g.moveTo(12,-37+hy);g.lineTo(13,-27+hy);g.lineTo(9.5,-29+hy);g.closePath();g.fill();
 g.fillStyle='#c8794a';g.beginPath();g.moveTo(13,-30+hy);g.lineTo(13,-27+hy);g.lineTo(11,-28+hy);g.closePath();g.fill();
 // 眼睛：琥珀色
 const ey=-32+hy;
 if(H.hurtT>0){g.strokeStyle='#9a5a22';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(-5,ey-2);g.lineTo(-2,ey);g.lineTo(-5,ey+2);g.moveTo(8,ey-2);g.lineTo(5,ey);g.lineTo(8,ey+2);g.stroke()}
 else if(H.blink>0){g.strokeStyle='#9a5a22';g.lineWidth=1.2;g.beginPath();g.moveTo(-5,ey);g.quadraticCurveTo(-3,ey+1.2,-1,ey);g.moveTo(4,ey);g.quadraticCurveTo(6,ey+1.2,8,ey);g.stroke()}
 else{g.fillStyle='#c07a30';g.beginPath();g.ellipse(-3,ey,1.9,2.7,0,0,7);g.ellipse(6,ey,2.1,2.7,0,0,7);g.fill();
  g.fillStyle='#7a4518';g.beginPath();g.ellipse(-3,ey+.8,1.2,1.5,0,0,7);g.ellipse(6,ey+.8,1.3,1.5,0,0,7);g.fill();
  g.fillStyle='#fff8ea';g.fillRect(-3.7,ey-2,1.2,1.4);g.fillRect(5.4,ey-2,1.2,1.4);g.fillRect(-2.3,ey+1.1,.6,.6);g.fillRect(6.8,ey+1.1,.6,.6)}
 g.strokeStyle='#b07a62';g.lineWidth=.8;g.beginPath();
 if(po.atk||H.hurtT>0){g.moveTo(1,ey+5);g.lineTo(3.2,ey+5)}else g.arc(2,ey+4,1.1,0,Math.PI);g.stroke();
 g.fillStyle='#f6b9a0';g.globalAlpha*=.5;g.beginPath();g.ellipse(-8,ey+4,2.3,1,0,0,7);g.ellipse(10,ey+4,2.3,1,0,0,7);g.fill();g.globalAlpha/=.5;
 // 耳后别着的星针笔
 g.save();g.translate(-11,-44+hy);g.rotate(-.5);g.strokeStyle='#5a3e20';g.lineWidth=1.3;g.beginPath();g.moveTo(0,-6);g.lineTo(0,7);g.stroke();g.fillStyle='#ffd58a';g.beginPath();g.moveTo(0,-6);g.lineTo(1.3,-9);g.lineTo(0,-11);g.lineTo(-1.3,-9);g.closePath();g.fill();g.restore();
 // 折纸星发饰（微微闪光）
 g.save();g.translate(9,-46+hy);g.rotate(Math.sin(time*2)*.08);g.fillStyle='#f3e9cf';g.strokeStyle='#8a6a40';g.lineWidth=.7;g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?1.6:3.8;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(240,150,80,.9)';g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();
}

// ================= 预览52：小G（初代小G 的专属角色）=================
// 融合双图灵感：萌系银紫星夜双马尾 + 俏皮猫耳猫尾 + 黑色蝴蝶结四芒星发卡 + 蓝金异色瞳 + 奶白星紫大袖卫衣短裙；
// 选中小G 时，身后还飘着一只贴着粉蓝四芒星的白胖猫小团子伴随前行（纯外观彩蛋，不触碰任何物理/碰撞/操作判定）。
function hero28XiaogBack(H,L,toW,by){
 // 1. 星空毛茸茸小猫尾（从腰后自然翘起随风摆动）
 const T=H.tail.pts.map(L),n=T.length,A=[],B=[];
 for(let i=0;i<n;i++){const P=T[Math.max(0,i-1)],Q=T[Math.min(n-1,i+1)];let dx=Q[0]-P[0],dy=Q[1]-P[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
  const k=i/(n-1),w=2.1+Math.sin(k*Math.PI)*1.5+k*.6;A.push([T[i][0]-dy*w,T[i][1]+dx*w]);B.push([T[i][0]+dy*w,T[i][1]-dx*w])}
 const tg=g.createLinearGradient(T[0][0],T[0][1],T[n-1][0],T[n-1][1]);
 tg.addColorStop(0,'#69539d');tg.addColorStop(.62,'#9c86d4');tg.addColorStop(1,'#f1ecff');
 g.fillStyle=tg;g.strokeStyle='#4d3b7a';g.lineWidth=.8;g.beginPath();g.moveTo(A[0][0],A[0][1]);
 for(let i=1;i<n;i++)g.lineTo(A[i][0],A[i][1]);
 g.quadraticCurveTo(T[n-1][0]+(T[n-1][0]-T[n-2][0])*.9,T[n-1][1]+(T[n-1][1]-T[n-2][1])*.9,B[n-1][0],B[n-1][1]);
 for(let i=n-2;i>=0;i--)g.lineTo(B[i][0],B[i][1]);g.closePath();g.fill();g.stroke();
 // 尾根星紫小蝴蝶结
 g.save();g.translate(T[0][0],T[0][1]);g.fillStyle='#c49eff';g.strokeStyle='#5a448a';g.lineWidth=.65;
 g.beginPath();g.moveTo(0,0);g.lineTo(-4,-2.5);g.lineTo(-4,2.5);g.closePath();g.moveTo(0,0);g.lineTo(3.5,-2.2);g.lineTo(3.5,2.2);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffe8a8';g.beginPath();g.arc(0,0,1.1,0,7);g.fill();g.restore();
 // 2. 星夜紫渐变双层小披风
 const C=H.cape.pts.map(L),m=C.length,O=[],I=[];
 for(let i=0;i<m;i++){const P=C[Math.max(0,i-1)],Q=C[Math.min(m-1,i+1)];let dx=Q[0]-P[0],dy=Q[1]-P[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;let nx=-dy,ny=dx;if(nx>0){nx=-nx;ny=-ny}
  const k=i/(m-1);O.push([C[i][0]+nx*(3+k*6.8),C[i][1]+ny*(3+k*6.8)]);I.push([C[i][0]-nx*(2+k*2.2),C[i][1]-ny*(2+k*2.2)])}
 const sh=L({x:toW(5,-23+by)[0],y:toW(5,-23+by)[1]});
 g.fillStyle='#534085';g.beginPath();g.moveTo(sh[0],sh[1]);for(const q of O)g.lineTo(q[0],q[1]);for(let i=m-1;i>=0;i--)g.lineTo(I[i][0],I[i][1]);g.closePath();g.fill();
 g.fillStyle='#7f68ba';g.beginPath();g.moveTo(sh[0],sh[1]);for(let i=0;i<m;i++)g.lineTo((O[i][0]*2+C[i][0])/3,(O[i][1]*2+C[i][1])/3);for(let i=m-1;i>=0;i--)g.lineTo(I[i][0],I[i][1]);g.closePath();g.fill();
 g.strokeStyle='rgba(240,215,154,.72)';g.lineWidth=.9;g.beginPath();g.moveTo(O[m-1][0],O[m-1][1]);g.lineTo(I[m-1][0],I[m-1][1]);g.stroke();
 // 披风上的细碎星点
 g.fillStyle='#fff6d6';g.globalAlpha*=.8;g.beginPath();g.arc(C[Math.min(2,m-1)][0]-2,C[Math.min(2,m-1)][1]+1,.9,0,7);g.arc(C[m-1][0]-1,C[m-1][1]-2,.75,0,7);g.fill();g.globalAlpha/=.8;
}
function hero28Xiaog(p,po,H,by){
 const [f1x,f1y,f2x,f2y]=hero28Feet(p,po,H),pal=['#f6f2ff','#dad1f5','#4c3a78'],hipY=-9+by*.3;
 hero28Leg(-2.5,hipY,f1x,f1y,false,pal);
 const armPh=po.on&&po.runK>.05?Math.sin(H.phase+Math.PI)*po.runK:0;
 if(!po.atk)hero28Arm(-5,-20+by,po.glide?-7:-6-armPh*5,po.glide?-31:po.climb?-30:-13+Math.abs(armPh)*1.5,false,'#e9e2fb','#ffe6e0');
 hero28Leg(2.5,hipY,f2x,f2y,true,pal);
 // 宽松奶白星紫大袖卫衣 + 星夜百褶裙边
 const hem=Math.sin(time*7)*.8*(po.on?po.runK:1)+(po.on?0:p.vy<0?1.5:-1.5);
 g.fillStyle='#4f3e7d';g.beginPath();g.moveTo(-10.5,-10+hem*.3);g.lineTo(11.5,-10+hem*.3);g.lineTo(12.6,-5.2+hem*.5);g.quadraticCurveTo(1,-2+hem,-11.4,-5.2+hem*.5);g.closePath();g.fill();
 g.strokeStyle='#ecd497';g.lineWidth=.8;g.beginPath();g.moveTo(-11,-5.5+hem*.5);g.quadraticCurveTo(1,-2.6+hem,12.2,-5.5+hem*.5);g.stroke();
 g.fillStyle='#f8f6ff';g.beginPath();g.moveTo(-10,-24+by);g.quadraticCurveTo(0,-28+by,10,-24+by);g.lineTo(11.8,-8.5+hem*.4);g.quadraticCurveTo(1,-5.5+hem*.8,-11,-8.5+hem*.4);g.closePath();g.fill();
 g.strokeStyle='#9d86d6';g.lineWidth=1.05;g.stroke();
 // 领口星紫饰带 + 胸口双子四芒星徽（蓝粉呼吸光）
 g.fillStyle='#5f4a96';g.fillRect(-8,-22.5+by*.9,16,2.2);
 const tw=.75+.25*Math.sin(time*3.2);
 g.save();g.translate(1.5,-15.5+by*.7);
 g.fillStyle='rgba(125,196,255,'+tw+')';g.beginPath();g.moveTo(0,-4.2);g.lineTo(1.2,-1.1);g.lineTo(0,4.2);g.lineTo(-4.2,0);g.lineTo(-1.2,-1.1);g.closePath();g.fill();
 g.fillStyle='rgba(232,156,255,'+tw+')';g.beginPath();g.moveTo(0,-4.2);g.lineTo(1.2,-1.1);g.lineTo(4.2,0);g.lineTo(1.2,1.1);g.lineTo(0,4.2);g.closePath();g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.arc(0,0,.95,0,7);g.fill();g.restore();
 // 头部：后发双马尾 → 猫耳 → 脸 → 银紫刘海 → 蝴蝶结与四芒星发卡
 const hy=by,sway=Math.sin(time*5.2)*(po.on?1.1+po.runK*1.2:1.6);
 // 左侧后摆双马尾（银紫渐变 + 霞粉梢）
 const hairG=g.createLinearGradient(-15,-42+hy,-13,-16+hy);
 hairG.addColorStop(0,'#d7cdf7');hairG.addColorStop(.68,'#b5a3ea');hairG.addColorStop(1,'#f1c4eb');
 g.fillStyle=hairG;g.strokeStyle='#8874bf';g.lineWidth=.8;
 g.beginPath();g.moveTo(-11,-41+hy);g.quadraticCurveTo(-19,-32+hy,-16-sway,-17+hy);g.quadraticCurveTo(-11,-19+hy,-9,-27+hy);g.quadraticCurveTo(-8,-35+hy,-11,-41+hy);g.closePath();g.fill();g.stroke();
 // 右侧小马尾露出一缕
 g.beginPath();g.moveTo(11,-39+hy);g.quadraticCurveTo(17,-31+hy,14+sway*.6,-21+hy);g.quadraticCurveTo(10.5,-23+hy,10,-32+hy);g.closePath();g.fill();g.stroke();
 // 圆润后发底
 g.fillStyle='#c9bef0';g.beginPath();g.ellipse(0,-35+hy,12.5,13.8,0,0,7);g.fill();
 // 俏皮猫耳（随动作微微弹动）
 const earW=Math.sin(time*3.4)*.45+(po.on?0:-.6);
 for(const [ex,ey,dir] of [[-7.5,-46+hy,-1],[7.5,-46+hy,1]]){
  g.fillStyle='#7d68b8';g.strokeStyle='#534085';g.lineWidth=.85;
  g.beginPath();g.moveTo(ex-dir*3.6,ey+2.2);g.lineTo(ex+dir*(3.2+earW*.4),ey-7.4+earW);g.lineTo(ex+dir*4.2,ey+2.8);g.closePath();g.fill();g.stroke();
  g.fillStyle='#f8c6db';g.beginPath();g.moveTo(ex-dir*1.4,ey+1.2);g.lineTo(ex+dir*(2.1+earW*.3),ey-4.5+earW);g.lineTo(ex+dir*2.4,ey+1.5);g.closePath();g.fill();
 }
 // 脸庞
 g.fillStyle='#ffe6e0';g.beginPath();g.ellipse(1,-32+hy,10,10.5,0,0,7);g.fill();
 // 蓬松银紫刘海
 g.fillStyle='#ece8ff';g.beginPath();g.moveTo(-12,-39+hy);g.quadraticCurveTo(-10,-51.5+hy,0,-50.5+hy);g.quadraticCurveTo(12,-51.5+hy,13.8,-38+hy);g.lineTo(9.5,-35+hy);g.lineTo(6.2,-41+hy);g.lineTo(1.5,-35.2+hy);g.lineTo(-3.5,-42.5+hy);g.lineTo(-8.5,-36+hy);g.closePath();g.fill();
 g.strokeStyle='#a897d9';g.lineWidth=.8;g.stroke();
 // 呆毛
 g.strokeStyle='#ece8ff';g.lineWidth=1.5;g.lineCap='round';g.beginPath();g.moveTo(1,-50.5+hy);g.quadraticCurveTo(4+Math.sin(time*4.2)*1.3,-56.5+hy,7.5,-53.5+hy);g.stroke();
 // 侧发（发梢带淡粉霞）
 g.fillStyle='#e5dfff';g.beginPath();g.moveTo(-9,-40+hy);g.lineTo(-11.5,-24.5+hy+Math.sin(time*5)*.5);g.lineTo(-7,-27.5+hy);g.lineTo(-6,-36+hy);g.closePath();g.fill();
 g.fillStyle='#f3c8eb';g.beginPath();g.moveTo(-11.5,-24.5+hy);g.lineTo(-9,-25.5+hy);g.lineTo(-10,-28.5+hy);g.closePath();g.fill();
 g.fillStyle='#e5dfff';g.beginPath();g.moveTo(11.8,-38+hy);g.lineTo(13.2,-27+hy);g.lineTo(9.8,-29+hy);g.closePath();g.fill();
 // 标志性蓝金异色瞳（左星海蓝、右琥珀星金）
 const ey=-32+hy;
 if(H.hurtT>0){
  g.lineWidth=1.3;g.lineCap='round';
  g.strokeStyle='#3f7ee0';g.beginPath();g.moveTo(-5,ey-2);g.lineTo(-2,ey);g.lineTo(-5,ey+2);g.stroke();
  g.strokeStyle='#d49226';g.beginPath();g.moveTo(8,ey-2);g.lineTo(5,ey);g.lineTo(8,ey+2);g.stroke();
 }else if(H.blink>0){
  g.lineWidth=1.2;
  g.strokeStyle='#4d5d99';g.beginPath();g.moveTo(-5,ey);g.quadraticCurveTo(-3,ey+1.3,-1,ey);g.moveTo(4,ey);g.quadraticCurveTo(6,ey+1.3,8,ey);g.stroke();
 }else{
  // 左眼：星海蓝
  g.fillStyle='#4285f4';g.beginPath();g.ellipse(-3,ey,1.95,2.75,0,0,7);g.fill();
  g.fillStyle='#224a96';g.beginPath();g.ellipse(-3,ey+.8,1.2,1.5,0,0,7);g.fill();
  // 右眼：琥珀星金
  g.fillStyle='#e8a838';g.beginPath();g.ellipse(6,ey,2.1,2.75,0,0,7);g.fill();
  g.fillStyle='#9b6114';g.beginPath();g.ellipse(6,ey+.8,1.3,1.5,0,0,7);g.fill();
  // 高光
  g.fillStyle='#ffffff';g.fillRect(-3.7,ey-2,1.2,1.4);g.fillRect(5.4,ey-2,1.2,1.4);g.fillRect(-2.3,ey+1.1,.65,.65);g.fillRect(6.8,ey+1.1,.65,.65);
 }
 // 微笑与腮红
 g.strokeStyle='#c08497';g.lineWidth=.85;g.beginPath();
 if(po.atk||H.hurtT>0){g.moveTo(1,ey+5);g.lineTo(3.2,ey+5)}else g.arc(2,ey+3.9,1.25,0,Math.PI);g.stroke();
 g.fillStyle='#ffb8c8';g.globalAlpha*=.62;g.beginPath();g.ellipse(-8,ey+4,2.5,1.1,0,0,7);g.ellipse(10,ey+4,2.5,1.1,0,0,7);g.fill();g.globalAlpha/=.62;
 // 左侧黑丝带大蝴蝶结（中间点缀暖金小 G 星点）
 g.save();g.translate(-11.5,-42+hy);g.rotate(-.25);
 g.fillStyle='#252236';g.strokeStyle='#4e486e';g.lineWidth=.7;
 g.beginPath();g.moveTo(0,0);g.lineTo(-5.2,-3.2);g.lineTo(-4.4,2.6);g.closePath();g.moveTo(0,0);g.lineTo(4.2,-2.8);g.lineTo(3.6,2.4);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffd875';g.beginPath();g.arc(0,0,1.25,0,7);g.fill();g.restore();
 // 右刘海粉蓝四芒星发卡（带呼吸星芒）
 g.save();g.translate(8.2,-44.2+hy);g.rotate(Math.sin(time*2.3)*.08);
 g.fillStyle='#7ac4ff';g.beginPath();g.moveTo(0,-3.8);g.lineTo(1.1,-1);g.lineTo(0,3.8);g.lineTo(-3.8,0);g.lineTo(-1.1,-1);g.closePath();g.fill();
 g.fillStyle='#f09eff';g.beginPath();g.moveTo(0,-3.8);g.lineTo(1.1,-1);g.lineTo(3.8,0);g.lineTo(1.1,1);g.lineTo(0,3.8);g.closePath();g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.arc(0,0,.9,0,7);g.fill();g.restore();
}

// ===== 预览52：小G 专属悬浮小星猫团子（仅选中「小G」时伴随）=====
const XIAOG_CAT52={x:0,y:0,vx:0,vy:0,init:false,t:-1,say:'',sayT:0,idle:0,lastSay:-99,blink:0};
const XIAOG_CAT52_LINES=[
 '今天的月光也很温柔呢 ✦',
 '累了就歇会儿，我陪你吹吹风～',
 '这段曲子，听起来心情真好♪',
 '前面亮晶晶的，去看看吧！',
 '别怕，摔下去我也在身后呢。',
 '星屑收集得怎么样啦？'
];
function xiaogCat52Update(p,dt){
 const C=XIAOG_CAT52,face=p.face||1;
 // 与星笺纸灯(-face*34, -30)错开高度与水平位置，避免重叠
 const tx=p.x+p.w/2-face*24,ty=p.y-50+Math.sin(time*2.8)*4.2;
 if(!C.init||Math.hypot(tx-C.x,ty-C.y)>900){C.x=tx;C.y=ty;C.vx=C.vy=0;C.init=true}
 C.vx+=((tx-C.x)*13-C.vx*5.2)*dt;C.vy+=((ty-C.y)*13-C.vy*5.2)*dt;
 C.x+=C.vx*dt;C.y+=C.vy*dt;
 if(C.sayT>0)C.sayT-=dt;
 const still=Math.abs(p.vx||0)<8&&p.on;C.idle=still?C.idle+dt:0;
 const starTalking=typeof STAR37!=='undefined'&&STAR37.sayT>0;
 if(C.idle>8.5&&time-C.lastSay>36&&!starTalking){
  C.idle=0;C.say=XIAOG_CAT52_LINES[Math.floor(Math.random()*XIAOG_CAT52_LINES.length)];
  C.sayT=2.8;C.lastSay=time;
 }
 C.blink-=dt;if(C.blink<-2.8-Math.random()*2.5)C.blink=.14;
}
function xiaogCat52Draw(p){
 const C=XIAOG_CAT52;if(!C.init)return;
 const x=C.x,y=C.y,excited=p.dash>0||p.vy<-240;
 g.save();g.translate(x,y);
 // 柔光晕
 const gl=g.createRadialGradient(0,0,2,0,0,18);gl.addColorStop(0,'rgba(216,184,255,.32)');gl.addColorStop(1,'rgba(216,184,255,0)');
 g.fillStyle=gl;g.beginPath();g.arc(0,0,18,0,7);g.fill();
 // 小圆耳朵
 for(const s of [-1,1]){
  g.fillStyle='#fffbff';g.strokeStyle='#a897cf';g.lineWidth=.95;
  g.beginPath();g.moveTo(s*2.5,-6.5);g.lineTo(s*7.8,-11.8);g.lineTo(s*8.2,-4.5);g.closePath();g.fill();g.stroke();
  g.fillStyle='#f8c8dc';g.beginPath();g.moveTo(s*4.2,-6.8);g.lineTo(s*6.8,-9.8);g.lineTo(s*7,-5.5);g.closePath();g.fill();
 }
 // 胖猫白团子身
 g.fillStyle='#fffbff';g.strokeStyle='#a897cf';g.lineWidth=1.05;
 g.beginPath();g.ellipse(0,0,9.5,7.8,0,0,7);g.fill();g.stroke();
 // 脸：平时治愈 - w -，跳跃/冲刺时开心圆豆眼
 g.strokeStyle='#4a3d6b';g.fillStyle='#4a3d6b';g.lineWidth=1;g.lineCap='round';
 if(excited&&C.blink<=0){
  g.beginPath();g.arc(-3.2,-1.6,1.15,0,7);g.arc(3.2,-1.6,1.15,0,7);g.fill();
 }else{
  g.beginPath();g.moveTo(-4.8,-1.5);g.lineTo(-1.8,-1.5);g.moveTo(1.8,-1.5);g.lineTo(4.8,-1.5);g.stroke();
 }
 // 小猫嘴 w + 腮红
 g.beginPath();g.moveTo(-1.8,.2);g.quadraticCurveTo(-.9,1.4,0,.4);g.quadraticCurveTo(.9,1.4,1.8,.2);g.stroke();
 g.fillStyle='rgba(255,176,204,.6)';g.beginPath();g.ellipse(-5.6,.4,1.5,.8,0,0,7);g.ellipse(5.6,.4,1.5,.8,0,0,7);g.fill();
 // 肚皮粉蓝四芒星
 g.save();g.translate(0,4.2);
 g.fillStyle='#7ac4ff';g.beginPath();g.moveTo(0,-2.6);g.lineTo(.8,-.7);g.lineTo(0,2.6);g.lineTo(-2.6,0);g.lineTo(-.8,-.7);g.closePath();g.fill();
 g.fillStyle='#ee9eff';g.beginPath();g.moveTo(0,-2.6);g.lineTo(.8,-.7);g.lineTo(2.6,0);g.lineTo(.8,.7);g.lineTo(0,2.6);g.closePath();g.fill();
 g.restore();
 g.restore();
 // 暖心小字（无框、不与星笺撞台词）
 if(C.sayT>0&&C.say){
  g.save();g.globalAlpha=Math.min(1,C.sayT*2)*Math.min(1,(2.8-C.sayT+.3)*3);
  g.font='500 12px "Songti SC","STSong","Noto Serif CJK SC","SimSun",serif';g.textAlign='center';
  g.lineWidth=3;g.strokeStyle='rgba(26,18,42,.7)';g.strokeText(C.say,x,y-18);
  g.fillStyle='#f3e8ff';g.fillText(C.say,x,y-18);g.restore();
 }
}
// ===== 预览90：2.5D 纵深白玉阶梯 · 全四位角色专属精致背影行走动画 =====
function hero28DrawBackView90(p,ds){
 const cx=p.x+p.w/2,fy=p.y+p.h;
 const av=typeof selectedAvatar!=='undefined'?selectedAvatar:'default';
 const stepPh=(typeof M55!=='undefined'&&M55&&M55.depthWalk90)?M55.depthWalk90.t*13:time*10;
 const lStep=Math.max(0,Math.sin(stepPh))*3.8,rStep=Math.max(0,-Math.sin(stepPh))*3.8;
 const sway=Math.sin(stepPh)*.06,bob=Math.abs(Math.sin(stepPh))*1.5;

 // 脚下白玉台阶柔和背影倒影（仅主通道绘制，防倒影套娃！）
 if(!window.mirrorReflectPass88){
  g.save();g.globalAlpha=.24;
  g.translate(cx,fy+2);g.scale(ds,-ds*.42);
  g.fillStyle='#a8dcfa';g.beginPath();g.ellipse(0,-20,12,22,0,0,Math.PI*2);g.fill();
  g.restore();
 }

 g.save();
 g.translate(cx,fy);
 g.scale(ds,ds);
 g.rotate(sway);

 // 交替迈上台阶的双脚
 const boot=av==='xiaog'?'#4c3a78':av==='snow'?'#334b71':av==='jian'?'#4a3424':'#1c354c';
 const sock=av==='xiaog'?'#f6f2ff':av==='snow'?'#eef3ff':av==='jian'?'#efe3c4':'#b8d6eb';
 for(const [lx,lift] of [[-4.2,lStep],[4.2,rStep]]){
  g.fillStyle=sock;g.fillRect(lx-2.1,-10-lift,4.2,7);
  g.fillStyle=boot;g.beginPath();g.ellipse(lx,-2.6-lift,3.1,2.2,0,0,Math.PI*2);g.fill();
 }

 if(av==='xiaog'){
  // 小G 专属精致背影：奶白星紫卫衣 + 星夜百褶裙 + 星空双层披风 + 摇晃小猫尾 + 银紫双马尾 + 猫耳 + 黑色金星蝴蝶结！
  const tailSway=Math.sin(stepPh*.8)*4.5;
  // 百褶裙与卫衣背
  g.fillStyle='#4f3e7d';g.beginPath();g.moveTo(-11,-11);g.lineTo(11,-11);g.lineTo(13,-5);g.quadraticCurveTo(0,-2,-13,-5);g.closePath();g.fill();
  g.strokeStyle='#ecd497';g.lineWidth=.8;g.beginPath();g.moveTo(-12.2,-5.4);g.quadraticCurveTo(0,-2.8,12.2,-5.4);g.stroke();
  g.fillStyle='#f8f6ff';g.beginPath();g.moveTo(-10,-25-bob);g.quadraticCurveTo(0,-28-bob,10,-25-bob);g.lineTo(12,-9);g.quadraticCurveTo(0,-6,-12,-9);g.closePath();g.fill();
  // 星夜紫小披风背面 + 细碎星点
  g.fillStyle='#725bb0';g.strokeStyle='rgba(240,215,154,.8)';g.lineWidth=.9;
  g.beginPath();g.moveTo(-9,-24-bob);g.quadraticCurveTo(0,-26-bob,9,-24-bob);g.lineTo(12,-11+Math.sin(stepPh)*.8);g.quadraticCurveTo(0,-8.5,-12,-11-Math.sin(stepPh)*.8);g.closePath();g.fill();g.stroke();
  g.fillStyle='#fff6d6';g.beginPath();g.arc(-4,-16,1,0,7);g.arc(3,-13,.85,0,7);g.arc(5,-19,.75,0,7);g.fill();
  // 摇摆毛茸茸星空猫尾
  g.strokeStyle='#8f79cb';g.lineWidth=3.6;g.lineCap='round';
  g.beginPath();g.moveTo(0,-10);g.quadraticCurveTo(tailSway,-4,tailSway*1.45,-14);g.stroke();
  g.strokeStyle='#f1ecff';g.lineWidth=1.8;
  g.beginPath();g.moveTo(tailSway*.9,-7.5);g.lineTo(tailSway*1.45,-14);g.stroke();
  // 俏皮双猫耳
  for(const dir of [-1,1]){
   g.fillStyle='#7d68b8';g.strokeStyle='#534085';g.lineWidth=.85;
   g.beginPath();g.moveTo(dir*4,-44-bob);g.lineTo(dir*10.5,-54-bob);g.lineTo(dir*11.5,-42-bob);g.closePath();g.fill();g.stroke();
  }
  // 银紫圆润后脑勺 + 蓬松柔亮左右飘晃双马尾（带柔白顶光与霞粉梢！）
  const hy=-35-bob;
  for(const dir of [-1,1]){
   const tw=Math.sin(stepPh+dir)*2.6;
   const hg=g.createLinearGradient(dir*11,hy-8,dir*19,hy+23);
   hg.addColorStop(0,'#f6f2ff');hg.addColorStop(.58,'#d0c4f8');hg.addColorStop(1,'#f6cbf0');
   g.fillStyle=hg;g.strokeStyle='#9684cc';g.lineWidth=.85;
   g.beginPath();g.moveTo(dir*9,hy-7);g.quadraticCurveTo(dir*21+tw,hy+4,dir*16+tw,hy+22);g.quadraticCurveTo(dir*10,hy+18,dir*8,hy+4);g.closePath();g.fill();g.stroke();
  }
  const headG=g.createLinearGradient(0,hy-14,0,hy+13);
  headG.addColorStop(0,'#fcfaff');headG.addColorStop(.62,'#e2daff');headG.addColorStop(1,'#f2ccf0');
  g.fillStyle=headG;g.beginPath();g.ellipse(0,hy,12.8,13.5,0,0,Math.PI*2);g.fill();
  g.strokeStyle='#a290d6';g.lineWidth=.85;g.stroke();
  // 后发柔亮高光弧
  g.strokeStyle='rgba(255,255,255,.78)';g.lineWidth=1.4;
  g.beginPath();g.arc(0,hy-2,8.5,Math.PI*1.18,Math.PI*1.82);g.stroke();
  // 后脑勺左侧黑色蝴蝶结 + 暖金星扣
  g.save();g.translate(-9,hy-7);g.rotate(-.18);
  g.fillStyle='#252236';
  g.beginPath();g.moveTo(0,0);g.lineTo(-4.8,-2.8);g.lineTo(-4,2.4);g.closePath();
  g.moveTo(0,0);g.lineTo(4.2,-2.6);g.lineTo(3.6,2.2);g.closePath();g.fill();
  g.fillStyle='#ffd875';g.beginPath();g.arc(0,0,1.2,0,7);g.fill();g.restore();
 }else if(av==='snow'){
  // 汐雪背影：浅蓝白卫衣 + 蓝披风 + 冰蓝月白后发与侧马尾
  g.fillStyle='#f3f6ff';g.beginPath();g.moveTo(-10,-25-bob);g.quadraticCurveTo(0,-28-bob,10,-25-bob);g.lineTo(12,-7);g.quadraticCurveTo(0,-4,-12,-7);g.closePath();g.fill();
  g.fillStyle='#6c8ec0';g.beginPath();g.moveTo(-9,-24-bob);g.lineTo(9,-24-bob);g.lineTo(11,-11);g.quadraticCurveTo(0,-8,-11,-11);g.closePath();g.fill();
  const hy=-35-bob;
  g.fillStyle='#e5f0ff';g.strokeStyle='#9cb6dc';g.lineWidth=.8;
  g.beginPath();g.ellipse(0,hy,12.6,13.5,0,0,Math.PI*2);g.fill();g.stroke();
  g.fillStyle='#c5d7f2';g.beginPath();g.moveTo(-10,hy-4);g.quadraticCurveTo(-18+Math.sin(stepPh)*2,hy+8,-12,hy+21);g.quadraticCurveTo(-7,hy+16,-6,hy+4);g.closePath();g.fill();
  g.fillStyle='#a3edff';g.save();g.translate(-10,hy-5);g.rotate(Math.PI/4);g.fillRect(-2.6,-2.6,5.2,5.2);g.restore();
 }else if(av==='jian'){
  // 星笺背影：羊皮纸制图斗篷 + 纸页长围巾 + 墨发橙梢
  g.fillStyle='#f1e6c9';g.beginPath();g.moveTo(-10,-25-bob);g.quadraticCurveTo(0,-28-bob,10,-25-bob);g.lineTo(11.5,-7);g.quadraticCurveTo(0,-4,-11.5,-7);g.closePath();g.fill();
  g.fillStyle='#ccb486';g.strokeStyle='#8a6a40';g.lineWidth=.8;
  g.beginPath();g.moveTo(-9,-24-bob);g.lineTo(9,-24-bob);g.lineTo(11,-11);g.quadraticCurveTo(0,-8,-11,-11);g.closePath();g.fill();g.stroke();
  g.fillStyle='#f3e9cf';g.fillRect(2,-23-bob,5,15);g.strokeRect(2,-23-bob,5,15);
  const hy=-35-bob;
  g.fillStyle='#3d2b1f';g.beginPath();g.ellipse(0,hy,12.4,13.2,0,0,Math.PI*2);g.fill();
  g.fillStyle='#c8794a';g.beginPath();g.arc(0,hy+8,8,.15,Math.PI-.15);g.fill();
 }else{
  // 默认小星背影：深蓝星袍 + 双层青蓝披风 + 发光围巾 + 雪白尖发后脑
  g.fillStyle='#244864';g.beginPath();g.moveTo(-9,-24-bob);g.lineTo(9,-24-bob);g.lineTo(11,-7);g.quadraticCurveTo(0,-4,-11,-7);g.closePath();g.fill();
  g.fillStyle='#5f9bbf';g.beginPath();g.moveTo(-9,-24-bob);g.lineTo(9,-24-bob);g.lineTo(11,-9);g.quadraticCurveTo(0,-6,-11,-9);g.closePath();g.fill();
  g.fillStyle='#9ceaff';g.fillRect(-8,-25-bob,16,3.2);g.fillRect(2,-24-bob,4,13);
  const hy=-35-bob;
  g.fillStyle='#eef8ff';g.beginPath();g.arc(0,hy,12.4,0,Math.PI*2);g.fill();
  g.beginPath();g.moveTo(-11,hy-4);g.lineTo(-10,hy-14);g.lineTo(-4,hy-9);g.lineTo(0,hy-18);g.lineTo(5,hy-10);g.lineTo(11,hy-5);g.closePath();g.fill();
 }
 g.restore();
}

{const old=hero28Draw;hero28Draw=function(p){
 const dw=(level===4&&p===player&&typeof M55!=='undefined'&&M55&&M55.depthWalk90);
 const ds=dw?(M55.depthScale90||1):1;
 if(dw&&M55.depthBack90){
  hero28DrawBackView90(p,ds);
 }else if(dw&&ds!==1){
  const cx=p.x+p.w/2,fy=p.y+p.h;
  g.save();g.translate(cx,fy);g.scale(ds,ds);g.translate(-cx,-fy);
  old(p);
  g.restore();
 }else{
  old(p);
 }
 const pet=window.selectedPet52||(typeof selectedAvatar!=='undefined'&&selectedAvatar==='xiaog'?'cat':'paper');
 if(p!==player||!playing||(pet!=='cat'&&pet!=='both')){XIAOG_CAT52.init=false;XIAOG_CAT52.sayT=0;return}
 try{
  const dt=XIAOG_CAT52.t<0?0:Math.max(0,Math.min(.05,time-XIAOG_CAT52.t));
  XIAOG_CAT52.t=time;
  if(!window.mirrorReflectPass88)xiaogCat52Update(p,dt);
  if(dw&&ds!==1){
   g.save();g.translate(XIAOG_CAT52.x,XIAOG_CAT52.y);g.scale(ds,ds);g.translate(-XIAOG_CAT52.x,-XIAOG_CAT52.y);
   xiaogCat52Draw(p);g.restore();
  }else xiaogCat52Draw(p);
 }catch(e){}
}}
if(typeof srSessionReset21==='function'){const old=srSessionReset21;srSessionReset21=function(){old.apply(this,arguments);XIAOG_CAT52.init=false;XIAOG_CAT52.sayT=0;XIAOG_CAT52.lastSay=-99}}


