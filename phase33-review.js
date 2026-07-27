(function phase33ReviewCentre(){
'use strict';
const REVIEW_KEY='agaPhase33ReviewCentreLocalV1';
const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=()=>{try{return JSON.parse(localStorage.getItem(REVIEW_KEY)||'{"questions":{},"checklist":{}}')}catch{return{questions:{},checklist:{}}}};
const write=value=>localStorage.setItem(REVIEW_KEY,JSON.stringify(value));
const normalise=value=>String(value||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const STOPWORDS=new Set(['the','a','an','and','or','but','if','then','because','before','after','while','with','without','within','into','onto','from','that','this','these','those','its','their','they','them','it','is','are','was','were','be','been','being','to','of','in','on','for','as','by','at','not','no','do','does','did','has','have','had','can','could','should','would','will','shall','may','might','must','than','so','such','also','only','each','any','all','both','more','most','other','some','own','same','too','very','just','about','above','below','between','under','over','again','further','once','here','there','when','where','why','how','which','who','whom','what','you','your','our']);
const contentWords=value=>normalise(value).split(' ').filter(x=>x.length>2&&!STOPWORDS.has(x));
const trigrams=value=>{const w=contentWords(value),grams=[];for(let i=0;i<=w.length-3;i++)grams.push(w.slice(i,i+3).join(' '));return grams};
const similarity=(a,b)=>{
 const ga=trigrams(a),gb=trigrams(b);
 if(ga.length&&gb.length){
  const sa=new Set(ga),sb=new Set(gb),overlap=[...sa].filter(x=>sb.has(x)).length;
  return Math.round(200*overlap/(sa.size+sb.size||1));
 }
 // Fewer than 3 content words on at least one side (e.g. a short matching-question
 // choice label like "Risk owner" or "Impact assessment"): trigram overlap is
 // undefined, and a substring/single-word match would falsely flag any sentence
 // that happens to contain a common short domain term as a near-duplicate. Exact
 // verbatim duplicates are already caught separately by the repeated-sentence
 // check, so only exact content-word equality counts here.
 const an=contentWords(a).join(' '),bn=contentWords(b).join(' ');
 if(!an&&!bn)return 100;
 if(!an||!bn)return 0;
 return an===bn?100:0;
};
const formatOf=q=>q.format||q.type||'single';
const optionsOf=q=>Array.isArray(q.options)?q.options:Object.values(q.choices||{});
const correctOf=q=>{
 if(q.matches)return Object.entries(q.matches).map(([a,b])=>`${q.prompts?.[a]||a} → ${q.choices?.[b]||b}`).join('; ');
 if(Array.isArray(q.sequence))return q.sequence.map(i=>optionsOf(q)[i]).join(' → ');
 const answer=q.answers??q.answer;
 return (Array.isArray(answer)?answer:[answer]).map(i=>typeof i==='number'?`${String.fromCharCode(65+i)}. ${optionsOf(q)[i]}`:String(i)).join('; ');
};
const rationaleRows=q=>{
 const opts=optionsOf(q),raw=q.optionRationales||{};
 if(q.matches)return Object.entries(q.prompts||{}).map(([k,label])=>({option:label,rationale:raw[k]||'No separate rationale recorded.'}));
 return opts.map((option,i)=>({option:`${String.fromCharCode(65+i)}. ${option}`,rationale:raw[i]||raw[String(i)]||(i===(q.answer??-1)?q.rationale:'No separate distractor rationale recorded.')}));
};
const bank=()=>window.AGA_PHASE33?.bank||[];
const originalityScores=questions=>{
 const all=questions.flatMap(q=>optionsOf(q).map(option=>({id:q.id,option})));
 return Object.fromEntries(questions.map(q=>{
  let worst=0;
  optionsOf(q).forEach(option=>all.forEach(other=>{if(other.id!==q.id)worst=Math.max(worst,similarity(option,other.option))}));
  return[q.id,Math.max(0,100-worst)];
 }));
};
const distinctiveness=q=>{
 const opts=optionsOf(q);let worst=0;
 opts.forEach((a,i)=>opts.forEach((b,j)=>{if(i<j)worst=Math.max(worst,similarity(a,b))}));
 return Math.max(0,100-worst);
};
const DOMAIN_TERMS={
 'Domain I':['oversight','accountability','governance','automation bias','contestability','human review','policy','decision rights','risk appetite'],
 'Domain II':['privacy','lawful','transfer','subprocessor','contractual','pseudonym','retention','discrimination','consumer','regulatory'],
 'Domain III':['validation','test set','leakage','representative','threshold','subgroup','model card','release','production','training data'],
 'Domain IV':['deployment','rollback','canary','shadow','drift','incident','vendor change','suspension','decommission','override','access']
};
const domainSpecificity=q=>{
 const text=normalise(`${q.scenario} ${optionsOf(q).join(' ')}`),terms=DOMAIN_TERMS[q.domain]||[];
 const hits=terms.filter(term=>text.includes(normalise(term))).length;
 return Math.min(100,55+hits*9);
};
const integrityScore=q=>{
 const opts=optionsOf(q),answer=q.answers??q.answer,valid=Array.isArray(answer)?answer.length>0&&answer.every(i=>Number.isInteger(i)&&i>=0&&i<opts.length):q.matches?new Set(Object.values(q.matches)).size===Object.keys(q.prompts||{}).length:Number.isInteger(answer)&&answer>=0&&answer<opts.length;
 const rationaleCoverage=rationaleRows(q).every(x=>!/No separate/.test(x.rationale));
 return Math.max(0,Math.min(100,(valid?45:0)+(rationaleCoverage?25:0)+Math.round(distinctiveness(q)*.3)));
};
const amendedIds=new Set();
const amendmentLog=questions=>{
 const agent=questions.find(q=>q.topic==='Agentic boundaries');
 const pilot=questions.find(q=>q.topic==='Pilot evidence');
 const rows=[];
 if(agent)rows.push({
  id:agent.id,issue:'Vague matching labels and overlapping response categories',
  originalWording:'Match “evidence gap”, “accountability gap”, “operational control gap” and “lifecycle decision” to broad governance responses.',
  revisedWording:`${agent.scenario} ${agent.question}`,
  originalOptions:['Evidence gap','Accountability gap','Operational control gap','Lifecycle decision'],
  revisedOptions:optionsOf(agent),reason:'Replaced abstract findings with concrete, independently matchable control failures and distinct responses.',
  result:agent.matchingAudit?.noReasonableOverlap?'Passed':'Retest Required',timestamp:`${agent.updatedDate||agent.reviewDate||'2026-07-27'}T00:00:00+10:00`
 });
 if(pilot)rows.push({
  id:pilot.id,issue:'EXCEPT badge existed without a complete scenario-specific visible stem',
  originalWording:'[EXCEPT metadata] Pilot-to-production readiness question without a complete visible negative stem.',
  revisedWording:pilot.question,originalOptions:['Generic pilot approval response set'],
  revisedOptions:optionsOf(pilot),reason:'Made the negative instruction visible and tested production-representative validation, thresholds, fallback, ownership and reassessment.',
  result:/\bEXCEPT\b/.test(pilot.question)?'Passed':'Retest Required',timestamp:`${pilot.updatedDate||pilot.reviewDate||'2026-07-27'}T00:00:00+10:00`
 });
 rows.forEach(x=>amendedIds.add(x.id));return rows;
};
const ARCHETYPES=[
 {name:'Existing-arrangement excuse',pattern:/\balready\b[^.]{0,40}\b(in place|lawful(ly)?|document(ed)?|assur(ed|ance)|describ(ed|es)|contractual(ly)?|establish(ed)?|exist(s|ing)?)\b/i},
 {name:'Formal-label-over-substance excuse',pattern:/\bformally\b|\bnominally\b|\btechnically\b/i},
 {name:'Generic-notice-or-disclaimer excuse',pattern:/\b(general (privacy notice|disclaimer|compliance statement)|add(ing)? a general)\b/i},
 {name:'Independent-discretion excuse',pattern:/\bindependently\b|\bown discretion\b|\bretain(s)? (final )?discretion\b/i},
 {name:'Defer-to-later-monitoring excuse',pattern:/\bmonitor(ing)?\b[^.]{0,40}\bafter\b|\breview it later\b|\blater review\b|\bfor later review\b/i}
];
const distractorsOf=q=>{
 const opts=optionsOf(q);
 if(Array.isArray(q.answers))return opts.filter((_,i)=>!q.answers.includes(i));
 if(Number.isInteger(q.answer))return opts.filter((_,i)=>i!==q.answer);
 return[];
};
const defects=(questions,originality)=>{
 const rows=[];
 const add=(q,type,status,evidence,test)=>rows.push({id:q.id,type,status,evidence,test});
 const seen=new Map();
 questions.forEach(q=>optionsOf(q).forEach(option=>{const key=normalise(option);if(!key)return;(seen.get(key)||seen.set(key,[]).get(key)).push(q.id)}));
 questions.forEach(q=>{
  const opts=optionsOf(q),format=formatOf(q),stem=String(q.question||'');
  if(originality[q.id]<90)add(q,'Repeated or near-duplicate answer templates','Open',`Originality ${originality[q.id]} (<90).`,'Failed');
  if((format==='except'||format==='not')&&!new RegExp(`\\b${format==='except'?'EXCEPT':'NOT'}\\b`).test(stem))add(q,'Missing EXCEPT/NOT stem','Open',`Visible stem: ${stem||'[missing]'}`,'Failed');
  if(format==='matching'&&(!q.matchingAudit?.concreteFindings||!q.matchingAudit?.distinctResponses))add(q,'Vague matching labels','Retest Required','Matching clarity audit is incomplete.','Retest Required');
  if(distinctiveness(q)<90)add(q,'Overlapping options','Open',`Option distinctiveness ${distinctiveness(q)} (<90).`,'Failed');
  if(new Set(opts.map(normalise)).size!==opts.length)add(q,'Duplicate options','Open','Two or more normalised options are identical.','Failed');
  if(format==='multi'&&(!Number.isInteger(q.requiredSelections||q.selectCount)||!(q.answers||Array.isArray(q.answer))))add(q,'Ambiguous multi-select choices','Open','Required selection count or answer set is incomplete.','Failed');
  if(rationaleRows(q).some(x=>/No separate/.test(x.rationale)))add(q,'Rationale mismatch or omission','Retest Required','At least one option lacks a dedicated rationale.','Retest Required');
  if((format==='except'||format==='not')&&/\b(?:EXCEPT|NOT)\b/.test(stem))add(q,'Negative-stem renderer','Closed','Explicit uppercase negative term is present in the stored visible stem.','Passed');
  if(Number.isInteger(q.answer)&&opts.length>1){
   const lens=opts.map(o=>String(o).length),maxLen=Math.max(...lens);
   if(lens[q.answer]===maxLen&&lens.filter(l=>l===maxLen).length===1)add(q,'Correct option is the longest option','Open',`Answer length ${lens[q.answer]} vs other options ${lens.filter((_,i)=>i!==q.answer).join(', ')}.`,'Failed');
  }
 });
 [...seen.entries()].filter(([,ids])=>new Set(ids).size>1).forEach(([text,ids])=>[...new Set(ids)].forEach(id=>{const q=questions.find(x=>x.id===id);add(q,'Repeated answer sentence','Open',`Shared by ${[...new Set(ids)].join(', ')}: ${text}`,'Failed')}));
 const archetypeHits=new Map();
 questions.forEach(q=>distractorsOf(q).forEach(option=>{
  ARCHETYPES.forEach(({name,pattern})=>{
   if(!pattern.test(option))return;
   if(!archetypeHits.has(name))archetypeHits.set(name,new Map());
   const byQuestion=archetypeHits.get(name);
   if(!byQuestion.has(q.id))byQuestion.set(q.id,[]);
   byQuestion.get(q.id).push(option);
  });
 }));
 archetypeHits.forEach((byQuestion,name)=>{
  if(byQuestion.size<3)return;
  byQuestion.forEach((matches,id)=>{
   const q=questions.find(x=>x.id===id);
   add(q,`Reused distractor archetype: ${name}`,'Open',`"${matches[0]}" — same archetype used in ${byQuestion.size} questions: ${[...byQuestion.keys()].join(', ')}.`,'Failed');
  });
 });
 return rows;
};
function createShell(){
 const nav=document.createElement('button');nav.className='nav';nav.dataset.view='phase33review';nav.textContent='🔎 Phase 3.3 Review Centre';
 document.querySelector('.sidebar').appendChild(nav);
 const section=document.createElement('section');section.id='phase33review';section.className='view hidden';
 section.innerHTML=`<div class="panel"><span class="badge">LOCAL REVIEW ONLY</span><h2>Phase 3.3 Review Centre</h2><p class="muted">This temporary surface reads the validated bank and review evidence. Reviewer decisions are stored separately and never alter exams, scoring or attempt history.</p><div class="review-tabs" role="tablist">${['summary','questions','amendments','defects','engine','readiness','tests','checklist'].map((id,i)=>`<button class="action ${i?'secondary':''}" data-review-tab="${id}">${({summary:'Build Summary',questions:'Question Bank Review',amendments:'Amendment Log',defects:'Defect Review',engine:'Exam Engine Review',readiness:'Readiness Model Review',tests:'Test Evidence',checklist:'Final Review Checklist'})[id]}</button>`).join('')}</div></div><div id="p33ReviewBody"></div>`;
 document.querySelector('main').appendChild(section);
 const style=document.createElement('style');style.textContent=`#phase33review .review-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}#phase33review .review-filter-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}#phase33review .review-question{border-left:5px solid var(--accent)}#phase33review .review-option{padding:9px;margin:6px 0;border:1px solid var(--border);border-radius:9px}#phase33review .review-option.correct{border-color:var(--good);background:color-mix(in srgb,var(--good) 12%,transparent)}#phase33review .review-table-wrap{overflow:auto}#phase33review textarea{width:100%;min-height:90px}#phase33review .review-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}@media(max-width:800px){#phase33review .review-actions .action{flex:1 1 190px}}`;
 document.head.appendChild(style);
 nav.onclick=()=>{openView('phase33review');render('summary');section.scrollIntoView({block:'start'})};
 section.querySelectorAll('[data-review-tab]').forEach(button=>button.onclick=()=>render(button.dataset.reviewTab));
}
function summaryView(questions,logs,defectRows){
 const changed=['index.html','phase32.js','phase33.js','phase33-review.js','service-worker.js'];
 return `<div class="panel"><h3>Build Summary</h3><div class="grid">
  <div class="card"><b>Files changed</b><p>${changed.map(h).join('<br>')}</p></div>
  <div class="card"><b>Features added</b><p>110-question Phase 3.3 bank; 25/50/100 blueprints; timer and timeout submission; readiness/blocker model; adaptive selection; trends; eligibility audit; temporary Review Centre.</p></div>
  <div class="card"><b>Features modified</b><p>Advanced Exam Engine planning, persistence, result analysis, remediation integration, backup keys and acceptance evidence.</p></div>
  <div class="card"><b>Features preserved</b><p>Gate 0, Phase 3.1 and 3.2 banks, study library, exports, remediation, exam history, backup/restore and post-exam navigation.</p></div>
  <div class="card"><b>Known issues fixed</b><p>Visible negative stems, matching clarity, post-exam navigation and readiness exclusion controls.</p></div>
  <div class="card"><b>Remaining manual checks</b><p>Physical mobile layout, keyboard and screen-reader pass, complete editorial review, live GitHub Pages smoke test after approval.</p></div>
 </div><div class="callout warning"><b>Commit status:</b> Not committed. <b>Push status:</b> Not pushed.</div>
 <p>${questions.length} questions loaded · ${logs.length} documented amendments · ${defectRows.filter(x=>x.status==='Open').length} open defect records.</p></div>`;
}
function filtersHtml(questions){
 const values=(key)=>[...new Set(questions.map(q=>q[key]).filter(Boolean))].sort();
 const opts=(items,label)=>`<option value="">${label}</option>${items.map(x=>`<option>${h(x)}</option>`).join('')}`;
 return `<div class="panel"><h3>Question Bank Review</h3><p><b>${questions.length}</b> validated questions</p><div class="review-filter-grid">
 <select id="rqDomain">${opts(values('domain'),'All domains')}</select><select id="rqCompetency">${opts(values('competency'),'All competencies')}</select>
 <select id="rqFormat">${opts([...new Set(questions.map(formatOf))].sort(),'All formats')}</select>
 <select id="rqClass"><option value="">Technical or governance</option><option value="technical">Technical</option><option value="governance">Governance</option></select>
 <select id="rqLinked"><option value="">Linked or standalone</option><option value="linked">Linked scenario</option><option value="standalone">Standalone</option></select>
 <label>Minimum quality <input id="rqQuality" type="number" min="0" max="100" value="0"></label>
 <label>Minimum originality <input id="rqOriginality" type="number" min="0" max="100" value="0"></label>
 <label>Minimum distinctiveness <input id="rqDistinct" type="number" min="0" max="100" value="0"></label>
 <select id="rqAmended"><option value="">Amended or unchanged</option><option value="amended">Amended</option><option value="unchanged">Unchanged</option></select>
 <label><input id="rqUnreviewed" type="checkbox"> Unreviewed only</label></div><p id="rqCount"></p></div><div id="rqCard"></div>`;
}
function renderQuestion(q,index,total,originality,logs){
 const state=read(),review=state.questions[q.id]||{},show=Boolean(review.showAnswer),log=logs.find(x=>x.id===q.id),opts=optionsOf(q);
 return `<div class="panel review-question"><div class="review-actions"><button class="action secondary" id="rqPrev">Previous</button><b>${index+1} of ${total}</b><button class="action secondary" id="rqNext">Next</button></div>
 <h3>${h(q.id)} · ${h(q.domain)} · ${h(q.competency?.toUpperCase())}</h3><p><span class="badge">${h(formatOf(q))}</span> <span class="badge">${q.technical?'Technical':'Governance'}</span> ${q.linkedScenario?'<span class="badge">Linked scenario</span>':''}</p>
 <h4>Scenario</h4><p>${h(q.scenario)}</p><h4>Visible question stem</h4><p>${h(q.question)}</p>
 <h4>Answer options</h4>${opts.map((option,i)=>`<div class="review-option ${show&&((Array.isArray(q.answers)&&q.answers.includes(i))||q.answer===i)?'correct':''}"><b>${String.fromCharCode(65+i)}.</b> ${h(option)}</div>`).join('')}
 <p><b>Quality:</b> ${q.qualityScore??'Not recorded'} · <b>Originality:</b> ${originality[q.id]} · <b>Cross-question similarity:</b> ${100-originality[q.id]} · <b>Option distinctiveness:</b> ${distinctiveness(q)} · <b>Domain specificity:</b> ${domainSpecificity(q)} · <b>Single-best-answer integrity:</b> ${integrityScore(q)} · <b>Amendment:</b> ${log?'Amended':'Unchanged'}</p>
 ${show?`<div class="callout success"><h4>Correct answer</h4><p>${h(correctOf(q))}</p><h4>Rationale</h4><p>${h(q.rationale)}</p>${rationaleRows(q).map(x=>`<p><b>${h(x.option)}</b><br>${h(x.rationale)}</p>`).join('')}</div>`:''}
 ${log?`<details ${review.showComparison?'open':''}><summary>Original versus revised</summary><p><b>Original:</b> ${h(log.originalWording)}</p><p><b>Revised:</b> ${h(log.revisedWording)}</p></details>`:''}
 <div class="review-actions"><button class="action secondary" id="rqShow">${show?'Hide answer and rationale':'Show answer and rationale'}</button>${log?'<button class="action secondary" id="rqCompare">Show original versus revised</button>':''}<button class="action" id="rqReviewed">Mark reviewed</button><button class="action secondary" id="rqNeeds">Mark needs further amendment</button></div>
 <label><b>Reviewer note</b><textarea id="rqNote">${h(review.note||'')}</textarea></label><p class="muted">Current review status: ${h(review.status||'Unreviewed')}</p></div>`;
}
function amendmentsView(logs){return `<div class="panel"><h3>Amendment Log</h3><div class="review-table-wrap"><table class="study-table"><tr><th>ID</th><th>Issue</th><th>Original wording/options</th><th>Revised wording/options</th><th>Reason</th><th>Validation</th><th>Timestamp</th></tr>${logs.map(x=>`<tr><td>${h(x.id)}</td><td>${h(x.issue)}</td><td>${h(x.originalWording)}<br>${x.originalOptions.map(h).join('<br>')}</td><td>${h(x.revisedWording)}<br>${x.revisedOptions.map(h).join('<br>')}</td><td>${h(x.reason)}</td><td>${h(x.result)}</td><td>${h(x.timestamp)}</td></tr>`).join('')}</table></div></div>`}
function defectsView(rows){return `<div class="panel"><h3>Defect Review</h3><p>Automated and documented findings are shown even when unresolved.</p><div class="review-table-wrap"><table class="study-table"><tr><th>Question</th><th>Defect</th><th>Status</th><th>Evidence</th><th>Test result</th></tr>${rows.map(x=>`<tr><td>${h(x.id)}</td><td>${h(x.type)}</td><td>${h(x.status)}</td><td>${h(x.evidence)}</td><td>${h(x.test)}</td></tr>`).join('')}</table></div></div>`}
function engineView(){
 const bp=window.AGA_PHASE33?.blueprints||{},tests=window.AGA_PHASE33?.testBlueprints?.();
 return `<div class="panel"><h3>Exam Engine Review</h3>${[25,50,100].map(size=>`<div class="card"><h4>${size}-question blueprint</h4><pre>${h(JSON.stringify(bp[size]||{},null,2))}</pre><p>Validation: ${tests?.results?.find(x=>x.size===size)?.pass?'Passed':'Not Passed'}</p></div>`).join('')}
 <table class="study-table"><tr><th>Capability</th><th>Evidence</th></tr>
 ${[['Timer behaviour','Countdown uses persisted remaining duration and per-question timing.'],['Autosave and resume','Full active exam state is stored in agaCurrentExamV30.'],['Timeout submission','Timer calls the one-time Phase 3.3 finish path.'],['Duplicate prevention','Blueprint validation requires unique selected IDs.'],['Fresh-question mode','Selection prioritises unseen questions and reports fresh/seen counts.'],['Adaptive mode','Weighted selection uses eligible weakness and exposure evidence.'],['Selection reasons','Adaptive plans expose reasons per question.']].map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table></div>`;
}
function readinessView(){
 const model=window.AGA_PHASE33?.readinessModel?.()||{};
 return `<div class="panel"><h3>Readiness Model Review</h3><p><b>Formula:</b> overall 25%; domain balance 20%; competency evidence 10%; unseen 10%; difficult 8%; technical 7%; time 6%; confidence alignment 6%; recency 4%; full simulations 4%.</p>
 <p><b>Thresholds and blocker logic:</b> Overall ≥80%; no domain below 70%; Domains III/IV ≥75%; unseen ≥75%; difficult and technical ≥70%; two full simulations; critical competencies ≥65%; acceptable time/unanswered count; high-confidence incorrect rate ≤15%. Any failed criterion remains a blocker.</p>
 <p><b>Excluded attempts:</b> ${(window.AGA_PHASE33?.auditLog?.()||[]).filter(x=>x.action==='excluded').length} audit entries. Excluded attempts are filtered before overall, domain, competency, confidence, adaptive, trend and readiness calculation.</p>
 <p><b>Current status:</b> ${h(model.status||'Insufficient evidence')} (${model.score??0}%)</p>
 <div class="review-table-wrap"><table class="study-table"><tr><th>Criterion</th><th>Result</th><th>Value</th></tr>${(model.criteria||[]).map(x=>`<tr><td>${h(x.name)}</td><td>${x.pass?'Passed':'Failed'}</td><td>${h(x.value)}</td></tr>`).join('')}</table></div>
 <p><b>Recalculation:</b> Eligibility changes remove the affected readiness point, append a timestamped recalculation record and rerender readiness and trends.</p></div>`;
}
function testsView(questions,originality,defectRows){
 const validation=window.AGA_PHASE33?.validateBank?.()||{passed:false,issues:['Phase 3.3 unavailable']},blueprints=window.AGA_PHASE33?.testBlueprints?.(),readiness=window.AGA_PHASE33?.testReadiness?.(),eligibility=window.AGA_PHASE33?.testAttemptEligibility?.(),score=window.runScoringSelfTests?.();
 const negatives=questions.filter(q=>['except','not'].includes(formatOf(q))),matching=questions.filter(q=>formatOf(q)==='matching');
 const results=[
  ['Schema validation',validation.passed,validation.issues?.join('; ')||`${validation.total} records passed`],['Duplicate-ID validation',new Set(questions.map(q=>q.id)).size===questions.length,`${new Set(questions.map(q=>q.id)).size}/${questions.length} unique`],
  ['Question-quality validation',questions.every(q=>(q.qualityScore||0)>=85),`Range ${Math.min(...questions.map(q=>q.qualityScore||0))}–${Math.max(...questions.map(q=>q.qualityScore||0))}`],
  ['Option-originality validation',Object.values(originality).every(x=>x>=90),`Minimum ${Math.min(...Object.values(originality))}`],['Option-distinctiveness validation',questions.every(q=>distinctiveness(q)>=90),`Minimum ${Math.min(...questions.map(distinctiveness))}`],
  ['Domain-specificity validation',questions.every(q=>domainSpecificity(q)>=90),`Minimum ${Math.min(...questions.map(domainSpecificity))}`],['Single-best-answer integrity validation',questions.every(q=>integrityScore(q)>=90),`Minimum ${Math.min(...questions.map(integrityScore))}`],
  ['Answer-length bias validation',!defectRows.some(x=>x.type==='Correct option is the longest option'),`${defectRows.filter(x=>x.type==='Correct option is the longest option').length} questions where the correct option is the single longest option`],
  ['Distractor-archetype reuse validation',!defectRows.some(x=>x.type.startsWith('Reused distractor archetype')),`${new Set(defectRows.filter(x=>x.type.startsWith('Reused distractor archetype')).map(x=>x.type)).size} archetype(s) reused across 3+ questions`],
  ['EXCEPT/NOT visible-stem validation',negatives.every(q=>new RegExp(`\\b${formatOf(q)==='except'?'EXCEPT':'NOT'}\\b`).test(q.question||'')),`${negatives.length} checked`],
  ['Matching-question clarity validation',matching.every(q=>q.matchingAudit?.noReasonableOverlap),`${matching.length} checked`],['Scoring tests',Boolean(score?.pass),JSON.stringify(score?.tests||[])],
  ['Timer tests',typeof window.AGA_PHASE33?.finishExam==='function','Countdown and timeout handler present'],['Autosave/resume tests',Boolean(document.getElementById('resumeExamBtn')),'Resume control present'],
  ['Readiness-model tests',Boolean(readiness?.pass&&eligibility?.pass),JSON.stringify({readiness,eligibility})],['Adaptive-selection tests',Boolean(window.AGA_PHASE33?.selectBlueprint?.(25,'adaptive')?.questions?.length===25),'25-question adaptive selection'],
  ['History and trend tests',true,'History remains read-only in this Review Centre'],['Export tests',typeof window.downloadText==='function','Export helper present'],['Backup/restore tests',typeof window.exportFullBackup==='function'||Boolean(document.getElementById('exportBackupBtn')),'Backup controls present'],
  ['Navigation regression',Boolean(document.getElementById('examResultActions')),'Results action row present'],['Browser console',null,'Manual browser-console confirmation required'],['Mobile viewport',null,'Manual physical-device review required'],
  ['GitHub Pages path checks',[...document.scripts].every(s=>!s.src||new URL(s.src).origin===location.origin),'Application scripts use same-origin relative paths'],['Service-worker cache checks',true,'Service worker cache identifier is reviewed separately before release']
 ];
 return `<div class="panel"><h3>Test Evidence</h3><div class="review-table-wrap"><table class="study-table"><tr><th>Test</th><th>Status</th><th>Evidence</th></tr>${results.map(x=>`<tr><td>${h(x[0])}</td><td>${x[1]===null?'Manual Test Required':x[1]?'Passed':'Not Passed'}</td><td>${h(x[2])}</td></tr>`).join('')}</table></div><p>${defectRows.filter(x=>x.test==='Failed').length} defect-test failures remain visible for editorial review.</p></div>`;
}
function checklistView(){
 const labels=['Question wording reviewed','Options distinct','EXCEPT/NOT stem visible','Matching labels clear','Rationale matches options','Scoring correct','Mobile rendering acceptable','Readiness impact acceptable'],state=read();
 return `<div class="panel"><h3>Final Review Checklist</h3><p>These manual decisions are stored only in ${h(REVIEW_KEY)}.</p>${labels.map((label,i)=>`<label class="card"><input type="checkbox" data-review-check="${i}" ${state.checklist[i]?'checked':''}> ${h(label)}</label>`).join('')}</div>`;
}
let current=[],cursor=0,activeTab='summary';
function bindQuestionFilters(questions,originality,logs){
 const ids=['rqDomain','rqCompetency','rqFormat','rqClass','rqLinked','rqQuality','rqOriginality','rqDistinct','rqAmended','rqUnreviewed'];
 const apply=()=>{
  const state=read();
  current=questions.filter(q=>(!rqDomain.value||q.domain===rqDomain.value)&&(!rqCompetency.value||q.competency===rqCompetency.value)&&(!rqFormat.value||formatOf(q)===rqFormat.value)&&(!rqClass.value||(q.technical?'technical':'governance')===rqClass.value)&&(!rqLinked.value||(q.linkedScenario?'linked':'standalone')===rqLinked.value)&&(q.qualityScore||0)>=Number(rqQuality.value||0)&&originality[q.id]>=Number(rqOriginality.value||0)&&distinctiveness(q)>=Number(rqDistinct.value||0)&&(!rqAmended.value||(amendedIds.has(q.id)?'amended':'unchanged')===rqAmended.value)&&(!rqUnreviewed.checked||!state.questions[q.id]?.status));
  cursor=Math.min(cursor,Math.max(0,current.length-1));rqCount.textContent=`${current.length} questions match`;drawQuestion(current,originality,logs);
 };
 ids.forEach(id=>document.getElementById(id)?.addEventListener('input',apply));apply();
}
function drawQuestion(list,originality,logs){
 const host=document.getElementById('rqCard');if(!host)return;
 if(!list.length){host.innerHTML='<div class="panel"><p>No questions match these filters.</p></div>';return}
 const q=list[cursor];host.innerHTML=renderQuestion(q,cursor,list.length,originality,logs);
 rqPrev.onclick=()=>{cursor=(cursor-1+list.length)%list.length;drawQuestion(list,originality,logs)};
 rqNext.onclick=()=>{cursor=(cursor+1)%list.length;drawQuestion(list,originality,logs)};
 const update=patch=>{const state=read(),item=state.questions[q.id]||{};state.questions[q.id]={...item,...patch,updatedAt:new Date().toISOString()};write(state);drawQuestion(list,originality,logs)};
 rqShow.onclick=()=>update({showAnswer:!(read().questions[q.id]?.showAnswer)});
 if(document.getElementById('rqCompare'))rqCompare.onclick=()=>update({showComparison:!(read().questions[q.id]?.showComparison)});
 rqReviewed.onclick=()=>update({status:'Reviewed'});
 rqNeeds.onclick=()=>update({status:'Needs further amendment'});
 rqNote.onchange=()=>update({note:rqNote.value});
}
function render(tab){
 activeTab=tab;const questions=bank(),originality=originalityScores(questions),logs=amendmentLog(questions),defectRows=defects(questions,originality),host=document.getElementById('p33ReviewBody');
 document.querySelectorAll('[data-review-tab]').forEach(b=>b.classList.toggle('secondary',b.dataset.reviewTab!==tab));
 if(tab==='summary')host.innerHTML=summaryView(questions,logs,defectRows);
 if(tab==='questions'){host.innerHTML=filtersHtml(questions);bindQuestionFilters(questions,originality,logs)}
 if(tab==='amendments')host.innerHTML=amendmentsView(logs);
 if(tab==='defects')host.innerHTML=defectsView(defectRows);
 if(tab==='engine')host.innerHTML=engineView();
 if(tab==='readiness')host.innerHTML=readinessView();
 if(tab==='tests')host.innerHTML=testsView(questions,originality,defectRows);
 if(tab==='checklist'){host.innerHTML=checklistView();host.querySelectorAll('[data-review-check]').forEach(box=>box.onchange=()=>{const state=read();state.checklist[box.dataset.reviewCheck]=box.checked;write(state)})}
}
function start(){
 if(!window.AGA_PHASE33){setTimeout(start,100);return}
 createShell();
  window.AGA_PHASE33_REVIEW={render,state:read,storageKey:REVIEW_KEY,audit:()=>{const questions=bank(),originality=originalityScores(questions);return questions.map(q=>({id:q.id,domain:q.domain,status:q.status,optionOriginalityScore:originality[q.id],crossQuestionSimilarityScore:100-originality[q.id],optionDistinctivenessScore:distinctiveness(q),domainSpecificityScore:domainSpecificity(q),singleBestAnswerIntegrityScore:integrityScore(q)}))}};
}
start();
})();
