/* Nội dung phần Âm thanh, lấy từ các khung "Âm thanh • …" trong Figma. */

/* ================= LÀN ĐIỆU ================= */

export type MaNhom = "tru-tinh" | "vui-tuoi" | "bi-thuong";

export const NHOM: Record<MaNhom, { ten: string; mau: string; tieuDe: string; moTa: string; bai: string }> = {
  "tru-tinh": {
    ten: "Trữ tình",
    mau: "#efc767",
    tieuDe: "Làn điệu trữ tình, sâu sắc",
    moTa: "Mềm mại, uyển chuyển, diễn tả tình yêu đôi lứa, nỗi nhớ mong và những rung động trong tâm hồn. Mỗi câu hát như một lời tâm tình dịu dàng, sâu lắng.",
    bai: "Đào Liễu · Đường Trường Phải Chiều · Luyện Năm Cung",
  },
  "vui-tuoi": {
    ten: "Vui tươi",
    mau: "#f2a65a",
    tieuDe: "Làn điệu vui tươi, dí dỏm",
    moTa: "Tiết tấu linh hoạt, rộn ràng, cách hát biến hoá. Lời ca thường trêu đùa, đối đáp hoặc châm biếm nhẹ nhàng, phản ánh đời sống bình dị qua tiếng cười dân gian.",
    bai: "Lới Lơ · Dương Xuân",
  },
  "bi-thuong": {
    ten: "Tự sự, bi thương",
    mau: "#c9b8e8",
    tieuDe: "Làn điệu tự sự, bi thương",
    moTa: "Trầm buồn, da diết, gắn với lời kể, lời than của nhân vật trước nghịch cảnh. Từng câu ngân dài thể hiện nỗi đau, sự tủi cực và thân phận con người.",
    bai: "Sử Rầu – Ba Than · Chinh Phụ",
  },
};

export const DS_NHOM = Object.keys(NHOM) as MaNhom[];

export type LanDieu = {
  id: string;
  ten: string;
  sacThai: string;
  nhom: MaNhom;
  anh: string;
  /** giãn dòng của lời ca (bài ngắn 1.9, bài dài 1.55) */
  gian: number;
  /** phần trong ngoặc (…) là tiếng đệm, trang tự in mờ */
  loi: string;
  /**
   * Bản thu. Chép file mp3 hoặc mp4 vào thư mục public/am-thanh/ban-thu/
   * rồi điền đường dẫn, ví dụ: "/am-thanh/ban-thu/dao-lieu.mp3"
   */
  banThu: string | null;
};

export const LAN_DIEU: LanDieu[] = [
  {
    id: "dao-lieu",
    ten: "Điệu Đào Liễu",
    sacThai: "Trữ tình & lúng liếng",
    nhom: "tru-tinh",
    anh: "/am-thanh/ld-1.jpg",
    gian: 1.9,
    banThu: null,
    loi: `Đào Liễu có một (í i) mình.
Em đi đâu hỡi cô nàng ơi?
Đào Liễu có một (í i) mình.
Ấy kìa hai vai, đang còn gánh nặng,
mà để nhật trình, nhật trình đường xa,
dẫu mà tấm áo, tấm áo sồng (ì i) em.
(i ì i – i í i i).`,
  },
  {
    id: "duong-truong-phai-chieu",
    ten: "Điệu Đường Trường Phải Chiều",
    sacThai: "Trữ tình & lúng liếng",
    nhom: "tru-tinh",
    anh: "/am-thanh/ld-2.jpg",
    gian: 1.55,
    banThu: null,
    loi: `Duyên phận (i) ta phải chiều
(này ai ơi, í) đôi thời, đôi lứa (i) ta
(thời này) duyên (í ơi) phận đôi ta
(thời) duyên (i) phận ta phải (i í) chiều (i ì ì i, ì í i ì)
Dây tơ (ì í) hồng, (thời) khéo (í) se mà vấn vít (ì ì ì i, í ì í i)
(ấy mấy i) sợi (i i i i) chỉ điều
Khéo, khéo se săn (ơi chứ ai ơi í) cầm (thời) cầm lấy (i) tay…
(thời này) giao (ới) mặt cầm tay (thời) giao (í) mặt ta dặn (i ì) rằng (i ì ì i, ì í i ì)`,
  },
  {
    id: "luyen-nam-cung",
    ten: "Điệu Luyện Năm Cung",
    sacThai: "Trữ tình & lúng liếng",
    nhom: "tru-tinh",
    anh: "/am-thanh/ld-3.jpg",
    gian: 1.55,
    banThu: null,
    loi: `Kìa có (í i) mạn (í i) thuyền vừa qua bến (í) Đào (í) Nguyên
Tiếng trúc giao duyên (í i) mục đồng hoà nhịp (i) ái ân
(Í) một (í) niềm (i í i i ì i i)
Chàng này Chàng ơi! (ơi ới í) hỡi (í i) Chàng
Em về nhà Chàng (ì i)
Vui canh cửi với tầm tang, tay Em se, se chỉ (ì í) thắm Chàng
Bình văn lúc canh dài, tay nâng chén khuyên mời (ì i)
Chàng khuây giấc ngủ nhấp hương, nhấp hương trà, trà thơ`,
  },
  {
    id: "loi-lo",
    ten: "Điệu Lới Lơ",
    sacThai: "Duyên dáng & tinh nghịch",
    nhom: "vui-tuoi",
    anh: "/am-thanh/ld-4.jpg",
    gian: 1.55,
    banThu: null,
    loi: `Ta đi (í i ì) đi chợ dốc tề tề
ngồi (í i ì) gốc gốc cây đa tề tề
ngồi (í i ì) gốc gốc cây đa
Thấy (í i) cô (i ì í i i) cô này
thấy (í i i) cô cô bán rượu (í i)
Mặc áo (í i) áo nâu (ì) già
cô lại (í i ì) thắt dây lưng (ì í) xanh (i ì i i í i ì)
Khăn xanh (í i ì) xanh có dí này
có (í i ì) dí dí đội đầu này
có (í i ì) dí dí đội đầu
để (i í í i i) thương (i ì í i i) thương này
để (í i i) thương để nhớ (í i) để nhớ (i ì ì)
để sầu này qua lới nọ cho (ì í) ai (i i ì i i í i)`,
  },
  {
    id: "duong-xuan",
    ten: "Điệu Dương Xuân",
    sacThai: "Rộn ràng, vui tươi",
    nhom: "vui-tuoi",
    anh: "/am-thanh/ld-5.jpg",
    gian: 1.55,
    banThu: null,
    loi: `Này chị em ơi,
Hoa thơm bướm lượn chập chờn, sói lam hương mát bướm vàng quanh hoa
Bông hoa thơm con bướm (í ì) nói rằng (i ì), con bướm (i ì) nói liền (i ì)
Sói lam thời đua nhau chập chờn (ì)
Chập chờn kìa còn bướm nó đang (ì) bay (í ì i í ì i)
Sầu mà tình ta có mấy yêu cây, (í í) mấy yêu cây,
ơi ta (í i) ta đi (í ì) giới này qua giới nọ (i ì) mà cho cây (i ì).
Lá (i ì i) xanh (i ì), ơi à tình (i ì) sầu mà tình xanh (i).
Lá xanh rồi (ì) ra lá tốt (i), ơi chúng cùng (i ì), cả ngày,
ai ơi cả ngày nó càng (i ì) tươi (í ì i í ì i).
Sầu mà tình ta (í) có mấy yêu hoa,
ơi ta (í i) ta phải biết giới này qua giới nọ biết bầu hoa (í ì i).`,
  },
  {
    id: "su-rau-ba-than",
    ten: "Điệu Sử Rầu – Ba Than",
    sacThai: "Bi thương, đau xót",
    nhom: "bi-thuong",
    // Ảnh trong Figma có phông mây xoắn nên dùng ảnh Thị Kính (hợp với lời ca: giả nam đi tu).
    anh: "/am-thanh/ld-6.jpg",
    gian: 1.55,
    banThu: null,
    loi: `Thương ơi (i i i)
Bấy (i) lâu (i) sắt cầm (ì) tịnh hảo (i ì i)
Bỗng ai (i ì ì) làm (ì)
Chăn gối (i) lẻ (ì i i) loi
Nghĩ (i) trách mình (ì) phận hẩm duyên (ì i) ôi,
Sui nên nỗi thế tình (ì ì) run (i) rẩy (i)
Con vọng bái nghiêm (i) từ (ì)
Trăm (i ỉ ì) lạy (ì),
Phải tìm nơi (i) khuất mặt (i) cho (ì i) xong,
Trách (i) lòng ai, ai lỡ phụ (i ỉ ì) lòng
đang tay nỡ bẻ phím đồng (ì)
Làm (ì i) đôi
Nhật nguyệt rạng soi (i), thấu (í) tình (i ì)… chẳng (i) nhẽ (i)…
Thôi trước con lạy Cha (i) sau con lạy (í ì) Mẹ,
Thay áo (i) quần (ì) giả dạng nam (i ì) nhi
Áo ao chít (i i i…) (ới i i) cài (ì ì í ì) (ới chứ) cài (ì) khuy (i i i í i i ì, i ì i, í ì i i…)
A này (ì) trá (í i), a này trá
Tôi quyết âm trá hình mình là (ì) nam (i i i i ới i i ì…), mình là nam (ơi i i i) tử (í, i i i)
(Í i ì í ì, i ì i í ì i)
A nay (ì) đi…, a nay đi tôi quyết đi tu hành,
Cầu phật (ì) Tổ (i i i), ơi (i ì) chứng (ì i i)
Ơi ngài chứng (i) minh (i i i í i ỉ ì)…`,
  },
  {
    id: "chinh-phu",
    ten: "Điệu Chinh Phụ",
    sacThai: "Nhớ thương, da diết",
    nhom: "bi-thuong",
    anh: "/am-thanh/ld-7.jpg",
    gian: 1.55,
    banThu: null,
    loi: `Thiếp thân bất tưởng vi chinh phụ (í ì)
Quân thân khởi học (í i) vi vương tôn
Tu du trung hề đối (í) diện (ì)
Khoảnh (í) khắc (í) lý hề phân trình
Phân trình hề Hà Lương
Ơi hỡi lang quân ơi.
Thiếp nhớ chàng
A nhất tình hề lang quân ơi.
Ới song bên hỡi chàng
Kỵ xa tương ứng quân lâm tái
Dương liễu na tri thiếp nay đoạn trường
Bằng hề hề lang quân
Ơi hỡi lang quân ơi. Thiếp nhớ chàng`,
  },
];

/* ================= NHỊP TRỐNG ================= */

export type KieuNhip = {
  ten: string;
  goiY: string;
  moTa: string;
  /** độ cao 12 vạch theo Figma (1 = mạnh nhất); 0 = khoảng lặng */
  vach: number[];
  /** từ vạch thứ mấy thì tô màu sáng (đếm từ 0) */
  sang: number;
  /** khoảng cách giữa các tiếng gõ khi nghe thử, tính bằng mili giây */
  cach: (i: number) => number;
};

export const NHIP: KieuNhip[] = [
  {
    ten: "Nhịp rộn ràng",
    goiY: "Đều, nhanh – mở màn, cảnh vui",
    moTa: "Những tiếng trống đều và nhanh làm không khí sân đình sôi lên, thường đi cùng các làn điệu vui tươi, dí dỏm và cảnh đối đáp.",
    vach: [0.6, 0.7, 0.6, 0.75, 0.6, 0.7, 0.65, 0.8, 0.6, 0.75, 0.65, 0.85],
    sang: 11,
    cach: () => 250,
  },
  {
    ten: "Khoảng ngắt tinh tế",
    goiY: "Thưa, có chỗ lặng – nhường lời cho câu hát",
    moTa: "Trống đánh thưa và để những khoảng lặng, nhường chỗ cho câu hát ngân dài – người nghe như nín thở cùng nhân vật.",
    vach: [0.7, 0, 0, 0.55, 0, 0.8, 0, 0, 0.6, 0, 0, 0.9],
    sang: 11,
    cach: () => 380,
  },
  {
    ten: "Nhịp dồn dập",
    goiY: "Dày dần, mạnh dần – đẩy lên cao trào",
    moTa: "Nhịp trống dày và mạnh dần, thúc đẩy diễn biến lên cao trào, tạo điểm nhấn cho khoảnh khắc quan trọng của lớp trò.",
    vach: [0.3, 0.35, 0.4, 0.48, 0.55, 0.62, 0.7, 0.78, 0.85, 0.92, 0.98, 1],
    sang: 8,
    cach: (i) => Math.max(110, 400 - i * 28),
  },
];

/* ================= NHẠC CỤ ================= */

export type NhacCu = {
  id: string;
  ten: string;
  phu: string;
  loai: string;
  tieuDe: string;
  moDau: string;
  /** ảnh đứng riêng trên nền giấy (true) hoặc phủ kín khung (false) */
  vua: boolean;
  tab: [string, string, string];
};

export const TAB = ["Đặc điểm nhận diện", "Âm sắc và vai trò", "Nghệ nhân sử dụng"];

export const NHAC_CU: NhacCu[] = [
  {
    id: "trong-de",
    ten: "Trống Đế",
    phu: "Nhịp điệu của sân khấu Chèo",
    loai: "NHẠC CỤ GÕ · GIỮ NHỊP",
    tieuDe: "Trống Đế – Nhịp điệu của sân khấu Chèo",
    moDau: "Trống đế là một trong những nhạc cụ gõ quan trọng của dàn nhạc Chèo. Tiếng trống góp phần giữ nhịp, điều tiết tiết tấu và phối hợp với diễn xuất của diễn viên trên sân khấu.",
    vua: false,
    tab: [
      "Trống đế là một loại nhạc cụ gõ có cấu tạo gồm thân trống, mặt trống và dùi đánh. Nhạc cụ thường có kích thước nhỏ gọn, được đặt trên giá hoặc vị trí thuận tiện để nghệ nhân sử dụng trong quá trình biểu diễn. Hình dáng và chất liệu của trống có thể thay đổi tùy theo từng loại và cách chế tác.",
      "Tiếng trống đế vang, rõ và có khả năng tạo nên nhiều sắc thái tiết tấu khác nhau. Trong nghệ thuật Chèo, trống đế giữ vai trò quan trọng trong việc duy trì nhịp điệu, phối hợp với lời hát, động tác múa và diễn xuất của diễn viên. Những nhịp trống nhanh, chậm hay dồn dập góp phần tạo điểm nhấn và thúc đẩy diễn biến sân khấu.",
      "Người chơi trống đế sử dụng dùi để tạo ra những nhịp đánh với lực tay và tiết tấu linh hoạt. Không chỉ thực hiện phần nhạc đệm, nghệ nhân còn phải quan sát và phối hợp chặt chẽ với diễn viên để bắt nhịp lời ca, chuyển động và tình huống sân khấu. Sự ăn ý giữa người đánh trống và người diễn góp phần tạo nên nhịp điệu sống động cho mỗi vở Chèo.",
    ],
  },
  {
    id: "dan-nhi",
    ten: "Đàn Nhị",
    phu: "Tiếng tơ réo rắt, gửi gắm tâm tình",
    loai: "NHẠC CỤ DÂY KÉO · TẠO GIAI ĐIỆU",
    tieuDe: "Đàn Nhị – Tiếng tơ réo rắt, gửi gắm tâm tình",
    moDau: "Đàn nhị là nhạc cụ dây kéo quen thuộc trong dàn nhạc Chèo, nổi bật với âm thanh réo rắt và giàu sức biểu cảm. Tiếng đàn góp phần tạo giai điệu, đệm cho lời hát và thể hiện những sắc thái cảm xúc khác nhau của nhân vật.",
    vua: true,
    tab: [
      "Đàn nhị là nhạc cụ dây kéo, có cấu tạo gồm cần đàn, hai dây đàn, bầu cộng hưởng và cung vĩ. Phần bầu đàn thường có dạng hình trụ, một mặt được bịt bằng da hoặc vật liệu phù hợp. Khi biểu diễn, nghệ nhân dùng cung vĩ kéo qua hai dây để tạo ra âm thanh.",
      "Đàn nhị có âm sắc mềm mại, réo rắt và giàu khả năng biểu cảm. Trong dàn nhạc Chèo, đàn nhị đảm nhiệm vai trò tạo giai điệu, hòa tấu và hỗ trợ phần hát. Những cách kéo, nhấn và luyến láy giúp tiếng đàn thể hiện nhiều sắc thái cảm xúc, từ vui tươi, tha thiết đến buồn thương, da diết.",
      "Nghệ nhân sử dụng tay phải điều khiển cung vĩ, trong khi tay trái bấm và thay đổi vị trí trên dây đàn để tạo cao độ. Việc điều chỉnh lực kéo, tốc độ và kỹ thuật nhấn nhá đòi hỏi sự khéo léo, cảm âm tốt. Khi hòa tấu, người chơi đàn nhị cần lắng nghe giọng hát và các nhạc cụ khác để tạo nên sự hòa quyện trong từng làn điệu.",
    ],
  },
  {
    id: "dan-nguyet",
    ten: "Đàn Nguyệt",
    phu: "Âm thanh trong trẻo, điểm tô làn điệu",
    loai: "NHẠC CỤ DÂY GẢY · TẠO GIAI ĐIỆU",
    tieuDe: "Đàn Nguyệt – Âm thanh trong trẻo, điểm tô làn điệu",
    moDau: "Đàn nguyệt là nhạc cụ dây gảy có hình dáng đặc trưng với hộp đàn tròn và âm thanh trong trẻo, vang rõ. Trong dàn nhạc Chèo, đàn nguyệt góp phần tạo giai điệu, đệm hát và làm phong phú thêm màu sắc âm nhạc của các làn điệu.",
    vua: true,
    tab: [
      "Đàn nguyệt là nhạc cụ dây gảy có hình dáng đặc trưng với hộp đàn tròn như mặt trăng, cần đàn dài và các dây đàn. Mặt đàn phẳng, phần cần có các phím để nghệ nhân thay đổi cao độ khi biểu diễn. Đàn thường được chơi bằng cách dùng móng hoặc miếng gảy tác động lên dây.",
      "Đàn nguyệt có âm thanh trong, vang và rõ nét. Trong nghệ thuật Chèo, nhạc cụ góp phần tạo giai điệu, đệm cho lời hát và phối hợp cùng các nhạc cụ khác trong dàn nhạc. Tiếng đàn với những nhịp gảy linh hoạt giúp làm nổi bật tiết tấu, đồng thời tạo nên sự mềm mại và duyên dáng cho các làn điệu.",
      "Khi biểu diễn, nghệ nhân sử dụng tay phải để gảy dây, tạo âm thanh với những nhịp điệu và sắc thái khác nhau; tay trái bấm phím để điều chỉnh cao độ. Sự kết hợp giữa kỹ thuật gảy, nhấn và rung dây giúp tiếng đàn trở nên linh hoạt. Trong dàn nhạc Chèo, người chơi đàn nguyệt cần phối hợp nhịp nhàng với giọng hát và các nhạc cụ khác để nâng đỡ giai điệu.",
    ],
  },
  {
    id: "sao-truc",
    ten: "Sáo Trúc",
    phu: "Tiếng sáo ngân vang giữa không gian Chèo",
    loai: "NHẠC CỤ HƠI · TẠO GIAI ĐIỆU",
    tieuDe: "Sáo Trúc – Tiếng hát trong trẻo giữa không gian Chèo",
    moDau: "Sáo trúc là nhạc cụ hơi được chế tác từ tre hoặc trúc, mang âm thanh thanh thoát và ngân vang. Trong nghệ thuật Chèo, tiếng sáo góp phần tạo giai điệu, điểm xuyết cho các tiết mục và làm phong phú không gian âm nhạc trên sân khấu.",
    // Ảnh sáo trong Figma có nút thắt kiểu Trung Hoa nên dùng ảnh nghệ nhân thổi sáo (cũng lấy từ Figma).
    vua: false,
    tab: [
      "Sáo trúc là nhạc cụ hơi được chế tác chủ yếu từ ống trúc hoặc tre. Thân sáo có các lỗ thổi và lỗ bấm để nghệ nhân điều chỉnh luồng hơi, tạo ra những cao độ khác nhau. Với cấu tạo tương đối đơn giản nhưng giàu khả năng biểu đạt, sáo trúc là một nhạc cụ quen thuộc trong âm nhạc truyền thống Việt Nam.",
      "Sáo trúc có âm thanh trong trẻo, thanh thoát và giàu chất trữ tình. Trong dàn nhạc Chèo, sáo góp phần tạo giai điệu, hòa tấu và làm phong phú màu sắc âm nhạc. Tiếng sáo có thể tạo nên những đoạn nhạc mở đầu, chuyển tiếp hoặc điểm xuyết cho không gian biểu diễn, góp phần làm nổi bật sắc thái của từng tiết mục.",
      "Nghệ nhân thổi sáo bằng cách điều chỉnh luồng hơi qua lỗ thổi, đồng thời sử dụng các ngón tay đóng, mở lỗ bấm để thay đổi cao độ. Kỹ thuật điều tiết hơi, rung hơi và chuyển ngón giúp tạo nên những âm thanh có độ ngân và sắc thái khác nhau. Khi biểu diễn cùng dàn nhạc, người chơi sáo cần kiểm soát nhịp điệu và phối hợp với các nhạc cụ khác để tạo nên tổng thể hài hòa.",
    ],
  },
  {
    id: "thanh-la",
    ten: "Thanh La",
    phu: "Tiếng kim khí tạo điểm nhấn cho nhịp điệu",
    loai: "NHẠC CỤ GÕ KIM LOẠI · ĐIỂM NHẤN",
    tieuDe: "Thanh La – Tiếng kim khí tạo điểm nhấn cho nhịp điệu",
    moDau: "Thanh la là nhạc cụ gõ bằng kim loại, có dạng đĩa tròn và tạo ra âm thanh vang sáng đặc trưng. Khi kết hợp với trống đế và các nhạc cụ khác, tiếng thanh la góp phần tạo điểm nhấn tiết tấu và tăng sức biểu cảm cho phần trình diễn Chèo.",
    vua: false,
    tab: [
      "Thanh la là nhạc cụ gõ thuộc nhóm nhạc cụ kim loại, thường có dạng một đĩa kim loại mỏng, hình tròn và hơi cong. Khi biểu diễn, nghệ nhân sử dụng dùi tác động lên bề mặt thanh la để tạo ra âm thanh. Kích thước và cấu tạo có thể khác nhau tùy theo từng loại nhạc cụ.",
      "Thanh la tạo ra âm thanh kim khí vang, sáng và có độ ngân đặc trưng. Trong dàn nhạc Chèo, thanh la đảm nhiệm vai trò tạo nhịp và nhấn vào những thời điểm cần thiết. Khi phối hợp cùng trống đế và các nhạc cụ gõ khác, tiếng thanh la góp phần làm rõ tiết tấu, tăng sức biểu cảm và tạo điểm nhấn cho phần trình diễn.",
      "Nghệ nhân sử dụng dùi để tác động lên bề mặt thanh la, điều chỉnh lực đánh và thời điểm tạo âm nhằm tạo ra những tiếng vang phù hợp với tiết tấu. Người chơi cần nắm bắt nhịp điệu chung và phối hợp ăn ý với trống đế cùng các thành viên trong dàn nhạc. Dù không đảm nhiệm phần giai điệu chính, thanh la vẫn góp phần tạo nên sự phong phú trong âm thanh của sân khấu Chèo.",
    ],
  },
];
