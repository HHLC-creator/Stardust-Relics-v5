function forgeDrawWardenHall17(room) {
 const {x, f} = room;
 const furnace = x + 1078;
 forgeGlowArt04(furnace, f - 245, 430, '#dd774433');
 forgeArchArt04(furnace - 313, f - 682, 626, 682, '#14242e', '#5b5550');
 forgeArchArt04(furnace - 260, f - 630, 520, 630, '#271f26', '#805c4b');
 for (const side of [-1, 1]) {
  const column = furnace + side * 297;
  forgeLine460([[column, f], [column, f - 460], [column - side * 87, f - 577]],
   '#283d46', 27);
  forgeLine460([[column - 7, f - 16], [column - 7, f - 450], [column - side * 87, f - 560]],
   '#776a5b', 4);
  for (let y = f - 170; y > f - 450; y -= 126) {
   forgePlate460(column - 25, y, 50, 21, '#45535a', 5);
   forgeDiscArt12(column - 16, y + 8, 2, '#c2a583');
  }
 }
 const radial = g.createRadialGradient(furnace, f - 267, 30, furnace, f - 267, 195);
 radial.addColorStop(0, '#553529');
 radial.addColorStop(.73, '#3a2930');
 radial.addColorStop(1, '#151e26');
 forgeDiscArt12(furnace, f - 283, 198, '#111c24');
 forgeDiscArt12(furnace, f - 283, 180, radial);
 for (let i = 0; i < 12; i++) {
  const angle = i * Math.PI / 6 + time * (forgeWarden17 ? .16 : .025);
  const y = f - 283;
  forgeLine460([[furnace + Math.cos(angle) * 143, y + Math.sin(angle) * 143],
   [furnace + Math.cos(angle) * 172, y + Math.sin(angle) * 172]],
   i % 3 ? '#746053' : '#c49568', i % 3 ? 4 : 7);
 }
 forgeLine460([[furnace - 220, f - 49], [furnace + 220, f - 49]], '#4f443f', 4);
}

const forgeWardenArtBefore17 = forgeLandmark460;
forgeLandmark460 = function (room) {
 if (room.id !== 30) return forgeWardenArtBefore17(room);
 forgeDrawWardenHall17(room);
};

function forgeDrawWardenActor17(fight) {
 const progress = Math.min(1, fight.clock / fight.duration);
 const windup = fight.stage === 'warn' ? Math.sin(progress * Math.PI / 2) : 0;
 const swing = fight.stage === 'strike' && ['hammer','sweep'].includes(fight.move);
 const active = !['dormant','dead'].includes(fight.stage);
 const open = fight.stage === 'open';
 const fiery = fight.phase === 3 || fight.move === 'core';
 const light = fight.stage === 'dead' || fight.stage==='dormant' || fight.stage==='wake'&&progress<.25 ? '#3d5358' : open ? '#fff3c3' : fiery ? '#ff8654' : '#ffba72';
 const pose=forgeWardenPose20(fight);
 g.save();
 g.translate(pose.x,pose.y);
 if(fight.stage==='dormant')g.scale(1,.76);
 else if(fight.stage==='wake')g.scale(1,.76+.24*forgeWakeEase20((fight.clock-.52)/1.47));
 const sway = active ? Math.sin(time * (fiery ? 9 : 4)) * 2.5 : 0;
 g.scale(fight.face || -1, 1);
 const steel = g.createLinearGradient(-69, -178, 68, -24);
 steel.addColorStop(0, '#8c8c80');
 steel.addColorStop(.22, '#4a6068');
 steel.addColorStop(.7, '#283a46');
 steel.addColorStop(1, '#14242f');
 const brass = g.createLinearGradient(-83, -171, 82, -64);
 brass.addColorStop(0, '#e0ae75');
 brass.addColorStop(.45, '#80614c');
 brass.addColorStop(.75, '#514440');
 brass.addColorStop(1, '#322f36');
 for (const side of [-1, 1]) {
  const foot = side * 52 + sway;
  forgeLine460([[side * 35, -65], [foot - side * 9, -36], [foot, -14]], '#11222a', 31);
  forgeLine460([[side * 35 - 4, -63], [foot - side * 9 - 4, -38], [foot - 4, -13]], steel, 19);
  poly([[foot - 27, 0], [foot - 20, -17], [foot + 13, -18], [foot + 28, -9], [foot + 30, 0]], brass);
  forgeLine460([[foot - 17, -14], [foot + 10, -14]], '#d1b28a', 3);
 }
 const y = -121 + sway;
 if (fight.stage === 'shift' || fiery && active) {
  for (let i = 0; i < 6; i++) {
   const age = (time * 1.6 + i / 6) % 1;
   const vent = (i % 2 ? -1 : 1) * (39 + age * 44);
   g.globalAlpha = (1-age) * (fight.stage === 'shift' ? .78 : .42);
   forgeDiscArt12(vent, y - 34 - age * 89, 3 + age * 7, '#ff9260');
  }
  g.globalAlpha = 1;
 }
 const hammer = swing ? (fight.move === 'hammer' ? [79, -31] : [140, -38]) :
  [101 + windup * 17, y + 56 - windup * 132];
 const elbow = [76, y + 30 - windup * 50];
 forgeLine460([[-42, y], [-76, y + 42], [-76, y + 76]], '#142833', 31);
 forgeLine460([[-43, y - 5], [-76, y + 35], [-76, y + 74]], steel, 20);
 poly([[-104,y + 67],[-87,y + 47],[-62,y + 57],[-55,y + 87],[-79,y + 96],[-101,y + 86]], brass);
 forgeLine460([[45, y], elbow, hammer], '#13262e', 31);
 forgeLine460([[44, y - 5], [elbow[0] - 3, elbow[1] - 4], hammer], steel, 18);
 forgeDiscArt12(...elbow, 12, brass);
 forgeDiscArt12(...elbow, 5, '#1b2b33');
 g.save();
 g.translate(...hammer);
 g.rotate(swing ? .04 : -.3 - windup * .58);
 poly([[-38,-24],[31,-24],[45,-14],[45,16],[32,28],[-37,28],[-47,17],[-47,-14]], steel);
 forgePlate460(-43, -25, 73, 6, '#c89c70', 3);
 for (const bolt of [-28, 26]) forgeDiscArt12(bolt, 1, 4, '#d3ae85');
 for (const vent of [-17,-4,9]) forgeLine460([[vent,-12],[vent + 7,12]], '#202d37', 4);
 if (windup > 0 && fight.move === 'hammer') forgeGlowArt04(0, 12, 56, '#ff8e5a70', windup);
 g.restore();
 const chest = [[-66,y-27],[-31,y-48],[37,y-48],[64,y-25],[58,y+30],[30,y+64],
  [-31,y+64],[-58,y+35]];
 poly(chest, '#10242d');
 poly(chest.map(([xx,yy]) => [xx * .92, y + (yy - y) * .91]), fight.flash > 0 ? '#d1b48f' : steel);
 for (const side of [-1,1]) {
  poly([[side*44,y-30],[side*68,y-27],[side*83,y-8],[side*72,y+11],[side*45,y+8]],brass);
  forgeDiscArt12(side * 64, y - 10, 4, '#c0a183');
 }
 forgeDiscArt12(0, y + 25, 38, brass);
 forgeDiscArt12(0, y + 25, 31, '#131f29');
 const aperture = open ? 27 : (fiery ? 13 : 7);
 // 预览76：绘本星仪熔核光环与精雕金弧（零滤镜）
 if (active) {
  g.save();g.translate(0, y + 25);
  g.strokeStyle = open ? 'rgba(255,244,196,.85)' : 'rgba(255,204,126,.48)';
  g.lineWidth = open ? 2.2 : 1.4;
  g.beginPath();g.arc(0, 0, open ? 54 : 43, time * 1.4, time * 1.4 + Math.PI * 1.25);g.stroke();
  g.beginPath();g.arc(0, 0, open ? 54 : 43, time * 1.4 + Math.PI * 1.45, time * 1.4 + Math.PI * 1.88);g.stroke();
  g.restore();
 }
 forgeGlowArt04(0, y + 25, open ? 112 : 60, light + '78');
 poly([[0,y+25-aperture],[aperture*.75,y+25],[0,y+25+aperture],[-aperture*.75,y+25]], light);
 if (!open) {
  forgeLine460([[-28,y+8],[-13,y+25],[-27,y+44]], steel, 9);
  forgeLine460([[28,y+8],[13,y+25],[27,y+44]], steel, 9);
 }
 poly([[-32,y-55],[-27,y-85],[19,y-89],[34,y-66],[27,y-48],[-19,y-46]], brass);
 poly([[-23,y-69],[24,y-71],[24,y-57],[-19,y-54]], '#142630');
 // 双星辉面罩亮瞳（取代旧单条横线，更有神性守卫气质）
 forgeGlowArt04(0, y - 63, 28, light + '48');
 forgeLine460([[-16,y-63],[13,y-64]], light, 3.6);
 g.fillStyle = '#fff9e6';
 g.beginPath();g.ellipse(-8, y - 63.5, 3.8, 2.3, 0, 0, Math.PI * 2);g.ellipse(7, y - 64, 3.8, 2.3, 0, 0, Math.PI * 2);g.fill();
 forgeLine460([[-25,y-79],[-40,y-99],[-45,y-109]], steel, 6);
 forgeLine460([[20,y-83],[27,y-104],[35,y-111]], brass, 6);
 if (active) {
  g.fillStyle = light;
  g.beginPath();g.arc(-45, y - 109, 4, 0, Math.PI * 2);g.arc(35, y - 111, 4, 0, Math.PI * 2);g.fill();
 }
 g.restore();
}

function forgeDrawWardenEffects17(fight) {
 const {floor, stage, move, effects, clock, duration, targets} = fight;
 const pulse = .6 + .35 * Math.sin(time * 19);
 if (stage === 'warn') {
  const width = {hammer:91, vent:40, core:55}[move];
  if (width) for (const x of (move === 'hammer' ? [fight.landing] : targets)) {
   forgePlate460(x-width, floor-8, width*2, 7, '#ff805b', 2);
   forgeGlowArt04(x, floor-7, width*1.75, '#ff82425e', pulse);
   if (move === 'core') forgePlate460(x-width, floor-395, width*2, 395, '#ff92542a', 6);
   if (move === 'vent') for (const side of [-1,1]) {
    forgeLine460([[x+side*width,floor-5],[x+side*width*.8,floor-72]], '#f4a57588', 3);
   }
  }
  if (move === 'heat') forgePlate460(forgeWardenLeft17, floor-8, forgeWardenRight17-forgeWardenLeft17,
   8, pulse > .65 ? '#ec986b' : '#865341', 1);
  if (move === 'sweep') {
   const near = Math.max(forgeWardenLeft17, Math.min(fight.x, fight.x + fight.face*390));
   const far = Math.min(forgeWardenRight17, Math.max(fight.x, fight.x + fight.face*390));
   forgePlate460(near, floor-6, far-near, 6, '#f29b65', 1);
   for (let x = near + 20; x < far - 12; x += 44) {
    poly([[x-5*fight.face,floor-26],[x+9*fight.face,floor-18],[x-5*fight.face,floor-10]], '#ffac72');
   }
  }
 }
 if (move === 'arc' && (stage === 'warn' || stage === 'strike')) {
  const left = forgeWardenLeft17, right = forgeWardenRight17, width = right-left;
  const firing = stage === 'strike', charge = Math.min(1,clock/duration);
  forgePlate460(left, floor-32, width, 32, firing ? '#74e8fa60' : '#68acc32c', 1);
  forgePlate460(left, floor-4, firing ? width : width*charge, 4, '#aaf3fc', 1);
  const points=[];
  for(let x=left;x<right;x+=20) points.push([x,floor-16+(firing?12:4*charge)*Math.sin(x*.91+clock*16)]);
  points.push([right,floor-16]);
  forgeLine460(points,firing?'#e6ffff':'#84c6d9',firing?4:2);
 }
 if (stage === 'strike' && move === 'sweep') {
  const y = floor - 41;
  const x = fight.x + fight.face * 125;
  g.save();
  g.translate(x,y);
  g.scale(fight.face,1);
  g.beginPath();g.ellipse(-22,0,87,26,0,-1.43,1.39);g.strokeStyle='#ffcb8b';g.lineWidth=7;g.stroke();
  g.beginPath();g.ellipse(-40,5,102,37,0,-1.26,1.2);g.strokeStyle='#ff886777';g.lineWidth=12;g.stroke();
  g.restore();
 }
 if (stage === 'strike' && move === 'core' && fight.secondTarget !== null && !fight.secondBeam) {
  forgePlate460(fight.secondTarget-51, floor-395, 102, 395, '#ffad5235', 6);
  forgePlate460(fight.secondTarget-51, floor-7, 102, 7, '#ffb464', 2);
 }
 for (const e of effects) {
  const life = 1 - e.age/e.duration;
  if (e.kind === 'wave') {
   poly([[e.x-29,floor],[e.x-9,floor-11],[e.x+Math.sign(e.speed)*8,floor-34],
    [e.x+29,floor]], '#ffae68');
   forgeGlowArt04(e.x, floor-13, 49, '#ff7b5360', life);
  } else if (e.kind === 'impact') {
   forgeGlowArt04(e.x, floor-35, 132, '#fff0999e', life);
  } else if (e.kind === 'heat') {
   const hot = g.createLinearGradient(0,floor-36,0,floor+4);
   hot.addColorStop(0,'#f66b3900');hot.addColorStop(.8,'#fb773eab');hot.addColorStop(1,'#ffe39d');
   forgePlate460(forgeWardenLeft17,floor-36,forgeWardenRight17-forgeWardenLeft17,40,hot,1);
   for (let x = forgeWardenLeft17+20; x < forgeWardenRight17-15; x += 55) {
    const y = floor-7-(time*39+x)%36;
    forgeDiscArt12(x+8*Math.sin(time*4+x),y,2,'#ffd393');
   }
  } else {
   const height = e.kind === 'beam' ? 395 : 204;
   const fade = Math.min(1,.25+life*1.4);
   g.save();g.globalAlpha=fade;
   const glow=g.createLinearGradient(e.x-e.radius,0,e.x+e.radius,0);
   glow.addColorStop(0,'#ff633c38');glow.addColorStop(.24,'#ff805bde');
   glow.addColorStop(.52,'#fff1bd');glow.addColorStop(.78,'#ff9066e5');glow.addColorStop(1,'#ff633c38');
   forgePlate460(e.x-e.radius,floor-height,e.radius*2,height,glow,12);
   for (let i=0;i<4;i++) {
    const x=e.x+Math.sin(i*2.7+time*14)*e.radius*.65;
    forgeLine460([[x,floor-10],[x-7,floor-height*.79]],'#ffdf997d',2.5);
   }
   g.restore();
  }
 }
 if (stage === 'shift') forgeGlowArt04(fight.x, floor-115, 155, '#ffbd6669', Math.sin(clock/duration*Math.PI));
}

function forgeWardenShake17() {
 if ((!forgeWarden17 && !forgeWardenVictory17) || forgeWardenReduceMotion17.matches) return;
 g.translate(Math.sin(time * 83) * shake * .48, Math.cos(time * 67) * shake * .29);
}

function forgeDrawWardenWorld17(visible) {
 const floor = forgeWardenFloor17;
 if (visible(forgeWardenRoom17.x + 430, floor - 720, 1260, 740)) {
  const consoleX = forgeReadiness14.x;
  if (!forgeWarden17) {
   const ready = forgeBossReady14(), cleared = forge460.wardenDown17;
   forgePlate460(consoleX - 33, floor - 75, 66, 75, '#29434b', 7);
   forgePlate460(consoleX - 19, floor - 66, 38, 31, '#132936', 4);
   forgeDiscArt12(consoleX, floor - 50, 7, cleared ? '#91c8b4' : ready ? '#ffc885' : '#6b7d80');
   forgeNameplate12(consoleX, floor - 106, cleared ? '炉心已停机' : '机庭门禁',
    ready && !cleared ? '已放行' : '', '#ebc18a');
  }
  if (forgeBossReady14()) {
   const fight = forgeWarden17;
   const bodyX = fight?.x ?? forgeWardenRestX17;
   g.save();g.globalAlpha=.54;
   g.beginPath();g.ellipse(bodyX,floor-3,111,13,0,0,Math.PI*2);g.fillStyle='#0a181e';g.fill();
   g.restore();
   if (fight) {
    for (const lift of (fight.phase>=2?fight.lifts:[])) {
     const middle = lift.x + lift.w/2;
     forgeLine460([[middle-39,floor],[middle-39,lift.y],[middle+39,floor]],'#9a7250',9);
     forgePlate460(lift.x,lift.y,lift.w,4,'#ffdb86',1);
     forgeDiscArt12(middle,lift.y+12,5,'#a6e9d0');
     if (fight.move === 'heat' && fight.stage === 'warn') forgeGlowArt04(middle,lift.y,90,'#9fdcc450');
    }
    for (const wall of platforms.filter(p=>p.wardenArena17 && p.emberWall && !p.gone && p.h > 0 && p.w===22)) {
     forgeDrawDoor460({...wall, gate:'guard'},0);
    }
    forgeDrawWardenEffects17(fight);
    if(fight.stage==='wake')drawWardenWake20(fight);
   }
   forgeDrawWardenActor17(fight || {floor, x:forgeWardenRestX17, face:-1, clock:0, duration:1,
    stage:forge460.wardenDown17?'dead':'dormant', phase:1});
  }
 }
 const wall = platforms.find(p=>p.flameGrille17 && !p.gone);
 if (wall && visible(wall.x-120,wall.y,240,wall.h)) {
  for(let y=wall.y;y<floor;y+=42) {
   forgePlate460(wall.x,y,wall.w,39,'#513b36',3);
   forgeLine460([[wall.x+4,y+31],[wall.x+wall.w-3,y+6]],'#c2825d',3);
  }
  if (forgeStarflame17) {
   const key = stardustReadable(stardustCustom.dash || stardustKeyDefaults.dash);
   forgeNameplate12(wall.x-59,floor-103,'老化的隔热栅', key+' · 星焰冲刺', '#ffd38c');
  }
 }
 if (forge460.wardenDown17 && !forge460.wardenCache17 && visible(forgeWardenCache17.x-35,floor-80,70,90)) {
  const {x,y}=forgeWardenCache17;
  forgeGlowArt04(x,y,48,'#ffd28262');
  forgePlate460(x-15,y-21,30,37,'#e6c08d',4);
  for(let i=0;i<3;i++)forgeLine460([[x-8,y-12+8*i],[x+9,y-12+8*i]],'#6c5849',2);
 }
}

function forgeDrawWardenHud17(view) {
 const fight=forgeWarden17;
 if (!fight && !forgeWardenVictory17) return;
 const w=Math.min(460,view*.62),x=(view-w)/2,y=(mobile05IsPhone()?82:58)/scale;
 if (!fight) {
  g.save();g.globalAlpha=Math.min(1,forgeWardenVictory17);
  forgeNameplate12(view/2,y+26,'阿格尼斯已停机', '走近拾取星核', '#ffdd9c');g.restore();
  return;
 }
 // 预览76：统一星夜鎏金电影级顶部中央首领血条（与二章鹿神/五章观测者同规格）
 g.save();
 const bg=g.createLinearGradient(x-20,y-14,x+w+20,y+48);
 bg.addColorStop(0,'rgba(12,24,36,.88)');bg.addColorStop(.5,'rgba(22,34,48,.92)');bg.addColorStop(1,'rgba(12,24,36,.88)');
 g.fillStyle=bg;g.beginPath();g.roundRect(x-22,y-14,w+44,62,12);g.fill();
 g.strokeStyle='rgba(244,210,148,.58)';g.lineWidth=1.3;g.stroke();
 // 血槽底与柔渐变熔金血条
 g.fillStyle='rgba(36,24,26,.9)';g.beginPath();g.roundRect(x,y+14,w,9,4.5);g.fill();
 const ratio=Math.max(0,Math.min(1,fight.hp/fight.maxHp));
 if (ratio>0) {
  const fill=g.createLinearGradient(x,0,x+w,0);
  if (fight.phase===3) { fill.addColorStop(0,'#e85a3a');fill.addColorStop(.55,'#ff9b5c');fill.addColorStop(1,'#fff0b5'); }
  else { fill.addColorStop(0,'#c97b42');fill.addColorStop(.55,'#f3bf74');fill.addColorStop(1,'#fff4c8'); }
  g.fillStyle=fill;g.beginPath();g.roundRect(x,y+14,w*ratio,9,4.5);g.fill();
 }
 for(const part of [.33,.67])forgePlate460(x+w*part-1,y+14,2,9,'rgba(14,20,28,.85)',1);
 // 左右菱形金芒端饰
 for(const dx of [x-10,x+w+10]){
  g.fillStyle='#ffe6a8';g.beginPath();g.moveTo(dx,y+12);g.lineTo(dx+5,y+18.5);g.lineTo(dx,y+25);g.lineTo(dx-5,y+18.5);g.closePath();g.fill();
 }
 g.textAlign='center';g.font='600 15px Georgia,"Songti SC",serif';g.fillStyle='#fff4dc';
 g.fillText('✦  ' + forgeWardenName17 + '  ✦',view/2,y+6);
 g.font='12px system-ui';g.fillStyle=fight.stage==='open'?'#fff1a8':'#ebd0ad';
 const state = fight.stage==='open' ? '星核敞开 · 反击或凝息' : fight.stage==='wake' ? '阿格尼斯正在苏醒 · 隔离闸升起' :
  fight.stage==='shift' ? (fight.phase===2?'第二阶段 · 升降台起动':'第三阶段 · 星核过载') :
  fight.stage==='warn' && fight.move==='arc' && fight.duration-fight.clock<.24 ? '现在起跳 · 台上可站稳' :
  fight.stage==='warn' ? forgeWardenMoves17[fight.move].label :
  fight.move==='core' && fight.secondTarget!==null && !fight.secondBeam ? '第二束已锁定 · 立刻横移' : '';
 g.fillText(state,view/2,y+39);
 g.restore();
}

forgeCatalog15['warden-shift'] = ['wardenReward18','星焰冲刺','炉心回廊','守炉星核把余温留给了仍要前行的人。',
 '冲刺时可撞开带斜纹的老化隔热栅。在余烬眺台东端可试用。','#ffc585','lens'];
forgeCatalog15['warden-record'] = ['wardenCache17','守卫的最后值班记录','余烬眺台',
 '「最后一批居民已撤出。守卫不会追赶他们。它会留在这里，等下一位交班人。」','','#eac994','book'];
for (const [id, group, kind] of [['warden-shift',3,'探索工具'],['warden-record',2,'文档']]) {
 const [,name,source,story,effect,color,shape]=forgeCatalog15[id];
 lore4510[id]={name,source,story,effect,color,shape,kind,trade:''};
 groups4510[group][1].push(id);
}

