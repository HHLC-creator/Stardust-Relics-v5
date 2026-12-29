// 星庭只借用角色画笔、音量与键位。地图、背包、计时和练习珠都随场景销毁。
const morning96=(()=>{
 const root=document.createElement('dialog');
 root.id='morning96';root.setAttribute('aria-label','序章 · 星庭初醒');
 const skip='跳过序章 → 月影遗迹';
 root.innerHTML=`<canvas></canvas><aside class="paper"></aside>
 <header class="paper" aria-live="polite"><small></small><span></span></header>
 <nav><button data-go="skip">${skip}</button><button data-go="pause">暂停</button></nav>
 <footer></footer><section hidden><article class="paper">序章 · 星庭初醒
 <button data-go="pause">继续游玩</button><button data-go="skip">${skip}</button>
 <button data-go="reset">从晨光中重新醒来</button><button data-go="home">返回选章大厅</button></article></section>`;
 document.body.append(root);
 const $=s=>root.querySelector(s),cv=$('canvas'),ctx=cv.getContext('2d',{alpha:false});
 const sky=new Image();sky.src='assets/img/prologue/morning_meadow.webp';
 const track=new Audio();track.loop=true;track.preload='none';track.src='assets/audio/prologue-morning.mp3';
 const doneKey='stardust_prologue96_done';
 let prologueDone96=false;
 try{prologueDone96=localStorage.getItem(doneKey)==='1'}catch{}
 let s=null,raf=0,lastFrame=0,view=1067,paused=false,leaving=false,terrain=null;
 const held=new Map(),down=a=>{for(const v of held.values())if(v===a)return true;return false};
 const names={left:'◀',right:'▶',heal:'星露',focus:'凝息',interact:'交互',ranged:'远射',attack:'挥剑',dash:'冲刺',jump:'跳跃'};
 const key=a=>root.classList.contains('touch')?names[a]:actionLabel97(a);
 const ground=438,slabs=[[0,438,304],[304,398,122],[426,438,904],[1420,438,1180],[462,348,131]];
 const fresh=()=>({x:80,y:ground,v:0,vx:0,coyote:.115,buffer:0,airDash:true,face:1,t:0,on:true,jumps:0,dash:0,cool:0,slash:0,shot:0,
  hp:3,en:0,bottle:1,focus:0,trial:false,open:false,vine:true,doll:3,flash:0,balls:[],flecks:[],
  pearls:[[186,412],[347,371],[491,319],[560,318],[636,406]],count:0,returning:0,pose:newHero96(),cam:0});
 function fit(){
  view=Math.min(1600,Math.max(660,600*innerWidth/innerHeight));
  cv.width=Math.round(view);cv.height=600;
  const ratio=view/600;
  cv.style.width=Math.min(innerWidth,innerHeight*ratio)+'px';cv.style.height=Math.min(innerHeight,innerWidth/ratio)+'px';
  cv.style.margin='auto';
 }
 addEventListener('resize',()=>{if(s)fit()});
 function clearInput(){
  held.clear();
  for(const b of root.querySelectorAll('.active96'))b.classList.remove('active96')
 }
 function start(){
  if(s)return;
  document.body.dataset.uiTheme='day';initAudio();s=fresh();held.clear();paused=leaving=false;fit();
  root.classList.toggle('touch',matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0);
  menu.classList.add('hide');syncTitleBgm43();resetButtons();
  root.showModal();root.focus();setBgmLevel69(track,0);track.play().catch(()=>{});
  lastFrame=performance.now();terrain=bake();frame(lastFrame);
 }
 function pause(value){
  if(leaving||!s)return;
  paused=value;clearInput();$('section').hidden=!value;
  if(value){track.pause();$('section button').focus()}
  else{root.focus();lastFrame=performance.now();track.play().catch(()=>{})}
 }
 function leave(mode){
  if(!s||leaving)return;
  leaving=true;clearInput();root.classList.add('leaving');
  const begin=performance.now(),gain=bgmLevels69.get(track)||0;
  cancelAnimationFrame(raf);
  function fade(now){
   const k=Math.max(0,1-(now-begin)/420);setBgmLevel69(track,gain*k);
   if(k>0){raf=requestAnimationFrame(fade);return}
   track.pause();track.currentTime=0;bgmLevels69.delete(track);
   root.close();root.classList.remove('leaving');$('section').hidden=true;
   s=terrain=null;cv.width=1;clearDuck69();resetButtons();
   if(mode==='home'||mode==='dev'){menu21.returnMorning();if(mode==='dev')devTools.show(true);return}
   prologueDone96=true;try{localStorage.setItem(doneKey,'1')}catch{}
   menu21.launch({chapter:0,resume:!!moonLoad(),skipped96:mode==='skip'},{direct:true});
  }
  raf=requestAnimationFrame(fade);
 }
 root.addEventListener('cancel',e=>{e.preventDefault();pause(!paused)});
 root.onclick=e=>{
  const a=e.target.dataset.go;
  if(a==='pause')pause(!paused);
  else if(a==='reset'&&!leaving){s=fresh();track.currentTime=0;pause(false)}
  else if(a)leave(a);
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&s)pause(true)});
 addEventListener('blur',()=>{if(s)clearInput()});
 UIManager.register('morning96',{priority:110,visible:()=>root.open,initial:()=>root,
  back:()=>pause(!paused),onKey(e){
   if(leaving)return true;
   if(e.code==='F9'){leave('dev');return true}
   if(paused)return false;
   if(e.code==='Escape'){pause(true);return true}
   if(!e.repeat)press(e.code,({KeyF:'focus',KeyR:'interact'})[e.code]||km[e.code]);
   return true;
  }});
 addEventListener('keyup',e=>held.delete(e.code),true);
 for(const [action,label] of Object.entries(names)){
  const b=document.createElement('button');b.dataset.action=action;b.textContent=label;$('footer').append(b);
  b.onpointerdown=e=>{e.preventDefault();b.classList.add('active96');b.setPointerCapture(e.pointerId);press(e.pointerId,action)};
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{b.classList.remove('active96');held.delete(e.pointerId)};
 }
 function press(id,a){
  if(!s||paused||leaving||!a)return;
  held.set(id,a);
  if(s.returning>0)return;
  if(a==='jump')s.buffer=.14;
  if(a==='dash'&&s.cool<=0&&(s.on||s.airDash)){sfx('dash');s.airDash=false;s.dash=s.cool=.24;s.v=0;s.face=down('right')?1:down('left')?-1:s.face}
  if(a==='attack'&&s.slash<=0){
   sfx('slash');s.slash=.26;
   if(s.vine&&s.x>=640&&s.face>0&&s.y>310){s.vine=false;burst96(720,371,'✦',14)}
   else if(!s.vine&&Math.abs(981-s.x)<83&&s.y>364)hit();
  }
  if(a==='ranged')fire();
  if(a==='heal'&&s.trial&&s.bottle){sfx('heal');s.bottle=0;s.en=4;burst96(s.x,s.y-46,'星能 +4',10)}
  if(a==='interact'&&s.open&&s.x>=2360)leave('finish');
 }
 function fire(){if(s.shot<=0){sfx('ranged');s.shot=.34;s.balls.push({x:s.x,y:s.y-25,v:s.face*535})}}
 function hit(){if(!s.doll)return;sfx('impact');s.doll--;s.flash=.15;burst96(981,380,'−10',s.doll?4:18)}
 function burst96(x,y,label,n){
  for(let i=0;i<=n;i++)s.flecks.push({x,y,vx:i?Math.cos(i*4)*70:0,vy:i?Math.sin(i*4)*80:-48,t:i?.48:.84,label:i?'':label});
 }
 function step(dt){
  s.t+=dt;
  for(const k of ['flash','cool','shot','slash'])s[k]=Math.max(0,s[k]-dt);
  if(s.returning>0){
   s.returning=Math.max(0,s.returning-dt);
   const k=s.returning/.65;
   s.x=1250+(s.fallX-1250)*k;s.y=ground+72*k-95*Math.sin(Math.PI*k);
   if(!k){s.buffer=s.v=s.vx=s.jumps=0;s.on=s.airDash=true}
  }else{
   const dir=Number(down('right'))-Number(down('left'));
   if(dir&&!s.dash)s.face=dir;
   if(s.dash&&s.y>ground&&s.y<ground+35&&s.x>=1330&&s.x<1420)s.y=ground;
   s.coyote=s.on?.115:Math.max(0,s.coyote-dt);
   if(s.buffer>0&&!s.dash&&(s.coyote||s.jumps<2)){
    const first=s.coyote>0;
    sfx(first?'jump':'double_jump');s.jumps=first?1:2;
    s.v=first?-610:-565;s.buffer=s.coyote=0;s.on=false;
   }
   s.buffer=Math.max(0,s.buffer-dt);
   const dashTime=Math.min(s.dash,dt);
   s.dash-=dashTime;
   if(dashTime)s.vx=s.face*770;
   else s.vx+=(dir*275-s.vx)*Math.min(1,dt*(dir?18:23));
   if(!dir&&Math.abs(s.vx)<1)s.vx=0;
   const prev=s.y;
   s.x=Math.max(28,Math.min(s.x+s.vx*(dashTime||dt),s.vine?698:s.doll?1134:!s.open?2080:2530));
   if(s.y>398&&s.x>=304&&s.x<=426)s.x=s.x<360?303.99:426.01;
   if(!dashTime){s.v=Math.min(1050,s.v+(s.v<0?(down('jump')?1500:2650):2350)*dt);s.y+=s.v*dt}
   s.on=false;
   for(const [x,y,w] of slabs){
    if(s.x>=x&&s.x<=x+w&&prev<=y&&s.y>=y&&s.v>=0){
     s.y=y;s.v=0;s.jumps=0;s.on=true;if(!dashTime)s.airDash=true;
    }
   }
   if(s.x>=1420&&s.y>ground&&prev>ground)s.x=1419;
   if(s.y>ground+72){sfx('bounce');s.returning=.65;s.fallX=s.x;s.dash=0;burst96(s.x,s.y-35,'白雾托住了你',8)}
   if(!s.trial&&s.x>=1680){
    s.trial=true;s.hp=2;s.en=0;s.bottle=1;s.dash=0;burst96(s.x,s.y-40,'试炼 · −1 ♥',9);
   }
   if(s.trial&&!s.open&&s.en===4){
    s.focus=down('focus')&&s.on&&!s.vx?s.focus+dt:0;
    if(s.focus>=.9){sfx('mend_bloom');s.hp=3;s.en=s.focus=0;s.open=true;burst96(s.x,s.y-58,'♥ +1',16);burst96(2110,330,'✦',18)}
   }
   if(down('ranged'))fire();
   for(const b of s.balls){
    b.x+=b.v*dt;
    if(s.vine&&b.x>=710)b.dead=true;
    if(!s.vine&&s.doll&&Math.abs(b.x-981)<29&&b.y>=379){hit();b.dead=true}
   }
   s.balls=s.balls.filter(b=>!b.dead&&b.x>0&&b.x<2600);
   for(const p of s.pearls)if(!p[2]&&Math.hypot(s.x-p[0],s.y-26-p[1])<37){
    p[2]=true;sfx('collect');s.count++;burst96(p[0],p[1],'✦',6)
   }
  }
  for(const f of s.flecks){f.x+=f.vx*dt;f.y+=f.vy*dt;f.t-=dt}
  s.flecks=s.flecks.filter(f=>f.t>0);
  s.cam+=(Math.max(0,Math.min(2600-view,s.x-view*.36))-s.cam)*(1-Math.exp(-8*dt));
 }
 function hints(){
  const k=key,x=s.x,touch=root.classList.contains('touch');
  const code=(x<620?0:x<1180?1:x<1245?2:x<1420?3:x<2220?4:x<2360?5:6)+'/'+s.open+'/'+s.trial+'/'+s.vine+'/'+s.doll+'/'+s.hp+'/'+s.en+'/'+s.count;
  if(code===s.hint)return;
  s.hint=code;
  const [act,copy]=s.open&&x>=2220?['Ⅴ　晨曦月门',x>=2360?'['+k('interact')+'] 推开古月门 · 启程前往月影遗迹':'沿着晨光，走近古月门 →']:
   s.trial?['Ⅳ　星露与凝息',s.open?'封印已开 · 向右前往古月门 →':s.bottle?
    k('heal')+' 喝星露瓶 → 星能 +4（补蓝格，不回血）':
    '站定按住 '+k('focus')+(touch?'':' 凝息聚愈')+' → 消耗 4 格星能恢复 1 颗红心']:
   x>=1180?['Ⅲ　星闪冲刺',x>=1420?'越过浅涧了 · 走进花丛 →':x<1245?'走近岸边的金色箭头 →':touch?'在岸边点冲刺向右越涧 · 空中也可以':'岸边按 '+k('dash')+' 向右冲刺 · 空中也可以']:
   x>=620?['Ⅱ　星藤与木偶',s.vine?(touch?'靠近星藤 · 点挥剑斩开':'靠近星藤 · '+k('attack')+' 挥剑斩开'):s.doll?(touch?'点挥剑近战，或按住远射击破木偶':k('attack')+' 近战挥剑　'+k('ranged')+' 远射星弹 · 击破木偶'):'结界消散 · 继续向右 →']:
   ['序章 · 星庭初醒',touch?'◀ ▶ 移动　点跳跃，空中再点一次二段跳':k('left')+' / '+k('right')+' 移动　'+k('jump')+' 跳跃 · 空中再按一次二段跳'];
  for(const b of root.querySelectorAll('footer button')){
   const a=b.dataset.action;
   b.disabled=({attack:x<620,ranged:x<620,dash:x<1180,heal:!s.trial,focus:!s.trial,interact:!s.open||x<2360})[a]||false;
  }
  if($('header span').textContent!==copy){$('header small').textContent=act;$('header span').textContent=copy}
  const hud='<b>'+('♥'.repeat(s.hp)+'♡'.repeat(3-s.hp))+'</b>　✦ '+s.count+'<br><i>'+('▰'.repeat(s.en)+'▱'.repeat(4-s.en))+'</i>　星露 '+s.bottle+'/2';
  if(s.hud!==hud){s.hud=hud;$('aside').innerHTML=hud}
 }

 function disk(x,y,r,color,ry=r,angle=0,c=ctx){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,ry,angle,0,Math.PI*2);c.fill()
 }
 function ring(x,y,r,w,col,start=0,end=Math.PI*2,c=ctx){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,start,end);c.stroke()
 }
 function rect(c,x,y,w,h,r,color,line){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
  if(line){c.strokeStyle=line;c.lineWidth=1.4;c.stroke()}
 }
 function glow(x,y,r,color){
  const grad=ctx.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,color);grad.addColorStop(1,'#fffac400');disk(x,y,r,grad)
 }
 function text96(txt,x,y){
  ctx.font='bold 16px system-ui';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#fff9dc';ctx.strokeText(txt,x,y);
  ctx.fillStyle='#78492a';ctx.fillText(txt,x,y)
 }
 function bake(){
  const sheet=document.createElement('canvas');sheet.width=2600;sheet.height=600;
  const c=sheet.getContext('2d');
  for(const [x,y,w] of slabs){
   const h=y===348?31:220;
   const stone=c.createLinearGradient(0,y,0,y+h);
   stone.addColorStop(0,'#fffce7');stone.addColorStop(.4,'#efe3c3');stone.addColorStop(1,'#c4d5a4');
   const n=Math.round(w/110),u=w/n;
   for(let j=0;j<n;j++){
    const a=x+j*u;
    rect(c,a,y,u,h,9,stone,'#d4b376');
    if(h>40){
     rect(c,a+7,y+24,u-14,h-36,15,'#fff8da44','#e6ce99');
     for(let i=0;i<4;i++)disk(a+u/2+8*Math.cos(i*1.57),y+55+8*Math.sin(i*1.57),8,'#dac694',3,i*1.57,c);
     ring(a+u/2,y+55,20,1,'#dbc487',0,7,c);
    }
   }
   rect(c,x,y,w,16,7,'#fffbe2','#d9b572');
   rect(c,x,y-3,w,8,4,'#9ec957');
   for(let i=5;i<w-4;i+=5){
    const a=Math.sin(i*54);
    disk(x+i,y-3,3,a>0?'#73b45e':'#bddb55',6+3*a,a,c);
    if(i%35===0)for(let j=0;j<3+3*Math.sin(i*8);j++){
     disk(x+i+Math.sin(j+i)*5,y+6+j*6,3.5,j%2?'#93c25f':'#6fa754',6,j*.7+i,c)
    }
   }
  }
  return sheet
 }
 function flower(x,y,size){
  const a=.24*Math.sin(s.t*2+x);
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(size,size);
  rect(ctx,-1,-18,2,18,1,'#609b50');disk(4,-7,6,'#86bc51',2,-.6);
  for(let i=0;i<5;i++)disk(4*Math.cos(i*1.257),-18+4*Math.sin(i*1.257),3,x%3?'#fffce1':'#ffad93');
  disk(0,-18,2.5,'#edb23e');ctx.restore()
 }
 function sky96(){
  const w=Math.max(1260,view*1.16),h=w*9/16;
  ctx.fillStyle='#fff2cb';ctx.fillRect(0,0,view,600);
  if(sky.naturalWidth)ctx.drawImage(sky,-s.cam*(w-view)/(2600-view),.6*(600-h),w,h);
  for(let i=0;i<5;i++){
   const x=view*(.32+i*.18)+12*Math.sin(i+s.t*.3);
   ctx.fillStyle=i%2?'#fff8bd16':'#fff8ce2b';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+32+i*9,0);
   ctx.lineTo(x-200,530);ctx.lineTo(x-350,530);ctx.fill()
  }
  for(let i=0;i<42;i++){
   const x=((i*173+s.t*12-s.cam*.12+view)%view),y=(i*139+s.t*7)%465+8*Math.sin(s.t+i);
   disk(x,y,i%4?1.8:5,'#fffde3cf',2,Math.sin(i+s.t));
   if(!(i%4))disk(x-3,y+4,1,'#fffce2bc',5,.55)
  }
 }
 function door(){
  ctx.save();ctx.translate(2440,334);
  glow(0,0,171,s.open?'#fffbdc':'#fff7cf99');
  disk(0,0,89,s.open?'#fffbdaca':'#a6c89577');
  ring(0,0,97,23,'#fff6d7');for(const r of [85,90,104,109])ring(0,0,r,2,'#dcad63');
  for(let i=0;i<24;i++){ctx.rotate(Math.PI/12);disk(0,-97,3,'#c79d54',7)}
  for(const a of [-100,100]){
   rect(ctx,a-15,0,30,104,5,'#fff6dd','#d5b26e');
   for(const y of [-5,84])rect(ctx,a-22,y,44,18,4,'#fffbe3','#d5b26e')
  }
  ring(0,-12,36,7,'#edbf65',-.15,4.18);disk(9,-22,6,'#fff',16);disk(9,-22,16,'#fff',4);
  if(s.open)for(let i=0;i<22;i++)disk(63*Math.sin(i*7),82-(i*27+s.t*36)%155,2,'#fff',5);
  ctx.restore()
 }
 function gate(x,vine){
  if(x<s.cam-85||x>s.cam+view+85)return;
  glow(x,366,82,'#ffffd5ca');
  for(let j=-1;j<=1;j++){
   for(let i=0;i<25;i++){
    const a=j*9+Math.sin(i*.4+s.t+j)*7;
    disk(x+a,435-i*6,vine?4:2,vine?'#78b457':'#fffbd0',5);
    if(vine&&i%3===0)disk(x+2*a,435-i*6,11,i%2?'#cede60':'#91c76b',4,i)
   }
  }
  ring(x,330,15,3,'#ffdb72');disk(x,330,5,'white',20);disk(x,330,18,'white',4)
 }
 function draw(){
  const t=s.t;sky96();ctx.save();ctx.translate(-Math.round(s.cam),0);
  if(s.cam<1590&&s.cam+view>1260)for(let i=0;i<22;i++)disk(1435+Math.sin(i*4+t*.6)*100,533+i*3+Math.sin(i+t)*12,80,'#fffef5ab',46);
  if(s.cam+view>2260)door();ctx.drawImage(terrain,0,0);
  for(const [x,y,w] of slabs)for(let i=22;i<w;i+=47){
   const a=x+i+8*Math.sin(i);
   if(a>s.cam-20&&a<s.cam+view+20)flower(a,y-4,.76+.28*Math.sin(i*3))
  }
  for(const [x,y,taken] of s.pearls)if(!taken){
   const b=y+4*Math.sin(t*3+x);glow(x,b,27,'#ffeb68');disk(x,b,8,'#fff');disk(x,b,6,'#ffcb4f');disk(x-2,b-2,2,'#fff')
  }
  if(s.vine)gate(720,true);
  if(s.doll&&s.cam+view>885){
   gate(1156,false);
   const y=410+3*Math.sin(3*t);
   disk(981,434,36,'#50804c55',6);disk(981,y,34,s.flash?'white':'#69d4be',27);
   disk(972,y-12,11,'#ffffff80',5,-.35);disk(988,y-30,11,'#85ba4a',5,-.55);disk(973,y-29,9,'#acd84f',4,.45);
   for(const a of [-1,1]){disk(981+a*11,y,3,'#295561',5);disk(981+a*19,y+7,5,'#ffa99f',3)}
   ring(981,y+4,5,2,'#326461',0,Math.PI);text96('晨露软泥木偶',981,349);
   for(let i=0;i<3;i++)rect(ctx,950+i*22,357,20,6,3,i<s.doll?'#f28b69':'#fff5da')
  }
  for(const b of s.balls){glow(b.x,b.y,22,'#4ad8ff');disk(b.x,b.y,10,'#fff',5)}
  if(!s.open&&s.cam+view>1600){gate(2105,false);glow(1680,415,65,'#fff2ad');flower(1680,437,2.6);
   for(let i=-2;i<=2;i++)disk(1680+i*14,431,4,'#e98269',13,i*.32)}
  const x=s.x,y=s.y;
  if(x>1080&&x<1420){
   const h=397+4*Math.sin(t*4);
   ctx.beginPath();ctx.moveTo(1268,h-10);ctx.lineTo(1283,h);ctx.lineTo(1268,h+10);
   ctx.lineWidth=6;ctx.strokeStyle='#fffdf0';ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle='#d49636';ctx.stroke()
  }
  if(s.on)disk(x,y,20,'#5f77494a',4);
  if(s.focus){glow(x,y-25,68,'#91ecff');ring(x,y-24,35,5,'#2dafcc',-1.57,-1.57+Math.PI*2*s.focus/.9)}
  ctx.save();ctx.translate(x,y);ctx.scale(1.36,1.36);ctx.translate(-x,-y);
  drawMorningHero96(ctx,{x:x-14,y:y-44,w:28,h:44,vx:s.vx||0,vy:s.v,face:s.face,on:s.on,hp:s.hp,dash:s.dash,attack:s.slash},s.pose,t);
  ctx.restore();
  for(const f of s.flecks){ctx.globalAlpha=Math.min(1,f.t*4);if(f.label)text96(f.label,f.x,f.y);else disk(f.x,f.y,3,'#fff9ae')}
  ctx.restore();hints()
 }
 function frame(now){
  let delta=Math.min(.06,(now-lastFrame)/1000);lastFrame=now;
  if(!paused){
   while(delta>0){const dt=Math.min(delta,1/120);step(dt);delta-=dt}
   if(s.t<1)setBgmLevel69(track,.68*Math.min(1,s.t/.8));
   draw()
  }
  raf=requestAnimationFrame(frame)
 }
 return {start,get active(){return !!s},get done(){return prologueDone96},
  audio:()=>({paused:track.paused,loop:track.loop,position:track.currentTime,volume:track.volume}),
  probe:()=>s&&({x:s.x,y:s.y,hp:s.hp,en:s.en,bottle:s.bottle,doll:s.doll,vine:s.vine,open:s.open,returning:s.returning,paused,music:!track.paused,volume:track.volume})};
})();
