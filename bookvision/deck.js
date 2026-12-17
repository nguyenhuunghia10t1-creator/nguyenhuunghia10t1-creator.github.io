'use strict';
const $=id=>document.getElementById(id), slides=[...document.querySelectorAll('section')];
const pad=n=>String(n).padStart(2,'0'), decimal=(n,d=1)=>n.toFixed(d).replace('.',','), pct=(n,d=1)=>decimal(n*100,d)+'%';
const data=experiment.rows.filter(r=>r.split==='valid'), viewer=$('viewer');
let slide=1;
function go(n,hash=true){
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
 if(viewer.open || e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.target.matches('input[type="range"]') && (e.shiftKey || e.key==='Home'|| e.key==='End'))return;
 if(e.key.toLowerCase()==='f')return fullscreen();
 if(e.key===' ' && e.target.matches('button'))return;
 const keys={ArrowDown:slide+1,ArrowRight:slide+1,PageDown:slide+1,' ':slide+1,ArrowUp:slide-1,ArrowLeft:slide-1,PageUp:slide-1,Home:1,End:slides.length};
 if(Object.hasOwn(keys,e.key)){
  e.preventDefault();
  if(!e.repeat || !e.key.startsWith('Arrow'))go(keys[e.key]);
 }
});
let start;
document.addEventListener('touchstart',e=>{start=e.touches.length===1&&!viewer.open&&!e.target.closest('button, input, .results')?e.touches[0]:null},{passive:true});
document.addEventListener('touchend',e=>{
 if(!start || viewer.open)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>1.7*Math.abs(dy))go(slide+(dx<0?1:-1));start=null;
},{passive:true});
function zoom(img,caption){
 const photo=viewer.querySelector('img');photo.src=img.src;photo.alt=img.alt;
 photo.classList.toggle('turn',!!img.closest('.rotated'));
 photo.style.setProperty('--angle',img.closest('.flipped')?'90deg':'-90deg');
 viewer.querySelector('span').textContent=caption;viewer.showModal();
}
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>zoom(b.querySelector('img'),b.nextElementSibling.innerText.replace(/\n/g,' · ')));
$('close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
const acc=experiment.curve['metrics/accuracy_top1'],curve=$('curve');
const x=i=>58+i*18.6, y=p=>16+490*(1-p);
const line=acc.map((p,i)=>x(i)+','+y(p)).join(' ');
curve.innerHTML='<defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7956dc" stop-opacity=".26"/><stop offset="1" stop-color="#7956dc" stop-opacity="0"/></linearGradient></defs>'+
 [100,90,80,70,60].map(n=>`<path d="M58 ${y(n/100)}h558" stroke="#5675a3" stroke-opacity=".18"/><text x="44" y="${y(n/100)+5}" text-anchor="end">${n}%</text>`).join('')+
 [1,6,11,16,21,26,31].map(n=>`<text x="${x(n-1)}" y="241" text-anchor="middle">${n}</text>`).join('')+
 `<polygon points="58,212 ${line} 616,212" fill="url(#wash)"/><polyline points="${line}" stroke="#6547c6" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
 <path id="tracking" stroke="#6942cd" stroke-dasharray="4 4" opacity=".6"/><circle id="marker" r="7" fill="#6441cb" stroke="white" stroke-width="3"/>`;
function track(){
 const i=+$('epoch').value-1;
 $('tracking').setAttribute('d','M'+x(i)+' '+y(acc[i])+'V212');
 $('marker').setAttribute('cx',x(i));$('marker').setAttribute('cy',y(acc[i]));
 $('epoch').style.setProperty('--progress',(i/30)*100+'%');
 $('loss').innerHTML='<span>Loss huấn luyện &nbsp;'+decimal(experiment.curve['train/loss'][i],3)+'</span><span>Loss hiệu chỉnh &nbsp;'+decimal(experiment.curve['val/loss'][i],3)+'</span>';
 $('epochText').textContent='Vòng '+(i+1)+' · '+pct(acc[i],2);
}
$('epoch').oninput=track;
curve.onclick=e=>{
 const rect=curve.getBoundingClientRect();
 $('epoch').value=Math.round(((e.clientX-rect.left)*640/rect.width-58)/18.6)+1;track()
};
track();
for(const [id,values] of Object.entries(experiment.maps)){
 const c=$('map'+id),cx=c.getContext('2d'),img=cx.createImageData(c.width,c.height);
 const pal=[[9,27,78],[20,73,171],[21,157,226],[77,228,229],[240,255,238]];
 values.forEach((v,i)=>{
  const p=Math.pow(v/255,.78)*4,a=Math.min(3,Math.floor(p)),t=p-a;
  for(let j=0;j<3;j++)img.data[4*i+j]=pal[a][j]*(1-t)+pal[a+1][j]*t;
  img.data[4*i+3]=255;
 });cx.putImageData(img,0,0);
}
function results(key){
 const pos=data.filter(r=>r[key]>=.5);
 const tp=pos.filter(r=>r.label==='NG').length,fp=pos.length-tp,fn=19-tp;
 return [(39-fn-fp)+'/39',fn,fp,pct(tp/19),pct(2*tp/(2*tp+fp+fn))];
}
$('metrics').innerHTML=[['previous','YOLO11n-cls · 448'],['svm','HOG + SVM · 128'],['station','YOLO11s-cls · 640']].map(([key,name])=>'<tr><th>'+name+'</th>'+results(key).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('');
const ids=[1,2,9,19,30,32];
let selected=9,mode='station';
for(const id of ids){
 const b=document.createElement('button');b.textContent=pad(id);
 b.setAttribute('aria-label','Ảnh '+pad(id));b.onclick=()=>{selected=id;refresh()};
 $('choices').append(b);
}
function refresh(){
 const lo=+$('lo').value,hi=+$('hi').value, sample=data[selected-1];
 const decide=r=>r[mode]<lo/100?'OK':r[mode]<hi/100?'HOLD':'NG';
 const d=decide(sample);
 $('sampleImage').src='v'+selected+'.jpg';$('sampleImage').alt='Ảnh '+pad(selected)+' trong tập hiệu chỉnh';
 $('preview').classList.toggle('rotated',selected===30||selected===32);
 $('preview').classList.toggle('flipped',selected===32);
 $('lo').style.setProperty('--progress',lo+'%');$('hi').style.setProperty('--progress',hi+'%');
 $('truth').textContent='Ảnh '+pad(selected)+' · Nhãn '+sample.label;
 $('decision').textContent={OK:'Cho qua',HOLD:'Kiểm tra lại',NG:'Tách sách'}[d];
 $('decision').className=d.toLowerCase();
 $('score').textContent='Điểm NG '+pct(sample[mode],2);
 $('lower').textContent=lo+'%';$('upper').textContent=hi+'%';
 $('rule').textContent=lo===hi?'Điểm NG từ '+hi+'% trở lên sẽ đưa sách sang nhánh NG.':'Kiểm tra lại khi điểm NG từ '+lo+'% đến dưới '+hi+'%.';
 const count=f=>data.filter(f).length,held=count(r=>decide(r)==='HOLD');
 $('miss').textContent=count(r=>r.label==='NG'&&decide(r)==='OK')+'/19';
 $('alarm').textContent=count(r=>r.label==='OK'&&decide(r)==='NG')+'/20';
 $('held').textContent=held+'/39';$('auto').textContent=held?pct(1-held/39):'100%';
 [...$('choices').children].forEach((b,i)=>b.setAttribute('aria-pressed',selected===ids[i]));
 document.querySelectorAll('[data-path]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.path===mode));
 document.querySelectorAll('[data-rule]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rule===lo+','+hi));
}
$('preview').onclick=()=>zoom($('sampleImage'),$('truth').textContent+' · '+$('score').textContent);
$('lo').oninput=()=>{if(+$('lo').value>+$('hi').value)$('hi').value=$('lo').value;refresh()};
$('hi').oninput=()=>{if(+$('hi').value<+$('lo').value)$('lo').value=$('hi').value;refresh()};
document.querySelectorAll('[data-rule]').forEach(b=>b.onclick=()=>{[$('lo').value,$('hi').value]=b.dataset.rule.split(',');refresh()});
document.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>{mode=b.dataset.path;refresh()});
refresh();go(location.hash.slice(1),false);