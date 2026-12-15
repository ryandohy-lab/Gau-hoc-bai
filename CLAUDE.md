# Gấu học bài — trang ôn tập lớp 6 (KNTT)

Trang web tĩnh trên GitHub Pages: https://ryandohy-lab.github.io/Gau-hoc-bai/ (bé mở trên iPad, "Thêm vào Màn hình chính").

- Mã nguồn trong `src/`: ngân hàng câu hỏi `b0_core.js` … `b10_kh_gk.js`, từ khóa chấm tự luận `b11_keys.js`, câu bổ sung `b12_more_*.js` … `b18_nc2.js`, đề cương cuối kì I `b19_ck1_ls.js`, `b20_ck1_kh.js`, `b21_ck1_cn.js`, `b24_ck1_gd.js` (GDCD bài 3–5, có câu soạn thêm theo kiểu bài tập SGK và từ khóa chấm tự luận `ckg_*`) (5 đề mỗi môn: `LS_CK_SETS`, `KH_CK_SETS`, `CN_CK_SETS`, `GD_CK_SETS`, số đề 101–105), Toán HK1 `b22_toan.js` (môn `to`, 7 chủ đề, 10 đề `TO_CK_SETS`; hình minh họa trong `img/toan/`), Tiếng Anh `b23_tienganh.js` (môn `ta`, Unit 4–5, 4 đề cô giao `TA_SETS` số 101–104, làm đúng thứ tự đề, không trộn; trang chủ môn này chỉ hiện danh sách đề; `ctx` = đoạn văn đọc hiểu, `⟨…⟩` = gạch chân, `kw` = ý chính để chấm câu trả lời tự do; biển báo trong `img/ta/`), ứng dụng `app.js`, giao diện `shell.html`.
- Sửa nguồn trong `src/`, rồi chạy `python3 src/build.py` để tạo lại `index.html` ở gốc kho, commit và push lên `main` — Pages tự cập nhật sau ~1 phút.
- Trên web (không phải claude.ai), mỗi lần nộp bài trang tự gửi kết quả vào Google Biểu mẫu của mẹ (`FORM_POST`, `entry.1182834105` = tóm tắt, `entry.295419570` = dữ liệu JSON) → bảng tính câu trả lời của biểu mẫu.
- Bản trên claude.ai (artifact của mẹ và bản cho bé) dựng từ cùng `shell.html` + `app.js`: thay `/*BANK*/` và `/*APP*/`, không có phần `<head>` ở trên.
- Kết quả lưu trong `localStorage` khóa `von6-state-v1`; giữ nguyên khóa này để không mất lịch sử của bé khi cập nhật.
