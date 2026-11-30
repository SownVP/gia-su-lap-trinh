/* Dịch vụ tạo bài tự động · Kho bài của tôi · Contest riêng
   Trang: #tao-bai, #cua-toi, #ct-<id>[/<mã tham gia>]. Dùng window.gslt từ judge.js. */
(()=>{
const G=window.gslt;if(!G)return;
const {api,H}=G;
const app=document.getElementById('app');if(!app)return;
const vnd=n=>Number(n).toLocaleString('vi-VN')+'đ';
const fmtDate=t=>new Date(t*1000).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'});
const ST={unpaid:['Chờ thanh toán','#B45309'],new:['Đang chờ làm','#1D4ED8'],working:['Đang tạo bài','#7C3AED'],done:['Đã xong','#15803D'],rejected:['Không làm được · đã hoàn lượt','#B91C1C'],canceled:['Đã huỷ','#64748B']};
let prices=null,timer=null;

/* ---------- CSS riêng ---------- */
const css=document.createElement('style');css.textContent=`
.svc-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:8px 0 32px}
.svc-who{margin:0 0 4px;padding:10px 14px;border-radius:10px;background:var(--bg-alt);font-size:15px}
.svc-step{padding:20px}.svc-step>b{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--accent);color:#fff;margin-bottom:6px}
.svc-plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin:12px 0 32px}
.svc-plan{padding:20px;gap:6px}.svc-plan .pr{font-size:26px;font-weight:800;color:var(--text-strong)}.svc-plan .sub{color:var(--muted);font-size:14px}
.svc-plan.hot{border:2px solid var(--accent)}.svc-old{font-size:16px;color:var(--muted);font-weight:500}.svc-free{border:2px solid #86EFAC}
.svc-report{margin:14px 0 0;border:1px solid var(--border);border-radius:12px;padding:12px 16px}.svc-report summary{cursor:pointer;font-weight:700}.svc-report form{display:flex;flex-direction:column;gap:6px;margin-top:10px}.svc-report select,.svc-report textarea{border:1px solid var(--border-strong);border-radius:10px;font:15px var(--font);padding:9px 10px}.svc-report textarea{min-height:100px}
.svc-promo{margin:-18px 0 14px;color:#B45309;font-weight:600;font-size:15px}.svc-promise{padding:14px 18px;border-radius:14px;background:#F0FDF4;border:1px solid #86EFAC;margin:0 0 32px;font-size:15px}.svc-plan .btn{margin-top:auto}
.svc-form{display:flex;flex-direction:column;gap:6px}.svc-form label{font-weight:600;margin-top:10px}
.svc-form input[type=text],.svc-form input[type=number],.svc-form textarea{width:100%;box-sizing:border-box;border:1px solid var(--border-strong);border-radius:10px;font:16px var(--font);padding:10px 12px}
.svc-form textarea{min-height:160px;resize:vertical}
.svc-kind{display:grid;grid-template-columns:1fr 1fr;gap:10px}.svc-kind label{margin:0;display:flex;gap:10px;align-items:flex-start;border:1px solid var(--border-strong);border-radius:12px;padding:12px;font-weight:500;cursor:pointer}
.svc-kind input{margin-top:4px}.svc-kind label:has(input:checked){border-color:var(--accent);background:#F0F9FF}
.svc-thumbs{display:flex;gap:8px;flex-wrap:wrap}.svc-thumbs figure{margin:0;position:relative}.svc-thumbs img{width:96px;height:96px;object-fit:cover;border-radius:10px;border:1px solid var(--border)}
.svc-thumbs button{position:absolute;top:-6px;right:-6px;border:0;border-radius:50%;width:24px;height:24px;background:#0F172A;color:#fff;cursor:pointer}
.svc-bal{display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:18px 20px;border-radius:14px;background:#F0F9FF;border:1px solid var(--accent);margin-bottom:24px}
.svc-bal .n{font-size:30px;font-weight:800;color:var(--text-strong)}
.svc-list{display:flex;flex-direction:column;gap:10px}.svc-item{padding:16px 18px;gap:6px}
.svc-badge{display:inline-block;font-size:13px;font-weight:700;padding:3px 9px;border-radius:999px;background:#F1F5F9}
.svc-tbl{width:100%;border-collapse:collapse;font-size:15px}.svc-tbl th,.svc-tbl td{padding:9px 10px;border-bottom:1px solid var(--border);text-align:left}
.svc-tbl td.c,.svc-tbl th.c{text-align:center}.svc-full{color:#15803D;font-weight:700}
.svc-qr{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}.svc-qr img{width:min(260px,100%);border-radius:12px;border:1px solid var(--border)}
.svc-qr dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:15px}.svc-qr dt{color:var(--muted)}.svc-qr dd{margin:0;font-weight:600;word-break:break-all}
.svc-h2{font-size:24px;margin:32px 0 12px}
@media(max-width:860px){.svc-plans{grid-template-columns:repeat(2,minmax(0,1fr))}.svc-steps{grid-template-columns:1fr}}
@media(max-width:520px){.svc-plans,.svc-kind{grid-template-columns:1fr}}`;
document.head.appendChild(css);

/* ---------- menu ---------- */
const menu=document.getElementById('menu');
if(menu&&!menu.querySelector('[href="#tao-bai"]')){
  const reg=menu.querySelector('a.btn');
  for(const [h,t] of [['#tao-bai','Tạo bài']]){const a=document.createElement('a');a.href=h;a.textContent=t;menu.insertBefore(a,reg)}
}

/* ---------- hộp thoại thanh toán ---------- */
const pay=document.createElement('dialog');pay.className='jdg-dlg';pay.style.width='min(640px,96vw)';
pay.innerHTML=`<div class="jdg-head"><h3>Thanh toán</h3><button class="jdg-x" type="button" aria-label="Đóng">✕</button></div><div class="jdg-body" id="svc-pay"></div>`;
document.body.appendChild(pay);pay.querySelector('.jdg-x').onclick=()=>pay.close();
pay.addEventListener('close',()=>clearTimeout(timer));
function showPay(o,title){
  const box=pay.querySelector('#svc-pay');
  box.innerHTML=`<p style="margin-top:0"><b>${H(title)}</b> · ${vnd(o.amount)}</p>
  <div class="svc-qr">${o.qr?`<img src="${H(o.qr)}" alt="Mã QR chuyển khoản ${vnd(o.amount)}">`:''}
  <dl><dt>Ngân hàng</dt><dd>${H(o.bank)}</dd><dt>Số tài khoản</dt><dd>${H(o.acc)}</dd><dt>Chủ tài khoản</dt><dd>${H(o.holder)}</dd>
  <dt>Số tiền</dt><dd>${vnd(o.amount)}</dd><dt>Nội dung</dt><dd style="color:#B91C1C">${H(o.code)}</dd></dl></div>
  <p class="jdg-muted" style="margin-top:14px">Quét mã bằng app ngân hàng, giữ nguyên số tiền và nội dung <b>${H(o.code)}</b>. Hệ thống tự xác nhận trong vài giây sau khi tiền về.</p>
  <p id="svc-paystat" aria-live="polite" style="font-weight:700">⏳ Đang chờ tiền về…</p>`;
  if(!pay.open)pay.showModal();
  const poll=async()=>{try{const s=await api('/api/order/'+o.id);
      if(s.status==='paid'){box.querySelector('#svc-paystat').innerHTML=o.kind==='contest'?'✅ Đã nhận tiền. Yêu cầu tạo contest đã được chuyển vào hàng chờ.':`✅ Đã nhận tiền. Bạn hiện có <b>${s.credits}</b> lượt tạo bài.`;render();return}
    }catch(e){}
    timer=setTimeout(poll,3000)};
  timer=setTimeout(poll,3000);
}
async function buy(kind){
  let me=await G.me();
  if(!me){G.login(()=>buy(kind));return}
  try{const o=await api('/api/order',{kind});showPay(o,prices.plans[kind].name)}catch(e){alert(e.message)}
}

/* ---------- ảnh: thu nhỏ trước khi gửi ---------- */
function shrink(file){return new Promise((ok,bad)=>{const img=new Image();const u=URL.createObjectURL(file);
  img.onload=()=>{const k=Math.min(1,1800/Math.max(img.width,img.height));const c=document.createElement('canvas');
    c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',0.85))};
  img.onerror=()=>bad(new Error('Không đọc được ảnh '+file.name));img.src=u})}

/* ---------- trang Dịch vụ tạo bài ---------- */
function planCards(){
  if(!prices)return '<p class="muted">Đang tải bảng giá…</p>';
  const P=prices.plans;
  const promise=`<div class="svc-promise"><b>Cam kết chất lượng.</b> Mỗi bài được kiểm tra chéo trước khi giao: so với lời giải vét cạn trên hàng trăm test và một người soạn khác tự giải lại. Nếu bạn vẫn thấy test hoặc đáp án sai, bấm <b>Báo lỗi bài</b> trong <a href="#cua-toi">Của tôi</a>: bài được sửa trong 24 giờ, <b>hoàn lượt và tặng thêm 1 lượt</b>.</div>`;
  const freeCt=`<div class="card svc-plan svc-free"><span class="svc-badge" style="background:#DCFCE7;color:#166534;align-self:flex-start">Miễn phí</span><h3>Contest từ kho có sẵn</h3><div class="pr">0đ</div><div class="sub">Chọn ${prices.contest_min}–${prices.contest_max} bài trong kho ${Object.keys(G.probs()).length||140}+ bài của trung tâm, có ngay link mời và bảng xếp hạng cho lớp.</div><a class="btn btn--primary btn--sm" href="#bai-tap/chon">Chọn bài</a></div>`;
  if(!prices.sales_open)return `<div class="svc-plans"><div class="card svc-plan hot"><span class="svc-badge" style="background:#FEF3C7;color:#92400E;align-self:flex-start">Đang thử nghiệm</span><h3>Tạo bài theo yêu cầu</h3><div class="pr">2 lượt miễn phí</div><div class="sub">Mỗi tài khoản được tặng 2 lượt, mỗi lượt tạo 1 bài. Tính năng đang chạy thử nên chưa bán thêm lượt; khi mở bán trung tâm sẽ thông báo trên trang này.</div><a class="btn btn--primary btn--sm" href="#tao-bai/gui">Gửi yêu cầu</a></div>${freeCt}</div>${promise}`;
  const card=(k,hot)=>{const p=P[k];return `<div class="card svc-plan${hot?' hot':''}">${hot?'<span class="svc-badge" style="background:#DBEAFE;color:#1D4ED8;align-self:flex-start">Tiết kiệm nhất</span>':''}<h3>${H(p.name)}</h3><div class="pr">${vnd(p.price)}${p.list_price>p.price?` <s class="svc-old">${vnd(p.list_price)}</s>`:''}</div><div class="sub">${p.credits} bài${p.days?` · dùng trong ${p.days} ngày`:' · không hết hạn'}<br>≈ ${vnd(Math.round(p.price/p.credits))}/bài</div><button class="btn btn--primary btn--sm" type="button" data-buy="${k}">Mua gói</button></div>`};
  const ks=Object.keys(P),hk=ks.length>1?ks[ks.length-1]:'';
  return `<div class="svc-plans">${ks.map(k=>card(k,k===hk)).join('')}
  <div class="card svc-plan"><h3>Contest bài mới</h3><div class="pr">${vnd(prices.contest_per_problem)}<span style="font-size:15px;font-weight:600">/bài</span>${prices.contest_list_price>prices.contest_per_problem?` <s class="svc-old">${vnd(prices.contest_list_price)}</s>`:''}</div><div class="sub">Soạn bài mới theo yêu cầu, ${prices.contest_min}–${prices.contest_max} bài, có link mời học sinh và bảng xếp hạng. Thanh toán khi gửi yêu cầu.</div><a class="btn btn--ghost btn--sm" href="#tao-bai/gui">Gửi yêu cầu contest</a></div>
  <div class="card svc-plan svc-free"><span class="svc-badge" style="background:#DCFCE7;color:#166534;align-self:flex-start">Miễn phí</span><h3>Contest từ kho có sẵn</h3><div class="pr">0đ</div><div class="sub">Chọn ${prices.contest_min}–${prices.contest_max} bài trong kho ${Object.keys(G.probs()).length||140}+ bài của trung tâm, có ngay link mời và bảng xếp hạng cho lớp.</div><a class="btn btn--primary btn--sm" href="#bai-tap/chon">Chọn bài</a></div></div>
  ${prices.promo_until?`<p class="svc-promo">Giá ra mắt áp dụng đến hết ${new Date(prices.promo_until*1000).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'})}. Lượt đã mua giữ nguyên sau đó, không hết hạn.</p>`:''}
  <div class="svc-promise"><b>Cam kết chất lượng.</b> Mỗi bài được kiểm tra chéo trước khi giao: so với lời giải vét cạn trên hàng trăm test và một người soạn khác tự giải lại. Nếu bạn vẫn thấy test hoặc đáp án sai, bấm <b>Báo lỗi bài</b> trong <a href="#cua-toi">Của tôi</a>: bài được sửa trong 24 giờ, <b>hoàn lượt và tặng thêm 1 lượt</b>.</div>`;
}
function viewService(){
  return `<section class="page"><div class="container"><div class="page-head"><span class="kicker">Dịch vụ cho giáo viên và học sinh</span><h1>Tạo bài tập lập trình tự động</h1>
  <p>Gửi mô tả hoặc ảnh chụp đề, gia sư dựng thành bài có <b>đề tiếng Việt, subtask, bộ test và chấm tự động</b>, đưa vào kho bài riêng của bạn. Cần cho cả lớp? Đặt luôn một <b>contest</b> có link mời và bảng xếp hạng.</p></div>
  <div class="svc-steps">
   <div class="card svc-step"><b>1</b><h3>Tạo tài khoản</h3><p>Tài khoản mới được <b>tặng 2 lượt miễn phí</b>, mỗi bài dùng 1 lượt. Tính năng đang <b>thử nghiệm</b> nên chưa bán thêm lượt.</p></div>
   <div class="card svc-step"><b>2</b><h3>Gửi yêu cầu</h3><p>Dán đề, mô tả ý tưởng hoặc gửi ảnh đề. Ghi rõ muốn tạo bài nào, giới hạn và subtask nếu có.</p></div>
   <div class="card svc-step"><b>3</b><h3>Nhận bài</h3><p>Bài xuất hiện trong mục <a href="#cua-toi">Của tôi</a>. Nộp code là chấm ngay. Bài không làm được sẽ được hoàn lượt.</p></div>
  </div>
  <h2 class="svc-h2">${prices&&!prices.sales_open?'Lượt tạo bài':'Bảng giá'}</h2><div id="svc-plans">${planCards()}</div>
  ${prices&&prices.sales_open&&!prices.pay_ready?'<p class="muted">Thanh toán tự động đang được mở. Trong lúc chờ, nhắn Zalo 0889 083 645 để mua lượt.</p>':''}
  <h2 class="svc-h2" id="gui">Gửi yêu cầu tạo bài</h2>
  <div class="card" id="svc-formbox"></div>
  </div></section>`;
}
async function mountService(sub){
  app.innerHTML=viewService();
  if(!prices){try{prices=await api('/api/prices')}catch(e){app.querySelector('#svc-plans').innerHTML='<p class="muted">Máy chủ đang bảo trì, bạn quay lại sau ít phút nhé.</p>';return}app.querySelector('#svc-plans').innerHTML=planCards()}
  app.querySelector('#svc-plans').onclick=e=>{const b=e.target.closest('[data-buy]');if(b)buy(b.dataset.buy)};
  await mountForm(app.querySelector('#svc-formbox'));
  if(sub==='gui')app.querySelector('#gui').scrollIntoView();
}
async function mountForm(box){
  const me=await G.me();
  if(!me){box.innerHTML=`<p>Đăng nhập hoặc tạo tài khoản bằng email (miễn phí, được <b>tặng 2 lượt tạo đề</b>) để gửi yêu cầu.</p><div class="btn-row"><button class="btn btn--primary btn--sm" type="button" id="svc-login">Đăng nhập / Tạo tài khoản</button></div>`;
    box.querySelector('#svc-login').onclick=()=>G.login(()=>render());return}
  let imgs=[];
  box.innerHTML=`<form class="svc-form" id="svc-f" novalidate>
   <p class="svc-who">Đang đăng nhập: <b>${H(me.name)}</b> (${H(me.username)}) · <button type="button" class="wk-link" id="svc-out2">Đăng xuất / đổi tài khoản</button></p>
   <p style="margin:0">Bạn đang có <b>${me.credits}</b> lượt tạo bài · <a href="#cua-toi">xem chi tiết</a></p>
   <label>Loại yêu cầu</label>
   <div class="svc-kind"><label><input type="radio" name="kind" value="problem" checked><span><b>Tạo bài lẻ</b><br><span class="muted">Trừ 1 lượt mỗi bài, tối đa ${prices.req_max} bài một lần</span></span></label>
   ${prices.sales_open?'':'<!--'}<label><input type="radio" name="kind" value="contest"><span><b>Tạo contest</b><br><span class="muted">${vnd(prices.contest_per_problem)}/bài, thanh toán khi gửi</span></span></label>${prices.sales_open?'':'-->'}</div>
   <label for="svc-title">Tên yêu cầu</label><input type="text" id="svc-title" maxlength="120" placeholder="Ví dụ: 3 bài mảng cộng dồn cho lớp 8">
   <label for="svc-n">Số bài cần tạo</label><input type="number" id="svc-n" min="1" max="${prices.contest_max}" value="1" style="max-width:140px">
   <label for="svc-body">Mô tả đề</label>
   <textarea id="svc-body" maxlength="8000" placeholder="Dán đề gốc hoặc mô tả ý tưởng. Ghi rõ: bài nào cần tạo (nếu ảnh có nhiều bài), giới hạn dữ liệu, độ khó, subtask mong muốn, có cần đổi cốt truyện không…"></textarea>
   <label for="svc-img">Ảnh đề (tối đa 4 ảnh)</label><input type="file" id="svc-img" accept="image/*" multiple>
   <div class="svc-thumbs" id="svc-thumbs"></div>
   <p class="jdg-muted" id="svc-cost"></p>
   <div class="btn-row" style="margin-top:6px"><button class="btn btn--primary" type="submit" id="svc-send">Gửi yêu cầu</button></div>
   <p class="jdg-err" id="svc-err" role="alert"></p>
   <p class="muted">Bài thường có trong mục <a href="#cua-toi">Của tôi</a> trong vòng 24 giờ. Đề và ảnh bạn gửi chỉ dùng để tạo bài cho bạn.</p></form>`;
  const f=box.querySelector('#svc-f'),nI=f.querySelector('#svc-n'),cost=f.querySelector('#svc-cost');
  box.querySelector('#svc-out2').onclick=async()=>{await G.logout();mountForm(box)};
  const upd=()=>{const k=f.kind.value,n=+nI.value||0;nI.min=k==='contest'?prices.contest_min:1;nI.max=k==='contest'?prices.contest_max:prices.req_max;
    cost.innerHTML=k==='contest'?`Chi phí: <b>${vnd(n*prices.contest_per_problem)}</b> (chuyển khoản khi gửi)`:`Dùng <b>${n}</b> lượt · còn lại ${me.credits-n} lượt`};
  f.addEventListener('input',upd);f.addEventListener('change',upd);upd();
  const thumbs=f.querySelector('#svc-thumbs');
  const drawT=()=>{thumbs.innerHTML=imgs.map((d,i)=>`<figure><img src="${d}" alt="Ảnh đề ${i+1}"><button type="button" data-rm="${i}" aria-label="Bỏ ảnh ${i+1}">✕</button></figure>`).join('')};
  thumbs.onclick=e=>{const b=e.target.closest('[data-rm]');if(b){imgs.splice(+b.dataset.rm,1);drawT()}};
  f.querySelector('#svc-img').onchange=async e=>{for(const file of [...e.target.files].slice(0,4-imgs.length)){try{imgs.push(await shrink(file))}catch(x){alert(x.message)}}e.target.value='';drawT()};
  f.onsubmit=async e=>{e.preventDefault();const err=f.querySelector('#svc-err');err.textContent='';const btn=f.querySelector('#svc-send');btn.disabled=true;
    try{const r=await api('/api/request',{kind:f.kind.value,title:f.querySelector('#svc-title').value,body:f.querySelector('#svc-body').value,n:+nI.value,images:imgs});
      if(r.order)showPay(r.order,'Tạo contest '+nI.value+' bài');
      else{f.innerHTML=`<p style="font-size:18px">✅ Đã gửi yêu cầu #${r.id}. Bạn theo dõi tiến độ ở mục <a href="#cua-toi">Của tôi</a>.</p>`}
    }catch(x){err.innerHTML=H(x.message)+(x.data?.need_credits?(prices&&prices.sales_open?' <a href="#tao-bai" onclick="document.getElementById(\'svc-plans\').scrollIntoView();return false">Mua thêm lượt</a>':' Giai đoạn thử nghiệm chỉ có 2 lượt miễn phí mỗi tài khoản.'):'');btn.disabled=false}};
}

/* ---------- trang Của tôi ---------- */
async function mountMine(){
  app.innerHTML=`<section class="page page--alt"><div class="container narrow"><div class="page-head"><span class="kicker">Tài khoản</span><h1>Của tôi</h1></div><div id="svc-mine"><p class="muted">Đang tải…</p></div></div></section>`;
  const box=app.querySelector('#svc-mine');
  let me;try{me=await G.me(true)}catch(e){}
  if(!me){box.innerHTML=`<div class="card"><p>Đăng nhập để xem lượt tạo bài, bài riêng, contest và bài đã nộp.</p><div class="btn-row"><button class="btn btn--primary btn--sm" type="button" id="svc-login">Đăng nhập / Tạo tài khoản</button></div></div>`;
    box.querySelector('#svc-login').onclick=()=>G.login(()=>render());return}
  let rq,pb,ct;
  try{[rq,pb,ct]=await Promise.all([api('/api/requests'),api('/api/myproblems'),api('/api/contests')])}catch(e){box.innerHTML=`<p class="jdg-err">${H(e.message)}</p>`;return}
  const share=c=>`${location.origin}${location.pathname}#ct-${c.id}/${c.join_code}`;
  box.innerHTML=`<div class="svc-bal"><div><div class="muted">Xin chào ${H(me.name)} · ${H(me.username)}</div><div class="n">${me.credits} lượt tạo bài</div>
    ${(me.batches||[]).filter(b=>b.expires).map(b=>`<div class="muted">${b.remain} lượt hết hạn ${fmtDate(b.expires)}</div>`).join('')}</div>
    <div class="btn-row"><a class="btn btn--primary btn--sm" href="#tao-bai/gui">Gửi yêu cầu</a>${prices&&prices.sales_open?'<a class="btn btn--ghost btn--sm" href="#tao-bai">Mua lượt</a>':''}<button class="btn btn--ghost btn--sm" type="button" id="svc-out">Đăng xuất</button></div></div>
  <h2 class="svc-h2">Yêu cầu tạo bài</h2><div class="svc-list">${rq.requests.length?rq.requests.map(r=>{const s=ST[r.status]||[r.status,'#334155'];
    return `<div class="card svc-item"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>#${r.id} · ${H(r.title)}</b><span class="svc-badge" style="color:${s[1]}">${s[0]}</span></div>
    <div class="muted">${r.kind==='contest'?'Contest · '+r.n+' bài':r.kind==='report'?'Báo lỗi bài':'Bài lẻ · '+r.n+' bài'} · gửi ${fmtDate(r.created)}</div>${r.note?`<div>${H(r.note)}</div>`:''}${r.result?.contest?`<div><a href="#ct-${r.result.contest}">Mở contest →</a></div>`:''}
    <div class="btn-row">${(r.status==='new'&&r.kind==='problem')||r.status==='unpaid'?`<button class="btn btn--ghost btn--sm" type="button" data-cancel="${r.id}">Huỷ yêu cầu</button>`:''}${r.status==='unpaid'?`<button class="btn btn--primary btn--sm" type="button" data-payreq="${r.id}">Thanh toán</button>`:''}</div></div>`}).join(''):'<p class="muted">Chưa có yêu cầu nào. <a href="#tao-bai/gui">Gửi yêu cầu đầu tiên</a>.</p>'}</div>
  <h2 class="svc-h2">Kho bài riêng</h2>${pb.problems.length?`<table class="svc-tbl"><thead><tr><th>Bài</th><th class="c">Điểm cao nhất</th><th></th></tr></thead><tbody>${pb.problems.map(p=>`<tr><td>${H(p.name)}<div class="muted">${H(p.code)}</div></td><td class="c ${me.best?.[p.code]===p.max?'svc-full':''}">${me.best?.[p.code]??'–'}/${p.max}</td><td class="c"><button class="jdg-btn" type="button" data-open="${H(p.code)}" data-name="${H(p.name)}">Làm bài</button> <button class="wk-link" type="button" data-report="${H(p.code)}">Báo lỗi bài</button></td></tr>`).join('')}</tbody></table>`:'<p class="muted">Bài bạn đặt tạo sẽ hiện ở đây.</p>'}
  ${pb.problems.length?`<details class="svc-report" id="svc-rep"><summary>Báo lỗi bài (test hoặc đáp án sai)</summary><form id="svc-repf" novalidate><label for="svc-repc">Bài bị lỗi</label><select id="svc-repc">${pb.problems.map(p=>`<option value="${H(p.code)}">${H(p.name)} (${H(p.code)})</option>`).join('')}</select><label for="svc-rept">Mô tả lỗi</label><textarea id="svc-rept" maxlength="4000" placeholder="Ví dụ: với input 3 / 1 2 3 đáp án đúng phải là 6 nhưng máy chấm ghi 5"></textarea><p class="muted" style="margin:0;font-size:14px">Lỗi được xác nhận: sửa trong 24 giờ, hoàn lượt và tặng thêm 1 lượt.</p><p class="jdg-err" id="svc-repe"></p><div class="btn-row"><button class="btn btn--primary btn--sm" type="submit">Gửi báo lỗi</button></div></form></details>`:''}
  <h2 class="svc-h2">Contest của bạn</h2>${ct.own.length?`<div class="svc-list">${ct.own.map(c=>`<div class="card svc-item"><b>${H(c.title)}</b><div class="muted">${c.problems.length} bài · mã tham gia <b>${H(c.join_code)}</b></div>
    <div class="btn-row"><a class="btn btn--primary btn--sm" href="#ct-${c.id}">Mở contest</a><button class="btn btn--ghost btn--sm" type="button" data-copy="${H(share(c))}">Sao chép link mời</button></div></div>`).join('')}</div>`:'<p class="muted">Chưa có contest. <a href="#bai-tap/chon">Tạo miễn phí từ kho bài có sẵn</a> hoặc <a href="#tao-bai/gui">Đặt tạo contest</a>.</p>'}
  ${ct.joined.length?`<h2 class="svc-h2">Contest đã tham gia</h2><div class="svc-list">${ct.joined.map(c=>`<div class="card svc-item"><b>${H(c.title)}</b><div class="muted">${c.problems.length} bài · tạo bởi ${H(c.owner)}</div><div class="btn-row"><a class="btn btn--primary btn--sm" href="#ct-${c.id}">Vào làm</a></div></div>`).join('')}</div>`:''}`;
  const rf=box.querySelector('#svc-repf');if(rf)rf.onsubmit=async ev=>{ev.preventDefault();const er=rf.querySelector('#svc-repe');er.textContent='';
    try{await api('/api/report',{code:rf.querySelector('#svc-repc').value,body:rf.querySelector('#svc-rept').value});render()}catch(x){er.textContent=x.message}};
  box.onclick=async e=>{const t=e.target;
    if(t.id==='svc-out'){await G.logout();render();return}
    const o=t.closest('[data-open]');if(o){openJudge(o.dataset.open,o.dataset.name,true);return}
    const rp=t.closest('[data-report]');if(rp){const d=box.querySelector('#svc-rep');d.open=true;d.querySelector('#svc-repc').value=rp.dataset.report;d.scrollIntoView({block:'center'});d.querySelector('#svc-rept').focus();return}
    const c=t.closest('[data-copy]');if(c){try{await navigator.clipboard.writeText(c.dataset.copy);c.textContent='Đã sao chép ✓'}catch(_){prompt('Sao chép link này:',c.dataset.copy)}return}
    const x=t.closest('[data-cancel]');if(x&&confirm('Huỷ yêu cầu này? Lượt đã trừ sẽ được hoàn lại.')){try{await api('/api/request/cancel',{id:+x.dataset.cancel});render()}catch(er){alert(er.message)}return}
    const p=t.closest('[data-payreq]');if(p){const od=(await api('/api/orders')).orders.find(o=>o.request_id===+p.dataset.payreq&&o.status==='pending');if(od)showPay(od,'Tạo contest '+od.qty+' bài');}
  };
}

/* ---------- trang contest ---------- */
async function mountContest(id,code){
  app.innerHTML=`<section class="page"><div class="container narrow"><div id="svc-ct"><p class="muted">Đang tải contest…</p></div></div></section>`;
  const box=app.querySelector('#svc-ct');
  const me=await G.me();
  if(!me){box.innerHTML=`<div class="page-head"><span class="kicker">Contest</span><h1>Tham gia contest</h1></div><div class="card"><p>Đăng nhập hoặc tạo tài khoản (miễn phí) để vào contest.</p><div class="btn-row"><button class="btn btn--primary btn--sm" type="button" id="svc-login">Đăng nhập / Tạo tài khoản</button></div></div>`;
    box.querySelector('#svc-login').onclick=()=>G.login(()=>render());return}
  let c;
  try{c=await api('/api/contest/'+id)}catch(e){
    if(e.data?.need_join){
      box.innerHTML=`<div class="page-head"><span class="kicker">Contest</span><h1>${H(e.data.title)}</h1></div><form class="card svc-form" id="svc-j"><label for="svc-jc">Mã tham gia</label><input type="text" id="svc-jc" value="${H(code||'')}" autocapitalize="characters" style="max-width:220px"><div class="btn-row"><button class="btn btn--primary btn--sm" type="submit">Tham gia</button></div><p class="jdg-err" id="svc-je" role="alert"></p></form>`;
      box.querySelector('#svc-j').onsubmit=async ev=>{ev.preventDefault();try{await api('/api/contest/join',{id:+id,code:box.querySelector('#svc-jc').value});render()}catch(x){box.querySelector('#svc-je').textContent=x.message}};
      if(code)box.querySelector('#svc-j').requestSubmit();
    }else box.innerHTML=`<p class="jdg-err">${H(e.message)}</p>`;
    return}
  const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  box.innerHTML=`<div class="page-head"><span class="kicker">Contest · tạo bởi ${H(c.owner)}</span><h1>${H(c.title)}</h1>${c.is_owner?`<p>Mã tham gia: <b>${H(c.join_code)}</b> · gửi link này cho học sinh: <a href="#ct-${c.id}/${H(c.join_code)}">${H(location.origin+location.pathname)}#ct-${c.id}/${H(c.join_code)}</a></p>`:''}</div>
  <ol class="plist">${c.problems.map((p,i)=>`<li><a href="#ct-${c.id}" data-open="${H(p.code)}" data-name="${H(L[i]+'. '+p.name)}"><span class="pid">${L[i]}</span><span class="pname">${H(p.name)}</span><span class="jdg-btn">Làm bài</span></a></li>`).join('')}</ol>
  <h2 class="svc-h2">Bảng xếp hạng</h2><div id="svc-board"><p class="muted">Đang tải…</p></div>`;
  box.querySelector('.plist').onclick=e=>{const a=e.target.closest('[data-open]');if(a){e.preventDefault();openJudge(a.dataset.open,a.dataset.name,true)}};
  const board=async()=>{if(!document.body.contains(box))return;
    try{const b=await api('/api/contest/'+id+'/board');const el=box.querySelector('#svc-board');
      el.innerHTML=b.rows.length?`<div style="overflow-x:auto"><table class="svc-tbl"><thead><tr><th>#</th><th>Học sinh</th>${b.problems.map((_,i)=>`<th class="c">${L[i]}</th>`).join('')}<th class="c">Tổng</th></tr></thead><tbody>${b.rows.map((r,k)=>`<tr><td>${k+1}</td><td>${r.id?`<a href="#u-${r.id}">${H(r.name)}</a>`:H(r.name)}</td>${b.problems.map(p=>{const s=r.scores[p];return `<td class="c ${s.score===100?'svc-full':''}">${s.tries?s.score:'·'}</td>`}).join('')}<td class="c"><b>${r.total}</b></td></tr>`).join('')}</tbody></table></div><p class="muted">Tự cập nhật mỗi 30 giây. Điểm tính bài nộp tốt nhất sau khi tham gia.</p>`:'<p class="muted">Chưa có ai tham gia.</p>';
    }catch(e){}
    setTimeout(board,30000)};
  board();
}

/* ---------- mục "Đề của tôi" trong trang Contest ---------- */
async function fillMy(){
  const el=app.querySelector('#my-contests:not([data-f])');if(!el)return;el.dataset.f=1;
  const me=await G.me();if(!me)return;
  let ct;try{ct=await api('/api/contests')}catch(e){return}
  const card=(c,own)=>`<a class="card course dtc" href="#ct-${c.id}"><div class="course__body"><span class="tag">${own?'Contest của bạn':'Được mời'}</span><h3 style="font-size:18px">${H(c.title)}</h3><div class="course__meta"><span>${c.problems.length} bài${own?` · mã ${H(c.join_code)}`:` · ${H(c.owner)}`}</span><span class="course__go">Vào contest →</span></div></div></a>`;
  const all=[...(ct.own||[]).map(c=>card(c,true)),...(ct.joined||[]).map(c=>card(c,false))];
  el.innerHTML=(all.length?`<div class="grid g3">${all.join('')}</div>`:'<p class="muted">Bạn chưa có contest nào.</p>')+`<div class="btn-row" style="margin-top:16px"><a class="btn btn--primary btn--sm" href="#tao-bai/gui">Đặt tạo contest</a><a class="btn btn--ghost btn--sm" href="#cua-toi">Kho bài và yêu cầu của tôi</a></div>`;
}

/* mở đúng phần khi vào #de-thi/<phần> */
function openSub(){const [r,sub]=(location.hash||'').slice(1).split('/');if(r!=='de-thi'||!sub)return;
  const d=document.getElementById('s-'+sub);if(d&&d.tagName==='DETAILS'&&!d.open)d.open=true}

/* ---------- định tuyến ---------- */
const OURS=r=>r==='tao-bai'||r==='cua-toi'||/^ct-\d+$/.test(r);
function render(){
  const h=(location.hash||'').slice(1),[r,sub]=h.split('/');
  if(!OURS(r))return;
  if(r==='tao-bai'){mountService(sub);mark('tao-bai','Dịch vụ tạo bài')}
  else if(r==='cua-toi'){mountMine();mark('cua-toi','Của tôi')}
  else{mountContest(r.slice(3),sub);mark('','Contest')}
  const m=document.createElement('i');m.dataset.svc=1;m.hidden=true;app.appendChild(m);
  if(sub!=='gui')window.scrollTo({top:0});
}
function mark(key,title){document.querySelectorAll('.nav__menu a:not(.btn)').forEach(a=>a.getAttribute('href')==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));document.title=title+' – GIA SƯ LẬP TRÌNH'}
new MutationObserver(()=>{const r=(location.hash||'').slice(1).split('/')[0];
  if(OURS(r)&&!app.querySelector('[data-svc]'))render();
  openSub();fillMy();
}).observe(app,{childList:true});
render();openSub();fillMy();
})();
