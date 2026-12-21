'use strict';
const PARTS={a:'A · 填空',b:'B · 二選一',c:'C · 句子配對',d:'D · 同義替換',e:'E · 三選一',f:'F · 固定搭配'};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=(n,t)=>t?(n/t*100).toFixed(1):'0.0';
const date=d=>new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',dateStyle:'medium',timeStyle:'short'}).format(new Date(d));
let selected=[],errors=[],limit=20;
function load(){
  selected=[];errors=[];
  for(const exam of DATA.exams){
    const baseline=DATA.baseline.filter(q=>q.unit===exam.unit);
    let record=null;
    try{const raw=localStorage.getItem(`cyv-unit${exam.unit}-records-v1`);if(raw)record=Unit1Core.restore(exam,JSON.parse(raw));}
    catch{errors.push(`Unit ${exam.unit} 記錄未能讀取，已保留原資料；如有紙本成績則暫作參考。`);}
    const attempts=(record?.attempts||[]).sort((a,b)=>Date.parse(a.submittedAt)-Date.parse(b.submittedAt));
    const latest=attempts.at(-1);
    const rows=latest?exam.questions.map(q=>({...q,unit:exam.unit,user:Unit1Core.answerText(q,latest.answers),...latest.results.find(r=>r.id===q.id)})):baseline.map(q=>({...q,part:q.section.slice(-1)}));
    selected.push({unit:exam.unit,exam,attempts,latest,rows,draft:!!record?.draft,source:latest?'最近線上交卷':baseline.length?'紙本批改基準':'尚未交卷'});
  }
  render();
}
function render(){
  const rows=selected.flatMap(s=>s.rows),score=rows.reduce((s,q)=>s+q.score,0),total=rows.length;
  const stats=Object.entries(PARTS).map(([part,name])=>{const qs=rows.filter(q=>q.part===part);return {part,name,total:qs.length,score:qs.reduce((s,q)=>s+q.score,0)};});
  const ranked=stats.filter(s=>s.total).sort((a,b)=>a.score/a.total-b.score/b.total);
  $('#context').textContent=errors.join(' ')||`分析 ${selected.filter(s=>s.rows.length).length} 個已完成單元；${selected.filter(s=>s.latest).length} 個使用本瀏覽器的最新交卷，其餘使用紙本基準。切換裝置後可匯入備份更新。`;
  $('#overview').innerHTML=`<div class="metrics"><div class="metric"><span>目前總成績 · 每單元一份</span><strong>${score}／${total}</strong><span>${pct(score,total)}% 正確</span></div><div class="metric"><span>優先補強</span><strong>${esc(ranked[0]?.name||'等待成績')}</strong><span>${ranked[0]?`${ranked[0].score}／${ranked[0].total} · ${pct(ranked[0].score,ranked[0].total)}%`:''}</span></div><div class="metric"><span>需訂正</span><strong>${total-score} 題</strong><span>包括漏答；F 兩個空格合計一題</span></div></div>`;
  $('#units').innerHTML=selected.map(s=>{const score=s.rows.reduce((n,q)=>n+q.score,0),base=DATA.baseline.filter(q=>q.unit===s.unit),baseScore=base.reduce((n,q)=>n+q.score,0);const diff=s.latest&&base.length?Number(pct(score,s.rows.length))-Number(pct(baseScore,base.length)):null;return `<article class="unit-card"><h3>Unit ${s.unit}</h3><small>${s.source}${s.latest?' · '+esc(date(s.latest.submittedAt)):''}</small><p><strong>${s.rows.length?`${score}／${s.rows.length}`:'等待作答'}</strong>${s.rows.length?' · '+pct(score,s.rows.length)+'%':''}</p>${diff!==null?`<p>相對紙本 ${diff>=0?'+':''}${diff.toFixed(1)} 個百分點</p>`:''}<p>${s.draft?'有未交卷草稿；不納入統計。':s.latest?`已保存 ${s.attempts.length} 次交卷。`:s.rows.length?'尚無線上交卷，先參考原卷表現。':'交卷或匯入後自動加入分析。'}</p><a href="unit${s.unit}.html">${s.draft?'繼續作答':'進入答題'}</a>${base.length?`<a href="index.html?unit=${s.unit}">看紙本批改</a>`:''}</article>`;}).join('');
  $('#parts').innerHTML=stats.map(s=>`<div class="bar-row"><strong>${s.name}</strong><div class="bar" role="img" aria-label="${s.name} 正確率 ${pct(s.score,s.total)}%"><i style="width:${pct(s.score,s.total)}%"></i></div><span>${s.score}／${s.total} · ${pct(s.score,s.total)}%</span></div>`).join('');
  const strategies={a:['先判詞性，再回字庫選字','空格前後先讀一遍，判斷需要名詞、動詞還是形容詞；填好後才改時態和複數。','看冠詞、介詞與助動詞，先排除詞性不合的字。'],b:['保留你的選項辨別優勢','每題說出兩個選項的語意或語域差異，避免只靠熟悉感。','把兩字各放回原句，比較哪一個更符合後半句的線索。'],c:['句子配對要同時查文法與意思','先看連接詞、代名詞及單複數，再把兩半句完整讀一次；不要只找重複字。','先排除主詞與動詞不合、介詞後缺受詞的句尾，再比較語意。'],d:['同義替換分五步','原字意思 → 所需詞性 → 選同義詞 → 改字形 → 重讀整句。中文意思相近，也要確認能否接原句的受詞或介詞。','先利用詞性排除；例如形容詞不能直接替換原句的動詞。'],e:['找句中的對比、因果與例子','先圈 but、rather than、because、such as 等線索，用中文預測空格意思，才看三個選項。','兩個選項都合文法時，靠前後句的解釋與對比排除。'],f:['完整搭配一起記','先預測整組意思，再從兩邊字庫選搭配；每次把動詞、名詞與介詞一起讀，不要逐字亂配。','先固定較有把握的一半，再比較另一半能否形成常見搭配；若沒有語意線索，猜測仍不可靠。']};
  const formIds=new Set(['2a-8','2a-14','2d-10','2d-13','3d-2','3d-12','4a-1','5a-9','5a-10','5d-6','5d-7']);
  const formRows=rows.filter(q=>!q.score&&q.user&&(q.part==='a'||q.part==='d')&&((formIds.has(q.id)&&DATA.baseline.some(b=>b.id===q.id&&Unit1Core.normalize(b.user)===Unit1Core.normalize(q.user)))||Unit1Core.normalize(q.user).replace(/s$/,'')===Unit1Core.normalize(q.answer).replace(/s$/,'')));
  $('#advice').innerHTML=ranked.slice(0,3).map((s,i)=>{const [title,method,guess]=strategies[s.part],examples=rows.filter(q=>q.part===s.part&&!q.score).slice(0,3);return `<article class="priority"><h3>${i+1}．${title}</h3><p>${s.name}：${s.score}／${s.total}（${pct(s.score,s.total)}%）。${method}</p><p><strong>沒把握時：</strong>${guess}</p>${examples.length?`<small>先重做：${examples.map(q=>esc(q.id)).join('、')}。</small>`:'<small>本題型已全對，可用限時重做確認是否熟練。</small>'}</article>`;}).join('')+`<article class="priority"><h3>交卷前固定檢查字形</h3><p>${formRows.length?`目前至少 ${formRows.length} 題涉及可辨認的詞形差異，`:'每次填入詞根後，'}先查單複數、時態、主詞一致及被動，再查固定介詞。4a-11 的時態有歧義，不當作確定的字形弱點。</p>${formRows.length?`<small>例如 ${formRows.slice(0,5).map(q=>`${esc(q.id)}：${esc(q.user)} → ${esc(q.answer)}`).join('；')}。</small>`:''}</article>`;
  $('#history').innerHTML=selected.map(s=>`<details><summary>Unit ${s.unit} · ${s.attempts.length} 次線上交卷${DATA.baseline.some(q=>q.unit===s.unit)?' · 另有紙本基準':''}</summary>${s.attempts.length?`<div class="table-wrap"><table><thead><tr><th>交卷時間</th><th>分數</th><th>正確率</th><th>未作答</th></tr></thead><tbody>${s.attempts.map(a=>`<tr><td>${esc(date(a.submittedAt))}</td><td>${a.score}／${a.total}</td><td>${pct(a.score,a.total)}%</td><td>${a.blank}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">尚無本瀏覽器的線上交卷。可於對應單元匯入舊記錄。</p>'}</details>`).join('');
  const oldUnit=$('#unitFilter').value,oldPart=$('#partFilter').value;
  $('#unitFilter').innerHTML='<option value="all">全部已完成單元</option>'+selected.filter(s=>s.rows.length).map(s=>`<option value="${s.unit}">Unit ${s.unit}</option>`).join('');
  $('#partFilter').innerHTML='<option value="all">全部題型</option>'+Object.entries(PARTS).map(([p,t])=>`<option value="${p}">${t}</option>`).join('');
  $('#unitFilter').value=oldUnit||'all';$('#partFilter').value=oldPart||'all';renderMistakes();
}
function renderMistakes(){
  const u=$('#unitFilter').value,p=$('#partFilter').value;
  const rows=selected.flatMap(s=>s.rows.map(q=>({...q,source:s.source}))).filter(q=>!q.score&&(u==='all'||String(q.unit)===u)&&(p==='all'||q.part===p));
  $('#mistakeCount').textContent=`共 ${rows.length} 題`;
  $('#mistakes').innerHTML=rows.slice(0,limit).map(q=>{const exam=DATA.exams.find(e=>e.unit===q.unit);const answer=q.part==='c'&&!q.answer.includes(' — ')?`${q.answer}. ${exam.endings[q.answer]}`:q.answer;return `<article class="mistake"><p><span class="qid">${esc(q.id)}</span><span class="source-tag">${esc(q.source)}</span></p><p lang="en">${esc(q.prompt)}</p><p class="wrong-answer">你的答案：${esc(q.user||'未作答')}</p><p class="correct">正確答案：${esc(answer)}</p><p><strong>為甚麼正確：</strong>${esc(q.why)}</p><p><strong>技巧：</strong>${esc(q.tip)}</p><p><strong>沒把握時：</strong>${esc(q.guess)}</p></article>`;}).join('')||'<p class="empty">目前篩選下沒有錯題。</p>';
  $('#more').hidden=limit>=rows.length;
}
$('#unitFilter').addEventListener('change',()=>{limit=20;renderMistakes()});$('#partFilter').addEventListener('change',()=>{limit=20;renderMistakes()});$('#more').addEventListener('click',()=>{limit+=20;renderMistakes()});window.addEventListener('storage',load);window.addEventListener('pageshow',load);
load();
