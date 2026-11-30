/* Dữ liệu 7 loại trang phục – chép từ Figma (các khung "TRANG PHỤC • 01…07" và trang tổng quan). */

export type Mau = { ten: string; ma: string };
export type DacDiem = { ten: string; moTa: string };

export type TrangPhuc = {
  slug: string;
  so: string;
  ten: string;
  chip: string;
  tuKhoa: string[]; // 3 từ khoá trên thẻ tủ áo
  tagline: string;
  gioiThieu: string;
  nguonAnh: string;
  mau: Mau[];
  ghiChuMau: string;
  dacDiem: DacDiem[];
  viDu: { anh: string; chuThich: string }[];
  yNghia: string;
  luuY: string;
  cauVe?: { dong: string[]; nhan: string };
};

export const TRANG_PHUC: TrangPhuc[] = [
  {
    slug: "thieu-nu",
    so: "01",
    ten: "Trang phục thiếu nữ",
    chip: "Thiếu nữ",
    tuKhoa: ["Mềm mại", "nhiều màu", "nhiều tà"],
    tagline: "Mềm mại – nhiều màu sắc – nhiều tà",
    gioiThieu:
      "Những lớp áo nhiều màu sắc, tà váy uyển chuyển cùng chiếc yếm duyên dáng tạo nên hình ảnh người thiếu nữ trẻ trung, mềm mại trên sân khấu Chèo. Trang phục không chỉ tôn lên vẻ đẹp nữ tính mà còn góp phần làm nổi bật từng chuyển động của nhân vật.",
    nguonAnh: "Ảnh: VOV",
    mau: [
      { ten: "Đỏ", ma: "#c62828" },
      { ten: "Hồng", ma: "#e86a92" },
      { ten: "Vàng", ma: "#f2c230" },
      { ten: "Xanh", ma: "#2e7d5b" },
      { ten: "Tím", ma: "#7b3f8c" },
    ],
    ghiChuMau: "Các gam màu tươi sáng.",
    dacDiem: [
      { ten: "Hình dáng", moTa: "Trang phục thường gồm yếm, áo tứ thân, váy, thắt lưng và khăn đội đầu. Sự kết hợp giữa các lớp áo và phụ kiện tạo nên dáng vẻ mềm mại, duyên dáng cho nhân vật." },
      { ten: "Chất liệu", moTa: "Các chất liệu như vải, lụa và the thường được sử dụng nhờ đặc tính nhẹ, mềm và có độ rủ, giúp trang phục chuyển động uyển chuyển theo từng động tác biểu diễn." },
      { ten: "Phụ kiện", moTa: "Thắt lưng, khăn đội đầu cùng các chi tiết trang trí góp phần hoàn thiện diện mạo, tạo điểm nhấn và làm tăng nét duyên dáng cho nhân vật." },
      { ten: "Tuyến nhân vật", moTa: "Kiểu trang phục này thường gắn với hình tượng cô gái trẻ, thiếu nữ và những nhân vật nữ thuộc tầng lớp bình dân trong nghệ thuật Chèo." },
    ],
    viDu: [
      { anh: "/trang-phuc/vd-1a.jpg", chuThich: "Áo cánh vàng, yếm đỏ, váy xanh" },
      { anh: "/trang-phuc/vd-1b.jpg", chuThich: "Áo tứ thân hồng phối nhiều tà màu" },
    ],
    yNghia: "Trang phục góp phần thể hiện tuổi trẻ, vẻ duyên dáng và sự hồn nhiên của nhân vật.",
    luuY: "Đừng chỉ dựa vào màu áo để đoán tính cách. Hãy nhìn cùng lời thoại, giọng hát, động tác và hoàn cảnh của nhân vật trong vở diễn.",
    cauVe: { dong: ["“Đàn ông mặc áo đuôi lươn,", "Đàn bà mặc yếm hở lườn mới xinh.”"], nhan: "CA DAO" },
  },
  {
    slug: "phu-nu",
    so: "02",
    ten: "Phụ nữ đã có gia đình",
    chip: "Phụ nữ có gia đình",
    tuKhoa: ["Kín đáo", "giản dị", "nền nã"],
    tagline: "Kín đáo – giản dị – nền nã",
    gioiThieu:
      "Không rực rỡ hay cầu kỳ, trang phục mang vẻ nền nã, trầm lắng, gợi hình ảnh người phụ nữ trưởng thành gắn bó với gia đình và nếp sống làng quê. Qua màu sắc và kiểu dáng giản dị, trang phục thể hiện sự đằm thắm, chín chắn trong tạo hình nhân vật.",
    nguonAnh: "Ảnh: Pinterest",
    mau: [
      { ten: "Nâu", ma: "#6d4c3d" },
      { ten: "Đen", ma: "#222222" },
      { ten: "Xanh sẫm", ma: "#1f3a3d" },
      { ten: "Tím", ma: "#5b3a5e" },
    ],
    ghiChuMau: "Phối màu nền nã, không phô trương.",
    dacDiem: [
      { ten: "Hình dáng", moTa: "Trang phục thường gồm áo dài truyền thống, áo tứ thân và váy, hướng đến vẻ kín đáo, giản dị, phù hợp với hình ảnh người phụ nữ trong đời sống thường ngày." },
      { ten: "Chất liệu", moTa: "Vải, the và lụa được lựa chọn tùy theo kiểu dáng trang phục và cách dàn dựng, tạo nên vẻ mềm mại nhưng vẫn giữ được nét nền nã, kín đáo." },
      { ten: "Phụ kiện", moTa: "Khăn đội đầu, thắt lưng cùng những chi tiết trang trí đơn giản giúp hoàn thiện trang phục mà không làm mất đi vẻ mộc mạc, giản dị của nhân vật." },
      { ten: "Tuyến nhân vật", moTa: "Khăn đội đầu, thắt lưng cùng những chi tiết trang trí đơn giản giúp hoàn thiện trang phục mà không làm mất đi vẻ mộc mạc, giản dị của nhân vật." },
    ],
    viDu: [
      { anh: "/trang-phuc/vd-2a.jpg", chuThich: "Khăn đội đầu, thắt lưng đơn giản" },
      { anh: "/trang-phuc/vd-2b.jpg", chuThich: "Áo dài nâu, kín đáo" },
    ],
    yNghia:
      "Trang phục khắc hoạ người phụ nữ trong đời sống gia đình và xã hội truyền thống. Sự giản dị tạo cảm giác gần gũi; màu sắc và phụ kiện giúp phân biệt hoàn cảnh, địa vị và sắc thái tính cách của từng nhân vật.",
    luuY: "Đừng chỉ dựa vào màu áo để đoán tính cách. Hãy nhìn cùng lời thoại, giọng hát, động tác và hoàn cảnh của nhân vật trong vở diễn.",
    cauVe: { dong: ["“Thương ai mặc áo nâu sồng,", "Chít khăn mỏ quạ lạnh lùng nắng mưa.”"], nhan: "CA DAO" },
  },
  {
    slug: "quan-lai",
    so: "03",
    ten: "Trang phục quan lại",
    chip: "Quan lại",
    tuKhoa: ["Trang trọng", "cầu kỳ", "uy nghi"],
    tagline: "Trang trọng – cầu kỳ – thể hiện địa vị",
    gioiThieu:
      "Những lớp áo rộng, màu sắc nổi bật cùng mũ, đai và các phụ kiện đặc trưng tạo nên vẻ ngoài uy nghi, bề thế cho nhân vật. Trang phục không chỉ góp phần hoàn thiện diện mạo mà còn là dấu hiệu trực quan thể hiện quyền lực và địa vị của nhân vật trên sân khấu Chèo.",
    nguonAnh: "Ảnh: Báo Quân đội nhân dân",
    mau: [
      { ten: "Đỏ", ma: "#b71c1c" },
      { ten: "Vàng", ma: "#e0a800" },
      { ten: "Xanh", ma: "#1e5a8a" },
      { ten: "Đen", ma: "#1a1a1a" },
    ],
    ghiChuMau: "Màu nổi bật, tuỳ vai diễn và quy ước của từng vở.",
    dacDiem: [
      { ten: "Hình dáng", moTa: "Trang phục thường có dáng áo dài rộng, tay áo lớn, kết hợp với mũ quan và đai lưng. Phom áo bề thế tạo cảm giác trang trọng, uy nghi cho người mặc." },
      { ten: "Chất liệu", moTa: "Gấm, vải dệt hoa văn, the hoặc các chất liệu mô phỏng được sử dụng để tạo vẻ sang trọng, đồng thời làm nổi bật vị thế của nhân vật." },
      { ten: "Phụ kiện", moTa: "Mũ quan, đai lưng cùng những chi tiết trang trí cầu kỳ góp phần hoàn thiện diện mạo và tăng vẻ quyền uy cho nhân vật." },
      { ten: "Tuyến nhân vật", moTa: "Kiểu trang phục này thường gắn với các nhân vật quan lại và những người nắm giữ quyền lực trong xã hội phong kiến." },
    ],
    viDu: [
      { anh: "/trang-phuc/vd-3a.jpg", chuThich: "Màu sắc đỏ, vàng kết hợp cùng phụ kiện" },
      { anh: "/trang-phuc/vd-3b.jpg", chuThich: "Tay áo lớn, vải dệt hoa văn" },
    ],
    yNghia:
      "Không chỉ thể hiện địa vị, trang phục còn bộc lộ tính cách. Trong những vai châm biếm, vẻ ngoài cầu kỳ, kiểu cách cùng động tác đi kèm làm nổi bật sự hách dịch, giả tạo hay lố bịch.",
    luuY: "Không phải nhân vật quan lại nào cũng mang ý nghĩa tiêu cực. Hãy xem trang phục cùng lối diễn và nội dung câu chuyện.",
    cauVe: { dong: ["“Áo gấm về làng.”"], nhan: "THÀNH NGỮ" },
  },
  {
    slug: "nong-dan",
    so: "04",
    ten: "Trang phục nông dân",
    chip: "Nông dân",
    tuKhoa: ["Đơn giản", "mộc mạc", "gần gũi"],
    tagline: "Đơn giản – mộc mạc – gần gũi",
    gioiThieu:
      "Không cầu kỳ về kiểu dáng hay phụ kiện, trang phục nông dân gợi lên hình ảnh quen thuộc của người lao động nơi làng quê. Với vẻ ngoài giản dị, mộc mạc, trang phục tái hiện chân thực đời sống thường ngày và nét gần gũi của người dân trong xã hội truyền thống.",
    nguonAnh: "Ảnh: Getty Images",
    mau: [
      { ten: "Nâu", ma: "#7a5236" },
      { ten: "Đen", ma: "#222222" },
      { ten: "Trắng", ma: "#eee7da" },
      { ten: "Xanh sẫm", ma: "#233d3a" },
    ],
    ghiChuMau: "Những gam giản dị của trang phục lao động.",
    dacDiem: [
      { ten: "Hình dáng", moTa: "Trang phục thường gồm áo nâu, áo cánh, áo tứ thân kết hợp với quần hoặc váy và khăn đội đầu. Kiểu dáng đơn giản, thuận tiện cho các hoạt động lao động thường ngày." },
      { ten: "Chất liệu", moTa: "Vải bông, vải thô thường được sử dụng với bề mặt mộc mạc, ít cầu kỳ, phù hợp với hình ảnh người lao động bình dân." },
      { ten: "Phụ kiện", moTa: "Khăn đội đầu, thắt lưng và các đạo cụ lao động như nón, rổ, rá, cuốc... có thể được sử dụng tùy theo vai diễn và nội dung tích trò." },
      { ten: "Tuyến nhân vật", moTa: "Kiểu trang phục này thường gắn với hình tượng người nông dân, người lao động và những nhân vật dân làng trong đời sống xã hội truyền thống." },
    ],
    viDu: [
      { anh: "/trang-phuc/vd-4a.jpg", chuThich: "Mộc mạc, gần gũi" },
      { anh: "/trang-phuc/vd-4b.jpg", chuThich: "Áo nâu, áo cánh" },
    ],
    yNghia:
      "Sự giản dị giúp nhân vật gần với khán giả và tái hiện không gian làng quê. Đặt cạnh áo quan lại, tấm áo nâu tạo nên tương phản về địa vị, góp phần thể hiện mâu thuẫn xã hội trong tích truyện.",
    luuY: "Không phải nhân vật bình dân nào cũng mặc giống nhau: người làm ruộng, người buôn bán hay người có hoàn cảnh riêng vẫn được tạo hình khác biệt.",
    cauVe: { dong: ["“Áo rách khéo vá", "hơn lành vụng may.”"], nhan: "TỤC NGỮ" },
  },
  {
    slug: "he",
    so: "05",
    ten: "Trang phục nhân vật Hề",
    chip: "Hề",
    tuKhoa: ["Độc đáo", "phóng đại", "dễ nhận biết"],
    tagline: "Độc đáo – phóng đại – dễ nhận biết",
    gioiThieu:
      "Màu sắc tương phản cùng kiểu dáng cách điệu tạo nên dấu ấn riêng cho nhân vật Hề trên sân khấu Chèo. Trang phục thường mang nét phóng khoáng, có phần khác lạ, góp phần thể hiện tính cách hài hước và tạo nên những tình huống biểu diễn sinh động.",
    nguonAnh: "Ảnh: Báo VietNamNet",
    mau: [
      { ten: "Đỏ", ma: "#d32f2f" },
      { ten: "Xanh lá", ma: "#2e8b57" },
      { ten: "Vàng", ma: "#f4c430" },
    ],
    ghiChuMau: "Ví dụ cách phối tương phản – thay đổi theo vai và cách dàn dựng.",
    dacDiem: [
      { ten: "Hình dáng", moTa: "Trang phục thường có phom rộng, kiểu dáng đơn giản, đôi khi không cân đối. Những biến đổi có chủ ý trong cách mặc và tạo hình giúp tăng tính dí dỏm, gây cười cho nhân vật." },
      { ten: "Chất liệu", moTa: "Vải nhẹ, mềm và dễ vận động được ưu tiên sử dụng, tạo điều kiện cho nhân vật thực hiện các động tác nhanh, linh hoạt và giàu tính biểu cảm." },
      { ten: "Phụ kiện", moTa: "Khăn, mũ, quạt hoặc gậy được sử dụng tùy theo vai diễn và tình huống sân khấu, góp phần tạo điểm nhấn cho ngoại hình cũng như hành động của nhân vật." },
      { ten: "Tuyến nhân vật", moTa: "Khăn, mũ, quạt hoặc gậy được sử dụng tùy theo vai diễn và tình huống sân khấu, góp phần tạo điểm nhấn cho ngoại hình cũng như hành động của nhân vật." },
    ],
    viDu: [
      { anh: "/trang-phuc/vd-5a.jpg", chuThich: "Hề khăn xanh, áo đỏ, vác gậy" },
      { anh: "/trang-phuc/vd-5b.jpg", chuThich: "Hề khăn xanh, áo đỏ, vác gậy" },
    ],
    yNghia:
      "Trang phục tạo dấu ấn thị giác, nhưng tiếng cười Chèo không nằm ở quần áo. Dáng đi, cử chỉ, lời nói và tài ứng biến mới khiến khán giả bật cười, rồi ngẫm về những nghịch lý trong đời sống.",
    luuY: "Trang phục Hề không nhất thiết lúc nào cũng sặc sỡ hay phóng đại.",
  },
  {
    slug: "nha-su",
    so: "06",
    ten: "Trang phục nhà sư",
    chip: "Nhà sư",
    tuKhoa: ["Đơn giản", "kín đáo", "biểu tượng"],
    tagline: "Đơn giản – kín đáo – mang tính biểu tượng",
    gioiThieu:
      "Trang phục tu hành thường mang vẻ giản dị, kín đáo, ít chi tiết trang trí, với những gam màu trầm hoặc màu đất gợi cảm giác thanh tịnh, thoát tục. Trong nghệ thuật Chèo, hình ảnh Thị Kính khi đi tu thường gắn liền với bộ áo nâu tiểu sòng mộc mạc, trở thành dấu ấn quen thuộc trong trí nhớ người xem.",
    nguonAnh: "Ảnh: Yêu hát Chèo",
    mau: [
      { ten: "Nâu", ma: "#6b4a35" },
      { ten: "Vàng đất", ma: "#b8893b" },
      { ten: "Xám", ma: "#7e7a74" },
    ],
    ghiChuMau: "Màu cụ thể tuỳ hình tượng nhân vật và thiết kế của vở.",
    dacDiem: [
      { ten: "Hình dáng", moTa: "Trang phục thường gồm áo tu hành hoặc áo dài rộng với phom dáng đơn giản, kín đáo, không chú trọng những đường nét cầu kỳ." },
      { ten: "Chất liệu", moTa: "Vải mềm, nhẹ và ít trang trí được sử dụng để tạo sự thoải mái, thuận tiện cho các động tác biểu diễn." },
      { ten: "Phụ kiện", moTa: "Mũ, khăn, chuỗi hạt và các đạo cụ tôn giáo được kết hợp tùy theo vai diễn, góp phần thể hiện thân phận và đời sống tu hành của nhân vật." },
      { ten: "Tuyến nhân vật", moTa: "Kiểu trang phục này thường gắn với hình tượng nhà sư và những nhân vật có cuộc đời hoặc thân phận gắn liền với đời sống tu hành." },
    ],
    viDu: [
      { anh: "/trang-phuc/vd-6a.jpg", chuThich: "Tràng hạt, chuông, mõ" },
      { anh: "/trang-phuc/vd-6b.jpg", chuThich: "Áo nhà tu hành" },
    ],
    yNghia: "Trang phục giúp khán giả nhận diện thân phận và vai trò của nhân vật trong mạch truyện.",
    luuY: "Diện mạo tu hành không đồng nghĩa với đạo đức tốt. Có tích truyện khai thác chính mâu thuẫn giữa vẻ ngoài và bản chất.",
    cauVe: { dong: ["“Đi với Bụt mặc áo cà sa,", "Đi với ma mặc áo giấy.”"], nhan: "TỤC NGỮ" },
  },
  {
    slug: "ba-mu",
    so: "07",
    ten: "Bà mụ và phụ nữ lớn tuổi",
    chip: "Bà mụ",
    tuKhoa: ["Kín đáo", "giản dị", "màu trầm"],
    tagline: "Kín đáo – giản dị – màu trầm",
    gioiThieu:
      "Kiểu áo truyền thống, màu trầm và khăn đội đầu gợi vẻ từng trải của người phụ nữ lớn tuổi, cùng vị trí của họ trong gia đình và cộng đồng làng quê xưa.",
    nguonAnh: "Ảnh: Báo Lao Động",
    mau: [
      { ten: "Nâu", ma: "#5e4033" },
      { ten: "Đen", ma: "#222222" },
      { ten: "Tím", ma: "#4e3552" },
      { ten: "Xanh sẫm", ma: "#1f3a3d" },
    ],
    ghiChuMau: "Tuỳ hoàn cảnh và tính cách nhân vật.",
    dacDiem: [
      { ten: "Hình dáng", moTa: "Trang phục thường gồm áo dài truyền thống hoặc áo tứ thân màu sắc trầm, tối. Kiểu dáng kín đáo, nền nã, phù hợp với hình ảnh người phụ nữ đã trải qua nhiều thăng trầm trong cuộc sống." },
      { ten: "Chất liệu", moTa: "Vải, the hoặc các chất liệu phù hợp với điều kiện dàn dựng được sử dụng để tạo nên vẻ mộc mạc, giản dị cho trang phục." },
      { ten: "Phụ kiện", moTa: "Khăn đội đầu, khăn vấn là những phụ kiện thường gặp, góp phần hoàn thiện diện mạo và thể hiện nét nền nã, chỉn chu của nhân vật." },
      { ten: "Tuyến nhân vật", moTa: "Kiểu trang phục này thường gắn với hình tượng bà mụ, người mẹ, người bà và những nhân vật đảm nhận vai trò chăm sóc, chỉ bảo hoặc định hướng cho người khác." },
    ],
    viDu: [
      { anh: "/trang-phuc/vd-7a.jpg", chuThich: "Khăn vấn" },
      { anh: "/trang-phuc/vd-7b.jpg", chuThich: "Áo tứ thân màu nâu trầm" },
    ],
    yNghia:
      "Trang phục làm rõ tuổi tác, vị trí xã hội và mối quan hệ của nhân vật với những người xung quanh. Với bà mụ, cách tạo hình còn giúp khán giả nhận ra vai trò đặc thù trong tình huống sân khấu.",
    luuY: "Đừng chỉ dựa vào màu áo để đoán tính cách. Hãy nhìn cùng lời thoại, giọng hát, động tác và hoàn cảnh của nhân vật trong vở diễn.",
  },
];

export const anhTrangPhuc = (i: number) => `/trang-phuc/chi-tiet-${i + 1}.jpg`;

/* Thử tài: 7 thẻ bài (đáp án đúng theo bộ thẻ trong Figma). */
export const THU_TAI = [
  { cauHoi: "Yếm thắm thường xuất hiện trong trang phục nào?", a: "Thiếu nữ", b: "Nhà sư", dung: "A" as const },
  { cauHoi: "So với trang phục thiếu nữ, trang phục phụ nữ đã có gia đình thường được tạo hình theo hướng nào?", a: "Luôn rực rỡ và cầu kỳ hơn", b: "Kín đáo, giản dị hơn", dung: "B" as const },
  { cauHoi: "Chiếc mũ cánh chuồn thường gắn với nhân vật nào?", a: "Quan lại", b: "Nông dân", dung: "A" as const },
  { cauHoi: "Áo nâu, váy đụp sờn cũ – đây là ai?", a: "Lý trưởng", b: "Người nông dân nghèo", dung: "B" as const },
  { cauHoi: "Điểm nổi bật trong trang phục Hề là gì?", a: "Trang phục nghiêm trang, đồng nhất", b: "Tạo hình độc đáo, ngộ nghĩnh", dung: "B" as const },
  { cauHoi: "Màu sắc nào thường gợi nhắc đến trang phục nhà sư trong Chèo?", a: "Nâu trầm", b: "Hồng thắm", dung: "A" as const },
  { cauHoi: "Bà Mụ thường được tạo hình với dáng vẻ nào?", a: "Thiếu nữ trẻ trung", b: "Người phụ nữ lớn tuổi", dung: "B" as const },
];
