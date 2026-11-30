(() => {
  'use strict';

  const STORE_KEY = 'gslt_game_v1';
  const TOPIC_NAMES = {
    'nhap-mon': 'Nhập môn C++', 'vong-lap': 'Vòng lặp', 'mang': 'Mảng 1 chiều',
    'mang-2-chieu': 'Mảng 2 chiều', 'xau': 'Xâu ký tự', 'ham': 'Hàm & đệ quy',
    'tien-to': 'Tổng tiền tố', 'hai-con-tro': 'Hai con trỏ', 'nhi-phan': 'Tìm kiếm nhị phân',
    'quay-lui': 'Quay lui', 'stl': 'STL (vector, set, map)', 'so-hoc': 'Số học',
    'qhd': 'Quy hoạch động', 'bitmask': 'Bitmask', 'modulo': 'Chia dư & luỹ thừa',
    'sap-xep': 'Sắp xếp', 'ngan-xep': 'Ngăn xếp', 'do-thi': 'Đồ thị (BFS/DFS)',
    'dsu': 'DSU', 'cay-phan-doan': 'Cây phân đoạn', 'topo': 'Sắp xếp Topo'
  };

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s && typeof s === 'object') {
          return {
            stars: s.stars || {},
            best: s.best || {},
            streak: s.streak || { last: '', count: 0 },
            wrong: Array.isArray(s.wrong) ? s.wrong : []
          };
        }
      }
    } catch {}
    return { stars: {}, best: {}, streak: { last: '', count: 0 }, wrong: [] };
  }

  function saveState(st) {
    try {
      const t = todayStr();
      if (st.streak.last !== t) {
        const y = new Date();
        y.setDate(y.getDate() - 1);
        const yStr = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
        st.streak.count = (st.streak.last === yStr) ? (st.streak.count || 0) + 1 : 1;
        st.streak.last = t;
      }
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
    } catch {}
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function voiSvg(expr, size) {
    if (typeof window.VOI === 'function') return window.VOI(expr, null, size);
    if (window.VOI && typeof window.VOI.el === 'function') return window.VOI.el(expr, size).outerHTML;
    return '';
  }

  function hlCpp(code) {
    return esc(code)
      .replace(/(\/\/[^\n]*)/g, '<span class="gm-cm">$1</span>')
      .replace(/(&quot;[^&]*&quot;|'[^']*')/g, '<span class="gm-str">$1</span>')
      .replace(/\b(int|long|bool|void|char|string|vector|set|map|stack|queue|priority_queue|auto|if|else|for|while|do|break|continue|return|cout|cin|sort|unique|max|min|swap|lower_bound|upper_bound|next_permutation|greater|true|false)\b/g, '<span class="gm-kw">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="gm-num">$1</span>');
  }

  function setHash(path) {
    try {
      const target = '#' + path;
      if (location.hash !== target) history.replaceState(null, '', target);
    } catch {}
  }

  function mount(root) {
    if (!root || root.dataset.m) return;
    root.dataset.m = '1';
    const DATA = window.GAME_DATA || { 'doan-output': [], 'xep-code': [], 'robot-voi': [] };
    let st = loadState();
    let lvFilter = 'all'; // 'all' | 'basic' | 'comp'
    let doanTimer = null;
    let robotTimer = null;

    function clearTimers() {
      if (doanTimer) { clearInterval(doanTimer); doanTimer = null; }
      if (robotTimer) { clearInterval(robotTimer); robotTimer = null; }
    }

    function totalStars() {
      return Object.values(st.stars).reduce((a, b) => a + (Number(b) || 0), 0);
    }

    function maxStarsFor(list) {
      return list.length * 3;
    }

    function earnedStarsFor(list) {
      return list.reduce((a, x) => a + (Number(st.stars[x.id]) || 0), 0);
    }

    function clearedCount(list) {
      return list.filter(x => (st.stars[x.id] || 0) > 0).length;
    }

    function playerName() {
      try {
        if (window.gslt && window.gslt.cur) return window.gslt.cur.name || window.gslt.cur.username || '';
      } catch {}
      return '';
    }

    function filterByLv(list) {
      if (lvFilter === 'basic') return list.filter(x => x.lv <= 2);
      if (lvFilter === 'comp') return list.filter(x => x.lv >= 3);
      return list;
    }

    function headerHtml(title) {
      const pn = playerName();
      return `<div class="gm-top">
        <div>
          <h1 class="gm-title">${esc(title)}</h1>
          ${pn ? `<div style="font-size:13px;color:#0369A1;font-weight:700;margin-top:2px">Người chơi: ${esc(pn)}</div>` : ''}
        </div>
        <div class="gm-stats">
          <span class="gm-pill gm-pill--star">★ ${totalStars()} sao</span>
          <span class="gm-pill">🔥 Chuỗi ${st.streak.count || 0} ngày</span>
        </div>
      </div>`;
    }

    function renderLobby() {
      clearTimers();
      setHash('tro-choi');
      const xc = DATA['xep-code'] || [];
      const rv = DATA['robot-voi'] || [];
      const doanDone = clearedCount(DATA['doan-output'] || []);
      root.innerHTML = `<div class="gm-wrap">
        ${headerHtml('Trò chơi học lập trình')}
        <div class="gm-filters" role="group" aria-label="Chọn mức độ">
          <button type="button" class="gm-btn gm-btn--sm ${lvFilter === 'all' ? 'is-on' : ''}" data-lv="all">Tất cả mức</button>
          <button type="button" class="gm-btn gm-btn--sm ${lvFilter === 'basic' ? 'is-on' : ''}" data-lv="basic">Cơ bản (C++ nhập môn)</button>
          <button type="button" class="gm-btn gm-btn--sm ${lvFilter === 'comp' ? 'is-on' : ''}" data-lv="comp">Thi đấu (thuật toán)</button>
        </div>
        <div class="gm-grid3">
          <section class="gm-card">
            <div class="gm-card__head">${voiSvg('nghi', 64)}<div><h2>Đoán kết quả</h2><div class="gm-prog">Đã đúng ${doanDone}/${(DATA['doan-output'] || []).length} câu</div></div></div>
            <p>Đọc nhanh đoạn code C++ ngắn, chọn output đúng và xem bảng chạy từng dòng.</p>
            <button type="button" class="gm-btn gm-btn--pri" data-go="doan-output">Chơi ngay</button>
          </section>
          <section class="gm-card">
            <div class="gm-card__head">${voiSvg('vui', 64)}<div><h2>Xếp dòng code</h2><div class="gm-prog">Màn ${Math.min(xc.length, clearedCount(xc) + 1)}/${xc.length} · ★ ${earnedStarsFor(xc)}/${maxStarsFor(xc)}</div></div></div>
            <p>Kéo thả hoặc dùng phím mũi tên sắp xếp các dòng code bị xáo trộn thành chương trình đúng.</p>
            <button type="button" class="gm-btn gm-btn--pri" data-go="xep-code">Chơi ngay</button>
          </section>
          <section class="gm-card">
            <div class="gm-card__head">${voiSvg('mung', 64)}<div><h2>Robot Bé VOI</h2><div class="gm-prog">Màn ${Math.min(rv.length, clearedCount(rv) + 1)}/${rv.length} · ★ ${earnedStarsFor(rv)}/${maxStarsFor(rv)}</div></div></div>
            <p>Ghép khối Tiến, Quay, Lặp và Hàm F() để đưa Bé VOI tới chuối và xem code C++ tương ứng.</p>
            <button type="button" class="gm-btn gm-btn--pri" data-go="robot-voi">Chơi ngay</button>
          </section>
        </div>
      </div>`;

      root.querySelectorAll('[data-lv]').forEach(b => {
        b.onclick = () => { lvFilter = b.dataset.lv; renderLobby(); };
      });
      root.querySelectorAll('[data-go]').forEach(b => {
        b.onclick = () => {
          const g = b.dataset.go;
          if (g === 'doan-output') startDoan('learn');
          else if (g === 'xep-code') renderXep(Math.min(xc.length, clearedCount(xc) + 1));
          else if (g === 'robot-voi') renderRobot(Math.min(rv.length, clearedCount(rv) + 1));
        };
      });
    }

    // ==================== A. ĐOÁN KẾT QUẢ ====================
    function startDoan(mode) {
      clearTimers();
      setHash('tro-choi/doan-output/1');
      let pool = filterByLv(DATA['doan-output'] || []);
      if (mode === 'wrong') {
        const wset = new Set(st.wrong || []);
        pool = (DATA['doan-output'] || []).filter(q => wset.has(q.id));
        if (!pool.length) pool = filterByLv(DATA['doan-output'] || []);
      }
      const qs = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
      let idx = 0, score = 0, streak = 0, answered = false, showTrace = false, timeLeft = 20;
      const wrongTags = {};

      function renderQ() {
        clearTimers();
        if (idx >= qs.length) return renderEnd();
        const q = qs[idx];
        answered = false;
        showTrace = false;
        timeLeft = 20;

        // Shuffle options deterministically per render
        const opts = q.a.map((txt, i) => ({ txt, isOk: i === q.ok })).sort(() => Math.random() - 0.5);

        root.innerHTML = `<div class="gm-wrap">
          <div class="gm-head">
            <button type="button" class="gm-btn gm-btn--sm" id="gm-back">← Sảnh</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="gm-btn gm-btn--sm ${mode === 'learn' ? 'is-on' : ''}" data-m="learn">Chế độ Học</button>
              <button type="button" class="gm-btn gm-btn--sm ${mode === 'rush' ? 'is-on' : ''}" data-m="rush">Thử thách (20s)</button>
              ${(st.wrong && st.wrong.length) ? `<button type="button" class="gm-btn gm-btn--sm ${mode === 'wrong' ? 'is-on' : ''}" data-m="wrong">Ôn câu sai (${st.wrong.length})</button>` : ''}
            </div>
          </div>
          <div class="gm-box">
            <div class="gm-stats" style="justify-content:space-between">
              <span>Câu ${idx + 1}/${qs.length} · Chủ đề: <b>${esc(TOPIC_NAMES[q.tag] || q.tag)}</b></span>
              <span>Điểm: <b>${score}</b> · Chuỗi: <b>${streak}</b></span>
            </div>
            ${mode === 'rush' ? `<div class="gm-timer"><i id="gm-tbar" style="width:100%"></i></div><div id="gm-tnum" style="font-size:13px;font-weight:700;color:#0369A1">Còn 20 giây</div>` : ''}
            <pre class="gm-code">${hlCpp(q.code)}</pre>
            <div class="gm-opts">
              ${opts.map((o, i) => `<button type="button" class="gm-btn gm-opt" data-oi="${i}">${esc(o.txt)}</button>`).join('')}
            </div>
            <div id="gm-res"></div>
          </div>
        </div>`;

        root.querySelector('#gm-back').onclick = renderLobby;
        root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => startDoan(b.dataset.m));

        function finishQ(pickedIdx) {
          if (answered) return;
          answered = true;
          clearTimers();
          const okIdx = opts.findIndex(o => o.isOk);
          const isRight = pickedIdx === okIdx;
          if (isRight) {
            streak++;
            const pts = mode === 'rush' ? Math.round((10 + timeLeft) * (streak >= 3 ? 1.5 : 1)) : 10;
            score += pts;
            st.stars[q.id] = Math.max(st.stars[q.id] || 0, mode === 'rush' ? 3 : 2);
            st.wrong = (st.wrong || []).filter(id => id !== q.id);
          } else {
            streak = 0;
            wrongTags[q.tag] = (wrongTags[q.tag] || 0) + 1;
            if (!(st.wrong || []).includes(q.id)) st.wrong = [...(st.wrong || []), q.id];
          }
          saveState(st);

          root.querySelectorAll('.gm-opt').forEach((btn, i) => {
            btn.disabled = true;
            if (i === okIdx) btn.classList.add('is-ok');
            else if (i === pickedIdx) btn.classList.add('is-bad');
          });

          const resEl = root.querySelector('#gm-res');
          const hasTrace = Array.isArray(q.trace) && q.trace.length > 0;
          resEl.innerHTML = `<div class="gm-fb ${isRight ? 'gm-fb--ok' : 'gm-fb--bad'}">
            ${voiSvg(isRight ? 'mung' : 'roi', 64)}
            <div>
              <strong>${isRight ? 'Chính xác!' : (pickedIdx === -1 ? 'Hết giờ!' : 'Chưa đúng rồi!')}</strong>
              <div style="margin-top:4px">${esc(q.why)}</div>
            </div>
          </div>
          <div class="gm-ctrls">
            ${hasTrace ? `<button type="button" class="gm-btn gm-btn--sm" id="gm-tr-btn">Xem chạy từng dòng</button>` : ''}
            <button type="button" class="gm-btn gm-btn--pri" id="gm-next">${idx + 1 < qs.length ? 'Câu tiếp →' : 'Xem kết quả'}</button>
          </div>
          <div id="gm-tr-box"></div>`;

          if (hasTrace) {
            root.querySelector('#gm-tr-btn').onclick = () => {
              showTrace = !showTrace;
              const box = root.querySelector('#gm-tr-box');
              if (!showTrace) { box.innerHTML = ''; return; }
              const [hdr, ...rows] = q.trace;
              box.innerHTML = `<div style="overflow-x:auto"><table class="gm-trace"><thead><tr>${hdr.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
            };
          }
          root.querySelector('#gm-next').onclick = () => { idx++; renderQ(); };
          root.querySelector('#gm-next').focus();
        }

        root.querySelectorAll('.gm-opt').forEach((b, i) => {
          b.onclick = () => finishQ(i);
        });

        if (mode === 'rush') {
          doanTimer = setInterval(() => {
            timeLeft--;
            const bar = root.querySelector('#gm-tbar');
            const num = root.querySelector('#gm-tnum');
            if (bar) bar.style.width = Math.max(0, timeLeft * 5) + '%';
            if (num) num.textContent = 'Còn ' + Math.max(0, timeLeft) + ' giây';
            if (timeLeft <= 0) finishQ(-1);
          }, 1000);
        }
      }

      function renderEnd() {
        const bk = 'doan-' + mode;
        st.best[bk] = Math.max(st.best[bk] || 0, score);
        saveState(st);
        const weak = Object.entries(wrongTags).sort((a, b) => b[1] - a[1])[0];
        const weakTag = weak ? weak[0] : (qs[0] ? qs[0].tag : 'vong-lap');
        const earn = score >= qs.length * 10 ? 3 : (score >= qs.length * 6 ? 2 : 1);
        root.innerHTML = `<div class="gm-wrap">
          <div class="gm-box" style="text-align:center">
            <div style="display:flex;justify-content:center;margin-bottom:10px">${voiSvg(earn >= 2 ? 'mung' : 'vui', 110)}</div>
            <h2 style="margin:0 0 6px">Hoàn thành lượt chơi!</h2>
            <p style="font-size:18px;margin:0 0 12px">Điểm: <b>${score}</b> · Thành tích: <b>${'★'.repeat(earn)}${'☆'.repeat(3 - earn)}</b></p>
            <div class="gm-ctrls" style="justify-content:center">
              <button type="button" class="gm-btn gm-btn--pri" id="gm-again">Chơi lại</button>
              <a class="gm-btn gm-btn--acc" href="#wiki/${esc(weakTag)}">Ôn bài Wiki ${esc(TOPIC_NAMES[weakTag] || weakTag)}</a>
              <button type="button" class="gm-btn" id="gm-home">Về sảnh</button>
            </div>
          </div>
        </div>`;
        root.querySelector('#gm-again').onclick = () => startDoan(mode);
        root.querySelector('#gm-home').onclick = renderLobby;
      }

      renderQ();
    }

    // ==================== B. XẾP DÒNG CODE ====================
    function renderXep(lvNum) {
      clearTimers();
      const list = DATA['xep-code'] || [];
      if (!list.length) return renderLobby();
      const maxUnlocked = Math.min(list.length, clearedCount(list) + 1);
      const curIdx = Math.max(0, Math.min(list.length - 1, (lvNum || 1) - 1));
      setHash('tro-choi/xep-code/' + (curIdx + 1));
      const item = list[curIdx];

      // Build shuffled pool (correct lines + bay)
      let work = [];
      let trash = [];
      const allLines = [
        ...item.lines.map((t, i) => ({ uid: 'c' + i, txt: t.trim(), indent: (t.match(/^\s*/)[0].length >= 4 ? 1 : 0) })),
        ...(item.bay || []).map((t, i) => ({ uid: 'b' + i, txt: t.trim(), indent: 0 }))
      ].sort(() => Math.random() - 0.5);
      work = allLines;

      let selUid = null;
      let attempts = 0;
      let checkRes = null; // array of booleans for work

      function draw() {
        const unlocked = Math.min(list.length, clearedCount(list) + 1);
        root.innerHTML = `<div class="gm-wrap">
          <div class="gm-head">
            <button type="button" class="gm-btn gm-btn--sm" id="gm-back">← Sảnh</button>
            <div style="font-weight:800;font-size:18px">Xếp dòng code · Màn ${curIdx + 1}/${list.length}</div>
            <span class="gm-pill gm-pill--star">★ ${st.stars[item.id] || 0}/3</span>
          </div>
          <div class="gm-lvstrip">
            ${list.map((lv, i) => {
              const s = st.stars[lv.id] || 0;
              const dis = (i + 1) > unlocked;
              return `<button type="button" class="gm-lvchip ${i === curIdx ? 'is-cur' : (s ? 'is-done' : '')}" data-gox="${i + 1}" ${dis ? 'disabled' : ''}>${i + 1}${s ? '★' : ''}</button>`;
            }).join('')}
          </div>
          <div class="gm-box">
            <div style="font-weight:700;font-size:17px;margin-bottom:10px">${esc(item.de)}</div>
            <div class="gm-parsons">
              <div>
                <div style="font-size:14px;font-weight:700;color:#334155;margin-bottom:6px">Thứ tự chương trình (kéo thả hoặc chọn rồi bấm ↑ / ↓):</div>
                <div class="gm-zone" id="gm-work">
                  ${work.map((ln, i) => {
                    const cls = checkRes ? (checkRes[i] ? 'is-ok' : 'is-bad') : '';
                    const pad = '    '.repeat(ln.indent);
                    return `<div class="gm-line ${selUid === ln.uid ? 'is-sel' : ''} ${cls}" draggable="true" tabindex="0" data-uid="${ln.uid}" data-idx="${i}">
                      <span class="gm-line__txt">${esc(pad + ln.txt)}</span>
                      <button type="button" class="gm-btn gm-btn--sm" data-rm="${ln.uid}" aria-label="Bỏ dòng này sang kho bẫy" title="Bỏ dòng này">✕</button>
                    </div>`;
                  }).join('')}
                </div>
                <div class="gm-ctrls">
                  <button type="button" class="gm-btn gm-btn--sm" id="gm-up" ${selUid ? '' : 'disabled'}>↑ Lên</button>
                  <button type="button" class="gm-btn gm-btn--sm" id="gm-dn" ${selUid ? '' : 'disabled'}>↓ Xuống</button>
                  <button type="button" class="gm-btn gm-btn--sm" id="gm-out" ${selUid ? '' : 'disabled'}>⇤ Giảm lề</button>
                  <button type="button" class="gm-btn gm-btn--sm" id="gm-in" ${selUid ? '' : 'disabled'}>⇥ Thụt lề</button>
                  <button type="button" class="gm-btn gm-btn--pri" id="gm-chk">Kiểm tra</button>
                </div>
              </div>
              <div>
                <div style="font-size:14px;font-weight:700;color:#334155;margin-bottom:6px">Kho dòng đã loại (dòng bẫy):</div>
                <div class="gm-zone" id="gm-trash">
                  ${trash.length ? trash.map(ln => `<div class="gm-line" data-add="${ln.uid}" tabindex="0"><span class="gm-line__txt">${esc(ln.txt)}</span><span>+ Thêm</span></div>`).join('') : '<div style="color:#64748B;font-size:14px;padding:12px">Bấm ✕ ở dòng nghi là bẫy để bỏ vào đây.</div>'}
                </div>
              </div>
            </div>
            <div id="gm-xfb"></div>
          </div>
        </div>`;

        root.querySelector('#gm-back').onclick = renderLobby;
        root.querySelectorAll('[data-gox]').forEach(b => b.onclick = () => renderXep(Number(b.dataset.gox)));

        root.querySelectorAll('#gm-work .gm-line').forEach(el => {
          el.onclick = (e) => {
            if (e.target.closest('[data-rm]')) return;
            selUid = el.dataset.uid;
            draw();
          };
          el.onkeydown = (e) => {
            if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
            else if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
          };
          el.ondragstart = (e) => { e.dataTransfer.setData('text/plain', el.dataset.idx); };
          el.ondragover = (e) => e.preventDefault();
          el.ondrop = (e) => {
            e.preventDefault();
            const from = Number(e.dataTransfer.getData('text/plain'));
            const to = Number(el.dataset.idx);
            if (!Number.isNaN(from) && from !== to) {
              const [mv] = work.splice(from, 1);
              work.splice(to, 0, mv);
              checkRes = null;
              draw();
            }
          };
        });

        root.querySelectorAll('[data-rm]').forEach(b => {
          b.onclick = (e) => {
            e.stopPropagation();
            const uid = b.dataset.rm;
            const i = work.findIndex(x => x.uid === uid);
            if (i >= 0) {
              trash.push(work.splice(i, 1)[0]);
              if (selUid === uid) selUid = null;
              checkRes = null;
              draw();
            }
          };
        });

        root.querySelectorAll('[data-add]').forEach(el => {
          el.onclick = () => {
            const uid = el.dataset.add;
            const i = trash.findIndex(x => x.uid === uid);
            if (i >= 0) {
              work.push(trash.splice(i, 1)[0]);
              checkRes = null;
              draw();
            }
          };
        });

        function moveSel(dir) {
          const i = work.findIndex(x => x.uid === selUid);
          if (i < 0) return;
          const j = i + dir;
          if (j < 0 || j >= work.length) return;
          [work[i], work[j]] = [work[j], work[i]];
          checkRes = null;
          draw();
        }

        root.querySelector('#gm-up').onclick = () => moveSel(-1);
        root.querySelector('#gm-dn').onclick = () => moveSel(1);
        root.querySelector('#gm-in').onclick = () => {
          const x = work.find(l => l.uid === selUid);
          if (x && x.indent < 2) { x.indent++; draw(); }
        };
        root.querySelector('#gm-out').onclick = () => {
          const x = work.find(l => l.uid === selUid);
          if (x && x.indent > 0) { x.indent--; draw(); }
        };

        root.querySelector('#gm-chk').onclick = () => {
          attempts++;
          const expected = item.lines.map(s => s.trim());
          checkRes = work.map((ln, i) => i < expected.length && ln.txt === expected[i]);
          const allOk = work.length === expected.length && checkRes.every(Boolean);
          draw();
          const fb = root.querySelector('#gm-xfb');
          if (allOk) {
            const earn = attempts === 1 ? 3 : (attempts === 2 ? 2 : 1);
            st.stars[item.id] = Math.max(st.stars[item.id] || 0, earn);
            saveState(st);
            fb.innerHTML = `<div class="gm-fb gm-fb--ok">
              ${voiSvg('mung', 64)}
              <div><strong>Hoàn hảo! Đạt ${'★'.repeat(earn)}</strong><div>Bạn đã xếp đúng chương trình sau ${attempts} lần kiểm tra.</div></div>
            </div>
            <div class="gm-ctrls">
              ${curIdx + 1 < list.length ? `<button type="button" class="gm-btn gm-btn--pri" id="gm-xnext">Màn tiếp →</button>` : ''}
              <a class="gm-btn gm-btn--acc" href="#wiki/${esc(item.tag)}">Ôn bài Wiki ${esc(TOPIC_NAMES[item.tag] || item.tag)}</a>
            </div>`;
            const nx = root.querySelector('#gm-xnext');
            if (nx) nx.onclick = () => renderXep(curIdx + 2);
          } else {
            fb.innerHTML = `<div class="gm-fb gm-fb--bad">
              ${voiSvg('roi', 64)}
              <div><strong>Chưa đúng hết!</strong><div>Dòng xanh là đúng vị trí, dòng đỏ là sai hoặc dư (nhớ bỏ dòng bẫy sang kho).</div></div>
            </div>`;
          }
        };
      }
      draw();
    }

    // ==================== C. ROBOT BÉ VOI ====================
    function renderRobot(lvNum) {
      clearTimers();
      const list = DATA['robot-voi'] || [];
      if (!list.length) return renderLobby();
      const curIdx = Math.max(0, Math.min(list.length - 1, (lvNum || 1) - 1));
      setHash('tro-choi/robot-voi/' + (curIdx + 1));
      const lv = list[curIdx];

      let mainProg = []; // [{type:'fwd'|'left'|'right'|'callF'|'loop', n:3, body:[...]}]
      let fnProg = [];   // used when lv.canF
      let targetTarget = 'main'; // 'main' | 'fn' | {loopArr}
      let activeLoop = null;
      let speedMs = 420;
      let bot = { x: lv.start[0], y: lv.start[1], d: lv.start[2], expr: 'vui' };
      let msg = lv.goi;
      let msgOk = null; // null | true | false
      let running = false;

      const DIRS = { N: [0, -1, '↑'], E: [1, 0, '→'], S: [0, 1, '↓'], W: [-1, 0, '←'] };
      const LEFT = { N: 'W', W: 'S', S: 'E', E: 'N' };
      const RIGHT = { N: 'E', E: 'S', S: 'W', W: 'N' };

      function countBlocks(arr) {
        return arr.reduce((s, b) => s + 1 + (b.type === 'loop' ? countBlocks(b.body) : 0), 0);
      }

      function toCpp(arr, indent) {
        const pad = '  '.repeat(indent);
        return arr.map(b => {
          if (b.type === 'fwd') return pad + 'tien();';
          if (b.type === 'left') return pad + 'quay_trai();';
          if (b.type === 'right') return pad + 'quay_phai();';
          if (b.type === 'callF') return pad + 'F();';
          if (b.type === 'loop') {
            const inner = toCpp(b.body, indent + 1);
            return `${pad}for (int i = 0; i < ${b.n}; i++) {\n${inner || pad + '  // trống'}\n${pad}}`;
          }
          return '';
        }).join('\n');
      }

      function buildCppPreview() {
        let code = '';
        if (lv.canF) {
          code += `void F() {\n${toCpp(fnProg, 1) || '  // trống'}\n}\n`;
        }
        code += `int main() {\n${toCpp(mainProg, 1) || '  // thêm lệnh ở trên'}\n}`;
        return code;
      }

      function flattenSteps(arr, depth) {
        if (depth > 8) return [];
        const out = [];
        for (const b of arr) {
          if (b.type === 'loop') {
            for (let k = 0; k < b.n; k++) out.push(...flattenSteps(b.body, depth + 1));
          } else if (b.type === 'callF') {
            out.push(...flattenSteps(fnProg, depth + 1));
          } else {
            out.push(b.type);
          }
        }
        return out;
      }

      function wallSet() {
        return new Set((lv.wall || []).map(p => p[0] + ',' + p[1]));
      }

      function draw() {
        const unlocked = Math.min(list.length, clearedCount(list) + 1);
        const ws = wallSet();
        const used = countBlocks(mainProg) + (lv.canF ? countBlocks(fnProg) : 0);

        function renderList(arr, listName) {
          if (!arr.length) return `<div style="color:#64748B;font-size:14px">Chưa có lệnh nào — bấm nút phía trên để thêm.</div>`;
          return arr.map((b, i) => {
            if (b.type === 'loop') {
              const isTgt = activeLoop === b;
              return `<div class="gm-blk gm-blk--loop">
                <div class="gm-blk__top">
                  <span>🔁 Lặp <select data-ln="${listName}:${i}" style="font:inherit;padding:4px 8px;border-radius:8px">${[2,3,4,5,6].map(v => `<option value="${v}" ${b.n === v ? 'selected' : ''}>${v}</option>`).join('')}</select> lần</span>
                  <div style="display:flex;gap:6px">
                    <button type="button" class="gm-btn gm-btn--sm ${isTgt ? 'is-on' : ''}" data-sel-loop="${listName}:${i}">${isTgt ? 'Đang thêm vào đây' : '+ Thêm vào vòng'}</button>
                    <button type="button" class="gm-btn gm-btn--sm" data-del="${listName}:${i}" aria-label="Xoá">✕</button>
                  </div>
                </div>
                <div class="gm-blk__sub">${renderList(b.body, listName + ':' + i)}</div>
              </div>`;
            }
            const lbl = b.type === 'fwd' ? '⬆ Tiến' : (b.type === 'left' ? '↺ Quay trái' : (b.type === 'right' ? '↻ Quay phải' : '⚡ Gọi F()'));
            return `<div class="gm-blk"><span>${lbl}</span><button type="button" class="gm-btn gm-btn--sm" data-del="${listName}:${i}" aria-label="Xoá">✕</button></div>`;
          }).join('');
        }

        let cells = '';
        for (let y = 0; y < lv.h; y++) {
          for (let x = 0; x < lv.w; x++) {
            const isW = ws.has(x + ',' + y);
            const isG = lv.goal[0] === x && lv.goal[1] === y;
            const isB = bot.x === x && bot.y === y;
            let inner = '';
            if (isB) inner = `${voiSvg(bot.expr, 38)}<span class="gm-dir">${DIRS[bot.d][2]}</span>`;
            else if (isG) inner = '🍌';
            else if (isW) inner = '🧱';
            cells += `<div class="gm-cell ${isW ? 'gm-cell--wall' : ''} ${isG ? 'gm-cell--goal' : ''}">${inner}</div>`;
          }
        }

        root.innerHTML = `<div class="gm-wrap">
          <div class="gm-head">
            <button type="button" class="gm-btn gm-btn--sm" id="gm-back">← Sảnh</button>
            <div style="font-weight:800;font-size:18px">Robot Bé VOI · Màn ${curIdx + 1}/${list.length}</div>
            <span class="gm-pill gm-pill--star">Đã dùng: ${used} khối (tối ưu ≤ ${lv.toiUu})</span>
          </div>
          <div class="gm-lvstrip">
            ${list.map((r, i) => {
              const s = st.stars[r.id] || 0;
              const dis = (i + 1) > unlocked;
              return `<button type="button" class="gm-lvchip ${i === curIdx ? 'is-cur' : (s ? 'is-done' : '')}" data-gor="${i + 1}" ${dis ? 'disabled' : ''}>${i + 1}${s ? '★' : ''}</button>`;
            }).join('')}
          </div>
          <div class="gm-box">
            <div class="gm-robot-lay">
              <div>
                <div class="gm-board" style="grid-template-columns:repeat(${lv.w},1fr)">${cells}</div>
                <div class="gm-fb ${msgOk === true ? 'gm-fb--ok' : (msgOk === false ? 'gm-fb--bad' : '')}" style="margin-top:12px">
                  ${voiSvg(bot.expr, 54)}
                  <div><strong>${msgOk === true ? 'Tới đích!' : (msgOk === false ? 'Đụng tường!' : 'Gợi ý:')}</strong><div>${esc(msg)}</div></div>
                </div>
                <div class="gm-ctrls">
                  <button type="button" class="gm-btn gm-btn--pri" id="gm-run" ${running ? 'disabled' : ''}>▶ Chạy</button>
                  <button type="button" class="gm-btn" id="gm-stop" ${running ? '' : 'disabled'}>⏹ Dừng</button>
                  <button type="button" class="gm-btn" id="gm-reset">↺ Đặt lại</button>
                  <button type="button" class="gm-btn gm-btn--sm" id="gm-spd">${speedMs > 250 ? 'Tốc độ: Chậm' : 'Tốc độ: Nhanh'}</button>
                </div>
              </div>
              <div>
                <div class="gm-palette">
                  <button type="button" class="gm-btn gm-btn--sm" data-addb="fwd">+ Tiến</button>
                  <button type="button" class="gm-btn gm-btn--sm" data-addb="left">+ Quay trái</button>
                  <button type="button" class="gm-btn gm-btn--sm" data-addb="right">+ Quay phải</button>
                  <button type="button" class="gm-btn gm-btn--sm" data-addb="loop">+ Lặp n lần</button>
                  ${lv.canF ? `<button type="button" class="gm-btn gm-btn--sm" data-addb="callF">+ Gọi F()</button>` : ''}
                </div>
                ${lv.canF ? `<div style="display:flex;gap:8px;margin-bottom:8px">
                  <button type="button" class="gm-btn gm-btn--sm ${targetTarget === 'main' && !activeLoop ? 'is-on' : ''}" id="gm-tgt-main">Chương trình chính</button>
                  <button type="button" class="gm-btn gm-btn--sm ${targetTarget === 'fn' && !activeLoop ? 'is-on' : ''}" id="gm-tgt-fn">Định nghĩa F()</button>
                </div>` : ''}
                <div class="gm-progbox">
                  <strong>Chương trình chính:</strong>
                  ${renderList(mainProg, 'main')}
                  ${lv.canF ? `<strong style="margin-top:8px">Hàm F():</strong>${renderList(fnProg, 'fn')}` : ''}
                </div>
                <pre class="gm-code" style="margin-top:12px">${hlCpp(buildCppPreview())}</pre>
                ${msgOk === true && curIdx + 1 < list.length ? `<div class="gm-ctrls"><button type="button" class="gm-btn gm-btn--pri" id="gm-rnext">Màn tiếp →</button><a class="gm-btn gm-btn--acc" href="#wiki/${esc(lv.tag)}">Ôn bài Wiki ${esc(TOPIC_NAMES[lv.tag] || lv.tag)}</a></div>` : ''}
              </div>
            </div>
          </div>
        </div>`;

        root.querySelector('#gm-back').onclick = renderLobby;
        root.querySelectorAll('[data-gor]').forEach(b => b.onclick = () => renderRobot(Number(b.dataset.gor)));
        if (root.querySelector('#gm-tgt-main')) root.querySelector('#gm-tgt-main').onclick = () => { targetTarget = 'main'; activeLoop = null; draw(); };
        if (root.querySelector('#gm-tgt-fn')) root.querySelector('#gm-tgt-fn').onclick = () => { targetTarget = 'fn'; activeLoop = null; draw(); };
        if (root.querySelector('#gm-rnext')) root.querySelector('#gm-rnext').onclick = () => renderRobot(curIdx + 2);

        function resolveArr(path) {
          const parts = path.split(':');
          let arr = parts[0] === 'fn' ? fnProg : mainProg;
          for (let k = 1; k < parts.length; k++) arr = arr[Number(parts[k])].body;
          return arr;
        }

        root.querySelectorAll('[data-addb]').forEach(b => {
          b.onclick = () => {
            if (running) return;
            const tp = b.dataset.addb;
            const dest = activeLoop ? activeLoop.body : (targetTarget === 'fn' ? fnProg : mainProg);
            if (tp === 'loop') {
              const obj = { type: 'loop', n: 3, body: [] };
              dest.push(obj);
              activeLoop = obj;
            } else {
              dest.push({ type: tp });
            }
            draw();
          };
        });

        root.querySelectorAll('[data-sel-loop]').forEach(b => {
          b.onclick = () => {
            const parts = b.dataset.selLoop.split(':');
            const idx = Number(parts.pop());
            const arr = resolveArr(parts.join(':'));
            activeLoop = (activeLoop === arr[idx]) ? null : arr[idx];
            draw();
          };
        });

        root.querySelectorAll('[data-del]').forEach(b => {
          b.onclick = () => {
            if (running) return;
            const parts = b.dataset.del.split(':');
            const idx = Number(parts.pop());
            const arr = resolveArr(parts.join(':'));
            if (arr[idx] === activeLoop) activeLoop = null;
            arr.splice(idx, 1);
            draw();
          };
        });

        root.querySelectorAll('[data-ln]').forEach(sel => {
          sel.onchange = () => {
            const parts = sel.dataset.ln.split(':');
            const idx = Number(parts.pop());
            const arr = resolveArr(parts.join(':'));
            arr[idx].n = Number(sel.value);
            draw();
          };
        });

        root.querySelector('#gm-spd').onclick = () => { speedMs = speedMs > 250 ? 170 : 420; draw(); };
        root.querySelector('#gm-stop').onclick = () => { clearTimers(); running = false; draw(); };
        root.querySelector('#gm-reset').onclick = () => {
          clearTimers(); running = false;
          bot = { x: lv.start[0], y: lv.start[1], d: lv.start[2], expr: 'vui' };
          msg = lv.goi; msgOk = null; draw();
        };

        root.querySelector('#gm-run').onclick = () => {
          clearTimers();
          bot = { x: lv.start[0], y: lv.start[1], d: lv.start[2], expr: 'nghi' };
          msg = 'Đang chạy...'; msgOk = null;
          const steps = flattenSteps(mainProg, 0).slice(0, 200);
          if (!steps.length) { msg = 'Hãy thêm ít nhất 1 khối lệnh!'; msgOk = false; bot.expr = 'roi'; draw(); return; }
          running = true;
          let si = 0;
          draw();
          robotTimer = setInterval(() => {
            if (si >= steps.length) {
              clearTimers(); running = false;
              if (bot.x === lv.goal[0] && bot.y === lv.goal[1]) {
                bot.expr = 'mung'; msgOk = true;
                const earn = used <= lv.toiUu ? 3 : (used <= lv.toiUu + 2 ? 2 : 1);
                msg = `Tuyệt vời! Đạt ${'★'.repeat(earn)} (${used} khối).`;
                st.stars[lv.id] = Math.max(st.stars[lv.id] || 0, earn);
                saveState(st);
              } else {
                bot.expr = 'roi'; msgOk = false; msg = 'Chạy hết lệnh nhưng chưa tới chuối!';
              }
              draw(); return;
            }
            const op = steps[si++];
            if (op === 'left') bot.d = LEFT[bot.d];
            else if (op === 'right') bot.d = RIGHT[bot.d];
            else if (op === 'fwd') {
              const nx = bot.x + DIRS[bot.d][0], ny = bot.y + DIRS[bot.d][1];
              if (nx < 0 || nx >= lv.w || ny < 0 || ny >= lv.h || ws.has(nx + ',' + ny)) {
                clearTimers(); running = false; bot.expr = 'roi'; msgOk = false;
                msg = 'Bé VOI đụng tường hoặc ra ngoài lưới rồi!';
                draw(); return;
              }
              bot.x = nx; bot.y = ny;
              if (bot.x === lv.goal[0] && bot.y === lv.goal[1]) {
                clearTimers(); running = false; bot.expr = 'mung'; msgOk = true;
                const earn = used <= lv.toiUu ? 3 : (used <= lv.toiUu + 2 ? 2 : 1);
                msg = `Tuyệt vời! Đạt ${'★'.repeat(earn)} (${used} khối).`;
                st.stars[lv.id] = Math.max(st.stars[lv.id] || 0, earn);
                saveState(st);
                draw(); return;
              }
            }
            draw();
          }, speedMs);
        };
      }
      draw();
    }

    // Route helper
    function routeFromHash() {
      if (!document.body.contains(root)) return;
      const h = (location.hash || '').slice(1).split('/');
      if (h[0] === 'tro-choi' && h[1] === 'doan-output') startDoan('learn');
      else if (h[0] === 'tro-choi' && h[1] === 'xep-code') renderXep(Number(h[2]) || 1);
      else if (h[0] === 'tro-choi' && h[1] === 'robot-voi') renderRobot(Number(h[2]) || 1);
      else renderLobby();
    }
    window.addEventListener('hashchange', () => {
      if ((location.hash || '').startsWith('#tro-choi')) routeFromHash();
    });
    routeFromHash();
  }

  function tryMount() {
    const el = document.getElementById('gm');
    if (el && !el.dataset.m) mount(el);
  }

  const host = document.getElementById('app') || document.body;
  if (host) new MutationObserver(tryMount).observe(host, { childList: true, subtree: true });
  tryMount();
})();
