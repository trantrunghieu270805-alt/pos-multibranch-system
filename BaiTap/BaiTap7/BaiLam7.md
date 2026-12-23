# Bài 07. Quản lý truyền thông

Đồ án: SMART FOOD- Hệ thống đặt món ăn\
Lớp: 23DTHB2\
Nhóm: Nhóm 08\
Kỳ báo cáo: Tuần 7 – Quản lý truyền thông (dữ liệu chốt cuối Tuần 3: 15/12/2026)\
Phiên bản: v1.0

Xem [yêu cầu và tiêu chí chấm](README.md). Thay dấu … bằng bài làm và thêm dòng khi cần.

| Họ và tên | Mã sinh viên | Phần thực hiện | Bằng chứng |
| --- | --- | --- | --- |
| Trần Trung Hiếu | 2380600680 | Trưởng nhóm / Backend; chủ trì Mục 2 (COM-01..COM-06), Mục 4 (Email/Biên bản họp), Mục 5 (Báo cáo RAG) | `Nhom08_BT07_BaoCao.docx`, `Nhom08_BT07_CommunicationPlan.csv`, GitHub |
| Nguyễn Thanh Hiếu | \[Điền MSSV\] | Frontend; phối hợp Mục 1 (Phân tích bên liên quan), Mục 3 (Số kênh giao tiếp) và Mục 5 (Quy tắc nhóm) | Bảng tính số kênh, quy tắc phản hồi UI/API |
| Nguyễn Hữu Hồng | \[Điền MSSV\] | Database / QA; chủ trì Mục 2 (COM-07..COM-12, giải thích COM-06/COM-11), Mục 4 (Tin báo sự cố) và Mục 6 | Đối chiếu CSV–Word, biên bản phát hiện lỗi RBAC/Multer |

## Dữ liệu đầu vào

Nguồn và phiên bản: Kế thừa trực tiếp từ `N08_BT_Tuan3_QuanLyThoiGianDuAn.docx` (30 ngày làm việc: 25/11/2026 – 06/01/2027), `N08_BT_Tuan4_QuanLyChiPhiDuAn.docx` (`BAC = 88,00` tr.đ; `PV = 43,43`; `EV = 40,85`; `AC = 44,50`; `CPI = 0,9180`; `SPI = 0,9406`) và `DacTaNghiepVu_SMARTFOOD.docx` (v1.0).\
Giả định: Đội dự án gồm 3 thành viên làm việc 5 ngày/tuần; Đại diện Chủ doanh nghiệp F&B và Nhóm người dùng thử nghiệm UAT là bên liên quan giả định phục vụ mô phỏng nghiệp vụ; Sự cố 1 lấy từ xung đột Git thực tế của nhóm, Sự cố 2 và 3 là tình huống giả định bám sát luồng RBAC/UAT.\
Khác biệt so với kỳ trước: Bổ sung ma trận truyền thông chuẩn hóa (`COM-01` → `COM-12`), cơ chế cảnh báo Push tức thời khi lỗi bản dựng/conflict Git và nguyên tắc lưu trữ một nguồn sự thật duy nhất tại `/docs` trên nhánh `main` GitHub.

## 1. Bên liên quan (20 điểm)

Xếp tám bên vào bốn ô quyền lực và quan tâm.

| Bên | Quyền | Quan tâm | Phối hợp |
| --- | --- | --- | --- |
| 1\. Giảng viên hướng dẫn (MAN104) | Cao | Cao | **Phối hợp sát (Manage Closely):** Báo cáo tuần RAG/EVM (Push Email/Classroom), demo trực tiếp tại các mốc duyệt (Interactive). |
| 2\. Trần Trung Hiếu (Trưởng nhóm kiêm Backend) | Cao | Cao | **Phối hợp sát (Manage Closely):** Họp đầu ngày 15 phút (Interactive), theo dõi GitHub (Pull), nhận cảnh báo sự cố tức thời qua Zalo (Push). |
| 3\. Đại diện Chủ DN F&B (Khách hàng nghiệm thu – giả định) | Cao | Thấp | **Đáp ứng tại mốc duyệt (Keep Satisfied):** Chỉ gửi báo cáo tổng quan và mời demo tại 3 mốc chính 21/12, 28/12, 06/01 (Interactive + Push biên bản). |
| 4\. Hội đồng chấm đồ án / Khoa CNTT HUTECH | Cao | Thấp | **Đáp ứng tại mốc duyệt (Keep Satisfied):** Nộp gói bàn giao cuối kỳ đúng chuẩn (LMS – Push) và bảo vệ đồ án ngày 06/01/2027 (Interactive). |
| 5\. Nguyễn Thanh Hiếu (Lập trình Frontend) | Thấp | Cao | **Cập nhật và hỏi ý kiến (Keep Informed):** Họp đầu ngày (Interactive), cập nhật đặc tả API/JSON qua GitHub PR (Pull) và thông báo Zalo (Push). |
| 6\. Nguyễn Hữu Hồng (Database kiêm Kiểm thử QA) | Thấp | Cao | **Cập nhật và hỏi ý kiến (Keep Informed):** Họp đầu ngày (Interactive), nhận bản dựng mới & cập nhật Test Case UAT trên GitHub/Docs (Pull + Push). |
| 7\. Nhóm người dùng thử nghiệm UAT (Khách, QL, Bếp, Shipper – giả định) | Thấp | Cao | **Cập nhật và hỏi ý kiến (Keep Informed):** Gửi link hướng dẫn 5 vai trò & bản web HTTPS (Push), thu thập lỗi thực tế qua Google Form/UAT (Interactive). |
| 8\. Nhà cung cấp dịch vụ ngoài (Gemini AI, Cloudflare, OSM/VietQR) | Thấp | Thấp | **Theo dõi (Monitor):** Tự tra cứu trạng thái API, hạn mức miễn phí và chính sách dịch vụ định kỳ hằng tuần hoặc khi có lỗi (Pull). |

Kết luận và căn cứ: Tám bên liên quan được phân bổ đủ vào 4 ô của ma trận Quyền lực – Quan tâm; việc chọn phương thức (*Interactive / Push / Pull*) trước khi chọn công cụ giúp tập trung nguồn lực vào 2 bên quyền lực cao – quan tâm cao mà không gây quá tải cho các bên còn lại.

## 2. Kế hoạch (30 điểm)

Hoàn thành 12 dòng, 9 cột. Giải thích COM-06 và COM-11.

| Mã | Tác động | Cách kiểm tra |
| --- | --- | --- |
| COM-06 (Cảnh báo bản dựng – Sự cố 1) | Thành viên chỉ ghi nhật ký commit trên GitHub (Pull thụ động) mà không Push cảnh báo khi sửa file dùng chung (`server.js`, `.env.example`), khiến nhóm kéo code bị conflict và mất nửa ngày xử lý. | Bắt buộc Push cảnh báo tức thời qua Zalo/Discord gắn `@all` kèm log lỗi; Trần Trung Hiếu (GitHub Lead) xác nhận merge/revert trong 2 giờ; kiểm tra bằng `git status` sạch lỗi và Backend/Frontend chạy thành công trên `main`. |
| COM-11 (Tài liệu dùng thử – Sự cố 3) | Tài liệu đặc tả & hướng dẫn UAT gửi rải rác nhiều lần qua Zalo không đánh số phiên bản, gây nhầm lẫn giữa tên cũ (*MultiBranchPOS*) và tên mới (*SMART FOOD*) làm người dùng test sai quy trình. | Lưu duy nhất bản chính thức đánh số (`v1.0`, `v1.1`) tại GitHub nhánh `main` (`/docs` – Pull), kết hợp Push thông báo thu hồi bản cũ gắn nhãn `[BẢN CHÍNH THỨC]`; Nguyễn Hữu Hồng cập nhật, Trần Trung Hiếu xác nhận và đối chiếu link toàn bộ người test trước UAT. |

Kết luận và căn cứ: Kết hợp chủ động **Push** cho cảnh báo khẩn (`COM-06`) và **Pull** tại một nguồn sự thật duy nhất (`COM-11`) giúp loại bỏ thời gian chết do xung đột code và sai lệch phiên bản tài liệu.

### Ma trận truyền thông

Dùng cùng mã và thứ tự cột với [mẫu CSV](Template_CommunicationPlan.csv). Hai dòng phía trên dùng để giải thích COM-06 và COM-11.

| Mã | Thông tin | Người gửi | Người nhận | Tần suất hoặc sự kiện | Kênh | Định dạng | Nơi lưu | Báo cấp trên khi nào |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| COM-01 | Họp đầu ngày | Trần Trung Hiếu (Trưởng nhóm) | Nguyễn Thanh Hiếu (FE), Nguyễn Hữu Hồng (DB/QA) | Hằng ngày 08:30 (15 phút, T2–T6) | Discord / Google Meet (Interactive) | Tin nhắn tóm tắt 3 ý (Đã làm – Sẽ làm – Vướng mắc) | Nhóm Zalo/Discord dự án & GitHub Issues | Nếu vướng mắc quá 24 giờ chưa gỡ được, báo Trần Trung Hiếu chốt phương án hỗ trợ chéo; nếu ảnh hưởng đường tới hạn > 1 ngày, báo Giảng viên. |
| COM-02 | Báo cáo tuần | Trần Trung Hiếu (Trưởng nhóm) | Giảng viên hướng dẫn, Cả nhóm (3 TV) | Chiều Thứ 6 hằng tuần (trước 17:00) | Email & Google Classroom (Push) + Tra cứu GitHub (Pull) | Báo cáo trạng thái RAG 1 trang (.docx/.pdf) kèm chỉ số EVM | GitHub nhánh main (/docs) & Google Drive nhóm | Nếu trạng thái Vàng kéo dài 2 tuần hoặc chuyển Đỏ (CPI/SPI < 0,90), báo ngay Giảng viên trong 24 giờ để xin điều chỉnh phạm vi. |
| COM-03 | Kế hoạch đợt | Trần Trung Hiếu (Trưởng nhóm) | Nguyễn Thanh Hiếu (FE), Nguyễn Hữu Hồng (DB/QA) | Đầu mỗi tuần / đầu mỗi pha (A→H) theo mốc Gantt | Họp trực tiếp / Google Meet (Interactive) | Bảng phân công tuần & danh sách công việc GitHub Issues | GitHub Projects & file QuanLyThoiGianDuAn (.docx) | Nếu khối lượng vượt năng lực > 20% hoặc có xung đột lịch thi, báo Trần Trung Hiếu điều phối lại trong 12 giờ. |
| COM-04 | Trình diễn, nghiệm thu | Trần Trung Hiếu & Nguyễn Thanh Hiếu | Giảng viên hướng dẫn, Đại diện Chủ DN (giả định), Cả nhóm | Cuối các mốc lớn (21/12 chốt D–E, 28/12 chốt F, 06/01 bàn giao H) | Demo trực tiếp trên lớp / Google Meet (Interactive) | Bản chạy web HTTPS (Cloudflare Tunnel) + Slide/Biên bản | GitHub Releases & Google Drive nhóm | Nếu còn lỗi chặn nghiệm thu (Critical/Blocker), dừng phát hành và báo Giảng viên + Chủ DN lịch demo lại sau 48 giờ. |
| COM-05 | Cải tiến cách làm | Nguyễn Hữu Hồng (DB/QA) | Trần Trung Hiếu (BE), Nguyễn Thanh Hiếu (FE) | Cuối tuần 2, tuần 4 và tuần 6 (30 phút) | Họp nhóm trên Google Meet (Interactive) | Biên bản rút kinh nghiệm (Giữ – Bỏ – Thêm) | GitHub (/docs/retrospective.md) | Nếu cùng một lỗi quy trình (vd: conflict Git, quên pull) lặp lại 2 lần, Trần Trung Hiếu cập nhật quy tắc nhóm ngay trong ngày. |
| COM-06 | Cảnh báo bản dựng | Trần Trung Hiếu (BE/GitHub Lead) | Nguyễn Thanh Hiếu (FE), Nguyễn Hữu Hồng (DB/QA) | Ngay lập tức khi push code lỗi build, lỗi migration SQL hoặc conflict nhánh | Zalo/Discord (Push tức thời) + GitHub Pull Request (Pull) | Tin nhắn cảnh báo gắn tag @all kèm ảnh lỗi & log commit | GitHub Commit History / Actions & nhóm Zalo | Nếu sau 2 giờ chưa khắc phục được bản dựng, báo Trần Trung Hiếu revert commit lỗi để không chặn nhánh main. |
| COM-07 | Rủi ro và chất lượng | Nguyễn Hữu Hồng (DB/QA) | Trần Trung Hiếu (BE), Nguyễn Thanh Hiếu (FE), Giảng viên | Thứ 3 và Thứ 6 hằng tuần (đặc biệt trong pha F, G) | Google Sheet/GitHub Issues (Pull) + Zalo nhắc việc (Push) | Danh sách rủi ro & bảng theo dõi lỗi (Bug Log / UAT) | GitHub (/docs/TestCases_UAT_SMARTFOOD.docx) | Nếu phát sinh lỗi bảo mật RBAC (Quản lý xem nhầm chi nhánh) hoặc sai doanh thu, báo ngay Trần Trung Hiếu xử lý trong 4 giờ. |
| COM-08 | Duyệt thay đổi | Thành viên đề xuất (BE/FE/DB) | Trần Trung Hiếu (Trưởng nhóm), Giảng viên (nếu đổi phạm vi lớn) | Khi có yêu cầu thêm/bớt tính năng hoặc đổi cấu trúc bảng SQL | Họp ngắn chốt phương án (Interactive) + Email xác nhận (Push) | Phiếu đề nghị thay đổi (ghi rõ ảnh hưởng tiến độ & ngân sách BAC) | GitHub Pull Request & thư mục /docs | Nếu thay đổi làm tăng thời gian > 1 ngày hoặc vượt BAC (88 tr.đ), bắt buộc gửi Giảng viên duyệt trong 24 giờ trước khi làm. |
| COM-09 | Sự cố nghiêm trọng | Người phát hiện sự cố (Bất kỳ TV nào) | Trần Trung Hiếu (BE), Nguyễn Thanh Hiếu (FE), Nguyễn Hữu Hồng (DB) | Ngay lập tức (trong vòng 15 phút từ khi phát hiện) | Gọi điện trực tiếp / Zalo (Push) + Họp khẩn (Interactive) | Tin báo sự cố (mô tả, ảnh chụp, mức độ ảnh hưởng, đề xuất) | GitHub Issues (nhãn Priority: Critical) & Biên bản họp | Nếu không khắc phục được trong 4 giờ hoặc ảnh hưởng mốc bàn giao 06/01/2027, báo ngay Giảng viên hướng dẫn. |
| COM-10 | Thiết bị hoặc dịch vụ ngoài | Trần Trung Hiếu (BE) & Nguyễn Hữu Hồng (DB) | Cả nhóm (3 TV) | Khi cấu hình hoặc gặp lỗi Gemini API, Cloudflare Tunnel, Leaflet OSM, VietQR | Zalo nhóm (Push) + Tài liệu cấu hình .env.example (Pull) | Thông báo trạng thái dịch vụ & hướng dẫn dự phòng (fallback) | GitHub (backend/.env.example, README.md) | Nếu dịch vụ ngoài gián đoạn > 2 giờ (vd: hết quota Gemini API), báo Trần Trung Hiếu bật cơ chế fallback hotline trong 1 giờ. |
| COM-11 | Tài liệu dùng thử | Nguyễn Hữu Hồng (DB/QA) | Nhóm người dùng UAT (giả định), Nguyễn Thanh Hiếu (FE), Trần Trung Hiếu (BE) | Trước đợt UAT (28/12) và mỗi khi có bản cập nhật mới | Gửi link duy nhất qua Zalo/Email (Push) + Tra cứu bản chính (Pull) | Tài liệu hướng dẫn 5 vai trò & kịch bản UAT (đánh số v1.0, v1.1) | GitHub nhánh main (/docs) – nguồn sự thật duy nhất (Single Source of Truth) | Nếu phát hiện thành viên dùng bản cũ, thu hồi ngay trong 1 giờ, gắn nhãn \[BẢN CHÍNH THỨC\] và báo Trần Trung Hiếu xác nhận. |
| COM-12 | Bàn giao, kết thúc | Trần Trung Hiếu (Trưởng nhóm) | Giảng viên hướng dẫn, Hội đồng chấm đồ án, Đại diện Chủ DN (giả định) | Ngày 05/01 – 06/01/2027 (Mốc H – kết thúc dự án) | Nộp trực tiếp trên LMS/Google Classroom (Push) + Bảo vệ đồ án (Interactive) | Gói bàn giao: Mã nguồn GitHub Release v1.0, Script SQL Backup, Báo cáo tổng hợp | GitHub Releases v1.0.0 & Hệ thống nộp bài HUTECH | Nếu thiếu hạng mục bàn giao trước hạn 24 giờ, báo ngay cả nhóm họp khẩn hoàn thiện và thông báo Giảng viên nếu có phát sinh. |

## 3. Số kênh (15 điểm)

Tính cho nhóm và các quy mô 5, 10, 12, 20. Nêu hai cách giảm tải.

| n | Phép tính | Cặp | Nhận xét |
| --- | --- | --- | --- |
| 3 (Đội thực tế) | $K = 3 \times (3 - 1) / 2 = 6 / 2$ | 3 | Đội gọn nhẹ (BE–FE–DB), trao đổi trực tiếp nhanh, ít nhiễu thông tin. |
| 5 | $K = 5 \times (5 - 1) / 2 = 20 / 2$ | 10 | Quy mô nhỏ, vẫn dễ họp trực tiếp và đồng bộ nhanh. |
| 10 | $K = 10 \times (10 - 1) / 2 = 90 / 2$ | 45 | Tăng gấp đôi người nhưng số kênh tăng 4,5 lần (+35 kênh); bắt đầu dễ loãng thông tin. |
| 12 | $K = 12 \times (12 - 1) / 2 = 132 / 2$ | 66 | Chỉ thêm 2 người nhưng phát sinh thêm 21 kênh (+46,7%); cần chia nhóm nhỏ và có đầu mối. |
| 20 | $K = 20 \times (20 - 1) / 2 = 380 / 2$ | 190 | Tăng theo hàm bậc hai $O(n^2)$ (+124 kênh so với $n=12$); giao tiếp tự do sẽ quá tải tin nhắn và lệch phiên bản. |

Kết luận và căn cứ: Với đội thực tế $n = 3$ người, số kênh tiềm năng là $K = 3$; tuy nhiên khi mở rộng quy mô lên $10 - 20$ người, số kênh tăng theo $O(n^2)$ nên bắt buộc phải có quy trình truyền thông chuẩn hóa.

Hai cách giảm số cuộc trao đổi không cần thiết và ảnh hưởng đến người nhận:

1. **Thiết lập đầu mối liên lạc (Hub-and-Spoke)** qua Trưởng nhóm và chia việc theo phân hệ (BE/FE/DB) để giảm các cặp trao đổi chéo không cần thiết, giúp người nhận chỉ tập trung vào thông tin thuộc phạm vi phụ trách.
2. **Chuẩn hóa một nguồn lưu trữ duy nhất (Pull trên GitHub/Docs)** kết hợp họp đầu ngày ngắn 15 phút thay cho việc gửi tin nhắn rời rạc nhiều lần, giúp người nhận không bị ngắt quãng công việc và luôn tra cứu đúng bản mới nhất.

## 4. Xung đột (15 điểm)

So năm phương pháp, soạn tin, email và biên bản.

| Vai | Quan điểm | Bằng chứng | Kết luận |
| --- | --- | --- | --- |
| Nguyễn Hữu Hồng (Người phát hiện – DB/QA) | Yêu cầu tạm dừng mở bản test UAT để sửa dứt điểm 2 lỗi chặn trước khi phát hành. | Ảnh chụp Postman cho thấy Quản lý CN Q1 vẫn gọi được API xem đơn CN Q3; Multer chưa chặn file ảnh > 5MB. | Bảo lưu yêu cầu chất lượng lõi, chỉ mở UAT khi 2 lỗi chặn đạt Pass 100%. |
| Trần Trung Hiếu (Người phản hồi – BE) | Ban đầu muốn mở test sớm cho kịp tiến độ công việc D (đang đạt 35% so với KH 50%), sau khi xem bằng chứng đồng ý sửa ngay trong 4 giờ. | Xác nhận thiếu điều kiện lọc `req.user.BranchID` ở `GET /api/orders` và thiếu `limits.fileSize` trong Multer. | Sửa dứt điểm 2 lỗi trước 16:30, tách phần tối ưu Chatbot AI sang ngày hôm sau. |
| Nguyễn Thanh Hiếu (FE) | Cần thông báo lỗi tiếng Việt rõ ràng trên giao diện Shipper khi upload ảnh quá dung lượng để người test UAT không hiểu nhầm. | Màn hình `ShipperPage.jsx` chưa bắt mã lỗi HTTP 400 từ Multer. | Cập nhật hiển thị thông báo lỗi tiếng Việt trên FE xong trước 17:00. |
| Trần Trung Hiếu (Chủ trì – Trưởng nhóm) | Cân bằng giữa tiến độ đường tới hạn `D` và nguyên tắc bảo mật `BR-01` (1 Quản lý/1 chi nhánh). | Công việc D không có dự trữ nhưng hoãn 4 giờ nội bộ vẫn giữ được mốc chốt Tuần 4 (21/12). | Chốt phương án **Hợp tác giải quyết**: hoãn mở test 4 giờ, sửa xong 2 lỗi mới mở UAT. |
| Giảng viên hướng dẫn (Người giám sát) | Nắm thông tin về điều chỉnh nội bộ và xác nhận không ảnh hưởng mốc bàn giao cuối kỳ. | Email báo cáo kèm cam kết giữ nguyên mốc 21/12 và 06/01/2027. | Ghi nhận phương án xử lý và theo dõi kết quả ở báo cáo tuần `COM-02`. |

Kết luận và căn cứ: Hai bên (BE và QA) đạt đồng thuận hoàn toàn bằng dữ kiện kỹ thuật thay vì tranh cãi cảm tính, vừa giữ được chuẩn bảo mật RBAC vừa không làm trễ đường tới hạn.

### So sánh cách xử lý

| Phương pháp | Tình huống phù hợp | Hạn chế | Lý do chọn hoặc loại |
| --- | --- | --- | --- |
| Hợp tác giải quyết (Collaborating) | Khi vấn đề liên quan đến chất lượng/bảo mật lõi và các bên cần đồng thuận giải pháp lâu dài. | Tốn thời gian họp phân tích nhanh (20 phút) và cần phối hợp cả 3 thành viên. | **CHỌN CHÍNH:** Giải quyết tận gốc 2 lỗi chặn trong 4 giờ, giữ vững bảo mật RBAC và không trễ mốc 21/12. |
| Thỏa hiệp (Compromising) | Khi cần giải pháp tạm thời nhanh, hai bên cùng nhượng bộ một phần (mở test Khách/Bếp trước, lùi Quản lý/Shipper 1 ngày). | Luồng E2E 6 trạng thái bị cắt khúc, người dùng UAT phải test 2 lần tốn công. | **Loại:** Không tối ưu bằng sửa dứt điểm trong 4 giờ để test trọn luồng E2E. |
| Xoa dịu (Smoothing) | Khi mâu thuẫn nhỏ không ảnh hưởng chất lượng lõi, cần giữ hòa khí tạm thời. | Che giấu lỗi bảo mật nghiêm trọng (vi phạm BR-01), dễ làm sập buổi demo. | **Loại:** Rủi ro lộ dữ liệu giữa các chi nhánh là không thể chấp nhận. |
| Ra quyết định theo thẩm quyền (Forcing) | Khi gặp tình huống khẩn cấp cần quyết định tức thì hoặc các bên bế tắc hoàn toàn. | Dễ gây ức chế trong đội 3 người và có thể bỏ sót rủi ro kỹ thuật từ QA. | **Loại:** Không cần thiết khi đội có thể thống nhất nhanh bằng bằng chứng Postman. |
| Tạm hoãn tranh luận (Withdrawing) | Khi vấn đề không gấp hoặc cần thêm thời gian thu thập dữ kiện. | Lãng phí thời gian trên đường tới hạn (`D` có dự trữ = 0), làm dự án trễ thêm. | **Loại:** Trì hoãn sang hôm sau sẽ trực tiếp làm chậm tiến độ Tuần 4. |

### Tin nhắn nội bộ

Người nhận: Trần Trung Hiếu (BE) & Nguyễn Thanh Hiếu (FE) trên nhóm Zalo dự án (`@all`).\
Thời điểm: 13:00 ngày 15/12/2026 (trong vòng 15 phút từ khi phát hiện lỗi theo `COM-09`).\
Nội dung và hạn phản hồi: `[COM-09][CRITICAL] Phát hiện 2 lỗi chặn phát hành bản test D: (1) Tài khoản Quản lý CN Q1 vẫn gọi được API xem đơn CN Q3; (2) Shipper upload ảnh > 5MB chưa bị chặn (đính kèm ảnh Postman). Đề xuất tạm dừng mở UAT và họp Google Meet chốt phương án lúc 13:15. Phản hồi trước 13:10.`

### Email xin quyết định

Đến: Giảng viên hướng dẫn học phần MAN104.\
Đồng gửi: Nguyễn Thanh Hiếu (FE), Nguyễn Hữu Hồng (DB/QA).\
Tiêu đề: `[MAN104][Nhóm 08 - SMART FOOD][COM-09] Báo cáo xử lý 2 lỗi chặn RBAC/Multer và điều chỉnh giờ mở test nội bộ`\
Bằng chứng và tác động: Trong quá trình kiểm thử nhánh Backend (D) ngày 15/12, QA phát hiện 2 lỗi chặn (Quản lý chi nhánh Q1 xem được đơn Q3; Multer chưa chặn ảnh > 5MB). Nếu phát hành ngay sẽ vi phạm quy tắc bảo mật `BR-01` và gây quá tải lưu trữ.\
Phương án, đề nghị và hạn trả lời: Nhóm áp dụng phương án hợp tác: lùi giờ mở bản test nội bộ 4 giờ (từ 13:00 sang 17:00 ngày 15/12) để BE sửa dứt điểm 2 lỗi, tách tối ưu Chatbot AI sang 16/12, cam kết giữ nguyên mốc hoàn tất Tuần 4 (21/12) và bàn giao (06/01/2027). Kính mong Thầy/Cô xác nhận trước 17:00 ngày 15/12/2026.

### Biên bản họp

Thời gian: 13:15 – 13:35 ngày 15/12/2026 trên Google Meet.\
Người tham dự: Trần Trung Hiếu (Chủ trì/BE), Nguyễn Thanh Hiếu (FE), Nguyễn Hữu Hồng (DB/QA).\
Kết luận: Hoãn mở bản test nội bộ 4 giờ để sửa dứt điểm 2 lỗi chặn RBAC và Multer; tách tối ưu Function Calling Chatbot AI sang ngày 16/12; lưu biên bản tại GitHub `/docs/minutes_1512.md` và cập nhật vào báo cáo tuần `COM-02`.

| Việc sau họp | Chủ trì | Hạn | Bằng chứng hoàn thành |
| --- | --- | --- | --- |
| Sửa middleware lọc `req.user.BranchID` cho RBAC và thêm giới hạn `fileSize <= 5MB` trong Multer | Trần Trung Hiếu (BE) | 16:30 ngày 15/12/2026 | Commit fix trên GitHub kèm log chạy thử không lỗi. |
| Chạy lại bộ test Postman & SQL kiểm tra cách ly chi nhánh và upload ảnh quá dung lượng | Nguyễn Hữu Hồng (DB/QA) | 17:00 ngày 15/12/2026 | Ảnh chụp Postman trả HTTP 403 (RBAC) và HTTP 400 (ảnh > 5MB) đạt Pass 100%, đóng Issue #12. |
| Cập nhật hiển thị thông báo lỗi tiếng Việt thân thiện trên `ShipperPage.jsx` khi ảnh vượt 5MB | Nguyễn Thanh Hiếu (FE) | 17:00 ngày 15/12/2026 | Commit cập nhật FE và ảnh chụp màn hình thông báo lỗi trên trình duyệt. |

## 5. Báo cáo (15 điểm)

Lập báo cáo tuần một trang và 8–10 quy tắc.

| Nội dung | Trạng thái | Người làm | Hạn |
| --- | --- | --- | --- |
| 1\. Kỳ báo cáo & Trạng thái tổng thể (Tuần 3: 09/12 – 15/12/2026) | **VÀNG (AMBER)** – Công việc D đạt 35% (KH 50%), nhóm có phương án hỗ trợ chéo tự khắc phục trong Tuần 4. | Trần Trung Hiếu (Trưởng nhóm) | Chốt 15/12/2026 |
| 2\. Kết quả trong kỳ (A, B, C: 100%; E: 60%; D: 35%) | Đạt C & E; D chậm nhẹ nhưng đã sửa xong 2/2 lỗi Critical (RBAC, Multer). | Cả nhóm (3 TV) | 15/12/2026 |
| 3\. Chỉ số tiến độ & chi phí EVM cùng kỳ (`BAC = 88,00` tr.đ) | `PV = 43,43`; `EV = 40,85`; `AC = 44,50` tr.đ; `CV = −3,65`; `SV = −2,58`; `CPI = 0,9180`; `SPI = 0,9406`; `EAC ≈ 95,86` tr.đ. | Trần Trung Hiếu & Nguyễn Hữu Hồng | 15/12/2026 |
| 4\. Kế hoạch kỳ tới (Tuần 4: hoàn tất D, E và bắt đầu F) | BE xong VietQR/Shipper/AI (21/12); FE xong 4 vai trò & Excel (18/12); DB xong query 12 tháng (19/12) & Test Case UAT (22/12). | T.T.Hiếu, N.T.Hiếu, N.H.Hồng | 18/12 – 22/12/2026 |
| 5\. Chất lượng, điều kiện phát hành & Rủi ro | Điều kiện mở UAT (28/12): 0 lỗi Critical, 100% luồng 6 trạng thái & Excel khớp SQL. Rủi ro: D chậm (đã hỗ trợ chéo), Gemini API (đã có fallback hotline). | Nguyễn Hữu Hồng (QA) & Trần Trung Hiếu | 28/12/2026 |
| 6\. Quyết định cần phê duyệt từ Giảng viên | Ghi nhận trạng thái Vàng và phương án tách tối ưu Chatbot AI sau luồng đơn lõi (giữ nguyên mốc 06/01/2027). | Giảng viên hướng dẫn MAN104 | 16/12/2026 |

Kết luận và căn cứ: Báo cáo trạng thái mức **Vàng (Amber)** phản ánh trung thực chỉ số EVM (`CPI = 0,9180`, `SPI = 0,9406`) và đưa ra kế hoạch khắc phục cụ thể trong Tuần 4 để đưa dự án về mức Xanh trước pha tích hợp (`F`).

### Quy tắc của nhóm

| Tình huống | Quy tắc | Cách theo dõi |
| --- | --- | --- |
| 1\. Chuẩn bị họp (`COM-03`, `COM-05`) | Trưởng nhóm gửi chương trình họp và danh sách việc tồn tối thiểu 2 giờ trước khi họp. | Kiểm tra tin nhắn ghim trên Zalo/Discord trước giờ họp. |
| 2\. Thời lượng họp (`COM-01`, `COM-05`) | Họp đầu ngày đúng 08:30 tối đa 15 phút; họp tuần/cải tiến tối đa 30 phút, đúng giờ. | Bấm giờ trên Google Meet và ghi thời lượng vào biên bản. |
| 3\. Ghi nhận quyết định | Mọi quyết định kỹ thuật/thay đổi phải ghi rõ: ai làm gì, hạn nào, ai xác nhận và lưu lên `/docs` trong 2 giờ. | Kiểm tra commit biên bản trên GitHub `/docs`. |
| 4\. Bản tài liệu chính (`COM-11`) | Một nguồn sự thật duy nhất tại GitHub nhánh `main` (`/docs`) có đánh số phiên bản (`v1.0`, `v1.1`); không dùng file rời Zalo. | Đối chiếu tên file & phiên bản trên nhánh `main` trước mỗi đợt UAT. |
| 5\. Bảo mật dữ liệu | Tuyệt đối không đẩy `.env`, mật khẩu SQL, `JWT_SECRET`, `GEMINI_API_KEY` hoặc dữ liệu cá nhân thật lên GitHub/báo cáo. | Kiểm tra `.gitignore` và rà soát Pull Request trước khi merge. |
| 6\. Hạn phản hồi (`COM-06`, `COM-09`) | Tin thường phản hồi trong 4 giờ làm việc; cảnh báo bản dựng trong 30 phút; sự cố nghiêm trọng trong 15 phút. | Theo dõi mốc thời gian phản hồi trên Zalo/GitHub Issues. |
| 7\. Báo cáo trung thực (`COM-02`) | Cập nhật % hoàn thành dựa trên sản phẩm chạy được, báo cáo trung thực chỉ số EVM và trạng thái RAG. | Đối chiếu % hoàn thành với commit thực tế và kết quả test Postman. |
| 8\. Báo cấp có thẩm quyền (`COM-08`, `COM-09`) | Báo Giảng viên trong 24 giờ khi dự án chuyển Đỏ, đổi phạm vi > 1 ngày công hoặc sự cố nghiêm trọng quá 4 giờ chưa xử lý được. | Lưu lịch sử email gửi Giảng viên và cập nhật trạng thái trong `COM-02`. |

## 6. Nộp bài (5 điểm)

Kiểm tra ma trận và báo cáo khớp nhau.

| Tệp | Người kiểm tra | Kết quả |
| --- | --- | --- |
| `Nhom08_BT07_BaoCao.docx` / `Nhom08_BT07_BaoCao.pdf` | Trần Trung Hiếu & Nguyễn Hữu Hồng | Đạt: Đủ 1A, 1B, 2, 3, 4, 5A, 5B; 8 bên khớp 4 ô; phép tính số kênh & EVM đúng đơn vị; đã loại bỏ dữ liệu riêng tư. |
| `Nhom08_BT07_CommunicationPlan.csv` | Nguyễn Hữu Hồng & Nguyễn Thanh Hiếu | Đạt: Chuẩn UTF-8, phân tách dấu phẩy, giữ nguyên 9 cột mẫu, 12 dòng `COM-01` → `COM-12` khớp 100% với Biểu mẫu 2 trong báo cáo. |

Kết luận và căn cứ: Toàn bộ hồ sơ Tuần 7 đã được kiểm tra chéo giữa 3 thành viên, đảm bảo tính nhất quán giữa báo cáo Word/Markdown và tệp CSV trước khi nộp.

## Tệp đính kèm

* Nhom08_BT07_BaoCao.pdf (xuất từ `Nhom08_BT07_BaoCao.docx`)
* Nhom08_BT07_CommunicationPlan.csv

## Bài học và việc tiếp theo

| Bài học | Việc cần làm | Phụ trách | Hạn | Cách kiểm tra |
| --- | --- | --- | --- | --- |
| Không chỉ dựa vào nhật ký GitHub (Pull thụ động) khi sửa file dùng chung; cần chủ động Push cảnh báo để tránh mất thời gian gỡ conflict. | Áp dụng bắt buộc quy trình `git pull` trước khi code và nhắn cảnh báo `COM-06` khi sửa file cấu hình/backend lõi trong pha tích hợp (`F`). | Trần Trung Hiếu & Cả nhóm | 23/12 – 28/12/2026 | 0 lỗi conflict kéo dài > 2 giờ trên nhánh `main` trong Tuần 5. |
| Cần khóa chặt một nguồn tài liệu chính thức duy nhất trên GitHub `/docs` trước khi gửi cho người dùng thử nghiệm UAT. | Tổng hợp và gắn nhãn `[BẢN CHÍNH THỨC v1.0]` cho bộ `TestCases_UAT_SMARTFOOD.docx` trên `/docs` trước khi mở kiểm thử (`G`). | Nguyễn Hữu Hồng (DB/QA) | 28/12/2026 | Link tài liệu duy nhất trên GitHub `/docs`, toàn bộ người test dùng đúng phiên bản `v1.0`. |