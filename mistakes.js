/* 錯題重練：跨單元收集錯題，逐題重做，答對就移出。 */
(function () {
  'use strict';
  const P = window.Progress, S = window.localStorage, $ = s => document.querySelector(s);
  const UNITS = Object.keys(MISTAKES.units).map(Number).sort((a, b) => a - b);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = v => String(v ?? '').normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").replace(/[‐‑–—]/g, '-').trim().replace(/\s+/g, ' ');
  const Q = {};
  UNITS.forEach(u => MISTAKES.units[u].questions.forEach(q => { Q[q.id] = Object.assign({ unit: u }, q); }));
  const filter = { unit: '', part: '', finalOnly: false, showCleared: false };
  let fixedThisVisit = new Set();

  function items() {
    let list = P.mistakes(S, UNITS, MISTAKES.paper);
    if (filter.showCleared) {
      const map = P.cleared(S), have = new Set(list.map(m => m.id));
      UNITS.forEach(u => { const r = P.unitResults(S, u, MISTAKES.paper); if (r) r.rows.forEach(row => { if (!row.ok && !have.has(row.id) && map[row.id]) list.push({ unit: u, id: row.id, user: row.user, source: r.source, cleared: true }); }); });
    }
    list = list.concat([...fixedThisVisit].filter(id => !list.some(m => m.id === id)).map(id => ({ unit: Q[id].unit, id, user: '', cleared: true, justFixed: true })));
    return list.filter(m => Q[m.id])
      .filter(m => !filter.unit || String(m.unit) === filter.unit)
      .filter(m => !filter.part || Q[m.id].part === filter.part)
      .filter(m => !filter.finalOnly || m.unit >= 6)
      .sort((a, b) => a.unit - b.unit || Q[a.id].part.localeCompare(Q[b.id].part) || Q[a.id].number - Q[b.id].number);
  }

  function inputHTML(q) {
    const id = q.id;
    if (q.part === 'b' || q.part === 'e') return `<div class="opts">${q.options.map(o => `<label><input type="radio" name="${id}" value="${esc(o)}"> ${esc(o)}</label>`).join('')}</div>`;
    if (q.part === 'c') { const end = MISTAKES.units[q.unit].endings || {}; return `<select aria-label="選擇句尾"><option value="">選擇句尾</option>${Object.entries(end).map(([k, t]) => `<option value="${k}">${k} — ${esc(t)}</option>`).join('')}</select>`; }
    if (q.part === 'f') return `<input class="blank" autocomplete="off" spellcheck="false" aria-label="第一格"> <input class="blank" autocomplete="off" spellcheck="false" aria-label="第二格">`;
    return `<input class="blank" autocomplete="off" spellcheck="false" aria-label="答案">`;
  }
  function prevText(q, user) {
    if (!user) return '上次沒作答';
    if (q.part === 'c') { const t = (MISTAKES.units[q.unit].endings || {})[user]; return `上次選 ${user}${t ? ' — ' + t : ''}`; }
    return `上次寫 ${user}`;
  }
  function card(m) {
    const q = Q[m.id], src = m.source === 'paper' ? '紙本' : '線上交卷';
    const done = m.cleared ? ' right' : '';
    return `<article class="mq${done}" data-id="${q.id}"><div class="head"><b>Unit ${q.unit} · ${esc(P.PART_NAMES[q.part])} · 第 ${q.number} 題</b>${m.justFixed ? '<span>剛剛答對，已移出</span>' : m.cleared ? '<span>已重練答對</span>' : `<span>${src}</span>`}<a href="unit${q.unit}.html">開單元頁</a></div>
<p class="prompt" lang="en">${esc(q.prompt)}</p>${m.user || !m.cleared ? `<p class="prev">${esc(prevText(q, m.user))}</p>` : ''}
${inputHTML(q)}<div class="act"><button type="button" class="btn primary check">對答案</button><button type="button" class="btn show">直接看答案</button></div><div class="fb" hidden></div></article>`;
  }
  function render() {
    const list = items(), open = list.filter(m => !m.cleared).length;
    $('#summary').textContent = list.length ? `還有 ${open} 題要重練${list.length > open ? `，另顯示 ${list.length - open} 題已答對` : ''}` : '';
    $('#list').innerHTML = list.length ? list.map(card).join('') : `<div class="empty">${P.mistakes(S, UNITS, MISTAKES.paper).length ? '這個篩選條件下沒有錯題。' : '目前沒有錯題。到單元頁交卷後，做錯的題目會出現在這裡。'}</div>`;
    const counts = {}; P.mistakes(S, UNITS, MISTAKES.paper).filter(m => Q[m.id]).forEach(m => { const p = Q[m.id].part; counts[p] = (counts[p] || 0) + 1; });
    $('#parts').innerHTML = [['', '全部題型']].concat(Object.entries(P.PART_NAMES)).map(([k, l]) => `<button type="button" data-part="${k}" aria-pressed="${filter.part === k}">${l}${k && counts[k] ? `（${counts[k]}）` : ''}</button>`).join('');
  }
  function answerOf(el, q) {
    if (q.part === 'b' || q.part === 'e') return (el.querySelector('input:checked') || {}).value || '';
    if (q.part === 'c') return el.querySelector('select').value;
    return [...el.querySelectorAll('input.blank')].map(i => i.value.trim()).join(' ').trim();
  }
  function feedback(el, q, ok, shown) {
    const fb = el.querySelector('.fb'); fb.hidden = false;
    el.classList.toggle('right', ok); el.classList.toggle('wrong', !ok && !shown);
    const ans = q.part === 'c' ? `${q.answer} — ${(MISTAKES.units[q.unit].endings || {})[q.answer] || ''}` : q.answer;
    fb.innerHTML = `<p>${ok ? '答對了，這題已移出錯題清單。' : shown ? '' : '還不對。'}</p><p>答案：<span class="ans" lang="en">${esc(ans)}</span></p>${q.why ? `<p>${esc(q.why)}</p>` : ''}${q.tip ? `<p>技巧：${esc(q.tip)}</p>` : ''}`;
  }
  function check(el, showOnly) {
    const q = Q[el.dataset.id];
    if (showOnly) { feedback(el, q, false, true); return; }
    const got = answerOf(el, q);
    const ok = !!got && (q.accepted || [q.answer]).some(a => norm(a) === norm(got));
    if (ok) {
      const map = P.cleared(S); map[q.id] = { at: new Date().toISOString() };
      try { S.setItem(P.CLEARED_KEY, JSON.stringify(map)); } catch { /* 不保存 */ }
      fixedThisVisit.add(q.id);
      $('#summary').textContent = `還有 ${items().filter(m => !m.cleared).length} 題要重練`;
    }
    feedback(el, q, ok, false);
  }
  function init() {
    $('#unit').innerHTML += UNITS.map(u => `<option value="${u}">Unit ${u}</option>`).join('');
    const h = location.hash.match(/^#part-([a-f])$/); if (h) filter.part = h[1];
    const hu = location.hash.match(/^#unit-(\d+)$/); if (hu) { filter.unit = hu[1]; $('#unit').value = hu[1]; }
    $('#unit').addEventListener('change', e => { filter.unit = e.target.value; render(); });
    $('#finalOnly').addEventListener('change', e => { filter.finalOnly = e.target.checked; render(); });
    $('#showCleared').addEventListener('change', e => { filter.showCleared = e.target.checked; render(); });
    $('#parts').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filter.part = b.dataset.part; render(); });
    $('#list').addEventListener('click', e => {
      const el = e.target.closest('.mq'); if (!el) return;
      if (e.target.matches('.check')) check(el, false);
      if (e.target.matches('.show')) check(el, true);
    });
    $('#list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input.blank')) { e.preventDefault(); check(e.target.closest('.mq'), false); } });
    render();
  }
  init();
})();
