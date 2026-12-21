const parts = [
  ["ambi-", "字首", "both, around", "兩者、周圍", "ambivalence · 矛盾心情；ambiance · 氣氛"],
  ["mag-", "字首", "great, large", "大、宏大", "magnitude · 規模；magnify · 放大"],
  ["post-", "字首", "after, behind", "在……之後", "posterity · 後代；postdoctoral · 博士後的"],
  ["-duc-", "字根", "to lead", "引導", "conducive · 有助於；induce · 促使"],
  ["-lev-", "字根", "lift, light, rise", "抬升、減輕", "alleviate · 緩解；elevator · 電梯"],
  ["-pon-, -pos-", "字根", "to put, to place", "放置", "proponent · 倡議者；juxtaposition · 並列"],
  ["-rog-", "字根", "to ask", "詢問、要求", "prerogative · 特權；interrogate · 審問"],
  ["-vi-, -viv-", "字根", "life, to live", "生命、活著", "vivid · 生動的；revive · 恢復活力"],
  ["-dom", "名詞字尾", "state, condition, or quality of", "狀態、情況或特質", "martyrdom · 殉難；freedom · 自由"],
  ["-tude", "名詞字尾", "state or quality of", "狀態或特質", "magnitude · 規模；gratitude · 感激"]
];

const definitions = [
  ["Able to use <u>both</u> hands skillfully", "ambidextrous", "ambi- 指兩者。"],
  ["Happening <u>after</u> a war", "postbellum", "post- 指在……之後。"],
  ["Someone who <u>leads</u> an orchestra", "conductor", "-duc- 指引導。"],
  ["<u>To put</u> money into a bank account", "deposit", "-pos- 指放置。"],
  ["A special right to <u>ask</u> for something", "prerogative", "-rog- 帶有要求的意思。"],
  ["Continue <u>to live</u> through danger", "survive", "-viv- 指生命。"],
  ["An unusually <u>large</u> wine bottle", "magnum", "mag- 指大。"],
  ["A <u>state</u> of mind toward something", "attitude", "-tude 表示狀態。"],
  ["The <u>quality</u> of having good judgment", "wisdom", "-dom 表示特質。"],
  ["To float or <u>lift</u> a person or thing", "levitate", "-lev- 指升起。"]
];

const meanings = [
  ["A <u>post</u>humous prize is awarded ___ the recipient dies.", "after"],
  ["Free<u>dom</u> is a ___ we should value.", "condition"],
  ["Moving the <u>lev</u>er made the gate ___.", "rise"],
  ["The officers inter<u>rog</u>ated her because they had questions to ___.", "ask"],
  ["Their offer could se<u>duc</u>e him and ___ him astray.", "lead"],
  ["His <u>ambi</u>guous reply went ___ the issue without addressing it.", "around"],
  ["She trans<u>pos</u>ed the digits: she ___ the 8 before the 4.", "put"],
  ["The <u>mag</u>nificent building impressed visitors with its ___ size.", "great"],
  ["Our con<u>viv</u>ial host was full of ___.", "life"],
  ["Servi<u>tude</u> is a ___ being forced to serve.", "state of"]
];

const story = [
  ["The apartment lost its cozy ___ance during the power cut.", "ambi", "ambiance · 氣氛"],
  ["One roommate made de___atory comments about another’s haircut.", "rog", "derogatory · 貶低的"],
  ["After three days indoors, bore___ drove me to take a walk.", "dom", "boredom · 無聊"],
  ["I stepped out to ex___e myself to the cold air.", "pos", "expose · 使暴露於"],
  ["What had in___ed me to leave the warmth of the apartment?", "duc", "induced · 促使"],
  ["Outside, the snowy trees made the ___nitude of our quarrel seem small.", "mag", "magnitude · 程度"],
  ["Flowers emerging from the snow re___ed my spirits.", "viv", "revived · 使恢復活力"],
  ["I felt grati___ for this small sign of spring.", "tude", "gratitude · 感激"],
  ["It made me think about ___erity and what future generations would inherit.", "post", "posterity · 後代"],
  ["The re___ance of those flowers to bigger questions stayed with me.", "lev", "relevance · 關聯"]
];

const context = [
  ["Her <u>vivacity</u> kept everyone dancing.", "liveliness", "-viv-"],
  ["Workers raised the <u>levee</u> to protect homes from flooding.", "a raised bank along a river", "-lev-"],
  ["The <u>postmortem</u> revealed the cause of death.", "examination after death", "post-"],
  ["The <u>arrogant</u> guest acted as though he had special rights.", "acting superior to others", "-rog-"],
  ["A <u>magnanimous</u> donor gave enough to fund the entire project.", "showing generosity of spirit", "mag-"],
  ["<u>Stardom</u> did not change how she treated her friends.", "the condition of being famous", "-dom"],
  ["<u>Ambient</u> music filled the restaurant.", "surrounding", "ambi-"],
  ["The club voted to <u>induct</u> her into its hall of fame.", "bring in or admit", "-duc-"],
  ["There was a <u>plentitude</u> of food, so nobody went hungry.", "a state of abundance", "-tude"],
  ["The <u>proponent</u> spoke in favor of building a park.", "a supporter of an idea", "-pon-"]
];

const clues = [
  ["Marsha’s welcome was <u>cordial</u>, despite warnings that she could be cold and unfriendly.", "cold and unfriendly", "cordial = warm and friendly"],
  ["I expected a compliment about my blouse, but she cast an <u>aspersion</u> on it.", "compliment", "aspersion = a disparaging remark"],
  ["I was <u>dejected</u> after the visit, although I had been excited about making a new friend.", "excited", "dejected = discouraged or downhearted"],
  ["What I hoped would be the beginning of a friendship became its <u>demise</u>.", "beginning", "demise = end"]
];

function element(tag, value) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  return node;
}

function addLink(id, title) {
  const link = element("a", title);
  link.href = "#" + id;
  document.querySelector("#links").append(link);
}

function quiz(id, title, instruction, questions, options) {
  addLink(id, title);
  const section = element("section");
  section.id = id;
  const form = element("form");
  const list = element("ol");
  section.append(element("h2", title), element("p", instruction), form);
  form.append(list);
  const rows = questions.map(([prompt, answer, explanation], index) => {
    const li = element("li");
    const label = element("label");
    // Render only the two formatting markers used by the source questions.
    for (const segment of prompt.split(/(<u>.*?<\/u>|<strong>.*?<\/strong>)/)) {
      const marked = segment.match(/^<(u|strong)>(.*?)<\/\1>$/);
      label.append(marked ? element(marked[1], marked[2]) : segment);
    }
    const select = element("select");
    select.id = id + "-" + (index + 1);
    label.htmlFor = select.id;
    select.append(new Option("請選擇", ""));
    for (const option of [...options].sort()) select.append(new Option(option, option));
    const feedback = element("span");
    feedback.className = "feedback-line";
    li.append(label, select, feedback);
    list.append(li);
    select.addEventListener("change", () => {
      feedback.textContent = "";
      score.textContent = "";
    });
    return {select, answer, explanation, feedback};
  });
  const actions = element("div");
  actions.className = "wp-actions";
  const check = element("button", "批改");
  check.type = "submit";
  const reset = element("button", "重做");
  reset.type = "reset";
  const score = element("output");
  score.setAttribute("role", "status");
  actions.append(check, reset, score);
  form.append(actions);
  form.addEventListener("submit", event => {
    event.preventDefault();
    let points = 0;
    for (const {select, answer, explanation, feedback} of rows) {
      const correct = select.value === answer;
      points += Number(correct);
      feedback.className = "feedback-line " + (correct ? "ok" : "bad");
      const result = correct ? "答對" : select.value ? "答錯" : "未作答";
      feedback.textContent = result + " · " + answer + (explanation ? " · " + explanation : "");
    }
    score.textContent = points + " / " + rows.length + " 題答對";
  });
  form.addEventListener("reset", () => {
    score.textContent = "";
    for (const row of rows) row.feedback.textContent = "";
  });
  document.querySelector("#quizzes").append(section);
}

for (const [part, type, meaning, zh, examples] of parts) {
  const card = element("details");
  const summary = element("summary", part);
  summary.append(element("span", type));
  summary.lastChild.className = "kind";
  card.append(summary, element("p", meaning + "｜" + zh), element("p", examples));
  document.querySelector("#cards").append(card);
}

const answers = questions => questions.map(row => row[1]);
quiz("definition", "定義選字", "根據定義和構詞選字。", definitions, answers(definitions));
quiz("meaning", "構詞填空", "選出能補全句子、也能說明構詞意思的詞。", meanings, answers(meanings));
quiz("story", "短篇補字", "從停電後的一場散步中，找出缺少的構詞。", story, answers(story));
quiz("context", "語境推詞", "用構詞與句子線索選詞義。批改後會顯示關鍵構詞。", context, answers(context));

const firstGroup = [0, 1, 8, 3, 7].map(index => parts[index]);
const secondGroup = [5, 4, 2, 6, 9].map(index => parts[index]);
const matchingExamples = [
  ["ambiguous, ambivalent, ambiance", "magnificent, magnify, magnitude",
    "martyrdom, freedom, wisdom", "induce, conductor, seduce", "viable, vivid, revive"],
  ["proponent, juxtaposition, deposit", "levity, levitate, elevator",
    "posterity, postdoctoral, posthumously", "interrogate, derogatory, prerogative",
    "magnitude, gratitude, multitude"]
];
for (const [index, group] of [firstGroup, secondGroup].entries()) {
  quiz("match-" + (index + 1), "詞素配對 " + (index + 1), "參考例字，選出這組詞素的英文意思。",
    group.map(([part, , meaning, zh], row) => ["<strong>" + part + ":</strong> " + matchingExamples[index][row], meaning, zh]),
    group.map(row => row[2]));
}

quiz("antonyms", "反義線索", "選出句中與目標詞意思相反的線索。批改後會顯示目標詞的意思。", clues, answers(clues));
addLink("dictionary", "字典探索");

for (const index of [0, 3, 4, 2, 7]) {
  const [part] = parts[index];
  const field = element("textarea");
  const key = "workbook.word-parts.note." + index;
  const label = element("label");
  const heading = element("strong");
  heading.append(element("em", part));
  label.append(heading);
  field.id = "note-" + index;
  label.htmlFor = field.id;
  field.placeholder = "構詞意思、單字、釋義、詞源";
  try {
    field.value = localStorage.getItem(key) ?? "";
  } catch {}
  field.addEventListener("input", () => {
    const status = document.querySelector("#saved");
    try {
      localStorage.setItem(key, field.value);
      status.textContent = "筆記已儲存在此瀏覽器。";
    } catch {
      status.textContent = "此瀏覽器無法儲存筆記。";
    }
  });
  document.querySelector("#notes").append(label, field);
}
