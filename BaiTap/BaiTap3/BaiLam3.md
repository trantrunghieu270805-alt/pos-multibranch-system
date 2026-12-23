# Bài 03. Quản lý thời gian

Đồ án: SMART FOOD- Hệ thống đặt món ăn\
Lớp: 23DTHB2\
Nhóm: Nhóm 08\
Kỳ báo cáo: Tuần 3 – Quản lý thời gian dự án (09/12/2026)\
Phiên bản: v1.0

Xem [yêu cầu và tiêu chí chấm](README.md). Thay dấu … bằng bài làm và thêm dòng khi cần.

| Họ và tên | Mã sinh viên | Phần thực hiện | Bằng chứng |
| --- | --- | --- | --- |
| Trần Trung Hiếu | 2380600680 | Lập mạng AON, tính CPM, đường tới hạn, biểu đồ Gantt & nén lịch | `N08_BT_Tuan3_QuanLyThoiGianDuAn.docx`, commit GitHub |
| Nguyễn Thanh Hiếu | \[Điền MSSV\] | Rà soát thời lượng nhánh Frontend (E), phối hợp tính PERT & lịch tuần | Bảng phân công tuần & lịch nhánh Frontend |
| Nguyễn Hữu Hồng | \[Điền MSSV\] | Rà soát thời lượng CSDL/Kiểm thử (C, G), kiểm tra công thức Excel | `Nhom08_BT03_DuLieu.xlsx` & đối chiếu số liệu |

## Dữ liệu đầu vào

Nguồn và phiên bản: Kế hoạch phạm vi & WBS từ Bài 02 (`N08_BT02_ScopeBaseline.docx`, `N08_BT02_WBS.csv`, phiên bản v1.0) và tài liệu `N08_BT_Tuan3_QuanLyThoiGianDuAn.docx`.\
Giả định: Nhóm gồm 3 thành viên (BE, FE, DB/QA), làm việc 5 ngày/tuần từ 25/11/2026 đến 06/01/2027 (tổng 30 ngày làm việc, không tính ngày nghỉ lễ 01/01/2027). Nhánh D (Backend) và E (Frontend) chạy song song sau C; các quan hệ phụ thuộc đều là Kết thúc – Bắt đầu (FS), chưa tính dự phòng riêng.\
Khác biệt so với kỳ trước: Chuẩn hóa tên đề tài thành **SMART FOOD- Hệ thống đặt món ăn**, bổ sung tính toán đầy đủ PERT (kỳ vọng, phương sai, xác suất hoàn thành) cho toàn bộ 8 công việc A–H và phương án nén lịch giảm 3 ngày.

## 1. Mạng AON và CPM (65 điểm)

Vẽ mạng, tính thuận nghịch, tìm đường tới hạn, lập Gantt.

| Mã | Trước | Ngày | ES | EF | LS | LF | Dự trữ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | — | 3 | 0 | 3 | 0 | 3 | 0 |
| B | A | 3 | 3 | 6 | 3 | 6 | 0 |
| C | B | 5 | 6 | 11 | 6 | 11 | 0 |
| D | C | 8 | 11 | 19 | 11 | 19 | 0 |
| E | C | 7 | 11 | 18 | 12 | 19 | 1 |
| F | D, E | 5 | 19 | 24 | 19 | 24 | 0 |
| G | F | 4 | 24 | 28 | 24 | 28 | 0 |
| H | G | 2 | 28 | 30 | 28 | 30 | 0 |

Kết luận và căn cứ: Dự án có 2 đường đi chính là `A – B – C – D – F – G – H` (30 ngày) và `A – B – C – E – F – G – H` (29 ngày). Đường tới hạn là `A – B – C – D – F – G – H` với độ dự trữ bằng 0 ở tất cả các công việc trên đường này; chỉ duy nhất công việc E (Lập trình Frontend) có 1 ngày dự trữ toàn phần ($LS - ES = 12 - 11 = 1$).

### Sơ đồ mạng và biểu đồ Gantt

Chèn sơ đồ hoặc đường dẫn kèm phiên bản: Xem Hình 1 (Sơ đồ mạng AON) và Hình 2 (Biểu đồ Gantt) trong tệp đính kèm `Nhom08_BT03_BaoCao.pdf` (và `N08_BT_Tuan3_QuanLyThoiGianDuAn.docx`, phiên bản v1.0).\
Đường tới hạn: `A – B – C – D – F – G – H`.\
Thời lượng dự án: 30 ngày làm việc (6 tuần, từ 25/11/2026 đến 06/01/2027).\
Ảnh hưởng nếu một việc trễ hai ngày: Nếu một công việc trên đường tới hạn (ví dụ D – Backend) trễ 2 ngày và không có biện pháp bù tiến độ, toàn bộ dự án sẽ trễ đúng 2 ngày (lùi hạn bàn giao từ 06/01/2027 sang 08/01/2027). Nếu công việc E (Frontend, dự trữ 1 ngày) trễ 2 ngày, 1 ngày đầu nằm trong dự trữ nên không ảnh hưởng, nhưng ngày trễ thứ 2 sẽ làm công việc F bắt đầu muộn 1 ngày và kéo tổng thời lượng dự án tăng lên 31 ngày (trễ 1 ngày).

## 2. Ước lượng PERT (20 điểm)

Tính kỳ vọng, phương sai và xác suất theo hạn nhóm chọn.

| Mã | a | m | b | Kỳ vọng | Phương sai |
| --- | --- | --- | --- | --- | --- |
| A | 2 | 3 | 4 | 3,00 | 0,1111 |
| B | 2 | 3 | 4 | 3,00 | 0,1111 |
| C | 4 | 5 | 6 | 5,00 | 0,1111 |
| D | 6 | 8 | 10 | 8,00 | 0,4444 |
| E | 5 | 7 | 9 | 7,00 | 0,4444 |
| F | 4 | 5 | 6 | 5,00 | 0,1111 |
| G | 3 | 4 | 5 | 4,00 | 0,1111 |
| H | 1 | 2 | 3 | 2,00 | 0,1111 |

Kết luận và căn cứ: Áp dụng công thức kỳ vọng $T_E = (a + 4m + b)/6$ và phương sai $\sigma^2 = ((b - a)/6)^2$. Công việc D (Lập trình Backend: API, RBAC, Socket.io KDS, VietQR, AI) và E (Frontend 5 phân hệ) có phương sai lớn nhất (`0,4444`), phản ánh mức độ bất định kỹ thuật cao nhất cần theo dõi sát.

Đường đang xét: Đường tới hạn `A – B – C – D – F – G – H`.\
Tổng kỳ vọng: $T_E = 3 + 3 + 5 + 8 + 5 + 4 + 2 = 30{,}00$ ngày làm việc.\
Độ lệch chuẩn: $\sigma = \sqrt{0{,}1111 \times 6 + 0{,}4444} = \sqrt{1{,}1111} \approx 1{,}0541$ ngày.\
Hạn: $T = 32$ ngày làm việc (tương đương cộng thêm 2 ngày dự phòng so với kế hoạch 30 ngày).\
Z: $Z = (32 - 30) / 1{,}0541 \approx 1{,}8974$.\
Xác suất: $P(T \le 32) \approx 97{,}11\%$ (nếu xét đúng hạn $T = 30$ ngày thì $Z = 0 \Rightarrow P = 50\%$).\
Giới hạn của cách ước lượng: PERT giả định thời gian các công việc độc lập nhau và chỉ tính xác suất trên một đường găng chính (bỏ qua rủi ro nhánh song song E trễ vượt D); các giá trị $a, m, b$ mang tính ước lượng chủ quan của nhóm sinh viên nên cần hiệu chỉnh theo tiến độ thực tế hằng tuần.

## 3. Nén lịch (15 điểm)

Đề xuất giảm 3 ngày, kiểm tra đường găng lại sau từng bước.

| Bước | Việc | Chi tăng | Thời gian mới | Quyết định |
| --- | --- | --- | --- | --- |
| Bước 1 | Nén D (Backend) giảm 1 ngày ($8 \to 7$ ngày) bằng cách huy động Nguyễn Hữu Hồng hỗ trợ viết sẵn query SQL 12 tháng & tăng ca 1 buổi tối | +1,00 tr.đ | 29 ngày (Xuất hiện 2 đường găng song song: `A-B-C-D-F-G-H` = 29 và `A-B-C-E-F-G-H` = 29) | Chọn — D nằm trên đường găng duy nhất, chi phí nén thấp nhất. |
| Bước 2 | Nén F (Tích hợp) giảm 1 ngày ($5 \to 4$ ngày) bằng cách áp dụng Fast-tracking nhẹ (test ghép nối từng API ngay khi xong) & làm thêm cuối tuần | +1,20 tr.đ | 28 ngày (Cả 2 đường găng cùng giảm xuống 28 ngày vì F là nút chung) | Chọn — Nén 1 việc chung F giúp rút ngắn đồng thời cả 2 đường găng, tiết kiệm hơn nén song song cả D và E. |
| Bước 3 | Nén G (Kiểm thử UAT) giảm 1 ngày ($4 \to 3$ ngày) bằng cách chuẩn bị trước bộ Test Case từ Tuần 4 và cả 3 thành viên cùng chạy test & sửa lỗi song song | +1,20 tr.đ | 27 ngày (Cả 2 đường găng cùng giảm xuống 27 ngày) | Chọn — G là nút chung trên cả 2 đường găng, không cắt giảm chất lượng kiểm thử RBAC. |

Kết luận và căn cứ: Sau 3 bước nén lịch, tổng thời lượng dự án giảm đúng 3 ngày (từ 30 ngày xuống 27 ngày làm việc) với tổng chi phí tăng thêm là `3,40 triệu đồng` (nằm trong mức kiểm soát nếu cần bù tiến độ). Việc kiểm tra lại đường găng sau Bước 1 là bắt buộc vì khi D giảm còn 7 ngày, nhánh E trở thành đường găng song song; do đó ở Bước 2 và Bước 3 phải nén các công việc chung (F, G) mới rút ngắn được tổng thời gian dự án.

## Tệp đính kèm

* Nhom08_BT03_BaoCao.pdf (xuất từ `N08_BT_Tuan3_QuanLyThoiGianDuAn.docx`)
* Nhom08_BT03_DuLieu.xlsx

## Bài học và việc tiếp theo

| Bài học | Việc cần làm | Phụ trách | Hạn | Cách kiểm tra |
| --- | --- | --- | --- | --- |
| Nhánh D (Backend) không có dự trữ và có phương sai PERT cao nhất (0,4444) nên dễ làm trễ toàn dự án. | Theo dõi tiến độ D hai lần/tuần và nhờ DB viết sẵn truy vấn thống kê 12 tháng. | Trần Trung Hiếu, Nguyễn Hữu Hồng | 21/12/2026 | Đối chiếu % hoàn thành D trên báo cáo tuần & GitHub commits. |
| Khi nén lịch phải kiểm tra lại đường găng sau mỗi bước để tránh nén nhầm việc không còn găng. | Cập nhật file Excel lịch trình & đối chiếu chỉ số SPI/CPI ở Bài 04 (Quản lý chi phí). | Trần Trung Hiếu | 22/12/2026 | File `Nhom08_BT03_DuLieu.xlsx` và báo cáo EVM Tuần 4 khớp mốc ngày. |