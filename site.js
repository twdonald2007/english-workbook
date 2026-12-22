/* 全站共用導覽：每頁同一條頂部導覽、移除各頁不一致的導覽列、回到頂端、記住上次練習。 */
(function () {
  'use strict';
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const UNITS = Array.from({ length: 11 }, (_, i) => i + 1);
  const GLOBAL = new Set(['index.html', 'final.html', 'confucius-quiz.html', 'readings.html', 'readings-confucius.html', 'readings-teacher.html', 'analysis.html', 'word-parts.html',
    'word-parts-2.html', 'review.html', 'mistakes.html', ...UNITS.map(u => `unit${u}.html`)]);
  const cur = href => (href === here ? ' aria-current="page"' : '');
  const unitMatch = here.match(/^unit(\d+)\.html$/);

  function bar() {
    const unitLinks = UNITS.map(u => `<a href="unit${u}.html"${cur(`unit${u}.html`)}>Unit ${u}</a>`).join('');
    const unitLabel = unitMatch ? `Unit ${unitMatch[1]}` : '單元';
    const inUnits = unitMatch || here === 'review.html';
    const inWP = here.startsWith('word-parts');
    return `<nav class="site-bar" aria-label="網站導覽"><a class="brand" href="index.html">英文練習室</a><div class="crumb"><span class="sep">/</span><b id="crumbTitle"></b></div><div class="site-links">
<a href="index.html"${cur('index.html')}>首頁</a>
<a href="final.html"${cur('final.html')}>期末範圍</a>
<a href="confucius-quiz.html"${cur('confucius-quiz.html')}>Confucius 小測</a>
<details${inUnits ? ' class="here"' : ''}><summary>${unitLabel}</summary><div class="site-menu grid">${unitLinks}<span class="sep"></span><small>Unit 2–5 紙本批改</small><a href="review.html"${cur('review.html')} style="grid-column:1/-1">紙本閱卷室</a></div></details>
<details${inWP ? ' class="here"' : ''}><summary>Word Parts</summary><div class="site-menu"><a href="word-parts.html"${cur('word-parts.html')}>Word Parts I</a><a href="word-parts-2.html"${cur('word-parts-2.html')}>Word Parts II</a></div></details>
<a href="readings-confucius.html"${cur('readings-confucius.html')}>Confucius 文章</a>
<a href="readings-teacher.html"${cur('readings-teacher.html')}>As a teacher</a>
<a href="mistakes.html"${cur('mistakes.html')}>錯題重練</a>
<a href="analysis.html"${cur('analysis.html')}>學習分析</a>
</div><div class="text-size" role="group" aria-label="字級"><button type="button" data-size="-1" aria-label="字體縮小">A−</button><span id="textSizeLabel"></span><button type="button" data-size="1" aria-label="字體放大">A+</button></div></nav>`;
  }

  function tidyOldNav() {
    document.querySelectorAll('.practice-nav, .practice-units, header nav.nav').forEach(n => n.remove());
    document.querySelectorAll('.top-links').forEach(nav => {
      nav.querySelectorAll('a').forEach(a => {
        const href = (a.getAttribute('href') || '').toLowerCase();
        if (!href.includes('#') && GLOBAL.has(href)) a.remove();
      });
      if (!nav.querySelector('a')) nav.remove();
    });
  }

  function recordMenu() {
    const hist = document.getElementById('historyBtn');
    if (!hist) return;
    const box = hist.closest('.toolbar'); if (!box) return;
    const menu = document.createElement('details'); menu.className = 'rec-menu';
    menu.innerHTML = '<summary>紀錄與備份</summary><div></div>';
    const inner = menu.querySelector('div');
    ['historyBtn', 'exportBtn', 'importLabel', 'importFile'].forEach(id => { const el = document.getElementById(id); if (el) inner.appendChild(el); });
    box.appendChild(menu);
    inner.addEventListener('click', e => { if (e.target.closest('button,label') && e.target.id !== 'importLabel') menu.open = false; });
  }

  function closeMenusOnOutsideClick() {
    document.addEventListener('click', e => {
      document.querySelectorAll('.site-links details[open], .rec-menu[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
    });
    document.querySelectorAll('.site-links details').forEach(d => d.addEventListener('toggle', () => {
      if (d.open) document.querySelectorAll('.site-links details[open]').forEach(o => { if (o !== d) o.open = false; });
    }));
  }

  function toTop() {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'to-top'; b.setAttribute('aria-label', '回到頂端'); b.textContent = '↑';
    b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(b);
    const onScroll = () => b.classList.toggle('show', window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (document.querySelector('.submit-bar')) document.body.classList.add('has-submit');
  }

  function rememberVisit() {
    if (['index.html', 'analysis.html', 'final.html'].includes(here)) return;
    const title = (document.querySelector('h1')?.textContent || document.title).trim();
    try { localStorage.setItem('workbook.last-visit', JSON.stringify({ href: here, title, at: new Date().toISOString() })); } catch { /* 預覽環境不保存 */ }
  }

  function primaryButtons() {
    document.querySelectorAll('button.grade').forEach(b => b.classList.add('primary'));
  }

  /* 左側目錄（寬螢幕）：全站章節，目前這頁展開小節。 */
  function tocHTML() {
    const MID_KEY = 'workbook.toc.midterm-open';
    const unitNo = (here.match(/^unit(\d+)\.html$/) || [])[1];
    let midOpen = (unitNo && Number(unitNo) <= 5) || here === 'review.html';
    if (!midOpen) { try { midOpen = localStorage.getItem(MID_KEY) === '1'; } catch { /* 不保存 */ } }
    const L = (href, text) => `<a href="${href}"${href === here ? ' class="cur" aria-current="page"' : ''}>${text}</a><div class="sub" data-for="${href}"></div>`;
    return `<aside class="book-toc" aria-label="目錄">
<div class="toc-h">開始</div>${L('index.html', '首頁')}${L('final.html', '期末範圍')}
<div class="toc-h">CYV 課本</div><details class="toc-group"${midOpen ? ' open' : ''}><summary>期中範圍 Unit 1–5</summary>${UNITS.filter(u => u <= 5).map(u => L(`unit${u}.html`, `Unit ${u}`)).join('')}${L('review.html', 'Unit 2–5 紙本閱卷室')}<a href="confucius-quiz.html#midterm">期中考對比分析</a></details><div class="toc-label">期末範圍</div>${UNITS.filter(u => u >= 6).map(u => L(`unit${u}.html`, `Unit ${u}`)).join('')}
<div class="toc-h">Word Parts</div>${L('word-parts.html', 'Word Parts I')}${L('word-parts-2.html', 'Word Parts II')}
<div class="toc-h">指定閱讀</div>${L('readings-confucius.html', 'Confucius 文章')}${L('readings-teacher.html', 'As a teacher 文章')}${L('confucius-quiz.html', 'Confucius 小測')}
<div class="toc-h">複習</div>${L('mistakes.html', '錯題本')}${L('analysis.html', '學習分析')}
</aside>`;
  }
  function bookLayout() {
    const bar = document.querySelector('.site-bar');
    const keep = new Set(['SCRIPT', 'STYLE']);
    const wrap = document.createElement('div'); wrap.className = 'book-layout';
    wrap.innerHTML = tocHTML();
    const main = document.createElement('div'); main.className = 'book-main';
    [...document.body.children].forEach(el => {
      if (el === bar || keep.has(el.tagName) || el.classList.contains('submit-bar') || el.classList.contains('to-top')) return;
      main.appendChild(el);
    });
    wrap.appendChild(main); bar.after(wrap);
    wrap.querySelector('.toc-group')?.addEventListener('toggle', e => { try { localStorage.setItem('workbook.toc.midterm-open', e.target.open ? '1' : '0'); } catch { /* 不保存 */ } });
    const title = (document.querySelector('.book-main h1')?.textContent || document.title).trim();
    document.getElementById('crumbTitle').textContent = title;
    const sub = wrap.querySelector(`.sub[data-for="${here}"]`); if (!sub) return;
    const parts = () => document.querySelectorAll('#sections button[data-part]');
    if (parts().length) {
      const fill = () => {
        sub.innerHTML = [...parts()].map(b => `<button type="button" data-part="${b.dataset.part}" class="${b.getAttribute('aria-current') === 'true' ? 'on' : ''}">${(b.getAttribute('aria-label') || b.textContent).replace(/\s*·\s*/, '　')}</button>`).join('');
      };
      fill();
      sub.addEventListener('click', e => { const t = e.target.closest('button'); if (t) document.querySelector(`#sections button[data-part="${t.dataset.part}"]`)?.click(); });
      new MutationObserver(fill).observe(document.getElementById('sections'), { subtree: true, attributes: true, attributeFilter: ['aria-current'], childList: true });
      return;
    }
    const anchors = [...document.querySelectorAll('.book-main .toc a[href^="#"], .book-main .wp-nav a[href^="#"]')];
    sub.innerHTML = anchors.map(a => `<a href="${a.getAttribute('href')}">${a.textContent.trim()}</a>`).join('');
  }

  const SIZES = [1, 1.08, 1.15, 1.25, 1.35, 1.5];
  function textSize() {
    const root = document.documentElement, label = document.getElementById('textSizeLabel');
    const current = () => parseFloat(getComputedStyle(root).getPropertyValue('--site-zoom')) || 1;
    const show = () => { label.textContent = `${Math.round(current() * 100)}%`; };
    let saved = null; try { saved = parseFloat(localStorage.getItem('workbook.text-size')); } catch { /* 不保存 */ }
    if (saved) root.style.setProperty('--site-zoom', String(saved));
    show();
    document.querySelectorAll('.text-size button').forEach(b => b.addEventListener('click', () => {
      const now = current(), step = Number(b.dataset.size);
      let i = SIZES.findIndex(v => v >= now - 0.001); if (i < 0) i = SIZES.length - 1;
      if (step < 0 && SIZES[i] > now + 0.001) i--;
      const next = SIZES[Math.min(SIZES.length - 1, Math.max(0, (SIZES[i] === now || Math.abs(SIZES[i] - now) < 0.001 ? i + step : i)))];
      root.style.setProperty('--site-zoom', String(next));
      try { localStorage.setItem('workbook.text-size', String(next)); } catch { /* 不保存 */ }
      show();
    }));
  }

  /* ---------- 手機與平板：側邊目錄抽屜、可收合字庫、表格橫向捲動 ---------- */
  function mobileUI() {
    const bar = document.querySelector('.site-bar'), toc = document.querySelector('.book-toc');
    if (bar && toc) {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'toc-toggle'; btn.setAttribute('aria-label', '開啟目錄'); btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span></span><span></span><span></span>';
      bar.prepend(btn);
      const shade = document.createElement('div'); shade.className = 'toc-shade'; document.body.appendChild(shade);
      const close = document.createElement('button'); close.type = 'button'; close.className = 'toc-close'; close.textContent = '關閉 ✕';
      toc.prepend(close);
      const set = open => { document.body.classList.toggle('toc-open', open); btn.setAttribute('aria-expanded', String(open)); };
      btn.addEventListener('click', () => set(!document.body.classList.contains('toc-open')));
      shade.addEventListener('click', () => set(false)); close.addEventListener('click', () => set(false));
      toc.addEventListener('click', e => { if (e.target.closest('a,.sub button')) set(false); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
      const cur = toc.querySelector('a.cur'); if (cur) cur.setAttribute('aria-current', 'page');
    }
    document.querySelectorAll('.book-main table').forEach(t => {
      if (t.closest('.table-scroll')) return;
      const w = document.createElement('div'); w.className = 'table-scroll'; t.before(w); w.appendChild(t);
    });
    if (document.getElementById('bank')) {
      let min = false; try { min = localStorage.getItem('workbook.bank-min') === '1'; } catch { /* 不保存 */ }
      const apply = () => document.body.classList.toggle('bank-min', min);
      document.addEventListener('click', e => {
        if (!e.target.closest('.bank-title') || !window.matchMedia('(max-width:760px)').matches) return;
        min = !min; apply(); try { localStorage.setItem('workbook.bank-min', min ? '1' : '0'); } catch { /* 不保存 */ }
      });
      apply();
    }
  }

  /* 手勢控制：按鈕在頂部列，程式等需要時才載入 */
  function gestureLoader() {
    if (!document.querySelector('.site-bar') || document.querySelector('script[data-gesture]')) return;
    const s = document.createElement('script'); s.src = 'gesture.js?v=85e558b2'; s.defer = true; s.dataset.gesture = '1';
    document.body.appendChild(s);
    const g = document.createElement('script'); g.src = 'gamepad.js?v=55bc19a6'; g.defer = true;   // Switch／一般手把
    document.body.appendChild(g);
  }

  function init() {
    document.body.insertAdjacentHTML('afterbegin', bar());
    textSize(); tidyOldNav(); recordMenu(); bookLayout(); closeMenusOnOutsideClick(); toTop(); rememberVisit(); primaryButtons(); mobileUI(); gestureLoader();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
