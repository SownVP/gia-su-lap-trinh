/* Reels kiến thức - JS (prefix: rl-)
   Dùng window.REELS (reels-data.js). Gắn vào #rl qua MutationObserver. */
(() => {
  'use strict';

  const LS_KEY = 'gslt_reels_v1';
  const LV_LABELS = { 1: 'Cơ bản', 2: 'THCS', 3: 'THPT', 4: 'Quốc gia' };

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      return {
        seen: raw.seen && typeof raw.seen === 'object' ? raw.seen : {},
        likes: raw.likes && typeof raw.likes === 'object' ? raw.likes : {},
        saved: raw.saved && typeof raw.saved === 'object' ? raw.saved : {},
        quiz: raw.quiz && typeof raw.quiz === 'object' ? raw.quiz : {},
        tab: raw.tab === 'long' ? 'long' : 'quick',
        topic: typeof raw.topic === 'string' ? raw.topic : '',
        lv: typeof raw.lv === 'string' ? raw.lv : ''
      };
    } catch (e) {
      return { seen: {}, likes: {}, saved: {}, quiz: {}, tab: 'quick', topic: '', lv: '' };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTargetIdFromUrl() {
    const h = window.location.hash || '';
    if (h.startsWith('#reels/')) return decodeURIComponent(h.slice(7));
    const q = new URLSearchParams(window.location.search).get('id');
    return q || '';
  }

  function setHashForReel(id) {
    if (!id) return;
    const h = window.location.hash || '';
    if (h.startsWith('#reels') || window.location.pathname.endsWith('thu-reels.html')) {
      const next = '#reels/' + encodeURIComponent(id);
      if (window.location.hash !== next && window.history && window.history.replaceState) {
        try {
          window.history.replaceState(null, '', next);
        } catch (e) {}
      }
    }
  }

  function mountReels(root) {
    if (!root || root.dataset.rlMounted === '1') return;
    root.dataset.rlMounted = '1';

    const allItems = Array.isArray(window.REELS) ? window.REELS : [];
    const st = loadState();
    let slides = [];
    let activeIdx = 0;
    let io = null;
    let toastTimer = null;

    const topics = [...new Set(allItems.map(r => r.topic).filter(Boolean))];

    root.innerHTML = `
      <div class="rl-shell">
        <header class="rl-top">
          <div class="rl-tabs" role="tablist" aria-label="Chế độ xem Reels">
            <button type="button" class="rl-tab" role="tab" data-tab="quick" aria-selected="${st.tab === 'quick'}">Lướt nhanh</button>
            <button type="button" class="rl-tab" role="tab" data-tab="long" aria-selected="${st.tab === 'long'}">Video dài</button>
          </div>
          <div class="rl-top-right">
            <div class="rl-filters" data-filters>
              <select class="rl-select" data-filter="topic" aria-label="Lọc theo chủ đề">
                <option value="">Tất cả chủ đề</option>
                ${topics.map(t => `<option value="${esc(t)}"${st.topic === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}
              </select>
              <select class="rl-select" data-filter="lv" aria-label="Lọc theo độ khó">
                <option value="">Mọi độ khó</option>
                ${[1, 2, 3, 4].map(k => `<option value="${k}"${st.lv === String(k) ? ' selected' : ''}>${esc(LV_LABELS[k])}</option>`).join('')}
              </select>
            </div>
            <div class="rl-stats" data-stats></div>
            <button type="button" class="rl-filter-btn" data-filter-toggle aria-expanded="false">Lọc ▾</button>
          </div>
        </header>
        <div class="rl-stage" data-stage></div>
      </div>
    `;

    const stage = root.querySelector('[data-stage]');
    const statsEl = root.querySelector('[data-stats]');
    const tabBtns = [...root.querySelectorAll('.rl-tab')];
    const filtersBox = root.querySelector('[data-filters]');
    const filterToggle = root.querySelector('[data-filter-toggle]');
    const topicSel = root.querySelector('[data-filter="topic"]');
    const lvSel = root.querySelector('[data-filter="lv"]');

    filterToggle.addEventListener('click', () => {
      const open = filtersBox.classList.toggle('is-open');
      filterToggle.setAttribute('aria-expanded', String(open));
    });

    function showToast(msg) {
      const old = stage.querySelector('.rl-toast');
      if (old) old.remove();
      const el = document.createElement('div');
      el.className = 'rl-toast';
      el.textContent = msg;
      stage.appendChild(el);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.remove(), 1800);
    }

    function updateStats() {
      const totalHtml = allItems.filter(r => r.type === 'html').length;
      const seenCount = Object.keys(st.seen).filter(id => allItems.some(r => r.id === id && r.type === 'html')).length;
      const qKeys = Object.keys(st.quiz);
      const qRight = qKeys.filter(k => st.quiz[k] && st.quiz[k].ok).length;
      statsEl.innerHTML = `
        <span class="rl-pill rl-pill-full">Đã xem ${seenCount}/${totalHtml}</span>
        <span class="rl-pill rl-pill-full">Quiz ${qRight}/${qKeys.length}</span>
        <span class="rl-pill rl-pill-short">${seenCount}/${totalHtml}</span>
      `;
    }

    function buildQuickSlides() {
      const list = allItems.filter(r => {
        if (r.type !== 'html') return false;
        if (st.topic && r.topic !== st.topic) return false;
        if (st.lv && String(r.lv) !== st.lv) return false;
        return true;
      });
      const out = [];
      let quizStreak = 0;
      list.forEach(item => {
        out.push({ kind: 'reel', item });
        if (item.quiz) {
          quizStreak++;
          if (quizStreak % 3 === 0) {
            out.push({ kind: 'quiz', item, quizKey: item.id });
          }
        }
      });
      return out;
    }

    function renderQuizInner(item, key, showContinue) {
      const q = item.quiz;
      const ans = st.quiz[key];
      const letters = ['A', 'B', 'C', 'D'];
      return `
        <div class="rl-quiz-box" data-quiz-key="${esc(key)}">
          <div class="rl-quiz-kicker">Kiểm tra nhanh · ${esc(item.title)}</div>
          <p class="rl-quiz-q">${esc(q.q)}</p>
          <div class="rl-quiz-opts">
            ${q.a.map((opt, idx) => {
              let cls = 'rl-quiz-opt';
              if (ans) {
                if (idx === q.ok) cls += ' is-ok';
                else if (idx === ans.pick) cls += ' is-err';
              }
              return `<button type="button" class="${cls}" data-pick="${idx}" ${ans ? 'disabled' : ''}>${letters[idx] || idx + 1}. ${esc(opt)}</button>`;
            }).join('')}
          </div>
          ${ans ? `<div class="rl-quiz-why ${ans.ok ? 'is-ok' : 'is-err'}"><strong>${ans.ok ? 'Chính xác!' : 'Chưa đúng.'}</strong> ${esc(q.why)}</div>` : ''}
          ${showContinue ? `<button type="button" class="rl-btn" data-next-slide>Tiếp tục lướt ↓</button>` : ''}
        </div>
      `;
    }

    function bindQuizBox(box, item, key, onContinue) {
      box.querySelectorAll('[data-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (st.quiz[key]) return;
          const pick = Number(btn.dataset.pick);
          st.quiz[key] = { pick, ok: pick === item.quiz.ok };
          saveState(st);
          updateStats();
          const parent = box.parentElement;
          const isModal = parent && parent.classList.contains('rl-modal');
          const wrap = document.createElement('div');
          wrap.innerHTML = renderQuizInner(item, key, !isModal);
          const fresh = wrap.firstElementChild;
          box.replaceWith(fresh);
          bindQuizBox(fresh, item, key, onContinue);
        });
      });
      const nextBtn = box.querySelector('[data-next-slide]');
      if (nextBtn && onContinue) nextBtn.addEventListener('click', onContinue);
    }

    function syncIframes(feed) {
      const cards = [...feed.querySelectorAll('.rl-card[data-kind="reel"]')];
      const keep = new Set([activeIdx]);
      // Giữ tối đa 2 iframe sống cùng lúc (slide hiện tại + 1 slide kế cận)
      const nextReel = slides.findIndex((s, i) => i > activeIdx && s.kind === 'reel');
      if (nextReel !== -1) keep.add(nextReel);
      else {
        const prevReel = [...slides].map((s, i) => ({ s, i })).reverse().find(x => x.i < activeIdx && x.s.kind === 'reel');
        if (prevReel) keep.add(prevReel.i);
      }

      cards.forEach(card => {
        const idx = Number(card.dataset.idx);
        const wrap = card.querySelector('.rl-frame-wrap');
        if (!wrap) return;
        const item = slides[idx].item;
        const existing = wrap.querySelector('iframe.rl-iframe');
        const poster = wrap.querySelector('.rl-poster');

        if (keep.has(idx)) {
          if (!existing) {
            if (poster) poster.remove();
            const ifr = document.createElement('iframe');
            ifr.className = 'rl-iframe';
            ifr.src = item.src;
            ifr.title = item.title;
            ifr.loading = 'eager';
            wrap.prepend(ifr);
          }
        } else if (existing) {
          existing.remove();
          if (!wrap.querySelector('.rl-poster')) {
            const p = document.createElement('div');
            p.className = 'rl-poster';
            p.innerHTML = `<span class="rl-poster-badge">${esc(item.topic)}</span><div class="rl-poster-title">${esc(item.title)}</div>`;
            wrap.prepend(p);
          }
        }
      });
    }

    function goToSlide(idx) {
      const feed = stage.querySelector('.rl-feed');
      if (!feed || idx < 0 || idx >= slides.length) return;
      const target = feed.querySelector(`.rl-card[data-idx="${idx}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function openQuizModal(item) {
      const old = stage.querySelector('.rl-modal');
      if (old) old.remove();
      const modal = document.createElement('div');
      modal.className = 'rl-modal';
      modal.innerHTML = renderQuizInner(item, item.id, false);
      const box = modal.querySelector('.rl-quiz-box');
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'rl-btn rl-btn--ghost';
      closeBtn.textContent = 'Đóng';
      closeBtn.addEventListener('click', () => modal.remove());
      box.appendChild(closeBtn);
      modal.addEventListener('click', e => {
        if (e.target === modal) modal.remove();
      });
      stage.appendChild(modal);
      bindQuizBox(box, item, item.id, null);
    }

    function renderQuick() {
      if (io) { io.disconnect(); io = null; }
      slides = buildQuickSlides();
      activeIdx = 0;

      if (!slides.length) {
        stage.innerHTML = `
          <div class="rl-empty">
            <p>Không có reel nào khớp bộ lọc hiện tại.</p>
            <button type="button" class="rl-btn" data-reset-filter>Xoá bộ lọc</button>
          </div>
        `;
        stage.querySelector('[data-reset-filter]').addEventListener('click', () => {
          st.topic = '';
          st.lv = '';
          topicSel.value = '';
          lvSel.value = '';
          saveState(st);
          renderStage();
        });
        return;
      }

      const feed = document.createElement('div');
      feed.className = 'rl-feed';

      slides.forEach((sl, idx) => {
        const card = document.createElement('section');
        card.className = 'rl-card';
        card.dataset.idx = String(idx);
        card.dataset.kind = sl.kind;

        if (sl.kind === 'quiz') {
          card.innerHTML = renderQuizInner(sl.item, sl.quizKey, idx < slides.length - 1);
          bindQuizBox(card.querySelector('.rl-quiz-box'), sl.item, sl.quizKey, () => goToSlide(idx + 1));
        } else {
          const it = sl.item;
          const liked = !!st.likes[it.id];
          const saved = !!st.saved[it.id];
          card.dataset.id = it.id;
          card.innerHTML = `
            <div class="rl-card-stage">
              <div class="rl-frame-wrap">
                <div class="rl-poster">
                  <span class="rl-poster-badge">${esc(it.topic)}</span>
                  <div class="rl-poster-title">${esc(it.title)}</div>
                </div>
                <div class="rl-overlay">
                  <div class="rl-meta-row">
                    <span class="rl-tag">${esc(it.topic)}</span>
                    <span class="rl-lv">${esc(LV_LABELS[it.lv] || 'Cơ bản')}</span>
                    ${it.dur ? `<span class="rl-lv">${Math.round(it.dur)}s</span>` : ''}
                  </div>
                  <h2 class="rl-title">${esc(it.title)}</h2>
                  <p class="rl-cap">${esc(it.cap)}</p>
                </div>
              </div>
              <div class="rl-rail">
                <button type="button" class="rl-act is-like${liked ? ' is-on' : ''}" data-act="like" aria-label="Thích" aria-pressed="${liked}">
                  <span class="rl-act-ico">♥</span><span class="rl-act-lbl">Thích</span>
                </button>
                <a class="rl-act" href="#wiki/${encodeURIComponent(it.topic)}" aria-label="Học bài">
                  <span class="rl-act-ico">📖</span><span class="rl-act-lbl">Học bài</span>
                </a>
                <a class="rl-act" href="#bai-tap?topic=${encodeURIComponent(it.topic)}" aria-label="Làm bài">
                  <span class="rl-act-ico">🎯</span><span class="rl-act-lbl">Làm bài</span>
                </a>
                <button type="button" class="rl-act" data-act="replay" aria-label="Xem lại">
                  <span class="rl-act-ico">↻</span><span class="rl-act-lbl">Xem lại</span>
                </button>
                <button type="button" class="rl-act" data-act="share" aria-label="Chia sẻ">
                  <span class="rl-act-ico">↗</span><span class="rl-act-lbl">Chia sẻ</span>
                </button>
              </div>
            </div>
          `;

          card.querySelector('[data-act="like"]').addEventListener('click', e => {
            const btn = e.currentTarget;
            if (st.likes[it.id]) delete st.likes[it.id];
            else st.likes[it.id] = 1;
            const on = !!st.likes[it.id];
            btn.classList.toggle('is-on', on);
            btn.setAttribute('aria-pressed', String(on));
            saveState(st);
          });

          card.querySelector('[data-act="replay"]').addEventListener('click', () => {
            const ifr = card.querySelector('iframe.rl-iframe');
            if (ifr) {
              ifr.src = it.src;
              showToast('Đang phát lại...');
            }
          });

          card.querySelector('[data-act="share"]').addEventListener('click', () => {
            const url = window.location.origin + window.location.pathname + '#reels/' + encodeURIComponent(it.id);
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).catch(() => {});
            }
            showToast('Đã sao chép liên kết #' + it.id);
          });
        }

        feed.appendChild(card);
      });

      stage.innerHTML = '';
      stage.appendChild(feed);

      const navDesk = document.createElement('div');
      navDesk.className = 'rl-nav-desk';
      navDesk.innerHTML = `
        <button type="button" class="rl-nav-btn" data-nav="prev" aria-label="Reel trước">▲</button>
        <button type="button" class="rl-nav-btn" data-nav="next" aria-label="Reel tiếp">▼</button>
      `;
      stage.appendChild(navDesk);

      const prevBtn = navDesk.querySelector('[data-nav="prev"]');
      const nextBtn = navDesk.querySelector('[data-nav="next"]');
      prevBtn.addEventListener('click', () => goToSlide(activeIdx - 1));
      nextBtn.addEventListener('click', () => goToSlide(activeIdx + 1));

      function onActivate(idx) {
        activeIdx = idx;
        prevBtn.disabled = activeIdx <= 0;
        nextBtn.disabled = activeIdx >= slides.length - 1;
        const sl = slides[idx];
        if (sl && sl.kind === 'reel') {
          if (!st.seen[sl.item.id]) {
            st.seen[sl.item.id] = 1;
            saveState(st);
            updateStats();
          }
          setHashForReel(sl.item.id);
        }
        syncIframes(feed);
      }

      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (en.isIntersecting && en.intersectionRatio >= 0.55) {
              onActivate(Number(en.target.dataset.idx));
            }
          });
        }, { root: feed, threshold: [0.6] });
        feed.querySelectorAll('.rl-card').forEach(c => io.observe(c));
      }

      const targetId = getTargetIdFromUrl();
      const targetIdx = targetId ? slides.findIndex(s => s.kind === 'reel' && s.item.id === targetId) : -1;
      if (targetIdx > 0) {
        onActivate(targetIdx);
        const targetEl = feed.querySelector(`.rl-card[data-idx="${targetIdx}"]`);
        if (targetEl) feed.scrollTop = targetEl.offsetTop;
      } else {
        onActivate(0);
      }
    }

    function renderLong() {
      if (io) { io.disconnect(); io = null; }
      const list = allItems.filter(r => {
        if (!r.long && r.type !== 'youtube') return false;
        if (st.topic && r.topic !== st.topic) return false;
        if (st.lv && String(r.lv) !== st.lv) return false;
        return true;
      });

      if (!list.length) {
        stage.innerHTML = `
          <div class="rl-empty">
            <p>Chưa có video dài khớp bộ lọc.</p>
            <button type="button" class="rl-btn" data-go-quick>Xem Lướt nhanh</button>
          </div>
        `;
        stage.querySelector('[data-go-quick]').addEventListener('click', () => switchTab('quick'));
        return;
      }

      const wrap = document.createElement('div');
      wrap.className = 'rl-long-wrap';
      list.forEach(it => {
        const card = document.createElement('article');
        card.className = 'rl-long-card';
        const ytHtml = it.yt
          ? `<iframe class="rl-iframe" style="aspect-ratio:16/9;border-radius:10px" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(it.yt)}" title="${esc(it.title)}" allowfullscreen></iframe>`
          : `<div class="rl-yt-box">
               <strong>Video đang được cập nhật</strong>
               <span>Trong lúc chờ, hãy xem các bài minh hoạ tương tác ở mục Lướt nhanh nhé!</span>
               <button type="button" class="rl-btn rl-btn--ghost" data-go-quick>Qua Lướt nhanh</button>
             </div>`;
        card.innerHTML = `
          ${ytHtml}
          <div class="rl-meta-row">
            <span class="rl-tag">${esc(it.topic)}</span>
            <span class="rl-lv">${esc(LV_LABELS[it.lv] || 'Cơ bản')}</span>
          </div>
          <h2 class="rl-title">${esc(it.title)}</h2>
          <p class="rl-cap" style="-webkit-line-clamp:3">${esc(it.cap)}</p>
        `;
        const b = card.querySelector('[data-go-quick]');
        if (b) b.addEventListener('click', () => switchTab('quick'));
        wrap.appendChild(card);
      });
      stage.innerHTML = '';
      stage.appendChild(wrap);
    }

    function renderStage() {
      updateStats();
      if (st.tab === 'long') renderLong();
      else renderQuick();
    }

    function switchTab(tab) {
      st.tab = tab;
      saveState(st);
      tabBtns.forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
      renderStage();
    }

    tabBtns.forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    topicSel.addEventListener('change', () => {
      st.topic = topicSel.value;
      saveState(st);
      renderStage();
    });
    lvSel.addEventListener('change', () => {
      st.lv = lvSel.value;
      saveState(st);
      renderStage();
    });

    function onKeyDown(e) {
      if (!document.body.contains(root) || st.tab !== 'quick') return;
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goToSlide(activeIdx + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(activeIdx - 1);
      }
    }
    window.addEventListener('keydown', onKeyDown);

    renderStage();
  }

  function scan() {
    const el = document.getElementById('rl');
    if (el) mountReels(el);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scan);
  } else {
    scan();
  }

  const app = document.getElementById('app') || document.body;
  if (app && 'MutationObserver' in window) {
    const mo = new MutationObserver(scan);
    mo.observe(app, { childList: true, subtree: true });
  }
})();
