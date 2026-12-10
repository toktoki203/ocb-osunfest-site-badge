// Pure rule evaluation. This module never writes awards, balances or redemptions.
export const validPeriod = value => typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
export function verifiedAward(record, period) {
 return Boolean(record && ['achieved','upgraded'].includes(record.status) && record.verificationStatus==='verified' && !record.revokedAt && (!period || !record.recognitionPeriod || record.recognitionPeriod===period));
}
// Server integration must pass authorized results and an approved versioned rule.
// Missing evidence remains pending; it is never treated as a failed month.
export function evaluateRule(rule, results, period) {
 if(!validPeriod(period)||rule?.approvalStatus!=='APPROVED_ACTIVE'||!rule.version) return {status:'disabled',reason:'RULE_NOT_ACTIVE'};
 function visit(node, depth=0){
  if(!node||depth>32)return 'invalid';
  if(node.op==='MISSION'){
   if(typeof node.missionId!=='string'||!node.missionId)return 'invalid';
   const r=results?.[node.missionId];
   if(!r||r.reportingPeriod!==period||r.verificationStatus!=='verified'||r.revokedAt)return 'pending';
   return r.status==='complete'?'complete':r.status==='failed'?'incomplete':'pending';
  }
  if(!['AND','OR'].includes(node.op)||!Array.isArray(node.children)||!node.children.length)return 'invalid';
  const states=node.children.map(child=>visit(child,depth+1));
  if(states.includes('invalid'))return 'invalid';
  if(node.op==='AND')return states.includes('incomplete')?'incomplete':states.every(s=>s==='complete')?'complete':'pending';
  return states.includes('complete')?'complete':states.every(s=>s==='incomplete')?'incomplete':'pending';
 }
 const status=visit(rule.tree);
 return {status:status==='invalid'?'disabled':status,ruleVersion:rule.version,recognitionPeriod:period};
}
export function summarizeRecords(records) {
 return records.reduce((counts,r)=>{const state=verifiedAward(r)?'achieved':r?.status==='pending'?'pending':'remaining';counts[state]++;return counts;},{achieved:0,pending:0,remaining:0});
}
