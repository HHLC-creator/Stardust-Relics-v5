(()=>{
 function init(){
 const bar=document.getElementById('gameSettingsBar'),menu=document.getElementById('frontEnd');
 const gear=document.createElement('button');gear.id='gameOptions448';gear.type='button';gear.textContent='☰ 设置';gear.setAttribute('aria-haspopup','dialog');gear.setAttribute('aria-expanded','false');document.body.appendChild(gear);
 const overlay=document.createElement('section');overlay.id='gameOptionsOverlay448';overlay.hidden=true;overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','optionsTitle448');
 overlay.innerHTML='<article><header><h2 id="optionsTitle448">星仪设置</h2><button id="closeOptions448" type="button">返回游戏 ×</button></header><p>已暂停 · 声音、触控、键位与全屏皆可随时微调</p><div id="optionsItems448"></div><p class="options-help">按 M 可随时展开手绘羊皮纸地图；「返回主菜单」会自动保存当前章节进度。</p></article>';
 document.body.appendChild(overlay);document.getElementById('optionsItems448').appendChild(bar);
 document.getElementById('returnChapters').textContent='↩ 返回主菜单';
 const close=()=>{window.stardustOptionsOpen=false;overlay.hidden=true;gear.setAttribute('aria-expanded','false');document.body.classList.remove('game-options-open');window.stardustSyncSettings?.();if(!menu.classList.contains('hide'))return;gear.focus()};
 window.stardustCloseOptions448=close;
 gear.onclick=()=>{if(!menu.classList.contains('hide'))return;window.stardustOptionsOpen=true;overlay.hidden=false;gear.setAttribute('aria-expanded','true');document.body.classList.add('game-options-open');window.stardustSyncSettings?.();document.getElementById('closeOptions448').focus()};
 document.getElementById('closeOptions448').onclick=close;
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 overlay.addEventListener('click',e=>{if(e.target.closest('#visibilityBtn,#stardustKeysOpen,#returnChapters'))close()},true);
 overlay.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return}
  if(e.key==='Tab'){
   const list=[...overlay.querySelectorAll('button')].filter(el=>el.getClientRects().length),first=list[0],last=list[list.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 });
 const sync=()=>{const visible=menu.classList.contains('hide')&&!document.body.classList.contains('portrait-paused')&&!document.body.classList.contains('layout-editing');gear.hidden=!visible;if(!visible&&window.stardustOptionsOpen)close()};
 new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['class']});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
