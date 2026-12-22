// ================= 预览22：第二章地图整理 =================
// 18 个成对传送门 → 6 座「林间星门」：每个大区域一座，走到就唤醒，之后在任意已唤醒的星门之间往返。
const FOREST_GATES22=FOREST_GATES22_DATA;
let srFreeze22=false;
function srGateAwake22(id){
 const s=forestState,cp=s.checkpoint;
 if(id==='abyss')return !!(s.abyssElite60||s.abyssGate59||s.gates22?.includes('abyss'));
 if(Array.isArray(s.gates22)&&s.gates22.includes(id))return true;
 // 旧存档没有星门记录：按已有进度推断
 return id==='root'?s.sigil||cp!=='entry':id==='heart'?s.heartLit:id==='hollow'?s.windLift||s.vineWallOpened54||cp==='hollow':id==='valve'?s.windLift:id==='crown'?s.crownBell:id==='court'?s.courtLit:id==='grove'?s.rootBloom454:false;
}
function srGateLabel22(gate){return srGateAwake22(gate.id)?'星门 · 选择目的地':'唤醒星门 · '+gate.name}
const gatePanel22=document.createElement('section');gatePanel22.id='gatePanel22';gatePanel22.hidden=true;gatePanel22.setAttribute('role','dialog');gatePanel22.setAttribute('aria-modal','true');gatePanel22.setAttribute('aria-labelledby','gateTitle22');
document.body.appendChild(gatePanel22);KB_PANELS22.unshift('gatePanel22');
function srGateClose22(){gatePanel22.hidden=true;srFreeze22=false;keys={};just={}}
function srGardenOption66(fromId=''){
 const s=forestState;
 if(!s||s.rootBloom454)return null;
 if(!s.windLift&&!s.seed&&!s.rootDoor454&&!s.rootNote454)return null;
 if(!s.seed&&(s.windLift||fromId==='grove'))return {id:'garden',x:480,y:-650,name:'萤火隐庭',note:'园丁支路 · 先取幽蓝林种（随后唤醒枯树庭）',garden:true};
 if(fromId==='grove')return null;
 if(s.seed&&s.windLift&&s.rootClog454)return {id:'garden',x:3340,y:1550,name:'枯树庭',note:'园丁支路 · 水脉与林种齐备 · 种下春天唤醒古树！',garden:true};
 if(s.windLift&&!s.rootClog454)return {id:'garden',x:960,y:900,name:'地下落根门廊',note:'园丁支路 · 清流已至地下 · 潜入击碎枯根障唤醒古树',garden:true};
 return {id:'garden',x:960,y:900,name:'地下落根门廊',note:'园丁支路 · 顺林瀑探访地下根下回廊与枯树庭',garden:true};
}
function srGateTravel22(x,y,name){
 srGateClose22();srGateFlash22=1;tone(660,.25,'sine',.03);setTimeout(()=>tone(990,.35,'sine',.025),120);
 if(y>700&&typeof forestState!=='undefined'&&!forestState.rootDoor454){
  forestState.rootDoor454=true;
  if(typeof forestRootSync454==='function')forestRootSync454();
  forestWrite();
 }
 forestPlace({x,y});forestPortalCooldown=.8;forestToast('已抵达：'+name,3.5);
}
let srGateFlash22=0;
function srGateUse22(gate){
 if(gate.id==='abyss'&&!srGateAwake22('abyss'))return;
 if(!srGateAwake22(gate.id)){
  forestState.gates22=[...new Set([...(forestState.gates22||[]),gate.id])];forestWrite();
  burst(gate.x,gate.y-60,'#bff7e4',26);tone(523,.25,'sine',.03);setTimeout(()=>tone(784,.4,'sine',.03),160);
  forestToast('星门已唤醒 · 以后可以在任意已唤醒的星门之间往返',5);return;
 }
 const opts=FOREST_GATES22.map(g=>({...g,here:g.id===gate.id,awake:srGateAwake22(g.id)}));
 let html='<div class="gate22-card"><h2 id="gateTitle22">林间星门</h2><p>选一座已唤醒的星门。没去过的地方，要先自己走到。</p><div class="gate22-list">';
 for(const o of opts)html+='<button type="button" data-gate22="'+o.id+'"'+(o.here||!o.awake?' disabled':'')+'><b>'+o.name+'</b><small>'+(o.here?'你在这里':o.awake?'可前往':'尚未唤醒')+'</small></button>';
 const garden=srGardenOption66(gate.id);
 if(garden)html+='<button type="button" data-gate22="garden" class="gate22-special"><b>园丁支路 · '+garden.name+'</b><small>'+garden.note+'</small></button>';
 html+='</div><button type="button" class="gate22-close" data-gate22="close">留在这里 <kbd>Esc</kbd></button></div>';
 gatePanel22.dataset.from=gate.id;gatePanel22.innerHTML=html;gatePanel22.hidden=false;srFreeze22=true;keys={};just={};
 (gatePanel22.querySelector('[data-gate22]:not([disabled]):not([data-gate22="close"])')||gatePanel22.querySelector('.gate22-close')).focus();
}
gatePanel22.addEventListener('click',e=>{
 const b=e.target.closest('[data-gate22]');if(!b||b.disabled)return;const id=b.dataset.gate22;
 if(id==='close')return srGateClose22();
 if(id==='garden'){const gOpt=srGardenOption66(gatePanel22.dataset.from||'');if(gOpt)return srGateTravel22(gOpt.x,gOpt.y,gOpt.name);return}
 const g=FOREST_GATES22.find(x=>x.id===id);if(g)srGateTravel22(g.x,g.y,g.name);
});
gatePanel22.addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='Backspace'){e.preventDefault();e.stopPropagation();srGateClose22()}});

/* 星门：两根缠绕的树根拱起，顶上叶冠；唤醒后门内是缓缓旋转的星光薄膜 */
function forestDrawPortal448(gate){
 const awake=srGateAwake22(gate.id),x=gate.x,y=gate.y;g.save();
 const pulse=.5+.5*Math.sin(time*1.4+x*.01);
 // 地面光池与根座
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=awake?.38+.12*pulse:.12;g.drawImage(sc22GlowCyan,x-110,y-40,220,70);g.restore();
 for(const d of [-1,1])sc22Limb(()=>{g.moveTo(x+d*58,y+4);g.bezierCurveTo(x+d*60,y-60,x+d*52,y-120,x+d*10,y-150)},18,d);
 sc22Limb(()=>{g.moveTo(x-14,y-146);g.quadraticCurveTo(x,y-160,x+14,y-146)},12);
 sc22Img('leaves'+(Math.abs(x|0)%3),x,y-132,.42,.5,.8);
 if(sc22Ok('vine0')){sc22Img('vine0',x-40,y-128,.5,.5,0);sc22Img('vine1',x+44,y-120,.42,.5,0)}
 // 薄膜
 g.save();g.beginPath();g.ellipse(x,y-70,42,72,0,0,7);g.clip();
 if(awake){
  const m=g.createRadialGradient(x,y-70,4,x,y-70,80);m.addColorStop(0,'rgba(220,255,245,.55)');m.addColorStop(.5,'rgba(110,220,210,.28)');m.addColorStop(1,'rgba(60,150,160,.05)');g.fillStyle=m;g.fillRect(x-45,y-145,90,150);
  g.globalCompositeOperation='lighter';
  for(let i=0;i<14;i++){const a=time*.8+i*.45,r=10+(i*7)%34;g.globalAlpha=.5+.4*Math.sin(time*3+i);g.drawImage(sc22GlowCyan,x+Math.cos(a)*r*.7-6,y-70+Math.sin(a)*r*1.1-6,12,12)}
 }else{g.fillStyle='rgba(6,20,24,.55)';g.fillRect(x-45,y-145,90,150);g.strokeStyle='rgba(120,170,160,.35)';g.lineWidth=2;for(const d of [-1,1]){g.beginPath();g.moveTo(x+d*30,y-8);g.bezierCurveTo(x-d*20,y-50,x+d*24,y-90,x-d*16,y-136);g.stroke()}}
 g.restore();
 // 根座上的三颗符石
 for(let i=-1;i<=1;i++){const sx=x+i*26,sy=y-6;g.fillStyle='#163238';g.beginPath();g.ellipse(sx,sy,9,6,0,0,7);g.fill();g.fillStyle=awake?`rgba(170,255,230,${.6+.4*Math.sin(time*2+i)})`:'rgba(120,160,150,.35)';g.fillRect(sx-1.5,sy-3,3,4)}
 if(Math.abs(player.x+14-x)<140&&Math.abs(player.y+player.h-y)<100){g.font='600 12px system-ui';g.textAlign='center';g.fillStyle=awake?'#c9fff0':'#9fbdb4';forestLabel60((awake?'星门 · ':'沉睡的星门 · ')+gate.name,x,y-176,x,y)}
 g.restore();
}

/* 存档点「萤火灯花」：当前星灯盛开、发光、萤火环绕；其他星灯半开 */
function forestDrawLantern448(cp){
 const lit=forestState.checkpoint===cp.id,x=cp.x,y=cp.y,open=lit?1:.35,t=time;g.save();
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=lit?.5+.1*Math.sin(t*1.5):.16;g.drawImage(sc22GlowGold,x-90,y-50,180,80);g.restore();
 sc22Limb(()=>{g.moveTo(x-6,y+2);g.bezierCurveTo(x-20,y-40,x+16,y-70,x,y-104)},9);
 for(const d of [-1,1]){g.fillStyle='#1f5a48';g.beginPath();g.ellipse(x+d*15,y-30-d*6,15,5,d*.6,0,7);g.fill();g.strokeStyle='rgba(160,240,200,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x+d*4,y-28);g.lineTo(x+d*26,y-36-d*4);g.stroke()}
 const fy=y-112;
 // 花瓣
 for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*(.32+.22*open),len=18+10*open;g.save();g.translate(x,fy);g.rotate(a+Math.PI/2);
  const pg=g.createLinearGradient(0,0,0,-len);pg.addColorStop(0,lit?'#fff3c0':'#9fd7c0');pg.addColorStop(1,lit?'#ffd36e':'#3e8c79');g.fillStyle=pg;
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-8,-len*.6,0,-len);g.quadraticCurveTo(8,-len*.6,0,0);g.fill();g.restore()}
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=lit?.95:.45;const r=lit?34:20;g.drawImage(lit?sc22GlowGold:sc22GlowCyan,x-r,fy-r-4,r*2,r*2);g.restore();
 g.fillStyle=lit?'#fffbe6':'#cfeee0';g.beginPath();g.arc(x,fy-4,4.5,0,7);g.fill();
 if(lit){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const a=t*.9+i*1.26,fx=x+Math.cos(a)*34,fy2=fy+Math.sin(a*1.3)*22;g.globalAlpha=.6+.4*Math.sin(t*3+i);g.drawImage(sc22GlowLime,fx-6,fy2-6,12,12)}g.restore()}
 if(Math.abs(player.x+14-x)<160&&Math.abs(player.y+player.h-y)<110){g.font='600 12px system-ui';g.textAlign='center';g.fillStyle=lit?'#ffeec0':'#bfdccf';forestLabel60(FOREST_CP_NAMES[cp.id]+' · 星灯',x,y-150,x,y)}
 g.restore();
}

// 第一次站上发光嫩枝时提示一次：嫩枝能从下方跳穿，粗树干是实心的
let srTwigHinted22=false;try{srTwigHinted22=localStorage.getItem('stardust_twig22')==='1'}catch(e){}
function srTwigHint22(){
 if(srTwigHinted22||level!==1||!player.on)return;
 const b=platforms.find(b=>b.twig22&&Math.abs(player.y+player.h-b.y)<2&&player.x+player.w>b.x&&player.x<b.x+b.w);
 if(!b)return;srTwigHinted22=true;try{localStorage.setItem('stardust_twig22','1')}catch(e){}
 forestToast('长着嫩芽的细枝可以从下方直接跳上来；长苔的粗树干是实心的',4.2);
}
