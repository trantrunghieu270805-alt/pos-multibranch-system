# Bài 02. Quản lý phạm vi

Đồ án: SMART FOOD- Hệ thống đặt món ăn\
Lớp: 23DTHB2\
Nhóm: Nhóm 08\
Kỳ báo cáo: Tuần 2 – Quản lý phạm vi dự án (02/12/2026)\
Phiên bản: v1.0

Xem [yêu cầu và tiêu chí chấm](README.md). Thay dấu … bằng bài làm và thêm dòng khi cần.

| Họ và tên | Mã sinh viên | Phần thực hiện | Bằng chứng |
| --- | --- | --- | --- |
| Trần Trung Hiếu | 2380600680 | Trưởng nhóm / Backend; chủ trì Mục 1 (Mô tả công việc), Mục 2 (Tờ trình rút gọn), Mục 3 (Cây WBS) | `N08_BT02_ScopeBaseline.docx`, `N08_BT02_WBS.csv`, `BaiLam_BT02.md` |
| Nguyễn Thanh Hiếu | \[Điền MSSV\] | Frontend; phối hợp Mục 3 (nhánh Frontend E), Mục 4 (Từ điển gói E, F) và rà soát tiêu chí kiểm thử giao diện | Danh mục phân hệ FE 5 vai trò & bảng tiêu chí UI/UX |
| Nguyễn Hữu Hồng | \[Điền MSSV\] | Database / QA; chủ trì Mục 4 (Từ điển gói C, G, H), Mục 5 (Tệp lịch CSV) và Mục 6 (Kiểm tra quy tắc 100%) | Bảng đối chiếu quy tắc 100% và tệp `N08_BT02_WBS.csv` |

## Dữ liệu đầu vào

Nguồn và phiên bản: Kế thừa từ `Nhom08_BT01_KhoiTaoDuAn.docx` (v1.0), tài liệu `DacTaNghiepVu_SMARTFOOD.docx` (v1.0) và định hướng bài giảng Quản lý phạm vi học phần MAN104 (HUTECH).\
Giả định: Nhóm gồm 3 thành viên làm việc 5 ngày/tuần trong 6 tuần (30 ngày làm việc từ 25/11/2026 đến 06/01/2027, trừ lễ 01/01/2027); tổng khối lượng công việc phân bổ là **86 ngày công** (trong trần 90 ngày công của đội) với ngân sách cơ sở `BAC = 88,00 triệu đồng`.\
Khác biệt so với kỳ trước: Chi tiết hóa phạm vi từ Tờ trình Bài 01 thành đường cơ sở phạm vi (Scope Baseline), phân rã thành cây WBS 4 cấp, từ điển 8 gói công việc kiểm chứng được và bảng dữ liệu lịch phục vụ lập sơ đồ mạng CPM/Gantt ở Tuần 3.

## 1. Mô tả công việc (20 điểm)

Nêu kết quả, giới hạn, tiêu chí đạt và phần loại trừ.

| Yêu cầu | Trong phạm vi | Ngoài phạm vi | Cách thử |
| --- | --- | --- | --- |
| 1\. Phân quyền RBAC 5 vai trò & Bảo mật | Đăng ký, đăng nhập JWT, băm mật khẩu bcrypt; 5 phân hệ (`/owner`, `/manager`, `/chef`, `/shipper`, `/customer`); quy tắc cách ly dữ liệu **1 Quản lý / 1 chi nhánh**. | Đăng nhập sinh trắc học (FaceID/Vân tay) hoặc tích hợp SSO doanh nghiệp bên ngoài. | Chạy bộ test case Postman kiểm tra HTTP 401/403 khi truy cập chéo chi nhánh hoặc sai vai trò. |
| 2\. Đặt món, định vị GPS & Thanh toán | Chọn chi nhánh, giỏ hàng, định vị bản đồ OpenStreetMap/Leaflet (nhận diện Quận/Khu vực), thanh toán Tiền mặt (COD) và sinh mã VietQR tự động theo tài khoản chi nhánh. | Tích hợp cổng thanh toán ví điện tử (MoMo, ZaloPay, thẻ quốc tế Visa/Master) và ứng dụng di động Native iOS/Android. | Đặt thử đơn trên trình duyệt di động HTTPS, kéo ghim GPS và kiểm tra mã VietQR điền đúng STK, số tiền, mã đơn. |
| 3\. Luồng đơn 6 trạng thái & Bếp KDS Real-time | Đồng bộ tức thời qua Socket.io: Chờ duyệt $\to$ Đã duyệt $\to$ Đang chế biến $\to$ Bếp hoàn thành $\to$ Đang giao $\to$ Hoàn tất (và Đã hủy); màn hình bếp KDS tự cập nhật không cần tải lại trang. | Hệ thống in hóa đơn nhiệt vật lý qua Bluetooth/USB và quản lý định lượng kho nguyên liệu (BOM/Recipe). | Đo độ trễ Socket.io từ lúc Quản lý duyệt đến khi hiện phiếu trên KDS ($\le 2$ giây) với 10 đơn liên tiếp. |
| 4\. Giao hàng nội bộ & Chụp ảnh xác nhận | Đội ngũ shipper nội bộ tự cập nhật khu vực giao hàng, mở Google Maps chỉ đường từ tọa độ GPS và bắt buộc chụp/tải ảnh xác nhận (Multer $\le 5\text{MB}$) mới chốt Hoàn tất. | Tích hợp API đối tác giao hàng bên thứ ba (GrabFood, ShopeeFood, Ahamove...) và theo dõi vị trí shipper liên tục theo giây. | Test Shipper bấm Hoàn tất khi chưa có ảnh (phải bị chặn) và upload ảnh JPG/PNG $\le 5\text{MB}$ hiển thị lại cho Khách & Quản lý. |
| 5\. Quản trị chuỗi, Báo cáo & Chatbot AI | Chủ doanh nghiệp quản lý User, CRUD Thực đơn kèm ảnh, xem biểu đồ doanh thu 12 tháng (Recharts), xuất Excel (`.xlsx`); Chatbot AI (Gemini Function Calling) truy vấn SQL Server; triển khai HTTPS Cloudflare Tunnel. | Hệ thống kế toán ERP, xuất hóa đơn điện tử thuế, đa tiền tệ/đa quốc gia và bảo trì vận hành dài hạn sau nghiệm thu. | Đối chiếu số liệu biểu đồ & file Excel với câu lệnh `SUM()` SQL Server (khớp 100% đơn trạng thái 6, không lỗi font); test hỏi đáp Chatbot AI. |

Kết luận và căn cứ: Năm nhóm yêu cầu trên xác định rõ ranh giới **In-Scope / Out-of-Scope** và tiêu chí kiểm chứng cụ thể, làm căn cứ đóng băng phạm vi lõi và tránh phình to phạm vi (Scope Creep).

## 2. Tờ trình rút gọn (15 điểm)

Đối chiếu cam kết từ bài 1 và thẩm quyền thay đổi.

| Mục tiêu | Hạn | Ngân sách | Người duyệt |
| --- | --- | --- | --- |
| Hoàn tất khảo sát, đặc tả nghiệp vụ 5 vai trò (A–B) và chốt thiết kế CSDL SQL Server chuẩn Unicode + kiến trúc hệ thống (C). | 09/12/2026 (Hết ngày làm việc 11) | 24,50 triệu đồng (tích lũy đến hết C) | Giảng viên hướng dẫn MAN104 & Trần Trung Hiếu (Trưởng nhóm) |
| Hoàn tất lập trình song song Backend (D: API, RBAC, KDS, VietQR, AI), Frontend (E: 5 phân hệ, Leaflet, Excel) và tích hợp E2E (F). | 28/12/2026 (Hết ngày làm việc 24) | 71,00 triệu đồng (tích lũy đến hết F) | Trần Trung Hiếu (duyệt kỹ thuật nội bộ) & Giảng viên (theo dõi mốc) |
| Hoàn tất kiểm thử UAT (G: 0 lỗi Critical), triển khai HTTPS (Cloudflare Tunnel), Backup SQL và bàn giao toàn bộ đồ án (H). | 06/01/2027 (Hết ngày làm việc 30) | `BAC = 88,00` triệu đồng (Dự phòng riêng `2,00` tr.đ) | Giảng viên hướng dẫn MAN104 (phê duyệt nghiệm thu & thay đổi $> 1$ ngày công / vượt BAC) |

Kết luận và căn cứ: Các mốc hạn, ngân sách và thẩm quyền duyệt khớp 100% với Tờ trình Bài 01; mọi yêu cầu thay đổi phạm vi làm tăng thời gian $> 1$ ngày công hoặc vượt BAC đều phải qua quy trình duyệt thay đổi (`COM-08`).

## 3. Cây WBS (30 điểm)

Phân rã bốn cấp đến đầu ra có thể giao trách nhiệm.

| Mã | Cha | Cấp | Đầu ra |
| --- | --- | --- | --- |
| `1` | — | 1 | Hệ thống đặt món ăn đa chi nhánh **SMART FOOD** |
| `1.1` | `1` | 2 | Khởi tạo và Phân tích yêu cầu |
| `1.1.1` | `1.1` | 3 | Hồ sơ khảo sát & phạm vi dự án |
| `1.1.1.1` | `1.1.1` | 4 | **Gói A:** Tờ trình khởi tạo, kết quả khảo sát F&B và ranh giới phạm vi (`BT01`, `BT02`) |
| `1.1.2` | `1.1` | 3 | Tài liệu đặc tả nghiệp vụ hệ thống |
| `1.1.2.1` | `1.1.2` | 4 | **Gói B:** Đặc tả chức năng 5 vai trò RBAC (`FR-01..FR-22`) & sơ đồ UML (`Use Case, Activity, Sequence`) |
| `1.2` | `1` | 2 | Thiết kế và Xây dựng hệ thống |
| `1.2.1` | `1.2` | 3 | Thiết kế nền tảng kỹ thuật & CSDL |
| `1.2.1.1` | `1.2.1` | 4 | **Gói C:** Lược đồ ERD 6 bảng SQL Server (`NVARCHAR`), script `init_pos_db.sql` & wireframe 5 phân hệ |
| `1.2.2` | `1.2` | 3 | Xây dựng mã nguồn Backend & Frontend |
| `1.2.2.1` | `1.2.2` | 4 | **Gói D:** Mã nguồn Backend (`server.js`, JWT/RBAC, Socket.io KDS, VietQR, Multer, Gemini AI) |
| `1.2.2.2` | `1.2.2` | 4 | **Gói E:** Mã nguồn Frontend React/Tailwind (5 phân hệ, Leaflet GPS, biểu đồ 12 tháng & xuất Excel) |
| `1.3` | `1` | 2 | Tích hợp và Kiểm thử chất lượng |
| `1.3.1` | `1.3` | 3 | Tích hợp toàn hệ thống E2E |
| `1.3.1.1` | `1.3.1` | 4 | **Gói F:** Hệ thống ghép nối BE–FE–SQL Server, 4 file migration, dữ liệu mẫu & luồng 6 trạng thái thông suốt |
| `1.3.2` | `1.3` | 3 | Kiểm thử chức năng & UAT |
| `1.3.2.1` | `1.3.2` | 4 | **Gói G:** Bộ kịch bản `TestCases_UAT_SMARTFOOD.docx` (Pass 100%, 0 lỗi Critical) & các bản vá lỗi RBAC/UI |
| `1.4` | `1` | 2 | Triển khai và Bàn giao dự án (gồm `1.4.1` Triển khai vận hành $\to$ `1.4.1.1` **Gói H:** Bản web HTTPS Cloudflare Tunnel, script `backup_smartfood.sql`, `README.md` & Release `v1.0.0`) |

Kết luận và căn cứ: Cây WBS phân rã chặt chẽ 4 cấp theo định hướng đầu ra (Deliverable-oriented), đi đến đúng **8 gói lá (`A` đến `H`)** có thể giao trực tiếp cho từng thành viên và ánh xạ 1–1 sang sơ đồ mạng CPM/Gantt.

## 4. Từ điển (20 điểm)

Mô tả ít nhất tám gói có thể kiểm chứng.

| Mã | Việc | Phụ trách | Tiêu chí | Công |
| --- | --- | --- | --- | --- |
| `1.1.1.1` (A) | Khảo sát nhu cầu, xác định phạm vi & lập WBS | Trần Trung Hiếu | Hoàn thành Tờ trình khởi tạo, bảng In/Out-of-Scope và cây WBS 4 cấp không thiếu hạng mục. | 6 ngày công |
| `1.1.2.1` (B) | Phân tích yêu cầu & đặc tả 5 vai trò RBAC | Trần Trung Hiếu | Đủ 22 yêu cầu chức năng (`FR-01..FR-22`), 8 quy tắc nghiệp vụ (`BR-01..BR-08`) và sơ đồ UML. | 6 ngày công |
| `1.2.1.1` (C) | Thiết kế CSDL SQL Server, giao diện & kiến trúc | Nguyễn Hữu Hồng | Script `init_pos_db.sql` chạy sạch trên SSMS, chuẩn `NVARCHAR` tiếng Việt, chốt wireframe 5 vai trò. | 12 ngày công |
| `1.2.2.1` (D) | Lập trình Backend (API, RBAC, KDS, VietQR, AI) | Trần Trung Hiếu | 100% API hoạt động trên Postman; chặn truy cập chéo chi nhánh (HTTP 403); Multer chặn file $> 5\text{MB}$. | 16 ngày công |
| `1.2.2.2` (E) | Lập trình Frontend React (5 phân hệ, Map, Excel) | Nguyễn Thanh Hiếu | Giao diện Responsive 5 vai trò; ghim GPS Leaflet nhận diện Quận; vẽ biểu đồ 12 tháng & tải `.xlsx`. | 14 ngày công |
| `1.3.1.1` (F) | Tích hợp E2E 5 phân hệ & tối ưu SQL Server | Trần Trung Hiếu | Chạy thông suốt luồng 6 trạng thái qua Socket.io (độ trễ KDS $\le 2$ giây), chạy đủ 4 migration SQL. | 14 ngày công |
| `1.3.2.1` (G) | Kiểm thử chức năng, phân quyền RBAC, UAT & sửa lỗi | Nguyễn Hữu Hồng | 100% test case UAT đạt Pass, 0 lỗi Critical/Blocker, doanh thu Excel khớp 100% SQL Server. | 12 ngày công |
| `1.4.1.1` (H) | Triển khai HTTPS, Backup SQL & bàn giao đồ án | Trần Trung Hiếu | Web chạy ổn định qua HTTPS Cloudflare Tunnel, có script `backup_smartfood.sql`, `README.md` & Release `v1.0.0`. | 6 ngày công |

Kết luận và căn cứ: Cả 8 gói công việc đều gắn rõ một người phụ trách chính, tiêu chí nghiệm thu định lượng và ước lượng ngày công phù hợp năng lực thực tế của đội 3 người (tổng **86 ngày công**).

## 5. Tệp lịch (10 điểm)

Ghi ngày công, số ngày và quan hệ trước sau trong CSV.

| Mã lịch | Trước | Công | Thời lượng |
| --- | --- | --- | --- |
| A (`1.1.1.1`) | — | 6 ngày công | 3 ngày |
| B (`1.1.2.1`) | A | 6 ngày công | 3 ngày |
| C (`1.2.1.1`) | B | 12 ngày công | 5 ngày |
| D (`1.2.2.1`) | C | 16 ngày công | 8 ngày |
| E (`1.2.2.2`) | C | 14 ngày công | 7 ngày |
| F (`1.3.1.1`) | D, E | 14 ngày công | 5 ngày |
| G (`1.3.2.1`) | F | 12 ngày công | 4 ngày |
| H (`1.4.1.1`) | G | 6 ngày công | 2 ngày |

Kết luận và căn cứ: Dữ liệu lịch trong `N08_BT02_WBS.csv` thể hiện rõ nhánh lập trình song song `D` (8 ngày) và `E` (7 ngày, có 1 ngày dự trữ), tạo nên đường tới hạn `A–B–C–D–F–G–H` đúng **30 ngày làm việc** (6 tuần).

## 6. Kiểm tra (5 điểm)

Chứng minh quy tắc 100% và không cộng lặp.

| Nhánh | Tổng gói lá | Sai lệch |
| --- | --- | --- |
| `1.1` Khởi tạo và Phân tích yêu cầu (`A + B`) | $6 + 6 = 12$ ngày công | $0$ |
| `1.2` Thiết kế và Xây dựng hệ thống (`C + D + E`) | $12 + 16 + 14 = 42$ ngày công | $0$ |
| `1.3` Tích hợp và Kiểm thử chất lượng (`F + G`) | $14 + 12 = 26$ ngày công | $0$ |
| `1.4` Triển khai và Bàn giao dự án (`H`) | $6 = 6$ ngày công | $0$ |

Kết luận và căn cứ: Tổng 4 nhánh cấp 2 là $12 + 42 + 26 + 6 = 86$ ngày công, bằng đúng 100% tổng 8 gói lá ở Mục 4 và Mục 5 (sai lệch $= 0$), không bỏ sót công việc nào trong phạm vi và không cộng trùng lặp giữa cấp cha và cấp con.

**Cách kiểm tra tổng khối lượng của các gói con:** Chỉ cộng giá trị ngày công ở các **gói lá (cấp 4)** thuộc cùng một nhánh cha để suy ra giá trị của cấp 3 và cấp 2, tuyệt đối không cộng dồn dòng tổng cấp 2/3 vào chung với dòng cấp 4; sau đó đối chiếu tổng 4 nhánh cấp 2 với tổng cột `Công` trong tệp `N08_BT02_WBS.csv` để đảm bảo sai lệch bằng `0`.

## Tệp đính kèm

* Nhom08_BT02_BaoCao.pdf (xuất từ `N08_BT02_ScopeBaseline.docx`)
* Nhom08_BT02_WBS.csv

## Bài học và việc tiếp theo

| Bài học | Việc cần làm | Phụ trách | Hạn | Cách kiểm tra |
| --- | --- | --- | --- | --- |
| Phân rã WBS đến gói lá có tiêu chí kiểm chứng giúp phân chia rõ phần việc BE, FE, DB mà không chồng chéo. | Dùng bảng lịch ở Mục 5 để vẽ sơ đồ mạng AON, tính đường tới hạn CPM và biểu đồ Gantt (Bài 03). | Trần Trung Hiếu & Nguyễn Hữu Hồng | 09/12/2026 | Tệp `N08_BT_Tuan3_QuanLyThoiGianDuAn.docx` chốt đúng 30 ngày làm việc. |
| Phải kiểm tra quy tắc 100% ngay trên file CSV để tránh cộng lặp ngày công khi lập dự toán chi phí. | Chuyển đổi 86 ngày công sang dự toán ngân sách cơ sở BAC và theo dõi EVM (Bài 04). | Trần Trung Hiếu & Nguyễn Thanh Hiếu | 15/12/2026 | Tệp `N08_BT_Tuan4_QuanLyChiPhiDuAn.docx` khớp ngân sách `BAC = 88,00` tr.đ. |