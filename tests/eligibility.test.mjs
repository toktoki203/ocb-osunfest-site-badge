import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateRule,verifiedAward,validPeriod,summarizeRecords} from '../dist/eligibility.mjs';
import {getRecord,createDemoProfile,safeTier} from '../dist/model.mjs';
import {badges} from '../dist/catalog.mjs';
const leaf=id=>({op:'MISSION',missionId:id});
const rule=op=>({approvalStatus:'APPROVED_ACTIVE',version:'test-v1',tree:{op,children:[leaf('debit'),leaf('credit')]}});
const complete={status:'complete',verificationStatus:'verified',reportingPeriod:'2026-11'};
const earned={status:'achieved',verificationStatus:'verified'};
test('AND requires all verified same-period mission results',()=>{
 assert.equal(evaluateRule(rule('AND'),{debit:complete},'2026-11').status,'pending');
 assert.equal(evaluateRule(rule('AND'),{debit:complete,credit:complete},'2026-11').status,'complete');
 assert.equal(evaluateRule(rule('AND'),{debit:complete,credit:complete},'2026-12').status,'pending');
});
test('OR supports one approved alternative; missing is distinct from failed',()=>{
 assert.equal(evaluateRule(rule('OR'),{debit:complete},'2026-11').status,'complete');
 const failed={...complete,status:'failed'};
 assert.equal(evaluateRule(rule('OR'),{debit:failed},'2026-11').status,'pending');
 assert.equal(evaluateRule(rule('OR'),{debit:failed,credit:failed},'2026-11').status,'incomplete');
});
test('unapproved, empty, invalid and versionless rules fail closed',()=>{
 for(const r of [{...rule('AND'),approvalStatus:'PENDING_APPROVAL'},{...rule('AND'),version:null},{...rule('AND'),tree:{op:'AND',children:[]}},{...rule('AND'),tree:{op:'OTHER'}}])assert.equal(evaluateRule(r,{},'2026-11').status,'disabled');
 assert.equal(validPeriod('2026-13'),false);
});
test('revoked and mismatched period awards never count',()=>{
 assert.equal(verifiedAward({...earned,revokedAt:'2026-11-05'}),false);
 assert.equal(verifiedAward({...earned,recognitionPeriod:'2026-10'},'2026-11'),false);
 assert.deepEqual(summarizeRecords([earned,{status:'pending'},{...earned,verificationStatus:'unverified'}]),{achieved:1,pending:1,remaining:1});
});
test('medal blocks revoked or mismatched mini evidence; preserves raw history',()=>{
 const p=createDemoProfile('PLUS',true),b=badges.find(b=>b.id==='MEDAL_11');
 p.records['MEDAL_11@2026-11']={...earned};
 p.records['MINI_CASA@2026-11'].recognitionPeriod='2026-10';
 assert.equal(getRecord(b,p,'2026-11').status,'pending');
 assert.equal(p.records['MEDAL_11@2026-11'].status,'achieved');
 p.records['MINI_CASA@2026-11']={...earned,revokedAt:'2026-11-05'};
 assert.equal(getRecord(b,p,'2026-11').status,'pending');
});
test('invalid input, unsupported status and revoked award have safe states',()=>{
 const b=badges.find(b=>b.id==='PIECE_CASA');
 assert.equal(getRecord(b,{package:'PLUS'},'2026-11').status,'not_evaluated');
 assert.equal(getRecord(b,{},'2026-11').status,'not_applicable');
 assert.equal(getRecord(b,{package:'PLUS',records:{PIECE_CASA:{status:'new_unknown'}}},'2026-11').status,'not_evaluated');
 assert.equal(getRecord(b,{package:'PLUS',records:{PIECE_CASA:{...earned,revokedAt:'today'}}},'2026-11').status,'revoked');
});
test('revoked higher tier falls back to independently verified lower tier',()=>{
 const b={supportsTiers:true,tierConfig:[{id:'silver',enabled:true},{id:'diamond',enabled:true}]};
 assert.equal(safeTier(b,{...earned,tiers:{silver:earned,diamond:{...earned,revokedAt:'today'}}}),'silver');
});
