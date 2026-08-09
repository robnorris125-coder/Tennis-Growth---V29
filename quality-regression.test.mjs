import assert from 'node:assert/strict';
import {generateBusinessIntelligence} from '../intelligence/intelligence-service.js';

const cases=[
 {name:'acquisition not first',data:{current:{enquiries:45,conversion:70,occupancy:75,progression:30,leavers:30,followup:20,coachUtilisation:80}},expect:'progress'},
 {name:'challenge recruitment',data:{current:{coachUtilisation:60,occupancy:65,progression:60,leavers:8,followup:70,conversion:60,enquiries:20},intentions:{hireCoach:true}},expect:'capacity'},
 {name:'transition leak',data:{current:{juniorEntry:100,juniorAdvanced:25,progression:35,leavers:15,followup:50,occupancy:70,conversion:60,enquiries:30,coachUtilisation:80}},expect:'progress'},
 {name:'insufficient data',data:{current:{enquiries:12}},expect:'low'}
];
for(const c of cases){const out=generateBusinessIntelligence(c.data);if(c.expect==='low')assert.equal(out.confidence,'low');else assert.ok(JSON.stringify(out).toLowerCase().includes(c.expect));}
console.log('Quality regression tests passed');
