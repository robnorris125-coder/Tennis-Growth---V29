import {generateBusinessIntelligence} from './intelligence/intelligence-service.js';
import {buildDecisionGraph,inferMaturity} from './intelligence/decision-graph-service.js';
import {buildDigitalTwin} from './intelligence/digital-twin-service.js';
import {saveDecisionRecord} from './intelligence/decision-memory-service.js';
import {createSmartStart} from './onboarding/smart-start-service.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(Math.max(0,n));
const val=id=>Number($('#'+id)?.value||0);
const views=$$('.view');
function showView(id){views.forEach(v=>v.classList.toggle('active',v.id===id));$$('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===id));window.scrollTo({top:0,behavior:'smooth'})}
$$('[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));$$('[data-go]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.go)));


function initSmartStart(){
 const modal=$('#smartStart');if(!modal) return;
 const done=localStorage.getItem('tg_smart_start_complete')==='yes';
 if(!done) modal.classList.remove('hidden');
 $('#smartSetup')?.addEventListener('click',()=>{$('#smartForm').classList.remove('hidden');$('#smartWow').classList.add('hidden')});
 $('#smartExplore')?.addEventListener('click',()=>{localStorage.setItem('tg_smart_start_mode','explore');modal.classList.add('hidden')});
 $('#smartCancel')?.addEventListener('click',()=>{localStorage.setItem('tg_smart_start_mode','explore');modal.classList.add('hidden')});
 $('#smartSave')?.addEventListener('click',()=>{
   const authority=($('#smartAuthority').value||'').split(',').map(x=>x.trim()).filter(Boolean);
   const responsibilities=($('#smartResponsibility').value||'').split(',').map(x=>x.trim()).filter(Boolean);
   const input={organisation:{type:$('#smartOrg').value,goal:$('#smartObjective').value},user:{role:$('#smartRole').value,responsibilities,authority:Object.fromEntries(authority.map(x=>[x,true])),jurisdiction:$('#smartJurisdiction').value},jurisdiction:$('#smartJurisdiction').value};
   const smart=createSmartStart(input);localStorage.setItem('tg_smart_context',JSON.stringify(input));
   const roleLabel=$('#smartRole').selectedOptions[0].textContent;const org=$('#smartOrg').value;const country=$('#smartJurisdiction').selectedOptions[0].textContent;
   $('#smartForm').classList.add('hidden');$('#smartWow').classList.remove('hidden');
   $('#smartWow').innerHTML=`<div class="eyebrow">First wow moment</div><h3>TennisGrowth now understands your starting position.</h3><div class="profile-grid"><div class="profile-chip"><small>Who you are</small><strong>${roleLabel}</strong></div><div class="profile-chip"><small>Your organisation</small><strong>${org}</strong></div><div class="profile-chip"><small>Location</small><strong>${country}</strong></div><div class="profile-chip"><small>Main objective</small><strong>${$('#smartObjective').value}</strong></div></div><p class="small">TennisGrowth will use this context to decide which questions matter, which issues sit within your authority, and how strong its recommendations can be.</p><div class="readiness"><span class="readiness-dot"></span><strong>Intelligence readiness: ${smart.readiness.state.replace('-',' ')}</strong></div><div class="cta"><button class="btn primary" id="enterTG">Enter TennisGrowth</button></div>`;
   $('#enterTG').addEventListener('click',()=>{localStorage.setItem('tg_smart_start_complete','yes');modal.classList.add('hidden')});
 });
}

let xstep=1;const steps=$$('.step');
function renderX(){steps.forEach(s=>s.classList.toggle('active',Number(s.dataset.step)===xstep));$('#stepLabel').textContent=`Step ${xstep} of 5`;$('#xrayProgress').style.width=`${xstep*20}%`;$('#xBack').disabled=xstep===1;$('#xNext').textContent=xstep===5?'Show diagnosis':'Continue'}
$('#xBack').onclick=()=>{if(xstep>1){xstep--;renderX()}};$('#xNext').onclick=()=>{if(xstep<5){xstep++;renderX()}else{calculate();showView('dashboardView')}};$('#recovery').oninput=e=>$('#recoveryLabel').textContent=e.target.value+'%';

let deterministic={};let intelligence=null;
const programmes=[
{name:'Red Ball Monday',coach:'Alex',players:8,capacity:8,price:12,cost:35,decision:'Protect'},
{name:'Green Ball Monday',coach:'Alex',players:3,capacity:8,price:13,cost:35,decision:'Repair'},
{name:'Adult Beginners',coach:'Sam',players:7,capacity:8,price:14,cost:35,decision:'Grow'},
{name:'Cardio Tennis',coach:'Rob',players:10,capacity:12,price:10,cost:35,decision:'Protect'},
{name:'Yellow Ball Saturday',coach:'Naomi',players:4,capacity:8,price:13,cost:35,decision:'Reposition'},
{name:'Rusty Rackets',coach:'Dan',players:9,capacity:10,price:12,cost:52,decision:'Grow'}];
const pathwayData=[['Taster',80],['Starter course',64],['Improver',25],['Regular play',18],['Membership',12],['Competition',7]];
const actions=[{week:'Week 1',text:'List recent completers and leavers. Identify who had no next step.',done:true},{week:'Week 2',text:'Create one named progression option and invitation message.',done:false},{week:'Week 3',text:'Assign ownership of follow-up and record every response.',done:false},{week:'Week 4',text:'Measure progression, replies and bookings before changing marketing spend.',done:false}];

function currentStructuredData(previous=null){
 const type=$('#businessType').value;
 const roleByType={'Club':'clubManager','Academy':'directorOfTennis','Coaching business':'coachBusinessOwner','Indoor centre':'centreManager','Private coach':'tennisCoach'};
 const smart=(()=>{try{return JSON.parse(localStorage.getItem('tg_smart_context')||'null')}catch{return null}})();
 const organisation={id:'local-org',type:smart?.organisation?.type||type,goal:smart?.organisation?.goal||$('#goal').value,courts:val('courts'),coaches:val('coaches'),players:val('players'),turnover:val('turnover')};
 organisation.maturity=inferMaturity({organisation});
 const user=smart?.user||{role:roleByType[type]||'coachBusinessOwner',responsibilities:[],authority:{},jurisdiction:'GB'};
 return {organisation,user,jurisdiction:smart?.jurisdiction||user.jurisdiction||'GB',current:{enquiries:val('enquiries'),conversion:val('conversion'),occupancy:val('occupancy'),progression:val('progression'),leavers:val('leavers'),followup:val('followup'),coachUtilisation:val('coachUtilisation'),coaches:val('coaches'),juniorEntry:pathwayData[0][1],juniorAdvanced:pathwayData[2][1]},programmes,previous,intentions:{hireCoach:$('#hireCoach').value==='yes'},deterministicResults:deterministic};
}
function saveAssessment(data,intel){
 const history=JSON.parse(localStorage.getItem('tg_assessments')||'[]');history.push({at:new Date().toISOString(),current:data.current,intelligence:intel});localStorage.setItem('tg_assessments',JSON.stringify(history.slice(-20)));localStorage.setItem('tg_intelligence_current',JSON.stringify(intel));
}
function getPrevious(){const h=JSON.parse(localStorage.getItem('tg_assessments')||'[]');return h.length?h[h.length-1].current:null}

function calculate(){
 const progression=val('progression'),followup=val('followup'),leavers=val('leavers'),pv=val('playerValue'),under=val('underfilled'),conv=val('conversion'),enq=val('enquiries'),comp=val('completers'),occ=val('occupancy');
 const recovery=val('recovery')/100,next=$('#nextStep').value,dep=$('#dependency').value,review=$('#review').value,del=$('#delegation').value,acc=$('#accountability').value;
 const base=comp*Math.max(0,65-progression)/100*pv + leavers*pv*Math.max(.2,1-followup/100) + under*pv*4.2;
 const low=base*Math.max(.2,recovery-.1),high=base*Math.min(.7,recovery+.1);
 const scores={'Demand':Math.min(100,conv+Math.min(25,enq/2)),'Player journey':Math.max(0,progression-(next==='none'?22:next==='informal'?10:0)),'Retention':Math.max(0,100-leavers-Math.max(0,45-followup)),'Capacity':Math.max(0,occ-under*5),'Leadership & systems':dep==='high'?28:dep==='medium'?58:82};
 if(review==='rarely')scores['Leadership & systems']-=12;if(review==='weekly')scores['Leadership & systems']+=8;if(del==='no')scores['Leadership & systems']-=12;if(acc==='none')scores['Leadership & systems']-=8;
 const ranked=Object.entries(scores).sort((a,b)=>a[1]-b[1]);const priority=ranked[0][0];
 let diagnosis='Your business is not short of players. It is losing too many between programmes.',decision='Fix progression before increasing marketing spend.',plan=[['Week 1','List recent completers and leavers. Identify who had no recorded next step.'],['Week 2','Create one named progression option and a simple invitation message.'],['Week 3','Assign ownership of follow-up and record every response.'],['Week 4','Measure progression and bookings before changing marketing spend.']];
 if(priority==='Capacity'){diagnosis='Your largest commercial issue is underused programme capacity.';decision='Repair or merge weak sessions before adding more activity.'}
 if(priority==='Leadership & systems'){diagnosis='The business is growing around one person rather than through a system.';decision='Reduce founder dependence before expanding further.'}
 if(priority==='Demand'){diagnosis='Demand is the weakest area, but the offer should be clarified before broad promotion.';decision='Clarify one priority offer before increasing marketing spend.'}
 deterministic={low,high,scores,priority,diagnosis,decision,plan,confidence:review==='rarely'?'Medium':'Medium–high'};
 const previous=getPrevious(), structured=currentStructuredData(previous);intelligence=generateBusinessIntelligence(structured);
 const decisionGraph=buildDecisionGraph(structured,intelligence);
 const digitalTwin=buildDigitalTwin(structured);
 intelligence.meta={...intelligence.meta,decisionGraphId:decisionGraph.graphId,digitalTwinVersion:digitalTwin.version,organisationMaturity:structured.organisation.maturity,userRole:structured.user.role,userAuthority:structured.user.authority};
 localStorage.setItem('tg_decision_graph',JSON.stringify(decisionGraph));
 localStorage.setItem('tg_digital_twin',JSON.stringify(digitalTwin));
 saveDecisionRecord({organisationId:structured.organisation.id,issue:intelligence.topPriorities[0]?.area||'Diagnosis',evidence:intelligence.topPriorities[0]?.evidence||[],recommendation:intelligence.nextBestAction.action,confidence:intelligence.confidence,alternativesConsidered:intelligence.connectedInsights.map(x=>x.insight).slice(0,3),decisionMaker:structured.user,baselineMetrics:structured.current,reviewDate:null,whatWouldChange:intelligence.whatWouldChangeRecommendation,status:'recommended'});
 saveAssessment(structured,intelligence);
 $('#dashRisk').textContent=`${money(low)}–${money(high)}`;$('#dashProgression').textContent=progression+'%';$('#dashOccupancy').textContent=occ+'%';
 renderMRI(scores);renderIntelligence();$('#reportMeta').textContent=`${$('#businessType').value} · ${val('courts')} courts · ${val('coaches')} coaches · ${val('players')} weekly players`;$('#reportDiagnosis').textContent=diagnosis;$('#reportPlan').innerHTML=plan.map(([w,a])=>`<div class="week"><strong>${w}</strong><p>${a}</p></div>`).join('');
}
function ragClass(s){return s<45?'red':s<70?'amber':'green'};function ragLabel(s){return s<45?'High risk':s<70?'Needs attention':'Healthy'}
function renderMRI(scores){$('#dashboardMRI').innerHTML=Object.entries(scores).map(([n,s])=>`<div class="mri-row"><strong>${n}</strong><div><div class="bar"><span style="width:${Math.max(4,s)}%;background:${s<45?'#a33f3f':s<70?'#a46b0b':'#267653'}"></span></div><button class="why-btn" data-why="${n}">Why is this ${ragLabel(s).toLowerCase()}?</button><div class="rag-explain hidden" id="why-${n.replace(/[^a-z0-9]/gi,'')}"></div></div><span class="pill ${ragClass(s)}">${ragLabel(s)}</span></div>`).join('');$$('[data-why]').forEach(b=>b.onclick=()=>showWhy(b.dataset.why,scores[b.dataset.why]))}
function showWhy(area,score){const id='#why-'+area.replace(/[^a-z0-9]/gi,''),box=$(id),c=currentStructuredData().current;let text=`This RAG status comes from the existing deterministic TennisGrowth score of ${Math.round(score)}.`;if(area==='Player journey')text+=` Progression is ${c.progression}% and the next-step process is ${$('#nextStep').value.replace('informal','informal / coach-dependent')}.`;if(area==='Retention')text+=` The X-Ray includes ${c.leavers} leavers and ${c.followup}% follow-up.`;if(area==='Capacity')text+=` Average occupancy is ${c.occupancy}% with ${val('underfilled')} programmes below 60% capacity.`;if(area==='Demand')text+=` Enquiries are ${c.enquiries} per month and conversion is ${c.conversion}%.`;box.textContent=text;box.classList.toggle('hidden')}

function priorityHTML(p){return `<div class="priority-row"><div><span class="pill ${p.priority==='critical'?'red':p.priority==='high'?'amber':'blue'}">${p.priority.toUpperCase()}</span></div><div><h3>${p.area}</h3><p>${p.reason}</p><div class="evidence">${(p.evidence||[]).map(e=>`<span>${e.type}: ${e.label} ${e.value}</span>`).join('')}</div></div></div>`}
function intelligencePanel(title='TennisGrowth Insight'){if(!intelligence)return'';const i=intelligence;return `<div class="card intelligence-card"><div class="dashboard-head"><div><div class="eyebrow">${title}</div><h2>${i.topPriorities[0]?.area||'Diagnosis needs more data'}</h2></div><span class="confidence ${i.confidence}">${i.confidence} confidence</span></div><div class="insight-grid"><div><h3>Why it matters</h3><p>${i.topPriorities[0]?.reason||i.summary}</p>${i.connectedInsights[0]?`<div class="callout"><strong>Connected issue</strong><p>${i.connectedInsights[0].insight}</p><p class="small muted">${i.connectedInsights[0].whyItMatters}</p></div>`:''}</div><div><div class="callout bluebox"><strong>Next best action</strong><p>${i.nextBestAction.action}</p><p class="small">${i.nextBestAction.reason}</p></div><div class="callout amberbox" style="margin-top:10px"><strong>Do not do yet</strong><p class="small">${i.nextBestAction.doNotDoYet||'Avoid a major change until the evidence is strong enough.'}</p></div></div></div>${i.missingInformation.length?`<div class="section"><h3>Information that would improve the diagnosis</h3><ul>${i.missingInformation.map(q=>`<li>${q}</li>`).join('')}</ul></div>`:''}<div class="section"><h3>What would change this recommendation?</h3><ul>${(i.whatWouldChangeRecommendation||[]).map(x=>`<li>${x}</li>`).join('')}</ul><p class="small muted"><strong>Review trigger:</strong> ${i.reviewTrigger||'Review when material new evidence is available.'}</p></div><div class="section"><h3>Challenge</h3><p>${i.challenge}</p></div><div class="mock-note">Current intelligence mode: local rule-based mock. No live AI provider is connected. Decision Graph and Digital Twin context are stored separately from source business data.</div></div>`}
function renderIntelligence(){
 $('#xrayInsight').innerHTML=intelligencePanel();
 const i=intelligence,change=i.progressInsight?.summary||'No previous assessment is available yet. This assessment becomes the baseline.';
 $('#todayIntelligence').innerHTML=`<div class="card intelligence-card"><div class="eyebrow">TennisGrowth Today</div><div class="today-list"><div class="today-item"><strong>TOP PRIORITY</strong><span>${i.topPriorities[0]?.area||'More data needed'}</span></div><div class="today-item"><strong>WHY IT MATTERS</strong><span>${i.topPriorities[0]?.reason||i.summary}</span></div><div class="today-item"><strong>WHAT CHANGED</strong><span>${change}</span></div><div class="today-item"><strong>NEXT BEST ACTION</strong><span>${i.nextBestAction.action}</span></div><div class="today-item"><strong>WATCH THIS</strong><span>${i.connectedInsights[0]?.whyItMatters||'Watch whether the next assessment changes the current priority.'}</span></div></div></div>`;
 $('#reportInsight').innerHTML=intelligencePanel('Connected TennisGrowth Insight');
}

function renderProgrammes(){let contrib=0,below=0,occ=0;$('#programmeRows').innerHTML=programmes.map(p=>{const o=Math.round(p.players/p.capacity*100),monthly=(p.players*p.price-p.cost)*4.33;contrib+=monthly;occ+=o;if(monthly<0)below++;const cls=p.decision==='Repair'||p.decision==='Reposition'?'amber':'green';return `<tr><td><strong>${p.name}</strong></td><td>${p.coach}</td><td>${p.players}</td><td>${p.capacity}</td><td>${o}%</td><td>${money(monthly)}</td><td><span class="pill ${cls}">${p.decision}</span></td></tr>`}).join('');$('#progCount').textContent=programmes.length;$('#progAvgOcc').textContent=Math.round(occ/programmes.length)+'%';$('#progBelow').textContent=below;$('#progContribution').textContent=money(contrib)}
$('#addProgramme').onclick=()=>{programmes.push({name:'New programme',coach:'TBC',players:4,capacity:8,price:12,cost:35,decision:'Test'});renderProgrammes()};
function renderPathway(){$('#pathway').innerHTML=pathwayData.map((x,i)=>`<div class="stage"><strong>${x[0]}</strong><div class="metric-value">${x[1]}</div><div class="small muted">${i?Math.round(x[1]/pathwayData[i-1][1]*100)+'% progressed':'Entered'}</div>${i<pathwayData.length-1?'<div class="muted">→</div>':''}</div>`).join('')}
function renderActions(){const done=actions.filter(a=>a.done).length,p=Math.round(done/actions.length*100);$('#actionProgress').style.width=p+'%';$('#actionProgressLabel').textContent=p+'% complete';$('#dashActions').textContent=`${done} of ${actions.length}`;$('#actionList').innerHTML=actions.map((a,i)=>`<div class="action"><input class="check" type="checkbox" data-action="${i}" ${a.done?'checked':''}><div><strong>${a.week}</strong><p>${a.text}</p></div><span class="pill ${a.done?'green':'amber'}">${a.done?'Complete':'Next'}</span></div>`).join('');$$('[data-action]').forEach(c=>c.onchange=e=>{actions[Number(e.target.dataset.action)].done=e.target.checked;renderActions()})}
$('#saveCheckin').onclick=()=>{const previous=getPrevious()||currentStructuredData().current;const contacted=val('wContacted'),leavers=val('wLeavers'),rate=leavers?Math.round(contacted/leavers*100):100;const cur={...currentStructuredData().current,enquiries:val('wEnquiries'),occupancy:val('wOccupancy'),followup:rate,leavers:val('wLeavers'),progression:Math.round((val('wProgressed')/Math.max(1,val('wBookings')))*100)};intelligence=generateBusinessIntelligence({organisation:currentStructuredData().organisation,current:cur,previous,intentions:{hireCoach:$('#hireCoach').value==='yes'},deterministicResults:deterministic});localStorage.setItem('tg_intelligence_current',JSON.stringify(intelligence));localStorage.setItem('tg_assessments',JSON.stringify([...(JSON.parse(localStorage.getItem('tg_assessments')||'[]')),{at:new Date().toISOString(),current:cur,intelligence}].slice(-20)));$('#checkinInsight').innerHTML=intelligencePanel('Weekly progress insight');renderIntelligence()};

renderProgrammes();renderPathway();renderActions();renderX();calculate();

initSmartStart();
