import assert from 'node:assert/strict';
import {generateBusinessIntelligence} from '../intelligence/intelligence-service.js';

const run=d=>generateBusinessIntelligence({organisation:{name:'Test'},...d});

let x=run({current:{enquiries:45,conversion:65,occupancy:78,progression:30,leavers:35,followup:20,coachUtilisation:82,coaches:5}});
assert.equal(x.topPriorities[0].area,'Player Progression');
assert.match(x.nextBestAction.action,/progress|players/i);

x=run({current:{enquiries:18,conversion:45,occupancy:55,progression:70,leavers:8,followup:80,coachUtilisation:58,coaches:4},intentions:{hireCoach:true}});
assert.match(x.nextBestAction.action,/capacity/i);
assert.match(x.nextBestAction.doNotDoYet,/coach/i);

x=run({current:{enquiries:40,conversion:60,occupancy:75,progression:38,leavers:14,followup:65,coachUtilisation:80,coaches:5,juniorEntry:90,juniorAdvanced:24}});
assert.ok(x.connectedInsights.some(i=>i.areas.includes('Junior Pathway')));

x=run({current:{enquiries:40,conversion:60,occupancy:69,progression:40,leavers:20,followup:55,coachUtilisation:80,coaches:5,retention:72},previous:{occupancy:61,progression:39,retention:72}});
assert.match(x.progressInsight.summary,/61% to 69%/);
assert.match(x.progressInsight.summary,/Retention remains/i);

x=run({current:{enquiries:20,conversion:null,occupancy:null,progression:null,leavers:null,followup:null,coachUtilisation:null,coaches:3}});
assert.equal(x.confidence,'low');
assert.ok(x.missingInformation.length>=1&&x.missingInformation.length<=3);

console.log('All 5 TennisGrowth intelligence acceptance scenarios passed.');
