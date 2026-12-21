/* 首頁：倒數、繼續上次、弱點、單元進度、全站備份。 */
(function () {
  'use strict';
  const P = window.Progress, S = window.localStorage, $ = s => document.querySelector(s);
  const UNITS = Object.keys(HOME.totals).map(Number);
  const FINAL_UNITS = [6, 7, 8, 9, 10, 11];
  const PREFS = 'workbook.home.v1';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => new Date(s).toLocaleDateString('zh-TW', { month: 'numeric', day: 'numeric' });
  let prefs = P.readJSON(S, PREFS) || {};
  const savePrefs = () => { try { S.setItem(PREFS, JSON.stringify(prefs)); } catch { /* 不保存 */ } };

  function daysLeft(iso) {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return Math.round((new Date(iso + 'T00:00:00') - t) / 86400000);
  }
  function countdown(key, el) {
    const input = $(`#${key}-date`), out = $(`#${key}-count`);
    const show = () => {
      const v = prefs[key];
      if (!v) { out.textContent = '設定日期'; out.style.fontSize = '22px'; return; }
      const d = daysLeft(v); out.style.fontSize = '';
      out.textContent = d > 1 ? `還有 ${d} 天` : d === 1 ? '明天' : d === 0 ? '今天' : `已過 ${-d} 天`;
    };
    input.value = prefs[key] || '';
    input.addEventListener('change', () => { prefs[key] = input.value; savePrefs(); show(); });
    show();
  }

  function units() {
    let doneFinal = 0;
    $('#units').innerHTML = UNITS.map(u => {
      const rec = P.unitRecord(S, u), last = P.latestAttempt(rec), total = HOME.totals[u], filled = P.draftFilled(rec);
      const paper = HOME.paper[u];
      if (last && FINAL_UNITS.includes(u)) doneFinal++;
      let line, pct = 0;
      if (last) { pct = last.score / last.total; line = `<span class="ok">${last.score}／${last.total}</span><span>${fmt(last.submittedAt)} 交卷${filled ? `，草稿 ${filled} 題` : ''}</span>`; }
      else if (filled) { pct = filled / total; line = `<span>草稿 ${filled}／${total} 題</span><span>還沒交卷</span>`; }
      else if (paper) { pct = paper.score / paper.total; line = `<span>紙本 ${paper.score}／${paper.total}</span><span>線上還沒交卷</span>`; }
      else line = `<span>${total} 題</span><span>還沒開始</span>`;
      return `<a class="unit" href="unit${u}.html"><b>Unit ${u}${FINAL_UNITS.includes(u) ? '<span class="tag">期末</span>' : ''}</b>${line}<div class="bar"><i style="width:${Math.round(pct * 100)}%"></i></div></a>`;
    }).join('');
    $('#final-sub').textContent = `Unit 6–11 已交卷 ${doneFinal}／6。`;
  }

  function cont() {
    const visit = P.readJSON(S, 'workbook.last-visit');
    let best = visit ? { href: visit.href, title: visit.title, at: visit.at, sub: '上次打開' } : null;
    for (const u of UNITS) {
      const rec = P.unitRecord(S, u), n = P.draftFilled(rec), at = rec.draft && (rec.draft.updatedAt || rec.draft.startedAt);
      if (n && at && (!best || Date.parse(at) >= Date.parse(best.at) - 60000)) best = { href: `unit${u}.html`, title: `Unit ${u} 互動答題`, at, sub: `草稿已填 ${n}／${HOME.totals[u]} 題` };
    }
    if (!best) return;
    $('#cont-title').textContent = best.title;
    $('#cont-sub').textContent = `${best.sub} · ${new Date(best.at).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`;
    $('#cont-go').innerHTML = `<a class="primary" href="${esc(best.href)}">繼續</a>`;
  }

  function weak() {
    const list = P.mistakes(S, UNITS, HOME.paper);
    $('#mistake-count').textContent = `${list.length} 題`;
    const stats = P.partStats(S, UNITS, HOME.paper).filter(s => s.total >= 5);
    if (!stats.length) return;
    const w = stats[0], left = list.filter(m => m.id.match(/^\d+([a-f])-/)[1] === w.part).length;
    $('#weak-title').textContent = `${P.PART_NAMES[w.part]}：答對 ${Math.round(100 * w.got / w.total)}%`;
    $('#weak-sub').textContent = `目前各單元這個題型共 ${w.total} 題、錯 ${w.total - w.got} 題，還有 ${left} 題沒重練過。${stats[1] ? `其次是 ${P.PART_NAMES[stats[1].part]}（${Math.round(100 * stats[1].got / stats[1].total)}%）。` : ''}`;
    $('#weak-go').href = `mistakes.html#part-${w.part}`;
    $('#weak-go').textContent = `重練 ${P.PART_NAMES[w.part]} 錯題`;
  }

  function quiz() {
    const q = P.readJSON(S, 'workbook.confucius-quiz.v1') || {};
    const parts = [['practice', '練習題'], ['phrase', '片語']].filter(([k]) => q[k] && q[k].last).map(([k, l]) => `${l} ${q[k].last.got}／${q[k].last.total}`);
    if (parts.length) $('#quiz-sub').textContent = `最近成績：${parts.join('，')}。`;
    const r = P.readJSON(S, 'workbook.readings.answers') || {};
    const rs = [['confucius', 'Confucius']].filter(([k]) => r[`${k}-score`]).map(([k, l]) => `${l} ${r[`${k}-score`].got}／${r[`${k}-score`].total}`);
    if (rs.length) $('#read-sub').textContent = `練習得分：${rs.join('，')}。`;
  }

  function backup() {
    const status = $('#backup-status');
    $('#exportAll').addEventListener('click', () => {
      const data = {};
      for (let i = 0; i < S.length; i++) { const k = S.key(i); data[k] = S.getItem(k); }
      const blob = new Blob([JSON.stringify({ schema: 'english-workbook-backup', version: 1, exportedAt: new Date().toISOString(), data }, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = `english-workbook-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      status.textContent = `已匯出 ${Object.keys(data).length} 筆紀錄。`;
    });
    let pending = null;
    $('#importAll').addEventListener('change', async e => {
      const file = e.target.files[0]; e.target.value = ''; if (!file) return;
      try {
        const obj = JSON.parse(await file.text());
        if (obj.schema !== 'english-workbook-backup' || !obj.data || typeof obj.data !== 'object') throw new Error('這不是英文練習室的全站備份檔。');
        pending = obj.data;
        const n = Object.keys(pending).length, same = Object.keys(pending).filter(k => S.getItem(k) !== null).length;
        $('#import-msg').textContent = `備份裡有 ${n} 筆紀錄（${obj.exportedAt ? fmt(obj.exportedAt) + ' 匯出' : ''}），其中 ${same} 筆會覆蓋這個瀏覽器目前的資料。`;
        $('#import-confirm').classList.add('show'); status.textContent = '';
      } catch (err) { status.textContent = `無法匯入：${err.message}`; }
    });
    $('#import-no').addEventListener('click', () => { pending = null; $('#import-confirm').classList.remove('show'); status.textContent = '已取消匯入。'; });
    $('#import-yes').addEventListener('click', () => {
      if (!pending) return;
      let n = 0;
      for (const [k, v] of Object.entries(pending)) if (typeof v === 'string') { S.setItem(k, v); n++; }
      pending = null; $('#import-confirm').classList.remove('show');
      status.textContent = `已匯入 ${n} 筆紀錄。`; render();
    });
  }

  function render() { prefs = P.readJSON(S, PREFS) || {}; units(); cont(); weak(); quiz(); }
  countdown('quiz'); countdown('final'); backup(); render();
})();
