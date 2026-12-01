# Requirements — Ứng dụng đặt ghế rạp chiếu phim

## What it does

- Phục vụ khách của rạp chiếu phim, đặt ghế và combo bắp nước cho một phim duy nhất (ví dụ "Your Name"), theo từng thành phố và từng phòng chiếu. Mỗi cặp thành phố – phòng có ghế đã đặt riêng.
- Có 3 loại ghế, giá theo loại ghế (không còn chọn loại vé người lớn / sinh viên / trẻ em):
  - Ghế thường (Standard): $5 ở hàng A, B, F, G, H, I; $7 ở hàng C, D, E.
  - Ghế VIP: $7 (C5 và D9).
  - Ghế đôi (Couple): $10, mỗi ghế đôi gồm 2 chỗ liền nhau (J1-J2, J3-J4, J5-J6, J7-J8, J9-J10).
- Có 3 combo bắp nước, mỗi combo chọn số lượng riêng bằng nút - và +, tối thiểu 0:
  - Popcorn Sweet - Pepsi: $4
  - Popcorn Sweet - Coca: $4
  - Couple Sweet - Crush: $6
- Mỗi lượt đặt chọn tối thiểu 1 ghế và tối đa 6 chỗ ngồi (một ghế đôi tính là 2 chỗ). Combo là tùy chọn, không giới hạn số lượng.
- Không được để lại đúng 1 ghế trống lẻ trong một hàng ghế đơn (A–I): ghế trống bị kẹp giữa hai ghế đã đặt/đang chọn, hoặc giữa ghế đã đặt/đang chọn và mép hàng. Lựa chọn như vậy không được xác nhận. Quy tắc này không áp dụng cho hàng ghế đôi J.
- Tổng tiền bằng tổng giá các ghế đang chọn cộng tổng tiền combo (giá × số lượng), tự cập nhật mỗi khi đổi ghế hoặc đổi số lượng combo.
- Ghế đã đặt được lưu trong localStorage riêng cho từng cặp thành phố – phòng (khóa `bookedSeats:<thành phố>:<phòng>`), tải lại trang vẫn giữ nguyên. Số lượng combo không được lưu. Lần mở đầu tiên của mỗi phòng có sẵn các ghế đã đặt để minh họa: toàn bộ hàng A–E (A1–E10, trừ C5 và D9 là ghế VIP còn trống), F6, F7, F9, G7, H7, H8, I5, I7, và các ghế đôi J5-J6, J7-J8, J9-J10.

## Screen

- Màn hình chọn (hiện đầu tiên): banner ngang ở trên cùng với chữ "Your Name" đè lên ảnh; bên dưới là hàng nút thành phố Nhật (Tokyo, Osaka, Kyoto, Nagoya, Sapporo), hàng nút phòng (Room A, B, C, D) và nút "Tiếp tục". Nút đang chọn màu cam, nút còn lại viền cam nền trắng; mặc định Tokyo và Room A.
- Màn hình ghế: hiện dòng "Your Name – Thành phố – Phòng" và nút "← Quay lại" phía trên bố cục bên dưới.
- Một trang duy nhất, chạy trực tiếp trong trình duyệt, không dùng thư viện bên ngoài. Ghế chỉ dùng màu sắc; hình ảnh chỉ dùng cho ảnh nhỏ của combo và ảnh banner ở màn hình chọn, lưu sẵn trong thư mục dự án.
- Bố cục hai cột trên nền sáng: bên trái là màn hình và sơ đồ ghế, bên phải là các khung combo và tổng tiền.
- Cột trái:
  - Thanh "Màn hình" màu xám nhạt, dài ngang sơ đồ ghế, ở phía trên.
  - Sơ đồ ghế gồm hàng A–I mỗi hàng 10 ghế (A1–A10 … I1–I10) và hàng J gồm 5 ghế đôi (J1-J2, J3-J4, J5-J6, J7-J8, J9-J10). Mỗi ghế là một ô bo góc ghi mã ghế ở giữa và giá nhỏ ở góc dưới bên phải (ví dụ $5).
  - Màu ghế: thường (xanh lá), VIP (cam), đôi (hồng), đã đặt (xám đậm), đang chọn (viền xanh đen quanh ghế).
  - Chú thích bên dưới sơ đồ gồm 5 chấm màu kèm chữ: Ghế thường, Ghế VIP, Ghế đôi, Đã đặt, Đang chọn.
- Cột phải:
  - Khung "Chọn combo": mỗi combo một thẻ trắng gồm ảnh nhỏ, tên, giá, nút -, số lượng (bắt đầu 0) và nút +.
  - Khung tổng kết: "Ghế đã chọn" liệt kê mã các ghế đang chọn (hoặc "Chưa chọn ghế" khi trống), "Tổng tiền" ở bên phải (bắt đầu $0), và nút "Xác nhận đặt ghế" bên dưới (màu xám khi bị vô hiệu hóa).
  - Số ghế đang chọn hiển thị dạng x/6 và có vùng thông báo ngắn để hiện cảnh báo hoặc kết quả đặt thành công.

## Interactions

- Bấm một nút thành phố hoặc phòng: chỉ nút đó được chọn trong hàng. Bấm "Tiếp tục": chuyển sang màn hình ghế của cặp thành phố – phòng đó.
- Bấm "← Quay lại": về màn hình chọn, ghế đang chọn dở và số lượng combo bị xóa.
- Bấm ghế còn trống (thường, VIP hoặc đôi): ghế chuyển sang "đang chọn", mã ghế xuất hiện trong "Ghế đã chọn", tổng tiền cập nhật ngay.
- Bấm lại ghế đang chọn: ghế trở về trạng thái ban đầu, mã bị xóa khỏi danh sách và tổng tiền cập nhật.
- Bấm nút + của combo: số lượng tăng 1 và tổng tiền cập nhật. Bấm nút -: số lượng giảm 1, không xuống dưới 0.
- Bấm ghế khi việc chọn làm vượt quá 6 chỗ (kể cả ghế đôi tính 2 chỗ): không có tác dụng và hiện thông báo "Tối đa 6 ghế mỗi lượt".
- Bấm ghế đã đặt: không có tác dụng, không đổi trạng thái.
- Khi chưa chọn ghế nào, nút "Xác nhận đặt ghế" bị vô hiệu hóa (kể cả khi đã chọn combo) và tổng tiền là $0.
- Bấm "Xác nhận đặt ghế" khi lựa chọn để lại đúng 1 ghế trống lẻ trong hàng ghế đơn: không đặt, hiện thông báo nêu rõ hàng và ghế bị trống lẻ.
- Bấm "Xác nhận đặt ghế" khi hợp lệ: các ghế đang chọn chuyển sang "đã đặt", được lưu vào localStorage, danh sách ghế đã chọn trở về "Chưa chọn ghế", số lượng combo về 0, tổng tiền về $0 và hiện thông báo thành công kèm tổng tiền đã đặt.
- Sau khi tải lại trang, các ghế đã đặt vẫn ở trạng thái "đã đặt"; ghế đang chọn dở và số lượng combo chưa xác nhận không được lưu.
- Không có đăng nhập, không có bước thanh toán, không có nút hủy hoặc hoàn lại ghế đã đặt.

## Out of scope

- Đăng nhập, đăng ký hoặc quản lý thành viên.
- Thanh toán trực tuyến.
- Chọn phim hoặc nhiều giờ chiếu (chỉ có một phim, chọn theo thành phố và phòng).
- Lưu dữ liệu trên máy chủ hoặc đồng bộ giữa các thiết bị.
- Ghế dành cho xe lăn hoặc các loại ghế đặc biệt khác ngoài ghế thường, VIP và đôi.
- Lưu combo đã đặt, hủy hoặc đổi ghế đã đặt (kể cả nút đặt lại dữ liệu).
- Chọn loại vé người lớn / sinh viên / trẻ em.
- Mã giảm giá, phí dịch vụ, thuế.
- Thư viện bên ngoài, và hình ảnh ngoài ảnh nhỏ của combo và ảnh banner.
