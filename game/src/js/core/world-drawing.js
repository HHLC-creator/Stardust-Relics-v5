// 汐雪可选角色：纯外观层，不触碰物理/碰撞/操作。
function drawSnowAvatar(p,run){
 const airborne=!p.on, bob=airborne?Math.sin(time*9)*.6:Math.abs(run)*1.1;
 g.save();g.translate(0,bob);
 // 发梢、侧马尾：奔跑和冲刺时向后摆动
 const sway=Math.sin(time*9)*1.2-Math.min(5,Math.abs(p.vx)*.018);
 g.fillStyle='#b8c9e8';g.strokeStyle='#758eaf';g.lineWidth=.7;
 g.beginPath();g.moveTo(-9,-25);g.quadraticCurveTo(-22+sway,-27,-22+sway,-12);g.quadraticCurveTo(-27+sway,7,-18+sway,9);g.quadraticCurveTo(-12+sway,7,-13,-5);g.closePath();g.fill();g.stroke();
 g.fillStyle='#dbe7ff';g.beginPath();g.moveTo(-15,-23);g.quadraticCurveTo(-28+sway,-11,-22+sway,3);g.quadraticCurveTo(-14+sway,4,-15,-9);g.closePath();g.fill();
 // 腿部运动，沿用原角色速度
 g.fillStyle='#e2eaff';g.fillRect(-8,11,6,11+run*2);g.fillRect(3,11,6,11-run*2);
 g.fillStyle='#334b71';g.fillRect(-9,19+run*2,8,4);g.fillRect(2,19-run*2,8,4);
 // 小披风与宽松浅色卫衣
 g.fillStyle='#7895c4';g.beginPath();g.moveTo(-10,-1);g.lineTo(-15,18+run*2);g.lineTo(-3,14);g.lineTo(11,18);g.lineTo(9,-2);g.closePath();g.fill();
 g.fillStyle='#f3f6ff';g.beginPath();g.moveTo(-10,-3);g.quadraticCurveTo(0,-7,10,-3);g.lineTo(12,14);g.quadraticCurveTo(1,18,-11,14);g.closePath();g.fill();
 g.strokeStyle='#a1bbdb';g.lineWidth=1.1;g.stroke();
 g.fillStyle='#9abddd';g.fillRect(-7,2,14,2);g.fillRect(-5,7,10,2);
 g.fillStyle='#f0e5eb';g.beginPath();g.arc(-11,7,3,0,7);g.arc(11,7,3,0,7);g.fill();
 // 侧马尾的发结与月光发饰
 g.fillStyle='#c3d1ed';g.beginPath();g.ellipse(0,-14,12.5,14,0,0,7);g.fill();
 g.fillStyle='#ffe4de';g.beginPath();g.ellipse(1,-11,10,10.5,0,0,7);g.fill();
 g.fillStyle='#f0f6ff';g.beginPath();g.moveTo(-12,-18);g.quadraticCurveTo(-10,-31,0,-30);g.quadraticCurveTo(12,-31,14,-17);g.lineTo(9,-14);g.lineTo(6,-20);g.lineTo(1,-14);g.lineTo(-4,-22);g.lineTo(-10,-15);g.closePath();g.fill();
 g.strokeStyle='#b8cbed';g.lineWidth=.8;g.stroke();
 g.fillStyle='#e9f2ff';g.beginPath();g.moveTo(-9,-19);g.lineTo(-12,-5);g.lineTo(-7,-6);g.lineTo(-6,-15);g.closePath();g.fill();
 // 蓝色眼睛，保留左右方向镜像
 g.fillStyle='#3f81b5';g.beginPath();g.ellipse(-3,-11,1.8,2.6,0,0,7);g.ellipse(6,-11,2,2.6,0,0,7);g.fill();
 g.fillStyle='#f6fdff';g.fillRect(-3.5,-13,1,1.3);g.fillRect(5.5,-13,1,1.3);
 g.strokeStyle='#bd899d';g.lineWidth=.7;g.beginPath();g.arc(2,-7,1,0,Math.PI);g.stroke();
 g.fillStyle='#ffbdc4';g.globalAlpha=.6;g.beginPath();g.ellipse(-8,-7,2.5,1.1,0,0,7);g.ellipse(10,-7,2.5,1.1,0,0,7);g.fill();g.globalAlpha=1;
 // 冰蓝色星花发夹
 g.fillStyle='#a3edff';g.save();g.translate(-13,-21);g.rotate(Math.PI/4);g.fillRect(-3.3,-3.3,6.6,6.6);g.restore();
 g.fillStyle='#fbfdff';g.beginPath();g.arc(-13,-21,1.3,0,7);g.fill();
 if(p.dash>0){g.strokeStyle='#c0e8ffbb';g.lineWidth=1.1;g.beginPath();g.moveTo(-20,1);g.lineTo(-30,5);g.stroke()}
 g.restore();
}
// 预览21：第二、三章手绘背景（WebP，2 世界单位 / 像素）。图未解码完时只显示底色，开局前由菜单等待解码。
var SR_ART=(()=>{const src={forest_cave:"assets/img/sr-art/forest_cave.webp"},o={};for(const k in src){const im=new Image();im.decoding="async";im.src=src[k];o[k]=im}return o})();
function srReady(i){return !!(i&&i.complete&&i.naturalWidth)}
function forestStar448(x,y,r,color){g.fillStyle=color;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,R=i%2?r*.43:r;const px=x+Math.cos(a)*R,py=y+Math.sin(a)*R;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fill()}
function forestDrawMarker448(x,y,label,color,shape,done){
 g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';
 const pulse=.5+.5*Math.sin(time*2.5),bob=Math.sin(time*2.4)*4;
 // 1) 清透柔光圣晕（零黑褐脏影）
 g.save();g.globalCompositeOperation='lighter';
 const halo=g.createRadialGradient(0,-58,4,0,-58,done?82:96);
 halo.addColorStop(0,color+(done?'30':'48'));halo.addColorStop(1,color+'00');
 g.fillStyle=halo;g.beginPath();g.arc(0,-58,done?82:96,0,7);g.fill();
 g.restore();
 // 柔和接地影
 g.fillStyle='rgba(6,24,30,.42)';g.beginPath();g.ellipse(0,0,42,6.5,0,0,7);g.fill();

 if(shape==='bell'){
  // v5.9.2 预览65：清透冷青玉弧拱 + 鎏金月白「林光大钟」
  const sway=done?Math.sin(time*2.2)*.06:Math.sin(time*1.2)*.018;
  const archG=g.createLinearGradient(0,-148,0,0);
  archG.addColorStop(0,'#8ef0da');archG.addColorStop(.5,'#256e6c');archG.addColorStop(1,'#0e323a');
  g.strokeStyle=archG;g.lineWidth=9;
  g.beginPath();g.moveTo(-48,0);g.bezierCurveTo(-56,-74,-44,-134,0,-144);g.bezierCurveTo(44,-134,56,-74,48,0);g.stroke();
  g.strokeStyle='rgba(218,255,245,.58)';g.lineWidth=1.8;g.stroke();
  // 拱顶暖金星徽
  forestStar448(0,-144,done?8:6,'#fff2b2');
  // 悬挂钟体（敲响后轻盈晃动 + 淡金声波环）
  g.save();g.translate(0,-128);g.rotate(sway);
  g.strokeStyle='#ffe7a0';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,22);g.stroke();
  const bellG=g.createLinearGradient(-28,22,28,88);
  bellG.addColorStop(0,'#f8fffc');bellG.addColorStop(.42,'#a4f2de');bellG.addColorStop(1,'#297a76');
  g.fillStyle=bellG;
  g.beginPath();
  g.moveTo(0,20);g.bezierCurveTo(22,22,26,56,34,76);
  g.quadraticCurveTo(0,86,-34,76);g.bezierCurveTo(-26,56,-22,22,0,20);g.closePath();g.fill();
  g.strokeStyle='#ffe9a8';g.lineWidth=2;
  g.beginPath();g.moveTo(-33,75);g.quadraticCurveTo(0,85,33,75);g.stroke();
  // 钟心星印与金铃舌
  forestStar448(0,52,7,'#fff4c2');
  g.fillStyle='#ffe89e';g.beginPath();g.arc(0,82,5.5,0,7);g.fill();
  g.restore();
  if(done){
   g.save();g.globalCompositeOperation='lighter';
   const r1=38+((time*48)%66),a1=Math.max(0,1-(r1-38)/66)*.45;
   g.strokeStyle='rgba(255,240,176,'+a1.toFixed(3)+')';g.lineWidth=2;
   g.beginPath();g.arc(0,-72,r1,0,7);g.stroke();
   ea59Glow(0,-72,92+pulse*18,'rgba(255,234,152,.32)');g.restore();
  }
 }else if(x===5230){
  // v5.9.2 预览65：月白青玉「回声古石」+ 悬浮星晶 + 柔和同心声波
  const stG=g.createLinearGradient(-26,-112,26,0);
  stG.addColorStop(0,'#ecfffb');stG.addColorStop(.45,'#72d8ce');stG.addColorStop(1,'#14424c');
  g.fillStyle=stG;
  g.beginPath();
  g.moveTo(-26,0);g.lineTo(-22,-84);g.quadraticCurveTo(-18,-112,0,-118);
  g.quadraticCurveTo(18,-112,22,-84);g.lineTo(26,0);g.closePath();g.fill();
  g.strokeStyle='rgba(224,255,250,.68)';g.lineWidth=1.6;g.stroke();
  // 内部竖向柔光刻槽 + 旋转四芒星晶
  g.strokeStyle='rgba(190,252,255,.55)';g.lineWidth=1.4;
  g.beginPath();g.moveTo(0,-20);g.lineTo(0,-98);g.stroke();
  g.save();g.translate(0,-66+bob*.4);g.rotate(time*(done?1.4:.4));
  forestStar448(0,0,done?11:8,done?'#fff4be':'#c6f8ff');g.restore();
  if(done){
   g.save();g.globalCompositeOperation='lighter';
   const r2=24+((time*38)%52),a2=Math.max(0,1-(r2-24)/52)*.48;
   g.strokeStyle='rgba(168,246,255,'+a2.toFixed(3)+')';g.lineWidth=1.8;
   g.beginPath();g.arc(0,-66,r2,0,7);g.stroke();g.restore();
  }
 }else if(shape==='fragment'&&x===500){
  // v5.9.2 预览65：晶莹水滴「幽蓝林种」（半透明冰青光茧 + 暖金灵芽）
  g.save();g.translate(0,-42+bob);
  g.save();g.globalCompositeOperation='lighter';
  ea59Glow(0,0,46+pulse*12,'rgba(148,236,255,.38)');g.restore();
  const sdG=g.createRadialGradient(-5,-8,2,0,0,26);
  sdG.addColorStop(0,'#ffffff');sdG.addColorStop(.45,'#a6f2ff');sdG.addColorStop(1,'rgba(44,158,186,.86)');
  g.fillStyle=sdG;
  g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(20,-8,22,16,0,22);g.bezierCurveTo(-22,16,-20,-8,0,-28);g.closePath();g.fill();
  g.strokeStyle='rgba(230,255,255,.78)';g.lineWidth=1.4;g.stroke();
  // 内部暖金灵芽与星点
  g.strokeStyle='#fff0a8';g.lineWidth=1.8;
  g.beginPath();g.moveTo(0,12);g.quadraticCurveTo(-2,0,0,-10);g.stroke();
  g.fillStyle='#ffe89c';
  g.beginPath();g.ellipse(-5,-2,5,2.5,-.6,0,7);g.ellipse(5,-4,5,2.5,.6,0,7);g.fill();
  g.restore();
 }else if((x===560||x===7480)&&CH2_ART.stele?.decoded60){
  forestGroundArt61(CH2_ART.stele,0,0,74);
  g.save();g.globalCompositeOperation='lighter';
  ea59Glow(0,-52,48+pulse*10,done?'rgba(164,255,224,.34)':'rgba(255,238,162,.24)');g.restore();
 }else if(shape==='wheel'){
  // v5.9.2 预览65：清透「青玉镶金水脉灵轮」（彻底告别旧棕色几何破齿轮！）
  const spin=done?time*1.35:Math.sin(time*.8)*.08;
  // 青玉弧形底座
  const pedG=g.createLinearGradient(0,-34,0,0);
  pedG.addColorStop(0,'#4ab2a2');pedG.addColorStop(1,'#113740');
  g.fillStyle=pedG;
  g.beginPath();g.moveTo(-26,0);g.quadraticCurveTo(-18,-30,-10,-34);g.lineTo(10,-34);g.quadraticCurveTo(18,-30,26,0);g.closePath();g.fill();
  g.strokeStyle='rgba(186,255,240,.52)';g.lineWidth=1.4;g.stroke();
  // 灵轮主体（中心 y=-56，半径 42）
  g.save();g.translate(0,-56);
  if(done){
   g.save();g.globalCompositeOperation='lighter';
   ea59Glow(0,0,66+pulse*14,'rgba(148,255,232,.30)');g.restore();
  }
  g.rotate(spin);
  // 外青玉环 + 内香槟金细环
  g.strokeStyle='#15484e';g.lineWidth=10;g.beginPath();g.arc(0,0,38,0,7);g.stroke();
  g.strokeStyle='#6be2ca';g.lineWidth=5;g.beginPath();g.arc(0,0,38,0,7);g.stroke();
  g.strokeStyle='rgba(255,240,182,.85)';g.lineWidth=1.8;g.beginPath();g.arc(0,0,32,0,7);g.stroke();
  // 8 辐鎏金月弧水翼
  for(let i=0;i<8;i++){
   g.save();g.rotate(i*Math.PI/4);
   g.strokeStyle='rgba(246,228,168,.88)';g.lineWidth=2.2;
   g.beginPath();g.moveTo(10,0);g.lineTo(36,0);g.stroke();
   // 末端月芽水叶斗
   g.fillStyle=done?'#b4fff0':'#56bea8';
   g.beginPath();g.moveTo(35,-5);g.quadraticCurveTo(49,-2,47,6);g.quadraticCurveTo(40,4,35,4);g.closePath();g.fill();
   g.restore();
  }
  // 轮心明月玉核
  const hubG=g.createRadialGradient(-2,-2,1,0,0,14);
  hubG.addColorStop(0,'#ffffff');hubG.addColorStop(.5,'#fff0b2');hubG.addColorStop(1,'#4ab8a6');
  g.fillStyle=hubG;g.beginPath();g.arc(0,0,13,0,7);g.fill();
  forestStar448(0,0,7,'#ffffff');
  g.restore();
  // 激活时持续甩出清透晶莹水珠
  if(done){
   for(let i=0;i<6;i++){
    const u=(time*1.4+i*.167)%1,ang=i*1.04+time*1.35;
    const dx=Math.cos(ang)*(42+u*28),dy=-56+Math.sin(ang)*(42+u*14)+u*u*38;
    g.fillStyle='rgba(186,252,255,'+(1-u).toFixed(2)+')';
    g.beginPath();g.arc(dx,dy,2.4*(1-u*.4),0,7);g.fill();
   }
  }
 }else{
  // 优雅清辉新月纪念物（如倒悬月片）
  g.save();g.translate(0,-48+bob);
  const mg=g.createLinearGradient(-16,-22,16,22);
  mg.addColorStop(0,'#fff8dc');mg.addColorStop(1,'#b8f4ff');
  g.fillStyle=mg;
  g.beginPath();g.arc(0,0,22,.5,5.5);g.arc(10,-4,18,5.5,.5,true);g.closePath();g.fill();
  for(let i=0;i<3;i++)forestStar448(-20+i*20,-26-(i%2)*6,3,'#fff2b2');
  g.restore();
 }
 // 全部主线机关统一使用清透柔和胶囊标牌（零黑糊残影！）
 const labelY=shape==='bell'?-164:shape==='wheel'?-116:x===5230?-138:x===500?-94:-112;
 const txt=done?label+' ✓':label;
 forestPillLabel65(txt,0,labelY,x,y,color,220,180);
 g.restore();
}
function forestDrawRouteCue448(next){
 g.save();g.translate(next.x,next.y);g.globalAlpha=.65+.16*Math.sin(time*3);g.strokeStyle='#ffe2a1';g.lineWidth=2;
 if(next.headroom){g.fillStyle='#ffe2a1';g.font='11px system-ui';g.textAlign='center';forestLabel60('先退到枝端，再起跳',0,-22,next.x,next.y,next.y-22)}
 if(next.interaction){forestStar448(0,-70+Math.sin(time*2)*3,7,'#ffe2a1');g.beginPath();g.moveTo(-5,-57);g.lineTo(0,-52);g.lineTo(5,-57);g.stroke()}
 else{for(const x of [-20,0,20]){g.beginPath();g.moveTo(x-4,-8);g.lineTo(x,-4);g.lineTo(x+4,-8);g.stroke()}g.fillStyle='#ffe2a122';g.fillRect(-35,-3,70,3)}
 g.restore();
}
function forestDrawBoss448(b){
 const exposed=b.state==='recover',tell=b.state==='tell',phase=b.phase||1;g.shadowBlur=0;
 const swing=tell?(b.move==='slam'?-1:b.move==='charge'?.8:-.4):exposed?.3:Math.sin(time*1.7)*.08;
 // Root feet, layered bark, branch antlers, and a visibly opening chest.
 for(const side of [-1,1]){
  g.strokeStyle='#3e6b53';g.lineWidth=12;g.beginPath();g.moveTo(side*17,19);g.bezierCurveTo(side*22,35,side*37,38,side*49,43);g.stroke();
  g.save();g.translate(side*29,-15);g.rotate(side*swing);g.strokeStyle=b.flash?'#e3ffc9':'#5d8962';g.lineWidth=15;g.beginPath();g.moveTo(0,0);g.lineTo(side*25,13);g.lineTo(side*38,30);g.stroke();g.strokeStyle='#8bb478';g.lineWidth=3;g.beginPath();g.moveTo(side*2,-3);g.lineTo(side*23,9);g.stroke();g.restore();
 }
 g.fillStyle=b.flash?'#d4eeb6':'#365c45';g.beginPath();g.moveTo(-34,36);g.lineTo(-39,-25);g.quadraticCurveTo(-36,-59,0,-61);g.quadraticCurveTo(36,-59,39,-25);g.lineTo(34,36);g.quadraticCurveTo(0,47,-34,36);g.fill();
 g.strokeStyle='#779569';g.lineWidth=3;for(const side of [-1,1]){g.beginPath();g.moveTo(side*24,29);g.bezierCurveTo(side*8,4,side*24,-20,side*11,-40);g.stroke()}
 g.fillStyle='#172c28';g.beginPath();g.ellipse(0,-29,25,17,0,0,7);g.fill();g.fillStyle=phase===3?'#ffca90':'#d5f7ad';g.fillRect(-17,-33,11,4);g.fillRect(6,-33,11,4);
 for(const side of [-1,1]){g.strokeStyle='#6b8962';g.lineWidth=5;g.beginPath();g.moveTo(side*18,-52);g.lineTo(side*31,-75);g.lineTo(side*45,-83);g.moveTo(side*31,-75);g.lineTo(side*28,-92);g.stroke();for(let i=0;i<3;i++){g.fillStyle=['#558458','#7ba467','#8fb476'][i];g.beginPath();g.ellipse(side*(19+i*12),-59-i*8,16,7,side*.4,0,7);g.fill()}}
 const glow=g.createRadialGradient(0,4,1,0,4,exposed?43:19);glow.addColorStop(0,exposed?'#fff1aeaa':'#a8db7622');glow.addColorStop(1,'#ffe9a000');g.fillStyle=glow;g.fillRect(-45,-40,90,90);
 if(exposed){forestStar448(0,5,17+Math.sin(time*5)*2,'#ffe7a0');g.strokeStyle='#e8d3a0';g.lineWidth=3;g.beginPath();g.moveTo(-5,-12);g.lineTo(-27,-2);g.lineTo(-27,21);g.moveTo(5,-12);g.lineTo(27,-2);g.lineTo(27,21);g.stroke()}
 else{g.fillStyle='#597850';g.beginPath();g.moveTo(0,-12);g.lineTo(-19,1);g.lineTo(-15,23);g.lineTo(0,31);g.lineTo(15,23);g.lineTo(19,1);g.closePath();g.fill();g.strokeStyle='#98b77b';g.lineWidth=2;g.stroke();forestStar448(0,8,6,'#92b977')}
 if(tell){g.strokeStyle='#f1b38d';g.lineWidth=2;g.globalAlpha=.5+.35*Math.sin(time*12)**2;g.beginPath();g.arc(0,0,64,-.8,3.9);g.stroke();g.globalAlpha=1;}
}
function forestDrawBossTelegraph448(){
 if(!boss?.alive||!forestBattle)return;const b=boss,F=FOREST_FLOOR,L=FOREST_ARENA.left,R=FOREST_ARENA.right;
 g.save();g.lineWidth=2;g.strokeStyle='#ffb290';g.fillStyle='#ee9f7033';
 if(b.state==='tell'){
  if(b.move==='slam'){g.beginPath();g.ellipse(b.aimX,F-2,96,12,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(b.aimX,F-125);g.lineTo(b.aimX,F-20);g.stroke();if(b.firstSlam19)drawFirstSlam19(b,F);}
  if(b.move==='charge'){g.fillRect(Math.min(b.x,b.aimX)-40,F-78,Math.abs(b.x-b.aimX)+80,78);const sign=Math.sign(b.aimX-b.x)||1;for(let x=Math.min(b.x,b.aimX);x<Math.max(b.x,b.aimX);x+=70){g.beginPath();g.moveTo(x-sign*8,F-42);g.lineTo(x+sign*8,F-33);g.lineTo(x-sign*8,F-24);g.stroke()}}
  if(b.move==='spores'){g.strokeStyle='#badfbd';g.fillStyle='#c9e9b51c';g.fillRect(b.gapX-100,F-320,200,320);g.setLineDash([6,8]);g.strokeRect(b.gapX-100,F-320,200,320);g.setLineDash([]);g.font='12px system-ui';g.textAlign='center';g.fillStyle='#d7efc3';forestLabel60('安全空隙',b.gapX,F-330)}
  if(b.move==='sweep'){g.fillRect(L+24,F-14,R-L-24,14);g.font='12px system-ui';g.textAlign='center';g.fillStyle='#ffd6aa';forestLabel60(b.phase>1?'两道根潮 · 准备二段跳':'根潮贴地 · 跳起',b.x,F-100)}
 }
 if(b.followupClock>0){g.globalAlpha=.35+.35*Math.sin(time*14)**2;g.fillStyle='#efc58c';g.fillRect(L+24,F-8,R-L-24,5)}
 if(b.state==='recover'){g.font='bold 13px system-ui';g.textAlign='center';g.fillStyle='#ffedb9';forestLabel60('核心外露 · 反击',b.x,b.y-110)}
 if(b.state==='intro'||b.state==='roar'){g.font='bold 15px system-ui';g.textAlign='center';g.fillStyle='#d9ebc6';forestLabel60(b.state==='intro'?'苔光巨灵 · 林之守望':'根甲重组 · 第 '+b.phase+' 阶段',b.x,b.y-110)}
 g.restore();
}

// Architecture is dim and drawn behind all standable surfaces.
function forestFireflies453(t){const path=[[230,32],[210,-90],[310,-198],[560,-318]],lead=Math.max(0,Math.min(1,((t%7)-1)/4.5));return Array.from({length:12},(_,i)=>{const f=Math.max(0,Math.min(.999,lead-i*.016)),n=Math.min(2,Math.floor(f*3)),u=f*3-n;return{x:path[n][0]+(path[n+1][0]-path[n][0])*u+Math.sin(t*3+i*2)*9,y:path[n][1]+(path[n+1][1]-path[n][1])*u+Math.cos(t*2+i)*8,r:i===0?4:3.2}})}
function forestDrawFireflies453(visible){g.save();for(const p of forestFireflies453(time)){if(!visible(p.x,p.y,35))continue;const glow=g.createRadialGradient(p.x,p.y,0,p.x,p.y,13);glow.addColorStop(0,'#f4ffb9aa');glow.addColorStop(1,'#d9ff9800');g.fillStyle=glow;g.beginPath();g.arc(p.x,p.y,13,0,7);g.fill();g.fillStyle='#dfff96';g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();g.fillStyle='#fffde6';g.beginPath();g.arc(p.x,p.y,1.3,0,7);g.fill()}g.restore()}
function forestDrawWorld(){
 forestDrawVines45();forestSecretDraw451();forestLanternDraw454();
 for(const f of FOREST_FLASKS452)if(!forestState.flasks452.includes(f.id)){
  const bob=Math.sin(time*2.8+f.x*.02)*4;
  g.save();g.translate(f.x,f.y-8+bob);
  g.save();g.globalCompositeOperation='lighter';
  ea59Glow(0,2,36,'rgba(155,248,255,.40)');g.restore();
  if(CH2_ART.flask?.decoded60){
   const im=CH2_ART.flask,fw=28,fh=fw*im.naturalHeight/im.naturalWidth;
   g.drawImage(im,-fw/2,-fh/2,fw,fh);
  }else{
   const flG=g.createRadialGradient(-4,-4,2,0,4,16);
   flG.addColorStop(0,'#ffffff');flG.addColorStop(.45,'#a6f6ff');flG.addColorStop(1,'#2c94aa');
   g.fillStyle=flG;
   g.beginPath();g.moveTo(-4,-11);g.lineTo(-4,-5);g.bezierCurveTo(-13,-1,-13,13,0,15);g.bezierCurveTo(13,13,13,-1,4,-5);g.lineTo(4,-11);g.closePath();g.fill();
   g.strokeStyle='rgba(235,255,255,.85)';g.lineWidth=1.3;g.stroke();
   g.fillStyle='#ffe89e';g.beginPath();g.roundRect(-5,-14,10,4,2);g.fill();
   forestStar448(0,4,4.8,'#fff8d6');
  }
  g.restore();
 }
 const visible=(x,y,r=100)=>x>cam-r&&x<cam+W/scale+r&&y>camY-r&&y<camY+H/scale+r;
 g.save();
 // Quiet pools distinguish the swamp; solid platforms retain bright edges.
 if(visible(148,90,50)){g.fillStyle='#82caba66';g.beginPath();g.ellipse(148,88,12,2,0,0,7);g.fill()}
 for(const cp of forestCheckpoints)if(visible(cp.x,cp.y,130))forestDrawLantern448(cp);
 for(const gate of forestPortals)if(visible(gate.x,gate.y,130))forestDrawPortal448(gate);
 const marker=(x,y,label,color,shape='stone',done=false)=>{if(visible(x,y,160))forestDrawMarker448(x,y,label,color,shape,done)};
 marker(560,-260,forestState.sigil?'根印已醒':'沼泽根印 · 主线','#a4ffe0','stone',forestState.sigil);
 marker(500,-650,forestState.leafTrail451?'叶钟已共鸣':forestState.seed?'叶钟 · 心室星灯唤醒它':'幽蓝林种 · 可选','#ffdfa1','fragment',forestState.seed);
 marker(1550,-1760,forestState.windLift?'根系水脉已流动':'古树引流轮 · 主线','#a9efd0','wheel',forestState.windLift);
 marker(2370,-1880,forestState.fragment?'月纹残片已收录':'倒悬月庭 · 可选纪念物','#ffdfa1','fragment',forestState.fragment);
 marker(4330,-2000,forestState.crownBell?'林光钟已响':'树冠林光钟 · 主线','#f9e9a0','bell',forestState.crownBell);
 marker(5230,-2240,forestState.echo?'风枝回声已激活':'守卫后的回声石 · 主线','#b2e9ff','stone',forestState.echo);
 marker(7480,FOREST_FLOOR,'归途碑文 · 主动结束章节','#d5e8ff','stone',forestState.vista);
 const signs=[
  [2025,-190,'采星枝 · 可选','#e1dfb7'],
  
  [330,510,'亮叶藤：按上抓住 · 跳跃松手','#c2ead8'],
  
  
  [6110,FOREST_FLOOR,'先休息 · 右侧进入守卫战','#c2ead8']
 ];
 for(const [x,y,text,color] of signs){const dd=Math.hypot(player.x-x,player.y+player.h-y);if(!visible(x,y,240)||dd>180)continue;g.save();g.globalAlpha=Math.min(1,(180-dd)/70)*.9;g.font='12px system-ui';g.textAlign='center';g.fillStyle=color;g.shadowColor='#031016';g.shadowBlur=4;forestLabel60(text,x,y-64);g.restore()}
 forestDrawFireflies453(visible);
 if(!forestBattle&&!forestJournalOpen){const next=forestNextWaypoint447();if(visible(next.x,next.y,80))forestDrawRouteCue448(next)}
 for(const e of enemies)if(e.alive&&e.type==='bat'&&e.flight==='tell'&&visible(e.x,e.y)){g.save();g.strokeStyle='#efbd8f';g.lineWidth=2;g.beginPath();g.moveTo(e.x-10,e.y-18);g.lineTo(e.x,e.y-31);g.lineTo(e.x+10,e.y-18);g.stroke();g.restore()}
 for(const [x,y,w] of [[1550,60,1050],[1750,-320,830],[3010,-1520,1530],[5370,-2360,700]]){if(x+w<cam||x>cam+W/scale||y<camY||y>camY+H/scale)continue;g.strokeStyle='#79a99b55';g.lineWidth=2;for(let p=x+90;p<x+w-45;p+=160){g.beginPath();g.moveTo(p,y+5);g.quadraticCurveTo(p-15,y+21,p+7,y+27);g.stroke()}g.fillStyle='#c8d9ae88';g.font='11px system-ui';g.textAlign='left';void 0}
 forestDrawBossTelegraph448();
 g.restore();
}

function drawShaftShade(view,h,lip,tint){
 if(undergroundBlend===0)return;
 const y=lip-camY;
 const shade=g.createLinearGradient(0,y-60,0,y+330);
 shade.addColorStop(0,'transparent');shade.addColorStop(1,tint);
 g.save();g.globalAlpha=shaftEase(0,1,undergroundBlend);
 g.fillStyle=shade;g.fillRect(0,0,view,h);g.restore();
}
let dlgZoom81=0;
function poly(points,fill){g.fillStyle=fill;g.beginPath();g.moveTo(...points[0]);for(let i=1;i<points.length;i++)g.lineTo(...points[i]);g.closePath();g.fill()}function draw(){g.clearRect(0,0,W,H);let k=scale,view=W/k;g.save();g.scale(k,k);const h=H/k;if(dlgZoom81>0.0004&&player){const fx=Math.max(view*.22,Math.min(view*.78,(player.x+player.w/2)-cam)),fy=Math.max(h*.18,Math.min(h*.6,(player.y+player.h*.3)-camY));g.translate(fx,fy);g.scale(1+dlgZoom81,1+dlgZoom81);g.translate(-fx,-fy)}const bgFill24=()=>{const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,['#080e26','#071e25','#1a0d30','#08091e','#061d34','#121a32','#281a35'][level]);bg.addColorStop(.58,['#162746','#10474c','#34234c','#262147','#125a72','#455c80','#a07882'][level]);bg.addColorStop(1,['#23495b','#235d55','#63465e','#37284f','#2d7e88','#779ba8','#d2a08e'][level]);g.fillStyle=bg;g.fillRect(0,0,view,h)};
if(level===0){lowres24(()=>{bgFill24();moonEnv23(view,h);g.save();g.translate(-cam,-camY);moonBackdrop22(view,h);drawAqueduct18();g.restore();drawShaftShade(view,h,735,'#080f2b66')})}else if(level===1){lowres24(()=>{bgFill24();forestDrawEnvironment(view,h);emberSky23(view,h)})}else if(level===3){lowres24(()=>{windEnv23(view,h)},.6)}else if(level===4&&typeof mirrorEnv55==='function'){lowres24(()=>{mirrorEnv55(view,h)},.72)}else{bgFill24();
g.save();g.globalAlpha=.14;
const stride=level===1?190:level===2?240:210;
const shift=(cam*.065)%stride;
for(let i=-2;i<Math.ceil(view/stride)+2;i++){
 const x=i*stride-shift, y=h*.43;
 g.fillStyle=level===1?'#65c6e4':level===2?'#ae85f5':level===3?'#9c81e9':'#6ea7d6';
 if(level===1){
  g.fillRect(x+55,y,23,h-y);
  for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+64,y+j*31,85-j*8,26,0,0,Math.PI*2);g.fill()}
 }else{
  g.fillRect(x+25,y,15,h-y);g.fillRect(x+140,y,15,h-y);
  g.fillRect(x+5,y-10,170,12);
  g.beginPath();g.arc(x+89,y+24,54,Math.PI,0);g.strokeStyle=g.fillStyle;g.lineWidth=10;g.stroke();
  if(level>=2){g.beginPath();g.moveTo(x+90,y-60);g.lineTo(x+110,y-24);g.lineTo(x+70,y-24);g.closePath();g.fill()}
 }
}
g.restore();
g.save();g.translate(-cam*.13,0);for(const s of stars){let x=s.x,y=s.y;if(x>cam*.13-10&&x<cam*.13+view+10){g.globalAlpha=.3+.4*Math.sin(time*1.7+s.p)**2;g.fillStyle='#d0f9ff';g.beginPath();g.arc(x,y,s.r,0,Math.PI*2);g.fill()}}g.restore();g.globalAlpha=1;g.fillStyle=level===6?'#ffe4c4':level===5?'#e0f5ff':'#d5f0ff';g.shadowBlur=75;g.shadowColor=level===6?'#ffc2a6':'#a4d8ff';g.beginPath();g.arc(view*.77,110,47,0,Math.PI*2);g.fill();g.shadowBlur=0;for(let layer=0;layer<2;layer++){let par=.2+layer*.22;g.save();g.translate(-cam*par,0);let base=370+layer*63;for(let i=-1;i<25;i++){let x=i*240+layer*85;if(x-cam*par>view+250||x-cam*par < -300)continue;poly([[x,base],[x+80,base-90-layer*17],[x+160,base-30],[x+235,base+65],[x+235,h],[x,h]],[['#15243f','#1a334d','#203d53'],['#103d42','#205355','#2d6a61'],['#302545','#49385c','#624765'],['#1c193d','#30234f','#51305e'],['#10334b','#1b6070','#2e7a80'],['#253452','#4a6485','#6184a0'],['#56384c','#82516a','#ae7783']][level][layer]);g.fillStyle=['#21354c','#27475b','#30576a'][layer];g.fillRect(x+85,base-115,25,125);g.fillRect(x+60,base-117,75,13);g.fillStyle='#88c7d51c';g.fillRect(x+94,base-90,7,65)}g.restore()}// 远中近景独立层：森林有藤蔓萤火，星殿有悬浮晶桥，永夜有钟轮与崩裂的空中城墙
 g.save();g.translate(-cam*.19,0);
 for(let i=-2;i<45;i++){let x=i*410+130,y=465+(i%3)*18;if(x-cam*.19>view+500||x-cam*.19 < -500)continue;
  if(x<cam*.19-300||x>cam*.19+view+300)continue;

  if(level===4){g.strokeStyle='#5ed9eb66';g.lineWidth=4;g.beginPath();g.arc(x,y-110,99,Math.PI,0);g.stroke();
    g.fillStyle='#4ac7ce33';g.fillRect(x-15,y-108,31,140);}
  if(level===5){poly([[x-60,y+30],[x,y-230],[x+74,y+27]],'#9bbbe044');
    g.strokeStyle='#c8f5ff88';g.lineWidth=3;g.beginPath();g.moveTo(x,y-230);g.lineTo(x+74,y+27);g.stroke()}
  if(level===6){g.fillStyle='#82526b88';g.fillRect(x-24,y-205,52,240);
    g.fillStyle='#ffc4a04c';g.fillRect(x-54,y-209,111,15)}
  if(level===0){g.strokeStyle='#477b9d77';g.lineWidth=6;g.beginPath();g.arc(x,y-115,96,Math.PI*1.05,Math.PI*1.95);g.stroke();
    g.fillStyle='#5db3c333';for(let j=0;j<7;j++)g.fillRect(x-100+j*35,y-130-(j%3)*14,8,120);}
  if(level===1){g.fillStyle='#133e47';g.fillRect(x-11,y-245,23,305);for(let j=0;j<5;j++){let ry=y-220+j*25;
    poly([[x-123+j*11,ry],[x,ry-85],[x+123-j*11,ry]],['#206365','#205d5e','#2c7568','#225958','#28635e'][j]);}
    g.strokeStyle='#6bd0ad55';g.lineWidth=3;g.beginPath();g.moveTo(x+70,y-190);g.quadraticCurveTo(x+135,y-70,x+95,y+20);g.stroke();
    g.fillStyle='#a5fff066';for(let j=0;j<6;j++){g.beginPath();g.arc(x-120+j*46,y-80+Math.sin(time*1.7+i+j)*12,2+(j%2),0,7);g.fill();}}
  if(level===2){g.fillStyle='#55377988';poly([[x,y-290],[x+55,y-125],[x+3,y-60],[x-65,y-135]],'#9977de66');
    poly([[x+110,y-140],[x+135,y-70],[x+98,y-20],[x+64,y-75]],'#c4a5ff55');
    g.strokeStyle='#ad92e34d';g.lineWidth=4;g.beginPath();g.moveTo(x-130,y-60);g.lineTo(x-100,y-170);g.lineTo(x-40,y-60);g.stroke();
    g.fillStyle='#ab95dd44';g.fillRect(x-190,y+40,300,8);}
  if(level===3){g.fillStyle='#352c59';g.fillRect(x-40,y-218,90,250);g.fillStyle='#201c40';g.fillRect(x-13,y-255,38,60);
    g.strokeStyle='#ac9bd777';g.lineWidth=9;g.beginPath();g.arc(x+85,y-160,75,0,7);g.stroke();
    for(let j=0;j<8;j++){let a=j*Math.PI/4;g.fillStyle='#8b80b477';g.fillRect(x+85+Math.cos(a)*77-5,y-160+Math.sin(a)*77-5,11,11);}
    g.strokeStyle='#d7b5ff44';g.lineWidth=2;g.beginPath();g.arc(x+85,y-160,38,0,7);g.stroke();}
 }
 g.restore();
 // 每章不同的景观：古城拱门、森林巨树、星核水晶、永夜星庭的悬空神殿
 g.save();g.translate(-cam*.33,0);
 for(let i=-2;i<30;i++){
   let x=i*330+55, y=380+(i%3)*24;
   if(x<cam*.33-400||x>cam*.33+view+400)continue;
   if(level===0){g.fillStyle='#182e49';g.fillRect(x,y-105,24,200);g.fillRect(x+115,y-105,24,200);g.fillRect(x-10,y-117,165,16);g.strokeStyle='#86d5ea44';g.lineWidth=4;g.beginPath();g.arc(x+69,y-106,60,Math.PI,0);g.stroke();}
   if(level===1){g.fillStyle='#0b3339';g.fillRect(x+55,y-170,30,250);g.fillStyle='#1a6b68aa';for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+68,y-170-j*25,95-j*13,42,0,0,7);g.fill()}g.fillStyle='#c0ffe633';for(let j=0;j<7;j++){g.beginPath();g.arc(x+(j*41)%160,y-110-(j*23)%120,2+j%3,0,7);g.fill()}}
   if(level===2){g.fillStyle='#31264e';g.fillRect(x+20,y-155,110,210);g.fillStyle='#8565c366';poly([[x+75,y-215],[x+128,y-130],[x+75,y-65],[x+20,y-130]],'#a887e555');g.strokeStyle='#e9b9ff55';g.strokeRect(x+30,y-140,90,110);}

   if(level===4){ // 潮汐镜海：倒影、潮汐拱门与漂浮珊瑚
     g.fillStyle='#0b4c66';g.fillRect(x+10,y-154,21,190);g.fillRect(x+137,y-154,21,190);
     g.strokeStyle='#7bd9e18a';g.lineWidth=7;g.beginPath();g.arc(x+83,y-153,75,Math.PI,0);g.stroke();
     for(let j=0;j<4;j++){g.strokeStyle='#9af9fa44';g.lineWidth=2;
       g.beginPath();g.ellipse(x+72,y+55+j*16,118+j*13,8,0,0,7);g.stroke()}
   }
   if(level===5){ // 霜星穹顶：透明冰棱、交错的冰桥与雪花
     for(let j=0;j<5;j++){const px=x+j*42-28,hh=90+(j%3)*37;
       poly([[px,y+42],[px-15,y-hh],[px+15,y-hh+19],[px+29,y+42]],j%2?'#a1c7e944':'#d4edfa55');
       g.strokeStyle='#dbfbff66';g.lineWidth=2;g.beginPath();g.moveTo(px-15,y-hh);g.lineTo(px,y+42);g.stroke()}
   }
   if(level===6){ // 黎明天阶：云海、古代悬空塔和破晓光束
     g.fillStyle='#503d65';g.fillRect(x+32,y-183,96,213);
     g.fillStyle='#f1bfa655';g.fillRect(x+12,y-193,136,16);
     poly([[x+22,y-195],[x+78,y-245],[x+138,y-195]],'#f7c6ad66');
     g.strokeStyle='#ffe3c388';g.lineWidth=4;g.beginPath();g.arc(x+80,y-128,35,Math.PI,0);g.stroke();
     g.fillStyle='#ffc99c22';g.fillRect(x+80,y-240,8,290);
   }
   if(level===3){let section=Math.floor((x+150)/1750)%4;
     g.fillStyle=section===0?'#302c63':section===1?'#343454':section===2?'#46305e':'#39345c';
     g.fillRect(x+10,y-125,125,140);g.fillStyle='#9285d655';g.fillRect(x,y-136,145,13);
     g.fillStyle='#171632';g.fillRect(x+38,y-80,70,95);g.strokeStyle='#c6a8ff66';g.lineWidth=3;g.beginPath();g.arc(x+73,y-80,35,Math.PI,0);g.stroke();
     for(let j=0;j<4;j++){g.fillStyle='#e6c6ff66';g.fillRect(x+14+j*36,y-150,6,14)}
     if(i%3===0){g.fillStyle='#ad8dfd33';g.beginPath();g.ellipse(x+75,y+70,125,12,0,0,7);g.fill()}
   }
 }
 g.restore();
 } // End classic backgrounds: moonlit ruins render their own parallax layers.
 if(level===1){g.save();g.translate(-cam,-camY);forestDrawArchitecture447();drawForestEntrance18();if(typeof drawSurfaceForestWaterfall67==='function')drawSurfaceForestWaterfall67();g.restore()}if(level===3){g.save();g.translate(-cam,-camY);windBackdrop23();g.restore();if(wind23.inRoom==null)drawShaftShade(view,h,960,'#2a201d70')}if(level===4&&typeof mirrorBackdrop55==='function'){g.save();g.translate(-cam,-camY);mirrorBackdrop55(view,h);g.restore()}
 g.save();g.translate(-cam,-camY);for(const b of platforms){if(b.gone||b.x+b.w<cam-50||b.x>cam+view+50||((level<=1||level===3||level===4)&&(b.y+b.h<camY-180||b.y>camY+H/scale+100)))continue;if(level===0){moonDrawStone(b);continue}if(level===1){forestDrawPlatform(b);continue}if(level===3){windDrawPlatform23(b);continue}if(level===4&&typeof mirrorDrawPlatform55==='function'){mirrorDrawPlatform55(b);continue}g.fillStyle=b.moving?'#26405e':b.crumble?'#504467':'#152f40';g.fillRect(b.x,b.y,b.w,b.h);g.fillStyle=b.crumble?'#bd9cd4':'#355b66';g.fillRect(b.x,b.y,b.w,9);g.fillStyle='#8de9d0';g.fillRect(b.x,b.y,b.w,3);for(let i=b.x+15;i<b.x+b.w-10;i+=36){g.fillStyle='#a1ffe933';g.fillRect(i,b.y+13,20,2);g.fillStyle='#071b2b55';g.fillRect(i+8,b.y+22,2,12)}for(let i=b.x+20;i<b.x+b.w-20;i+=75){let y=b.y-4;g.strokeStyle='#5ec6b266';g.lineWidth=2;g.beginPath();g.moveTo(i,y);g.quadraticCurveTo(i-8,y-17,i-14,y-17);g.moveTo(i,y);g.quadraticCurveTo(i+10,y-24,i+18,y-24);g.stroke()}}for(const s of saws){if(s.x<cam-45||s.x>cam+view+45)continue;g.save();g.translate(s.x,s.y);g.rotate(time*4.7);
 g.shadowBlur=15;g.shadowColor='#ffb2e2';g.fillStyle='#d7c1db';
 for(let j=0;j<10;j++){g.rotate(Math.PI/5);poly([[-6,-12],[0,-s.r-9],[6,-12]],'#f1bded');}
 g.beginPath();g.arc(0,0,s.r-3,0,7);g.fill();g.fillStyle='#40526f';g.beginPath();g.arc(0,0,5,0,7);g.fill();g.restore();}
 for(const l of lasers){if(l.x<cam-40||l.x>cam+view+40)continue;
 g.fillStyle='#524c7f';g.fillRect(l.x-18,l.y+l.h-18,36,18);
 if(l.warning||l.firing){g.fillStyle=l.warning?'#ffe7a9':'#ff75ae';g.globalAlpha=l.warning?.28+Math.sin(time*22)*.16:.7;
 g.shadowBlur=l.firing?27:5;g.shadowColor='#ff78bc';g.fillRect(l.x-(l.firing?10:2),l.y,l.firing?20:4,l.h);
 g.globalAlpha=1;g.shadowBlur=0;}}
 for(const m of meteorites){if(m.stage===0||m.x<cam-30||m.x>cam+view+30)continue;
 g.fillStyle=m.stage===1?'#d1abed':'#77649a';g.shadowBlur=10;g.shadowColor='#f3c4ff';
 poly([[m.x,m.y-m.r],[m.x+m.r,m.y-5],[m.x+10,m.y+m.r],[m.x-10,m.y+m.r],[m.x-m.r,m.y-5]],g.fillStyle);g.shadowBlur=0;}
 for(const s of spikes){if(s.x+s.w<cam-25||s.x>cam+view+25)continue;
  const dark=level===1?'#183f3d':level===0?'#23395d':'#332b47',light=level===1?'#70c9ad':level===0?'#8ec8f2':'#ab9cd6',tip=level===1?'#ffe5e0':level===0?'#ffd8df':'#ffe2ec';
  const bed=level===1?'#0d2224':level===0?'#111c30':'#1d172b',rim=level===1?'#4e8e7b':level===0?'#6a83a6':'#7f70a6';
  g.fillStyle='rgba(0,0,0,.42)';g.fillRect(s.x-5,s.y+22,s.w+10,4);
  poly([[s.x-6,s.y+24],[s.x-3,s.y+16],[s.x+s.w+3,s.y+16],[s.x+s.w+6,s.y+24]],bed);
  g.fillStyle=rim;g.fillRect(s.x-3,s.y+16,s.w+6,2);
  g.fillStyle='#080e1a';g.fillRect(s.x-1,s.y+18,s.w+2,4);
  for(let i=s.x;i<s.x+s.w;i+=18){const w=Math.min(18,s.x+s.w-i);if(w<10)continue;const m=i+w/2,top=s.y-1;
   poly([[i+1,s.y+20],[m,top],[m,s.y+20]],dark);
   poly([[m,s.y+20],[m,top],[i+w-1,s.y+20]],light);
   poly([[m-2.2,s.y+6],[m,top],[m+2.2,s.y+6]],tip);
   g.strokeStyle='rgba(10,16,28,.75)';g.lineWidth=1;g.beginPath();g.moveTo(i+1,s.y+20);g.lineTo(m,top);g.lineTo(i+w-1,s.y+20);g.stroke()}}for(let i=0;i<(level===0||level===1||level===3||level===4?0:30);i++){let x=i*167+65;if(x<cam-20||x>cam+view+20)continue;let y=GROUND-14;g.fillStyle='#6cf4dc55';g.beginPath();g.ellipse(x,y,17,5,0,0,7);g.fill();g.strokeStyle='#9dfbe8';g.lineWidth=2;for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+j*8,y-15,x+j*9,y-20-Math.sin(time*2+i)*4);g.stroke();g.fillStyle='#b3fff0';g.beginPath();g.arc(x+j*9,y-20-Math.sin(time*2+i)*4,3,0,7);g.fill()}}if(level===0){moonDrawLamps();moonDrawExploration();moonBossDraw451();}if(level===1){forestDrawWorld();emberWorld23()}if(level===3)windWorld23();if(level===4&&typeof mirrorWorld55==='function')mirrorWorld55(view,h);for(const s of collect){if(s.got)continue;const sx=s.mx??s.x,sy=s.my??(s.y+Math.sin(time*3+s.x*.04)*5.5);if(sx<cam-45||sx>cam+view+45)continue;if(s.mTrail&&s.mTrail.length>1){g.save();g.lineCap='round';for(let ti=0;ti<s.mTrail.length-1;ti++){g.strokeStyle='rgba(255,232,162,'+(0.55*(1-ti/s.mTrail.length)).toFixed(2)+')';g.lineWidth=3.6*(1-ti/s.mTrail.length);g.beginPath();g.moveTo(s.mTrail[ti][0],s.mTrail[ti][1]);g.lineTo(s.mTrail[ti+1][0],s.mTrail[ti+1][1]);g.stroke();}g.restore();}g.save();const pulse=1+.08*Math.sin(time*4.2+s.x*.05),tw=Math.sin(time*2.6+s.x)*.16;if(typeof sc22GlowGold!=='undefined'){g.globalCompositeOperation='lighter';g.globalAlpha=.46+.14*Math.sin(time*3.8+s.x);g.drawImage(sc22GlowGold,sx-22*pulse,sy-22*pulse,44*pulse,44*pulse);g.globalCompositeOperation='source-over';g.globalAlpha=1;}g.translate(sx,sy);g.rotate(tw);const sg=g.createLinearGradient(0,-12,0,12);sg.addColorStop(0,'#fff9e6');sg.addColorStop(.48,'#ffe08e');sg.addColorStop(1,'#e2a84b');g.fillStyle=sg;g.beginPath();g.moveTo(0,-12.5*pulse);g.quadraticCurveTo(2.4,-2.6,10.5*pulse,0);g.quadraticCurveTo(2.4,2.6,0,12.5*pulse);g.quadraticCurveTo(-2.4,2.6,-10.5*pulse,0);g.quadraticCurveTo(-2.4,-2.6,0,-12.5*pulse);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.88)';g.beginPath();g.moveTo(0,-6.5);g.lineTo(3.4,0);g.lineTo(0,6.5);g.lineTo(-3.4,0);g.closePath();g.fill();g.strokeStyle='rgba(255,244,205,.65)';g.lineWidth=1;g.beginPath();g.moveTo(-5.5,-5.5);g.lineTo(5.5,5.5);g.moveTo(5.5,-5.5);g.lineTo(-5.5,5.5);g.stroke();g.restore();}mobs22Draw(view);
if(level===0)tombDraw73();
for(const e of enemies){if(!e.alive||e.tomb73||e.x<cam-70||e.x>cam+view+70)continue;let y=e.y+(e.type==='bat'?0:Math.sin(time*4+e.x*.01)*4);
if(e.type==='wisp'){drawChibiWisp75(e,y);continue;}
if(e.warn>0&&e.type!=='charger'&&e.type!=='knight'){g.save();g.globalAlpha=.38+.32*Math.sin(time*25)**2;
 g.strokeStyle='#ffe1a5';g.lineWidth=3;g.beginPath();g.arc(e.x,y+8,29,0,7);g.stroke();g.restore();}
if(e.type==='charger'){drawChibiCharger75(e,y);continue;}
if(e.type==='knight'){drawChibiKnight75(e,y);continue;}
if(e.type==='beetle59'){if(e.y>camY-50&&e.y<camY+h+50)ea59Beetle(e);continue}
if(e.type==='spearShade62'){if(e.y>camY-90&&e.y<camY+h+90&&typeof drawSpearShade62==='function')drawSpearShade62(e);continue}
if(e.spore21){srSporeFlowerDraw21(e,y);continue}if(e.type==='turret'){drawChibiTurret75(e,y);continue;}
if(e.type==='crawler'){drawChibiCrawler62(e,y);continue;}
if(level===1&&e.type==='bat'){
 if(ea59Visible(e.x,y,62))forestMoth61(e,y);
 continue;
}
if(e.type==='bat'){drawChibiBat75(e,y);continue}
if(e.type==='archer'){drawChibiArcher62(e,y);continue;}
drawChibiSlime62(e,y)}for(const s of shots){if(s.x<cam-30||s.x>cam+view+30)continue;
 if(s.empowered62==='prism'){
  if(s.trail88&&s.trail88.length){
   g.save();g.globalCompositeOperation='lighter';
   g.strokeStyle='rgba(196,246,255,.55)';g.lineWidth=3.2;g.beginPath();
   g.moveTo(s.trail88[0].x,s.trail88[0].y);
   for(let ti=1;ti<s.trail88.length;ti++)g.lineTo(s.trail88[ti].x,s.trail88[ti].y);
   g.lineTo(s.x,s.y);g.stroke();
   g.strokeStyle='rgba(255,238,184,.72)';g.lineWidth=1.3;g.stroke();
   g.restore();
  }
  g.save();g.translate(s.x,s.y);g.rotate(Math.atan2(s.vy||0,s.vx||1));
  g.globalCompositeOperation='lighter';
  const prg=g.createRadialGradient(0,0,1,0,0,s.r*3.6);
  prg.addColorStop(0,'rgba(255,255,255,.95)');prg.addColorStop(.45,'rgba(174,242,255,.52)');prg.addColorStop(1,'rgba(174,242,255,0)');
  g.fillStyle=prg;g.beginPath();g.arc(0,0,s.r*3.6,0,7);g.fill();
  g.fillStyle='#ffffff';
  g.beginPath();g.moveTo(s.r*1.6,0);g.lineTo(0,-s.r*.95);g.lineTo(-s.r*1.2,0);g.lineTo(0,s.r*.95);g.closePath();g.fill();
  g.strokeStyle='#ffeaa8';g.lineWidth=1.6;g.stroke();
  g.restore();
  drawShotTrail19(s,'#b8f4ff',32);
 }else if(s.empowered62){
  const isEmber=s.empowered62==='ember';
  const col=s.empowered62==='fan'?'#c8e2ff':isEmber?'#ffbe6b':'#b6ffda';
  const trail=s.empowered62==='fan'?'#8ec5ff':isEmber?'#ff8642':'#76f2bd';
  g.save();g.globalCompositeOperation='lighter';
  const rg=g.createRadialGradient(s.x,s.y,1,s.x,s.y,s.r*3.4);
  rg.addColorStop(0,'rgba(255,255,255,.92)');rg.addColorStop(.45,s.empowered62==='fan'?'rgba(155,208,255,.45)':isEmber?'rgba(255,148,66,.58)':'rgba(130,255,205,.45)');rg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=rg;g.beginPath();g.arc(s.x,s.y,s.r*3.4,0,7);g.fill();g.restore();
  g.fillStyle=isEmber?'#fff2c4':'#fff';g.beginPath();g.arc(s.x,s.y,s.r*.85,0,7);g.fill();
  g.strokeStyle=col;g.lineWidth=isEmber?2.2:1.8;g.beginPath();g.arc(s.x,s.y,s.r*1.35,0,7);g.stroke();
  drawShotTrail19(s,trail,isEmber?34:28);
 }else{
  g.fillStyle='#d9fbff';g.beginPath();g.arc(s.x,s.y,s.r,0,Math.PI*2);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(s.x-1,s.y-1,s.r*.48,0,Math.PI*2);g.fill();
  drawShotTrail19(s,'#7cddff',14);
 }}
for(const pad of bouncePads){if(pad.x+pad.w<cam-30||pad.x>cam+view+30)continue;if(level===1&&pad.mush21){
 const t=pad.pulse/.34,sq=t*Math.sin(t*7.85)*.38;
 if(CH2_ART.mush.decoded60&&ea59Visible(pad.x,pad.y,70)){
  g.save();g.translate(pad.x+pad.w/2,pad.y+3);g.scale(1+sq,1-sq);
  ea59Glow(0,-24,48+5*Math.sin(time*2.3)+t*10,'rgba(255,152,210,.43)');
  g.drawImage(CH2_ART.mush,-25,-50,50,50);g.restore();
 }
 continue;
}
 g.save();g.shadowColor='#70ffce';g.shadowBlur=pad.pulse>0?21:8;
 g.fillStyle=pad.pulse>0?'#b3ffdf':'#5bcdb2';g.beginPath();
 g.ellipse(pad.x+pad.w/2,pad.y+7,31,8+pad.pulse*16,0,0,7);g.fill();g.restore();
 g.fillStyle='#d9ffec';g.font='bold 15px system-ui';g.fillText('↑',pad.x+23,pad.y-14);
}
for(const z of windZones){if(z.x+z.w<cam-30||z.x>cam+view+30)continue;if(z.spore21){if(z.y+z.h>camY-30&&z.y<camY+h+30)srSporeDraw21(z);continue}
 g.save();g.fillStyle='#9bdcfb15';g.fillRect(z.x,z.y,z.w,z.h);
 g.strokeStyle='#7beaff69';g.lineWidth=3;g.setLineDash([6,10]);
 g.strokeRect(z.x,z.y,z.w,z.h);g.setLineDash([]);
 g.font='bold 28px system-ui';g.fillStyle='#bff5ff91';
 for(let j=0;j<4;j++)g.fillText('↑',z.x+z.w/2-10,z.y+54+j*76-(time*34)%70);
 g.restore();
}
for(const mark of bossMarks){if(mark.x<cam-40||mark.x>cam+view+40)continue;
 g.save();g.globalAlpha=.4+.5*Math.sin(time*17)**2;g.strokeStyle='#d6f7ff';
 g.lineWidth=4;g.beginPath();g.moveTo(mark.x,GROUND-22);g.lineTo(mark.x,230);
 g.stroke();g.fillStyle='#a8dbff';g.fillRect(mark.x-17,GROUND-13,34,7);g.restore();
}
for(const s of enemyShots){if(s.x<cam-30||s.x>cam+view+30)continue;drawShotTrail19(s,s.col||'#ffa4d4',18);g.shadowColor=s.col||'#ffa4d4';g.shadowBlur=13;g.fillStyle=s.col||'#ffa4d4';g.beginPath();g.arc(s.x,s.y,s.r,0,Math.PI*2);g.fill();g.shadowBlur=0}
if(boss&&boss.alive&&boss.x>cam-150&&boss.x<cam+view+150){
 const b=boss,colors=['#8bcfff','#8df4bb','#dbb4ff','#b7a5ff','#79ece1','#c5f0ff','#ffd2a0'];
 const aura=colors[level];
 g.save();g.translate(b.x,b.y+47);
 g.shadowColor=aura;g.shadowBlur=18;
 g.fillStyle=b.flash?'#fff':aura;
 if(level===0){ // 月庭守门者：古代月轮、浮石长袍、双臂月刃
  g.save();g.rotate(Math.sin(time*.9)*.07);
  g.globalAlpha=b.state451==='tell'?.85:.28;g.strokeStyle='#8edfff';g.lineWidth=4;g.beginPath();g.arc(0,-8,52,0,Math.PI*.55);g.stroke();g.beginPath();g.arc(0,-8,52,Math.PI,Math.PI*1.55);g.stroke();
  g.strokeStyle='#b8edff';g.lineWidth=3;g.beginPath();g.arc(0,-8,67,time*.18,time*.18+Math.PI*1.64);g.stroke();
  for(let j=0;j<8;j++){const a=time*.36+j*Math.PI/4;
    g.fillStyle=j%2?'#d7faff':'#72c9fd';g.beginPath();g.moveTo(Math.cos(a)*55,Math.sin(a)*55-8);
    g.lineTo(Math.cos(a-.1)*75,Math.sin(a-.1)*75-8);
    g.lineTo(Math.cos(a+.1)*75,Math.sin(a+.1)*75-8);g.fill()}
  g.globalAlpha=1;g.fillStyle=b.flash?'#fff':'#3d5b8e';
  poly([[-32,46],[-38,-14],[-20,-39],[-5,-52],[26,-38],[39,-13],[35,50],[10,31],[-12,40]],g.fillStyle);
  g.fillStyle='#bbf6ff';g.fillRect(-24,-24,48,9);g.fillStyle='#e3faff';
  poly([[-21,-40],[-14,-67],[0,-56],[14,-67],[22,-39],[0,-47]],'#d1f5ff');
  g.fillStyle='#081e3a';g.fillRect(-15,-18,11,5);g.fillRect(5,-18,11,5);
  g.fillStyle='#b8ecff';g.fillRect(-4,5,8,29);
  g.restore();
 }else if(level===1){forestDrawBoss448(b);
 }else if(level===2){ // Star core: rotating layered hexagonal crystal.
  g.rotate(time*.38);g.beginPath();for(let j=0;j<6;j++){
   const a=j*Math.PI/3;const x=Math.cos(a)*48,y=Math.sin(a)*48;
   if(j===0)g.moveTo(x,y);else g.lineTo(x,y)}g.closePath();g.fill();
  g.rotate(-time*.73);g.fillStyle='#7653b1';g.fillRect(-24,-24,48,48);
  g.fillStyle='#f5ecff';g.fillRect(-9,-9,18,18);
 }else if(level===3){ // Night crown: floating masked wraith with spikes.
  g.beginPath();g.moveTo(-38,29);g.lineTo(-25,-26);g.lineTo(0,-49);g.lineTo(27,-25);
  g.lineTo(37,28);g.quadraticCurveTo(0,11,-38,29);g.fill();
  poly([[-32,-27],[-21,-60],[-8,-42],[0,-68],[11,-42],[30,-61],[30,-27]],'#efbdff');
 }else if(level===4){ // Tide watcher: floating ring with a glowing pupil.
  g.strokeStyle='#7effee';g.lineWidth=15;g.beginPath();g.arc(0,0,43,0,7);g.stroke();
  g.fillStyle='#1c6877';g.beginPath();g.ellipse(0,0,25,32,0,0,7);g.fill();
  g.fillStyle='#b3fff7';g.beginPath();g.arc(Math.sin(time)*8,0,14,0,7);g.fill();
  g.strokeStyle='#b1f7fa';g.lineWidth=4;g.beginPath();g.arc(0,0,59,.2,2.8);g.stroke();
 }else if(level===5){ // Frost gate: sharp crystal giant.
  poly([[-31,32],[-38,-24],[-14,-13],[0,-66],[16,-14],[35,-30],[29,34]],'#bff3ff');
  poly([[-36,-7],[-62,-28],[-48,31]],'#8fcfef');
  poly([[36,-7],[62,-28],[48,31]],'#8fcfef');
  g.fillStyle='#5a9bbf';g.fillRect(-10,-2,20,27);
 }else{ // Dawn: radiant sun disk with eight moving rays.
  for(let j=0;j<8;j++){const a=time*.37+j*Math.PI/4;
   poly([[Math.cos(a)*41,Math.sin(a)*41],
     [Math.cos(a-.15)*65,Math.sin(a-.15)*65],
     [Math.cos(a+.15)*65,Math.sin(a+.15)*65]],'#ffd3a5');}
  g.beginPath();g.arc(0,0,39,0,7);g.fill();
  g.fillStyle='#a95863';g.beginPath();g.arc(0,0,23,0,7);g.fill();
 }
 g.shadowBlur=0;g.fillStyle='#19364b';
 if(level!==2&&level!==1){g.fillRect(-18,-7,11,6);g.fillRect(8,-7,11,6)}
 g.restore();
 if(b.windup>0){g.save();g.strokeStyle='#ffe3a0';g.lineWidth=3;
  g.globalAlpha=.45+.45*Math.sin(time*20)**2;
  g.beginPath();g.arc(b.x,b.y+45,72+(1-b.windup/.58)*12,0,7);g.stroke();g.restore();}
 if(level!==1){
  g.fillStyle='#12233c';g.fillRect(b.x-54,b.y-66,108,9);
  g.fillStyle=aura;g.fillRect(b.x-53,b.y-65,106*b.hp/b.maxHp,7);
  g.save();g.textAlign='center';g.font='bold 16px system-ui';g.shadowColor='#21364a';g.shadowBlur=7;
  g.fillStyle='#f3faff';g.fillText(bossNames[level],b.x,b.y-83);g.restore();
 }
}
if(level!==1&&level!==3&&level!==4){if(checkpoint&&level!==0){g.shadowColor='#83e8ff';g.shadowBlur=22;g.fillStyle='#c6f7ff';g.fillRect(checkpoint-43,GROUND-90,7,90);g.beginPath();g.arc(checkpoint-40,GROUND-96,13,0,7);g.fill();g.shadowBlur=0}g.shadowColor='#a9edff';g.shadowBlur=28;g.strokeStyle='#a9edff';g.lineWidth=5;g.beginPath();g.ellipse(WORLD-100,GROUND-65,34,62,0,0,7);g.stroke();g.shadowBlur=0;g.fillStyle='#a8efff18';g.beginPath();g.ellipse(WORLD-100,GROUND-65,30,58,0,0,7);g.fill();}const p=player;
drawChapterReward18();
hero28Draw(p);
if(level===3&&typeof windCableFront80==='function')windCableFront80();
hero28Slash(p);
if(typeof drawWorldBubbles81==='function')drawWorldBubbles81(view,h);
for(const r of hitRings){g.save();g.globalAlpha=Math.max(0,r.life/r.max)*.9;g.strokeStyle=r.color;g.lineWidth=1.2+3.2*(r.life/r.max);g.shadowColor=r.color;g.shadowBlur=13;g.beginPath();g.arc(r.x,r.y,r.r,0,Math.PI*2);g.stroke();g.restore()}for(const a of particles){g.globalAlpha=Math.min(1,a.life*2);g.fillStyle=a.color;g.fillRect(a.x,a.y,a.r,a.r)}g.globalAlpha=1;
if(combatTexts.length){g.save();g.textAlign='center';g.font='bold 19px system-ui';g.lineWidth=3;g.strokeStyle='#10213f';for(const t of combatTexts){if(level===1&&(t.y-camY)*scale<forestHudBottom60)continue;g.globalAlpha=Math.min(1,t.life*2);g.strokeText(t.text,t.x,t.y);g.fillStyle=t.strong?'#b6faff':'#ffe3ac';g.fillText(t.text,t.x,t.y)}g.restore()}
g.restore();if(level===1){sc22ForestFront(view,h);if(typeof forestDrawBossHud64==='function')forestDrawBossHud64(view,h);emberHud23(view,h)}if(level===0)moonFront23(view,h);if(level===3)windFront23(view,h);if(level===4&&typeof mirrorFront55==='function')mirrorFront55(view,h);if(shake){g.fillStyle=`rgba(255,255,255,${shake*.003})`;g.fillRect(0,0,view,h)}if(level===0){
 // Subtle blurred foreground branch silhouettes reinforce painted environmental depth.
 g.save();g.globalAlpha=.25;g.translate(-(cam*.63)%425,0);
 for(let i=-1;i<Math.ceil(view/425)+2;i++){
  const x=i*425+15;
  g.fillStyle='#06152d';g.beginPath();g.ellipse(x,755,130,64,0,0,7);g.fill();
  for(let j=0;j<5;j++){
   const px=x-68+j*33,height=42+(j*23+i*13+1000)%33;
   g.beginPath();g.ellipse(px,715-height*.15,19,height,.17*(j%3-1),0,7);g.fill();
  }
 }g.restore();
 moonDrawDeath(view,h);
}g.restore()}let fpsEnabled=false,fpsCount=0,fpsTime=0,fpsNow=60;stats.addEventListener('click',()=>{fpsEnabled=!fpsEnabled});stats.style.pointerEvents='auto';function frame(t){let dt=Math.max(0,Math.min(.033,(t-last)/1000||.016));const elapsed=Math.max(0,(t-last)||16);last=t;fpsCount++;fpsTime+=elapsed;if(fpsTime>850){fpsNow=Math.round(fpsCount*1000/fpsTime);fpsCount=0;fpsTime=0;}supplyHud452();if(playing&&!portraitPaused&&!moonJournalOpen&&!forestJournalOpen&&!tutorialOpen455&&!window.stardustSettingsPaused&&!srPaused21&&!srFreeze22){if(devTools?.fly)devTools.flightStep(dt);else{update(dt);srTick21(dt)}if(typeof tickWorldBubbles81==='function')tickWorldBubbles81(dt);if(dlgZoom81>0){dlgZoom81+=(0-dlgZoom81)*Math.min(1,dt*14);if(dlgZoom81<0.0004)dlgZoom81=0}if(level===0&&time>moonIntroUntil)moonChapterTag.style.opacity='0';draw();srOverlay21();if(level===0)tombOverlay73();if(fpsEnabled){g.save();g.font='bold 13px system-ui';g.fillStyle='#c6f8ff';g.fillText('FPS '+fpsNow,18,145);g.restore()}}else{if(mendCast41)endMend41();const aliveUi81=playing&&!portraitPaused&&!window.stardustSettingsPaused&&!srPaused21&&((typeof dialogueActive81!=='undefined'&&dialogueActive81)||(typeof windBoardOpen81!=='undefined'&&windBoardOpen81)||(typeof bellShopOpen80!=='undefined'&&bellShopOpen80)||(typeof mirrorUiOpen88!=='undefined'&&mirrorUiOpen88));if(aliveUi81){time+=dt*.82;for(const a of particles){a.x+=a.vx*dt*.5;a.y+=a.vy*dt*.5;a.life-=dt*.6}particles=particles.filter(a=>a.life>0);if(typeof tickWorldBubbles81==='function')tickWorldBubbles81(dt);const wantZ=(typeof dialogueActive81!=='undefined'&&dialogueActive81)?0.042:0.02;dlgZoom81+=(wantZ-dlgZoom81)*Math.min(1,dt*10);draw();srOverlay21();}else if(window.stardustLayoutEditing449&&playing&&player)draw()}requestAnimationFrame(frame)}requestAnimationFrame(frame);const km={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyK:'jump',KeyL:'dash',KeyJ:'attack',KeyU:'ranged',KeyH:'heal',KeyW:'aimUp',ArrowUp:'aimUp',KeyS:'aimDown',ArrowDown:'aimDown'};

// 轻翅跟随飞行方向摆动，眼睛与身体保持圆润。
function forestMoth61(e,y){
 const phase=time*13+e.x*.016,flap=Math.sin(phase);
 const oval=(x,y,w,h,c,a=0)=>{
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,7);g.fill();
 };
 g.save();g.translate(e.x,y+14+1.4*Math.sin(phase*.5));
 g.scale(Math.sign(e.flyVX||e.vel||e.v||1),1);
 ea59Glow(0,3,40,'rgba(182,255,221,.29)');
 for(let i=0;i<7;i++){
  const t=(time*.72+i/7)%1;
  g.globalAlpha=Math.sin(t*Math.PI)*.78;
  oval(-10-t*36,4+17*t+6*Math.sin(i*23+time*2),1.2,1.2,'#ffe799');
 }
 g.globalAlpha=1;g.lineCap='round';
 for(const d of [-1,1]){
  g.save();g.scale(d,1);g.translate(7,-1);g.rotate(-.46+.52*flap);
  oval(13,0,16,10,'#89e3d9c7');g.strokeStyle='#d5fff4da';g.lineWidth=1.5;g.stroke();
  oval(14,-3,9,4,'#cffff560');oval(22,-2,2.6,2.6,'#ffe697');oval(17,4,1.6,1.6,'#fff7bc');
  g.restore();
  const tip=9+flap;
  g.strokeStyle='#ffdc88';g.lineWidth=1.8;
  g.beginPath();g.moveTo(d*4,-9);g.quadraticCurveTo(d*5,-18,d*tip,-18);g.stroke();
  oval(d*tip,-18,2.2,2.2,'#ffe594');
 }
 oval(0,0,15,14,'#215056');oval(0,0,13.6,12.6,e.flash?'#fff':'#c8f2ea');
 oval(1,-1.6,12.8,10.9,'#fffbed');
 for(const d of [-1,1]){
  oval(d*9+1,3,2.5,1.4,'#ffcfbd');
  oval(d*5.6+1,-1,3.2,4,'#192f40');
  oval(d*5.6,-2.5,1.23,1.23,'#fff');
  oval(d*6,11,3,2.3,'#e2fff5');
 }
 g.restore();
}

// Q版绘本风重塑第1~3章老怪：荧光露珠灵(slime)、苔壳萌虫(crawler)、林灵小射手(archer)
function drawChibiSlime62(e,y){
 const ph=time*5.8+e.x*.04,sq=Math.sin(ph)*.11,dir=Math.sign(e.vel||e.v||1);
 const pal=level===1?['#184a48','#7ee8cb','#d5fff1','#ffcfbd']:level===2?['#5c2c24','#f7b07c','#fff0d4','#ffb3a0']:['#3a2f66','#b9a2f5','#efe6ff','#ffc7d6'];
 g.save();g.translate(e.x,e.y+29);
 g.fillStyle='rgba(7,22,28,.34)';g.beginPath();g.ellipse(0,1,18,4,0,0,7);g.fill();
 g.scale((1+sq)*dir,1-sq);
 if(typeof ea59Glow==='function')ea59Glow(0,-14,32,level===1?'rgba(128,255,214,.22)':'rgba(190,170,255,.22)');
 // 水滴果冻体
 g.fillStyle=e.flash>0?'#fff':pal[0];
 g.beginPath();g.moveTo(-18,-3);g.bezierCurveTo(-20,-18,-10,-28,0,-30);g.bezierCurveTo(10,-28,20,-18,18,-3);g.quadraticCurveTo(0,3,-18,-3);g.fill();
 g.fillStyle=e.flash>0?'#fff':pal[1];
 g.beginPath();g.moveTo(-16,-4);g.bezierCurveTo(-18,-17,-9,-26,0,-28);g.bezierCurveTo(9,-26,18,-17,16,-4);g.quadraticCurveTo(0,1,-16,-4);g.fill();
 // 顶部晶莹高光 + 小星珠芽
 g.fillStyle=pal[2];g.globalAlpha=.72;g.beginPath();g.ellipse(-5,-19,6,3.5,-.42,0,7);g.fill();g.globalAlpha=1;
 g.strokeStyle=pal[2];g.lineWidth=1.8;g.beginPath();g.moveTo(0,-28);g.quadraticCurveTo(3,-35,6,-33);g.stroke();
 g.fillStyle='#fff2b2';g.beginPath();g.arc(6,-33,2.5,0,7);g.fill();
 // 呆萌大眼与桃粉腮红
 g.fillStyle=pal[3];g.beginPath();g.ellipse(-7,-9,2.6,1.5,0,0,7);g.ellipse(10,-9,2.6,1.5,0,0,7);g.fill();
 g.fillStyle='#192a3c';g.beginPath();g.ellipse(-3,-12,2.7,3.6,0,0,7);g.ellipse(6.5,-12,2.7,3.6,0,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(-3.6,-13.4,1.1,0,7);g.arc(5.9,-13.4,1.1,0,7);g.fill();
 // 小果冻脚
 const step=Math.sin(ph*1.4)*2;
 g.fillStyle=pal[0];g.beginPath();g.ellipse(-8+step,-1,4,2.4,0,0,7);g.ellipse(7-step,-1,4,2.4,0,0,7);g.fill();
 g.restore();
}
function drawChibiCrawler62(e,y){
 const ph=time*8.5+e.x*.05,dir=Math.sign(e.vel||e.v||1),inch=Math.sin(ph)*.09;
 const shell=level===2?'#9e6c54':'#2f7a6d',hi=level===2?'#f2ba8c':'#86e6c3',belly='#fff7e4';
 g.save();g.translate(e.x,y+29);
 g.fillStyle='rgba(7,22,28,.36)';g.beginPath();g.ellipse(0,1,20,4,0,0,7);g.fill();
 g.scale((1+inch)*dir,1-inch*.8);
 // 4只小短腿交替迈步
 g.strokeStyle='#15333a';g.lineWidth=2.6;g.lineCap='round';
 for(let i=-1;i<=1;i++){
  const s=Math.sin(ph+i*1.8)*2.5;
  g.beginPath();g.moveTo(i*8,-5);g.lineTo(i*9+s,0);g.stroke();
 }
 // 圆润苔壳身躯与奶油肚
 g.fillStyle=e.flash>0?'#fff':'#15393e';g.beginPath();g.ellipse(-1,-11,20,12,0,0,7);g.fill();
 g.fillStyle=e.flash>0?'#fff':shell;g.beginPath();g.ellipse(-2,-12,18,10.5,0,0,7);g.fill();
 g.fillStyle=e.flash>0?'#fff':hi;g.beginPath();g.ellipse(-5,-16,13,5.5,-.14,0,7);g.fill();
 g.fillStyle=belly;g.beginPath();g.ellipse(10,-9,8.5,7.5,0,0,7);g.fill();
 // 头顶随步伐轻晃的小嫩叶芽
 const leafSway=Math.sin(time*4+e.x*.03)*.22;
 g.save();g.translate(6,-19);g.rotate(leafSway);
 g.strokeStyle='#a8f5c8';g.lineWidth=1.8;g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(2,-7,6,-10);g.stroke();
 g.fillStyle='#9cf5ae';g.beginPath();g.ellipse(8,-10,5.5,2.8,-.35,0,7);g.fill();
 g.restore();
 // 软萌圆眼 + 腮红
 g.fillStyle='#ffcbba';g.beginPath();g.ellipse(15,-6.5,2.4,1.3,0,0,7);g.fill();
 g.fillStyle='#192d3d';g.beginPath();g.ellipse(12,-10,2.5,3.3,0,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(11.3,-11.2,1.05,0,7);g.fill();
 g.restore();
}
function drawChibiArcher62(e,y){
 const dir=(typeof player!=='undefined'&&player)?(player.x+14>=e.x?1:-1):Math.sign(e.v||1);
 const drawProg=Math.max(0,Math.min(1,(.55-(e.cool||1))/.55));
 const bob=Math.sin(time*4.5+e.x*.04)*1.6;
 const cloak=level===1?'#2a6e60':level===2?'#754b58':'#42577c';
 const trim=level===1?'#9df5c8':level===2?'#ffd5a3':'#c8dfff';
 g.save();g.translate(e.x,e.y+29+bob);
 g.fillStyle='rgba(7,22,28,.34)';g.beginPath();g.ellipse(0,1-bob,15,3.8,0,0,7);g.fill();
 g.scale(dir,1);
 // 圆滚绘本身体与尖尖叶帽斗篷
 g.fillStyle=e.flash>0?'#fff':'#132f37';
 g.beginPath();g.moveTo(-14,-2);g.quadraticCurveTo(-15,-22,0,-28);g.quadraticCurveTo(15,-22,13,-2);g.closePath();g.fill();
 g.fillStyle=e.flash>0?'#fff':cloak;
 g.beginPath();g.moveTo(-12,-3);g.quadraticCurveTo(-13,-20,0,-26);g.quadraticCurveTo(13,-20,11,-3);g.closePath();g.fill();
 // 尖叶小帽梢
 g.fillStyle=e.flash>0?'#fff':trim;
 g.beginPath();g.moveTo(-6,-23);g.quadraticCurveTo(-13,-34,-18,-31);g.quadraticCurveTo(-10,-25,-2,-25);g.fill();
 // 奶油小脸 + 大眼腮红
 g.fillStyle='#fff8e8';g.beginPath();g.ellipse(2,-14,9,7.5,0,0,7);g.fill();
 g.fillStyle='#ffc6b8';g.beginPath();g.ellipse(8,-11,2.2,1.3,0,0,7);g.fill();
 g.fillStyle='#192d3e';g.beginPath();g.ellipse(5,-14,2.4,3.2,0,0,7);g.ellipse(-1.5,-14,2.1,2.9,0,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(4.4,-15.2,1,0,7);g.arc(-2,-15.1,.9,0,7);g.fill();
 // 发光弯星弓（拉弓蓄力时亮起暖金光点提示！）
 g.strokeStyle=drawProg>.15?'#ffe699':'#d8f7e6';g.lineWidth=2.3;g.lineCap='round';
 g.beginPath();g.arc(11,-13,12,-1.15,1.15);g.stroke();
 const pull=drawProg*6;
 g.strokeStyle='rgba(255,244,195,.75)';g.lineWidth=1.2;
 g.beginPath();g.moveTo(15,-23);g.lineTo(14-pull,-13);g.lineTo(15,-3);g.stroke();
 if(drawProg>.15){
  if(typeof ea59Glow==='function')ea59Glow(19-pull*.3,-13,16+drawProg*12,'rgba(255,228,130,'+(0.28+drawProg*.5)+')');
  g.strokeStyle='#fff4b8';g.lineWidth=2;
  g.beginPath();g.moveTo(13-pull,-13);g.lineTo(24-pull*.2,-13);g.stroke();
 }
 g.restore();
}

// v5.13.1 预览75：Q版绘本风补全旧几何怪（浮灵 wisp / 冲锋甲灵 charger / 月卫小骑士 knight / 守望晶塔 turret / 星翼月蝠 bat，零滤镜、贴地影）
function drawChibiWisp75(e,y){
 const ph=time*4.8+e.x*.03,dir=Math.sign(e.vel||e.v||1),aimWarn=(e.cool||2)<.62;
 const yy=y+8+Math.sin(ph)*3;
 g.save();g.translate(e.x,yy);
 // 柔光底晕（径向渐变替代 shadowBlur，保持 60fps）
 const halo=g.createRadialGradient(0,-2,4,0,-2,38);
 halo.addColorStop(0,aimWarn?'rgba(255,238,168,.55)':'rgba(155,244,255,.46)');
 halo.addColorStop(.55,'rgba(116,204,248,.18)');
 halo.addColorStop(1,'rgba(90,170,235,0)');
 g.fillStyle=halo;g.beginPath();g.arc(0,-2,38,0,7);g.fill();
 // 飘摆月尾星尘
 for(let i=0;i<3;i++){
  const ox=-dir*(4+i*5)+Math.sin(ph*1.4+i)*3,oy=15+i*6;
  g.globalAlpha=.72-i*.2;
  g.fillStyle=i===0?'#dffcff':'#93e4ff';
  g.beginPath();g.arc(ox,oy,4.2-i*1.1,0,7);g.fill();
 }
 g.globalAlpha=1;
 // 顶部细金月环
 g.strokeStyle=aimWarn?'#ffe89a':'rgba(218,246,255,.82)';g.lineWidth=1.5;
 g.beginPath();g.ellipse(0,-22,10,3.2,Math.sin(ph*.6)*.12,0,7);g.stroke();
 g.scale(dir,1);
 // 左右小月翅耳鳍
 const fl=Math.sin(ph*2.2)*.22;
 for(const d of [-1,1]){
  g.save();g.translate(d*12,-5);g.rotate(d*(.35+fl));
  g.fillStyle='rgba(196,248,255,.72)';
  g.beginPath();g.ellipse(d*4,0,6.5,3.2,0,0,7);g.fill();
  g.restore();
 }
 // 水滴形月灯灵体（双层柔渐变）
 const body=g.createLinearGradient(0,-19,0,18);
 body.addColorStop(0,e.flash>0?'#fff':'#f3fdff');
 body.addColorStop(.52,e.flash>0?'#fff':'#9be8fa');
 body.addColorStop(1,e.flash>0?'#fff':'#5b9ad6');
 g.fillStyle='#1f466e';
 g.beginPath();g.moveTo(0,-20);g.bezierCurveTo(16,-15,17,5,0,19);g.bezierCurveTo(-17,5,-16,-15,0,-20);g.fill();
 g.fillStyle=body;
 g.beginPath();g.moveTo(0,-18.5);g.bezierCurveTo(14.5,-13.5,15.5,4.5,0,17.2);g.bezierCurveTo(-15.5,4.5,-14.5,-13.5,0,-18.5);g.fill();
 // 额头月牙星纹 + 软萌圆眼腮红
 g.fillStyle=aimWarn?'#fff3b0':'#ffffff';g.globalAlpha=.8;
 g.beginPath();g.ellipse(-4,-10,4.5,2.4,-.45,0,7);g.fill();g.globalAlpha=1;
 g.fillStyle='#ffcad8';g.beginPath();g.ellipse(-5.5,1.5,2.4,1.3,0,0,7);g.ellipse(8.5,1.5,2.4,1.3,0,0,7);g.fill();
 g.fillStyle='#19314d';g.beginPath();g.ellipse(-2,-2,2.5,3.4,0,0,7);g.ellipse(6,-2,2.5,3.4,0,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(-2.6,-3.2,1,0,7);g.arc(5.4,-3.2,1,0,7);g.fill();
 g.restore();
}
function drawChibiCharger75(e,y){
 const ph=time*9.5+e.x*.04,dir=Math.sign(e.vel||e.v||1),warn=e.warn>0;
 const bob=warn?Math.sin(time*48)*1.5:Math.abs(Math.sin(ph))*1.8;
 g.save();g.translate(e.x,e.y+29);
 // 贴地接触影（绝不浮空）
 g.fillStyle='rgba(8,18,34,.42)';g.beginPath();g.ellipse(0,1,22,4.4,0,0,7);g.fill();
 if(warn){
  const wg=g.createRadialGradient(dir*12,-14,4,dir*12,-14,34);
  wg.addColorStop(0,'rgba(255,226,144,.48)');wg.addColorStop(1,'rgba(255,190,110,0)');
  g.fillStyle=wg;g.beginPath();g.arc(dir*12,-14,34,0,7);g.fill();
 }
 g.translate(0,-bob);g.scale(dir,1);
 // 圆润小短腿（疾走摆动）
 const st=Math.sin(ph)*3.2;
 g.fillStyle='#252042';
 g.beginPath();g.ellipse(-10+st,-2,4.6,2.8,0,0,7);g.ellipse(8-st,-2,4.6,2.8,0,0,7);g.fill();
 // 紫绒月甲团子身躯（替换旧“粉红方铅笔”）
 g.fillStyle=e.flash>0?'#fff':'#2b224a';
 g.beginPath();g.moveTo(-20,-4);g.bezierCurveTo(-22,-24,-8,-32,3,-31);g.bezierCurveTo(17,-30,22,-18,20,-4);g.quadraticCurveTo(0,2,-20,-4);g.fill();
 const armor=g.createLinearGradient(0,-30,0,0);
 armor.addColorStop(0,e.flash>0?'#fff':'#d8b4e8');
 armor.addColorStop(.5,e.flash>0?'#fff':'#9772b8');
 armor.addColorStop(1,e.flash>0?'#fff':'#58427a');
 g.fillStyle=armor;
 g.beginPath();g.moveTo(-18,-5);g.bezierCurveTo(-20,-22,-7,-29,3,-28.5);g.bezierCurveTo(15,-28,20,-17,18,-5);g.quadraticCurveTo(0,0,-18,-5);g.fill();
 // 背甲金线脊纹与亮边
 g.strokeStyle=warn?'#ffe8a3':'rgba(255,234,204,.65)';g.lineWidth=1.8;
 g.beginPath();g.arc(-4,-15,12,-2.2,-.5);g.stroke();
 // 奶油绒脸兜帽
 g.fillStyle='#fff6e8';g.beginPath();g.ellipse(8,-12,9.5,8,0,0,7);g.fill();
 // 一对圆润弯月象牙冲锋小角（蓄力时金光发亮）
 g.fillStyle=warn?'#ffe89a':'#fff1d6';g.strokeStyle='#4c3866';g.lineWidth=1.4;
 g.beginPath();g.moveTo(10,-22);g.quadraticCurveTo(22,-31,26,-19);g.quadraticCurveTo(18,-22,12,-17);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(2,-25);g.quadraticCurveTo(10,-36,16,-26);g.quadraticCurveTo(9,-26,5,-21);g.closePath();g.fill();g.stroke();
 // 认真冲锋小眼神 + 粉嫩腮红
 g.fillStyle='#ffbfd0';g.beginPath();g.ellipse(14,-8.5,2.4,1.3,0,0,7);g.fill();
 g.fillStyle='#1d243b';g.beginPath();g.ellipse(11,-12.5,2.5,3.2,0,0,7);g.ellipse(4,-12.5,2.1,2.8,0,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(10.4,-13.7,1,0,7);g.arc(3.5,-13.6,.85,0,7);g.fill();
 // 小眉梢（蓄力时更有冲锋气势）
 g.strokeStyle='#392954';g.lineWidth=1.6;g.lineCap='round';
 g.beginPath();g.moveTo(8,-16.5);g.lineTo(13.5,-15.2);g.stroke();
 g.restore();
}
function drawChibiKnight75(e,y){
 const ph=time*6.5+e.x*.04,dir=Math.sign(e.vel||e.v||1),warn=e.warn>0;
 const bob=Math.abs(Math.sin(ph))*1.6;
 g.save();g.translate(e.x,e.y+29);
 g.fillStyle='rgba(8,18,34,.4)';g.beginPath();g.ellipse(0,1,18,4,0,0,7);g.fill();
 if(warn){
  const wg=g.createRadialGradient(dir*10,-16,4,dir*10,-16,32);
  wg.addColorStop(0,'rgba(190,242,255,.46)');wg.addColorStop(1,'rgba(120,196,255,0)');
  g.fillStyle=wg;g.beginPath();g.arc(dir*10,-16,32,0,7);g.fill();
 }
 g.translate(0,-bob);g.scale(dir,1);
 // 小靴脚
 const st=Math.sin(ph)*2.6;
 g.fillStyle='#1a2b44';g.beginPath();g.ellipse(-6+st,-2,4,2.5,0,0,7);g.ellipse(6-st,-2,4,2.5,0,0,7);g.fill();
 // 蓝银月卫斗篷与圆角头盔
 g.fillStyle=e.flash>0?'#fff':'#1b314d';
 g.beginPath();g.moveTo(-15,-3);g.quadraticCurveTo(-17,-25,0,-31);g.quadraticCurveTo(17,-25,15,-3);g.closePath();g.fill();
 const cloak=g.createLinearGradient(0,-30,0,-2);
 cloak.addColorStop(0,e.flash>0?'#fff':'#a7d4ed');
 cloak.addColorStop(.48,e.flash>0?'#fff':'#5b84ad');
 cloak.addColorStop(1,e.flash>0?'#fff':'#304b72');
 g.fillStyle=cloak;
 g.beginPath();g.moveTo(-13,-4);g.quadraticCurveTo(-15,-23,0,-29);g.quadraticCurveTo(15,-23,13,-4);g.closePath();g.fill();
 // 兜帽额前银月羽冠
 g.fillStyle=warn?'#ffe89e':'#e6f6ff';
 g.beginPath();g.arc(0,-27,5.5,0,7);g.fill();
 g.fillStyle='#3d638e';g.beginPath();g.arc(2.5,-28.5,4.2,0,7);g.fill();
 // 陶瓷小脸与亮眼
 g.fillStyle='#f7fbff';g.beginPath();g.ellipse(3,-15,8.5,6.8,0,0,7);g.fill();
 g.fillStyle='#182a42';g.beginPath();g.ellipse(6,-15,2.3,3,0,0,7);g.ellipse(-0.5,-15,2.1,2.8,0,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(5.4,-16.1,.95,0,7);g.arc(-1,-16,.85,0,7);g.fill();
 // 绘本圆盾与短星枪
 g.fillStyle='#d9eeff';g.strokeStyle='#395a84';g.lineWidth=1.8;
 g.beginPath();g.ellipse(13,-10,5.5,9.5,0,0,7);g.fill();g.stroke();
 g.fillStyle='#ffe5a8';g.beginPath();g.arc(13,-10,2.1,0,7);g.fill();
 g.restore();
}
function drawChibiTurret75(e,y){
 const pulse=.5+.5*Math.sin(time*4.5+e.x*.02),aim=(e.cool||2)<.6;
 g.save();g.translate(e.x,e.y+29);
 g.fillStyle='rgba(8,16,32,.44)';g.beginPath();g.ellipse(0,1,24,4.8,0,0,7);g.fill();
 // 雕花月石基座
 const stone=g.createLinearGradient(-18,-36,18,0);
 stone.addColorStop(0,e.flash>0?'#fff':'#7e79a8');
 stone.addColorStop(.55,e.flash>0?'#fff':'#4d4b78');
 stone.addColorStop(1,e.flash>0?'#fff':'#2a2a4d');
 g.fillStyle='#1d1c38';
 g.beginPath();g.moveTo(-22,0);g.lineTo(-15,-28);g.lineTo(15,-28);g.lineTo(22,0);g.closePath();g.fill();
 g.fillStyle=stone;
 g.beginPath();g.moveTo(-19,-1);g.lineTo(-13,-26);g.lineTo(13,-26);g.lineTo(19,-1);g.closePath();g.fill();
 g.strokeStyle='rgba(210,214,255,.45)';g.lineWidth=1.4;
 g.beginPath();g.moveTo(-12,-14);g.lineTo(12,-14);g.stroke();
 // 悬浮晶核与金月托弧
 const cy=-38+Math.sin(time*3.2+e.x)*2.4;
 const cg=g.createRadialGradient(0,cy,2,0,cy,26);
 cg.addColorStop(0,aim?'rgba(255,235,165,.7)':'rgba(232,190,255,.55)');
 cg.addColorStop(1,'rgba(180,120,255,0)');
 g.fillStyle=cg;g.beginPath();g.arc(0,cy,26,0,7);g.fill();
 g.strokeStyle='#ffe3a4';g.lineWidth=1.8;
 g.beginPath();g.arc(0,cy+2,13,.2,Math.PI-.2);g.stroke();
 g.fillStyle=e.flash>0?'#fff':aim?'#fff1b8':'#e9c4ff';
 g.beginPath();g.moveTo(0,cy-13);g.lineTo(10,cy);g.lineTo(0,cy+12);g.lineTo(-10,cy);g.closePath();g.fill();
 g.fillStyle='#ffffff';g.globalAlpha=.65+.25*pulse;
 g.beginPath();g.moveTo(-2,cy-7);g.lineTo(3,cy-1);g.lineTo(-2,cy+2);g.closePath();g.fill();
 g.restore();
}
function drawChibiBat75(e,y){
 const ph=time*13+e.x*.03,flap=Math.sin(ph),dir=Math.sign(e.vel||e.v||1);
 g.save();g.translate(e.x,y+14);
 const bg=g.createRadialGradient(0,0,4,0,0,32);
 bg.addColorStop(0,'rgba(196,174,255,.32)');bg.addColorStop(1,'rgba(140,112,225,0)');
 g.fillStyle=bg;g.beginPath();g.arc(0,0,32,0,7);g.fill();
 g.scale(dir,1);
 // 扇动小月翼
 for(const d of [-1,1]){
  g.save();g.scale(d,1);g.translate(9,-2);g.rotate(-.32+.48*flap);
  g.fillStyle=e.flash>0?'#fff':'#7e64b8';g.strokeStyle='#2c214a';g.lineWidth=1.4;
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(12,-12,22,-3);g.quadraticCurveTo(16,8,10,5);g.quadraticCurveTo(5,9,0,4);g.closePath();g.fill();g.stroke();
  g.restore();
 }
 // 毛绒紫球团子身 + 尖尖软耳
 g.fillStyle=e.flash>0?'#fff':'#332454';
 g.beginPath();g.ellipse(0,0,13.5,12,0,0,7);g.fill();
 g.fillStyle=e.flash>0?'#fff':'#a488df';
 g.beginPath();g.ellipse(0,-0.5,12,10.5,0,0,7);g.fill();
 for(const d of [-1,1]){
  g.fillStyle='#8c70cb';g.beginPath();g.moveTo(d*4,-9);g.lineTo(d*10,-19);g.lineTo(d*11,-7);g.closePath();g.fill();
  g.fillStyle='#f9c7dc';g.beginPath();g.moveTo(d*5.5,-9.5);g.lineTo(d*9,-15.5);g.lineTo(d*9.5,-8.5);g.closePath();g.fill();
 }
 // 亮晶晶鹅黄圆眼与腮红
 g.fillStyle='#ffc6d6';g.beginPath();g.ellipse(-6,2.5,2.2,1.2,0,0,7);g.ellipse(7.5,2.5,2.2,1.2,0,0,7);g.fill();
 g.fillStyle='#1f1938';g.beginPath();g.ellipse(-3,-1,2.6,3.2,0,0,7);g.ellipse(4.5,-1,2.6,3.2,0,0,7);g.fill();
 g.fillStyle='#fff4b8';g.beginPath();g.arc(-3.5,-2.2,1.1,0,7);g.arc(4,-2.2,1.1,0,7);g.fill();
 g.restore();
}
