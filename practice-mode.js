/* 練習模式：單元頁頂部顯示字庫意思，每題可逐步打開提示。考試模式（預設）完全不顯示。 */
(function () {
  'use strict';
  if (typeof EXAM === 'undefined' || !document.getElementById('paper')) return;
  const UNIT = EXAM.unit;
  const MODE_KEY = 'workbook.practice-mode';
  const SEEN_KEY = `workbook.practice-hints.unit${UNIT}`;
  const SCOPE_KEY = `workbook.practice-parts.unit${UNIT}`;
  const ALL = [...new Set(EXAM.questions.map(q => q.part))].sort();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 不保存 */ } };

  let on = load(MODE_KEY, false) === true;
  let seen = load(SEEN_KEY, {});
  let DATA = null;
  let scope = load(SCOPE_KEY, ALL).filter(p => ALL.includes(p)); if (!scope.length) scope = ALL.slice();
  let checked = null;            // 練習批改的結果（不存進交卷紀錄）
  const scoped = () => on && scope.length < ALL.length;
  const partName = p => p.toUpperCase();

  const PART_NOTE = {
    a: '先看懂字庫每個字的詞性和意思，再填空。每題的提示依序是：要填的詞性與字形 → 關鍵線索 → 首字母。',
    b: '二選一。選了就會馬上顯示對錯和解析；想先想一想，可以按提示：提示 1 給兩個選項的意思，提示 2 給句子裡的關鍵線索。',
    c: '句子配對。提示 1 給關鍵線索，提示 2 把句尾縮小到三個。',
    d: '同義替換：用字庫的字換掉 [ ] 裡的字。每題的提示依序是：要找的意思與詞性 → 關鍵線索 → 首字母。',
    e: '三選一。選了就會馬上顯示對錯和解析；想先想一想，可以按提示：提示 1 給三個選項的意思，提示 2 刪掉一個錯的選項，提示 3 給關鍵線索。',
    f: '固定搭配。上面是左字庫的意思；每題的提示依序是：關鍵線索 → 左格答案 → 右格開頭。'
  };
  const GLOSS_TITLE = { a: '字庫意思', d: '字庫意思', f: '左字庫意思' };

  function curPart() { try { return part; } catch { return null; } }
  function isLocked() { try { return typeof locked === 'function' && locked(); } catch { return false; } }

  function loadData(cb) {
    if (DATA) return cb();
    const s = document.createElement('script');
    s.src = `practice/unit${UNIT}.js`;
    s.onload = () => { DATA = window.PRACTICE_DATA || { gloss: {}, hints: {} }; cb(); };
    s.onerror = () => { DATA = { gloss: {}, hints: {} }; cb(); };
    document.head.appendChild(s);
  }

  function toggleButton() {
    const bar = document.querySelector('main .toolbar');
    if (!bar || document.getElementById('pmToggle')) return;
    const b = document.createElement('button');
    b.id = 'pmToggle'; b.type = 'button';
    bar.prepend(b);
    b.addEventListener('click', () => {
      on = !on; save(MODE_KEY, on); paintButton();
      if (on) loadData(refresh); else { clear(); try { render(); } catch { /* 舊版頁面 */ } }
    });
    paintButton();
  }
  function paintButton() {
    const b = document.getElementById('pmToggle'); if (!b) return;
    b.setAttribute('aria-pressed', String(on));
    b.className = on ? 'pm-on' : '';
    b.innerHTML = on ? '練習模式 <b>開</b>' : '練習模式 <b>關</b>';
    b.title = on ? '關掉後回到考試模式，不顯示提示' : '打開後顯示字庫意思和每題提示';
  }

  function clear() {
    document.getElementById('pmGloss')?.remove();
    document.getElementById('pmScope')?.remove();
    document.getElementById('pmResult')?.remove();
    document.querySelectorAll('.pm-out').forEach(n => n.classList.remove('pm-out'));
    document.querySelectorAll('.pm-mark').forEach(n => n.remove());
    checked = null;
    document.querySelectorAll('.pm-hints').forEach(n => n.remove());
    document.querySelectorAll('.pm-drop').forEach(n => n.classList.remove('pm-drop'));
    document.querySelectorAll('.pm-instant').forEach(n => n.remove());
    document.querySelectorAll('.pm-right, .pm-wrong').forEach(n => n.classList.remove('pm-right', 'pm-wrong'));
  }

  function glossPanel(p) {
    let box = document.getElementById('pmGloss');
    const bank = document.getElementById('bank');
    if (!box) { box = document.createElement('section'); box.id = 'pmGloss'; box.className = 'pm-gloss'; bank.before(box); }
    if (box.dataset.part === p) return;
    box.dataset.part = p;
    const list = DATA.gloss[p];
    const words = list ? `<details class="pm-words" open><summary>${GLOSS_TITLE[p]}（${list.length} 個）</summary><dl>${list.map(([w, g]) => {
      const m = String(g).match(/^(\S+)\s+(.*)$/) || [null, '', g];
      return `<div><dt lang="en">${esc(w)}</dt><dd><span class="pm-pos">${esc(m[1])}</span>${esc(m[2])}</dd></div>`;
    }).join('')}</dl></details>` : '';
    box.innerHTML = `<div class="pm-head"><span class="pm-tag">練習模式</span><p>${esc(PART_NOTE[p] || '')}</p></div>${words}`;
  }

  function hintHTML(q, h) {
    if (typeof h === 'string' && h.startsWith('選項意思：')) return '選項意思：' + h.slice(5).split('；').map(x => { const [w, g] = x.split(' = '); return `<span class="pm-cand"><b lang="en">${esc(w)}</b>　${esc(g || '')}</span>`; }).join('');
    if (typeof h === 'string') return esc(h);
    if (h.drop) return `刪掉一個錯的選項：<s lang="en">${esc(h.drop)}</s>`;
    if (h.cands) return `句尾在這三個之中：${h.cands.map(l => `<span class="pm-cand"><b>${l}</b> <span lang="en">${esc(EXAM.endings[l] || '')}</span></span>`).join('')}`;
    return '';
  }

  const QS = Object.fromEntries(EXAM.questions.map(q => [q.id, q]));
  /* B、E 每題獨立：選了就立刻對答案 */
  function instant(article) {
    const q = QS[article.id];
    if (!q || (q.part !== 'b' && q.part !== 'e')) return;
    const picked = article.querySelector('.radio-options input:checked')?.value || '';
    let box = article.querySelector('.pm-instant');
    if (!picked) { box?.remove(); article.querySelectorAll('.radio-options label').forEach(l => l.classList.remove('pm-right', 'pm-wrong')); return; }
    const ok = (q.accepted || [q.answer]).some(a => a.toLowerCase() === picked.toLowerCase());
    article.querySelectorAll('.radio-options label').forEach(l => {
      const v = l.querySelector('input')?.value;
      l.classList.toggle('pm-right', v === q.answer);
      l.classList.toggle('pm-wrong', !ok && v === picked);
    });
    if (box && box.dataset.picked === picked) return;
    if (!box) { box = document.createElement('div'); box.className = 'pm-instant'; article.querySelector('.radio-options').after(box); }
    box.dataset.picked = picked;
    box.className = `pm-instant ${ok ? 'ok' : 'no'}`;
    box.innerHTML = `<p class="pm-verdict">${ok ? '答對了' : `答錯了，答案是 <b lang="en">${esc(q.answer)}</b>`}</p>${q.why ? `<p>${esc(q.why)}</p>` : ''}`;
  }

  function decorate(article) {
    instant(article);
    const id = article.id, hints = DATA.hints[id];
    if (!hints || !hints.length) return;
    const n = Math.min(seen[id] || 0, hints.length);
    let box = article.querySelector('.pm-hints');
    if (!box) { box = document.createElement('div'); box.className = 'pm-hints'; article.appendChild(box); }
    if (box.dataset.n === String(n)) return;
    box.dataset.n = String(n);
    const shown = hints.slice(0, n).map((h, i) => `<li><span class="pm-num">提示 ${i + 1}</span>${hintHTML(article, h)}</li>`).join('');
    const more = n < hints.length
      ? `<button type="button" class="pm-more" data-id="${id}">看提示 ${n + 1}／${hints.length}</button>`
      : `<button type="button" class="pm-reset" data-id="${id}">收起提示</button>`;
    box.innerHTML = `${shown ? `<ol>${shown}</ol>` : ''}${more}`;
    const dropHint = hints.slice(0, n).find(h => h && h.drop);
    article.querySelectorAll('.radio-options label').forEach(l => {
      const v = l.querySelector('input')?.value;
      l.classList.toggle('pm-drop', !!dropHint && v === dropHint.drop);
    });
  }

  /* ---------- 選擇要練哪幾個 Part ---------- */
  function scopeBar() {
    let bar = document.getElementById('pmScope');
    const sections = document.getElementById('sections');
    if (!bar) { bar = document.createElement('div'); bar.id = 'pmScope'; bar.className = 'pm-scope'; sections.before(bar); }
    const key = scope.join('');
    if (bar.dataset.key === key) return;
    bar.dataset.key = key;
    bar.innerHTML = `<span class="pm-scope-label">這次要練：</span>${ALL.map(p => `<button type="button" data-scope="${p}" aria-pressed="${scope.includes(p)}">${partName(p)}</button>`).join('')}
      <button type="button" class="pm-scope-all" data-scope="*">${scope.length === ALL.length ? '只練 B、E' : '全部'}</button>
      <span class="pm-scope-note">${scope.length === ALL.length ? '全部 Part 時交卷會正式記錄。' : '只批改選了的 Part，結果不會存進交卷紀錄。'}</span>`;
  }
  function setScope(next) {
    scope = ALL.filter(p => next.includes(p)); if (!scope.length) return;
    save(SCOPE_KEY, scope); checked = null;
    document.getElementById('pmResult')?.remove(); document.querySelectorAll('.pm-mark').forEach(n => n.remove());
    applyScope();
    if (!scoped()) { try { updateProgress(); } catch { /* 舊版頁面 */ } }
    refresh();
  }
  function applyScope() {
    const sc = scoped();
    document.querySelectorAll('#sections [data-part], .book-toc .sub [data-part]').forEach(b => b.classList.toggle('pm-out', sc && !scope.includes(b.dataset.part)));
    const cur = curPart();
    if (sc && cur && !scope.includes(cur) && typeof changePart === 'function') changePart(scope[0]);
    paintProgress();
  }
  const done = (q, src) => q.part === 'f' ? Array.isArray(src[q.id]) && src[q.id].length === 2 && src[q.id].every(t => String(t).trim()) : !!Unit1Core.answerText(q, src);
  function scopeQs() { return EXAM.questions.filter(q => scope.includes(q.part)); }
  let painting = false;
  function paintProgress() {
    if (!scoped() || isLocked()) return;
    const src = answers(), qs = scopeQs(), n = qs.filter(q => done(q, src)).length, names = scope.map(partName).join('、');
    const prog = document.getElementById('progress'), btn = document.getElementById('submitBtn');
    painting = true;
    const t1 = `練習 ${names}：已完成 ${n}／${qs.length} 題`, t2 = `練習批改（${names}）`;
    if (prog && prog.textContent !== t1) prog.textContent = t1;
    if (btn && btn.textContent !== t2) btn.textContent = t2;
    painting = false;
  }
  function practiceGrade() {
    const qs = scopeQs(), res = Unit1Core.grade({ questions: qs }, answers());
    checked = Object.fromEntries(res.results.map(r => [r.id, r]));
    let box = document.getElementById('pmResult');
    if (!box) { box = document.createElement('section'); box.id = 'pmResult'; box.className = 'pm-result'; document.getElementById('pmScope').after(box); }
    const per = scope.map(p => { const ids = qs.filter(q => q.part === p).map(q => q.id), ok = ids.filter(id => checked[id].score).length; return `<li><b>${partName(p)}</b> ${ok}／${ids.length}</li>`; }).join('');
    const pct = res.total ? Math.round(res.score / res.total * 100) : 0;
    box.innerHTML = `<div class="pm-result-head"><span class="pm-tag">練習批改</span><h3>${res.score}／${res.total} <small>· ${pct}%</small></h3></div>
      <ul class="pm-result-parts">${per}</ul>
      <p class="pm-result-note">${res.blank ? `有 ${res.blank} 題還沒作答，算答錯。` : ''}每題下面都標了對錯和正確答案。這次結果不會存進交卷紀錄和學習分析。</p>
      <div class="pm-result-actions"><button type="button" data-pm="hide">收起批改，繼續作答</button><button type="button" data-pm="redo">清空 ${scope.map(partName).join('、')} 重做</button></div>`;
    box.querySelector('[data-pm="hide"]').addEventListener('click', () => { checked = null; box.remove(); document.querySelectorAll('.pm-mark').forEach(n => n.remove()); });
    box.querySelector('[data-pm="redo"]').addEventListener('click', () => {
      if (!state.draft) return;
      qs.forEach(q => { delete state.draft.answers[q.id]; delete seen[q.id]; });
      save(SEEN_KEY, seen); checked = null; box.remove();
      try { recordChange(); } catch { /* 舊版頁面 */ }
      render(); window.scrollTo({ top: document.getElementById('pmScope').getBoundingClientRect().top + scrollY - 80 });
    });
    document.querySelectorAll('.pm-mark').forEach(n => n.remove());
    refresh(); box.scrollIntoView({ block: 'start' });
  }
  function markArticle(article) {
    article.querySelector('.pm-mark')?.remove();
    const r = checked && checked[article.id]; if (!r) return;
    const q = QS[article.id];
    const m = document.createElement('div');
    m.className = `pm-mark pm-instant ${r.score ? 'ok' : 'no'}`;
    m.innerHTML = `<p class="pm-verdict">${r.score ? '答對' : r.blank ? `沒作答，答案是 <b lang="en">${esc(q.answer)}</b>` : `答錯（你寫 <span lang="en">${esc(r.user)}</span>），答案是 <b lang="en">${esc(q.answer)}</b>`}</p>${!r.score && q.why ? `<p>${esc(q.why)}</p>` : ''}`;
    article.appendChild(m);
  }

  let queued = false;
  function refresh() {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false;
      paintButton();
      if (!on || !DATA) return;
      const p = curPart();
      if (isLocked() || !p) { clear(); return; }
      scopeBar();
      if (scoped() && !scope.includes(p)) { applyScope(); return; }
      document.querySelectorAll('#sections [data-part], .book-toc .sub [data-part]').forEach(b => b.classList.toggle('pm-out', scoped() && !scope.includes(b.dataset.part)));
      paintProgress();
      glossPanel(p);
      document.querySelectorAll('#paper article.q').forEach(a => { decorate(a); markArticle(a); });
    });
  }

  document.addEventListener('click', e => {
    const more = e.target.closest('.pm-more'), reset = e.target.closest('.pm-reset');
    if (!more && !reset) return;
    const id = (more || reset).dataset.id;
    seen[id] = more ? (seen[id] || 0) + 1 : 0;
    if (!seen[id]) delete seen[id];
    save(SEEN_KEY, seen);
    const art = document.getElementById(id); if (art) decorate(art);
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-scope]'); if (!b) return;
    const v = b.dataset.scope;
    if (v === '*') setScope(scope.length === ALL.length ? ['b', 'e'] : ALL);
    else setScope(scope.includes(v) ? scope.filter(x => x !== v) : [...scope, v]);
  });
  document.addEventListener('click', e => {
    if (!scoped() || isLocked()) return;
    const t = e.target.closest('#submitBtn, #prevBtn, #nextBtn'); if (!t) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (t.id === 'submitBtn') return practiceGrade();
    const i = scope.indexOf(curPart()), next = scope[i + (t.id === 'nextBtn' ? 1 : -1)];
    if (next) changePart(next);
  }, true);

  document.addEventListener('change', e => {
    if (!on || !DATA || isLocked()) return;
    const art = e.target.closest?.('#paper article.q');
    if (art && e.target.matches('.radio-options input')) requestAnimationFrame(() => { const a = document.getElementById(art.id); if (a) instant(a); });
  });

  function init() {
    toggleButton();
    const obs = new MutationObserver(() => {
      const g = document.getElementById('pmGloss');
      if (g && g.dataset.part !== curPart()) g.dataset.part = '';
      refresh();
    });
    const pObs = new MutationObserver(() => { if (!painting) paintProgress(); });
    ['progress', 'submitBtn'].forEach(id => { const el = document.getElementById(id); if (el) pObs.observe(el, { childList: true, characterData: true, subtree: true }); });
    ['paper', 'partTitle', 'result'].forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el, { childList: true, subtree: id !== 'paper' ? true : false, characterData: true }); });
    if (on) loadData(refresh);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
