const workflows = [
  {
    "title": "Khai báo cửa và cấp quyền kết nối",
    "steps": [
      "Quản trị viên nhập mã cửa, tên và vị trí lắp đặt trên app.",
      "Backend kiểm tra quyền, định dạng và tính duy nhất của mã, sau đó tạo hồ sơ cửa ở trạng thái “Chưa kết nối”.",
      "Người làm app cấp tài khoản MQTT có quyền trên các kênh của cửa đó. Người làm phần cứng cấu hình cùng mã cửa, thông tin broker và tài khoản cho ESP32."
    ],
    "errors": [
      "Mã trùng hoặc thiếu tên cửa → báo rõ trường cần sửa, giữ nguyên hồ sơ đã có.",
      "Tài khoản chỉ có quyền xem → backend từ chối tạo cửa. ESP32 sai tài khoản MQTT → giữ trạng thái chưa kết nối."
    ],
    "test": "Tạo CUA01 hai lần. Danh sách chỉ có một hồ sơ và lần thứ hai hiện lý do bị từ chối."
  },
  {
    "title": "Lắp mạch, nạp firmware và khởi động",
    "steps": [
      "Người làm phần cứng lập bảng chân, dành đường truyền riêng cho AS608 và đường UART nối Uno với ESP32. Lắp mạch trên breadboard và kiểm tra mức điện áp phù hợp giữa hai bo.",
      "Nạp firmware cho từng bo. Khi khởi động, Uno ra lệnh đưa servo về vị trí khóa, kiểm tra AS608, hiển thị kết quả lên LCD và chờ người dùng.",
      "ESP32 đọc mã cửa, trao đổi bản tin đầu tiên với Uno và thử mạng đã lưu. Nếu chưa có cấu hình WiFi thì chuyển NV3."
    ],
    "errors": [
      "AS608 không trả lời → LCD báo lỗi đầu đọc, vô hiệu hóa nhận diện vân tay và chuyển xử lý sang NV13.",
      "UART giữa hai bo bị ngắt → Uno vẫn xử lý tại chỗ. ESP32 báo chưa nhận được trạng thái của Uno."
    ],
    "test": "Khởi động khi chưa có Internet. LCD vẫn hướng dẫn thao tác, keypad có phản hồi và servo nhận lệnh khóa ban đầu."
  },
  {
    "title": "Cấu hình WiFi tại cửa bằng điện thoại",
    "steps": [
      "ESP32 phát điểm truy cập cấu hình. Người lắp đặt kết nối điện thoại vào đó và mở trang cấu hình cục bộ.",
      "Người lắp đặt nhập tên mạng và mật khẩu. ESP32 thử kết nối WiFi rồi kiểm tra đường tới broker MQTT qua TLS.",
      "Khi cả hai kết nối thành công, ESP32 lưu cấu hình, kết thúc chế độ cài đặt và gửi trạng thái online."
    ],
    "errors": [
      "Sai mật khẩu hoặc có WiFi nhưng không tới được broker → nêu bước thất bại trên trang cấu hình, cho nhập lại.",
      "Sau 5 phút chưa ai cấu hình và có mạng cũ đã lưu → thử lại mạng cũ. Nếu chưa từng lưu mạng, thiết bị tiếp tục cho cấu hình tại chỗ."
    ],
    "test": "Dùng điện thoại cấu hình một lần sai rồi một lần đúng. Cửa phải xuất hiện online mà không cần nạp lại chương trình."
  },
  {
    "title": "Đổi WiFi từ xa và khôi phục mạng cũ",
    "steps": [
      "Quản trị viên chọn cửa và nhập mạng B. Backend kiểm tra quyền, tạo mã yêu cầu, gửi cấu hình qua MQTT/TLS và hiển thị “Đang đổi WiFi”.",
      "ESP32 giữ cấu hình A trong bộ nhớ, thử vào B và kết nối tới broker. Chỉ sau khi cả hai bước thành công, ESP32 mới lưu B và báo kết quả kèm mã yêu cầu.",
      "Backend ghép kết quả với yêu cầu, cập nhật tên mạng và báo cho app. Nhật ký chỉ lưu tên mạng và kết quả. Bản tin chứa mật khẩu WiFi không dùng chế độ lưu lại của broker (retain)."
    ],
    "errors": [
      "Mạng B sai mật khẩu hoặc thiếu Internet → ESP32 quay về A và báo thất bại qua A.",
      "Cả A và B đều hỏng → ESP32 mở điểm cấu hình ở NV3. Sau 90 giây chưa có kết quả, app báo mất liên lạc. Nếu cửa đã offline từ đầu, app hướng dẫn cấu hình tại chỗ."
    ],
    "test": "Từ mạng A thử đổi sang B với mật khẩu sai. App nhận thông báo lỗi và nhóm vẫn điều khiển được cửa qua A."
  },
  {
    "title": "Quản lý tài khoản, quyền theo cửa và vân tay",
    "steps": [
      "Trên app, quản trị viên tạo tài khoản, gán cửa và chọn quyền xem, điều khiển hoặc quản trị. Backend lưu mật khẩu web ở dạng băm.",
      "Tại cửa, quản trị viên vào chế độ quản lý bằng keypad, chọn ID còn trống. LCD hướng dẫn người dùng đặt cùng một ngón tay hai lần. AS608 so khớp và lưu mẫu vào ID đó.",
      "Uno báo kết quả và ID qua ESP32. App ghi nhận liên kết giữa ID mẫu, cửa và người được cấp quyền. Mẫu vân tay ở lại trên AS608.",
      "Khi thu hồi quyền, khóa quyền web trên backend và xóa ID tương ứng tại cửa. App hiển thị riêng kết quả từng việc. Quản trị viên cũng có thể đổi PIN tại cửa sau khi xác thực và nhập lại PIN mới để xác nhận."
    ],
    "errors": [
      "Sai quyền quản trị hoặc trùng tài khoản/ID → từ chối thao tác. Hai lần quét khác nhau → LCD yêu cầu đăng ký lại, không đánh dấu đã cấp vân tay.",
      "AS608 báo lỗi khi xóa hoặc cửa chưa báo kết quả → giữ trạng thái “Chưa xác nhận xóa”. Khóa tài khoản trên web có hiệu lực riêng với truy cập web."
    ],
    "test": "Đăng ký một ngón tay, mở khóa thử rồi xóa mẫu và thử lại. Sau khi xóa thành công, ngón tay đó phải bị từ chối."
  },
  {
    "title": "Đăng nhập app và mở phiên làm việc",
    "steps": [
      "Người dùng nhập tên đăng nhập và mật khẩu qua HTTPS. Backend kiểm tra thông tin và trạng thái tài khoản, sau đó tạo phiên.",
      "App tải danh sách cửa và chức năng được phép dùng. Backend kiểm tra phiên và quyền theo đúng cửa cho cả API và luồng cập nhật WebSocket.",
      "Khi đăng xuất hoặc hết phiên, backend ngừng cho phiên đó truy cập. App trở về trang đăng nhập."
    ],
    "errors": [
      "Sai mật khẩu hoặc tài khoản bị khóa → từ chối đăng nhập. Phiên hết hạn khi đang dùng → yêu cầu đăng nhập lại.",
      "Người chỉ có quyền xem gửi yêu cầu nhả chốt → backend từ chối trước khi phát lệnh xuống cửa."
    ],
    "test": "Đăng nhập bằng tài khoản chỉ được xem CUA01. Tài khoản xem được lịch sử CUA01, bị từ chối khi điều khiển hoặc mở dữ liệu cửa khác."
  },
  {
    "title": "Xác thực tại cửa, điều khiển chốt và ghi nhật ký",
    "steps": [
      "Khi người dùng đặt tay hoặc kết thúc nhập PIN, Uno xử lý ngay. Với vân tay, đo thời gian từ lúc bắt đầu xử lý lượt quét đến lúc có kết quả. Với PIN, keypad nhận mã và LCD che các ký tự đã nhập.",
      "Nếu hợp lệ, Uno phát lệnh nhả chốt, báo thành công bằng LCD/buzzer rồi tự ra lệnh khóa lại khi hết thời gian nhóm cấu hình. Nếu bị từ chối, Uno báo lý do phù hợp và giữ nguyên chốt.",
      "Uno gửi sự kiện có mã lượt, phương thức và kết quả qua UART. ESP32 chuyển lên MQTT. Backend lưu mã cửa và thời gian cho từng bản ghi. Lượt vân tay có thêm thời gian xử lý và ID mẫu nếu khớp.",
      "Mỗi 5 giây, Uno kiểm tra AS608 và gửi bản tin tình trạng riêng. Việc quét diễn ra ngay khi có người đặt tay. Một lần đặt rồi nhấc tay tạo một lượt."
    ],
    "errors": [
      "Vân tay lạ hoặc PIN sai → ghi một lượt từ chối. Đầu đọc lỗi → ghi lỗi thiết bị theo NV13. Không có ngón tay → chỉ gửi tình trạng định kỳ.",
      "UART, broker hoặc cơ sở dữ liệu gián đoạn → việc xác thực tại cửa vẫn chạy. Backend chỉ xác nhận đã lưu sau khi ghi thành công và loại bản tin lặp theo mã cửa và mã lượt."
    ],
    "test": "Quét đúng, quét lạ và để đầu đọc trống 10 giây. Kiểm tra hai sự kiện truy cập, các bản tin định kỳ riêng và thao tác tự khóa lại của Uno."
  },
  {
    "title": "Theo dõi cửa theo thời gian thực",
    "steps": [
      "Khi mở màn hình cửa, app lấy trạng thái gần nhất, thời gian cập nhật và các lượt truy cập mới nhất từ backend.",
      "App kết nối WebSocket để nhận sự kiện mới. Sau khi thiết bị có kết quả, app hiển thị trong khoảng 2 giây khi hệ thống online, kèm phương thức, kết quả và thời gian.",
      "App hiển thị riêng kết nối của ESP32, tình trạng Uno/AS608 và lệnh servo gần nhất. Khi lệnh đang chờ hoặc dữ liệu đã cũ, hiện nhãn tương ứng."
    ],
    "errors": [
      "WebSocket đứt → hiện “Mất kết nối máy chủ”. Khi nối lại, tải các sự kiện kể từ lượt cuối đã nhận và loại trùng.",
      "Phiên hết hạn → dừng cập nhật và yêu cầu đăng nhập. Không suy ra trạng thái offline của cửa chỉ từ lỗi mạng của điện thoại."
    ],
    "test": "Quay chung LCD và màn hình app khi quét để đo độ trễ mà không phải đồng bộ đồng hồ hai máy. Tắt mạng của riêng điện thoại để kiểm tra nhãn mất kết nối."
  },
  {
    "title": "Khóa hoặc nhả chốt từ xa có xác nhận",
    "steps": [
      "Người dùng chọn “Khóa” hoặc “Nhả chốt”. Backend kiểm tra phiên, quyền và trạng thái cửa rồi tạo mã lệnh. App hiển thị “Đang chờ thiết bị”.",
      "Backend gửi lệnh MQTT có mã và hạn dùng, tắt tùy chọn retain. ESP32 kiểm tra tính mới rồi chuyển qua UART. Uno phát tín hiệu servo và trả xác nhận kèm đúng mã lệnh.",
      "ESP32 chuyển xác nhận về backend. Backend đánh dấu hoàn tất và đẩy kết quả lên app. Khi Uno tự ra lệnh khóa lại, nó gửi sự kiện mới để app cập nhật."
    ],
    "errors": [
      "Cửa offline hoặc tài khoản thiếu quyền → từ chối trước khi phát lệnh. Sau 5 giây chưa có xác nhận → báo “Quá hạn, chưa xác nhận”, giữ thông tin xác nhận gần nhất.",
      "Xác nhận đến muộn → ghi nhận và đồng bộ lại, không tự gửi thêm lệnh nhả chốt. Gặp lệnh trùng mã hoặc đã hết hạn → bỏ qua tác động lặp."
    ],
    "test": "Thử chiều phản hồi bị gián đoạn sau khi Uno đã nhận lệnh. Servo có thể đã chuyển nhưng app phải báo chưa xác nhận. Với bộ linh kiện hiện có, app chỉ xác nhận Uno đã phát tín hiệu servo."
  },
  {
    "title": "Tra cứu lịch sử và thống kê thời gian nhận diện",
    "steps": [
      "Người dùng chọn cửa và khoảng thời gian. Backend kiểm tra quyền xem, thứ tự ngày bắt đầu và ngày kết thúc.",
      "Backend trả nhật ký theo thời gian, đếm lượt được phép/bị từ chối và tính thời gian nhận diện vân tay thấp nhất, cao nhất, trung bình bằng mili giây.",
      "App vẽ biểu đồ theo giờ hoặc ngày và hiển thị số lượt dùng để tính. Các lượt PIN, lần đầu đọc rỗi và lỗi cảm biến được loại khỏi phép tính thời gian nhận diện."
    ],
    "errors": [
      "Khoảng thời gian không hợp lệ → báo lỗi bộ lọc. Không có lượt hợp lệ → hiển thị “Chưa có dữ liệu”.",
      "Cửa từng offline → thể hiện khoảng thiếu dữ liệu. Người dùng vẫn xem được các bản ghi đã lưu."
    ],
    "test": "Dùng ba lượt có thời gian 400, 600 và 800 ms. Kết quả đúng lần lượt là nhỏ nhất 400, lớn nhất 800, trung bình 600 ms. Thêm một lượt PIN để kiểm tra ba số giữ nguyên."
  },
  {
    "title": "Phát hiện cửa offline và mất dữ liệu từ Uno",
    "steps": [
      "Khi ESP32 mất nguồn hoặc mất kết nối đột ngột, broker phát Last Will sau khi phát hiện ngắt kết nối. Với keepalive 15 giây, mốc tham khảo của bài mẫu là khoảng 22 giây.",
      "Backend cập nhật trạng thái và đẩy thông báo. App đánh dấu offline, khóa thao tác từ xa, hiển thị lần cập nhật gần nhất.",
      "Backend cũng theo dõi thời điểm nhận bản tin 5 giây từ Uno. Nếu ESP32 còn online mà quá 30 giây thiếu bản tin, app báo “ESP32 online, mất dữ liệu từ Uno” và tạm khóa điều khiển."
    ],
    "errors": [
      "Uno ngừng gửi nhưng ESP32 vẫn nối MQTT → cảnh báo dữ liệu của Uno. Nếu Uno vẫn gửi và báo AS608 lỗi, xử lý theo NV13.",
      "Backend vừa khởi động lại → nhận trạng thái gần nhất do broker lưu (retained). Đánh dấu tình trạng Uno chưa xác định cho đến khi nhận được dữ liệu mới."
    ],
    "test": "Thử lần lượt tắt nguồn ESP32 và dừng luồng UART từ Uno. Chụp hai thông báo khác nhau và thời gian xuất hiện của từng thông báo."
  },
  {
    "title": "Tự kết nối lại và đồng bộ sau sự cố",
    "steps": [
      "ESP32 kiểm tra riêng WiFi và MQTT. Khi mất WiFi, nó thử nối lại mạng đã lưu. Nếu WiFi còn nhưng broker mất kết nối, nó thử lại MQTT. Uno tiếp tục nhận diện tại chỗ.",
      "Khi kết nối MQTT phục hồi, ESP32 đăng ký lại các kênh nhận lệnh, gửi online và hỏi Uno về lệnh servo gần nhất cùng tình trạng AS608.",
      "Backend cập nhật dữ liệu mới, app mở lại điều khiển khi đường tới Uno đã sẵn sàng. Các lệnh mở khóa cũ hoặc đã hết hạn không được thực hiện lại."
    ],
    "errors": [
      "Mất WiFi liên tục 60 giây → chuyển NV3. Có WiFi nhưng mất Internet → tiếp tục thử MQTT và giữ cấu hình WiFi.",
      "Sau khi nối lại chỉ nhận được dữ liệu một chiều → kiểm tra việc đăng ký lại kênh lệnh và phản hồi NV9 trước khi xác nhận đã phục hồi."
    ],
    "test": "Tắt router, mở thử bằng vân tay tại chỗ rồi bật router lại. Lặp với riêng kết nối MQTT. Mỗi lần phục hồi đều thử một lượt quét lên app và một lệnh mới xuống Uno."
  },
  {
    "title": "Phát hiện và phục hồi lỗi đầu đọc AS608",
    "steps": [
      "Uno phân biệt đầu đọc rỗi, vân tay không khớp, ảnh chưa đủ chất lượng và lỗi giao tiếp với AS608.",
      "Khi ảnh khó đọc, LCD nhắc đặt lại ngón tay. Khi AS608 mất phản hồi, Uno ngừng nhận diện bằng vân tay, báo lỗi qua LCD/buzzer và gửi mã lỗi lên app qua ESP32.",
      "Uno thử liên lạc lại theo chu kỳ 5 giây. Khi đầu đọc trả lời hợp lệ, gửi sự kiện phục hồi, cập nhật LCD/app và nhận lượt quét mới."
    ],
    "errors": [
      "AS608 lỗi trong lúc xác thực → không phát lệnh nhả chốt từ lượt đó. Backend ghi lỗi thiết bị, bỏ trống thời gian nhận diện và loại mẫu lỗi khỏi thống kê.",
      "AS608 lỗi kéo dài → giữ cảnh báo hiện hành, tránh tạo một sự kiện truy cập sai mỗi 5 giây. PIN vẫn có thể dùng theo quyền đã cấu hình."
    ],
    "test": "Mô phỏng AS608 mất phản hồi rồi khôi phục. Kiểm tra một cảnh báo, sự kiện phục hồi, một lượt quét thành công và số lượt “vân tay lạ” giữ nguyên suốt sự cố."
  }
];
