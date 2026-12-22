(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.MI=factory()})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const QUALITY=Object.freeze({primary:1,research:0.9,company:0.65,media:0.45});
const WEIGHTS=Object.freeze({fit:30,impact:25,urgency:20,feasibility:25});
const STANCES=['support','counter','context'], REVIEWS=['reviewed','unreviewed'];
const KINDS=['Procurement','Demand signal','Competitive move'];
const DAY=86400000;
function fail(message){throw new Error(message)}
function str(v,name,min=1,max=500){if(typeof v!=='string'||v.trim().length<min||v.length>max)fail('Invalid '+name);return v.trim()}
function date(v,name){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)fail('Invalid '+name);return v}
function enumv(v,arr,name){if(!arr.includes(v))fail('Invalid '+name);return v}
function id(v,name){v=str(v,name,1,40);if(!/^[A-Za-z0-9_-]+$/.test(v))fail('Invalid '+name);return v}
function rating(v,name){if(!Number.isInteger(v)||v<1||v>5)fail('Invalid '+name+' (1-5)');return v}
function money(v){if(v===null)return null;if(!Number.isSafeInteger(v)||v<0||v>1e9)fail('Invalid indicative value');return v}
function url(v,mode){if(mode==='synthetic'){if(v!==null)fail('Synthetic evidence must not cite real URLs');return null}try{const u=new URL(v);if(u.protocol!=='https:'||u.username||u.password||u.hostname==='localhost'||v.length>1000)throw 0;return u.href}catch{fail('Source URL must be a valid HTTPS URL (no credentials)')}}
function unique(items,name){const seen=new Set();for(const x of items){if(seen.has(x.id))fail('Duplicate '+name+' ID '+x.id);seen.add(x.id)}return seen}
function validate(d){
 if(!d||d.schemaVersion!==1)fail('Unsupported schema version');const mode=enumv(d.mode,['synthetic','user-imported'],'mode'),asOf=date(d.asOf,'asOf');
 if(!Array.isArray(d.opportunities)||d.opportunities.length>500||!Array.isArray(d.evidence)||d.evidence.length>4000)fail('Dataset limits: 500 opportunities, 4,000 evidence records');
 const opportunities=d.opportunities.map(o=>{if(!o||typeof o!=='object')fail('Invalid opportunity');return {id:id(o.id,'opportunity ID'),market:str(o.market,'market',1,100),sector:str(o.sector,'sector',1,100),kind:enumv(o.kind,KINDS,'kind'),title:str(o.title,'title',1,200),thesis:str(o.thesis,'thesis',1,1000),deadline:o.deadline===null?null:date(o.deadline,'deadline'),value:money(o.value),fit:rating(o.fit,'fit'),impact:rating(o.impact,'impact'),feasibility:rating(o.feasibility,'feasibility'),action:str(o.action,'action',1,500)}});
 const ids=unique(opportunities,'opportunity');
 const evidence=d.evidence.map(e=>{if(!e||typeof e!=='object')fail('Invalid evidence');if(!ids.has(e.opportunityId))fail('Orphan evidence '+e.id);const published=date(e.published,'published');if(published>asOf)fail('Evidence published after as-of date: '+e.id);return {id:id(e.id,'evidence ID'),opportunityId:e.opportunityId,sourceType:enumv(e.sourceType,Object.keys(QUALITY),'source type'),group:str(e.group,'independent origin',1,120),publisher:str(e.publisher,'publisher',1,150),published,title:str(e.title,'source title',1,200),excerpt:str(e.excerpt,'source excerpt',1,1200),stance:enumv(e.stance,STANCES,'stance'),review:enumv(e.review,REVIEWS,'review'),url:url(e.url,mode)}});
 unique(evidence,'evidence');return {schemaVersion:1,mode,asOf,opportunities,evidence}
}
function days(a,b){return Math.round((Date.parse(a)-Date.parse(b))/DAY)}
function fresh(age){return age<=30?1:age<=90?0.6:age<=180?0.3:0}
function weight(e,asOf){return e.review==='reviewed'?QUALITY[e.sourceType]*fresh(days(asOf,e.published)):0}
function origin(g){return g.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase()}
function triangulate(records,asOf){
 const parents=new Map(),urls=new Map();
 function root(k){if(!parents.has(k))parents.set(k,k);let r=k;while(parents.get(r)!==r)r=parents.get(r);let n=k;while(parents.get(n)!==n){const next=parents.get(n);parents.set(n,r);n=next}return r}
 function union(a,b){const x=root(a),y=root(b);if(x!==y)parents.set(y,x)}
 // Reused exact source URL shares an origin even if the analyst used different labels.
 for(const e of records){const k=origin(e.group);root(k);if(e.url){const u=new URL(e.url);u.hash='';const key=u.href;if(urls.has(key))union(k,urls.get(key));else urls.set(key,k)}}
 const groups=new Map(),items=records.map(e=>({...e,age:days(asOf,e.published),weight:Math.round(weight(e,asOf)*1000)/1000}));
 for(const e of items){if(e.stance==='context'||e.weight<=0)continue;const key=root(origin(e.group));const g=groups.get(key)||{support:0,counter:0,supportId:null,counterId:null};
  if(e.weight>g[e.stance]){g[e.stance]=e.weight;g[e.stance+'Id']=e.id}groups.set(key,g)}
 const support=[...groups.values()].filter(x=>x.support>0),counter=[...groups.values()].filter(x=>x.counter>0);
 const s=support.reduce((a,g)=>a+g.support,0),c=counter.reduce((a,g)=>a+g.counter,0);
 // Transparent heuristic, not a calibrated probability or independent source verification.
 const confidence=Math.round(100*Math.max(0,Math.min(1,s/1.9)-0.35*Math.min(1,c/1)));
 const status=counter.length?(support.length?'Contested':'Counter-evidence only'):support.length>=2&&confidence>=60?'Corroborated':support.length?'Weak signal':'Unverified';
 const counted=new Set([...support.map(x=>x.supportId),...counter.map(x=>x.counterId)]);
 return {confidence,status,supportGroups:support.length,counterGroups:counter.length,supportWeight:+s.toFixed(3),counterWeight:+c.toFixed(3),items:items.map(e=>({...e,counted:counted.has(e.id)})),countedIds:[...counted].sort(),duplicateOrSecondary:items.filter(e=>e.weight>0&&e.stance!=='context'&&!counted.has(e.id)).length,stale:items.filter(e=>e.age>180).length,unreviewed:items.filter(e=>e.review==='unreviewed').length}
}
function normWeights(w){const k=Object.keys(WEIGHTS);if(!w||k.some(x=>!Number.isFinite(w[x])||w[x]<0||w[x]>100))fail('Invalid scoring weights');const total=k.reduce((a,x)=>a+w[x],0);if(total<=0)fail('Weights must sum to a positive value');return Object.fromEntries(k.map(x=>[x,w[x]/total]))}
function urgency(deadline,asOf){if(deadline===null)return {daysLeft:null,rating:2,expired:false};const d=days(deadline,asOf);return {daysLeft:d,rating:d<0?0:d<=14?5:d<=30?4:d<=60?3:2,expired:d<0}}
function rank(d,w=WEIGHTS){
 const normalized=normWeights(w);
 const by=new Map();for(const e of d.evidence){if(!by.has(e.opportunityId))by.set(e.opportunityId,[]);by.get(e.opportunityId).push(e)}
 return d.opportunities.map(o=>{const ev=triangulate(by.get(o.id)||[],d.asOf),u=urgency(o.deadline,d.asOf);
 const raw=100*(normalized.fit*o.fit+normalized.impact*o.impact+normalized.feasibility*o.feasibility+normalized.urgency*u.rating)/5;
 const score=u.expired?0:Math.round(raw*(0.55+0.45*ev.confidence/100));
 const recommendation=u.expired?'Expired':ev.counterGroups?'Resolve conflict':ev.status!=='Corroborated'?'Validate':score>=75?'Prioritise':'Monitor';
 return {...o,...u,evidence:ev,raw:+raw.toFixed(1),score,recommendation}
 }).sort((a,b)=>Number(a.expired)-Number(b.expired)||b.score-a.score||a.id.localeCompare(b.id))
}
function filter(rows,{market='',sector='',kind='',status='',q=''}={}){q=q.trim().toLowerCase();return rows.filter(r=>(!market||r.market===market)&&(!sector||r.sector===sector)&&(!kind||r.kind===kind)&&(!status||r.recommendation===status)&&(!q||[r.id,r.market,r.sector,r.title,r.thesis].some(x=>x.toLowerCase().includes(q))))}
function metrics(rows){const active=rows.filter(r=>!r.expired);return {active:active.length,priority:active.filter(r=>r.recommendation==='Prioritise').length,contested:active.filter(r=>r.evidence.counterGroups>0).length,expiring:active.filter(r=>r.daysLeft!==null&&r.daysLeft<=30).length,evidence:rows.reduce((a,r)=>a+r.evidence.items.length,0),sources:rows.reduce((a,r)=>a+r.evidence.countedIds.length,0),expired:rows.length-active.length}}
function marketSummary(rows){const buckets=new Map();for(const r of rows.filter(r=>!r.expired)){const b=buckets.get(r.market)||{market:r.market,count:0,priority:0,score:0,contested:0};b.count++;b.score+=r.score;b.priority+=Number(r.recommendation==='Prioritise');b.contested+=Number(r.evidence.counterGroups>0);buckets.set(r.market,b)}return [...buckets.values()].map(b=>({...b,average:Math.round(b.score/b.count)})).sort((a,b)=>b.priority-a.priority||b.average-a.average||a.market.localeCompare(b.market))}
function brief(rows,asOf,mode){const m=metrics(rows),top=rows.filter(r=>r.recommendation==='Prioritise').slice(0,3),issues=rows.filter(r=>['Validate','Resolve conflict'].includes(r.recommendation)).slice(0,4);return {asOf,mode,metrics:m,priorities:top.map(r=>({id:r.id,title:r.title,market:r.market,score:r.score,citations:r.evidence.countedIds,action:r.action})),review:issues.map(r=>({id:r.id,title:r.title,reason:r.evidence.status,citations:r.evidence.countedIds,action:r.action})),disclaimer:'Rule-based brief. Scores are analyst heuristics, not probabilities; source review and independence are user assertions.'}}
function csv(rows){const header=['id','market','sector','kind','title','deadline','indicative_value_eur','score','confidence','evidence_status','recommendation','support_groups','counter_groups','evidence_ids'];
 const quote=x=>{let s=String(x??'');if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 return [header,...rows.map(r=>[r.id,r.market,r.sector,r.kind,r.title,r.deadline,r.value,r.score,r.evidence.confidence,r.evidence.status,r.recommendation,r.evidence.supportGroups,r.evidence.counterGroups,r.evidence.countedIds.join(';')])].map(line=>line.map(quote).join(',')).join('\r\n')+'\r\n'}
return {QUALITY,WEIGHTS,KINDS,validate,days,fresh,triangulate,normWeights,urgency,rank,filter,metrics,marketSummary,brief,csv};
});
