export const familyLabels={A:'Mảnh ghép sản phẩm',B:'Trọn bộ START / PLUS',C:'Mini Badge tháng',D:'Huy chương tháng',E:'Thử thách nâng cao',legacy:'Bộ sưu tập trước đây'};
export const productLabels={CASA:'Tài khoản thanh toán',OMNI:'OMNI',DEBIT:'Thẻ Debit',CREDIT:'Thẻ Credit',SAVINGS:'Tiền gửi tiết kiệm'};
const catalog=[];
function add(id,title,family,rule,extra={}){catalog.push({id,title,family,rule,ruleId:'RULE_'+id,approvalStatus:'pending_approval',ruleVersion:1,art:null,assetStatus:'awaiting_individual_artwork',isSecret:false,packages:['START','PLUS'],cadence:family==='A'||family==='B'?'once':family==='C'||family==='D'?'monthly':'configured',...extra});}
const products=['CASA','OMNI','DEBIT','CREDIT','SAVINGS'];
products.forEach((product)=>add('PIECE_'+product,productLabels[product],'A','Hoàn thành tiêu chí sản phẩm và được đối soát. Điều kiện sở hữu hay hành vi giao dịch đang chờ phê duyệt.',{product,packages:['CREDIT','SAVINGS'].includes(product)?['PLUS']:['START','PLUS']}));
add('BUNDLE_START','OCB START hoàn thành','B','Được xác nhận đủ 3 mảnh CASA + OMNI + Debit. Chỉ cấp một lần; tiêu chí từng mảnh chờ phê duyệt.',{packages:['START'],dependencies:['PIECE_CASA','PIECE_OMNI','PIECE_DEBIT']});
add('BUNDLE_PLUS','OCB PLUS trọn bộ','B','Hoàn thành gói PLUS đã được phê duyệt. Cách tính Debit/Credit và yêu cầu tiền gửi chưa chốt.',{packages:['PLUS']});
add('MINI_CASA','Tài khoản vững vàng','C','Dự kiến: CASA khác tài khoản chi lương, số dư từ 100.000đ. Chờ chốt thời gian duy trì và phương pháp xác định.',{product:'CASA',art:'assets/PLUS_CASA_100K.webp',assetStatus:'existing_illustration'});
add('MINI_OMNI','Chủ động trên OMNI','C','Dự kiến: ít nhất 1 chuyển tiền, nạp tiền hoặc thanh toán hóa đơn hợp lệ trong tháng. Danh sách giao dịch hợp lệ chờ phê duyệt.',{product:'OMNI',art:'assets/PLUS_OMNI_TX.webp',assetStatus:'existing_illustration'});
add('MINI_CARD','Chi tiêu qua thẻ','C','START: dự kiến ít nhất 1 giao dịch Debit/tháng. PLUS: cách tính Debit/Credit đang chờ phê duyệt.',{product:'DEBIT',art:'assets/PLUS_CARD_TX.webp',assetStatus:'existing_illustration'});
add('MINI_SAVINGS','Tích lũy tương lai','C','Dự kiến: tiền gửi E-Savings/Flexi Savings từ 1.000.000đ theo giao dịch hợp lệ được phê duyệt.',{product:'SAVINGS',packages:['PLUS'],art:'assets/PLUS_SAVE_1M.webp',assetStatus:'existing_illustration'});
for(let month=1;month<=12;month++)add('MEDAL_'+String(month).padStart(2,'0'),'Huy chương tháng '+String(month).padStart(2,'0'),'D','Chỉ dành cho PLUS: đủ 4/4 Mini Badge được đối soát trong cùng tháng. Năm triển khai và chủ đề huy chương chờ phê duyệt.',{month,artworkStatus:month===11?'active':'locked',packages:['PLUS'],dependencies:['MINI_CASA','MINI_OMNI','MINI_CARD','MINI_SAVINGS']});
const names=[['Duy trì số dư','Số dư tích cực','Gia tăng dòng tiền','Tài khoản gắn kết','Tài khoản ổn định'],['Chuyển khoản đều đặn','Thanh toán hóa đơn','Nạp tiền chủ động','Khám phá tiện ích OMNI','Kết nối mọi người'],['Chuyên gia không chạm','Nội trợ thông thái','Tín đồ ẩm thực','Mua sắm trực tuyến','Chi tiêu đều đặn'],['Chủ động với thẻ tín dụng','Mua sắm bằng thẻ tín dụng','Ẩm thực cùng OCB','Trải nghiệm đa ngành hàng','Thanh toán dư nợ đúng hạn'],['Tích tiểu thành đại','Nâng mức tích lũy','Duy trì tiền gửi','Gửi tiết kiệm đều đặn','Tiết kiệm bền vững']];
names.forEach((group,i)=>group.forEach((title,j)=>add('CH_'+String(i*5+j+1).padStart(2,'0'),title,'E','Thử thách '+productLabels[products[i]]+': '+title.toLocaleLowerCase('vi')+'. Ngưỡng, kỳ đánh giá, giao dịch hợp lệ và cấp độ chờ phê duyệt.',{product:products[i],tierThresholds:null,diamondEligible:false,packages:['START','PLUS'],eligibilityApprovalStatus:'pending_approval'})));

for(const badge of catalog){
 let filename;
 if(badge.family==='A')filename=badge.id.replace('PIECE_','PROD_');
 if(badge.family==='B')filename=badge.id;
 if(badge.family==='C')filename=badge.id+'_HIRES';
 if(badge.family==='E')filename=badge.id.replace('CH_','CHALLENGE_');
 if(badge.id==='MEDAL_11')filename='OCB_PLUS_11';
 if(filename){badge.art='assets/product-v3/'+filename+'.png';badge.assetStatus='provided_design';}
}
export const badges=catalog;
export const catalogVersion='2.0-draft';
