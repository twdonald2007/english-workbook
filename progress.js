/* 讀取各單元的交卷紀錄，算出錯題和題型弱點。首頁與錯題重練頁共用。 */
(function (root) {
  'use strict';
  const PART_NAMES = { a: 'A 填空', b: 'B 二選一', c: 'C 句子配對', d: 'D 同義替換', e: 'E 三選一', f: 'F 固定搭配' };
  const CLEARED_KEY = 'workbook.mistakes.v1';

  function readJSON(store, key) {
    try { const raw = store.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
  }
  function unitRecord(store, u) {
    const r = readJSON(store, `cyv-unit${u}-records-v1`);
    return r && Array.isArray(r.attempts) ? r : { attempts: [], draft: r && r.draft || null };
  }
  function latestAttempt(rec) {
    return rec.attempts.reduce((best, a) => (!best || Date.parse(a.submittedAt) > Date.parse(best.submittedAt) ? a : best), null);
  }
  function draftFilled(rec) {
    const ans = rec.draft && rec.draft.answers || {};
    return Object.values(ans).filter(v => (Array.isArray(v) ? v.some(t => String(t).trim()) : String(v ?? '').trim())).length;
  }
  /* 每單元一份結果：最近一次線上交卷，否則紙本批改（只有 Unit 2–5）。 */
  function unitResults(store, u, paper) {
    const rec = unitRecord(store, u), last = latestAttempt(rec);
    if (last && Array.isArray(last.results)) {
      return { source: 'online', at: last.submittedAt, score: last.score, total: last.total,
        rows: last.results.map(r => ({ id: r.id, ok: !!r.score, user: r.user || '' })) };
    }
    const p = paper && paper[u];
    if (p) return { source: 'paper', at: null, score: p.score, total: p.total, rows: p.rows.map(r => ({ id: r.id, ok: !!r.ok, user: r.user || '' })) };
    return null;
  }
  function cleared(store) { return readJSON(store, CLEARED_KEY) || {}; }
  function isCleared(map, id, at) {
    const c = map[id];
    return !!c && (!at || Date.parse(c.at) >= Date.parse(at));
  }
  function mistakes(store, units, paper) {
    const map = cleared(store), out = [];
    for (const u of units) {
      const res = unitResults(store, u, paper); if (!res) continue;
      for (const r of res.rows) if (!r.ok && !isCleared(map, r.id, res.at)) out.push({ unit: u, id: r.id, user: r.user, source: res.source });
    }
    return out;
  }
  function partStats(store, units, paper) {
    const stats = {};
    for (const u of units) {
      const res = unitResults(store, u, paper); if (!res) continue;
      for (const r of res.rows) {
        const part = (r.id.match(/^\d+([a-f])-/) || [])[1]; if (!part) continue;
        const s = stats[part] = stats[part] || { part, got: 0, total: 0 };
        s.total++; if (r.ok) s.got++;
      }
    }
    return Object.values(stats).sort((a, b) => a.got / a.total - b.got / b.total);
  }
  const api = { PART_NAMES, CLEARED_KEY, readJSON, unitRecord, latestAttempt, draftFilled, unitResults, cleared, isCleared, mistakes, partStats };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Progress = api;
})(this);
