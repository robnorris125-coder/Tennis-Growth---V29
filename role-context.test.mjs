import assert from 'node:assert/strict';
import {generateBusinessIntelligence} from '../intelligence/intelligence-service.js';
import {buildRoleAwareContext} from '../intelligence/context-builder.js';
const q={organisation:{type:'Commercial tennis centre',coaches:5,courts:6,goal:'Assess recruitment'},current:{enquiries:20,conversion:55,occupancy:61,progression:65,leavers:8,followup:70,coachUtilisation:58,coaches:5},intentions:{hireCoach:true}};
for(const role of ['tennisCoach','headCoach','directorOfTennis','centreManager','chair']){
 const ctx=buildRoleAwareContext({...q,user:{role,responsibilities:[],authority:{}}});const out=generateBusinessIntelligence(ctx);assert.match(out.nextBestAction.action,/capacity/i);
}
console.log('Role-context regression tests passed');
