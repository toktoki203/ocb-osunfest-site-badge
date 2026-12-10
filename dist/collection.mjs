import {program} from './program.mjs';
import {badges} from './catalog.mjs';
import {isEarned,statusLabels} from './model.mjs';

const $ = id => document.getElementById(id);
const namespace = 'http://www.w3.org/2000/svg';
let current;
let selectedTab = 'puzzle';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function svgElement(tag, attributes) {
  const node = document.createElementNS(namespace, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}
function activateTab(name) {
  selectedTab = name;
  document.querySelectorAll('[data-pane]').forEach(button => {
    const selected = button.dataset.pane === name;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    $('pane-' + button.dataset.pane).hidden = !selected;
  });
}
const tabs = Array.from(document.querySelectorAll('[data-pane]'));
tabs.forEach((button, index) => {
  button.onclick = () => activateTab(button.dataset.pane);
  button.onkeydown = event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    activateTab(tabs[next].dataset.pane);
    tabs[next].focus();
  };
});

export function openCollection(context) {
  current = context;
  $('wallet-summary').replaceChildren();
  for (const title of ['Điểm khả dụng', 'Điểm chờ đối soát', 'Tổng điểm tích lũy', 'Điểm đã sử dụng']) {
    const card = element('div', '', 'wallet-card');
    card.append(element('span', title), element('strong', '—'), element('small', 'Chưa có dữ liệu xác nhận'));
    $('wallet-summary').append(card);
  }
  renderPuzzle();
  renderBadges(false);
  renderRewards();
  activateTab(selectedTab);
  $('my-collection').showModal();
}

function pieceDefinition(product) {
  if (product === 'CARD') return {id: 'PIECE_CARD', title: 'Thẻ Debit / Credit', art: 'assets/product-v3/PROD_DEBIT.png'};
  return badges.find(badge => badge.id === 'PIECE_' + product);
}
function pieceRecord(piece) {
  if(current.profile.visualDemo&&piece.id==='PIECE_CARD')return current.profile.records.PIECE_DEBIT;
  return piece.id === 'PIECE_CARD'
    ? {status: 'not_evaluated', reason: 'Quy tắc Debit/Credit của gói PLUS đang chờ phê duyệt.'}
    : current.recordFor(piece);
}
function renderPuzzle() {
  const products = ['CASA','OMNI','DEBIT','CREDIT','SAVINGS'];
  const pieces = products.map(pieceDefinition);
  const required = program.packages[current.profile.package];
  const groupCount = required.filter(product => {
    const piece = pieceDefinition(product);
    return isEarned(pieceRecord(piece).status);
  }).length;
  $('puzzle-title').textContent = 'OCB '+current.profile.package+' · Mảnh ghép sản phẩm';
  $('puzzle-progress').textContent = groupCount+'/'+required.length+' nhóm hoàn thành'+(current.profile.visualDemo?' · DEMO / DỮ LIỆU MẪU':' · Theo kết quả đối soát');
  const svg = $('product-puzzle');
  svg.setAttribute('viewBox','0 0 900 650');
  svg.replaceChildren();
  $('puzzle-legend').replaceChildren();
  const composition=svgElement('g',{class:'puzzle-composition'});
  svg.append(composition);
  const positions=[[155,0],[425,0],[20,270],[290,270],[560,270]];
  pieces.forEach((piece,index)=>{
    const record=pieceRecord(piece);
    const earned=isEarned(record.status)&&record.verificationStatus==='verified';
    const [x,y]=positions[index];
    const group=svgElement('g',{role:'button',tabindex:'0','aria-label':piece.title+' · '+statusLabels[record.status],class:'puzzle-piece',transform:'translate('+x+' '+y+')'});
    group.append(svgElement('image',{href:piece.art,width:'320',height:'320',class:earned?'piece-earned':'piece-unearned'}));
    const marker=svgElement('text',{x:'260',y:'38','font-size':'22',fill:'#fff'});
    marker.textContent=record.status==='not_applicable'?'—':record.status==='pending'?'◷':earned?'✓':'🔒';
    group.append(marker);
    group.onclick=()=>showMission(piece,true);
    group.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();showMission(piece,true);}};
    composition.append(group);
    const button=element('button',piece.title+' · '+statusLabels[record.status]);
    button.onclick=()=>showMission(piece,true);
    $('puzzle-legend').append(button);
  });
  renderMaintenance();
  const bundle=badges.find(b=>b.id==='BUNDLE_'+current.profile.package);
  const completed=isEarned(current.recordFor(bundle).status);
  $('puzzle-complete').hidden=!completed;
  if(completed){$('puzzle-complete').replaceChildren(element('strong',bundle.title));const image=element('img');image.src=bundle.art;image.alt=bundle.title;$('puzzle-complete').append(image);}
  showMission(pieces[0]);
}
function renderMaintenance(){
 const row=$('maintenance-frames');row.replaceChildren();
 for(const [id,name,months] of [['silver','Silver',3],['gold','Gold',6],['diamond','Diamond',12]]){
  const record=current.profile.maintenance?.[id];
  const earned=record?.status==='achieved'&&record.verificationStatus==='verified';
  const button=element('button','',earned?'maintenance-frame':'maintenance-frame mission-locked');
  const image=element('img');image.src='assets/ring-'+id+'.png';image.alt=name;
  button.append(image,element('span',name+' · '+months+' tháng'),element('small',earned?'Đã đạt · DEMO':'🔒 Chưa mở khóa'));
  button.onclick=()=>{
   const panel=$('maintenance-detail');panel.replaceChildren();
   const preview=element('img');preview.src=image.src;preview.alt=name;preview.className=earned?'':'mission-locked';
   panel.append(preview,element('h3',name+' — '+months+' tháng duy trì'),element('p','Duy trì các điều kiện gói sản phẩm trong '+months+' tháng liên tiếp đủ điều kiện. Mốc đề xuất, chờ phê duyệt.'),element('p',earned?'Đã đạt trong dữ liệu kiểm thử.':'Tiến độ đang chờ cập nhật.'));
  };
  row.append(button);
 }
 $('maintenance-detail').replaceChildren(element('p','Chọn khung để xem mốc duy trì. Khung được ghi nhận độc lập với mảnh ghép.'));
}

function showMission(piece,open=false) {
  const record = pieceRecord(piece);
  const panel = open ? $('mission-modal-content') : $('mission-details');
  panel.replaceChildren();
  const image = element('img');
  image.src = piece.art;
  image.alt = piece.title;
  image.className = isEarned(record.status) ? '' : 'mission-locked';
  panel.append(image, element('h3', piece.title), element('p', statusLabels[record.status]));
  panel.append(element('p', piece.id === 'PIECE_CARD'
    ? 'Điều kiện Debit hoặc Credit của gói PLUS đang chờ phê duyệt.'
    : 'Danh sách nhiệm vụ chính thức đang chờ phê duyệt và kết nối dữ liệu đối soát.'));
  panel.append(element('p', 'Mảnh ghép được ghi nhận khi toàn bộ nhiệm vụ bắt buộc theo quy tắc đã duyệt được xác nhận hoàn thành.'));
  panel.append(element('small', 'Đối soát gần nhất — Chưa có dữ liệu'));
  if(current.profile.visualDemo){
   panel.append(element('p','Nhiệm vụ kiểm thử — '+(isEarned(record.status)?'3/3 điều kiện mẫu đã xác minh':record.status==='pending'?'Chờ đối soát điều kiện mẫu':'Chưa hoàn thành điều kiện mẫu')+'. Dữ liệu này không xác lập tiêu chí ngân hàng thực tế.'));
  }
  panel.append(element('p', 'Theo dõi thông báo chương trình để xem nhiệm vụ được mở áp dụng.'));
  if(open)$('product-mission').showModal();
}
function renderBadges(challenges) {
  const gallery = $('overlay-gallery');
  gallery.replaceChildren();
  gallery.scrollTop = 0;
  $('overlay-months').setAttribute('aria-pressed', String(!challenges));
  $('overlay-challenges').setAttribute('aria-pressed', String(challenges));
  for (const badge of challenges ? current.challengeBadges : current.monthlyBadges) current.appendBadge(gallery, badge);
  $('overlay-export').disabled = !current.canExport;
  $('overlay-export-note').textContent = current.canExport ? '' : 'Chưa có thành tích đã xác nhận để tải bảng vinh danh.';
}
$('overlay-months').onclick = () => renderBadges(false);
$('overlay-challenges').onclick = () => renderBadges(true);
$('overlay-export').onclick = () => current.download();

function renderRewards() {
  const catalog = $('reward-catalog');
  catalog.replaceChildren(element('p', 'Chưa mở đổi · Danh mục quà, mức điểm và tồn kho đang chờ phê duyệt.', 'reward-notice'));
  const list = element('div', '', 'reward-grid');
  for (const {points, name} of program.rewardTiers) {
    const card = element('article', '', 'reward-card');
    card.append(element('span', '◇', 'reward-symbol'), element('h4', name));
    card.append(element('p', points ? points.toLocaleString('vi-VN') + ' điểm · Đề xuất' : 'Theo thành tích được phê duyệt'));
    card.append(element('small', 'Ảnh quà, tồn kho, giới hạn, thời hạn và hình thức nhận đang chờ công bố.'));
    const button = element('button', 'Chưa mở đổi');button.disabled = true;
    card.append(button);list.append(card);
  }
  catalog.append(list);
}
function rewardTab(history) {
  $('reward-history').hidden = !history;
  $('reward-catalog').hidden = history;
  $('reward-history-tab').setAttribute('aria-pressed', String(history));
  $('reward-catalog-tab').setAttribute('aria-pressed', String(!history));
}
$('reward-catalog-tab').onclick = () => rewardTab(false);
$('reward-history-tab').onclick = () => rewardTab(true);
