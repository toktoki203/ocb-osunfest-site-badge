import {createDemoProfile,demoPeriod} from './model.mjs';
export const visualDemoEnabled=['localhost','127.0.0.1','terminal.local'].includes(globalThis.location?.hostname);
export function visualFixtures(badges){
 return ['FULL','PARTIAL','LOCKED','PENDING'].map(variant=>{
  const profile={...createDemoProfile('PLUS',variant==='FULL'),name:'DEMO '+variant,unit:'Kiểm thử độc lập',demo:true,visualDemo:true,earned:[],maintenance:{}};
  const earned={status:'achieved',verificationStatus:'verified',earnedAt:'2026-11-01',recognitionPeriod:demoPeriod};
  if(variant==='FULL'){
   for(const badge of badges){
    if(!badge.packages.includes('PLUS'))continue;
    const key=badge.cadence==='monthly'?badge.id+'@'+demoPeriod:badge.id;
    if(badge.family!=='D'||badge.month===11)profile.records[key]={...earned};
   }
   for(const id of ['silver','gold','diamond'])profile.maintenance[id]={...earned};
   for(const id of ['M11_BEE','M11_SPEND','M11_MASTER'])profile.records[id]={...earned,tiers:structuredClone(profile.maintenance)};
  }
  if(variant==='PARTIAL')for(const id of ['PIECE_CASA','PIECE_OMNI'])profile.records[id]={...earned};
  if(variant==='PENDING')for(const id of ['PIECE_CASA','PIECE_OMNI'])profile.records[id]={status:'pending'};
  return ['OSF-PLUS-'+variant+'-1111',profile];
 });
}
