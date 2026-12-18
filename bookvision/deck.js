'use strict';
const $=id=>document.getElementById(id), slides=[...document.querySelectorAll('section')];
const pad=n=>String(n).padStart(2,'0');
let slide=1;
function commitSlide(n,hash=true){
 slide=Math.min(slides.length, Math.max(1,Number(n)||1));
 if(!Number.isInteger(slide))slide=1;
 slides.forEach((s,i)=>s.classList.toggle('active',i===slide-1));
 $('prev').disabled=slide===1;$('next').disabled=slide===slides.length;
 $('page').innerHTML=pad(slide)+' <span>/ '+pad(slides.length)+'</span>';
 if(hash && location.hash!=='#'+slide)history.replaceState(null,'','#'+slide);
 window.scrollTo(0,0);
}
$('next').onclick=()=>go(slide+1);
$('prev').onclick=()=>go(slide-1);
window.addEventListener('hashchange',()=>go(location.hash.slice(1),false));
async function fullscreen(){
 try { if(document.fullscreenElement)await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }catch{}
}
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>$('full').setAttribute('aria-label',document.fullscreenElement?'Thoát toàn màn hình':'Toàn màn hình'));
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key.toLowerCase()==='f')return fullscreen();
 if(e.key===' ' && e.target.matches('button'))return;
 const keys={ArrowDown:slide+1,ArrowRight:slide+1,PageDown:slide+1,' ':slide+1,ArrowUp:slide-1,ArrowLeft:slide-1,PageUp:slide-1,Home:1,End:slides.length};
 if(Object.hasOwn(keys,e.key)){
  e.preventDefault();
  if(!e.repeat || !e.key.startsWith('Arrow'))go(keys[e.key]);
 }
});
const acc=experiment.curve['metrics/accuracy_top1'],curve=$('curve');
const x=i=>58+i*18.6, y=p=>16+490*(1-p);
const line=acc.map((p,i)=>x(i)+','+y(p)).join(' ');
curve.innerHTML='<defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7956dc" stop-opacity=".26"/><stop offset="1" stop-color="#7956dc" stop-opacity="0"/></linearGradient></defs>'+
 [100,90,80,70,60].map(n=>`<path d="M58 ${y(n/100)}h558" stroke="#5675a3" stroke-opacity=".18"/><text x="44" y="${y(n/100)+5}" text-anchor="end">${n}%</text>`).join('')+
 [1,6,11,16,21,26,31].map(n=>`<text x="${x(n-1)}" y="241" text-anchor="middle">${n}</text>`).join('')+
 `<polygon points="58,212 ${line} 616,212" fill="url(#wash)"/><polyline points="${line}" stroke="#6547c6" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
 <path d="M${x(5)} ${y(acc[5])}V212" stroke="#6942cd" stroke-dasharray="4 4" opacity=".6"/><circle id="marker" cx="${x(5)}" cy="${y(acc[5])}" r="7" fill="#6441cb" stroke="white" stroke-width="3"/>`;
for(const [id,values] of Object.entries(experiment.maps)){
 const c=$('map'+id),cx=c.getContext('2d'),img=cx.createImageData(c.width,c.height);
 const pal=[[9,27,78],[20,73,171],[21,157,226],[77,228,229],[240,255,238]];
 values.forEach((v,i)=>{
  const p=Math.pow(v/255,.78)*4,a=Math.min(3,Math.floor(p)),t=p-a;
  for(let j=0;j<3;j++)img.data[4*i+j]=pal[a][j]*(1-t)+pal[a+1][j]*t;
  img.data[4*i+3]=255;
 });cx.putImageData(img,0,0);
}

const navigate=bindDeck(slides,commitSlide);
function go(n,hash=true){navigate(n,hash)}
go(location.hash.slice(1),false);
