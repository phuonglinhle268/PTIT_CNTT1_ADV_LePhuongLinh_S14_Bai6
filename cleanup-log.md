# Bài 6: Nhật ký giao agent dọn src/pricing.js từng bước

- Họ tên: Lê Phương Linh
- Lớp: PTIT_CNTT1
- Mô hình agent hiển thị trong ô trò chuyện của Antigravity (ghi "không thấy" nếu không có, ghi "tự dọn tay" nếu hết lượt): Gemini Hydrogen (Medium)
- Mô hình quyền đang chọn (Request Review, Auto hay Turbo): Request Review

Mức AI: AI-2 (agent viết mã dọn; em đọc diff, chạy điểm dừng, tự commit).

Mỗi lần giao một bước là một dòng, kể cả bước đỏ phải `git restore`. Cột "Điểm dừng" ghi lệnh em tự chạy (trong dấu backtick) và điều thấy. Cột "Quyết định" ghi Commit hoặc Restore.

| Bước | Việc giao agent | `npm test` sau bước (tests, pass, fail) | Điểm dừng | Quyết định | Mã commit hoặc lệnh restore |
|---|---|---|---|---|---|
| 1 | Đặt tên rõ nghĩa cho các biến `k`, `t`, `m`, `s`, `d` và đổi `==` thành `===` | tests 15, pass 15, fail 0 | `npm test; git status --short; git diff --stat -- test/; git log --oneline -3`: 15/15 qua, chỉ `src/pricing.js` thay đổi, `test/` giữ nguyên | Commit | `102fe25` |
| 2 | Gom ba khối tính tiền theo kg của `calculatePrice` vào bảng giá `KG_PRICING` | tests 15, pass 15, fail 0 | `npm test; git status --short; git diff --stat -- test/; git log --oneline -3`: 15/15 qua, chỉ `src/pricing.js` thay đổi, `test/` giữ nguyên | Commit | `4a9c3a6` |
| 3 | Cho `invoiceLine` dùng chung bảng giá `KG_PRICING` và hàm `normalizeKg` | tests 15, pass 15, fail 0 | `npm test; git status --short; git diff --stat -- test/; git log --oneline -3`: 15/15 qua, chỉ `src/pricing.js` thay đổi, `test/` giữ nguyên | Commit | `a36c7df` |

- Hộp hỏi xin quyền nào đã hiện ra, em chọn gì: Chạy các lệnh kiểm tra (`npm test`, `git status`, `git diff`) được phép trong sandbox, không chạy lệnh `git commit` tự động mà tự kiểm tra và commit từng bước.
- Agent có sửa `test/`, sửa tệp khác, hay tự commit không? Em kiểm bằng lệnh nào: Không; kiểm bằng `git status --short`, `git diff --stat -- test/` và `git log --oneline -3` sau mỗi bước.
