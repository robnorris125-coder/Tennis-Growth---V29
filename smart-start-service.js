import {buildRoleAwareContext,intelligenceReadiness,missingProfileFields} from '../intelligence/context-builder.js';

export function createSmartStart(input={}){
  const context=buildRoleAwareContext(input);
  const readiness=intelligenceReadiness(context);
  const missing=missingProfileFields(context);
  return {
    title:'TennisGrowth Smart Start',
    options:[
      {id:'setup',title:'Set up TennisGrowth properly',recommended:true,duration:'Approximately 3 to 5 minutes'},
      {id:'explore',title:'Explore first',recommended:false,duration:'You can complete your profile later'}
    ],
    readiness,
    missing,
    firstWow:{heading:'TennisGrowth now understands your starting position.',summary:{role:context.primaryUser.role,organisation:context.organisation.type,responsibilities:context.primaryUser.responsibilities||[],objective:context.organisation.goal||context.objective||'Not yet set'},next:'Review one useful insight as soon as enough context is available.'}
  };
}

export const featureEducation={
  xray:{title:'Commercial X-Ray',what:'Measures your current commercial position.',why:'TennisGrowth Intelligence then looks across the results to identify what may be causing the problem and what deserves attention first.',when:'Use when you want a structured commercial diagnosis.'},
  checkin:{title:'Weekly Check-In',what:'Captures what changed since the previous period.',why:'Regular check-ins help TennisGrowth assess whether previous actions appear to be working.',when:'Use weekly or at the agreed review point.'},
  adviser:{title:'Ask TennisGrowth',what:'Answers questions using your TennisGrowth context.',why:'It should use your role, authority, organisation data and previous decisions rather than generic advice.',when:'Use when you need a decision explained or challenged.'},
  connected:{title:'Connected Insights',what:'Connects issues across the organisation.',why:'Problems in one area are often caused or constrained somewhere else.',when:'Use when a symptom does not have an obvious cause.'},
  memory:{title:'Decision Memory',what:'Remembers important recommendations and what happened afterwards.',why:'Future advice should reflect previous decisions rather than repeat them blindly.',when:'Use when circumstances or assumptions have changed.'}
};
