import assert from 'node:assert/strict';
import {generateBusinessIntelligence} from '../intelligence/intelligence-service.js';
import {buildRoleAwareContext} from '../intelligence/context-builder.js';
import {buildDigitalTwin,findConstraints} from '../intelligence/digital-twin-service.js';
import {explainCoachRecruitmentDecision} from '../intelligence/role-decision-service.js';
import {peerBenchmark} from '../intelligence/benchmark-service.js';
import {detectStakeholderMisalignment} from '../intelligence/membership-service.js';
import {TEST_ORGANISATIONS} from './fixtures/test-organisations.js';

const uk=generateBusinessIntelligence(buildRoleAwareContext(TEST_ORGANISATIONS.ukClub));
assert.match(uk.topPriorities[0].area,/Progression|Retention/);
const au=generateBusinessIntelligence(buildRoleAwareContext(TEST_ORGANISATIONS.auCentre));
assert.match(au.nextBestAction.action,/capacity/i);
assert.match(au.nextBestAction.doNotDoYet,/coach|recruit/i);
const low=generateBusinessIntelligence(buildRoleAwareContext(TEST_ORGANISATIONS.insufficient));
assert.equal(low.confidence,'low');assert.ok(low.missingInformation.length>0&&low.missingInformation.length<=3);
const twin=buildDigitalTwin({organisation:{id:'p',type:'Coach-led club'},programmes:[{name:'Orange',players:12,capacity:16,feedsTo:'Green'},{name:'Green',players:8,capacity:8}]});
assert.equal(findConstraints(twin)[0].type,'receiving-programme-capacity');
for(const role of ['tennisCoach','headCoach','directorOfTennis','centreManager','chair']){const r=explainCoachRecruitmentDecision({...TEST_ORGANISATIONS.auCentre,user:{role,jurisdiction:'AU'}});assert.ok(r.consider.length>=3);assert.ok(r.whatWouldChange.length>=3);}
assert.equal(peerBenchmark().available,false);
assert.equal(detectStakeholderMisalignment([{userId:'a',roles:['chair'],priority:'membership growth'},{userId:'b',roles:['headCoach'],priority:'performance pathway'}]).detected,true);
console.log('Master scenario and defensibility tests passed');
