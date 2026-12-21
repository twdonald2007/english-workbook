/* 手勢控制：用電腦鏡頭追蹤手部（MediaPipe Hand Landmarker）。
   食指指向＝移動游標；拇指捏食指＝點擊；張開手掌放在畫面上方／下方＝往上／往下捲。
   影像只在這台電腦的瀏覽器裡處理，不會上傳。 */
(function () {
  'use strict';
  if (window.__gesture) return;
  const MP_VER = '1.5.0';
  const MP_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}`;
  const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
  const KEY = 'workbook.gesture';
  const CLICKABLE = 'a[href],button,label,input,select,textarea,summary,[role="button"],[tabindex]:not([tabindex="-1"]),.token,.blank';

  let running = false, video = null, stream = null, landmarker = null, raf = 0, lastVideoTime = -1;
  let ui = null, cursor = null, hoverEl = null;
  const st = { x: innerWidth / 2, y: innerHeight / 2, hist: [], pinch: false, pinchFrames: 0, lastClick: 0, mode: 'none', lost: 0, picker: null,
    openRun: 0, shutRun: 0, scrolling: false, palmY: null, vel: 0, coast: 0 };
  const DIR_KEY = 'workbook.gesture-dir';
  let dir = 1; try { dir = localStorage.getItem(DIR_KEY) === '-1' ? -1 : 1; } catch { /* 預設 */ }

  const save = v => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* 不保存 */ } };
  const d2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function buildUI() {
    cursor = document.createElement('div'); cursor.className = 'gx-cursor'; cursor.hidden = true;
    document.body.appendChild(cursor);
    ui = document.createElement('div'); ui.className = 'gx-panel';
    ui.innerHTML = `<div class="gx-cam"><video playsinline muted></video><canvas></canvas></div>
      <div class="gx-side"><p class="gx-status" aria-live="polite">啟動中…</p>
      <p class="gx-help">☝️ 食指移動游標<br>🤏 拇指捏食指＝點擊<br>🖐 張開手掌上下移＝拖動頁面</p>
      <button type="button" class="gx-dir"></button>
      <button type="button" class="gx-stop">關閉手勢</button></div>`;
    document.body.appendChild(ui);
    ui.querySelector('.gx-stop').addEventListener('click', () => stop(true));
    const db = ui.querySelector('.gx-dir');
    const paintDir = () => { db.textContent = dir === 1 ? '手往上＝看下面 ⇅' : '手往上＝看上面 ⇅'; };
    db.addEventListener('click', () => { dir = -dir; try { localStorage.setItem(DIR_KEY, String(dir)); } catch { /* 不保存 */ } paintDir(); });
    paintDir();
    video = ui.querySelector('video');
  }
  const status = t => { if (ui) ui.querySelector('.gx-status').textContent = t; };

  async function start() {
    if (running) return;
    running = true; save(true); buildUI(); paintButton();
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('這個瀏覽器不能使用鏡頭');
      status('請允許使用鏡頭…');
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
      if (!running) return stopTracks();
      video.srcObject = stream; await video.play();
      status('載入手部追蹤模型…（第一次需要幾秒）');
      const { FilesetResolver, HandLandmarker } = await import(`${MP_URL}/vision_bundle.mjs`);
      const files = await FilesetResolver.forVisionTasks(`${MP_URL}/wasm`);
      const opts = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: d }, runningMode: 'VIDEO', numHands: 1,
        minHandDetectionConfidence: 0.6, minHandPresenceConfidence: 0.6, minTrackingConfidence: 0.5 });
      try { landmarker = await HandLandmarker.createFromOptions(files, opts('GPU')); }
      catch { landmarker = await HandLandmarker.createFromOptions(files, opts('CPU')); }
      if (!running) return;
      status('把手舉到鏡頭前');
      loop();
    } catch (err) {
      const msg = err && err.name === 'NotAllowedError' ? '沒有鏡頭權限：請在網址列旁允許使用鏡頭，再按一次「手勢」'
        : err && err.name === 'NotFoundError' ? '找不到鏡頭' : `無法啟動：${err && err.message || err}`;
      status(msg); stopTracks(); running = false; save(false); paintButton();
    }
  }

  function stopTracks() { stream?.getTracks().forEach(t => t.stop()); stream = null; }
  function stop(byUser) {
    running = false; cancelAnimationFrame(raf); stopTracks();
    landmarker?.close?.(); landmarker = null;
    ui?.remove(); cursor?.remove(); ui = cursor = null; setHover(null); closePicker();
    if (byUser) save(false);
    paintButton();
  }

  function loop() {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (!landmarker || video.readyState < 2 || video.currentTime === lastVideoTime) return;
    lastVideoTime = video.currentTime;
    let res; try { res = landmarker.detectForVideo(video, performance.now()); } catch { return; }
    const lm = res && res.landmarks && res.landmarks[0];
    drawPreview(lm);
    handle(lm);
  }

  function drawPreview(lm) {
    const c = ui && ui.querySelector('canvas'); if (!c) return;
    const w = c.width = c.clientWidth, h = c.height = c.clientHeight, g = c.getContext('2d');
    g.clearRect(0, 0, w, h); if (!lm) return;
    g.fillStyle = st.pinch ? '#2E7D4F' : '#7A1F3D';
    for (const [i, p] of lm.entries()) { if (i % 4 && i !== 4 && i !== 8) continue; g.beginPath(); g.arc((1 - p.x) * w, p.y * h, i === 8 || i === 4 ? 4 : 2.5, 0, 7); g.fill(); }
  }

  /* 核心判斷，獨立出來方便測試 */
  function handle(lm) {
    if (!lm) {
      coast();
      if (st.lost > 8) { st.scrolling = false; st.palmY = null; st.openRun = 0; }
      if (++st.lost > 8) { cursor && (cursor.hidden = true); setHover(null); st.mode = 'none'; status('把手舉到鏡頭前'); }
      return;
    }
    st.lost = 0;
    const size = d2(lm[0], lm[9]) || 0.1;
    const ext = [[8, 6], [12, 10], [16, 14], [20, 18]].map(([t, p]) => d2(lm[t], lm[0]) > d2(lm[p], lm[0]) * 1.1);
    const pinchR = d2(lm[4], lm[8]) / size;
    const open = ext.every(Boolean) && pinchR > 0.55;

    // 張手／合手要連續幾格才切換，避免游標和捲動互相跳
    if (open && !st.pinch) { st.openRun++; st.shutRun = 0; } else { st.shutRun++; st.openRun = 0; }
    if (!st.scrolling && st.openRun >= 3) { st.scrolling = true; st.palmY = null; st.vel = 0; }
    else if (st.scrolling && st.shutRun >= 3) { st.scrolling = false; st.coast = st.vel; st.hist = []; }
    if (st.scrolling) { scrollMode(lm); return; }
    if (st.openRun > 0) { showCursor(); return; }        // 正在張開手：先別移動游標
    coast();

    st.mode = 'point';
    // 鏡頭畫面左右相反；只用畫面中間一塊，手不用伸到邊緣
    const tx = clamp(((1 - lm[8].x) - 0.18) / 0.64, 0, 1) * innerWidth;
    const ty = clamp((lm[8].y - 0.12) / 0.58, 0, 1) * innerHeight;
    const speed = Math.hypot(tx - st.x, ty - st.y);
    const a = clamp(speed / 120, 0.18, 0.75);           // 慢動作更穩，快動作更跟手
    if (!st.pinch) { st.x += (tx - st.x) * a; st.y += (ty - st.y) * a; }
    st.hist.push({ x: st.x, y: st.y }); if (st.hist.length > 6) st.hist.shift();

    // 捏合判斷（有遲滯，避免抖動誤觸）
    if (!st.pinch && pinchR < 0.3) {
      if (++st.pinchFrames >= 2) {
        st.pinch = true; st.pinchFrames = 0;
        const p = st.hist[0] || st;                       // 用捏下去前的位置，避免捏的動作把游標拉走
        st.x = p.x; st.y = p.y;
        if (performance.now() - st.lastClick > 450) { st.lastClick = performance.now(); clickAt(st.x, st.y); }
      }
    } else if (st.pinch && pinchR > 0.45) { st.pinch = false; }
    else if (!st.pinch) st.pinchFrames = 0;

    showCursor();
    status(st.pinch ? '點擊' : '移動游標');
  }

  function scrollMode(lm) {
    st.mode = 'scroll'; st.pinch = false;
    // 手掌中心（腕、四指根部平均），再平滑一次
    const raw = [0, 5, 9, 13, 17].reduce((a, i) => a + lm[i].y, 0) / 5;
    if (st.palmY === null) { st.palmY = raw; st.vel = 0; }
    const prev = st.palmY;
    st.palmY += (raw - st.palmY) * 0.55;
    let dy = st.palmY - prev;
    if (Math.abs(dy) < 0.0025) dy = 0;                 // 手輕微抖動不捲
    const px = -dy * innerHeight * 2.4 * dir;          // 手移動畫面高度的 1/2.4 ≈ 捲一整頁
    st.vel = st.vel * 0.6 + px * 0.4;
    if (px) scrollTarget().scrollBy({ top: px, behavior: 'instant' });
    if (cursor) { cursor.hidden = false; cursor.className = 'gx-cursor gx-scroll'; cursor.dataset.dir = px < 0 ? 'up' : px > 0 ? 'down' : ''; cursor.style.transform = `translate(${st.x}px,${st.y}px)`; }
    setHover(null);
    status(px ? (px > 0 ? '往下捲' : '往上捲') : '拖動頁面中（握拳或伸食指停止）');
  }

  /* 放開手掌後順勢滑一小段 */
  function coast() {
    if (Math.abs(st.coast) < 1) { st.coast = 0; return; }
    scrollTarget().scrollBy({ top: st.coast, behavior: 'instant' });
    st.coast *= 0.82;
  }

  function scrollTarget() {
    let el = elementAt(st.x, st.y);
    while (el && el !== document.body) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 4) return el;
      el = el.parentElement;
    }
    return window;
  }

  function elementAt(x, y) { return document.elementFromPoint(clamp(x, 1, innerWidth - 2), clamp(y, 1, innerHeight - 2)); }

  function showCursor() {
    if (!cursor) return;
    cursor.hidden = false; cursor.className = 'gx-cursor' + (st.pinch ? ' gx-down' : '');
    cursor.style.transform = `translate(${st.x}px,${st.y}px)`;
    const el = elementAt(st.x, st.y);
    setHover(el && el.closest(CLICKABLE));
  }
  function setHover(el) {
    if (hoverEl === el) return;
    hoverEl?.classList.remove('gx-hover'); hoverEl = el; hoverEl?.classList.add('gx-hover');
  }

  function clickAt(x, y) {
    const raw = elementAt(x, y); if (!raw) return;
    const el = raw.closest(CLICKABLE) || raw;
    if (st.picker) { if (!el.closest('.gx-picker')) closePicker(); else { el.click(); return; } }
    if (el.matches('select')) { openPicker(el); return; }
    if (el.matches('input[type="text"],input:not([type]),input[type="search"],input[type="number"],textarea')) {
      el.focus(); el.click(); flash(el); status('已選取輸入框，可用鍵盤打字'); return;
    }
    const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, view: window };
    raw.dispatchEvent(new PointerEvent('pointerdown', { ...o, pointerType: 'mouse', isPrimary: true }));
    raw.dispatchEvent(new MouseEvent('mousedown', o));
    raw.dispatchEvent(new PointerEvent('pointerup', { ...o, pointerType: 'mouse', isPrimary: true }));
    raw.dispatchEvent(new MouseEvent('mouseup', o));
    if (typeof el.focus === 'function') el.focus({ preventScroll: true });
    el.click(); flash(el);
  }
  function flash(el) { el.classList.add('gx-flash'); setTimeout(() => el.classList.remove('gx-flash'), 260); }

  /* 下拉選單：瀏覽器不讓程式直接打開，改成大按鈕清單 */
  function openPicker(sel) {
    closePicker();
    const box = document.createElement('div'); box.className = 'gx-picker';
    box.innerHTML = `<div class="gx-picker-card"><p>選一個：</p>${[...sel.options].map((o, i) =>
      `<button type="button" data-i="${i}"${o.selected ? ' aria-current="true"' : ''}>${o.textContent.replace(/[<&]/g, c => c === '<' ? '&lt;' : '&amp;') || '（空白）'}</button>`).join('')}
      <button type="button" class="gx-cancel">取消</button></div>`;
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.i !== undefined) { sel.selectedIndex = Number(b.dataset.i); sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); }
      closePicker();
    });
    document.body.appendChild(box); st.picker = box;
  }
  function closePicker() { st.picker?.remove(); st.picker = null; }

  /* 頂部列的「手勢」按鈕 */
  function paintButton() {
    const b = document.querySelector('.gx-toggle'); if (!b) return;
    b.setAttribute('aria-pressed', String(running)); b.classList.toggle('on', running);
  }
  function addButton() {
    const bar = document.querySelector('.site-bar'); if (!bar || bar.querySelector('.gx-toggle')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'gx-toggle';
    b.title = '用鏡頭手勢控制：食指移動、捏手指點擊、張開手掌捲動';
    b.innerHTML = '<span aria-hidden="true">✋</span><span class="gx-label">手勢</span>';
    b.addEventListener('click', () => running ? stop(true) : start());
    const ts = bar.querySelector('.text-size'); ts ? ts.before(b) : bar.appendChild(b);
    paintButton();
  }

  window.__gesture = { start, stop, handle, state: st, addButton };
  addButton();
  let on = false; try { on = localStorage.getItem(KEY) === '1'; } catch { /* 不保存 */ }
  if (on) start();
  document.addEventListener('visibilitychange', () => { if (document.hidden && running) { stop(false); } else if (!document.hidden && !running) { try { if (localStorage.getItem(KEY) === '1') start(); } catch { /* 不保存 */ } } });
})();
