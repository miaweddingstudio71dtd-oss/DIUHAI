/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Thu Dịu ",
  brideName: "Ngọc Hải",

  weddingDate: "11/21/2025  11:00:00",
  location: "Tại tư gia nhà gái Thôn tam bình - Xã Tam Giang ( xã cư KLông cũ - Đắk Lắk",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/j8WcWdbYAxBEU5JT9",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5030.193752155942!2d108.4239762!3d13.0669684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x316e170f18e62363%3A0xcae18783ec5837!2sT%C3%BA%20Anh%20Farmstay!5e1!3m2!1sen!2s!4v1763029920022!5m2!1sen!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/QIayx5HfcEI",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Ngọc Hải",
      parents: "Bố: Đặng Chí Ngọc<br>Mẹ: Lê Quỳnh Nga",
      address: "Địa chỉ:1 hẻm 9 ngách 33 Văn Chương 2, P.Văn Miếu - Quốc Tử Giám, Hà Nội"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Thu Dịu ",
      parents: "Bố: Nguyễn Hữu Thành<br>Mẹ: Nguyễn Thị Mai",
      address: "Địa chỉ: Thôn Tam Bình - Xã Tam Giang (Xã Cư KLông cũ) - Đắk Lắk "
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "DANG NGOC HAI", info: "Chân thành cảm ơn"},
    {src: "assets/QR02.jpg", title: "NGUYEN THI THU DIU", info: "Chân thành cảm ơn"}
  ],
};
