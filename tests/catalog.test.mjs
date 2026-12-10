import {test} from 'node:test';import assert from 'node:assert/strict';
import {badges} from '../dist/catalog.mjs';
import {createDemoProfile,getRecord,visibleBadges,shareAllowed,safeProgress,safeTier,demoPeriod} from '../dist/model.mjs';
const get=id=>badges.find(b=>b.id===id);
test('48 unique core badges, 5/2/4/12/25 families and draft rules',()=>{assert.equal(badges.length,48);assert.equal(new Set(badges.map(b=>b.id)).size,48);assert.deepEqual(['A','B','C','D','E'].map(f=>badges.filter(b=>b.family===f).length),[5,2,4,12,25]);assert.ok(badges.every(b=>b.approvalStatus==='pending_approval'));});
test('START 0/3 and 3/3; PLUS 0/4 and 4/4',()=>{for(const pkg of ['START','PLUS'])for(const complete of [false,true]){const p=createDemoProfile(pkg,complete),list=visibleBadges(badges,p,'C');assert.equal(list.length,pkg==='START'?3:4);assert.equal(list.filter(b=>getRecord(b,p,demoPeriod).status==='achieved').length,complete?list.length:0);assert.equal(visibleBadges(badges,p,'D').length,pkg==='START'?0:12);}});
test('Month changes never carry C award; inactive medals stay locked',()=>{const p=createDemoProfile('PLUS',true);assert.equal(getRecord(get('MINI_CASA'),p,'2026-10').status,'not_evaluated');assert.equal(getRecord(get('MEDAL_12'),p,demoPeriod).status,'locked');assert.equal(getRecord(get('MEDAL_10'),p,demoPeriod).status,'locked');assert.equal(getRecord(get('MEDAL_11'),p,demoPeriod).status,'locked');});
test('D requires verified registry award AND 4 matching verified minis; never START',()=>{const p=createDemoProfile('PLUS',true),m=get('MEDAL_11');p.records['MEDAL_11@2026-11']={status:'achieved',verificationStatus:'verified'};assert.equal(getRecord(m,p,demoPeriod).status,'achieved');p.records['MINI_CARD@2026-11'].verificationStatus='unverified';assert.equal(getRecord(m,p,demoPeriod).status,'pending');p.package='START';assert.equal(getRecord(m,p,demoPeriod).status,'not_applicable');});
test('Pending, expired, unknown and locked cannot share; missing artwork cannot share',()=>{for(const status of ['pending','expired','not_evaluated','locked'])assert.equal(shareAllowed(get('MINI_CASA'),{status,verificationStatus:'verified'}),false);assert.equal(shareAllowed({...get('BUNDLE_START'),art:null},{status:'achieved',verificationStatus:'verified'}),false);assert.equal(shareAllowed(get('MINI_CASA'),{status:'achieved',verificationStatus:'verified'}),true);});
test('Progress and tiers require approval; diamond blocked by catalog',()=>{assert.equal(safeProgress({progress:60}),null);assert.equal(safeProgress({progress:60,progressApproved:true,verificationStatus:'verified'}),60);assert.equal(safeProgress({progress:101,progressApproved:true,verificationStatus:'verified'}),null);assert.equal(safeTier(get('CH_01'),{tier:'diamond',tierApproved:true}),null);assert.equal(safeTier(get('CH_01'),{tier:'gold',tierApproved:true}),null);});
test('Once-only records do not reset; missing records are not failures',()=>{const p=createDemoProfile('START');p.records.PIECE_CASA={status:'pending'};assert.equal(getRecord(get('PIECE_CASA'),p,'2026-01').status,'pending');delete p.records.PIECE_CASA;assert.equal(getRecord(get('PIECE_CASA'),p,demoPeriod).status,'not_evaluated');});

test('Special tier requires approved configuration and verified individual award',()=>{
 const badge={supportsTiers:true,tierConfig:[{id:'silver',enabled:true},{id:'gold',enabled:true},{id:'diamond',enabled:false}]};
 const record={status:'achieved',verificationStatus:'verified',tiers:{silver:{status:'achieved',verificationStatus:'verified'},gold:{status:'pending',verificationStatus:'verified'},diamond:{status:'achieved',verificationStatus:'verified'}}};
 assert.equal(safeTier(badge,record),'silver');
 record.tiers.gold.status='achieved';assert.equal(safeTier(badge,record),'gold');
 assert.equal(record.tiers.silver.status,'achieved');
 record.verificationStatus='pending';assert.equal(safeTier(badge,record),null);
});
