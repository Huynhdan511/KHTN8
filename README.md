# Phòng thí nghiệm ảo KHTN 8

Website tĩnh, không cần đăng nhập, không cần máy chủ. Mô phỏng và trò chơi được nhóm theo chương.

## Cấu trúc thư mục

```
/
├── index.html        giao diện (không cần sửa)
├── sims-data.js      DANH MỤC chương + bài  ← file duy nhất bạn sửa
├── manifest.json     cho phép cài về điện thoại như ứng dụng
├── sw.js             lưu cache, xem lại khi mạng yếu
├── icon.svg
└── sims/             ← bỏ các file .html mô phỏng vào đây
    ├── thang-ph.html
    └── ...
```

## Đưa lên mạng bằng GitHub Pages (miễn phí)

1. Tạo repository mới trên GitHub, ví dụ `khtn8`.
2. Tải toàn bộ file trên lên repository (nút **Add file → Upload files**), nhớ tạo thư mục `sims/`.
3. Vào **Settings → Pages**, mục **Source** chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, web có địa chỉ dạng `https://<tên-tài-khoản>.github.io/khtn8/`. Gửi link này cho học sinh (hoặc tạo mã QR).

## Thêm một mô phỏng mới

1. Chép file `ten-bai.html` vào thư mục `sims/`.
2. Mở `sims-data.js`, thêm một khối vào mảng `sims`:

```js
{
  id: "ten-bai",            // không dấu, không trùng nhau
  chuong: "c2",             // c1 … c8 (xem danh sách chương ở đầu file)
  bai: "Bài 8. Acid",
  ten: "Thử độ pH bằng giấy quỳ",
  type: "thi-nghiem",       // hoặc "tro-choi"
  file: "sims/ten-bai.html",
  mota: "Mô tả ngắn một dòng."
},
```

3. Commit lên GitHub, vài phút sau web tự cập nhật.

Mẹo: bạn có thể nhờ Claude viết sẵn khối khai báo này mỗi khi tạo xong một mô phỏng.

## Lưu ý

- Mỗi file mô phỏng nên là một file `.html` độc lập (CSS, JS nằm trong file). Nếu dùng thư viện từ CDN thì học sinh cần có mạng lần đầu mở.
- Đổi tên chương trong `sims-data.js` nếu bạn dạy theo bộ sách khác (Chân trời sáng tạo, Cánh diều).
- Học sinh dùng điện thoại có thể bấm **Cài về máy** (hoặc "Thêm vào màn hình chính") để mở như một ứng dụng.
