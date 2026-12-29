// Scenario sequences follow the branches in the four supplied source files.
const lessonPaths=[
 ['Khai báo cửa','Thêm thành công','add role insert added','Trùng mã cửa','add role duplicate'],
 ['Khởi động tại cửa','Đầu đọc sẵn sàng','boot verify serial','Lỗi AS608','boot broken errsend'],
 ['Cấu hình Wi-Fi tại cửa','Lưu cấu hình mới','portal save retry sub','Hết hạn cấu hình','portal restart'],
 ['Đổi Wi-Fi từ xa','Nhận xác nhận','wreq wsend wtry wok wdb','Mạng mới lỗi, thiếu ACK','wreq wsend wtry rollback wtimeout'],
 ['Đăng ký vân tay','Lưu mẫu thành công','slot pair stored','Lỗi ghép mẫu','slot badpair'],
 ['Đăng nhập web','Đăng nhập thành công','login session','Sai thông tin','login denied'],
 ['Xác thực tại cửa','Vân tay hợp lệ','scan fmsg open log record relock','Vân tay lạ','miss skip'],
 ['Theo dõi theo thời gian thực','Nhận lượt mới','latest sync record push','Kết nối lại dashboard','listen latest sync'],
 ['Nhả chốt từ xa','Nhận ACK','control publish deliver ack hold reply done','Thiếu ACK tại máy chủ','control publish deliver ack hold limit showlimit'],
 ['Nhật ký và biểu đồ','Có lượt truy cập','latest sync count chart','Nhật ký trống','latest sync empty'],
 ['Trạng thái kết nối','ESP32 mất mạng','lwt status offline','Heartbeat khi online','heartbeat online'],
 ['Khôi phục kết nối','Kết nối lại broker','retry sub heartbeat','Wi-Fi chưa sẵn sàng','wait'],
 ['Xử lý lỗi đầu đọc','Ba lỗi liên tiếp','broken errsend errdb warn','Lượt tiếp theo hợp lệ','broken errsend errdb scan fmsg log clear']
];
const cases=lessonPaths.map(([name,ok,a,fail,b])=>({name,paths:{[ok]:a.split(' ').map(id=>sourceSteps[id]),[fail]:b.split(' ').map(id=>sourceSteps[id])}}));
let position=-1, timer=null;
const getPath=()=>cases[Number(el('operation').value)].paths[el('scenario').value];
function renderLab(){
 const path=getPath(), s=path[position], state={};
 path.slice(0,position+1).forEach(item=>{state[item.key]=item.value;});
 topology(el('networkMap'),s?.route||[]);
 el('count').textContent=s?'BƯỚC '+(position+1)+' / '+path.length:'SẴN SÀNG';
 el('stage').textContent=s?.title||cases[el('operation').value].name;
 el('explain').textContent=s?.note||'Chọn Chạy để theo dõi toàn bộ tình huống, hoặc Tiến để xem từng bước.';
 el('payload').textContent=s?s.route.map(id=>devices[id][2]).join(' → ')+'\n'+JSON.stringify({[s.key]:s.value},null,2):'Chờ bước đầu tiên';
 el('variables').replaceChildren();
 for(const [key,val] of Object.entries(state)){
   const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=JSON.stringify(val);el('variables').append(dt,dd);
 }
 if(!s)el('variables').textContent='Chưa có giá trị';
 el('listing').replaceChildren();el('markers').replaceChildren();
 const excerpt=s||path[0];
 el('sourceFunction').textContent=excerpt.fn+'()';
 el('sourceOrigin').textContent=excerpt.file+' · dòng '+excerpt.lo+'–'+(excerpt.lo+excerpt.lines.length-1);
 excerpt.lines.forEach((code,i)=>{
   const line=document.createElement('span');
   line.dataset.number=excerpt.lo+i;
   line.classList.toggle('current',Boolean(s)&&excerpt.lo+i===excerpt.active);
   line.textContent=code;el('listing').append(line);
 });
 path.forEach((item,i)=>{
     const btn=document.createElement('button');btn.textContent=i+1;btn.title=item.title;btn.setAttribute('aria-label','Bước '+(i+1)+': '+item.title);btn.setAttribute('aria-pressed',String(i===position));btn.onclick=()=>go(i);el('markers').append(btn);
 });
 el('prev').disabled=position<0;el('reset').disabled=position<0;el('next').disabled=position===path.length-1;
 el('play').textContent=timer?'Tạm dừng':position===path.length-1?'Chạy lại':'Chạy';
}
function stop(){clearInterval(timer);timer=null;}
function go(i){stop();position=i;renderLab();}
function run(){
 stop();if(position===getPath().length-1)position=-1;
 const advance=()=>{position++;if(position===getPath().length-1)stop();renderLab();};
 timer=setInterval(advance,Number(el('speed').value));advance();
}
// The lane for each step follows the file containing its highlighted line.
const processLanes = [
 ['source frontEnd..rtf','Dashboard'],
 ['source backend..rtf','Máy chủ Flask'],
 ['source esp32.rtf','ESP32'],
 ['source arduino.rtf','Arduino Uno']
];
function pickScenario(){
 el('flowScenario').value=el('scenario').value;
 drawProcess();go(-1);
}
function drawProcess(){
 const path=getPath();
 const lanes=processLanes.filter(([file])=>path.some(step=>step.file===file));
 const chart=el('processChart');
 chart.style.setProperty('--lanes',lanes.length);
 chart.replaceChildren();
 const head=document.createElement('div');
 head.className='lane-head';
 for(const [,name] of lanes){
   const label=document.createElement('strong');label.textContent=name;head.append(label);
 }
 chart.append(head);
 const sequence=document.createElement('ol');sequence.className='sequence';
 for(const [i,step] of path.entries()){
   const lane=lanes.findIndex(([file])=>file===step.file);
   const row=document.createElement('li');
   const card=document.createElement('button');
   card.type='button';card.className='process-step';card.style.gridColumn=String(lane+1);
   const number=document.createElement('small');number.textContent='Bước '+(i+1)+' · '+lanes[lane][1];
   const title=document.createElement('strong');title.textContent=step.title;
   const route=document.createElement('span');route.textContent=step.route.map(id=>devices[id][2]).join(' → ');
   card.append(number,title,route);
   card.onclick=()=>{
     go(i);
     location.hash='mo-phong';
     el('sourceFunction').focus({preventScroll:true});
     el('mo-phong').scrollIntoView({block:'start'});
   };
   row.append(card);sequence.append(row);
   if(i+1<path.length){
     const nextLane=lanes.findIndex(([file])=>file===path[i+1].file);
     const connector=document.createElement('div');
     connector.className='step-link';connector.setAttribute('aria-hidden','true');
     const from=100*(lane+.5)/lanes.length,to=100*(nextLane+.5)/lanes.length;
     const nsvg='http://www.w3.org/2000/svg';
     const svg=document.createElementNS(nsvg,'svg');
     svg.setAttribute('viewBox','0 0 100 30');svg.setAttribute('preserveAspectRatio','none');
     const line=document.createElementNS(nsvg,'path');
     line.setAttribute('d','M'+from+' 0 V14 H'+to+' V30');svg.append(line);
     const tip=document.createElement('i');tip.style.left=to+'%';
     connector.append(svg,tip);row.append(connector);
   }
 }
 chart.append(sequence);
}
function pickOperation(){
 const i=Number(el('operation').value);el('scenario').replaceChildren(...Object.keys(cases[i].paths).map(name=>new Option(name,name)));
 el('workflow').value=i;
 el('flowScenario').replaceChildren(...Object.keys(cases[i].paths).map(name=>new Option(name,name)));
 showWorkflow();pickScenario();
}
cases.forEach((c,i)=>el('operation').add(new Option('NV'+(i+1)+' · '+workflows[i].title,i)));
el('operation').onchange=pickOperation;
el('scenario').onchange=pickScenario;
el('flowScenario').onchange=()=>{el('scenario').value=el('flowScenario').value;pickScenario();};
el('prev').onclick=()=>go(position-1);el('next').onclick=()=>go(position+1);el('reset').onclick=()=>go(-1);
el('play').onclick=()=>{if(timer){stop();renderLab();}else run();};
el('speed').onchange=()=>{if(timer){stop();timer=setInterval(()=>{position++;if(position===getPath().length-1)stop();renderLab();},Number(el('speed').value));}};
el('workflow').onchange=()=>{el('operation').value=el('workflow').value;pickOperation();};
el('operation').value=6;pickOperation();

// Each analysis entry uses the same NV number as its workflow and simulation.
const analysisNotes = [
 ['Quản trị viên','Tạo hồ sơ bằng mã cửa và vị trí lắp. Cửa mới ở trạng thái offline cho đến khi thiết bị báo kết nối.'],
 ['Người lắp đặt','Khi cấp nguồn, Uno đưa servo về vị trí khóa và kiểm tra đầu đọc. LCD báo kết quả để người lắp đặt biết có thể thử vân tay hay cần kiểm tra lại mạch.'],
 ['Người lắp đặt','Dùng điện thoại mở cổng cấu hình của ESP32 tại cửa. Thiết bị nhận thông tin mạng, lưu cấu hình broker và thử kết nối MQTT.'],
 ['Quản trị viên','Gửi mạng Wi-Fi mới từ dashboard khi cửa đang online. ESP32 thử mạng mới và quay về mạng cũ nếu không kết nối được.'],
 ['Quản trị viên','Phân quyền sử dụng cửa và quản lý mẫu vân tay. Sơ đồ minh họa phần đăng ký tại cửa: xác thực PIN, chọn ID rồi đặt cùng một ngón tay hai lần.'],
 ['Người dùng hoặc quản trị viên','Gửi thông tin đăng nhập để Flask đối chiếu với tài khoản trong SQLite. Khi hợp lệ, máy chủ mở phiên và lưu vai trò người dùng.'],
 ['Người đứng tại cửa','Uno kiểm tra vân tay hoặc PIN ngay tại cửa. Trong mô phỏng quét vân tay, ID khớp dẫn tới mở chốt và ghi nhật ký; ID lạ bị bỏ qua trong firmware.'],
 ['Người giám sát','Mở dashboard để tải trạng thái và nhật ký hiện có. Các lượt mới đến qua Socket.IO; khi kết nối lại, giao diện tải lại dữ liệu.'],
 ['Quản trị viên','Gửi lệnh khóa hoặc mở cửa và theo dõi phản hồi theo mã lệnh. Nếu máy chủ chưa nhận ACK sau 5 giây, dashboard báo quá hạn.'],
 ['Người giám sát','Tra cứu các lượt truy cập đã lưu. Dashboard trong mã nguồn đếm lượt thành công và thất bại từ tối đa 200 bản ghi gần nhất để cập nhật biểu đồ.'],
 ['Người giám sát','Theo dõi bản tin trạng thái của ESP32. Khi thiết bị ngắt kết nối đột ngột, broker phát Last Will để máy chủ và dashboard cập nhật trạng thái offline.'],
 ['ESP32','Khi đường truyền phục hồi, ESP32 kết nối lại broker, báo online và đăng ký lại các topic nhận lệnh điều khiển cửa và đổi Wi-Fi.'],
 ['Uno và máy chủ','Uno báo lỗi khi AS608 không phản hồi. Máy chủ ghi từng lỗi và phát cảnh báo từ lần lỗi liên tiếp thứ ba; lượt truy cập hợp lệ đặt lại bộ đếm.']
];
function renderAnalysis(){
 const groups=[['Thiết lập và cấu hình',0,5],['Vận hành cửa và ứng dụng',5,10],['Phát hiện và phục hồi sự cố',10,13]];
 for(const [group,start,end] of groups){
   const heading=document.createElement('h3');heading.textContent=group;
   const cards=document.createElement('div');cards.className='analysis-cards';
   for(let i=start;i<end;i++){
     const link=document.createElement('a');link.className='analysis-card';link.href='#quy-trinh/nv'+(i+1);
     const label=document.createElement('small');label.textContent='NV'+(i+1)+' · '+analysisNotes[i][0];
     const title=document.createElement('strong');title.textContent=workflows[i].title;
     const note=document.createElement('span');note.textContent=analysisNotes[i][1];
     const action=document.createElement('b');action.textContent='Xem sơ đồ →';
     link.append(label,title,note,action);cards.append(link);
     link.addEventListener('click',()=>{if(location.hash===link.hash)openAnalysisRoute();});
   }
   el('analysisGroups').append(heading,cards);
 }
}
function openAnalysisRoute(){
 const match=/^#quy-trinh\/nv(\d+)$/.exec(location.hash);
 if(!match)return;
 const index=Number(match[1])-1;
 if(!cases[index])return;
 el('operation').value=index;pickOperation();
 el('processHeading').focus({preventScroll:true});
 el('quy-trinh').scrollIntoView({block:'start'});
}
el('workflow').addEventListener('change',()=>{
 if(location.hash.startsWith('#quy-trinh/nv'))location.replace('#quy-trinh/nv'+(Number(el('workflow').value)+1));
});
renderAnalysis();
window.addEventListener('hashchange',openAnalysisRoute);
openAnalysisRoute();
