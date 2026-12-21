/* Touch-only pointer drag; desktop native drag and tap-to-place stay available. */
let touchDrag=null,suppressTokenClickUntil=0;
document.querySelector('#bank').addEventListener('pointerdown',e=>{
  const button=e.target.closest('[data-token]');
  if(!button||e.pointerType==='mouse'||locked())return;
  touchDrag={id:e.pointerId,x:e.clientX,y:e.clientY,button,token:{word:button.dataset.token,group:Number(button.dataset.group),part},ghost:null};
  button.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove',e=>{
  const drag=touchDrag;if(!drag||drag.id!==e.pointerId)return;
  if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10)return;
  e.preventDefault();
  if(!drag.ghost){drag.ghost=document.createElement('div');drag.ghost.className='touch-ghost';drag.ghost.textContent=drag.token.word;document.body.append(drag.ghost);}
  drag.ghost.style.left=(e.clientX+12)+'px';drag.ghost.style.top=(e.clientY-40)+'px';
  document.querySelectorAll('.blank.drag-over').forEach(el=>el.classList.remove('drag-over'));
  document.elementFromPoint(e.clientX,e.clientY)?.closest('.blank:not(:disabled)')?.classList.add('drag-over');
},{passive:false});
function endTouchDrag(e){
  const drag=touchDrag;if(!drag||e.pointerId!==drag.id)return;
  touchDrag=null;
  document.querySelectorAll('.blank.drag-over').forEach(el=>el.classList.remove('drag-over'));
  if(drag.ghost){
    drag.ghost.remove();suppressTokenClickUntil=Date.now()+500;
    const input=document.elementFromPoint(e.clientX,e.clientY)?.closest('.blank:not(:disabled)');
    if(e.type==='pointerup'&&input)fillSlot(input,drag.token);
  }
}
document.addEventListener('pointerup',endTouchDrag);document.addEventListener('pointercancel',endTouchDrag);
document.querySelector('#bank').addEventListener('click',e=>{if(Date.now()<suppressTokenClickUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
