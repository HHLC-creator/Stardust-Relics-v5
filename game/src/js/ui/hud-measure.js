
(()=>{
 const hud=document.querySelector('.hud');
 const sync=()=>{const r=hud.getBoundingClientRect();if(r.height>0)document.documentElement.style.setProperty('--stardust-toolbar-top',Math.ceil(r.bottom+8)+'px');const bar=document.getElementById('gameSettingsBar');if(bar){const b=bar.getBoundingClientRect();if(b.height>0)document.documentElement.style.setProperty('--stardust-toolbar-bottom',Math.ceil(b.bottom)+'px')}};
 if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(sync);observer.observe(hud);const bar=document.getElementById('gameSettingsBar');if(bar)observer.observe(bar)}
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 new MutationObserver(sync).observe(document.getElementById('frontEnd'),{attributes:true,attributeFilter:['class']});
 window.addEventListener('resize',sync);document.addEventListener('fullscreenchange',sync);sync();
})();
