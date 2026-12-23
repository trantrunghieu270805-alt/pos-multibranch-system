# Bài 04. Quản lý chi phí

Đồ án: SMART FOOD- Hệ thống đặt món ăn\
Lớp: 23DTHB2\
Nhóm: Nhóm 08\
Kỳ báo cáo: Tuần 4 – Quản lý chi phí dự án (chốt dữ liệu ngày 15/12/2026)\
Phiên bản: v1.0

Xem [yêu cầu và tiêu chí chấm](README.md). Thay dấu … bằng bài làm và thêm dòng khi cần.

| Họ và tên | Mã sinh viên | Phần thực hiện | Bằng chứng |
| --- | --- | --- | --- |
| Trần Trung Hiếu | 2380600680 | Lập dự toán ngày công, tính COCOMO, tính EVM (PV, EV, AC, CPI, SPI, EAC) | `N08_BT_Tuan4_QuanLyChiPhiDuAn.docx`, `Nhom08_BT04_DuLieu.xlsx` |
| Nguyễn Thanh Hiếu | \[Điền MSSV\] | Tham gia ước lượng chi phí nhánh Frontend (E), phân tích tài chính (NPV, ROI, Hoàn vốn) | Bảng dòng tiền 3 năm & tính toán chiết khấu |
| Nguyễn Hữu Hồng | \[Điền MSSV\] | Kiểm tra công thức Excel, đối chiếu tổng BAC và thử độ nhạy đầu vào | Bảng kiểm thử công thức & rà soát dữ liệu |

## Dữ liệu đầu vào

Nguồn và phiên bản: Kế thừa từ `N08_BT02_WBS.csv` (86 ngày công, 8 gói A–H), `N08_BT_Tuan3_QuanLyThoiGianDuAn.docx` (30 ngày làm việc: 25/11/2026 – 06/01/2027) và `N08_BT_Tuan4_QuanLyChiPhiDuAn.docx` (v1.0).\
Giả định: Đơn giá chi phí cơ hội nhân công quy đổi theo mặt bằng Fresher/Junior: Trần Trung Hiếu (BE) = `1,00 tr.đ/ngày công`, Nguyễn Thanh Hiếu (FE) = `0,95 tr.đ/ngày công`, Nguyễn Hữu Hồng (DB/QA) = `0,90 tr.đ/ngày công`. Quỹ dự phòng quản lý (`2,00 tr.đ`) theo dõi riêng ngoài đường cơ sở `BAC = 88,00 tr.đ`. Các tỷ lệ hoàn thành EVM và dòng tiền 3 năm là số liệu giả định phục vụ thực hành phân tích tài chính.\
Khác biệt so với kỳ trước: Chuyển đổi toàn bộ 86 ngày công ở Bài 02–03 thành ngân sách cơ sở `BAC = 88,00 tr.đ`, bổ sung so sánh COCOMO, đánh giá hiệu suất EVM tại cuối Tuần 3 và phân tích hiệu quả đầu tư (NPV, ROI, hoàn vốn).

## 1. Ước lượng (25 điểm)

So sánh COCOMO với dự toán ngày công, giải thích giả định.

| Gói | Người phụ trách | Ngày công từng người | Đơn giá | Chi khác | Tổng |
| --- | --- | --- | --- | --- | --- |
| A – Khảo sát & phạm vi (6 nc) | Trần Trung Hiếu | BE: 2, FE: 2, DB: 2 | BE 1,00; FE 0,95; DB 0,90 | 0,30 tr.đ (in ấn, khảo sát) | 6,00 tr.đ |
| B – Đặc tả 5 vai trò (6 nc) | Trần Trung Hiếu | BE: 2, FE: 2, DB: 2 | BE 1,00; FE 0,95; DB 0,90 | 0,30 tr.đ (tài liệu UML) | 6,00 tr.đ |
| C – Thiết kế CSDL & KT (12 nc) | Nguyễn Hữu Hồng | BE: 4, FE: 2, DB: 6 | BE 1,00; FE 0,95; DB 0,90 | 1,20 tr.đ (môi trường SQL, công cụ) | 12,50 tr.đ |
| D – Lập trình Backend (16 nc) | Trần Trung Hiếu | BE: 12, DB: 4 | BE 1,00; DB 0,90 | 1,40 tr.đ (Gemini API, Cloudflare) | 17,00 tr.đ |
| E – Lập trình Frontend (14 nc) | Nguyễn Thanh Hiếu | BE: 2, FE: 12 | BE 1,00; FE 0,95 | 0,60 tr.đ (thiết bị test mobile) | 14,00 tr.đ |
| F – Tích hợp E2E (14 nc) | Trần Trung Hiếu | BE: 6, FE: 4, DB: 4 | BE 1,00; FE 0,95; DB 0,90 | 0,60 tr.đ (môi trường staging) | 14,00 tr.đ |
| G – Kiểm thử UAT (12 nc) | Nguyễn Hữu Hồng | BE: 4, FE: 2, DB: 6 | BE 1,00; FE 0,95; DB 0,90 | 0,70 tr.đ (hỗ trợ test UAT) | 12,00 tr.đ |
| H – Triển khai & bàn giao (6 nc) | Trần Trung Hiếu | BE: 4, FE: 1, DB: 1 | BE 1,00; FE 0,95; DB 0,90 | 0,65 tr.đ (tên miền, in báo cáo) | 6,50 tr.đ |

Kết luận và căn cứ: Tổng dự toán theo phương pháp từ dưới lên (Bottom-up) là **86 ngày công**, gồm `82,25 tr.đ` chi phí nhân công quy đổi và `5,75 tr.đ` chi phí khác, tạo thành ngân sách cơ sở **`BAC = 88,00 triệu đồng`** (cộng quỹ dự phòng quản lý `2,00 tr.đ` thành tổng kinh phí dự kiến `90,00 tr.đ`).

### Dự toán theo COCOMO

Quy mô và căn cứ: Ước lượng quy mô mã nguồn tự viết của dự án SMART FOOD là **$2{,}0$ KLOC** (gồm Backend Node.js/Express/Socket.io, Frontend React 11 trang & 4 component, và các script SQL Server; không tính mã nguồn thư viện `node_modules`).\
Hệ số đã chọn: Chế độ **Organic** ($a = 2{,}4$; $b = 1{,}05$) vì đội nhóm nhỏ (3 người), bài toán ứng dụng web quản lý bán hàng quen thuộc và yêu cầu không quá ràng buộc phần cứng đặc thù.\
Số người-tháng: $E = 2{,}4 \times (2{,}0)^{1{,}05} = 2{,}4 \times 2{,}0705 \approx 4{,}97$ người-tháng.\
Cách đổi ra ngày công: Quy đổi chuẩn 1 tháng = 22 ngày làm việc $\Rightarrow 4{,}97 \times 22 \approx 109{,}3$ ngày công.\
Giải thích chênh lệch giữa hai cách tính: COCOMO cho kết quả cao hơn dự toán từ dưới lên `23,3 ngày công` ($109{,}3$ so với $86$ ngày công) vì mô hình COCOMO cơ bản được xây dựng cho lập trình truyền thống, chưa phản ánh mức độ tái sử dụng cao của hệ sinh thái hiện đại (Tailwind CSS, Leaflet, Recharts, SheetJS, Socket.io, Multer) giúp nhóm rút ngắn đáng kể thời gian viết mã.

## 2. Giá trị thu được (30 điểm)

Chốt một ngày, tính PV, EV, AC, CV, SV, CPI, SPI, EAC và giải thích.

| Chỉ số | Phép tính | Đơn vị | Nhận xét |
| --- | --- | --- | --- |
| PV (Planned Value) | Tổng giá trị kế hoạch đến hết ngày 15/12/2026 (cuối Tuần 3) | `43,43` triệu đồng | Khối lượng dự kiến hoàn thành A, B, C (100%), D (50%), E (60%). |
| EV (Earned Value) | Tổng giá trị thực tế làm được đến hết ngày 15/12/2026 | `40,85` triệu đồng | A, B, C (100%), E (60%), nhưng D (Backend) mới đạt 35%. |
| AC (Actual Cost) | Chi phí thực tế đã phát sinh đến hết ngày 15/12/2026 | `44,50` triệu đồng | Phát sinh thêm công xử lý lỗi RBAC 1 Quản lý/1 CN và cấu hình AI. |
| CV (Cost Variance) | $CV = EV - AC = 40{,}85 - 44{,}50 = -3{,}65$ | `-3,65` triệu đồng | Âm: chi phí thực tế đang vượt dự toán `3,65 tr.đ` cho phần việc đã làm. |
| SV (Schedule Variance) | $SV = EV - PV = 40{,}85 - 43{,}43 = -2{,}58$ | `-2,58` triệu đồng | Âm: tiến độ khối lượng đang chậm so với kế hoạch `2,58 tr.đ` (tập trung ở gói D). |
| CPI (Cost Performance Index) | $CPI = EV / AC = 40{,}85 / 44{,}50 \approx 0{,}9180$ | `0,9180` (hệ số) | $< 1$: mỗi 1 đồng chi ra chỉ thu về khoảng `0,918` đồng giá trị công việc. |
| SPI (Schedule Performance Index) | $SPI = EV / PV = 40{,}85 / 43{,}43 \approx 0{,}9406$ | `0,9406` (hệ số) | $< 1$: tiến độ đạt khoảng `94,06%` kế hoạch, trạng thái cảnh báo **Vàng (Amber)**. |
| EAC (Estimate at Completion) | $EAC = BAC / CPI = 88{,}00 / 0{,}9180 \approx 95{,}86$ | `95,86` triệu đồng | Nếu giữ nguyên hiệu suất hiện tại, dự án sẽ vượt BAC khoảng `7,86 tr.đ` (cần khắc phục ngay ở Tuần 4). |

Kết luận và căn cứ: Tại ngày chốt `15/12/2026`, cả `CPI = 0,9180` và `SPI = 0,9406` đều dưới ngưỡng `1,00` do gói Backend (`D`) chậm tiến độ; nhóm áp dụng biện pháp đóng băng phạm vi lõi và hỗ trợ chéo từ DB/FE để kéo chỉ số về $\ge 0{,}95$ trong Tuần 4.

## 3. Tài chính (35 điểm)

Ghi căn cứ giả định, tính NPV, ROI và hoàn vốn.

| Kỳ | Tiền thuần | Hệ số | Hiện giá | Lũy kế |
| --- | --- | --- | --- | --- |
| Năm 0 (Đầu tư ban đầu) | `-88,00` tr.đ | `1,0000` | `-88,00` tr.đ | `-88,00` tr.đ |
| Năm 1 | `+40,00` tr.đ | `0,9091` | `+36,36` tr.đ | `-51,64` tr.đ |
| Năm 2 | `+45,00` tr.đ | `0,8264` | `+37,19` tr.đ | `-14,45` tr.đ |
| Năm 3 | `+50,00` tr.đ | `0,7513` | `+37,57` tr.đ | `+23,12` tr.đ |

Kết luận và căn cứ: Giả định triển khai SMART FOOD cho chuỗi 3 chi nhánh F&B giúp tiết kiệm chi phí nhân sự đối soát chuyển khoản/gom báo cáo, giảm thất thoát phiếu bếp và tăng đơn hàng đặt trực tuyến; dòng tiền thuần tăng dần từ `40` lên `50 tr.đ/năm` trong 3 năm. Dự án mang lại giá trị hiện tại ròng dương nên **khả thi về mặt tài chính**.

Suất chiết khấu và căn cứ: Chọn suất chiết khấu $r = 10\%/\text{năm}$ dựa trên mặt bằng lãi suất vốn lưu động và mức rủi ro trung bình của dự án CNTT quy mô nhỏ tại Việt Nam.\
NPV: $NPV = -88{,}00 + 36{,}36 + 37{,}19 + 37{,}57 = +23{,}12$ triệu đồng ($> 0$).\
ROI: $ROI = \frac{(40 + 45 + 50) - 88}{88} \times 100\% = \frac{47}{88} \times 100\% \approx 53{,}41\%$ (tính theo hiện giá ròng: $\frac{23{,}12}{88{,}00} \times 100\% \approx 26{,}27\%$).\
Thời gian hoàn vốn: Hoàn vốn có chiết khấu $= 2 + \frac{14{,}45}{37{,}57} \approx 2{,}38$ năm (khoảng **2 năm 5 tháng**); hoàn vốn không chiết khấu $= 2 + \frac{3{,}00}{50{,}00} = 2{,}06$ năm.

## 4. Công thức (10 điểm)

Đối chiếu tổng và thử thay một đầu vào.

| Ô nhập | Giá trị cũ | Giá trị mới | Kết quả |
| --- | --- | --- | --- |
| Đơn giá nhân công BE (`Trần Trung Hiếu`) | `1,00` tr.đ/ngày | `1,10` tr.đ/ngày | Tổng BAC tăng tự động từ `88,00` lên `91,60` tr.đ (`+3,60` tr.đ cho 36 ngày công BE). |
| % hoàn thành thực tế gói D (Backend) | `35%` | `50%` | `EV` tăng tự động lên `43,40` tr.đ, `SPI` tăng lên `0,9993` (đúng tiến độ), `CPI` tăng lên `0,9753`. |
| Suất chiết khấu $r$ (bảng NPV) | `10%` | `12%` | `NPV` giảm tự động từ `+23,12` xuống `+19,35` tr.đ (vẫn $> 0$, dự án vẫn khả thi). |

Kết luận và căn cứ: Toàn bộ bảng tính trong `Nhom08_BT04_DuLieu.xlsx` đều dùng công thức liên kết động (`SUM`, `NPV`, phép chia `CPI/SPI`), không nhập cứng kết quả; khi thay đổi 1 ô đầu vào, các chỉ số tổng hợp cập nhật tức thời và chính xác.

## Tệp đính kèm

* Nhom08_BT04_BaoCao.pdf (xuất từ `N08_BT_Tuan4_QuanLyChiPhiDuAn.docx`)
* Nhom08_BT04_DuLieu.xlsx

## Bài học và việc tiếp theo

| Bài học | Việc cần làm | Phụ trách | Hạn | Cách kiểm tra |
| --- | --- | --- | --- | --- |
| Theo dõi EVM sớm ở cuối Tuần 3 giúp phát hiện kịp thời tình trạng vượt chi phí (`CPI = 0,918`) và chậm tiến độ ở gói D. | Tập trung hoàn tất gói D & E đúng hạn Tuần 4, kiểm soát không phát sinh thêm chi phí ngoài dự toán. | Trần Trung Hiếu & Cả nhóm | 21/12/2026 | Cập nhật bảng EVM cuối Tuần 4 đạt $CPI \ge 0{,}95$ và $SPI \ge 0{,}95$. |
| Tách riêng quỹ dự phòng quản lý (`2,00 tr.đ`) khỏi `BAC` giúp đánh giá trung thực hiệu suất chi phí thực tế của đội. | Kết hợp chỉ số EVM vào báo cáo trạng thái RAG hằng tuần gửi Giảng viên (Bài 07 – Truyền thông). | Trần Trung Hiếu & Nguyễn Hữu Hồng | 22/12/2026 | Đối chiếu số liệu EVM trong `Nhom08_BT07_BaoCao.docx` khớp 100% với Bài 04. |