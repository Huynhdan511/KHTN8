/* =====================================================
   DANH MỤC MÔ PHỎNG – KHTN 8
   Muốn thêm một mô phỏng mới:
   1) Chép file .html vào thư mục  sims/
   2) Thêm một dòng vào mảng "sims" bên dưới
   Không cần sửa index.html.
   (Các chương dưới đây theo SGK Kết nối tri thức; đổi tên nếu bạn dùng bộ sách khác.)
   ===================================================== */
window.KHTN = {
  siteTitle: "Phòng thí nghiệm ảo KHTN 8",
  chapters: [
    { id: "c1", ten: "Chương I. Phản ứng hoá học",              icon: "⚗️", mau: "#e4572e" },
    { id: "c2", ten: "Chương II. Một số hợp chất thông dụng",   icon: "🧪", mau: "#f3a712" },
    { id: "c3", ten: "Chương III. Khối lượng riêng và áp suất", icon: "⚖️", mau: "#29a8ab" },
    { id: "c4", ten: "Chương IV. Tác dụng làm quay của lực",    icon: "🔧", mau: "#4b7bec" },
    { id: "c5", ten: "Chương V. Điện",                          icon: "⚡", mau: "#8854d0" },
    { id: "c6", ten: "Chương VI. Nhiệt",                        icon: "🌡️", mau: "#eb3b5a" },
    { id: "c7", ten: "Chương VII. Sinh học cơ thể người",       icon: "🫀", mau: "#fa8231" },
    { id: "c8", ten: "Chương VIII. Sinh vật và môi trường",     icon: "🌿", mau: "#20bf6b" }
  ],

  /* type: "thi-nghiem" hoặc "tro-choi"
     file: đường dẫn tới file html trong thư mục sims/ */
  sims: [    {
      id: "donbayxecutkit",
      chuong: "Chuong 4",
      bai: "Bài 19. Đòn bẩy và dứng dụng",
      ten: "Đòn bẩy xe cut kit",
      type: "thi-nghiem",
      file: "sims/Donbayxecutkit.html",
      mota: "Xác định điểm tựa và cánh tay đòn."
    },
    /* VÍ DỤ (xoá dấu /* và */ để dùng):
    {
      id: "thang-ph",
      chuong: "c2",
      bai: "Bài 8. Acid",
      ten: "Thử độ pH bằng giấy quỳ",
      type: "thi-nghiem",
      file: "sims/thang-ph.html",
      mota: "Nhúng giấy quỳ vào các dung dịch và quan sát màu."
    },
    */
  ]
};
