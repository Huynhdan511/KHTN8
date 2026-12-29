/* =====================================================
   DANH MỤC MÔ PHỎNG – KHTN 8
   - Thứ tự chương và bài trên web = thứ tự các dòng bên dưới.
   - Thêm mô phỏng mới: chép file .html vào thư mục tương ứng trong sims/,
     rồi copy một khối trong mảng "sims", dán nối tiếp và sửa lại.
   - "chuong" là id chương, "baiId" là id bài (b13 … b29).
   ===================================================== */
window.KHTN = {
  siteTitle: "Phòng thí nghiệm ảo KHTN 8",

  chapters: [
    { id: "ontap", ten: "Ôn tập Học kì 1", icon: "📝", mau: "#d6336c" },

    { id: "c3", ten: "Chương III. Khối lượng riêng và áp suất", icon: "⚖️", mau: "#29a8ab",
      bai: [
        { id: "b13", ten: "Bài 13. Khối lượng riêng" },
        { id: "b14", ten: "Bài 14. Thực hành xác định khối lượng riêng" },
        { id: "b15", ten: "Bài 15. Áp suất trên một bề mặt" },
        { id: "b16", ten: "Bài 16. Áp suất chất lỏng. Áp suất khí quyển" },
        { id: "b17", ten: "Bài 17. Lực đẩy Archimedes" }
      ] },

    { id: "c4", ten: "Chương IV. Tác dụng làm quay của lực", icon: "🔧", mau: "#4b7bec",
      bai: [
        { id: "b18", ten: "Bài 18. Tác dụng làm quay của lực. Moment lực" },
        { id: "b19", ten: "Bài 19. Đòn bẩy và ứng dụng" }
      ] },

    { id: "c5", ten: "Chương V. Điện", icon: "⚡", mau: "#8854d0",
      bai: [
        { id: "b20", ten: "Bài 20. Hiện tượng nhiễm điện do cọ xát" },
        { id: "b21", ten: "Bài 21. Dòng điện. Nguồn điện" },
        { id: "b22", ten: "Bài 22. Mạch điện đơn giản" },
        { id: "b23", ten: "Bài 23. Tác dụng của dòng điện" },
        { id: "b24", ten: "Bài 24. Cường độ dòng điện và hiệu điện thế" },
        { id: "b25", ten: "Bài 25. Thực hành đo cường độ dòng điện và hiệu điện thế" }
      ] },

    { id: "c6", ten: "Chương VI. Nhiệt", icon: "🌡️", mau: "#eb3b5a",
      bai: [
        { id: "b26", ten: "Bài 26. Năng lượng nhiệt và nội năng" },
        { id: "b27", ten: "Bài 27. Thực hành đo năng lượng nhiệt bằng joulemeter" },
        { id: "b28", ten: "Bài 28. Truyền nhiệt" },
        { id: "b29", ten: "Bài 29. Sự nở vì nhiệt" }
      ] }
  ],

  /* type: "thi-nghiem" hoặc "tro-choi" */
  sims: [
    {
      id: "donbayxecutkit",
      chuong: "c4",
      baiId: "b19",
      ten: "Đòn bẩy xe cút kít",
      type: "thi-nghiem",
      file: "sims/c4-quay-cua-luc/b19-don-bay-va-ung-dung/Donbayxecutkit.html",
      mota: "Xác định điểm tựa và cánh tay đòn."
    },
    {
      id: "thinghiemdonbay",
      chuong: "c4",
      baiId: "b19",
      ten: "Thí nghiệm: Tác dụng của đòn bẩy",
      type: "thi-nghiem",
      file: "sims/c4-quay-cua-luc/b19-don-bay-va-ung-dung/Thuchanhdonbay3D.html",
      mota: "Xác định cấu tạo và tác dụng của đòn bẩy."
    },
    {
      id: "chinhphuckhobau",
      chuong: "ontap",
      ten: "Chinh phục kho báu",
      type: "tro-choi",
      file: "sims/ontap/Chinhphuckhobau_HK1.html",
      mota: "Trò chơi tương tác ôn tập kiến thức trọng tâm học kì 1."
    },
     {
      id: "tayduasieuhang",
      chuong: "ontap",
      ten: "Tay đua siêu hạng",
      type: "tro-choi",
      file: "sims/ontap/vat-li-racer-game.html",
      mota: "Trò chơi tương tác ôn tập kiến thức trọng tâm học kì 1."
    },
     {
      id: "Mario",
      chuong: "ontap",
      ten: "Mario KHTN 8",
      type: "tro-choi",
      file: "sims/ontap/Mario-KHTN-8.html",
      mota: "Trò chơi tương tác ôn tập kiến thức trọng tâm học kì 1."
    }
  ]
};
