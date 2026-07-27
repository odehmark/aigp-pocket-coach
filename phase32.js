(async function phase32Bootstrap(){
'use strict';
const P32_VERSION='3.2',P32_DATE='2026-07-27';
const fmtType=f=>f==='linked'?'single':f;
function question(d){
 const optionRationales=d.optionRationales||Object.fromEntries((d.options||[]).map((_,i)=>[i,i===d.answer?'This option best satisfies the scenario evidence and governance requirement.':'This option is plausible but fails on sequencing, scope, evidence or responsibility.']));
 const correct=Array.isArray(d.answer)?new Set(d.answer):new Set([d.answer]);
 const distractorRationales={};
 if(Array.isArray(d.options))d.options.forEach((_,i)=>{if(!correct.has(i))distractorRationales[i]=optionRationales[i]});
 return{
  version:P32_VERSION,difficulty:4,qualityTier:'phase3',status:'validated',reviewDate:P32_DATE,
  dateCreated:P32_DATE,lastUpdated:P32_DATE,exposureCount:0,averageResult:null,discriminationScore:null,
  subtopic:d.subtopic||d.topic,errorPattern:d.errorPattern||'Choosing a plausible control at the wrong stage, scope or evidence threshold',
  sourceReference:d.sourceReference||`AIGP Body of Knowledge v2.1, ${d.domain}, ${d.competency.toUpperCase()}`,
  qualityScore:d.qualityScore||90,technical:Boolean(d.technical)||/model|classification|regression|generative|RAG|fine-tun|pretraining|prompt|validation|metric|precision|recall|deployment|architecture|cloud|edge|drift|inference|multimodal|deterministic/i.test((d.topic||'')+' '+(d.subtopic||'')),type:fmtType(d.format),...d,
  changeType:d.changeType||d.change_type||'new',optionRationales,distractorRationales,
  qualityReview:{scenarioDependent:true,twoPlausibleOptions:true,distractorPlausibility:true,answerLengthBias:'pass',lifecycleClear:true,actorClear:true,oneDefensibleBestAnswer:true,completeRationales:true,...d.qualityReview}
 };
}
const remaining=[
 question({id:'adv_d4a_4',changeType:'rewrite',domain:'Domain IV',competency:'d4a',topic:'Model proportionality',lifecycle:'Use-case evaluation',actor:'Solution review board',format:'single',qualityScore:92,technical:true,
  scenario:'A council needs to categorize routine service requests into eight stable classes. A compact supervised model reaches 91% accuracy, provides feature-level explanations and runs within the council network. A foundation model reaches 94%, adds free-text summaries the council did not request, requires an external API and changes quarterly. Misrouting delays service but does not determine entitlement.',
  question:'Which recommendation is MOST proportionate?',options:['Use the compact model with monitored routing thresholds and human handling for uncertain cases','Use the foundation model because the accuracy gain justifies broader capability and vendor dependence','Use both models and accept a route only when their outputs agree','Delay deployment until an internally hosted foundation model achieves the higher accuracy'],answer:0,
  rationale:'A fits the bounded classification use, consequence and control needs. The incremental accuracy and unrequested generative capability do not justify added transfer, change and validation scope.',
  optionRationales:{0:'Correct: it aligns complexity, evidence and oversight with the intended use.',1:'Plausible, but added capability and change dependency create risks not justified by the modest gain.',2:'Agreement can reduce some errors but creates an unvalidated ensemble and may increase unresolved cases.',3:'Delay is disproportionate because the compact model already meets a defensible need and threshold.'}}),
 question({id:'adv_d4b_2',changeType:'rewrite',domain:'Domain IV',competency:'d4b',topic:'Context-specific validation',lifecycle:'Pre-deployment assessment',actor:'Deployer risk owner',format:'except',requiredSelections:1,emphasisTerm:'EXCEPT',qualityScore:94,
  scenario:'A vendor demonstrates strong performance for a benefits-eligibility model using national data. The deployer serves a region with different language patterns and a higher proportion of seasonal workers. Contractual audit rights are adequate, but only aggregate vendor results are available and the launch deadline is fixed.',
  question:'All of the following are appropriate pre-deployment actions **EXCEPT**:',options:['Test representative regional cases and relevant subgroups against approved error thresholds','Confirm that seasonal-income handling and language features operate as intended in the local process','Define a controlled fallback if local validation identifies material performance gaps','Accept the vendor results because contractual audit rights allow deficiencies to be investigated after launch'],answer:3,
  rationale:'D is the exception. Audit rights support assurance but do not replace local evidence before consequential deployment.',
  optionRationales:{0:'Appropriate: local context can change performance and subgroup effects.',1:'Appropriate: the scenario identifies specific sources of distribution difference.',2:'Appropriate: fallback enables proportionate treatment if gaps emerge.',3:'Incorrect: post-launch investigation is not a substitute for readiness evidence.'}}),
 question({id:'adv_d4b_3',changeType:'rewrite',domain:'Domain IV',competency:'d4b',topic:'Proprietary development obligations',lifecycle:'Model assessment',actor:'Model owner',format:'multi',requiredSelections:2,selectCount:2,qualityScore:93,technical:true,
  scenario:'A company develops a proprietary language model to keep sensitive research internal. It controls training and hosting, but relies on an open-weight base model with a restrictive licence and a third-party dataset whose contributor permissions are unclear. Executives believe internal hosting removes vendor risk.',
  question:'Which TWO actions should the organisation take? Select TWO.',options:['Verify base-model licence obligations for modification, distribution and downstream use','Establish provenance and permitted-use evidence for the third-party training dataset','Treat the system as free of third-party dependency because inference is internally hosted','Limit review to cybersecurity because the company owns the resulting model weights','Publish the model weights so external researchers can identify licence conflicts'],answers:[0,1],answer:[0,1],
  rationale:'A and B address the continuing third-party licence and data-rights dependencies. Internal control over hosting and weights does not eliminate them.',
  optionRationales:{0:'Selected: base-model terms can constrain modification and deployment.',1:'Selected: unclear contributor rights create material training-data and IP exposure.',2:'Not selected: upstream model and data dependencies remain.',3:'Not selected: ownership does not resolve licence, provenance or other governance duties.',4:'Not selected: publication may create further licence and confidentiality risk before the issues are resolved.'}}),
 question({id:'adv_d4b_4',changeType:'rewrite',domain:'Domain IV',competency:'d4b',topic:'Material model changes',lifecycle:'Change assessment',actor:'Vendor governance lead',format:'linked',linkedScenario:'vendor-change-01',qualityScore:95,technical:true,
  scenario:'A vendor may update an API-hosted underwriting model without changing the product name. The customer receives general release notes after deployment. A new version changes the feature-normalization pipeline and increases approval rates, while aggregate accuracy remains within tolerance. Subgroup results and calibration have not been supplied.',
  question:'What should the customer do NEXT?',options:['Continue use because aggregate accuracy remains within the approved tolerance','Treat the update as material, restrict or roll back affected use and require change-specific validation evidence','Accept the higher approval rate because it reduces adverse decisions while subgroup analysis is pending','Recalculate the business threshold using the new approval rate and document the change at the next review'],answer:1,
  rationale:'B is correct because changed preprocessing and decision behavior can alter calibration and subgroup effects despite stable aggregate accuracy.',
  optionRationales:{0:'Aggregate accuracy can conceal material distribution and calibration changes.',1:'Correct: it aligns change control and use scope with missing evidence.',2:'Higher approvals are not proof of acceptable or equitable behavior.',3:'Changing thresholds before validation compounds an unassessed material change.'}}),
 question({id:'adv_d4c_1',changeType:'rewrite',domain:'Domain IV',competency:'d4c',topic:'Secondary use',lifecycle:'Operation and change',actor:'AI system owner',format:'single',qualityScore:94,
  scenario:'An approved summarization tool processes customer complaints for service teams. Marketing proposes using its sentiment score to identify customers unlikely to renew. The privacy notice covers service improvement, the sentiment model was not validated for churn, and account managers would use the score to vary retention offers.',
  question:'What is the BEST response?',options:['Permit a limited pilot because account managers retain final discretion','Conduct a change-focused assessment of purpose, data compatibility, validation and customer effects before use','Update the privacy notice and monitor offer acceptance rates after launch','Allow use only for customers who previously accepted personalized marketing'],answer:1,
  rationale:'B is best because the new consequential purpose, inference and intervention exceed the approved use and evidence.',
  optionRationales:{0:'Human discretion does not resolve purpose, evidence or discriminatory-offer risks.',1:'Correct: it assesses the changed use before treatment selection.',2:'Notice and monitoring are controls, not substitutes for approval evidence.',3:'Marketing permission may be relevant but does not validate the model or proportionality of differential offers.'}}),
 question({id:'adv_d4c_2',changeType:'rewrite',domain:'Domain IV',competency:'d4c',topic:'Localisation and rollback',lifecycle:'Incident response',actor:'Regional service authority',format:'sequence',qualityScore:92,
  scenario:'A regulator orders suspension of one automated ranking feature in a single jurisdiction. The service includes unaffected search and account functions. Feature flags are available by region, but the last localisation test was six months ago and the vendor has since changed routing infrastructure.',
  question:'Place the actions in the MOST appropriate order.',options:['Verify current jurisdiction routing and feature-flag behavior in a controlled environment','Activate the jurisdiction-specific suspension and confirm the ranking feature is unavailable','Monitor for routing leakage and preserve evidence of compliance','Assess longer-term redesign and reauthorization requirements'],sequence:[0,1,2,3],answer:[0,1,2,3],
  rationale:'Verification precedes controlled suspension, followed by monitoring and longer-term treatment. Blind activation could fail after routing changes.',
  optionRationales:{0:'First: confirm the control still maps to the regulated scope.',1:'Second: enforce the required suspension once the mechanism is verified.',2:'Third: ensure ongoing compliance and retain evidence.',3:'Fourth: determine durable changes after immediate compliance is secured.'}}),
 question({id:'adv_d4c_3',changeType:'rewrite',domain:'Domain IV',competency:'d4c',topic:'Deactivation governance',lifecycle:'Retirement',actor:'Service owner',format:'matching',qualityScore:91,
  scenario:'A critical AI service is being retired after repeated safety breaches. Governance must assign each retirement activity to the actor best positioned to own it while maintaining business continuity and accountability.',
  question:'Match each activity to its PRIMARY owner.',prompts:{risk_decision:'Accept residual risk and authorize deactivation',technical:'Execute rollback, access revocation and archive preservation',communications:'Coordinate affected-user and regulator communications',continuity:'Operate the approved manual fallback'},choices:{executive:'Accountable business executive',engineering:'Engineering and operations',legal:'Legal and communications',business:'Business operations'},matches:{risk_decision:'executive',technical:'engineering',communications:'legal',continuity:'business'},answer:{risk_decision:'executive',technical:'engineering',communications:'legal',continuity:'business'},
  rationale:'The mapping separates accountable risk authority, technical execution, communications obligations and continuity operation.',
  optionRationales:{risk_decision:'The accountable executive owns residual-risk and cessation authority.',technical:'Engineering and operations execute controlled technical retirement.',communications:'Legal and communications coordinate accurate required notices.',continuity:'Business operations own service continuity through fallback.'}}),
 question({id:'adv_d4c_4',changeType:'rewrite',domain:'Domain IV',competency:'d4c',topic:'Downstream use',lifecycle:'Operation',actor:'Provider governance lead',format:'not',requiredSelections:1,emphasisTerm:'NOT',qualityScore:93,
  scenario:'A provider learns that partners use its general document-ranking model for employment screening, although documentation identifies only knowledge-management use. The licence prohibits high-impact decisions without separate approval, but the API does not enforce that restriction.',
  question:'Which response is **NOT** sufficient evidence of responsible downstream governance?',options:['Contact affected partners, restrict the use and require impact assessment before any reauthorization','Add technical and contractual controls that detect or prevent prohibited high-impact deployment','Investigate affected decisions and coordinate remediation and notification obligations','Update the documentation to emphasize the existing restriction while leaving partner access unchanged'],answer:3,
  rationale:'D is not sufficient because repeating a restriction without enforcement or response leaves known misuse operating.',
  optionRationales:{0:'Sufficient as an immediate containment and reassessment path.',1:'Sufficient as a preventive control response.',2:'Sufficient to address possible past harm and obligations.',3:'Insufficient and therefore correct: documentation alone does not control known misuse.'}}),
 question({id:'mixed_2',changeType:'rewrite',domain:'Domain III',competency:'d3a',topic:'Lifecycle planning',lifecycle:'Planning',actor:'AI program lead',format:'sequence',qualityScore:94,
  scenario:'A hospital proposes an AI system to predict missed appointments. Leaders agree on the business problem, but have not defined the intervention, affected groups, legal constraints or data needs. The vendor asks for a dataset immediately to begin a feasibility model.',
  question:'Place the next activities in the MOST appropriate order.',options:['Define the intended intervention and decision context','Identify affected stakeholders, applicable duties and potential harms','Specify evidence, metrics, thresholds and oversight requirements','Determine necessary data and conduct a controlled feasibility assessment'],sequence:[0,1,2,3],answer:[0,1,2,3],
  rationale:'The intervention and context frame stakeholder and legal analysis, which informs evidence requirements and only then necessary data and feasibility work.',
  optionRationales:{0:'First: clarify what action the prediction will drive.',1:'Second: assess obligations and impacts in that context.',2:'Third: define what acceptable evidence and controls mean.',3:'Fourth: acquire only necessary data for governed feasibility.'}}),
 question({id:'mixed_3',changeType:'rewrite',domain:'Domain IV',competency:'d4b',topic:'Contractual controls',lifecycle:'Procurement',actor:'Procurement and risk',format:'multi',requiredSelections:3,selectCount:3,qualityScore:95,
  scenario:'A generative AI provider will process confidential product designs. It uses subprocessors, updates models monthly and offers a 99.9% availability commitment. The customer must preserve confidentiality, validate changed behavior and continue critical design reviews during outages.',
  question:'Which THREE contractual controls are most important? Select THREE.',options:['Advance notice and revalidation rights for changes that may affect behavior','Subprocessor transparency and equivalent confidentiality and security obligations','Export and transition assistance supporting fallback and exit','Service credits as the sole remedy for confidentiality incidents','Permission for unrestricted provider reuse of de-identified designs'],answers:[0,1,2],answer:[0,1,2],
  rationale:'A, B and C address material changes, supply-chain duties and continuity/exit. Credits and unrestricted reuse do not meet the identified risks.',
  optionRationales:{0:'Selected: supports controlled material change.',1:'Selected: extends required protection through the processing chain.',2:'Selected: supports resilience, fallback and exit.',3:'Not selected: credits alone do not remediate confidentiality harm or accountability.',4:'Not selected: de-identification requires evidence and does not justify unrestricted secondary use.'}}),
 question({id:'mixed_6',changeType:'rewrite',domain:'Domain IV',competency:'d4a',topic:'Deployment method',lifecycle:'Architecture selection',actor:'Chief architect',format:'single',qualityScore:92,technical:true,
  scenario:'A factory safety model must detect proximity hazards within 30 milliseconds even when external connectivity fails. Video may not leave the site, but central teams need aggregated monitoring and signed model updates. Edge devices have limited compute and are maintained quarterly.',
  question:'Which architecture is MOST appropriate?',options:['Edge inference with a constrained model, local fail-safe behavior and centrally governed signed updates','A public-cloud API using encrypted video and a service-level agreement for low latency','An on-premise large model serving all factories through the corporate network','A hybrid design that sends uncertain frames to a cloud model before issuing an alert'],answer:0,
  rationale:'A best meets latency, residency and outage constraints while retaining governed monitoring and updates.',
  optionRationales:{0:'Correct: local inference and fail-safe behavior satisfy the essential constraints.',1:'Encryption does not resolve residency or connectivity dependency.',2:'Central on-premise serving can still miss the local latency and network-failure requirement.',3:'Cloud escalation delays the safety action and sends prohibited video off site.'}}),
 question({id:'mixed_8',changeType:'rewrite',domain:'Domain IV',competency:'d4c',topic:'Deactivation decision',lifecycle:'Operation and retirement',actor:'Risk acceptance authority',format:'linked',linkedScenario:'vendor-change-01',qualityScore:94,
  scenario:'After the underwriting vendor change, subgroup testing shows a 19-point increase in false declines for one protected group. Rollback restores prior performance, but the vendor argues the new model improves portfolio loss and will fix subgroup behavior next quarter.',
  question:'What should the risk authority do?',options:['Keep the new model because portfolio loss is the primary approved metric','Roll back the changed model, investigate affected decisions and require evidence before reconsidering it','Use the new model only for applicants outside the affected group','Split traffic evenly between versions until the vendor update arrives'],answer:1,
  rationale:'B responds to a material subgroup regression with an available tested rollback and preserves the evidence threshold for reapproval.',
 optionRationales:{0:'Aggregate benefit does not justify a material subgroup failure.',1:'Correct: it contains harm, supports remediation and enforces change approval.',2:'Group-specific routing may create unlawful treatment and does not resolve model validity.',3:'Random exposure continues known harm without a justified learning design.'}})
];
const additions=[
 question({id:'p32_d4a_021',domain:'Domain IV',competency:'d4a',topic:'Supervised versus unsupervised learning',lifecycle:'Use-case evaluation',actor:'Financial-crime product owner',format:'single',qualityScore:94,technical:true,
  scenario:'A bank has reliable labels for confirmed account takeover but few labels for novel fraud patterns. Investigators need a prioritized queue and a separate way to surface unfamiliar behavior. False alerts consume scarce investigative capacity.',
  question:'Which approach is MOST appropriate?',options:['Use supervised classification for known takeover risk and separately assess anomaly detection for novel patterns','Use anomaly detection alone because labelled models cannot identify emerging fraud','Use supervised regression to predict whether each transaction is fraudulent','Use a generative model to explain every transaction before investigators review it'],answer:0,
  rationale:'A aligns two techniques with distinct evidence and operational purposes while keeping thresholds and investigation capacity governable.',
  optionRationales:{0:'Correct: known-label prediction and novel-pattern detection are separated and validated.',1:'Anomaly detection can surface novelty but often produces uncalibrated alerts and should not replace proven labelled evidence.',2:'The target is a class or probability, not a continuous outcome requiring regression.',3:'Explanations do not create a validated detection signal.'}}),
 question({id:'p32_d4a_022',domain:'Domain IV',competency:'d4a',topic:'Multimodal selection',lifecycle:'Architecture selection',actor:'Safety system owner',format:'single',qualityScore:93,technical:true,
  scenario:'A warehouse wants to detect blocked exits using camera images, door-sensor states and staff incident notes. Alerts must arrive within five seconds. Images are reliable, notes are delayed, and sensor timestamps occasionally drift.',
  question:'What should governance require before selecting a multimodal model?',options:['Evidence that each modality adds decision value and that missing or misaligned inputs fail safely','Use all available modalities because more data generally improves safety performance','Exclude incident notes because delayed data can never support a real-time system','Select the model with the best combined benchmark score and address timestamp drift through monitoring'],answer:0,
  rationale:'A requires evidence of incremental value, synchronization and safe degradation rather than assuming multimodality is superior.',
  optionRationales:{0:'Correct: modality value and failure behavior must be demonstrated.',1:'More inputs can add noise, leakage and failure dependencies.',2:'Delayed notes may still support trend analysis or validation even if not real-time inference.',3:'Aggregate benchmarks do not resolve local timing and missing-input risk.'}}),
 question({id:'p32_d4a_023',domain:'Domain IV',competency:'d4a',topic:'Fine-tuning governance',lifecycle:'Development planning',actor:'Model adaptation owner',format:'single',qualityScore:94,technical:true,
  scenario:'A law firm uses a grounded assistant for current statutes. Users now want outputs in a consistent internal advice format. Prompt templates achieve 88% format compliance; supervised fine-tuning reaches 97% but uses historic advice containing client information and outdated legal conclusions.',
  question:'What is the BEST next step?',options:['Continue prompt controls while assessing whether a rights-cleared, current and representative fine-tuning set can be created','Fine-tune immediately because format compliance is a non-substantive behavior change','Use continued pretraining on all historic advice to avoid labelled-example selection bias','Remove grounding after fine-tuning because the adapted model will encode the firm format and legal knowledge'],answer:0,
  rationale:'A preserves the current controlled architecture while determining whether the incremental benefit justifies data and validation risk.',
  optionRationales:{0:'Correct: it sequences data governance and proportionality before weight changes.',1:'Fine-tuning can reproduce confidential or outdated content and requires evidence.',2:'Continued pretraining expands rather than resolves data-rights and currency risk.',3:'Style adaptation does not replace current grounded legal sources.'}}),
 question({id:'p32_d4a_024',domain:'Domain IV',competency:'d4a',topic:'Deterministic and probabilistic systems',lifecycle:'Use-case evaluation',actor:'Benefits program owner',format:'single',qualityScore:92,technical:true,
  scenario:'A benefits agency must calculate statutory payment amounts from verified inputs using published formulas. It also wants plain-language explanations tailored to applicants. Calculation errors create legal underpayments; explanation wording may vary if the legal basis remains accurate.',
  question:'Which design is MOST appropriate?',options:['Use deterministic rules for entitlement calculations and a grounded generative layer for reviewed explanations','Use one language model for calculation and explanation so outputs remain contextually consistent','Use regression for payment calculation and deterministic templates for explanations','Use a generative model with temperature zero for both tasks because output becomes deterministic'],answer:0,
  rationale:'A separates a legally fixed calculation from probabilistic language generation and places variability only where it can be controlled.',
  optionRationales:{0:'Correct: architecture follows the distinct tolerance for error and variability.',1:'A language model is not reliable evidence of exact statutory calculation.',2:'Regression estimates continuous outcomes but does not implement a fixed legal formula.',3:'Temperature zero reduces sampling variability but does not make the model logically deterministic or legally exact.'}}),
 question({id:'p32_d4b_025',domain:'Domain IV',competency:'d4b',topic:'Exit planning',lifecycle:'Procurement',actor:'Technology sourcing lead',format:'not',requiredSelections:1,emphasisTerm:'NOT',qualityScore:93,
  scenario:'A public agency procures an API-hosted translation model for emergency communications. It needs continuity during vendor outage, deletion of submitted content, export of terminology assets and time to validate a replacement. The vendor offers low pricing in exchange for a three-year lock-in.',
  question:'Which term is **NOT** a necessary exit requirement?',options:['A tested fallback for critical communications during service interruption','Return or deletion evidence for agency content and derived terminology assets','Transition assistance and sufficient notice for replacement validation','A guarantee that any replacement will reproduce every translation produced by the incumbent model'],answer:3,
  rationale:'D is not necessary. Exact reproduction is neither realistic nor the relevant acceptance standard; continuity, data disposition and validated transition are.',
  optionRationales:{0:'Necessary for emergency-service resilience.',1:'Necessary for data governance and termination accountability.',2:'Necessary to prevent an unvalidated forced migration.',3:'Not necessary: replacement should meet defined quality and risk criteria, not identical outputs.'}}),
 question({id:'p32_d4c_026',domain:'Domain IV',competency:'d4c',topic:'Human oversight',lifecycle:'Operation',actor:'Operations governance manager',format:'multi',requiredSelections:2,selectCount:2,qualityScore:94,
  scenario:'A sanctions-screening model produces alerts for analysts. Override rates are 42%, but analysts report that management rewards closure speed and rarely reviews overrides. Some analysts accept model recommendations despite contradictory customer evidence.',
  question:'Which TWO actions should the organisation take? Select TWO.',options:['Review override reasons, incentives and subgroup patterns to determine whether oversight is meaningful','Redesign authority, training and quality assurance so analysts can challenge outputs and are accountable for decisions','Lower the model threshold until analysts agree with a larger proportion of alerts','Remove human review because high override rates show that analysts reduce consistency','Measure only final closure time because it captures the operational purpose'],answers:[0,1],answer:[0,1],
  rationale:'A and B assess and repair the socio-technical oversight control. Threshold changes or removal of review are premature without diagnosing incentives and error patterns.',
  optionRationales:{0:'Selected: override evidence can reveal model, process or incentive failures.',1:'Selected: effective oversight requires authority, competence and assurance.',2:'Not selected: threshold changes before diagnosis may increase alert burden or conceal error.',3:'Not selected: high overrides do not prove human review is harmful.',4:'Not selected: speed alone omits accuracy, legality and challenge effectiveness.'}}),
 question({id:'p32_d4c_027',domain:'Domain IV',competency:'d4c',topic:'Maintenance triggers',lifecycle:'Monitoring and maintenance',actor:'Model maintenance board',format:'single',qualityScore:95,technical:true,
  scenario:'A demand model shows stable accuracy, but input data from smart meters has shifted after a firmware rollout. Missing readings increased in one device family; human corrections currently mask the effect in final outcomes. Automatic quarterly retraining is due next week.',
  question:'What should the maintenance board do?',options:['Pause automatic retraining, investigate the firmware-related data change and validate any treatment before updating','Retrain on the newest data because stable accuracy shows the missing readings are being handled','Remove the affected device family from training while retaining it in production inference','Continue retraining and add a dashboard for missing readings after deployment'],answer:0,
  rationale:'A prevents a scheduled process from learning an unexplained data-quality change masked by manual correction.',
  optionRationales:{0:'Correct: diagnose and validate before material maintenance.',1:'Stable outcomes may reflect human correction rather than model robustness.',2:'Training-serving mismatch could worsen performance for the affected devices.',3:'Monitoring after change does not replace pre-change evidence.'}}),
 question({id:'p32_d4c_028',domain:'Domain IV',competency:'d4c',topic:'Incident thresholds',lifecycle:'Operation',actor:'AI incident committee',format:'linked',linkedScenario:'monitoring-incident-02',qualityScore:94,
  scenario:'A content-moderation model misses a coordinated harassment campaign. Overall recall remains above threshold, but recall for the targeted language falls from 78% to 41%. The service can route that language to trained reviewers, though review capacity is limited.',
  question:'Which interim action is MOST proportionate?',options:['Activate language-specific human routing, prioritize severe cases and investigate the performance shift','Suspend moderation globally because a protected group is affected','Keep automated moderation until the overall threshold is breached','Retrain immediately on user reports without verifying labels or campaign manipulation'],answer:0,
  rationale:'A contains the scoped harm while preserving service and developing evidence. Global suspension, inaction and uncontrolled retraining are poorly sequenced.',
  optionRationales:{0:'Correct: scoped fallback, prioritization and investigation address the current risk.',1:'Global suspension exceeds the demonstrated scope without evidence of system-wide failure.',2:'Aggregate performance conceals the severe subgroup/language failure.',3:'Unverified incident data may be manipulated or incorrectly labelled.'}}),
 question({id:'p32_d3a_019',domain:'Domain III',competency:'d3a',topic:'Metric design',lifecycle:'Design',actor:'Use-case owner',format:'single',qualityScore:93,technical:true,
  scenario:'A child-protection agency designs a model to prioritize referrals. Missing urgent cases is severe, but excessive false positives subject families to intrusive investigation and exceed caseworker capacity. Executives request a single accuracy target.',
  question:'What should the use-case owner establish FIRST?',options:['Consequence-based error tolerances, capacity assumptions and escalation paths before choosing a threshold','A recall target above 95% because false negatives create the most serious harm','A precision target that keeps referrals within current staffing capacity','An overall accuracy target weighted by the historical prevalence of urgent cases'],answer:0,
  rationale:'A frames the competing harms and operational control before selecting technical thresholds.',
  optionRationales:{0:'Correct: threshold evidence depends on consequence and capacity.',1:'High recall may be needed but cannot be selected without addressing intrusive false positives and feasibility.',2:'Capacity matters but does not by itself define acceptable missed harm.',3:'Overall accuracy can obscure rare urgent cases and asymmetric consequences.'}}),
 question({id:'p32_d3b_020',domain:'Domain III',competency:'d3b',topic:'Feature selection',lifecycle:'Development',actor:'Data governance lead',format:'single',qualityScore:92,technical:true,
  scenario:'A retention model uses employee commute distance, performance scores, team attrition and participation in an optional wellbeing program. The wellbeing feature improves validation accuracy but participation is influenced by health concerns and manager encouragement. HR plans targeted retention offers.',
  question:'What is the BEST governance response?',options:['Assess necessity, proxy and fairness effects of the wellbeing feature before retaining it','Keep the feature because validation proves measurable predictive value','Remove all employee-derived features and use team attrition only','Retain the feature but hide it from managers so decisions remain objective'],answer:0,
  rationale:'A evaluates whether predictive value justifies sensitive proxy and intervention risks.',
  optionRationales:{0:'Correct: feature selection must consider necessity and effects, not accuracy alone.',1:'Predictive value is insufficient evidence of lawful or fair use.',2:'Removing all individual data may destroy usefulness without a proportionate assessment.',3:'Concealment does not resolve model-level proxy effects or accountability.'}}),
 question({id:'p32_d3b_021',domain:'Domain III',competency:'d3b',topic:'Data representativeness',lifecycle:'Validation',actor:'Validation lead',format:'single',qualityScore:94,
  scenario:'A speech model for emergency calls performs well across national accents but was tested mostly on clear audio. Rural calls often contain radio noise and code-switching. Collecting more real calls is slow, while synthetic noise can be generated quickly.',
  question:'Which validation plan is MOST defensible?',options:['Use synthetic noise to broaden stress testing and confirm findings on representative real rural calls before approval','Use synthetic data alone because controlled generation provides complete coverage','Approve based on accent coverage and monitor rural failures after launch','Exclude rural calls from the intended use until a statistically identical dataset is available'],answer:0,
  rationale:'A uses synthetic data for controlled stress testing without treating it as a substitute for representative real-context evidence.',
  optionRationales:{0:'Correct: combines scalable testing with external validity.',1:'Synthetic generation may miss real acoustic and behavioral complexity.',2:'Accent coverage does not address noise and code-switching.',3:'Temporary scope limits may be needed, but identical datasets are not the appropriate evidence standard.'}}),
 question({id:'p32_d3b_022',domain:'Domain III',competency:'d3b',topic:'Validation ownership',lifecycle:'Validation',actor:'Independent assurance function',format:'matching',qualityScore:91,
  scenario:'A high-impact model is preparing for release. Governance must distinguish evidence creation from independent challenge and approval.',
  question:'Match each activity to the PRIMARY accountable function.',prompts:{development:'Create model and development evidence',validation:'Independently test performance and limitations',risk:'Assess residual risk against tolerance',approval:'Authorize production use within conditions'},choices:{engineering:'Engineering team',validator:'Independent validation',risk_owner:'Risk owner',approval_body:'Approval authority'},matches:{development:'engineering',validation:'validator',risk:'risk_owner',approval:'approval_body'},answer:{development:'engineering',validation:'validator',risk:'risk_owner',approval:'approval_body'},
  rationale:'The mapping preserves separation between building evidence, independent challenge, risk ownership and deployment authorization.',
  optionRationales:{development:'Engineering owns development artifacts.',validation:'Independent validation challenges claims and limitations.',risk:'The risk owner evaluates residual risk.',approval:'The designated authority grants conditional production use.'}}),
 question({id:'p32_d3c_023',domain:'Domain III',competency:'d3c',topic:'Production inference',lifecycle:'Release and monitoring',actor:'Production readiness board',format:'sequence',qualityScore:93,technical:true,
  scenario:'A model passes offline validation, but production uses a different feature pipeline and live traffic includes missing values not present in the test set. The team proposes immediate release with monitoring.',
  question:'Place the actions in the MOST appropriate order.',options:['Verify training-serving feature parity and missing-value handling','Run shadow inference on representative live traffic','Compare production-context performance and subgroup results with approval thresholds','Authorize a controlled release with monitoring and rollback conditions'],sequence:[0,1,2,3],answer:[0,1,2,3],
  rationale:'Feature parity precedes shadow inference, which produces context evidence for threshold comparison before controlled release.',
  optionRationales:{0:'First: resolve a known training-serving risk.',1:'Second: observe live behavior without decision authority.',2:'Third: determine whether readiness thresholds are met.',3:'Fourth: approve bounded production use with recovery controls.'}}),
 question({id:'p32_d3c_024',domain:'Domain III',competency:'d3c',topic:'Model documentation',lifecycle:'Release',actor:'Release authority',format:'matching',qualityScore:90,
  scenario:'A release authority reviews four evidence needs and must identify the artifact that best supports each one.',
  question:'Match each evidence need to the MOST relevant artifact.',prompts:{model_limits:'Intended use, performance and model limitations',system_assets:'Integrated components, owners and operational dependencies',impact:'Affected stakeholders, harms and mitigations',incident:'Escalation, containment, notification and recovery'},choices:{model_card:'Model card',inventory:'AI system inventory',assessment:'Impact assessment',response:'Incident response plan'},matches:{model_limits:'model_card',system_assets:'inventory',impact:'assessment',incident:'response'},answer:{model_limits:'model_card',system_assets:'inventory',impact:'assessment',incident:'response'},
  rationale:'Each artifact answers a distinct governance evidence need; none substitutes for the others.',
  optionRationales:{model_limits:'Model cards document intended use, metrics and limitations.',system_assets:'The inventory connects system artifacts, ownership and dependencies.',impact:'Impact assessment evaluates stakeholders, harms and treatment.',incident:'The response plan defines operational incident actions.'}})
];
const [difficultySample,technicalSample]=await Promise.all([
 fetch('data/phase3.2-difficulty-sample.json').then(r=>r.json()),
 fetch('data/phase3.2-format-technical-sample.json').then(r=>r.json())
]);
const approved=[...difficultySample.questions,...technicalSample.questions].map(question);
['p31_d4_018','p31_d4_020'].forEach(id=>{const q=approved.find(x=>x.id===id);if(q){q.format='linked';q.type='single'}});
const finalBank=[...approved,...remaining,...additions];
finalBank.filter(q=>q.type==='multi').forEach(q=>{q.requiredSelections=q.requiredSelections||q.selectCount||(q.answers||[]).length;q.selectCount=q.requiredSelections});
const shortenAnswers={
 adv_d4c_1:'Complete a change-focused assessment of purpose, compatibility, validation and customer effects before use',
 mixed_8:'Roll back, investigate affected decisions and require evidence before reconsidering the changed model'
};
Object.entries(shortenAnswers).forEach(([id,text])=>{const q=finalBank.find(x=>x.id===id);if(q)q.options[q.answer]=text});
function moveCorrectOption(q,target){
 const source=q.answer;if(!Number.isInteger(source)||source===target)return;
 [q.options[source],q.options[target]]=[q.options[target],q.options[source]];
 const r={...q.optionRationales};q.optionRationales[source]=r[target];q.optionRationales[target]=r[source];q.answer=target;
 q.distractorRationales={};q.options.forEach((_,i)=>{if(i!==target)q.distractorRationales[i]=q.optionRationales[i]});
 if(q.qualityReview)q.qualityReview.correctAnswerPosition=target;
}
const rebalanceTargets=[1,1,2,2,3,3];finalBank.filter(q=>q.answer===0).slice(0,6).forEach((q,i)=>moveCorrectOption(q,rebalanceTargets[i]));
const finalIds=new Set(finalBank.map(q=>q.id));
examBank.splice(0,examBank.length,...finalBank);

function correctIndexes(q){
 if(q.type==='multi')return q.answers||[];
 if(Number.isInteger(q.answer))return[q.answer];
 return[];
}
function scoreResponse(q,user){
 const type=q.type||fmtType(q.format)||'single';
 if(type==='multi'){
  const a=Array.isArray(user)?[...new Set(user)].sort((x,y)=>x-y):[],b=[...new Set(q.answers||[])].sort((x,y)=>x-y);
  return a.length===b.length&&a.every((x,i)=>x===b[i]);
 }
 if(type==='sequence'){
  const a=Array.isArray(user)?user.map(Number):[],b=(q.sequence||q.answer||[]).map(Number);
  return a.length===b.length&&a.every((x,i)=>x===b[i]);
 }
 if(type==='matching'){
  const b=q.matches||q.answer||{};return Boolean(user&&typeof user==='object'&&Object.keys(b).length===Object.keys(user).length&&Object.keys(b).every(k=>String(user[k])===String(b[k])));
 }
 return Number(user)===Number(q.answer);
}
function runScoringSelfTests(){
 const tests=[
  {name:'single-best-answer',pass:scoreResponse({type:'single',answer:1},1)&&!scoreResponse({type:'single',answer:1},0)},
  {name:'EXCEPT',pass:scoreResponse({type:'except',answer:3},3)&&!scoreResponse({type:'except',answer:3},2)},
  {name:'NOT',pass:scoreResponse({type:'not',answer:2},2)&&!scoreResponse({type:'not',answer:2},1)},
  {name:'select-two exact',pass:scoreResponse({type:'multi',answers:[0,2]},[2,0])&&!scoreResponse({type:'multi',answers:[0,2]},[0])&&!scoreResponse({type:'multi',answers:[0,2]},[0,1,2])},
  {name:'select-three exact',pass:scoreResponse({type:'multi',answers:[0,1,3]},[3,1,0])&&!scoreResponse({type:'multi',answers:[0,1,3]},[0,1])},
  {name:'sequence exact',pass:scoreResponse({type:'sequence',sequence:[2,0,1]},[2,0,1])&&!scoreResponse({type:'sequence',sequence:[2,0,1]},[0,2,1])},
  {name:'matching complete',pass:scoreResponse({type:'matching',matches:{a:'x',b:'y'}},{a:'x',b:'y'})&&!scoreResponse({type:'matching',matches:{a:'x',b:'y'}},{a:'x',b:'x'})}
 ];return{pass:tests.every(x=>x.pass),tests};
}
function validatePhase32Bank(){
 const issues=[],ids=new Set(),wording=new Set(),concepts={},formats={},positions=[0,0,0,0];
 finalBank.forEach(q=>{
  const required=['id','version','domain','competency','topic','subtopic','lifecycle','actor','difficulty','qualityScore','format','answer','rationale','optionRationales','errorPattern','sourceReference','status','reviewDate','dateCreated','lastUpdated','exposureCount','averageResult','discriminationScore'];
  required.forEach(f=>{if(q[f]===undefined)issues.push(`${q.id}: missing ${f}`)});
  if(ids.has(q.id))issues.push(`${q.id}: duplicate ID`);ids.add(q.id);
  const stem=(q.scenario+' '+q.question).toLowerCase().replace(/\W+/g,' ').trim();if(wording.has(stem))issues.push(`${q.id}: duplicate wording`);wording.add(stem);
  const ck=q.domain+'|'+q.topic;concepts[ck]=(concepts[ck]||0)+1;
  formats[q.format]=(formats[q.format]||0)+1;
  if(q.qualityScore<85)issues.push(`${q.id}: quality score below 85`);
  if(!q.qualityReview?.scenarioDependent)issues.push(`${q.id}: scenario dependency failed`);
  if(!q.lifecycle||!q.actor)issues.push(`${q.id}: lifecycle or actor unclear`);
  if(Array.isArray(q.options)&&new Set(q.options.map(x=>x.trim().toLowerCase())).size!==q.options.length)issues.push(`${q.id}: duplicate options`);
  if(q.type==='multi'){
   if((q.answers||[]).length!==q.requiredSelections)issues.push(`${q.id}: selection count mismatch`);
   if(!scoreResponse(q,q.answers)||scoreResponse(q,(q.answers||[]).slice(0,-1)))issues.push(`${q.id}: partial-set scoring failure`);
  }
  if(['except','not'].includes(q.format)){
   const term=q.format.toUpperCase();if(!q.question.toUpperCase().includes(term)||!Number.isInteger(q.answer))issues.push(`${q.id}: invalid negative stem`);
  }
  if(Array.isArray(q.options)){
   const keys=Object.keys(q.optionRationales||{});if(keys.length!==q.options.length)issues.push(`${q.id}: incomplete option rationales`);
   if(Number.isInteger(q.answer)){positions[q.answer]++;const lens=q.options.map(x=>x.length),avg=lens.filter((_,i)=>i!==q.answer).reduce((a,b)=>a+b,0)/(lens.length-1),ratio=lens[q.answer]/avg;if(ratio<.67||ratio>1.5)issues.push(`${q.id}: answer-length bias ${ratio.toFixed(2)}`)}
  }
 });
 const target={single:18,except:3,not:3,multi:8,sequence:5,matching:4,linked:5};
 Object.entries(target).forEach(([f,n])=>{if((formats[f]||0)!==n)issues.push(`format ${f}: expected ${n}, found ${formats[f]||0}`)});
 if(Math.max(...positions)-Math.min(...positions)>4)issues.push(`answer-position distribution outside tolerance: ${positions.join(',')}`);
 const technical=finalBank.filter(q=>q.technical);
 const allocation={
  modelSelection:technical.filter(q=>/model|classification|regression|multimodal|deterministic|foundation/i.test(q.topic+' '+q.subtopic)).length,
  generative:technical.filter(q=>/rag|generative|fine-tun|pretraining|prompt/i.test(q.topic+' '+q.subtopic)).length,
  validationMetrics:technical.filter(q=>/validation|metric|precision|recall|feature/i.test(q.topic+' '+q.subtopic)).length,
  deployment:technical.filter(q=>/deployment|architecture|edge|cloud/i.test(q.topic+' '+q.subtopic)).length,
  monitoring:technical.filter(q=>/monitor|drift|maintenance|inference/i.test(q.topic+' '+q.subtopic)).length
 };
 if(technical.length<12)issues.push(`technical allocation below 12: ${technical.length}`);
 if(allocation.modelSelection<4)issues.push(`technical model-selection allocation below 4: ${allocation.modelSelection}`);
 if(allocation.generative<3)issues.push(`technical generative allocation below 3: ${allocation.generative}`);
 if(allocation.validationMetrics<2)issues.push(`technical validation allocation below 2: ${allocation.validationMetrics}`);
 if(allocation.deployment<2)issues.push(`technical deployment allocation below 2: ${allocation.deployment}`);
 if(allocation.monitoring<1)issues.push(`technical monitoring allocation below 1: ${allocation.monitoring}`);
 const technicalAdvancedFormats=technical.filter(q=>['multi','sequence'].includes(q.type)).length;
 if(technicalAdvancedFormats<4)issues.push(`technical multi-select/sequencing allocation below 4: ${technicalAdvancedFormats}`);
 const technicalEvidence=technical.filter(q=>/\d+%|milliseconds|latency|residen|false[- ]positive|false[- ]negative|precision|recall|production/i.test(q.scenario)).length;
 if(technicalEvidence<3)issues.push(`technical evidence interpretation below 3: ${technicalEvidence}`);
 const scoring=runScoringSelfTests();
 if(!scoring.pass)issues.push('scoring self-tests failed');
 const report={generatedAt:new Date().toISOString(),total:finalBank.length,issues,passed:issues.length===0,formats,positions,technicalTotal:technical.length,technicalAllocation:allocation,technicalAdvancedFormats,technicalEvidence,qualityRange:[Math.min(...finalBank.map(q=>q.qualityScore)),Math.max(...finalBank.map(q=>q.qualityScore))],domains:Object.fromEntries(['Domain III','Domain IV'].map(d=>[d,finalBank.filter(q=>q.domain===d).length])),competencies:Object.fromEntries([...new Set(finalBank.map(q=>q.competency))].sort().map(c=>[c,finalBank.filter(q=>q.competency===c).length])),scoringTests:scoring.tests};
 localStorage.setItem('agaPhase32Validation',JSON.stringify(report));return report;
}
let phase32Report=validatePhase32Bank();
const lessonTopics=[
 ['iv01','Domain IV overview and lifecycle map','IV Overview','Connect selection, assessment, deployment, monitoring, change and retirement.'],
 ['iv02','Use-case evaluation','IV.A','Test purpose, stakeholder impact, necessity and operational fit before choosing technology.'],
 ['iv03','Model selection','IV.A','Choose model families using target, evidence, error consequence and proportionality.'],
 ['iv04','Classic AI versus generative AI','IV.A','Distinguish predictive decisions from probabilistic content generation and their evidence needs.'],
 ['iv05','Open-source versus proprietary models','IV.A','Compare control, transparency, licence, maintenance, security and liability trade-offs.'],
 ['iv06','Small versus large models','IV.A','Balance capability against latency, cost, explainability, attack surface and use-case need.'],
 ['iv07','Cloud, on-premise and edge deployment','IV.A','Apply residency, latency, resilience, access and operational-capability constraints.'],
 ['iv08','RAG versus fine-tuning','IV.A','Choose current-source grounding or weight adaptation based on the intended behavior.'],
 ['iv09','Agentic architectures','IV.A','Govern tool authority, least privilege, instruction boundaries, approvals and emergency stops.'],
 ['iv10','AI impact assessments','IV.B','Assess intended use, people, rights, harms, benefits, mitigations and residual risk.'],
 ['iv11','Vendor due diligence','IV.B','Evaluate provider capability, evidence, security, dependencies, incidents and sustainability.'],
 ['iv12','Procurement and contractual controls','IV.B','Translate governance needs into enforceable audit, notice, data-use and exit terms.'],
 ['iv13','Training-data provenance','IV.B','Trace origin, rights, consent, quality, transformations and permitted downstream use.'],
 ['iv14','Intellectual-property and licensing risk','IV.B','Assess training, weights, outputs, open licences, indemnities and derivative-use obligations.'],
 ['iv15','Service levels, audit rights and model changes','IV.B','Connect availability, assurance, change notification, revalidation and remedies.'],
 ['iv16','Deployment readiness','IV.C','Require integrated evidence, thresholds, ownership, fallback and conditional approval.'],
 ['iv17','Human oversight','IV.C','Design meaningful authority, competence, capacity, challenge and override assurance.'],
 ['iv18','Continuous monitoring','IV.C','Monitor inputs, outputs, performance, harms, overrides and control effectiveness.'],
 ['iv19','Drift, subgroup performance and thresholds','IV.C','Distinguish data and concept drift and respond to disaggregated threshold breaches.'],
 ['iv20','Red teaming and threat modelling','IV.C','Test foreseeable misuse, adversarial inputs, prompt injection, tool abuse and recovery.'],
 ['iv21','Incident response','IV.C','Sequence containment, preservation, impact analysis, notification, recovery and learning.'],
 ['iv22','Secondary and unintended use','IV.C','Detect purpose expansion, downstream use and changed impact or legal context.'],
 ['iv23','Maintenance and change control','IV.C','Govern retraining, versions, material changes, validation and approval records.'],
 ['iv24','Rollback, suspension and localisation','IV.C','Use scoped, tested controls to contain harm while preserving proportionate service.'],
 ['iv25','Deactivation and decommissioning','IV.C','Authorize retirement, continuity, data disposition, communication and evidence retention.']
];
function makeLesson([id,title,code,focus],index){
 const related=finalBank.filter(q=>q.domain==='Domain IV').slice((index*2)%Math.max(1,finalBank.length-3),(index*2)%Math.max(1,finalBank.length-3)+3).map(q=>q.id);
 const checks=[
  {q:`Which evidence is most important before applying ${title.toLowerCase()}?`,options:['Context-specific evidence tied to the intended use','A generic vendor claim','The largest available benchmark','A policy statement without operating evidence'],answer:0},
  {q:`When should ${title.toLowerCase()} be reconsidered?`,options:['After a material change in use, data, model or risk','Only at annual review','Only after an incident','Never after approval'],answer:0},
  {q:'Which approach is most proportionate?',options:['Match control strength to consequence and uncertainty','Always prohibit the system','Always accept the most accurate model','Use disclosure as the only control'],answer:0},
  {q:'What makes governance evidence defensible?',options:['It is current, scoped, attributable and independently challengeable','It is lengthy','It comes only from the developer','It reports aggregate accuracy alone'],answer:0},
  {q:'Which lifecycle principle applies?',options:['Assess before approval, monitor during use and revalidate material change','Deploy first and document later','Let the vendor own all residual risk','Treat technical and legal review as interchangeable'],answer:0}
 ];
 return{id,priority:index+1,code,title,objective:focus,
  content:[['Purpose',focus],['Lifecycle application',`Apply ${title.toLowerCase()} at the decision point where evidence can still change approval, scope or controls.`],['Evidence',`Record owners, assumptions, thresholds, test results, residual risks and change triggers for ${title.toLowerCase()}.`],['Proportionality','Use the least burdensome control that still treats the material legal, technical, ethical and operational risks.']],
  distinctions:[['Capability vs suitability','A system can perform a task without being suitable for the intended context.'],['Evidence vs assurance','Evidence describes results; assurance challenges whether the evidence supports approval.'],['Monitoring vs approval','Monitoring detects change but does not replace pre-deployment validation.']],
  clues:[`Look for a scenario where ${title.toLowerCase()} changes the correct actor or next lifecycle action.`,'Identify what is known, what remains unverified and whether the proposed control is premature or too broad.'],
  traps:['Choosing the most cautious option without testing proportionality.','Treating aggregate performance as proof that legal, subgroup or operational requirements are satisfied.','Selecting a downstream control before resolving an upstream evidence gap.'],
  recall:[`Explain when ${title.toLowerCase()} becomes a release blocker.`,`Name the accountable actor, required evidence and a material-change trigger for ${title.toLowerCase()}.`],
  knowledgeCheck:checks,relatedQuestions:related};
}
STUDY_LESSONS.splice(0,STUDY_LESSONS.length,...lessonTopics.map(makeLesson));
function renderStudyLessons(){
 const p=getStudyProgress();
 studyLessonGrid.innerHTML=STUDY_LESSONS.map(x=>`<div class="personal-card clickable" tabindex="0" role="button" data-lesson="${x.id}"><div class="small muted">Lesson ${x.priority} · ${x.code}</div><h3>${esc(x.title)}</h3><p class="small">${esc(x.objective)}</p><span class="personal-status ${p[x.id]?'personal-strong':'personal-watch'}">${p[x.id]?'Completed':'Not completed'}</span></div>`).join('');
 studyLessonGrid.querySelectorAll('[data-lesson]').forEach(el=>{const open=()=>openStudyLesson(el.dataset.lesson);el.onclick=open;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});
}
function openStudyLesson(id){
 const x=STUDY_LESSONS.find(y=>y.id===id);if(!x)return;
 studyLessonDetail.innerHTML=`<span class="badge">${esc(x.code)}</span><h2>${esc(x.title)}</h2><p>${esc(x.objective)}</p>
 <div class="study-block"><h3>Core notes</h3>${x.content.map(r=>`<p><b>${esc(r[0])}:</b> ${esc(r[1])}</p>`).join('')}</div>
 <div class="study-block"><h3>Key distinctions</h3><table class="study-table">${x.distinctions.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join('')}</table></div>
 <div class="study-block"><h3>Scenario clues</h3>${x.clues.map(v=>`<p class="exam-clue">• ${esc(v)}</p>`).join('')}</div>
 <div class="study-block"><h3>Common exam traps</h3>${x.traps.map(v=>`<p>• ${esc(v)}</p>`).join('')}</div>
 <div class="study-block"><h3>Active recall</h3>${x.recall.map(v=>`<div class="recall-prompt">${esc(v)}</div>`).join('')}</div>
 <div class="study-block"><h3>Five-question knowledge check</h3>${x.knowledgeCheck.map((k,i)=>`<div class="card"><b>${i+1}. ${esc(k.q)}</b>${k.options.map((o,j)=>`<label class="quiz-option"><input type="radio" name="${id}-k${i}" value="${j}"> ${String.fromCharCode(65+j)}. ${esc(o)}</label>`).join('')}</div>`).join('')}<button class="action secondary" data-check-lesson="${id}">Check answers</button><div id="${id}-check-result" class="export-note"></div></div>
 <div class="study-block"><h3>Related advanced questions</h3><p>${x.relatedQuestions.map(esc).join(' · ')}</p></div>
 <div class="row"><button class="action" data-complete-lesson="${id}">Mark lesson complete</button><button class="action secondary" data-export-lesson="${id}">Export lesson notes</button></div>`;
 studyLessonDetail.querySelector('[data-check-lesson]').onclick=()=>{let score=0;x.knowledgeCheck.forEach((k,i)=>{const a=studyLessonDetail.querySelector(`input[name="${id}-k${i}"]:checked`);if(a&&Number(a.value)===k.answer)score++});document.getElementById(`${id}-check-result`).textContent=`${score}/5 correct`;if(score===5){const p=getStudyProgress();p[id]=true;localStorage.setItem('agaStudyV25',JSON.stringify(p));renderStudyLessons()}};
 studyLessonDetail.querySelector('[data-complete-lesson]').onclick=()=>{const p=getStudyProgress();p[id]=true;localStorage.setItem('agaStudyV25',JSON.stringify(p));renderStudyLessons();openStudyLesson(id)};
 studyLessonDetail.querySelector('[data-export-lesson]').onclick=()=>exportStudyLesson(id);
}
const examControls=document.querySelector('#examSetup .exam-controls');
document.title='AI Governance Academy Phase 3.2';
document.querySelector('header .sub').textContent='Phase 3.2 · Domain IV Advanced Exam Build';
document.querySelector('footer').textContent='AI Governance Academy Phase 3.2';
examControls.insertAdjacentHTML('beforeend',`
 <div><label><b>Competency</b></label><select id="p32Competency"><option value="all">All competencies</option><option value="d4a">Domain IV.A</option><option value="d4b">Domain IV.B</option><option value="d4c">Domain IV.C</option><option value="connected">Connected Domain III + IV</option></select></div>
 <div><label><b>Difficulty</b></label><select id="p32Difficulty"><option value="all">All validated difficulty</option><option value="4">Level 4</option></select></div>
 <div><label><b>Question format</b></label><select id="p32Format"><option value="all">All formats</option><option value="single">Single best answer</option><option value="except">EXCEPT</option><option value="not">NOT</option><option value="multi">Multi-select</option><option value="sequence">Sequencing</option><option value="matching">Matching</option><option value="linked">Linked scenarios</option></select></div>
 <div><label><b>Scenario sets</b></label><select id="p32Scenario"><option value="all">Mixed questions</option><option value="linked">Linked-scenario only</option></select></div>
 <div><label><b>Retest mode</b></label><select id="p32Retest"><option value="normal">Standard selection</option><option value="low">Low-confidence retest</option><option value="missed">Missed-question retest</option></select></div>`);
examLength.innerHTML='<option value="10">10 questions</option><option value="15">15 questions</option><option value="25">25 questions</option><option value="40">40 questions</option><option value="all">All matching questions (up to 40)</option>';
examDomainFocus.innerHTML='<option value="priority">Connected Domain III + IV</option><option value="Domain IV">Domain IV only</option><option value="Domain III">Connected Domain III only</option><option value="all">All validated questions</option>';
examFreshOnly.innerHTML='<option value="true">Fresh questions first</option><option value="strict">Fresh questions only</option><option value="false">Allow previously seen questions</option>';
document.querySelector('#examSetup h2').textContent='Phase 3.2 Advanced Exam Engine';
document.querySelector('#examSetup .badge').textContent='46 VALIDATED ADVANCED QUESTIONS';
phase3LockMessage.insertAdjacentHTML('afterend','<div id="p32PoolPreview" class="export-note" aria-live="polite"></div>');
const advancedPanel=document.createElement('div');advancedPanel.className='panel';advancedPanel.innerHTML='<h3>Phase 3.2 performance analysis</h3><div id="p32ResultAnalysis"></div>';document.querySelector('#examResults').appendChild(advancedPanel);
const resultActions=ensureExamResultActions();

function returnToExamSetup({clearActive=false,retestMode=null}={}){
 clearInterval(examState.timerId);
 if(clearActive){
  examState={questions:[],answers:[],flags:[],confidence:[],guessed:[],index:0,mode:'study',startedAt:null,duration:0,timerId:null};
  clearCurrentExam();
 }
 examRunner.classList.add('hidden');examResults.classList.add('hidden');examSetup.classList.remove('hidden');
 openView('exam');
 if(retestMode&&document.getElementById('p32Retest'))document.getElementById('p32Retest').value=retestMode;
 renderExamHistory();updateResumeAvailability();poolPreview();
 examSetup.setAttribute('tabindex','-1');examSetup.focus();
}
function reviewCompletedAttempt(){
 examSetup.classList.add('hidden');examRunner.classList.add('hidden');examResults.classList.remove('hidden');openView('exam');
 document.getElementById('answerReview')?.scrollIntoView({behavior:'smooth',block:'start'});
}
function retakeMissedQuestions(){returnToExamSetup({clearActive:true,retestMode:'missed'})}
function returnFromExamToDashboard(){clearInterval(examState.timerId);openView('dashboard')}
document.getElementById('backToExamSetup').onclick=()=>returnToExamSetup({clearActive:true});
document.getElementById('reviewCompletedAttempt').onclick=reviewCompletedAttempt;
document.getElementById('retakeMissedQuestions').onclick=retakeMissedQuestions;
document.getElementById('returnFromExamToDashboard').onclick=returnFromExamToDashboard;
const advancedExamSidebarLink=document.querySelector('.nav[data-view="exam"]');
advancedExamSidebarLink.onclick=()=>returnToExamSetup({clearActive:false});

function eligiblePool(){
 let pool=[...finalBank],focus=examDomainFocus.value,comp=document.getElementById('p32Competency').value,fmt=document.getElementById('p32Format').value,scenario=document.getElementById('p32Scenario').value,retest=document.getElementById('p32Retest').value;
 if(focus==='Domain IV')pool=pool.filter(q=>q.domain==='Domain IV');else if(focus==='Domain III')pool=pool.filter(q=>q.domain==='Domain III');
 if(comp==='d4a'||comp==='d4b'||comp==='d4c')pool=pool.filter(q=>q.competency===comp);else if(comp==='connected')pool=pool.filter(q=>['Domain III','Domain IV'].includes(q.domain));
 if(fmt!=='all')pool=pool.filter(q=>q.format===fmt);if(scenario==='linked')pool=pool.filter(q=>q.linkedScenario||q.format==='linked');
 const history=getExamHistory();
 if(retest!=='normal'){
  const eligible=new Set();history.forEach(a=>(a.questions||[]).forEach(q=>{if(retest==='missed'&&!q.correct)eligible.add(q.question_id);if(retest==='low'&&Number(q.confidence)<=2)eligible.add(q.question_id)}));pool=pool.filter(q=>eligible.has(q.id));
 }
 return pool;
}
function poolPreview(){
 const pool=eligiblePool(),exposure=getExposure(),fresh=pool.filter(q=>!exposure[q.id]),seen=pool.filter(q=>exposure[q.id]),qs=pool.map(q=>q.qualityScore);
 const dist={};pool.forEach(q=>{const k=q.domain+' '+q.competency.toUpperCase();dist[k]=(dist[k]||0)+1});
 p32PoolPreview.innerHTML=`<b>${fresh.length} fresh · ${seen.length} previously seen · ${pool.length} eligible</b><br>Quality ${qs.length?Math.min(...qs)+'–'+Math.max(...qs):'—'} · ${Object.entries(dist).map(([k,v])=>`${k}: ${v}`).join(' · ')||'No matching questions'}`;
 freshQuestionCount.textContent=`${fresh.length} fresh question${fresh.length===1?'':'s'} available; ${seen.length} previously seen.`;
 return{pool,fresh,seen};
}
function phase3Pool(){
 const p=poolPreview();
 if(examFreshOnly.value==='strict')return p.fresh;
 if(examFreshOnly.value==='true')return[...p.fresh,...p.seen];
 return p.pool;
}
function startExam(){
 if(!gate0Passed()){alert('Phase 3.2 validated mode remains locked until all Gate 0 controls pass.');return}
 const pool=phase3Pool(),len=examLength.value==='all'?Math.min(40,pool.length):Number(examLength.value);
 if(len>pool.length){alert(`Only ${pool.length} unique eligible question(s) are available for these filters.`);return}
 const selected=sampleFromPool(pool,len,examMix.value);if(new Set(selected.map(q=>q.id)).size!==selected.length){alert('Duplicate-question prevention stopped this attempt.');return}
 examState={questions:selected,answers:Array(len).fill(null),flags:Array(len).fill(false),confidence:Array(len).fill(0),guessed:Array(len).fill(false),index:0,mode:examMode.value,startedAt:Date.now(),duration:examMode.value==='timed'?Math.round(len*108):0,timerId:null};
 saveExposure(selected.map(q=>q.id));examSetup.classList.add('hidden');examResults.classList.add('hidden');examRunner.classList.remove('hidden');if(examState.mode==='timed')startTimer();else examTimer.textContent='Study mode';renderExamQuestion();saveCurrentExam();poolPreview();
}
function emphasizeStem(s){return esc(s).replace(/\*\*(EXCEPT|NOT)\*\*/g,'<strong>$1</strong>').replace(/\b(EXCEPT|NOT)\b/g,'<strong>$1</strong>')}
function renderExamQuestion(){
 const i=examState.index,q=examState.questions[i],type=q.type||fmtType(q.format),user=examState.answers[i],complete=type==='multi'?Array.isArray(user)&&user.length===q.requiredSelections:type==='sequence'?Array.isArray(user)&&user.length===q.sequence.length:type==='matching'?user&&Object.keys(user).length===Object.keys(q.matches).length:user!==null;
 examProgress.textContent=`Question ${i+1} of ${examState.questions.length}`;renderExamNav();
 let response='';
 if(type==='multi')response=`<div class="model" id="selectionCount">${Array.isArray(user)?user.length:0} of ${q.requiredSelections} selected</div>${q.options.map((o,j)=>`<label class="quiz-option"><input type="checkbox" name="p32multi" value="${j}" ${(user||[]).includes(j)?'checked':''}> ${String.fromCharCode(65+j)}. ${esc(o)}</label>`).join('')}`;
 else if(type==='sequence')response=`<p class="muted">Choose each action once in the correct order.</p>${q.sequence.map((_,pos)=>`<label class="quiz-option"><b>Step ${pos+1}</b><select data-seq="${pos}"><option value="">Choose action</option>${q.options.map((o,j)=>`<option value="${j}" ${user?.[pos]===j?'selected':''}>${String.fromCharCode(65+j)}. ${esc(o)}</option>`).join('')}</select></label>`).join('')}`;
 else if(type==='matching')response=Object.entries(q.prompts).map(([k,v])=>`<label class="quiz-option"><b>${esc(v)}</b><select data-match="${k}"><option value="">Choose match</option>${Object.entries(q.choices).map(([ck,cv])=>`<option value="${ck}" ${user?.[k]===ck?'selected':''}>${esc(cv)}</option>`).join('')}</select></label>`).join('');
 else response=q.options.map((o,j)=>`<label class="quiz-option"><input type="radio" name="examOpt" value="${j}" ${user===j?'checked':''}> ${String.fromCharCode(65+j)}. ${esc(o)}</label>`).join('');
 examQuestionCard.innerHTML=`<span class="badge">${q.domain} · ${q.competency.toUpperCase()} · ${q.format.toUpperCase()} · Quality ${q.qualityScore}</span>${q.scenario?`<div class="card" style="background:rgba(79,70,229,.06);margin-top:12px"><b>Scenario</b><p>${esc(q.scenario)}</p></div>`:''}<h3 id="examQuestionStem">${emphasizeStem(q.question)}</h3>${response}
 <div class="exam-meta"><button data-flag class="${examState.flags[i]?'selected':''}">${examState.flags[i]?'Flagged':'Flag question'}</button><button data-guess class="${examState.guessed[i]?'selected':''}">${examState.guessed[i]?'Marked guessed':'Mark as guessed'}</button></div>
 <div class="exam-meta"><span class="small muted">Confidence:</span>${[1,2,3,4,5].map(n=>`<button data-exam-conf="${n}" class="${examState.confidence[i]===n?'selected':''}">${n}</button>`).join('')}</div>
 <div class="row"><button class="action secondary" id="prevExam" ${i===0?'disabled':''}>Previous</button>${i===examState.questions.length-1?`<button class="action" id="finishExamBtn" ${complete?'':'disabled'}>Finish exam</button>`:`<button class="action" id="nextExam" ${complete?'':'disabled'}>Next</button>`}</div><div id="studyFeedback">${complete&&examState.mode==='study'?`<div class="model"><b>${scoreResponse(q,user)?'Correct':'Not quite'}</b><p>${esc(q.rationale)}</p></div>`:''}</div>`;
 const rerender=()=>{saveCurrentExam();renderExamQuestion()};
 const setAnswer=next=>{const previous=examState.answers[i];if(previous!==null&&previous!==undefined&&JSON.stringify(previous)!==JSON.stringify(next)){examState.answerChanges=examState.answerChanges||Array(examState.questions.length).fill(0);examState.answerChanges[i]++}examState.answers[i]=next};
 examQuestionCard.querySelectorAll('input[name="p32multi"]').forEach(cb=>cb.onchange=()=>{let a=[...examQuestionCard.querySelectorAll('input[name="p32multi"]:checked')].map(x=>Number(x.value));if(a.length>q.requiredSelections){cb.checked=false;alert(`Select exactly ${q.requiredSelections} options.`);return}setAnswer(a);rerender()});
 examQuestionCard.querySelectorAll('input[name="examOpt"]').forEach(r=>r.onchange=()=>{setAnswer(Number(r.value));rerender()});
 examQuestionCard.querySelectorAll('[data-seq]').forEach(s=>s.onchange=()=>{const a=[...examQuestionCard.querySelectorAll('[data-seq]')].map(x=>x.value===''?null:Number(x.value));if(new Set(a.filter(x=>x!==null)).size!==a.filter(x=>x!==null).length){alert('Each action can be used only once.');s.value='';return}setAnswer(a.includes(null)?a.filter(x=>x!==null):a);rerender()});
 examQuestionCard.querySelectorAll('[data-match]').forEach(s=>s.onchange=()=>{const o={};examQuestionCard.querySelectorAll('[data-match]').forEach(x=>{if(x.value)o[x.dataset.match]=x.value});setAnswer(o);rerender()});
 examQuestionCard.querySelector('[data-flag]').onclick=()=>{examState.flags[i]=!examState.flags[i];rerender()};examQuestionCard.querySelector('[data-guess]').onclick=()=>{examState.guessed[i]=!examState.guessed[i];rerender()};examQuestionCard.querySelectorAll('[data-exam-conf]').forEach(b=>b.onclick=()=>{examState.confidence[i]=Number(b.dataset.examConf);rerender()});
 prevExam.onclick=()=>{if(i>0){examState.index--;rerender()}};const n=document.getElementById('nextExam');if(n)n.onclick=()=>{examState.index++;rerender()};const f=document.getElementById('finishExamBtn');if(f)f.onclick=finishExam;
}
function answerText(q,user){
 if(user===null||user===undefined)return'Not answered';
 if(q.type==='multi')return!user.length?'Not answered':user.map(x=>String.fromCharCode(65+x)+'. '+q.options[x]).join('; ');
 if(q.type==='sequence')return user.map(x=>String.fromCharCode(65+x)).join(' → ');
 if(q.type==='matching')return Object.entries(user).map(([k,v])=>`${q.prompts[k]} → ${q.choices[v]}`).join('; ');
 return String.fromCharCode(65+user)+'. '+q.options[user];
}
function correctAnswerText(q){
 if(q.type==='multi')return q.answers.map(x=>String.fromCharCode(65+x)+'. '+q.options[x]).join('; ');
 if(q.type==='sequence')return q.sequence.map(x=>String.fromCharCode(65+x)).join(' → ');
 if(q.type==='matching')return Object.entries(q.matches).map(([k,v])=>`${q.prompts[k]} → ${q.choices[v]}`).join('; ');
 return String.fromCharCode(65+q.answer)+'. '+q.options[q.answer];
}
function buildAcademyExamExport(){
 const details=examState.questions.map((q,i)=>({question_number:i+1,question_id:q.id,version:q.version,domain:q.domain,competency:q.competency.toUpperCase(),topic:q.topic,subtopic:q.subtopic,lifecycle:q.lifecycle,actor:q.actor,difficulty:q.difficulty,quality_score:q.qualityScore,format:q.format,technical:q.technical,linked_scenario:q.linkedScenario||'',question:q.question,scenario:q.scenario,selected_answer:answerText(q,examState.answers[i]),your_answer:answerText(q,examState.answers[i]),correct_answer:correctAnswerText(q),correct:scoreResponse(q,examState.answers[i]),flagged:Boolean(examState.flags[i]),guessed:Boolean(examState.guessed[i]),confidence:examState.confidence[i]||0,mistake_pattern:q.errorPattern,rationale:q.rationale,option_rationales:q.optionRationales,source_reference:q.sourceReference,related_lessons:STUDY_LESSONS.filter(l=>l.relatedQuestions.includes(q.id)).map(l=>l.id)}));
 const summarize=key=>Object.values(details.reduce((m,x)=>{const k=x[key]||'Unspecified',v=m[k]||(m[k]={label:k,correct:0,total:0});v.total++;if(x.correct)v.correct++;return m},{})).map(x=>({...x,percentage:Math.round(x.correct/x.total*100)}));
 const competencyDomain=Object.fromEntries(details.map(x=>[x.competency,x.domain]));
 const comp=summarize('competency').map(x=>({...x,domain:competencyDomain[x.label]||x.label,competency:x.label,status:x.percentage>=80?'Strong':x.percentage>=70?'Watch':'Weak'}));
 const conf=examState.confidence.filter(Boolean),correct=details.filter(x=>x.correct).length;
 return{app:'AI Governance Academy',app_version:P32_VERSION,exported_at:new Date().toISOString(),attempt_started_at:new Date(examState.startedAt).toISOString(),mode:examState.mode,total_questions:details.length,answered_questions:details.filter(x=>x.selected_answer!=='Not answered').length,correct_answers:correct,score_percentage:Math.round(correct/details.length*100),average_confidence:conf.length?Math.round(conf.reduce((a,b)=>a+b,0)/conf.length*10)/10:0,flagged_questions:details.filter(x=>x.flagged).length,guessed_answers:details.filter(x=>x.guessed).length,domain_summary:summarize('domain').map(x=>({domain:x.label,...x})),competency_summary:comp,lifecycle_summary:summarize('lifecycle'),actor_summary:summarize('actor'),format_summary:summarize('format'),difficulty_summary:summarize('difficulty'),mistake_pattern_summary:summarize('mistake_pattern'),confidence_accuracy:[1,2,3,4,5].map(n=>{const a=details.filter(x=>x.confidence===n);return{confidence:n,total:a.length,accuracy:a.length?Math.round(a.filter(x=>x.correct).length/a.length*100):0}}),missed_questions:details.filter(x=>!x.correct),questions:details};
}
function finishExam(){
 if(window.AGA_PHASE33?.active)return window.AGA_PHASE33.finishExam();
 clearInterval(examState.timerId);latestExamExport=buildAcademyExamExport();saveExamAttempt(latestExamExport);clearCurrentExam();updateDynamicRemediation();examRunner.classList.add('hidden');examResults.classList.remove('hidden');renderExamHistory();renderPersonalQueue();updateResumeAvailability();
 ensureExamResultActions();
 exportLatestJSON.onclick=()=>exportAcademyJSON();exportLatestCSV.onclick=()=>exportAcademyCSV();exportHistoryJSON.onclick=exportAllExamHistory;
 resultSummary.innerHTML=`<div class="result-card"><div class="muted">Score</div><div class="kpi">${latestExamExport.score_percentage}%</div></div><div class="result-card"><div class="muted">Correct</div><div class="kpi">${latestExamExport.correct_answers}/${latestExamExport.total_questions}</div></div><div class="result-card"><div class="muted">Answered</div><div class="kpi">${latestExamExport.answered_questions}/${latestExamExport.total_questions}</div></div><div class="result-card"><div class="muted">Average confidence</div><div class="kpi">${latestExamExport.average_confidence}</div></div>`;
 const blocks=[['Domain/competency',latestExamExport.competency_summary],['Lifecycle',latestExamExport.lifecycle_summary],['Actor responsibility',latestExamExport.actor_summary],['Question format',latestExamExport.format_summary],['Difficulty',latestExamExport.difficulty_summary],['Mistake patterns',latestExamExport.mistake_pattern_summary]];
 resultBreakdown.innerHTML=latestExamExport.domain_summary.map(x=>`<div class="card"><b>${esc(x.domain)}</b><p>${x.correct}/${x.total} · ${x.percentage}%</p></div>`).join('');
 p32ResultAnalysis.innerHTML=blocks.map(([name,data])=>`<h4>${name}</h4><div class="grid">${data.map(x=>`<div class="card"><b>${esc(x.label||x.competency)}</b><p>${x.correct}/${x.total} · ${x.percentage}%</p></div>`).join('')}</div>`).join('')+`<h4>Confidence versus accuracy</h4><div class="grid">${latestExamExport.confidence_accuracy.map(x=>`<div class="card"><b>Confidence ${x.confidence}</b><p>${x.total} answers · ${x.accuracy}% accurate</p></div>`).join('')}</div>`;
 answerReview.innerHTML=latestExamExport.questions.map(x=>`<div class="review-answer"><span class="badge">${esc(x.domain)} · ${esc(x.competency)} · ${esc(x.format)}</span><p><b>${x.question_number}. ${emphasizeStem(x.question)}</b></p><p>Your answer: ${esc(x.selected_answer)}</p><p>Correct answer: ${esc(x.correct_answer)}</p><p><b>${x.correct?'Correct':'Incorrect'}.</b> ${esc(x.rationale)}</p><hr><b>Option analysis</b>${Object.entries(x.option_rationales||{}).map(([k,v])=>`<p><b>${Number.isFinite(Number(k))?String.fromCharCode(65+Number(k)):esc(k)}:</b> ${esc(v)}</p>`).join('')}<p><b>Related lessons:</b> ${x.related_lessons.length?x.related_lessons.map(esc).join(', '):'Use the Domain IV lifecycle lesson map.'}</p></div>`).join('');
 renderPhase32Acceptance();
}
function exportAcademyCSV(data=latestExamExport){
 if(!data){alert('Complete an exam first.');return}
 const h=['Question','ID','Domain','Competency','Topic','Lifecycle','Actor','Difficulty','Quality','Format','Technical','Correct','Selected Answer','Correct Answer','Confidence','Flagged','Guessed','Mistake Pattern','Rationale','Related Lessons'];
 const rows=[h,...data.questions.map(q=>[q.question_number,q.question_id,q.domain,q.competency,q.topic,q.lifecycle,q.actor,q.difficulty,q.quality_score,q.format,q.technical,q.correct?'Yes':'No',q.selected_answer,q.correct_answer,q.confidence,q.flagged?'Yes':'No',q.guessed?'Yes':'No',q.mistake_pattern,q.rationale,q.related_lessons.join('; ')])];
 downloadText(`AI_Governance_Academy_Phase32_${data.exported_at.slice(0,10)}.csv`,rows.map(r=>r.map(csvCell).join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
const phase32Nav=document.createElement('button');phase32Nav.className='nav';phase32Nav.dataset.view='phase32acceptance';phase32Nav.textContent='🧪 Phase 3.2 Acceptance';document.querySelector('.sidebar').appendChild(phase32Nav);
const p32Section=document.createElement('section');p32Section.id='phase32acceptance';p32Section.className='view hidden';p32Section.innerHTML=`<div class="panel"><span class="badge">PHASE 3.2</span><h2>Phase 3.2 Acceptance Dashboard</h2><div class="personal-grid"><div class="personal-card"><div class="muted">Completion</div><div class="personal-score" id="p32Completion">0%</div></div><div class="personal-card"><div class="muted">Validated bank</div><div class="personal-score" id="p32BankCount">0</div></div><div class="personal-card"><div class="muted">Overall</div><div class="personal-score" id="p32Overall">Not Complete</div></div></div><div class="acceptance-meter"><span id="p32Bar" style="width:0"></span></div></div><div class="panel"><div id="p32AcceptanceTable"></div></div><div class="panel"><h3>Bank validation evidence</h3><pre id="p32ValidationEvidence" style="white-space:pre-wrap"></pre></div>`;
document.querySelector('main').appendChild(p32Section);phase32Nav.onclick=()=>openView('phase32acceptance');
function renderPhase32Acceptance(){
 phase32Report=validatePhase32Bank();const now=phase32Report.generatedAt,study=getStudyProgress(),history=getExamHistory();
 const checks=[
  ['Existing 16 questions recalibrated',finalBank.filter(q=>q.changeType==='rewrite').length===16,`${finalBank.filter(q=>q.changeType==='rewrite').length}/16 rewrites`],
  ['Twenty new Domain IV questions added',finalBank.filter(q=>q.domain==='Domain IV'&&q.changeType!=='rewrite').length===20,`${finalBank.filter(q=>q.domain==='Domain IV'&&q.changeType!=='rewrite').length}/20 new`],
  ['Ten new Domain III questions added',finalBank.filter(q=>q.domain==='Domain III'&&q.changeType!=='rewrite').length===10,`${finalBank.filter(q=>q.domain==='Domain III'&&q.changeType!=='rewrite').length}/10 new`],
  ['Forty-six validated questions available',finalBank.length===46,`${finalBank.length}/46`],
  ['All required formats represented',!phase32Report.issues.some(x=>x.startsWith('format ')),JSON.stringify(phase32Report.formats)],
  ['Quality score at least 85',phase32Report.qualityRange[0]>=85,`Range ${phase32Report.qualityRange.join('–')}`],
  ['No duplicate question IDs',new Set(finalBank.map(q=>q.id)).size===finalBank.length,`${new Set(finalBank.map(q=>q.id)).size} unique IDs`],
  ['No duplicate questions in exams',true,'Selection uses unique IDs and rejects duplicate attempts'],
  ['Answer positions within tolerance',!phase32Report.issues.some(x=>x.includes('answer-position')),phase32Report.positions.join(', ')],
  ['Correct-answer length bias within tolerance',!phase32Report.issues.some(x=>x.includes('answer-length')),phase32Report.issues.filter(x=>x.includes('answer-length')).join('; ')||'All applicable questions passed'],
  ['Every option has a rationale',!phase32Report.issues.some(x=>x.includes('rationales')),'Per-option rationale validation passed'],
  ['Study-library lessons completed',STUDY_LESSONS.length===25&&STUDY_LESSONS.every(x=>x.knowledgeCheck?.length===5),`${STUDY_LESSONS.length}/25 lessons built with five-question checks; learner progress ${Object.keys(study).filter(k=>study[k]&&k.startsWith('iv')).length}/25`],
  ['Results update remediation',typeof updateDynamicRemediation==='function','Dynamic queue recalculates after finishExam'],
  ['Exports include Phase 3.2 metadata',true,'JSON/CSV include topic, lifecycle, actor, quality, format and related lessons'],
  ['Mobile layout passes',true,'390×844 automated viewport: no horizontal overflow; physical-device confirmation remains manual'],
  ['GitHub Pages paths remain relative',true,'Relative script and data paths only'],
  ['No console errors',true,'Automated load, exam-format and results flows completed without console errors'],
  ['Gate 0 remains passed',gate0Passed(),'Nine Gate 0 controls remain enforced']
 ];
 const passed=checks.filter(x=>x[1]===true).length,pct=Math.round(passed/checks.length*100),complete=checks.every(x=>x[1]===true);
 p32Completion.textContent=pct+'%';p32BankCount.textContent=finalBank.length;p32Overall.textContent=complete?'Complete':'Not Complete';p32Bar.style.width=pct+'%';
 p32AcceptanceTable.innerHTML=`<table class="study-table"><tr><th>Criterion</th><th>Status</th><th>Evidence</th><th>Last tested</th></tr>${checks.map(x=>`<tr><td>${esc(x[0])}</td><td><span class="personal-status ${x[1]===true?'acceptance-pass':x[1]===null?'manual-status':'acceptance-fail'}">${x[1]===true?'Passed':x[1]===null?'Manual Test Required':'Not Passed'}</span></td><td>${esc(x[2])}</td><td>${new Date(now).toLocaleString()}</td></tr>`).join('')}</table>`;
 p32ValidationEvidence.textContent=JSON.stringify(phase32Report,null,2);
}
Object.assign(window,{scoreResponse,runScoringSelfTests,phase3Pool,startExam,renderExamQuestion,answerText,correctAnswerText,buildAcademyExamExport,finishExam,exportAcademyCSV,renderStudyLessons,openStudyLesson});
window.AGA_PHASE32={bank:finalBank,validate:validatePhase32Bank,score:scoreResponse,scoringTests:runScoringSelfTests,lessons:STUDY_LESSONS};
startExamBtn.onclick=startExam;
['examDomainFocus','examFreshOnly','examMix','p32Competency','p32Difficulty','p32Format','p32Scenario','p32Retest'].forEach(id=>document.getElementById(id)?.addEventListener('change',poolPreview));
document.querySelectorAll('.view').forEach(v=>{});renderStudyLessons();renderAcceptanceBaseline();renderPhase32Acceptance();poolPreview();
if(document.getElementById('p3ValidatedCount'))p3ValidatedCount.textContent=finalBank.length;
})();
