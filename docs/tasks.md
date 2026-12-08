# Task list

## 1. Khung ứng dụng và sơ đồ ghế hiển thị được

- What to do: Tạo `index.html`, `style.css`, `script.js` chạy trực tiếp bằng cách mở file trong trình duyệt. Vẽ bố cục hai cột trên nền sáng. Cột trái: thanh "Màn hình", sơ đồ ghế hàng A–I (mỗi hàng 10 ghế) và hàng J (5 ghế đôi J1-J2 … J9-J10), mỗi ghế ghi mã và giá nhỏ ở góc, chú thích 5 trạng thái. Cột phải: khung "Chọn combo" (3 thẻ, tạm chưa có chức năng), khung "Ghế đã chọn: Chưa chọn ghế", tổng tiền $0 và nút "Xác nhận đặt ghế" (chưa có chức năng). Ở bước này tô sẵn màu theo loại ghế và trạng thái đã đặt ban đầu (dữ liệu viết cứng trong code, chưa lưu localStorage).
- Done when: Mở `index.html` thấy đủ ghế A1–I10 và 5 ghế đôi hàng J; giá hiển thị đúng ($5 hàng A, B, F–I; $7 hàng C–E; $10 ghế đôi); ghế VIP C5 và D9 màu cam; ghế đôi màu hồng hoặc xám nếu đã đặt; ghế thường còn trống xanh lá; các ghế đã đặt ban đầu (A–E trừ C5/D9, F6, F7, F9, G7, H7, H8, I5, I7, J5-J6, J7-J8, J9-J10) màu xám đậm. Thấy thanh "Màn hình", chú thích 5 trạng thái, khung "Chọn combo" với 3 combo, "Chưa chọn ghế", tổng tiền $0, và nút "Xác nhận đặt ghế" đang bị vô hiệu hóa. Không có lỗi trong console.
- Files touched: `index.html`, `style.css`, `script.js`
- Order: làm đầu tiên.

## 2. Chọn ghế và tính tổng tiền

- What to do: Bấm ghế còn trống để chọn hoặc bỏ chọn (ghế đang chọn có viền xanh đen). Mã ghế đang chọn hiện trong "Ghế đã chọn", tổng tiền và số ghế (x/6) cập nhật ngay theo giá từng loại ghế. Ghế đôi tính 2 chỗ. Giới hạn tối đa 6 chỗ. Ghế đã đặt bấm không có tác dụng.
- Done when: Chọn F1 và F2: cả hai có viền chọn, "Ghế đã chọn" ghi F1, F2, tổng $10. Bấm C5 (VIP) thì tổng thành $17. Bấm lại F1 thì F1 trở về bình thường và tổng còn $12. Bấm ghế đôi J1-J2 thì tính 2 chỗ và cộng $10. Chọn đủ 6 chỗ rồi bấm thêm ghế thì không đổi gì và hiện thông báo "Tối đa 6 ghế mỗi lượt". Bấm ghế đã đặt (ví dụ A1) thì không có phản ứng.
- Files touched: `script.js`, `style.css`, `index.html`
- Order: làm sau task 1.

## 3. Chọn combo bắp nước

- What to do: Mỗi combo có nút - và + cùng số lượng bắt đầu từ 0, không xuống dưới 0. Giá: Popcorn Sweet - Pepsi $4, Popcorn Sweet - Coca $4, Couple Sweet - Crush $6. Tổng tiền bằng tiền ghế cộng tiền combo và cập nhật ngay.
- Done when: Bấm + ở Pepsi hai lần thì số lượng là 2 và tổng tăng $8. Bấm + ở Crush một lần thì tổng tăng thêm $6. Bấm - khi số lượng đang 0 thì vẫn là 0. Khi đã chọn F1 ($5) và 1 Pepsi ($4) thì tổng là $9. Nút "Xác nhận đặt ghế" vẫn bị vô hiệu hóa nếu chỉ chọn combo mà chưa chọn ghế.
- Files touched: `script.js`, `style.css`, `index.html`
- Order: làm sau task 2.

## 4. Xác nhận đặt ghế và lưu bằng localStorage

- What to do: Nút "Xác nhận đặt ghế" chỉ bật khi có ít nhất 1 ghế đang chọn. Khi bấm, các ghế đang chọn chuyển sang "đã đặt" (xám đậm, không chọn được), "Ghế đã chọn" trở về "Chưa chọn ghế", số lượng combo về 0, tổng tiền về $0 và hiện thông báo thành công kèm số tiền. Lưu ghế đã đặt vào localStorage. Lần mở đầu tiên dùng danh sách ghế đã đặt mẫu ở task 1.
- Done when: Lần mở đầu tiên có sẵn các ghế đã đặt mẫu. Chọn F1, F2 và 1 Pepsi, xác nhận, thấy thông báo thành công với $14 và F1, F2 chuyển xám đậm. Bấm lại F1, F2 thì không có phản ứng. Tải lại trang (F5) thì F1, F2 vẫn còn xám, còn ghế đang chọn dở và số lượng combo thì không được giữ.
- Files touched: `script.js`, `style.css`, `index.html`
- Order: làm sau task 3.

## 5. Chặn để lại ghế trống lẻ trong hàng

- What to do: Khi bấm "Xác nhận đặt ghế", kiểm tra từng hàng ghế đơn (A–I): nếu lựa chọn khiến đúng 1 ghế trống bị kẹp giữa hai ghế đã đặt/đang chọn, hoặc nằm giữa ghế đã đặt/đang chọn và mép hàng, thì không đặt và hiện thông báo nêu rõ hàng và ghế bị trống lẻ. Hàng ghế đôi J không áp dụng.
- Done when: Chọn F1 và F3 (F2 trống bị kẹp) rồi xác nhận thì không đặt được và thông báo nêu ghế F2 ở hàng F. Chọn F2 thì F1 trống lẻ ở mép nên cũng bị chặn. Chọn F1, F2, F3 thì đặt được bình thường. Chọn F8 thì F9 đã đặt nên F8 không để lại ghế trống lẻ và đặt được. Chọn G5 thì G6 trống lẻ giữa G5 và G7 (đã đặt) nên bị chặn, thông báo nêu ghế G6 ở hàng G. Sau khi chặn, các ghế đang chọn vẫn giữ nguyên để người dùng sửa.
- Files touched: `script.js`
- Order: làm sau task 4.

## 6. Hoàn thiện giao diện và thông báo

- What to do: Chỉnh giao diện khớp ảnh mẫu (bố cục hai cột, kích thước và khoảng cách ghế, thẻ combo, khung tổng kết, nút xác nhận), thống nhất màu sắc, định dạng tiền theo kiểu `$5`, vùng thông báo hiển thị rõ cảnh báo và thành công bằng hai màu khác nhau. Chỉ chỉnh giao diện, không đổi quy tắc.
- Done when: Chạy đủ kịch bản trình bày (chọn hai ghế trống và một combo, xem tổng tiền, xác nhận, bấm lại hai ghế vừa đặt không chọn được) và mọi thứ nhìn rõ ràng, giống ảnh mẫu. Năm trạng thái ghế dễ phân biệt, thông báo lỗi và thành công có màu khác nhau, mọi số tiền có định dạng `$`. Không dùng thư viện ngoài.
- Files touched: `style.css`, `index.html`
- Order: làm sau task 4 (có thể làm song song với task 5 nếu chỉ sửa `style.css`).

## 7. Màn hình chọn rạp, phòng, ngày và giờ có banner

- What to do: Thêm màn hình đầu tiên, hiện trước sơ đồ ghế. Ở trên cùng là banner ngang (ảnh lưu trong `images/`) với chữ "Your Name" đè lên ảnh, có lớp tối mờ để chữ dễ đọc. Bên dưới là hàng nút rạp ở Nhật (TOHO Shinjuku, TOHO Umeda, TOHO Kyoto, TOHO Nagoya, TOHO Sapporo), hàng nút phòng (Room A, Room B, Room C, Room D) và hàng nút 7 ngày kể từ hôm nay. Bấm một ngày thì hiện thêm hàng giờ chiếu (10:00, 13:00, 16:00, 19:00, 22:00). Mỗi hàng chỉ chọn một nút: nút đang chọn màu cam, nút còn lại viền cam nền trắng. Mặc định chọn TOHO Shinjuku và Room A; ngày và giờ chưa chọn. Có nút "Tiếp tục" (chỉ bấm được khi đã chọn giờ) để ẩn màn hình chọn và hiện màn hình ghế hiện có. Chuyển màn hình bằng ẩn/hiện, không dùng thư viện ngoài.
- Done when: Mở `index.html` thấy banner có chữ "Your Name", 5 rạp ở Nhật, 4 phòng và 7 ngày, chưa thấy sơ đồ ghế và chưa thấy hàng giờ. Bấm một rạp thì chỉ rạp đó sáng cam, các rạp khác trở lại viền cam; phòng và ngày hoạt động tương tự. Bấm một ngày thì hiện hàng giờ chiếu, bấm một giờ thì chỉ giờ đó sáng cam. Nút "Tiếp tục" bị khóa đến khi chọn giờ. Bấm "Tiếp tục" thì hiện sơ đồ ghế, và chọn ghế, combo, xác nhận vẫn chạy như cũ. Không có lỗi trong console.
- Files touched: `index.html`, `style.css`, `script.js`, một ảnh banner trong `images/`
- Order: làm sau task 6.

## 8. Quay lại và lưu ghế theo từng phòng

- What to do: Màn hình ghế hiện dòng "Your Name – Rạp – Phòng – Ngày – Giờ" theo lựa chọn và nút "← Quay lại" để về màn hình chọn. Ghế đã đặt lưu riêng theo từng suất chiếu (rạp, phòng, ngày, giờ), khóa localStorage `bookedSeats:<rạp>:<phòng>:<ngày>:<giờ>`. Suất chưa có dữ liệu thì dùng danh sách ghế đã đặt mẫu ở task 1. Khi quay lại, ghế đang chọn dở và số lượng combo bị xóa.
- Done when: Chọn TOHO Shinjuku, Room A, một ngày và giờ 10:00, đặt F1 và F2. Quay lại và chọn TOHO Umeda, hoặc Room B, hoặc giờ khác thì F1 và F2 vẫn trống. Quay lại đúng suất ban đầu thì F1 và F2 vẫn đã đặt; tải lại trang (F5) thì vẫn đã đặt. Dòng "Your Name – Rạp – Phòng – Ngày – Giờ" hiện đúng lựa chọn. Các quy tắc cũ vẫn chạy: tối đa 6 chỗ, chặn ghế trống lẻ, combo, tổng tiền.
- Files touched: `script.js`, `index.html`, `style.css`
- Order: làm sau task 7.

## 9. Hóa đơn thanh toán và quay về màn hình chọn rạp/giờ

- What to do: Ở màn hình ghế, bấm "Xác nhận đặt ghế" thì chưa đặt ngay mà hiện popup hóa đơn ở giữa màn hình (có lớp nền mờ bên dưới) gồm suất chiếu (Your Name, rạp, phòng, ngày, giờ), ghế đã chọn, combo và tổng tiền. Bấm "Thanh toán" thì lưu ghế đã đặt vào localStorage theo suất chiếu (như task 8), lưu hóa đơn, báo thanh toán thành công và hiện nút "Quay về". Bấm "Quay về" thì trở lại màn hình chọn rạp, phòng, ngày, giờ; ghế đang chọn dở và số lượng combo bị xóa. Chuyển màn hình bằng ẩn/hiện, không dùng thư viện ngoài.
- Done when: Chọn F1, F2 và 1 Pepsi rồi bấm xác nhận thì hiện hóa đơn đúng suất chiếu, ghế, combo và tổng $14. Chưa bấm "Thanh toán" thì F1, F2 chưa bị đặt. Bấm "Thanh toán" thì hiện thông báo thành công, hóa đơn được lưu và hiện nút "Quay về". Bấm "Quay về" thì về màn hình chọn rạp, phòng, ngày, giờ. Vào lại đúng suất đó (kể cả sau F5) thì F1, F2 vẫn đã đặt; suất khác thì F1, F2 vẫn trống. Các quy tắc cũ vẫn chạy: tối đa 6 chỗ, chặn ghế trống lẻ, combo, tổng tiền. Không có lỗi trong console.
- Files touched: `index.html`, `style.css`, `script.js`
- Order: làm sau task 8.

## 10. Chỉnh sửa giao diện và kiểm tra toàn diện

- What to do: Chỉnh giao diện hai màn hình (màn hình chọn rạp/phòng/ngày/giờ và màn hình ghế) cho thống nhất về màu sắc, khoảng cách, cỡ chữ và kích thước nút, hiển thị gọn trên cả cửa sổ rộng lẫn hẹp. Sau đó chạy kiểm tra toàn diện toàn bộ ứng dụng theo các kịch bản của task 1–9 và sửa lỗi nhỏ tìm thấy. Không thêm chức năng mới, không đổi quy tắc đặt ghế.
- Done when: Chạy đủ các kịch bản: chọn rạp, phòng, ngày, giờ, vào màn hình ghế, chọn/bỏ chọn ghế, giới hạn 6 chỗ, ghế đôi tính 2 chỗ, chọn combo, tổng tiền đúng, chặn ghế trống lẻ (F1+F3, F2, G5 bị chặn; F1+F2+F3, F8 đặt được), xác nhận đặt ghế, quay lại và đổi rạp, phòng, ngày hoặc giờ (ghế đặt ở suất này không xuất hiện ở suất khác), tải lại trang vẫn giữ ghế đã đặt. Mọi kịch bản cho kết quả đúng, không có lỗi trong console, mọi số tiền có định dạng `$`, hai màn hình nhìn thống nhất và rõ ràng.
- Files touched: `style.css`, `index.html`, `script.js` (chỉ để sửa lỗi nhỏ tìm thấy khi kiểm tra)
- Order: làm cuối cùng, sau task 9.
