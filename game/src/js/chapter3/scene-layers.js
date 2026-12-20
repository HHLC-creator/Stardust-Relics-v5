/* ---------------- 第三章：烬星熔城 ---------------- */
// 每个房间按区域主题在房间内部分三层摆道具：远景（0.86 视差、偏暗带雾）→ 中景（0.94）→ 世界层；前景剪影 1.12。
const FG22_THEME={
 ash:{wall:'brick',tint:'rgba(60,30,24,.35)',fog:'rgba(70,40,34,.30)',win:'win_arch',far:['crates','pipes_v'],mid:['crates','pipes_v','panel'],light:'#ff9a52',fx:'ember'},
 core:{wall:'panel',tint:'rgba(70,40,20,.30)',fog:'rgba(60,36,26,.30)',win:'win_grid',far:['tank_warm','pipes_v'],mid:['furnace','tank_warm','panel'],light:'#ffb35e',fx:'ember'},
 drive:{wall:'panel',tint:'rgba(20,34,44,.30)',fog:'rgba(26,40,50,.30)',win:'win_grid_cold',far:['gear_big','gear_big','pipes_h'],mid:['gear_small','gear_small','panel'],light:'#9fd0e6',fx:'dust'},
 rail:{wall:'panel',tint:'rgba(40,36,26,.28)',fog:'rgba(44,40,34,.28)',win:'win_grid',far:['crane','crane','crates'],mid:['crates','crane','panel'],light:'#ffcf8a',fx:'dust'},
 living:{wall:'tile',tint:'rgba(50,44,26,.24)',fog:'rgba(50,46,36,.26)',win:'win_grid',far:['pipes_v','crates'],mid:['shelf','crates'],light:'#ffd9a0',fx:'dust'},
 coolant:{wall:'panel',tint:'rgba(10,50,50,.30)',fog:'rgba(20,56,58,.30)',win:'win_grid_cold',far:['tank','tank','pipes_v'],mid:['tank','pipes_v','panel'],light:'#7ff0d8',fx:'steam'},
 water:{wall:'tile',tint:'rgba(10,40,56,.30)',fog:'rgba(18,48,62,.30)',win:'win_arch_cold',far:['pipes_v','tank'],mid:['tank','pipes_h'],light:'#8fdcff',fx:'steam'},
 forge:{wall:'brick',tint:'rgba(60,22,12,.34)',fog:'rgba(70,32,22,.30)',win:null,far:['furnace','crane'],mid:['furnace','crates','crane'],light:'#ff8a3d',fx:'spark'},
 archive:{wall:'tile',tint:'rgba(40,30,60,.34)',fog:'rgba(40,34,60,.30)',win:null,far:['shelf','shelf','shelf'],mid:['shelf','shelf'],light:'#e0c8ff',fx:'dust'},
 mine:{wall:'rock',tint:'rgba(50,30,20,.30)',fog:'rgba(54,34,26,.32)',win:null,far:['crane','pipes_v'],mid:['crates','crane'],light:'#ff6a2a',fx:'ember'},
 heart:{wall:'panel',tint:'rgba(60,20,24,.32)',fog:'rgba(64,30,34,.30)',win:null,far:['pipes_v','pipes_v','gear_big'],mid:['furnace','pipes_v','panel'],light:'#ff7a5a',fx:'ember'}
};
const sc22Rooms={};
function sc22RoomPlan(q){
 if(sc22Rooms[q.id])return sc22Rooms[q.id];
 const th=FG22_THEME[q.district]||FG22_THEME.core,rnd=sc22Rng(1000+q.id*97),R=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];
 const plan={th,far:[],mid:[],wins:[],fg:[],motes:[]};
 if(th.win)for(let x=R(120,320);x<1700;x+=R(420,640))plan.wins.push({x,y:R(-640,-560),k:th.win});
 // 道具贴着地板站立（y=0 为房间地面），远景层在墙根，不悬空；吊钩、链条从天花板往下挂。
 const used={};const place=(arr,list,count,par)=>{let x=R(80,260);for(let i=0;i<count&&x<1760;i++){let k=pick(list);if(k==='panel'&&used.panel)k=list.find(t=>t!=='panel')||k;used[k]=1;const _=0,[w]=sc22Size(k);const hang=k==='crane',wall=0,s=R(.8,1.05)*(par<.9?.82:1)*(wall?.75:1);arr.push({k,x:x+w*s/2,y:hang?-780:0,s,hang,rot:R(0,6.28),spin:(rnd()<.5?-1:1)*R(.15,.35)});x+=w*s+R(80,300)}};
 place(plan.far,th.far,5,.86);place(plan.mid,th.mid,4,.94);
 if(rnd()<.55)plan.fg.push({k:'fg_girder',x:rnd()<.5?R(10,60):R(1740,1790),y:0,s:.7});
 if(rnd()<.6)plan.fg.push({k:'fg_chain',x:R(300,1500),y:-780});
 if(rnd()<.35)plan.fg.push({k:'fg_pipe',x:R(500,1300),y:-700});
 for(let i=0;i<26;i++)plan.motes.push({x:R(0,1800),y:R(-760,-20),ph:rnd()*6.28,sp:R(10,40),r:R(1,2.4)});
 return sc22Rooms[q.id]=plan;
}
// Tile the existing art into small reusable sheets. Repeated transformed
// CanvasPattern fills of room walls and cliff faces are slow on D3D11.
const textureSheets39 = new WeakMap();

function textureRect39(image, ratio, x, y, w, h, fallback) {
  if (w <= 0 || h <= 0) return;
  if (!image.naturalWidth) {
    g.fillStyle = fallback;
    g.fillRect(x, y, w, h);
    return;
  }
  let sheet = textureSheets39.get(image);
  if (!sheet) {
    const tileW = image.naturalWidth, tileH = image.naturalHeight;
    sheet = document.createElement('canvas');
    sheet.width = tileW * Math.ceil(512 / tileW);
    sheet.height = tileH * Math.ceil(512 / tileH);
    const q = sheet.getContext('2d');
    for (let ty = 0; ty < sheet.height; ty += tileH) {
      for (let tx = 0; tx < sheet.width; tx += tileW) q.drawImage(image, tx, ty);
    }
    textureSheets39.set(image, sheet);
  }
  const stepX = sheet.width / ratio, stepY = sheet.height / ratio, right = x + w, bottom = y + h;
  for (let ty = Math.floor(y / stepY) * stepY; ty < bottom; ty += stepY) {
    const top = Math.max(y, ty), height = Math.min(bottom, ty + stepY) - top;
    if (height <= 0) continue;
    for (let tx = Math.floor(x / stepX) * stepX; tx < right; tx += stepX) {
      const left = Math.max(x, tx), width = Math.min(right, tx + stepX) - left;
      if (width <= 0) continue;
      g.drawImage(sheet, (left - tx) * ratio, (top - ty) * ratio, width * ratio, height * ratio,
        left, top, width, height);
    }
  }
}

function windTexture39(key, x, y, w, h) {
  textureRect39(SC23W[key], SC23W_R[key], x, y, w, h, '#777');
}

function windTexturePath39(key, x, y, w, h) {
  g.save();
  g.clip();
  windTexture39(key, x, y, w, h);
  g.restore();
}

function sc22ForgeView(){const view=W/scale,h=H/scale;return {cx:cam+view/2,cy:forgeCamera460+h/2}}
function sc22Par(wx,wy,p,v){return [v.cx+(wx-v.cx)*p,v.cy+(wy-v.cy)*p]}
function sc22Prop(o,q,p,v,dim){
 const [x,y]=sc22Par(q.x+o.x,q.f+o.y,p,v),s=o.s*p;
 if(o.k.startsWith('gear')){const [w,h]=sc22Size(o.k,s),spin=(forge460.chain||forge460.power)?time*o.spin:0;g.save();g.translate(x,y-h*.5);g.rotate(o.rot+spin);sc22Img(o.k,0,0,s,.5,.5);g.restore();return}
 if(o.hang){sc22Img(o.k,x,y,s,.5,0);return}
 sc22Img(o.k,x,y,s,.5,1);
 if(o.k==='furnace'){const on=forge460.power,f=.6+.4*Math.sin(time*7+o.x)*Math.sin(time*3.1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(on?.55:.22)*f*(dim?.6:1);const r=260*s;g.drawImage(sc22GlowEmber,x-r,y-r*.9,r*2,r*1.4);g.restore()}
}
function forgeRoomArt21(q,pal){
 const plan=sc22RoomPlan(q),th=plan.th,v=sc22ForgeView(),top=q.f-FH460,on=forge460.power;
 g.save();g.beginPath();g.rect(q.x,top,FW460,FH460);g.clip();
 // 墙面：材质 + 区域色调 + 上暗下暗
 const wall='wall_'+th.wall;g.save();const [ox]=sc22Par(q.x,q.f,.9,v);g.translate(ox-q.x,0);textureRect39(SC22[wall],SC22_R[wall],q.x-200,top,FW460+400,FH460,pal[0]);g.restore();
 g.fillStyle=th.tint;g.fillRect(q.x,top,FW460,FH460);
 // 窗与窗光
 for(const w of plan.wins){const [x,y]=sc22Par(q.x+w.x,q.f+w.y,.9,v);sc22Img(w.k,x,y,.9,.5,0);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=on?.32:.16;g.drawImage(th.light==='#7ff0d8'||th.light==='#8fdcff'||th.light==='#9fd0e6'?sc22GlowCyan:sc22GlowGold,x+40-170,q.f-60,340,90);g.restore();
  g.save();g.globalCompositeOperation='lighter';const a=(on?.12:.07)*(.8+.2*Math.sin(time*.5+w.x));const gr=g.createLinearGradient(0,y,0,q.f);gr.addColorStop(0,th.light+'55');gr.addColorStop(1,th.light+'00');g.globalAlpha=a*4;g.fillStyle=gr;g.beginPath();g.moveTo(x-90,y+160);g.lineTo(x+90,y+160);g.lineTo(x+230,q.f);g.lineTo(x-10,q.f);g.closePath();g.fill();g.restore()}
 // 远景道具 + 雾
 for(const o of plan.far)sc22Prop(o,q,.86,v,true);
 g.fillStyle=th.fog;g.fillRect(q.x,top,FW460,FH460);
 // 中景道具
 for(const o of plan.mid)sc22Prop(o,q,.94,v,false);
 // 顶部压暗、地面热雾、断电时整体压暗
 const sh=g.createLinearGradient(0,top,0,q.f);sh.addColorStop(0,'rgba(4,6,8,.55)');sh.addColorStop(.25,'rgba(4,6,8,0)');sh.addColorStop(.85,'rgba(4,6,8,0)');sh.addColorStop(1,'rgba(4,6,8,.45)');g.fillStyle=sh;g.fillRect(q.x,top,FW460,FH460);
 if(!on){g.fillStyle='rgba(6,10,16,.28)';g.fillRect(q.x,top,FW460,FH460)}
 // 粒子：余烬 / 蒸汽 / 浮尘 / 火星
 g.save();g.globalCompositeOperation='lighter';const img=th.fx==='steam'?sc22GlowCyan:th.fx==='dust'?sc22GlowGold:sc22GlowEmber;
 for(const m of plan.motes){let x=q.x+m.x+Math.sin(time*.6+m.ph)*20,y=q.f+((m.y-time*(th.fx==='dust'?6:m.sp)-q.f*0)%780-780)%780;if(th.fx==='dust')y=q.f+m.y+Math.sin(time*.4+m.ph)*14;
  g.globalAlpha=(th.fx==='dust'?.25:.45)*(.5+.5*Math.sin(time*2+m.ph));const r=m.r*(th.fx==='steam'?6:3);g.drawImage(img,x-r,y-r,r*2,r*2)}
 g.restore();
 g.restore();
}
// 前景剪影（角色之前）：屏幕空间里按 1.12 视差画
function sc22ForgeFront(view,h){
 if(!sc22Ok('fg_girder'))return;const v=sc22ForgeView();
 g.save();g.translate(-cam,-forgeCamera460);g.globalAlpha=.9;
 for(const q of forgeRooms460){if(q.x>cam+view+400||q.x+FW460<cam-400||q.f<forgeCamera460-200||q.f-FH460>forgeCamera460+h+200)continue;
  const plan=sc22RoomPlan(q);for(const o of plan.fg){const [x,y]=sc22Par(q.x+o.x,q.f+o.y,1.12,v);g.globalAlpha=o.k==='fg_girder'?.7:.85;sc22Img(o.k,x,y,o.s||1,.5,o.y<0?0:1)}}
 g.restore();
}
// 平台：地板=厚钢板/木地板/岩台；走道与楼梯=格栅走道（带扶手）；可从下方穿过的检修脚手架=黄黑警示格栅
let sc22Grate=null;
function forgeDrawPlatform10(b,pal){return forgeDrawPlatform22(b,pal)}
// 原版里后面还有两次 forgeDrawPlatform10=function 的覆盖（钢箱、单向格栅），这里在所有覆盖之后再接管一次
function forgeDrawPlatform22(b,pal){
 if(b.crumble22){const shake=b.timer>0?Math.sin(time*70)*1.8:0,x=b.x+shake,y=b.y;g.save();
  g.fillStyle='#3a2a22';g.fillRect(x,y,b.w,10);g.strokeStyle='#8a5a3a';g.lineWidth=2;g.strokeRect(x+1,y+1,b.w-2,8);
  g.strokeStyle='#5a3a2a';g.lineWidth=1.5;g.beginPath();for(let k=x+8;k<x+b.w-6;k+=12){g.moveTo(k,y+1);g.lineTo(k,y+9)}g.stroke();
  g.strokeStyle=b.timer>0?'#ffb070':'#c27a4a';g.lineWidth=1.4;g.beginPath();g.moveTo(x+b.w*.3,y);g.lineTo(x+b.w*.38,y+5);g.lineTo(x+b.w*.32,y+10);g.moveTo(x+b.w*.7,y);g.lineTo(x+b.w*.64,y+6);g.stroke();
  g.fillStyle='#2a1c16';g.fillRect(x+4,y+10,4,12);g.fillRect(x+b.w-8,y+10,4,12);g.restore();return}
 if(b.hook22||b.crane22){const q=forgeRoomAt460(b.x+b.w/2,b.y-4),top=(q?q.f:b.y)-742,cx=b.x+b.w/2;g.save();
  if(b.crane22){g.fillStyle='#2a2f33';g.fillRect(b.baseX-b.range-40,top,b.w+b.range*2+80,10);g.fillStyle='#4a5258';g.fillRect(cx-18,top+6,36,14)}
  g.strokeStyle='#9aa4aa';g.lineWidth=2.6;g.setLineDash([6,3]);g.beginPath();g.moveTo(cx-20,top+10);g.lineTo(cx-30,b.y);g.moveTo(cx+20,top+10);g.lineTo(cx+30,b.y);g.stroke();g.setLineDash([]);
  g.fillStyle='#5a6670';g.fillRect(b.x,b.y,b.w,12);g.fillStyle='#c9d4d8';g.fillRect(b.x,b.y,b.w,2);g.fillStyle='#ffb35e';for(let k=b.x+6;k<b.x+b.w-6;k+=16)g.fillRect(k,b.y+1,8,3);
  g.strokeStyle='#22282c';g.lineWidth=3;g.beginPath();g.moveTo(b.x,b.y+10);g.lineTo(b.x+10,b.y+20);g.lineTo(b.x+b.w-10,b.y+20);g.lineTo(b.x+b.w,b.y+10);g.stroke();
  g.restore();return}
 const x=b.x,y=b.y,w=b.w,h=b.h,q=forgeRooms460[b.room],d=q?.district||'core';
 if(!sc22Grate&&sc22Ok('grate')){sc22Grate=g.createPattern(SC22.grate,'repeat-x');sc22Grate.setTransform(new DOMMatrix().scale(1/SC22_R.grate))}
 g.save();
 if(b.specialShortcut08){ // 单向脚手架：能从下面跳上来
  const frag=b.crumble||b.fragile09;
  g.fillStyle='rgba(20,24,26,.75)';g.fillRect(x,y,w,8);g.fillStyle=frag?'#c9805a':'#e8b84a';for(let xx=x;xx<x+w;xx+=18){g.beginPath();g.moveTo(xx,y);g.lineTo(xx+9,y);g.lineTo(xx+3,y+8);g.lineTo(xx-6,y+8);g.closePath();g.fill()}
  g.strokeStyle='#3a3a34';g.lineWidth=2;for(let xx=x+10;xx<x+w;xx+=40){g.beginPath();g.moveTo(xx,y+8);g.lineTo(xx+14,y+h+16);g.stroke()}
  g.fillStyle='rgba(255,220,140,.8)';for(let xx=x+14;xx<x+w-8;xx+=46){g.beginPath();g.moveTo(xx,y-3);g.lineTo(xx+5,y-9);g.lineTo(xx+10,y-3);g.closePath();g.fill()}
  if(frag){g.strokeStyle='#2a1a12';g.lineWidth=1.6;g.beginPath();for(let xx=x+w*.25;xx<x+w;xx+=w*.35){g.moveTo(xx,y);g.lineTo(xx+5,y+4);g.lineTo(xx+1,y+8)}g.stroke()}
  g.restore();return;
 }
 if(b.kind==='deck'||h>=36){ // 地板
  const wood=d==='living'||d==='archive',rock=d==='mine';
  const z=g.createLinearGradient(0,y,0,y+h);z.addColorStop(0,wood?'#7a5a3e':rock?'#5a4a40':'#6a7472');z.addColorStop(.15,wood?'#4a3626':rock?'#3a302a':'#3c464a');z.addColorStop(1,wood?'#1e150e':rock?'#161210':'#151c20');
  g.fillStyle=z;g.fillRect(x,y,w,h);
  g.fillStyle=wood?'#c8a070':rock?'#a08a70':'#d8c89a';g.globalAlpha=.55;g.fillRect(x,y,w,2);g.globalAlpha=1;
  if(wood){g.strokeStyle='rgba(20,12,6,.6)';g.lineWidth=1;for(let xx=x+((x*.37)%90);xx<x+w;xx+=90){g.beginPath();g.moveTo(xx,y+2);g.lineTo(xx,y+14);g.stroke()}g.fillStyle='rgba(20,12,6,.5)';g.fillRect(x,y+14,w,1.5)}
  else if(!rock){g.fillStyle='rgba(10,14,16,.7)';g.fillRect(x,y+12,w,2);g.fillStyle='#a9a48e';for(let xx=x+20;xx<x+w-10;xx+=60){g.beginPath();g.arc(xx,y+7,1.6,0,7);g.fill()}
   if(['forge','core','rail','mine','drive'].includes(d)){g.fillStyle='rgba(230,180,60,.28)';for(let xx=x;xx<x+w;xx+=24){g.beginPath();g.moveTo(xx,y+h-8);g.lineTo(xx+12,y+h-8);g.lineTo(xx+6,y+h-2);g.lineTo(xx-6,y+h-2);g.closePath();g.fill()}}}
  else{g.fillStyle='rgba(0,0,0,.35)';for(let xx=x+((x*.7)%70);xx<x+w;xx+=70){g.beginPath();g.ellipse(xx,y+16,22,5,0,0,7);g.fill()}}
  g.restore();return;
 }
 // 走道 / 楼梯：格栅面 + 下方桁架 + 后侧扶手
 if(sc22Ok('railing')){g.save();g.globalAlpha=.85;const [rw,rh]=sc22Size('railing');for(let xx=x;xx<x+w;xx+=rw-1){const cw=Math.min(rw,x+w-xx);g.drawImage(SC22.railing,0,0,SC22.railing.naturalWidth*cw/rw,SC22.railing.naturalHeight,xx,y-rh+6,cw,rh)}g.restore()}
 if(sc22Ok('grate'))stripX24(SC22.grate,SC22_R.grate,x,y,w,Math.min(h,14));else{g.fillStyle='#2b3236';g.fillRect(x,y,w,Math.min(h,14))}
 g.fillStyle='#1a2124';g.fillRect(x,y+14,w,h-14);
 g.strokeStyle='#2c3538';g.lineWidth=3;for(let xx=x+8;xx<x+w-20;xx+=48){g.beginPath();g.moveTo(xx,y+14);g.lineTo(xx+24,y+h);g.lineTo(xx+48,y+14);g.stroke()}
 g.fillStyle='rgba(255,225,160,.55)';g.fillRect(x,y,w,1.5);
 if(b.kind==='stair'){g.fillStyle='rgba(230,200,120,.35)';for(let xx=x+6;xx<x+w;xx+=26)g.fillRect(xx,y+3,12,2)}
 g.restore();
}

// ===== 二章根下洞穴：原来是一张 3320×960 的整图（放大后糊），改成分层绘制 =====
// 后排暗根柱 → 雾光 → 前排亮边根柱 → 顶部垂根和藤 → 平台上的发光菌和蕨 → 浮游孢子
let sc22CavePlan=null;
function sc22RootPath(x,w,bend,y0,y1){const p=new Path2D();p.moveTo(x-w*.7,y0);p.bezierCurveTo(x-w*.5+bend,y0+(y1-y0)*.35,x-w*.4-bend*.6,y0+(y1-y0)*.7,x-w*.75,y1);p.lineTo(x+w*.75,y1);p.bezierCurveTo(x+w*.4-bend*.6,y0+(y1-y0)*.7,x+w*.5+bend,y0+(y1-y0)*.35,x+w*.7,y0);p.closePath();return p}
function sc22RootCave(){
 const x0=740,x1=4060,y0=650,y1=1610,vx0=cam-80,vx1=cam+W/scale+80;
 if(!sc22CavePlan){const r=sc22Rng(4545),R=(a,b)=>a+(b-a)*r(),P={back:[],front:[],hang:[],motes:[]};
  for(let x=x0+40;x<x1;x+=R(150,250)){const w=R(46,110),b=R(-70,70);P.back.push({x,w,path:sc22RootPath(x,w,b,y0,y1),dark:R(.5,.72)})}
  for(let x=x0+140;x<x1;x+=R(420,620)){const w=R(70,120),b=R(-50,50);P.front.push({x,w,b,path:sc22RootPath(x,w,b,y0,y1)})}
  for(let x=x0+30;x<x1;x+=R(50,130))P.hang.push({x,len:R(40,220),sway:R(0,6.28),vine:r()<.35?'vine'+Math.floor(R(0,3)):null,s:R(.3,.5)});
  for(let i=0;i<90;i++)P.motes.push({x:R(x0,x1),y:R(y0+40,y1-40),ph:R(0,6.28),sp:R(6,18),r:R(.8,2)});
  sc22CavePlan=P}
 const P=sc22CavePlan,bark=sc22Bark();
 g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();
 const bg=g.createLinearGradient(0,y0,0,y1);bg.addColorStop(0,'#051316');bg.addColorStop(.5,'#0a1f23');bg.addColorStop(1,'#0c2a2b');g.fillStyle=bg;g.fillRect(Math.max(x0,vx0),y0,Math.min(x1,vx1)-Math.max(x0,vx0),y1-y0);
 for(const c of P.back){if(c.x+c.w*2<vx0||c.x-c.w*2>vx1)continue;g.fillStyle=bark;g.fill(c.path);g.fillStyle='rgba(4,16,18,'+c.dark+')';g.fill(c.path)}
 // 雾光
 g.globalCompositeOperation='lighter';for(let x=x0+200;x<x1;x+=520){if(x<vx0-300||x>vx1+300)continue;g.globalAlpha=.16+.05*Math.sin(time*.6+x);g.drawImage(sc22GlowCyan,x-300,y0+220+((x*7)%300),600,420)}
 g.globalCompositeOperation='source-over';g.globalAlpha=1;
 for(const c of P.front){if(c.x+c.w*2<vx0||c.x-c.w*2>vx1)continue;g.fillStyle=bark;g.fill(c.path);g.fillStyle='rgba(6,22,24,.35)';g.fill(c.path);
  g.save();g.clip(c.path);const sh=g.createLinearGradient(c.x-c.w,0,c.x+c.w,0);sh.addColorStop(0,'rgba(0,0,0,.5)');sh.addColorStop(.7,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(127,220,212,.22)');g.fillStyle=sh;g.fillRect(c.x-c.w*1.5,y0,c.w*3,y1-y0);g.restore()}
 // 顶部：起伏的土层边缘 + 垂根
 g.fillStyle='#030c0e';g.beginPath();g.moveTo(Math.max(x0,vx0),y0);for(let x=Math.max(x0,vx0);x<=Math.min(x1,vx1)+20;x+=40)g.lineTo(x,y0+26+Math.sin(x*.037)*12+Math.sin(x*.011)*10);g.lineTo(Math.min(x1,vx1)+20,y0);g.closePath();g.fill();
 g.strokeStyle='#1e3d3a';g.lineWidth=2;
 for(const hh of P.hang){if(hh.x<vx0||hh.x>vx1)continue;const sw=Math.sin(time*.8+hh.sway)*6;
  if(hh.vine&&sc22Ok(hh.vine)){g.globalAlpha=.85;sc22Img(hh.vine,hh.x+sw*.3,y0+20,hh.s,.5,0);g.globalAlpha=1}
  else{g.beginPath();g.moveTo(hh.x,y0+24);g.quadraticCurveTo(hh.x+sw,y0+24+hh.len*.6,hh.x+sw*.6,y0+24+hh.len);g.stroke();
   g.globalCompositeOperation='lighter';g.fillStyle='rgba(170,255,225,.7)';g.beginPath();g.arc(hh.x+sw*.6,y0+26+hh.len,1.8,0,7);g.fill();g.globalCompositeOperation='source-over'}}
 // 平台上的发光菌、蕨（按平台位置确定，不会闪）
 for(const b of platforms){if(!b.root454||b.w<120||b.x>vx1||b.x+b.w<vx0||b.y<y0||b.y>y1)continue;
  const n=Math.max(1,Math.floor(b.w/220));for(let i=0;i<n;i++){const seed=Math.abs(Math.floor(b.x*.7+i*131)),x=b.x+30+((seed*37)%Math.max(1,b.w-60));
   const k=seed%3===0?'mush'+(seed%2):seed%3===1?'fern'+(seed%2):'flower'+(seed%2);if(sc22Ok(k)){sc22Img(k,x,b.y+2,.34+(seed%5)*.04,.5,1)}
   if(k.startsWith('mush')){g.globalCompositeOperation='lighter';g.globalAlpha=.4+.15*Math.sin(time*1.7+seed);g.drawImage(sc22GlowCyan,x-40,b.y-70,80,70);g.globalCompositeOperation='source-over';g.globalAlpha=1}}}
 // 孢子
 g.globalCompositeOperation='lighter';for(const m of P.motes){const x=m.x+Math.sin(time*.3+m.ph)*m.sp,y=m.y-((time*m.sp*2+m.ph*40)%180)+90;if(x<vx0||x>vx1)continue;g.globalAlpha=.35+.35*Math.sin(time*1.3+m.ph);g.fillStyle='#bfffe8';g.beginPath();g.arc(x,y,m.r,0,7);g.fill()}
 g.restore();
}

forgeDrawPlatform10=forgeDrawPlatform22;

