// Rendering extension for the full factory. Append after forge-factory04.js.
// It reads region state but never changes geometry, time, RNG, save data or camera.
const forgeLandmarkBase04=forgeLandmark460;
const forgeHashArt04=n=>{const v=Math.sin(n*12.9898+31.739)*43758.5453;return v-Math.floor(v)};
function forgeArchArt04(x,y,w,h,fill,edge){
 g.fillStyle=fill;g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w*.40);g.bezierCurveTo(x,y-w*.06,x+w,y-w*.06,x+w,y+w*.40);g.lineTo(x+w,y+h);g.closePath();g.fill();
 if(edge){g.strokeStyle=edge;g.lineWidth=3;g.beginPath();g.moveTo(x+4,y+h);g.lineTo(x+4,y+w*.40);g.bezierCurveTo(x+4,y,x+w-4,y,x+w-4,y+w*.40);g.lineTo(x+w-4,y+h);g.stroke();}
}
function forgeGlowArt04(x,y,r,col,strength=1){
 const z=g.createRadialGradient(x,y,4,x,y,r);z.addColorStop(0,col);z.addColorStop(1,'#00000000');g.save();g.globalAlpha=strength;g.fillStyle=z;g.fillRect(x-r,y-r,r*2,r*2);g.restore();
}
function forgePipeArt04(points,pal,width=14){
 forgeLine460(points,'#11202ad9',width+6);forgeLine460(points,pal,width);forgeLine460(points.map(([x,y])=>[x-width*.22,y-width*.22]),'#c4c5a52b',2);
 for(let i=1;i<points.length-1;i++){const [x,y]=points[i];g.fillStyle='#2f444a';g.beginPath();g.arc(x,y,width*.65,0,7);g.fill();g.strokeStyle='#8c9b8b66';g.lineWidth=2;g.stroke();}
}
function forgeWindowArt04(x,y,w,h,pal,lit){
 forgeArchArt04(x,y,w,h,'#102633',pal[1]+'45');
 if(lit){const light=g.createLinearGradient(0,y,0,y+h);light.addColorStop(0,pal[2]+'71');light.addColorStop(1,pal[2]+'0d');forgeArchArt04(x+8,y+9,w-16,h-15,light);}
 for(let i=1;i<4;i++)forgeLine460([[x+i*w/4,y+18],[x+i*w/4,y+h]],'#536a6d77',4);
 forgeLine460([[x+2,y+h*.56],[x+w-2,y+h*.56]],'#7e929155',3);
 forgePlate460(x-9,y+h,w+18,13,'#2f454c',2);forgePlate460(x-9,y+h,w+18,3,'#8a9f9455',1);
}
function forgeRoomSkinArt04(q){
 const p=forgePalette460[q.district],on=forge460.power,hash=forgeHashArt04;
 g.save();g.translate(q.x,q.f);
 // Room-wide relief lives behind all authored platforms. Sparse masonry and seams
 // have low contrast so they cannot masquerade as cyan collision-box outlines.
 g.strokeStyle=p[1]+'10';g.lineWidth=1;
 for(let row=0;row<5;row++){const yy=-690+row*118,offset=(row%2)*91;for(let xx=30+offset;xx<1780;xx+=183){g.beginPath();g.moveTo(xx,yy);g.lineTo(Math.min(xx+160,1760),yy);g.moveTo(xx,yy);g.lineTo(xx,yy+75+hash(q.id*70+xx)*20);g.stroke();}}
 // Rounded ribs rise from a concrete plinth rather than floating in screen space.
 for(const xx of [45,1710]){
  forgePlate460(xx,-675,37,675,'#14293299',12);forgePlate460(xx+3,-665,5,645,p[1]+'2b',2);
  for(const yy of [-555,-220]){forgePlate460(xx-10,yy,57,16,'#364b50',4);g.fillStyle=p[1]+'88';g.beginPath();g.arc(xx+2,yy+8,2,0,7);g.fill();}
 }
 const watery=['water','coolant'].includes(q.district),warm=['core','forge','heart','mine'].includes(q.district);
 // An upper clerestory opens the blank right half of the room without adding
 // fake ledges under the player. Its shadows are wall-bound, not foreground.
 if(q.landmark!=='vista'){
  const wx=800+(q.id%3)*28,ww=390+(q.id%2)*85;
  forgeWindowArt04(wx,-665,ww,230,p,on||q.district==='living'||q.id===0);
  if(q.id%2===0)forgeWindowArt04(1360,-630,210,260,p,on);
  if(on||q.district==='living'){
   g.save();g.globalAlpha=.07;g.fillStyle=p[2];g.beginPath();g.moveTo(wx+20,-610);g.lineTo(wx+ww-10,-610);g.lineTo(wx+ww+190,-95);g.lineTo(wx-10,-95);g.fill();g.restore();
  }
 }
 // Different service networks give each district a recognizable continuous line.
 const pipeCol=watery?'#668e92':warm?'#817965':'#627984';
 const py=-490-(q.id%3)*42;
 forgePipeArt04([[740,py],[1540,py],[1540,-290],[1685,-290]],pipeCol,watery?17:11);
 for(const xx of [770,1150,1510]){forgePlate460(xx-4,py-12,8,24,'#a4b0a16a',3);}
 // A real lamp housing: warm top-left, lower-right shadow and bounded bloom.
 const lx=1565,ly=-355;
 forgeLine460([[lx,-290],[lx,ly+12]],'#6d807c',3);forgePlate460(lx-18,ly-16,36,38,'#1a2e38',10);forgePlate460(lx-13,ly-12,26,6,'#99a897',3);
 forgePlate460(lx-8,ly-4,16,16,on?p[2]:'#758776',4);if(on)forgeGlowArt04(lx,ly+5,150,p[2]+'27');
 // District-specific right-hand architecture, designed to keep the 0..-95
 // walking band quiet and leave maintenance stair silhouettes unobscured.
 g.save();g.globalAlpha=.70;
 if(q.district==='ash'){
  forgeArchArt04(1120,-460,370,460,'#11232f','#778c7855');
  for(let i=0;i<4;i++)forgeLine460([[1170+i*78,-400],[1170+i*78,-30]],'#384c5366',7);
  if(q.id===0){forgePlate460(1100,-500,410,40,'#4a5655',10);forgePlate460(1110,-500,390,5,'#bbad895c',3);g.fillStyle='#bbaf8c';g.font='17px system-ui';g.textAlign='center';g.fillText('山 腹 工 业 区',1305,-473);}
  else{forgeLine460([[1125,-320],[1490,-300]],'#889687',2);for(let i=0;i<5;i++){forgePlate460(1140+i*66,-312+i*3,38,49,['#818674','#647d79','#9b8b6e'][i%3],3);}forgePlate460(1180,-90,280,60,'#3d4c4b',11);}
 }else if(q.district==='living'){
  for(let i=0;i<2;i++){const xx=880+i*340;forgeArchArt04(xx,-400+i*75,260,400-i*75,'#1c333c','#85938255');forgeWindowArt04(xx+47,-350+i*75,140,130,p,true);}
  forgeLine460([[875,-450],[1500,-390]],'#899486',2);for(let i=0;i<6;i++)forgePlate460(900+i*94,-440+i*8,34+(i%2)*10,38+(i%3)*8,'#8a948455',2);
  for(let i=0;i<4;i++){const xx=820+i*220;forgePlate460(xx,-46,54,46,'#8b7f6455',10);forgeLine460([[xx+26,-45],[xx+18,-91],[xx+40,-110]],'#819a7788',3);}
 }else if(q.district==='drive'){
  for(let i=0;i<3;i++){const xx=890+i*225;forgeArchArt04(xx,-380-(i%2)*80,180,380+(i%2)*80,'#18303b','#647b8755');forgeGear460(xx+90,-230-(i%2)*60,60+i*8,on||forge460.chain);}
  forgeLine460([[820,-155],[1500,-155]],'#73898644',11);forgeLine460([[820,-151],[1500,-151]],'#b6b29233',2);
 }else if(q.district==='coolant'){
  for(let i=0;i<4;i++){const xx=860+i*150;forgePlate460(xx,-390-i%2*50,85,280+i%2*50,'#254750',30);forgePlate460(xx+9,-370-i%2*50,8,210,'#a0c5bd33',3);for(let j=0;j<3;j++)forgePlate460(xx-5,-320+j*75,95,9,'#78918b55',3);}
  forgePipeArt04([[820,-105],[1480,-105],[1480,-240]],'#729491',18);
  g.strokeStyle='#c0e1cc55';g.lineWidth=2;for(let j=0;j<4;j++){g.beginPath();g.moveTo(850+j*160,-600);g.bezierCurveTo(865+j*160,-640,835+j*160,-650,850+j*160,-700);g.stroke();}
 }else if(q.district==='water'){
  forgeArchArt04(790,-510,750,510,'#142b37','#678f9b55');
  const water=g.createLinearGradient(0,-280,0,0);water.addColorStop(0,'#73a3a337');water.addColorStop(1,'#1d3a4366');forgePlate460(800,-280,730,270,water,8);
  for(let j=0;j<6;j++){g.strokeStyle='#b3d1b627';g.lineWidth=2;g.beginPath();for(let i=0;i<=12;i++){const xx=810+i*59,yy=-260+j*40+Math.sin(i*.9+j+time*.6)*3;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();}
  for(const xx of [820,1060,1300,1520])forgeLine460([[xx,-420],[xx,-10]],'#2e4d5777',12);
 }else if(q.district==='rail'){
  forgeLine460([[800,-570],[1510,-570]],'#748989',17);forgeLine460([[800,-580],[1510,-580]],'#a8b39555',3);
  for(const xx of [850,1450]){forgeLine460([[xx,-570],[xx,-250]],'#596f78',9);forgePlate460(xx-35,-260,70,70,'#6e7d7855',9);}
  for(let i=0;i<3;i++){const xx=850+i*220;forgePlate460(xx,-130,185,100,['#3d565e','#55615f','#47555b'][(i+q.id)%3],10);forgePlate460(xx+10,-125,165,4,'#c2ba9255',2);forgeLine460([[xx+15,-110],[xx+170,-50]],'#b8b39922',4);}
  forgeLine460([[760,-25],[1640,-25]],'#a7a99555',5);
 }else if(q.district==='forge'){
  for(let i=0;i<3;i++){const xx=850+i*220;forgeArchArt04(xx,-320-(i%2)*90,180,320+(i%2)*90,'#332f32','#ac956e55');forgeArchArt04(xx+25,-265-(i%2)*70,130,250+(i%2)*70,on?'#d88c4b36':'#6d493526');}
  for(let i=0;i<4;i++){const xx=840+i*180;forgePlate460(xx,-550,95,90,'#344953',9);forgeLine460([[xx+46,-460],[xx+46,-390]],'#73837e',12);}
  forgeGlowArt04(1160,-200,300,on?'#eea15c20':'#995c3512');
 }else if(q.district==='archive'){
  for(let i=0;i<4;i++){const xx=810+i*180;forgeArchArt04(xx,-400-(i%2)*60,145,400+(i%2)*60,'#263342','#9ca2a755');for(let j=0;j<3;j++){forgePlate460(xx+11,-320+j*94,123,5,'#b3aa9644',1);for(let b=0;b<5;b++)forgePlate460(xx+17+b*22,-300+j*94,14,55,['#847d77','#6d868d','#7f7d9a'][(i+j+b)%3]+'66',2);}}
  if(q.id===27){g.strokeStyle='#b5b7bf44';g.lineWidth=3;g.beginPath();g.ellipse(1180,-280,240,130,-.3,0,7);g.stroke();forgeLine460([[1020,-440],[1400,-120]],'#b5b7bf44',3);forgeGlowArt04(1180,-280,210,'#b6c7ed20');}
 }else if(q.district==='mine'){
  for(let i=0;i<4;i++){const xx=830+i*190;forgeLine460([[xx,-40],[xx+30,-480-i%2*60],[xx+180,-480-i%2*60]],'#696e6355',16);forgeLine460([[xx+20,-380],[xx+170,-180]],'#63757744',8);}
  for(let i=0;i<7;i++)poly([[810+i*100,-25],[850+i*100,-105-(i%3)*35],[950+i*100,-25]],'#263741');
  if(q.id===28){forgeGlowArt04(1160,-160,300,'#e69c4225');for(let j=0;j<4;j++){const xx=950+j*120;g.strokeStyle='#d9c38f22';g.lineWidth=3;g.beginPath();g.moveTo(xx,-130);g.bezierCurveTo(xx-30,-250,xx+30,-360,xx,-500);g.stroke();}}
 }else if(q.district==='heart'&&q.id!==31){
  forgeArchArt04(810,-550,720,550,'#172d39','#a0a6a366');
  for(const xx of [900,1430]){forgePlate460(xx,-480,28,480,'#425c6455',10);forgePlate460(xx+3,-475,5,460,'#bac1ac44',2);}
  forgeGlowArt04(1170,-250,340,on?'#f3c87735':'#748d9b18');forgeGear460(1170,-310,105,on);
 }
 g.restore();
 // Distinct in-world district seal, seen on metal rather than repeated text blocks.
 const sx=1685,sy=-100;forgePlate460(sx-28,sy-30,56,56,'#273e46',13);forgePlate460(sx-26,sy-28,52,3,p[1]+'77',3);
 g.save();g.translate(sx,sy);g.strokeStyle=p[2]+'b0';g.lineWidth=2;g.fillStyle=p[2]+'66';
 if(watery){g.beginPath();g.moveTo(0,-19);g.bezierCurveTo(-24,8,-13,18,0,18);g.bezierCurveTo(13,18,24,8,0,-19);g.stroke();}
 else if(q.district==='archive'){forgeLine460([[-15,-14],[-15,15],[0,10],[15,15],[15,-14],[0,-9],[-15,-14]],p[2]+'aa',2);forgeLine460([[0,-9],[0,10]],p[2]+'aa',2);}
 else if(q.district==='rail'){forgeLine460([[-15,16],[-8,-16],[9,-16],[16,16]],p[2]+'aa',2);forgeLine460([[-12,1],[13,1]],p[2]+'aa',2);forgeLine460([[-10,-9],[11,-9]],p[2]+'aa',2);}
 else if(q.district==='living'||q.id===1){g.beginPath();g.moveTo(-13,-9);g.bezierCurveTo(-20,-25,0,-25,0,-12);g.bezierCurveTo(0,-25,20,-25,13,-9);g.lineTo(0,10);g.closePath();g.stroke();}
 else{forgeGear460(0,-2,17,false);g.fillStyle=p[2];g.beginPath();g.arc(0,-2,4,0,7);g.fill();}
 g.restore();
 // A narrow floor wash ties machinery into the light source. Under collision
 // geometry, so real ledges keep their unbroken full-width top highlight.
 if(on&&warm)forgeGlowArt04(530,-15,360,p[2]+'0f');
 g.restore();
}
function forgeCylinderArt04(x,y,w,h,pal,warm=false){
 const z=g.createLinearGradient(x,0,x+w,0);z.addColorStop(0,'#243843');z.addColorStop(.12,pal[1]+'b3');z.addColorStop(.28,'#465d62');z.addColorStop(.67,'#293f49');z.addColorStop(1,'#142b37');
 forgePlate460(x,y,w,h,z,w*.43);forgeLine460([[x+w*.2,y+w*.35],[x+w*.2,y+h-w*.3]],pal[2]+'31',2);
 for(let i=0;i<3;i++){const yy=y+h*(.25+i*.28);forgePlate460(x-8,yy,w+16,17,'#172b37',5);forgePlate460(x-8,yy,w+16,4,pal[1]+'99',3);forgePlate460(x-8,yy+13,w+16,4,'#0a1c2888',3);for(const xx of [x+5,x+w-5]){g.fillStyle=pal[2]+'a0';g.beginPath();g.arc(xx,yy+8,2,0,7);g.fill();}}
 g.save();g.globalAlpha=.18;g.strokeStyle=warm?'#bba283':'#97b7ac';g.lineWidth=1;for(let j=0;j<6;j++){const xx=x+12+forgeHashArt04(x+j*17)*(w-24),yy=y+25+forgeHashArt04(x+j*3)*h*.75;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+2,Math.min(y+h-15,yy+18+j*6));g.stroke();}g.restore();
}
function forgeHeroMachineArt04(q){
 const p=forgePalette460[q.district],on=forgePower06()>.12;
 if(!['furnace','heart','condenser','pump','pressure','valve','filter','train','crane','signal','lift'].includes(q.landmark))return false;
 g.save();g.translate(q.x,q.f);
 if(q.landmark==='furnace'||q.landmark==='heart'){
  // Heavy curved cast casing, recessed bright core, and brick backing replace
  // the original single orange rounded rectangle. The floor remains untouched.
  forgeGlowArt04(390,-230,420,on?'#edac5435':'#b66c3b16');
  forgeArchArt04(85,-535,590,535,'#192c35','#65767455');
  for(let row=0;row<7;row++){const yy=-475+row*64;for(let col=0;col<5;col++){const xx=105+col*113+(row%2?45:0);if(xx>640)continue;forgeLine460([[xx,yy],[Math.min(xx+95,655),yy]],'#9c8f6f21',2);forgeLine460([[xx,yy],[xx,yy+45]],'#9c8f6f15',2);}}
  const z=g.createLinearGradient(160,0,620,0);z.addColorStop(0,'#263b45');z.addColorStop(.13,'#7d8173');z.addColorStop(.26,'#4f6267');z.addColorStop(.66,'#263e4a');z.addColorStop(1,'#102735');
  forgeArchArt04(160,-505,460,495,z,'#a9ab8c88');
  forgeArchArt04(226,-433,328,375,'#122532','#7e897766');
  const fire=g.createLinearGradient(0,-410,0,-90);fire.addColorStop(0,on?'#6f533b':'#302e2a');fire.addColorStop(.3,on?'#a87643':'#4a382d');fire.addColorStop(.8,on?'#f3bd73':'#704a31');fire.addColorStop(1,on?'#dd8f46':'#46372c');forgeArchArt04(245,-410,290,310,fire);
  // Stable sinusoids animate only flame shapes, never architectural anchors.
  g.save();g.beginPath();g.rect(250,-360,280,255);g.clip();if(on){for(let i=0;i<6;i++){const xx=265+i*48,yy=-160-Math.sin(time*.7+i*1.6)*25;g.fillStyle=i%2?'#fff0b858':'#ffd79566';g.beginPath();g.moveTo(xx,-105);g.bezierCurveTo(xx-35,-220,xx+35,yy-140,xx+12,yy-180);g.bezierCurveTo(xx+65,yy-80,xx+26,-175,xx+40,-105);g.fill();}}g.restore();
  for(let i=0;i<7;i++){const xx=250+i*44;const metal=g.createLinearGradient(xx,0,xx+12,0);metal.addColorStop(0,'#9a977688');metal.addColorStop(.4,'#3c4e51');metal.addColorStop(1,'#142d3b');forgePlate460(xx,-374,12,280,metal,4);}
  for(const yy of [-428,-94]){const flange=g.createLinearGradient(0,yy,0,yy+26);flange.addColorStop(0,'#8e927c');flange.addColorStop(.25,'#4a6065');flange.addColorStop(1,'#152c39');forgePlate460(177,yy,425,26,flange,5);for(let i=0;i<8;i++){const xx=193+i*54;g.fillStyle='#122b38';g.beginPath();g.arc(xx+1,yy+14,4,0,7);g.fill();g.fillStyle='#b7b394';g.beginPath();g.arc(xx,yy+12,2.6,0,7);g.fill();}}
  for(const xx of [115,650])forgeCylinderArt04(xx,-350,32,320,p,true);
  forgePlate460(140,-37,505,29,'#253d46',10);forgePlate460(146,-35,490,4,'#a7a58a',3);forgeLine460([[180,-8],[180,-25],[610,-25],[610,-8]],'#152b36',9);
  forgePipeArt04([[634,-400],[705,-400],[705,-590],[1740,-590]],on?'#a8a17d':'#627779',16);
  forgePlate460(185,-484,64,31,'#1e3945',7);g.fillStyle='#bbbe9f';g.font='12px system-ui';g.textAlign='center';g.fillText('03',217,-463);
  for(let j=0;j<7;j++){const xx=275+forgeHashArt04(j+q.id*3)*240,yy=-290-((time*18+j*41)%230);g.fillStyle=on?'#ffe5a766':'#c28a5122';g.beginPath();g.arc(xx,yy,1.2,0,7);g.fill();}
 }else if(['train','crane','signal','lift'].includes(q.landmark)){
  // Rail architecture has suspended trusses, brake drums and one articulated
  // engine carriage, rather than a bright plain box filling the walking band.
  forgePipeArt04([[115,-30],[115,-610],[720,-610],[720,-420]],'#536f78',19);
  for(let i=0;i<5;i++)forgeLine460([[145+i*110,-595],[245+i*110,-545],[255+i*110,-595]],'#87988955',7);
  forgeLine460([[145,-545],[680,-545]],'#526b7444',8);
  if(q.landmark==='lift'){
   for(const xx of [270,570]){forgeLine460([[xx,-550],[xx,-50]],'#617c82',12);forgeLine460([[xx-3,-545],[xx-3,-55]],'#b1b8a166',2);}
   const cage=g.createLinearGradient(230,0,610,0);cage.addColorStop(0,'#59717b');cage.addColorStop(.5,'#2a4756');cage.addColorStop(1,'#172f3e');forgePlate460(230,-330,380,280,cage,22);
   forgeArchArt04(265,-305,310,250,'#142d3c','#8b9f9666');for(let i=0;i<6;i++)forgeLine460([[280+i*55,-270],[280+i*55,-55]],'#5a7580',5);
   forgePlate460(215,-55,410,19,'#78938f',5);forgeGear460(420,-500,52,on);
  }else{
   forgeLine460([[540,-590],[540,-260]],'#7b938b',5);forgePlate460(492,-265,96,57,'#2f4a56',8);forgePlate460(492,-265,96,5,'#a5b099',3);forgeLine460([[540,-208],[540,-166],[565,-166]],'#9cad98',7);
   const body=g.createLinearGradient(0,-160,0,-30);body.addColorStop(0,'#6c8586');body.addColorStop(.15,'#45646f');body.addColorStop(1,'#203e4e');forgePlate460(220,-155,440,122,body,28);forgePlate460(245,-187,205,140,body,18);forgePlate460(235,-190,225,13,'#9ca991',6);
   for(let i=0;i<2;i++){const xx=262+i*90;forgePlate460(xx,-170,72,58,'#142e3b',11);const z=g.createLinearGradient(0,-170,0,-110);z.addColorStop(0,on?'#c7ca9177':'#627b7b44');z.addColorStop(1,'#263f4866');forgePlate460(xx+5,-165,62,48,z,9);forgeLine460([[xx+8,-160],[xx+60,-160]],'#b0bba355',2);}
   forgeCylinderArt04(480,-136,150,90,p);for(const xx of [290,580]){g.fillStyle='#102a38';g.beginPath();g.arc(xx,-30,38,0,7);g.fill();g.strokeStyle='#a0ad98';g.lineWidth=5;g.stroke();g.fillStyle='#6c8589';g.beginPath();g.arc(xx,-30,17,0,7);g.fill();}
   forgeLine460([[290,-30],[580,-30]],'#b1b89699',7);forgePlate460(230,-58,420,9,'#9ca58b77',3);forgeLine460([[180,-4],[700,-4]],'#9aa68b55',4);
  }
  if(q.landmark==='signal')for(let i=0;i<3;i++){const xx=165;forgePlate460(xx,-470+i*74,54,60,'#1c3846',17);g.fillStyle=i===1?'#e4bc78':'#708d83';g.beginPath();g.arc(xx+27,-440+i*74,11,0,7);g.fill();}
 }else{
  const cooling=forge460.wheel;
  forgePipeArt04([[110,-430],[110,-540],[660,-540],[660,-420]],'#587f86',20);
  for(let i=0;i<3;i++){const xx=155+i*160,yy=-420-i%2*65;forgeCylinderArt04(xx,yy,116,-yy-25,p);forgePlate460(xx+42,yy+80,25,150,'#102b38',10);forgePlate460(xx+48,yy+87,12,130,cooling?'#93c4ae75':'#4a6b7366',6);g.strokeStyle='#acccbb77';g.lineWidth=1;for(let k=0;k<5;k++){g.beginPath();g.moveTo(xx+45,yy+100+k*23);g.lineTo(xx+58,yy+100+k*23);g.stroke();}}
  forgePipeArt04([[120,-45],[690,-45],[690,-180]],'#719991',22);
  for(const [xx,yy] of [[215,-340],[375,-400],[535,-340]]){g.fillStyle='#1b3440';g.beginPath();g.arc(xx,yy,24,0,7);g.fill();g.strokeStyle='#a7b7a4';g.lineWidth=3;g.stroke();g.fillStyle='#ced2ac';g.beginPath();g.arc(xx,yy,17,0,7);g.fill();forgeLine460([[xx,yy],[xx+11,yy-(cooling?5:11)]],'#345564',2);}
  forgeGear460(690,-200,44,cooling);forgeLine460([[690,-244],[690,-470]],'#728e8c',9);
  if(cooling)for(let i=0;i<5;i++){const yy=-60-((time*16+i*37)%310),xx=208+i%3*160;g.fillStyle='#b5dacb55';g.beginPath();g.arc(xx,yy,1.5,0,7);g.fill();}
 }
 g.restore();return true;
}
forgeLandmark460=function(q){forgeRoomSkinArt04(q);if(!forgeHeroMachineArt04(q))forgeLandmarkBase04(q);forgeRoomDetailArt04(q);};
function forgeRoomDetailArt04(q){
 const p=forgePalette460[q.district],powered=forge460.power;
 g.save();g.translate(q.x,q.f);
 // Each of the 32 rooms has an authored distinguishing ornament, beyond palette.
 const key=q.landmark;
 if(key==='gate'){forgeLine460([[120,-480],[120,-610],[650,-610],[650,-480]],'#6f817d',14);for(let i=0;i<5;i++)forgePlate460(190+i*90,-570,50,15,'#8c9a84',4);}
 if(key==='keeper'){forgePlate460(400,-120,100,63,'#4b605b',8);forgePlate460(412,-114,76,5,'#d0b994',2);forgeLine460([[448,-120],[448,-161]],'#a7b4a0',3);forgeGlowArt04(448,-170,120,'#f3cc842c');forgePlate460(437,-177,23,26,'#e7c992',7);}
 if(key==='furnace'){for(let i=0;i<4;i++){const xx=186+i*105;forgePlate460(xx,-500,75,12,'#b7a58688',3);g.fillStyle='#d5c9a5';g.beginPath();g.arc(xx+11,-493,2,0,7);g.fill();}forgeGlowArt04(390,-280,260,powered?'#ffbd5c23':'#ab633c0d');}
 if(key==='switch'){for(let j=0;j<4;j++){forgePlate460(180+j*108,-155,72,60,'#5a6e6b',7);forgeLine460([[216+j*108,-145],[235+j*108,-175]],'#c0ba98',5);}}
 if(key==='flywheel'){forgeGear460(360,-260,100,powered);forgeGear460(625,-90,45,powered);}
 if(key==='engine'){forgeLine460([[90,-475],[620,-475]],'#bcaf8655',7);for(const xx of [185,460]){forgePlate460(xx,-320,70,190,'#7e8b7b33',20);forgePlate460(xx+10,-310,6,140,'#d7d0a544',2);}}
 if(key==='crane'){forgeLine460([[580,-200],[550,-175],[565,-150],[590,-152]],'#a5b299',7);}
 if(key==='signal'){for(let i=0;i<3;i++){forgePlate460(170,-480+i*70,60,60,'#1d303a',15);g.fillStyle=i===1?'#dfb56c':'#66817c';g.beginPath();g.arc(200,-450+i*70,12,0,7);g.fill();}forgeLine460([[200,-480],[200,-580]],'#8c9c8a',7);}
 if(key==='homes'&&q.id===8){forgePlate460(145,-105,110,50,'#4b6161',7);forgePlate460(152,-112,44,13,'#a6b1a066',5);}
 if(key==='homes'&&q.id===9){forgePlate460(320,-80,230,38,'#7d8266',7);forgeLine460([[350,-80],[350,-126],[400,-126]],'#9ba789',4);}
 if(key==='service'){forgePlate460(250,-190,220,160,'#4d6567',15);for(let i=0;i<4;i++)forgePlate460(272,-170+i*35,176,21,'#213c45',6);}
 if(key==='condenser'){for(let i=0;i<6;i++)forgeLine460([[130,-330+i*30],[590,-330+i*30]],'#96bcb177',5);}
 if(key==='pump'){forgeGear460(335,-200,92,powered||forge460.wheel);forgeLine460([[335,-200],[400,-130],[560,-130]],'#9fae9177',12);}
 if(key==='pressure'){for(let i=0;i<3;i++){const xx=205+i*160;g.fillStyle='#a1bbab';g.beginPath();g.arc(xx,-240,24,0,7);g.fill();forgeLine460([[xx,-240],[xx+12,-250]],'#375962',3);}}
 if(key==='train'){forgePlate460(325,-175,280,42,'#7b8c7b',9);forgePlate460(350,-169,55,27,powered?'#d3c48b88':'#5d777a',5);forgePlate460(420,-169,55,27,powered?'#d3c48b88':'#5d777a',5);}
 if(key==='lift'){forgeLine460([[280,-580],[280,-60],[580,-60],[580,-580]],'#a3afa088',5);forgePlate460(265,-85,330,17,'#8b9b90',5);}
 if(key==='reservoir'){forgeLine460([[125,-305],[640,-305]],'#bad6c177',3);for(let j=0;j<4;j++)forgeLine460([[145,-270+j*43],[190,-270+j*43]],'#a6c7bc66',2);}
 if(key==='canal'){forgeLine460([[155,-370],[600,-150],[155,-80]],'#7d9d9e55',8);}
 if(key==='sluice'){for(let i=0;i<3;i++)forgePlate460(200+i*150,-400,100,330,'#4c6f76',8);forgeGear460(670,-310,45,forge460.wheel);}
 if(key==='filter'){for(let j=0;j<4;j++)for(let i=0;i<5;i++){g.fillStyle='#9cbba55c';g.beginPath();g.arc(180+i*90,-330+j*70,6,0,7);g.fill();}}
 if(key==='kiln'){forgeArchArt04(240,-310,285,260,'#a86d3c44','#bfa57955');for(const xx of [285,370,455])forgePlate460(xx,-170,43,30,'#dcaa7166',4);}
 if(key==='valve'){forgeGear460(370,-260,110,forge460.wheel);forgeLine460([[370,-370],[370,-450],[630,-450]],'#9bb5a4',12);}
 if(key==='hammer'){forgeLine460([[380,-570],[380,-330]],'#96a493',29);forgePlate460(280,-340,200,100,'#78857a',12);forgePlate460(280,-340,200,7,'#cac1a0',4);}
 if(key==='sentries'){for(const xx of [170,580]){forgePlate460(xx,-260,60,240,'#3a535b',8);forgePlate460(xx-8,-263,76,10,'#b6b18b',3);g.fillStyle='#c0b892';g.beginPath();g.arc(xx+30,-205,14,0,7);g.fill();}}
 if(key==='books'){forgePlate460(230,-125,320,90,'#64716b',8);forgeLine460([[265,-120],[265,-65],[340,-65],[340,-120]],'#cabf9944',3);}
 if(key==='coal'){forgeLine460([[130,-35],[650,-35]],'#899184',5);for(const xx of [180,560])forgeGear460(xx,-55,22,powered);}
 if(key==='archive'){forgePlate460(200,-175,420,130,'#616c7a',15);for(let i=0;i<5;i++)forgePlate460(218+i*80,-157,60,90,'#2b414f',6);}
 if(key==='observatory'){g.save();g.strokeStyle='#b9b9a266';g.lineWidth=2;g.beginPath();g.ellipse(390,-250,170,72,-.8,0,7);g.stroke();g.restore();}
 if(key==='thermal'){forgeArchArt04(220,-300,310,260,'#b4793f33','#b8ad7c55');}
 if(key==='slag'){for(let i=0;i<4;i++)forgePlate460(210+i*90,-150,65,110,'#6a7063',7);}
 if(key==='heart'){forgeGear460(390,-270,155,powered);forgeGlowArt04(390,-260,320,powered?'#ffcc6f35':'#cb9b5c0c');}
 if(key==='vista'){g.save();g.globalAlpha=.16;g.fillStyle='#eed7a2';g.beginPath();g.arc(1060,-345,195,0,7);g.fill();g.restore();for(let i=0;i<10;i++){const x=760+i*87,y=-400+forgeHashArt04(i+31)*300;forgeGlowArt04(x,y,13,'#f4d89e22');}}
 g.restore();
}
forgeBg460=function(view,h,by){
 const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#121e2c');sky.addColorStop(.6,'#263844');sky.addColorStop(1,'#4b4542');g.fillStyle=sky;g.fillRect(0,0,view,h);
 // Vertical origins are fixed world coordinates. No +by term cancels parallax.
 for(const [k,stride,col] of [[.08,470,'#344550'],[.25,370,'#273c48'],[.48,560,'#1c303d']]){
  const viewX=cam*k,viewY=by*k*.35;g.save();g.translate(-viewX,-viewY);
  for(let iy=Math.floor(by*k*.35/920)-1;iy<=Math.ceil((by*k*.35+h)/920)+1;iy++){const base=iy*920+320;for(let i=Math.floor(cam*k/stride)-1;i<(cam*k+view)/stride+2;i++){
   const seed=i+iy*13+Math.floor(k*1000),hash=forgeHashArt04,xx=i*stride+hash(seed)*35,ww=170+hash(seed+5)*180,ht=220+hash(seed+11)*330,top=base-ht;
    if(xx+ww<viewX-4||xx>viewX+view+4||base<viewY-12||top-40>viewY+h+4)continue;
   g.fillStyle=col;g.beginPath();g.moveTo(xx,base);g.lineTo(xx,top+40);if(hash(seed+8)<.4){g.lineTo(xx+ww*.2,top+40);g.lineTo(xx+ww*.2,top-40);g.lineTo(xx+ww*.4,top-40);g.lineTo(xx+ww*.4,top+40);g.lineTo(xx+ww,top+40);}else{g.lineTo(xx+ww*.3,top);g.lineTo(xx+ww*.7,top);g.lineTo(xx+ww,top+40);}g.lineTo(xx+ww,base);g.closePath();g.fill();
   if(k===.25){for(let row=0;row<3;row++)for(let col2=0;col2<4;col2++){if(hash(seed*29+row*17+col2*41)<.45)continue;const wx=xx+25+col2*37,wy=top+80+row*62;if(wx>xx+ww-18)continue;g.fillStyle=forgePower06(2.3+((i%5+5)%5)*.35)>.8?'#dfb77b45':'#8a97851a';forgePlate460(wx,wy,10,22,g.fillStyle,5);}}
  }}g.restore();
 }
 const mist=g.createLinearGradient(0,h*.3,0,h);mist.addColorStop(0,'#9c7a5900');mist.addColorStop(1,'#9c7a591a');g.fillStyle=mist;g.fillRect(0,0,view,h);
};

// World-anchored factory doors. Drawing only; no state, RNG, audio or collision writes.
// b: original opening rectangle {x,y,w,h,gate,hp?,maxHp?}.
// progress: 0 closed, 1 fully retracted. Collider is [x,y,w,h*(1-progress)].
// Pass the ORIGINAL h here, not the already-shortened collider height.
function forgeDrawDoor460(b,progress){
 const p=Math.max(0,Math.min(1,Number.isFinite(progress)?progress:0));
 const x=b.x,y=b.y,w=Math.max(8,b.w),h=Math.max(24,b.h),end=h*(1-p);
 const type=b.gate||'power',broken=type==='break';
 const pal={
  power:{body:'#526873',dark:'#233b49',light:'#adbdba',trim:'#e5ad63',off:'#f2a65f',cap:'#4c6370'},
  archive:{body:'#7b8066',dark:'#3c4c45',light:'#c9c49a',trim:'#cfb579',off:'#e7c88b',cap:'#697561'},
  guard:{body:'#856e65',dark:'#4d3838',light:'#c7aaa0',trim:'#d49572',off:'#ffb28c',cap:'#67534e'},
  break:{body:'#708278',dark:'#334d49',light:'#b0bba1',trim:'#b18a5c',off:'#c2ab7c',cap:'#5a6a60'}
 }[type]||{body:'#526873',dark:'#233b49',light:'#adbdba',trim:'#e5ad63',off:'#f2a65f',cap:'#4c6370'};
 const plate=(xx,yy,ww,hh,col,r=2)=>{if(ww<=0||hh<=0)return;g.fillStyle=col;g.beginPath();g.roundRect(xx,yy,ww,hh,Math.min(r,ww/2,hh/2));g.fill();};
 const line=(pts,col,width=1)=>{g.strokeStyle=col;g.lineWidth=width;g.beginPath();pts.forEach(([xx,yy],i)=>i?g.lineTo(xx,yy):g.moveTo(xx,yy));g.stroke();};
 const rivet=(xx,yy)=>{g.fillStyle=pal.dark;g.beginPath();g.arc(xx+.6,yy+.8,1.8,0,Math.PI*2);g.fill();g.fillStyle=pal.light;g.beginPath();g.arc(xx,yy,1.15,0,Math.PI*2);g.fill();};
 g.save();
 // Recessed fixed guide rails have a narrow lit lip, distinct from solid door leaf.
 plate(x-8,y-7,6,h+7,'#182f3d',2);plate(x+w+2,y-7,6,h+7,'#122a38',2);
 plate(x-8,y-7,2,h+7,pal.light+'88',1);plate(x+w+2,y-7,1.5,h+7,pal.trim+'55',1);
 for(let yy=y+9;yy<y+h-5;yy+=31){
  plate(x-6,yy,2,10,pal.dark,0);plate(x+w+4,yy,2,10,pal.dark,0);
  if(Math.floor((yy-y)/31)%2===0){rivet(x-5,yy+15);rivet(x+w+5,yy+15);}
 }
 // Rounded roller housing is a real mechanical top, not a floating black bar.
 const cap=g.createLinearGradient(0,y-29,0,y-7);cap.addColorStop(0,pal.light);cap.addColorStop(.16,pal.cap);cap.addColorStop(1,pal.dark);
 plate(x-11,y-29,w+22,22,cap,5);plate(x-9,y-28,w+18,2,pal.light,1);
 plate(x-12,y-23,5,12,pal.dark,2);plate(x+w+7,y-23,5,12,pal.dark,2);
 rivet(x-5,y-20);rivet(x+w+5,y-20);
 const roller=g.createLinearGradient(x,y,x+w,y);roller.addColorStop(0,pal.dark);roller.addColorStop(.26,pal.light);roller.addColorStop(.55,pal.body);roller.addColorStop(1,pal.dark);
 plate(x-1,y-14,w+2,10,roller,4);
 // A small status jewel changes only with the supplied visual progress.
 g.fillStyle=p>=.999?'#b0e8cb':pal.off;g.shadowColor=g.fillStyle;g.shadowBlur=4;
 g.beginPath();g.arc(x+w*.5,y-20,2.2,0,Math.PI*2);g.fill();g.shadowBlur=0;
 // Keep all shutter pixels inside the currently solid portion of the opening.
 if(end>.5){
  g.save();g.beginPath();g.rect(x,y,w,end);g.clip();
  const travel=h*p;
  g.translate(0,-travel);
  const metal=g.createLinearGradient(x,0,x+w,0);metal.addColorStop(0,pal.light);metal.addColorStop(.12,pal.body);metal.addColorStop(.65,pal.body);metal.addColorStop(1,pal.dark);
  plate(x,y,w,h,metal,1);
  if(!broken){
   // Overlapping steel louvres visibly slide up into the roller.
   for(let yy=y;yy<y+h;yy+=25){
    plate(x+1,yy+1,w-2,21,metal,2);
    line([[x+2,yy+2],[x+w-2,yy+2]],pal.light+'aa',1.2);
    line([[x+1,yy+22],[x+w-1,yy+22]],pal.dark,2.4);
    plate(x+3,yy+7,Math.max(2,w-8),3,pal.dark+'66',1);
    rivet(x+4,yy+17);if(w>=22)rivet(x+w-5,yy+17);
   }
   // Warning inlay is confined to the leaf; the guides remain subdued.
   for(let yy=y+4;yy<y+h-6;yy+=35){
    g.fillStyle=pal.trim;g.beginPath();g.moveTo(x+w-5,yy);g.lineTo(x+w-1,yy+5);g.lineTo(x+w-1,yy+15);g.lineTo(x+w-5,yy+10);g.closePath();g.fill();
   }
   const ey=y+h*.46;
   plate(x+2,ey-14,w-4,29,pal.dark,4);
   g.strokeStyle=pal.trim;g.lineWidth=1.5;g.lineJoin='round';g.lineCap='round';
   const cx=x+w*.5;
   if(type==='power'){
    // Electrical feed: one compact bolt, legible without a text label.
    g.fillStyle=pal.trim;g.beginPath();g.moveTo(cx+3,ey-10);g.lineTo(cx-4,ey+1);g.lineTo(cx+1,ey+1);g.lineTo(cx-3,ey+11);g.lineTo(cx+5,ey-1);g.lineTo(cx,ey-1);g.closePath();g.fill();
   }else if(type==='archive'){
    g.beginPath();g.arc(cx,ey-4,3,0,Math.PI*2);g.moveTo(cx,ey-1);g.lineTo(cx,ey+8);g.lineTo(cx+3,ey+8);g.moveTo(cx,ey+4);g.lineTo(cx+3,ey+4);g.stroke();
   }else{
    g.beginPath();g.moveTo(cx-5,ey-8);g.lineTo(cx+5,ey-8);g.lineTo(cx+4,ey+4);g.lineTo(cx,ey+10);g.lineTo(cx-4,ey+4);g.closePath();g.stroke();g.beginPath();g.moveTo(cx,ey-4);g.lineTo(cx,ey+4);g.stroke();
   }
  }else{
   // Breakable barrier: split planks over corroded sheet, unlike powered shutters.
   const mid=x+w*.5;
   line([[mid,y+3],[mid-1,y+h*.32],[mid+2,y+h*.62],[mid,y+h-2]],'#19332f',2.4);
   for(let i=0;i<7;i++){
    const yy=y+14+i*(h-27)/7;
    line([[x+3,yy],[x+w-4,yy+13]],pal.trim+'aa',3);
    line([[x+3,yy+17],[x+w-5,yy+6]],pal.dark+'aa',1);
    rivet(x+3,yy+2);rivet(x+w-4,yy+12);
   }
   const damage=Number.isFinite(b.hp)&&Number.isFinite(b.maxHp)&&b.maxHp>0?Math.max(0,Math.min(1,1-b.hp/b.maxHp)):p;
   // Baseline fracture hints that this obstruction can be attacked.
   line([[x+w*.72,y+h*.25],[x+w*.32,y+h*.4],[x+w*.65,y+h*.49],[x+w*.25,y+h*.64]],'#142b29',2.5);
   line([[x+w*.72+1,y+h*.25],[x+w*.32+1,y+h*.4],[x+w*.65+1,y+h*.49]],pal.light+'99',.8);
   if(damage>.24)line([[x+2,y+h*.39],[x+w-2,y+h*.47],[x+w*.35,y+h*.63],[x+w-2,y+h*.77]],'#102e2b',3);
   if(damage>.58){
    plate(x+2,y+h*.53,w-4,10,'#17312f',1);
    line([[x+2,y+h*.25],[x+w-2,y+h*.35]],'#152c29',4);
   }
  }
  g.restore();
  // The moving lower beam matches the collider's lower boundary exactly.
  const foot=Math.min(9,end);plate(x,y+end-foot,w,foot,pal.dark,1);
  line([[x+1,y+end-foot],[x+w-1,y+end-foot]],pal.light,1.6);
 }
 // Anchor shoes sit at floor level; never protrude into the open passage.
 plate(x-9,y+h-4,8,4,pal.cap,1);plate(x+w+1,y+h-4,8,4,pal.cap,1);
 if(broken&&p>=.999){
  // Broken stubs are outside the traversal opening, not fake blocking debris.
  line([[x-6,y+h-4],[x-7,y+h-13]],pal.trim,2);
  line([[x+w+5,y+h-4],[x+w+7,y+h-10]],pal.trim,2);
 }
 g.restore();
}

function forgeBreakTick460(){
 const d=forgeDoors460.find(d=>d.gate==='break');if(!d||forge460.broken)return;
 const cx=d.x+d.w*.5,p=player,cy=Math.max(d.y+15,Math.min(d.y+d.h-15,p.y+20));
 let hit=false;if(p.attack>0&&p.attackId!==d.hitId&&attackArcHits(p.x+14,p.y+19,p.attackAngle||0,cx,cy,28,75)){d.hitId=p.attackId;hit=true;}
 for(const s of shots)if(s.life>0&&s.x>d.x-14&&s.x<d.x+d.w+14&&s.y>d.y&&s.y<d.y+d.h){s.life=0;hit=true;break;}
 if(hit){d.hp--;shake=Math.max(shake,2);burst(cx,cy,'#d1b68a',13);if(d.hp<=0){forge460.broken=true;d.target=1;forgeSay460('腐蚀隔栅拆开了 · 名册被保存在旧库房里');forgeSave460();}}
}
const forgeUseNectarBefore04=useNectar452;
useNectar452=function(){const used=forgeUseNectarBefore04();if(used&&level===2&&forge460.relics.includes(28))player.inv=Math.max(player.inv,.6);return used;};

// Spatial room reveal. The same canonical doorway is used on BOTH sides of a
// threshold, so crossing its coordinate never swaps two unrelated clip sets.
// All coordinates are in the world; rendering never mutates gameplay or saves.
const forgeHallGroups04=[[2,10],[3,4,5],[6,7,14,15],[16,17,18]];
const forgeEaseView05=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
let forgeGroupView05=id=>forgeHallGroups04.find(a=>a.includes(id))||[id];
function forgeBoundsView05(ids){
 const rooms=ids.map(id=>forgeRooms460[id]);const x=Math.min(...rooms.map(q=>q.x)),y=Math.min(...rooms.map(q=>q.f-FH460+39));
 return {x,y,w:Math.max(...rooms.map(q=>q.x+FW460+1))-x,h:Math.max(...rooms.map(q=>q.f+46))-y};
}
const forgeLerpRect05=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,w:a.w+(b.w-a.w)*t,h:a.h+(b.h-a.h)*t});
function forgePassageOpen05(e){
 if(e.vertical){

  return true;
 }
 // Read the actual shutter, not just its requested state. A completely shut
 // power/archive door must not reveal the building beyond it.
 const d=typeof forgeDoors460!=='undefined'&&forgeDoors460.find(d=>d.id==='edge'+e.a);
 if(d&&d.progress<.24)return false;
 if(e.gate&&!d&&!forge460[e.gate])return false;
 const a=forgeRooms460[e.a],boundary=forgeRooms460[e.b].x;
 if(platforms.some(b=>b.gate==='trial'&&b.x>=boundary-25&&b.x<=boundary+5&&b.y<a.f&&b.y+b.h>=a.f-5))return false;
 return true;
}
function forgeAperturesView05(ids){
 const set=new Set(ids),windows=[];
 for(const e of forgeEdges460){
  if(!forgePassageOpen05(e))continue;const fromA=set.has(e.a),fromB=set.has(e.b);if(fromA===fromB)continue;
  const a=forgeRooms460[e.a],b=forgeRooms460[e.b];
  if(e.vertical){const top=fromA?a.f-25:a.f-215,bottom=fromA?a.f+225:a.f+70;windows.push({x:a.x+forgeShaftOffset460(a)-8,y:top,w:306,h:bottom-top,vertical:true,e,feather:fromA?'bottom':'top'});}
  else{const boundary=b.x;windows.push({x:boundary-(fromA?25:155),y:a.f-207,w:180,h:252,vertical:false,e,feather:fromA?'right':'left'});}
 }
 return windows;
}
function forgeRoomViewPlan04(){
 // The body centre is used for visual ownership. Feet just slipping 5px below
 // a floor no longer hide an entire upper hall while the body is still there.
 const cx=player.x+player.w*.5,cy=player.y+player.h*.52,feet=player.y+player.h;
 const q=forgeRoomAt460(cx,cy),home=forgeGroupView05(q.id);let choice=null;
 for(const e of forgeEdges460){
  if(!forgePassageOpen05(e))continue;const ga=forgeGroupView05(e.a),gb=forgeGroupView05(e.b);if(ga===gb||ga.includes(e.b))continue;
  if(!ga.includes(q.id)&&!gb.includes(q.id))continue;
  const a=forgeRooms460[e.a],b=forgeRooms460[e.b];let raw,score,proximity=1;
  if(e.vertical){
   const hole=a.x+forgeShaftOffset460(a),outside=Math.max(hole-24-cx,0,cx-(hole+314));
   proximity=1-forgeEaseView05(outside/165);
   const dy=cy-a.f;if(proximity<=0||dy< -145||dy>365)continue;
   raw=forgeEaseView05((dy+125)/460);
   // Walking away from the mouth settles to the appropriate room continuously;
   // only the real hole can provide visibility through the separating floor.
   raw=ga.includes(q.id)?raw*proximity:1-(1-raw)*proximity;
   score=Math.abs(dy-105)/300+outside/120;
  }else{
   const dx=cx-b.x;if(Math.abs(dx)>390||feet<a.f-395||feet>a.f+165)continue;
   const heightGap=Math.max(a.f-190-feet,0,feet-(a.f+40));
   proximity=1-forgeEaseView05(heightGap/190);
   raw=forgeEaseView05((dx+350)/700);
   raw=ga.includes(q.id)?raw*proximity:1-(1-raw)*proximity;
   score=Math.abs(dx)/390+heightGap/180;
  }
  if(!choice||score<choice.score)choice={e,a,b,ga,gb,progress:raw,score};
 }
 if(!choice){const ids=new Set(home),windows=forgeAperturesView05(home);return {q,ids,windows,rects:[{...forgeBoundsView05(home),feather:'none'},...windows],layers:[{...forgeBoundsView05(home),alpha:1},...windows.map(w=>({...w,alpha:1}))],transition:null};}
 const {e,a,b,ga,gb,progress:p}=choice,fullA=forgeBoundsView05(ga),fullB=forgeBoundsView05(gb);let peekA,peekB,featherA,featherB;
 if(e.vertical){
  const hole=a.x+forgeShaftOffset460(a);peekA={x:hole-8,y:a.f-215,w:306,h:290};peekB={x:hole-8,y:a.f-25,w:306,h:250};featherA='topSides';featherB='bottomSides';
 }else{
  peekA={x:b.x-155,y:a.f-207,w:180,h:252};peekB={x:b.x-25,y:a.f-207,w:180,h:252};featherA='leftSides';featherB='rightSides';
 }
 const ids=new Set([...ga,...gb]),windows=forgeAperturesView05([...ids]);
 const rects=[{...forgeLerpRect05(fullA,peekA,p),feather:featherA},{...forgeLerpRect05(peekB,fullB,p),feather:featherB},...windows];
 const layers=[{...fullA,alpha:1-p},{...fullB,alpha:p},{...peekA,alpha:1},{...peekB,alpha:1},...windows.map(w=>({...w,alpha:1}))];
 return {q,ids,windows,rects,layers,transition:{a:e.a,b:e.b,vertical:!!e.vertical,progress:p}};
}
function forgeClipView05(plan){
 g.beginPath();for(const a of plan.rects)g.rect(a.x,a.y,a.w,a.h);
 // Protect only the body silhouette at a threshold; no whole-screen reveal.
 g.rect(player.x-5,player.y-6,player.w+10,player.h+12);g.clip();
}
// A small wall mask is composited over the single world render; there is no
// second render of machinery, sprites, particles or combat. Its cache is purely
// rendering state and carries no save/discovery flags.
const forgeWallMask05=document.createElement('canvas'),forgeWallCtx05=forgeWallMask05.getContext('2d');
function forgeBeginRoomView04(view,h,by){g.save();}
function forgeMaskHole05(a){
 const c=forgeWallCtx05,alpha=Math.max(0,Math.min(1,a.alpha));if(alpha<=.0001)return;
 const b=Math.min(48,a.w*.15,a.h*.15),x=a.x,y=a.y,w=a.w,h=a.h;
 c.save();c.globalAlpha=alpha;c.fillStyle='#000';c.fillRect(x+b,y+b,w-2*b,h-2*b);
 const strip=(xx,yy,ww,hh,x0,y0,x1,y1)=>{const z=c.createLinearGradient(x0,y0,x1,y1);z.addColorStop(0,'#0000');z.addColorStop(1,'#000');c.fillStyle=z;c.fillRect(xx,yy,ww,hh);};
 strip(x+b,y,w-2*b,b,x,y,x,y+b);strip(x+b,y+h-b,w-2*b,b,x,y+h,x,y+h-b);
 strip(x,y+b,b,h-2*b,x,y,x+b,y);strip(x+w-b,y+b,b,h-2*b,x+w,y,x+w-b,y);
 for(const [xx,yy,cx,cy] of [[x,y,x+b,y+b],[x+w-b,y,x+w-b,y+b],[x,y+h-b,x+b,y+h-b],[x+w-b,y+h-b,x+w-b,y+h-b]]){const z=c.createRadialGradient(cx,cy,0,cx,cy,b);z.addColorStop(0,'#000');z.addColorStop(1,'#0000');c.fillStyle=z;c.fillRect(xx,yy,b,b);}
 c.restore();
}
function forgeCompositeRoomMask05(plan){
 const view=W/scale,h=H/scale,by=forgeCamera460,c=forgeWallCtx05,factor=PERF24_TIERS[perf24.tier].wall;
 const width=Math.max(1,Math.ceil(view*factor)),height=Math.max(1,Math.ceil(h*factor));if(forgeWallMask05.width!==width||forgeWallMask05.height!==height){forgeWallMask05.width=width;forgeWallMask05.height=height;}
 c.setTransform(factor,0,0,factor,-cam*factor,-by*factor);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 const slab=c.createLinearGradient(0,-200,0,3400);slab.addColorStop(0,'#192a35');slab.addColorStop(.55,'#1c2d37');slab.addColorStop(1,'#13232e');c.fillStyle=slab;c.fillRect(cam-2,by-2,view+4,h+4);
 const left=Math.floor(cam/240)*240,right=cam+view+240,top=Math.floor(by/130)*130,bottom=by+h+130;
 for(let yy=top;yy<bottom;yy+=130){const offset=Math.abs(Math.floor(yy/130)%2)*120;for(let xx=left-240+offset;xx<right;xx+=240){c.strokeStyle='#51636b15';c.lineWidth=2;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+220,yy);c.lineTo(xx+220,yy+112);c.stroke();}}
 for(let xx=Math.floor(cam/900)*900;xx<right;xx+=900){c.fillStyle='#0d1d2977';c.fillRect(xx-10,top-130,20,bottom-top+260);c.fillStyle='#64736d16';c.fillRect(xx-8,top-130,3,bottom-top+260);}
 c.globalCompositeOperation='destination-out';for(const a of plan.layers)forgeMaskHole05(a);
 // Keep the avatar and immediate footing clear while distant structures blend.
 // This light is restricted to the allowed room/aperture union, so it cannot
 // reveal a neighbour through a shut shutter or a solid separating wall.
 c.save();c.beginPath();for(const a of plan.layers)c.rect(a.x,a.y,a.w,a.h);c.clip();const cx=player.x+player.w*.5,cy=player.y+player.h*.5,z=c.createRadialGradient(cx,cy,65,cx,cy,185);z.addColorStop(0,'#000');z.addColorStop(1,'#0000');c.fillStyle=z;c.fillRect(cx-185,cy-185,370,370);c.restore();
 c.globalCompositeOperation='source-over';c.globalAlpha=1;g.drawImage(forgeWallMask05,cam,by,view,h);
}
function forgeEndRoomView04(){
 g.restore();const plan=forgeRoomViewPlan04();g.save();
 // Every structural rim still follows the same authored floor and ceiling.
 // The rims are painted before the shared wall mask, so no old room outline
 // pops over the blend and no beam is drawn across a playable hole.
 const rimIds=new Set([...plan.ids,...plan.windows.flatMap(w=>[w.e.a,w.e.b])]);
 for(const id of rimIds){const q=forgeRooms460[id],pal=forgePalette460[q.district],down=forgeEdges460.some(e=>e.vertical&&e.a===id),hole=forgeShaftOffset460(q),segments=forgeSolids460.filter(b=>b.room===id&&b.kind==='deck').map(b=>[b.x,b.w,b.y]);
  for(const [x,w,fy] of segments){const shadow=g.createLinearGradient(0,fy+41,0,fy+104);shadow.addColorStop(0,'#071522aa');shadow.addColorStop(1,'#07152200');g.fillStyle=shadow;g.fillRect(x,fy+41,w,63);forgePlate460(x,fy+45,w,16,'#172b37',2);forgePlate460(x,fy+45,w,2,pal[1]+'33',0);}
  const above=forgeEdges460.find(e=>e.vertical&&e.b===id),ceilingY=q.f-FH460+37;
  for(const [x,w] of above?[[q.x,forgeShaftOffset460(forgeRooms460[above.a])],[q.x+forgeShaftOffset460(forgeRooms460[above.a])+290,1800-forgeShaftOffset460(forgeRooms460[above.a])-290]]:[[q.x,1800]]){forgePlate460(x,ceilingY,w,12,'#122733',0);forgePlate460(x,ceilingY+10,w,2,pal[1]+'28',0);}
 }
 g.restore();forgeCompositeRoomMask05(plan);
}

// Third-region melee feedback follows the unchanged three-stage hit model.
// Rendering helpers only: no damage, cooldown, input, save, RNG or camera writes.
function forgeMeleeVisual05(p){
 const stage=Math.max(0,Math.min(2,Number.isFinite(p.attackIndex)?p.attackIndex:0));
 const duration=.25+stage*.032;
 const progress=Math.max(0,Math.min(1,1-(p.attack||0)/duration));
 const angle=Number.isFinite(p.attackAngle)?p.attackAngle:(p.face>0?0:Math.PI);
 return {stage,duration,progress,angle,reach:65+stage*12,reverse:stage===1};
}
function forgeDrawMelee05(p){
 if(!(p.attack>0))return;
 const s=forgeMeleeVisual05(p),colors=['#bceff5','#c7c0f8','#fff0d0'];
 const span=1.56,start=s.reverse?.88-s.progress*.2:-.88+s.progress*.2;
 const end=start+(s.reverse?-span:span),tip=s.reverse?end:start+span;
 g.save();g.translate(p.x+14,p.y+19);g.rotate(s.angle);
 g.lineCap='round';g.lineJoin='round';g.strokeStyle=colors[s.stage];
 g.shadowColor=colors[s.stage];g.shadowBlur=8;
 g.lineWidth=[4.5,6.2,8][s.stage];
 g.beginPath();g.arc(0,0,s.reach-2,start,end,s.reverse);g.stroke();
 // The second cut reverses direction; the third has a fuller double crescent.
 // All strong strokes remain within the real 65 / 77 / 89 reach.
 g.shadowBlur=0;g.globalAlpha=.24+.12*(1-s.progress);g.lineWidth=2;
 g.beginPath();g.arc(0,0,s.reach-10,start-.04,end+.04,s.reverse);g.stroke();
 if(s.stage===2){g.globalAlpha=.43;g.lineWidth=3;g.beginPath();g.arc(0,0,s.reach-19,start+.12,end-.12);g.stroke();}
 const glintX=Math.cos(tip)*(s.reach-2),glintY=Math.sin(tip)*(s.reach-2);
 g.globalAlpha=.86;g.fillStyle=colors[s.stage];g.beginPath();g.arc(glintX,glintY,s.stage===2?3.3:2.3,0,Math.PI*2);g.fill();
 g.restore();
}
function forgeDrawCombatFeedback05(visible){
 for(const r of hitRings){
  if(visible&&!visible(r.x-r.r,r.y-r.r,r.r*2,r.r*2))continue;
  const alpha=Math.max(0,Math.min(1,r.life/r.max));
  g.save();g.globalAlpha=alpha*.8;g.strokeStyle=r.color;g.lineWidth=1.2+alpha*2.8;
  g.beginPath();g.arc(r.x,r.y,r.r,0,Math.PI*2);g.stroke();g.restore();
 }
 if(!combatTexts.length)return;
 g.save();g.textAlign='center';g.font='600 15px system-ui';g.lineWidth=3;g.strokeStyle='#14212b';
 for(const t of combatTexts){
  if(visible&&!visible(t.x-65,t.y-25,130,40))continue;
  g.globalAlpha=Math.max(0,Math.min(1,t.life*2));g.strokeText(t.text,t.x,t.y);
  g.fillStyle=t.strong?'#c1f3ed':'#f2dfb9';g.fillText(t.text,t.x,t.y);
 }
 g.restore();
}

