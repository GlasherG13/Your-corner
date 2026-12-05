'use strict';

// Only replace the previous response on the same element, leaving idle motion intact.
const responses=new WeakMap();
function respond(el,frames,duration){
  if(reduced.matches||!el.animate)return;
  responses.get(el)?.cancel();
  responses.set(el,el.animate(frames,{duration,easing:'cubic-bezier(.2,.68,.2,1)'}));
}
function liftText(el){
  respond(el,[{opacity:.24,translate:'0 5px'},{opacity:1,translate:'0 0'}],330);
}
function refreshCard(body,img){
  liftText(body);
  respond(img,[{translate:'0 0'},{translate:'0 -4px',offset:.36},{translate:'0 0'}],420);
}
function closeCard(){
  dialog.close();
}
function ripple(el){
  if(reduced.matches||!el.animate)return;
  el.querySelector('.echo')?.remove();
  const ring=document.createElement('span');
  ring.className='echo';
  ring.setAttribute('aria-hidden','true');
  el.append(ring);
  const pulse=ring.animate([{scale:.42,opacity:.8},{scale:1.25,opacity:0}],{duration:690,easing:'ease-out'});
  pulse.onfinish=()=>ring.remove();
}
function initMotion(){
  if(reduced.matches||!('IntersectionObserver' in window))return;
  const reveal=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting,boundingClientRect} of entries){
      if(!isIntersecting)continue;
      reveal.unobserve(target);
      if(boundingClientRect.top<innerHeight*.38||target.matches(':focus-within'))continue;
      const items=target.querySelectorAll('.tile');
      (items.length?[...items]:[target]).forEach((item,index)=>{
        if(!item.animate||reduced.matches)return;
        const motion=item.animate([{translate:'0 10px',opacity:.25},{translate:'0 0',opacity:1}],
          {duration:460,delay:index*38,easing:'cubic-bezier(.21,.64,.23,1)',fill:'backwards'});
        item.addEventListener('focusin',()=>motion.finish(),{once:true});
      });
    }
  });
  document.querySelectorAll('#moods,#stations,.study,#letter').forEach(section=>reveal.observe(section));
  reduced.addEventListener?.('change',()=>{if(reduced.matches)reveal.disconnect();});
}
