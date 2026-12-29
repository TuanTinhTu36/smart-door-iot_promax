const el = id => document.getElementById(id);
const node = (name, sub) => '<div class="node"><strong>'+name+'</strong><span>'+sub+'</span></div>';
const edge = label => '<span class="edge">'+label+'</span>';
const chain = (...parts) => '<div class="chain">'+parts.join('')+'</div>';
const pins = [
  ['AS608','D11 / D12','Đọc và đối chiếu vân tay'],['Keypad 3×4','D2–D8','Nhập PIN tại cửa'],
  ['LCD I²C','A4 / A5','Hiển thị hướng dẫn'],['Buzzer','D9','Phản hồi bằng âm thanh'],
  ['Servo','D10','Nhận lệnh khóa hoặc nhả chốt'],['ESP32','A0 (RX) / A1 (TX)','Trao đổi UART với TX2 / RX2 trên ESP32']
];
const models = {
  'Thiết bị & truyền thông': '<h3>Đường truyền từ cửa đến dashboard</h3><p>Kiến trúc phần cứng trong báo cáo sơ bộ. Sự kiện xác thực đi từ cửa lên web, lệnh điều khiển đi theo chiều ngược lại.</p>'+chain(node('Arduino Uno','AS608 · PIN · servo'),edge('⇄ UART'),node('ESP32','Wi-Fi'),edge('⇄ MQTT'),node('Mosquitto','Broker'),edge('⇄ MQTT'),node('Flask','SQLite'),edge('⇄ Socket.IO'),node('Dashboard','Trình duyệt'))+'<details><summary>Kết nối tín hiệu trên Arduino Uno</summary><table><thead><tr><th>Thiết bị</th><th>Chân Uno</th><th>Chức năng</th></tr></thead><tbody>'+pins.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></details>',
  'Bản mô phỏng Node.js': '<h3>Quản lý cửa SIM01 và SIM02</h3>'+chain(node('Giao diện web','Chọn cửa và thao tác'),edge('⇄ HTTP / JSON'),node('Node.js','Xử lý yêu cầu'),edge('⇄ SQL'),node('PostgreSQL','Lưu dữ liệu theo cửa'))+'<p>Giao diện đọc danh sách cửa, mẫu vân tay và nhật ký qua GET /api/doors. Khi người dùng thêm mẫu, điều khiển servo hoặc đổi Wi-Fi, giao diện gửi POST /api/actions. Máy chủ ghi kết quả mô phỏng vào cơ sở dữ liệu.</p>',
  'Dữ liệu bản Node.js': '<h3>Quan hệ giữa 7 bảng PostgreSQL</h3><p>Mỗi dòng nối bảng cha với bảng chứa khóa ngoại trong chương trình cuối.</p>'+[
    ['doors','door_id','fingerprint_enrollments · access_events · health_samples · device_commands · door_permissions'],
    ['app_users','user_id','door_permissions · device_commands (requested_by)'],
    ['fingerprint_enrollments','door_id + enrollment_id','access_events (nếu lượt quét có mẫu liên kết)']
  ].map(([a,k,b])=>chain(node(a,'Một bản ghi'),edge('1 → nhiều'),node(b,k))).join('')
};
function showModel(name){
  if(name==='Thiết bị & truyền thông') showOverview();
  else el('architecture').innerHTML=models[name];
  for(const b of el('models').children)b.setAttribute('aria-pressed',String(b.textContent===name));
}
Object.keys(models).forEach(name=>{
  const b=document.createElement('button'); b.textContent=name; b.onclick=()=>showModel(name); el('models').append(b);
});
showModel(Object.keys(models)[0]);
workflows.forEach((w,i)=>el('workflow').add(new Option('NV'+(i+1)+' · '+w.title,i)));
function list(id,items){
  el(id).replaceChildren(...items.map(s=>{const li=document.createElement('li');li.textContent=s;return li;}));
}
function showWorkflow(){
  const w=workflows[el('workflow').value];list('flow',w.steps);list('errors',w.errors);el('test').textContent='Kiểm thử đạt khi: '+w.test;
}
el('workflow').value=6;el('workflow').onchange=showWorkflow;showWorkflow();

