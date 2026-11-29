/* Máy chấm của trung tâm (judge.giasulaptrinh.io.vn) */
(()=>{
const API='https://judge.giasulaptrinh.io.vn';
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const H=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ok=false,probs={},tok=LS.get('gslt_tok'),me=null;
const VN={AC:'Đúng',WA:'Sai kết quả',TLE:'Quá thời gian',MLE:'Quá bộ nhớ',RE:'Lỗi khi chạy',SKIP:'Bỏ qua'};
async function api(path,body){
  const r=await fetch(API+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{})},body:body?JSON.stringify(body):undefined});
  const j=await r.json().catch(()=>({error:'Máy chấm trả lời không hợp lệ'}));
  if(r.status===401){tok=null;LS.set('gslt_tok',null);me=null}
  if(!r.ok){const er=new Error(j.error||('Lỗi '+r.status));er.status=r.status;er.data=j;throw er}
  return j;
}
/* ---------- hộp thoại ---------- */
const dlg=document.createElement('dialog');dlg.className='jdg-dlg';dlg.setAttribute('aria-labelledby','jdg-title');
dlg.innerHTML=`<div class="jdg-head"><h3 id="jdg-title"></h3><span class="jdg-user" id="jdg-user"></span><button class="jdg-x" type="button" aria-label="Đóng">✕</button></div>
<div class="jdg-tabs" role="tablist"><button role="tab" data-t="de">Đề bài</button><button role="tab" data-t="nop">Nộp bài</button><button role="tab" data-t="ls">Bài đã nộp</button></div>
<div class="jdg-body" id="jdg-body"></div>`;
document.body.appendChild(dlg);
const body=dlg.querySelector('#jdg-body');
dlg.querySelector('.jdg-x').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
let cur=null,poll=null,draft={};
dlg.addEventListener('close',()=>{clearTimeout(poll)});
dlg.querySelector('.jdg-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tab(b.dataset.t)});
function setUser(){dlg.querySelector('#jdg-user').innerHTML=me?`👤 ${H(me.name)} · <a href="#" id="jdg-out">Đăng xuất</a>`:''}
dlg.addEventListener('click',async e=>{if(e.target.id==='jdg-out'){e.preventDefault();try{await api('/api/logout',{})}catch(_){}tok=null;LS.set('gslt_tok',null);me=null;setUser();tab('nop')}});
async function ensureMe(){if(!tok)return null;if(me)return me;try{me=await api('/api/me')}catch(e){me=null}setUser();return me}

/* dùng chung cho trang Dịch vụ tạo bài */
window.gslt={api,API,H,
  me:async(force)=>{if(force)me=null;return ensureMe()},
  login:(after)=>{cur=null;dlg.querySelector('#jdg-title').textContent='Tài khoản của bạn';
    dlg.querySelector('.jdg-tabs').hidden=true;if(!dlg.open)dlg.showModal();
    authForm(async()=>{dlg.close();dlg.querySelector('.jdg-tabs').hidden=false;after&&after(await ensureMe())})},
  logout:async()=>{try{await api('/api/logout',{})}catch(_){}tok=null;LS.set('gslt_tok',null);me=null;setUser()},
  probs:()=>probs};
dlg.addEventListener('close',()=>{dlg.querySelector('.jdg-tabs').hidden=false});
window.openJudge=async(code,name,withStatement)=>{
  cur={code,name,withStatement};clearTimeout(poll);
  dlg.querySelector('#jdg-title').textContent=name||code;
  dlg.querySelector('[data-t=de]').hidden=!withStatement;
  if(!dlg.open)dlg.showModal();
  await ensureMe();
  tab(withStatement?'de':'nop');
};
function tab(t){
  clearTimeout(poll);
  dlg.querySelectorAll('.jdg-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));
  ({de:showStatement,nop:showSubmit,ls:showHistory})[t]();
}
async function showStatement(){
  body.innerHTML='<p class="jdg-muted">Đang tải đề…</p>';
  try{const p=await api('/api/problem/'+cur.code);
    body.innerHTML=`<div class="jdg-st wiki">${p.statement||'<p>Đề bài đang được cập nhật.</p>'}</div><div class="jdg-row"><button class="jdg-btn" type="button" id="jdg-go">Làm bài này →</button></div>`;
    body.querySelector('#jdg-go').onclick=()=>tab('nop');
  }catch(e){body.innerHTML=`<p class="jdg-err">${H(e.message)}</p>`}
}
function authForm(done){
  done=done||(()=>tab('nop'));
  const finish=async r=>{tok=r.token;LS.set('gslt_tok',tok);me=null;await ensureMe();
    if(r.gift){body.innerHTML=`<p style="font-size:18px">🎉 Tạo tài khoản thành công! Bạn được tặng <b>${r.gift} lượt tạo đề miễn phí</b>.</p><div class="jdg-row"><button class="jdg-btn" type="button" id="jdg-ok">Tiếp tục</button></div>`;body.querySelector('#jdg-ok').onclick=()=>done()}
    else done()};
  const form=(html,onsub)=>{body.innerHTML=html;const f=body.querySelector('form');
    f.onsubmit=async e=>{e.preventDefault();const err=f.querySelector('.jdg-err');err.textContent='';const btn=f.querySelector('button[type=submit]');btn.disabled=true;
      try{await onsub(f)}catch(x){err.textContent=x.message;btn.disabled=false;if(x.data?.need_code)codeStep(x.data.email,'verify')}};
    return f};
  const v=(f,id)=>f.querySelector('#'+id).value;
  function tabs(m){return `<p>Để nộp bài, lưu điểm và đặt tạo đề, bạn cần <b>tài khoản của trung tâm</b> (miễn phí). Tài khoản mới được <b>tặng 2 lượt tạo đề</b>.</p>
   <div class="jdg-tabs" style="padding:0;margin:8px 0" id="jdg-am"><button data-m="dk" aria-selected="${m==='dk'}" type="button">Tạo tài khoản</button><button data-m="dn" aria-selected="${m==='dn'}" type="button">Đăng nhập</button></div>`}
  const bindTabs=()=>body.querySelector('#jdg-am').onclick=e=>{const b=e.target.closest('button');if(b)(b.dataset.m==='dn'?login:register)()};
  function register(){
    form(tabs('dk')+`<form class="jdg-f" novalidate>
     <label for="jdg-name">Họ và tên</label><input id="jdg-name" autocomplete="name" maxlength="60">
     <label for="jdg-em">Email</label><input id="jdg-em" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="ban@gmail.com">
     <label for="jdg-pw">Mật khẩu</label><input id="jdg-pw" type="password" autocomplete="new-password" minlength="6">
     <p class="jdg-muted" style="margin:4px 0 0">Ít nhất 6 ký tự. Mã xác nhận sẽ được gửi tới email của bạn.</p>
     <div class="jdg-row"><button class="jdg-btn" type="submit">Gửi mã xác nhận</button></div><p class="jdg-err" role="alert"></p></form>`,
     async f=>{const r=await api('/api/register',{name:v(f,'jdg-name'),email:v(f,'jdg-em'),password:v(f,'jdg-pw')});codeStep(r.email,'verify')});
    bindTabs();
  }
  function login(){
    form(tabs('dn')+`<form class="jdg-f" novalidate>
     <label for="jdg-em">Email</label><input id="jdg-em" type="email" autocomplete="email" autocapitalize="none" spellcheck="false">
     <label for="jdg-pw">Mật khẩu</label><input id="jdg-pw" type="password" autocomplete="current-password">
     <div class="jdg-row"><button class="jdg-btn" type="submit">Đăng nhập</button><a href="#" id="jdg-fg">Quên mật khẩu?</a></div><p class="jdg-err" role="alert"></p></form>`,
     async f=>finish(await api('/api/login',{email:v(f,'jdg-em'),password:v(f,'jdg-pw')})));
    bindTabs();body.querySelector('#jdg-fg').onclick=e=>{e.preventDefault();forgot(body.querySelector('#jdg-em').value)};
  }
  function forgot(em){
    form(`<p><b>Quên mật khẩu</b></p><p class="jdg-muted">Nhập email đã đăng ký, trung tâm sẽ gửi mã để đặt mật khẩu mới.</p><form class="jdg-f" novalidate>
     <label for="jdg-em">Email</label><input id="jdg-em" type="email" autocomplete="email" autocapitalize="none" value="${H(em||'')}">
     <div class="jdg-row"><button class="jdg-btn" type="submit">Gửi mã</button><a href="#" id="jdg-back">Quay lại đăng nhập</a></div><p class="jdg-err" role="alert"></p></form>`,
     async f=>{const e=v(f,'jdg-em').trim().toLowerCase();await api('/api/forgot',{email:e});codeStep(e,'reset')});
    body.querySelector('#jdg-back').onclick=e=>{e.preventDefault();login()};
  }
  function codeStep(em,kind){
    form(`<p>Trung tâm đã gửi <b>mã 6 số</b> tới <b>${H(em)}</b>. Mở hộp thư (xem cả mục Spam/Quảng cáo) và nhập mã vào đây. Mã có hiệu lực 15 phút.</p><form class="jdg-f" novalidate>
     <label for="jdg-code">Mã xác nhận</label><input id="jdg-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" style="max-width:200px;font-size:22px;letter-spacing:6px">
     ${kind==='reset'?'<label for="jdg-pw">Mật khẩu mới</label><input id="jdg-pw" type="password" autocomplete="new-password" minlength="6">':''}
     <div class="jdg-row"><button class="jdg-btn" type="submit">${kind==='reset'?'Đặt mật khẩu mới':'Xác nhận'}</button><button class="btn btn--ghost btn--sm" type="button" id="jdg-rs">Gửi lại mã</button></div>
     <p class="jdg-err" role="alert"></p><p class="jdg-muted" id="jdg-rsm"></p></form>`,
     async f=>finish(await api(kind==='reset'?'/api/reset':'/api/verify',{email:em,code:v(f,'jdg-code'),...(kind==='reset'?{password:v(f,'jdg-pw')}:{})})));
    body.querySelector('#jdg-rs').onclick=async()=>{const m=body.querySelector('#jdg-rsm');try{await api('/api/resend',{email:em,kind});m.textContent='Đã gửi mã mới.'}catch(x){m.textContent=x.message}};
    body.querySelector('#jdg-code').focus();
  }
  register();
}
async function showSubmit(){
  if(!await ensureMe())return authForm();
  const saved=draft[cur.code]??LS.get('gslt_code_'+cur.code)??'#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    \n    return 0;\n}\n';
  body.innerHTML=`<label for="jdg-src" style="font-weight:600">Code C++ của bạn</label>
  <textarea id="jdg-src" class="jdg-code" spellcheck="false" autocapitalize="none" autocomplete="off"></textarea>
  <div class="jdg-row"><button class="jdg-btn" type="button" id="jdg-send">Nộp bài</button>
  <label class="btn btn--ghost btn--sm" style="cursor:pointer">Chọn file .cpp<input type="file" accept=".cpp,.cc,.txt" id="jdg-file" hidden></label>
  <span class="jdg-muted">Đọc dữ liệu từ bàn phím (cin), in kết quả ra màn hình (cout). Chấm theo C++17.</span></div>
  <p class="jdg-err" id="jdg-serr" role="alert"></p><div id="jdg-res" aria-live="polite"></div>`;
  const ta=body.querySelector('#jdg-src');ta.value=saved;
  ta.addEventListener('input',()=>{draft[cur.code]=ta.value;LS.set('gslt_code_'+cur.code,ta.value)});
  ta.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();const s=ta.selectionStart;ta.setRangeText('    ',s,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'))}});
  body.querySelector('#jdg-file').onchange=async e=>{const f=e.target.files[0];if(f){ta.value=await f.text();ta.dispatchEvent(new Event('input'))}};
  body.querySelector('#jdg-send').onclick=async()=>{const err=body.querySelector('#jdg-serr');err.textContent='';
    const btn=body.querySelector('#jdg-send');btn.disabled=true;
    try{const r=await api('/api/submit',{problem:cur.code,code:ta.value});watch(r.id,body.querySelector('#jdg-res'))}
    catch(x){err.textContent=x.message}
    setTimeout(()=>{btn.disabled=false},3000)};
}
function renderSub(s){
  const voi=window.VOI?window.VOI.react(s):'';
  if(s.status==='queue'||s.status==='judging')return voi||`<p class="jdg-muted">⏳ ${s.status==='queue'?'Đang chờ chấm…':'Đang chấm…'}</p>`;
  if(s.status==='CE')return voi+`<p class="jdg-score" style="color:#B91C1C">Lỗi biên dịch</p><p>Code chưa dịch được. Đọc thông báo bên dưới để sửa:</p><div class="jdg-log">${H(s.compile_log)}</div>`;
  if(s.status==='error')return voi+`<p class="jdg-err">Máy chấm gặp lỗi khi chấm bài này. Bạn nộp lại sau ít phút nhé.</p>`;
  const st=(s.result?.subtasks||[]).map(x=>{
    const t=x.tests.map(t=>`<span class="jdg-chip ${t.v}" title="${H(VN[t.v]||t.v)}${t.time!=null?` · ${t.time}s · ${t.mem} MB`:''}">${t.v}</span>`).join('');
    const okk=x.got===x.points&&x.points>0;
    return `<div class="jdg-st-row ${x.points===0?'':okk?'ok':'bad'}"><b>${x.id===0?'Test ví dụ':'Subtask '+x.id}</b> ${x.points?`· ${x.got}/${x.points} điểm`:''}${x.desc&&x.id?` <span class="jdg-muted">(${H(x.desc)})</span>`:''}${x.deps_ok===false?' <span class="jdg-muted">· chưa qua subtask trước nên bỏ qua</span>':''}<div class="jdg-chips">${t}</div></div>`}).join('');
  return voi+`<p class="jdg-score" style="color:${s.score===s.max?'#15803D':'#0F172A'}">${s.score}/${s.max} điểm</p>${st}
  <p class="jdg-legend">AC: đúng · WA: sai kết quả · TLE: quá thời gian · MLE: quá bộ nhớ · RE: lỗi khi chạy · SKIP: bỏ qua vì subtask đã sai. Chạm vào ô để xem thời gian chạy.</p>`;
}
function watch(id,el){
  clearTimeout(poll);
  const tick=async()=>{try{const s=await api('/api/sub/'+id);el.innerHTML=renderSub(s);
      if(s.status==='queue'||s.status==='judging')poll=setTimeout(tick,1500);
      else if(s.status==='done'&&me){me.best=me.best||{};me.best[cur.code]=Math.max(me.best[cur.code]||0,s.score)}
    }catch(e){el.innerHTML=`<p class="jdg-err">${H(e.message)}</p>`}};
  tick();
}
async function showHistory(){
  if(!await ensureMe())return authForm();
  body.innerHTML='<p class="jdg-muted">Đang tải…</p>';
  try{const r=await api('/api/subs?problem='+encodeURIComponent(cur.code));
    if(!r.subs.length){body.innerHTML='<p>Bạn chưa nộp bài này lần nào.</p>';return}
    body.innerHTML=`<table class="jdg-hist"><thead><tr><th>#</th><th>Thời gian</th><th>Kết quả</th></tr></thead><tbody>${r.subs.map(s=>`<tr data-id="${s.id}"><td>${s.id}</td><td>${new Date(s.created*1000).toLocaleString('vi-VN')}</td><td>${s.status==='done'?`<b>${s.score}/${s.max}</b>`:s.status==='CE'?'Lỗi biên dịch':'Đang chấm'}</td></tr>`).join('')}</tbody></table><div id="jdg-hd" style="margin-top:16px"></div>`;
    body.querySelector('tbody').onclick=async e=>{const tr=e.target.closest('tr[data-id]');if(!tr)return;
      const s=await api('/api/sub/'+tr.dataset.id);const box=body.querySelector('#jdg-hd');
      box.innerHTML=renderSub(s)+`<details style="margin-top:10px"><summary>Xem code đã nộp</summary><div class="jdg-log">${H(s.code)}</div></details>`;box.scrollIntoView({behavior:'smooth',block:'nearest'})};
  }catch(e){body.innerHTML=`<p class="jdg-err">${H(e.message)}</p>`}
}
/* ---------- gắn nút vào trang đề thi và trang Wiki ---------- */
function enhance(){
  if(!ok)return;
  const h=(location.hash||'').slice(1).split('/')[0];
  // Trang đề thi: mỗi bài có nút "Nộp bài" chấm ngay trên web
  document.querySelectorAll('.dtp__item').forEach(it=>{
    if(it.dataset.jdg)return;it.dataset.jdg=1;
    const L=it.querySelector('.pid')?.textContent.trim().toLowerCase(),code=`${h.replace(/^dt-/,'')}-${L}`;
    if(!probs[code])return;
    it.querySelector('.dtp__go')?.remove();
    const b=document.createElement('button');b.type='button';b.className='jdg-btn';b.textContent='Nộp bài';
    b.onclick=e=>{e.preventDefault();e.stopPropagation();openJudge(code,`${L.toUpperCase()}. ${probs[code].name}`,false)};
    it.querySelector('summary').appendChild(b);
  });
  const dtp=document.querySelector('.dtp');
  if(dtp&&!document.querySelector('.jdg-banner')&&document.querySelector('.dtp__item .jdg-btn')){
    const bn=document.createElement('div');bn.className='jdg-banner';
    bn.innerHTML=`<span style="font-size:26px">✅</span><div><b>Cách 1: Nộp bài ngay trên trang này</b><p>Mở từng bài bên dưới, bấm <b>Nộp bài</b>, dán code C++ là biết điểm từng subtask sau vài giây. Lần đầu chỉ cần tạo tài khoản của trung tâm.</p><p style="margin-top:8px"><b>Cách 2: Thi trên Codeforces</b> như phòng thi thật (cần tài khoản Codeforces và tham gia nhóm, xem hướng dẫn bên dưới).</p></div>`;
    dtp.parentNode.insertBefore(bn,dtp.previousElementSibling||dtp);
  }
  // Trang Wiki: danh sách bài luyện tập mở đề và nộp bài ngay trên web
  const wid=h.replace(/^w-/,'');const pl=document.querySelector('.plist');
  if(pl&&!pl.dataset.jdg){
    const items=[...pl.querySelectorAll('a')];
    const codes=items.map(a=>`${wid}-${a.querySelector('.pid')?.textContent.trim().toLowerCase()}`);
    if(codes.length&&codes.every(c=>probs[c])){
      pl.dataset.jdg=1;
      items.forEach((a,i)=>{a.removeAttribute('target');a.href='#'+h;a.querySelector('.ext')?.replaceWith(Object.assign(document.createElement('span'),{className:'jdg-btn',textContent:'Làm bài'}));
        a.onclick=e=>{e.preventDefault();openJudge(codes[i],a.querySelector('.pname').textContent,true)}});
      const bn=document.createElement('div');bn.className='jdg-banner';
      bn.innerHTML=`<span style="font-size:26px">✅</span><div><b>${document.querySelector('.ctbox')?'Cách 1: ':''}Làm bài ngay trên trang này</b><p>Bấm vào từng bài để đọc đề, nộp code C++ và xem điểm từng subtask. Lần đầu chỉ cần tạo tài khoản của trung tâm.</p>${document.querySelector('.ctbox')?'<p style="margin-top:8px"><b>Cách 2: Làm trên Codeforces</b> (cần tài khoản Codeforces và tham gia nhóm, xem phần bên trên).</p>':''}</div>`;
      pl.parentNode.insertBefore(bn,pl);
    }
  }
}
function hideCF(){
  // Khi đã chấm được trên web thì ẩn phần hướng dẫn vào nhóm Codeforces
  document.querySelectorAll('.ctbox').forEach(x=>x.hidden=true);
  document.querySelectorAll('a[href*="codeforces.com/group"]').forEach(a=>{const box=a.closest('div[style*="f59e0b"]');if(box)box.hidden=true;const row=a.closest('.btn-row');if(row&&row.querySelectorAll('a').length===1)row.hidden=true});
}
const app=document.getElementById('app');
if(app)new MutationObserver(()=>enhance()).observe(app,{childList:true});
/* ---------- Wiki: phần dành cho học viên (nội dung chỉ máy chấm trả cho tài khoản học viên) ---------- */
async function proBlock(){
  const box=document.querySelector('.wk-pro[data-wk]:not([data-st])');if(!box)return;
  box.dataset.st='1';
  const wk=box.dataset.wk,body=box.querySelector('.wk-pro__body'),cta=box.querySelector('.wk-pro__cta'),toc=box.querySelector('.wk-pro__toc'),hp=box.querySelector('.wk-pro__head p');
  const course=box.dataset.course||'#khoa-hoc';
  const locked=(msg)=>{cta.innerHTML=`<a class="btn btn--primary btn--sm" href="${course}">Xem khoá học</a>`+(msg||`<button type="button" class="btn btn--ghost btn--sm" data-act="login">Học viên đăng nhập</button>`);};
  cta.onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;
    if(b.dataset.act==='login')window.gslt.login(()=>{box.removeAttribute('data-st');proBlock()});
    if(b.dataset.act==='logout'){window.gslt.logout().then(()=>{box.removeAttribute('data-st');proBlock()})}};
  let u=null;try{u=await window.gslt.me(true)}catch(_){}
  if(!u){locked();return}
  if(!u.student){
    locked(`<p class="wk-pro__note" style="flex-basis:100%;margin:4px 0 0">Bạn đang đăng nhập bằng <b>${H(u.username)}</b> nhưng tài khoản này chưa được mở quyền học viên. Đã đăng ký khoá học thì nhắn gia sư email tài khoản để được mở nhé. <button type="button" class="wk-link" data-act="logout">Đăng nhập tài khoản khác</button></p>`);return}
  cta.innerHTML='<span class="muted">Đang tải phần học viên…</span>';
  try{
    const r=await api('/api/wiki/'+wk);
    body.innerHTML=r.html;toc.hidden=true;
    hp.innerHTML=`Chào <b>${H(u.name)}</b>, đây là phần nâng cao chỉ dành cho học viên. Thắc mắc chỗ nào thì mang lên buổi học để gia sư chữa nhé.`;
    const han=new Date(u.enrolled_until*1000).toLocaleDateString('vi-VN');
    cta.innerHTML=`<span class="muted">Quyền học viên đến ${han}</span>`;
  }catch(e){cta.innerHTML=`<p class="jdg-err">${H(e.message||'Chưa tải được, thử lại sau ít phút.')}</p>`}
}
if(app)new MutationObserver(()=>proBlock()).observe(app,{childList:true});
proBlock();
fetch(API+'/api/problems').then(r=>r.json()).then(j=>{(j.problems||[]).forEach(p=>probs[p.code]=p);ok=true;enhance()}).catch(()=>{});
})();
