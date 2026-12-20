// Eight-direction swipe aiming: tap for a forward slash, drag the attack button
// toward the target to aim a curved upward/downward/diagonal strike.
let attackPointer=null,attackDragging=false,attackAngle=0,attackStart=0,touchAttackQueued=false;
let comboEnabled=true,attackBufferTime=0,attackBufferTouch=false,attackGestureCommitted=false;
const comboPointerLast=new Map();
const comboBtns=Array.from(document.querySelectorAll('.right-pad [data-key]'));
function comboKeyAt(x,y){
 for(const el of comboBtns){const r=el.getBoundingClientRect();
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  const dx=(x-cx)/(r.width*.54),dy=(y-cy)/(r.height*.54);
  if(dx*dx+dy*dy<=1)return el.dataset.key;
 }
 return null;
}
// Pointer capture stays on the original button, but a finger can slide to a neighboring action.
function comboTravel(e,initial){return false;}

let attackOriginX=0,attackOriginY=0,attackFaceAtPress=1,attackAimChosen=false;
const attackBtn=document.querySelector('[data-key="attack"]');
const attackRing=document.createElement('div');attackRing.id='attackAimRing';attackRing.innerHTML='<span id="attackAimNeedle">➤</span>';
document.body.appendChild(attackRing);
const attackNeedle=document.getElementById('attackAimNeedle');
function aimFromInput(){
 if(input('aimDown'))return Math.PI/2;
 if(input('aimUp'))return -Math.PI/2;
 
 return player.face>0?0:Math.PI;
}

function resetAimVisual(){attackRing.classList.remove('active');attackPointer=null;attackDragging=false;}
function attackArcHits(ox,oy,angle,tx,ty,radius,reach){
 const dx=tx-ox,dy=ty-oy,dist=Math.hypot(dx,dy);
 return dist<=reach+radius && (dist<16 || (dx*Math.cos(angle)+dy*Math.sin(angle)) / dist > Math.cos(player.charged30&&srHas21('corefocus')?1.12:.88));
}
// Independent touch actions: motion determines horizontal facing; vertical cuts are explicit.
function tapAssistAngle(){return player.face>0?0:Math.PI;}
function queueTouchSlash(angle){
 if(!playing||portraitPaused||moonJournalOpen||forestJournalOpen||tutorialOpen455||moonDeath)return;
 attackAngle=angle;attackBufferTouch=angle!==null;
 attackBufferTime=.28;touchAttackQueued=false;
}
attackBtn.style.touchAction='none';
attackBtn.addEventListener('pointerdown',e=>{
 e.preventDefault();if(attackPointer!==null)return;
 attackPointer=e.pointerId;attackBtn.setPointerCapture(e.pointerId);
 touch.attack=true;attackBtn.classList.add('on');queueTouchSlash(null);
});
function finishAttackPointer(e){
 if(e.pointerId!==attackPointer)return;
 touch.attack=false;attackBtn.classList.remove('on');resetAimVisual();
}
attackBtn.addEventListener('pointerup',finishAttackPointer);
for(const ev of ['pointercancel','lostpointercapture'])attackBtn.addEventListener(ev,e=>{
 if(e.pointerId!==attackPointer)return;
 attackBufferTime=0;attackBufferTouch=false;touchAttackQueued=false;finishAttackPointer(e);
});

