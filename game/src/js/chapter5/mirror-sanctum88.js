// ================= v5.19.0 预览88《镜影归心》 · 第五章寂静守望者、四组镜影解谜、碎月花窗支线与去AI味银镜UI =================
let mirrorUiOpen88=false;

// --- 1. 静态设定：潮汐镜莲（自动回能）、5座古羊皮纸潮汐碑刻、3处水镜旧影气泡、3片碎月琉璃 ---
const M88_LOTUSES=[
 {x:9245,y:1140,name:'双莲镜莲'},
 {x:6290,y:1160,name:'渊岸镜莲'},
 {x:10455,y:420,name:'东廊镜莲'},
 {x:13460,y:420,name:'黑镜镜莲'}
];

const M88_STELES=[
 {id:'stele1',x:960,y:420,title:'潮汐碑刻 · 初镜潮铭',
  pages:['「抬头望月者仅见半轮，低眉观水者方得满圆。」','初入镜海的行人总以为海面只是虚影——殊不知沉在倒影里的，才是旧日真正筑起过的石阶。']},
 {id:'stele2',x:3920,y:1160,title:'潮汐碑刻 · 银渊沉纪',
  pages:['「当表海静谧如冰，旧城便缓缓沉入镜背，以液态月光守望千秋。」','若在深渊听见极远处传来缓慢钟鸣，不必惊慌——那是失落银殿仍在随潮呼吸。']},
 {id:'stele3',x:8700,y:1140,title:'潮汐碑刻 · 镜影铭文',
  pages:['「留影于岸，纵身入渊；一线银丝不断，故人不失归途。」','月影分身具实体之重，可代你镇压银莲符板；回溯刹那所绽银芒，亦能隔栅斩裂顽晶。']},
 {id:'stele4',x:4960,y:-680,title:'潮汐碑刻 · 折光圣诗',
  pages:['「金阳与银月本不相逢，唯借五面古镜，方在花窗心头合为一瞬虹霓。」','三片碎月琉璃散落于渊底、东廊与高穹，归位之时，七彩星河将重降钟顶。']},
 {id:'stele5',x:12320,y:420,title:'潮汐碑刻 · 黑镜终铭',
  pages:['「步过无波黑镜之时，不必回头——你所经历的林风、炉火与街钟，早已映在足下。」','潮汐观测者只审视一件事：当倒影与真身彼此相向，你是否仍认得自己的星光。']}
];

const M88_WHISPERS=[
 {id:'w1',x:1220,y:420,text:'水面下，似乎有旧时的阶梯在发光……'},
 {id:'w2',x:9800,y:420,text:'镜中的你，正举起同一柄星针。'},
 {id:'w3',x:12920,y:420,text:'极光落在黑镜上，像走过整片银河。'}
];

const M88_GLASS_SHARDS=[
 {id:'glass1',x:6480,y:1302,label:'渊底碎月琉璃',area:'潜镜深殿西深渊'},
 {id:'glass2',x:10665,y:362,label:'镜廊碎月琉璃',area:'双面镜厅东廊晶栅'},
 {id:'glass3',x:9140,y:-776,label:'穹顶碎月琉璃',area:'玫瑰花窗天桥高廊'}
];

const M88_DISH_ITEMS=[
 {id:'dish_heart',flag:'dishHeart88',name:'潮汐残心',kind:'永久成长',price:80,
  story:'澄舟在黑镜潮落时拾得的半枚星心，触手微凉，贴近胸口却有温热潮汐轻轻搏动。',
  effect:'立即收入一枚「心之碎片」，集齐四枚永久提升生命上限。',
  quote:'「星海这么宽，多留一颗心照着路，走得更安稳些。」'},
 {id:'dish_map',flag:'dishMap88',name:'镜海古舆图',kind:'静海秘记',price:45,
  story:'以银粉绘于薄绢上的镜海潮图，细细标出三片碎月琉璃坠落的微光方位。',
  effect:'揭示三片碎月琉璃所在，并在星引与行旅中为你记下方位。',
  quote:'「老朽摇了半辈子舟，最清楚碎光落在哪几处静水里。」'},
 {id:'dish_dew',flag:'dishDew88',name:'清月星露',kind:'潮汐护佑',price:25,repeatable:true,
  story:'澄舟提灯映月凝成的一盏清露，饮下时如月波拂过衣襟。',
  effect:'立刻补满星露瓶与生命，并赐予一层可抵挡一次伤害的暖光护盾。',
  quote:'「前头水寒，喝一口清月露再往深处走吧。」'}
];

function mirrorGlassCount88(){
 return M88_GLASS_SHARDS.filter(s=>mirrorFlag55(s.id)).length;
}

// --- 2. 彻底去 AI 味：雕花月银镜框样式与面板替代原生 <dialog> ---
(function mountMirrorStyles88(){
 if(document.getElementById('mirror88Styles'))return;
 const st=document.createElement('style');st.id='mirror88Styles';
 st.textContent=`
 .m88-backdrop{position:fixed;inset:0;z-index:128;display:grid;place-items:center;padding:20px;background:rgba(5,12,24,.46);backdrop-filter:blur(4px);animation:m88Fade .22s ease}
 @keyframes m88Fade{from{opacity:0}to{opacity:1}}
 .m88-scroll{position:relative;width:min(460px,92vw);padding:26px 28px 22px;background:linear-gradient(180deg,#f5f8fc 0%,#eaf1f8 100%);color:#1b2e43;border:1px solid #8eb4cf;box-shadow:0 20px 54px rgba(4,12,28,.45),0 0 0 4px rgba(15,32,56,.88),0 0 0 5px rgba(214,238,255,.55);font-family:"Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif}
 .m88-scroll::before,.m88-scroll::after{content:"✦";position:absolute;color:#c5a25d;font-size:11px;line-height:1}
 .m88-scroll::before{top:8px;left:10px}.m88-scroll::after{bottom:8px;right:10px}
 .m88-eyebrow{font-size:11px;letter-spacing:3px;color:#5a7a96;text-align:center;margin:0 0 4px}
 .m88-title{font-size:21px;font-weight:600;letter-spacing:2.5px;color:#14283e;text-align:center;margin:0 0 10px}
 .m88-sub{font-size:13px;line-height:1.8;color:#3d5670;text-align:center;white-space:pre-line;margin:0 0 16px;padding-bottom:14px;border-bottom:1px solid rgba(124,162,190,.42)}
 .m88-list{display:flex;flex-direction:column;gap:6px}
 .m88-item{display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 14px;background:rgba(255,255,255,.65);border:1px solid rgba(138,176,204,.45);border-left:3px solid transparent;color:#1b324a;font:600 14px/1.4 "Songti SC","STSong","Noto Serif CJK SC",serif;letter-spacing:1px;cursor:pointer;text-align:left;transition:background .15s,border-color .15s,transform .15s}
 .m88-item:hover,.m88-item:focus-visible,.m88-item.is-cur{outline:none;background:#ffffff;border-color:#c9a65f;border-left-color:#c9a65f;transform:translateX(3px);box-shadow:0 4px 12px rgba(22,48,76,.08)}
 .m88-item small{font:500 11px system-ui;color:#68849e;letter-spacing:.4px}
 .m88-foot{margin-top:14px;padding-top:10px;border-top:1px solid rgba(124,162,190,.3);display:flex;justify-content:space-between;font:11.5px system-ui;color:#647f99}

 /* 澄舟银镜交换盘（左右双栏宣纸银框，零胶囊零系统Emoji！） */
 .m88-dish{position:relative;width:min(760px,94vw);background:linear-gradient(180deg,#f6f9fc 0%,#e9f0f7 100%);color:#1b2e43;border:1px solid #96bad4;box-shadow:0 24px 64px rgba(4,12,28,.5),0 0 0 5px #10233d,0 0 0 6px rgba(210,236,255,.55);padding:24px 28px 20px;font-family:"Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif}
 .m88-dish-head{display:flex;align-items:flex-end;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid rgba(126,164,192,.45);margin-bottom:18px}
 .m88-dish-head h3{margin:2px 0 0;font-size:22px;letter-spacing:2.5px;color:#13273d;font-weight:600}
 .m88-dish-head small{display:block;font-size:11px;letter-spacing:3px;color:#5a7b97}
 .m88-dust{font:600 14px "Songti SC","Noto Serif CJK SC",serif;color:#8e6b29;letter-spacing:1px}
 .m88-close{border:1px solid #a8746e;background:#f8ece9;color:#7a3832;padding:6px 14px;font:600 12.5px "Songti SC",serif;letter-spacing:1.2px;cursor:pointer;margin-left:14px}
 .m88-close:hover,.m88-close:focus-visible{outline:none;background:#f2dcd6}
 .m88-dish-body{display:grid;grid-template-columns:255px 1fr;gap:24px;min-height:248px}
 .m88-dish-list{display:flex;flex-direction:column;gap:8px;border-right:1px solid rgba(126,164,192,.36);padding-right:18px}
 .m88-dish-row{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:12px 12px;background:rgba(255,255,255,.56);border:1px solid rgba(138,176,204,.38);border-left:3px solid transparent;color:#1b3148;cursor:pointer;text-align:left;font-family:inherit;transition:background .15s,border-color .15s}
 .m88-dish-row.is-cur,.m88-dish-row:hover{background:#ffffff;border-color:#c6a35e;border-left-color:#c6a35e}
 .m88-dish-row b{display:block;font-size:15px;letter-spacing:1px;color:#152a40}
 .m88-dish-row span{font-size:12px;color:#876628}
 .m88-stamp{display:inline-block;padding:2px 5px;border:1.5px solid #a64a42;color:#a64a42;font-size:11px;font-weight:700;letter-spacing:1px;transform:rotate(-7deg)}
 .m88-dish-detail{display:flex;flex-direction:column;justify-content:space-between}
 .m88-dish-quote{margin:12px 0;padding:10px 14px;border-left:2px solid #96b9d4;background:rgba(215,232,246,.35);color:#2d4a66;font-size:13.5px;line-height:1.75;font-style:italic}
 .m88-dish-story{margin:0 0 8px;font-size:14px;line-height:1.85;color:#274059}
 .m88-dish-eff{margin:0;font-size:12.5px;line-height:1.7;color:#54708a;padding-top:8px;border-top:1px dashed rgba(130,168,196,.4)}
 .m88-buy{margin-top:14px;align-self:flex-start;padding:9px 22px;border:1px solid #b89146;background:linear-gradient(180deg,#fdf7e7,#f2e3bc);color:#4f3812;font:600 14px "Songti SC",serif;letter-spacing:1.4px;cursor:pointer;box-shadow:0 4px 14px rgba(138,104,38,.16)}
 .m88-buy:hover:not(:disabled),.m88-buy:focus-visible:not(:disabled){outline:none;filter:brightness(1.03);border-color:#8f6b24}
 .m88-buy:disabled{opacity:.5;cursor:default}
 @media(max-width:680px){.m88-dish-body{grid-template-columns:1fr}.m88-dish-list{border-right:0;border-bottom:1px solid rgba(126,164,192,.36);padding-right:0;padding-bottom:12px}}
 `;
 document.head.appendChild(st);
})();

// 覆写旧 mirrorPanel55：彻底告别暗蓝原生 <dialog>，改用雕花月银镜框行旅卷！
mirrorPanel55=function(id,title,items){
 const prev=document.getElementById(id);if(prev)prev.remove();
 const wrap=document.createElement('div');wrap.id=id;wrap.className='m88-backdrop';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');
 const lines=String(title).split('\n'),head=lines[0].replace(/^✦\s*/,''),sub=lines.slice(1).join('\n').trim();
 wrap.innerHTML='<article class="m88-scroll">'
  +'<p class="m88-eyebrow">MIRROR SEA · 镜海行旅</p>'
  +'<h3 class="m88-title">'+head+'</h3>'
  +(sub?'<p class="m88-sub">'+sub+'</p>':'')
  +'<div class="m88-list"></div>'
  +'<footer class="m88-foot"><span>W / S 选择 · K 确认</span><span>Esc 合卷</span></footer>'
  +'</article>';
 const list=wrap.querySelector('.m88-list');
 let cur=0;
 const btns=[];
 const close=()=>{
  window.removeEventListener('keydown',onKey,true);
  wrap.remove();mirrorUiOpen88=false;playing=true;resetButtons();
 };
 const sync=()=>{btns.forEach((b,i)=>b.classList.toggle('is-cur',i===cur));btns[cur]?.focus()};
 items.forEach(([name,action],i)=>{
  const b=document.createElement('button');b.type='button';b.className='m88-item';
  b.innerHTML='<span>'+name+'</span><small>'+(i===items.length-1&&items.length>1?'静憩':'启程')+'</small>';
  b.onmouseenter=()=>{cur=i;sync()};
  b.onclick=()=>{close();action()};
  list.appendChild(b);btns.push(b);
 });
 const onKey=e=>{
  if(!document.body.contains(wrap))return;
  if(e.code==='Escape'){e.preventDefault();e.stopPropagation();close();return}
  if(e.code==='ArrowUp'||e.code==='KeyW'){e.preventDefault();e.stopPropagation();cur=(cur-1+btns.length)%btns.length;sync();return}
  if(e.code==='ArrowDown'||e.code==='KeyS'){e.preventDefault();e.stopPropagation();cur=(cur+1)%btns.length;sync();return}
  if(e.code==='KeyK'||e.code==='Enter'||e.code==='Space'||e.code==='KeyR'){e.preventDefault();e.stopPropagation();btns[cur]?.click();return}
 };
 wrap.onclick=e=>{if(e.target===wrap)close()};
 resetButtons();mirrorUiOpen88=true;playing=false;
 document.body.appendChild(wrap);
 window.addEventListener('keydown',onKey,true);
 sync();
};

// 拾镜老人 · 澄舟 的「银镜交换盘」（极简左右双栏宣纸银框，零胶囊！）
function openMirrorDish88(){
 const prev=document.getElementById('mirrorDish88');if(prev)prev.remove();
 const wrap=document.createElement('div');wrap.id='mirrorDish88';wrap.className='m88-backdrop';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');
 let cur=0;
 const close=()=>{
  window.removeEventListener('keydown',onKey,true);
  wrap.remove();mirrorUiOpen88=false;playing=true;resetButtons();
  if(typeof mirrorTarget55==='function')mirrorTarget55();
 };
 const render=()=>{
  const dust=typeof G30!=='undefined'?G30.stardust:0;
  const item=M88_DISH_ITEMS[cur];
  const owned=!item.repeatable&&mirrorFlag55(item.flag);
  const canBuy=!owned&&dust>=item.price;
  wrap.innerHTML='<article class="m88-dish">'
   +'<header class="m88-dish-head"><div><small>潮汐拱廊 · 银舟静泊</small><h3>澄舟的银镜盘</h3></div>'
   +'<div style="display:flex;align-items:center"><span class="m88-dust">怀中星屑 · '+dust+'</span>'
   +'<button type="button" class="m88-close" id="m88DishClose">合卷 · Esc</button></div></header>'
   +'<div class="m88-dish-body">'
   +'<div class="m88-dish-list">'+M88_DISH_ITEMS.map((it,i)=>{
     const got=!it.repeatable&&mirrorFlag55(it.flag);
     return '<button type="button" class="m88-dish-row'+(i===cur?' is-cur':'')+'" data-idx="'+i+'">'
      +'<div><b>'+it.name+'</b><span>'+(got?'已托付于你':it.price+' 星屑')+'</span></div>'
      +(got?'<em class="m88-stamp">已藏</em>':'<small style="color:#6985a0">'+it.kind+'</small>')
      +'</button>';
   }).join('')+'</div>'
   +'<section class="m88-dish-detail"><div>'
   +'<small style="letter-spacing:2px;color:#5a7b97">'+item.kind+'</small>'
   +'<h4 style="margin:6px 0 10px;font-size:20px;color:#14283e;letter-spacing:1.5px">'+item.name+'</h4>'
   +'<p class="m88-dish-story">'+item.story+'</p>'
   +'<blockquote class="m88-dish-quote">'+item.quote+'</blockquote>'
   +'<p class="m88-dish-eff">'+item.effect+'</p>'
   +'</div>'
   +'<button type="button" class="m88-buy" id="m88DishBuy"'+(canBuy?'':' disabled')+'>'
   +(owned?'已收入行囊':dust<item.price?'星屑尚缺（需 '+item.price+'）':'以 '+item.price+' 星屑相换 · K')
   +'</button></section></div></article>';
  wrap.querySelector('#m88DishClose').onclick=close;
  wrap.querySelectorAll('.m88-dish-row').forEach(btn=>{
   btn.onclick=()=>{cur=Number(btn.dataset.idx);render()};
  });
  wrap.querySelector('#m88DishBuy').onclick=()=>{
   if(!canBuy)return;
   g30ChangeDust(-item.price);
   if(item.id==='dish_heart'){
    mirrorSet55(item.flag);g30Gain('m5_3');
    if(typeof g30CheckShards==='function')g30CheckShards();
    mirrorSay55('✦ 潮汐残心归入行囊 · 心之碎片 +1',3.8);
   }else if(item.id==='dish_map'){
    mirrorSet55(item.flag);
    mirrorSay55('✦ 镜海古舆图已铭记：渊底深坑、东廊晶栅、玫瑰天桥高廊各有碎月琉璃',5.2);
   }else{
    if(typeof refillFlask452==='function')refillFlask452();
    player.hp=growthMaxHp30();hpEl.textContent=growthHpText30();
    G30.breadShield80=1;g30Save();
    mirrorSay55('✦ 清月星露入喉 · 生命与星露瓶已满，银月护盾环身',3.8);
   }
   if(typeof sfx==='function')sfx('harp_awaken');
   render();
  };
 };
 const onKey=e=>{
  if(!document.body.contains(wrap))return;
  if(e.code==='Escape'){e.preventDefault();e.stopPropagation();close();return}
  if(e.code==='ArrowUp'||e.code==='KeyW'){e.preventDefault();e.stopPropagation();cur=(cur-1+M88_DISH_ITEMS.length)%M88_DISH_ITEMS.length;render();return}
  if(e.code==='ArrowDown'||e.code==='KeyS'){e.preventDefault();e.stopPropagation();cur=(cur+1)%M88_DISH_ITEMS.length;render();return}
  if(e.code==='KeyK'||e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();wrap.querySelector('#m88DishBuy')?.click();return}
 };
 wrap.onclick=e=>{if(e.target===wrap)close()};
 resetButtons();mirrorUiOpen88=true;playing=false;
 document.body.appendChild(wrap);
 render();
 window.addEventListener('keydown',onKey,true);
}

// --- 3. 第五章扩展实时态初始化（双莲门、隔栅切光、银尾镜汐蝶、水镜气泡） ---
function mirrorInitSanctum88(){
 if(!M55)return;
 M55.s88={
  dual:{left:0,right:0,hold:0},
  lattice:{phase:0,lockHp:mirrorFlag55('latticeLock88')?0:1,flash:0},
  lotusCD:0,
  whispersDone:{},
  butterfly:{x:520,y:340,vx:0,vy:0,dipT:2.2}
 };
}

function mirrorExtraSites88(){
 const sites=[
  {x:2760,y:420,kind:'npc_chengzhou',name:'轻声问候 · 拾镜老人 澄舟',repeatable88:true},
  {x:3260,y:-320,kind:'npc_liuyin',name:'轻声问候 · 折光修女 琉音',repeatable88:true},
  ...M88_STELES.map(st=>({x:st.x,y:st.y,kind:'stele88',stele:st,name:'端详 '+st.title,repeatable88:true}))
 ];
 if(mirrorFlag55('echoGate88')&&!mirrorFlag55('echoCache88')){
  sites.push({x:9690,y:1140,kind:'echoCache88',flag88:'echoCache88',name:'开启双莲银星匣'});
 }
 return sites;
}

function mirrorInteractExtra88(a){
 if(a.kind==='stele88'){
  const st=a.stele;
  if(typeof openDialogue18==='function'){
   openDialogue18({speaker:st.title,skin:'parchment',pages:st.pages});
  }else mirrorSay55(st.pages[0],4.5);
  return true;
 }
 if(a.kind==='echoCache88'){
  mirrorSet55('echoCache88');
  g30ChangeDust(45);
  if(typeof refillFlask452==='function')refillFlask452();
  burst(a.x,a.y-24,'#ffe9a6',26);if(typeof sfx==='function')sfx('harp_awaken');
  mirrorSay55('✦ 双莲银星匣开启 · +45 ✦ 星屑 · 星露瓶已满！',4.2);
  return true;
 }
 if(a.kind==='npc_chengzhou'){
  const showChengzhou=()=>{
   openDialogue18({
    speaker:'拾镜老人 · 澄舟',skin:'npc',
    pages:['小舟泊在无风的镜面上，老人低头拭净一盏银镜提灯，抬眼对你温和颔首。\n「远来的旅人，你的脚步落在浅滩上，水纹很轻。」'],
    choices:[
     {label:'端详银镜交换盘',onChoose:()=>setTimeout(openMirrorDish88,60)},
     {label:'打听镜海与沉水旧殿',onChoose:()=>openDialogue18({
      speaker:'拾镜老人 · 澄舟',skin:'npc',
      pages:[
       '「这片海原有一座沉在镜背的银殿。往东走几步便是月井镜池——潜入镜背，唤醒倒影镇海碑，海上的白玉断桥便会重新浮现。」',
       '「深渊东头的镜影圣坛里，还藏着留影回溯的古法。若见着漂在水上的星光残影，不必惊异，那是旧人留给后来者的路标。」'
      ]
     })},
     {label:'问起黑镜尽头的观测者',onChoose:()=>openDialogue18({
      speaker:'拾镜老人 · 澄舟',skin:'npc',
      pages:[
       '「潮汐观测者并非恶灵，只是守着镜海潮音的星仪之灵。」',
       '「到了观潮镜台，记得把你的月影留在安稳处——它掀起的潮浪虽大，却永远斩不断你与倒影之间的那根银丝。」'
      ]
     })},
     {label:'静静辞别',onChoose:()=>{}}
    ]
   });
  };
  showChengzhou();
  return true;
 }
 if(a.kind==='npc_liuyin'){
  const cnt=mirrorGlassCount88(),done=mirrorFlag55('prismCrest88');
  if(done){
   openDialogue18({
    speaker:'折光修女 · 琉音',skin:'npc',
    pages:['彩绘玫瑰花窗正垂落七彩星河，琉音合掌微笑。\n「花窗已重圆，愿《折光星纹》随你在镜海与诸章折出未曾见过的光路。」']
   });
   return true;
  }
  const choices=[];
  if(cnt>=3){
   choices.push({label:'安回三片碎月琉璃，补全玫瑰花窗',onChoose:()=>{
    mirrorSet55('prismCrest88');
    if(typeof own459==='function')own459('prism');
    g30ChangeDust(50);
    for(const c of spectrum55)burst(3260,-390,c,10);
    if(typeof sfx==='function')sfx('harp_awaken');
    openDialogue18({
     speaker:'折光修女 · 琉音',skin:'npc',
     pages:[
      '三片碎月琉璃轻盈飞升，严丝合缝嵌入彩窗缺口——刹那间七彩星河自穹顶倾泻而下，照透整座琉璃钟顶！',
      '「谢谢你，星光旅人。这枚由折光凝成的【折光星纹】请你收好——在星纹行囊（Q）中镶嵌后，按 ↑+U 即可射出自动弹跳折射两次的银月折光束！」'
     ]
    });
   }});
  }
  choices.push({label:'询问三片碎月琉璃的去处（已寻 '+cnt+'/3）',onChoose:()=>{
   const lines=M88_GLASS_SHARDS.map((s,i)=>(mirrorFlag55(s.id)?'✦ [已归] ':'◇ [未寻] ')+s.label+' — '+s.area);
   openDialogue18({
    speaker:'折光修女 · 琉音',skin:'parchment',
    pages:['花窗碎落的三片月色琉璃，仍静静卧在镜海三处幽静之地：\n\n'+lines.join('\n')]
   });
  }});
  choices.push({label:'听她讲琉璃钟顶的棱镜',onChoose:()=>openDialogue18({
   speaker:'折光修女 · 琉音',skin:'npc',
   pages:['「钟顶东西两翼各有一束金阳与银月星光。挥剑轻拨悬垂铜坠转动五面古铜棱镜，令双光在中央玫瑰水晶合束，圣穹自会为你开花。」']
  })});
  choices.push({label:'颔首暂别',onChoose:()=>{}});
  openDialogue18({
   speaker:'折光修女 · 琉音',skin:'npc',
   pages:[cnt>=3
    ?'「啊……你怀里的三片碎月琉璃正在齐声轻鸣！请把它们安回彩绘玫瑰花窗吧。」'
    :'「穹顶的玫瑰花窗曾因潮震碎落三片琉璃（当前已寻 '+cnt+' / 3）。若旅途有余暇，愿你帮我将它们带回。」'
   ],
   choices
  });
  return true;
 }
 return false;
}

// --- 4. 镜影回溯连线斩命中检测（解谜③「隔栅穿影切光」晶锁！） ---
function mirrorEchoSlashCheck88(x1,y1,x2,y2){
 if(!M55||!M55.s88||mirrorFlag55('latticeLock88'))return;
 if(typeof segDist88==='function'&&segDist88(x1,y1,x2,y2,10665,355)<=54){
  M55.s88.lattice.lockHp=0;
  mirrorSet55('latticeLock88');
  burst(10665,355,'#ccf8ff',26);burst(10665,355,'#ffe8a4',18);
  hitRings.push({x:10665,y:355,life:.36,max:.36,r:36,color:'#ccf8ff'});
  if(typeof sfx==='function')sfx('glass_shatter');
  mirrorSay55('✦ 隔栅穿影斩裂晶锁！「镜廊碎月琉璃」已解封！',4.2);
 }
}

// --- 5. 每帧驱动：潮汐镜莲回能、4组解谜机关、3片碎月琉璃、水镜气泡与银尾镜汐蝶 ---
function mirrorTickSanctum88(dt){
 if(!M55)return;
 if(!M55.s88)mirrorInitSanctum88();
 const s=M55.s88,p=player,px=p.x+p.w/2,py=p.y+p.h;

 // A. 潮汐镜莲自动回能（永不卡蓝！）
 s.lotusCD=Math.max(0,s.lotusCD-dt);
 if(s.lotusCD<=0&&typeof g30En!=='undefined'&&g30En<2){
  for(const lt of M88_LOTUSES){
   if(Math.hypot(px-lt.x,py-lt.y)<78){
    g30EnGain(1);s.lotusCD=.62;
    burst(lt.x,lt.y-18,'#b8f4ff',10);
    hitRings.push({x:lt.x,y:lt.y-14,life:.32,max:.32,r:24,color:'#b8f4ff'});
    break;
   }
  }
 }

 // B. 解谜①「双莲压重门」(x=9340 左莲板 + x=9500 右莲板，真身与实体月影各压一板开门！)
 if(!mirrorFlag55('echoGate88')){
  const echo=typeof mirrorEcho88!=='undefined'&&mirrorEcho88&&mirrorEcho88.ch===4?mirrorEcho88:null;
  const ex=echo?echo.x+p.w/2:-9999,ey=echo?echo.y+p.h:-9999;
  const onLeft=(p.on&&Math.abs(px-9340)<42&&Math.abs(py-1140)<10)||(echo&&Math.abs(ex-9340)<46&&Math.abs(ey-1140)<32);
  const onRight=(p.on&&Math.abs(px-9500)<42&&Math.abs(py-1140)<10)||(echo&&Math.abs(ex-9500)<46&&Math.abs(ey-1140)<32);
  s.dual.left=Math.max(0,Math.min(1,s.dual.left+dt*(onLeft?4:-3)));
  s.dual.right=Math.max(0,Math.min(1,s.dual.right+dt*(onRight?4:-3)));
  if(onLeft&&onRight){
   s.dual.hold+=dt;
   if(s.dual.hold>=.32){
    mirrorSet55('echoGate88');mirrorSyncWorldFlags55();
    mirrorScatter55(9576,940,26,38,200);
    if(typeof sfx==='function')sfx('glass_shatter');
    mirrorSay55('✦ 双莲同明 · 晶镜闸门开启！东侧银星匣与圣坛镜井畅通无阻！',4.4);
   }
  }else s.dual.hold=Math.max(0,s.dual.hold-dt*2);
 }

 // C. 解谜②「镜渊探宝回溯」防卡死安全脱困涡流（万一未学镜影回溯或忘留影跌落坑底，踩左侧银涡可温柔浮回高台！）
 if(px>6355&&px<6420&&py>1310&&py<1360&&p.vy>=-10){
  p.vy=-610;p.on=false;p.jumps=1;p.dashReady=true;
  burst(6388,1340,'#b8f4ff',12);if(typeof sfx==='function')sfx('prism_turn');
 }

 // D. 解谜③「隔栅穿影切光」脉冲激光预警（仅在晶锁未破时每 2.9s 扫过 0.55s，清晰有预警不阴人）
 if(!mirrorFlag55('latticeLock88')&&Math.abs(px-10665)<480&&py<520&&py>120){
  s.lattice.phase=(s.lattice.phase+dt)%2.9;
  const firing=s.lattice.phase>2.32;
  if(firing&&p.dash<=0&&Math.abs(px-10665)<16&&py>250&&py<425)hurt();
 }

 // E. 3 片「碎月琉璃」触碰拾取
 for(const sh of M88_GLASS_SHARDS){
  if(mirrorFlag55(sh.id))continue;
  if(sh.id==='glass2'&&!mirrorFlag55('latticeLock88'))continue;
  if(Math.hypot(px-sh.x,py-p.h/2-sh.y)<36){
   mirrorSet55(sh.id);
   const n=mirrorGlassCount88();
   burst(sh.x,sh.y,'#ccf8ff',24);burst(sh.x,sh.y,'#ffe9a8',14);
   hitRings.push({x:sh.x,y:sh.y,life:.36,max:.36,r:30,color:'#ccf8ff'});
   if(typeof sfx==='function')sfx('harp_awaken');
   mirrorSay55(n>=3
    ?'✦ 拾得「'+sh.label+'」（3/3 齐聚）· 回琉璃钟顶找折光修女琉音补全玫瑰花窗！'
    :'✦ 拾得「'+sh.label+'」（'+n+'/3）· 集齐三片可补全琉璃钟顶玫瑰花窗',4.6);
  }
 }

 // F. 3 处水镜旧影气泡轻语（走近即浮现，不锁移动！）
 if(typeof openBubble81==='function'){
  for(const wh of M88_WHISPERS){
   if(!s.whispersDone[wh.id]&&Math.hypot(px-wh.x,py-wh.y)<120){
    s.whispersDone[wh.id]=true;
    openBubble81(wh.x,wh.y-64,'水镜旧影',wh.text,4.2);
    mirrorSpawnRipple55(wh.x,wh.y,1.15,'#ccf8ff');
   }
  }
 }

 // G. 无声陪跑灵物「银尾镜汐蝶」（仅在浅滩初镜 & 黑镜长堤悄然相伴）
 const bf=s.butterfly;
 const inCalm=(px<2260||px>11720)&&py<520&&!M55.boss.engaged;
 if(inCalm){
  bf.dipT-=dt;
  const dipping=bf.dipT<0&&bf.dipT>-.45;
  const tx=px+(p.face||1)*78+Math.sin(M55.t*1.4)*26;
  const ty=dipping?MIRROR_Y55-6:p.y-26+Math.sin(M55.t*2.6)*16;
  if(Math.hypot(tx-bf.x,ty-bf.y)>720){bf.x=tx;bf.y=ty;}
  bf.vx+=(tx-bf.x)*3.2*dt;bf.vy+=(ty-bf.y)*3.2*dt;
  bf.vx*=Math.pow(.18,dt);bf.vy*=Math.pow(.18,dt);
  bf.x+=bf.vx*dt;bf.y+=bf.vy*dt;
  if(bf.dipT<-.45){
   bf.dipT=2.8+Math.random()*2.2;
   mirrorSpawnRipple55(bf.x,MIRROR_Y55,.7,'#d8fbff');
  }
 }
}

// --- 6. 世界层手绘渲染：2位守望者、5座古碑、潮汐镜莲、双莲门、隔栅切光、碎月琉璃、银尾蝶与补窗星河 ---
function mirrorDrawSanctum88(view,h){
 if(!M55||!M55.s88)return;
 const s=M55.s88,t=M55.t;
 g.save();

 // 1) 5 座古羊皮纸潮汐碑刻
 for(const st of M88_STELES){
  if(st.x<cam-80||st.x>cam+view+80||st.y<camY-140||st.y>camY+h+140)continue;
  g.save();g.translate(st.x,st.y);
  g.fillStyle='#3c5a75';g.fillRect(-19,-7,38,7);
  const sg=g.createLinearGradient(0,-72,0,-6);
  sg.addColorStop(0,'#dbeeff');sg.addColorStop(.55,'#89b1cc');sg.addColorStop(1,'#476988');
  poly([[-12,-6],[-15,-56],[0,-74],[15,-56],[12,-6]],sg);
  g.strokeStyle='rgba(255,244,204,.72)';g.lineWidth=1.3;
  g.beginPath();g.moveTo(0,-62);g.lineTo(0,-16);g.stroke();
  mirrorGem55(0,-44,4.5,'#fff1c2');
  g.restore();
 }

 // 2) 4 朵自动回能「潮汐镜莲」
 for(const lt of M88_LOTUSES){
  if(lt.x<cam-80||lt.x>cam+view+80||lt.y<camY-120||lt.y>camY+h+120)continue;
  const pulse=.7+.3*Math.sin(t*3.2+lt.x*.02);
  g.save();g.translate(lt.x,lt.y);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.42*pulse;
  g.drawImage(MC55.pearl,-36,-44,72,72);g.restore();
  for(let i=-2;i<=2;i++){
   g.save();g.rotate(i*.34);
   g.fillStyle=i===0?'#f0feff':'#9beeff';
   g.beginPath();g.moveTo(0,-2);g.quadraticCurveTo(-8,-16,0,-26+Math.abs(i)*3);g.quadraticCurveTo(8,-16,0,-2);g.fill();
   g.restore();
  }
  mirrorGem55(0,-14,4.5,'#ffeaa8');
  g.restore();
 }

 // 3) 守望者 1：潮汐拱廊银舟上的「拾镜老人 · 澄舟」 (x=2760, y=420)
 if(2760>cam-140&&2760<cam+view+140&&420>camY-140&&420<camY+h+140){
  const bob=Math.sin(t*1.6)*3.2;
  g.save();g.translate(2760,418+bob);
  // 柔和月光船影
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.32;
  g.drawImage(MC55.pearl,-52,-68,104,104);g.restore();
  // 银月孤舟船身
  const boatG=g.createLinearGradient(-56,-12,56,8);
  boatG.addColorStop(0,'#d4ecfa');boatG.addColorStop(.5,'#87aec9');boatG.addColorStop(1,'#4d7192');
  g.fillStyle=boatG;
  g.beginPath();g.moveTo(-58,-12);g.quadraticCurveTo(0,12,58,-12);g.quadraticCurveTo(38,6,0,7);g.quadraticCurveTo(-38,6,-58,-12);g.closePath();g.fill();
  g.strokeStyle='#ffe7a8';g.lineWidth=1.5;g.stroke();
  // 老人素雅深靛斗篷与银须
  g.fillStyle='#243b57';
  g.beginPath();g.moveTo(-14,-4);g.quadraticCurveTo(-11,-38,0,-44);g.quadraticCurveTo(14,-36,16,-4);g.closePath();g.fill();
  g.strokeStyle='#a8d8f0';g.lineWidth=1.2;g.stroke();
  g.fillStyle='#eef6ff';g.beginPath();g.arc(0,-47,8,0,Math.PI*2);g.fill();
  g.fillStyle='#d8e6f4';g.beginPath();g.moveTo(-5,-41);g.quadraticCurveTo(0,-27,7,-41);g.closePath();g.fill();
  // 船头弯杆与银镜提灯
  g.strokeStyle='#e4c57e';g.lineWidth=2;
  g.beginPath();g.moveTo(22,-6);g.quadraticCurveTo(42,-48,46,-42);g.stroke();
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.75+.2*Math.sin(t*3);
  g.drawImage(MC55.gold,20,-62,52,52);g.restore();
  mirrorGem55(46,-36,7,'#fff2be');
  g.restore();
 }

 // 4) 守望者 2：琉璃钟顶彩窗下的「折光修女 · 琉音」 (x=3260, y=-320)
 if(3260>cam-140&&3260<cam+view+140&&-320>camY-160&&-320<camY+h+160){
  g.save();g.translate(3260,-320);
  // 若已补全三片碎月琉璃，穹顶永久倾泻七彩星河光柱！
  if(mirrorFlag55('prismCrest88')){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.36+.08*Math.sin(t*2);
   for(let k=0;k<spectrum55.length;k++){
    const bx=-54+k*18;
    const rg=g.createLinearGradient(bx,-360,bx,10);
    rg.addColorStop(0,spectrum55[k]+'99');rg.addColorStop(1,spectrum55[k]+'00');
    g.fillStyle=rg;g.fillRect(bx,-360,16,370);
   }
   g.restore();
  }
  const breath=Math.sin(t*2.1)*1.5;
  // 月白淡青修女长袍
  const robe=g.createLinearGradient(0,-56,0,0);
  robe.addColorStop(0,'#e8f6ff');robe.addColorStop(1,'#8eb5d4');
  g.fillStyle=robe;
  g.beginPath();g.moveTo(-15,0);g.quadraticCurveTo(-11,-38,0,-52+breath);g.quadraticCurveTo(11,-38,15,0);g.closePath();g.fill();
  g.strokeStyle='#ffe7a6';g.lineWidth=1.3;g.stroke();
  // 素雅兜帽与微光棱镜
  g.fillStyle='#f6fbff';g.beginPath();g.arc(0,-54+breath,8.5,0,Math.PI*2);g.fill();
  g.strokeStyle='#9ec8e4';g.lineWidth=1.4;g.stroke();
  mirrorGem55(14,-30+breath,6.5,'#ccf8ff');
  g.restore();
 }

 // 5) 解谜①「双莲压重门」(x=9340, 9500, 9576, 9690)
 if(9780>cam&&9240<cam+view&&camY+h>900&&camY<1240){
  for(const [px,glow] of [[9340,s.dual.left],[9500,s.dual.right]]){
   g.save();g.translate(px,1140);
   g.fillStyle='#214468';g.fillRect(-34,-5,68,6);
   g.fillStyle=glow>.2?'#ccf8ff':'#6896b8';g.fillRect(-28,-7,56,4);
   if(glow>.1){
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=glow*.85;
    g.drawImage(MC55.gold,-34,-34,68,48);g.restore();
   }
   mirrorGem55(0,-9,4.5+glow*3,glow>.2?'#fff0b2':'#92d6f0');
   g.restore();
  }
  if(!mirrorFlag55('echoGate88')){
   g.save();
   g.fillStyle='rgba(154,234,255,.32)';g.fillRect(9576,940,26,200);
   g.strokeStyle='#dffaff';g.lineWidth=2;g.strokeRect(9576,940,26,200);
   for(let y=964;y<1130;y+=36)mirrorGem55(9589,y,8,'#ffe9a6');
   g.restore();
  }
  // 东侧双莲银星匣 (9690, 1140)
  const opened=mirrorFlag55('echoCache88');
  g.save();g.translate(9690,1140);
  g.fillStyle=opened?'#2a4a68':'#39658c';g.fillRect(-20,-24,40,24);
  g.strokeStyle=opened?'#86aec9':'#ffe6a2';g.lineWidth=1.8;g.strokeRect(-20,-24,40,24);
  if(!opened){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.25*Math.sin(t*3);g.drawImage(MC55.gold,-36,-50,72,72);g.restore();}
  g.restore();
 }

 // 6) 解谜②「镜渊探宝回溯」坑底柔和回升银涡提示 (x=6388, y=1350)
 if(6640>cam&&6300<cam+view&&camY+h>1150){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.2*Math.sin(t*4);
  g.strokeStyle='#aef4ff';g.lineWidth=2;
  for(let k=0;k<3;k++){
   const u=(t*.9+k/3)%1;
   g.beginPath();g.ellipse(6388,1346-u*42,20-u*8,5,0,0,Math.PI*2);g.stroke();
  }
  g.restore();
 }

 // 7) 解谜③「隔栅穿影切光」晶栅与脉冲光柱 (x=10665, y=240..420)
 if(10860>cam&&10440<cam+view&&camY+h>180&&camY<520){
  const unlocked=mirrorFlag55('latticeLock88');
  g.save();
  // 顶部月银晶拱与左右装饰细柱
  g.strokeStyle=unlocked?'rgba(168,224,244,.38)':'rgba(202,244,255,.78)';g.lineWidth=2;
  g.strokeRect(10620,256,90,164);
  if(!unlocked){
   // 晶格竖栏（阻挡直接靠近，鼓励用镜影回溯连线一斩劈碎！）
   g.strokeStyle='rgba(168,238,255,.45)';g.lineWidth=1.5;
   for(let x=10635;x<=10695;x+=15){g.beginPath();g.moveTo(x,258);g.lineTo(x,418);g.stroke();}
   // 中央可被镜裂斩劈碎的晶锁
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.68+.24*Math.sin(t*4.5);
   g.drawImage(MC55.rose,10625,315,80,80);g.restore();
   mirrorGem55(10665,355,14,'#ffdf96');
   // 脉冲激光预警 / 实光
   const ph=s.lattice.phase;
   if(ph>1.72){
    const live=ph>2.32;
    g.save();g.globalCompositeOperation='lighter';
    g.strokeStyle=live?'#94f4ff':'rgba(255,228,162,.62)';
    g.lineWidth=live?10:2;
    g.beginPath();g.moveTo(10665,256);g.lineTo(10665,420);g.stroke();
    g.restore();
   }
  }
  g.restore();
 }

 // 8) 3 片「碎月琉璃」悬浮彩晶
 for(const sh of M88_GLASS_SHARDS){
  if(mirrorFlag55(sh.id))continue;
  if(sh.x<cam-80||sh.x>cam+view+80||sh.y<camY-100||sh.y>camY+h+100)continue;
  const locked=sh.id==='glass2'&&!mirrorFlag55('latticeLock88');
  const yy=sh.y+Math.sin(t*2.8+sh.x*.01)*6;
  g.save();g.globalAlpha=locked?.52:1;
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=locked?.28:.72;
  g.drawImage(MC55.aurora,sh.x-36,yy-36,72,72);g.restore();
  mirrorGem55(sh.x,yy,13,'#ccf8ff');
  mirrorGem55(sh.x,yy,7,'#ffeaa4');
  g.restore();
 }

 // 9) 无声陪跑灵物「银尾镜汐蝶」
 const bf=s.butterfly;
 if(player&&(player.x<2260||player.x>11720)&&player.y<520&&!M55.boss.engaged){
  const fl=Math.sin(t*13)*6;
  g.save();g.translate(bf.x,bf.y);
  g.globalCompositeOperation='lighter';
  g.globalAlpha=.35;g.drawImage(MC55.pearl,-22,-22,44,44);
  g.globalAlpha=.92;g.fillStyle='#dcfcff';
  g.beginPath();g.ellipse(-5,0,9,Math.abs(fl)+2.5,-.32,0,Math.PI*2);g.fill();
  g.beginPath();g.ellipse(5,0,9,Math.abs(fl)+2.5,.32,0,Math.PI*2);g.fill();
  g.strokeStyle='#ffeaa8';g.lineWidth=1.2;
  g.beginPath();g.moveTo(0,3);g.quadraticCurveTo(-4,13,-9,19);g.moveTo(0,3);g.quadraticCurveTo(4,13,9,19);g.stroke();
  g.restore();
 }

 g.restore();
}

// --- 7. 升级第五章星引（G 键）：更细密贴合双莲门、三片碎月琉璃与观潮主线 ---
if(typeof srGuideTarget21==='function'){
 const prevGuide88=srGuideTarget21;
 srGuideTarget21=function(){
  if(level===4&&M55){
   if(!mirrorFlag55('underObelisk'))return {x:3680,y:420,text:'前往潮汐拱廊「月井镜池」潜入潜镜深殿唤醒镇海碑'};
   if(!mirrorFlag55('mirrorEcho'))return {x:9120,y:1140,text:'前往逆流月渊「镜影圣坛」领悟主动星技《镜影回溯》'};
   if(!mirrorFlag55('echoGate88'))return {x:9420,y:1140,text:'在圣坛东侧以《镜影回溯》分身与真身同压双莲门'};
   if(!mirrorFlag55('rainbowSolved'))return {x:4680,y:-820,text:'攀上琉璃钟顶 · 挥剑转动古铜棱镜合束虹光'};
   if(mirrorGlassCount88()>=3&&!mirrorFlag55('prismCrest88'))return {x:3260,y:-320,text:'三片碎月琉璃已齐 · 回琉璃钟顶找折光修女琉音补全花窗'};
   if(!mirrorFlag55('twinSolved'))return {x:9600,y:265,text:'在双面镜厅与星光倒影合鸣解开通天晶镜'};
   if(!M55.s.cleared)return {x:14920,y:420,text:'步过黑镜长堤 · 迎战「潮汐观测者」'};
   return {x:14920,y:420,text:'镜海已迎黎明 · 自由探访碎月琉璃与余下星屑'};
  }
  return prevGuide88();
 };
}
