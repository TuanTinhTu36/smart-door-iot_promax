const sourceSteps = {
 "add": {
  "route": [
   "web",
   "api"
  ],
  "title": "Gửi hồ sơ thiết bị",
  "key": "device_code",
  "value": "door_02",
  "note": "Web gửi mã cửa và vị trí đến POST /api/devices.",
  "file": "source frontEnd..rtf",
  "fn": "onAddDevice",
  "lo": 134,
  "active": 136,
  "lines": [
   "async function onAddDevice() {",
   "  const device_code = document.getElementById(\"d-code\").value, location = document.getElementById(\"d-loc\").value;",
   "  const res = await fetch(\"/api/devices\", { method: \"POST\", headers: {\"Content-Type\":\"application/json\"}, body: JSON.stringify({device_code, location}) });",
   "  const d = await res.json(); document.getElementById(\"d-msg\").textContent = res.ok ? \"Thêm thành công!\" : d.error;",
   "}"
  ]
 },
 "role": {
  "route": [
   "api"
  ],
  "title": "Kiểm tra quyền",
  "key": "role",
  "value": "admin",
  "note": "Flask kiểm tra vai trò của phiên trước khi ghi dữ liệu.",
  "file": "source backend..rtf",
  "fn": "postDevice",
  "lo": 236,
  "active": 239,
  "lines": [
   "@app.route(\"/api/devices\", methods=[\"POST\"])",
   "@login_required",
   "def postDevice():",
   "    if session.get(\"role\") != \"admin\":",
   "        return jsonify({\"error\": \"Forbidden\"}), 403",
   "    body = request.get_json() or {}",
   "    code = body.get(\"device_code\", \"\").strip()",
   "    loc  = body.get(\"location\", \"\").strip()",
   "    if not code:",
   "        return jsonify({\"error\": \"Ma thiet bi rong\"}), 400"
  ]
 },
 "insert": {
  "route": [
   "api",
   "db"
  ],
  "title": "Thêm cửa vào SQLite",
  "key": "is_online",
  "value": 0,
  "note": "Thiết bị mới được tạo ở trạng thái offline cho đến khi nhận bản tin trạng thái.",
  "file": "source backend..rtf",
  "fn": "postDevice",
  "lo": 246,
  "active": 248,
  "lines": [
   "    conn = get_db()",
   "    try:",
   "        conn.execute(\"INSERT INTO devices (device_code, location, is_online) VALUES (?, ?, 0)\", (code, loc))",
   "        conn.commit()",
   "    except sqlite3.IntegrityError:",
   "        conn.close()",
   "        return jsonify({\"error\": \"Ma thiet bi da ton tai\"}), 409",
   "    conn.close()",
   "    return jsonify({\"ok\": True, \"device_code\": code}), 201"
  ]
 },
 "added": {
  "route": [
   "api",
   "web"
  ],
  "title": "Hiện kết quả",
  "key": "http_status",
  "value": 201,
  "note": "Dashboard báo thêm thiết bị thành công.",
  "file": "source frontEnd..rtf",
  "fn": "onAddDevice",
  "lo": 134,
  "active": 137,
  "lines": [
   "async function onAddDevice() {",
   "  const device_code = document.getElementById(\"d-code\").value, location = document.getElementById(\"d-loc\").value;",
   "  const res = await fetch(\"/api/devices\", { method: \"POST\", headers: {\"Content-Type\":\"application/json\"}, body: JSON.stringify({device_code, location}) });",
   "  const d = await res.json(); document.getElementById(\"d-msg\").textContent = res.ok ? \"Thêm thành công!\" : d.error;",
   "}"
  ]
 },
 "duplicate": {
  "route": [
   "api",
   "db"
  ],
  "title": "Mã cửa đã tồn tại",
  "key": "http_status",
  "value": 409,
  "note": "SQLite từ chối mã trùng. Flask trả lỗi cho dashboard.",
  "file": "source backend..rtf",
  "fn": "postDevice",
  "lo": 246,
  "active": 250,
  "lines": [
   "    conn = get_db()",
   "    try:",
   "        conn.execute(\"INSERT INTO devices (device_code, location, is_online) VALUES (?, ?, 0)\", (code, loc))",
   "        conn.commit()",
   "    except sqlite3.IntegrityError:",
   "        conn.close()",
   "        return jsonify({\"error\": \"Ma thiet bi da ton tai\"}), 409",
   "    conn.close()",
   "    return jsonify({\"ok\": True, \"device_code\": code}), 201"
  ]
 },
 "boot": {
  "route": [
   "uno",
   "servo"
  ],
  "title": "Khóa chốt khi bật nguồn",
  "key": "servo_angle",
  "value": 0,
  "note": "Uno phát xung về góc khóa và ngắt điều khiển servo.",
  "file": "source arduino.rtf",
  "fn": "setup",
  "lo": 46,
  "active": 46,
  "lines": [
   "  myServo.attach(servoPin); myServo.write(0); delay(500); myServo.detach();",
   "  pinMode(buzzerPin, OUTPUT);",
   "",
   "  mySerial.listen();",
   "  finger.begin(57600);"
  ]
 },
 "verify": {
  "route": [
   "finger",
   "uno",
   "lcd"
  ],
  "title": "Kiểm tra đầu đọc",
  "key": "lcd",
  "value": "Van tay OK!",
  "note": "AS608 phản hồi. LCD hiển thị kết quả kiểm tra.",
  "file": "source arduino.rtf",
  "fn": "setup",
  "lo": 49,
  "active": 53,
  "lines": [
   "  mySerial.listen();",
   "  finger.begin(57600);",
   "  delay(100);",
   "  lcd.setCursor(0, 1);",
   "  if (finger.verifyPassword()) { lcd.print(\"Van tay OK!  \"); }",
   "  else { lcd.print(\"Loi van tay! \"); espSerial.println(\"E,SENSOR\"); }",
   "  delay(2000); lcd.clear();",
   "  espSerial.listen();"
  ]
 },
 "broken": {
  "route": [
   "finger",
   "uno",
   "lcd"
  ],
  "title": "Đầu đọc mất phản hồi",
  "key": "uart",
  "value": "E,SENSOR",
  "note": "Uno hiển thị lỗi và gửi bản tin lỗi qua UART.",
  "file": "source arduino.rtf",
  "fn": "setup",
  "lo": 49,
  "active": 54,
  "lines": [
   "  mySerial.listen();",
   "  finger.begin(57600);",
   "  delay(100);",
   "  lcd.setCursor(0, 1);",
   "  if (finger.verifyPassword()) { lcd.print(\"Van tay OK!  \"); }",
   "  else { lcd.print(\"Loi van tay! \"); espSerial.println(\"E,SENSOR\"); }",
   "  delay(2000); lcd.clear();",
   "  espSerial.listen();"
  ]
 },
 "serial": {
  "route": [
   "uno",
   "esp"
  ],
  "title": "Mở cổng nối tiếp",
  "key": "baud",
  "value": 9600,
  "note": "ESP32 cấu hình UART với chân RX16 và TX17.",
  "file": "source esp32.rtf",
  "fn": "setup",
  "lo": 178,
  "active": 181,
  "lines": [
   "void setup() {",
   "  Serial.begin(115200);",
   "  pinMode(TRIGGER_PIN, INPUT_PULLUP);",
   "  UnoSerial.begin(9600, SERIAL_8N1, 16, 17);"
  ]
 },
 "portal": {
  "route": [
   "phone",
   "esp"
  ],
  "title": "Cấu hình Wi-Fi tại chỗ",
  "key": "portal_timeout_s",
  "value": 180,
  "note": "WiFiManager thử mạng đã lưu và mở cổng cấu hình khi cần. Mật khẩu điểm truy cập đã được ẩn.",
  "file": "source esp32.rtf",
  "fn": "setup",
  "lo": 189,
  "active": 198,
  "lines": [
   "  WiFiManagerParameter p_server(\"server\", \"MQTT Broker IP\", mqtt_server, 40);",
   "  WiFiManagerParameter p_port(\"port\", \"MQTT Port\", mqtt_port, 6);",
   "  WiFiManagerParameter p_user(\"user\", \"MQTT Username\", mqtt_user, 32);",
   "  WiFiManagerParameter p_pass(\"pass\", \"MQTT Password\", mqtt_pass, 32);",
   "",
   "  wm.setSaveConfigCallback(saveConfigCallback);",
   "  wm.addParameter(&p_server); wm.addParameter(&p_port); wm.addParameter(&p_user); wm.addParameter(&p_pass);",
   "  wm.setConfigPortalTimeout(180);",
   "",
   "  if (!wm.autoConnect(\"IoT_Nhom_Config\", \"••••••••\")) { delay(2000); ESP.restart(); }"
  ]
 },
 "save": {
  "route": [
   "esp"
  ],
  "title": "Lưu thông số broker",
  "key": "namespace",
  "value": "iot-config",
  "note": "Nếu người dùng lưu cấu hình, ESP32 ghi các thông số MQTT vào Preferences.",
  "file": "source esp32.rtf",
  "fn": "setup",
  "lo": 200,
  "active": 203,
  "lines": [
   "  if (shouldSaveConfig) {",
   "    strcpy(mqtt_server, p_server.getValue()); strcpy(mqtt_port, p_port.getValue());",
   "    strcpy(mqtt_user, p_user.getValue()); strcpy(mqtt_pass, p_pass.getValue());",
   "    preferences.putString(\"mqtt_server\", mqtt_server); preferences.putString(\"mqtt_port\", mqtt_port);",
   "    preferences.putString(\"mqtt_user\", mqtt_user); preferences.putString(\"mqtt_pass\", mqtt_pass);",
   "  }",
   "  preferences.end();"
  ]
 },
 "restart": {
  "route": [
   "esp"
  ],
  "title": "Hết thời gian cấu hình",
  "key": "restart",
  "value": true,
  "note": "autoConnect trả về false. ESP32 đợi hai giây rồi khởi động lại.",
  "file": "source esp32.rtf",
  "fn": "setup",
  "lo": 194,
  "active": 198,
  "lines": [
   "  wm.setSaveConfigCallback(saveConfigCallback);",
   "  wm.addParameter(&p_server); wm.addParameter(&p_port); wm.addParameter(&p_user); wm.addParameter(&p_pass);",
   "  wm.setConfigPortalTimeout(180);",
   "",
   "  if (!wm.autoConnect(\"IoT_Nhom_Config\", \"••••••••\")) { delay(2000); ESP.restart(); }"
  ]
 },
 "wreq": {
  "route": [
   "web",
   "api"
  ],
  "title": "Gửi tên mạng mới",
  "key": "ssid",
  "value": "Lab-B",
  "note": "Dashboard gửi yêu cầu đổi Wi-Fi đến Flask.",
  "file": "source frontEnd..rtf",
  "fn": "changeWifi",
  "lo": 129,
  "active": 131,
  "lines": [
   "async function changeWifi() {",
   "  const ssid = document.getElementById(\"w-ssid\").value, pass = document.getElementById(\"w-pass\").value;",
   "  const res = await fetch(\"/api/wifi/change\", { method: \"POST\", headers: {\"Content-Type\":\"application/json\"}, body: JSON.stringify({device_id: DEVICE_ID, ssid, pass}) });",
   "  const d = await res.json(); document.getElementById(\"w-msg\").textContent = res.ok ? \"Đã gửi yêu cầu (90s)...\" : d.error;",
   "}"
  ]
 },
 "wsend": {
  "route": [
   "api",
   "mq",
   "esp"
  ],
  "title": "Phát cấu hình qua broker",
  "key": "retain",
  "value": false,
  "note": "Máy chủ gửi cấu hình đến topic wifi của cửa.",
  "file": "source backend..rtf",
  "fn": "publishWifi",
  "lo": 114,
  "active": 115,
  "lines": [
   "def publishWifi(device_id, req_id, ssid, password):",
   "    mqtt_client.publish(f\"door/{device_id}/wifi\", json.dumps({\"ssid\": ssid, \"pass\": password}), qos=1, retain=False)",
   "    def check_wifi():",
   "        time.sleep(90)",
   "        conn = get_db()",
   "        row = conn.execute(\"SELECT status FROM wifi_requests WHERE id=?\", (req_id,)).fetchone()"
  ]
 },
 "wtry": {
  "route": [
   "esp",
   "router"
  ],
  "title": "Thử mạng mới",
  "key": "isSwitchingWifi",
  "value": true,
  "note": "ESP32 giữ thông tin mạng cũ trước khi thử kết nối mới.",
  "file": "source esp32.rtf",
  "fn": "xuLyTinNhanMQTT",
  "lo": 85,
  "active": 93,
  "lines": [
   "    if (s.length() > 0) {",
   "      oldSsid = WiFi.SSID();",
   "      oldPass = WiFi.psk();",
   "      newSsid = s;",
   "      newPass = p;",
   "      isSwitchingWifi = true;",
   "      wifiSwitchStart = millis();",
   "      WiFi.disconnect();",
   "      WiFi.begin(newSsid.c_str(), newPass.c_str());",
   "    }"
  ]
 },
 "wok": {
  "route": [
   "esp",
   "router",
   "mq"
  ],
  "title": "Gửi xác nhận nếu MQTT còn nối",
  "key": "ok",
  "value": true,
  "note": "Trong tình huống này Wi-Fi đã kết nối và MQTT sẵn sàng tại lúc kiểm tra.",
  "file": "source esp32.rtf",
  "fn": "loop",
  "lo": 215,
  "active": 219,
  "lines": [
   "  kiemTraNutResetConfig();",
   "  if (isSwitchingWifi) {",
   "    if (WiFi.status() == WL_CONNECTED) {",
   "      isSwitchingWifi = false;",
   "      if (mqttClient.connected()) publishWifiAck(true, \"switched\");",
   "    } else if (millis() - wifiSwitchStart > 20000) {",
   "      isSwitchingWifi = false;",
   "      WiFi.disconnect(); WiFi.begin(oldSsid.c_str(), oldPass.c_str());",
   "      if (mqttClient.connected()) publishWifiAck(false, \"rollback\");"
  ]
 },
 "wdb": {
  "route": [
   "mq",
   "api",
   "db"
  ],
  "title": "Ghi nhận phản hồi",
  "key": "status",
  "value": "success",
  "note": "Flask cập nhật yêu cầu đang chờ theo phản hồi wifi_ack.",
  "file": "source backend..rtf",
  "fn": "on_message",
  "lo": 179,
  "active": 181,
  "lines": [
   "    elif kind == \"wifi_ack\":",
   "        ok = bool(data.get(\"ok\"))",
   "        conn.execute(\"UPDATE wifi_requests SET status=? WHERE device_id=? AND status='pending'\",",
   "                     (\"success\" if ok else \"rollback\", device_id))",
   "        conn.commit()",
   "        socketio.emit(\"wifi_ack\", {\"device_id\": device_id, \"ok\": ok, \"msg\": data.get(\"msg\", \"\")})"
  ]
 },
 "rollback": {
  "route": [
   "esp",
   "router"
  ],
  "title": "Quay về mạng cũ",
  "key": "elapsed_ms",
  "value": 20001,
  "note": "Quá 20 giây chưa kết nối, ESP32 thử lại mạng cũ.",
  "file": "source esp32.rtf",
  "fn": "loop",
  "lo": 217,
  "active": 222,
  "lines": [
   "    if (WiFi.status() == WL_CONNECTED) {",
   "      isSwitchingWifi = false;",
   "      if (mqttClient.connected()) publishWifiAck(true, \"switched\");",
   "    } else if (millis() - wifiSwitchStart > 20000) {",
   "      isSwitchingWifi = false;",
   "      WiFi.disconnect(); WiFi.begin(oldSsid.c_str(), oldPass.c_str());",
   "      if (mqttClient.connected()) publishWifiAck(false, \"rollback\");",
   "    }"
  ]
 },
 "wtimeout": {
  "route": [
   "api",
   "db"
  ],
  "title": "Hết hạn chờ phản hồi",
  "key": "status",
  "value": "rollback",
  "note": "Nếu sau 90 giây yêu cầu vẫn pending, Flask đánh dấu rollback.",
  "file": "source backend..rtf",
  "fn": "check_wifi",
  "lo": 116,
  "active": 121,
  "lines": [
   "    def check_wifi():",
   "        time.sleep(90)",
   "        conn = get_db()",
   "        row = conn.execute(\"SELECT status FROM wifi_requests WHERE id=?\", (req_id,)).fetchone()",
   "        if row and row[\"status\"] == \"pending\":",
   "            conn.execute(\"UPDATE wifi_requests SET status='rollback' WHERE id=?\", (req_id,))",
   "            conn.commit()",
   "            socketio.emit(\"wifi_ack\", {\"device_id\": device_id, \"ok\": False, \"msg\": \"Timeout 90s - rollback\"})",
   "        conn.close()"
  ]
 },
 "slot": {
  "route": [
   "key",
   "uno"
  ],
  "title": "Chọn ID mẫu",
  "key": "id",
  "value": 8,
  "note": "Sau khi xác thực bằng PIN, người dùng nhập ô nhớ cho mẫu mới.",
  "file": "source arduino.rtf",
  "fn": "enrollFingerprintRoutine",
  "lo": 137,
  "active": 141,
  "lines": [
   "void enrollFingerprintRoutine() {",
   "  tone(buzzerPin, 1500, 400); lcd.clear(); lcd.print(\"THEM VT-NHAP MK:\");",
   "  if (receiveKeypadInput(true) != pass_hien_tai) { lcd.clear(); lcd.print(\"Sai MK! Tu choi\"); beepError(); delay(2000); lcd.clear(); return; }",
   "  lcd.clear(); lcd.print(\"Nhap ID (1-6):\");",
   "  int id = receiveKeypadInput(false).toInt();",
   "  if (id < 1 || id > 127) { lcd.clear(); lcd.print(\"ID khong hop le!\"); beepError(); delay(2000); lcd.clear(); return; }",
   "  mySerial.listen();"
  ]
 },
 "pair": {
  "route": [
   "finger",
   "uno"
  ],
  "title": "Ghép hai ảnh vân tay",
  "key": "id",
  "value": 8,
  "note": "AS608 chuyển ảnh lần hai và tạo mẫu từ hai lần đặt tay.",
  "file": "source arduino.rtf",
  "fn": "enrollFingerprintRoutine",
  "lo": 145,
  "active": 151,
  "lines": [
   "  while (p != FINGERPRINT_OK) { p = finger.getImage(); if (keypad.getKey() == '*') { lcd.clear(); return; } }",
   "  if (finger.image2Tz(1) != FINGERPRINT_OK) { lcd.clear(); lcd.print(\"Loi hinh anh 1\"); beepError(); delay(2000); lcd.clear(); return; }",
   "  lcd.clear(); lcd.print(\"Nhac ngon tay ra\"); tone(buzzerPin, 1000, 100); delay(2000);",
   "  while (finger.getImage() != FINGERPRINT_NOFINGER) {}",
   "  p = -1; lcd.clear(); lcd.print(\"Dat lai ngon tay\");",
   "  while (p != FINGERPRINT_OK) { p = finger.getImage(); }",
   "  if (finger.image2Tz(2) != FINGERPRINT_OK || finger.createModel() != FINGERPRINT_OK) { lcd.clear(); lcd.print(\"Loi tao mau!\"); beepError(); delay(2000); lcd.clear(); return; }",
   "  if (finger.storeModel(id) == FINGERPRINT_OK) { lcd.clear(); lcd.print(\"Them VT OK!\"); lcd.setCursor(0,1); lcd.print(\"ID Luu: \"); lcd.print(id); beepSuccess(); }"
  ]
 },
 "stored": {
  "route": [
   "uno",
   "finger"
  ],
  "title": "Lưu mẫu trên AS608",
  "key": "stored",
  "value": true,
  "note": "Đầu đọc lưu mẫu tại ID đã chọn. LCD báo thành công.",
  "file": "source arduino.rtf",
  "fn": "enrollFingerprintRoutine",
  "lo": 149,
  "active": 152,
  "lines": [
   "  p = -1; lcd.clear(); lcd.print(\"Dat lai ngon tay\");",
   "  while (p != FINGERPRINT_OK) { p = finger.getImage(); }",
   "  if (finger.image2Tz(2) != FINGERPRINT_OK || finger.createModel() != FINGERPRINT_OK) { lcd.clear(); lcd.print(\"Loi tao mau!\"); beepError(); delay(2000); lcd.clear(); return; }",
   "  if (finger.storeModel(id) == FINGERPRINT_OK) { lcd.clear(); lcd.print(\"Them VT OK!\"); lcd.setCursor(0,1); lcd.print(\"ID Luu: \"); lcd.print(id); beepSuccess(); }",
   "  else { lcd.clear(); lcd.print(\"Loi luu bo nho\"); beepError(); }",
   "  delay(3000); lcd.clear();"
  ]
 },
 "badpair": {
  "route": [
   "finger",
   "uno",
   "lcd"
  ],
  "title": "Không ghép được mẫu",
  "key": "lcd",
  "value": "Loi tao mau!",
  "note": "Uno báo lỗi rồi thoát trước lệnh lưu mẫu.",
  "file": "source arduino.rtf",
  "fn": "enrollFingerprintRoutine",
  "lo": 149,
  "active": 151,
  "lines": [
   "  p = -1; lcd.clear(); lcd.print(\"Dat lai ngon tay\");",
   "  while (p != FINGERPRINT_OK) { p = finger.getImage(); }",
   "  if (finger.image2Tz(2) != FINGERPRINT_OK || finger.createModel() != FINGERPRINT_OK) { lcd.clear(); lcd.print(\"Loi tao mau!\"); beepError(); delay(2000); lcd.clear(); return; }",
   "  if (finger.storeModel(id) == FINGERPRINT_OK) { lcd.clear(); lcd.print(\"Them VT OK!\"); lcd.setCursor(0,1); lcd.print(\"ID Luu: \"); lcd.print(id); beepSuccess(); }",
   "  else { lcd.clear(); lcd.print(\"Loi luu bo nho\"); beepError(); }"
  ]
 },
 "login": {
  "route": [
   "web",
   "api",
   "db"
  ],
  "title": "Tra tài khoản",
  "key": "username",
  "value": "user01",
  "note": "Flask đọc tài khoản theo tên đăng nhập trong SQLite.",
  "file": "source backend..rtf",
  "fn": "login",
  "lo": 210,
  "active": 216,
  "lines": [
   "def login():",
   "    error = None",
   "    if request.method == \"POST\":",
   "        u = request.form.get(\"username\", \"\").strip()",
   "        p = request.form.get(\"password\", \"\")",
   "        conn = get_db()",
   "        user = conn.execute(\"SELECT * FROM users WHERE username=?\", (u,)).fetchone()",
   "        conn.close()",
   "        if user and check_password_hash(user[\"password_hash\"], p):"
  ]
 },
 "session": {
  "route": [
   "api",
   "web"
  ],
  "title": "Tạo phiên đăng nhập",
  "key": "role",
  "value": "user",
  "note": "Mật khẩu hợp lệ. Flask lưu mã người dùng và vai trò rồi chuyển đến dashboard.",
  "file": "source backend..rtf",
  "fn": "login",
  "lo": 218,
  "active": 221,
  "lines": [
   "        if user and check_password_hash(user[\"password_hash\"], p):",
   "            session[\"user_id\"] = user[\"id\"]",
   "            session[\"username\"] = user[\"username\"]",
   "            session[\"role\"] = user[\"role\"]",
   "            return redirect(url_for(\"index\"))",
   "        error = \"Sai tai khoan hoac mat khau!\"",
   "    return render_template(\"login.html\", error=error)"
  ]
 },
 "denied": {
  "route": [
   "api",
   "web"
  ],
  "title": "Từ chối đăng nhập",
  "key": "authenticated",
  "value": false,
  "note": "Thông tin không khớp. Trang đăng nhập hiện thông báo lỗi.",
  "file": "source backend..rtf",
  "fn": "login",
  "lo": 218,
  "active": 223,
  "lines": [
   "        if user and check_password_hash(user[\"password_hash\"], p):",
   "            session[\"user_id\"] = user[\"id\"]",
   "            session[\"username\"] = user[\"username\"]",
   "            session[\"role\"] = user[\"role\"]",
   "            return redirect(url_for(\"index\"))",
   "        error = \"Sai tai khoan hoac mat khau!\"",
   "    return render_template(\"login.html\", error=error)"
  ]
 },
 "scan": {
  "route": [
   "finger",
   "uno"
  ],
  "title": "Đối chiếu vân tay",
  "key": "fingerID",
  "value": 8,
  "note": "Đầu đọc tìm được mẫu khớp và trả về ID.",
  "file": "source arduino.rtf",
  "fn": "checkFingerprint",
  "lo": 197,
  "active": 201,
  "lines": [
   "int checkFingerprint() {",
   "  mySerial.listen();",
   "  if (finger.getImage() != FINGERPRINT_OK) return -1;",
   "  if (finger.image2Tz() != FINGERPRINT_OK) return -1;",
   "  if (finger.fingerFastSearch() != FINGERPRINT_OK) return -1;",
   "  return finger.fingerID;",
   "}"
  ]
 },
 "fmsg": {
  "route": [
   "uno",
   "esp"
  ],
  "title": "Gửi kết quả qua UART",
  "key": "uart",
  "value": "F,8,1",
  "note": "Uno báo ID mẫu và kết quả hợp lệ cho ESP32.",
  "file": "source arduino.rtf",
  "fn": "loop",
  "lo": 87,
  "active": 91,
  "lines": [
   "  if (millis() - lastCheckFinger >= 500) {",
   "    lastCheckFinger = millis();",
   "    int fingerID = checkFingerprint();",
   "    if (fingerID > 0) {",
   "      espSerial.println(\"F,\" + String(fingerID) + \",1\");",
   "      unlockDoorAutoLock();",
   "    }",
   "    espSerial.listen();"
  ]
 },
 "open": {
  "route": [
   "uno",
   "servo"
  ],
  "title": "Nhả chốt tại cửa",
  "key": "servo_angle",
  "value": 90,
  "note": "Servo nhận góc mở. Firmware chờ 4 giây trước khi gọi hàm khóa.",
  "file": "source arduino.rtf",
  "fn": "unlockDoorAutoLock",
  "lo": 124,
  "active": 126,
  "lines": [
   "void unlockDoorAutoLock() {",
   "  lcd.clear(); lcd.print(\"Mo Cua...\"); beepSuccess();",
   "  myServo.attach(servoPin); myServo.write(90); delay(500); myServo.detach();",
   "  delay(4000); lockDoorNow(true);",
   "}"
  ]
 },
 "log": {
  "route": [
   "esp",
   "router",
   "mq"
  ],
  "title": "Chuyển sự kiện vân tay",
  "key": "topic",
  "value": "door/door_01/access",
  "note": "ESP32 đóng gói ID, nguồn xác thực và kết quả thành JSON.",
  "file": "source esp32.rtf",
  "fn": "xuLyBanTinUno",
  "lo": 131,
  "active": 139,
  "lines": [
   "  if (line.startsWith(\"F,\")) {",
   "    int c1 = line.indexOf(','), c2 = line.indexOf(',', c1 + 1);",
   "    int fingerId = line.substring(c1 + 1, c2).toInt();",
   "    bool ok      = (line.substring(c2 + 1).toInt() == 1);",
   "    if (ok) doorState = \"unlocked\";",
   "    StaticJsonDocument<160> doc;",
   "    doc[\"finger_id\"] = fingerId; doc[\"ok\"] = ok; doc[\"source\"] = \"finger\";",
   "    char buf[160]; serializeJson(doc, buf);",
   "    if (mqttClient.connected()) mqttClient.publish(TOPIC_ACCESS.c_str(), buf, false);"
  ]
 },
 "record": {
  "route": [
   "mq",
   "api",
   "db"
  ],
  "title": "Ghi lịch sử truy cập",
  "key": "result",
  "value": "success",
  "note": "Flask ghi lượt hợp lệ vào access_logs và phát access_event.",
  "file": "source backend..rtf",
  "fn": "on_message",
  "lo": 158,
  "active": 162,
  "lines": [
   "            countConsecErrors(device_id, False)",
   "            fid = data.get(\"finger_id\", 0)",
   "            method = data.get(\"source\", \"finger\")",
   "            result = \"success\" if data.get(\"ok\") else \"fail\"",
   "            conn.execute(\"INSERT INTO access_logs (device_id, finger_id, method, result, created_at) VALUES (?, ?, ?, ?, ?)\",",
   "                         (device_id, fid, method, result, now))",
   "            conn.commit()",
   "            pushAccess(device_id, {\"finger_id\": fid, \"method\": method, \"result\": result, \"created_at\": now})"
  ]
 },
 "relock": {
  "route": [
   "uno",
   "servo"
  ],
  "title": "Khóa lại",
  "key": "servo_angle",
  "value": 0,
  "note": "Uno đưa servo về vị trí khóa và báo A,0,0.",
  "file": "source arduino.rtf",
  "fn": "lockDoorNow",
  "lo": 130,
  "active": 132,
  "lines": [
   "void lockDoorNow(bool notifyEsp) {",
   "  lcd.clear(); lcd.print(\"Dang Khoa Cua...\");",
   "  myServo.attach(servoPin); myServo.write(0); delay(500); myServo.detach();",
   "  if (notifyEsp) espSerial.println(\"A,0,0\");",
   "  lcd.clear(); lcd.print(\"Da Khoa!\"); delay(1000); lcd.clear();"
  ]
 },
 "miss": {
  "route": [
   "finger",
   "uno"
  ],
  "title": "Không tìm thấy mẫu",
  "key": "fingerID",
  "value": -1,
  "note": "fingerFastSearch thất bại. Hàm trả về -1.",
  "file": "source arduino.rtf",
  "fn": "checkFingerprint",
  "lo": 197,
  "active": 201,
  "lines": [
   "int checkFingerprint() {",
   "  mySerial.listen();",
   "  if (finger.getImage() != FINGERPRINT_OK) return -1;",
   "  if (finger.image2Tz() != FINGERPRINT_OK) return -1;",
   "  if (finger.fingerFastSearch() != FINGERPRINT_OK) return -1;",
   "  return finger.fingerID;",
   "}"
  ]
 },
 "skip": {
  "route": [
   "uno"
  ],
  "title": "Bỏ qua lượt quét",
  "key": "sent",
  "value": false,
  "note": "Firmware chỉ gửi bản tin F khi ID dương. Lượt vân tay lạ này không tạo nhật ký.",
  "file": "source arduino.rtf",
  "fn": "loop",
  "lo": 87,
  "active": 90,
  "lines": [
   "  if (millis() - lastCheckFinger >= 500) {",
   "    lastCheckFinger = millis();",
   "    int fingerID = checkFingerprint();",
   "    if (fingerID > 0) {",
   "      espSerial.println(\"F,\" + String(fingerID) + \",1\");",
   "      unlockDoorAutoLock();",
   "    }",
   "    espSerial.listen();",
   "  }"
  ]
 },
 "latest": {
  "route": [
   "web",
   "api",
   "db"
  ],
  "title": "Lấy nhật ký gần nhất",
  "key": "limit",
  "value": 200,
  "note": "API lấy tối đa 200 bản ghi của thiết bị, sắp xếp từ mới đến cũ.",
  "file": "source backend..rtf",
  "fn": "latest",
  "lo": 258,
  "active": 262,
  "lines": [
   "def latest(device_id):",
   "    conn = get_db()",
   "    dev = conn.execute(\"SELECT * FROM devices WHERE device_code=?\", (device_id,)).fetchone()",
   "    logs = [dict(r) for r in conn.execute(",
   "        \"SELECT * FROM access_logs WHERE device_id=? ORDER BY id DESC LIMIT 200\", (device_id,)",
   "    ).fetchall()]",
   "    conn.close()",
   "    return jsonify({\"device\": dict(dev) if dev else None, \"logs\": logs})"
  ]
 },
 "listen": {
  "route": [
   "web"
  ],
  "title": "Đồng bộ khi kết nối",
  "key": "event",
  "value": "connect",
  "note": "Dashboard gọi syncLatest khi Socket.IO thiết lập lại kết nối.",
  "file": "source frontEnd..rtf",
  "fn": "openSocket",
  "lo": 102,
  "active": 104,
  "lines": [
   "function openSocket() {",
   "  socket = io();",
   "  socket.on(\"connect\", syncLatest);",
   "  socket.on(\"device_status\", d => {",
   "    if (d.device_id !== DEVICE_ID) return;"
  ]
 },
 "push": {
  "route": [
   "api",
   "web"
  ],
  "title": "Thêm lượt mới vào bảng",
  "key": "event",
  "value": "access_event",
  "note": "Dashboard kiểm tra device_id rồi thêm lượt truy cập lên đầu bảng.",
  "file": "source frontEnd..rtf",
  "fn": "openSocket",
  "lo": 110,
  "active": 113,
  "lines": [
   "    document.getElementById(\"door-state\").textContent = d.door;",
   "    document.getElementById(\"dev-seen\").textContent = d.last_seen;",
   "  });",
   "  socket.on(\"access_event\", e => { if (e.device_id === DEVICE_ID) prependLog(e, true); });",
   "  socket.on(\"cmd_ack\", m => {"
  ]
 },
 "sync": {
  "route": [
   "api",
   "web"
  ],
  "title": "Nạp lại bảng nhật ký",
  "key": "device_id",
  "value": "door_01",
  "note": "Giao diện dựng lại bảng bằng danh sách mà API trả về.",
  "file": "source frontEnd..rtf",
  "fn": "syncLatest",
  "lo": 90,
  "active": 92,
  "lines": [
   "  }",
   "  document.getElementById(\"log-body\").innerHTML = \"\";",
   "  accessLogs = data.logs || [];",
   "  accessLogs.forEach(r => prependLog(r, false));",
   "  updateStats();",
   "}"
  ]
 },
 "control": {
  "route": [
   "web",
   "api"
  ],
  "title": "Yêu cầu nhả chốt",
  "key": "action",
  "value": "unlock",
  "note": "Dashboard gửi yêu cầu điều khiển và chờ phản hồi.",
  "file": "source frontEnd..rtf",
  "fn": "onToggleDoor",
  "lo": 123,
  "active": 126,
  "lines": [
   "async function onToggleDoor(action) {",
   "  document.getElementById(\"btn-unlock\").disabled = true; document.getElementById(\"btn-lock\").disabled = true;",
   "  document.getElementById(\"cmd-msg\").textContent = \"Đang chờ phản hồi (5s)...\";",
   "  const res = await fetch(\"/api/door/control\", { method: \"POST\", headers: {\"Content-Type\":\"application/json\"}, body: JSON.stringify({device_id: DEVICE_ID, action}) });",
   "  if (!res.ok) { const d = await res.json(); document.getElementById(\"btn-unlock\").disabled = false; document.getElementById(\"btn-lock\").disabled = false; document.getElementById(\"cmd-msg\").textContent = d.error; }",
   "}"
  ]
 },
 "publish": {
  "route": [
   "api",
   "mq"
  ],
  "title": "Phát lệnh có mã",
  "key": "cmd_id",
  "value": 42,
  "note": "Flask lưu lệnh pending, phát MQTT và bắt đầu bộ đếm chờ.",
  "file": "source backend..rtf",
  "fn": "control_door",
  "lo": 280,
  "active": 285,
  "lines": [
   "    cur = conn.execute(\"INSERT INTO door_commands (device_id, user_id, action, status) VALUES (?, ?, ?, 'pending')\",",
   "                       (device_id, session[\"user_id\"], action))",
   "    cmd_id = cur.lastrowid",
   "    conn.commit()",
   "    conn.close()",
   "    mqtt_client.publish(f\"door/{device_id}/cmd\", json.dumps({\"cmd_id\": str(cmd_id), \"action\": action}), qos=1)",
   "    start_cmd_timeout(cmd_id, device_id)",
   "    return jsonify({\"ok\": True, \"cmd_id\": str(cmd_id), \"status\": \"pending\"})"
  ]
 },
 "deliver": {
  "route": [
   "mq",
   "router",
   "esp",
   "uno"
  ],
  "title": "Chuyển lệnh qua UART",
  "key": "uart",
  "value": "D,42,1",
  "note": "ESP32 chuyển mã lệnh và trạng thái yêu cầu sang chuỗi cho Uno.",
  "file": "source esp32.rtf",
  "fn": "xuLyTinNhanMQTT",
  "lo": 77,
  "active": 81,
  "lines": [
   "  if (String(topic) == TOPIC_CMD) {",
   "    String cmdId  = doc[\"cmd_id\"] | \"0\";",
   "    String action = doc[\"action\"] | \"lock\";",
   "    int state     = (action == \"unlock\") ? 1 : 0;",
   "    UnoSerial.println(\"D,\" + cmdId + \",\" + String(state));",
   "  } else if (String(topic) == TOPIC_WIFI) {"
  ]
 },
 "ack": {
  "route": [
   "uno",
   "esp"
  ],
  "title": "Trả mã xác nhận",
  "key": "uart",
  "value": "A,42,1",
  "note": "Uno gửi ACK trước khi gọi hàm điều khiển servo.",
  "file": "source arduino.rtf",
  "fn": "handleEspCommand",
  "lo": 101,
  "active": 105,
  "lines": [
   "    if (line.startsWith(\"D,\")) {",
   "      int c1 = line.indexOf(','), c2 = line.indexOf(',', c1 + 1);",
   "      String cmdId = line.substring(c1 + 1, c2);",
   "      int state = line.substring(c2 + 1).toInt();",
   "      espSerial.println(\"A,\" + cmdId + \",\" + String(state));",
   "      if (state == 1) unlockDoorKeepOpen();",
   "      else lockDoorNow(false);",
   "    }"
  ]
 },
 "hold": {
  "route": [
   "uno",
   "servo"
  ],
  "title": "Giữ cửa mở",
  "key": "servo_angle",
  "value": 90,
  "note": "Lệnh mở từ web gọi unlockDoorKeepOpen.",
  "file": "source arduino.rtf",
  "fn": "unlockDoorKeepOpen",
  "lo": 118,
  "active": 120,
  "lines": [
   "void unlockDoorKeepOpen() {",
   "  lcd.clear(); lcd.print(\"Da Mo Cua (Web)\"); beepSuccess();",
   "  myServo.attach(servoPin); myServo.write(90); delay(500); myServo.detach();",
   "  delay(1000); lcd.clear();",
   "}"
  ]
 },
 "reply": {
  "route": [
   "esp",
   "router",
   "mq",
   "api"
  ],
  "title": "Chuyển ACK về máy chủ",
  "key": "door",
  "value": "unlocked",
  "note": "ESP32 phát mã lệnh và trạng thái lên topic ack nếu còn kết nối broker.",
  "file": "source esp32.rtf",
  "fn": "xuLyBanTinUno",
  "lo": 149,
  "active": 155,
  "lines": [
   "    String cmdId = line.substring(c1 + 1, c2);",
   "    int state    = line.substring(c2 + 1).toInt();",
   "    doorState    = (state == 1) ? \"unlocked\" : \"locked\";",
   "    StaticJsonDocument<160> doc;",
   "    doc[\"cmd_id\"] = cmdId; doc[\"ok\"] = true; doc[\"door\"] = doorState;",
   "    char buf[160]; serializeJson(doc, buf);",
   "    if (mqttClient.connected()) mqttClient.publish(TOPIC_ACK.c_str(), buf, false);",
   "    publishStatus(true);"
  ]
 },
 "done": {
  "route": [
   "api",
   "db"
  ],
  "title": "Cập nhật lệnh",
  "key": "status",
  "value": "success",
  "note": "Backend đánh dấu thành công theo mã lệnh.",
  "file": "source backend..rtf",
  "fn": "on_message",
  "lo": 166,
  "active": 169,
  "lines": [
   "    elif kind == \"ack\":",
   "        cmd_id = str(data.get(\"cmd_id\", \"\"))",
   "        row = conn.execute(\"SELECT action, user_id FROM door_commands WHERE id=?\", (cmd_id,)).fetchone()",
   "        conn.execute(\"UPDATE door_commands SET status='success', ack_at=? WHERE id=?\", (now, cmd_id))",
   "        if row and row[\"action\"] == \"unlock\":",
   "            uid = row[\"user_id\"] or 0",
   "            conn.execute(\"INSERT INTO access_logs (device_id, finger_id, method, result, created_at) VALUES (?, ?, 'web', 'success', ?)\",",
   "                         (device_id, uid, now))"
  ]
 },
 "limit": {
  "route": [
   "api",
   "db"
  ],
  "title": "Quá 5 giây chưa nhận ACK",
  "key": "status",
  "value": "timeout",
  "note": "Lệnh vẫn pending tại thời điểm kiểm tra. Flask báo quá hạn.",
  "file": "source backend..rtf",
  "fn": "check",
  "lo": 99,
  "active": 105,
  "lines": [
   "def start_cmd_timeout(cmd_id, device_id):",
   "    def check():",
   "        time.sleep(5)",
   "        conn = get_db()",
   "        row = conn.execute(\"SELECT status FROM door_commands WHERE id=?\", (cmd_id,)).fetchone()",
   "        if row and row[\"status\"] == \"pending\":",
   "            conn.execute(\"UPDATE door_commands SET status='timeout' WHERE id=?\", (cmd_id,))",
   "            conn.commit()",
   "            socketio.emit(\"cmd_ack\", {",
   "                \"cmd_id\": str(cmd_id), \"device_id\": device_id,",
   "                \"status\": \"timeout\", \"message\": \"Thiet bi khong phan hoi (qua 5s)\""
  ]
 },
 "showlimit": {
  "route": [
   "api",
   "web"
  ],
  "title": "Hiện thông báo quá hạn",
  "key": "message",
  "value": "LỖI: Quá 5s",
  "note": "Dashboard mở lại nút điều khiển và hiển thị kết quả.",
  "file": "source frontEnd..rtf",
  "fn": "openSocket",
  "lo": 114,
  "active": 117,
  "lines": [
   "  socket.on(\"cmd_ack\", m => {",
   "    document.getElementById(\"btn-unlock\").disabled = false;",
   "    document.getElementById(\"btn-lock\").disabled = false;",
   "    document.getElementById(\"cmd-msg\").textContent = m.status === \"timeout\" ? \"LỖI: Quá 5s\" : (\"Thành công! \" + m.door);",
   "    if (m.door) document.getElementById(\"door-state\").textContent = m.door;",
   "  });"
  ]
 },
 "count": {
  "route": [
   "web"
  ],
  "title": "Đếm theo kết quả",
  "key": "webOk",
  "value": 1,
  "note": "Ví dụ có một lượt mở từ web thành công. Dashboard tăng bộ đếm webOk.",
  "file": "source frontEnd..rtf",
  "fn": "updateStats",
  "lo": 72,
  "active": 76,
  "lines": [
   "function updateStats() {",
   "  let fingerOk = 0, webOk = 0, fail = 0;",
   "  accessLogs.forEach(r => {",
   "    const res = String(r.result||\"\").toLowerCase(), m = String(r.method||\"\").toLowerCase();",
   "    if (res === \"success\") { if (m === \"web\") webOk++; else fingerOk++; } else fail++;",
   "  });",
   "  document.getElementById(\"kpi-finger\").textContent = fingerOk;",
   "  document.getElementById(\"kpi-web\").textContent = webOk;",
   "  document.getElementById(\"kpi-fail\").textContent = fail;",
   "  if (statsChart) { statsChart.data.datasets[0].data = [fingerOk, webOk, fail]; statsChart.update(); }"
  ]
 },
 "chart": {
  "route": [
   "web"
  ],
  "title": "Cập nhật biểu đồ",
  "key": "counts",
  "value": [
   0,
   1,
   0
  ],
  "note": "Chart.js hiển thị ba nhóm lượt từ dữ liệu đã tải.",
  "file": "source frontEnd..rtf",
  "fn": "updateStats",
  "lo": 76,
  "active": 81,
  "lines": [
   "    if (res === \"success\") { if (m === \"web\") webOk++; else fingerOk++; } else fail++;",
   "  });",
   "  document.getElementById(\"kpi-finger\").textContent = fingerOk;",
   "  document.getElementById(\"kpi-web\").textContent = webOk;",
   "  document.getElementById(\"kpi-fail\").textContent = fail;",
   "  if (statsChart) { statsChart.data.datasets[0].data = [fingerOk, webOk, fail]; statsChart.update(); }",
   "}"
  ]
 },
 "empty": {
  "route": [
   "web"
  ],
  "title": "Danh sách rỗng",
  "key": "counts",
  "value": [
   0,
   0,
   0
  ],
  "note": "Khi không có lượt truy cập, cả ba bộ đếm giữ giá trị ban đầu.",
  "file": "source frontEnd..rtf",
  "fn": "updateStats",
  "lo": 72,
  "active": 73,
  "lines": [
   "function updateStats() {",
   "  let fingerOk = 0, webOk = 0, fail = 0;",
   "  accessLogs.forEach(r => {",
   "    const res = String(r.result||\"\").toLowerCase(), m = String(r.method||\"\").toLowerCase();",
   "    if (res === \"success\") { if (m === \"web\") webOk++; else fingerOk++; } else fail++;",
   "  });",
   "  document.getElementById(\"kpi-finger\").textContent = fingerOk;",
   "  document.getElementById(\"kpi-web\").textContent = webOk;",
   "  document.getElementById(\"kpi-fail\").textContent = fail;",
   "  if (statsChart) { statsChart.data.datasets[0].data = [fingerOk, webOk, fail]; statsChart.update(); }"
  ]
 },
 "lwt": {
  "route": [
   "esp",
   "router",
   "mq"
  ],
  "title": "Khai báo Last Will",
  "key": "online",
  "value": false,
  "note": "Khi kết nối MQTT, ESP32 đăng ký bản tin offline để broker phát nếu thiết bị ngắt đột ngột.",
  "file": "source esp32.rtf",
  "fn": "ketNoiMQTT",
  "lo": 111,
  "active": 115,
  "lines": [
   "  String clientId = \"ESP32_\" + String(device_id) + \"_\" + String((uint32_t)ESP.getEfuseMac(), HEX);",
   "  const char* lwt = \"{\\\"online\\\":false,\\\"door\\\":\\\"unknown\\\"}\";",
   "  mqttClient.setKeepAlive(22);",
   "",
   "  if (mqttClient.connect(clientId.c_str(), mqtt_user, mqtt_pass, TOPIC_STATUS.c_str(), 1, true, lwt)) {",
   "    Serial.println(\"[MQTT] Ket noi VPS OK!\");",
   "    publishStatus(true);",
   "    mqttClient.subscribe(TOPIC_CMD.c_str(), 1);"
  ]
 },
 "status": {
  "route": [
   "mq",
   "api",
   "db"
  ],
  "title": "Ghi trạng thái thiết bị",
  "key": "is_online",
  "value": 0,
  "note": "Flask ghi offline và thời điểm nhận bản tin vào devices.",
  "file": "source backend..rtf",
  "fn": "on_message",
  "lo": 144,
  "active": 146,
  "lines": [
   "    if kind == \"status\":",
   "        online = 1 if data.get(\"online\") else 0",
   "        conn.execute(\"UPDATE devices SET is_online=?, last_seen=? WHERE device_code=?\", (online, now, device_id))",
   "        conn.commit()",
   "        socketio.emit(\"device_status\", {\"device_id\": device_id, \"online\": bool(online),",
   "                                        \"door\": data.get(\"door\", \"unknown\"), \"last_seen\": now})"
  ]
 },
 "offline": {
  "route": [
   "api",
   "web"
  ],
  "title": "Đổi nhãn trên dashboard",
  "key": "badge",
  "value": "OFFLINE",
  "note": "Giao diện nhận device_status và hiển thị OFFLINE.",
  "file": "source frontEnd..rtf",
  "fn": "openSocket",
  "lo": 105,
  "active": 108,
  "lines": [
   "  socket.on(\"device_status\", d => {",
   "    if (d.device_id !== DEVICE_ID) return;",
   "    const b = document.getElementById(\"dev-status\");",
   "    b.textContent = d.online ? \"ONLINE\" : \"OFFLINE\";",
   "    b.className = \"badge \" + (d.online ? \"on\" : \"off\");",
   "    document.getElementById(\"door-state\").textContent = d.door;",
   "    document.getElementById(\"dev-seen\").textContent = d.last_seen;",
   "  });"
  ]
 },
 "heartbeat": {
  "route": [
   "esp",
   "router",
   "mq"
  ],
  "title": "Gửi heartbeat",
  "key": "interval_ms",
  "value": 15000,
  "note": "Khi MQTT vẫn kết nối, ESP32 phát trạng thái định kỳ.",
  "file": "source esp32.rtf",
  "fn": "ketNoiMQTT",
  "lo": 99,
  "active": 104,
  "lines": [
   "  if (WiFi.status() != WL_CONNECTED) return;",
   "  if (mqttClient.connected()) {",
   "    mqttClient.loop();",
   "    if (millis() - lastHeartbeat >= 15000) {",
   "      lastHeartbeat = millis();",
   "      publishStatus(true);",
   "    }",
   "    return;"
  ]
 },
 "online": {
  "route": [
   "api",
   "web"
  ],
  "title": "Hiện trạng thái online",
  "key": "badge",
  "value": "ONLINE",
  "note": "Dashboard cập nhật nhãn và thời điểm liên lạc.",
  "file": "source frontEnd..rtf",
  "fn": "openSocket",
  "lo": 105,
  "active": 108,
  "lines": [
   "  socket.on(\"device_status\", d => {",
   "    if (d.device_id !== DEVICE_ID) return;",
   "    const b = document.getElementById(\"dev-status\");",
   "    b.textContent = d.online ? \"ONLINE\" : \"OFFLINE\";",
   "    b.className = \"badge \" + (d.online ? \"on\" : \"off\");",
   "    document.getElementById(\"door-state\").textContent = d.door;",
   "    document.getElementById(\"dev-seen\").textContent = d.last_seen;",
   "  });"
  ]
 },
 "retry": {
  "route": [
   "esp",
   "router",
   "mq"
  ],
  "title": "Thử kết nối lại broker",
  "key": "connected",
  "value": true,
  "note": "ESP32 thử nối broker sau khoảng chờ giữa hai lần kết nối.",
  "file": "source esp32.rtf",
  "fn": "ketNoiMQTT",
  "lo": 108,
  "active": 115,
  "lines": [
   "  if (millis() - lastMqttTry < MQTT_RETRY_MS) return;",
   "  lastMqttTry = millis();",
   "",
   "  String clientId = \"ESP32_\" + String(device_id) + \"_\" + String((uint32_t)ESP.getEfuseMac(), HEX);",
   "  const char* lwt = \"{\\\"online\\\":false,\\\"door\\\":\\\"unknown\\\"}\";",
   "  mqttClient.setKeepAlive(22);",
   "",
   "  if (mqttClient.connect(clientId.c_str(), mqtt_user, mqtt_pass, TOPIC_STATUS.c_str(), 1, true, lwt)) {",
   "    Serial.println(\"[MQTT] Ket noi VPS OK!\");"
  ]
 },
 "sub": {
  "route": [
   "esp",
   "router",
   "mq"
  ],
  "title": "Đăng ký lại kênh lệnh",
  "key": "topic",
  "value": "door/door_01/cmd",
  "note": "Sau khi nối lại, ESP32 báo online và đăng ký hai topic cmd và wifi.",
  "file": "source esp32.rtf",
  "fn": "ketNoiMQTT",
  "lo": 115,
  "active": 118,
  "lines": [
   "  if (mqttClient.connect(clientId.c_str(), mqtt_user, mqtt_pass, TOPIC_STATUS.c_str(), 1, true, lwt)) {",
   "    Serial.println(\"[MQTT] Ket noi VPS OK!\");",
   "    publishStatus(true);",
   "    mqttClient.subscribe(TOPIC_CMD.c_str(), 1);",
   "    mqttClient.subscribe(TOPIC_WIFI.c_str(), 1);",
   "  } else {",
   "    Serial.printf(\"[MQTT] Loi rc=%d (thu lai sau 5s)\\n\", mqttClient.state());"
  ]
 },
 "wait": {
  "route": [
   "esp"
  ],
  "title": "Chờ kết nối Wi-Fi",
  "key": "wifi_connected",
  "value": false,
  "note": "Khi chưa nối Wi-Fi, hàm kết nối MQTT trả về ngay.",
  "file": "source esp32.rtf",
  "fn": "ketNoiMQTT",
  "lo": 98,
  "active": 99,
  "lines": [
   "void ketNoiMQTT() {",
   "  if (WiFi.status() != WL_CONNECTED) return;",
   "  if (mqttClient.connected()) {",
   "    mqttClient.loop();",
   "    if (millis() - lastHeartbeat >= 15000) {"
  ]
 },
 "errsend": {
  "route": [
   "uno",
   "esp",
   "router",
   "mq"
  ],
  "title": "Chuyển lỗi cảm biến",
  "key": "detail",
  "value": "SENSOR",
  "note": "ESP32 chuyển bản tin E,SENSOR thành sự kiện lỗi qua MQTT.",
  "file": "source esp32.rtf",
  "fn": "xuLyBanTinUno",
  "lo": 157,
  "active": 161,
  "lines": [
   "  } else if (line.startsWith(\"E,\")) {",
   "    StaticJsonDocument<128> doc;",
   "    doc[\"error\"] = true; doc[\"detail\"] = line.substring(2);",
   "    char buf[128]; serializeJson(doc, buf);",
   "    if (mqttClient.connected()) mqttClient.publish(TOPIC_ACCESS.c_str(), buf, false);",
   "  }"
  ]
 },
 "errdb": {
  "route": [
   "mq",
   "api",
   "db"
  ],
  "title": "Lưu lỗi đầu đọc",
  "key": "result",
  "value": "error",
  "note": "Backend tăng bộ đếm lỗi liên tiếp và ghi vào access_logs.",
  "file": "source backend..rtf",
  "fn": "on_message",
  "lo": 150,
  "active": 153,
  "lines": [
   "    elif kind == \"access\":",
   "        if data.get(\"error\"):",
   "            countConsecErrors(device_id, True)",
   "            conn.execute(\"INSERT INTO access_logs (device_id, finger_id, method, result, created_at) VALUES (?, NULL, 'sensor', 'error', ?)\",",
   "                         (device_id, now))",
   "            conn.commit()",
   "            pushAccess(device_id, {\"method\": \"sensor\", \"result\": \"error\", \"created_at\": now})"
  ]
 },
 "warn": {
  "route": [
   "api",
   "web"
  ],
  "title": "Cảnh báo sau ba lỗi",
  "key": "consec_errors",
  "value": 3,
  "note": "Từ lỗi liên tiếp thứ ba, máy chủ phát sensor_alert cho dashboard.",
  "file": "source backend..rtf",
  "fn": "countConsecErrors",
  "lo": 91,
  "active": 95,
  "lines": [
   "def countConsecErrors(device_id, is_error):",
   "    if is_error:",
   "        consec_errors[device_id] = consec_errors.get(device_id, 0) + 1",
   "        if consec_errors[device_id] >= 3:",
   "            socketio.emit(\"sensor_alert\", {\"device_id\": device_id, \"message\": \"Cam bien van tay loi lien tiep!\"})",
   "    else:",
   "        consec_errors[device_id] = 0"
  ]
 },
 "clear": {
  "route": [
   "mq",
   "api"
  ],
  "title": "Đặt lại bộ đếm",
  "key": "consec_errors",
  "value": 0,
  "note": "Khi bản tin truy cập tiếp theo không có lỗi thiết bị, backend đặt lại bộ đếm.",
  "file": "source backend..rtf",
  "fn": "on_message",
  "lo": 155,
  "active": 158,
  "lines": [
   "            conn.commit()",
   "            pushAccess(device_id, {\"method\": \"sensor\", \"result\": \"error\", \"created_at\": now})",
   "        else:",
   "            countConsecErrors(device_id, False)",
   "            fid = data.get(\"finger_id\", 0)",
   "            method = data.get(\"source\", \"finger\")",
   "            result = \"success\" if data.get(\"ok\") else \"fail\"",
   "            conn.execute(\"INSERT INTO access_logs (device_id, finger_id, method, result, created_at) VALUES (?, ?, ?, ?, ?)\","
  ]
 }
};
