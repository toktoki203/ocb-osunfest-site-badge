import test from 'node:test';
import assert from 'node:assert/strict';
import {visualFixtures,visualDemoEnabled} from './dist/visual-demo.mjs';
import {badges} from './dist/catalog.mjs';
import {getRecord,demoPeriod} from './dist/model.mjs';
test('visual fixtures never activate without an allowed local hostname',()=>assert.equal(visualDemoEnabled,false));
test('FULL preview preserves release locks and verifies five pieces',()=>{
 const p=new Map(visualFixtures(badges)).get('OSF-PLUS-FULL-1111');
 const medals=badges.filter(b=>b.family==='D');
 assert.equal(medals.length,12);
 for(const b of medals)assert.equal(getRecord(b,p,demoPeriod).status,b.month===11?'achieved':'locked');
 for(const id of ['CASA','OMNI','DEBIT','CREDIT','SAVINGS'])assert.equal(p.records['PIECE_'+id].verificationStatus,'verified');
 assert.equal(Object.keys(p.maintenance).length,3);
});
