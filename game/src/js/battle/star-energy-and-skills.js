/* ---------------- 星能 + 蓄力斩 ----------------
   命中敌人 +1 格（最多 6 格，以后可以用「星能扩容」加格子）；蓄力斩不消耗星能。
   以后的「星技」「星愈」都从这里花——和丝之歌的丝线是同一种循环：打出去 → 攒起来 → 用掉。 */
let g30En=0,g30EnMax=6;
const C30={hold:0,charge:0,full:false,snd:null,motes:[],flash:0,fireId:-1,impactPlayed:false};
const C30_DELAY=.2,C30_FULL=.75,C30_COST=0;
function g30EnRender(pop){const el=g30Hud.querySelector('.g30en');if(!el)return;if(el.children.length!==g30EnMax)el.innerHTML='<i></i>'.repeat(g30EnMax);
 [...el.children].forEach((x,i)=>{x.classList.toggle('on',i<g30En);if(pop&&i===g30En-1){x.classList.add('pop');setTimeout(()=>x.classList.remove('pop'),160)}});el.classList.toggle('ready',g30En>=4)}
function g30EnGain(n){const b=g30En;g30En=Math.min(g30EnMax,g30En+n);if(g30En>b){g30EnRender(true);if(g30En===g30EnMax)g30Voice(1975.5,0,.5,.008,[1,2],[1,.2])}}
function g30EnSpend(n){g30En=Math.max(0,g30En-n);g30EnRender()}
g30EnRender();
const C30S={
 start(){
  const out=g30Out();if(!out)return null;
  const c=music,t=c.currentTime,env=c.createGain();
  env.connect(out);
  const voices=[['triangle',98,147,.59],['sine',147,220,.31],['sine',440,587,.085]].map(([wave,lo,hi,weight])=>{
   const o=c.createOscillator(),g=c.createGain();
   o.type=wave;o.frequency.setValueAtTime(lo,t);o.frequency.exponentialRampToValueAtTime(hi,t+C30_FULL);
   g.gain.value=weight;o.connect(g);g.connect(env);o.start(t);o.stop(t+C30_FULL+.65);
   return o;
  });
  sfxEnsureNoise48(c);
  const air=c.createBufferSource(),band=c.createBiquadFilter(),wind=c.createGain();
  air.buffer=sfxState48.white;air.loop=true;band.type='bandpass';band.Q.value=.86;
  band.frequency.setValueAtTime(380,t);band.frequency.exponentialRampToValueAtTime(3400,t+C30_FULL);
  wind.gain.value=1.65;air.connect(band);band.connect(wind);wind.connect(env);
  air.start(t);air.stop(t+C30_FULL+.65);voices.push(air);
  const a=env.gain;
  a.setValueAtTime(0,t);a.linearRampToValueAtTime(.034,t+.14);
  a.exponentialRampToValueAtTime(.105,t+C30_FULL);
  a.exponentialRampToValueAtTime(.0001,t+C30_FULL+.5);
  return {stop(){
   const n=c.currentTime;
   a.cancelAndHoldAtTime(n);a.linearRampToValueAtTime(0,n+.035);
   voices.forEach(o=>o.stop(n+.04));
  }};
 },
 full(){
  g30Voice(1860,0,.25,.045,[1,1.56,2.34],[1,.58,.35],.003);
  g30Noise(0,.12,.055,4800,.85);
 }
};
const mendCost41 = 4, mendDuration41 = .9;
let mendCast41 = null;
const mendButton41 = document.createElement('button');
mendButton41.type = 'button';
mendButton41.id = 'mend41';
mendButton41.textContent = '凝息';
mendButton41.title = '站定凝息 · 4 格星能恢复 2 心';
g30Hud.querySelector('.g30q').after(mendButton41);

function mendLabel41() {
 mendButton41.textContent = mobile05IsPhone() || km.KeyF ? '凝息' : '凝息 F';
}
mendLabel41();
document.addEventListener('stardust-key-labels', mendLabel41);

function mendStill41() {
 return player.on && !player.dash && player.attack <= 0 && !player.climb45 &&
  !['left','right','jump','dash','attack','ranged','shoot'].some(input);
}
function startMend41() {
 if (!mobile05CanAct() || srPaused21 || srFreeze22 || mendCast41) return;
 if (player.hp >= growthMaxHp30()) { srToast21('生命已满'); return; }
 if (g30En < mendCost41) { srToast21('凝息需要 4 格星能 · 普通近战命中积攒'); return; }
 if (!mendStill41()) { srToast21('落地站稳后凝息'); return; }
 mendCast41 = {hp:player.hp, inv:player.inv, elapsed:0};
 mendButton41.textContent = '凝息中';
}
function endMend41() {
 mendCast41 = null;
 mendLabel41();
 mendButton41.style.removeProperty('--mend-progress');
}
function tickMend41(dt) {
 const cast = mendCast41;
 if (!cast) return;
 if (!mobile05CanAct() || !mendStill41() || player.hp !== cast.hp ||
     player.inv > cast.inv || g30En < mendCost41) { endMend41(); return; }
 cast.inv = player.inv;
 cast.elapsed += dt;
 if (cast.elapsed < mendDuration41) {
  mendButton41.style.setProperty('--mend-progress', Math.round(100*cast.elapsed/mendDuration41)+'%');
  return;
 }
 g30EnSpend(mendCost41);
 player.hp = Math.min(growthMaxHp30(), player.hp + 2);
 srHp21();
 burst(player.x+player.w/2,player.y+player.h/2,'#a5f3d9',16);
 tone(660,.20,'sine',.05);
 endMend41();
}
mendButton41.onclick = startMend41;
addEventListener('keydown', e => {
 if (e.code === 'KeyF' && !km.KeyF && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey &&
     !e.target.closest?.('input,textarea,select,[contenteditable="true"]')) startMend41();
});

function g30ChargeTick(dt){
 const p=player;
 // 蓄力斩结束后清掉标记；并在出刀第一帧给一点前冲
 if(p.charged30){
  if(p.attackId===C30.fireId+1&&!C30.lunged){C30.lunged=true;p.vx=p.face*420;shake=Math.max(shake,4)}
  if(C30.lunged&&p.attack<=0){p.charged30=false;C30.fireId=-1}}
 const held=input('attack')&&!window.starRangedMode&&!tutorialOpen455;
 const can=held&&p.attack<=0&&p.dash<=0&&!p.climb45&&g30En>=C30_COST&&!p.charged30;
 if(held)C30.hold+=dt;
 if(can&&C30.hold>C30_DELAY){
  if(C30.charge===0)C30.snd=C30S.start();
  C30.charge+=dt;
  if(C30.charge>=C30_FULL&&!C30.full){C30.full=true;C30.flash=.25;C30S.full();hitRings.push({x:p.x+p.w/2,y:p.y+p.h*.45,life:.35,max:.35,r:30,color:'#e8fbff'})}
  if(Math.random()<dt*40){const a=Math.random()*Math.PI*2,r=34+Math.random()*16;C30.motes.push({a,r,life:.45})}
 }else if(!held){
  if(C30.full){ // 松手出刀
   p.charged30=true;C30.lunged=false;C30.fireId=p.attackId;p.attackCD=0;attackBufferTime=.08;g30EnSpend(C30_COST);C30.impactPlayed=false;combatHitstop=Math.max(combatHitstop,.04);
   burst(p.x+p.w/2+p.face*24,p.y+p.h*.45,'#fff4d6',14)}
  C30.snd?.stop();C30.snd=null;C30.hold=0;C30.charge=0;C30.full=false;
 }else if(C30.charge>0&&!can){C30.snd?.stop();C30.snd=null;C30.charge=0;C30.full=false}
 C30.flash=Math.max(0,C30.flash-dt);
 for(const m of C30.motes){m.life-=dt;m.r=Math.max(6,m.r-dt*70)}C30.motes=C30.motes.filter(m=>m.life>0);
}
function g30ChargeDraw(){
 const p=player;if(!p||C30.charge<=0&&C30.flash<=0&&!C30.motes.length)return;
 const cx=p.x+p.w/2,cy=p.y+p.h*.45,k=Math.min(1,C30.charge/C30_FULL),star=hero28Tint(),col=star?'255,214,160':'200,246,255';
 g.save();
 if(C30.charge>0){const r=18+22*k,gr=g.createRadialGradient(cx,cy,2,cx,cy,r+16);gr.addColorStop(0,'rgba('+col+','+(.12+.25*k)+')');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.fillRect(cx-r-16,cy-r-16,(r+16)*2,(r+16)*2);
  g.strokeStyle='rgba('+col+','+(.25+.5*k)+')';g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,30,-Math.PI/2,-Math.PI/2+Math.PI*2*k);g.stroke();
  if(C30.full){const pu=.5+.5*Math.sin(time*14);g.strokeStyle='rgba(255,255,255,'+(.35+.4*pu)+')';g.lineWidth=2;g.beginPath();g.arc(cx,cy,30+pu*2,0,7);g.stroke()}}
 for(const m of C30.motes){const x=cx+Math.cos(m.a)*m.r,y=cy+Math.sin(m.a)*m.r;g.globalAlpha=Math.min(1,m.life*3);g.fillStyle='rgb('+col+')';g.beginPath();g.arc(x,y,1.5,0,7);g.fill()}
 if(C30.flash>0){g.globalAlpha=C30.flash*2.4;g.fillStyle='#ffffff';g.beginPath();g.arc(cx,cy,10+(.25-C30.flash)*90,0,7);g.globalAlpha=C30.flash*1.2;g.fill()}
 g.restore();
}
{const gt=growthTick30;growthTick30=function(dt){gt(dt);if(playing&&player){g30ChargeTick(dt);tickMend41(dt)}}}
{const gw=growthWorld30;growthWorld30=function(){gw();g30ChargeDraw()}}

