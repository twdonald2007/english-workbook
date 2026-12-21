'use strict';
/* Word Parts II (Olsen, Academic Vocabulary, Chapter 11). Answers follow the supplied answer key. */
const WP2 = {
  parts: [
    {part: 'ex-', kind: '字首', meaning: 'out, out of, former', zh: '向外、出自、前任', examples: 'export · 出口（把貨物運出國外）；exclude · 排除在外'},
    {part: 'per-', kind: '字首', meaning: 'through, throughout, completely', zh: '穿過、遍及、完全', examples: 'pervasive · 遍布的；perform · 完成、執行'},
    {part: 'sym-', kind: '字首', meaning: 'with, together', zh: '一起、共同', examples: 'symbiotic · 共生的；symphony · 交響樂（各種聲音合在一起）'},
    {part: '-flu-, -flux-', kind: '字根', meaning: 'to flow', zh: '流動', examples: 'affluence · 富裕（財富流向）；influx · 湧入'},
    {part: '-her-, -hes-', kind: '字根', meaning: 'to stick', zh: '黏著', examples: 'coherent · 連貫的（黏著同一論點）；adhesive · 黏性的'},
    {part: '-plac-', kind: '字根', meaning: 'to please', zh: '使滿意、使平靜', examples: 'placate · 安撫；placid · 平靜的'},
    {part: '-port-', kind: '字根', meaning: 'to carry', zh: '攜帶、運送', examples: 'portfolio · 文件夾；portable · 便於攜帶的'},
    {part: '-sta-, -sti-', kind: '字根', meaning: 'to stand, to be in a place', zh: '站立、處於某處', examples: 'status · 地位；destitute · 貧困的（失去支撐）'},
    {part: '-most', kind: '字尾 · 形容詞', meaning: 'most', zh: '最……的', examples: 'utmost · 最大限度的；foremost · 最重要的'},
    {part: '-phobia', kind: '字尾 · 名詞', meaning: 'fear of', zh: '對……的恐懼', examples: 'acrophobia · 懼高症；claustrophobia · 幽閉恐懼症'}
  ],
  quizzes: [
    {
      id: 'test1', title: '測驗 1 · 定義選字', layout: 'list',
      instruction: '讀定義，選出合適的單字；每字只用一次。畫底線的部分就是詞素的意思。',
      options: ['pervade', 'sympathize', 'fluid', 'export', 'foremost', 'coherent', 'complacent', 'anthrophobia', 'exhale', 'stationary'],
      items: [
        ['to feel <u>with</u> someone', 'sympathize', 'sym- ＝ with：與人同感。'],
        ['<u>pleased</u> with oneself often without an awareness of some problem', 'complacent', '-plac- ＝ to please：自滿而沒察覺問題。'],
        ['a substance that is capable of <u>flowing</u>', 'fluid', '-flu- ＝ to flow：能流動的物質。'],
        ['<u>sticking</u> to one point', 'coherent', '-her- ＝ to stick：緊扣一個論點，條理連貫。'],
        ['to breathe <u>out</u>', 'exhale', 'ex- ＝ out：呼氣。'],
        ['the <u>most</u> important', 'foremost', '-most ＝ most：最重要的。'],
        ['a <u>fear of</u> people', 'anthrophobia', '-phobia ＝ fear of：對人的恐懼。'],
        ['to <u>carry out of</u> a country', 'export', 'ex- ＋ -port-：把貨物運出國外。'],
        ['to spread <u>throughout</u>', 'pervade', 'per- ＝ throughout：遍布、瀰漫。'],
        ['<u>standing</u> still; not moving', 'stationary', '-sta- ＝ to stand：靜止不動。']
      ]
    },
    {
      id: 'test2', title: '測驗 2 · 用詞素意思完成句子', layout: 'inline',
      instruction: '每個句子中畫底線的詞素提示空格的意思；每個意思只用一次。',
      options: ['please', 'out of', 'together', 'completely', 'stick', 'flow', 'most', 'stand', 'fear of', 'to carry'],
      items: [
        ['Claire used <u>ex</u>tortion to get money ___ the man.', 'out of', 'extortion：用威脅從人身上「取出」錢財，ex- ＝ out of。'],
        ['Her perfume <u>per</u>meated the room; the smell ___ took over the space.', 'completely', 'permeate：完全滲透，per- ＝ completely。'],
        ['Anthony is <u>flu</u>ent in five languages. The ability to speak another language just seems to ___ out of him.', 'flow', 'fluent：說話像水流一樣順暢，-flu- ＝ to flow。'],
        ['I enjoy going to the <u>sym</u>phony. I like how all the instruments come ___ to make beautiful sounds.', 'together', 'symphony：各種樂器的聲音合在一起，sym- ＝ together。'],
        ['To <u>plac</u>ate the hungry guests, Jane thought she could ___ them with cheese and crackers before the main course was ready.', 'please', 'placate：安撫、使滿意，-plac- ＝ to please。'],
        ['I did not know Tina suffered from ailuro<u>phobia</u> until Seeley jumped on her lap and she confessed to a ___ cats.', 'fear of', 'ailurophobia：怕貓，-phobia ＝ fear of。'],
        ['The ad<u>hes</u>ive tape really helped my package ___ together. My sister said it took her an hour to get it open.', 'stick', 'adhesive：黏性的，-hes- ＝ to stick。'],
        ['I reveal my inner<u>most</u> secrets to my diary. I don’t dare share my ___ secret feelings with anyone.', 'most', 'innermost：最內心的，-most ＝ most。'],
        ['I asked the <u>port</u>er at the train station ___ my bags to my car because I was tired of lifting them.', 'to carry', 'porter：搬運工，-port- ＝ to carry。'],
        ['I am not going to let any ob<u>sta</u>cles (financial, emotional, or time-consuming) ___ in the way of my completing college.', 'stand', 'obstacle：擋在路上的東西，-sta- ＝ to stand。']
      ]
    },
    {
      id: 'test3', title: '測驗 3 · 短文補字：Crossing a Bridge', layout: 'inline', story: true,
      instruction: '用詞素補全故事中的單字；每個詞素只用一次。拼好後想一想整個單字的意思。',
      options: ['her', 'per', 'ex', 'most', 'plac', 'flu', 'sti', 'port', 'sym', 'phobia'],
      items: [
        ['For years I suffered from aqua___. My fear of water had been with me since I was a teenager.', 'phobia', 'aquaphobia：懼水症；後一句 fear of water 直接提示。'],
        ['I went to a psychologist who suggested that my fear could be a(n) ___ptom of a larger problem, but I wasn’t willing to explore that idea.', 'sym', 'symptom：症狀，與 a larger problem 呼應。'],
        ['My fear ___cluded my doing so many things.', 'ex', 'excluded：把我排除在許多事情之外，ex- ＝ out。'],
        ['I once had the chance to im___ some beautiful vases for my antique shop, but the man in Japan would only sell to me personally.', 'port', 'import：進口，把花瓶「運進」國內。'],
        ['My fear also never ___mitted me to take hikes in the local woods with the rest of my family.', 'per', 'permitted：允許；never permitted me to…＝從不讓我……。'],
        ['My son finally forced me to quit being so ob___nate and face my fear.', 'sti', 'obstinate：固執的，像站著不肯動。'],
        ['He reminded me that I had always ad___ed to the idea that he could do anything, so he asked why couldn’t I.', 'her', 'adhered：堅持（某信念），-her- ＝ to stick。'],
        ['He took me to a beautiful spot in the woods and showed me how ___id the water was under the bridge. It certainly did look calm, almost pleasant.', 'plac', 'placid：平靜的，後一句 calm, almost pleasant 是線索。'],
        ['With a few in___ential words, he coaxed me across the bridge.', 'flu', 'influential：有影響力的，話語「流入」對方心中。'],
        ['I am ready to undertake a trip to the southern___ point on the planet. I am planning a cruise to Antarctica.', 'most', 'southernmost：最南端的，南極洲是地球最南。']
      ]
    },
    {
      id: 'test4', title: '測驗 4 · 用詞素推測詞義', layout: 'list',
      instruction: '利用詞素選出畫底線單字的最佳定義，並在心中圈出它的詞素。',
      options: [
        ['a', 'the maximum'], ['b', 'conduct; how one carries oneself'], ['c', 'tending to unify or stick together'],
        ['d', 'sweetly or smoothly flowing'], ['e', 'not to be pacified or pleased'], ['f', 'cannot be passed through'],
        ['g', 'stale or foul from standing, as in a pool of water'], ['h', 'the former president'],
        ['i', 'an abnormal fear of being alone'], ['j', 'a pleasant arrangement of parts with each other']
      ],
      items: [
        ['Because our dog has <u>monophobia</u>, we have to take her with us everywhere.', 'i', '詞素 -phobia（fear of）；mono- 是單獨，怕獨處。'],
        ['The bank’s new lock is <u>impervious</u> to known methods of safe cracking.', 'f', '詞素 per-（through）；im- 表否定：無法穿透。'],
        ['The <u>symmetry</u> of the building made it appealing to most people.', 'j', '詞素 sym-（together）：各部分彼此協調對稱。'],
        ['I was proud of my son’s <u>deportment</u> at the luncheon. He is usually loud, but he was quiet and well mannered.', 'b', '詞素 -port-（to carry）：一個人如何「帶著」自己，即舉止。'],
        ['The <u>ex-president</u> of the company had to face a barrage of questions from reporters about his actions.', 'h', '詞素 ex-（former）：前任總裁。'],
        ['I tried my <u>utmost</u> to keep the party a surprise, but the day before her graduation, I accidently mentioned ordering a cake.', 'a', '詞素 -most（most）：盡最大努力。'],
        ['The <u>stagnant</u> pond had a horrible smell to it.', 'g', '詞素 -sta-（to stand）：水停滯不流而發臭。'],
        ['The singer’s <u>mellifluous</u> voice kept the audience enchanted for two hours.', 'd', '詞素 -flu-（to flow）：聲音甜美流暢。'],
        ['Because of the movie’s <u>cohesive</u> structure, it was easy to understand how the different characters all came to know each other.', 'c', '詞素 -hes-（to stick）：結構緊密、互相連貫。'],
        ['The little boy was <u>implacable</u>; nothing would quiet him until his mother stopped at the toy store.', 'e', '詞素 -plac-（to please）；im- 表否定：無法安撫。']
      ]
    },
    {
      id: 'test5', title: '測驗 5 · 詞素配對', layout: 'list',
      instruction: '先看每組例字，再選出詞素的意思。第一組配 a–e，第二組配 f–j。',
      items: [
        ['<strong>ex-:</strong> export, exclude, ex-husband', 'c', '', 'one'],
        ['<strong>-flu-, -flux-:</strong> fluid, fluctuate, influx', 'a', '', 'one'],
        ['<strong>-sta-, -sti-:</strong> status, static, destitute', 'd', '', 'one'],
        ['<strong>-most:</strong> utmost, foremost, southernmost', 'e', '', 'one'],
        ['<strong>-plac-:</strong> placate, placid, complacent', 'b', '', 'one'],
        ['<strong>per-:</strong> pervasive, perennial, permutation', 'h', '', 'two'],
        ['<strong>-port-:</strong> portfolio, portable, import', 'g', '', 'two'],
        ['<strong>sym-:</strong> symbiotic, symmetrical, sympathy', 'i', '', 'two'],
        ['<strong>-her-, -hes-:</strong> coherent, inherent, adhesive', 'j', '', 'two'],
        ['<strong>-phobia:</strong> acrophobia, metrophobia, aquaphobia', 'f', '', 'two']
      ],
      optionSets: {
        one: [['a', 'to flow'], ['b', 'to please'], ['c', 'out, out of, former'], ['d', 'to stand, to be in a place'], ['e', 'most']],
        two: [['f', 'fear of'], ['g', 'to carry'], ['h', 'through, throughout, completely'], ['i', 'with, together'], ['j', 'to stick']]
      }
    }
  ],
  notes: ['ex-', 'per-', '-port-', '-sta-', 'sym-']
};

/* Options for an item: either a shared list or a per-item set. Values are what gets graded. */
function optionsFor(quiz, item) {
  const raw = quiz.optionSets ? quiz.optionSets[item[3]] : quiz.options;
  return raw.map(o => Array.isArray(o) ? {value: o[0], label: o[0] + '. ' + o[1]} : {value: o, label: o});
}
function labelFor(quiz, item, value) {
  const found = optionsFor(quiz, item).find(o => o.value === value);
  return found ? found.label : value;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {WP2, optionsFor};
} else {
  (function init() {
    const STORE = 'workbook.word-parts-2.answers';
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { saved = {}; }
    const scores = {};
    const $ = s => document.querySelector(s);
    const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
    function persist() { try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch {} }
    // Only <u>, <strong> markers from the data above are rendered; everything else is text.
    function rich(target, html) {
      for (const seg of html.split(/(<u>.*?<\/u>|<strong>.*?<\/strong>)/)) {
        const m = seg.match(/^<(u|strong)>(.*?)<\/\1>$/);
        target.append(m ? el(m[1], m[2]) : seg);
      }
    }
    function addLink(id, title) { const a = el('a', title); a.href = '#' + id; $('#links').append(a); }
    function updateOverall() {
      const done = Object.values(scores);
      if (!done.length) return;
      const got = done.reduce((s, x) => s + x.score, 0), total = done.reduce((s, x) => s + x.total, 0);
      $('#overall').innerHTML = '';
      $('#overall').append('已批改 ' + done.length + '／5 個測驗 · 合計 ', el('strong', got + '／' + total), '（' + (got / total * 100).toFixed(0) + '%）');
    }

    // Cards, grouped by prefix / root / suffix.
    const groups = [['PREFIXES · 字首', p => p.kind === '字首'], ['ROOTS · 字根', p => p.kind === '字根'], ['SUFFIXES · 字尾', p => p.kind.startsWith('字尾')]];
    for (const [name, test] of groups) {
      $('#cards').append(el('p', name, 'wp-group'));
      const grid = el('div', '', 'wp-cards');
      for (const p of WP2.parts.filter(test)) {
        const card = el('details'), summary = el('summary', p.part);
        summary.append(el('span', p.kind, 'kind'));
        card.append(summary, el('p', p.meaning + '｜' + p.zh), el('p', p.examples));
        grid.append(card);
      }
      $('#cards').append(grid);
    }

    for (const quiz of WP2.quizzes) {
      addLink(quiz.id, quiz.title.split(' · ')[0]);
      const section = el('section'); section.id = quiz.id;
      section.append(el('h2', quiz.title), el('p', quiz.instruction));
      if (quiz.options && !quiz.optionSets && quiz.layout === 'inline') {
        const bank = el('div', '', 'wp-bank'); bank.setAttribute('aria-label', '可用選項');
        for (const o of quiz.options) bank.append(el('span', Array.isArray(o) ? o.join('. ') : o));
        section.append(bank);
      }
      const form = el('form'), list = el('ol');
      if (quiz.story) list.className = 'story';
      form.append(list); section.append(form);
      const rows = quiz.items.map((item, i) => {
        const [prompt, answer, why] = item, id = quiz.id + '-' + (i + 1);
        const li = el('li'), select = el('select'), feedback = el('span', '', 'feedback-line');
        select.id = id; select.append(new Option('選擇…', ''));
        for (const o of optionsFor(quiz, item)) select.append(new Option(o.label, o.value));
        if (saved[id]) select.value = saved[id];
        feedback.setAttribute('aria-live', 'polite');
        if (quiz.layout === 'inline') {
          const [before, after] = prompt.split('___');
          const p = el('p'); p.lang = 'en'; rich(p, before); p.append(select); rich(p, after);
          select.setAttribute('aria-label', '第 ' + (i + 1) + ' 題空格');
          li.append(p, feedback);
        } else {
          const label = el('label'); label.htmlFor = id; label.lang = 'en'; rich(label, prompt);
          li.append(label, select, feedback);
        }
        select.addEventListener('change', () => { feedback.textContent = ''; feedback.className = 'feedback-line'; saved[id] = select.value; persist(); });
        list.append(li);
        return {select, answer, why, feedback, item};
      });
      const actions = el('div', '', 'wp-actions'), check = el('button', '批改'), reset = el('button', '重做'), out = el('output');
      check.type = 'submit'; reset.type = 'reset'; out.setAttribute('role', 'status');
      actions.append(check, reset, out); form.append(actions);
      form.addEventListener('submit', e => {
        e.preventDefault();
        let score = 0;
        for (const r of rows) {
          const ok = r.select.value === r.answer; score += ok;
          r.feedback.className = 'feedback-line ' + (ok ? 'ok' : 'bad');
          r.feedback.textContent = (ok ? '答對' : r.select.value ? '答錯' : '未作答') + ' · 正確答案：' + labelFor(quiz, r.item, r.answer) + (r.why ? ' · ' + r.why : '');
        }
        out.textContent = score + '／' + rows.length + ' 題答對';
        scores[quiz.id] = {score, total: rows.length};
        updateOverall();
      });
      form.addEventListener('reset', () => {
        out.textContent = '';
        for (const r of rows) { r.feedback.textContent = ''; r.feedback.className = 'feedback-line'; delete saved[r.select.id]; }
        persist(); delete scores[quiz.id];
      });
      $('#quizzes').append(section);
    }
    addLink('dictionary', '字典探索');

    WP2.notes.forEach((part, index) => {
      const key = 'workbook.word-parts-2.note.' + index, field = el('textarea'), label = el('label'), heading = el('strong');
      field.id = 'note-' + index; label.htmlFor = field.id; heading.append(el('em', part)); label.append(heading);
      field.placeholder = '詞素意思、單字、釋義、詞源';
      try { field.value = localStorage.getItem(key) ?? ''; } catch {}
      field.addEventListener('input', () => {
        try { localStorage.setItem(key, field.value); $('#saved').textContent = '筆記已儲存在此瀏覽器。'; }
        catch { $('#saved').textContent = '此瀏覽器無法儲存筆記。'; }
      });
      $('#notes').append(label, field);
    });
  })();
}
