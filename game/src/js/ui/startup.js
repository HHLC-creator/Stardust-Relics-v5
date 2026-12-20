/* 菜单先于 29 MB 资源显示：脚本就绪前，主按钮只记下“想出发”，就绪后立即执行。 */
(function(){var m=document.getElementById('menu'),h=document.getElementById('heroArt'),t=m.querySelector('[data-chapter="0"] img');if(h&&t)h.src=t.src;
document.getElementById('start').addEventListener('click',function(){if(m.dataset.boot==='ready')return;m.dataset.queued='1';document.getElementById('startLabel').textContent='载入后自动出发';document.getElementById('startSub').textContent='已记下，请稍候';},true);})();
