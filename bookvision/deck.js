'use strict';
const $=id=>document.getElementById(id), slides=[...document.querySelectorAll('section')];
const valid=scores.filter(r=>r.split==='valid'), popup=$('popup');
const cues=[
['25 giây','Khi trả sách, có nên cho máy tự quyết định cuốn nào được lên kệ? Nhóm em thử trả lời bằng một nguyên mẫu kiểm tra bìa. Mời thầy xem trường hợp mà mô hình của nhóm đã bỏ sót.'],
['40 giây','Đây là ảnh số 01 do nhóm thu thập. Nhãn dữ liệu là bìa lỗi. Điểm OK là 70,7%, cao hơn điểm NG là 29,3%, nên máy chọn OK. Điểm của riêng ảnh này không đo độ chính xác toàn hệ thống. Với thư viện, mỗi lần bỏ sót có thể đưa sách hỏng trở lại lưu hành.'],
['40 giây','Trạm chụp một khung hình khi sách dừng. Máy tính chạy mô hình và gửi quyết định qua bộ điều khiển. Ở chế độ trực tiếp, trạm chọn lớp có điểm cao hơn. Hai ảnh cùng mẫu bìa minh họa sự thay đổi dự đoán. Chúng em chưa kiểm soát đủ vị trí, ánh sáng và nền để quy nguyên nhân.'],
['45 giây','Tập train dùng để học, tập hiệu chỉnh để chọn ngưỡng. Nhóm giữ tập kiểm tra riêng. Kiểm tra mã băm loại trừ tệp trùng hoàn toàn, nhưng không thể phát hiện mọi ảnh gần giống. Lần thu thập sau cần gắn mã từng cuốn trước khi chia tập.'],
['55 giây','HOG tạo đặc trưng từ hướng gradient ở các ô 8 × 8 pixel. SVM học ranh giới tuyến tính trên đặc trưng đã chuẩn hóa. YOLO11s-cls tự học đặc trưng màu và hình dạng. Hai mô hình dùng chung cách chia dữ liệu. Hệ thống chỉ cần phân loại bìa, chưa có nhiệm vụ khoanh vùng lỗi.'],
['55 giây','Precision cho biết trong các ảnh máy báo lỗi có bao nhiêu ảnh lỗi thật. Recall cho biết trong tất cả ảnh lỗi, máy phát hiện bao nhiêu. F1 là trung bình điều hòa của hai chỉ số. YOLO có precision cao hơn nhưng recall thấp hơn SVM ở ngưỡng ban đầu. Vì vậy nhóm thử điều chỉnh quyết định.'],
['45 giây','Nhóm thử các ngưỡng cách nhau 0,01 trên tập hiệu chỉnh. Chúng em giới hạn tỷ lệ HOLD ở 10%. Với 39 ảnh, tối đa ba ảnh được giữ lại. Điểm đúng bằng 0,25 vào HOLD và đúng bằng 0,45 vào NG. Đây là thử nghiệm ngoại tuyến, tách khỏi cơ cấu đẩy.'],
['3 phút demo','Chọn ngưỡng 0,50 để thấy 3 ảnh lỗi lọt qua. Hạ xuống 0,45, còn 2. Chọn Thêm HOLD, còn 1. Mời thầy chọn một ô có dấu hỏi rồi kéo ngưỡng dưới để quan sát quyết định thay đổi. Hai hàng thể hiện nhãn thật. Dấu ✓ là cho qua, ? là kiểm tra, × là tách sách. Khi HOLD bật, 17/19 ảnh lỗi được báo NG, một ảnh chờ người xem. Không cộng ảnh chờ vào recall. Demo tính lại trên điểm đã lưu, không chạy mô hình trên ảnh mới.'],
['60 giây','Trên cùng 19 ảnh kiểm tra, SVM nhận đúng 14 ảnh NG và 2 ảnh OK. YOLO nhận đúng cả 19. Chỉ có 4 ảnh OK nên chưa thể khẳng định khả năng tổng quát. Nhật ký 122 lượt cũng không có quan sát độc lập tại khay. Để chứng minh phân luồng, cần người quan sát đối chiếu từng cuốn.'],
['55 giây','Hạ ngưỡng giúp phát hiện thêm một ảnh lỗi. Vùng HOLD chuyển một ảnh lỗi và một ảnh đạt sang người xem. Vẫn còn một ảnh lọt qua trong 19 ảnh lỗi ở tập hiệu chỉnh. Ảnh 01 ban đầu đã vào HOLD. Ảnh 02 vẫn lọt qua vì điểm NG chỉ khoảng 0,046%. Bước tiếp theo là kiểm tra với sách mới ở camera cố định. Nhóm em xin mời thầy đặt câu hỏi.']
];
let current=0, selected=0;
const fmt=x=>x.toFixed(2).replace('.',','), pct=x=>(100*x).toFixed(1).replace('.',',')+'%';
const pad=x=>String(x).padStart(2,'0');
function render(){
 current=Math.min(10,Math.max(1,Number(location.hash.slice(1))||1))|0;
 slides.forEach((s,i)=>s.classList.toggle('on',i===current-1));
 $('prev').disabled=current===1;$('next').disabled=current===10;
 $('page').textContent=pad(current)+' / 10';$('line').firstElementChild.style.width=current*10+'%';
 document.body.classList.toggle('light',current!==1);
 document.querySelector('meta[name=theme-color]').content=current===1?'#071423':'#ffffff';
 document.title=slides[current-1].dataset.name+' | BookVision AI';
 window.scrollTo(0,0);
}
function go(n){if(popup.open)popup.close();location.hash=String(Math.min(10,Math.max(1,n)));render()}
window.addEventListener('hashchange',render);
$('home').onclick=()=>go(1);$('prev').onclick=()=>go(current-1);$('next').onclick=()=>go(current+1);
$('retry').onclick=$('lab').onclick=()=>go(8);
$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen()};
$('full').hidden=!document.fullscreenEnabled;
function show(html){popup.classList.remove('photo');popup.querySelector('article').innerHTML=html;popup.showModal();popup.scrollTop=0}
$('close').onclick=()=>popup.close();popup.onclick=e=>{if(e.target===popup)popup.close()};
$('menu').onclick=()=>{show('<h3>Mục lục</h3>'+slides.map((s,i)=>'<button>'+pad(i+1)+' &nbsp; '+s.dataset.name+'</button>').join('')+'<p class="note">Dùng phím ← → để chuyển trang, F để phóng to và N để xem lời thuyết trình.</p>');popup.querySelectorAll('article button').forEach((b,i)=>b.onclick=()=>go(i+1))};
$('notes').onclick=()=>{let [time,cue]=cues[current-1];show('<h3>'+time+'</h3><p>'+cue+'</p>')};
$('source').onclick=()=>show('<h3>Ảnh và số liệu</h3><p>Nhóm 8 PFIEV, <i>Trạm kiểm tra bìa sách trả bằng thị giác máy</i>, bản V5. Hai khung hình camera chụp ngày 26/11/2026 thuộc ca 33. Bảng I trình bày ba quy tắc quyết định.</p><p>Ảnh bìa của nhóm thuộc <a href="https://universe.roboflow.com/nghia-nguyen-gajwm/book-defect-v23" target="_blank" rel="noopener">book-defect-v23</a> của Nghia Nguyen, giấy phép <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Ảnh đầu đã thu nhỏ. Nhóm đánh số 01–39 theo thứ tự tệp trong tập hiệu chỉnh.</p><p>Ngày 17/12/2026, nhóm chạy lại YOLO11s-cls trên các tập hiệu chỉnh và kiểm tra để so sánh với HOG + SVM. Demo dùng điểm đã lưu. Thay đổi ngưỡng chỉ thay đổi quyết định.</p><p>Bố cục tham khảo <a href="https://github.com/slidevjs/themes/tree/main/packages/theme-apple-basic" target="_blank" rel="noopener">Slidev Apple Basic</a>. <a href="OFL.txt" target="_blank">Giấy phép Manrope</a>.</p>');
const sampleIds=[1,2,9,19,30,32];
function inspect(src,alt,caption){
 show('<figure><img><figcaption></figcaption></figure>');
 popup.classList.add('photo');
 const image=popup.querySelector('img');
 image.src=src;image.alt=alt;popup.querySelector('figcaption').textContent=caption;
}
document.querySelectorAll('section:not(.cover) figure > img').forEach(img=>{
 const button=document.createElement('button');
 button.className='zoom';button.setAttribute('aria-label','Phóng to '+img.alt);
 img.replaceWith(button);button.append(img);
 button.onclick=()=>inspect(img.src,img.alt,button.nextElementSibling.textContent);
});
sampleIds.forEach(n=>{
 const b=document.createElement('button');b.textContent=pad(n);b.title='Mẫu '+pad(n);
 b.onclick=()=>{selected=n-1;update();$('see').click()};
 $('sampleList').append(b);
});
$('see').onclick=()=>{
 const n=selected+1;
 if(sampleIds.includes(n))inspect('v'+n+'.jpg','Ảnh '+pad(n),$('detail').textContent);
};
document.addEventListener('keydown',e=>{
 if(popup.open||e.altKey||e.metaKey||e.ctrlKey||e.target.tagName==='INPUT')return;
 if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End','f','F','n','N','m','M'].includes(e.key))e.preventDefault();
 if(['ArrowRight','PageDown'].includes(e.key))go(current+1);
 if(['ArrowLeft','PageUp'].includes(e.key))go(current-1);
 if(e.key==='Home')go(1);if(e.key==='End')go(10);
 if(e.key.toLowerCase()==='f')$('full').click();if(e.key.toLowerCase()==='n')$('notes').click();if(e.key.toLowerCase()==='m')$('menu').click();
});
let touch;
document.addEventListener('touchstart',e=>{touch=e.target.closest('input,button,dialog,a,.tab')?null:e.touches[0]},{passive:true});
document.addEventListener('touchend',e=>{if(!touch||popup.open)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))go(current-Math.sign(dx));touch=null},{passive:true});
for(const [name,predict] of [['HOG + SVM',r=>r.svm],['YOLO (0,50)',r=>r.score>=.5]]){
 const tp=valid.filter(r=>r.label==='NG'&&predict(r)).length,fn=19-tp,fp=valid.filter(r=>r.label==='OK'&&predict(r)).length;
 let tr=$('metrics').tBodies[0].insertRow();
 for(let v of [name,fn,fp,pct(tp/(tp+fp)),pct(tp/19),pct(2*tp/(2*tp+fp+fn))])tr.insertCell().textContent=v;
}
const buttons=valid.map((r,i)=>{
 let b=document.createElement('button');$(r.label==='NG'?'bad':'good').append(b);
 b.onclick=()=>{selected=i;update()};return b;
});
const actions={NG:'Tách sách',OK:'Cho qua',HOLD:'Kiểm tra lại'};
function update(){
 let l=+$('lo').value,h=+$('hi').value;
 $('loNum').textContent=fmt(l/100);$('hiNum').textContent=fmt(h/100);
 let miss=0,held=0,falseAlarm=0;
 valid.forEach((r,i)=>{
  let d=r.score<l/100?'OK':r.score<h/100?'HOLD':'NG';
  miss+=+(d==='OK'&&r.label==='NG');falseAlarm+=+(d==='NG'&&r.label==='OK');held+=+(d==='HOLD');
  let b=buttons[i]; b.className=d+(selected===i?' selected':'');
  b.textContent={OK:'✓',NG:'×',HOLD:'?'}[d];
  b.title='Ảnh '+pad(i+1)+', nhãn '+r.label+', điểm NG '+r.score.toFixed(4).replace('.',',')+'. '+actions[d];
  b.setAttribute('aria-label',b.title); if(i===selected)$('detail').textContent=b.title;
 });
 $('see').hidden=!sampleIds.includes(selected+1);
 [...$('sampleList').children].forEach((b,i)=>b.setAttribute('aria-pressed',sampleIds[i]===selected+1));
 $('miss').textContent=miss+'/19';$('held').textContent=held+'/39';$('false').textContent=falseAlarm+'/20';$('auto').textContent=pct((39-held)/39);
 document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===l+','+h));
}
$('lo').oninput=()=>{if(+$('lo').value>+$('hi').value)$('hi').value=$('lo').value;update()};
$('hi').oninput=()=>{if(+$('hi').value<+$('lo').value)$('lo').value=$('hi').value;update()};
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{[$('lo').value,$('hi').value]=b.dataset.p.split(',');update()});
update();render();
