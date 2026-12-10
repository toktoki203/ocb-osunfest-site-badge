import {summarizeRecords} from './eligibility.mjs';
import {visualFixtures,visualDemoEnabled} from './visual-demo.mjs';
import {openCollection} from './collection.mjs';
import {downloadHonors} from './honors.mjs';
import {legacyCatalog,legacyDemo} from './legacy.mjs';
import {badges} from './catalog.mjs';
import {demoPeriod,statusLabels,tierLabels,isEarned,getRecord,visibleBadges,safeProgress,safeTier,tierRecord,shareAllowed,createDemoProfile} from './model.mjs';
const $=id=>document.getElementById(id);
const locked='assets/lock.svg';
const demo=new Map([...legacyDemo].map(([code,p])=>[code,{...p,...createDemoProfile(p.onboarding?'START':'PLUS',code==='OCB001'||code==='OCBSTAR'),demo:true} ]));
demo.get('OCB002').records['MINI_OMNI@'+demoPeriod]={status:'achieved',verificationStatus:'verified'};
demo.get('OCB002').records['MINI_SAVINGS@'+demoPeriod]={status:'pending'};
demo.get('OCB003').records['MINI_CASA@'+demoPeriod]={status:'achieved',verificationStatus:'verified'};
demo.get('OCB003').records['MINI_CARD@'+demoPeriod]={status:'in_progress'};
for(const [code,pkg,complete] of [['START0','START',false],['START3','START',true],['PLUS0','PLUS',false],['PLUS4','PLUS',true]])demo.set(code,{name:code,unit:'Tài khoản kiểm thử',earned:[],...createDemoProfile(pkg,complete),demo:true});
const fullDemo = new Map(visualFixtures(badges)).get('OSF-PLUS-FULL-1111');
demo.set('OCB004',{...fullDemo,name:'OCB004 — DEMO FULL',unit:'Demo toàn bộ huy hiệu đang triển khai'});
if(visualDemoEnabled)for(const [code,fixture] of visualFixtures(badges))demo.set(code,fixture);
const gallery=$('gallery'),detail=$('detail'),studio=$('studio');
let profile,active,trigger,filter='monthly',period=demoPeriod,renderVersion=0;
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('visible',entry.isIntersecting)));
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('paused',document.hidden));
function art(src){const image=new Image();image.alt='';image.loading='lazy';image.onerror=()=>{image.onerror=null;image.src=locked;};image.src=src;return image;}
function recordFor(badge){
 if(profile.visualDemo&&badge.family==='legacy')return profile.records[badge.id]||{status:'locked'};
 if(badge.family!=='legacy')return getRecord(badge,profile,period);
 const old=profile.earned?.includes(badge.id)?'achieved':profile.review?.[badge.id]||'not_evaluated';
 return {status:old,verificationStatus:profile.demo&&old==='achieved'?'verified':'not_verified'};
}
function badgeStatus(badge){return recordFor(badge).status;}
function legacyBadges(){return Object.values(legacyCatalog).filter(b=>b.group==='month').map(b=>({...b,art:({'M11_BEE':'assets/product-v3/M11_BEE_HIRES.png','M11_SPEND':'assets/product-v3/MONTH_SPENDING_HIRES.png','M11_MASTER':'assets/product-v3/MONTH_FINANCE_HIRES.png'})[b.id]||b.art,supportsTiers:true,tierConfig:[{id:'silver',name:'Silver',months:3,enabled:profile.visualDemo===true},{id:'gold',name:'Gold',months:6,enabled:profile.visualDemo===true},{id:'diamond',name:'Diamond',months:12,enabled:profile.visualDemo===true}],family:'legacy',approvalStatus:'pending_approval',assetStatus:'existing_illustration',packages:[profile.package]}));}
function artworkNode(badge,record){
 const wrap=document.createElement('span');wrap.className='badge-thumbnail family-'+badge.family;
 if(badge.art&&badge.artworkStatus!=='locked'){
  wrap.append(art(badge.art));
  if(!isEarned(record.status)&&badge.artworkStatus!=='active'){
   wrap.classList.add('unearned-art');
   const lock=document.createElement('span');lock.className='mini-marker';lock.textContent=record.status==='pending'?'◷':'🔒';wrap.append(lock);
  }
  const tier=safeTier(badge,record);
  if(tier){const frame=art('assets/ring-'+tier+'.png');frame.className='tier-ring';wrap.append(frame);wrap.classList.add('framed');}
 }
 else if(badge.artworkStatus==='active'){
  const label=document.createElement('span');label.className='family-placeholder medal-preview';label.textContent='PLUS 11';wrap.append(label);
 }
 else if(badge.family==='C'&&badge.art){
  wrap.append(art(badge.art));
  const marker=document.createElement('span');marker.className='mini-marker';marker.textContent=record.status==='pending'?'◷':record.status==='locked'?'🔒':record.status==='in_progress'?'◌':'?';marker.setAttribute('aria-hidden','true');wrap.append(marker);
 }
 else {
  const shape=document.createElement('span');shape.className='family-placeholder';
  shape.textContent=record.status==='locked'?'♙':record.status==='pending'?'◷':record.status==='expired'?'×':record.status==='not_evaluated'?'?':record.status==='in_progress'?'◌':'✓';
  if(record.status==='locked'){shape.textContent='';const image=art(locked);shape.append(image);}
  shape.setAttribute('aria-hidden','true');wrap.append(shape);
 }
 return wrap;
}
const monthlyBadges=badges.filter(badge=>badge.family==='D');
function miniBadges(){
 return visibleBadges(badges,profile,'C');
}
function challengeBadges(){
 return visibleBadges(badges,profile,'all').filter(badge=>['A','B','E'].includes(badge.family)).concat(legacyBadges());
}
function appendBadge(target,badge,compact=false){
 const record=recordFor(badge),earned=isEarned(record.status),tier=safeTier(badge,record);
 const button=document.createElement('button');button.type='button';button.className='tile '+record.status+(earned?' earned':'')+(tier?' tier-'+tier:'');
 if(badge.artworkStatus==='active')button.classList.add('medal-featured');
 const name=document.createElement('span');name.className='badge-name';name.textContent=badge.isSecret&&!earned?'Huy hiệu bí mật':badge.title;
 const status=document.createElement('span');status.className='badge-state';status.textContent=statusLabels[record.status];
 button.append(artworkNode(badge,record),name,status);
 if(tier){const label=document.createElement('span');label.className='badge-family';label.textContent=tierLabels[tier];button.append(label);}
 if(!compact&&!earned){
  const condition=document.createElement('span');condition.className='badge-requirement';
  condition.textContent=record.reason?record.reason:badge.isSecret?'Điều kiện sẽ được công bố sau.':badge.rule;
  button.append(condition);
 }
 const progress=safeProgress(record);if(progress!==null&&!compact){const bar=document.createElement('progress');bar.max=100;bar.value=progress;bar.setAttribute('aria-label','Tiến độ '+progress+'%');button.append(bar);}
 button.onclick=()=>showBadge(badge,button);target.append(button);if(earned)observer.observe(button);
}
function updateGallery(){
 observer.disconnect();
 const monthly=filter==='monthly',product=$('product'),status=$('status-filter');
 product.hidden=monthly;status.closest('label').hidden=monthly;
 const list=monthly?monthlyBadges:challengeBadges().filter(badge=>product.value==='all'||badge.product===product.value||(product.value==='special'&&badge.family==='legacy'));
 const filtered=monthly?list:list.filter(badge=>status.value==='all'||(status.value==='achieved'?isEarned(badgeStatus(badge)):badgeStatus(badge)===status.value));
 gallery.scrollTop=0;gallery.replaceChildren();gallery.classList.remove('badge-rail');gallery.tabIndex=0;
 $('group').textContent=monthly?'12 huy hiệu tháng':filtered.length+' huy hiệu thử thách';
 $('family-note').textContent=monthly?'Huy chương OCB PLUS tháng 11 · Thành tích được ghi nhận sau đối soát.':'Bấm vào huy hiệu để xem điều kiện và mốc duy trì.';
 for(const badge of filtered)appendBadge(gallery,badge);
 if(!filtered.length){const empty=document.createElement('p');empty.className='empty';empty.textContent='Không có huy hiệu phù hợp với bộ lọc.';gallery.append(empty);}
 $('gallery-hint').hidden=filtered.length===0;$('gallery-hint').textContent='Cuộn xuống trong khung để xem thêm huy hiệu.';
 const minis=miniBadges(),miniGallery=$('mini-gallery');
 miniGallery.replaceChildren();miniGallery.scrollLeft=0;
 for(const badge of minis)appendBadge(miniGallery,badge,true);
 const progressSummary=summarizeRecords(minis.map(recordFor));
 const count=progressSummary.achieved;
 $('monthly-minis').hidden=false;
 $('mini-progress').textContent='OCB '+profile.package+' · '+count+'/'+minis.length+' đã đạt'+(progressSummary.pending?' · '+progressSummary.pending+' chờ đối soát':'')+' · Kỳ '+period;
 $('summary').textContent=profile.unit+' · Gói OCB '+profile.package+(profile.demo?' · Dữ liệu demo, không phát sinh điểm/quà thật':'');
 updateHonors();
}
const collectionToggle=$('toggle-collection');
function setCollectionExpanded(expanded){$('collection-content').hidden=!expanded;collectionToggle.setAttribute('aria-expanded',String(expanded));collectionToggle.textContent=expanded?'Thu gọn':'Mở bộ sưu tập';}
collectionToggle.onclick=()=>setCollectionExpanded(collectionToggle.getAttribute('aria-expanded')==='false');
$('login').addEventListener('submit',event=>{event.preventDefault();const next=demo.get($('code').value.trim().toUpperCase());$('error').textContent=next?'':'Mã mẫu không hợp lệ. Dùng OCB001, OCB002, OCB003, OCB004 hoặc OCBSTAR.';if(!next)return;profile=next;detail.close();studio.close();$('collection-title').textContent='Xin chào, '+profile.name+'!';document.querySelector('.filters').hidden=false;collectionToggle.hidden=false;setCollectionExpanded(true);updateGallery();});
document.querySelectorAll('.samples button').forEach(button=>button.onclick=()=>{$('code').value=button.dataset.code||button.textContent;$('login').requestSubmit();});
document.querySelectorAll('[data-filter]').forEach(button=>button.onclick=()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));updateGallery();});
$('period').onchange=()=>{period=$('period').value;updateGallery();};$('product').onchange=updateGallery;$('status-filter').onchange=updateGallery;
$('board-open').onclick=()=>openCollection({
 profile,period,monthlyBadges,challengeBadges:challengeBadges(),
 recordFor,appendBadge,download:()=>$('honors-download').click(),
 canExport:honorsEntries().length>0
});
for(let index=0;index<12;index++){
  const particle = document.createElement('span');
  particle.textContent='✦';
  particle.style.setProperty('--angle',index*30+'deg');
  document.querySelector('.particles').append(particle);
}
function replay(){
  const node=$('reveal');
  node.classList.remove('play');
  void node.offsetWidth;
  if(active && isEarned(badgeStatus(active))) node.classList.add('play');
}
function showBadge(badge,button){
 if(detail.open||studio.open)return;active=badge;trigger=button;
 const record=recordFor(badge),earned=isEarned(record.status),canShare=shareAllowed(badge,record);
 detail.dataset.badgeState=record.status;
 const showArt=Boolean(badge.art)&&badge.artworkStatus!=='locked';
 $('detail-art').classList.toggle('unearned-art',!earned&&badge.artworkStatus!=='active');
 $('detail-art').hidden=!showArt;
 document.querySelector('#reveal > .tier-ring')?.remove();
 const highestTier=safeTier(badge,record);
 $('reveal').classList.toggle('has-tier',Boolean(highestTier));
 if(highestTier){const ring=art('assets/ring-'+highestTier+'.png');ring.className='tier-ring';$('reveal').append(ring);}
 $('detail-placeholder').replaceChildren(artworkNode(badge,record));$('detail-placeholder').hidden=showArt;
 if(showArt)$('detail-art').src=badge.art;
 $('badge-status').textContent=statusLabels[record.status]+' · DỮ LIỆU MẪU';
 $('badge-title').textContent=badge.isSecret&&!earned?'Huy hiệu bí mật':badge.title;
 $('condition').textContent=record.reason?record.reason:badge.isSecret&&!earned?'Điều kiện sẽ được công bố sau.':badge.rule;
 $('badge-guidance').hidden=false;$('badge-guidance').textContent=record.reason||({pending:'Đang chờ đối soát. Trạng thái này không phải thành tích đã đạt.',not_evaluated:'Chưa có dữ liệu xác minh trong kỳ này; không đồng nghĩa chưa hoàn thành.',expired:'Kỳ mô phỏng đã kết thúc và ghi nhận chưa đạt. Không phải huy hiệu khóa của kỳ tương lai.',in_progress:'Đang thực hiện. Chưa có tiến độ được xác minh để hiển thị phần trăm.'})[record.status]||'Tiêu chí dự thảo — chờ phê duyệt trước khi áp dụng thực tế.';
 $('rule-meta').textContent='Hệ '+badge.family+' · '+(badge.cadence==='once'?'Ghi nhận một lần':badge.cadence==='monthly'?'Theo tháng · '+(badge.month?period.slice(0,4)+'-'+String(badge.month).padStart(2,'0'):period):'Theo cấu hình')+' · Chờ phê duyệt quy tắc';
 $('asset-note').textContent='';
 renderTierGuide(badge,record);
 $('earned-date').textContent=earned&&record.earnedAt&&Number.isFinite(Date.parse(record.earnedAt))?'Ngày ghi nhận: '+new Date(record.earnedAt).toLocaleDateString('vi-VN'):'';
 $('acknowledge-badge').hidden=canShare;$('replay').hidden=!canShare;$('open-share').hidden=!canShare;
 detail.showModal();if(canShare)$('detail-art').decode().catch(()=>{}).then(()=>{if(detail.open&&active===badge)replay();});
}
$('replay').onclick=replay;
$('acknowledge-badge').onclick=()=>detail.close();
detail.addEventListener('close',()=>{$('reveal').classList.remove('play');if(!studio.open) trigger?.focus()});
studio.addEventListener('close',()=>{if(!detail.open) trigger?.focus()});
document.querySelectorAll('dialog').forEach(dialog=>dialog.querySelector('.close').onclick=()=>dialog.close());
$('open-share').onclick=()=>{
  if(!active || !shareAllowed(active,recordFor(active))) return;
  $('consent').checked=false;
  detail.close();
  studio.showModal();
  draw();
};
$('back').onclick=()=>{studio.close();showBadge(active,trigger)};
['ratio','avatar','consent'].forEach(id=>$(id).addEventListener('change',draw));
const sizes={'16:9':[1920,1080],'1:1':[1080,1080],'9:16':[1080,1920]};
async function draw(){
  const revision=++renderVersion;
  const image=art(active.art);
  $('download').disabled=true;
  $('render-status').textContent='Đang tạo bản xem trước…';
  try{await image.decode()}catch{if(revision===renderVersion) $('render-status').textContent='Không tải được ảnh huy hiệu.';return}
  if(revision!==renderVersion || !studio.open) return;
  const [w,h]=sizes[$('ratio').value];
  const canvas=$('preview');
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  const bg=ctx.createRadialGradient(w*.71,h*.47,0,w*.71,h*.47,w*.75);
  bg.addColorStop(0,'#24754a');bg.addColorStop(1,'#061e18');
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#c7ab65';ctx.lineWidth=2;ctx.strokeRect(w*.035,h*.035,w*.93,h*.93);
  ctx.strokeStyle='#d8c78355';
  for(const scale of [1,1.15,1.3]){
    ctx.beginPath();ctx.ellipse(w*.63,h*.50,w*.27*scale,Math.min(w*.28,h*.31)*scale,-.24,0,Math.PI*2);ctx.stroke();
  }
  const medallion=Math.min(w*.55,h*.60);
  const tier=safeTier(active,recordFor(active));
  const coreSize=tier?medallion*.64:medallion;
  ctx.drawImage(image,w*.69-coreSize/2,h*.49-coreSize/2-(tier?medallion*.035:0),coreSize,coreSize);
  if(tier){
   const frame=art('assets/ring-'+tier+'.png');await frame.decode();
   if(revision!==renderVersion||!studio.open)return;
   ctx.drawImage(frame,w*.69-medallion/2,h*.49-medallion/2,medallion,medallion);
  }
  // The optional portrait is an original demo pictogram.
  const x=w*.255,y=h*.49,u=Math.min(w*.16,h*.23);
  const female=$('avatar').value==='female';
  ctx.fillStyle='#123326';ctx.beginPath();ctx.ellipse(x,y-u*.29,u*.47,u*(female?.72:.53),0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#38a570';ctx.beginPath();ctx.ellipse(x,y+u*.66,u*.74,u*.46,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#e6ba86';ctx.beginPath();ctx.ellipse(x,y-u*.22,u*.34,u*.43,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#f3efd8';ctx.beginPath();ctx.moveTo(x-u*.22,y+u*.25);ctx.lineTo(x+u*.22,y+u*.25);ctx.lineTo(x,y+u*.63);ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='middle';
  function label(value,y,size,color){ctx.fillStyle=color;ctx.font='bold '+size+'px Arial';ctx.fillText(value,w/2,h*y,w*.84)}
  label('OCB OSUNFEST',.105,Math.min(w,h)*.033,'#ffdb84');
  label('THÀNH TÍCH ĐÃ MỞ KHÓA',.17,Math.min(w,h)*.046,'#ffffff');
  label(active.title,.81,Math.min(w,h)*.072,'#ffdb84');
  if($('consent').checked) label(profile.name,.885,Math.min(w,h)*.041,'#ffffff');
  label('DỮ LIỆU MẪU',.932,Math.min(w,h)*.018,'#b6d2c4');
  $('render-status').textContent='';
  $('download').disabled=false;
}
$('download').onclick=()=>{
  const button=$('download');
  const revision=renderVersion;
  button.disabled=true;
  $('render-status').textContent='Đang xuất PNG…';
  $('preview').toBlob(blob=>{
    if(revision!==renderVersion || !studio.open) return;
    button.disabled=false;
    if(!blob){$('render-status').textContent='Không tạo được PNG. Vui lòng thử lại.';return}
    const url=URL.createObjectURL(blob);
    const link=document.createElement('a');
    link.href=url;link.download='OSUNFEST-'+active.id+'-'+$('ratio').value.replace(':','x')+'.png';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    $('render-status').textContent='Đã tạo ảnh PNG.';
  },'image/png');
};

function honorsEntries(){
 if(profile.demo&&!profile.visualDemo)return [];
 return [...miniBadges(),...monthlyBadges,...challengeBadges()].flatMap(badge=>{
  const record=recordFor(badge);
  if(!isEarned(record.status)||record.verificationStatus!=='verified')return [];
  const recognitionPeriod=record.recognitionPeriod||(badge.month?period.slice(0,4)+'-'+String(badge.month).padStart(2,'0'):badge.cadence==='monthly'?period:'');
  return [{title:badge.title,recognitionPeriod,date:record.earnedAt,tier:tierLabels[safeTier(badge,record)],art:badge.art,frame:safeTier(badge,record)?'assets/ring-'+safeTier(badge,record)+'.png':null}];
 });
}
function updateHonors(){
 const available=honorsEntries().length>0;
 $('honors-download').disabled=!available;
 $('honors-note').textContent=available?'':'Chưa có thành tích đã xác nhận để tải bảng vinh danh.';
}
$('honors-download').onclick=async()=>{
 const entries=honorsEntries();if(!entries.length)return;
 const button=$('honors-download');button.disabled=true;
 try{await downloadHonors(entries,profile.recognitionIdentityApproved===true?profile:null,profile.visualDemo===true);}
 catch{$('honors-note').textContent='Không thể tạo bảng vinh danh. Vui lòng thử lại.';}
 finally{button.disabled=honorsEntries().length===0;}
};


function renderTierGuide(badge,record){
 const guide=$('tier-guide');
 guide.hidden=!badge.supportsTiers;
 $('tier-choices').replaceChildren();
 $('tier-preview').replaceChildren();
 $('tier-note').textContent='Chọn khung để xem mốc duy trì.';
 if(guide.hidden)return;
 for(const tier of badge.tierConfig){
  const award=tierRecord(badge,record,tier.id),earned=isEarned(award.status);
  const button=document.createElement('button');
  button.type='button';button.className='tier-choice'+(earned?'':' tier-locked');
  button.setAttribute('aria-pressed','false');
  const image=art('assets/ring-'+tier.id+'.png');
  const label=document.createElement('span');label.textContent=tier.name+' · '+tier.months+' tháng';
  const status=document.createElement('span');status.textContent=earned?'Đã đạt':'🔒 Chưa mở khóa';
  button.append(image,label,status);
  button.onclick=()=>{
   guide.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
   const preview=document.createElement('span');preview.className='tier-enlarged'+(earned?'':' unearned-art');
   const core=art(badge.art||locked);core.className='tier-core';
   const frame=art('assets/ring-'+tier.id+'.png');frame.className='tier-ring';
   preview.append(core,frame);$('tier-preview').replaceChildren(preview);
   const progress=record.tiers?.[tier.id]?.verifiedProgress;
   const progressText=tier.enabled&&progress?.verificationStatus==='verified'&&Number.isInteger(progress.completed)&&Number.isInteger(progress.required)&&progress.completed>=0&&progress.required>0&&progress.completed<=progress.required?'Đã duy trì '+progress.completed+'/'+progress.required+' kỳ đủ điều kiện.':'Tiến độ đang chờ cập nhật.';
   const date=earned&&award.earnedAt&&Number.isFinite(Date.parse(award.earnedAt))?' Ngày đạt '+new Date(award.earnedAt).toLocaleDateString('vi-VN')+'.':'';
   $('tier-note').textContent=tier.name+' — '+(tier.enabled?'':'Đề xuất, chờ phê duyệt. ')+(tier.requirement||'Duy trì '+tier.months+' tháng liên tiếp đủ điều kiện.')+' '+(earned?'Đã đạt.':'Chưa mở khóa.')+date+' '+progressText;
  };
  $('tier-choices').append(button);
 }
}
