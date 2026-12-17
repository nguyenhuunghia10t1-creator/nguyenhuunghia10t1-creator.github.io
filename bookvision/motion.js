'use strict';
// Both dragging and keyboard navigation drive the same slide pair.
function bindDeck(pages,viewer,commit){
 const stage=document.querySelector('main'),pane=document.querySelector('.pane');
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
 const pulse=document.createElement('div');
 pulse.className='spectrum';
 pane.append(pulse);
 const deckIndex=()=>pages.findIndex(p=>p.classList.contains('active'));
 const media=matchMedia('print');
 const enabled=()=>!calm.matches&&!media.matches&&!document.hidden;
 const stages=['swing','swing','stack','dive','dive','swing','stack','dive','stack','swing'];
 let pair,drag,frame,blockTap=false;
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
  pair={from,to,d:Math.sign(j-i),i,j,type:stages[Math.max(i,j)],p:0,parts:[...to.querySelectorAll(details[j])]};
  stage.classList.add('moving');to.classList.add('staged');to.inert=true;
  if(j===3){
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
  const duration=enabled()?(accept?Math.max(190,625*dist):Math.min(340,140+dist*480)):0;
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
  document.querySelectorAll('.lean').forEach(clearLean);
 }
 window.addEventListener('resize',reset);
 window.addEventListener('beforeprint',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
 calm.addEventListener('change',reset);

 // A vertical gesture belongs to the browser. A horizontal drag is captured
 // only after its direction is clear, keeping taps and native sliders intact.
 const locked='input,select,textarea,button:not(.photo),a,dialog,#curve,.range,.graph-bottom,.segment,.switches,#choices';
 document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary){if(drag)reset();return}
  blockTap=false;
  if(e.button!==0||viewer.open||e.target.closest(locked))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastTime:e.timeStamp,v:0,dx:0,active:false,from:deckIndex()};
 });
 document.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.active){
   if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
   if(Math.abs(dx)<1.28*Math.abs(dy)){drag=null;return}
   drag.active=true;blockTap=true;
   stage.setPointerCapture(e.pointerId);
   cleanup();
   document.querySelectorAll('.lean').forEach(clearLean);
  }
  drag.dx=dx;
  if(e.timeStamp>drag.lastTime)drag.v=(e.clientX-drag.lastX)/(e.timeStamp-drag.lastTime);
  drag.lastX=e.clientX;drag.lastTime=e.timeStamp;
  if(!enabled())return;
  const target=drag.from-Math.sign(dx);
  if(!pair||pair.j!==target)begin(drag.from,target);
  paint(clamp(Math.abs(dx)/(stage.clientWidth*.87)));
 });
 function release(e,cancel=false){
  if(!drag||e.pointerId!==drag.id)return;
  const g=drag;drag=null;
  if(!g.active){
   // Chrome may withhold the compatibility click after a fast swipe.
   // Activate a true touch tap once and suppress its delayed mouse click.
   const target=e.target.closest('button.photo,[role=button]');
   if(!cancel && e.pointerType==='touch' && target && !viewer.open &&
      Math.hypot(e.clientX-g.x,e.clientY-g.y)<9){
    blockTap=true;
    target.click();
   }
   return;
  }
  const distance=Math.abs(g.dx),quick=e.timeStamp-g.lastTime<100&&g.v*g.dx>0&&Math.abs(g.v)>.48;
  const advance=!cancel&&(distance>Math.min(132,stage.clientWidth*.21)||(distance>34&&quick));
  if(pair)settle(advance);
  else if(advance)move(g.from+1-Math.sign(g.dx));
 }
 document.addEventListener('pointerup',e=>release(e));
 document.addEventListener('pointercancel',e=>release(e,true));
 stage.addEventListener('lostpointercapture',e=>{if(e.target===stage)release(e,true)});
 document.addEventListener('click',e=>{
  if(blockTap&&e.detail){e.preventDefault();e.stopImmediatePropagation();blockTap=false}
 },true);
 document.addEventListener('dragstart',e=>{if(e.target.closest('main'))e.preventDefault()});
 // Entrance choreography follows the direction of the experiment.
 const details=[
  '.intro,.team,.portrait','.timeline>div','.dataset tbody tr,.samples figure',
  '.graph,.explain h3,.explain p','.pipeline>*,.reading','#metrics tr,.insights>div',
  '.pre-grid figure,.explain h3,.explain p','.sample,.segment,.switches,.summary>div',
  '.pair figure,.pair>div','.closing-text p,.closing figure'
 ];
 function enter(index,first=false){
  if(!enabled())return;
  const page=pages[index];
  const reveal=node=>animate(node,[{transform:'translate3d(0,.8rem,0)',opacity:.54},{transform:'none',opacity:1}],330);
  if(first)reveal(page.querySelector('h1,h2'));
  if(first)page.querySelectorAll(details[index]).forEach((node,k)=>{
   const tilt=node.matches('figure,.portrait,.now,.prediction');
   animate(node,[
    {transform:tilt?'perspective(70rem) rotateX(12deg) translateY(1.4rem) scale(.94)':'translateY(.75rem)',opacity:first ? .05 : .56},
    {transform:'none',opacity:1}
   ],tilt?510:350,k*45);
  });
  if(index===3&&first){
   const line=page.querySelector('polyline');
   const length=line.getTotalLength();
   animate(line,[{strokeDasharray:String(length),strokeDashoffset:String(length)},{strokeDasharray:String(length),strokeDashoffset:'0'}],1100);
   animate(page.querySelector('polygon'),[{opacity:0},{opacity:1}],700,240);
  }
  if(index===3&&!first){
   animate(page.querySelector('#marker'),[{scale:'1'},{scale:'1.75'},{scale:'1'}],520);
  }
  if(index===0)scan();
  animate(document.querySelector('#page'),[{transform:'translateY(.25rem) scale(.9)'},{transform:'none'}],240);
 }
 function action(node,handler){
  node.tabIndex=0;
  node.setAttribute('role','button');
  node.addEventListener('click',handler);
  node.addEventListener('keydown',e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();node.click()}
  });
 }
 const portrait=stage.querySelector('.portrait');
 function scan(){
  if(!enabled())return;
  portrait.classList.remove('scanning');void portrait.offsetWidth;portrait.classList.add('scanning');
 }
 action(portrait,scan);
 portrait.setAttribute('aria-label','Quét bìa sách');
 for(const selector of ['.timeline>div','.dataset tbody tr','#metrics tr']){
  const items=[...stage.querySelectorAll(selector)];
  items.forEach((item,i)=>{
   const target=item.matches('tr')?item.cells[0]:item;
   const select=()=>{
    const wasOn=item.classList.contains('picked');
    for(const row of items)row.classList.remove('picked');
    if(!wasOn)item.classList.add('picked');
    animate(item,[{transform:'scale(.979)'},{transform:'scale(1.008)'},{transform:'scale(1)'}],380);
   };
   action(target,select);
   if(item.matches('tr')){
    item.addEventListener('click',e=>{if(!target.contains(e.target))select()});
    const val=selector.includes('dataset')?[137/195,39/195,19/195][i]:parseInt(item.cells[1].textContent)/39;
    item.style.setProperty('--share',val*100+'%');
   }
  });
 }
 const plot=document.querySelector('#curve');
 function readCurve(e){
  const rect=plot.getBoundingClientRect();
  const n=Math.round(((e.clientX-rect.left)*640/rect.width-58)/18.6)+1;
  const input=document.querySelector('#epoch');
  input.value=clamp(n,1,31);
  input.dispatchEvent(new Event('input'));
 }
 plot.addEventListener('pointerdown',e=>{
  if(e.isPrimary&&e.button===0){plot.setPointerCapture(e.pointerId);readCurve(e)}
 });
 plot.addEventListener('pointermove',e=>{
  if(plot.hasPointerCapture(e.pointerId))readCurve(e);
 });
 const zoomImage=viewer.querySelector('.large img');
 for(const fig of stage.querySelectorAll('.pipeline figure')){
  const chart=fig.querySelector('canvas');
  const caption=[...fig.querySelector('figcaption').childNodes].map(n=>n.textContent).join(' · ');
  action(fig,()=>{
   if(!chart)return zoom(fig.querySelector('img'),caption);
   zoomImage.className='mapZoom';zoomImage.src=chart.toDataURL();zoomImage.alt=caption;
   viewer.querySelector('span').textContent=caption;
   viewer.showModal();
  });
 }
 // Use the original frames for an interactive before/after view.
 const compare=document.createElement('div');
 compare.className='splitView';
 compare.innerHTML='<div class="images"><div class="before"></div><div class="after"></div><i></i><input type="range" min="0" max="100" value="50" aria-label="Vị trí phân cách ảnh"></div><div class="labels"><b></b><b></b></div>';
 viewer.append(compare);
 const divider=compare.querySelector('input');
 divider.oninput=()=>compare.style.setProperty('--cut',divider.value+'%');
 function compareImages(camera,side){
  viewer.classList.add('comparing');
  compare.classList.toggle('frames',camera);
  compare.querySelector('.before').style.backgroundImage=camera?'url(s23.jpg)':'url(v9.jpg)';
  compare.querySelector('.after').style.backgroundImage=camera?'url(s24.jpg)':'url(v9.jpg)';
  const [left,right]=compare.querySelectorAll('b');
  left.textContent=camera?'OK · 59,3%':'Cắt giữa · NG 45,3%';
  right.textContent=camera?'NG · 73,7%':'Đệm vuông · NG 76,9%';
  divider.value=side?38:62;divider.oninput();
  viewer.showModal();
 }
 stage.querySelectorAll('.pre-grid figure').forEach((fig,i)=>action(fig,()=>compareImages(false,i)));
 stage.querySelectorAll('.pair button.photo').forEach((b,i)=>b.onclick=()=>compareImages(true,i));
 viewer.addEventListener('close',()=>{
  viewer.classList.remove('comparing');zoomImage.classList.remove('mapZoom');
 });
 const metrics=stage.querySelector('.summary');
 const watch=new MutationObserver(records=>{
  if(!metrics.closest('.active')||!enabled())return;
  for(const rec of records)if(rec.oldValue!==rec.target.textContent&&rec.target.matches?.('b')&&rec.removedNodes[0]?.textContent!==rec.target.textContent)
   animate(rec.target,[{transform:'translateY(-.2rem) scale(1.16)',color:'#7651d1'},{transform:'none'}],320);
 });
 watch.observe(metrics,{childList:true,subtree:true});
 stage.querySelectorAll('.lab [data-path],.lab [data-rule],#choices button').forEach(b=>{
  b.addEventListener('click',()=>{
   const part=b.closest('#choices')?document.querySelector('#sampleImage'):document.querySelector('.sample-d h3');
   animate(part,[{opacity:.5,scale:'.95'},{opacity:1,scale:'1'}],380);
  });
 });
 // Specular reflection follows a mouse or stylus; taps leave one short ripple.
 function clearLean(el){
  el.classList.remove('lean');
  for(const p of ['--rx','--ry','--lx','--ly'])el.style.removeProperty(p);
 }
 for(const el of stage.querySelectorAll('.portrait,figure.glass,.timeline .now,.prediction,.layer')){
  el.classList.add('reactive');
  el.addEventListener('pointermove',e=>{
   if(!enabled()||pair||e.pointerType==='touch'||drag?.active)return;
   const rect=el.getBoundingClientRect();
   const x=clamp((e.clientX-rect.left)/rect.width),y=clamp((e.clientY-rect.top)/rect.height);
   el.classList.add('lean');
   el.style.setProperty('--rx',(0.5-y)*9+'deg');
   el.style.setProperty('--ry',(x-.5)*12+'deg');
   el.style.setProperty('--lx',x*100+'%');el.style.setProperty('--ly',y*100+'%');
  });
  el.addEventListener('pointerleave',()=>clearLean(el));
 }
 document.addEventListener('pointerdown',e=>{
  if(!enabled()||!e.isPrimary||e.button!==0||viewer.open||e.target.matches('input'))return;
  const dot=document.createElement('i');
  dot.className='touchLight';dot.setAttribute('aria-hidden','true');
  dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';document.body.append(dot);
  const a=dot.animate([{opacity:.95,transform:'scale(.14)'},{opacity:.45,offset:.32},{opacity:0,transform:'scale(1)'}],{duration:540,easing:'ease-out'});
  a.onfinish=a.oncancel=()=>dot.remove();
 });
 return move;
}