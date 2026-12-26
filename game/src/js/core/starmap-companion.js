// ================= 预览38：星笺 =================
// 一只用旧地图折成的小纸灯，Claude 留在这个世界里的角色。
// 跟在主角身后半空，安静地记下走过的路：进入新区域时先飞到前面，拿星针笔沙沙地描几笔（新地图就是它画的）；
// 你停下来发呆时，偶尔说一句很短的话。打开地图时，它就待在你的小罗盘旁边。
const STAR37={x:0,y:0,vx:0,vy:0,init:false,t:-1,sketch:0,sx:0,sy:0,say:'',sayT:0,idle:0,lastSay:-99,blink:0,said:{}};
const STAR37_LINES=['这里我还没画过。','那边好像能去。','我记下来了。','墨还够，慢慢走。','这盏灯，我画成金色的。','风往那边吹。','前面的路，我先替你看看。'];
function star37Say(text,dur=2.6){STAR37.say=text;STAR37.sayT=dur;STAR37.lastSay=time}
function star37Sketch(){const S=STAR37,p=player;if(!p)return;S.sketch=1.6;S.sx=p.x+p.w/2+(p.face||1)*120;S.sy=p.y-70;
 if(time-S.lastSay>12)star37Say(STAR37_LINES[0],2.2);try{g30Noise(0,.18,.006,3600,.9,'bandpass');g30Noise(.22,.16,.005,4200,.9,'bandpass')}catch(e){}}
function star37Update(p,dt){
 const S=STAR37,face=p.face||1;
 let tx=p.x+p.w/2-face*34,ty=p.y-30+Math.sin(time*2.1)*5;
 if(S.sketch>0){S.sketch-=dt;tx=S.sx+Math.cos(time*9)*6;ty=S.sy+Math.sin(time*7)*4}
 if(!S.init||Math.hypot(tx-S.x,ty-S.y)>900){S.x=tx;S.y=ty;S.vx=S.vy=0;S.init=true}
 const k=S.sketch>0?26:14,d=S.sketch>0?7:5.2;S.vx+=((tx-S.x)*k-S.vx*d)*dt;S.vy+=((ty-S.y)*k-S.vy*d)*dt;S.x+=S.vx*dt;S.y+=S.vy*dt;
 if(S.sayT>0)S.sayT-=dt;
 const still=Math.abs(p.vx||0)<8&&p.on;S.idle=still?S.idle+dt:0;
 if(S.idle>9&&time-S.lastSay>40){S.idle=0;star37Say(STAR37_LINES[1+Math.floor(Math.random()*(STAR37_LINES.length-1))])}
 S.blink-=dt;if(S.blink<-3.2-Math.random()*2)S.blink=.12;
}
function star37Draw(){
 const S=STAR37;if(!S.init)return;const x=S.x,y=S.y,face=S.vx>12?1:S.vx<-12?-1:(player.face||1),flap=Math.sin(time*(S.sketch>0?16:7));
 g.save();g.translate(x,y);g.scale(1.3,1.3);
 // 暖光
 if(typeof sc22Glow!=='undefined'){g.globalCompositeOperation='lighter';g.globalAlpha=.32+.08*Math.sin(time*2);g.drawImage(sc22GlowEmber||sc22Glow,-30,-30,60,60);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 // 折纸翅膀
 for(const s of [-1,1]){g.save();g.scale(s,1);g.rotate(-.25-flap*.35);g.fillStyle='#e8dab6';g.strokeStyle='#8a6a40';g.lineWidth=.9;
  g.beginPath();g.moveTo(7,-2);g.lineTo(21,-10);g.lineTo(17,1);g.closePath();g.fill();g.stroke();g.strokeStyle='#8a6a4088';g.beginPath();g.moveTo(8,-2);g.lineTo(17,1);g.stroke();g.restore()}
 // 灯身：一张折起来的旧地图
 g.fillStyle='#efe3c4';g.strokeStyle='#7a5a32';g.lineWidth=1.1;g.beginPath();g.ellipse(0,0,10,11.5,0,0,7);g.fill();g.stroke();
 g.save();g.beginPath();g.ellipse(0,0,10,11.5,0,0,7);g.clip();
 const ins=g.createRadialGradient(0,2,0,0,2,9);ins.addColorStop(0,'rgba(240,150,80,.85)');ins.addColorStop(1,'rgba(240,150,80,0)');g.fillStyle=ins;g.fillRect(-10,-12,20,24);
 g.strokeStyle='rgba(110,80,40,.45)';g.lineWidth=.7;for(const yy of [-6,0,6]){g.beginPath();g.moveTo(-10,yy);g.quadraticCurveTo(0,yy+2.5,10,yy);g.stroke()}
 g.strokeStyle='rgba(90,120,110,.5)';g.beginPath();g.moveTo(-7,-3);g.lineTo(-3,-6);g.lineTo(1,-4);g.stroke();
 g.restore();
 // 灯顶与灯底
 g.fillStyle='#7a5a32';g.fillRect(-4,-13.5,8,2.4);g.fillRect(-3,11,6,2);
 g.strokeStyle='#7a5a32';g.lineWidth=.9;g.beginPath();g.moveTo(0,-13.5);g.quadraticCurveTo(2,-17,0,-19);g.stroke();
 // 墨星
 const st=.7+.3*Math.sin(time*3.1);g.fillStyle='rgba(255,'+Math.round(170+40*st)+',110,'+(0.75+.25*st)+')';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,r=i%2?1.4:3.6;g.lineTo(Math.cos(a)*r,3+Math.sin(a)*r)}g.closePath();g.fill();
 // 墨点眼睛
 g.fillStyle='#2a1d10';if(S.blink>0){g.fillRect(face*2.2-1.8,-3.2,3.6,.9);g.fillRect(face*2.2+3.2-1.8,-3.2,3.6,.9)}else{g.beginPath();g.arc(face*2.2-1,-3,1.25,0,7);g.arc(face*2.2+3.6,-3,1.25,0,7);g.fill()}
 // 星针笔
 g.save();g.translate(face*9,4);g.rotate(face*(S.sketch>0?.9+Math.sin(time*18)*.35:.55));g.strokeStyle='#5a3e20';g.lineWidth=1.4;g.beginPath();g.moveTo(0,-9);g.lineTo(0,7);g.stroke();
 g.fillStyle='#ffd58a';g.beginPath();g.moveTo(0,7);g.lineTo(1.3,10);g.lineTo(0,12);g.lineTo(-1.3,10);g.closePath();g.fill();g.restore();
 g.restore();
 // 描图：笔尖洒下的墨点与金屑
 if(S.sketch>0){g.save();for(let i=0;i<6;i++){const a=time*5+i*1.7,r=10+((time*30+i*13)%22);g.globalAlpha=.55*(1-r/32);g.fillStyle=i%2?'#ffd58a':'#3a2a1a';g.beginPath();g.arc(x+(face*12)+Math.cos(a)*r*.6,y+14+Math.sin(a)*r*.35+r*.4,1.3,0,7);g.fill()}g.restore()}
 // 说的话：小字，不加框（水面镜像绘制时跳过，避免出现上下颠倒反字）
 if(S.sayT>0&&S.say&&!window.mirrorReflectPass88){g.save();g.globalAlpha=Math.min(1,S.sayT*2)*Math.min(1,(2.6-S.sayT+.3)*3);g.font='500 12px "Songti SC","STSong","Noto Serif CJK SC","SimSun",serif';g.textAlign='center';
  g.lineWidth=3;g.strokeStyle='rgba(20,14,8,.65)';g.strokeText(S.say,x,y-30);g.fillStyle='#f6ead0';g.fillText(S.say,x,y-30);g.restore()}
}
{const old=hero28Draw;hero28Draw=function(p){old(p);const pet=window.selectedPet52||'paper';if(p!==player||!playing||(pet!=='paper'&&pet!=='both')){STAR37.init=false;STAR37.sayT=0;return}try{const dt=STAR37.t<0?0:Math.max(0,Math.min(.05,time-STAR37.t));STAR37.t=time;star37Update(p,dt);star37Draw()}catch(e){}}}
{const old=hudArea37;hudArea37=function(name,sub){old(name,sub);const pet=window.selectedPet52||'paper';if(playing&&player&&name&&sub!==undefined&&STAR37.init&&(pet==='paper'||pet==='both'))star37Sketch()}}
// 地图上：小纸灯待在罗盘旁边（仅启用纸灯随行时显示）
{const old=m37Pins;m37Pins=function(q,ch,sx,sy){old(q,ch,sx,sy);const pet=window.selectedPet52||'paper';if(ch!==level||!player||(pet!=='paper'&&pet!=='both'))return;const X=sx(m37X(ch,player.x+player.w/2))-16,Y=sy(m37Y(ch,player.y+player.h/2))-16+Math.sin(performance.now()/400)*2;
 q.save();q.fillStyle='#efe3c4';q.strokeStyle='#7a5a32';q.lineWidth=1;q.beginPath();q.ellipse(X,Y,5,5.8,0,0,7);q.fill();q.stroke();q.fillStyle='rgba(240,150,80,.9)';q.beginPath();q.arc(X,Y+1.5,1.8,0,7);q.fill();
 q.fillStyle='#e8dab6';for(const s of [-1,1]){q.beginPath();q.moveTo(X+s*4,Y-1);q.lineTo(X+s*10,Y-5);q.lineTo(X+s*8,Y+1);q.closePath();q.fill();q.stroke()}q.restore()}}
{const old=srSessionReset21;srSessionReset21=function(){old.apply(this,arguments);STAR37.init=false;STAR37.sketch=0;STAR37.sayT=0;STAR37.lastSay=-99}}


