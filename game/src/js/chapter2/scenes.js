const SC22_SRC={"trunkA": "assets/img/sc22/trunkA.webp", "trunkA_base": "assets/img/sc22/trunkA_base.webp", "trunkB": "assets/img/sc22/trunkB.webp", "trunkB_base": "assets/img/sc22/trunkB_base.webp", "trunkC": "assets/img/sc22/trunkC.webp", "trunkC_base": "assets/img/sc22/trunkC_base.webp", "leaves0": "assets/img/sc22/leaves0.webp", "leaves1": "assets/img/sc22/leaves1.webp", "leaves2": "assets/img/sc22/leaves2.webp", "vine0": "assets/img/sc22/vine0.webp", "vine1": "assets/img/sc22/vine1.webp", "vine2": "assets/img/sc22/vine2.webp", "fern0": "assets/img/sc22/fern0.webp", "fern1": "assets/img/sc22/fern1.webp", "mush0": "assets/img/sc22/mush0.webp", "mush1": "assets/img/sc22/mush1.webp", "rock0": "assets/img/sc22/rock0.webp", "rock1": "assets/img/sc22/rock1.webp", "fg_fern": "assets/img/sc22/fg_fern.webp", "fg_leaves": "assets/img/sc22/fg_leaves.webp", "fg_branch": "assets/img/sc22/fg_branch.webp", "moon": "assets/img/sc22/moon.webp", "plat_bark": "assets/img/sc22/plat_bark.webp", "bark_v": "assets/img/sc22/bark_v.webp", "plat_moss": "assets/img/sc22/plat_moss.webp", "flower0": "assets/img/sc22/flower0.webp", "flower1": "assets/img/sc22/flower1.webp", "hmoss": "assets/img/sc22/hmoss.webp", "farwall": "assets/img/sc22/farwall.webp", "wall_brick": "assets/img/sc22/wall_brick.webp", "wall_panel": "assets/img/sc22/wall_panel.webp", "wall_tile": "assets/img/sc22/wall_tile.webp", "wall_rock": "assets/img/sc22/wall_rock.webp", "gear_big": "assets/img/sc22/gear_big.webp", "gear_small": "assets/img/sc22/gear_small.webp", "tank": "assets/img/sc22/tank.webp", "tank_warm": "assets/img/sc22/tank_warm.webp", "furnace": "assets/img/sc22/furnace.webp", "pipes_v": "assets/img/sc22/pipes_v.webp", "pipes_h": "assets/img/sc22/pipes_h.webp", "shelf": "assets/img/sc22/shelf.webp", "win_arch": "assets/img/sc22/win_arch.webp", "win_arch_cold": "assets/img/sc22/win_arch_cold.webp", "win_grid": "assets/img/sc22/win_grid.webp", "win_grid_cold": "assets/img/sc22/win_grid_cold.webp", "crane": "assets/img/sc22/crane.webp", "panel": "assets/img/sc22/panel.webp", "crates": "assets/img/sc22/crates.webp", "railing": "assets/img/sc22/railing.webp", "grate": "assets/img/sc22/grate.webp", "fg_girder": "assets/img/sc22/fg_girder.webp", "fg_chain": "assets/img/sc22/fg_chain.webp", "fg_pipe": "assets/img/sc22/fg_pipe.webp", "skyline": "assets/img/sc22/skyline.webp"};const SC22_R={"trunkA": 1.3, "trunkA_base": 1.3, "trunkB": 1.2, "trunkB_base": 1.2, "trunkC": 1.0, "trunkC_base": 1.0, "leaves0": 1.15, "leaves1": 1.15, "leaves2": 1.15, "vine0": 1.25, "vine1": 1.25, "vine2": 1.25, "fern0": 1.3, "fern1": 1.3, "mush0": 1.4, "mush1": 1.4, "rock0": 1.2, "rock1": 1.2, "fg_fern": 0.7, "fg_leaves": 0.7, "fg_branch": 0.7, "moon": 1.0, "plat_bark": 2.0, "bark_v": 2.0, "plat_moss": 2.0, "flower0": 1.4, "flower1": 1.4, "hmoss": 1.3, "farwall": 0.6, "wall_brick": 1.2, "wall_panel": 1.2, "wall_tile": 1.2, "wall_rock": 1.2, "gear_big": 1.1, "gear_small": 1.3, "tank": 1.2, "tank_warm": 1.2, "furnace": 1.15, "pipes_v": 1.2, "pipes_h": 1.2, "shelf": 1.2, "win_arch": 1.2, "win_arch_cold": 1.2, "win_grid": 1.2, "win_grid_cold": 1.2, "crane": 1.3, "panel": 1.3, "crates": 1.25, "railing": 1.5, "grate": 2.0, "fg_girder": 0.6, "fg_chain": 0.6, "fg_pipe": 0.6, "skyline": 0.5};

// ================= 预览22：多层场景（第二章森林 / 第三章熔城） =================
// 背景由精灵分层组成：每层有自己的视差、雾、光；前景剪影画在角色之前。精灵按 SC22_R（像素/世界单位）换算尺寸。
const SC22={};
for(const k in SC22_SRC){const im=new Image();im.decoding='async';im.src=SC22_SRC[k];SC22[k]=im}
const sc22Ok=k=>{const i=SC22[k];return !!(i&&i.complete&&i.naturalWidth)};
function sc22Img(k,x,y,s=1,ax=.5,ay=1){ // ax/ay = 锚点（0..1），默认底部居中
 const im=SC22[k];if(!im||!im.naturalWidth)return;const r=SC22_R[k],w=im.naturalWidth/r*s,h=im.naturalHeight/r*s;g.drawImage(im,x-w*ax,y-h*ay,w,h);
}
function sc22Size(k,s=1){const im=SC22[k];return im&&im.naturalWidth?[im.naturalWidth/SC22_R[k]*s,im.naturalHeight/SC22_R[k]*s]:[0,0]}
function sc22Rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sc22Glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return c})();
function sc22Tint(color){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(sc22Glow,0,0);x.globalCompositeOperation='source-in';x.fillStyle=color;x.fillRect(0,0,64,64);return c}
const sc22GlowCyan=sc22Tint('#9ff8ea'),sc22GlowPink=sc22Tint('#e7a8ff'),sc22GlowGold=sc22Tint('#ffe7a0'),sc22GlowLime=sc22Tint('#d8ff9a'),sc22GlowEmber=sc22Tint('#ffb070');
let sc22Vig=null;
function sc22Vignette(view,h,strength=.55,color='3,8,12'){
 const w=Math.max(1,Math.round(view/4)),hh=Math.max(1,Math.round(h/4)),key=w+'x'+hh+strength+color;
 if(!sc22Vig||sc22Vig.key!==key){const c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d'),v=x.createRadialGradient(w/2,hh*.45,Math.min(w,hh)*.35,w/2,hh*.5,Math.max(w,hh)*.8);v.addColorStop(0,`rgba(${color},0)`);v.addColorStop(1,`rgba(${color},${strength})`);x.fillStyle=v;x.fillRect(0,0,w,hh);sc22Vig={c,key}}
 g.drawImage(sc22Vig.c,0,0,view,h);
}

/* ---------------- 第二章：幽蓝深林 ---------------- */
const FL22=[
 {px:.3,py:.33,ground:484,trunk:'trunkC',seg:480,sp:[260,430],sc:[.78,1.0],fog:'rgba(112,192,196,.34)',crown:.9,deco:.35,ferns:.4},
 {px:.53,py:.56,ground:498,trunk:'trunkB',seg:480,sp:[430,720],sc:[.88,1.1],fog:'rgba(92,172,178,.24)',crown:1,deco:.7,ferns:.8},
 {px:.78,py:.8,ground:512,trunk:'trunkA',seg:480,sp:[720,1150],sc:[.95,1.18],fog:'rgba(70,146,150,.12)',crown:1.1,deco:1,ferns:1}
];
let sc22Forest=null;
function sc22ForestInit(){
 const rnd=sc22Rng(4242),R=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];
 const layers=FL22.map((L,li)=>{
  const span=WORLD*L.px+2600,top=-(3530*L.py+820),items={trunks:[],ground:[],spores:[]};
  for(let x=-300;x<span;x+=R(L.sp[0],L.sp[1])){
   const s=R(L.sc[0],L.sc[1]),t={x,s,top:top*R(.82,1.04),side:[]};
   // 主干两侧的枝叶团与垂藤
   const n=1+Math.floor(rnd()*2.2);
   for(let k=0;k<n;k++){const y=t.top*R(.25,.92),dir=rnd()<.5?-1:1;t.side.push({y,dir,len:R(90,220)*s,leaf:'leaves'+Math.floor(rnd()*3),ls:R(.38,.66)*s*L.crown,vine:rnd()<.55?'vine'+Math.floor(rnd()*3):rnd()<.5?'hmoss':null,vx:R(-.3,.3)})}
   items.trunks.push(t);
  }
  for(let x=-200;x<span;x+=R(160,420)/L.ferns){
   const r=rnd();items.ground.push({x,k:r<.48?'fern'+Math.floor(rnd()*2):r<.66?'mush'+Math.floor(rnd()*2):r<.8?'flower'+Math.floor(rnd()*2):'rock'+Math.floor(rnd()*2),s:R(.7,1.15)*(li===2?1.1:.9),flip:rnd()<.5});
  }
  return items;
 });
 const front=[];for(let x=-400;x<WORLD*1.3+2400;x+=R(700,1300))front.push({x,k:pick(['fg_fern','fg_fern','fg_leaves']),s:R(.9,1.3),flip:rnd()<.5,y:R(-20,30)});
 const high=[];for(let x=-300;x<WORLD*1.3+2400;x+=R(900,1600))high.push({x,s:R(.85,1.2),flip:rnd()<.5});
 const motes=[];for(let i=0;i<70;i++)motes.push({x:rnd()*3000,y:rnd()*1400,r:R(.8,2.2),sp:R(6,18),ph:rnd()*6.28,d:R(.35,.75)});
 const flies=[];for(let i=0;i<22;i++)flies.push({x:rnd()*1600,y:rnd()*800,ph:rnd()*6.28,sp:R(.3,.8)});
 const rays=[];for(let i=0;i<5;i++)rays.push({x:R(0,2400),w:R(90,220),a:R(.05,.11),ph:rnd()*6.28,lean:R(.18,.32)});
 sc22Forest={layers,front,high,motes,flies,rays};
}
function sc22LayerY(L,y){return y+L.ground-(camY-80)*L.py}
function sc22ForestLayer(li,view,h){
 const L=FL22[li],it=sc22Forest.layers[li],ox=cam*L.px,gy=sc22LayerY(L,0);
 const [bw,bh]=sc22Size(L.trunk+'_base'),[sw,sh]=sc22Size(L.trunk);
 for(const t of it.trunks){
  const x=t.x-ox,half=bw*t.s*.55;if(x+half+260<0||x-half-260>view)continue;
  // 主干：底座 + 竖向平铺段，只画可见部分
  const segH=sh*t.s,baseTop=gy-bh*t.s*.92;
  for(let y=baseTop;y>gy+t.top;y-=segH-1){if(y<0)break;if(y-segH<h)sc22Img(L.trunk,x,y,t.s)}
  if(gy-bh*t.s<h)sc22Img(L.trunk+'_base',x,gy+6,t.s);
  // 枝叶团
  for(const b of t.side){const by=gy+b.y;if(by<-400||by>h+300)continue;
   const ex=x+b.dir*b.len;g.strokeStyle='#081a1f';g.lineWidth=14*t.s;g.lineCap='round';g.beginPath();g.moveTo(x+b.dir*sw*t.s*.3,by+40*t.s);g.quadraticCurveTo(x+b.dir*b.len*.6,by+10*t.s,ex,by-20*t.s);g.stroke();
   if(b.vine)sc22Img(b.vine,ex+b.vx*60,by+10*t.s,t.s*.9,.5,0);
   sc22Img(b.leaf,ex,by+50*t.s,b.ls,.5,.75);
  }
  // 树冠
  const cy=gy+t.top;if(cy>-500&&cy<h+400){sc22Img('leaves0',x-150*t.s,cy+120*t.s,t.s*1.3*L.crown);sc22Img('leaves1',x+140*t.s,cy+90*t.s,t.s*1.2*L.crown);sc22Img('leaves2',x,cy+40*t.s,t.s*1.45*L.crown)}
 }
 // 地面：苔地、蕨、菇、石
 if(gy<h+60){
  for(const d of it.ground){const x=d.x-ox;if(x<-260||x>view+260)continue;
   if(d.flip){g.save();g.translate(x,0);g.scale(-1,1);sc22Img(d.k,0,gy+8,d.s);g.restore()}else sc22Img(d.k,x,gy+8,d.s);
   if(d.k.startsWith('mush')||d.k.startsWith('flower')){const p=.5+.5*Math.sin(time*1.6+d.x);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.28+.22*p;const r=(d.k.startsWith('mush')?80:60)*d.s;g.drawImage(d.k.startsWith('mush')?sc22GlowCyan:sc22GlowPink,x-r,gy-45*d.s-r,r*2,r*2);g.restore()}
  }
  const gr=g.createLinearGradient(0,gy-110,0,gy+120);gr.addColorStop(0,'rgba(70,150,155,0)');gr.addColorStop(.5,'rgba(80,160,160,.32)');gr.addColorStop(1,'rgba(30,78,82,.82)');g.fillStyle=gr;g.fillRect(0,gy-110,view,Math.max(0,h-gy+110));
 }
 g.fillStyle=L.fog;g.fillRect(0,0,view,h);
}
function sc22ForestSky(view,h){
 const lift=Math.max(0,Math.min(1,(80-camY)/3500));
 const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,lift>.5?'#0d2a3e':'#0b2232');sky.addColorStop(.55,'#1a5262');sky.addColorStop(1,'#2d7a82');g.fillStyle=sky;g.fillRect(0,0,view,h);
 g.save();g.fillStyle='#d8f6ff';for(let i=0;i<70;i++){const x=((i*197.3-cam*.02)%view+view)%view,y=((i*91.7)%(h*.7))+(camY-80)*.02;g.globalAlpha=(.25+.35*Math.sin(time*1.3+i))*lift;g.fillRect(x,y,1.4,1.4)}g.restore();
 const my=150-(camY-80)*.06;
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55;const R0=Math.max(view,h)*.9;g.drawImage(sc22GlowCyan,view*.72-R0,my-R0*.6,R0*2,R0*1.6);g.restore();
 if(my>-200)sc22Img('moon',view*.72,my,1,.5,.5);
}
function sc22ForestFar(view,h){
 const [w,ih]=sc22Size('farwall');if(!w)return;
 const top=590-ih-(camY-80)*.1,ox=-(((cam*.06)%w)+w)%w;
 for(let x=ox;x<view;x+=w-1)g.drawImage(SC22.farwall,x,top,w,ih);
 if(top+ih<h){g.fillStyle='#2f6f7c';g.fillRect(0,top+ih-1,view,h-top-ih+1)}
 g.fillStyle='rgba(110,190,190,.24)';g.fillRect(0,0,view,h);
}
function sc22ForestRays(view,h,par=.4,gain=1){
 g.save();g.globalCompositeOperation='lighter';
 for(const r of sc22Forest.rays){const x=((r.x*gain-cam*par)%2400+2400)%2400-300;if(x>view+300)continue;
  const a=r.a*gain*1.6*(.6+.4*Math.sin(time*.35+r.ph)),gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,`rgba(170,240,230,${a})`);gr.addColorStop(1,'rgba(170,240,230,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(x,0);g.lineTo(x+r.w,0);g.lineTo(x+r.w+h*r.lean+r.w*.8,h);g.lineTo(x+h*r.lean-r.w*.4,h);g.closePath();g.fill()}
 g.restore();
}
function sc22ForestMotes(view,h){
 g.save();g.globalCompositeOperation='lighter';
 for(const m of sc22Forest.motes){const x=((m.x-cam*m.d)%view+view)%view,y=((m.y-time*m.sp-(camY-80)*m.d)%h+h)%h,a=.35+.35*Math.sin(time*2+m.ph);g.globalAlpha=a*m.d;const r=m.r*3;g.drawImage(sc22GlowCyan,x-r,y-r,r*2,r*2)}
 g.restore();
}
function forestDrawEnvironment(view,h){
 if(!sc22Forest)sc22ForestInit();
 sc22ForestSky(view,h);sc22ForestFar(view,h);
 if(!sc22Ok('trunkA'))return;
 sc22ForestLayer(0,view,h);sc22ForestRays(view,h,.4,1);sc22ForestLayer(1,view,h);sc22ForestMotes(view,h);sc22ForestRays(view,h,.62,.7);sc22ForestLayer(2,view,h);
}
// 世界层里的萤火（跟随相机附近游走），在平台之后、角色之前画
function sc22ForestFlies(){
 if(!sc22Forest)return;g.save();g.globalCompositeOperation='lighter';
 const view=W/scale,h=H/scale;
 for(const f of sc22Forest.flies){const x=cam+((f.x+Math.sin(time*f.sp+f.ph)*60-cam*.15)%(view+200)+view+200)%(view+200)-100,y=camY+((f.y+Math.cos(time*f.sp*1.3+f.ph)*40)%h+h)%h;
  const a=.5+.5*Math.sin(time*3+f.ph*3);g.globalAlpha=a*.9;g.drawImage(sc22GlowLime,x-9,y-9,18,18);g.globalAlpha=a;g.fillStyle='#f4ffd0';g.fillRect(x-1,y-1,2,2)}
 g.restore();
}
function sc22ForestFront(view,h){
 if(!sc22Forest||!sc22Ok('fg_fern'))return;
 g.save();g.translate(-cam,-camY);sc22ForestFlies();g.restore();
 const px=1.28,py=1.22,gy=600-80+(-(camY-80))*py;
 if(true)return;
 g.save();g.globalAlpha=.92;
 if(gy<h+400)for(const d of sc22Forest.front){const x=d.x-cam*px;if(x<-500||x>view+500)continue;
  if(d.flip){g.save();g.translate(x,0);g.scale(-1,1);sc22Img(d.k,0,gy+d.y+150,d.s);g.restore()}else sc22Img(d.k,x,gy+d.y+150,d.s)}
 const canopy=Math.max(0,Math.min(1,(-camY-500)/900));
 if(canopy>0)for(const d of sc22Forest.high){const x=d.x-cam*px;if(x<-700||x>view+700)continue;
  g.save();g.globalAlpha=.85*canopy;g.translate(x,-30+Math.sin(time*.6+d.x)*4);if(d.flip)g.scale(-1,1);g.scale(1,-1);sc22Img('fg_leaves',0,0,d.s*.8,.5,.15);g.restore()}
 g.restore();
 sc22Vignette(view,h,.5,'2,8,12');
}

let sc22PlatPat=null;
function sc22Patterns(){
 if(sc22PlatPat||!sc22Ok('plat_bark')||!sc22Ok('plat_moss'))return sc22PlatPat;
 const m=new DOMMatrix().scale(1/SC22_R.plat_bark),bark=g.createPattern(SC22.plat_bark,'repeat');bark.setTransform(m);
 const moss=g.createPattern(SC22.plat_moss,'repeat-x');moss.setTransform(new DOMMatrix().scale(1/SC22_R.plat_moss));
 return sc22PlatPat={bark,moss};
}
// 平台：树皮横纹 + 自然下沿 + 苔草顶带 + 受光边；宽平台底下挂苔丝
// 二章平台语言：发光嫩枝＝单向（可从下方跳穿）；粗树干＝实心；藤吊木＝移动；枯菌板＝会碎
function forestDrawTwig22(b){
 const x0=b.x,x1=b.x+b.w,y0=b.y+3,seed=Math.abs(Math.floor(b.x*.71+b.y*.13));
 g.save();g.lineCap='round';
 // 主枝：一头粗一头细，略带弧度
 const rootLeft=seed%2===0,thick=15,thin=8,mid=(x0+x1)/2;
 g.beginPath();
 const a=rootLeft?thick:thin,c=rootLeft?thin:thick;
 g.moveTo(x0-6,y0-a*.25);g.quadraticCurveTo(mid,y0-3,x1+6,y0-c*.25);
 g.lineTo(x1+6,y0+c*.75);g.quadraticCurveTo(mid,y0+(a+c)*.5+3,x0-6,y0+a*.75);g.closePath();
 const gr=g.createLinearGradient(0,y0-6,0,y0+14);gr.addColorStop(0,'#3d7a6c');gr.addColorStop(.4,'#1d4a46');gr.addColorStop(1,'#0a2226');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(160,240,215,.55)';g.lineWidth=1.3;g.beginPath();g.moveTo(x0-4,y0-a*.25+.5);g.quadraticCurveTo(mid,y0-2.5,x1+4,y0-c*.25+.5);g.stroke();
 // 树皮细纹
 g.strokeStyle='rgba(150,235,215,.16)';g.lineWidth=1;g.beginPath();for(let x=x0+12;x<x1-8;x+=26+(seed+x)%13){g.moveTo(x,y0+1);g.lineTo(x+14,y0+3)}g.stroke();
 // 分叉小枝与叶簇
 const twig=(x,dir)=>{g.strokeStyle='#123236';g.lineWidth=3;g.beginPath();g.moveTo(x,y0+4);g.quadraticCurveTo(x+dir*14,y0+12,x+dir*26,y0+22);g.stroke();
  g.fillStyle='#1f5a50';for(let k=0;k<3;k++){g.beginPath();g.ellipse(x+dir*(20+k*5),y0+20+k*4,7,3.2,dir*.6+k*.3,0,7);g.fill()}};
 twig(x0+b.w*.22,-1);twig(x0+b.w*.7,1);
 // 顶面发光芽点：这就是「能从下面跳上来」的统一记号
 const pulse=.65+.35*Math.sin(time*2.2+seed);
 g.globalCompositeOperation='lighter';
 for(let x=x0+10,i=0;x<x1-6;x+=18,i++){const r=1.6+((i+seed)%3)*.5;g.globalAlpha=.7*pulse;g.drawImage(sc22GlowCyan,x-12,y0-15,24,24);g.globalAlpha=1;g.fillStyle='#c9fff0';g.beginPath();g.arc(x,y0-3,r,0,7);g.fill()}
 g.restore();
 // 两端叶簇压住断面
 if(sc22Ok('leaves0')){g.save();g.globalAlpha=.9;sc22Img('leaves0',rootLeft?x1+4:x0-4,y0+2,.16,.5,.6);g.restore()}
}
function forestDrawVineLog22(b){
 const x0=b.x,x1=b.x+b.w,y0=b.y;
 g.save();g.strokeStyle='#2c6a52';g.lineWidth=3;
 for(const x of [x0+16,x1-16]){const sway=Math.sin(time*1.3+x*.01)*6;g.beginPath();g.moveTo(x+sway,y0-260);g.quadraticCurveTo(x+sway*.5,y0-130,x,y0+2);g.stroke();
  g.fillStyle='#3f8f6a';for(let k=1;k<6;k++){const yy=y0-k*44;g.beginPath();g.ellipse(x+sway*(k/6)+((k%2)?5:-5),yy,5,2.4,(k%2)?.5:-.5,0,7);g.fill()}}
 const fade=g.createLinearGradient(0,y0-270,0,y0-170);fade.addColorStop(0,'rgba(5,15,20,1)');fade.addColorStop(1,'rgba(5,15,20,0)');
 g.restore();
}
function forestDrawCrumble22(b){
 const x0=b.x,x1=b.x+b.w,y0=b.y,shake=b.timer>0?Math.sin(time*60)*1.6:0;
 g.save();g.translate(shake,0);
 g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y0);g.quadraticCurveTo(x1-6,y0+b.h*.9,(x0+x1)/2,y0+b.h+6);g.quadraticCurveTo(x0+6,y0+b.h*.9,x0,y0);g.closePath();
 const gr=g.createLinearGradient(0,y0,0,y0+b.h+6);gr.addColorStop(0,'#b9a98a');gr.addColorStop(.3,'#7a6a55');gr.addColorStop(1,'#2c241e');g.fillStyle=gr;g.fill();
 g.strokeStyle='rgba(30,20,14,.85)';g.lineWidth=1.4;g.beginPath();
 for(let x=x0+18;x<x1-10;x+=30){g.moveTo(x,y0);g.lineTo(x+6,y0+8);g.lineTo(x+2,y0+15)}g.stroke();
 g.fillStyle='rgba(240,225,190,.35)';for(let x=x0+10;x<x1-6;x+=22){g.beginPath();g.arc(x,y0+b.h*.5,1.6,0,7);g.fill()}
 g.restore();
}
function forestDrawPlatform(b){
 if(b.twig22&&!b.moving&&!b.crumble){forestDrawTwig22(b);return}
 if(b.crumble&&!b.forestSeal){if(b.gone>0)return;forestDrawCrumble22(b);return}
 if(b.moving)forestDrawVineLog22(b);
 if(b.forestSeal||b.forestArenaWall){g.save();g.strokeStyle=b.forestSeal?'#aaa0d288':'#c2eab799';g.lineWidth=5;g.beginPath();g.moveTo(b.x+4,b.y);g.bezierCurveTo(b.x+29,b.y+b.h*.3,b.x-9,b.y+b.h*.65,b.x+15,b.y+b.h);g.stroke();g.restore();return}
 const pat=sc22Patterns();
 const x0=b.x,x1=b.x+b.w,y0=b.y,depth=b.h>=40?b.h:Math.max(18,b.h+6),tall=b.h>b.w*1.5;
 g.save();g.beginPath();g.moveTo(x0+5,y0);g.lineTo(x1-5,y0);g.quadraticCurveTo(x1+3,y0+2,x1,y0+Math.min(12,depth*.5));
 const n=Math.max(2,Math.round(b.w/55));
 for(let i=n;i>=0;i--){const t=i/n,sag=Math.sin(t*Math.PI)*(tall?0:Math.min(10,b.w*.02)),jit=((Math.abs(Math.floor(b.x*.37+i*53))%9)-4)*.8;g.lineTo(x0+b.w*t,y0+depth+sag+jit-(i===0||i===n?depth*.35:0))}
 g.quadraticCurveTo(x0-3,y0+2,x0+5,y0);g.closePath();
 g.fillStyle=pat?pat.bark:'#193c45';g.fill();
 const sh=g.createLinearGradient(0,y0,0,y0+depth+10);sh.addColorStop(0,'rgba(140,230,210,.10)');sh.addColorStop(.35,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(2,10,12,.55)');g.fillStyle=sh;g.fill();
 if(pat&&!tall)stripX24(SC22.plat_moss,SC22_R.plat_moss,x0-3,y0-14.5,b.w+6,26);
 g.restore();
 if(!tall&&b.h<60){g.save();g.strokeStyle='rgba(6,20,22,.9)';g.lineWidth=2.2;g.beginPath();for(let x=x0+20+(Math.abs(b.x)%23);x<x1-14;x+=46){const l=10+((x*7)%14);g.moveTo(x,y0+depth-2);g.quadraticCurveTo(x+4,y0+depth+l*.5,x-2,y0+depth+l)}g.stroke();g.restore()}
 g.save();g.strokeStyle=b.moving?'#c8ffe0':'#8fe3bb';g.globalAlpha=.55;g.lineWidth=1.4;g.beginPath();g.moveTo(x0+4,y0+.5);g.lineTo(x1-4,y0+.5);g.stroke();g.restore();
 if(!tall&&b.w>160&&b.h<60&&sc22Ok('hmoss')){const n2=Math.floor(b.w/170);for(let i=0;i<n2;i++){const x=x0+60+i*170+((b.x*7+i*31)%40);if(x>x1-40)break;g.save();g.globalAlpha=.85;sc22Img('hmoss',x,y0+depth-6,.55+((i*13+b.x)%5)*.06,.5,0);g.restore()}}
}

// 世界层的大树、古树空腔、钟亭与庭院根环：原来是纯色描边，改成竖纹树皮 + 背光暗面 + 月光边
let sc22BarkV=null;
function sc22Bark(){if(!sc22BarkV&&sc22Ok('bark_v')){sc22BarkV=g.createPattern(SC22.bark_v,'repeat');sc22BarkV.setTransform(new DOMMatrix().scale(1/SC22_R.bark_v))}return sc22BarkV||'#183a40'}
function sc22Limb(path,width,lit=-1){ // path: 回调里画路径；lit = 受光方向（-1 左）
 g.save();g.lineCap='round';g.lineJoin='round';
 g.strokeStyle=sc22Bark();g.lineWidth=width;g.beginPath();path();g.stroke();
 g.strokeStyle='rgba(2,10,12,.42)';g.lineWidth=width*.5;g.translate(-lit*width*.22,0);g.beginPath();path();g.stroke();
 g.translate(lit*width*.22,0);g.strokeStyle='rgba(150,240,225,.38)';g.lineWidth=Math.max(1.5,width*.06);g.translate(lit*width*.44,0);g.beginPath();path();g.stroke();
 g.restore();
}
function forestTrees451(){
 const trees=[{x:335,base:610,top:210,vines:['root-vine']},{x:40,base:200,top:-240,vines:['swamp-vine']},{x:2830,base:300,top:-470,vines:['bridge-vine']},{x:4760,base:-1280,top:-2180,vines:['crown-vine']},{x:75,base:-650,top:-1900,vines:['leaf-1','leaf-2','leaf-3','leaf-4']}];
 for(const t of trees){if(t.x>cam+W/scale+1000||t.x<cam-1600||t.base<camY-100||t.top>camY+H/scale+100)continue;if(t.vines[0]==='leaf-1'&&!forestState.leafTrail451)continue;
  sc22Limb(()=>{g.moveTo(t.x-10,t.base+20);g.bezierCurveTo(t.x+25,t.base-130,t.x-20,t.top+140,t.x,t.top)},92);
  for(const id of t.vines){const v=FOREST_VINES45.find(v=>v.id===id);if(!forestVineActive451(v))continue;const by=v.top-22;
   sc22Limb(()=>{g.moveTo(t.x,by+70);g.bezierCurveTo(t.x+(v.x-t.x)*.25,by-15,v.x-40,by-24,v.x+40,by-18)},26);
   sc22Img('leaves'+(Math.abs(v.x|0)%3),v.x+10,by+20,.62,.5,.8);
  }
  sc22Img('leaves'+(t.x%3),t.x,t.top+70,.9,.5,.85);
 }
}
function forestHollow452(){
 // 预览37：两棵中空古树原来只画到 -470 和 -1980，上下两头都是平切口，悬在半空。
 // 现在树干一直伸到画面外（下接林底、上穿树冠），底部有板根外扩，边缘高光只描两侧。
 for(const [x,w] of [[1660,100],[2635,100]]){
  if(x+w<cam-260||x>cam+W/scale+260)continue;
  const L=()=>{g.moveTo(x-90,960);g.bezierCurveTo(x-34,760,x-18,260,x-30,-470);g.bezierCurveTo(x+40,-870,x-35,-1400,x+10,-1950);g.bezierCurveTo(x+24,-2500,x-14,-3150,x+4,-3900)};
  const R=()=>{g.moveTo(x+w+6,-3900);g.bezierCurveTo(x+w-12,-3150,x+w+22,-2500,x+w,-1980);g.bezierCurveTo(x+w-50,-1360,x+w+40,-840,x+w+10,-470);g.bezierCurveTo(x+w+24,260,x+w+30,760,x+w+96,960)};
  g.save();g.beginPath();L();g.lineTo(x+w+6,-3900);g.bezierCurveTo(x+w-12,-3150,x+w+22,-2500,x+w,-1980);g.bezierCurveTo(x+w-50,-1360,x+w+40,-840,x+w+10,-470);g.bezierCurveTo(x+w+24,260,x+w+30,760,x+w+96,960);g.closePath();
  g.fillStyle=sc22Bark();g.fill();const sh=g.createLinearGradient(x-30,0,x+w+40,0);sh.addColorStop(0,'rgba(150,240,225,.16)');sh.addColorStop(.3,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(2,10,12,.5)');g.fillStyle=sh;g.fill();
  // 树皮纵纹
  g.strokeStyle='rgba(2,14,16,.35)';g.lineWidth=3;for(const f of [.28,.55,.8]){g.beginPath();g.moveTo(x+w*f,-3900);g.bezierCurveTo(x+w*f+14,-2400,x+w*f-16,-900,x+w*f+6,940);g.stroke()}
  g.strokeStyle='rgba(150,240,225,.35)';g.lineWidth=2;g.beginPath();L();g.stroke();g.beginPath();R();g.stroke();g.restore();
 }
 for(const id of ['inner1','inner2','inner3','inner4','inner5','inner6']){const p=platforms.find(b=>b.id===id);if(!p)continue;const anchor=p.x<2150?1740:2650;sc22Limb(()=>{g.moveTo(anchor,p.y+95);g.quadraticCurveTo((anchor+p.x+p.w/2)/2,p.y+26,p.x+p.w/2,p.y+15)},16)}
}
function forestDrawArchitecture447(){
 g.save();g.globalAlpha=.96-.4*Math.max(0,Math.min(1,(player.y-275)/135))*Math.max(0,Math.min(1,(1530-player.x)/230));forestTrees451();g.restore();forestRootDraw454();
 const visible=(x,y,w=500,h=600)=>x+w>cam&&x-w<cam+W/scale&&y+h>camY&&y-h<camY+H/scale;
 // 根系枢纽后面的古树：树皮拱门 + 发光的树洞
 if(visible(870,300)){
  const hol=g.createRadialGradient(880,300,10,880,290,190);hol.addColorStop(0,'rgba(90,200,190,.30)');hol.addColorStop(.55,'rgba(6,24,28,.92)');hol.addColorStop(1,'rgba(6,24,28,0)');
  g.save();g.fillStyle=hol;g.beginPath();g.ellipse(880,290,130,180,0,0,7);g.fill();g.restore();
  g.save();g.lineWidth=30;g.strokeStyle=sc22Bark();g.beginPath();g.ellipse(880,290,138,188,0,Math.PI*.98,Math.PI*2.02);g.stroke();g.strokeStyle='rgba(150,240,225,.35)';g.lineWidth=2;g.beginPath();g.ellipse(880,290,123,173,0,Math.PI*1.05,Math.PI*1.95);g.stroke();g.restore();
  for(const d of [-1,1])sc22Limb(()=>{g.moveTo(880,420);g.bezierCurveTo(880+d*70,220,880+d*220,220,880+d*310,380)},36,d);
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const a=time*.4+i,x=880+Math.sin(a)*70,y=300+Math.cos(a*1.3)*110;g.globalAlpha=.5+.4*Math.sin(time*2+i);g.drawImage(sc22GlowCyan,x-10,y-10,20,20)}g.restore();
 }
 forestHollow452();
 if(visible(2450,-1880,350,400)){sc22Limb(()=>{g.moveTo(2470,-2260);g.bezierCurveTo(2400,-2130,2530,-2060,2430,-1960)},24);for(const d of [-1,1])sc22Limb(()=>{g.moveTo(2430,-1970);g.bezierCurveTo(2430+d*70,-2070,2430+d*130,-2000,2430+d*160,-2150)},18,d);sc22Img('leaves1',2430,-2150,.7,.5,.7)}
 // 林光钟亭：树皮柱 + 叶顶 + 金色钟光
 if(visible(4300,-2100)){
  for(const px of [4253,4408])sc22Limb(()=>{g.moveTo(px,-2000);g.lineTo(px,-2255)},26);
  g.save();g.fillStyle='#0c2a2b';g.beginPath();g.moveTo(4170,-2245);g.quadraticCurveTo(4330,-2420,4490,-2245);g.closePath();g.fill();g.restore();
  sc22Img('leaves2',4330,-2240,.85,.5,.9);
  g.save();g.strokeStyle=forestState.crownBell?'rgba(255,230,150,.85)':'rgba(150,200,190,.5)';g.lineWidth=4;g.beginPath();g.arc(4330,-2250,90,Math.PI,0);g.stroke();
  if(forestState.crownBell){g.globalCompositeOperation='lighter';g.globalAlpha=.5+.2*Math.sin(time*2);g.drawImage(sc22GlowGold,4330-120,-2250-120,240,240)}g.restore();
 }
 // 永夜星庭的根环
 if(visible(6740,-2800,700,600)){
  g.save();g.lineWidth=26;g.strokeStyle=sc22Bark();g.beginPath();g.ellipse(6740,-2900,610,440,0,0,7);g.stroke();
  g.lineWidth=3;g.strokeStyle='rgba(160,240,230,'+(.35+.15*Math.sin(time*1.2))+')';g.beginPath();g.ellipse(6740,-2900,585,418,0,0,7);g.stroke();g.restore();
  for(const x of [6200,7280])sc22Limb(()=>{g.moveTo(x+25,-2720);g.lineTo(x+25,-3170)},50);
 }
}

