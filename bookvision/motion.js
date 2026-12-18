'use strict';
// Both dragging and keyboard navigation drive the same slide pair.
function bindDeck(pages,commit){
 const stage=document.querySelector('main'),pane=document.querySelector('.pane');
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
 const pulse=document.createElement('div');
 pulse.className='spectrum';
 pane.append(pulse);
 const deckIndex=()=>pages.findIndex(p=>p.classList.contains('active'));
 const media=matchMedia('print');
 const enabled=()=>!calm.matches&&!media.matches&&!document.hidden;
 const stages=['swing','swing','stack','dive','swing','dive','stack','swing','swing','dive','stack','swing','dive','swing'];
 const details='.intro,.team,.portrait,.timeline>div,.split>*,.pipeline>*,.compare>*,.error-grid>*,.duo>*,.wide';
 let pair,drag,frame;
 const motionSet=new Set();
 function animate(node,frames,duration=420,delay=0){
  if(!enabled()||!node)return;
  const animation=node.animate(frames,{duration,delay,easing:'cubic-bezier(.18,.8,.21,1)',fill:'backwards'});
  motionSet.add(animation);
  animation.oncancel=animation.onfinish=()=>motionSet.delete(animation);
  return animation;
 }
 function stopEntries(){for(const a of motionSet)a.cancel();motionSet.clear()}
 function cleanup(){
  cancelAnimationFrame(frame);
  if(!pair)return;
  for(const el of pair.parts){
   el.style.removeProperty('translate');el.style.removeProperty('opacity');
  }
  if(pair.trace){
   pair.trace.style.removeProperty('stroke-dasharray');
   pair.trace.style.removeProperty('stroke-dashoffset');
  }
  stage.style.removeProperty('--shine');
  for(const el of [pair.from,pair.to]){
   el.classList.remove('staged');
   el.style.removeProperty('transform');el.style.removeProperty('opacity');
   el.style.removeProperty('z-index');el.inert=false;
  }
  stage.classList.remove('moving');
  pulse.style.opacity=0;
  pair=null;
 }
 function begin(i,j){
  stopEntries();cleanup();
  const from=pages[i],to=pages[j];
  if(!from||!to||i===j)return;
  pair={from,to,d:Math.sign(j-i),i,j,type:stages[Math.max(i,j)],p:0,parts:[...to.querySelectorAll(details)]};
  stage.classList.add('moving');to.classList.add('staged');to.inert=true;
  if(to.querySelector("polyline")){
   pair.trace=to.querySelector('polyline');
   pair.length=pair.trace.getTotalLength();
   pair.trace.style.strokeDasharray=String(pair.length);
  }
  paint(0);
 }
 function paint(p){
  if(!pair)return;
  const {from,to,d,type}=pair;
  pair.p=p;
  const k=Math.sin(Math.PI*p),height=innerWidth<700?2.6:1.3;
  const phase=type==='dive'?0.84:type==='stack'?1.11:0.97;
  for(const node of [from,to]){
   const incoming=node===to,q=incoming?1-p:p,side=(incoming?1:-1)*d;
   let x=side*100*phase*q, y=0, rot=0, depth=1, tilt=0;
   if(type==='swing'){
    depth=1-.16*q;tilt=-side*39*q;y=height*k;rot=side*2.8*q;
   }else if(type==='stack'){
    depth=1-.18*q;rot=side*9*q;y=8*q*q;tilt=side*18*q;
    if(!incoming)x*=.79;
   }else{
    depth=incoming?1-.54*q:1+.20*q;tilt=-side*19*q;rot=side*3.5*q;
    x*=incoming?1.02:1.27;
   }
   node.style.transform='perspective(125rem) translate3d('+x+'%,'+y+'%,0) rotateY('+tilt+'deg) rotateZ('+rot+'deg) scale('+depth+')';
   node.style.opacity=String(clamp(1-Math.pow(q,2.2)));
   node.style.zIndex=q<.5?'2':'1';
  }
  if(pair.trace)pair.trace.style.strokeDashoffset=String(pair.length*clamp((1-p)/.56));
  stage.style.setProperty('--shine',Math.min(k*2,1).toFixed(3));
  pair.parts.forEach((el,index)=>{
   const lead=clamp((1-p)*(1+index*.12));
   el.style.translate=(d*lead*lead*(3+index*1.25))+'rem '+(lead*1.4)+'rem';
   el.style.opacity=String(1-.6*lead*lead);
  });
  pulse.style.opacity=String(k*.92);
  pulse.style.transform='translate3d('+(d*(.5-p)*116)+'%,0,0) skewX('+(-d*13)+'deg)';
 }
 function settle(accept,hash=true){
  if(!pair)return;
  const {from,to,j,p}=pair;
  if(accept){
   from.classList.add('staged');from.inert=true;
   to.classList.remove('staged');to.inert=false;
   commit(j+1,hash);
  }
  const toP=accept?1:0,dist=Math.abs(toP-p);
  const duration=enabled()?(accept?Math.max(190,495*dist):Math.min(340,140+dist*480)):0;
  let start;
  function step(t){
   if(!pair)return;
   if(start==null)start=t;
   const u=duration?clamp((t-start)/duration):1;
   const a=accept&&p===0?u*u*(3-2*u):1-Math.pow(1-u,3);
   paint(p+(toP-p)*a);
   if(u<1)frame=requestAnimationFrame(step);
   else{
    cleanup();
    if(accept)enter(j);
   }
  }
  if(!duration)step(0);else frame=requestAnimationFrame(step);
 }
 function move(n,hash=true){
  const from=deckIndex(),to=clamp(Number.isInteger(+n)?+n-1:0,0,pages.length-1);
  drag=null;cleanup();
  if(to===from || !enabled() || !hash){
   commit(to+1,hash);
   if(to!==from||!hash)enter(to,true);
   return;
  }
  begin(from,to);settle(true,hash);
 }
 function reset(){
  drag=null;stopEntries();cleanup();
 }
 window.addEventListener('resize',reset);
 window.addEventListener('beforeprint',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
 calm.addEventListener('change',reset);

 // Only horizontal touch or pen swipes change pages. Content itself is static.
 stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary){reset();return}
  if(e.pointerType==='mouse'||e.button!==0)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:deckIndex(),active:false};
 });
 stage.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.active){
   if(Math.max(Math.abs(dx),Math.abs(dy))<13)return;
   if(Math.abs(dx)<1.3*Math.abs(dy)){drag=null;return}
   drag.active=true;
   stage.setPointerCapture(e.pointerId);
   cleanup();
  }
  if(!enabled())return;
  const target=drag.from-Math.sign(dx);
  if(!pair||pair.j!==target)begin(drag.from,target);
  paint(clamp(Math.abs(dx)/(stage.clientWidth*.88)));
 });
 function release(e,cancel=false){
  if(!drag||e.pointerId!==drag.id)return;
  const g=drag;drag=null;
  if(!g.active)return;
  const dx=e.clientX-g.x;
  const advance=!cancel&&Math.abs(dx)>Math.min(98,stage.clientWidth*.16);
  if(pair)settle(advance && pair.d===-Math.sign(dx));
  else if(advance)move(g.from+1-Math.sign(dx));
 }
 stage.addEventListener('pointerup',e=>release(e));
 stage.addEventListener('pointercancel',e=>release(e,true));
 stage.addEventListener('lostpointercapture',e=>{if(e.target===stage)release(e,true)});
 stage.addEventListener('dragstart',e=>e.preventDefault());
 function enter(index,initial=false){
  if(!initial||!enabled())return;
  const page=pages[index];
  animate(page.querySelector('h1,h2'),[{transform:'translateY(.8rem)',opacity:.5},{transform:'none',opacity:1}],310);
  page.querySelectorAll(details).forEach((node,k)=>animate(node,[{transform:'translateY(.8rem)',opacity:.2},{transform:'none',opacity:1}],330,36*k));
 }
 return move;
}
