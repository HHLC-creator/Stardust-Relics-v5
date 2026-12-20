// Preview 12: an authored, readable factory, rather than additive scenery stamps.
// Rendering only. No platforms, hazards, saves, RNG, flags, time or camera writes.
// Append after forge-restore11.js. Functional consoles and travel car are drawn
// by the gameplay module; none of the scenery below impersonates those devices.

const forgeArtRooms12=[
 'city gate / mountain mouth','keeper house / warm domestic bay','central furnace / cast firebox',
 'distribution gallery / porcelain busbars','flywheel room / twin rotors','transmission / clutch housing',
 'loading dock / open freight aperture','signal tower / signal drum','dormitory / staggered roofs',
 'craft street / shop awning','maintenance / tool wall','condenser / radiator coils',
 'pump house / reciprocating piston','pressure well / accumulator bank','freight station / arrival hall',
 'lift shaft / counterweights','reservoir / curved tank','inspection canal / tunnel ribs',
 'sluice / three vertical shutters','filter garden / cartridge vessels','annealing / tunnel kiln',
 'cooling valve / heat exchanger','hammer workshop / die storage','twin sentries / interlock gate',
 'memory library / book stacks','coal route / hopper and coal chute','underground archive / filing vault',
 'observatory / telescope and oculus','geothermal well / basalt bore','slag reclaim / settling bowls',
 'furnace heart / blast-door chamber','ember outlook / working-city panorama'
];

function forgeDiscArt12(x,y,r,fill,stroke,width=2){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}
}
function forgeEllipseArt12(x,y,rx,ry,fill,stroke,width=2){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}
}
function forgeCastArt12(x,y,w,h,edge='#677e7c',warm=false){
 const z=g.createLinearGradient(x,y,x+w,y+h*.12);z.addColorStop(0,warm?'#5b554c':'#405961');z.addColorStop(.18,warm?'#71654e':'#57716f');z.addColorStop(.47,warm?'#3d3b36':'#2b454f');z.addColorStop(1,'#172d38');
 forgePlate460(x,y,w,h,z,Math.min(28,w*.16));
 // Rounded vertical highlights identify curved wall-mounted machinery. A
 // continuous warm horizontal line is deliberately reserved for real platforms.
 forgeLine460([[x+w*.14,y+22],[x+w*.14,y+h-22]],edge+'65',2);
 forgeLine460([[x+w-5,y+24],[x+w-5,y+h-15]],'#0b202a',3);
}
function forgeRivetsArt12(x,y,w,count=5,col='#a4ab91'){
 for(let i=0;i<count;i++){const xx=x+12+i*(w-24)/Math.max(1,count-1);forgeDiscArt12(xx,y,2.2,col);}
}
function forgePipeArt12(points,color='#6c8583',width=14,on=false){
 g.save();g.lineJoin='round';g.lineCap='round';forgeLine460(points,'#10242e',width+6);forgeLine460(points,color,width);
 forgeLine460(points.map(([x,y])=>[x-2,y-2]),'#b3bba63a',2);
 for(let i=1;i<points.length-1;i++)forgeDiscArt12(points[i][0],points[i][1],width*.6,'#314b51','#7f91854a',2);
 if(on){g.save();g.setLineDash([6,54]);g.lineDashOffset=-time*28;forgeLine460(points,color==='#718f8e'?'#b0e3d0':'#dcc48b',3);g.restore();}g.restore();
}
function forgeWheelArt12(x,y,r,angle,bright=false){
 // Mounted mechanical rotor, never an isolated floor-level interactive wheel.
 forgeDiscArt12(x,y,r+10,'#172e39','#4c64665e',3);forgeDiscArt12(x,y,r,null,bright?'#a4a68b':'#647a76',7);
 g.save();g.translate(x,y);g.rotate(angle);for(let i=0;i<8;i++){g.rotate(Math.PI/4);forgeLine460([[r*.18,0],[r-6,0]],bright?'#7e948d':'#48676c',7);}g.restore();
 forgeDiscArt12(x,y,r*.18,'#29454d','#9ca38a80',3);forgeDiscArt12(x,y,5,'#162b35');
}
function forgeGaugeArt12(x,y,r,value,cool=false){
 forgeDiscArt12(x,y,r+5,'#142c37','#425c61',4);forgeDiscArt12(x,y,r,'#72817b');
 g.save();g.translate(x,y);for(let i=0;i<7;i++){const a=Math.PI*.8+i*Math.PI*1.4/6;forgeLine460([[Math.cos(a)*r*.72,Math.sin(a)*r*.72],[Math.cos(a)*r*.86,Math.sin(a)*r*.86]],'#263d43',1.5);}
 const a=Math.PI*.8+value*Math.PI*1.4;forgeLine460([[0,0],[Math.cos(a)*r*.67,Math.sin(a)*r*.67]],cool?'#bee4cd':'#e4c28d',3);forgeDiscArt12(0,0,3,'#273e44');g.restore();
}
function forgeWallLampArt12(x,y,warm=true,on=true){
 forgeLine460([[x-28,y-29],[x-28,y+16],[x-7,y+16]],'#556e6e',4);forgePlate460(x-11,y-6,24,39,'#162b35',10);
 forgePlate460(x-7,y,16,22,on?(warm?'#d3b477':'#9acdbd'):'#5f756f',6);
 if(on)forgeGlowArt04(x+1,y+12,100,warm?'#d1a75b24':'#94cebd1e');
}
function forgeWallArt12(q){
 const p=forgePalette460[q.district],warm=['core','forge','mine','heart'].includes(q.district);
 g.save();g.translate(q.x,q.f);
 // Wall material, not a grid of false platforms. Subtle upright seams break
 // large fields, while one vault shadow gives the room a coherent volume.
 const z=g.createLinearGradient(0,-760,0,0);z.addColorStop(0,warm?'#283039d4':'#21313ad1');z.addColorStop(.6,p[0]+'a9');z.addColorStop(1,'#142936ba');g.fillStyle=z;g.fillRect(0,-780,1800,780);
 const shift=(q.id%3)*110;for(const xx of [70+shift,1640-shift*.3]){
  forgePlate460(xx,-735,23,735,'#172c3659',8);forgeLine460([[xx+5,-706],[xx+5,-45]],p[1]+'19',2);
 }
 g.strokeStyle=p[1]+'15';g.lineWidth=2;g.beginPath();g.moveTo(350,-775);g.bezierCurveTo(450,-690,1300,-690,1440,-775);g.stroke();
 for(let i=0;i<7;i++){const xx=90+forgeHashArt04(q.id*53+i*31)*1620,yy=-690+forgeHashArt04(q.id+i*7)*520;forgeLine460([[xx,yy],[xx+18+(i%3)*13,yy]],p[1]+'0e',1);}
 // Lamp sits against a side rib. Its small bounded glow never washes the full
 // traversal band, and there are no repeated fake controls by the room floor.
 if(![1,8,9,17,25,27,31].includes(q.id))forgeWallLampArt12(1680,-305,warm,forge460.power||q.id===0);
 g.restore();
}

// Plain architectural glazing. The former wrapper inserted another miniature
// train, cargo square and many horizontal bars inside every large window.
forgeWindowArt04=function(x,y,w,h,pal,lit){
 const z=g.createLinearGradient(x,y,x+w,y+h);z.addColorStop(0,lit?pal[2]+'26':'#132b35');z.addColorStop(1,'#102632');
 forgeArchArt04(x,y,w,h,z,pal[1]+'3b');
 for(let i=1;i<3;i++)forgeLine460([[x+i*w/3,y+35],[x+i*w/3,y+h-3]],'#50686a3f',3);
 forgeLine460([[x+8,y+h-3],[x+w-8,y+h-3]],'#6b838244',3);
};

function forgeCityApertureArt12(x,y,w,h,s,seed=0){
 g.save();forgeArchArt04(x,y,w,h,'#102735');g.beginPath();g.moveTo(x+4,y+h);g.lineTo(x+4,y+w*.4);g.bezierCurveTo(x+4,y-w*.06,x+w-4,y-w*.06,x+w-4,y+w*.4);g.lineTo(x+w-4,y+h);g.closePath();g.clip();
 const z=g.createLinearGradient(0,y,0,y+h);z.addColorStop(0,'#314049');z.addColorStop(.55,'#50473d');z.addColorStop(1,'#172f3a');g.fillStyle=z;g.fillRect(x,y,w,h);
 // Two depths inside the opening, with gentle camera-dependent parallax. All
// animation stays distant, small and below platform brightness.
 for(let layer=0;layer<2;layer++){
  const drift=(cam*.018+forgeCamera460*.008)*(layer+1),stride=layer?140:185;
  for(let i=-1;i<w/stride+2;i++){
   const xx=x+i*stride-(drift%stride),ww=75+(i%3+3)%3*14,ht=90+forgeHashArt04(seed+i*3+layer*21)*(h*.55),top=y+h-ht;
   g.fillStyle=layer?'#253d46':'#3d4d51';g.beginPath();g.moveTo(xx,y+h);g.lineTo(xx,top+25);g.lineTo(xx+ww*.3,top);g.lineTo(xx+ww*.6,top+17);g.lineTo(xx+ww,top+17);g.lineTo(xx+ww,y+h);g.fill();
   if(layer){for(let j=0;j<3;j++)if(forgeHashArt04(seed+i*11+j)>.36)forgePlate460(xx+13+j*19,top+50,5,12,s.powered?'#dfba776b':'#7d898129',2);}
  }
 }
 const base=y+h-29;g.save();g.globalAlpha=.45;forgeTrain07(x,base,time+seed*13,s.powered,w);g.restore();
 for(let i=0;i<3;i++){const xx=x+w*(.15+i*.29),top=y+70+(i%2)*50;forgePlate460(xx,top,13,h-70-(i%2)*50,'#243d47',3);forgeSteam07(xx+6,top,time+seed+i,s.powered?.65:.16);}
 g.restore();forgeArchArt04(x,y,w,h,'#00000000','#71817a50');
};
forgePanorama07=function(q,s){
 // A panorama is meaningful in a loading hall or an outlook, not stamped into
// every engineering room. Coordinates are local, as in the original helper.
 if([0,6,7,14,31].includes(q.id))forgeCityApertureArt12(q.id===31?560:930,-650,q.id===31?1170:700,q.id===31?560:320,s,q.id);
};

function forgeHouseArt12(x,y,w,h,lit=true){
 forgeArchArt04(x,y,w,h,'#213941','#70867c4a');
 forgeWindowArt04(x+25,y+50,w*.44,h*.37,['#20353d','#8b9e8a','#ebca8e'],lit);
 forgeArchArt04(x+w*.65,y+h*.52,w*.22,h*.48,'#152b33','#6a7c6b3d');
 forgeLine460([[x-12,y+45],[x+w*.48,y-28],[x+w+12,y+45]],'#879282',8);
}
function forgeRadiatorArt12(x,y,w,h,cool){
 forgeCastArt12(x,y,w,h,'#9eb9ab');
 for(let i=0;i<7;i++){const yy=y+25+i*(h-50)/6;forgeLine460([[x+25,yy],[x+w-25,yy]],'#18323e',11);forgeLine460([[x+25,yy-2],[x+w-25,yy-2]],'#85aaa137',3);}
 forgePipeArt12([[x+25,y],[x+25,y-48],[x+w-25,y-48],[x+w-25,y]],'#718f8e',15,cool);
}
function forgeStackArt12(x,y,w,h,rows=5,archive=false){
 forgePlate460(x,y,w,h,'#263440',9);forgeLine460([[x+7,y+14],[x+7,y+h-12]],'#7b819341',3);
 for(let j=0;j<rows;j++){const yy=y+20+j*(h-30)/rows;if(archive){forgePlate460(x+15,yy,w-30,(h-45)/rows,'#3f4b55',5);forgePlate460(x+w*.35,yy+12,w*.3,3,'#9e9f8f70',2);forgePlate460(x+w*.43,yy+22,w*.14,4,'#243b44',2);}else{
   for(let i=0;i<Math.floor((w-28)/19);i++){const hh=28+(i+j)%3*8;forgePlate460(x+15+i*19,yy+50-hh,13,hh,['#77796b','#647b7b','#7d7081','#9a8868'][(i+j)%4],2);}forgeLine460([[x+9,yy+52],[x+w-9,yy+52]],'#77848665',4);
  }}
}
function forgeCoalArt12(q,s){
 // Old coal route: low dark tunnel, suspended haul rail and a genuinely
// enclosed coal chute. No generic rack or misleading pair of floor gears.
 forgeArchArt04(85,-565,615,565,'#14262e','#64716b75');forgeArchArt04(125,-520,535,500,'#101e27','#45595360');
 for(let i=0;i<5;i++){const xx=150+i*101;poly([[xx,-20],[xx+35,-84-(i%3)*23],[xx+95,-34],[xx+115,-20]],'#253238');}
 forgeCastArt12(880,-570,340,180,'#8c8b71',true);
 poly([[895,-405],[1200,-405],[1110,-223],[1040,-223]],'#273a40');forgeLine460([[912,-398],[1050,-242]],'#6d77705a',7);forgeLine460([[1182,-398],[1100,-242]],'#101f28',9);
 for(let i=0;i<5;i++){const a=(time*(s.drive?.27:.03)+i*.2)%1;forgePlate460(1057+a*20,-390+a*145,8,7,'#15252b',3);}
 // Haul loop lives within the tunnel aperture. Tiny wagons and a dark rail
// read as background, unlike the full-bright travel station train.
 g.save();g.beginPath();g.rect(140,-485,510,140);g.clip();g.globalAlpha=.48;forgeTrain07(130,-356,time+18,s.drive,535);g.restore();
 forgeLine460([[154,-508],[154,-365],[635,-365],[635,-508]],'#3d565d75',6);
 forgeWallLampArt12(1310,-475,true,s.powered);forgeSteam07(1150,-575,time,.15);
}
function forgeThermalArt12(q,s){
 // Geothermal well: basalt fins, one huge vertical bore and pressure manifold.
// The operational three gauges remain drawn by the existing trial system.
 for(let i=0;i<7;i++){const xx=90+i*87,top=-680+(i%3)*55;poly([[xx,0],[xx-25,top+65],[xx+30,top],[xx+80,top+50],[xx+90,0]],['#26363c','#29383b','#24333a'][i%3]);}
 forgeGlowArt04(350,-255,330,'#cd8d4b26');
 forgeCastArt12(220,-625,240,590,'#8f8b74',true);forgePlate460(276,-590,125,520,'#172c32',60);forgePlate460(319,-563,37,460,s.powered?'#c2844370':'#644b3633',17);
 for(const yy of [-542,-375,-207]){forgeEllipseArt12(340,yy,142,42,'#273a40','#75877e66',5);forgeEllipseArt12(340,yy-7,126,29,'#293d43','#a3957250',3);}
 for(const xx of [720,1470]){forgePipeArt12([[xx,-20],[xx,-555],[xx+105,-555],[xx+105,-690]],'#777e6a',26,s.powered);forgeGaugeArt12(xx+106,-555,26,s.powered?.58+Math.sin(time*.8+xx)*.04:.14);}
 for(let i=0;i<4;i++)forgeSteam07(260+i*43,-650,time+i,s.powered?.45:.12);
}
function forgeSlagArt12(q,s){
 // Reclamation uses settling bowls and a contained glowing pour, rather than
// either the coal rack or the geothermal pressure tower.
 forgeArchArt04(70,-625,650,590,'#1d3038','#6f79694c');
 forgeCastArt12(127,-540,200,130,'#8e866c',true);
 forgeLine460([[220,-520],[220,-625],[660,-625]],'#546b6a',26);
 const flow=s.powered?1:.25;g.save();g.globalAlpha=flow;forgeLine460([[240,-412],[310,-310],[460,-280]],'#b96c3e',17);forgeLine460([[240,-412],[310,-310],[460,-280]],'#edaf6b',5);g.restore();
 for(let i=0;i<3;i++){const xx=415+i*390,yy=-190+i%2*55,rx=145-i*8;
  g.fillStyle='#20333c';g.beginPath();g.moveTo(xx-rx,yy);g.bezierCurveTo(xx-rx+12,yy+160,xx+rx-12,yy+160,xx+rx,yy);g.closePath();g.fill();
  forgeEllipseArt12(xx,yy,rx,32,'#32484a','#88927b65',5);forgeEllipseArt12(xx,yy-3,rx-15,21,s.powered?'#ad753eaa':'#59473780');
  if(s.powered){for(let j=0;j<3;j++){const age=(time*.24+j*.33+i*.21)%1;g.save();g.globalAlpha=(1-age)*.5;forgeEllipseArt12(xx-60+j*60,yy-3,8+age*15,2+age*4,null,'#e4af69',1.5);g.restore();}forgeSteam07(xx,yy-10,time+i,.35);}
  forgeLine460([[xx-rx*.65,yy+100],[xx-rx*.7,yy+145]],'#394c4c',13);forgeLine460([[xx+rx*.65,yy+100],[xx+rx*.7,yy+145]],'#243a40',13);
 }
 // Only the wall-bound drain has moving light; no bright cross-room conveyor.
 forgePipeArt12([[1320,-480],[1550,-480],[1550,-95]],'#77765d',21,s.powered);forgeGaugeArt12(1550,-480,23,s.powered?.58:.1);
}

forgeLandmark460=function(q){
 forgeWallArt12(q);const p=forgePalette460[q.district],s=forgeOperation07(q),on=s.powered,t=time;
 // Keep the complete keeper house and furnace, correcting additive clutter
// around them rather than replacing these landmarks with little wheel icons.
 if(q.id===1){forgeLandmarkBase04(q);g.save();g.translate(q.x,q.f);forgeHouseArt12(1160,-390,340,390,true);forgeWallLampArt12(444,-171,true,true);forgeSteam07(480,-461,t,.28);g.restore();return;}
 if(q.id===2){forgeHeroMachineArt04(q);g.save();g.translate(q.x,q.f);forgeArchArt04(970,-650,530,525,'#19313a','#78867b45');for(let i=0;i<4;i++)forgeLine460([[1030+i*125,-570],[1030+i*125,-173]],'#4d666740',12);forgeGaugeArt12(680,-230,36,on?.62+Math.sin(t*.45)*.04:.08);g.restore();return;}
 g.save();g.translate(q.x,q.f);g.lineJoin='round';g.lineCap='round';
 switch(q.id){
 case 0:{
  forgeCityApertureArt12(965,-650,710,570,s,0);forgeArchArt04(140,-640,590,640,'#24363e','#8e947a80');forgeArchArt04(207,-562,454,555,'#10242f','#4b666d88');
  for(let i=0;i<5;i++){const xx=250+i*80;forgeLine460([[xx,-520],[xx,-335]],'#536b6b',12);poly([[xx-13,-335],[xx+13,-335],[xx,-314]],'#536b6b');}
  forgePlate460(269,-594,330,45,'#30484b',12);g.fillStyle='#bdba93';g.font='18px system-ui';g.textAlign='center';g.fillText('山 腹 工 业 区',435,-565);break;}
 case 3:{
  forgeArchArt04(120,-625,570,625,'#20343d','#697c754f');
  for(let i=0;i<5;i++){const xx=180+i*101;forgeCastArt12(xx,-475,62,365,'#859c89');for(let j=0;j<4;j++){forgeDiscArt12(xx+31,-430+j*73,14,'#526c6b','#98a88b55',3);forgeDiscArt12(xx+31,-430+j*73,6,'#263e46');}forgePipeArt12([[xx+31,-475],[xx+31,-566],[760,-566]],'#647873',7,s.drive);}
  forgePlate460(1008,-548,490,345,'#20333d',20);for(let i=0;i<3;i++){forgePlate460(1040+i*150,-500,115,260,'#2c454c',17);for(let j=0;j<4;j++)forgePlate460(1064+i*150,-459+j*45,66,9,s.drive&&j===(Math.floor(t*1.4)+i)%4?'#c8bd7f70':'#71887c30',3);}break;}
 case 4:{
  forgeArchArt04(100,-645,640,645,'#1b303a','#7b88714f');forgeWheelArt12(340,-325,185,s.shaft,true);forgeWheelArt12(625,-530,83,-s.shaft*2.2);
  forgeLine460([[340,-515],[625,-613],[625,-447],[340,-140]],'#506a68',9);forgeLine460([[340,-325],[340,-35]],'#354e56',30);
  forgeWindowArt04(1025,-630,510,240,p,on);forgeCastArt12(1120,-310,310,170,'#7d928b');for(let i=0;i<8;i++)forgeLine460([[1150+i*35,-275],[1150+i*35,-170]],'#18333e',8);break;}
 case 5:forgeTransmissionHall13(t);break;
 case 6:{
  forgeCityApertureArt12(850,-690,850,560,s,6);forgeLine460([[155,-30],[155,-630],[730,-630]],'#506a6e',22);forgeLine460([[165,-610],[720,-610]],'#8b948263',4);
  // Hook is visibly curved; rectangular suspended cargo is never placed in
// this playable-space layer. Real travel remains the station's own object.
  const cx=410+Math.sin(t*(on?.23:.02))*130,drop=185+Math.sin(t*.37)*50;forgePlate460(cx-32,-648,64,35,'#526b6d',14);forgeLine460([[cx,-613],[cx,-613+drop]],'#81968c',3);g.strokeStyle='#929c8b';g.lineWidth=8;g.beginPath();g.arc(cx,-603+drop,18,-Math.PI*.45,Math.PI*.8);g.stroke();
  forgeCastArt12(190,-180,270,180,'#737d70',true);forgeLine460([[222,-148],[426,-38]],'#9b9b7d30',8);break;}
 case 7:{
  forgeCityApertureArt12(860,-660,840,490,s,7);forgeArchArt04(140,-665,490,665,'#20363e','#76877a66');
  for(let i=0;i<3;i++){forgeDiscArt12(380,-500+i*130,53,'#172d37','#496460',9);forgeDiscArt12(380,-500+i*130,33,i===(on?1:2)?'#b79b5e':'#384f54');}
  forgeLine460([[380,-565],[380,-625],[675,-625]],'#637a74',14);forgeGaugeArt12(650,-125,52,on?.7:.12);break;}
 case 8:{
  forgeHouseArt12(80,-330,230,330,true);forgeHouseArt12(345,-440,250,440,true);forgeHouseArt12(645,-310,210,310,true);
  forgeLine460([[130,-487],[300,-470],[650,-474],[800,-492]],'#84928570',2);for(let i=0;i<5;i++)forgePlate460(225+i*100,-471+Math.sin(i)*5,30,43,['#7b8f8588','#b4a17a70','#607c7a80'][i%3],4);
  forgeArchArt04(1100,-450,455,450,'#263b40','#80907c44');forgeWindowArt04(1160,-398,325,220,p,true);forgeWallLampArt12(1550,-170,true,true);break;}
 case 9:{
  forgeHouseArt12(120,-390,590,390,true);forgePlate460(190,-300,390,140,'#183039',20);forgeLine460([[150,-315],[665,-315]],'#777f68',10);
  g.fillStyle='#687a62';g.beginPath();g.moveTo(145,-315);g.lineTo(182,-246);g.bezierCurveTo(300,-236,510,-236,640,-246);g.lineTo(673,-315);g.closePath();g.fill();for(let i=0;i<6;i++)forgeLine460([[180+i*83,-306],[195+i*80,-250]],'#b0a77b44',8);
  forgeCastArt12(1020,-315,390,250,'#94967a',true);for(let i=0;i<5;i++){const xx=1070+i*65;forgeLine460([[xx,-275],[xx,-175]],'#768a78',5);forgeDiscArt12(xx,-168,13,null,'#99a18a88',4);}forgeWallLampArt12(1510,-410,true,true);break;}
 case 10:{
  forgeArchArt04(90,-570,600,570,'#20363e','#73817a55');forgeCastArt12(180,-295,340,285,'#96a28b');for(let i=0;i<5;i++){forgePlate460(210,-264+i*47,280,31,'#263f49',6);forgePlate460(322,-252+i*47,55,5,'#9aa38b70',3);}
  forgePipeArt12([[600,-28],[600,-316]],'#6f8581',15,s.powered);forgeWorkshopArm13(t,s.powered);
  forgePlate460(1065,-540,430,325,'#20353e',24);for(let i=0;i<3;i++){const xx=1130+i*130;forgeLine460([[xx,-475],[xx,-305]],'#687e77',5);forgeDiscArt12(xx,-287,20,null,'#98aa8d66',5);}break;}
 case 11:{
  forgeRadiatorArt12(130,-470,465,370,s.cool);forgeRadiatorArt12(940,-650,540,245,s.cool);forgePipeArt12([[120,-520],[120,-645],[650,-645],[650,-260]],'#718f8e',22,s.cool);
  if(s.cool)forgeSteam07(650,-315,t,.5);
  // Existing relief07 interaction lives at this exact world point.
  forgeCastArt12(1070,-116,70,105,'#91b3a0');forgeWheelArt12(1100,-60,26,s.relieved?Math.PI/2:0,true);forgeGaugeArt12(1138,-127,24,s.relieved?.2:s.cool?.72:.1,true);break;}
 case 12:{
  forgeArchArt04(95,-570,640,570,'#1d3540','#718e8555');forgeCastArt12(170,-470,175,430,'#98b7a3');forgeCastArt12(450,-470,175,430,'#98b7a3');
  for(let i=0;i<2;i++){const xx=255+i*280,yy=-380+s.pump*100;forgePlate460(xx-28,yy,56,90,'#819c91',16);forgeLine460([[xx,yy+85],[xx,-55]],'#5f8984',17);forgeEllipseArt12(xx,-55,85,20,'#304f53','#8ba39366',3);}
  forgePipeArt12([[180,-490],[180,-590],[620,-590],[620,-490]],'#718f8e',23,s.cool);forgeGaugeArt12(400,-590,33,s.cool?.65+Math.sin(t*1.8)*.06:.08,true);
  forgeArchArt04(1020,-430,440,430,'#18333d','#526d6a44');for(let i=0;i<5;i++)forgeLine460([[1080+i*73,-355],[1080+i*73,-47]],'#608c8a55',15);break;}
 case 13:{
  // Open middle: the escape silhouette and route must dominate this chamber.
  for(const xx of [110,420,1500]){forgeCastArt12(xx,-660,130,610,'#8aa694');for(let i=0;i<4;i++)forgeEllipseArt12(xx+65,-575+i*145,77,17,'#314f54','#7b9c8c50',3);forgePipeArt12([[xx+65,-660],[xx+65,-735]],'#718f8e',17,s.cool);}
  forgeGaugeArt12(216,-420,31,s.cool?.63+Math.sin(t*.6)*.04:.12,true);forgeGaugeArt12(1571,-315,28,s.cool?.67:.08,true);
  if(s.cool){forgeSteam07(175,-680,t,.45);forgeSteam07(1560,-680,t+1,.4);}break;}
 case 14:{
  // The large, usable train is intentionally left to forgeDrawControl12.
  forgeCityApertureArt12(955,-670,745,415,s,14);forgeArchArt04(130,-610,580,610,'#203842','#86947a69');forgeArchArt04(185,-535,465,515,'#142d38','#6c817565');
  forgePlate460(270,-526,300,54,'#435a5a',17);forgeRivetsArt12(285,-512,270,5);forgePlate460(309,-503,218,12,'#a1ac8c69',4);
  forgeLine460([[815,-40],[815,-500]],'#526e71',12);forgeDiscArt12(815,-505,38,'#203844','#8a9b8459',5);forgeDiscArt12(815,-505,19,on?'#a1ba83':'#796b4e');break;}
 case 15:{
  for(const xx of [130,650]){forgeLine460([[xx,-755],[xx,-25]],'#3c5a65',25);forgeLine460([[xx-4,-745],[xx-4,-34]],'#8da39755',3);}
  forgeWheelArt12(390,-675,135,s.shaft*.6,true);forgeLine460([[265,-675],[265,-58]],'#6d8982',4);forgeLine460([[515,-675],[515,-58]],'#6d8982',4);
  const yy=-450+(on?Math.sin(t*.25)*75:0);forgeCastArt12(210,yy,350,270,'#88a08d');forgeArchArt04(245,yy+25,280,220,'#142e3c','#6c8d8359');for(let i=0;i<5;i++)forgeLine460([[270+i*55,yy+82],[270+i*55,yy+235]],'#4c7073',5);
  forgeCastArt12(1190,-560,210,450,'#7a8d7c');for(let i=0;i<5;i++)forgePlate460(1220,-530+i*81,150,42,'#334f58',12);break;}
 case 16:{
  forgeArchArt04(100,-660,1510,660,'#19323e','#72918b69');forgeArchArt04(145,-595,1420,575,'#233f49','#657e7657');
  const water=g.createLinearGradient(0,-260,0,0);water.addColorStop(0,'#51817b6a');water.addColorStop(1,'#1f4b5888');forgePlate460(160,-258,1390,240,water,24);
  for(let j=0;j<4;j++){const pts=[];for(let i=0;i<22;i++)pts.push([170+i*65,-242+j*43+Math.sin(t*.6+i*.68+j)*3]);forgeLine460(pts,'#a2c4b92b',2);}for(const xx of [190,1460])forgeLine460([[xx,-500],[xx,-25]],'#557a7f70',17);break;}
 case 17:{
  for(let i=0;i<4;i++){const xx=100+i*400;forgeArchArt04(xx,-570,310,570,'#193540','#617f8052');forgeArchArt04(xx+25,-535,260,520,'#112b38','#384f565c');}
  for(let i=0;i<12;i++){const a=(t*.12+i*.083)%1;forgeDiscArt12(170+i*123,-15-a*455,2+(i%3),null,'#a0c6c037',1);}
  for(let j=0;j<3;j++){const pts=[];for(let i=0;i<18;i++)pts.push([100+i*90,-100-j*110+Math.sin(i*.7-t*.8+j)*7]);forgeLine460(pts,'#77a6a124',3);}break;}
 case 18:{
  forgeArchArt04(120,-640,620,640,'#18313c','#728d8566');for(let i=0;i<3;i++){const xx=175+i*180;forgeCastArt12(xx,-540,145,510,'#8ca398');for(let j=0;j<7;j++)forgeLine460([[xx+15,-492+j*64],[xx+130,-492+j*64]],'#152e386e',5);}
  forgePipeArt12([[100,-590],[770,-590],[770,-355]],'#718f8e',18,s.cool);forgeWheelArt12(770,-355,58,s.cool?t*.2:0);
  forgeArchArt04(1060,-500,450,500,'#173b46','#5c85804f');forgeEllipseArt12(1285,-95,178,24,'#376c6a52');break;}
 case 19:{
  for(let i=0;i<4;i++){const xx=135+i*165;forgeCastArt12(xx,-500+(i%2)*45,120,465-(i%2)*45,'#a3b7a0');forgePlate460(xx+28,-405+(i%2)*45,64,240,'#183c42',26);
   for(let j=0;j<9;j++)forgeDiscArt12(xx+44+(j%3)*17,-374+(i%2)*45+Math.floor(j/3)*65,3,'#819b6f75');}
  forgePipeArt12([[125,-550],[755,-550],[755,-90]],'#718f8e',17,s.cool);for(let i=0;i<7;i++){const xx=1050+i*70;forgeLine460([[xx,-30],[xx+12,-114-i%3*32]],'#486f5e',5);for(let j=0;j<3;j++)forgeEllipseArt12(xx+(j%2?22:-3),-66-j*24,19,7,'#64825c99');}break;}
 case 20:{
  forgeArchArt04(110,-595,660,595,'#2b3438','#a194725a');forgeArchArt04(170,-510,535,480,'#172b32','#6e74635b');forgeArchArt04(230,-445,410,405,on?'#9f633b60':'#6047313e','#b6977240');
  for(let i=0;i<6;i++)forgeLine460([[270+i*65,-375],[270+i*65,-105]],'#344349',15);forgeGlowArt04(435,-170,270,on?'#eda45325':'#a4793810');
  forgeCastArt12(1050,-520,370,310,'#949379',true);for(let i=0;i<6;i++)forgePlate460(1080,-477+i*40,310,15,'#213b43',7);forgeSteam07(650,-570,t,on?.55:.08);break;}
 case 21:{
  forgeArchArt04(115,-630,670,630,'#1b3540','#7d9a895a');forgeRadiatorArt12(185,-485,510,365,s.cool);
  for(const xx of [135,735])forgePipeArt12([[xx,-30],[xx,-570],[xx+130,-650]],'#718f8e',27,s.cool);
  forgeGaugeArt12(740,-375,41,s.cool?.62:.1,true);forgeCastArt12(1130,-615,335,330,'#90b09b');for(let i=0;i<9;i++)forgeLine460([[1160+i*32,-565],[1160+i*32,-320]],'#16343f',11);break;}
 case 22:{
  // Real press shells/crowns are drawn later at their physical positions.
// Storage dies are recessed into a dark wall, without ledge-colored top strips.
  forgeArchArt04(100,-630,610,630,'#22333b','#8c8e735b');for(let i=0;i<3;i++){const xx=165+i*178;forgeCastArt12(xx,-455,125,345,'#8e967c',true);forgePlate460(xx+20,-415,85,170,'#1c3038',22);forgeDiscArt12(xx+62,-331,36,null,'#697c6966',9);}
  forgePipeArt12([[130,-680],[690,-680],[690,-560]],'#7c8370',20,s.powered);forgeWallLampArt12(1100,-560,true,on);forgeSteam07(1230,-525,t,on?.5:.1);break;}
 case 23:{
  forgeArchArt04(120,-680,610,680,'#21333d','#8d8b7469');forgeArchArt04(205,-588,440,570,'#142932','#6b817967');
  for(const xx of [182,642]){forgeCastArt12(xx,-510,62,450,'#8b9a7c',true);forgePlate460(xx+16,-430,30,150,'#263d42',13);forgeDiscArt12(xx+31,-231,13,s.powered?'#bbad6d':'#58645a');}
  for(let i=0;i<4;i++){forgeLine460([[290+i*83,-500],[290+i*83,-67]],'#394e51',12);}
  forgePlate460(1060,-590,480,370,'#1d333d',27);for(let i=0;i<2;i++){const xx=1140+i*245;g.fillStyle='#6c7f6f';g.beginPath();g.moveTo(xx,-515);g.lineTo(xx+100,-489);g.lineTo(xx+80,-360);g.lineTo(xx+50,-327);g.lineTo(xx+20,-360);g.closePath();g.fill();forgeDiscArt12(xx+50,-440,20,null,'#bbad7d66',4);}break;}
 case 24:{
  for(let i=0;i<4;i++)forgeStackArt12(100+i*150,-555,130,555,6,false);forgeHouseArt12(1120,-500,390,500,true);forgePlate460(1155,-200,320,130,'#364a4b',22);forgeWallLampArt12(1460,-235,true,true);break;}
 case 25:forgeCoalArt12(q,s);break;
 case 26:{
  forgeArchArt04(90,-670,665,670,'#252f40','#8a8a9e54');for(let i=0;i<3;i++)forgeStackArt12(135+i*200,-550,170,550,7,true);
  forgePlate460(1000,-570,530,340,'#35444d',22);for(let i=0;i<5;i++){forgePlate460(1040+i*95,-530,75,240,'#9d9a8059',10);forgeLine460([[1055+i*95,-480],[1100+i*95,-480]],'#c3bc9d4d',2);}forgeWallLampArt12(1510,-212,true,true);break;}
 case 27:{
  forgeDiscArt12(380,-350,255,'#142b38','#71828e68',10);forgeDiscArt12(380,-350,222,'#102735','#84908e44',3);
  for(let i=0;i<36;i++){const a=i*2.39996,rr=38+forgeHashArt04(i*13)*165;forgeDiscArt12(380+Math.cos(a)*rr,-350+Math.sin(a)*rr,.8+i%3*.45,'#bbc2b97a');}
  g.save();g.translate(380,-350);g.rotate(-.55);forgeCastArt12(-24,-50,290,100,'#aba78b',true);forgeEllipseArt12(270,0,25,53,'#1b3442','#b1b49b80',4);forgeLine460([[-3,54],[-3,205]],'#5e7174',26);g.restore();
  forgeEllipseArt12(1170,-385,225,105,null,'#9ba0a744',3);g.save();g.translate(1170,-385);g.rotate(t*.03);forgeDiscArt12(0,0,50,'#6d7b8077','#b5b6a255',3);forgeDiscArt12(150,0,17,'#acaa8c88');g.restore();forgeWallLampArt12(1450,-120,false,true);break;}
 case 28:forgeThermalArt12(q,s);break;
 case 29:forgeSlagArt12(q,s);break;
 case 30:{
  forgeArchArt04(140,-700,660,700,'#223540','#9e987c72');forgeArchArt04(215,-605,510,590,'#122b37','#72887a63');
  for(let i=0;i<7;i++){const xx=260+i*62;forgeLine460([[xx,-505],[xx,-65]],'#3b555b',22);}
  forgeDiscArt12(475,-332,120,'#263d45','#8c947b69',12);forgeDiscArt12(475,-332,88,'#172e39','#77877466',4);poly([[475,-387],[523,-330],[475,-265],[427,-330]],on?'#cbba7d88':'#61776d55');
  for(const xx of [150,800]){forgeCastArt12(xx,-470,52,400,'#a69e7e',true);forgeGaugeArt12(xx+26,-502,27,on?.72:.1);}
  forgeWindowArt04(1100,-650,480,320,p,on);forgeGlowArt04(475,-330,310,on?'#d9b66a21':'#6c768516');break;}
 case 31:{
  forgeCityApertureArt12(540,-730,1170,685,s,31);forgeArchArt04(65,-550,365,550,'#263942','#8e947a60');
  forgeGlowArt04(1190,-510,370,on?'#eac78824':'#bdac7b15');forgeDiscArt12(1235,-500,106,'#cdb67f24');for(let i=0;i<7;i++){const xx=100+i*47;forgeLine460([[xx,-240],[xx,-140-(i%3)*35]],'#6a837d51',8);}break;}
 }
 g.restore();
};

// Bolted steel box sections: no unsupported triangular "spikes" dangling from
// the underside. This renderer reads collision geometry exactly as supplied.
forgeDrawPlatform10=function(b,pal){
 const {x,y,w,h}=b;g.save();const z=g.createLinearGradient(0,y,0,y+h);z.addColorStop(0,'#627c7b');z.addColorStop(.23,'#3d5963');z.addColorStop(1,'#1c3441');
 forgePlate460(x,y+3,w,h-3,z,Math.min(4,h*.16));forgeLine460([[x+1,y+2],[x+w-2,y+2]],'#f0d8a5',4);forgeLine460([[x+3,y+6],[x+w-4,y+6]],'#a1b9ab',1);
 forgeLine460([[x+2,y+h-3],[x+w-2,y+h-3]],'#102532',4);forgeLine460([[x+w-2,y+7],[x+w-2,y+h-3]],'#0b202b',3);
 // Recessed end caps and sparse rivets reinforce thickness without introducing
// additional silhouettes below a collision surface.
 for(const xx of [x+7,x+w-10]){forgeLine460([[xx,y+9],[xx,y+h-6]],'#17343e66',2);if(h>16)forgeDiscArt12(xx+2,y+12,2,'#a5b6a3');}
 for(let xx=x+35;xx<x+w-24;xx+=120){forgeDiscArt12(xx,y+12+Math.sin(xx*.07)*.5,2,'#a4b5a3');if(b.specialShortcut08)forgeLine460([[xx+9,y+8],[xx+19,y+h-6]],'#1a343e',2);}
 if(h>=38)for(let xx=x+145;xx<x+w-20;xx+=210)forgeLine460([[xx,y+10],[xx,y+h-7]],'#122b3666',2);
 g.restore();
};

