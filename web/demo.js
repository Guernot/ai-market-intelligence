/* Original fictional case study. No actual call for tenders, company, or market claim. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.MIDemo=factory()})(typeof globalThis!=='undefined'?globalThis:this,()=>{
const make=(id,market,sector,kind,title,thesis,deadline,value,fit,impact,feasibility,action)=>({id,market,sector,kind,title,thesis,deadline,value,fit,impact,feasibility,action});
const opportunities=[
make('O01','Côte d’Ivoire','Analytics & RevOps','Procurement','Commercial forecasting transformation','A regional distributor could need standardised forecast governance and KPI reporting.','2027-01-19',180000,5,5,4,'Confirm procurement route, forecast scope and decision owner.'),
make('O02','Senegal','Digital transformation','Procurement','Performance monitoring framework','A simulated programme could commission a cross-country performance dashboard.','2027-01-07',125000,5,4,4,'Request the formal terms of reference and eligibility criteria.'),
make('O03','Benin','Analytics & RevOps','Demand signal','SME revenue operations enablement','A proposed SME support initiative could generate demand for sales planning workshops.',null,85000,5,4,3,'Interview programme managers and test willingness to pay.'),
make('O04','France','Privacy & RegTech','Competitive move','Privacy audit tooling gap','A fictional mid-market competitor has shifted toward consent workflow services.',null,95000,4,4,4,'Compare product depth and validate buyer pain independently.'),
make('O05','Kenya','Digital transformation','Procurement','Data integration advisory','A fictional logistics network could commission data integration and process redesign.','2027-02-10',230000,4,5,3,'Verify procurement timetable and local delivery partner needs.'),
make('O06','Ghana','Analytics & RevOps','Demand signal','Distributor pipeline analytics','A hypothetical distributor association has expressed interest in CRM reporting.',null,70000,5,3,4,'Validate budget and identify three independent buyer interviews.'),
make('O07','Germany','Privacy & RegTech','Competitive move','Compliance workflow consolidation','Two simulated vendors are bundling privacy controls with enterprise workflows.',null,145000,3,4,3,'Assess differentiation and test customer switching costs.'),
make('O08','Rwanda','Digital transformation','Procurement','Digital service performance design','A fictional public services project could seek performance monitoring.','2026-12-17',110000,4,4,3,'Check if a new notice has been published; do not assume extension.'),
make('O09','Côte d’Ivoire','Market research','Demand signal','Retail intelligence subscription','A hypothetical retail association could explore recurring market monitoring.',null,105000,4,4,4,'Seek independent evidence of recurring research budget.'),
make('O10','Senegal','Privacy & RegTech','Demand signal','Technical privacy audit pilot','A simulated industry group has raised interest in website privacy evidence.',null,60000,4,3,4,'Test pilot scope and confirm a buyer with budget.'),
make('O11','Benin','Digital transformation','Procurement','Business process diagnostic','A fictional programme design mentions business process improvement services.','2027-03-05',150000,5,4,3,'Find a direct notice and confirm scope before bidding.'),
make('O12','France','Analytics & RevOps','Procurement','Sales operations reporting pilot','A fictional scale-up is considering commercial reporting automation.','2027-01-30',90000,5,4,5,'Validate budget and procurement owner with the buyer.'),
make('O13','Kenya','Market research','Demand signal','Cross-border market analytics','A simulated advisory network has proposed a multi-market research offering.',null,160000,3,4,3,'Compare independent demand evidence and delivery capacity.'),
make('O14','Ghana','Privacy & RegTech','Competitive move','Consent management partnership','A fictional competitor announced a reseller partnership in the scenario.',null,50000,3,3,4,'Monitor verified partner activity and avoid unsupported market-share claims.')
];
const evidence=[];
function add(opp,type,group,stance,date,title,excerpt,quality='reviewed'){
 const id='E'+String(evidence.length+1).padStart(3,'0');
 evidence.push({id,opportunityId:opp,sourceType:type,group,publisher:'Fictional source · '+group,published:date,title,excerpt,stance,review:quality,url:null});
}
add('O01','primary','Aster distributor','support','2026-12-12','Draft project scope','Scenario: draft specification requests forecast cadence, data validation and reporting.');
add('O01','research','West Coast research panel','support','2026-12-05','Independent buyer survey','Scenario: surveyed buyers identify inconsistent pipeline reporting as a priority.');
add('O01','media','Aster distributor','support','2026-12-14','Republished draft scope','Scenario: newsletter repeats the distributor announcement; same origin.');
add('O01','company','Delivery partner','context','2026-12-10','Local partner note','Scenario: a delivery partner estimates the need for bilingual training.');
add('O02','primary','Kora programme office','support','2026-12-15','Indicative procurement notice','Scenario: notice lists design of programme KPIs and a dashboard as proposed deliverables.');
add('O02','research','Sahel evaluation lab','support','2026-12-08','Evaluation gap review','Scenario: independent review describes fragmented project measurement.');
add('O02','media','Kora programme office','support','2026-12-16','Notice reprint','Scenario: copied notice, not separate corroboration.');
add('O03','company','SME network','support','2026-11-20','Network feedback','Scenario: member feedback proposes forecast training for small businesses.');
add('O03','research','Enterprise observatory','support','2026-12-03','Workshop needs assessment','Scenario: research records demand for pipeline planning workshops.');
add('O03','primary','Programme finance office','counter','2026-12-11','Budget clarification','Scenario: funding approval remains pending; commercial demand is not established.');
add('O04','company','Lumen privacy vendor','support','2026-12-10','Product announcement','Scenario: vendor describes a shift toward consent-management workflows.');
add('O04','research','Digital buyers panel','support','2026-12-04','Buyer interviews','Scenario: interviews suggest technical evidence gaps in selected tools.');
add('O04','media','Lumen privacy vendor','support','2026-12-12','Syndicated announcement','Scenario: repeats vendor statement and shares its evidence origin.');
add('O05','primary','Meridian logistics','support','2026-12-03','Request for information','Scenario: requests data integration, mapping and process documentation.');
add('O05','research','Mobility systems lab','support','2026-11-26','Independent systems study','Scenario: documents integration gaps in a sample of operators.');
add('O05','company','Potential delivery partner','context','2026-12-06','Staffing note','Scenario: partner indicates integration skills may be capacity constrained.');
add('O06','company','Distributor association','support','2026-12-01','Member discussion','Scenario: members discuss CRM adoption and pipeline hygiene.');
add('O06','media','Distributor association','support','2026-12-04','Discussion repost','Scenario: repeats association feedback without independent collection.');
add('O06','research','Field survey team','support','2026-05-23','Legacy survey','Scenario: old questionnaire suggests interest; outside the freshness window.');
add('O07','company','Northstar workflow vendor','support','2026-12-05','Product direction','Scenario: bundled privacy and workflow offer described by the vendor.');
add('O07','company','Alpine process vendor','support','2026-11-25','Product release note','Scenario: another fictional vendor reports a comparable workflow expansion.');
add('O07','research','Independent buyer panel','counter','2026-12-14','Adoption interviews','Scenario: buyers report limited interest in switching for the proposed functionality.');
add('O08','primary','Mosaic project office','support','2026-12-01','Consulting request','Scenario: notice contains performance design deliverables.');
add('O08','research','Service measurement lab','support','2026-12-02','Service measurement study','Scenario: identifies monitoring challenges independently.');
add('O09','company','Retail network','support','2026-12-15','Member consultation','Scenario: association discusses a recurring research subscription.');
add('O09','media','Retail network','support','2026-12-17','Newsletter reprint','Scenario: repeats the consultation, not independent evidence.');
add('O09','research','Retail research team','context','2026-12-03','Sector research','Scenario: sector analysis describes general measurement challenges; no buyer intent.');
add('O10','company','Digital trade group','support','2026-11-28','Interest statement','Scenario: group discusses technical privacy audit workshops.');
add('O10','research','Web measurement lab','support','2026-12-12','Pilot interview summary','Scenario: independent interviews identify interest in validating consent behaviour.');
add('O10','company','Potential pilot buyer','context','2026-12-15','Budget discussion','Scenario: buyer has not established a budget.');
add('O11','media','Programme bulletin','support','2026-12-16','Programme rumour','Scenario: newsletter speculates about a process diagnostic.','unreviewed');
add('O11','company','Advisor network','support','2026-12-14','Partner speculation','Scenario: a partner repeats expectations but has not verified the notice.','unreviewed');
add('O12','primary','Orion scale-up','support','2026-12-14','Pilot scope note','Scenario: draft buyer brief requests automated sales activity and bookings reporting.');
add('O12','research','Independent sales panel','support','2026-12-09','Sales reporting study','Scenario: research confirms reporting friction among a sample of scale-ups.');
add('O12','company','Integration specialist','context','2026-12-13','Implementation note','Scenario: a specialist identifies a likely CRM mapping requirement.');
add('O13','company','Trade advisory network','support','2026-12-13','Concept note','Scenario: proposes cross-border market research services.');
add('O13','research','Regional research consortium','support','2026-09-02','Market interviews','Scenario: historical interviews indicate research interest but no current contract.');
add('O13','research','Independent buyer study','counter','2026-12-06','Budget check','Scenario: surveyed buyers report lower budget availability than assumed.');
add('O14','company','Cedar compliance vendor','support','2026-12-01','Partner announcement','Scenario: vendor announces a hypothetical reseller agreement.');
add('O14','media','Cedar compliance vendor','support','2026-12-04','Reposted release','Scenario: duplicate of the original vendor announcement.');
add('O14','research','Industry watcher','context','2026-11-27','Sector overview','Scenario: provides context but does not corroborate this partnership.');
const directory=[
{ name:'World Bank – Indicator API',kind:'Macro indicators',url:'https://datahelpdesk.worldbank.org/knowledgebase/articles/898599-indicator-api-queries',description:'Documentation for country and indicator data. Record units, reference years and revisions.'},
{ name:'African Development Bank',kind:'Project procurement',url:'https://www.afdb.org/en/documents/project-related-procurement/Procurement-notices',description:'Project-related procurement and consultancy notices. Verify the original notice, deadline and eligibility.'},
{ name:'United Nations Global Marketplace',kind:'UN procurement',url:'https://www.ungm.org/Public/Notice',description:'Public procurement notices. Review buyer documents and distinguish active from expired entries.'},
{ name:'Tenders Electronic Daily',kind:'EU procurement',url:'https://ted.europa.eu/en/about-ted',description:'EU public procurement portal. Trace updates and award notices to underlying documents.'}
];
return {dataset:{schemaVersion:1,mode:'synthetic',asOf:'2026-12-22',opportunities,evidence},directory};
});
