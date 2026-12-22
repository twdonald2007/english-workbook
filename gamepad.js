/* 手把控制（Nintendo Switch Pro 手把／Joy-Con，也支援一般手把）。
   用藍牙把手把連到電腦，在網頁上按任意鍵就會啟用。
   Switch 按鍵：左搖桿＝移動游標　A＝點擊　B＝返回／關閉　右搖桿＝捲動
   十字鍵＝跳到上下左右最近的按鈕　L／R＝上一個／下一個 Part　ZL／ZR＝上一頁／下一頁
   −＝開關說明　＋＝開關練習模式 */
(function () {
  'use strict';
  if (window.__pad || !('getGamepads' in navigator)) return;
  const CLICKABLE = 'a[href],button,label,input:not([type="hidden"]),select,textarea,summary,[role="button"],.token,.blank';
  const st = { x: innerWidth / 2, y: innerHeight / 2, active: false, idx: null, prev: [], raf: 0, repeat: {}, picker: null, lastMove: 0, help: false };
  let cursor = null, hoverEl = null, toast = null, helpBox = null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* 按鍵對應：Switch 的 A 在右邊、B 在下面；Xbox 類手把相反 */
  function layout(pad) {
    const nin = /nintendo|joy-?con|pro controller|057e/i.test(pad.id);
    return nin ? { ok: 1, back: 0, name: 'Switch 手把', okLabel: 'A', backLabel: 'B' }
               : { ok: 0, back: 1, name: '手把', okLabel: 'A', backLabel: 'B' };
  }
  const B = { L: 4, R: 5, ZL: 6, ZR: 7, MINUS: 8, PLUS: 9, LS: 10, RS: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };

  function ensureUI() {
    if (cursor) return;
    cursor = document.createElement('div'); cursor.className = 'gx-cursor gp-cursor'; document.documentElement.appendChild(cursor);   // 放在 <html>：body 有字級縮放，放 body 會畫歪
    paint();
  }
  function say(t, ms = 2600) {
    if (!toast) { toast = document.createElement('div'); toast.className = 'gp-toast'; toast.setAttribute('aria-live', 'polite'); document.body.appendChild(toast); }
    toast.textContent = t; toast.classList.add('show');
    clearTimeout(say.t); say.t = setTimeout(() => toast && toast.classList.remove('show'), ms);
  }
  function toggleHelp(force) {
    st.help = force ?? !st.help;
    if (!st.help) { helpBox?.remove(); helpBox = null; return; }
    const L = st.idx != null && navigator.getGamepads()[st.idx] ? layout(navigator.getGamepads()[st.idx]) : layout({ id: 'nintendo' });
    helpBox = document.createElement('div'); helpBox.className = 'gp-help';
    helpBox.innerHTML = `<b>${L.name}操作</b><dl>
      <dt>左搖桿</dt><dd>移動游標（推越多越快）</dd>
      <dt>${L.okLabel}</dt><dd>點擊</dd>
      <dt>${L.backLabel}</dt><dd>返回、關閉選單</dd>
      <dt>右搖桿</dt><dd>上下捲動</dd>
      <dt>十字鍵</dt><dd>跳到上／下／左／右最近的按鈕或選項</dd>
      <dt>L／R</dt><dd>上一個／下一個 Part</dd>
      <dt>ZL／ZR</dt><dd>往上／往下捲一頁</dd>
      <dt>＋</dt><dd>開關練習模式</dd>
      <dt>−</dt><dd>開關這個說明</dd></dl>
      <p>填空題：先按字庫的字，再按空格就能填進去，不用打字。</p>`;
    document.body.appendChild(helpBox);
  }

  function paint() {
    if (!cursor) return;
    cursor.style.transform = `translate(${st.x}px,${st.y}px)`;
    const el = document.elementFromPoint(clamp(st.x, 1, innerWidth - 2), clamp(st.y, 1, innerHeight - 2));
    const h = el && el.closest(CLICKABLE);
    if (h !== hoverEl) { hoverEl?.classList.remove('gx-hover'); hoverEl = h; hoverEl?.classList.add('gx-hover'); }
  }

  /* 放開搖桿時，如果游標沒對準任何按鈕，就吸到 36px 內最近的那個 */
  function assist() {
    const here = document.elementFromPoint(clamp(st.x, 1, innerWidth - 2), clamp(st.y, 1, innerHeight - 2));
    if (here && here.closest(CLICKABLE)) return;
    let best = null, bd = 36;
    for (const el of candidates()) {
      const r = el.getBoundingClientRect();
      const dx = Math.max(r.left - st.x, 0, st.x - r.right), dy = Math.max(r.top - st.y, 0, st.y - r.bottom);
      const d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = { el, r }; }
    }
    if (!best) return;
    st.x = clamp(st.x, best.r.left + 4, best.r.right - 4); st.y = clamp(st.y, best.r.top + 4, best.r.bottom - 4);
    paint();
  }

  function scrollTarget() {
    let el = document.elementFromPoint(clamp(st.x, 1, innerWidth - 2), clamp(st.y, 1, innerHeight - 2));
    while (el && el !== document.body) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 4) return el;
      el = el.parentElement;
    }
    return window;
  }

  function click() {
    const raw = document.elementFromPoint(clamp(st.x, 1, innerWidth - 2), clamp(st.y, 1, innerHeight - 2)); if (!raw) return;
    const el = raw.closest(CLICKABLE) || raw;
    if (st.picker) { if (el.closest('.gx-picker')) el.click(); else closePicker(); return; }
    if (el.matches('select')) return openPicker(el);
    const o = { bubbles: true, cancelable: true, clientX: st.x, clientY: st.y, view: window };
    raw.dispatchEvent(new PointerEvent('pointerdown', { ...o, pointerType: 'mouse', isPrimary: true }));
    raw.dispatchEvent(new MouseEvent('mousedown', o));
    raw.dispatchEvent(new PointerEvent('pointerup', { ...o, pointerType: 'mouse', isPrimary: true }));
    raw.dispatchEvent(new MouseEvent('mouseup', o));
    if (typeof el.focus === 'function') el.focus({ preventScroll: true });
    el.click();
    el.classList.add('gx-flash'); setTimeout(() => el.classList.remove('gx-flash'), 260);
    if (el.matches('input[type="text"],input:not([type]),textarea')) say('已選取輸入框：可以用鍵盤打字，或先按字庫的字再按空格');
  }
  function back() {
    if (st.picker) return closePicker();
    if (st.help) return toggleHelp(false);
    if (document.body.classList.contains('toc-open')) { document.querySelector('.toc-shade')?.click(); return; }
    const a = document.activeElement; if (a && a !== document.body) { a.blur(); return; }
    history.length > 1 ? history.back() : null;
  }

  function openPicker(sel) {
    closePicker();
    const box = document.createElement('div'); box.className = 'gx-picker';
    box.innerHTML = `<div class="gx-picker-card"><p>選一個（十字鍵上下選、${layout(navigator.getGamepads()[st.idx] || { id: '' }).okLabel} 確定）：</p>${[...sel.options].map((o, i) =>
      `<button type="button" data-i="${i}"${o.selected ? ' aria-current="true"' : ''}>${o.textContent.replace(/[<&]/g, c => c === '<' ? '&lt;' : '&amp;') || '（空白）'}</button>`).join('')}
      <button type="button" class="gx-cancel">取消</button></div>`;
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.i !== undefined) { sel.selectedIndex = Number(b.dataset.i); sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); }
      closePicker();
    });
    document.body.appendChild(box); st.picker = box;
    const cur = box.querySelector('[aria-current]') || box.querySelector('button'); snapTo(cur);
  }
  function closePicker() { st.picker?.remove(); st.picker = null; paint(); }

  /* 十字鍵：找該方向最近、看得到的可點元素 */
  function candidates() {
    const root = st.picker || document;
    return [...root.querySelectorAll(CLICKABLE)].filter(el => {
      if (el.closest('.gp-help')) return false;
      if (!st.picker && el.closest('.gx-picker')) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return false;
      if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return false;
      const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none') return false;
      if (el.matches('input[type="radio"],input[type="checkbox"]') && el.closest('label')) return false;   // 用外面的 label
      return true;
    });
  }
  function jump(dx, dy) {
    let best = null, score = Infinity;
    const here = document.elementFromPoint(clamp(st.x, 1, innerWidth - 2), clamp(st.y, 1, innerHeight - 2));
    const inToc = !!(here && here.closest('.book-toc'));
    for (const el of candidates()) {
      if (dy && !st.picker && !!el.closest('.book-toc') !== inToc) continue;   // 上下只在同一欄裡跳
      const r = el.getBoundingClientRect(), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
      const vx = cx - st.x, vy = cy - st.y;
      const along = vx * dx + vy * dy, across = Math.abs(vx * dy - vy * dx);
      if (along < 8) continue;
      const sc = along + across * 2.2;
      if (sc < score) { score = sc; best = el; }
    }
    if (best) snapTo(best);
    else if (dy) scrollTarget().scrollBy({ top: dy * innerHeight * 0.5, behavior: 'smooth' });
  }
  function snapTo(el) {
    if (!el) return;
    let r = el.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight - 100) { el.scrollIntoView({ block: 'center', behavior: 'instant' }); r = el.getBoundingClientRect(); }
    st.x = clamp(r.left + Math.min(r.width / 2, 40), 2, innerWidth - 2); st.y = clamp((r.top + r.bottom) / 2, 2, innerHeight - 2);
    paint();
  }

  function switchPart(step) {
    const tabs = [...document.querySelectorAll('#sections button[data-part]')].filter(b => !b.classList.contains('pm-out')); if (!tabs.length) return;
    let cur = -1; try { cur = tabs.findIndex(b => b.dataset.part === part); } catch { /* 非單元頁 */ }
    if (cur < 0) cur = Math.max(0, tabs.findIndex(b => b.getAttribute('aria-selected') === 'true' || b.classList.contains('active')));
    const next = tabs[clamp(cur + step, 0, tabs.length - 1)]; if (next && next !== tabs[cur]) { next.click(); say(`Part ${next.dataset.part.toUpperCase()}`, 1200); }
  }

  /* 按鍵觸發：按下時一次，按住超過 0.4 秒後每 0.12 秒重複（十字鍵用） */
  function pressed(pad, i, rep) {
    const now = pad.buttons[i] && pad.buttons[i].pressed, was = st.prev[i];
    if (now && !was) { st.repeat[i] = performance.now() + 400; return true; }
    if (rep && now && performance.now() > st.repeat[i]) { st.repeat[i] = performance.now() + 120; return true; }
    return false;
  }
  const dz = (v, d = 0.18) => Math.abs(v) < d ? 0 : (v - Math.sign(v) * d) / (1 - d);

  function poll() {
    st.raf = requestAnimationFrame(poll);
    const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
    const pad = pads.find(p => p.index === st.idx) || pads.find(p => p.buttons.some(b => b.pressed) || p.axes.some(a => Math.abs(a) > 0.5));
    if (!pad) return;
    if (st.idx !== pad.index) { st.idx = pad.index; st.prev = []; }
    if (!st.active) { st.active = true; ensureUI(); say(`已連接${layout(pad).name}：左搖桿移動、${layout(pad).okLabel} 點擊、按 − 看全部按鍵`, 4500); }
    const L = layout(pad), ax = pad.axes;
    // 左搖桿：游標（加速度曲線，小推精準、大推快速）
    const rx = ax[0] || 0, ryL = ax[1] || 0, mag = Math.hypot(rx, ryL);
    const DZ = 0.16;                                   // 圓形死區：搖桿回中有點偏也不會飄
    const lx = mag > DZ ? rx / mag * (mag - DZ) / (1 - DZ) : 0, ly = mag > DZ ? ryL / mag * (mag - DZ) / (1 - DZ) : 0;
    if (lx || ly) {
      const m = Math.min(1, Math.hypot(lx, ly)), sp = 0.8 + 6 * m + 20 * Math.pow(m, 3);   // 輕推每格不到 2px，推到底很快
      st.x = clamp(st.x + lx / m * sp, 2, innerWidth - 2); st.y = clamp(st.y + ly / m * sp, 2, innerHeight - 2);
      st.moving = true;
      // 推到上下邊緣就順便捲動
      if (st.y <= 4 && ly < 0) scrollTarget().scrollBy({ top: ly * 18, behavior: 'instant' });
      if (st.y >= innerHeight - 4 && ly > 0) scrollTarget().scrollBy({ top: ly * 18, behavior: 'instant' });
      paint();
    } else if (st.moving) { st.moving = false; assist(); }
    // 右搖桿：捲動（單支 Joy-Con 沒有右搖桿，可用 ZL／ZR 或十字鍵）
    const ry = dz(ax[3] || 0, 0.2);
    if (ry) { scrollTarget().scrollBy({ top: Math.sign(ry) * Math.pow(Math.abs(ry), 1.6) * 28, behavior: 'instant' }); paint(); }

    if (pressed(pad, L.ok)) click();
    if (pressed(pad, L.back)) back();
    if (pressed(pad, B.UP, true)) jump(0, -1);
    if (pressed(pad, B.DOWN, true)) jump(0, 1);
    if (pressed(pad, B.LEFT, true)) jump(-1, 0);
    if (pressed(pad, B.RIGHT, true)) jump(1, 0);
    if (pressed(pad, B.L)) switchPart(-1);
    if (pressed(pad, B.R)) switchPart(1);
    if (pressed(pad, B.ZL, true)) { scrollTarget().scrollBy({ top: -innerHeight * 0.8, behavior: 'smooth' }); setTimeout(paint, 300); }
    if (pressed(pad, B.ZR, true)) { scrollTarget().scrollBy({ top: innerHeight * 0.8, behavior: 'smooth' }); setTimeout(paint, 300); }
    if (pressed(pad, B.MINUS)) toggleHelp();
    if (pressed(pad, B.PLUS)) { const t = document.getElementById('pmToggle'); if (t) { t.click(); say(t.getAttribute('aria-pressed') === 'true' ? '練習模式：開' : '練習模式：關', 1500); } else say('這一頁沒有練習模式', 1500); }
    st.prev = pad.buttons.map(b => b.pressed);
  }

  addEventListener('gamepadconnected', e => say(`偵測到手把：${e.gamepad.id.replace(/\(.*?\)/g, '').trim() || '手把'}，按任意鍵開始`, 3500));
  addEventListener('gamepaddisconnected', e => { if (e.gamepad.index === st.idx) { st.idx = null; st.active = false; cursor?.remove(); cursor = null; hoverEl?.classList.remove('gx-hover'); hoverEl = null; say('手把已中斷連線'); } });
  addEventListener('resize', () => { st.x = clamp(st.x, 2, innerWidth - 2); st.y = clamp(st.y, 2, innerHeight - 2); });
  addEventListener('scroll', () => { if (st.active) paint(); }, { passive: true });
  poll();
  window.__pad = { state: st, jump, click, back, switchPart, toggleHelp };
})();
