$(document).ready(function() {
  $("#btnMua").click(function() {
    const ngay = $("#ngayChieu").val();
    const phim = $("#phim option:selected");
    const tenPhim = phim.val();
    const suat = phim.data("suatchieu");
    const phong = phim.data("phong");
    const gia = phim.data("gia");
    const ghe = $("#ghe").val(); // mảng ghế

    if (!ngay || !tenPhim || !ghe || ghe.length === 0) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const tong = gia * ghe.length;

    const ticketHTML = `
      <div class="ticket">
        <h4>Vé xem phim</h4>
        <p><b>Ngày chiếu:</b> ${ngay}</p>
        <p><b>Phim:</b> ${tenPhim}</p>
        <p><b>Suất chiếu:</b> ${suat}</p>
        <p><b>Phòng chiếu:</b> ${phong}</p>
        <p><b>Ghế:</b> ${ghe.join(", ")}</p>
        <p><b>Giá vé:</b> ${gia.toLocaleString()} đ</p>
        <p><b>Tổng tiền:</b> ${tong.toLocaleString()} đ</p>
      </div>
    `;

    $("#ketQua").append(ticketHTML);
  });
});
