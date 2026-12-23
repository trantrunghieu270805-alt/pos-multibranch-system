# Bài 05. Quản lý chất lượng

Đồ án: SMART FOOD- Hệ thống đặt món ăn\
Lớp: 23DTHB2\
Nhóm: Nhóm 08\
Kỳ báo cáo: Tuần 5 – Quản lý chất lượng dự án (23/12/2026)\
Phiên bản: v1.0

Xem [yêu cầu và tiêu chí chấm](README.md). Thay dấu … bằng bài làm và thêm dòng khi cần.

| Họ và tên | Mã sinh viên | Phần thực hiện | Bằng chứng |
| --- | --- | --- | --- |
| Trần Trung Hiếu | 2380600680 | Trưởng nhóm / Backend; phối hợp Mục 1 (Quy tắc API/RBAC), xử lý 2 phiếu lỗi Backend và chốt Mục 6 | Commit fix RBAC/Multer trên GitHub, `BaiLam_BT05.md` |
| Nguyễn Thanh Hiếu | \[Điền MSSV\] | Frontend; tham gia thiết kế ca thử UI/UX (Mục 2), kiểm thử giao diện VietQR/Leaflet/Shipper và Mục 5 | Log kiểm thử giao diện Responsive & màn hình Shipper |
| Nguyễn Hữu Hồng | \[Điền MSSV\] | Database / QA; chủ trì Mục 1, Mục 2, Mục 3 (Thực thi & Phiếu lỗi), Mục 4 (Truy vết RTM) và Mục 5 (Pareto) | `Nhom08_BT05_RTM.csv`, `Nhom08_BT05_DuLieu.xlsx` |

## Dữ liệu đầu vào

Nguồn và phiên bản: Kế thừa từ `DacTaNghiepVu_SMARTFOOD.docx` (v1.0), `N08_BT02_ScopeBaseline.docx` (v1.0), mã nguồn nhánh `main` tại đầu pha tích hợp (`F` – ngày 23/12/2026) và kết quả rà soát chất lượng cùng kỳ với Bài 07.\
Giả định: Bộ dữ liệu thực thi 7 ca kiểm thử, 2 phiếu lỗi (RBAC và Multer) và bảng thống kê 20 lượt lỗi Pareto là dữ liệu kiểm thử nội bộ kết hợp tình huống giả định có gắn nhãn phục vụ thực hành phân tích chất lượng (không tạo ảnh minh chứng giả).\
Khác biệt so với kỳ trước: Chuyển từ giai đoạn lập kế hoạch tiến độ/chi phí (Bài 03–04) sang kiểm chứng chất lượng sản phẩm thực tế bằng ca thử sát biên, ma trận truy vết yêu cầu (RTM) và biểu đồ Pareto trước khi mở đợt UAT chính thức (28/12/2026).

## 1. Quy tắc (15 điểm)

Tính trước kết quả của tình huống hợp lệ và sát biên.

| Mã | Dữ liệu | Quy tắc | Kỳ vọng |
| --- | --- | --- | --- |
| `BR-01` | Quản lý CN Q1 (`BranchID = 1`) gọi `GET /api/orders?branchId=3` | **1 Quản lý / 1 chi nhánh:** Middleware JWT chỉ cho phép xem/duyệt đơn thuộc đúng `req.user.BranchID`. | Hệ thống chặn truy cập và trả mã `HTTP 403 Forbidden` (không rò rỉ dữ liệu CN Q3). |
| `BR-02` | Đơn hàng đang ở trạng thái `1` (Chờ duyệt), Bếp bấm chuyển thẳng sang `4` (Bếp hoàn thành) | **Luồng 6 trạng thái tuần tự:** Đơn hàng phải đi đúng $1 \to 2 \to 3 \to 4 \to 5 \to 6$ (chỉ được hủy ở bước 1–2). | Hệ thống từ chối chuyển trạng thái nhảy cóc, trả `HTTP 400 Bad Request` kèm thông báo hợp lệ. |
| `BR-03` | Shipper tải ảnh xác nhận giao hàng: tệp `proof.jpg` dung lượng $5{,}0\text{MB}$ (sát biên) và $5{,}1\text{MB}$ (vượt biên) | **Ảnh xác nhận giao hàng:** Bắt buộc định dạng JPG/PNG và dung lượng $\le 5{,}0\text{MB}$ trước khi chốt Hoàn tất (`6`). | Tệp $5{,}0\text{MB}$ tải lên thành công (`HTTP 200`); tệp $5{,}1\text{MB}$ bị Multer chặn và trả `HTTP 400`. |
| `BR-04` | Tháng 12 có 2 đơn Hoàn tất (`6`) tổng `350.000 đ` và 1 đơn Đã hủy (`0`) trị giá `120.000 đ` | **Tính doanh thu 12 tháng & Excel:** Chỉ cộng tổng `TotalAmount` của các đơn có `OrderStatus = 6` (Hoàn tất). | Biểu đồ 12 tháng và tệp Excel xuất ra hiển thị đúng `350.000 đ` (không cộng `120.000 đ` đơn hủy). |
| `BR-05` | Khách hàng đặt 2 món (tổng `150.000 đ`), chọn thanh toán VietQR | **Mã VietQR tự động:** Sinh mã QR đúng STK chi nhánh, đúng số tiền `150000` và nội dung chứa `OrderID`. | Ảnh QR hiển thị rõ, quét bằng app ngân hàng tự điền đúng `150.000 đ` và mã đơn hàng. |

Kết luận và căn cứ: Năm quy tắc nghiệp vụ cốt lõi đã được định lượng rõ đầu vào hợp lệ/sát biên và kết quả kỳ vọng, làm chuẩn đối chiếu cho toàn bộ ca kiểm thử ở Mục 2 và Mục 3.

## 2. Thiết kế (25 điểm)

Tự thiết kế năm ca với điều kiện đầu và bước tái hiện.

| Ca | Yêu cầu | Điều kiện | Bước | Mong đợi |
| --- | --- | --- | --- | --- |
| `TC-01` | `FR-03` – Cách ly dữ liệu Quản lý chi nhánh (`BR-01`) | Đã có tài khoản `manager_q1` (`BranchID = 1`) và ít nhất 1 đơn hàng thuộc CN Q3 (`BranchID = 3`). | 1\. Đăng nhập `manager_q1` lấy JWT.<br>2. Gửi `GET /api/orders?branchId=3` bằng Postman.<br>3. Kiểm tra HTTP Status và body. | Trả `HTTP 403 Forbidden`, thông báo `"Không có quyền truy cập chi nhánh khác"`, không trả dữ liệu đơn CN Q3. |
| `TC-02` | `FR-08` – Đồng bộ KDS Real-time qua Socket.io | Màn hình Quản lý và Bếp KDS cùng mở trên 2 trình duyệt thuộc CN Q1; có 1 đơn ở trạng thái `1`. | 1\. Quản lý bấm **Duyệt đơn** (sang trạng thái `2`).<br>2. Bấm đồng hồ đo thời gian xuất hiện trên KDS.<br>3. Không bấm F5 tải lại trang. | Phiếu nấu tự động hiện trên màn hình KDS trong $\le 2$ giây, đủ tên món, số lượng và ghi chú. |
| `TC-03` | `FR-12` – Shipper upload ảnh xác nhận vượt biên (`BR-03`) | Tài khoản `shipper_01` đang giữ 1 đơn ở trạng thái `5` (Đang giao); chuẩn bị 1 ảnh `5.1MB` và 1 ảnh `2MB`. | 1\. Mở màn hình `ShipperPage.jsx`.<br>2. Chọn ảnh `5.1MB` và bấm **Hoàn tất giao hàng**.<br>3. Đổi sang ảnh `2MB` và bấm lại. | Ảnh `5.1MB` bị chặn (`HTTP 400`), hiện thông báo tiếng Việt rõ ràng; ảnh `2MB` lưu thành công và chuyển đơn sang trạng thái `6`. |
| `TC-04` | `FR-16` – Biểu đồ doanh thu 12 tháng & xuất Excel (`BR-04`) | SQL Server có sẵn đơn trạng thái `6` và đơn trạng thái `0` (Đã hủy) trong năm 2026; đăng nhập tài khoản `OWNER`. | 1\. Mở `OwnerDashboard.jsx`, xem doanh thu Tháng 12.<br>2. Bấm **Xuất báo cáo Excel (.xlsx)**.<br>3. Mở file Excel và đối chiếu với `SUM()` trong SSMS. | Doanh thu trên biểu đồ và Excel khớp 100% SQL Server (loại trừ đơn hủy), tiếng Việt Unicode không lỗi font. |
| `TC-05` | `FR-19` – Chatbot AI & cơ chế fallback khi API bận | Đang mở `CustomerPage.jsx` với `FoodAssistantWidget.jsx`; giả lập tắt mạng tới Gemini API hoặc hết quota. | 1\. Khách nhập câu hỏi `"Quán có món gì dưới 50k?"`.<br>2. Bấm gửi khi Gemini API trả lỗi `429/500`.<br>3. Quan sát phản hồi trên khung chat. | Không treo giao diện; Chatbot trả về câu phản hồi dự phòng kèm số hotline chi nhánh để khách liên hệ. |

Kết luận và căn cứ: Năm ca kiểm thử phủ đủ 5 phân hệ lõi (Quản lý, Bếp KDS, Shipper, Chủ doanh nghiệp, Khách hàng), có đủ điều kiện tiên quyết, từng bước tái hiện rõ ràng và tiêu chí đạt định lượng.

## 3. Thực thi (25 điểm)

Đối chiếu sáu kết quả. Lập hai phiếu nếu có lỗi hoặc dùng tình huống giả định có nhãn.

| Mã | Bản thử | Thực tế | Kết luận | Mã lỗi và ảnh |
| --- | --- | --- | --- | --- |
| `TC-01` | `v0.9-int` (15/12) *(Giả định/Nội bộ)* | API trả `HTTP 200` và hiện danh sách đơn của CN Q3 do thiếu lọc `req.user.BranchID`. | **Chưa đạt (Fail)** | `BUG-01` (Tình huống giả định, không tạo ảnh giả) |
| `TC-02` | `v0.9-int` (22/12) | Phiếu nấu hiện trên KDS sau `1,1 giây` không cần F5, đủ thông tin món. | **Đạt (Pass)** | — |
| `TC-03` | `v0.9-int` (15/12) *(Giả định/Nội bộ)* | Ảnh `5.1MB` vẫn được Multer lưu lên server do chưa khai báo `limits.fileSize`. | **Chưa đạt (Fail)** | `BUG-02` (Tình huống giả định, không tạo ảnh giả) |
| `TC-04` | `v0.9-int` (22/12) | Số liệu Excel khớp 100% câu lệnh `SUM()` trên SSMS, không lỗi font tiếng Việt. | **Đạt (Pass)** | — |
| `TC-05` | `v0.9-int` (22/12) | Khi Gemini API báo lỗi, widget hiển thị thông báo fallback kèm hotline chi nhánh. | **Đạt (Pass)** | — |
| `TC-06` | `v0.9-int` (22/12) *(Biên VietQR)* | Quét mã VietQR trên app ngân hàng điền đúng STK, số tiền và mã đơn hàng. | **Đạt (Pass)** | — |
| `TC-07` | `v0.9-int` (22/12) *(Biên GPS tắt)* | Khi trình duyệt từ chối quyền GPS, form cho phép khách nhập tay địa chỉ & chọn Quận bình thường. | **Đạt (Pass)** | — |

Kết luận và căn cứ: Thực thi 7 ca kiểm thử đạt `5/7` ca (**71,4%**) và phát hiện `2/7` ca lỗi nghiêm trọng (`BUG-01`, `BUG-02`) cần lập phiếu lỗi và sửa dứt điểm trước khi mở UAT.

### Phiếu lỗi

Mỗi ca chưa đạt cần một phiếu. Nếu chỉ phân tích tình huống giả định, ghi rõ nguồn và không tạo ảnh minh chứng giả.

| Mã lỗi và ca | Các bước tái hiện | Mong đợi và thực tế | Mức độ, tác động | Ảnh đã che dữ liệu | Người sửa và hạn | Cách thử lại |
| --- | --- | --- | --- | --- | --- | --- |
| `BUG-01` (`TC-01`) – *(Nguồn: Tình huống giả định kiểm thử nội bộ)* | 1\. Đăng nhập `manager_q1` (`BranchID = 1`).<br>2. Gửi `GET /api/orders?branchId=3` trên Postman. | **Mong đợi:** Trả `HTTP 403`.<br>**Thực tế:** Trả `HTTP 200` kèm đơn hàng của CN Q3. | **Critical (Chặn phát hành):** Rò rỉ dữ liệu giữa các chi nhánh, vi phạm `BR-01`. | Không tạo ảnh giả (khi chạy thật sẽ lưu ảnh Postman đã che JWT token tại `MinhChung/BUG-01.png`). | Trần Trung Hiếu (BE) – Hạn: `16:30 ngày 15/12/2026` (đã chốt sửa). | Chạy lại `TC-01` trên Postman với 2 tài khoản quản lý khác nhau; xác nhận trả `HTTP 403`. |
| `BUG-02` (`TC-03`) – *(Nguồn: Tình huống giả định kiểm thử nội bộ)* | 1\. Đăng nhập `shipper_01`.<br>2. Chọn ảnh `5.1MB` trên `ShipperPage.jsx` và bấm Hoàn tất. | **Mong đợi:** Chặn ảnh $> 5\text{MB}$, trả `HTTP 400` + thông báo tiếng Việt.<br>**Thực tế:** Server vẫn nhận và lưu file `5.1MB`. | **High (Nghiêm trọng):** Nguy cơ đầy ổ đĩa server và treo kết nối di động. | Không tạo ảnh giả (khi chạy thật sẽ lưu ảnh màn hình báo lỗi đã che SĐT tại `MinhChung/BUG-02.png`). | Trần Trung Hiếu (BE) & Nguyễn Thanh Hiếu (FE) – Hạn: `17:00 ngày 15/12/2026`. | Chạy lại `TC-03` với 3 mức dung lượng: `2MB` (Pass), `5.0MB` (Pass), `5.1MB` (Bị chặn `HTTP 400`). |

## 4. Truy vết (15 điểm)

Liên kết yêu cầu với ca và bổ sung hai ca biên.

| Yêu cầu | Ca | Kết quả | Điều kiện còn thiếu |
| --- | --- | --- | --- |
| `FR-03` – Phân quyền RBAC 1 Quản lý / 1 chi nhánh | `TC-01` | Chưa đạt (`BUG-01`) | Cần chạy kiểm thử hồi quy sau khi BE thêm lọc `req.user.BranchID`. |
| `FR-06` – Đặt món kèm định vị bản đồ Leaflet GPS | `TC-07` *(Ca biên 1: tắt quyền GPS)* | Đạt | Đã phủ trường hợp tắt GPS; cần test thêm trên trình duyệt Safari iOS qua HTTPS. |
| `FR-07` – Thanh toán tiền mặt & sinh mã VietQR | `TC-06` *(Ca biên 2: đơn giá trị lớn / lẻ)* | Đạt | Cần xác nhận lại mã QR với toàn bộ 3 chi nhánh trong bảng `Branches`. |
| `FR-08` – Đồng bộ luồng 6 trạng thái & bếp KDS | `TC-02` | Đạt | Cần test thêm kịch bản rớt mạng Wi-Fi 10 giây rồi tự kết nối lại (`auto-reconnect`). |
| `FR-12` – Shipper nội bộ chụp ảnh xác nhận giao hàng | `TC-03` | Chưa đạt (`BUG-02`) | Cần bổ sung kiểm tra định dạng file lạ (`.exe`, `.pdf`) ngoài giới hạn `5MB`. |
| `FR-16` – Biểu đồ doanh thu 12 tháng & xuất Excel | `TC-04` | Đạt | Cần test thêm tháng không có đơn nào (hiển thị `0 đ`, không lỗi `null`). |
| `FR-19` – Chatbot AI truy vấn thực đơn & fallback | `TC-05` | Đạt | Cần đo thêm thời gian phản hồi trung bình khi có 5 người hỏi đồng thời. |
| `FR-20` – Xác thực OTP Email & Quên mật khẩu | `TC-08` *(Bổ sung pha F)* | Chưa chạy | Chờ merge hoàn chỉnh `emailService.js` và `ForgotPasswordPage.jsx` ở Tuần 5. |
| `NFR-01` – Triển khai HTTPS qua Cloudflare Tunnel | `TC-09` *(Bổ sung pha H)* | Chưa chạy | Thực hiện kiểm thử chính thức trên điện thoại thật ở mốc `05/01/2027`. |

Kết luận và căn cứ: Ma trận truy vết (RTM) đảm bảo 100% yêu cầu lõi đều có ca kiểm thử tương ứng, đã bổ sung 2 ca biên quan trọng (`TC-06`, `TC-07`) và chỉ rõ điều kiện còn thiếu trước UAT.

## 5. Pareto (15 điểm)

Tính tỷ lệ và lũy kế. Chọn ưu tiên theo tần suất và hậu quả.

| Nhóm lỗi | Lượt | Tỷ lệ | Lũy kế | Ưu tiên |
| --- | --- | --- | --- | --- |
| 1\. Lỗi phân quyền RBAC & kiểm tra dữ liệu đầu vào (Backend API/Multer) | 6 | 30,0% | 30,0% | **Ưu tiên 1 (Cao nhất)** – Tần suất cao nhất & hậu quả bảo mật nghiêm trọng. |
| 2\. Lỗi hiển thị Responsive / CSS & thông báo giao diện (Frontend) | 5 | 25,0% | 55,0% | **Ưu tiên 2** – Ảnh hưởng trực tiếp trải nghiệm người dùng UAT trên di động. |
| 3\. Lỗi đồng bộ trạng thái & kết nối Socket.io / API (Tích hợp) | 4 | 20,0% | 75,0% | **Ưu tiên 3** – Ảnh hưởng luồng bếp KDS và chuyển trạng thái đơn hàng. |
| 4\. Lỗi truy vấn SQL / dữ liệu mẫu & font tiếng Việt (Database) | 2 | 10,0% | 85,0% | **Ưu tiên 4** – Cần kiểm soát để đảm bảo báo cáo doanh thu 12 tháng chính xác. |
| 5\. Lỗi dịch vụ ngoài (Gemini API timeout, định vị OSM chậm) | 2 | 10,0% | 95,0% | **Ưu tiên 5** – Đã có cơ chế fallback hotline và nhập địa chỉ thủ công. |
| 6\. Lỗi cấu hình môi trường / xung đột Git (`.env`, merge nhánh) | 1 | 5,0% | 100,0% | **Ưu tiên 6** – Đã khắc phục bằng quy tắc `COM-06` và nhánh `main` sạch. |

Kết luận và căn cứ: Tổng cộng **20 lượt lỗi** *(dữ liệu kiểm thử nội bộ giả định)*; theo nguyên lý Pareto 80/20, **3 nhóm lỗi đầu tiên chiếm tới 75,0%** tổng số lỗi. Nhóm tập trung nguồn lực xử lý triệt để nhóm lỗi **RBAC/Validate** và **Đồng bộ Socket.io** trước vì có cả tần suất cao lẫn hậu quả chặn nghiệm thu.

## 6. Kết luận (5 điểm)

Đề xuất cho thử hay hoãn, chỉ rõ việc còn mở.

| Quyết định | Bằng chứng | Phụ trách | Hạn |
| --- | --- | --- | --- |
| **Tạm hoãn mở UAT 4 giờ** cho đến khi đóng 2 lỗi chặn `BUG-01` (RBAC) và `BUG-02` (Multer) | 2 phiếu lỗi mức Critical/High ở Mục 3; điều kiện mở lại là `TC-01` và `TC-03` đạt Pass 100%. | Trần Trung Hiếu (BE) & Nguyễn Hữu Hồng (QA) | 17:00 ngày 15/12/2026 (kiểm tra hồi quy xong trước 28/12) |
| **Cho phép chạy tiếp pha tích hợp (`F`)** với 5/7 ca lõi đã đạt (`TC-02`, `TC-04`..`TC-07`) | Bảng thực thi Mục 3 cho thấy KDS $\le 2$ giây, Excel khớp SQL và VietQR/GPS hoạt động ổn định. | Cả nhóm (3 TV) | 23/12 – 28/12/2026 |
| **Theo dõi 2 việc còn mở** trước mốc bàn giao (`TC-08` OTP Email và `TC-09` HTTPS Cloudflare Tunnel) | Ma trận truy vết Mục 4 ghi nhận 2 ca chưa chạy cần chốt ở cuối pha F và pha H. | Nguyễn Hữu Hồng (QA) & Trần Trung Hiếu (BE) | 28/12/2026 (`TC-08`) & 05/01/2027 (`TC-09`) |

Kết luận và căn cứ: Nhóm không thỏa hiệp với lỗi bảo mật/dữ liệu; chỉ mở đợt UAT chính thức ngày `28/12/2026` khi đạt chuẩn **0 lỗi Critical/Blocker** và hoàn tất kiểm thử hồi quy toàn bộ ma trận RTM.

## Tệp đính kèm

* Nhom08_BT05_BaoCao.pdf
* Nhom08_BT05_DuLieu.xlsx
* Nhom08_BT05_RTM.csv
* MinhChung/ (ảnh cho ca chưa đạt – bổ sung ảnh thật đã che dữ liệu nhạy cảm khi chạy kiểm thử thực tế)

## Bài học và việc tiếp theo

| Bài học | Việc cần làm | Phụ trách | Hạn | Cách kiểm tra |
| --- | --- | --- | --- | --- |
| Phải kiểm thử sớm các ca sát biên (RBAC chéo chi nhánh, file upload $> 5\text{MB}$) ngay trong pha code để tránh dồn lỗi sang tuần UAT. | Hoàn thiện bộ `TestCases_UAT_SMARTFOOD.docx` đầy đủ 15–20 ca và chạy kiểm thử hồi quy toàn hệ thống. | Nguyễn Hữu Hồng (DB/QA) | 29/12/2026 | Tệp `TestCases_UAT_SMARTFOOD.docx` đẩy lên GitHub `/docs` với 0 lỗi Critical. |
| Dùng biểu đồ Pareto giúp đội 3 người tập trung đúng 75% nhóm lỗi trọng yếu thay vì sửa dàn trải các lỗi nhỏ. | Khắc phục các lỗi hiển thị Responsive/CSS trên di động và kiểm thử độ ổn định Socket.io trong tuần tích hợp (`F`). | Nguyễn Thanh Hiếu (FE) & Trần Trung Hiếu (BE) | 28/12/2026 | Commit `[F]` fix UI/Socket.io trên `main` và xác nhận Pass từ QA. |