/* Confucius 閱讀小測：分題型練習 40 題、片語練習 30 題、單字與片語表。
   題目與答案取自 Claude Docs〈Confucius 閱讀小測練習題與模擬卷〉（2026-12-12 版）。
   所有答案都是文章原文出現過的字或片語；模擬卷改成手寫 PDF（confucius-mocks/），題目資料在 confucius-mocks.json。 */
(function () {
  'use strict';
  const STORE = 'workbook.confucius-quiz.v1';
  const MOCK_SECONDS = 20 * 60;
  const DATA = {"practice": {"parts": {"A": {"title": "Part A. Choose the best word.（12 題）", "bank": null}, "B": {"title": "Part B. Find the most appropriate word. Change the form if necessary.（10 題）", "bank": ["alleged", "archaic", "denounce", "exert", "incentive", "keen", "proficiency", "rebuke", "revamp", "revere"]}, "C": {"title": "Part C. Choose the best word from a, b or c.（10 題）", "bank": null}, "D": {"title": "Part D. Replace the words in bold with a word or phrase from the list. Change the form if necessary.（8 題）", "bank": ["condone", "grueling", "in flux", "presume", "rear", "reluctance", "wax and wane", "weather"]}}, "questions": [{"n": 1, "part": "A", "answer": "deference", "why": "deference to teachers 是對老師的順從；difference 是差異", "opts": ["deference", "difference"], "text": "Presumed behavioral traits such as a collectivist sense of harmony that discourages critical thinking, passivity, ____ to teachers and plagiaristic proclivities are all explained as manifestations of an ancient Confucian influence."}, {"n": 2, "part": "A", "answer": "heritage", "why": "文化遺產、傳承；heredity 是生物遺傳（期中考過 heredity / inheritance）", "opts": ["heredity", "heritage"], "text": "Some theorists argue that East Asian students’ Confucian cultural ____ influences their learning styles and attitudes."}, {"n": 3, "part": "A", "answer": "clash", "why": "clash with 是觀念衝突；crash 是物理撞擊", "opts": ["clash", "crash"], "text": "These learning styles and attitudes can ____ with Western teaching methods."}, {"n": 4, "part": "A", "answer": "weather", "why": "weather 當動詞是撐過；whether 是連接詞「是否」", "opts": ["weather", "whether"], "text": "Unlike religious traditions like Buddhism, Confucianism did not ____ the transition to modernity very well."}, {"n": 5, "part": "A", "answer": "regimen", "why": "嚴格的例行安排；regime 是政權", "opts": ["regime", "regimen"], "text": "Generations of Chinese, Korean and Vietnamese youth endured a grueling ____ of provincial, regional and national examinations."}, {"n": 6, "part": "A", "answer": "instill", "why": "instill sentiment 是灌輸情感；install 是安裝", "opts": ["install", "instill"], "text": "These leaders superficially preached Confucian values such as harmony, loyalty and filial piety to ____ nationalist sentiment in schoolchildren and army conscripts."}, {"n": 7, "part": "A", "answer": "dissent", "why": "異議；descent 是下降、血統", "opts": ["descent", "dissent"], "text": "Even in later eras when Confucianism was reinvented as a state doctrine, there was room for ____."}, {"n": 8, "part": "A", "answer": "propelled", "why": "被推動；repelled 是被擊退，意思相反", "opts": ["propelled", "repelled"], "text": "“The entire history of Confucianism was ____ by critically minded thinkers.”"}, {"n": 9, "part": "A", "answer": "allusion", "why": "引用典故；illusion 是錯覺", "opts": ["allusion", "illusion"], "text": "Ancient Chinese scholars understood the difference between respectful ____ and literary theft."}, {"n": 10, "part": "A", "answer": "condemned", "why": "譴責；condoned 是縱容，意思相反，文章後面才用 condone", "opts": ["condemned", "condoned"], "text": "The Wen Ze, a 12th-century textbook teaching essay writing to examination candidates, also ____ plagiarism."}, {"n": 11, "part": "A", "answer": "tacitly", "why": "默默地；tactfully 是圓滑地", "opts": ["tacitly", "tactfully"], "text": "If East Asian students plagiarize, it’s because modern institutional cultures ____ condone plagiarism."}, {"n": 12, "part": "A", "answer": "conform", "why": "conform to 是符合；confirm 是確認", "opts": ["confirm", "conform"], "text": "Students emerging from these education systems are less likely to ____ to “Asian learner” stereotypes."}, {"n": 13, "part": "B", "answer": "alleged", "why": "據稱的，形容詞放名詞前", "text": "In the past, this ____ Confucian influence was used to explain the perceived backwardness of Asians relative to Western civilization."}, {"n": 14, "part": "B", "answer": "exert", "why": "to 後接原形；exert influence 是施加影響", "text": "Such approaches seldom ask whether Confucianism is in any state today to ____ the influences claimed for it."}, {"n": 15, "part": "B", "answer": "revamp", "why": "to 後接原形", "text": "Japanese scholars such as Inoue Tetsujiro used their European philosophical training to ____ Confucianism as an academic philosophy."}, {"n": 16, "part": "B", "answer": "keen", "why": "be keen on + V-ing", "text": "Political leaders in late 19th-century Japan and in postwar Taiwan and South Korea were also ____ on developing mass education systems."}, {"n": 17, "part": "B", "answer": "rebuked", "why": "跟 called、refused 並列，用過去式", "text": "Confucians called for a return to the rites, ____ princes who failed to live up to their moral standards, and refused to work for them if they ruled unjustly."}, {"n": 18, "part": "B", "answer": "denounce", "why": "主詞 Westerners 是複數，現在式用原形", "text": "Culturally sensitive education theorists explain that what Westerners ____ as plagiarism is a means for learning from great scholars."}, {"n": 19, "part": "B", "answer": "revered", "why": "動詞 revere 改成形容詞 revered，修飾 scholars", "text": "For people reared in Confucian cultures, copying is said to be a means for paying homage to and learning from the ideas of ____ scholars."}, {"n": 20, "part": "B", "answer": "archaic", "why": "some + 形容詞 + 名詞", "text": "If East Asian students and researchers plagiarize, it’s not because of some ____ cultural programming."}, {"n": 21, "part": "B", "answer": "incentives", "why": "strong enough 後面要接複數名詞", "text": "East Asian students are more likely to plagiarize if it is easy and if there are strong enough ____ to do it."}, {"n": 22, "part": "B", "answer": "proficiency", "why": "language proficiency 是語言程度", "text": "There may also be motivational, confidence and language ____ problems lying behind classroom passivity."}, {"n": 23, "part": "C", "answer": 1, "why": "have the desired effect 是固定說法", "text": "My lesson didn’t quite have the ____ effect.", "opts": ["wished", "desired", "hoped"]}, {"n": 24, "part": "C", "answer": 2, "why": "antiquarian＝好古的、研究古物的，指拿古代經典來教的練習。antique 指古董（物品），vintage 指年份好的酒或復古衣物，都不用來形容一種教學練習。", "text": "Such an ____ exercise can fall flat …", "opts": ["antique", "vintage", "antiquarian"]}, {"n": 25, "part": "C", "answer": 0, "why": "irreligious＝沒有宗教信仰的。unholy 是邪惡、不神聖的（unholy alliance）；sacrilegious 是褻瀆神聖的，形容行為。兩個都不是「不信教」。", "text": "It would be rather like a Chinese professor quoting the King James Bible to make a moral teaching point to an ____ British student.", "opts": ["irreligious", "unholy", "sacrilegious"]}, {"n": 26, "part": "C", "answer": 1, "why": "moral cultivation＝道德修養。三個字都有「耕作」的意思，但只有 cultivation 能引申成修身養性；farming、tillage 只指種田。", "text": "Confucians called for a return to the rites and the moral ____ of a previous era of sage kings …", "opts": ["farming", "cultivation", "tillage"]}, {"n": 27, "part": "C", "answer": 2, "why": "unconscious influence＝不自覺的影響。unaware 只用來形容人（be unaware of）；insensible 是失去知覺，意思偏掉。", "text": "… are all explained as manifestations of an often ____, ancient Confucian influence.", "opts": ["unaware", "insensible", "unconscious"]}, {"n": 28, "part": "C", "answer": 0, "why": "acquire a taste for＝開始喜歡，固定搭配。obtain、earn 雖然也是「得到」，但不跟 a taste for 連用。", "text": "… the Communist government has ____ a taste for Confucian slogans.", "opts": ["acquired", "obtained", "earned"]}, {"n": 29, "part": "C", "answer": 1, "why": "coveted diploma＝人人想要的文憑。envied 的對象多半是人（envied by his classmates）；jealous 形容人的情緒，不形容東西。", "text": "… candidates trying to bribe, cheat or plagiarize their way to a ____ diploma.", "opts": ["envied", "coveted", "jealous"]}, {"n": 30, "part": "C", "answer": 1, "why": "overthrow 是推翻政權；overtake 是超越", "text": "Mencius even suggested that the most tyrannical princes could be ____ and executed.", "opts": ["overtaken", "overthrown", "overturned"]}, {"n": 31, "part": "C", "answer": 0, "why": "enforce rules 是執行規定", "text": "Today, leading Chinese universities are struggling to ____ plagiarism rules.", "opts": ["enforce", "reinforce", "force"]}, {"n": 32, "part": "C", "answer": 2, "why": "over-reliance on 是過度依賴；oversight 是疏忽", "text": "… a focus on entrance examination preparation in Japanese schooling has led to a neglect of public speaking, and generated an ____ on textbook and teacher authority …", "opts": ["oversight", "overview", "over-reliance"]}, {"n": 33, "part": "D", "answer": "presumes", "why": "主詞 the teacher 是單數，加 -s", "bold": "assumes", "text": "Such an exercise can fall flat because the teacher ____, as I did, a historical cultural connection."}, {"n": 34, "part": "D", "answer": "waxed and waned", "why": "have + 過去分詞，兩個動詞都要加 -ed", "bold": "risen and fallen", "text": "Beliefs about Confucian influence have ____ over time."}, {"n": 35, "part": "D", "answer": "weather", "why": "did not + 原形；weather 當動詞是撐過", "bold": "survive", "text": "Confucianism did not ____ the transition to modernity very well."}, {"n": 36, "part": "D", "answer": "a grueling / grueling", "why": "形容詞修飾 regimen；冠詞要從 an 改回 a", "bold": "an exhausting", "text": "Generations of youth endured ____ regimen of examinations."}, {"n": 37, "part": "D", "answer": "reared", "why": "過去分詞當形容詞：people reared in…", "bold": "raised", "text": "For people ____ in Confucian cultures, copying is said to be a way of paying homage."}, {"n": 38, "part": "D", "answer": "condone", "why": "主詞 cultures 是複數，用原形", "bold": "tolerate", "text": "Modern institutional cultures tacitly ____ plagiarism."}, {"n": 39, "part": "D", "answer": "in flux", "why": "are constantly changing 換成 are in flux", "bold": "constantly changing", "text": "Its national education systems are ____."}, {"n": 40, "part": "D", "answer": "reluctance", "why": "名詞，跟 passivity 並列；reluctance to + 原形", "bold": "unwillingness", "text": "There may be language problems behind classroom passivity and ____ to engage in critical thinking."}]}, "phrase": {"parts": {"A": {"title": "Part A. Choose the correct word.（8 題）", "bank": null}, "B": {"title": "Part B. Fill in the blanks with the phrases below. Change the form if necessary.（8 題）", "bank": ["call for", "come in for", "hint at", "lie behind", "look back", "make a comeback", "point out", "speak up"]}, "C": {"title": "片語搭配：Choose the best phrase from a, b or c.（8 題）", "bank": null}, "D": {"title": "Part D. Replace the words in bold with a phrase from the list. Change the form if necessary.（6 題）", "bank": ["acquire a taste for", "be likely to", "emerge from", "lead to", "pit … against", "take center stage"]}}, "questions": [{"n": 1, "part": "A", "answer": "for", "why": "qualify for 是取得…的資格", "opts": ["for", "to"], "text": "Generations of youth endured a grueling regimen of examinations to qualify ____ bureaucratic office."}, {"n": 2, "part": "A", "answer": "to", "why": "date back to 是追溯到某個時間", "opts": ["from", "to"], "text": "Confucian revivalism dates back ____ the late 19th century."}, {"n": 3, "part": "A", "answer": "from", "why": "be distinct from 是不同於", "opts": ["from", "to"], "text": "Inoue revamped Confucianism as part of a national morality distinct ____ “Western individualism.”"}, {"n": 4, "part": "A", "answer": "to", "why": "live up to 是達到標準", "opts": ["with", "to"], "text": "Confucians rebuked princes who failed to live up ____ their moral standards."}, {"n": 5, "part": "A", "answer": "as", "why": "start out as 是一開始是…", "opts": ["for", "as"], "text": "Two-and-a-half millennia ago, Confucianism started out ____ a tradition of critical thinking."}, {"n": 6, "part": "A", "answer": "of", "why": "accuse sb of + V-ing；blame sb for 才用 for", "opts": ["of", "for"], "text": "Wang Yangming famously accused this scholastic Confucianism ____ being an obstacle to moral self-knowledge."}, {"n": 7, "part": "A", "answer": "of", "why": "in the face of 是面對（困難）", "opts": ["to", "of"], "text": "Leading Chinese universities are struggling to enforce plagiarism rules in the face ____ widespread corruption."}, {"n": 8, "part": "A", "answer": "on", "why": "reliance on、rely on 都用 on", "opts": ["on", "in"], "text": "Japanese schooling has generated an over-reliance ____ textbook and teacher authority."}, {"n": 9, "part": "B", "answer": "Looking back", "why": "放句首要用 V-ing 並大寫", "text": "____, I shouldn’t have been surprised."}, {"n": 10, "part": "B", "answer": "hint at", "why": "can + 原形", "text": "Readers may wonder how correct this conclusion is. I can ____ some answers here."}, {"n": 11, "part": "B", "answer": "making a comeback / making a popular comeback", "why": "it’s + V-ing，現在進行式", "text": "Confucianism has survived in other forms. Today it’s ____ in China."}, {"n": 12, "part": "B", "answer": "pointing out", "why": "be worth + V-ing", "text": "Still, it’s worth ____ what’s wrong with suggesting that Confucianism provides the cultural programming behind such behavioral traits."}, {"n": 13, "part": "B", "answer": "called for", "why": "敘述歷史，用過去式", "text": "Confucians ____ a return to the rites and the moral cultivation of a previous era of sage kings."}, {"n": 14, "part": "B", "answer": "speak up", "why": "be not afraid to + 原形", "text": "Early Confucian texts record lively dialogues, and students were not afraid to ____ if they disagreed with their masters."}, {"n": 15, "part": "B", "answer": "came in for", "why": "跟 disagreed 並列，用過去式", "text": "Confucians disagreed with each other and they also ____ philosophically sophisticated criticism from rival thinkers."}, {"n": 16, "part": "B", "answer": "lying behind", "why": "修飾 problems 的現在分詞；lie 的 V-ing 是 lying", "text": "There may also be motivational, confidence and language proficiency problems ____ classroom passivity."}, {"n": 17, "part": "C", "answer": 2, "why": "go further than 是更進一步；句中有 than", "opts": ["go along with", "go out of their way", "go a lot further"], "text": "Some intercultural and English language education theorists ____ than I did about such historical cultural connections."}, {"n": 18, "part": "C", "answer": 0, "why": "relative to 是相對於；relevant to 是與…相關", "opts": ["relative to", "relevant to", "related with"], "text": "In the past, this alleged Confucian influence was used to explain the perceived backwardness of Asians ____ Western civilization."}, {"n": 19, "part": "C", "answer": 1, "why": "be associated with，被動分詞修飾 traits", "opts": ["associated to", "associated with", "associating with"], "text": "… whether even in the past Confucianism was actually encouraging the behavioral traits supposedly ____ East Asian students."}, {"n": 20, "part": "C", "answer": 2, "why": "be focused on", "opts": ["focused at", "focusing in", "focused on"], "text": "… recent research has shown that their examinations were less meritocratic, and less ____ Confucian texts."}, {"n": 21, "part": "C", "answer": 1, "why": "aided by 是被…協助", "opts": ["aided with", "aided by", "aiding by"], "text": "These leaders — ____ scholars like Inoue — superficially preached Confucian values such as harmony, loyalty and filial piety …"}, {"n": 22, "part": "C", "answer": 0, "why": "learn from 是向…學習", "opts": ["learning from", "learning of", "learning off"], "text": "… what Westerners denounce as plagiarism is, for people reared in Confucian cultures, a means for paying homage to and ____ the ideas of revered scholars."}, {"n": 23, "part": "C", "answer": 2, "why": "seek insight into；look 和 search 後面要接 for", "opts": ["looking", "searching", "seeking"], "text": "Anglo-American teachers ____ insight into their students’ learning styles and expectations should research their modern schooling cultures and ask them about their education experiences."}, {"n": 24, "part": "C", "answer": 1, "why": "engage in 是參與", "opts": ["engage at", "engage in", "engage to"], "text": "There may also be motivational, confidence and language proficiency problems lying behind, say, classroom passivity and reluctance to ____ critical thinking and debate."}, {"n": 25, "part": "D", "answer": "taken center stage", "why": "had + 過去分詞", "bold": "become the main focus", "text": "By the 14th and 15th centuries, classical Confucian texts had ____ in examination systems."}, {"n": 26, "part": "D", "answer": "acquired a taste for", "why": "has + 過去分詞", "bold": "started to like", "text": "The Communist government has ____ Confucian slogans."}, {"n": 27, "part": "D", "answer": "pitted examination officials against / pitted … against / pitted ... against", "why": "pit A against B，過去式 pitted", "bold": "set examination officials in competition with", "text": "A millennium-long academic arms race ____ candidates."}, {"n": 28, "part": "D", "answer": "led to", "why": "has + 過去分詞 led", "bold": "resulted in", "text": "A focus on entrance examination preparation has ____ a neglect of public speaking."}, {"n": 29, "part": "D", "answer": "emerging from", "why": "現在分詞修飾 students", "bold": "coming out of", "text": "Students ____ these education systems are less likely to fit “Asian learner” stereotypes."}, {"n": 30, "part": "D", "answer": "are likely / are more likely", "why": "tend to = be likely to；主詞 students 是複數，用 are。原文寫法是 are more likely to plagiarize", "bold": "tend", "text": "East Asian students ____ to plagiarize more if it is easy and if there are strong enough incentives."}], "notes": {"A": "選出片語裡正確的介系詞。", "B": "從片語庫選一個填空，每個用一次，記得改時態或改成 V-ing。", "C": "從 a、b、c 選出文章原句的片語搭配。", "D": "用片語庫的片語替換粗體字，記得配合時態。"}}, "vocab": {"main": [[0, "plagiarism", "n.", "抄襲", "plagiarize (v.)、plagiaristic (adj.)", "a mini-lesson on plagiarism", "—"], [0, "antiquarian", "adj.", "好古的、考究古物的", "antique (adj./n.)", "an antiquarian exercise", "antiquated（過時的）"], [0, "presume", "v.", "假定、預設", "presumption (n.)、presumed (adj.)", "the teacher presumes a connection", "pursue（追求）"], [0, "heritage", "n.", "文化遺產、傳承", "—", "Confucian cultural heritage", "heredity（遺傳）"], [0, "deference", "n.", "順從、尊重", "defer to (v.)", "deference to teachers", "difference（差異）"], [0, "proclivity", "n.", "傾向（多指不好的）", "複數 proclivities", "plagiaristic proclivities", "proficiency（熟練）"], [1, "manifestation", "n.", "表現、徵兆", "manifest (v./adj.)", "manifestations of an influence", "—"], [1, "unconscious", "adj.", "無意識的、不自覺的", "unconsciously (adv.)、consciousness (n.)", "an often unconscious, ancient Confucian influence", "conscientious（盡責的）"], [1, "ancient", "adj.", "古代的、古老的", "—", "the ancient Confucian text", "archaic（古老而過時的）"], [0, "alleged", "adj.", "據稱的", "allege (v.)、allegedly (adv.)", "this alleged Confucian influence", "—"], [0, "perceived", "adj.", "被認為的", "perceive (v.)、perception (n.)", "the perceived backwardness", "deceived（被騙的）"], [1, "hypersensitivity", "n.", "過度敏感", "hypersensitive (adj.)、複數 hypersensitivities", "cultural hypersensitivities", "—"], [0, "exert", "v.", "施加（影響）", "exertion (n.)", "exert the influences", "exhort（勸誡）"], [1, "bureaucratic", "adj.", "官僚的、行政體系的", "bureaucracy (n.)、bureaucrat (n.)", "staff bureaucracies；bureaucratic jobs", "democratic（民主的）"], [1, "feudal", "adj.", "封建的", "feudalism (n.)", "early 19th-century feudal Japan", "futile（徒勞的）"], [1, "meritocratic", "adj.", "菁英制的、論功績的", "meritocracy (n.)", "less meritocratic", "democratic（民主的）"], [1, "rote-learn", "v.", "死記硬背", "rote learning (n.)、learn by rote", "rote-learned the Confucian classics", "—"], [0, "grueling", "adj.", "累人的", "—", "a grueling regimen", "—"], [1, "regimen", "n.", "嚴格的例行安排", "—", "a grueling regimen of examinations", "regime（政權）"], [1, "ritual", "n./adj.", "儀式；儀式的", "ritualistic (adj.)、複數 rituals", "imperial court rituals；ritual propriety", "rite（禮儀，文章也有 the rites）"], [0, "revamp", "v.", "改造、翻新", "—", "revamp Confucianism", "—"], [0, "instill", "v.", "灌輸", "—", "instill nationalist sentiment", "install（安裝）"], [0, "rebuke", "v./n.", "斥責", "—", "rebuked princes", "rebut（反駁）"], [0, "tyrannical", "adj.", "暴虐的", "tyrant (n.)、tyranny (n.)", "the most tyrannical princes", "typical（典型的）"], [0, "heretic", "n.", "異端者", "heresy (n.)、heretical (adj.)", "combat these heretics", "heroic（英勇的）"], [0, "doctrine", "n.", "教義、學說", "—", "a state doctrine", "doctorate（博士學位）"], [0, "dissent", "n./v.", "異議", "dissenter (n.)", "room for dissent", "descent（下降、血統）"], [0, "denounce", "v.", "譴責", "denunciation (n.)", "what Westerners denounce as plagiarism", "announce（宣布）"], [0, "homage", "n.", "敬意", "—", "paying homage to", "heritage（遺產）"], [0, "revere", "v.", "尊崇", "revered (adj.)、reverence (n.)", "revered scholars", "reverse（顛倒）"], [0, "allusion", "n.", "引用、暗指", "allude to (v.)", "respectful allusion", "illusion（錯覺）"], [0, "condemn", "v.", "譴責", "condemnation (n.)", "also condemned plagiarism", "condone（縱容）"], [0, "coveted", "adj.", "令人垂涎的", "covet (v.)", "a coveted diploma", "covert（秘密的）"], [0, "archaic", "adj.", "古老過時的", "—", "archaic cultural programming", "—"], [0, "tacitly", "adv.", "默默地、心照不宣地", "tacit (adj.)", "tacitly condone plagiarism", "tactfully（圓滑地）"], [0, "condone", "v.", "縱容、默許", "—", "condone plagiarism", "condemn（譴責）"], [0, "flux", "n.", "變動", "in flux（片語）", "systems are in flux", "influx（湧入）"], [0, "spontaneous", "adj.", "自發的", "spontaneity (n.)、spontaneously (adv.)", "more spontaneous, critical thinking", "simultaneous（同時的）"], [0, "proficiency", "n.", "熟練程度", "proficient (adj.)", "language proficiency", "efficiency（效率）"], [0, "propriety", "n.", "禮節、得體", "proper (adj.)", "ritual propriety", "property（財產）"]], "extra": [["unsourced", "adj.", "沒註明出處的", "an essay full of unsourced quotations"], ["clash", "v.", "衝突", "which can clash with Western teaching methods"], ["collectivist", "adj.", "集體主義的", "a collectivist sense of harmony"], ["passivity", "n.", "被動", "critical thinking, passivity, deference to teachers"], ["weather", "v.", "撐過", "Confucianism did not weather the transition to modernity"], ["constituent", "adj.", "組成的", "a constituent part of a national morality"], ["literate", "adj.", "識字的", "to make their citizens literate, obedient and disciplined"], ["conscript", "n.", "被徵召的士兵", "schoolchildren and army conscripts"], ["superficially", "adv.", "表面上地", "superficially preached Confucian values"], ["propel", "v.", "推動", "was propelled by critically minded thinkers"], ["sophisticated", "adj.", "精密的、高深的", "philosophically sophisticated criticism"], ["rear", "v.", "養育", "people reared in Confucian cultures"], ["conform", "v.", "符合", "less likely to conform to “Asian learner” stereotypes"], ["incentive", "n.", "誘因", "strong enough incentives to do it"], ["reluctance", "n.", "不情願", "reluctance to engage in critical thinking and debate"], ["integrity", "n.", "誠信", "academic integrity"], ["filial piety", "n.", "孝道", "harmony, loyalty and filial piety"], ["wax and wane", "v.", "盛衰起伏", "Beliefs have waxed and waned"]], "phrases": [["give a mini-lesson on", "上一堂小課講…", "I gave a mini-lesson on plagiarism", "on + 主題"], ["cite one's sources", "註明出處", "Even ancient Chinese scholars cited their sources.", "—"], ["have the desired effect", "達到預期效果", "My lesson didn't quite have the desired effect.", "用 desired，不用 wanted"], ["look back", "回想", "Looking back, I shouldn't have been surprised.", "常用 Looking back 開頭"], ["fall flat", "沒有效果、落空", "Such an antiquarian exercise can fall flat", "≠ fall apart（瓦解）"], ["identify with", "認同", "a connection that the student doesn't identify with", "≠ identify as（自認為）"], ["go further than", "比…更進一步", "theorists go a lot further than I did", "further，不是 farther"], ["clash with", "與…衝突", "which can clash with Western teaching methods", "with"], ["be explained as", "被解釋為", "are all explained as manifestations of…", "as"], ["hint at", "暗示、略提", "I can hint at some answers here.", "at"], ["wax and wane", "盛衰起伏", "Beliefs have waxed and waned", "兩個動詞一起變化"], ["relative to", "相對於", "the backwardness of Asians relative to Western civilization", "≠ relevant to（與…相關）"], ["point to", "指向、顯示", "This alleged influence now points to cultural differences", "to"], ["be in a state to do", "處於能夠…的狀態", "whether Confucianism is in any state today to exert the influences", "in any state to + 原形"], ["be associated with", "與…有關聯", "traits supposedly associated with East Asian students", "with"], ["take center stage", "成為焦點", "classical Confucian texts had taken center stage", "≠ take place（發生）"], ["qualify for", "取得…的資格", "to qualify for bureaucratic office", "for"], ["be swept away by", "被…掃除", "were swept away by education reforms", "sweep-swept-swept"], ["make a comeback", "捲土重來", "it's making a popular comeback in China", "≠ setback（挫折）"], ["acquire a taste for", "開始喜歡", "has acquired a taste for Confucian slogans", "for"], ["date back to", "追溯到", "revivalism dates back to the late 19th century", "to"], ["be distinct from", "不同於", "a national morality distinct from “Western individualism”", "from"], ["be keen on", "熱衷於", "were also keen on developing mass education systems", "on + V-ing"], ["be worth V-ing", "值得做…", "it's worth pointing out what's wrong", "worth + V-ing"], ["point out", "指出", "it's worth pointing out what's wrong", "out"], ["call for", "呼籲、要求", "Confucians called for a return to the rites", "for"], ["live up to", "達到（標準、期望）", "princes who failed to live up to their moral standards", "up to"], ["start out as", "一開始是", "Confucianism started out as a tradition of critical thinking", "as"], ["speak up", "大膽說出意見", "students were not afraid to speak up", "up"], ["come in for", "遭受（批評）", "they also came in for philosophically sophisticated criticism", "≠ come up with（想出）"], ["accuse sb of", "指控某人…", "accused this scholastic Confucianism of being an obstacle", "of + V-ing"], ["an obstacle to", "…的阻礙", "an obstacle to moral self-knowledge", "to"], ["pay homage to", "向…致敬", "a means for paying homage to revered scholars", "to"], ["learn from", "向…學習", "learning from the ideas of revered scholars", "from"], ["pit A against B", "使 A 與 B 對抗", "pitted examination officials against candidates", "against"], ["in the face of", "面對（困難）", "in the face of widespread corruption", "of"], ["vary between", "在…之間有差異", "rates vary greatly between East Asian countries", "between"], ["be more likely to", "更有可能…", "more likely to plagiarize if it is easy", "to + 原形"], ["conform to", "符合", "less likely to conform to “Asian learner” stereotypes", "≠ confirm（確認）"], ["emerge from", "從…出來", "Students emerging from these education systems", "from"], ["seek insight into", "想深入了解", "seeking insight into their students' learning styles", "into"], ["lead to", "導致", "has led to a neglect of public speaking", "to + 名詞"], ["over-reliance on", "過度依賴", "an over-reliance on textbook and teacher authority", "on"], ["lie behind", "是…背後的原因", "problems lying behind classroom passivity", "lie 的 V-ing 是 lying"], ["engage in", "參與、從事", "reluctance to engage in critical thinking and debate", "in"], ["not what they used to be", "不像以前那樣", "ritual propriety and deference aren't what they used to be", "used to be"], ["flip the bird", "比中指（口語）", "flip the bird at their male peers", "at + 對象"]], "mine": [["irreligious", "adj.", "不信教的", "to an irreligious British student"], ["staff", "v.", "配置人員（名詞 staff 是「員工」）", "selecting officials to staff bureaucracies"], ["bureaucracy", "n.", "官僚體系", "to staff bureaucracies in China, Korea and Vietnam"], ["fulfill", "v.", "實現、達成", "disciplined enough to fulfill national industrialization goals"], ["preach", "v.", "宣揚、說教", "superficially preached Confucian values"], ["shallow", "adj.", "淺的", "likely have a shallow 20th-century heritage"], ["era", "n.", "時代", "a previous era of sage kings"], ["reinvent", "v.", "重新塑造", "when Confucianism was reinvented as a state doctrine"], ["norm", "n.", "規範", "“Western-style” anti-plagiarism norms"], ["bribe", "v./n.", "賄賂", "candidates trying to bribe, cheat or plagiarize their way"], ["widespread", "adj.", "普遍的", "in the face of widespread corruption"], ["stereotype", "n./v.", "刻板印象", "Stereotyping the 1.5 billion；“Asian learner” stereotypes"], ["deference to", "片語", "對…的順從、尊重", "deference to teachers"], ["denounce A as B", "片語", "把 A 譴責為 B", "what Westerners denounce as plagiarism"], ["mass education systems", "片語", "大眾教育體系", "keen on developing mass education systems"], ["lack of", "片語", "缺乏", "strong deference to teachers and lack of critical thinking"], ["a return to the rites", "片語", "回歸古禮", "Confucians called for a return to the rites"], ["sage kings", "片語", "聖王", "a previous era of sage kings"], ["be eager to", "片語", "渴望去…", "princes eager to combat these “heretics”"], ["literary theft", "片語", "文學剽竊", "respectful allusion and literary theft"], ["be flattered by", "片語", "因…而感到高興", "would not have been flattered by this “cultural respect”"], ["arms race", "片語", "軍備競賽（比喻）", "A millennium-long academic arms race"], ["the battleground for", "片語", "爭奪…的戰場", "the battleground for struggles over national identity"], ["a neglect of", "片語", "忽略", "has led to a neglect of public speaking"], ["patient instruction", "片語", "耐心的教導", "can be resolved with patient instruction"], ["talk rough", "片語", "說話粗魯", "Japanese female students jokingly “talk rough”"]]}, "match": [{"id": "mg1", "title": "預測 40 字 · 第 1 組", "items": [["plagiarism", "the act of using someone else's words or ideas as if they were your own"], ["presume", "to suppose that something is true without having proof"], ["deference", "polite respect and a willingness to accept someone else's authority"], ["unconscious", "happening without a person being aware of it"], ["perceived", "believed or seen in a certain way, whether or not it is true"], ["bureaucratic", "relating to a system of government run by officials and many rules"], ["grueling", "extremely tiring and difficult"], ["revamp", "to change or improve something so that it seems new"], ["heretic", "a person whose beliefs go against the accepted teaching"], ["condemn", "to say very strongly that something is wrong"]]}, {"id": "mg2", "title": "預測 40 字 · 第 2 組", "items": [["antiquarian", "concerned with old objects or the distant past"], ["heritage", "traditions, beliefs and culture passed down from earlier generations"], ["proclivity", "a natural tendency to behave in a particular, often bad, way"], ["alleged", "said to be true, but not proven"], ["exert", "to use power or influence to affect something"], ["feudal", "relating to an old system in which lords ruled land and the people who worked on it"], ["regimen", "a strict routine or plan that must be followed"], ["instill", "to gradually put a feeling or idea into someone's mind"], ["doctrine", "a set of beliefs or principles taught by a group or a state"], ["coveted", "greatly wanted by many people"]]}, {"id": "mg3", "title": "預測 40 字 · 第 3 組", "items": [["manifestation", "a sign that shows that something exists or is happening"], ["ancient", "belonging to a time very long ago"], ["hypersensitivity", "the state of reacting too strongly to something"], ["meritocratic", "giving positions to people because of their ability and achievement"], ["ritual", "a formal ceremony or set of actions always done in the same way"], ["rebuke", "to criticize someone sharply for something they did"], ["dissent", "disagreement with official or generally accepted opinions"], ["homage", "something done or said to show great respect for someone"], ["tacitly", "in a way that is understood or accepted without being said"], ["spontaneous", "happening naturally, without being planned"]]}, {"id": "mg4", "title": "預測 40 字 · 第 4 組", "items": [["rote-learn", "to memorize something by repetition, without real understanding"], ["tyrannical", "using power in a cruel and unfair way"], ["denounce", "to say publicly that something or someone is bad or wrong"], ["revere", "to respect and admire someone very deeply"], ["allusion", "an indirect reference to another person's work or idea"], ["archaic", "very old and no longer suitable for modern times"], ["condone", "to accept or allow behavior that is wrong"], ["flux", "a state of continuous change"], ["proficiency", "a high level of skill or ability"], ["propriety", "behavior that is correct and polite according to social rules"]]}, {"id": "mg5", "title": "自己 highlight 的 12 個字", "items": [["irreligious", "not believing in or practicing any religion"], ["staff", "(verb) to provide the workers for an organization"], ["bureaucracy", "a large system of government offices run by officials"], ["fulfill", "to achieve something that was planned or hoped for"], ["preach", "to teach or strongly recommend a belief, often in a moral way"], ["shallow", "lacking depth; not having a long history or serious thought behind it"], ["era", "a long and distinct period of history"], ["reinvent", "to change something so much that it appears to be completely new"], ["norm", "an accepted standard of behavior"], ["bribe", "to offer money or gifts to make someone do something dishonest"], ["widespread", "happening in many places or among many people"], ["stereotype", "a fixed, oversimplified idea about a type of person or group"]]}]};

  const SETS = [
    { id: 'practice', title: '分題型練習', sub: '40 題，不限時 · 選擇題選了就顯示答案，填空題按「對答案」或 Enter', timed: false, instant: true },
    { id: 'phrase', title: '片語練習', sub: '30 題，不限時 · 全部是文章原句的片語搭配', timed: false, instant: true }
  ];
  const PART_NOTE = {
    A: '兩個粗體字選一個，答案多半是拼法或發音相近的陷阱字。',
    B: '從字庫選字填空，每個字用一次，記得改字形（時態、單複數、分詞）。',
    C: '三個意思相近的字，選放進句子最貼切的一個（看搭配和精確意思）。',
    D: '用字庫的字替換粗體字，常要改詞性或字形。'
  };

  const norm = s => String(s ?? '').normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").trim().replace(/\s+/g, ' ').replace(/[.。]$/, '');
  const accepts = (want, got) => String(want).split(' / ').some(w => norm(w) === norm(got));
  const isRight = (q, val) => (q.part === 'A' ? val === q.answer : q.part === 'C' ? String(val) === String(q.answer) : accepts(q.answer, val));
  const points = (setId, got) => (SETS.some(x => x.id === setId) ? null : got * 4);

  /* 單字與英文解釋配對：order[k] = 第 k 個字母（A、B…）對應的 items 索引 */
  const LETTERS = 'ABCDEFGHIJKLMNOP';
  const matchKey = (order, i) => LETTERS[order.indexOf(i)];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DATA, SETS, accepts, isRight, points, matchKey };
    return;
  }

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { saved = {}; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch { /* 預覽環境不保存 */ } };
  const ans = setId => (saved[setId] = saved[setId] || {}, saved[setId].answers = saved[setId].answers || {});
  const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const fmtDate = s => new Date(s).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  function qHTML(setId, q, instant) {
    const id = `${setId}-${q.n}`, a = ans(setId), v = a[q.n] ?? '';
    const gap = '<span class="gap">______</span>';
    let body = '';
    if (q.part === 'A') {
      body = `<p lang="en">${esc(q.text).replace('____', gap)}</p><div class="opts">${q.opts.map(o => `<label><input type="radio" name="${id}" value="${esc(o)}"${v === o ? ' checked' : ''}> <span lang="en">${esc(o)}</span></label>`).join('')}</div>`;
    } else if (q.part === 'C') {
      body = `<p lang="en">${esc(q.text).replace('____', gap)}</p><div class="opts">${q.opts.map((o, j) => `<label><input type="radio" name="${id}" value="${j}"${String(v) === String(j) ? ' checked' : ''}> <span lang="en">${'abc'[j]}. ${esc(o)}</span></label>`).join('')}</div>`;
    } else if (q.part === 'B') {
      body = `<p lang="en">${esc(q.text).replace('____', `<input type="text" class="blank" autocomplete="off" spellcheck="false" aria-label="第 ${q.n} 題答案" value="${esc(v)}">`)}${instant ? ' <button type="button" class="btn check">對答案</button>' : ''}</p>`;
    } else {
      body = `<p lang="en">${esc(q.text).replace('____', `<strong class="bold">${esc(q.bold)}</strong>`)}</p><p class="repl">→ <input type="text" class="blank" autocomplete="off" spellcheck="false" aria-label="第 ${q.n} 題：替換 ${esc(q.bold)}" value="${esc(v)}">${instant ? ' <button type="button" class="btn check">對答案</button>' : ''}</p>`;
    }
    const key = q.part === 'C' ? `${'abc'[q.answer]}. ${q.opts[q.answer]}` : q.answer;
    return `<li class="cq" value="${q.n}" data-n="${q.n}">${body}<p class="why" hidden>答案：<strong lang="en">${esc(key)}</strong>。${esc(q.why)}</p></li>`;
  }

  function setHTML(set) {
    const d = DATA[set.id];
    const parts = [...'ABCD'].map(p => {
      const qs = d.questions.filter(q => q.part === p);
      const bank = d.parts[p].bank ? `<p class="bankline" lang="en">${d.parts[p].bank.map(esc).join(' / ')}</p>` : '';
      return `<h4 lang="en">${esc(d.parts[p].title)}</h4><p class="hint">${(d.notes && d.notes[p]) || PART_NOTE[p]}</p>${bank}<ol class="cq-list">${qs.map(q => qHTML(set.id, q, set.instant)).join('')}</ol>`;
    }).join('');
    const timer = set.timed ? `<div class="timerbar"><button type="button" class="btn start">開始計時 20 分鐘</button><span class="clock" aria-live="off">${fmtTime(MOCK_SECONDS)}</span></div>` : '';
    return `<section class="cq-set rd-block" id="${set.id}" data-set="${set.id}">
<header class="set-head"><h3>${set.title}</h3><p class="meta">${set.sub}</p></header>${timer}
${parts}
<div class="rd-actions"><button type="button" class="btn grade">交卷批改</button><button type="button" class="btn reset">清除作答</button><span class="rd-score" role="status" aria-live="polite"></span></div>
<div class="history"></div></section>`;
  }

  function scoreText(setId, r) {
    const p = points(setId, r.got);
    return p === null ? `${r.got}／${r.total}` : `${p} 分（${r.got}／${r.total} 題）`;
  }

  function showHistory(sec) {
    const s = saved[sec.dataset.set] || {}, list = s.history || [];
    sec.querySelector('.history').innerHTML = list.length ? `<p class="hint">歷次成績：${list.slice(-6).map(r => `${fmtDate(r.at)} ${scoreText(sec.dataset.set, r)}${r.time ? `，用時 ${fmtTime(r.time)}` : ''}`).join('；')}</p>` : '';
  }

  function reveal(sec, n) {
    const setId = sec.dataset.set, q = DATA[setId].questions.find(x => String(x.n) === String(n));
    const li = sec.querySelector(`.cq[data-n="${q.n}"]`), ok = isRight(q, ans(setId)[q.n] ?? '');
    li.classList.toggle('right', ok); li.classList.toggle('wrong', !ok);
    li.querySelector('.why').hidden = false;
    const s = saved[setId]; s.revealed = s.revealed || {}; s.revealed[q.n] = true; save();
  }
  function hideOne(sec, li) {
    li.classList.remove('right', 'wrong'); li.querySelector('.why').hidden = true;
    const s = saved[sec.dataset.set]; if (s && s.revealed) { delete s.revealed[li.dataset.n]; save(); }
  }

  function grade(sec, timeUp) {
    const setId = sec.dataset.set, d = DATA[setId], a = ans(setId);
    let got = 0;
    d.questions.forEach(q => {
      const li = sec.querySelector(`.cq[data-n="${q.n}"]`), ok = isRight(q, a[q.n] ?? '');
      got += ok ? 1 : 0;
      li.classList.toggle('right', ok); li.classList.toggle('wrong', !ok);
      li.querySelector('.why').hidden = false;
    });
    const s = saved[setId];
    const rec = { got, total: d.questions.length, at: new Date().toISOString() };
    if (s.startedAt) { rec.time = Math.min(MOCK_SECONDS, Math.round((Date.now() - s.startedAt) / 1000)); delete s.startedAt; }
    s.last = rec; s.history = (s.history || []).concat(rec).slice(-20);
    save(); stopTimer(sec);
    sec.querySelector('.rd-score').textContent = `${timeUp ? '時間到，已自動交卷。' : ''}得分 ${scoreText(setId, rec)}`;
    showHistory(sec);
    const first = sec.querySelector('.cq.wrong');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const timers = {};
  function stopTimer(sec) {
    clearInterval(timers[sec.dataset.set]);
    const btn = sec.querySelector('.start'); if (btn) btn.textContent = '重新計時 20 分鐘';
  }
  function runTimer(sec) {
    const s = saved[sec.dataset.set], clock = sec.querySelector('.clock');
    clearInterval(timers[sec.dataset.set]);
    const tick = () => {
      const left = MOCK_SECONDS - Math.floor((Date.now() - s.startedAt) / 1000);
      clock.textContent = fmtTime(Math.max(0, left));
      clock.classList.toggle('low', left <= 120);
      if (left <= 0) grade(sec, true);
    };
    tick(); timers[sec.dataset.set] = setInterval(tick, 1000);
    sec.querySelector('.start').textContent = '計時中…（重按會從頭計時）';
  }

  function clear(sec) {
    const setId = sec.dataset.set, s = saved[setId] || {};
    s.answers = {}; s.revealed = {}; delete s.startedAt; delete s.last; saved[setId] = s; save(); stopTimer(sec);
    sec.querySelectorAll('.cq').forEach(li => {
      li.classList.remove('right', 'wrong'); li.querySelector('.why').hidden = true;
      li.querySelectorAll('input').forEach(i => { if (i.type === 'text') i.value = ''; else i.checked = false; });
    });
    const clock = sec.querySelector('.clock'); if (clock) { clock.textContent = fmtTime(MOCK_SECONDS); clock.classList.remove('low'); }
    sec.querySelector('.rd-score').textContent = '';
  }

  const row = cells => `<tr>${cells}</tr>`;
  const VOCAB = {
    main: ([star, w, pos, zh, forms, ctx, conf]) => row(`<th lang="en">${star ? '<span class="star" title="自己交的字">★</span> ' : ''}${esc(w)}</th><td class="pos">${esc(pos)}</td><td class="zh">${esc(zh)}</td><td lang="en">${esc(forms)}</td><td class="ctx" lang="en">${esc(ctx)}</td><td>${esc(conf)}</td>`),
    extra: ([w, pos, zh, ctx]) => row(`<th lang="en">${esc(w)}</th><td class="pos">${esc(pos)}</td><td class="zh">${esc(zh)}</td><td class="ctx" lang="en">${esc(ctx)}</td>`),
    phrases: ([p, zh, ctx, note]) => row(`<th lang="en">${esc(p)}</th><td class="zh">${esc(zh)}</td><td class="ctx" lang="en">${esc(ctx)}</td><td>${esc(note)}</td>`),
    mine: ([w, kind, zh, ctx]) => row(`<th lang="en">${esc(w)}</th><td class="pos">${esc(kind)}</td><td class="zh">${esc(zh)}</td><td class="ctx" lang="en">${esc(ctx)}</td>`)
  };

  function shuffled(n) {
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function matchState(g) {
    const all = saved.match = saved.match || {}, s = all[g.id] = all[g.id] || {};
    if (!Array.isArray(s.order) || s.order.length !== g.items.length) { s.order = shuffled(g.items.length); s.picks = {}; delete s.checked; save(); }
    s.picks = s.picks || {};
    return s;
  }
  function matchGroupHTML(g) {
    const s = matchState(g), n = g.items.length;
    const opts = i => `<option value="">—</option>${LETTERS.slice(0, n).split('').map(L => `<option${s.picks[i] === L ? ' selected' : ''}>${L}</option>`).join('')}`;
    const rows = g.items.map(([w], i) => `<li class="mrow" data-i="${i}"><span class="mw" lang="en">${esc(w)}</span><span class="mpick"><select class="match-select" aria-label="${esc(w)} 的英文解釋">${opts(i)}</select><span class="mkey" hidden></span></span></li>`).join('');
    const defs = s.order.map((idx, k) => `<li><b class="ml">${LETTERS[k]}</b><span lang="en">${esc(g.items[idx][1])}</span></li>`).join('');
    return `<div class="mgroup" data-g="${g.id}"><h4>${esc(g.title)}<span class="meta">（${n} 題）</span></h4>
<div class="mcols"><ol class="mwords">${rows}</ol><ol class="mdefs">${defs}</ol></div>
<div class="rd-actions"><button type="button" class="btn mcheck">對答案</button><button type="button" class="btn mshuffle">重新洗牌</button><span class="rd-score" role="status" aria-live="polite"></span></div></div>`;
  }
  function matchCheck(box, g) {
    const s = matchState(g); let got = 0;
    box.querySelectorAll('.mrow').forEach(li => {
      const i = Number(li.dataset.i), key = matchKey(s.order, i), ok = s.picks[i] === key;
      got += ok ? 1 : 0;
      li.classList.toggle('right', ok); li.classList.toggle('wrong', !ok);
      const k = li.querySelector('.mkey'); k.hidden = ok; k.textContent = `→ ${key}`;
    });
    s.checked = true; s.last = { got, total: g.items.length, at: new Date().toISOString() }; save();
    box.querySelector('.rd-score').textContent = `${got}／${g.items.length}`;
    matchTotal();
  }
  function matchTotal() {
    const all = saved.match || {}, done = DATA.match.filter(g => all[g.id] && all[g.id].last);
    const el = $('#match-total'); if (!el) return;
    el.textContent = done.length ? `已對答案 ${done.length}／${DATA.match.length} 組，合計 ${done.reduce((t, g) => t + all[g.id].last.got, 0)}／${done.reduce((t, g) => t + all[g.id].last.total, 0)}` : '';
  }
  function initMatch() {
    const root = $('#match-groups'); if (!root) return;
    const paint = () => { root.innerHTML = DATA.match.map(matchGroupHTML).join(''); DATA.match.forEach(g => { if (saved.match[g.id].checked) matchCheck(root.querySelector(`[data-g="${g.id}"]`), g); }); matchTotal(); };
    paint();
    root.addEventListener('change', e => {
      if (!e.target.matches('.match-select')) return;
      const box = e.target.closest('.mgroup'), g = DATA.match.find(x => x.id === box.dataset.g), s = matchState(g), li = e.target.closest('.mrow');
      s.picks[li.dataset.i] = e.target.value; save();
      if (li.classList.contains('right') || li.classList.contains('wrong')) { li.classList.remove('right', 'wrong'); li.querySelector('.mkey').hidden = true; }
    });
    root.addEventListener('click', e => {
      const box = e.target.closest('.mgroup'); if (!box) return;
      const g = DATA.match.find(x => x.id === box.dataset.g);
      if (e.target.matches('.mcheck')) matchCheck(box, g);
      if (e.target.matches('.mshuffle')) {
        const s = matchState(g); s.order = shuffled(g.items.length); s.picks = {}; delete s.checked; delete s.last; save();
        box.outerHTML = matchGroupHTML(g); matchTotal();
      }
    });
  }

  function init() {
    Object.keys(VOCAB).forEach(k => { $(`#vocab-${k}`).innerHTML = DATA.vocab[k].map(VOCAB[k]).join(''); });
    $('#hide-zh').addEventListener('change', e => document.body.classList.toggle('hide-zh', e.target.checked));
    $('#vocab-filter').addEventListener('input', e => {
      const f = norm(e.target.value);
      document.querySelectorAll('#vocab tbody tr').forEach(tr => { tr.hidden = f && !norm(tr.textContent).includes(f); });
    });
    initMatch();
    const root = $('#sets');
    root.innerHTML = SETS.map(setHTML).join('');
    const record = e => {
      const li = e.target.closest('.cq'), sec = e.target.closest('.cq-set'); if (!li || !sec) return;
      ans(sec.dataset.set)[li.dataset.n] = e.target.value; save();
    };
    const instantSec = el => { const sec = el.closest('.cq-set'); return sec && SETS.find(x => x.id === sec.dataset.set).instant ? sec : null; };
    root.addEventListener('change', e => {
      record(e);
      const sec = instantSec(e.target);
      if (sec && e.target.type === 'radio') reveal(sec, e.target.closest('.cq').dataset.n);
    });
    root.addEventListener('input', e => {
      if (!e.target.matches('.blank')) return;
      record(e);
      const sec = instantSec(e.target), li = e.target.closest('.cq');
      if (sec && !li.querySelector('.why').hidden) hideOne(sec, li);
    });
    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || !e.target.matches('.blank')) return;
      const sec = instantSec(e.target); if (!sec) return;
      e.preventDefault(); reveal(sec, e.target.closest('.cq').dataset.n);
    });
    root.addEventListener('click', e => {
      const sec = e.target.closest('.cq-set'); if (!sec) return;
      if (e.target.matches('.check')) { reveal(sec, e.target.closest('.cq').dataset.n); return; }
      if (e.target.matches('.grade')) grade(sec, false);
      if (e.target.matches('.reset')) clear(sec);
      if (e.target.matches('.start')) {
        const s = saved[sec.dataset.set] = saved[sec.dataset.set] || {};
        s.startedAt = Date.now(); save(); runTimer(sec);
        sec.querySelector('.cq').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    SETS.forEach(set => {
      const sec = document.getElementById(set.id), s = saved[set.id] || {};
      if (set.instant && s.revealed) Object.keys(s.revealed).forEach(n => reveal(sec, n));
      if (s.last) sec.querySelector('.rd-score').textContent = `上次得分 ${scoreText(set.id, s.last)}（${fmtDate(s.last.at)}）`;
      if (s.startedAt && Date.now() - s.startedAt < MOCK_SECONDS * 1000) runTimer(sec);
      else if (s.startedAt) { delete s.startedAt; save(); }
      showHistory(sec);
    });
    const hash = location.hash.slice(1);
    if (hash && document.getElementById(hash)) document.getElementById(hash).scrollIntoView();
  }
  document.addEventListener('DOMContentLoaded', init);
})();
