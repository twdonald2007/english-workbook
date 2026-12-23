/* 期末閱讀文章：字彙、期中考格式練習。練習句均為自編改寫，不轉載原文。 */
(function () {
  'use strict';
  const STORE = 'workbook.readings.answers';
  const ARTICLES = [
    {
      id: 'confucius',
      title: 'For East Asian students, ‘Confucius made me do it’ is no excuse',
      meta: 'Shaun O’Dwyer（九州大學副教授）· The Japan Times「Learning Curve」專欄 · 2017-07-12',
      source: '<a href="sources/Confucius-made-me-do-it.pdf" target="_blank" rel="noopener">開啟 COOL 上的 PDF</a>',
      vocab: [
        ['proclivity', 'n.', '（不好的）傾向', '文中指理論家假設東亞學生有「抄襲傾向」。'],
        ['deference', 'n.', '順從、尊敬', 'deference to teachers：過度尊師、不敢質疑。'],
        ['manifestation', 'n.', '表現、顯現', '把各種行為說成儒家影響的「表現」。'],
        ['collectivist', 'adj.', '集體主義的', '重視群體和諧、壓抑個人意見。'],
        ['wax and wane', 'phr.', '盛衰起落', '小標題：人們的看法時盛時衰。'],
        ['alleged', 'adj.', '據稱的、被指稱的', 'alleged Confucian influence：所謂的儒家影響（作者不認同）。'],
        ['rote-learn', 'v.', '死記硬背', '古代學子背誦儒家經典應考。'],
        ['gruelling / grueling', 'adj.', '極累人的', '形容層層科舉考試。'],
        ['meritocratic', 'adj.', '唯才是用的', '日本藩校考試其實沒那麼看實力。'],
        ['revamp', 'v.', '翻新、改造', '日本學者用西方哲學改造儒學。'],
        ['filial piety', 'n.', '孝道', '被政治人物用來灌輸民族情感的價值之一。'],
        ['instil / instill', 'v.', '逐漸灌輸', 'instill nationalist sentiment：灌輸民族主義。'],
        ['rebuke', 'v.', '斥責', '儒者斥責失德的君王。'],
        ['tyrannical', 'adj.', '暴虐的', '孟子認為暴君可被推翻。'],
        ['dissent', 'n.', '異議', '即使是官方教條也有異議空間。'],
        ['homage', 'n.', '敬意、致敬', 'pay homage to：理論家說抄襲是向前輩致敬。'],
        ['allusion', 'n.', '暗引、典故', '有禮的引用，與 literary theft 對照。'],
        ['coveted', 'adj.', '人人渴望的', '考生想騙取的功名。'],
        ['tacitly condone', 'phr.', '默許', '機構默許抄襲才是主因。'],
        ['incentive', 'n.', '誘因', '誘因夠大時任何人都更可能抄襲。'],
        ['in flux', 'phr.', '變動中', '東亞教育制度仍在變動。'],
        ['conform to', 'v.', '符合、順從', '學生不太符合「亞洲學習者」的刻板印象。'],
        ['stereotype', 'n.', '刻板印象', '標題的核心：別把 15 億人刻板化。'],
        ['propriety', 'n.', '禮節、得體', 'ritual propriety：傳統禮儀。']
      ],
      choose: [
        ['Some theorists claim that East Asian students show excessive ____ to teachers and rarely question them.', ['deference', 'reference'], 'deference', 'deference to 是順從、尊敬；reference to 是提及。'],
        ['The author argues that this so-called Confucian influence is only an ____ cause, not a proven one.', ['alleged', 'allied'], 'alleged', 'alleged 是「據稱的」，表示作者不接受這個說法。'],
        ['For centuries, candidates had to ____ the Confucian classics in order to pass the civil service examinations.', ['rote-learn', 'role-play'], 'rote-learn', 'rote-learn 是死記硬背。'],
        ['Early Confucians did not hesitate to ____ princes who failed to live up to moral standards.', ['rebuke', 'rebuild'], 'rebuke', 'rebuke 是斥責。'],
        ['Ancient scholars could tell the difference between a respectful ____ and literary theft.', ['allusion', 'illusion'], 'allusion', 'allusion 是暗引、典故；illusion 是錯覺。'],
        ['According to the writer, plagiarism spreads when institutions ____ condone it.', ['tacitly', 'tactfully'], 'tacitly', 'tacitly condone 是默許；tactfully 是圓滑地。'],
        ['East Asia’s education systems are still in ____, so old labels no longer fit.', ['flux', 'flex'], 'flux', 'in flux 是處於變動中。'],
        ['Political leaders used values such as loyalty and filial piety to ____ nationalist feelings in schoolchildren.', ['instill', 'install'], 'instill', 'instill feelings 是灌輸情感；install 是安裝。']
      ],
      bank: {
        words: ['coveted', 'dissent', 'incentive', 'meritocratic', 'proclivity', 'revamp', 'stereotype', 'tyrannical', 'manifestation', 'propriety'],
        items: [
          ['Some teachers believe Asian learners have a natural ____ for copying other people’s work.', 'proclivity', '名詞；a proclivity for 是（不好的）傾向。'],
          ['Each habit of the students was treated as a ____ of an ancient cultural influence.', 'manifestation', 'a manifestation of 是……的表現。'],
          ['Inoue Tetsujiro tried to ____ Confucianism as a modern academic philosophy.', 'revamp', 'tried to 後用原形；revamp 是翻新改造。'],
          ['Recent research suggests that samurai academy examinations were less ____ than people once thought.', 'meritocratic', '形容詞；less meritocratic 是沒那麼唯才是用。'],
          ['Mencius suggested that the most ____ rulers could be removed from power.', 'tyrannical', '形容詞修飾 rulers：暴虐的。'],
          ['Even when Confucianism became state doctrine, there was still room for ____.', 'dissent', 'room for dissent 是有提出異議的空間。'],
          ['Candidates tried to bribe or cheat their way to a ____ diploma.', 'coveted', '形容詞；人人想要的文憑。'],
          ['People of any culture copy more when the ____ to do so is strong.', 'incentive', 'the incentive to do 是做某事的誘因。'],
          ['Teachers should ask students about their schooling instead of relying on a ____ about “Asian learners.”', 'stereotype', 'a stereotype about 是關於……的刻板印象。'],
          ['Watching students joke and “talk rough” showed the author that ritual ____ is not what it used to be.', 'propriety', 'ritual propriety 是傳統禮節。']
        ]
      }
    }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { saved = {}; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch { /* 預覽環境不保存 */ } };
  const norm = s => String(s ?? '').normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").trim().replace(/\s+/g, ' ');
  const accepts = (want, got) => {
    const g = norm(got);
    return want.split(' / ').some(w => norm(w) === g) || (want === 'recognisable' && g === 'recognizable');
  };

  /* 選項順序依題號打亂（每次開啟都一樣），正確答案不會固定在第一個。 */
  function shuffled(list, seed) {
    let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    const out = [...list];
    for (let k = out.length - 1; k > 0; k--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (k + 1); [out[k], out[j]] = [out[j], out[k]]; }
    return out;
  }
  function articleHTML(a) {
    const voc = a.vocab.map(([w, pos, zh, ctx]) => `<tr><th lang="en">${esc(w)}</th><td class="pos">${pos}</td><td>${esc(zh)}</td><td class="ctx">${esc(ctx)}</td></tr>`).join('');
    const choose = a.choose.map(([s, opts0, ans, why], i) => {
      const id = `${a.id}-c${i}`, opts = shuffled(opts0, id + 'a');
      return `<li class="rd-q" data-id="${id}" data-answer="${esc(ans)}" data-kind="choose"><p lang="en">${esc(s).replace('____', '<span class="gap">____</span>')}</p><div class="opts">${opts.map(o => `<label><input type="radio" name="${id}" value="${esc(o)}"${saved[id] === o ? ' checked' : ''}> <span lang="en">${esc(o)}</span></label>`).join('')}</div><p class="why" hidden>${esc(why)}</p></li>`;
    }).join('');
    const bank = a.bank.items.map(([s, ans, why], i) => {
      const id = `${a.id}-b${i}`;
      return `<li class="rd-q" data-id="${id}" data-answer="${esc(ans)}" data-kind="bank"><p lang="en">${esc(s).replace('____', `<input type="text" class="blank" autocomplete="off" spellcheck="false" aria-label="第 ${i + 1} 題答案" value="${esc(saved[id] || '')}">`)} <button type="button" class="btn check">對答案</button></p><p class="why" hidden>答案：<strong lang="en">${esc(ans)}</strong>。${esc(why)}</p></li>`;
    }).join('');
    return `<article class="rd" id="${a.id}">
<header class="rd-head"><div class="eyebrow">READING · 期末範圍</div><h2 lang="en">${esc(a.title)}</h2><p class="meta">${esc(a.meta)} · ${a.source}</p></header>
<section class="rd-block"><h3>關鍵字彙（${a.vocab.length} 個）</h3><div class="tbl"><table><thead><tr><th>字詞</th><th>詞性</th><th>中文</th><th>在文中的用法</th></tr></thead><tbody>${voc}</tbody></table></div></section>
<section class="rd-block practice" data-article="${a.id}"><h3>期中考格式練習</h3><p class="hint">期中考把指定閱讀的句子放進 CYV 題型。以下句子是依文章內容自編，練同一批字。選擇題選了就顯示答案；填空題打完按「對答案」或 Enter。</p>
<h4>Part A · Choose the right word</h4><ol class="rd-list">${choose}</ol>
<h4>Part B · 字庫填空（可能要改字形）</h4><p class="bankline" lang="en">${a.bank.words.map(esc).join(' / ')}</p><ol class="rd-list">${bank}</ol>
<div class="rd-actions"><button type="button" class="btn grade">計算總分</button><button type="button" class="btn reset">清除作答</button><span class="rd-score" role="status" aria-live="polite"></span></div>
</section></article>`;
  }

  function reveal(li) {
    const want = li.dataset.answer, kind = li.dataset.kind;
    const val = kind === 'bank' ? li.querySelector('input.blank').value : ((li.querySelector('input:checked') || {}).value || '');
    const ok = accepts(want, val);
    li.classList.toggle('right', ok); li.classList.toggle('wrong', !ok);
    li.querySelector('.why').hidden = false;
    saved[`${li.dataset.id}-shown`] = true; save();
    return ok;
  }
  function unreveal(li) {
    li.classList.remove('right', 'wrong'); li.querySelector('.why').hidden = true;
    delete saved[`${li.dataset.id}-shown`]; save();
  }

  function grade(sec) {
    let got = 0, total = 0;
    sec.querySelectorAll('.rd-q').forEach(li => {
      const want = li.dataset.answer, kind = li.dataset.kind;
      let val = '';
      if (kind === 'bank') val = li.querySelector('input').value;
      else val = (li.querySelector('input:checked') || {}).value || '';
      const ok = kind === 'quiz' ? val === want : accepts(want, val);
      total++; got += ok ? 1 : 0;
      li.classList.toggle('right', ok); li.classList.toggle('wrong', !ok);
      li.querySelector('.why').hidden = false;
    });
    const out = sec.querySelector('.rd-score');
    out.textContent = `得分 ${got}／${total}`;
    saved[`${sec.dataset.article}-score`] = { got, total, at: new Date().toISOString() };
    save();
  }

  function init() {
    const root = $('#articles');
    root.innerHTML = ARTICLES.map(articleHTML).join('');
    root.addEventListener('change', e => {
      const li = e.target.closest('.rd-q'); if (!li) return;
      saved[li.dataset.id] = e.target.value; save();
      if (e.target.type === 'radio') reveal(li);
    });
    root.addEventListener('input', e => {
      const li = e.target.closest('.rd-q'); if (!li || !e.target.matches('.blank')) return;
      saved[li.dataset.id] = e.target.value; save();
      if (!li.querySelector('.why').hidden) unreveal(li);
    });
    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || !e.target.matches('.blank')) return;
      const li = e.target.closest('.rd-q'); if (!li) return;
      e.preventDefault(); reveal(li);
    });
    root.addEventListener('click', e => {
      if (e.target.matches('.check')) { const li = e.target.closest('.rd-q'); if (li) reveal(li); return; }
      const sec = e.target.closest('.practice'); if (!sec) return;
      if (e.target.matches('.grade')) grade(sec);
      if (e.target.matches('.reset')) {
        sec.querySelectorAll('.rd-q').forEach(li => {
          delete saved[li.dataset.id]; delete saved[`${li.dataset.id}-shown`]; li.classList.remove('right', 'wrong'); li.querySelector('.why').hidden = true;
          li.querySelectorAll('input').forEach(i => { if (i.type === 'text') i.value = ''; else i.checked = false; });
        });
        delete saved[`${sec.dataset.article}-score`]; save();
        sec.querySelector('.rd-score').textContent = '';
      }
    });
    root.querySelectorAll('.rd-q').forEach(li => { if (saved[`${li.dataset.id}-shown`]) reveal(li); });
    ARTICLES.forEach(a => {
      const s = saved[`${a.id}-score`];
      if (s) $(`#${a.id} .rd-score`).textContent = `上次得分 ${s.got}／${s.total}`;
    });
    const hash = location.hash.slice(1);
    if (hash && document.getElementById(hash)) document.getElementById(hash).scrollIntoView();
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { ARTICLES, accepts };
  else document.addEventListener('DOMContentLoaded', init);
})();
