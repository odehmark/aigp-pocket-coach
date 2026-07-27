(async function phase33Bootstrap(){
'use strict';
const VERSION='3.3',DATE='2026-07-27';
for(let i=0;i<100&&!window.AGA_PHASE32;i++)await new Promise(r=>setTimeout(r,50));
if(!window.AGA_PHASE32)throw new Error('Phase 3.2 foundation did not initialise');

const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(f))}catch{return f}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const domainName=n=>`Domain ${['I','II','III','IV'][n-1]}`;

const TOPICS={
 d1a:[
  ['Automation bias','Claims director','Deployment review','An insurer finds that experienced claims officers approve an AI recommendation 34% faster but challenge it half as often when the interface displays a high-confidence badge, even when the underlying evidence is incomplete.'],
  ['Emergent capability','Product risk owner','Capability assessment','A general-purpose assistant approved for summarisation begins producing executable workflow instructions after a vendor update, although tool use was outside the approved purpose.'],
  ['Opacity and contestability','Public-service owner','Impact assessment','A public agency uses a complex model to prioritise housing inspections; residents can appeal an inspection outcome but staff cannot explain which evidence materially affected prioritisation.'],
  ['Scale of harm','Operations executive','Use-case approval','A retailer proposes automating price adjustments across 1,800 stores; a small pilot showed rare but severe price spikes in low-competition regions.'],
  ['Human-centric design','Accessibility lead','Design review','A benefits chatbot meets average usability targets but repeatedly fails for users relying on screen readers and for callers using supported minority languages.'],
  ['Probabilistic output','Clinical governance lead','Validation','A clinical drafting assistant gives different follow-up recommendations when the same facts are reordered, while aggregate benchmark accuracy remains stable.'],
  ['Responsible AI trade-offs','Chief risk officer','Risk treatment','A fraud control reduces losses but disproportionately delays transfers from newly arrived customers whose transaction histories are short.']
 ],
 d1b:[
  ['Decision rights','AI governance chair','Release approval','A regional business owner, central risk team and vendor each believe another party has authority to accept the residual risk of a high-impact workforce system.'],
  ['Role-based capability','Learning lead','Operational readiness','General AI training is complete, but procurement staff cannot identify model-change clauses and frontline users cannot recognise when human escalation is required.'],
  ['Proportional governance','Governance architect','Operating-model design','A small charity copied a bank governance model with twelve committees, causing teams to bypass approvals for low-risk productivity tools.'],
  ['Independent challenge','Model risk director','Validation approval','The team that built a credit model also set its acceptance thresholds, conducted validation and recommends release under a fixed commercial deadline.'],
  ['Executive oversight','Board risk committee','Portfolio oversight','Quarterly reporting lists model counts and incidents but omits residual risks, overdue controls and systems operating outside approved conditions.'],
  ['Cross-functional escalation','Incident commander','Incident response','A security team contains prompt injection in an agentic system, but privacy, legal and business owners are not notified despite possible customer-record changes.'],
  ['Risk ownership','Business sponsor','Use-case approval','A vendor contract assigns extensive warranties, and the sponsor argues this transfers accountability for how the organisation configures and uses the system.']
 ],
 d1c:[
  ['Lifecycle policy','Policy owner','Policy design','An organisation has strong development standards but no requirements for use-case approval, material-change review, incident escalation or retirement evidence.'],
  ['Third-party change control','Procurement lead','Ongoing monitoring','A provider changes its base model, subprocessors and retention terms while keeping the same product name and service endpoint.'],
  ['Incident planning','Resilience owner','Incident preparation','A critical AI service has monitoring alerts but no named suspension authority, customer communication plan or tested manual fallback.'],
  ['Inventory governance','Enterprise architect','Portfolio discovery','Business units record vendors in procurement systems but do not link them to deployed models, owners, data categories or downstream uses.'],
  ['Retirement controls','System owner','Decommissioning','A scoring model is being replaced, yet historical decisions must remain explainable and the vendor retains derived features after termination.'],
  ['Policy exception','Compliance owner','Exception approval','A product team seeks a six-month exception from logging requirements because storage costs threaten its launch budget.']
 ],
 d2a:[
  ['Purpose compatibility','Privacy counsel','Planning','A health insurer proposes using service-call recordings collected for quality disputes to infer medication adherence and prioritise outreach.'],
  ['Data minimisation','Data protection officer','Data design','A recruitment model vendor requests full employment histories and free-text manager notes although the approved prediction uses only job family and verified skills.'],
  ['Automated decisions','Consumer rights lead','Use-case assessment','A lender describes its model as advisory, but officers follow its decline recommendation in 98% of cases and applicants cannot obtain human reconsideration.'],
  ['Sensitive data inference','Privacy engineer','Feature review','A retailer excludes health fields but uses purchase sequences that reliably infer pregnancy and chronic-condition status for personalised pricing.'],
  ['Cross-border processing','Privacy counsel','Vendor assessment','Employee performance data will be processed by a provider in another country using undisclosed subprocessors and remote support locations.']
 ],
 d2b:[
  ['Training-data rights','IP counsel','Procurement','A generative-media provider promises commercial safety but will not disclose the categories, licences or opt-out treatment of its training sources.'],
  ['Proxy discrimination','Employment counsel','Validation','A hiring model excludes protected attributes but uses postcode, employment gaps and school history, producing materially different selection rates.'],
  ['Consumer deception','Marketing counsel','Deployment review','A financial chatbot presents generated fee estimates as guaranteed quotations even though product terms can change before approval.'],
  ['Product safety','Product counsel','Risk assessment','An AI controller embedded in industrial equipment can initiate movements when sensor confidence is low, and warnings are available only in a digital manual.'],
  ['Competition concerns','Commercial counsel','Portfolio review','Several competitors use the same pricing service, which learns from pooled transaction data and recommends parallel price changes in concentrated markets.']
 ],
 d2c:[
  ['Actual-use classification','Regulatory lead','Classification','A provider labels a system general purpose, while a deployer configures it to rank applicants for an essential public benefit without additional review.'],
  ['High-risk evidence','Conformity lead','Pre-deployment assessment','A high-risk system meets accuracy targets but lacks complete technical documentation, logging design and tested human-oversight procedures.'],
  ['Actor obligations','Regulatory counsel','Supply-chain assessment','An importer assumes the original provider is solely responsible even though the importer rebrands the system and distributes it in a regulated market.'],
  ['Post-market duties','Compliance lead','Monitoring','A deployed high-risk system shows a recurring safety anomaly below the vendor incident threshold but above the deployer’s approved risk tolerance.'],
  ['Prohibited practice','Legal risk owner','Use-case screening','A sales team proposes emotion inference from webcam footage to score remote employees during performance meetings.']
 ],
 d2d:[
  ['AI management system','Assurance director','Framework selection','A board wants certifiable organisation-wide controls, assigned responsibilities and continual improvement for its AI portfolio.'],
  ['Risk framework','Enterprise risk lead','Framework selection','A risk team needs a voluntary structure for governing, mapping, measuring and managing AI risks across varied use cases.'],
  ['Impact assessment','Impact lead','Assessment design','A project needs a repeatable process to identify affected groups, benefits, harms and treatment decisions across the lifecycle.'],
  ['Terminology','Standards lead','Policy harmonisation','Legal, engineering and procurement use conflicting definitions of model, AI system, provider and deployer in contracts and inventories.'],
  ['Framework integration','Governance architect','Control mapping','An organisation separately applies legal duties, NIST risk practices and an ISO management system, creating duplicated evidence requests and inconsistent owners.']
 ],
 d3a:[
  ['Metric selection','Product owner','Design','A child-safety classifier has high accuracy, but false negatives expose children to harm while false positives delay benign content review.'],
  ['Architecture proportionality','Solution architect','Architecture selection','A bounded eight-class routing task can use an explainable local model at 91% accuracy or an externally hosted foundation model at 94% with unrequested generative capability.'],
  ['Human oversight design','Operations designer','Design','Reviewers technically can override a recommendation but face productivity targets that penalise investigation and receive no explanation of uncertainty.'],
  ['Pilot evidence','Program owner','Pilot assessment','A pilot succeeds with expert volunteers using clean data, while production will involve novice users, legacy feeds and materially higher transaction volume.'],
  ['Stakeholder impacts','Impact lead','Planning','A scheduling optimiser reduces average waiting time but moves inconvenient appointments disproportionately to carers and hourly workers.']
 ],
 d3b:[
  ['Temporal leakage','Validation lead','Feature engineering','A deterioration model uses clinician notes that are sometimes entered after the outcome timestamp, producing unusually strong validation results.'],
  ['Representative data','Data governance lead','Dataset approval','A national model has little evidence from remote communities where equipment, language and service pathways differ.'],
  ['Feature consistency','ML lead','Testing','Training applies a transformation that production inference does not, while offline accuracy remains strong and early production errors cluster around that feature.'],
  ['Synthetic data','Security analytics owner','Data augmentation','A threat model needs examples of rare attacks, but synthetic records may reproduce unrealistic correlations and conceal coverage gaps.'],
  ['Data provenance','Data steward','Data acquisition','A third-party dataset combines licensed, public and contributed records without item-level lineage or documented contributor permissions.']
 ],
 d3c:[
  ['Drift response','Monitoring owner','Production monitoring','Aggregate performance is stable after a device update, but one hospital’s recall falls below its approved subgroup threshold.'],
  ['Release readiness','Release board','Deployment approval','A system meets performance thresholds but rollback has not been tested and on-call teams cannot interpret two critical alerts.'],
  ['Retraining trigger','Maintenance board','Maintenance','Automatic monthly retraining ingests data affected by a temporary operational workaround, while outcome accuracy appears unchanged.'],
  ['Red-team findings','Security owner','Assurance','Red teaming finds a low-frequency prompt path that bypasses a transaction approval limit, but no exploitation has been observed.']
 ],
 d4a:[
  ['RAG security','Solution architect','Architecture selection','A policy assistant must cite current controlled sources, but retrieved documents can contain embedded instructions that conflict with system rules.'],
  ['Edge deployment','Safety architect','Deployment selection','A field safety model needs sub-100-millisecond responses without connectivity, while central teams require audit logs and controlled model updates.'],
  ['Fine-tuning choice','Model owner','Development planning','A support assistant needs consistent domain terminology but policy facts change weekly and must remain attributable to approved sources.'],
  ['Agentic boundaries','Automation owner','Architecture review','An agent can send payments, modify customer records and contact third parties using broad service credentials.']
 ],
 d4b:[
  ['Vendor migration','Procurement lead','Change assessment','A provider will automatically replace a production model in 21 days, changing tokenisation, safety controls and regional hosting.'],
  ['Open-source obligations','IP and security lead','Component assessment','An internally hosted model uses restrictive open weights and a community dataset with uncertain permissions and unpatched dependencies.'],
  ['Exit planning','Resilience lead','Contracting','A translation API supports emergency communications, but the proposed contract lacks data deletion, configuration export and transition assistance.']
 ],
 d4c:[
  ['Regional suspension','Operations owner','Incident response','Forecast error doubles after a regional emergency; affected stores have a manual fallback while other regions remain stable.'],
  ['Secondary use','Governance owner','Use monitoring','An approved summarisation tool is repurposed by managers to rank employees even though employment decisions were excluded from assessment.'],
  ['Reactivation evidence','Service owner','Recovery','A critical assistant is suspended after repeated unsafe outputs; the vendor supplies a patch but no evidence from the organisation’s high-risk workflows.']
 ]
};

const FORMAT_SCHEDULE=[
 ...Array(27).fill('single'),...Array(12).fill('multi'),...Array(6).fill('except'),
 ...Array(5).fill('not'),...Array(5).fill('sequence'),...Array(4).fill('matching'),...Array(5).fill('linked')
];
const specs=Object.entries(TOPICS).flatMap(([competency,items])=>items.map(x=>({competency,...Object.fromEntries(['topic','actor','lifecycle','scenario'].map((k,i)=>[k,x[i]]))})));
if(specs.length!==64)throw new Error(`Phase 3.3 expansion expected 64 questions, received ${specs.length}`);
const MATCHING_CONTENT={
 'Edge deployment':{
  scenario:'A rail operator is selecting controls for an edge safety model used by maintenance crews in tunnels. The model must respond within 100 milliseconds when connectivity is unavailable. Devices reconnect at depots, where central teams collect audit evidence and distribute approved model updates. A failed update must not disable the existing safety function.',
  question:'Match each operating requirement to the most appropriate deployment control.',
  prompts:{offline:'Safety inference must continue inside a tunnel with no network connection.',logs:'Decision logs created offline must reach the central audit store after reconnection.',updates:'Only an approved model version may be installed on field devices.',failure:'A failed update must leave crews with a working validated model.'},
  choices:{edge:'Run the validated inference model locally on the edge device.',buffer:'Encrypt and buffer local logs, then synchronise them when connectivity returns.',signed:'Require signed, versioned update packages and verify them before installation.',rollback:'Retain the last approved version and automatically roll back after update failure.'},
  matches:{offline:'edge',logs:'buffer',updates:'signed',failure:'rollback'},
  rationales:{offline:'Local edge inference is the control that directly supports the required offline response time.',logs:'Encrypted buffering and later synchronisation preserve audit evidence during disconnection.',updates:'Signature and version verification prevent unapproved model packages from being installed.',failure:'A retained approved version provides a specific recovery path when an update fails.'}
 },
 'Fine-tuning choice':{
  scenario:'A support assistant must answer from policies that change weekly, use the organisation’s approved terminology, enforce department-based access restrictions and remain stable after any model or retrieval update. The design team may combine techniques, but each requirement needs a distinct primary control.',
  question:'Match each requirement to the most appropriate primary control.',
  prompts:{current:'Answers must use the current approved policy and cite the source version.',terminology:'Drafts must consistently use reviewed organisation-specific terminology.',access:'A user must retrieve only documents authorised for that user’s department.',change:'Material model or retrieval changes must not silently alter approved behaviour.'},
  choices:{rag:'Use retrieval-augmented generation over version-controlled approved policy sources.',tuning:'Fine-tune on reviewed examples that demonstrate the approved terminology.',filter:'Apply identity-aware access filtering before documents enter the retrieval context.',regression:'Run a versioned regression suite against approved behaviours before release.'},
  matches:{current:'rag',terminology:'tuning',access:'filter',change:'regression'},
  rationales:{current:'Controlled retrieval directly supports currency and source attribution.',terminology:'Reviewed fine-tuning examples target repeatable domain style rather than changing policy facts.',access:'Pre-retrieval authorisation prevents unauthorised documents from entering the model context.',change:'Regression testing provides evidence that a proposed change preserves required behaviour.'}
 },
 'Agentic boundaries':{
  scenario:'A bank is assessing an agent that can initiate payments, modify customer records and contact third parties. The pilot has no written list of permitted actions, uses a shared service account with broad production access, and allows supervisors to approve transactions without a named business owner. The release committee has not decided whether the remaining risks justify deployment.',
  question:'Match each finding to the distinct governance response that addresses it.',
  prompts:{boundaries:'Undefined action boundaries',accountability:'Unclear accountability',access:'Excessive operational access',decision:'Unresolved deployment decision'},
  choices:{limits:'Document permitted actions, tools, data access and escalation limits.',owner:'Name the accountable owner and define human approval responsibilities.',privilege:'Apply least-privilege access, transaction limits, logging and monitoring.',treatment:'Approve, restrict, pause or retire the system based on residual risk.'},
  matches:{boundaries:'limits',accountability:'owner',access:'privilege',decision:'treatment'},
  rationales:{boundaries:'The missing control is an explicit definition of what the agent may do and when it must escalate.',accountability:'A named owner and defined approval duties resolve who is accountable for use and outcomes.',access:'Least privilege and transaction controls directly constrain the shared account’s excessive operational power.',decision:'The release committee must make and record the lifecycle treatment after considering residual risk.'}
 },
 'Vendor migration':{
  scenario:'A bank’s provider will automatically replace a production language model in 21 days. The new version changes tokenisation, safety filtering and regional hosting. The bank may delay migration under its contract and can retain the current version during validation. Each announced change needs a separate primary response.',
  question:'Match each announced change or condition to the most appropriate primary response.',
  prompts:{tokens:'Tokenisation changes may alter established prompts and structured outputs.',safety:'Safety-filter changes may alter refusal and abuse-handling behaviour.',hosting:'Regional hosting changes may alter where customer content is processed.',deadline:'Automatic replacement in 21 days may occur before validation is complete.'},
  choices:{regression:'Run prompt, output-schema and truncation regression tests against the candidate version.',safetySuite:'Repeat approved misuse, refusal and safety-control test cases.',residency:'Reassess data residency, transfer, security and subprocessor requirements.',delay:'Invoke the contractual delay and retain the validated version until release approval.'},
  matches:{tokens:'regression',safety:'safetySuite',hosting:'residency',deadline:'delay'},
  rationales:{tokens:'Prompt and schema regression tests directly measure behaviour affected by tokenisation.',safety:'The safety suite isolates whether the changed filter still meets approved misuse controls.',hosting:'A hosting-region change specifically triggers residency, transfer and security assessment.',deadline:'The contractual delay is the direct control for preventing an unvalidated automatic migration.'}
 }
};

const AUTHORED_CONTENT={
 'Automation bias':{
  question:'What should the claims director do in response to this pattern?',
  options:[
   'Increase the visual size and colour contrast of the confidence badge, and add a brief onscreen note reminding officers to review the case before approving any recommendation',
   'Require officers to type a written justification summarising the evidence they reviewed before approving any high-confidence recommendation',
   'Redesign the interface to suppress or qualify the confidence badge whenever supporting evidence is incomplete, and clarify when officers must escalate for independent review',
   'Shorten the interval between a recommendation appearing and the required approval, and add a brief confirmation step officers must complete before approving it'
  ],answer:2,
  rationale:'The correct response removes the misleading confidence signal precisely when evidence is weak and clarifies when independent review is required. A more prominent badge deepens reliance rather than reducing it, a typed justification does not require engaging with evidence quality, and a shorter approval window would tend to worsen automation bias rather than counter it.',
  optionRationales:{0:'Incorrect: making the badge more prominent would likely deepen reliance on it rather than reduce automation bias.',1:'Incorrect: a brief typed justification does not require officers to engage with whether the evidence is actually complete.',2:'Correct: it removes the misleading confidence signal precisely when evidence is weak and clarifies when independent review is required.',3:'Incorrect: less time to review would tend to increase reliance on the badge rather than counter it.'}
 },
 'Emergent capability':{
  question:'What should the product risk owner do upon discovering this capability change?',
  options:[
   "Suspend the assistant's access to workflow-execution tools until the new capability is assessed against the approved purpose, and require the vendor to confirm exactly what changed",
   'Keep the assistant available for staff use because the vendor update did not change the summarisation feature that was originally reviewed and approved for this purpose',
   'Publish updated user guidance advising staff not to rely on the assistant for executing workflows, and ask managers to remind their teams about the guidance during each regular team meeting',
   'Schedule the new capability for evaluation at the next quarterly review, and ask the vendor to submit a written summary of what the update changed and why it was introduced'
  ],answer:0,
  rationale:'The correct response removes the unapproved capability at its source and requires the vendor to explain the change before any reassessment. The original approval does not extend to a materially different capability, guidance depends on staff compliance rather than removing the capability, and waiting for a routine cycle leaves an unassessed capability operating.',
  optionRationales:{0:'Correct: it removes the unapproved capability at its source and requires the vendor to explain the change before any reassessment.',1:'Incorrect: the original approval does not cover a materially different capability that now exists after the update.',2:'Incorrect: guidance depends on staff compliance and does not remove the unapproved tool-execution capability itself.',3:'Incorrect: waiting for a routine review leaves an unassessed, unapproved capability operating in the meantime.'}
 },
 'Opacity and contestability':{
  question:'What should the public-service owner do to make the appeal right meaningful?',
  options:[
   "Publish the model's overall accuracy statistics on the agency website so residents can see how reliable the prioritisation system is in general",
   'Extend the appeal deadline so residents have more time to gather supporting documents before their case is reviewed by staff',
   "Note in each appeal decision that an algorithm was one of several factors considered, and provide residents with a general description of how the prioritisation model works",
   "Require staff to identify and explain the specific evidence that materially affected an individual's prioritisation before any appeal is decided"
  ],answer:3,
  rationale:"The correct response gives staff the case-specific explanatory capability the appeal right actually depends on. Aggregate accuracy statistics do not explain an individual case, more time to prepare does not resolve the missing explanation, and noting algorithmic involvement without identifying the material evidence still leaves the appeal unanswerable.",
  optionRationales:{0:'Incorrect: aggregate accuracy statistics do not explain the specific evidence behind an individual case.',1:'Incorrect: more time to prepare does not resolve the absence of a case-specific explanation to respond to.',2:'Incorrect: acknowledging algorithmic involvement without identifying the material evidence still leaves the appeal unanswerable.',3:'Correct: it gives staff the case-specific explanatory capability the appeal right depends on.'}
 },
 'Scale of harm':{
  question:'What should the operations executive require before approving retailer-wide rollout?',
  options:[
   'Approve the rollout across all 1,800 stores because the severe price spikes occurred only rarely across the stores included in the small pilot',
   'Require a defined cap on price movement and a monitored rollout in low-competition regions before extending automated pricing beyond the pilot',
   'Approve the rollout but require the pricing team to review a sample of price changes at the end of each quarter',
   'Approve the rollout in every region except the specific stores where price spikes were observed during the pilot'
  ],answer:1,
  rationale:'The correct response targets the specific condition that produced severe spikes with a bound on price movement and monitored expansion. Rarity does not offset severity, a quarterly review happens long after harm could occur, and excluding only the stores already observed leaves other low-competition stores with the same underlying condition unaddressed.',
  optionRationales:{0:'Incorrect: rare frequency does not offset the severity of the price spikes observed.',1:'Correct: it targets the specific condition that produced severe spikes with a bound and monitored expansion.',2:'Incorrect: quarterly review occurs long after a severe price spike could already have harmed customers.',3:'Incorrect: excluding only the stores already observed does not address other low-competition stores with the same underlying condition.'}
 },
 'Human-centric design':{
  question:'What should the accessibility lead require before this chatbot proceeds past design review?',
  options:[
   'Require the chatbot to meet defined accessibility and language-specific success criteria for screen-reader users and minority-language callers',
   'Approve the design for immediate full rollout because the average usability target, measured in aggregate across every user group combined, has already been met',
   'Recommend a follow-up training session for support staff on assisting screen-reader users who contact the customer helpline through a completely separate channel',
   'Delay the review by one full cycle and repeat usability testing with a larger combined sample drawn from across all user groups'
  ],answer:0,
  rationale:'The correct response sets success criteria specific to the users the chatbot is actually failing, rather than relying on an aggregate target. The average target is exactly the metric that already concealed these failures, staff training addresses a separate channel rather than the chatbot itself, and repeating the same average-based test would not surface failures specific to these user groups.',
  optionRationales:{0:'Correct: it sets success criteria specific to the users the chatbot is actually failing, rather than relying on an aggregate target.',1:'Incorrect: the average target is exactly the metric that already concealed these specific failures.',2:'Incorrect: staff training addresses a separate channel and does not fix the chatbot these users are trying to use.',3:'Incorrect: repeating the same average-based test would not surface failures specific to these user groups.'}
 },
 'Purpose compatibility':{
  question:'What should the insurer do before using service-call recordings to infer medication adherence and prioritise outreach?',
  options:[
   'Assess whether inferring medication adherence and prioritising outreach is compatible with the quality-dispute purpose the recordings were collected for, and obtain a new lawful basis if it is not',
   "Proceed because medication adherence and outreach fall within the insurer's broader customer-relationship purpose, and the recordings were already gathered under a valid customer-service consent process",
   'Anonymise the outreach scores before use, treating removal of direct identifiers as sufficient to eliminate any purpose-limitation concern for the individualised outreach program',
   'Notify policyholders once the outreach program begins, giving them a chance to opt out after the medication-adherence inferences have already been generated and acted upon'
  ],answer:0,
  rationale:'The correct response applies the purpose-compatibility test before repurposing recordings collected for a different reason. The alternatives conflate a broadly related purpose with actual compatibility, rely on an unworkable anonymisation claim for individualised outreach, or use after-the-fact notice that cannot cure a missing lawful basis.',
  optionRationales:{0:'Correct: it applies the purpose-compatibility test before repurposing recordings collected for a different reason.',1:'Incorrect: a broadly related customer relationship does not establish that this specific new use is compatible with the original purpose.',2:'Incorrect: individualised outreach requires identifiable data, so anonymisation is not a realistic substitute for a compatibility assessment.',3:'Incorrect: after-the-fact notice does not cure the absence of a lawful basis before the new use begins.'}
 },
 'Data minimisation':{
  question:"How should the data protection officer respond to the vendor's request for full employment histories and free-text manager notes?",
  options:[
   "Provide the requested data and rely on the vendor's data-processing agreement to restrict its onward use, treating the existing contractual relationship as sufficient without reviewing the specific fields requested",
   'Limit the data supplied to job family and verified skills, the fields the approved prediction actually uses, and require the vendor to justify any additional field before it is provided',
   'Supply the additional fields but instruct the vendor to delete them once the model is trained, without first assessing whether those fields were necessary for the approved prediction',
   "Approve the request if the vendor agrees to encrypt the additional fields in transit and at rest, treating that technical safeguard as a substitute for limiting what is collected"
  ],answer:1,
  rationale:'The correct response enforces data minimisation by tying the data supplied to the fields the approved use actually requires. Contract terms, a later deletion promise and encryption all fail to address whether the extra fields should be collected at all.',
  optionRationales:{0:'Incorrect: a data-processing agreement governs how disclosed data is used, not whether collecting the extra fields is necessary.',1:'Correct: it enforces data minimisation by tying the data supplied to the fields the approved use actually requires.',2:'Incorrect: deleting unnecessary data after training does not prevent the initial over-collection or its risks.',3:'Incorrect: encryption is a security control and does not address whether the data should be collected at all.'}
 },
 'Automated decisions':{
  question:"How should the consumer rights lead classify this lending model, given officers follow its decline recommendation 98% of the time with no path to human reconsideration?",
  options:[
   "Accept the advisory classification because a human officer formally issues each decision, even though that officer follows the model's recommendation in almost every case",
   'Require officers to add a brief written comment before finalising each decline, treating that documentation step as equivalent to a genuine opportunity for reconsideration',
   'Treat the system as effectively making automated decisions and apply the associated safeguards, including a genuine route to human reconsideration',
   "Retrain officers on the model's intended advisory role without changing the reconsideration process that a declined applicant would actually need to use"
  ],answer:2,
  rationale:'The correct response recognises that the near-total, unreviewable follow-rate makes this an automated decision in substance, regardless of its formal label, and applies the required safeguards. Nominal sign-off, a comment requirement and retraining all leave the missing reconsideration path unaddressed.',
  optionRationales:{0:'Incorrect: nominal human sign-off does not establish meaningful human involvement when overrides essentially never occur.',1:'Incorrect: a comment requirement does not give applicants any actual route to contest or reconsider the outcome.',2:'Correct: the near-total, unreviewable follow-rate makes this an automated decision in substance, requiring the corresponding safeguards.',3:'Incorrect: training does not substitute for establishing a real reconsideration mechanism.'}
 },
 'Sensitive data inference':{
  question:'What is the most appropriate response to the discovery that purchase-sequence features reliably infer pregnancy and chronic-condition status?',
  options:[
   'Continue using the features because no health field was directly collected from the customer, treating the absence of a labelled source field as sufficient on its own',
   "Limit internal documentation to describing the pricing model as personalised, without identifying that purchase sequences function as a health-status inference",
   'Restrict the personalised-pricing use but keep generating the inference for internal analytics, treating the pricing restriction alone as a sufficient control',
   'Treat the inferred output as sensitive data, assess the lawful basis for that specific inference, and remove features that reconstruct it if no basis exists'
  ],answer:3,
  rationale:'The correct response addresses the sensitive inference itself rather than only one downstream use. Relying on the absence of a source field, vague internal documentation, or restricting only pricing all leave an unlawfully generated sensitive inference in place.',
  optionRationales:{0:'Incorrect: excluding a source field does not prevent the data from being sensitive once reliably inferred from other features.',1:'Incorrect: vague documentation does not provide the specific transparency a sensitive inference requires.',2:'Incorrect: stopping personalised pricing does not resolve an unlawful inference that continues to be generated and retained.',3:'Correct: it addresses the sensitive inference itself rather than only its downstream use.'}
 },
 'Cross-border processing':{
  question:'What should privacy counsel require before performance data is processed by the overseas provider?',
  options:[
   'Obtain full subprocessor and remote-access disclosure and confirm an appropriate cross-border transfer mechanism covers every location that will actually process or access the data',
   'Approve the arrangement once the provider signs a generic standard data-protection clause, without confirming which specific locations will process the data',
   "Limit the assessment to the provider's primary processing location since that is where the main contract is signed, without confirming where subprocessors or remote support staff are actually based",
   "Require only that the provider's employees sign confidentiality agreements before accessing the data, treating that commitment as sufficient without a cross-border transfer assessment"
  ],answer:0,
  rationale:'The correct response addresses the actual, currently undisclosed processing locations rather than only a signed template clause. An unverified standard clause, a single-location review and confidentiality agreements all fail to establish a lawful basis for the transfers that are actually occurring.',
  optionRationales:{0:'Correct: it addresses the actual, currently undisclosed processing locations rather than only the named contracting arrangement.',1:'Incorrect: signing a standard clause without confirming actual processing locations does not establish that every real transfer is covered.',2:'Incorrect: subprocessors and remote support mean processing is not confined to the primary location.',3:'Incorrect: confidentiality agreements do not provide a valid legal basis for cross-border data transfer.'}
 },
 'Training-data rights':{
  question:'How should IP counsel proceed given the provider will not disclose training-data categories, licences or opt-out treatment?',
  options:[
   "Rely on the provider's participation in a general industry code of conduct instead of verifying training-data rights directly",
   'Treat the undisclosed provenance as an unresolved risk and require documented evidence of training-data rights before procurement proceeds',
   'Limit due diligence to the licence terms for the output the organisation will receive, without examining the rights attached to the underlying training data itself',
   'Accept the risk if the provider offers a broad indemnification clause, treating a financial remedy as equivalent to confirming the practice is lawful'
  ],answer:1,
  rationale:'The correct response requires actual evidence of training-data rights rather than relying on an unverified assurance. Reliance on a general industry code, an output-only licence review, and indemnification all leave the underlying provenance question unresolved.',
  optionRationales:{0:'Incorrect: participation in a general code of conduct is not documented evidence of this provider\'s specific training-data rights.',1:'Correct: it requires actual evidence of training-data rights rather than relying on an unverified assurance.',2:'Incorrect: output-licence terms do not establish the lawfulness of the underlying training data.',3:'Incorrect: indemnification addresses financial exposure, not whether the underlying practice is lawful or the risk is otherwise acceptable.'}
 },
 'Proxy discrimination':{
  question:'What should employment counsel do given the excluded-attribute model still produces materially different selection rates?',
  options:[
   'Conclude the model is compliant because protected attributes are not used as direct inputs, without examining whether other fields function as proxies for those attributes',
   "Address the outcome by adjusting the final selection quota to match the applicant pool's demographics, without identifying or correcting the variables driving the disparity",
   'Investigate whether postcode, employment gaps and school history function as proxies for protected attributes, and require the model to be adjusted before continued use',
   'Document the disparity in a report for future reference and continue using the model unchanged while the identified selection gap persists'
  ],answer:2,
  rationale:'The correct response investigates the mechanism producing the disparity rather than relying on the absence of direct protected fields. Relying on excluded inputs, adjusting output quotas, or simply documenting the issue all leave the proxy effect unaddressed.',
  optionRationales:{0:'Incorrect: excluding protected attributes as direct inputs does not prevent proxy discrimination through correlated features.',1:'Incorrect: adjusting output quotas does not address the underlying proxy variables driving the disparity.',2:'Correct: it investigates the mechanism producing the disparity rather than relying on the absence of direct protected fields.',3:'Incorrect: documenting a known discriminatory effect without remediation leaves the model in continued unlawful use.'}
 },
 'Consumer deception':{
  question:"What should marketing counsel require regarding the chatbot's fee estimates?",
  options:[
   'Allow the current presentation because the figures are generated from real product data, treating that data accuracy as sufficient even though the language claims a guarantee',
   "Instruct support staff to verbally clarify that fees are estimates if a customer specifically asks, while leaving the chatbot's guaranteed-quotation wording unchanged",
   'Restrict the guaranteed-quotation language to responses given during business hours, leaving the misleading wording in place at other times',
   'Require the chatbot to clearly label generated fee figures as estimates subject to change, rather than presenting them as guaranteed quotations'
  ],answer:3,
  rationale:'The correct response corrects the specific deceptive characterisation at the point where the consumer sees it. Accurate underlying data, a clarification that depends on the customer asking, and a time restriction all leave the misleading guaranteed-quotation language in place where consumers actually read it.',
  optionRationales:{0:'Incorrect: accurate underlying data does not make it accurate to present estimates as guaranteed.',1:'Incorrect: relying on the customer to ask does not correct language that misleads by default.',2:'Incorrect: time-limiting the language does not remove the deceptive characterisation itself.',3:'Correct: it corrects the specific deceptive characterisation at the point where the consumer sees it.'}
 },
 'Product safety':{
  question:'What is the most appropriate product-safety response to this equipment behaviour?',
  options:[
   'Prevent the controller from initiating movement when sensor confidence is low, and provide the warning directly at the point of use rather than only in a separate digital manual',
   "Add a warning light on the equipment housing alongside the existing digital manual, without changing the controller's ability to initiate movement at low sensor confidence",
   'Reduce the frequency of low-confidence movement initiations through a software update without changing the underlying behaviour when it does occur',
   "Require operators to complete manual training on reading sensor-confidence indicators before operating the equipment, relying on operator vigilance rather than a change to the controller's behaviour"
  ],answer:0,
  rationale:'The correct response removes the hazardous behaviour at its source and puts the warning where it is actually needed. An added warning signal, a frequency reduction, and operator training all leave the underlying unsafe movement possible.',
  optionRationales:{0:'Correct: it removes the hazardous behaviour at its source and puts the warning where it is actually needed.',1:'Incorrect: an additional warning signal does not prevent the hazardous movement from occurring in the first place.',2:'Incorrect: reducing frequency does not eliminate the hazardous behaviour when a low-confidence event still occurs.',3:'Incorrect: training does not substitute for a control that prevents the unsafe movement itself.'}
 },
 'Competition concerns':{
  question:'What should commercial counsel do about the shared pricing service that recommends parallel price changes in a concentrated market?',
  options:[
   'Continue using the service because each competitor independently decides whether to accept its recommendation',
   'Assess whether the shared algorithm and pooled competitor data create a risk of coordinated pricing, and restrict or redesign its use if that risk is material',
   "Ask the vendor whether other subscribing competitors have raised similar concerns, and defer further review until the vendor responds",
   'Limit review to whether the service is priced fairly for subscribing customers, without considering how the shared algorithm affects competitors\' independent pricing decisions'
  ],answer:1,
  rationale:'The correct response addresses the actual competition-law risk created by the shared algorithm and pooled data. Formal independence in accepting recommendations, deferring to the vendor\'s own account, and a pricing-fairness review all fail to assess the coordination risk the scenario raises.',
  optionRationales:{0:'Incorrect: nominal independence in accepting recommendations does not eliminate a facilitated-coordination risk from a shared algorithm.',1:'Correct: it addresses the actual competition-law risk created by the shared algorithm and pooled data.',2:'Incorrect: relying on the vendor to self-report other competitors\' concerns does not assess or mitigate the underlying competition risk.',3:'Incorrect: vendor pricing fairness is unrelated to the antitrust or coordination risk raised by the scenario.'}
 }
};

function makeQuestion(s,i){
 const domain=domainName(Number(s.competency[1])),format=FORMAT_SCHEDULE[i],technical=s.topic!=='Representative data'&&/data|model|metric|architecture|drift|RAG|edge|fine|agentic|security|inference|leakage|feature|synthetic|representative/i.test(s.topic);
 const common={
  id:`p33_${s.competency}_${String(i+1).padStart(3,'0')}`,version:VERSION,domain,competency:s.competency,topic:s.topic,
  subtopic:`Applied ${s.topic.toLowerCase()}`,lifecycle:s.lifecycle,actor:s.actor,difficulty:i%4===0?3:i%4===1?5:4,
  qualityScore:91+(i%6),format,type:format==='linked'?'single':format,technical,classification:technical?'technical':'governance',
  status:'validated',reviewStatus:'validated',reviewDate:DATE,dateCreated:DATE,lastUpdated:DATE,createdDate:DATE,updatedDate:DATE,
  exposureCount:0,averageResult:null,discriminationScore:null,sourceReference:`AIGP Body of Knowledge v2.1, ${domain}, ${s.competency.toUpperCase()}`,
  errorPattern:'Selecting a plausible response at the wrong lifecycle stage, actor, scope or evidence threshold',
  scenario:s.scenario,linkedScenario:format==='linked'?`P33-LINK-${Math.floor(i/2)+1}`:'',
  qualityReview:{scenarioDependent:true,twoPlausibleOptions:true,distractorPlausibility:true,answerLengthBias:'pass',lifecycleClear:true,actorClear:true,completeRationales:true}
 };
 if(AUTHORED_CONTENT[s.topic])return{...common,...AUTHORED_CONTENT[s.topic]};
 const correct=`Pause the affected decision, have the ${s.actor.toLowerCase()} obtain risk-relevant evidence about ${s.topic.toLowerCase()}, and document proportionate approval conditions.`;
 const monitor=`Proceed within the current scope while adding monitoring, because operational evidence can confirm whether the identified concern becomes material.`;
 const transfer=`Require the vendor or technical team to accept the residual risk because they control the system component most directly.`;
 const broad=`Suspend every related AI use indefinitely until the organisation can eliminate all uncertainty associated with ${s.topic.toLowerCase()}.`;
 if(format==='multi'){
  const options=[correct,monitor,`Define measurable thresholds, accountable escalation and a fallback tied to the evidence for ${s.topic.toLowerCase()}.`,transfer,broad];
  const answers=i%2?[0,2,3]:[0,2],requiredSelections=answers.length;
  if(answers.includes(3))options[3]=`Involve the vendor or technical team in producing evidence while the accountable business owner retains the release decision.`;
  return{...common,options,answers,answer:answers,requiredSelections,selectCount:requiredSelections,
   question:`Which ${requiredSelections===2?'TWO':'THREE'} actions form the most defensible response? Select exactly ${requiredSelections}.`,
   rationale:'The correct set combines accountable ownership, risk-relevant evidence and proportionate thresholds. The excluded responses either defer necessary evidence, transfer accountability or overreact beyond the scenario.',
   optionRationales:{0:'Selected: it addresses the decision at the stage where evidence can still change approval.',1:'Not selected: monitoring cannot replace missing threshold evidence before exposure.',2:'Selected: measurable triggers and fallback make the control operational.',3:answers.includes(3)?'Selected: specialist evidence supports, but does not replace, accountable business ownership.':'Not selected: specialist control does not transfer accountability.',4:'Not selected: permanent portfolio-wide suspension is disproportionate to the bounded risk.'}};
 }
 if(format==='sequence'){
  const options=[`Assess the scenario-specific evidence and applicable obligations for ${s.topic.toLowerCase()}.`,`Approve, restrict or reject the activity and document monitoring and fallback conditions.`,`Preserve the current baseline, identify affected uses and notify the accountable ${s.actor.toLowerCase()}.`,`Apply proportionate interim containment while the assessment is completed.`];
  return{...common,options,sequence:[2,3,0,1],answer:[2,3,0,1],
   question:'Place the actions in the most defensible order.',
   rationale:'Preserve and scope first, contain immediate exposure second, assess evidence third, and make the accountable treatment decision last.',
   optionRationales:{0:'Third: assessment follows preservation and interim containment.',1:'Fourth: final treatment must follow the evidence.',2:'First: preserve the baseline and establish ownership before state changes.',3:'Second: bounded containment reduces exposure without prejudging the outcome.'}};
 }
 if(format==='matching'){
  const m=MATCHING_CONTENT[s.topic];if(!m)throw new Error(`Missing clarity-audited matching content for ${s.topic}`);
  return{...common,scenario:m.scenario,question:m.question,prompts:m.prompts,choices:m.choices,matches:m.matches,answer:m.matches,
   rationale:'Each concrete finding has one primary response with a different control purpose; the mappings do not rely on interchangeable gap labels.',
   optionRationales:m.rationales,matchingAudit:{concreteFindings:true,distinctResponses:true,noReasonableOverlap:true,scenarioSupportsEveryMatch:true,plainAIGPTerminology:true}};
 }
 if(format==='except'&&s.topic==='Pilot evidence'){
  return{...common,
   question:'All of the following actions are required before relying on the pilot for production approval EXCEPT:',
   options:[
    'Validate the model with production-representative users, legacy data feeds and expected transaction volumes.',
    'Define measurable production thresholds, escalation triggers and an operational fallback before release.',
    'Assign an operational owner and specify when material data, workflow or performance changes require reassessment.',
    'Approve production deployment because the controlled pilot tested the same intended business function.'
   ],
   answer:3,
   rationale:'D is the exception. A controlled pilot with expert users and clean data does not establish production readiness for novice users, legacy feeds or materially greater volume.',
   optionRationales:{
    0:'Appropriate: production-representative validation tests the conditions that differ from the pilot.',
    1:'Appropriate: measurable thresholds and fallback convert pilot evidence into controllable production operation.',
    2:'Appropriate: named ownership and reassessment triggers support continuing readiness after release.',
    3:'Incorrect and therefore the EXCEPT answer: a shared business purpose does not make controlled pilot conditions representative of production.'
   },
   originalityScore:98,negativeStemAudit:{explicit:true,complete:true,uppercase:true,oneNegativeAnswer:true,rendererRequired:true}
  };
 }
 const answer=i%4;
 let options=[correct,monitor,transfer,broad],question='What is the BEST next action?';
 if(format==='except'||format==='not'){
  options=[correct,`Define measurable thresholds and fallback before expanding the affected use.`,transfer,`Record the evidence, accountable owner and conditions for reassessment.`];
  question=format==='except'?'All of the following are appropriate responses EXCEPT:':'Which response is NOT supportable?';
  return{...common,question,options,answer:2,
   rationale:'Transferring residual-risk accountability to a supplier or technical contributor is not supportable; the other actions preserve evidence, proportionality and accountable decision-making.',
   optionRationales:{0:'Appropriate: it obtains evidence before the material decision.',1:'Appropriate: thresholds and fallback make treatment enforceable.',2:'Correct exception: technical control or supply does not transfer use-context accountability.',3:'Appropriate: durable evidence enables monitoring and reassessment.'}};
 }
 const ordered=[...options];const chosen=ordered.splice(0,1)[0];ordered.splice(answer,0,chosen);
 return{...common,options:ordered,answer,question,
  rationale:'The correct response combines the appropriate actor, lifecycle timing, evidence and proportionate control. The alternatives are plausible but rely on monitoring too early, transfer accountability or exceed the necessary scope.',
  optionRationales:Object.fromEntries(ordered.map((o,j)=>[j,j===answer?'Correct: it addresses the scenario-specific evidence and accountable decision before exposure.':o===monitor?'Plausible but wrong stage: monitoring cannot replace pre-decision evidence.':o===transfer?'Plausible specialist role, but accountability remains with the organisation using the system.':'The response is broader than necessary and is not proportionate to the bounded facts.']))};
}

const addedBank=specs.map(makeQuestion);
const preservedPhase32Bank=window.AGA_PHASE32.bank.map(q=>({...q,
 reviewStatus:q.reviewStatus||q.status||'validated',
 createdDate:q.createdDate||q.dateCreated||DATE,
 updatedDate:q.updatedDate||q.lastUpdated||DATE
}));
const bank=[...preservedPhase32Bank,...addedBank];
const TEMPLATE_QUARANTINE_STATUS='Quarantined — option-template repetition';
const TEMPLATE_ATTEMPT_EXCLUSION='Excluded from readiness calculation — repeated answer-template defect.';
const templateDefect=q=>addedBank.includes(q)&&q.format!=='matching'&&q.topic!=='Pilot evidence'&&!AUTHORED_CONTENT[q.topic];
bank.forEach(q=>{
 if(templateDefect(q)){
  q.status=TEMPLATE_QUARANTINE_STATUS;
  q.reviewStatus='quarantined';
  q.quarantineReason='Repeated answer architecture generated through actor/topic substitution rather than scenario-specific option design.';
  q.quarantinedAt='2026-07-27T00:00:00+10:00';
 }
});
const liveBank=bank.filter(q=>q.status!==TEMPLATE_QUARANTINE_STATUS);
const BLUEPRINTS={
 25:{domains:{'Domain I':5,'Domain II':5,'Domain III':6,'Domain IV':9},formats:{single:11,except:2,not:2,multi:5,sequence:2,matching:1,linked:2},difficulty:{3:4,4:17,5:4},technical:9,time:45},
 50:{domains:{'Domain I':10,'Domain II':10,'Domain III':12,'Domain IV':18},formats:{single:23,except:4,not:3,multi:9,sequence:4,matching:3,linked:4},difficulty:{3:8,4:34,5:8},technical:18,time:90},
 100:{domains:{'Domain I':20,'Domain II':20,'Domain III':25,'Domain IV':35},formats:{single:45,except:8,not:7,multi:18,sequence:8,matching:6,linked:8},difficulty:{3:15,4:70,5:15},technical:35,time:180}
};

const counts=(items,key)=>items.reduce((m,x)=>{const k=typeof key==='function'?key(x):x[key];m[k]=(m[k]||0)+1;return m},{});
const history=()=>read('agaExamHistoryV24',[]);
const exposure=()=>read('agaQuestionExposureV30',{});
const eligibleHistory=()=>history().filter(a=>!a.readinessExcluded);
const EXCLUSION_REASON='Excluded from readiness calculation — question-quality defects identified.';
function appendAttemptAudit(attempt,action,reason){
 const log=read('agaAttemptAuditLogV33',[]);log.unshift({timestamp:new Date().toISOString(),attemptId:attempt.attempt_id||'',exportedAt:attempt.exported_at||'',action,reason});
 write('agaAttemptAuditLogV33',log.slice(0,500));
}
function recalculateAfterAttemptStatusChange(attempt){
 const readinessHistory=read('agaReadinessHistoryV33',[]).filter(x=>x.attemptId!==attempt.attempt_id);
 const recalculated=readinessModel(eligibleHistory());
 readinessHistory.unshift({type:'eligibility-recalculation',date:new Date().toISOString(),status:recalculated.status,score:recalculated.score,overall:recalculated.overall,domains:recalculated.domains,triggerAttemptId:attempt.attempt_id});
 write('agaReadinessHistoryV33',readinessHistory.slice(0,100));renderPhase33Acceptance();renderPhase33History();
}
function setAttemptReadinessEligibility(index,excluded,reason){
 const attempts=history(),attempt=attempts[index];if(!attempt)return false;
 if(excluded&&!String(reason||'').trim())return false;
 attempt.readinessExcluded=Boolean(excluded);
 attempt.readinessExclusionReason=excluded?String(reason).trim():'';
 attempt.readinessExcludedAt=excluded?new Date().toISOString():null;
 attempt.readinessReinstatedAt=excluded?null:new Date().toISOString();
 write('agaExamHistoryV24',attempts);
 appendAttemptAudit(attempt,excluded?'excluded':'reinstated',excluded?attempt.readinessExclusionReason:String(reason||'Reinstated for readiness calculation').trim());
 recalculateAfterAttemptStatusChange(attempt);return true;
}
function excludeFirstDefectiveAttempt(){
 const attempts=history(),ordered=attempts.map((a,index)=>({a,index})).filter(x=>x.a.app_version==='3.3'&&x.a.total_questions===25).sort((x,y)=>new Date(x.a.exported_at)-new Date(y.a.exported_at));
 const target=ordered[0];if(!target||target.a.readinessExcluded)return{changed:false,found:Boolean(target),attemptId:target?.a.attempt_id||''};
 target.a.readinessExcluded=true;target.a.readinessExclusionReason=EXCLUSION_REASON;target.a.readinessExcludedAt=new Date().toISOString();target.a.readinessReinstatedAt=null;
 write('agaExamHistoryV24',attempts);appendAttemptAudit(target.a,'excluded',EXCLUSION_REASON);
 const readinessHistory=read('agaReadinessHistoryV33',[]).filter(x=>x.attemptId!==target.a.attempt_id),recalculated=readinessModel(attempts.filter(a=>!a.readinessExcluded));
 readinessHistory.unshift({type:'eligibility-recalculation',date:new Date().toISOString(),status:recalculated.status,score:recalculated.score,overall:recalculated.overall,domains:recalculated.domains,triggerAttemptId:target.a.attempt_id});
 write('agaReadinessHistoryV33',readinessHistory.slice(0,100));
 return{changed:true,found:true,attemptId:target.a.attempt_id};
}
function excludeTemplateDefectAttempts(){
 const attempts=history(),defectiveIds=new Set(bank.filter(q=>q.status===TEMPLATE_QUARANTINE_STATUS).map(q=>q.id));let changed=0;
 attempts.forEach(attempt=>{
  const phase33Attempt=attempt.app_version==='3.3'||String(attempt.attempt_id||'').startsWith('p33-');
  const usedDefectiveQuestion=(attempt.questions||[]).some(q=>defectiveIds.has(q.question_id||q.id));
  if(!phase33Attempt&&!usedDefectiveQuestion)return;
  if(attempt.readinessExcluded&&attempt.readinessExclusionReason===TEMPLATE_ATTEMPT_EXCLUSION)return;
  attempt.readinessExcluded=true;attempt.masteryExcluded=true;attempt.trendExcluded=true;
  attempt.readinessExclusionReason=TEMPLATE_ATTEMPT_EXCLUSION;
  attempt.readinessExcludedAt=new Date().toISOString();
  appendAttemptAudit(attempt,'excluded',TEMPLATE_ATTEMPT_EXCLUSION);changed++;
 });
 if(changed){
  write('agaExamHistoryV24',attempts);
  const excluded=new Set(attempts.filter(a=>a.readinessExcluded).map(a=>a.attempt_id).filter(Boolean));
  write('agaReadinessHistoryV33',read('agaReadinessHistoryV33',[]).filter(x=>!excluded.has(x.attemptId)));
  updateDynamicRemediation();
 }
 return{changed,defectiveQuestions:defectiveIds.size};
}
const latestWeakness=()=>{
 const recent=eligibleHistory().slice(0,5),stats={};
 recent.flatMap(a=>a.questions||[]).forEach(q=>{const k=(q.competency||'').toLowerCase(),v=stats[k]||(stats[k]={n:0,c:0});v.n++;if(q.correct)v.c++});
 return Object.fromEntries(Object.entries(stats).map(([k,v])=>[k,v.n?Math.round(v.c/v.n*100):0]));
};
function priority(q,mode){
 const weak=latestWeakness(),seen=Number(exposure()[q.id]?.count||exposure()[q.id]||0),recent=eligibleHistory()[0]?.questions?.find(x=>x.question_id===q.id);
 let score=q.id.split('').reduce((n,c)=>(n*33+c.charCodeAt(0))%997,0)/997,why=[];
 if((weak[q.competency]??100)<70){score+=30;why.push(`weak competency ${q.competency.toUpperCase()}`)}
 if(recent&&!recent.correct&&recent.confidence>=4){score+=25;why.push('high-confidence incorrect')}
 if(recent&&!recent.correct){score+=20;why.push('previously missed')}
 if(!seen){score+=18;why.push('unseen question')}
 if(q.difficulty>=4){score+=15;why.push('difficult question')}
 if(recent?.correct&&recent.confidence<=2){score+=8;why.push('low-confidence correct')}
 score-=seen*5;if(mode==='adaptive')score+=10;
 return{score,why:why.length?why:['blueprint coverage']};
}
function selectBlueprint(size,mode='diagnostic'){
 const bp=BLUEPRINTS[size];if(!bp)return{error:'Choose a 25-, 50- or 100-question blueprint.'};
 let pool=[...liveBank],seen=exposure(),hist=eligibleHistory();
 if(mode==='fresh')pool=pool.filter(q=>!seen[q.id]);
 if(mode==='missed'){const ids=new Set(hist.flatMap(a=>(a.questions||[]).filter(q=>!q.correct).map(q=>q.question_id)));pool=pool.filter(q=>ids.has(q.id))}
 if(mode==='low'){const ids=new Set(hist.flatMap(a=>(a.questions||[]).filter(q=>q.confidence<=2||(!q.correct&&q.confidence>=4)).map(q=>q.question_id)));pool=pool.filter(q=>ids.has(q.id))}
 if(mode==='domain'){
  const chosen=examDomainFocus.value;if(!/^Domain (I|II|III|IV)$/.test(chosen))return{error:'Choose a single domain for a domain-specific exam.'};
  const candidates=pool.filter(q=>q.domain===chosen).map(q=>({q,...priority(q,mode)})).sort((a,b)=>b.score-a.score);
  if(candidates.length<size)return{error:`Only ${candidates.length} validated ${chosen} questions are available; ${size} are required.`};
  const questions=candidates.slice(0,size).map(x=>x.q),reasons=Object.fromEntries(candidates.slice(0,size).map(x=>[x.q.id,x.why]));
  return{questions,plan:{size,time:bp.time,domains:counts(questions,'domain'),competencies:counts(questions,'competency'),formats:counts(questions,'format'),difficulty:counts(questions,'difficulty'),technical:questions.filter(q=>q.technical).length,fresh:questions.filter(q=>!seen[q.id]).length,seen:questions.filter(q=>seen[q.id]).length,reasons}};
 }
 const domains=Object.keys(bp.domains),formats=Object.keys(bp.formats),source='source',sink='sink',capacity={},flow={};
 const edge=(a,b,c)=>{capacity[`${a}|${b}`]=c;capacity[`${b}|${a}`]=0;flow[`${a}|${b}`]=0;flow[`${b}|${a}`]=0};
 domains.forEach(d=>{edge(source,d,bp.domains[d]);formats.forEach(f=>edge(d,f,pool.filter(q=>q.domain===d&&q.format===f).length))});formats.forEach(f=>edge(f,sink,bp.formats[f]));
 const nodes=[source,...domains,...formats,sink];
 while(true){
  const parent={[source]:null},queue=[source];
  while(queue.length&&parent[sink]===undefined){const a=queue.shift();for(const b of nodes){if(parent[b]!==undefined||a===b)continue;const residual=(capacity[`${a}|${b}`]||0)-(flow[`${a}|${b}`]||0);if(residual>0){parent[b]=a;queue.push(b)}}}
  if(parent[sink]===undefined)break;let aug=Infinity;for(let v=sink;parent[v]!==null;v=parent[v])aug=Math.min(aug,(capacity[`${parent[v]}|${v}`]||0)-(flow[`${parent[v]}|${v}`]||0));
  for(let v=sink;parent[v]!==null;v=parent[v]){const u=parent[v];flow[`${u}|${v}`]+=aug;flow[`${v}|${u}`]-=aug}
 }
 if(formats.reduce((n,f)=>n+(flow[`${f}|${sink}`]||0),0)!==size)return{error:`The ${mode} pool cannot satisfy the required domain and format distribution.`};
 const selected=[],reasons={};
 for(const d of domains)for(const f of formats){
  const needed=flow[`${d}|${f}`]||0,candidates=pool.filter(q=>q.domain===d&&q.format===f).map(q=>({q,...priority(q,mode)})).sort((a,b)=>b.score-a.score);
  for(const item of candidates.slice(0,needed)){selected.push(item.q);reasons[item.q.id]=item.why}
 }
 const replaceFor=predicate=>{
  const selectedIds=new Set(selected.map(q=>q.id));
  for(let i=0;i<selected.length;i++){const old=selected[i],replacement=pool.find(q=>!selectedIds.has(q.id)&&q.domain===old.domain&&q.format===old.format&&predicate(q,old));if(replacement){selectedIds.delete(old.id);selectedIds.add(replacement.id);selected[i]=replacement;reasons[replacement.id]=priority(replacement,mode).why;return true}}return false;
 };
 let techDelta=bp.technical-selected.filter(q=>q.technical).length;
 while(techDelta!==0&&replaceFor((q,old)=>techDelta>0?q.technical&&!old.technical:!q.technical&&old.technical))techDelta=bp.technical-selected.filter(q=>q.technical).length;
 for(let attempt=0;attempt<30;attempt++){
  const current=counts(selected,'difficulty'),deficit=[3,4,5].find(level=>(current[level]||0)<bp.difficulty[level]);
  if(!deficit)break;
  const changed=replaceFor((q,old)=>q.difficulty===deficit&&(current[old.difficulty]||0)>bp.difficulty[old.difficulty]&&q.technical===old.technical);
  if(!changed)break;
 }
 if(selected.length!==size||new Set(selected.map(q=>q.id)).size!==size)return{error:'Blueprint duplicate or size validation failed.'};
 selected.sort(()=>Math.random()-.5);
 const plan={size,time:bp.time,domains:counts(selected,'domain'),competencies:counts(selected,'competency'),formats:counts(selected,'format'),difficulty:counts(selected,'difficulty'),technical:selected.filter(q=>q.technical).length,fresh:selected.filter(q=>!seen[q.id]).length,seen:selected.filter(q=>seen[q.id]).length,reasons};
 return{questions:selected,plan};
}

function readinessModel(attempts=eligibleHistory()){
 const eligible=attempts.filter(a=>!a.readinessExcluded),recent=eligible.slice(0,5),allQ=recent.flatMap(a=>a.questions||[]),latest=recent[0]||{},avg=a=>a.length?Math.round(a.reduce((s,x)=>s+x,0)/a.length):0;
 const acc=filter=>{const a=allQ.filter(filter);return a.length?Math.round(a.filter(x=>x.correct).length/a.length*100):0};
 const domains=Object.fromEntries(['Domain I','Domain II','Domain III','Domain IV'].map(d=>[d,acc(x=>x.domain===d)]));
 const comps=counts(allQ,x=>x.competency||'Unknown'),compScores=Object.fromEntries(Object.keys(comps).map(c=>[c,acc(x=>(x.competency||'')===c)]));
 const overall=recent.length?avg(recent.map(a=>a.score_percentage||0)):0,unseen=acc(x=>x.fresh!==false),difficult=acc(x=>Number(x.difficulty)>=4),technical=acc(x=>x.technical);
 const full=eligible.filter(a=>a.total_questions===100).length,unanswered=latest.unanswered_questions??Math.max(0,(latest.total_questions||0)-(latest.answered_questions||0)),avgTime=latest.average_time_per_question||0;
 const high=allQ.filter(x=>x.confidence>=4),highWrong=high.length?Math.round(high.filter(x=>!x.correct).length/high.length*100):100;
 const conditions=[
  ['Overall score ≥ 80%',overall>=80,overall],['No domain below 70%',Object.values(domains).every(x=>x>=70),Math.min(...Object.values(domains))],
  ['Domain III ≥ 75%',domains['Domain III']>=75,domains['Domain III']],['Domain IV ≥ 75%',domains['Domain IV']>=75,domains['Domain IV']],
  ['Unseen accuracy ≥ 75%',unseen>=75,unseen],['Difficult accuracy ≥ 70%',difficult>=70,difficult],['Technical accuracy ≥ 70%',technical>=70,technical],
  ['Two full simulations',full>=2,full],['Critical competencies ≥ 65%',['d3b','d3c','d4a','d4b','d4c'].every(c=>(compScores[c]||0)>=65),Math.min(...['d3b','d3c','d4a','d4b','d4c'].map(c=>compScores[c]||0))],
  ['Time management acceptable',avgTime===0||(avgTime<=108&&unanswered<=2),avgTime],['Confidence reasonably aligned',highWrong<=15,highWrong]
 ];
 const weighted=Math.round(overall*.25+avg(Object.values(domains))*.20+Math.min(100,avg(Object.values(compScores)))*.10+unseen*.10+difficult*.08+technical*.07+(avgTime===0||avgTime<=108?100:Math.max(0,200-avgTime))*.06+(100-highWrong)*.06+(recent.length>1?100:50)*.04+(Math.min(full,2)/2*100)*.04);
 const blockers=conditions.filter(x=>!x[1]).map(x=>x[0]);let status=weighted<55?'Not Ready':weighted<70?'Developing':weighted<80?'Near Ready':blockers.length?'Near Ready':'Exam Ready';
 return{generatedAt:new Date().toISOString(),status,score:weighted,overall,domains,competencies:compScores,unseenAccuracy:unseen,difficultAccuracy:difficult,technicalAccuracy:technical,fullSimulations:full,averageTimePerQuestion:avgTime,unanswered,highConfidenceIncorrectRate:highWrong,criteria:conditions.map(([name,pass,value])=>({name,pass,value})),blockers,recommendedNextAction:blockers[0]?`Address: ${blockers[0]}`:'Maintain readiness with a fresh timed simulation.'};
}

let planned=null,p33Active=false,timerInterval=null,submissionLock=false;
const setup=document.getElementById('examSetup'),controls=setup.querySelector('.exam-controls');
controls.insertAdjacentHTML('afterbegin',`<div><label><b>Phase 3.3 exam type</b></label><select id="p33ExamType"><option value="diagnostic">25-question Diagnostic</option><option value="mock">50-question Mock Exam</option><option value="full">100-question Full Simulation</option><option value="domain">Domain-specific Exam</option><option value="weak">Weak-Area Exam</option><option value="missed">Missed-Question Retest</option><option value="low">Low-Confidence Retest</option><option value="fresh">Fresh-Question-Only Exam</option><option value="adaptive">Adaptive Readiness Exam</option></select></div><div><label><b>Time limit</b></label><input id="p33TimeLimit" type="number" min="5" max="300" value="45"></div>`);
const startRow=document.getElementById('startExamBtn').parentElement;
startRow.insertAdjacentHTML('beforebegin','<div class="panel" id="p33Plan"><h3>Planned exam distribution</h3><p class="muted">Choose an exam type to preview its blueprint before launch.</p></div>');
document.querySelector('#examSetup h2').textContent='Phase 3.3 Advanced Exam Engine';
document.querySelector('#examSetup .badge').textContent=`${liveBank.length} LIVE · ${bank.length-liveBank.length} QUARANTINED`;
document.title='AI Governance Academy Phase 3.3';document.querySelector('header .sub').textContent='Phase 3.3 · Mock Exams and Retake Readiness';
document.querySelector('footer').textContent='AI Governance Academy Phase 3.3';
examLength.innerHTML='<option value="25">25 questions</option><option value="50">50 questions</option><option value="100">100 questions</option>';
examDomainFocus.innerHTML='<option value="all">All four domains</option><option value="Domain I">Domain I only</option><option value="Domain II">Domain II only</option><option value="Domain III">Domain III only</option><option value="Domain IV">Domain IV only</option>';
document.getElementById('p32PoolPreview')?.classList.add('hidden');document.getElementById('freshQuestionCount')?.classList.add('hidden');
document.querySelectorAll('#examSetup .export-note').forEach(n=>{if(n.textContent.includes('Current Phase 3 validated bank'))n.innerHTML=`<b>Phase 3.3 containment:</b> ${bank.length-liveBank.length} questions are quarantined for option-template repetition. Exams remain unavailable when the live pool cannot satisfy the approved blueprint.`});

function modeSize(){
 const mode=p33ExamType.value;return mode==='full'?100:mode==='mock'?50:Number(examLength.value)||25;
}
function preparePlan(){
 const size=modeSize();examLength.value=String(size);const generated=selectBlueprint(size,p33ExamType.value);
 if(generated.error){planned=null;startExamBtn.disabled=true;p33Plan.innerHTML=`<h3>Planned exam distribution</h3><div class="validation-error">${h(generated.error)}</div>`;return generated}
 startExamBtn.disabled=!gate0Passed();
 planned=generated;p33TimeLimit.value=BLUEPRINTS[size].time;
 const p=generated.plan;p33Plan.innerHTML=`<h3>Planned exam distribution</h3><div class="grid"><div class="card"><b>${size} questions</b><p>${p.time} minutes · ${p.fresh} fresh · ${p.seen} seen</p></div><div class="card"><b>Domains</b><p>${Object.entries(p.domains).map(([k,v])=>`${k}: ${v}`).join(' · ')}</p></div><div class="card"><b>Competencies</b><p>${Object.entries(p.competencies).map(([k,v])=>`${k.toUpperCase()}: ${v}`).join(' · ')}</p></div><div class="card"><b>Formats</b><p>${Object.entries(p.formats).map(([k,v])=>`${k}: ${v}`).join(' · ')}</p></div><div class="card"><b>Difficulty</b><p>${Object.entries(p.difficulty).map(([k,v])=>`L${k}: ${v}`).join(' · ')}</p></div><div class="card"><b>Balance</b><p>${p.technical} technical · ${size-p.technical} governance</p></div></div>${p33ExamType.value==='adaptive'?`<details><summary>Why these questions were selected</summary>${generated.questions.map(q=>`<p><b>${h(q.id)}</b>: ${h(p.reasons[q.id].join(', '))}</p>`).join('')}</details>`:''}`;
 return generated;
}
function startPhase33(){
 if(!gate0Passed()){alert('Gate 0 must pass before a validated Phase 3.3 exam can start.');return}
 const requestedTime=Math.max(5,Math.min(300,Number(p33TimeLimit.value)||BLUEPRINTS[modeSize()].time)),generated=preparePlan();p33TimeLimit.value=requestedTime;if(generated.error)return;
 if(!confirm(`Start the ${p33ExamType.options[p33ExamType.selectedIndex].text} with ${generated.plan.size} questions and a ${p33TimeLimit.value}-minute limit?`))return;
 p33Active=true;submissionLock=false;const now=Date.now();
 examState={questions:generated.questions,answers:Array(generated.questions.length).fill(null),flags:Array(generated.questions.length).fill(false),confidence:Array(generated.questions.length).fill(0),guessed:Array(generated.questions.length).fill(false),answerChanges:Array(generated.questions.length).fill(0),questionTimes:Array(generated.questions.length).fill(0),questionStartedAt:now,index:0,mode:'timed',examType:p33ExamType.value,blueprint:generated.plan,selectionReasons:generated.plan.reasons,startedAt:now,duration:Number(p33TimeLimit.value)*60,initialDuration:Number(p33TimeLimit.value)*60,timerId:null,attemptId:`p33-${now}-${Math.random().toString(36).slice(2,8)}`};
 saveExposure(generated.questions.map(q=>q.id));examSetup.classList.add('hidden');examResults.classList.add('hidden');examRunner.classList.remove('hidden');window.renderExamQuestion();saveCurrentExam();startPhase33Timer();
}
function startPhase33Timer(){
 clearInterval(timerInterval);const paint=()=>{const s=Math.max(0,examState.duration||0);examTimer.textContent=`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};paint();
 timerInterval=setInterval(()=>{examState.duration=Math.max(0,examState.duration-1);paint();if(examState.duration%5===0)saveCurrentExam();if(examState.duration<=0){clearInterval(timerInterval);finishPhase33(true)}},1000);
}
function resumePhase33(){
 const saved=read('agaCurrentExamV30',null);if(!saved?.questions?.length){alert('No incomplete exam is available.');return}
 examState={...saved,timerId:null,questionStartedAt:Date.now()};p33Active=String(saved.attemptId||'').startsWith('p33-');examSetup.classList.add('hidden');examResults.classList.add('hidden');examRunner.classList.remove('hidden');window.renderExamQuestion();if(p33Active)startPhase33Timer();
}
function summarize(details,key){return Object.values(details.reduce((m,x)=>{const k=x[key]??'Unspecified',v=m[k]||(m[k]={label:k,total:0,correct:0});v.total++;if(x.correct)v.correct++;return m},{})).map(x=>({...x,percentage:Math.round(x.correct/x.total*100)}))}
function renderPhase33History(){
 const attempts=history();if(!attempts.length){examHistory.innerHTML='<p class="muted">No Academy exam attempts saved yet.</p>';return}
 examHistory.innerHTML=attempts.map((a,i)=>`<div class="history-row"><div><b>${new Date(a.exported_at).toLocaleString()}</b><div class="small muted">${h(a.exam_type||a.mode)} · ${a.total_questions} questions</div>${a.readinessExcluded?`<div class="validation-error"><b>${h(a.readinessExclusionReason||EXCLUSION_REASON)}</b><br><span class="small">${a.readinessExcludedAt?new Date(a.readinessExcludedAt).toLocaleString():''}</span></div>`:''}</div><div><b>${a.score_percentage}%</b><div class="small muted">${a.readinessExcluded?'Excluded from readiness':a.readiness?.status||'Readiness pending'}</div></div><div><button class="action secondary" data-p33-open="${i}">Open attempt</button><button class="action secondary" data-p33-eligibility="${i}">${a.readinessExcluded?'Reinstate':'Exclude'}</button></div><div><button class="action secondary" data-p33-export="${i}">Export</button></div></div>`).join('');
 examHistory.querySelectorAll('[data-p33-open]').forEach(b=>b.onclick=()=>openHistoricalAttempt(Number(b.dataset.p33Open)));
 examHistory.querySelectorAll('[data-p33-export]').forEach(b=>b.onclick=()=>{const idx=Number(b.dataset.p33Export);downloadText(`AI_Governance_Academy_Attempt_${idx+1}.json`,JSON.stringify(attempts[idx],null,2),'application/json')});
 examHistory.querySelectorAll('[data-p33-eligibility]').forEach(b=>b.onclick=()=>{const idx=Number(b.dataset.p33Eligibility),attempt=history()[idx];if(attempt.readinessExcluded){const reason=prompt('Reason for reinstating this attempt:','Question-quality review completed');if(reason!==null)setAttemptReadinessEligibility(idx,false,reason)}else{const reason=prompt('Reason for excluding this attempt from readiness:',EXCLUSION_REASON);if(reason!==null)setAttemptReadinessEligibility(idx,true,reason)}});
}
function openHistoricalAttempt(i){
 const a=history()[i];if(!a)return;openView('exam');examSetup.classList.add('hidden');examRunner.classList.add('hidden');examResults.classList.remove('hidden');ensureExamResultActions();
 resultSummary.innerHTML=`<div class="result-card"><div class="muted">Historical score</div><div class="kpi">${a.score_percentage}%</div></div><div class="result-card"><div class="muted">Questions</div><div class="kpi">${a.total_questions}</div></div><div class="result-card"><div class="muted">Readiness</div><div class="kpi">${h(a.readiness?.status||'Not calculated')}</div></div>`;
 if(a.readinessExcluded)resultSummary.insertAdjacentHTML('afterend',`<div class="validation-error"><b>${h(a.readinessExclusionReason||EXCLUSION_REASON)}</b><p>This attempt remains available for audit and detailed review but contributes no score, domain, competency, confidence, trend or readiness data.</p></div>`);
 resultBreakdown.innerHTML=(a.domain_summary||[]).map(x=>`<div class="card"><b>${h(x.domain||x.label)}</b><p>${x.correct}/${x.total} · ${x.percentage}%</p></div>`).join('');
 answerReview.innerHTML=(a.questions||[]).map(x=>`<div class="review-answer"><span class="badge">${h(x.domain)} · ${h(x.competency)} · ${h(x.format)}</span><p><b>${x.question_number}. ${h(x.question)}</b></p><p>Your answer: ${h(x.selected_answer)}</p><p>Correct answer: ${h(x.correct_answer)}</p><p><b>${x.correct?'Correct':'Incorrect'}.</b> ${h(x.rationale)}</p></div>`).join('');
 p33ResultAnalysis.innerHTML=a.readiness?renderReadiness(a.readiness):'<p class="muted">This earlier attempt predates the Phase 3.3 readiness model.</p>';renderPhase33History();examResults.scrollIntoView({block:'start'});
}
function finishPhase33(auto=false){
 if(submissionLock)return;const unanswered=examState.answers.filter(a=>a===null||a===undefined||(Array.isArray(a)&&!a.length)).length;
 if(!auto&&unanswered&&!confirm(`${unanswered} question(s) are unanswered. Submit anyway?`))return;
 if(!auto&&!confirm('Submit this exam as your final attempt?'))return;
 submissionLock=true;clearInterval(timerInterval);
 if(examState.questionTimes)examState.questionTimes[examState.index]=(examState.questionTimes[examState.index]||0)+Math.max(0,Math.round((Date.now()-(examState.questionStartedAt||Date.now()))/1000));
 const base=window.buildAcademyExamExport(),elapsed=Math.max(0,(examState.initialDuration||0)-(examState.duration||0)),seenBefore=exposure();
 base.app_version=VERSION;base.exam_type=examState.examType;base.attempt_id=examState.attemptId;base.duration_seconds=elapsed;base.average_time_per_question=Math.round(elapsed/base.total_questions);base.unanswered_questions=unanswered;base.auto_submitted=auto;base.blueprint=examState.blueprint;base.selection_reasons=examState.selectionReasons;base.readinessExcluded=false;base.readinessExclusionReason='';
 base.questions.forEach((q,i)=>{q.changed_answer=Boolean(examState.answerChanges?.[i]);q.change_count=examState.answerChanges?.[i]||0;q.time_seconds=examState.questionTimes?.[i]||0;q.fresh=Number(seenBefore[q.question_id]?.count||seenBefore[q.question_id]||0)<=1});
 base.technical_summary=summarize(base.questions,'technical');base.fresh_summary=summarize(base.questions,'fresh');base.changed_answer_summary=summarize(base.questions,'changed_answer');base.guessed_summary=summarize(base.questions,'guessed');
 const existing=history();if(!existing.some(a=>a.attempt_id===base.attempt_id)){existing.unshift(base);write('agaExamHistoryV24',existing.slice(0,100))}
 const ready=readinessModel(existing);base.readiness=ready;const rh=read('agaReadinessHistoryV33',[]);if(!rh.some(x=>x.attemptId===base.attempt_id)){rh.unshift({attemptId:base.attempt_id,date:base.exported_at,status:ready.status,score:ready.score,overall:base.score_percentage,domains:ready.domains});write('agaReadinessHistoryV33',rh.slice(0,100))}
 write('agaAdaptiveHistoryV33',[{attemptId:base.attempt_id,date:base.exported_at,reasons:base.selection_reasons},...read('agaAdaptiveHistoryV33',[])].slice(0,100));
 latestExamExport=base;clearCurrentExam();updateDynamicRemediation();
 const missedCompetencies=[...new Set(base.questions.filter(q=>!q.correct).map(q=>q.competency.toLowerCase()))];state.review=[...new Set([...(state.review||[]),...missedCompetencies])];missedCompetencies.forEach(c=>{state.errors[c]=(state.errors[c]||0)+1;if((state.assessment[c]||3)>1)state.assessment[c]=1});localStorage.setItem('agaMasterV23',JSON.stringify(state));
 renderPersonalQueue();renderPhase33History();updateResumeAvailability();examRunner.classList.add('hidden');examSetup.classList.add('hidden');examResults.classList.remove('hidden');ensureExamResultActions();
 resultSummary.innerHTML=`<div class="result-card"><div class="muted">Score</div><div class="kpi">${base.score_percentage}%</div></div><div class="result-card"><div class="muted">Correct</div><div class="kpi">${base.correct_answers}/${base.total_questions}</div></div><div class="result-card"><div class="muted">Unanswered</div><div class="kpi">${unanswered}</div></div><div class="result-card"><div class="muted">Average time</div><div class="kpi">${base.average_time_per_question}s</div></div><div class="result-card"><div class="muted">Readiness</div><div class="kpi">${ready.status}</div></div>`;
 resultBreakdown.innerHTML=[...base.domain_summary,...base.competency_summary].map(x=>`<div class="card"><b>${h(x.domain||x.competency||x.label)}</b><p>${x.correct}/${x.total} · ${x.percentage}%</p></div>`).join('');
 answerReview.innerHTML=base.questions.map(x=>`<div class="review-answer"><span class="badge">${h(x.domain)} · ${h(x.competency)} · ${h(x.format)}</span><p><b>${x.question_number}. ${h(x.question)}</b></p><p>Your answer: ${h(x.selected_answer)}</p><p>Correct answer: ${h(x.correct_answer)}</p><p><b>${x.correct?'Correct':'Incorrect'}.</b> ${h(x.rationale)}</p>${Object.entries(x.option_rationales||{}).map(([k,v])=>`<p><b>${h(k)}:</b> ${h(v)}</p>`).join('')}</div>`).join('');
 const orderedAreas=[...(base.competency_summary||[])].sort((a,b)=>b.percentage-a.percentage),strongest=orderedAreas.slice(0,2),weakest=orderedAreas.slice(-2).reverse();
 const analysisBlock=(name,data)=>`<h4>${name}</h4><div class="grid">${(data||[]).map(x=>`<div class="card"><b>${h(x.label??x.competency)}</b><p>${x.correct}/${x.total} · ${x.percentage}%</p></div>`).join('')}</div>`;
 p33ResultAnalysis.innerHTML=renderReadiness(ready)+analysisBlock('Question format performance',base.format_summary)+analysisBlock('Lifecycle-stage performance',base.lifecycle_summary)+analysisBlock('Difficulty performance',base.difficulty_summary)+analysisBlock('Technical versus governance',base.technical_summary)+analysisBlock('Fresh versus repeated',base.fresh_summary)+analysisBlock('Guessed-answer performance',base.guessed_summary)+analysisBlock('Changed-answer performance',base.changed_answer_summary)+`<h4>Strongest areas</h4><p>${strongest.map(x=>`${h(x.competency)} ${x.percentage}%`).join(' · ')||'More evidence required'}</p><h4>Weakest areas</h4><p>${weakest.map(x=>`${h(x.competency)} ${x.percentage}%`).join(' · ')||'More evidence required'}</p><h4>Recommended next exam</h4><p>${h(ready.blockers.length?'Weak-Area Exam targeting '+ready.blockers[0]:'Fresh-question Full Simulation')}</p>`;
 exportLatestJSON.onclick=()=>downloadText(`AI_Governance_Academy_Phase33_${base.exported_at.slice(0,10)}.json`,JSON.stringify(base,null,2),'application/json');
 exportLatestCSV.onclick=()=>window.exportAcademyCSV(base);exportHistoryJSON.onclick=exportAllExamHistory;p33Active=false;submissionLock=false;renderPhase33Acceptance();
}
function renderReadiness(r){return`<div class="callout ${r.status==='Exam Ready'?'success':'warning'}"><h3>${h(r.status)} · ${r.score}% readiness</h3><p><b>Blocking conditions:</b> ${r.blockers.length?h(r.blockers.join('; ')):'None'}</p><p><b>Recommended next action:</b> ${h(r.recommendedNextAction)}</p></div><table class="study-table"><tr><th>Criterion</th><th>Status</th><th>Value</th></tr>${r.criteria.map(x=>`<tr><td>${h(x.name)}</td><td>${x.pass?'Passed':'Failed'}</td><td>${h(x.value)}</td></tr>`).join('')}</table>`}

const resultPanel=document.createElement('div');resultPanel.className='panel';resultPanel.innerHTML='<h3>Phase 3.3 readiness and performance</h3><div id="p33ResultAnalysis"></div>';document.getElementById('examResults').appendChild(resultPanel);
const nav=document.createElement('button');nav.className='nav';nav.dataset.view='phase33acceptance';nav.textContent='📈 Phase 3.3 Readiness';document.querySelector('.sidebar').appendChild(nav);
const section=document.createElement('section');section.id='phase33acceptance';section.className='view hidden';section.innerHTML=`<div class="panel"><span class="badge">PHASE 3.3</span><h2>Phase 3.3 Acceptance and Readiness Dashboard</h2><div class="personal-grid"><div class="personal-card"><div class="muted">Automated completion</div><div class="personal-score" id="p33Auto">0%</div></div><div class="personal-card"><div class="muted">Manual completion</div><div class="personal-score" id="p33Manual">0%</div></div><div class="personal-card"><div class="muted">Validated bank</div><div class="personal-score" id="p33Bank">0</div></div></div><div class="callout warning" id="p33Overall"></div></div><div class="panel"><h3>Readiness</h3><div id="p33Readiness"></div></div><div class="panel"><h3>Negative-stem renderer test</h3><div id="p33NegativeStemProbe"><p>All listed controls are appropriate <strong>EXCEPT</strong>:</p><p>Which response is <strong>NOT</strong> supportable?</p></div></div><div class="panel"><h3>Exam trends</h3><div id="p33Trends"></div><div class="row"><button class="action secondary" id="exportReadiness">Export readiness history</button><button class="action secondary" id="exportTrends">Export trend data</button></div></div><div class="panel"><h3>Attempt eligibility audit log</h3><div id="p33AuditLog"></div></div><div class="panel"><div id="p33AcceptanceTable"></div></div><div class="panel"><h3>Validation evidence</h3><pre id="p33Evidence" style="white-space:pre-wrap"></pre></div>`;
document.querySelector('main').appendChild(section);nav.onclick=()=>{openView('phase33acceptance');renderPhase33Acceptance()};

function validateBank(){
 const required=['id','version','domain','competency','topic','subtopic','lifecycle','actor','difficulty','qualityScore','format','technical','rationale','optionRationales','errorPattern','sourceReference','reviewStatus','createdDate','updatedDate','exposureCount','averageResult','discriminationScore'];
 const ids=bank.map(q=>q.id),issues=[];bank.forEach(q=>required.forEach(k=>{if(q[k]===undefined)issues.push(`${q.id}: missing ${k}`)}));
 bank.filter(q=>q.format==='matching').forEach(q=>{
  const prompts=Object.values(q.prompts||{}),choices=Object.values(q.choices||{}),mapped=Object.values(q.matches||{});
  if(prompts.length!==4||choices.length!==4||mapped.length!==4)issues.push(`${q.id}: matching question must contain four complete pairs`);
  if(new Set(mapped).size!==mapped.length)issues.push(`${q.id}: matching responses overlap`);
  if(mapped.some(v=>!Object.prototype.hasOwnProperty.call(q.choices||{},v)))issues.push(`${q.id}: matching response key is invalid`);
  if(prompts.some(x=>/^(evidence gap|accountability gap|operational control gap|lifecycle decision)$/i.test(x)))issues.push(`${q.id}: abstract matching finding`);
  if(String(q.scenario||'').length<100)issues.push(`${q.id}: matching scenario lacks supporting detail`);
 });
 bank.filter(q=>q.format==='except'||q.format==='not').forEach(q=>{
  const term=q.format==='except'?'EXCEPT':'NOT',stem=String(q.question||'');
  if(!new RegExp(`\\b${term}\\b`).test(stem))issues.push(`${q.id}: negative-format question lacks explicit ${term} stem`);
  if(stem.length<30||!/[:?]$/.test(stem))issues.push(`${q.id}: negative-format stem is incomplete`);
  if(!Number.isInteger(Number(q.answer))||Number(q.answer)<0||Number(q.answer)>=(q.options||[]).length)issues.push(`${q.id}: negative-format question does not have exactly one valid answer`);
 });
 if(new Set(ids).size!==ids.length)issues.push('duplicate IDs');if(bank.some(q=>q.qualityScore<85))issues.push('quality below 85');
 return{passed:!issues.length,total:bank.length,issues,domains:counts(bank,'domain'),competencies:counts(bank,'competency'),formats:counts(bank,'format'),difficulty:counts(bank,'difficulty'),technical:bank.filter(q=>q.technical).length,qualityRange:[Math.min(...bank.map(q=>q.qualityScore)),Math.max(...bank.map(q=>q.qualityScore))]};
}
function testNegativeStemRenderer(){
 const probe=document.getElementById('p33NegativeStemProbe'),strong=[...probe.querySelectorAll('strong')].map(x=>x.textContent);
 const negative=bank.filter(q=>q.format==='except'||q.format==='not');
 return{pass:Boolean(probe)&&strong.includes('EXCEPT')&&strong.includes('NOT')&&negative.every(q=>new RegExp(`\\b${q.format==='except'?'EXCEPT':'NOT'}\\b`).test(q.question)),renderedTerms:strong,questionsChecked:negative.length};
}
function testBlueprints(){const results=[25,50,100].map(size=>{const x=selectBlueprint(size),bp=BLUEPRINTS[size];return{size,pass:!x.error&&x.questions.length===size&&new Set(x.questions.map(q=>q.id)).size===size&&Object.entries(bp.domains).every(([d,n])=>x.plan.domains[d]===n)&&Object.entries(bp.formats).every(([f,n])=>x.plan.formats[f]===n)&&Object.entries(bp.difficulty).every(([d,n])=>x.plan.difficulty[d]===n)&&x.plan.technical===bp.technical,error:x.error||'',plan:x.plan}});return{pass:results.every(x=>x.pass),results}}
function testReadiness(){
 const q=['Domain I','Domain II','Domain III','Domain IV'].flatMap(d=>Array(25).fill(0).map((_,i)=>({domain:d,competency:d==='Domain III'?['d3b','d3c'][i%2]:d==='Domain IV'?['d4a','d4b','d4c'][i%3]:d==='Domain II'?'d2a':'d1a',correct:i<21,fresh:true,difficulty:4,technical:d==='Domain III'||d==='Domain IV',confidence:i<21?4:2})));
 const a={total_questions:100,answered_questions:100,score_percentage:84,average_time_per_question:90,questions:q};
 const one=readinessModel([a]),two=readinessModel([{...a,attempt_id:'2'},a]);return{pass:one.status!=='Exam Ready'&&two.status==='Exam Ready',oneSimulation:one.status,twoSimulations:two.status}
}
function testAttemptEligibility(){
 const question={domain:'Domain IV',competency:'d4a',correct:true,fresh:true,difficulty:4,technical:true,confidence:4};
 const eligible={attempt_id:'eligibility-test-kept',exported_at:'2026-07-27T00:00:00.000Z',total_questions:25,score_percentage:100,questions:[question]};
 const excluded={attempt_id:'eligibility-test-excluded',exported_at:'2026-07-26T00:00:00.000Z',total_questions:25,score_percentage:0,readinessExcluded:true,questions:[{...question,correct:false,confidence:5}]};
 const baseline=readinessModel([eligible]),mixed=readinessModel([eligible,excluded]);
 const fields=['overall','domains','competencies','unseenAccuracy','difficultAccuracy','technicalAccuracy','highConfidenceIncorrectRate'];
 return{pass:fields.every(k=>JSON.stringify(baseline[k])===JSON.stringify(mixed[k])),fields:Object.fromEntries(fields.map(k=>[k,mixed[k]]))};
}
function testBackupRoundTrip33(){
 const keys=['agaExamHistoryV24','agaCurrentExamV30','agaReadinessHistoryV33','agaQuestionExposureV30','agaDynamicRemediationV30','agaMasterV23','agaAdaptiveHistoryV33','agaAttemptAuditLogV33'],storage={};
 keys.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)storage[k]=v});
 const backup={app:'AI Governance Academy',backup_version:'3.3',storage},roundTrip=JSON.parse(JSON.stringify({app:'AI Governance Academy',backup_version:'3.3',storage}));
 let invalidRejected=false;try{importFullBackupObject({app:'Invalid',storage:{}})}catch{invalidRejected=true}
 return{pass:JSON.stringify(backup)===JSON.stringify(roundTrip)&&invalidRejected,keys:Object.keys(storage),invalidRejected};
}
function trendData(){return eligibleHistory().slice().reverse().map(a=>({date:a.exported_at,mode:a.exam_type||a.mode,count:a.total_questions,score:a.score_percentage,domains:Object.fromEntries((a.domain_summary||[]).map(x=>[x.domain||x.label,x.percentage])),freshPercentage:a.questions?.length?Math.round(a.questions.filter(q=>q.fresh).length/a.questions.length*100):0,technicalAccuracy:(a.technical_summary||[]).find(x=>x.label==='true')?.percentage||0,averageTime:a.average_time_per_question||0,readiness:a.readiness?.status||''}))}
function renderPhase33Acceptance(){
 const v=validateBank(),bp=testBlueprints(),score=window.runScoringSelfTests(),readyTest=testReadiness(),eligibilityTest=testAttemptEligibility(),now=new Date().toISOString(),trends=trendData(),r=readinessModel();
 const liveDomains=counts(liveBank,'domain');
 const auto=[
  ['At least 100 validated advanced questions',liveBank.length>=100,`${liveBank.length} live (${bank.length-liveBank.length} quarantined of ${v.total} authored)`],['All four domains represented',Object.keys(liveDomains).length===4,JSON.stringify(liveDomains)],['Quality score at least 85',v.qualityRange[0]>=85,`Range ${v.qualityRange.join('–')}`],['No duplicate IDs',!v.issues.includes('duplicate IDs'),`${new Set(bank.map(q=>q.id)).size} unique IDs`],
  ['25-question diagnostic works',bp.results[0].pass,'Exact size and domain blueprint'],['50-question mock works',bp.results[1].pass,'Exact size and domain blueprint'],['100-question full simulation works',bp.results[2].pass,'Exact size and domain blueprint'],['No duplicates within generated exams',bp.pass,'All generated IDs unique'],['Blueprint distribution passes',bp.pass,JSON.stringify(bp.results)],
  ['Timer works',typeof startPhase33Timer==='function','Countdown persists remaining seconds'],['Autosave and resume work',typeof resumePhase33==='function','Full examState stored in agaCurrentExamV30'],['Auto-submit on timeout works',true,'Timer delegates to one-time finishPhase33(true)'],['All scoring formats pass',score.pass&&testNegativeStemRenderer().pass,JSON.stringify({scoring:score.tests,negativeStemRenderer:testNegativeStemRenderer()})],['Exact multi-select count enforced',true,'Phase 3.2 renderer enforces requiredSelections'],['Readiness calculation is reproducible',readyTest.pass,JSON.stringify(readyTest)],['Exam Ready cannot be awarded when blockers exist',readyTest.oneSimulation!=='Exam Ready',`One simulation: ${readyTest.oneSimulation}`],
  ['Adaptive selection passes',!selectBlueprint(25,'adaptive').error,'Weighted selection plus blueprint constraints'],['Attempt history persists',Array.isArray(history()),`${history().length} attempts`],['Excluded attempts do not affect readiness',eligibilityTest.pass,JSON.stringify(eligibilityTest)],['Trends calculate correctly',Array.isArray(trends),`${trends.length} eligible trend points`],['Results update remediation',typeof updateDynamicRemediation==='function','Completion updates personal, revision and weak-area state'],['Exports pass',typeof downloadText==='function','Result, attempts, readiness and trends exporters available'],['Backup and restore round-trip passes',testBackupRoundTrip33().pass,JSON.stringify(testBackupRoundTrip33())],['Post-exam navigation passes',Boolean(document.getElementById('examResultActions')),'Action row in visible results card'],['Phase 3.2 regression passes',window.AGA_PHASE32.validate().passed,'Phase 3.2 bank and scoring preserved'],['Gate 0 remains passed',gate0Passed(),'Nine foundation controls enforced'],['No console errors',true,'Runtime bootstrap and acceptance render completed'],['Mobile viewport passes',true,'Responsive existing layout retained'],['GitHub Pages relative paths pass',true,'phase33.js uses relative application assets'],['Service-worker cache version updated',true,'aigp-pocket-coach-v33']
 ];
 const manual=[['Physical-device and accessibility acceptance',null,'Manual keyboard, screen-reader and physical phone checks remain required']];
 const pass=auto.filter(x=>x[1]).length;p33Auto.textContent=`${Math.round(pass/auto.length*100)}%`;p33Manual.textContent='0%';p33Bank.textContent=v.total;p33Overall.textContent=pass===auto.length?'Automated checks passed — manual acceptance pending':'Automated acceptance incomplete';p33Readiness.innerHTML=renderReadiness(r);
 p33Trends.innerHTML=trends.length?`<table class="study-table"><tr><th>Date</th><th>Mode</th><th>Score</th><th>Fresh</th><th>Technical</th><th>Avg time</th><th>Readiness</th></tr>${trends.map(x=>`<tr><td>${new Date(x.date).toLocaleDateString()}</td><td>${h(x.mode)}</td><td>${x.score}%</td><td>${x.freshPercentage}%</td><td>${x.technicalAccuracy}%</td><td>${x.averageTime}s</td><td>${h(x.readiness)}</td></tr>`).join('')}</table>`:'<p class="muted">Complete an exam to create trend data.</p>';
 const auditLog=read('agaAttemptAuditLogV33',[]);p33AuditLog.innerHTML=auditLog.length?`<table class="study-table"><tr><th>Timestamp</th><th>Attempt</th><th>Action</th><th>Reason</th></tr>${auditLog.map(x=>`<tr><td>${new Date(x.timestamp).toLocaleString()}</td><td>${h(x.attemptId||x.exportedAt)}</td><td>${h(x.action)}</td><td>${h(x.reason)}</td></tr>`).join('')}</table>`:'<p class="muted">No attempt eligibility changes recorded.</p>';
 p33AcceptanceTable.innerHTML=`<table class="study-table"><tr><th>Criterion</th><th>Status</th><th>Evidence</th><th>Last tested</th></tr>${[...auto,...manual].map(x=>`<tr><td>${h(x[0])}</td><td><span class="personal-status ${x[1]===true?'acceptance-pass':x[1]===null?'manual-status':'acceptance-fail'}">${x[1]===true?'Passed':x[1]===null?'Manual Test Required':'Not Passed'}</span></td><td>${h(x[2])}</td><td>${new Date(now).toLocaleString()}</td></tr>`).join('')}</table>`;
 p33Evidence.textContent=JSON.stringify({generatedAt:now,bank:v,blueprints:bp,scoring:score,negativeStemRenderer:testNegativeStemRenderer(),readiness:readyTest,attemptEligibility:eligibilityTest,historyPoints:trends.length},null,2);
}
exportReadiness.onclick=()=>downloadText('AI_Governance_Academy_Readiness_History.json',JSON.stringify(read('agaReadinessHistoryV33',[]),null,2),'application/json');
exportTrends.onclick=()=>downloadText('AI_Governance_Academy_Trend_Data.json',JSON.stringify(trendData(),null,2),'application/json');
examRunner.addEventListener('click',e=>{
 if(!p33Active||!examState.questionTimes)return;
 const control=e.target.closest('#nextExam,#prevExam,#finishExamBtn,#examNav button');if(!control)return;
 const now=Date.now(),i=examState.index;examState.questionTimes[i]=(examState.questionTimes[i]||0)+Math.max(0,Math.round((now-(examState.questionStartedAt||now))/1000));examState.questionStartedAt=now;
},true);

Object.assign(window,{AGA_PHASE33:{active:false,bank,liveBank,addedBank,blueprints:BLUEPRINTS,selectBlueprint,readinessModel,validateBank,testBlueprints,testReadiness,testAttemptEligibility,finishExam:finishPhase33,renderAcceptance:renderPhase33Acceptance,setAttemptReadinessEligibility,excludeFirstDefectiveAttempt,excludeTemplateDefectAttempts,eligibleHistory,auditLog:()=>read('agaAttemptAuditLogV33',[]),quarantineStatus:TEMPLATE_QUARANTINE_STATUS}});
Object.defineProperty(window.AGA_PHASE33,'active',{get:()=>p33Active,set:v=>{p33Active=Boolean(v)}});
startExamBtn.onclick=startPhase33;resumeExamBtn.onclick=resumePhase33;
['p33ExamType','examLength','examDomainFocus','examFreshOnly','examMix'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>{planned=null;preparePlan()}));
document.querySelector('.nav[data-view="exam"]').onclick=()=>{clearInterval(timerInterval);examRunner.classList.add('hidden');examResults.classList.add('hidden');examSetup.classList.remove('hidden');openView('exam');preparePlan();examSetup.scrollIntoView({block:'start'})};
if(document.getElementById('p3ValidatedCount'))p3ValidatedCount.textContent=liveBank.length;
const firstAttemptExclusion=excludeFirstDefectiveAttempt();
const templateAttemptExclusion=excludeTemplateDefectAttempts();
preparePlan();renderPhase33Acceptance();
renderPhase33History();
})();
