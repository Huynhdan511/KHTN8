/* =====================================================
   DANH MỤC MÔ PHỎNG – KHTN 8
   Thêm bài mới: chép file .html vào thư mục sims/,
   rồi copy một khối trong mảng sims bên dưới, dán nối tiếp và sửa lại.
   Thứ tự chương trên web = thứ tự các dòng trong mảng chapters.
   ===================================================== */
window.KHTN = {
  siteTitle: "Phòng thí nghiệm ảo KHTN 8",
  chapters: [
    { id: "ontap", ten: "Ôn tập Học kì 1",                         icon: "📝", mau: "#d6336c" },
    { id: "c3", ten: "Chương III. Khối lượng riêng và áp suất", icon: "⚖️", mau: "#29a8ab" },
    { id: "c4", ten: "Chương IV. Tác dụng làm quay của lực",    icon: "🔧", mau: "#4b7bec" },
    { id: "c5", ten: "Chương V. Điện",                          icon: "⚡", mau: "#8854d0" },
    { id: "c6", ten: "Chương VI. Nhiệt",                        icon: "🌡️", mau: "#eb3b5a" }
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
    {
      id: "thinghiemdonbay",
      chuong: "c4",
      bai: "Bài 19. Đòn bẩy và ứng dụng",
      ten: "Thí nghiệm: Tác dụng của đòn bẩy",
      type: "thi-nghiem",
      file: "sims/Thuchanhdonbay3D.html",
      mota: "Xác định cấu tạo và tác dụng của đòn bẩy."
    },
    {
      id: "chinhphuckhobau",
      chuong: "ontap",
      bai: "Ôn tập học kì 1",
      ten: "Chinh phục kho báu",
      type: "tro-choi",
      file: "sims/Chinhphuckhobau_HK1.html",
      mota: "Trò chơi tương tác ôn tập kiến thức trọng tâm học kì 1."
    }
  ]
};
