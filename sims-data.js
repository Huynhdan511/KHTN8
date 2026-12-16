/* =====================================================
   DANH MỤC MÔ PHỎNG – KHTN 8
   Muốn thêm một mô phỏng mới:
   1) Chép file .html vào thư mục sims/
   2) Copy một khối { ... }, trong mảng sims bên dưới, dán nối tiếp và sửa lại
   Không cần sửa index.html.
   ===================================================== */
window.KHTN = {
  siteTitle: "Phòng thí nghiệm ảo KHTN 8",
  chapters: [
    { id: "c3", ten: "Chương III. Khối lượng riêng và áp suất", icon: "⚖️", mau: "#29a8ab" },
    { id: "c4", ten: "Chương IV. Tác dụng làm quay của lực",    icon: "🔧", mau: "#4b7bec" },
     { id: "ONTAP", ten: "Ôn tập Học kì 1",    icon: "⚡", mau: "#4b7bec" },
    { id: "c5", ten: "Chương V. Điện",                          icon: "⚡", mau: "#8854d0" },
    { id: "c6", ten: "Chương VI. Nhiệt",                        icon: "🌡️", mau: "#eb3b5a" },
  ],

  sims: [
    {
      id: "donbayxecutkit",
      chuong: "c4",
      bai: "Bài 19. Đòn bẩy và ứng dụng",
      ten: "Đòn bẩy xe cút kít",
      type: "thi-nghiem",
      file: "sims/Donbayxecutkit.html",
      mota: "Xác định điểm tựa và cánh tay đòn."
    },
sims: [
    {
      id: "Thinghiemdonbay",
      chuong: "c4",
      bai: "Bài 19. Đòn bẩy và ứng dụng",
      ten: "Thí nghiệm: Tác dụng của đòn bẩy",
      type: "thi-nghiem",
      file: "sims/Đòn bẩy 3D.html",
      mota: "Xác định cấu tạo và tác dụng của đòn bẩy."
  {
      id: "Chinhphuckhobau",
      chuong: "ONTAP",
      bai: "Ôn tập học kì 1",
      ten: "Chinh phục kho báu",
      type: "thi-nghiem",
      file: "sims/Chinhphuckhobau_HK1.html",
      mota: "Trò chơi tương tác ôn tập kiến thức trọng tâm học kì 1"
    },
    };
