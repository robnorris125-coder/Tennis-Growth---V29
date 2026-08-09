export const ROLE_TAXONOMY = [
  ['tennisCoach','Tennis Coach'],['assistantCoach','Assistant Coach'],['seniorCoach','Senior Coach'],['developmentCoach','Development Coach'],['performanceCoach','Performance Coach'],['headCoach','Head Coach'],['directorOfTennis','Director of Tennis'],['coachBusinessOwner','Coach / Business Owner'],['academyOwner','Academy Owner'],['centreManager','Centre Manager'],['venueManager','Venue Manager'],['clubManager','Club Manager'],['generalManager','General Manager'],['multiSiteOperator','Multi-Site Operator'],['chair','Chair / President'],['committeeMember','Committee Member'],['treasurer','Treasurer'],['secretary','Secretary'],['membershipLead','Membership Lead'],['clubDevelopmentLead','Club Development Lead'],['juniorCoordinator','Junior Coordinator'],['competitionLead','Competition Lead'],['safeguardingLead','Welfare / Safeguarding Lead'],['regionalOrganisation','Regional / State / County Organisation'],['nationalOrganisation','National Organisation'],['governingBody','Governing Body']
].map(([id,name])=>({id,name}));

export const ORGANISATION_TYPES = [
  'Independent coach','Coaching business','Volunteer/member-run club','Coach-led club','Hybrid club/operator model','Commercial tennis centre','Private members club','Council/community venue','Leisure/health club','Tennis academy','School/university','Multi-site coaching company','Multi-site operator','Regional/state/county organisation','National organisation/governing body'
].map((name,i)=>({id:`org-${i+1}`,name}));

export const MATURITY_STAGES = ['early-stage','stabilising','established','systemising','growth','scaling','multi-site-complex'];

export const ISSUE_TAXONOMY = [
  'Participation','Acquisition','Enquiries','Conversion','Retention','Player progression','Player pathway','Membership','Coach recruitment','Coach retention','Coach utilisation','Coach performance','Coach development','Programme quality','Programme capacity','Court utilisation','Pricing','Revenue','Profitability','Programme mix','Private coaching','Camps','Schools','Competition','Events','Facilities','Maintenance','Capital investment','Funding/grants','Marketing','Customer experience','Volunteers','Governance','Safeguarding','Leadership','Strategy','Succession','Stakeholder alignment','Committee/coach relationship','Founder dependency','Technology','Data','Multi-site consistency','Performance pathway','Community engagement','Customer lifetime value','Operational capacity'
].map((name,i)=>({id:`issue-${i+1}`,name}));

export const JURISDICTIONS = [
  {id:'GB',name:'United Kingdom',terminology:{centreManager:'Centre Manager',organisation:'organisation',programme:'programme'}},
  {id:'AU',name:'Australia',terminology:{centreManager:'Centre Manager',organisation:'organisation',programme:'program'}},
  {id:'INTL',name:'International / Other',terminology:{centreManager:'Venue / Centre Manager',organisation:'organisation',programme:'programme'}}
];

export const AUTHORITY_AREAS = ['financial','people','programme','facility','strategic','marketing','membership','governance','safeguarding'];

export function terminologyFor(jurisdiction='INTL', key){
  return JURISDICTIONS.find(j=>j.id===jurisdiction)?.terminology?.[key] || key;
}
