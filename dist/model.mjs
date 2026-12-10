import {validPeriod,verifiedAward} from './eligibility.mjs';
export const demoPeriod='2026-11'; // Explicit preview period, not an approved programme year.
export const statusLabels={achieved:'Đã đạt',upgraded:'Đã nâng cấp',locked:'Chưa mở khóa',in_progress:'Đang thực hiện',pending:'Chờ đối soát',expired:'Hết kỳ chưa đạt',not_applicable:'Không áp dụng',not_evaluated:'Chưa đánh giá',revoked:'Đã thu hồi',period_closed:'Kỳ đã kết thúc'};
export const tierLabels={bronze:'Đồng',silver:'Bạc',gold:'Vàng',diamond:'Kim cương'};
export const isEarned=status=>status==='achieved'||status==='upgraded';
export function getRecord(badge,profile,period){
 if(!validPeriod(period))return {status:'not_evaluated',reason:'Kỳ đối soát không hợp lệ.'};
 if(!profile||!['START','PLUS'].includes(profile.package))return {status:'not_applicable'};
 if(badge.family==='D'&&badge.artworkStatus==='locked')return {status:'locked',reason:'Huy hiệu tháng này chưa được mở trong chương trình.'};
 if(!badge.packages.includes(profile.package))return {status:'not_applicable'};
 const key=badge.cadence==='monthly'?`${badge.id}@${badge.family==='D'?period.slice(0,4)+'-'+String(badge.month).padStart(2,'0'):period}`:badge.id;
 const record=profile.records?.[key];
 if(!record)return {status:'not_evaluated'}; // Missing data is never failure or an award.
 if(record.revokedAt||record.status==='revoked')return {status:'revoked',reason:'Thành tích đã được thu hồi sau đối soát.'};
 if(!Object.hasOwn(statusLabels,record.status))return {status:'not_evaluated',reason:'Trạng thái chưa được hỗ trợ.'};
 const recognitionPeriod=badge.cadence==='monthly'?key.split('@')[1]:null;
 if(recognitionPeriod&&record.recognitionPeriod&&record.recognitionPeriod!==recognitionPeriod)return {status:'pending',reason:'Kỳ ghi nhận chưa khớp kỳ đối soát.'};
 if(isEarned(record.status)&&!verifiedAward(record,recognitionPeriod))return {status:'pending',reason:'Thành tích đang chờ xác minh.'};
 if(badge.family==='D'&&isEarned(record.status)){
  const matchingPeriod=key.split('@')[1];
  const complete=badge.dependencies.every(id=>{
   const dependency=profile.records[id+'@'+matchingPeriod];
   return verifiedAward(dependency,matchingPeriod);
  });
  if(!complete)return {status:'pending',reason:'Chờ xác nhận đủ điều kiện mini badge trong cùng kỳ.'};
 }
 return record;
}
export function visibleBadges(badges,profile,family,product='all'){
 return badges.filter(b=>b.packages.includes(profile.package)&&(family==='all'||b.family===family)&&(product==='all'||b.product===product));
}
export function safeProgress(record){return record.progressApproved===true&&!record.revokedAt&&record.status!=='revoked'&&record.verificationStatus==='verified'&&Number.isFinite(record.progress)&&record.progress>=0&&record.progress<=100?record.progress:null;}
export function tierRecord(badge,record,tier){
 const config=badge.tierConfig?.find(item=>item.id===tier);
 const award=record.tiers?.[tier];
 if(!badge.supportsTiers||!config?.enabled||!verifiedAward(record)||!verifiedAward(award))return {status:'locked'};
 return award;
}
export function safeTier(badge,record){
 return ['diamond','gold','silver'].find(tier=>isEarned(tierRecord(badge,record,tier).status))||null;
}
export function shareAllowed(badge,record){return verifiedAward(record)&&badge.artworkStatus!=='locked'&&Boolean(badge.art);}
export function createDemoProfile(packageName,complete=false){
 const records={};
 for(let n=1;n<=25;n++)records['CH_'+String(n).padStart(2,'0')]={status:'locked'};
 for(const id of ['CASA','OMNI','DEBIT','CREDIT','SAVINGS'])records['PIECE_'+id]={status:'locked'};
 for(const id of ['BUNDLE_START','BUNDLE_PLUS'])records[id]={status:'locked'};
 records['MEDAL_11@'+demoPeriod]={status:'locked'};
 for(const id of ['MINI_CASA','MINI_OMNI','MINI_CARD','MINI_SAVINGS'])records[id+'@'+demoPeriod]={status:complete?'achieved':'locked',verificationStatus:complete?'verified':'not_verified'};
 return {package:packageName,records};
}
