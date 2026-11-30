/* Trang Bài tập (#bai-tap) và Bảng xếp hạng (#xep-hang), nút tài khoản trên thanh điều hướng.
   Dùng window.gslt (judge.js), window.allSets / window.pmeta (index.html). */
(()=>{
const G=window.gslt;if(!G)return;
const {api,H}=G;
const app=document.getElementById('app');if(!app)return;
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const LVN=['','Nhập môn','HSG THCS, vào 10 chuyên','HSG THPT tỉnh','HSG Quốc gia, ICPC'];
const STAR=k=>k?`<span class="stars" title="${LVN[k]}" aria-label="Độ khó ${k}/4: ${LVN[k]}">${'★'.repeat(k)}<span class="off">${'★'.repeat(4-k)}</span></span>`:'<span class="muted">–</span>';
const SRC={cd:'Chuyên đề Wiki',hsg9:'Đề HSG lớp 9',ts10:'Đề tuyển sinh 10',test:'Test trình độ',khac:'Bài khác'};
const PER=50;
let stats=null,statsAt=0,rank=null,rankAt=0,waited=false,picking=false;const picked=[];const PMAX=15,PMIN=2;
const S=Object.assign({q:'',src:'',topic:'',tag:'',st:[],status:'',tags:false,sort:'',dir:1,page:1},LS.get('gslt_bt')||{},{page:1});
const save=()=>{const {q,page,...k}=S;LS.set('gslt_bt',k)};

/* ---------- dữ liệu ---------- */
const short=t=>String(t||'').replace(/\s*\(.*?\)/g,'').replace(/:.*$/,'').trim();
function items(){
  const pr=G.probs(),live=G.ready()&&Object.keys(pr).length>0,seen=new Set(),out=[];
  const add=(code,name,set)=>{if(seen.has(code))return;seen.add(code);if(live&&!pr[code])return;
    const m=window.pmeta?window.pmeta(code):{st:0,tags:[],pts:0};
    out.push({code,name:(pr[code]&&pr[code].name)||name,kind:set?set.kind:'khac',topic:set?short(set.topic):'',href:set?set.href:'',
      st:m.st||0,tags:m.tags||[],pts:m.pts||0,max:(pr[code]&&pr[code].max)||100})};
  (window.allSets?window.allSets():[]).forEach(s=>s.p.forEach(p=>add(p.code,p.n,s)));
  Object.keys(pr).forEach(c=>add(c,pr[c].name,window.setOfCode&&window.setOfCode(c)?Object.assign(window.setOfCode(c),{kind:'khac'}):null));
  return out;
}
const xpOf=(it,b)=>Math.floor(it.pts*Math.min(b||0,it.max)/it.max);
async function loadStats(){if(stats&&Date.now()-statsAt<60000)return stats;try{stats=(await api('/api/stats')).stats||{};statsAt=Date.now()}catch(e){stats=stats||null}return stats}
async function loadRank(){if(rank&&Date.now()-rankAt<60000)return rank;try{rank=(await api('/api/rank')).users||[];rankAt=Date.now()}catch(e){rank=null}return rank}

/* ---------- khung chung ---------- */
function shell(view,inner){
  return`<div class="bt-head"><div><h1>${view==='rank'?'Bảng xếp hạng':'Bài tập'}</h1>
  <p class="lead">${view==='rank'?'Xếp theo điểm tích luỹ: bài càng khó càng nhiều điểm (★ 10 · ★★ 20 · ★★★ 40 · ★★★★ 80). Làm được một phần thì nhận phần điểm tương ứng.':'Toàn bộ bài chấm tự động của trung tâm. Lọc theo chủ đề, độ khó, thuật toán; bấm tiêu đề cột để sắp xếp.'}</p></div>
  <span class="bt-pose" data-pose="${view==='rank'?'trophy':'laptop'}"></span></div>
  <div class="bt-tabs" role="tablist"><a href="#bai-tap" role="tab" ${view==='bai'?'aria-selected="true" class="on"':''}>Danh sách bài</a><a href="#xep-hang" role="tab" ${view==='rank'?'aria-selected="true" class="on"':''}>Bảng xếp hạng</a></div>${inner}`;
}
function poses(box){if(window.VOI&&window.VOI.pose)box.querySelectorAll('[data-pose]').forEach(el=>{if(!el.firstChild)try{el.appendChild(window.VOI.pose(el.dataset.pose,104))}catch(e){}})}

/* ---------- danh sách bài ---------- */
function opts(arr,val,all){return`<option value="">${all}</option>`+arr.map(([v,t])=>`<option value="${H(v)}"${v===val?' selected':''}>${H(t)}</option>`).join('')}
function sidebar(all){
  const topics=[...new Set(all.filter(i=>!S.src||i.kind===S.src).map(i=>i.topic).filter(Boolean))];
  const tags=[...new Set(all.flatMap(i=>i.tags))].sort((a,b)=>a.localeCompare(b,'vi'));
  const kinds=Object.keys(SRC).filter(k=>all.some(i=>i.kind===k));
  return`<aside class="bt-side"><details class="bt-filter" ${matchMedia('(min-width:900px)').matches?'open':''}><summary>Bộ lọc<span data-nf></span></summary><form id="bt-f" autocomplete="off">
  <label for="bt-q">Tìm bài</label><input id="bt-q" type="search" placeholder="Tên hoặc mã bài" value="${H(S.q)}">
  <label for="bt-src">Nguồn</label><select id="bt-src">${opts(kinds.map(k=>[k,SRC[k]]),S.src,'Tất cả nguồn')}</select>
  <label for="bt-topic">Chủ đề / đề thi</label><select id="bt-topic">${opts(topics.map(t=>[t,t]),S.topic,'Tất cả chủ đề')}</select>
  <label for="bt-tag">Thuật toán</label><select id="bt-tag">${opts(tags.map(t=>[t,t]),S.tag,'Mọi thuật toán')}</select>
  <fieldset><legend>Độ khó</legend><div class="bt-stars">${[1,2,3,4].map(k=>`<label><input type="checkbox" name="st" value="${k}"${S.st.includes(k)?' checked':''}>${STAR(k)}</label>`).join('')}</div></fieldset>
  <label for="bt-status">Trạng thái</label><select id="bt-status">${opts([['todo','Chưa làm'],['try','Đang làm dở'],['ac','Đã đúng hết']],S.status,'Tất cả')}</select>
  <label class="bt-chk"><input type="checkbox" id="bt-tags"${S.tags?' checked':''}> Hiện thẻ thuật toán</label>
  <button type="button" class="btn btn--ghost btn--sm" id="bt-clear">Xoá bộ lọc</button></form></details>
  <div class="bt-mine card" data-mine></div></aside>`;
}
function filtered(all,me){
  const q=S.q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
  const nf=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
  return all.filter(i=>{
    if(q&&!nf(i.name+' '+i.code).includes(q))return false;
    if(S.src&&i.kind!==S.src)return false;
    if(S.topic&&i.topic!==S.topic)return false;
    if(S.tag&&!i.tags.includes(S.tag))return false;
    if(S.st.length&&!S.st.includes(i.st))return false;
    if(S.status){const b=me&&me.best?me.best[i.code]:undefined;const st=b==null?'todo':b>=i.max?'ac':'try';if(st!==S.status)return false}
    return true});
}
function sorted(list){
  const st=c=>stats&&stats[c]?stats[c]:{solvers:0,subs:0,ac_subs:0};
  const pct=c=>{const x=st(c);return x.subs?x.ac_subs/x.subs:-1};
  const key={code:i=>i.code,name:i=>i.name,topic:i=>i.topic,st:i=>i.st,pts:i=>i.pts,ac:i=>st(i.code).solvers,pct:i=>pct(i.code)}[S.sort];
  if(!key)return list;
  return list.slice().sort((a,b)=>{const x=key(a),y=key(b);const r=typeof x==='string'?x.localeCompare(y,'vi'):x-y;return (r||a.code.localeCompare(b.code))*S.dir});
}
function th(k,t,cls=''){const on=S.sort===k;return`<th class="${cls}" aria-sort="${on?(S.dir>0?'ascending':'descending'):'none'}"><button type="button" data-sort="${k}">${t}<span class="bt-ar" aria-hidden="true">${on?(S.dir>0?'▲':'▼'):'↕'}</span></button></th>`}
function table(all,me){
  const list=sorted(filtered(all,me)),pages=Math.max(1,Math.ceil(list.length/PER));if(S.page>pages)S.page=pages;
  const rows=list.slice((S.page-1)*PER,S.page*PER);
  const nAc=me&&me.best?all.filter(i=>(me.best[i.code]??-1)>=i.max).length:0;
  const pctTxt=c=>{if(!stats)return'–';const x=stats[c];return x&&x.subs?Math.round(x.ac_subs*100/x.subs)+'%':'–'};
  return`<div class="bt-bar"><p class="bt-count"><b>${list.length}</b> / ${all.length} bài${me?` · bạn đã đúng hết <b>${nAc}</b> bài`:''}${!G.ready()?' · <span class="muted">máy chấm chưa phản hồi, đang hiện danh sách trên trang</span>':''}</p>${picking?'':'<button type="button" class="btn btn--ghost btn--sm" data-pickon>Tạo contest từ kho (miễn phí)</button>'}</div>
  <div class="bt-wrap"><table class="bt-tbl"><thead><tr>${picking?'<th class="bt-c-pick"><span class="sr-only">Chọn</span></th>':''}<th class="bt-c-st"><span class="sr-only">Trạng thái</span></th>${th('code','Mã bài','bt-c-code')}${th('name','Tên bài')}${th('topic','Chủ đề','bt-c-topic')}${th('st','Độ khó')}${th('pts','Điểm','bt-c-num')}${th('ac','Người giải','bt-c-num bt-c-ac')}${th('pct','% AC','bt-c-num bt-c-pct')}</tr></thead>
  <tbody>${rows.length?rows.map(i=>{const b=me&&me.best?me.best[i.code]:undefined,ac=b!=null&&b>=i.max,tr=b!=null&&!ac;
    return`<tr class="${ac?'is-ac':tr?'is-try':''}${picking&&picked.includes(i.code)?' is-pick':''}">${picking?`<td class="bt-c-pick"><input type="checkbox" data-pick="${H(i.code)}" aria-label="Chọn bài ${H(i.name)}"${picked.includes(i.code)?' checked':''}></td>`:''}<td class="bt-c-st">${ac?'<span class="bt-ok" title="Đã đúng hết">✓</span>':tr?`<span class="bt-try" title="Đang ${b}/${i.max} điểm">${b}</span>`:''}</td>
    <td class="bt-c-code"><code>${H(i.code)}</code></td>
    <td><a class="bt-name" href="#lam/${H(i.code)}">${H(i.name)}</a>${S.tags&&i.tags.length?`<div class="bt-tagrow">${i.tags.map(t=>`<button type="button" class="bt-tag" data-tag="${H(t)}">${H(t)}</button>`).join('')}</div>`:''}<div class="bt-sub">${H(i.topic||SRC[i.kind])}</div></td>
    <td class="bt-c-topic">${i.href?`<a href="${H(i.href)}">${H(i.topic)}</a>`:H(i.topic||SRC[i.kind])}</td>
    <td>${STAR(i.st)}</td><td class="bt-c-num">${i.pts?'+'+i.pts:'–'}</td>
    <td class="bt-c-num bt-c-ac">${stats?(stats[i.code]?.solvers||0):'–'}</td><td class="bt-c-num bt-c-pct">${pctTxt(i.code)}</td></tr>`}).join(''):`<tr><td colspan="${picking?9:8}" class="bt-empty">Không có bài nào khớp bộ lọc. <button type="button" class="wk-link" data-clear>Xoá bộ lọc</button></td></tr>`}</tbody></table></div>
  ${pages>1?`<nav class="bt-pages" aria-label="Trang">${Array.from({length:pages},(_,k)=>`<button type="button" data-page="${k+1}"${k+1===S.page?' aria-current="page"':''}>${k+1}</button>`).join('')}</nav>`:''}`;
}
async function mountList(box){
  const me=await G.me(),all=items();
  const qPart=(location.hash||'').split('?')[1];
  if(qPart){const tp=new URLSearchParams(qPart).get('topic');if(tp){const m=all.find(i=>i.href==='#w-'+tp||i.href==='#luyen-'+tp||i.code.startsWith(tp+'-')||i.topic===tp);if(m){S.src='';S.topic=m.topic;S.page=1}}}
  picking=/\/chon$/.test(location.hash);
  box.innerHTML=shell('bai',`<div class="bt-grid"><div class="bt-main" data-tbl>${table(all,me)}</div>${sidebar(all)}</div><div class="bt-pick" data-pickbar hidden></div>`);poses(box);
  const pbar=box.querySelector('[data-pickbar]');
  const drawPick=()=>{pbar.hidden=!picking;if(!picking)return;const n=picked.length;
    pbar.innerHTML=`<div class="bt-pick__in"><div class="bt-pick__t"><b>Tạo contest miễn phí</b><span>Đã chọn <b>${n}</b>/${PMAX} bài${n<PMIN?` · chọn ít nhất ${PMIN} bài`:''}. Bấm ô vuông đầu mỗi dòng để chọn.</span></div>
    <label class="sr-only" for="bt-ctname">Tên contest</label><input id="bt-ctname" maxlength="120" placeholder="Tên contest, ví dụ: Luyện mảng lớp 8A" value="${H(pbar.dataset.nm||'')}">
    <button type="button" class="btn btn--primary btn--sm" data-mkct${n<PMIN?' disabled':''}>Tạo contest</button><button type="button" class="btn btn--ghost btn--sm" data-pickoff>Thoát</button><p class="bt-pick__e" role="alert"></p></div>`;
    pbar.querySelector('#bt-ctname').oninput=e=>pbar.dataset.nm=e.target.value};
  drawPick();
  const nf=()=>{const n=[S.q.trim(),S.src,S.topic,S.tag,S.status].filter(Boolean).length+(S.st.length?1:0);const e=box.querySelector('[data-nf]');if(e)e.textContent=n?` · ${n} đang bật`:''};
  const redraw=()=>{save();nf();box.querySelector('[data-tbl]').innerHTML=table(all,me);drawPick()};
  mine(box,all,me);nf();
  const f=box.querySelector('#bt-f');
  f.addEventListener('input',e=>{const t=e.target;
    if(t.id==='bt-q')S.q=t.value;else if(t.id==='bt-src'){S.src=t.value;S.topic='';const sel=f.querySelector('#bt-topic');const tp=[...new Set(all.filter(i=>!S.src||i.kind===S.src).map(i=>i.topic).filter(Boolean))];sel.innerHTML=opts(tp.map(x=>[x,x]),'','Tất cả chủ đề')}
    else if(t.id==='bt-topic')S.topic=t.value;else if(t.id==='bt-tag')S.tag=t.value;else if(t.id==='bt-status')S.status=t.value;
    else if(t.name==='st')S.st=[...f.querySelectorAll('[name=st]:checked')].map(x=>+x.value);else if(t.id==='bt-tags')S.tags=t.checked;
    S.page=1;redraw()});
  f.addEventListener('submit',e=>e.preventDefault());
  const clear=()=>{Object.assign(S,{q:'',src:'',topic:'',tag:'',st:[],status:'',page:1});mountList(box)};
  box.querySelector('#bt-clear').onclick=clear;
  box.addEventListener('change',e=>{const c=e.target.closest('[data-pick]');if(!c)return;const k=picked.indexOf(c.dataset.pick);
    if(c.checked&&k<0){if(picked.length>=PMAX){c.checked=false;return}picked.push(c.dataset.pick)}else if(!c.checked&&k>=0)picked.splice(k,1);
    c.closest('tr').classList.toggle('is-pick',c.checked);drawPick()});
  box.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
    if('pickon' in t.dataset){picking=true;history.replaceState(null,'','#bai-tap/chon');redraw();return}
    if('pickoff' in t.dataset){picking=false;picked.length=0;history.replaceState(null,'','#bai-tap');redraw();return}
    if('mkct' in t.dataset){const er=pbar.querySelector('.bt-pick__e'),nm=pbar.querySelector('#bt-ctname').value.trim();er.textContent='';
      if(!nm){er.textContent='Bạn đặt tên cho contest nhé.';pbar.querySelector('#bt-ctname').focus();return}
      const go=async()=>{t.disabled=true;try{const r=await api('/api/contest/create',{title:nm,problems:picked});picked.length=0;picking=false;pbar.dataset.nm='';location.hash='#ct-'+r.id}catch(x){er.textContent=x.status===404?'Máy chấm chưa cập nhật tính năng này.':x.message;t.disabled=false}};
      if(!await G.me())G.login(()=>go());else go();return}
    if(t.dataset.sort){const k=t.dataset.sort;if(S.sort===k)S.dir=-S.dir;else{S.sort=k;S.dir=(k==='ac'||k==='pct'||k==='pts')?-1:1}redraw();box.querySelector(`[data-sort="${k}"]`)?.focus()}
    else if(t.dataset.page){S.page=+t.dataset.page;redraw();box.querySelector('.bt-head').scrollIntoView()}
    else if(t.dataset.tag){S.tag=t.dataset.tag;const s=f.querySelector('#bt-tag');s.value=S.tag;S.page=1;redraw()}
    else if('clear' in t.dataset)clear()});
  if(!stats){await loadStats();if(stats&&box.isConnected)redraw()}
}
function mine(box,all,me){
  const el=box.querySelector('[data-mine]');if(!el)return;
  if(!me){el.innerHTML=`<b>Lưu điểm và lên bảng xếp hạng</b><p class="muted">Đăng nhập để thấy bài nào đã đúng (xanh), bài nào làm dở (đỏ) và cộng điểm tích luỹ.</p><button type="button" class="btn btn--primary btn--sm" data-login>Đăng nhập / Tạo tài khoản</button>`;
    el.querySelector('[data-login]').onclick=()=>G.login(()=>route());return}
  let xp=0,ac=0,tr=0;all.forEach(i=>{const b=me.best?.[i.code];if(b==null)return;xp+=xpOf(i,b);b>=i.max?ac++:tr++});
  el.innerHTML=`<span class="muted">${H(me.name)}</span><div class="bt-mine__xp">${xp}<small> điểm tích luỹ</small></div><div class="bt-mine__row"><span><b>${ac}</b> đã đúng</span><span><b>${tr}</b> làm dở</span></div><a href="#xep-hang">Xem bảng xếp hạng →</a>`;
}

/* ---------- bảng xếp hạng ---------- */
async function mountRank(box){
  const [me,us]=await Promise.all([G.me(),loadRank()]);const all=items(),by={};all.forEach(i=>by[i.code]=i);
  if(us==null){box.innerHTML=shell('rank',`<p class="muted">Bảng xếp hạng đang được bật trên máy chấm, bạn quay lại sau ít phút nhé.</p>`);poses(box);return}
  const rows=us.map(u=>{let xp=0,ac=0,tr=0;Object.entries(u.best).forEach(([c,b])=>{const i=by[c];if(!i)return;tr++;xp+=xpOf(i,b);if(b>=i.max)ac++});return{id:u.id,name:u.name,me:u.me,xp,ac,tr}})
    .filter(r=>r.tr).sort((a,b)=>b.xp-a.xp||b.ac-a.ac||a.name.localeCompare(b.name,'vi'));
  let rk=0;rows.forEach((r,k)=>{if(!k||r.xp!==rows[k-1].xp||r.ac!==rows[k-1].ac)rk=k+1;r.rk=rk});
  const top=rows.slice(0,100),mine=rows.find(r=>r.me);if(mine&&!top.includes(mine))top.push(mine);
  const medal=r=>r.rk<=3?`<span class="bt-medal m${r.rk}" aria-label="Hạng ${r.rk}">${r.rk}</span>`:r.rk;
  box.innerHTML=shell('rank',`${!me?`<div class="bt-note"><span>Đăng nhập và làm bài để có tên trên bảng.</span><button type="button" class="btn btn--primary btn--sm" data-login>Đăng nhập / Tạo tài khoản</button></div>`:mine?`<div class="bt-note"><span>Bạn đang hạng <b>${mine.rk}</b> / ${rows.length} với <b>${mine.xp}</b> điểm.</span><a class="btn btn--ghost btn--sm" href="#bai-tap">Làm thêm bài</a></div>`:`<div class="bt-note"><span>Bạn chưa có điểm. Làm đúng một subtask là có tên trên bảng.</span><a class="btn btn--primary btn--sm" href="#bai-tap">Chọn bài để làm</a></div>`}
  ${rows.length?`<div class="bt-wrap"><table class="bt-tbl bt-rank"><thead><tr><th class="bt-c-num">Hạng</th><th>Học viên</th><th class="bt-c-num">Điểm tích luỹ</th><th class="bt-c-num">Đã đúng hết</th><th class="bt-c-num bt-c-pct">Đã thử</th></tr></thead><tbody>
  ${top.map(r=>`<tr class="${r.me?'is-me':''}"><td class="bt-c-num">${medal(r)}</td><td>${r.id?`<a class="bt-name" href="#u-${r.id}">${H(r.name)}</a>`:`<b>${H(r.name)}</b>`}${r.me?' <span class="bt-you">bạn</span>':''}</td><td class="bt-c-num"><b>${r.xp}</b></td><td class="bt-c-num">${r.ac}</td><td class="bt-c-num bt-c-pct">${r.tr}</td></tr>`).join('')}</tbody></table></div>
  <p class="muted bt-foot">Cập nhật mỗi phút. Bảng chỉ hiện họ tên bạn khai khi tạo tài khoản, không hiện email.</p>`:'<p class="muted">Chưa có ai có điểm. Hãy là người đầu tiên!</p>'}`);
  poses(box);
  box.querySelector('[data-login]')?.addEventListener('click',()=>G.login(()=>{rank=null;route()}));
}

/* ---------- trang cá nhân: #ho-so (của mình), #u-<id> (người khác) ---------- */
const fmtD=t=>t?new Date(t*1000).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'}):'';
const fmtT=t=>new Date(t*1000).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'});
function rankOf(us,all,id){if(!us)return null;const by={};all.forEach(i=>by[i.code]=i);
  const rs=us.map(u=>{let xp=0,ac=0;Object.entries(u.best).forEach(([c,b])=>{const i=by[c];if(!i)return;xp+=xpOf(i,b);if(b>=i.max)ac++});return{id:u.id,xp,ac}}).sort((a,b)=>b.xp-a.xp||b.ac-a.ac);
  const k=rs.findIndex(r=>r.id===id);if(k<0)return{n:rs.length};let rk=k;while(rk>0&&rs[rk-1].xp===rs[k].xp&&rs[rk-1].ac===rs[k].ac)rk--;return{rk:rk+1,n:rs.length}}
/* ---------- lỗi hay gặp (từ các lần nộp) ---------- */
const EV=[['WA','Sai kết quả'],['TLE','Quá thời gian'],['RE','Lỗi khi chạy'],['MLE','Quá bộ nhớ'],['CE','Lỗi biên dịch']];
const CEK={undecl:'dùng biến, hàm chưa khai báo hoặc thiếu <code>#include</code>',syntax:'thiếu dấu <code>;</code>, thiếu hoặc thừa ngoặc',types:'dùng sai kiểu dữ liệu (ví dụ cộng xâu với số)',redef:'khai báo trùng tên hai lần',main:'thiếu hàm <code>main</code>'};
function errTips(e){const v=e.verdicts,g=e.signals,t=[];
  if(v.TLE){let x=`Kiểm tra độ phức tạp trước khi code: với <code>n</code> tới 10⁵ thường cần O(n log n) trở xuống, O(n²) sẽ quá thời gian.`;
    if(g.slow_partial)x+=` Có <b>${g.slow_partial}</b> lần bạn đã ăn subtask nhỏ nhưng quá thời gian ở subtask lớn: cần một thuật toán nhanh hơn chứ không phải sửa lỗi nhỏ. Xem lại bài Độ phức tạp trong Wiki.`;
    if(g.slow_io)x+=` <b>${g.slow_io}</b> lần dùng <code>cin</code> mà chưa thêm <code>ios::sync_with_stdio(false); cin.tie(nullptr);</code> ở đầu <code>main</code>, dữ liệu lớn sẽ đọc rất chậm.`;
    t.push([v.TLE,'TLE','Quá thời gian',x])}
  if(v.WA){let x=`Tự thử các test biên trước khi nộp: <code>n = 1</code>, mọi số bằng nhau, số âm, giá trị lớn nhất. Tổng hoặc tích có thể vượt 2³¹ thì dùng <code>long long</code>.`;
    if(g.wa_partial)x+=` Có <b>${g.wa_partial}</b> lần đúng subtask nhỏ nhưng sai subtask lớn: hay gặp nhất là tràn số <code>int</code> hoặc mảng khai báo thiếu phần tử.`;
    t.push([v.WA,'WA','Sai kết quả',x])}
  if(v.RE)t.push([v.RE,'RE','Lỗi khi chạy','Thường do truy cập mảng ngoài phạm vi (chỉ số âm hoặc vượt kích thước), chia cho 0, hoặc đệ quy quá sâu. Khai báo mảng dư vài phần tử và kiểm tra lại điều kiện vòng lặp.']);
  if(v.MLE)t.push([v.MLE,'MLE','Quá bộ nhớ','Mảng khai báo quá lớn (ví dụ <code>int a[100000000]</code> đã tốn 400 MB) hoặc <code>vector</code> được thêm phần tử không giới hạn. Tính bộ nhớ: mỗi <code>int</code> 4 byte, mỗi <code>long long</code> 8 byte.']);
  if(v.CE){const ks=Object.entries(e.ce||{}).filter(([,n])=>n).sort((a,b)=>b[1]-a[1]);
    t.push([v.CE,'CE','Lỗi biên dịch',(ks.length?'Hay gặp: '+ks.map(([k,n])=>`${CEK[k]} (${n} lần)`).join('; ')+'. ':'')+'Biên dịch thử trên máy trước khi nộp và đọc dòng <code>error</code> đầu tiên trong thông báo.'])}
  t.sort((a,b)=>b[0]-a[0]);
  if(g.first_test)t.push([0,'','Sai ngay test đầu tiên',`<b>${g.first_test}</b> lần nộp sai ngay từ test đầu tiên. Chạy thử các ví dụ trong đề trên máy trước khi nộp sẽ tiết kiệm nhiều lượt.`]);
  return t.slice(0,4)}
function errBlock(e,mine,by){
  const h=`<h2>Lỗi hay gặp</h2>`;
  if(e===null)return '';
  if(!e||!e.total)return `<section class="card pf-sec pf-err-sec">${h}<p class="muted">${mine?'Bạn chưa có lần nộp nào đã chấm xong. Nộp bài để xem thống kê lỗi và gợi ý sửa.':'Chưa có lần nộp nào ở các bài công khai.'}</p></section>`;
  const v=e.verdicts,fail=EV.reduce((s,[k])=>s+(v[k]||0),0),mx=Math.max(1,...EV.map(([k])=>v[k]||0));
  const bars=EV.filter(([k])=>v[k]).map(([k,n])=>`<div class="pf-ebar"><span class="pf-ebar__l">${G.vBadge?G.vBadge(k):k} ${H(n)}</span><span class="pf-bar__t"><i class="${k}" style="width:${Math.round(v[k]*100/mx)}%"></i></span><span class="pf-bar__n">${v[k]}<small> · ${Math.round(v[k]*100/e.total)}%</small></span></div>`).join('');
  const tips=mine?errTips(e):[];
  const hard=(e.hard||[]).filter(x=>by[x.code]);
  return `<section class="card pf-sec pf-err-sec">${h}
    <p class="muted">${e.total} lần nộp${mine?'':' ở bài công khai'} · <b style="color:#15803D">${v.AC||0}</b> lần đúng hết · <b style="color:#B91C1C">${fail}</b> lần chưa đúng. Mỗi lần nộp tính theo lỗi của test đầu tiên bị sai.</p>
    <div class="pf-egrid"><div>${fail?bars:'<p>Chưa có lần nộp nào bị lỗi. Rất tốt!</p>'}</div>
    ${hard.length?`<div><h3>${mine?'Bài bạn sai nhiều lần nhất':'Bài sai nhiều lần nhất'}</h3><ul class="pf-hard">${hard.map(x=>`<li><a href="#lam/${H(x.code)}">${H(by[x.code].name)}</a><span>${G.vBadge?G.vBadge(x.main):x.main}</span><span class="muted">${x.fails} lần sai${x.ac?' · đã qua':''}</span></li>`).join('')}</ul></div>`:''}</div>
    ${tips.length?`<h3>Gợi ý cho bạn</h3><ul class="pf-tips">${tips.map(([n,k,l,x])=>`<li><b>${H(l)}${n?` (${n} lần)`:''}.</b> ${x}</li>`).join('')}</ul>`:''}
  </section>`}
async function mountProfile(box){
  const h=location.hash.slice(1).split('/')[0],uid=/^u-\d+$/.test(h)?+h.slice(2):null;
  const me=await G.me();let u;
  if(uid==null||(me&&me.id===uid)){
    if(!me){box.innerHTML=`<div class="bt-head"><div><h1>Trang cá nhân</h1><p class="lead">Đăng nhập để xem điểm tích luỹ, hạng, tiến độ từng chủ đề và các lần nộp bài của bạn.</p></div><span class="bt-pose" data-pose="wave"></span></div><p><button type="button" class="btn btn--primary" data-login>Đăng nhập / Tạo tài khoản</button></p>`;poses(box);
      box.querySelector('[data-login]').onclick=()=>G.login(()=>route());return}
    u={id:me.id,name:me.name,joined:me.joined,best:me.best||{},me:true,username:me.username,credits:me.credits}}
  else{try{u=await api('/api/user/'+uid)}catch(e){box.innerHTML=`<h1>Trang cá nhân</h1><p class="muted">${e.status===404?'Không tìm thấy người dùng này.':'Máy chấm đang cập nhật, bạn quay lại sau ít phút nhé.'}</p>`;return}}
  const all=items(),by={};all.forEach(i=>by[i.code]=i);
  const [us,subs,errs]=await Promise.all([loadRank(),u.me?api('/api/subs').then(r=>r.subs||[]).catch(()=>[]):Promise.resolve([]),u.errors!==undefined?Promise.resolve(u.errors):api('/api/user/'+u.id).then(r=>r.errors||null).catch(()=>null)]);
  let xp=0;const acL=[],trL=[];Object.entries(u.best).forEach(([c,b])=>{const i=by[c];if(!i)return;xp+=xpOf(i,b);(b>=i.max?acL:trL).push(i)});
  const rk=rankOf(us,all,u.id);
  const ws=String(u.name||'?').trim().split(/\s+/),ini=(ws[ws.length-1]||'?')[0].toUpperCase();
  const byStar=[1,2,3,4].map(k=>{const t=all.filter(i=>i.st===k);return{k,t:t.length,a:t.filter(i=>(u.best[i.code]??-1)>=i.max).length}}).filter(x=>x.t);
  const groups={};all.forEach(i=>{const key=i.topic||SRC[i.kind];(groups[key]=groups[key]||{name:key,href:i.href,kind:i.kind,list:[]}).list.push(i)});
  const gl=Object.values(groups);
  const chip=i=>{const b=u.best[i.code],ac=b!=null&&b>=i.max;return`<a class="pf-chip ${b==null?'':ac?'ok':'bad'}" href="#lam/${H(i.code)}" title="${H(i.name)}${b!=null?' · '+b+'/'+i.max:''}">${H(i.name)}</a>`};
  box.innerHTML=`<div class="pf-top card">
    <div class="pf-av" aria-hidden="true">${H(ini)}</div>
    <div class="pf-id"><h1>${H(u.name)}</h1><p class="muted">${u.me?H(u.username)+' · ':''}${u.joined?'Tham gia từ '+fmtD(u.joined):''}</p>
      ${u.me?`<div class="pf-actions"><button type="button" class="btn btn--ghost btn--sm" data-edit>Đổi tên hiển thị</button><a class="btn btn--ghost btn--sm" href="#cua-toi">Lượt tạo bài &amp; contest</a><button type="button" class="btn btn--ghost btn--sm" data-pfout>Đăng xuất</button></div>
      <form class="pf-edit" hidden><label for="pf-name">Tên hiển thị trên bảng xếp hạng</label><div><input id="pf-name" maxlength="60" value="${H(u.name)}"><button class="btn btn--primary btn--sm" type="submit">Lưu</button><button class="btn btn--ghost btn--sm" type="button" data-cancel>Huỷ</button></div><p class="pf-err" role="alert"></p><p class="muted" style="font-size:13px;margin:0">Có thể dùng biệt danh nếu không muốn hiện họ tên thật.</p></form>`:''}
    </div>
    <dl class="pf-stats"><div><dt>Điểm tích luỹ</dt><dd>${xp}</dd></div><div><dt>Hạng</dt><dd>${rk&&rk.rk?rk.rk+'<small>/'+rk.n+'</small>':'–'}</dd></div><div><dt>Đã đúng hết</dt><dd class="g">${acL.length}</dd></div><div><dt>Đang làm dở</dt><dd class="r">${trL.length}</dd></div></dl>
  </div>
  <div class="pf-grid">
   <section class="card pf-sec"><h2>Theo độ khó</h2>${byStar.map(x=>`<div class="pf-bar"><span class="pf-bar__l">${STAR(x.k)}</span><span class="pf-bar__t"><i style="width:${Math.round(x.a*100/x.t)}%"></i></span><span class="pf-bar__n">${x.a}/${x.t}</span></div>`).join('')}
    <p class="muted" style="font-size:14px;margin:8px 0 0">Mỗi bài đúng hết: ★ 10 · ★★ 20 · ★★★ 40 · ★★★★ 80 điểm.</p></section>
   <section class="card pf-sec"><h2>${u.me?'Lần nộp gần đây':'Bài đã đúng hết'}</h2>${u.me?(subs.length?`<ul class="pf-subs">${subs.slice(0,8).map(s=>{const i=by[s.problem],v=G.verdict?G.verdict(s):null;return`<li><a href="#lam/${H(s.problem)}">${H(i?i.name:s.problem)}</a><span>${v&&G.vBadge?G.vBadge(v):'<span class="muted">đang chấm</span>'}</span><span class="pf-sc">${s.status==='done'?s.score+'/'+s.max:''}</span><span class="muted">${fmtT(s.created)}</span></li>`}).join('')}</ul>`:'<p class="muted">Chưa nộp bài nào. <a href="#bai-tap">Chọn bài để làm →</a></p>'):(acL.length?`<div class="pf-chips">${acL.map(chip).join('')}</div>`:'<p class="muted">Chưa có bài nào.</p>')}</section>
  </div>
  ${errBlock(errs,u.me,by)}
  <section class="pf-topics"><h2>Tiến độ theo chủ đề và đề thi</h2><p class="muted">Xanh: đúng hết · Đỏ: làm dở · Xám: chưa làm. Bấm vào bài để làm.</p>
   <div class="pf-tgrid">${gl.map(g=>{const a=g.list.filter(i=>(u.best[i.code]??-1)>=i.max).length;return`<div class="card pf-t${a===g.list.length?' done':''}"><div class="pf-t__h">${g.href?`<a href="${H(g.href)}">${H(g.name)}</a>`:`<b>${H(g.name)}</b>`}<span>${a}/${g.list.length}</span></div><div class="pf-chips">${g.list.map(chip).join('')}</div></div>`}).join('')}</div></section>`;
  document.title=(u.me?'Trang cá nhân':u.name)+' – GIA SƯ LẬP TRÌNH';
  if(!u.me)return;
  const ed=box.querySelector('.pf-edit');
  box.querySelector('[data-edit]').onclick=()=>{ed.hidden=false;ed.querySelector('input').focus()};
  ed.querySelector('[data-cancel]').onclick=()=>{ed.hidden=true};
  box.querySelector("[data-pfout]").onclick=async()=>{await G.logout();route()};
  ed.onsubmit=async e=>{e.preventDefault();const n=ed.querySelector('input').value.trim(),er=ed.querySelector('.pf-err');er.textContent='';
    try{const r=await api('/api/profile',{name:n});G.setName&&G.setName(r.name);rank=null;route()}catch(x){er.textContent=x.status===404?'Máy chấm chưa cập nhật tính năng này, thầy chạy lại file cập nhật nhé.':x.message}};
}

/* ---------- định tuyến ---------- */
const OURS=r=>r==='bai-tap'||r==='xep-hang'||r==='ho-so'||/^u-\d+$/.test(r);
let busy=false;
async function route(){
  const box=document.getElementById('bt');if(!box||busy)return;
  if(!G.ready()&&!waited){waited=true;setTimeout(()=>{if(document.getElementById('bt')===box)route()},5000)}
  busy=true;box.dataset.m=1;
  try{if(box.dataset.view==='profile'){await mountProfile(box)}else if(box.dataset.view==='rank'){document.title='Bảng xếp hạng – GIA SƯ LẬP TRÌNH';await mountRank(box)}else{document.title='Bài tập – GIA SƯ LẬP TRÌNH';await mountList(box)}}
  finally{busy=false}
}
new MutationObserver(()=>{const b=document.getElementById('bt');if(b&&!b.dataset.m)route()}).observe(app,{childList:true});
let last='';
document.addEventListener('gslt:data',e=>{navAcc(e.detail.me);const b=document.getElementById('bt');const k=(e.detail.ok?1:0)+':'+(e.detail.me?e.detail.me.username+Object.keys(e.detail.me.best||{}).length+JSON.stringify(e.detail.me.best):'');if(b&&k!==last&&!busy){last=k;route()}else last=k});

/* ---------- nút tài khoản trên thanh điều hướng (tách khỏi "Đăng ký học") ---------- */
const accMenu=document.createElement('div');accMenu.className='nav__accmenu';accMenu.hidden=true;accMenu.id='nav-accmenu';
document.querySelector('.nav__inner')?.appendChild(accMenu);
const wide=()=>matchMedia('(min-width:1181px)').matches;
function navAcc(me){
  const a=document.getElementById('nav-acc');if(!a)return;
  if(me){const n=String(me.name||'').trim()||me.username,ws=n.split(/\s+/),ini=(ws[ws.length-1]||'?')[0].toUpperCase(),xp=G.xp?G.xp():0;
    a.innerHTML=`<span class="nav__av" aria-hidden="true">${H(ini)}</span><span class="nav__nm">${H(ws.length>2?ws.slice(-2).join(' '):n)}</span><span class="nav__car" aria-hidden="true">▾</span>`;
    a.dataset.in=1;a.setAttribute('aria-label','Tài khoản: '+n);a.setAttribute('aria-haspopup','menu');a.setAttribute('aria-expanded','false');a.title=n;
    accMenu.innerHTML=`<div class="nav__acchd"><b>${H(n)}</b><span>${H(me.username)}</span></div>
    <div class="nav__accxp"><span>Điểm tích luỹ</span><b>${xp}</b></div>
    <a href="#ho-so" role="menuitem">Trang cá nhân</a><a href="#bai-tap" role="menuitem">Bài tập</a><a href="#xep-hang" role="menuitem">Bảng xếp hạng</a><a href="#cua-toi" role="menuitem">Lượt tạo bài, bài riêng, contest</a>
    <button type="button" role="menuitem" data-accout>Đăng xuất</button>`}
  else{a.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>Đăng nhập</span>';
    delete a.dataset.in;a.removeAttribute('aria-haspopup');a.removeAttribute('aria-expanded');a.setAttribute('aria-label','Đăng nhập hoặc tạo tài khoản làm bài');a.title='Đăng nhập hoặc tạo tài khoản làm bài (miễn phí)';closeAcc()}
}
function closeAcc(){accMenu.hidden=true;document.getElementById('nav-acc')?.setAttribute('aria-expanded','false')}
function openAcc(a){const r=a.getBoundingClientRect(),q=accMenu.parentNode.getBoundingClientRect();accMenu.style.top=(r.bottom-q.top+8)+'px';accMenu.style.right=Math.max(0,q.right-r.right)+'px';accMenu.hidden=false;a.setAttribute('aria-expanded','true');accMenu.querySelector('a')?.focus()}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-acc]');
  if(a){e.preventDefault();if(!a.dataset.in){G.login(()=>{const r=location.hash.slice(1).split('/')[0];if(OURS(r))route()});return}
    if(!wide()){location.hash='#ho-so';return}accMenu.hidden?openAcc(a):closeAcc();return}
  if(e.target.closest('[data-accout]')){closeAcc();G.logout();return}
  if(!accMenu.hidden&&(!e.target.closest('#nav-accmenu')||e.target.closest('a')))closeAcc()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!accMenu.hidden){closeAcc();document.getElementById('nav-acc')?.focus()}});
addEventListener('hashchange',closeAcc);
{const a=document.getElementById('nav-acc'),btn=a&&a.parentNode.querySelector('.btn');if(a&&btn)btn.before(a)}
navAcc(null);
/* nhóm Học tập & Khám phá: bấm để mở/đóng (máy tính), Esc hoặc bấm ra ngoài để đóng */
{const gs=[...document.querySelectorAll('.nav__grp')];
 const set=(g,o)=>{g.classList.toggle('is-open',o);g.querySelector('.nav__gbtn')?.setAttribute('aria-expanded',o)};
 const closeAll=except=>gs.forEach(g=>{if(g!==except)set(g,false)});
 gs.forEach(g=>{const gb=g.querySelector('.nav__gbtn');
  if(gb)gb.addEventListener('click',()=>{if(wide()){const nxt=!g.classList.contains('is-open');closeAll(g);set(g,nxt)}})});
 document.addEventListener('click',e=>{if(!e.target.closest('.nav__grp')||e.target.closest('.nav__sub a'))closeAll()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const op=gs.find(g=>g.classList.contains('is-open'));if(op){set(op,false);op.querySelector('.nav__gbtn')?.focus()}}});
 addEventListener('hashchange',()=>closeAll())}
G.me().then(navAcc);
route();
})();
