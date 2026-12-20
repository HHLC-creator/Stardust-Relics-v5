// Escape is browser-owned unless Keyboard Lock is supported and permitted.
(()=>{
 const active=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
 let epoch=0,locked=false,wasActive=false;
 const journals=()=>[document.getElementById('moonJournal'),document.getElementById('forestJournal')].filter(Boolean);
 const open=()=>journals().some(n=>!n.classList.contains('hide'));
 let noticeTimer=0;function notice(text){const box=document.getElementById('fullscreenNotice');if(box){box.textContent=text;box.hidden=!text;clearTimeout(noticeTimer);if(text)noticeTimer=setTimeout(()=>{box.hidden=true},6000)}}
 function hint(){for(const n of journals()){const el=n.querySelector('.journal-escape4410');if(el)el.textContent=active()?(locked?'轻按 Esc / M 返回游戏；长按 Esc 可退出浏览器全屏':'M 或右上角返回可关闭手记；浏览器未允许接管 Esc 时，Esc 仍可能退出全屏'):'Esc / M 返回游戏'}}
 function unlock(){epoch++;try{navigator.keyboard?.unlock()}catch{}locked=false;hint()}
 async function lockJournal(){
  unlock();if(!open()||!active()||!navigator.keyboard?.lock)return;
  const request=++epoch;
  try{await navigator.keyboard.lock(['Escape']);if(request!==epoch||!open()||!active()){if(!open()||!active())navigator.keyboard.unlock();return}locked=true;hint()}catch{hint()}
 }
 window.stardustJournalState4410=()=>{hint();if(open())lockJournal();else unlock()};
 async function enter(){
  if(active())return true;
  try{const n=document.documentElement;if(n.requestFullscreen)await n.requestFullscreen();else if(n.webkitRequestFullscreen)await n.webkitRequestFullscreen();else throw Error('unsupported');if(!active())throw Error('refused');notice('');return true}
  catch{notice('当前窗口未允许全屏。可用浏览器打开文件后点击右上角全屏图标，或在电脑上使用 F11。');return false}
 }
 async function toggle(){
  if(active()){unlock();try{if(document.exitFullscreen)await document.exitFullscreen();else await document.webkitExitFullscreen()}catch{notice('可按住 Esc 或使用浏览器菜单退出全屏。')}}else await enter();sync();
 }
 function sync(){
  const full=active(),b=document.getElementById('gameFullscreen');
  if(b){b.textContent=full?'⛶':'⛶';b.title=full?'退出全屏':'进入全屏';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(full))}
  const m=document.getElementById('menuFullscreen');if(m){m.textContent=full?'退出全屏':'全屏（可选）';m.setAttribute('aria-pressed',String(full))}
  if(wasActive&&!full){window.stardustFullscreenExitUntil4410=performance.now()+400;unlock();if(open())document.dispatchEvent(new Event('stardust-close-journals4410'))}
  wasActive=full;hint();if(full)notice('');dispatchEvent(new Event('resize'));
 }
 window.stardustFullscreen={enter,toggle};
 // Capture before the game's general back-to-chapters shortcut.
 window.addEventListener('keydown',e=>{if(e.code!=='Escape'||!open())return;e.preventDefault();e.stopImmediatePropagation();document.dispatchEvent(new Event('stardust-close-journals4410'))},true);
 function init(){
  const box=document.createElement('div');box.id='fullscreenNotice';box.hidden=true;box.setAttribute('role','status');document.body.appendChild(box);
  for(const [id,parent] of [['gameFullscreen',document.body],['menuFullscreen',document.getElementById('menuFsSlot')]]){const b=document.createElement('button');b.id=id;b.type='button';b.onclick=toggle;parent.appendChild(b)}
  for(const n of journals()){const p=document.createElement('p');p.className='journal-escape4410';n.querySelector('article,.moon-journal-card')?.appendChild(p)}
  document.addEventListener('fullscreenchange',sync);document.addEventListener('webkitfullscreenchange',sync);sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
