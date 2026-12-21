/* 練習模式：單元頁頂部顯示字庫意思，每題可逐步打開提示。考試模式（預設）完全不顯示。 */
(function () {
  'use strict';
  if (typeof EXAM === 'undefined' || !document.getElementById('paper')) return;
  const UNIT = EXAM.unit;
  const MODE_KEY = 'workbook.practice-mode';
  const SEEN_KEY = `workbook.practice-hints.unit${UNIT}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 不保存 */ } };

  let on = load(MODE_KEY, false) === true;
  let seen = load(SEEN_KEY, {});
  let DATA = null;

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
      if (on) loadData(refresh); else clear();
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

  let queued = false;
  function refresh() {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false;
      paintButton();
      if (!on || !DATA) return;
      const p = curPart();
      if (isLocked() || !p) { clear(); return; }
      glossPanel(p);
      document.querySelectorAll('#paper article.q').forEach(decorate);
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
    ['paper', 'partTitle', 'result'].forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el, { childList: true, subtree: id !== 'paper' ? true : false, characterData: true }); });
    if (on) loadData(refresh);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
