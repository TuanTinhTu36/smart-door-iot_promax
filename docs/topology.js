// Coordinates are shared by the overview and the step-by-step simulator.
const devices={
 finger:[85,92,'AS608','Đầu đọc vân tay'],key:[85,165,'Keypad','Nhập PIN và ID'],
 lcd:[85,238,'LCD & buzzer','Phản hồi tại cửa'],servo:[85,311,'Servo','Điều khiển chốt'],
 uno:[290,199,'Arduino Uno','Xác thực tại chỗ'],esp:[493,199,'ESP32','UART ↔ MQTT'],
 phone:[493,92,'Điện thoại','Cổng cấu hình'],router:[493,311,'Router Wi-Fi','Kết nối Internet'],
 mq:[710,311,'Mosquitto','Broker MQTT'],api:[710,199,'Flask','API & Socket.IO'],
 db:[925,199,'SQLite','smart_door.db'],web:[710,92,'Dashboard','Trình duyệt web']
};
const connections=[
 ['finger','uno','Serial','#985820','M150 92 H183 V172 H223'],['key','uno','GPIO','#a34466','M150 165 H174 V185 H223'],
 ['lcd','uno','I²C / GPIO','#a34466','M150 238 H174 V212 H223'],['servo','uno','PWM','#a34466','M150 311 H183 V225 H223'],
 ['uno','esp','UART','#985820','M357 199 H426'],['phone','esp','Wi-Fi AP','#4076a2','M493 119 V172'],
 ['esp','router','Wi-Fi','#4076a2','M493 226 V284'],['router','mq','MQTT','#77559b','M560 311 H643'],
 ['mq','api','MQTT','#77559b','M710 284 V226'],['api','db','SQL','#59677c','M777 199 H858'],
 ['api','web','HTTP / Socket.IO','#17785d','M710 172 V119']
];
const flowFilters={
 'Toàn hệ thống':null,'Quét vân tay':['finger','uno','servo','esp','router','mq','api','db','web'],
 'Lệnh mở cửa':['web','api','db','mq','router','esp','uno','servo'],
 'Cấu hình tại cửa':['phone','esp','router'],'Đổi Wi-Fi':['web','api','mq','router','esp','db'],
 'Tra cứu lịch sử':['web','api','db']
};
function topology(target, nodes, overview=false){
 const visible=id=>!nodes||nodes.includes(id);
 const labels=[[185,82],[181,156],[180,251],[184,326],[392,189],[548,151],[528,262],[600,302],[744,260],[818,190],[781,151]];
 const wires=connections.map(([a,b,label,color,d],i)=>{
   const active=visible(a)&&visible(b)&&(overview||Math.abs(nodes.indexOf(a)-nodes.indexOf(b))===1);
   const [x,y]=labels[i];
   const direction=nodes&&nodes.indexOf(a)>nodes.indexOf(b)?'start':'end';
   const arrow=!overview&&active?' marker-'+direction+'="url(#signalArrow)"':'';
   return '<g class="netwire '+(active?'':'dim')+'"><title>'+devices[a][2]+' ↔ '+devices[b][2]+' · '+label+'</title><path d="'+d+'" stroke="'+color+'"'+arrow+'/>'+'<text x="'+x+'" y="'+y+'" fill="'+color+'">'+label+'</text></g>';
 }).join('');
 const boxes=Object.entries(devices).map(([id,[x,y,name,sub]])=>{
   const active=visible(id);
   return '<g class="equipment '+(active?'':'dim')+'"><title>'+name+' · '+sub+'</title><rect x="'+(x-65)+'" y="'+(y-25)+'" width="130" height="50" rx="8"/><text x="'+x+'" y="'+(y-2)+'">'+name+'</text><text class="caption" x="'+x+'" y="'+(y+16)+'">'+sub+'</text></g>';
 }).join('');
 const zone=(x,y,w,h,name)=>'<rect class="zone" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13"/><text class="zlabel" x="'+(x+15)+'" y="'+(y+23)+'">'+name+'</text>';
 target.innerHTML='<svg viewBox="0 0 1015 366" role="img" aria-label="Sơ đồ hệ thống khóa cửa. '+(nodes||Object.keys(devices)).map(id=>devices[id][2]).join(', ')+'">'+(overview?'':'<defs><marker id="signalArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#204d40"/></marker></defs>')+zone(4,15,580,340,'TẠI CỬA')+zone(606,15,402,108,'PHÍA NGƯỜI DÙNG')+zone(606,142,402,213,'MÁY CHỦ')+wires+boxes+'</svg>';
}
function showOverview(){
 el('architecture').innerHTML='<div class="choices" id="filters"></div><div id="overviewDiagram" class="mapscroll overview"></div><p id="flowDetail"></p><details><summary>Đấu nối trên Arduino Uno</summary><table><thead><tr><th>Thiết bị</th><th>Chân Uno</th><th>Chức năng</th></tr></thead><tbody>'+pins.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></details>';
 const details=['Uno xác thực tại cửa. ESP32 chuyển bản tin qua Mosquitto đến Flask. Dashboard gọi API và nhận cập nhật qua Socket.IO.','AS608 trả ID cho Uno. Uno mở chốt và gửi kết quả qua ESP32 để Flask ghi nhật ký.','Dashboard gửi yêu cầu đến Flask. Lệnh qua MQTT và UART tới Uno, phản hồi mang cùng mã lệnh quay về máy chủ.','Điện thoại truy cập cổng cấu hình WiFiManager trên ESP32 để thiết lập mạng tại cửa.','Flask phát cấu hình Wi-Fi đến ESP32. Thiết bị thử kết nối và có thể quay về mạng cũ.','Dashboard yêu cầu dữ liệu gần nhất. Flask đọc SQLite và trả về tối đa 200 lượt.'];
 Object.keys(flowFilters).forEach((name,i)=>{
  const button=document.createElement('button');button.textContent=name;
  button.onclick=()=>{for(const b of el('filters').children)b.setAttribute('aria-pressed',String(b===button));topology(el('overviewDiagram'),flowFilters[name],true);el('flowDetail').textContent=details[i];};
  el('filters').append(button);
 });el('filters').firstChild.click();
}
